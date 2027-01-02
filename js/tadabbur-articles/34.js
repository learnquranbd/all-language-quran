/**
 * Tadabbur long-form articles — surah 34.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "34:1": {
    "sections": [
      {
        "h": {
          "en": "Saba' Opens With Al-Hamd",
          "bn": "হামদ দিয়ে সাবার সূচনা"
        },
        "p": [
          {
            "en": "Surat Saba' opens with al-hamdu lillah, praise belongs to Allah. Ibn Kathir calls the surah Makkan. Al-Qurtubi says it is Makkan in the view of all, except for a single verse on which they differed, 34:6, and he counts fifty-four verses in it. Al-Ahzab has just closed at 33:73. Saba' does not begin with a story, a command or a warning. It begins by praising Allah, and then, before the verse is out, says what that praise rests on.",
            "bn": "সূরা সাবার শুরু আলহামদু লিল্লাহ দিয়ে: সমস্ত প্রশংসা আল্লাহর। ইবন কাসীর সূরাটিকে মাক্কী বলেন। কুরতুবীর ভাষ্যে সবার মতেই এটি মাক্কী, কেবল একটি আয়াত নিয়ে মতভেদ আছে, সেটি ৩৪:৬। তিনি এর আয়াত গোনেন চুয়ান্নটি। ঠিক আগে ৩৩:৭৩ আয়াতে সূরা আহযাব শেষ হয়েছে। সাবা কোনো কাহিনি, আদেশ বা সতর্কবাণী দিয়ে শুরু হয় না। শুরু হয় আল্লাহর প্রশংসা দিয়ে, আর আয়াত ফুরানোর আগেই জানিয়ে দেয়, সে প্রশংসা কিসের ওপর দাঁড়িয়ে।"
          },
          {
            "en": "The verse moves in three steps. The first praises Allah, to whom belongs whatever is in the heavens and whatever is in the earth. The second carries the praise forward: wa lahu l-hamdu fi l-akhira, and His is the praise in the Hereafter. The third names Him: wa huwa l-hakimu l-khabir, and He is the Wise, the Aware. None of the commentaries fetched for this verse attaches a hadith to it or reports an occasion of revelation, so what follows rests on the words and on what the commentators say of them.",
            "bn": "আয়াতটি তিনটি ধাপে এগোয়। প্রথম ধাপে প্রশংসা সেই আল্লাহর, আকাশে যা আছে আর পৃথিবীতে যা আছে, সবকিছু যাঁর। দ্বিতীয় ধাপে প্রশংসা সামনে এগিয়ে যায়: ওয়া লাহুল হামদু ফিল আখিরাহ, আখিরাতেও প্রশংসা তাঁরই। তৃতীয় ধাপে তাঁর পরিচয়: ওয়া হুয়াল হাকীমুল খাবীর, তিনিই প্রজ্ঞাময়, সব বিষয়ে অবহিত। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই সামনের আলোচনা দাঁড়িয়ে আছে আয়াতের শব্দ আর মুফাসসিরদের ব্যাখ্যার ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Praised for Bounty and for Justice",
          "bn": "দানের জন্য, ইনসাফের জন্যও"
        },
        "p": [
          {
            "en": "What is the hamd being claimed? At-Tabari glosses it as complete thanks and full praise, all of it belonging to the One who is worshipped. Al-Qurtubi calls it complete praise and all-embracing commendation, all of it Allah's, since every blessing comes from Him, and he sends his reader back to what he wrote at the opening of al-Fatiha. The old question of whether hamd and shukr are one word or two belongs there. Here a different definition earns its place, as-Sa'di's, because it explains why praise is due even where no gift is felt.",
            "bn": "এখানে যে হামদের দাবি, তা আসলে কী? তাবারীর ব্যাখ্যায় এ হলো পূর্ণ শুকরিয়া আর পরিপূর্ণ প্রশংসা, যার সবটাই সেই সত্তার, যাঁর ইবাদত করা হয়। কুরতুবী বলেন, পূর্ণ প্রশংসা আর সর্বব্যাপী গুণগান সবটাই আল্লাহর, কারণ সব নিয়ামত তাঁরই কাছ থেকে আসে। বিস্তারিত জানতে তিনি পাঠককে সূরা ফাতিহার শুরুর আলোচনায় ফিরে যেতে বলেন। হামদ আর শুকর একই শব্দ, নাকি দুটি আলাদা শব্দ, সে পুরোনো প্রশ্নের জায়গাও সেখানে। এখানে বরং সা'দীর সংজ্ঞাটি বেশি কাজের। যেখানে কোনো দান চোখে পড়ে না, সেখানেও কেন প্রশংসা প্রাপ্য, তা এ সংজ্ঞা থেকেই বোঝা যায়।"
          },
          {
            "en": "As-Sa'di defines al-hamd as praise for praiseworthy attributes and for good acts. Every attribute of Allah is praised, he says, because each is an attribute of perfection. His acts are praised as well, because they lie between two things: fadl, bounty, for which He is praised and thanked, and 'adl, justice, for which He is praised and His wisdom in it acknowledged. He then says that Allah praised Himself here for this very thing: that whatever is in the heavens and the earth is His.",
            "bn": "সা'দীর মতে হামদ হলো প্রশংসনীয় গুণাবলি ও উত্তম কাজের জন্য প্রশংসা। আল্লাহর প্রতিটি গুণের জন্য তাঁর প্রশংসা হয়, কারণ প্রতিটি গুণই পূর্ণতার গুণ। তাঁর কাজের জন্যও প্রশংসা হয়, কারণ তাঁর সব কাজ দুটি জিনিসের মধ্যে ঘোরে। একটি ফাদল, অর্থাৎ অনুগ্রহ, যার জন্য তাঁর প্রশংসা ও শুকরিয়া করা হয়। অন্যটি আদল, অর্থাৎ ইনসাফ, যার জন্য তাঁর প্রশংসা করা হয় এবং এর ভেতরের হিকমত স্বীকার করা হয়। তিনি আরও বলেন, এখানে আল্লাহ নিজের প্রশংসা করেছেন ঠিক এ কারণে যে আকাশ ও পৃথিবীর সবকিছু তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Owner of Any of It",
          "bn": "মালিক তিনি ছাড়া কেউ নেই"
        },
        "p": [
          {
            "en": "Alladhi lahu ma fi s-samawati wa ma fi l-ard: the One to whom belongs whatever is in the heavens and whatever is in the earth. At-Tabari presses the point of exclusiveness. The praise is for the One who owns all that is in the seven heavens and the seven earths, rather than everything they worship and rather than anything besides Him, since there is no owner of any of it but Him. The clause names the ground of the praise and, in the same breath, leaves every rival without a claim to it.",
            "bn": "আল্লাযী লাহূ মা ফিস সামাওয়াতি ওয়া মা ফিল আরদ: আকাশে যা আছে আর পৃথিবীতে যা আছে, সবকিছু যাঁর। তাবারী এখানে মালিকানার একচ্ছত্রতার ওপর জোর দেন। প্রশংসা একমাত্র তাঁরই, যিনি সাতটি আসমান আর সাতটি জমিনের সবকিছুর মালিক। তারা যাদের ইবাদত করে, তাদের নয়; তিনি ছাড়া অন্য কোনো কিছুরও নয়। কারণ এর কোনো কিছুরই তিনি ছাড়া আর কোনো মালিক নেই। বাক্যটি এক নিঃশ্বাসে প্রশংসার ভিত্তি জানিয়ে দেয়, আবার প্রতিদ্বন্দ্বী সবার দাবিও খারিজ করে দেয়।"
          },
          {
            "en": "The others describe the ownership in pairs. Al-Baghawi says it is His as possession and as creation. As-Sa'di says it is His as possession and as servants, and that He disposes of them bi-hamdih, with His praise. Ibn Kathir says all of it is His dominion and His servants, under His subjugation and His disposal, and sets beside it 92:13: and indeed to Us belong the last and the first. Al-Muyassar keeps it plain: His is the dominion of what is in the heavens and the earth.",
            "bn": "অন্য মুফাসসিররা এ মালিকানাকে জোড়ায় জোড়ায় বর্ণনা করেন। বাগাভী বলেন, এসব তাঁর মালিকানা, আবার তাঁর সৃষ্টিও। সা'দী বলেন, এসব তাঁর মালিকানা, আবার তাঁর বান্দাও, আর তিনি এদের পরিচালনা করেন বিহামদিহি, তাঁর প্রশংসার সঙ্গে। ইবন কাসীরের ভাষায়, সবকিছুই তাঁর রাজত্ব ও তাঁর বান্দা, তাঁর পরাক্রমের অধীন, তাঁর পরিচালনার আওতায়। পাশে তিনি রাখেন ৯২:১৩ আয়াত: আর নিশ্চয় শেষ ও প্রথম, দুটিই আমার। মুয়াসসার সোজা কথায় থামে: আকাশ ও পৃথিবীতে যা আছে, তার রাজত্ব তাঁরই।"
          },
          {
            "en": "Al-Qurtubi notes in passing that the word alladhi, who, can be parsed in any of three grammatical cases; in each it points back to the name before it. The weight of the clause, though, is practical. If the praise is owed because of the ownership, then whatever a person calls his own, a house, a body, an hour of the day, is held inside a dominion the verse assigns wholly to Allah. Praise on these terms is not a compliment paid from outside. It is the acknowledgement of one who lives on another's property.",
            "bn": "কুরতুবী প্রসঙ্গক্রমে জানান, আল্লাযী শব্দটির ব্যাকরণগত অবস্থান তিনটি হতে পারে, তবে প্রতিটিতেই শব্দটি আগের নাম, অর্থাৎ আল্লাহকেই বোঝায়। বাক্যটির আসল ভার অবশ্য জীবনের সঙ্গে জড়ানো। মালিকানার কারণেই যদি প্রশংসা প্রাপ্য হয়, তবে মানুষ যা কিছুকে নিজের বলে, তার ঘর, তার শরীর, দিনের একটি ঘণ্টা, সবই এমন এক রাজত্বের ভেতরে রাখা, যা আয়াতের ভাষায় পুরোপুরি আল্লাহর। এ হিসাবে প্রশংসা বাইরে থেকে ছুড়ে দেওয়া তারিফ নয়। এ হলো অন্যের জমিতে বাস করা মানুষের স্বীকারোক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Praise, Carried Over",
          "bn": "একই প্রশংসা, ওপারেও"
        },
        "p": [
          {
            "en": "Wa lahu l-hamdu fi l-akhira: and His is the praise in the Hereafter. The clause names the Hereafter and leaves this world unnamed, and at-Tabari supplies the other half. His is complete thanks in the Hereafter, he says, just as it is His in this hasty world, because from Him come all the blessings on everyone in the heavens and the earth now, and from Him they will come then. So praise is Allah's alone, in the near world and the deferred one, since every blessing is from Him and no one shares it with Him.",
            "bn": "ওয়া লাহুল হামদু ফিল আখিরাহ: আখিরাতেও প্রশংসা তাঁরই। বাক্যটি আখিরাতের নাম নেয়, দুনিয়ার কথা মুখে আনে না। বাকি অর্ধেকটা তাবারী জুড়ে দেন। তাঁর ব্যাখ্যায়, এই নগদ দুনিয়ায় যেমন পূর্ণ শুকরিয়া তাঁর প্রাপ্য, আখিরাতেও তেমনি। কারণ আকাশ ও পৃথিবীর সবার ওপর আজ যত নিয়ামত, সব তাঁরই কাছ থেকে, আর আখিরাতেও আসবে তাঁরই কাছ থেকে। তাই কাছের দুনিয়া আর দূরের আখিরাত, দুই জায়গাতেই প্রশংসা খাঁটিভাবে একমাত্র আল্লাহর। নিয়ামত সবই তাঁর দেওয়া, তাতে আর কেউ শরিক নেই।"
          },
          {
            "en": "Al-Baghawi says the same in a line: as it is His in this world, since the blessings in both abodes are all from Him. Ibn Kathir reads the whole verse in that key. He begins: Allah tells of Himself that absolute praise is His in this world and the next, because He is the giver to the people of both, the owner of all of it and the judge over all of it, and he leans on 28:70, where the praise is His in the first and the last. On this clause itself he says: He is the One worshipped forever, praised for as long as time runs.",
            "bn": "বাগাভী একই কথা বলেন এক লাইনে: দুনিয়ায় যেমন প্রশংসা তাঁর, আখিরাতেও তেমনি, কারণ দুই জগতের সব নিয়ামতই তাঁর কাছ থেকে। ইবন কাসীর গোটা আয়াতটিই এ সুরে পড়েন। তাঁর শুরুর কথা: আল্লাহ এখানে নিজের সম্পর্কে জানাচ্ছেন, দুনিয়া ও আখিরাতে নিঃশর্ত প্রশংসা তাঁরই। কারণ দুই জগতের মানুষকে দান করেন আল্লাহই, সবকিছুর মালিক তিনি, সবকিছুর ওপর ফয়সালাও তাঁর। এর সমর্থনে তিনি আনেন ২৮:৭০ আয়াত, যেখানে প্রথম ও শেষ, দুই জীবনেই প্রশংসা তাঁর। আর এ বাক্যটি সম্পর্কে তিনি বলেন: চিরকাল তাঁরই ইবাদত হবে, কালের শেষ সীমা পর্যন্ত তিনিই প্রশংসিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Words the Garden Will Speak",
          "bn": "জান্নাতবাসীর মুখের কথা"
        },
        "p": [
          {
            "en": "A second reading, which al-Baghawi and al-Qurtubi both introduce with qila, it is said, hears in the clause the praise that the people of the Garden themselves speak. Al-Baghawi cites two of their sentences: praise be to Allah, who has removed grief from us (35:34), and praise be to Allah, who has been true to us in His promise (39:74). Al-Qurtubi gives the second of these, and with a separate qila adds 10:10: and the last of their call will be, praise be to Allah, Lord of the worlds.",
            "bn": "দ্বিতীয় একটি ব্যাখ্যা বাগাভী ও কুরতুবী দুজনেই আনেন কীলা, অর্থাৎ 'বলা হয়' কথাটি দিয়ে। এ ব্যাখ্যায় বাক্যটিতে শোনা যায় জান্নাতবাসীদের নিজেদের মুখের প্রশংসা। বাগাভী তাদের দুটি কথা উদ্ধৃত করেন: সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের থেকে দুঃখ দূর করেছেন (৩৫:৩৪); আর সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের প্রতি তাঁর ওয়াদা সত্য করেছেন (৩৯:৭৪)। কুরতুবী এর দ্বিতীয়টি আনেন, তারপর আলাদা আরেকটি 'বলা হয়' দিয়ে যোগ করেন ১০:১০ আয়াত: আর তাদের শেষ ডাক হবে, সমস্ত প্রশংসা আল্লাহর, যিনি সৃষ্টিকুলের রব।"
          },
          {
            "en": "The two readings answer different questions. On the first, the clause is a statement about Allah: the praise is His there as it is His here. On the second, it is something His servants will say, in a wording the Qur'an has already recorded for them. Al-Baghawi gives the first in his own voice and the second as qila. Al-Qurtubi relays both of his readings as qila, then ends the passage with the line: He is praised in the Hereafter as He is praised in this world, and He owns the last as He owns the first.",
            "bn": "দুই ব্যাখ্যা দুই ভিন্ন প্রশ্নের জবাব দেয়। প্রথমটিতে বাক্যটি আল্লাহ সম্পর্কে এক বিবরণ: এখানে যেমন প্রশংসা তাঁর, সেখানেও তেমনি। দ্বিতীয়টিতে এ হলো তাঁর বান্দাদের মুখের কথা, যার শব্দগুলো কুরআন আগেই তাদের জন্য লিখে রেখেছে। বাগাভী প্রথম ব্যাখ্যাটি দেন নিজের কথা হিসেবে, দ্বিতীয়টি 'বলা হয়' দিয়ে। কুরতুবী তাঁর দুটি ব্যাখ্যাই আনেন 'বলা হয়' দিয়ে, তারপর আলোচনা শেষ করেন এই বাক্যে: দুনিয়ায় যেমন তিনি প্রশংসিত, আখিরাতেও তিনিই প্রশংসিত; প্রথম জগতের যেমন তিনি মালিক, শেষ জগতেরও তিনিই মালিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise That Appears Only There",
          "bn": "যে প্রশংসা প্রকাশ পাবে সেখানেই"
        },
        "p": [
          {
            "en": "As-Sa'di gives a third angle. His is the praise in the Hereafter, he says, because there His praise and the commendation of Him come into view as they do not in this world. When Allah judges between all creatures, and they see what He has ruled, the perfection of His justice and His wisdom in it, they all praise Him for it. Then comes a sentence that is his and should be heard as his: even the people of punishment do not enter the Fire except with hearts full of His praise, knowing it is the outcome of their own deeds and that He is just in punishing them.",
            "bn": "সা'দী তৃতীয় এক দিক থেকে দেখেন। তাঁর মতে আখিরাতে প্রশংসা তাঁর, কারণ সেখানে তাঁর প্রশংসা ও গুণগান এমনভাবে প্রকাশ পাবে, যেভাবে দুনিয়ায় পায় না। আল্লাহ যখন সমস্ত সৃষ্টির মধ্যে ফয়সালা করবেন, আর সবাই দেখবে তিনি কী রায় দিলেন, দেখবে তাঁর ইনসাফের পূর্ণতা আর তাতে নিহিত হিকমত, তখন সবাই এর জন্য তাঁর প্রশংসা করবে। এরপর তাঁর একটি বাক্য, যা তাঁর কথা হিসেবেই শোনা উচিত: এমনকি শাস্তিপ্রাপ্তরাও জাহান্নামে ঢুকবে অন্তর তাঁর প্রশংসায় ভরা অবস্থায়। তারা জানবে, এ তাদের নিজেদের আমলেরই ফল, আর তাদের শাস্তি দেওয়ার রায়ে তিনি ন্যায়বান।"
          },
          {
            "en": "Of the abode of bliss and reward, as-Sa'di says that scriptural and rational evidence agree on how His praise appears there. Its people see blessing follow blessing, His good pouring down, His gifts wide, until no wish or desire is left in their hearts without their being given more than they wished; they are even given good that their hopes never reached and that never crossed their hearts. So what, he asks, do you suppose their praise of their Lord will be in such a state?",
            "bn": "নিয়ামত ও প্রতিদানের ঘর জান্নাতে তাঁর প্রশংসা কীভাবে প্রকাশ পাবে, সে বিষয়ে সা'দী বলেন, শরীয়তের দলিল আর বুদ্ধির দলিল দুটোই এখানে একমত। জান্নাতবাসীরা দেখবে, একের পর এক নিয়ামত আসছে, তাঁর কল্যাণ ঝরছে অবিরাম, তাঁর দান অঢেল। শেষে তাদের অন্তরে এমন কোনো আকাঙ্ক্ষা বা ইচ্ছা বাকি থাকবে না, যার চেয়ে বেশি তাদের দেওয়া হয়নি। বরং তাদের এমন কল্যাণও দেওয়া হবে, যে পর্যন্ত তাদের আশা কখনো পৌঁছায়নি, যা কখনো মনেও আসেনি। তিনি প্রশ্ন রাখেন: এমন অবস্থায় রবের প্রতি তাদের প্রশংসা কেমন হবে, ভেবে দেখুন তো?"
          },
          {
            "en": "He adds that in the Garden the hindrances that cut a person off from knowing Allah, loving Him and praising Him fade away, and that this becomes dearer to its people than every bliss and sweeter than every delight. When they see Allah and hear His speech as He addresses them, he says, it draws them away from every other bliss, and dhikr becomes for them like breath, continuous at all times. Add to this what appears to them at every moment of their Lord's greatness, majesty and beauty, and it calls from them praise in its fullest form.",
            "bn": "তিনি আরও বলেন, জান্নাতে সেই সব বাধা মিলিয়ে যাবে, যা মানুষকে আল্লাহকে চেনা, তাঁকে ভালোবাসা আর তাঁর প্রশংসা করা থেকে আটকে রাখে। জান্নাতবাসীদের কাছে এটিই হবে সব নিয়ামতের চেয়ে প্রিয়, সব স্বাদের চেয়ে মধুর। তাঁর ভাষায়, যখন তারা আল্লাহকে দেখবে আর তাদের সম্বোধন করার সময় তাঁর কালাম শুনবে, তখন তা তাদের অন্য সব নিয়ামত ভুলিয়ে দেবে। আর জিকির তাদের জন্য হয়ে যাবে নিঃশ্বাসের মতো, সব সময় অবিরাম। এর সঙ্গে যোগ করুন প্রতিটি মুহূর্তে তাদের সামনে রবের মহিমা, প্রতাপ ও সৌন্দর্যের যা প্রকাশ পাবে। তাঁর মতে, এসব মিলেই তাদের প্রশংসা পূর্ণতায় পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wise in Command, Aware of Creation",
          "bn": "আদেশে প্রজ্ঞাময়, সৃষ্টির খবর জানেন"
        },
        "p": [
          {
            "en": "The verse closes on two names: wa huwa l-hakimu l-khabir, and He is the Wise, the Aware. At-Tabari gives Qatada's gloss through his own chain: wise in His command, aware of His creation. Ibn Kathir reports through Malik that az-Zuhri said: aware of His creation, wise in His command. It is the same pair of glosses in reverse order, from two early authorities by two different routes. Al-Qurtubi and al-Muyassar give the same pairing in their own words: wise in His acts, aware of the affairs of His creation.",
            "bn": "আয়াত শেষ হয় দুটি নামে: ওয়া হুয়াল হাকীমুল খাবীর, তিনিই প্রজ্ঞাময়, সব বিষয়ে অবহিত। তাবারী নিজের সনদে কাতাদার ব্যাখ্যা আনেন: তিনি তাঁর আদেশে প্রজ্ঞাময়, তাঁর সৃষ্টি সম্পর্কে অবহিত। ইবন কাসীর মালিকের সূত্রে যুহরীর কথা আনেন: তিনি তাঁর সৃষ্টি সম্পর্কে অবহিত, তাঁর আদেশে প্রজ্ঞাময়। একই জোড়া ব্যাখ্যা, শুধু ক্রমটা উল্টো, দুজন প্রাচীন আলিমের কাছ থেকে, দুই ভিন্ন সূত্রে। কুরতুবী আর মুয়াসসারও নিজ নিজ ভাষায় একই জোড় বাঁধেন: তিনি তাঁর কাজে প্রজ্ঞাময়, সৃষ্টির সব ব্যাপারে অবহিত।"
          },
          {
            "en": "The fuller glosses open each name out. At-Tabari: wise in arranging His creation and in turning them about within His decree; aware of them and of what sets them right, of what they have done and what they will do, encompassing all of it. Ibn Kathir: wise in His words and acts, His law and His decree; aware, so that nothing hidden is hidden from Him and nothing is absent from Him. As-Sa'di: wise in His dominion and its management, wise in His command and prohibition; aware, acquainted with the secrets of matters and their hidden sides.",
            "bn": "বিস্তারিত ব্যাখ্যায় প্রতিটি নাম আরও খুলে যায়। তাবারীর মতে, তিনি প্রজ্ঞাময় তাঁর সৃষ্টির ব্যবস্থাপনায়, আর নিজের নির্ধারণের ভেতরে তাদের এদিক-ওদিক চালানোয়। তিনি অবহিত তাদের সম্পর্কে, কিসে তাদের কল্যাণ সে সম্পর্কে, তারা কী করেছে আর কী করবে সে সম্পর্কেও; সবকিছুই তাঁর জ্ঞানের বেষ্টনে। ইবন কাসীরের মতে, তিনি প্রজ্ঞাময় তাঁর কথায় ও কাজে, তাঁর শরীয়তে ও তাকদীরে; আর এমন অবহিত যে কোনো গোপন বিষয় তাঁর কাছে গোপন নয়, কিছুই তাঁর অগোচরে নয়। সা'দীর মতে, তিনি প্রজ্ঞাময় তাঁর রাজত্ব ও পরিচালনায়, তাঁর আদেশ ও নিষেধে; আর অবহিত সব বিষয়ের ভেতরের রহস্য ও গোপন দিক সম্পর্কে।"
          },
          {
            "en": "Set beside the rest of the verse, the two names round it off. It has said that He owns everything; al-hakim says the Owner manages what He owns with wisdom, and al-khabir that nothing in it escapes Him. Ibn Kathir's Arabic ends his gloss with wa li-hadha qal, and for this reason He said, and runs straight on into 34:2: He knows what penetrates into the earth and what emerges from it, and what descends from the heaven and what ascends therein.",
            "bn": "আয়াতের বাকি অংশের পাশে রাখলে নাম দুটি বাক্যটিকে পূর্ণ করে। আয়াত বলেছে, সবকিছুর মালিক তিনি। আল-হাকীম জানায়, নিজের মালিকানার সবকিছু তিনি চালান প্রজ্ঞার সঙ্গে; আর আল-খাবীর জানায়, তার কোনো কিছুই তাঁর নজর এড়ায় না। ইবন কাসীরের আরবি ভাষ্য তাঁর ব্যাখ্যা শেষ করে ওয়া লিহাযা কাল, 'আর এ কারণেই তিনি বলেছেন' কথাটি দিয়ে, আর সোজা চলে যায় ৩৪:২ আয়াতে: তিনি জানেন যা ভূমিতে প্রবেশ করে আর যা তা থেকে বের হয়, যা আকাশ থেকে নামে আর যা তাতে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Asks Today",
          "bn": "আজ আয়াতটি যা চায়"
        },
        "p": [
          {
            "en": "What does the verse ask of a reader now? First, an honest reckoning with ownership. Whatever we call ours sits inside a dominion that, on at-Tabari's reading, has no other owner, so our praise is that of people holding on trust. Second, as-Sa'di's two grounds. Bounty is easy to thank for; justice asks more. When a ruling we did not want falls on us, the praise owed is for a wisdom we may not yet see, acknowledged before it is understood.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি কী চায়? প্রথমত, মালিকানা নিয়ে সৎ হিসাব। আমরা যা কিছুকে নিজের বলি, তা এমন এক রাজত্বের ভেতরে, তাবারীর ব্যাখ্যায় যার আর কোনো মালিক নেই। তাই আমাদের প্রশংসা আমানতদারের প্রশংসা। দ্বিতীয়ত, সা'দীর দুই ভিত্তি। দানের জন্য শুকরিয়া সহজ, ইনসাফ চায় আরও বেশি। অপছন্দের কোনো ফয়সালা যখন আমাদের ওপর আসে, তখন প্রশংসা প্রাপ্য এমন হিকমতের জন্য, যা হয়তো এখনো চোখে পড়েনি। বোঝার আগেই তা স্বীকার করে নিতে হয়।"
          },
          {
            "en": "Third, the clause about the Hereafter gives praise a future. On one reading it is His there as it is here; on another, the people of the Garden will speak it in words the Qur'an has already given them; on as-Sa'di's, it rises from all once His judgement is seen. Read any way, the tongue that says al-hamdu lillah today is practising a sentence that does not end with this life. The two closing names keep the practice steady: what we cannot see in His arrangement, al-Khabir sees, and what we cannot explain, al-Hakim has set in its place.",
            "bn": "তৃতীয়ত, আখিরাতের বাক্যটি প্রশংসাকে একটা ভবিষ্যৎ দেয়। এক ব্যাখ্যায় সেখানেও প্রশংসা তাঁর, যেমন এখানে। আরেক ব্যাখ্যায় জান্নাতবাসীরা তা উচ্চারণ করবে সেই শব্দে, যা কুরআন আগেই তাদের দিয়ে রেখেছে। সা'দীর ব্যাখ্যায়, তাঁর ফয়সালা চোখের সামনে এলে সবার মুখ থেকেই তা উঠে আসবে। যেভাবেই পড়ি, আজ যে জিহ্বা আলহামদুলিল্লাহ বলে, সে এমন এক বাক্যের অনুশীলন করছে, যা এ জীবনে শেষ হয় না। আর শেষের নাম দুটি এ অনুশীলনকে স্থির রাখে: তাঁর ব্যবস্থার যা আমরা দেখি না, আল-খাবীর তা দেখেন; যা আমরা ব্যাখ্যা করতে পারি না, আল-হাকীম তা যথাস্থানে রেখেছেন।"
          }
        ]
      }
    ]
  },
  "34:3": {
    "sections": [
      {
        "h": {
          "en": "The Hour They Waved Away",
          "bn": "যে ক্বিয়ামত তারা উড়িয়ে দিল"
        },
        "p": [
          {
            "en": "The surah opens by praising the Lord of all that is in the heavens and the earth, who knows what penetrates the earth and what rises out of it. Against that opening, a group among them speaks up: the Hour will not come to us. As-Sa'di reads their words as the claim that there is only this worldly life: we die and we live, and nothing more. At-Tabari ties the saying to people who denied that Allah can restore His creation once it has perished, and who mocked the warning they were given.",
            "bn": "সূরা শুরু হয় সেই রবের প্রশংসা দিয়ে, আকাশ ও পৃথিবীতে যা কিছু আছে সবই যাঁর, যিনি জানেন মাটির ভেতরে কী ঢোকে আর তা থেকে কী বের হয়ে আসে। ঠিক এর বিপরীতে একদল বলে ওঠে, ক্বিয়ামত আমাদের কাছে আসবেই না। সাদীর মতে, তাদের কথার মানে হলো, দুনিয়ার এই জীবনটুকুই সব: আমরা মরি, আমরা বাঁচি, এর বেশি কিছু নেই। তাবারী কথাটিকে সেই লোকদের সঙ্গে যুক্ত করেন, যারা অস্বীকার করত যে সৃষ্টি ধ্বংস হয়ে যাওয়ার পর আল্লাহ তাকে আবার ফিরিয়ে আনতে পারেন, আর যে সতর্কবাণী তাদের দেওয়া হয়েছিল তা নিয়ে ঠাট্টা করত।"
          },
          {
            "en": "The reply is not a proof laid out first but a command to swear. Say: Yes, by my Lord, it will surely come to you. As-Sa'di notes that Allah ordered His Messenger to refute their statement, to nullify it, and to take an oath upon the resurrection. Al-Qurtubi names the speakers as the people of Mecca, and relays from Muqatil a report that Abu Sufyan had sworn by al-Lat and al-Uzza that the Hour would never come. So the false oath is answered by a true oath, and that true oath is sworn by the Lord Himself.",
            "bn": "জবাবটা শুরু হয় সাজানো কোনো প্রমাণ দিয়ে নয়, কসম খাওয়ার হুকুম দিয়ে। বলুন, হ্যাঁ, আমার রবের কসম, তা তোমাদের কাছে অবশ্যই আসবে। সাদী বলেন, আল্লাহ তাঁর রাসূলকে আদেশ দিলেন তাদের কথা খণ্ডন করতে, একেবারে বাতিল করে দিতে, আর পুনরুত্থান নিয়ে কসম খেতে। কুরতুবী বলেন, কথাটা বলেছিল মক্কার লোকেরা। মুকাতিল থেকে তিনি একটি বর্ণনাও আনেন: আবু সুফিয়ান লাত ও উযযার নামে কসম খেয়েছিল যে ক্বিয়ামত কখনোই আসবে না। তাই মিথ্যা কসমের জবাব এল সত্য কসমে, আর সেই কসম খাওয়া হলো খোদ রবের নামে।"
          },
          {
            "en": "There is a sharp logic beneath the denial, and al-Qurtubi draws it out. These people grant the first creation — they admit the world had a beginning — yet they reject its repetition. That is self-contradiction: to grant that He began creation, then insist He cannot or will not do it again. When a truthful messenger reports a thing possible and within power, to call him a liar is to claim the impossible. The denial of the Hour is not reasoning; it is refusal dressed as reasoning.",
            "bn": "অস্বীকারের নিচে একটা ধারালো যুক্তি লুকিয়ে আছে, কুরতুবী সেটা খুলে দেখান। এরা প্রথম সৃষ্টি মেনে নেয়, মানে স্বীকার করে যে দুনিয়ার একটা শুরু ছিল। অথচ সেই সৃষ্টি আবার হবে, এটা মানে না। এ তো নিজের কথারই বিরোধিতা: মেনে নেওয়া যে তিনি সৃষ্টি শুরু করেছেন, আবার জোর দিয়ে বলা যে তিনি তা আর করতে পারবেন না বা করবেন না। সত্যবাদী রাসূল যখন এমন কিছুর খবর দেন যা সম্ভব এবং আল্লাহর ক্ষমতার ভেতরে, তখন তাঁকে মিথ্যুক বলা মানে অসম্ভবকেই দাবি করা। তাই ক্বিয়ামত অস্বীকার করা কোনো যুক্তি নয়, যুক্তির পোশাক পরা জেদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Oaths, No Fourth",
          "bn": "তিন শপথ, চতুর্থ নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment by setting this verse inside a small, striking group. This is one of three places in the Qur'an — there is no fourth — where Allah commands His Messenger to swear by his Lord that the resurrection will surely come, because stubborn disbelievers denied it. The first is in Surah Yunus: And they ask you to inform them, Is it true? Say: Yes, by my Lord, it is the truth, and you cannot escape it (10:53).",
            "bn": "ইবন কাসীর আলোচনা শুরু করেন আয়াতটিকে ছোট্ট অথচ চোখে পড়ার মতো এক গুচ্ছে রেখে। কুরআনে মাত্র তিনটি জায়গা আছে, চতুর্থ কোনোটি নেই, যেখানে আল্লাহ তাঁর রাসূলকে হুকুম দিয়েছেন রবের নামে কসম খেয়ে বলতে যে পুনরুত্থান অবশ্যই হবে, কারণ জেদি কাফিররা তা অস্বীকার করত। এ আয়াত তার একটি। প্রথমটি সূরা ইউনুসে: তারা আপনার কাছে জানতে চায়, এ কি সত্য? বলুন, হ্যাঁ, আমার রবের কসম, নিশ্চয় তা সত্য, আর তোমরা তা এড়াতে পারবে না (১০:৫৩)।"
          },
          {
            "en": "The second is this verse. The third is in Surah at-Taghabun: Those who disbelieve claim they will never be resurrected. Say: Yes, by my Lord, you will surely be resurrected, then you will be informed of what you did; and that is easy for Allah (64:7). The pattern is deliberate. Where human denial is loudest, the Qur'an answers not with a longer lecture but with the heaviest speech a believer knows, an oath sworn by the Lord Himself.",
            "bn": "দ্বিতীয়টি এই আয়াত। তৃতীয়টি সূরা তাগাবুনে: কাফিররা দাবি করে তাদের কখনো পুনরুত্থিত করা হবে না। বলুন, হ্যাঁ, আমার রবের কসম, তোমাদের অবশ্যই পুনরুত্থিত করা হবে, তারপর তোমরা যা করেছ তা জানিয়ে দেওয়া হবে, আর তা আল্লাহর পক্ষে সহজ (৬৪:৭)। এ ধারা পরিকল্পিত। মানুষের অস্বীকার যেখানে সবচেয়ে উঁচু গলায়, কুরআন সেখানে লম্বা বক্তৃতা দেয় না। জবাব দেয় মুমিনের জানা সবচেয়ে ভারী কথায়, খোদ রবের নামে খাওয়া কসমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn by the Unseen's Knower",
          "bn": "অদৃশ্যের জ্ঞানীর নামে শপথ"
        },
        "p": [
          {
            "en": "Notice which of His names is fastened to the oath: the Knower of the unseen. Ma'arif al-Qur'an observes that out of all His attributes, all-encompassing knowledge is chosen here precisely because the subject at hand is the deniers of Resurrection. At-Tabari explains that after naming the Hour, Allah turned to glorify Himself as the Knower of what is hidden from the sight of creation, which no eye sees: either what has not yet come to be but will, or what has been and He has shown to none besides Himself.",
            "bn": "খেয়াল করুন, কসমের সঙ্গে তাঁর কোন নামটি জুড়ে দেওয়া হলো: অদৃশ্যের জ্ঞানী। মাআরিফুল কুরআন বলে, তাঁর এত গুণের মধ্যে এখানে সর্বব্যাপী জ্ঞানের গুণটিই বেছে নেওয়ার কারণ, কথা হচ্ছে পুনরুত্থান অস্বীকারকারীদের নিয়ে। তাবারী বলেন, ক্বিয়ামতের উল্লেখ করার পর আল্লাহ নিজের মহিমা ঘোষণা করেন অদৃশ্যের জ্ঞানী বলে। অদৃশ্য মানে সৃষ্টির চোখের আড়ালে যা আছে, কোনো চোখ যা দেখে না: হয় যা এখনো ঘটেনি কিন্তু ঘটবে, নয়তো যা ঘটে গেছে অথচ তিনি নিজে ছাড়া আর কাউকে দেখাননি।"
          },
          {
            "en": "The commentators record that the word was recited in several ways — ʿālim, ʿālimi, and the more intensive ʿallām — and at-Tabari judges all three readings sound and close in meaning, preferring ʿallām as the stronger praise. Behind the grammar lies a single point: the time of the Hour is known to Him alone. It is coming with certainty, yet its appointed moment belongs to the unseen He has kept to Himself. None shares that knowledge, Ma'arif adds — not the nearest angel, nor any prophet.",
            "bn": "তাফসীরকারেরা লিখেছেন, শব্দটি কয়েকভাবে পড়া হয়েছে: আলিম, আলিমি, আর আরও জোরালো আল্লাম। তাবারীর রায়ে তিনটি পাঠই সঠিক এবং অর্থে কাছাকাছি; তবে তিনি আল্লাম পছন্দ করেন, কারণ এতে প্রশংসা বেশি জোরালো। ব্যাকরণের পেছনে কথা একটাই: ক্বিয়ামতের সময় কেবল তিনিই জানেন। তা আসবেই, নিশ্চিত। কিন্তু ঠিক কোন মুহূর্তে, তা সেই অদৃশ্যের অংশ যা তিনি নিজের কাছে রেখে দিয়েছেন। মাআরিফ যোগ করে, এ জ্ঞানে কারও ভাগ নেই, সবচেয়ে কাছের ফেরেশতারও না, কোনো নবীরও না।"
          },
          {
            "en": "As-Sa'di frames the name as the proof itself. If Allah knows the unseen, the things absent from our sight and our knowledge, then how fully must He encompass the seen, the witnessed world laid out in front of us? Whoever truly grants Him that knowledge is bound, by necessity, to affirm the resurrection; for raising the dead is no stranger than the knowledge that already holds every particle. The oath and the name work together: the Lord who swears is the Lord from whom nothing lies hidden.",
            "bn": "সাদীর কাছে এই নামটিই প্রমাণ। আল্লাহ যদি অদৃশ্য জানেন, অর্থাৎ আমাদের চোখ আর জ্ঞানের বাইরে যা আছে, তবে চোখের সামনে বিছানো দৃশ্যমান জগৎ তিনি কতটা পুরোপুরিই না জানেন! যে মন থেকে মানে যে তাঁর এই জ্ঞান আছে, তাকে পুনরুত্থানও মানতেই হয়। কারণ যে জ্ঞান আগে থেকেই প্রতিটি কণাকে ধরে রেখেছে, তার চেয়ে মৃতকে জীবিত করা বেশি আশ্চর্যের কিছু নয়। কসম আর নাম একসঙ্গে কাজ করে: যে রব কসম খাচ্ছেন, তাঁর কাছে কিছুই গোপন নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Speck Slips Away",
          "bn": "একটি অণুও অগোচরে থাকে না"
        },
        "p": [
          {
            "en": "The oath is then sealed with a measure. Not absent from Him is the weight of a dharra in the heavens or in the earth. At-Tabari, al-Qurtubi and the Muyassar all gloss dharra as the weight of a small ant — the tiniest thing that carries any weight at all. The verb la yaʿzub, as Ibn ʿAbbas, Mujahid and Qatadah are reported to say, means that it does not slip away or vanish from Him; it stays plain and present before His knowledge.",
            "bn": "তারপর একটা মাপ এসে কসমটাকে পাকা করে দেয়: আকাশে কিংবা পৃথিবীতে অণুপরিমাণ ওজনও তাঁর অগোচরে থাকে না। তাবারী, কুরতুবী আর মুয়াসসার, সবাই যাররা মানে বলেছেন ছোট্ট পিঁপড়ার ওজন, অর্থাৎ ওজন বলতে কিছু আছে এমন সবচেয়ে ক্ষুদ্র জিনিস। ইবন আব্বাস, মুজাহিদ ও কাতাদা থেকে বর্ণিত আছে, লা ইয়াযুবু মানে তাঁর কাছ থেকে তা সরে যায় না, হারিয়েও যায় না; তাঁর জ্ঞানের সামনে তা স্পষ্ট আর হাজির থাকে।"
          },
          {
            "en": "Then the scale is opened in both directions: nor smaller than that, nor greater. At-Tabari reads this as nothing of a speck's weight, nor anything above it, nor anything below it, escaping Him wherever it may be. The point is not the smallness of the ant but the totality of the reckoning. There is no floor beneath which a thing grows too slight to register, no ceiling above which it grows too vast to hold. The whole range lies open to Him.",
            "bn": "তারপর মাপটা দুই দিকেই খুলে যায়: তার চেয়ে ছোট কিছুও নয়, বড় কিছুও নয়। তাবারী এর অর্থ করেন: অণুপরিমাণ ওজন, তার চেয়ে বেশি বা কম কোনো কিছুই, যেখানেই থাকুক, তাঁর কাছ থেকে এড়িয়ে যায় না। আসল কথা পিঁপড়ার ক্ষুদ্রতা নয়, হিসাবের পূর্ণতা। জিনিস যত ছোটই হোক, এমন কোনো সীমা নেই যার নিচে নামলে তা আর ধরা পড়ে না। যত বড়ই হোক, এমন কোনো সীমা নেই যার উপরে উঠলে তা আর ধরে রাখা যায় না। পুরো পরিসরটাই তাঁর সামনে খোলা।"
          },
          {
            "en": "Ma'arif al-Qur'an shows why this measure answers the deniers so exactly. Their real objection was that a human body, once dead and scattered across the earth as dust, could never be gathered again, each person's particles sorted from every other's. But a knowledge that misses not a single speck's weight, and knows where each particle is and in what state, has already solved the problem they called impossible. They had simply measured His knowledge by the narrow limit of their own.",
            "bn": "মাআরিফুল কুরআন দেখায়, এই মাপটা কেন অস্বীকারকারীদের ঠিক জবাব। তাদের আসল আপত্তি ছিল, মানুষের দেহ একবার মরে ধুলো হয়ে পৃথিবীজুড়ে ছড়িয়ে পড়লে তা আর কখনো জড়ো করা যাবে না, প্রত্যেকের কণা আলাদা করে বাছা যাবে না। কিন্তু যে জ্ঞান একটি অণুর ওজনও বাদ দেয় না, বরং জানে প্রতিটি কণা কোথায় আছে আর কী অবস্থায় আছে, সে জ্ঞান তাদের অসম্ভব বলা সমস্যাটা আগেই মিটিয়ে রেখেছে। তারা কেবল আল্লাহর জ্ঞানকে নিজেদের সংকীর্ণ সীমা দিয়ে মেপেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything in a Clear Record",
          "bn": "সবই এক সুস্পষ্ট কিতাবে"
        },
        "p": [
          {
            "en": "The verse ends by naming where all of this is held: except that it is in a clear Record. The Muyassar and as-Sa'di both identify this clear Record as al-Lawh al-Mahfuz, the Preserved Tablet. At-Tabari describes it as a book that makes plain to whoever looks into it that Allah has set the thing down, counted it and known it, so nothing has slipped from His knowledge. Knowledge and writing meet: what He knows, He has kept written.",
            "bn": "আয়াত শেষ হয় এসব কোথায় রাখা আছে তা জানিয়ে: সবই আছে এক সুস্পষ্ট কিতাবে। মুয়াসসার ও সাদী দুজনেই বলেন, এই সুস্পষ্ট কিতাব হলো লাওহে মাহফুয, অর্থাৎ সংরক্ষিত ফলক। তাবারীর বর্ণনায় এটি এমন কিতাব, যে-ই তাতে চোখ রাখে সে-ই পরিষ্কার দেখতে পায়, আল্লাহ জিনিসটি লিখে রেখেছেন, গুনে রেখেছেন, জেনে রেখেছেন; তাঁর জ্ঞান থেকে কিছুই সরে যায়নি। জ্ঞান আর লেখা এখানে এক হয়ে যায়: তিনি যা জানেন, তা লিখেও রেখেছেন।"
          },
          {
            "en": "A sound report in Sahih Muslim, though the commentators do not tie it to this verse, lights up the same register. ʿAbdullah ibn ʿAmr ibn al-ʿAs said that he heard the Messenger of Allah ﷺ say: Allah ordained the measures of creation fifty thousand years before He created the heavens and the earth, and His Throne was upon the water. The clear Record of 34:3 is of that order, a writing that runs ahead of the created world, not a ledger kept to catch up with it.",
            "bn": "সহীহ মুসলিমে বর্ণিত একটি সহীহ হাদিস একই সুরে কথা বলে, যদিও তাফসীরকারেরা একে এ আয়াতের সঙ্গে জোড়েননি। আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বলেন, তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: আল্লাহ আসমান ও জমিন সৃষ্টির পঞ্চাশ হাজার বছর আগে সৃষ্টিজগতের তাকদির লিখে রেখেছেন, আর তখন তাঁর আরশ ছিল পানির উপর। ৩৪:৩-এর সুস্পষ্ট কিতাবও সেই জাতের: সৃষ্টিজগতের আগেই লেখা, পরে ঘটনা টুকে রাখার খাতা নয়।"
          },
          {
            "en": "This reshapes what a speck's weight means. It is not merely that Allah watches each small thing as it happens, the way an attentive witness might. It is that the whole of it was written beforehand. As-Sa'di gathers them both: His knowledge encompassed it, His pen ran with it, and the clear Record contains it. For whoever denied the Hour, this shuts every exit: the event he waves away is not a guess about the future but an entry already set down.",
            "bn": "এতে অণুপরিমাণ ওজনের মানেই বদলে যায়। ব্যাপারটা শুধু এই নয় যে আল্লাহ প্রতিটি ছোট জিনিস ঘটার সময় দেখেন, যেমন মনোযোগী কোনো সাক্ষী দেখে। আসল কথা, পুরোটাই আগে থেকে লেখা হয়ে আছে। সাদী দুটো কথা একসঙ্গে বলেন: তাঁর জ্ঞান একে ঘিরে রেখেছে, তাঁর কলম তা লিখে গেছে, আর সুস্পষ্ট কিতাবে তা ধরা আছে। যে ক্বিয়ামত অস্বীকার করত, এতে তার পালানোর সব পথ বন্ধ: যে ঘটনাকে সে উড়িয়ে দেয়, তা ভবিষ্যৎ নিয়ে কোনো আন্দাজ নয়, আগেই লিখে রাখা কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "If He Knows, He Can Raise",
          "bn": "জানেন যিনি, ফেরাতেও পারেন তিনি"
        },
        "p": [
          {
            "en": "Here the argument of the verse completes itself, and as-Sa'di states it plainly. He from whose knowledge not a speck's weight escapes — who knows what the earth takes away of the dead and what remains of their bodies — is all the more able to raise them. Their resurrection, he says, is no more wondrous than this encompassing knowledge itself. The harder thing is granted; the easier follows of necessity.",
            "bn": "এখানে এসে আয়াতের যুক্তি পূর্ণ হয়, আর সাদী তা সোজা কথায় বলে দেন। যাঁর জ্ঞান থেকে অণুপরিমাণ ওজনও এড়ায় না, যিনি জানেন মাটি মৃতদের দেহ থেকে কতটুকু খেয়ে নেয় আর কতটুকু বাকি থাকে, তিনি তাদের আবার জীবিত করতে আরও বেশি সক্ষম। সাদী বলেন, তাদের পুনরুত্থান এই সর্বব্যাপী জ্ঞানের চেয়ে বেশি বিস্ময়কর নয়। কঠিনটা যখন মেনে নেওয়া গেল, সহজটা তো মানতেই হবে।"
          },
          {
            "en": "Ibn Kathir puts the same truth in the language of the body. Though bones scatter, break apart and crumble, He knows where each piece has gone, and then He brings them back just as He first created them, for He has knowledge of all things. Mujahid and Qatadah, he notes, read la yaʿzub as nothing being hidden or concealed from Him. The deniers imagined dust beyond recall; the verse answers that nothing is ever beyond His reckoning.",
            "bn": "ইবন কাসীর একই সত্য বলেন দেহের ভাষায়। হাড় ছড়িয়ে পড়ুক, ভেঙে যাক, গুঁড়িয়ে মাটিতে মিশে যাক, তিনি জানেন প্রতিটি টুকরো কোথায় গেছে। তারপর তিনি সেগুলো ফিরিয়ে আনবেন ঠিক যেভাবে প্রথমবার সৃষ্টি করেছিলেন, কারণ তিনি সব কিছু জানেন। ইবন কাসীর এটাও জানান, মুজাহিদ ও কাতাদা লা ইয়াযুবু-র অর্থ করেছেন: তাঁর কাছে কিছুই গোপন নেই, কিছুই আড়ালে নেই। অস্বীকারকারীরা ভেবেছিল, ধুলো আর ফেরানো যায় না। আয়াতের জবাব: কোনো কিছুই কখনো তাঁর হিসাবের বাইরে নয়।"
          },
          {
            "en": "The surah draws out the purpose. The Hour comes that He may reward those who believe and do righteous deeds — for them is forgiveness and noble provision (34:4) — while those who strove against His signs meet a painful punishment (34:5). Ibn Kathir reads this as the two outcomes the record makes possible: favour upon the believers and justice upon the deniers. The exhaustive knowledge is not cold bookkeeping; it is what makes a true and sorted reckoning possible at all.",
            "bn": "সূরা এর উদ্দেশ্যও খুলে বলে। ক্বিয়ামত আসবে, যাতে তিনি প্রতিদান দেন তাদের, যারা ঈমান আনে ও নেক আমল করে; তাদের জন্য আছে মাগফিরাত আর সম্মানজনক রিযিক (৩৪:৪)। আর যারা তাঁর আয়াতকে ব্যর্থ করার চেষ্টা করেছে, তাদের জন্য যন্ত্রণাদায়ক শাস্তি (৩৪:৫)। ইবন কাসীরের মতে, এই লিখে রাখা হিসাবের কারণেই দুই পরিণতি সম্ভব: মুমিনদের প্রতি অনুগ্রহ, অস্বীকারকারীদের প্রতি ইনসাফ। এই পূর্ণ জ্ঞান নিছক নীরস খাতা-লেখা নয়। এর জন্যই সত্যিকারের, ঠিকঠাক বাছাই করা হিসাব আদৌ সম্ভব হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument, Not a Threat",
          "bn": "যুক্তি, কোনো হুমকি নয়"
        },
        "p": [
          {
            "en": "A word is needed about the deniers the verse names. The Qur'an here describes a people who, in the Prophet's own day, mocked the warning and swore the Hour would never come; it answers them, and its answer is an argument sealed with an oath, not a licence against anyone. The verse hands no believer a weapon against a doubting neighbour, no warrant to coerce or despise any living person or community for their unbelief. The reply to denial, as the verse models, is proof, not force.",
            "bn": "আয়াত যে অস্বীকারকারীদের কথা বলছে, তাদের নিয়ে একটা কথা বলা দরকার। কুরআন এখানে এমন এক দলের কথা বলছে, যারা নবীর নিজের যুগে সতর্কবাণী নিয়ে ঠাট্টা করত আর কসম খেয়ে বলত, ক্বিয়ামত কখনো আসবে না। কুরআন তাদের জবাব দেয়, আর সে জবাব কসমে পাকা করা এক যুক্তি, কারও বিরুদ্ধে কোনো ছাড়পত্র নয়। সন্দেহে থাকা প্রতিবেশীর বিরুদ্ধে এ আয়াত কোনো মুমিনের হাতে অস্ত্র তুলে দেয় না। কুফরের কারণে কোনো জীবিত মানুষ বা জনগোষ্ঠীর উপর জোর খাটানো বা তাদের তুচ্ছ করার অনুমতিও দেয় না। আয়াত নিজেই দেখিয়ে দেয়: অস্বীকারের জবাব প্রমাণ, জোর নয়।"
          },
          {
            "en": "This matters, because the register is easily abused. To treat a settled condemnation of mockers in a single scene as permission to condemn particular people today is to misread the verse badly. What the text describes, it describes; it licenses nothing beyond itself. The Prophet ﷺ was told to say Yes, by my Lord, not to force belief on anyone. The certainty of the Hour is a summons to prepare your own soul, and it leaves the judging of hearts to the Knower of the unseen alone.",
            "bn": "কথাটা জরুরি, কারণ এ ধরনের কথার অপব্যবহার খুব সহজ। একটি নির্দিষ্ট ঘটনায় ঠাট্টাকারীদের যে চূড়ান্ত নিন্দা, তাকে আজকের কোনো নির্দিষ্ট মানুষকে নিন্দা করার অনুমতি বানিয়ে নিলে আয়াতটিকে মারাত্মক ভুল বোঝা হয়। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে; এর বাইরে কোনো কিছুর অনুমতি দেয় না। নবী ﷺ-কে বলা হয়েছিল, বলুন, হ্যাঁ, আমার রবের কসম; কারও উপর ঈমান চাপিয়ে দিতে বলা হয়নি। ক্বিয়ামত যে নিশ্চিত, তা আপনাকে নিজের নফসকে তৈরি করার ডাক দেয়, আর অন্তরের বিচার ছেড়ে দেয় কেবল অদৃশ্যের জ্ঞানীর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Reckoning Is Exact",
          "bn": "হিসাব যখন নিখুঁত হয়"
        },
        "p": [
          {
            "en": "For the believer, the measure of a speck's weight turns from argument into comfort and warning at once. The same Qur'an says that whoever does a speck's weight of good will see it, and whoever does a speck's weight of evil will see it (99:7 and 99:8). If the Record misses nothing on the smallest scale, then no quiet kindness is too slight to count, and no hidden wrong is too small to matter. The deed you dismiss as trivial is already on the page.",
            "bn": "মুমিনের কাছে অণুপরিমাণ ওজনের এই মাপ আর শুধু যুক্তি থাকে না; একই সঙ্গে তা সান্ত্বনাও, সতর্কবাণীও। এই কুরআনই বলে, কেউ অণুপরিমাণ ভালো কাজ করলে তা দেখতে পাবে, আর কেউ অণুপরিমাণ মন্দ কাজ করলে তা-ও দেখতে পাবে (৯৯:৭ ও ৯৯:৮)। কিতাব যদি ক্ষুদ্রতম মাপেও কিছু বাদ না দেয়, তবে চুপিচুপি করা কোনো দয়া এত ছোট নয় যে তা গোনায় আসবে না, আর গোপনে করা কোনো অন্যায় এত সামান্য নয় যে তার কোনো দাম নেই। যে আমলকে আপনি তুচ্ছ ভেবে উড়িয়ে দেন, তা আগেই খাতায় উঠে গেছে।"
          },
          {
            "en": "So the verse reshapes how a day is lived. The Hour that is easy to file away as distant has been sworn certain by the Lord; the life that feels unobserved is in truth fully written down. To take this in is to reckon with yourself before the reckoning, to stop waiting on a larger occasion, and to trust that nothing offered to Allah — however small or hidden — is ever lost. He who has kept the speck's weight will not misplace a single sincere act.",
            "bn": "তাই এ আয়াত বদলে দেয় আমাদের দিন কাটানোর ধরন। যে ক্বিয়ামতকে দূরের ব্যাপার ভেবে সরিয়ে রাখা সহজ, রব কসম খেয়ে বলেছেন তা নিশ্চিত। যে জীবনকে মনে হয় কেউ দেখছে না, তার সবটাই আসলে লেখা হয়ে যাচ্ছে। এ কথা মনে গেঁথে নেওয়া মানে হিসাবের দিনের আগেই নিজের হিসাব নেওয়া, বড় কোনো উপলক্ষের অপেক্ষায় বসে না থাকা, আর ভরসা রাখা যে আল্লাহর জন্য করা কোনো কিছুই, যত ছোট বা যত গোপনই হোক, কখনো হারায় না। যিনি অণুর ওজনও ধরে রেখেছেন, তিনি একটি আন্তরিক আমলও হারাবেন না।"
          }
        ]
      }
    ]
  },
  "34:6": {
    "sections": [
      {
        "h": {
          "en": "Strivers Answered by Seers",
          "bn": "বাধাদানকারীর বিপরীতে দ্রষ্টা"
        },
        "p": [
          {
            "en": "Surah Saba opens with praise and with Allah's knowledge of what enters the earth and what rises from it. Then the deniers speak: the Hour will not come to us. The sworn answer stands in 34:3, and 34:4 and 34:5 name its purpose: to reward those who believe and do good, while those who strive against His signs, seeking to frustrate them, face a painful punishment. Then 34:6 opens with a waw and turns to another figure: those who were given knowledge, and what they see.",
            "bn": "সূরা সাবা শুরু হয় প্রশংসা দিয়ে, আর আল্লাহর সেই জ্ঞানের কথা দিয়ে, যা মাটিতে ঢোকা আর মাটি থেকে ওঠা সব কিছু জানে। তারপর অস্বীকারকারীরা মুখ খোলে: কিয়ামত আমাদের কাছে আসবে না। শপথ করে দেওয়া জবাবটি আছে ৩৪:৩ আয়াতে। ৩৪:৪ ও ৩৪:৫ বলে দেয় তার উদ্দেশ্য: যারা ঈমান এনে নেক আমল করে তাদের প্রতিদান দেওয়া, আর যারা তাঁর আয়াতকে ব্যর্থ করার চেষ্টায় দৌড়ঝাঁপ করে তাদের জন্য যন্ত্রণাদায়ক শাস্তি। এরপর ৩৪:৬ একটি ওয়াও দিয়ে শুরু হয়ে অন্য এক দলের দিকে ফেরে: যাদের জ্ঞান দেওয়া হয়েছে, আর তারা কী দেখে।"
          },
          {
            "en": "The commentators read the turn as a deliberate contrast. Al-Qurtubi: after mentioning those who strove to undo prophethood, Allah made clear that those given knowledge see the Qur'an as true. As-Sa'di frames it from the other side. Having mentioned those who deny the resurrection and hold that what was sent down to His Messenger is not the truth, He mentions the state of the servants granted success, the people of knowledge. Ma'arif al-Qur'an likewise reads the verse as speaking of believers, set against those who denied the Qiyamah.",
            "bn": "তাফসীরকারেরা এই মোড়টাকে দেখেন সচেতন বৈপরীত্য হিসেবে। কুরতুবী বলেন, যারা নবুওয়াতকে বাতিল করার চেষ্টা করেছিল তাদের কথা বলার পর আল্লাহ জানিয়ে দিলেন, জ্ঞানপ্রাপ্তরা কুরআনকে সত্য বলে দেখে। সা'দী একই কথা বলেন উল্টো দিক থেকে। যারা পুনরুত্থান অস্বীকার করে আর মনে করে রাসূলের উপর যা নেমেছে তা সত্য নয়, তাদের কথা বলার পর আল্লাহ বলছেন তাওফীকপ্রাপ্ত বান্দাদের অবস্থা, অর্থাৎ জ্ঞানের অধিকারীদের। মাআরিফুল কুরআনও আয়াতটি পড়ে মুমিনদের কথা হিসেবে, যারা কিয়ামত অস্বীকারকারীদের বিপরীতে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Knowledge Was Given",
          "bn": "জ্ঞান কাদের দেওয়া হয়েছিল"
        },
        "p": [
          {
            "en": "At-Tabari's own reading names a particular group. By those given knowledge, he says, Allah meant the Muslims among the People of the Book, such as 'Abdullah ibn Salam and his peers, who had read the Books of Allah revealed before the Furqan. His paraphrase makes the knowledge specific: so that these, who were given knowledge of Allah's Book, the Torah, may see that the Book sent down to you, Muhammad, from your Lord is the truth. On this reading the seeing is a recognition by people who had already read earlier scripture.",
            "bn": "তাবারীর নিজের ব্যাখ্যা একটি নির্দিষ্ট দলের নাম নেয়। তাঁর মতে জ্ঞানপ্রাপ্ত বলতে আল্লাহ বুঝিয়েছেন আহলে কিতাবের মধ্যে যারা মুসলিম হয়েছিলেন তাঁদের, যেমন আবদুল্লাহ ইবন সালাম (রাঃ) ও তাঁর মতো আরও কয়েকজন। ফুরকানের আগে নাজিল হওয়া আল্লাহর কিতাবগুলো তাঁরা পড়েছিলেন। তাবারীর ব্যাখ্যামূলক বাক্যে জ্ঞানটা নির্দিষ্ট হয়ে যায়: আল্লাহর কিতাব তাওরাতের জ্ঞান যাঁদের দেওয়া হয়েছে, তাঁরা যেন দেখেন, হে মুহাম্মাদ, আপনার রবের পক্ষ থেকে আপনার কাছে যে কিতাব নেমেছে তা-ই সত্য। এ ব্যাখ্যায় দেখাটা আসলে চিনে নেওয়া, আগের কিতাব পড়া মানুষের চিনে নেওয়া।"
          },
          {
            "en": "At-Tabari then records a second view, introduced with 'it was said': that they are the Companions of the Messenger of Allah ﷺ. He gives it a chain, through Bishr, Yazid and Sa'id, to Qatada, who said: the Companions of Muhammad. Al-Baghawi has the same pair: first the believers of the People of the Book, 'Abdullah ibn Salam and his companions, then Qatada's view that they are the Companions of Muhammad ﷺ. Al-Qurtubi assigns the two differently, reporting the People of the Book view from Muqatil and the Companions view from Ibn 'Abbas.",
            "bn": "এরপর তাবারী 'বলা হয়েছে' কথাটি দিয়ে দ্বিতীয় একটি মত আনেন: এঁরা আল্লাহর রাসূল ﷺ-এর সাহাবিগণ। মতটির জন্য তিনি সনদও দেন, বিশর, ইয়াযীদ ও সাঈদের মাধ্যমে কাতাদা পর্যন্ত। কাতাদা বলেছেন: মুহাম্মাদের সাহাবিগণ। বাগাভীর কাছেও একই দুটি মত। প্রথমে আহলে কিতাবের মুমিনরা, আবদুল্লাহ ইবন সালাম (রাঃ) ও তাঁর সঙ্গীরা। তারপর কাতাদার মত, এঁরা মুহাম্মাদ ﷺ-এর সাহাবিগণ। কুরতুবী মত দুটির উৎস বলেন অন্যভাবে। আহলে কিতাবের মতটি তিনি আনেন মুকাতিল থেকে, আর সাহাবিদের মতটি ইবন আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "Al-Qurtubi then adds a third view, again with 'it was said': all the Muslims. He calls it the more correct, because of its generality. As-Sa'di does not tie the phrase to any group of the first generation at all; he speaks of the people of knowledge as such, and, as a later section shows, measures belonging by degree. So three answers stand side by side: the believers among the People of the Book, the Companions, and every Muslim, each with its named holders. The verse's own wording names no group.",
            "bn": "কুরতুবী এরপর আবারও 'বলা হয়েছে' দিয়ে তৃতীয় একটি মত যোগ করেন: সব মুসলিম। ব্যাপকতার কারণে তিনি এ মতকেই বেশি সঠিক বলেন। সা'দী শব্দগুচ্ছটিকে প্রথম প্রজন্মের কোনো দলের সঙ্গে বাঁধেনই না। তিনি কথা বলেন জ্ঞানের অধিকারীদের নিয়ে, আর পরের এক অংশে দেখা যাবে, কে তাঁদের মধ্যে পড়ে তা তিনি মাপেন মাত্রা দিয়ে। ফলে তিনটি জবাব পাশাপাশি দাঁড়িয়ে আছে: আহলে কিতাবের মুমিনরা, সাহাবিগণ, আর প্রত্যেক মুসলিম। প্রতিটির পেছনে আছেন নাম-জানা আলিমরা। আয়াতের নিজের শব্দ কোনো দলের নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Before, Seen Then",
          "bn": "আগে জানা, তখন দেখা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse forward, toward the Day itself. He calls it another wisdom, joined to the wisdom before it: the Hour comes so that believers and deniers are each repaid, and also so that those who believed in what was sent down to the messengers, when they witness the Hour arrive and the righteous and the wicked repaid, see then with the certainty of the eye, 'ayn al-yaqin, what they had known in this world from the Books of Allah. Knowledge held by report becomes something seen.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন সামনের দিকে, সেই দিনটির দিকে তাকিয়ে। তিনি একে বলেন আরেকটি হিকমত, আগেরটির সঙ্গে জোড়া। কিয়ামত আসবে যাতে মুমিন ও অস্বীকারকারী প্রত্যেকে প্রতিফল পায়। আরও আসবে এজন্য যে, রাসূলদের উপর যা নেমেছিল তাতে যারা ঈমান এনেছিল, তারা যখন কিয়ামতের আগমন আর নেককার ও বদকারের প্রতিফল নিজের চোখে দেখবে, তখন দুনিয়াতে আল্লাহর কিতাব থেকে যা জেনেছিল, তা দেখবে আইনুল ইয়াকীন দিয়ে, চোখে দেখা নিশ্চয়তায়। শোনা জ্ঞান তখন হয়ে যায় দেখা জিনিস।"
          },
          {
            "en": "He gathers verses for what is said on that Day. The believers say, in 7:43, that the messengers of our Lord came with the truth. In 36:52 it is said: this is what the Most Merciful promised, and the messengers told the truth. And from 30:56: you remained, by the decree of Allah, until the Day of Resurrection, and this is the Day of Resurrection. Ibn Kathir quotes only those words, but in the Qur'an 30:56 opens by naming its speakers: those who were given knowledge and faith, nearly the phrase of this verse.",
            "bn": "সেদিন কী বলা হবে, তার জন্য তিনি কয়েকটি আয়াত একসঙ্গে আনেন। ৭:৪৩ আয়াতে মুমিনরা বলে, আমাদের রবের রাসূলগণ সত্য নিয়েই এসেছিলেন। ৩৬:৫২ আয়াতে বলা হয়: এ-ই তো দয়াময়ের প্রতিশ্রুতি, আর রাসূলগণ সত্যই বলেছিলেন। আর ৩০:৫৬ থেকে: আল্লাহর লিখন অনুযায়ী তোমরা পুনরুত্থান দিবস পর্যন্ত অবস্থান করেছ, আর এই তো পুনরুত্থান দিবস। ইবন কাসীর শুধু এ কথাগুলোই উদ্ধৃত করেন। কিন্তু কুরআনে ৩০:৫৬ আয়াত শুরুই হয় বক্তাদের পরিচয় দিয়ে: যাদের জ্ঞান ও ঈমান দেওয়া হয়েছিল। এ আয়াতের শব্দগুচ্ছের প্রায় হুবহু।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to the Reward, or Fresh",
          "bn": "প্রতিদানের সঙ্গে, না নতুন বাক্য"
        },
        "p": [
          {
            "en": "The grammar of the opening verb, wa-yara, decides how the verse hangs on what comes before. At-Tabari makes it accusative, joined to yajziya in the li-yajziya of 34:4, 'so that He may reward'. His paraphrase reads both as purposes of the record: He set it down in a clear Book so that He may repay the believers and those who strove against Our signs, and so that those given knowledge may see. Ibn Kathir's 'another wisdom, joined to the wisdom before it' also reads it as a further purpose, though he ties it to the Hour's coming.",
            "bn": "শুরুর ক্রিয়া ওয়া-ইয়ারা কীভাবে পড়া হবে, তার উপর নির্ভর করে আয়াতটি আগের কথার সঙ্গে কীভাবে যুক্ত। তাবারী একে নসব অবস্থায় ধরেন, ৩৪:৪ আয়াতের লি-ইয়াজযিয়া, অর্থাৎ 'যাতে তিনি প্রতিদান দেন', তার ইয়াজযিয়ার সঙ্গে জোড়া। তাঁর ব্যাখ্যায় দুটোই লিখে রাখার উদ্দেশ্য। আল্লাহ তা স্পষ্ট কিতাবে লিখে রেখেছেন, যাতে মুমিনদের আর যারা আমার আয়াতের বিরুদ্ধে দৌড়ঝাঁপ করেছে তাদের প্রতিফল দেন, আর যাতে জ্ঞানপ্রাপ্তরা দেখে। ইবন কাসীরের 'আগেরটির সঙ্গে জোড়া আরেকটি হিকমত' কথাতেও এটি বাড়তি এক উদ্দেশ্য, তবে তিনি তা বাঁধেন কিয়ামতের আগমনের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi records the same joining, 'so that He may reward, and so that they may see', from az-Zajjaj and al-Farra', and then questions it. Li-yajziya, he says, attaches to 'it will surely come to you', the sworn promise of the Hour. One cannot say the Hour will come so that those given knowledge see that the Qur'an is true, for they see it as true even if the Hour has not come to them. The sound view, he says, is that the verb is nominative, a new sentence, as al-Qushayri mentioned.",
            "bn": "কুরতুবী একই জোড়ার কথা আনেন যাজ্জাজ ও ফাররা থেকে, 'যাতে প্রতিদান দেন, আর যাতে তারা দেখে'। তারপর এতে আপত্তি তোলেন। তাঁর কথা হলো, লি-ইয়াজযিয়া যুক্ত 'তা অবশ্যই তোমাদের কাছে আসবে' কথার সঙ্গে, অর্থাৎ কিয়ামতের শপথ-করা প্রতিশ্রুতির সঙ্গে। অথচ এমন বলা যায় না যে কিয়ামত আসবে যাতে জ্ঞানপ্রাপ্তরা কুরআনকে সত্য বলে দেখে। কিয়ামত না এলেও তো তারা কুরআনকে সত্য বলেই দেখে। তাঁর মতে সঠিক হলো, ক্রিয়াটি রফা অবস্থায়, নতুন বাক্যের শুরু। কুশাইরী এ কথা উল্লেখ করেছেন।"
          },
          {
            "en": "Then he adds his own 'I say'. If li-yajziya attaches instead to the sense of 'He set it down in a clear Book', the joining reads well: He recorded it also so that those given knowledge may see that the Qur'an is true. And it may also be a new sentence. So al-Qurtubi leaves both open, depending on what 34:4 hangs on, and at-Tabari's paraphrase already uses the record as that anchor. Ibn Kathir's seeing, set beside the objection, belongs to a different moment: it happens at the Hour itself.",
            "bn": "এরপর কুরতুবী যোগ করেন নিজের কথা, 'আমি বলি' দিয়ে। লি-ইয়াজযিয়া যদি বরং যুক্ত হয় 'তিনি তা স্পষ্ট কিতাবে লিখে রেখেছেন' অর্থের সঙ্গে, তবে জোড়াটা সুন্দরভাবেই মেলে: তিনি তা লিখে রেখেছেন এজন্যও যে জ্ঞানপ্রাপ্তরা দেখবে কুরআন সত্য। আবার নতুন বাক্য হওয়াও সম্ভব। অর্থাৎ ৩৪:৪ কিসের সঙ্গে যুক্ত, তার উপর নির্ভর করে কুরতুবী দুটো পথই খোলা রাখেন। তাবারীর ব্যাখ্যা আগেই লিখে রাখাকে সেই ভিত্তি ধরেছে। আর আপত্তির পাশে রাখলে ইবন কাসীরের দেখা অন্য এক মুহূর্তের। তা ঘটে কিয়ামতের সময়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seeing That Is Knowing",
          "bn": "দেখা যখন জানা"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the seeing as knowledge: ar-ru'ya here is in the sense of 'ilm. Al-Muyassar renders the verb accordingly, 'and those who were given knowledge know'. The Arabic still says see, and on this gloss the seeing is of the mind, a conviction firm enough to be called sight. The commentators also make the thing seen explicit. At-Tabari and al-Baghawi say that what was sent down is the Qur'an, and al-Baghawi glosses 'it is the truth' as: that it is from Allah.",
            "bn": "কুরতুবী দেখাকে ব্যাখ্যা করেন জানা দিয়ে: এখানে রু'ইয়া মানে ইলম। মুয়াসসারও ক্রিয়াটির অর্থ করে সেভাবে, 'আর যাদের জ্ঞান দেওয়া হয়েছে তারা জানে'। আরবি শব্দটা কিন্তু দেখাই বলছে। এ ব্যাখ্যায় দেখাটা মনের দেখা, এমন দৃঢ় বিশ্বাস যাকে দৃষ্টি বলা চলে। কী দেখা হচ্ছে, তাফসীরকারেরা তাও স্পষ্ট করেন। তাবারী ও বাগাভী বলেন, যা নাজিল হয়েছে তা কুরআন। আর 'তা-ই সত্য' কথার ব্যাখ্যায় বাগাভী লেখেন: অর্থাৎ তা আল্লাহর কাছ থেকে।"
          },
          {
            "en": "The clause carries a small pronoun between its two parts: alladhi unzila ilayka ... huwa al-haqq, what was sent down to you ... it is the truth. Al-Qurtubi parses it: alladhi is the first object of yara, al-haqq the second, and huwa a separating pronoun, a fasila, which the grammarians of Kufa call 'imad, a support. He allows the nominative as well, subject and predicate, but notes that all the grammarians favour the accusative where the predicate carries the definite article, as al-haqq does.",
            "bn": "বাক্যটির দুই অংশের মাঝে আছে ছোট্ট একটি সর্বনাম: আল্লাযী উনযিলা ইলাইকা ... হুওয়াল হাক্ক, তোমার কাছে যা নাজিল হয়েছে ... তা-ই সত্য। কুরতুবী এর গঠন খুলে বলেন। আল্লাযী ইয়ারা ক্রিয়ার প্রথম কর্ম, আল-হাক্ক দ্বিতীয় কর্ম, আর হুওয়া মাঝখানের পৃথককারী সর্বনাম, ফাসিলা। কূফার নাহবিদরা একে বলেন ইমাদ, অর্থাৎ ঠেস। তিনি রফা পড়াকেও বৈধ বলেন, উদ্দেশ্য ও বিধেয় হিসেবে। তবে জানান, বিধেয়তে আলিফ-লাম থাকলে, যেমন আল-হাক্কে আছে, সব নাহবিদের কাছে নসবই বেশি প্রচলিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Roads to Certainty",
          "bn": "ইয়াকীনে পৌঁছার পাঁচ পথ"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what 'it is the truth' means: the truth is confined to it, and whatever opposes and contradicts it is falsehood, because they have reached in knowledge the degree of certainty, yaqin. The knowers, on his reading, do not merely find the revelation plausible. They see it as the measure. Then he asks how they reached that certainty, and answers that they were sure of the truth of its reports from many directions, which he goes on to list.",
            "bn": "'তা-ই সত্য' কথার অর্থ সা'দী খুলে বলেন: সত্য কেবল এর মধ্যেই সীমাবদ্ধ, আর যা কিছু এর বিরোধী ও এর সঙ্গে সাংঘর্ষিক, তা বাতিল। কারণ জ্ঞানে তাঁরা পৌঁছে গেছেন ইয়াকীনের স্তরে, পূর্ণ নিশ্চয়তায়। তাঁর ব্যাখ্যায় জ্ঞানীরা ওহিকে শুধু সম্ভবত সত্য মনে করেন না। তাঁরা একেই মাপকাঠি হিসেবে দেখেন। এরপর সা'দী প্রশ্ন তোলেন, এ নিশ্চয়তায় তাঁরা পৌঁছলেন কীভাবে। জবাবে বলেন, এর দেওয়া খবরের সত্যতায় তাঁরা নিশ্চিত হয়েছেন নানা দিক থেকে। তারপর দিকগুলো একে একে গোনান।"
          },
          {
            "en": "First, their knowledge of the truthfulness of the one who brought the news. Second, its agreement with things as they actually happen, and with the earlier Books. Third, what they witness of its reports coming to pass before their eyes. Fourth, the great signs they see in the horizons and in themselves that point to it, a phrase in the wording of 41:53, which ends its own clause on al-haqq. Fifth, its agreement with what His names and attributes indicate. The certainty does not rest on one pillar.",
            "bn": "এক, যিনি খবর এনেছেন তাঁর সত্যবাদিতা সম্পর্কে তাঁদের জ্ঞান। দুই, বাস্তবে যা ঘটে তার সঙ্গে এবং আগের কিতাবগুলোর সঙ্গে এর মিল। তিন, এর দেওয়া খবরগুলো চোখের সামনে সত্য হয়ে ঘটতে দেখা। চার, দিগন্তে ও নিজেদের ভেতরে যে মহান নিদর্শনগুলো তাঁরা দেখেন, যা এর দিকেই ইঙ্গিত করে। কথাটি ৪১:৫৩ আয়াতের শব্দে বলা, আর সে আয়াতের বাক্যও শেষ হয় আল-হাক্ক শব্দে। পাঁচ, আল্লাহর নাম ও গুণাবলি যা নির্দেশ করে, তার সঙ্গে এর মিল। নিশ্চয়তা তাই একটিমাত্র খুঁটির উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Road to Its Owner",
          "bn": "পথটি যাঁর, তাঁর কাছে"
        },
        "p": [
          {
            "en": "Wa-yahdi: and it guides. At-Tabari, al-Baghawi and al-Qurtubi make the Qur'an the subject, and the path Islam. At-Tabari says whom it guides: it directs whoever follows it and acts by what is in it to the way of Allah, and he sums up that the Book sent down to Muhammad guides to Islam. As-Sa'di folds the guidance into the seeing: the people of knowledge also see, in its commands and prohibitions, that it guides to the path. Either way, the verse adds a second claim to the first: true as report, a road as command.",
            "bn": "ওয়া-ইয়াহদী: আর তা পথ দেখায়। তাবারী, বাগাভী ও কুরতুবী এ ক্রিয়ার কর্তা ধরেন কুরআনকে, আর পথটি ইসলাম। কাকে পথ দেখায়, তাবারী তাও বলেন: যে এর অনুসরণ করে আর এতে যা আছে সে অনুযায়ী আমল করে, তাকে এটি আল্লাহর পথের দিশা দেয়। তাঁর সারকথা, মুহাম্মাদ ﷺ-এর উপর নাজিল হওয়া কিতাব ইসলামের দিকে পথ দেখায়। সা'দী এই পথ দেখানোকে দেখার মধ্যেই রাখেন। জ্ঞানীরা এর আদেশ-নিষেধেও দেখেন যে তা সরল পথে নিয়ে যায়। যেভাবেই পড়ি, আয়াত প্রথম দাবির সঙ্গে দ্বিতীয়টি যোগ করে: খবর হিসেবে সত্য, আদেশ হিসেবে পথ।"
          },
          {
            "en": "The path belongs to al-'Aziz al-Hamid. At-Tabari: mighty in His vengeance on His enemies, praiseworthy among His creation for the favours He has placed with them. Ibn Kathir: the Mighty is the One whose majesty is beyond reach, who is neither overcome nor resisted but has subdued everything; the Praiseworthy is praised in all His words, deeds, law and decree. Al-Muyassar keeps nearly the same wording. Al-Qurtubi says what each name rules out: al-'Aziz shows He cannot be overcome, al-Hamid that no attribute of incapacity befits Him.",
            "bn": "পথটি আল-আযীয আল-হামীদের। তাবারী বলেন: শত্রুদের থেকে প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী, আর সৃষ্টির কাছে প্রশংসিত, কারণ তাদের উপর ছড়িয়ে আছে তাঁর অনুগ্রহ ও নিয়ামত। ইবন কাসীর বলেন: আল-আযীয তিনি, যাঁর মহিমার নাগাল কেউ পায় না। কেউ তাঁকে পরাস্ত করতে পারে না, বাধা দিতেও পারে না, বরং সব কিছুই তাঁর অধীন। আল-হামীদ তিনি, যিনি তাঁর সব কথা, কাজ, শরীআত ও তাকদীরে প্রশংসিত। মুয়াসসারের ভাষাও প্রায় একই। কুরতুবী বলেন, প্রতিটি নাম কী নাকচ করে। আল-আযীয বোঝায় তাঁকে হারানো যায় না, আর আল-হামীদ বোঝায় অক্ষমতার কোনো গুণ তাঁর শানে মানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Path Asks For",
          "bn": "এ পথ যা চায়"
        },
        "p": [
          {
            "en": "As-Sa'di then says what the guidance looks like in a life. The path the people of knowledge see commands every trait that purifies the soul, grows the reward and benefits the doer and others too: truthfulness, sincerity, kindness to parents, keeping the ties of kinship, and doing good to all creation. It forbids every ugly trait that soils the soul, wipes out reward and brings sin and burden: associating partners with Allah, fornication, usury, and wrongdoing against people's lives, property and honour.",
            "bn": "জীবনে এই পথ দেখানো কেমন চেহারা নেয়, সা'দী তা বলেন। জ্ঞানীরা যে পথ দেখেন, তা এমন প্রতিটি গুণের আদেশ দেয় যা নফসকে পবিত্র করে, নেকি বাড়ায়, আর আমলকারী ও অন্যদের উপকারে আসে: সত্যবাদিতা, ইখলাস, মা-বাবার সঙ্গে সদ্ব্যবহার, আত্মীয়তার সম্পর্ক রক্ষা, আর সব সৃষ্টির প্রতি ইহসান। আবার এমন প্রতিটি মন্দ স্বভাব থেকে নিষেধ করে, যা নফসকে মলিন করে, নেকি নষ্ট করে, আর গুনাহ ও বোঝা চাপায়: শিরক, যিনা, সুদ, আর মানুষের জান, মাল ও সম্মানের উপর জুলুম।"
          },
          {
            "en": "He closes with a word about knowledge itself. The verse is a merit and a distinction for the people of knowledge, and a mark by which they are known. The greater a servant's knowledge and acceptance of what the Messenger ﷺ brought, and the greater his grasp of the wisdom in its commands and prohibitions, the more he is among those whom Allah made a proof for that message, citing them against the stubborn deniers, as in this verse and others. On this account belonging is a matter of degree.",
            "bn": "শেষে সা'দী জ্ঞান নিয়েই একটি কথা বলেন। এ আয়াত জ্ঞানের অধিকারীদের মর্যাদা ও শ্রেষ্ঠত্বের কথা, আর তাঁদের চেনার একটি আলামত। রাসূল ﷺ যা এনেছেন, তার খবরের ব্যাপারে কোনো বান্দার জ্ঞান ও বিশ্বাস যত বেশি হয়, তার আদেশ-নিষেধের হিকমত সে যত গভীরভাবে বোঝে, ততই সে তাঁদের দলে পড়ে, যাঁদের আল্লাহ সে বার্তার পক্ষে দলিল বানিয়েছেন। এ আয়াতে ও অন্য আয়াতে আল্লাহ জেদি অস্বীকারকারীদের বিরুদ্ধে তাঁদেরকেই প্রমাণ হিসেবে পেশ করেন। এ হিসাবে তাঁদের দলে পড়া মাত্রার ব্যাপার।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Verse Draws Lines",
          "bn": "আয়াতটি যেখানে থামে"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a hadith to it, and none gives an occasion of revelation, so the verse is read here in its placement. That placement sets the knowers beside the deniers: those of 34:5, who strive against the signs to frustrate them, and those of 34:7 and 34:8, who mock the messenger as a forger of lies or a madman. The verse describes what the text describes. It licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, শানে নুযূলও বলেনি। তাই আয়াতটি এখানে পড়া হয়েছে তার অবস্থান দেখে। সে অবস্থান জ্ঞানীদের দাঁড় করায় অস্বীকারকারীদের পাশে। ৩৪:৫ আয়াতের সেই লোকেরা, যারা আয়াতকে ব্যর্থ করতে দৌড়ঝাঁপ করে। আর ৩৪:৭ ও ৩৪:৮ আয়াতের লোকেরা, যারা রাসূলকে ঠাট্টা করে বলে, সে হয় মিথ্যা বানায়, নয়তো পাগল। আয়াতটি বর্ণনা করে কেবল তা-ই, যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "Nor is it a tool for sorting scholars today, for naming a circle 'those given knowledge' and dismissing another. The commentators could not agree on whom it first meant, and al-Qurtubi's preferred view opens it to every Muslim. As-Sa'di's measure turns inward: knowledge and acceptance of what the Messenger ﷺ brought, and grasp of the wisdom of its commands. The question the verse leaves the reader is not who else sees, but what I see when I read it, and whether I walk the path I see.",
            "bn": "আজকের আলিমদের ভাগ করার হাতিয়ারও এ আয়াত নয়, যাতে এক দলকে 'জ্ঞানপ্রাপ্ত' বলে আরেক দলকে উড়িয়ে দেওয়া যায়। প্রথমে কাদের বোঝানো হয়েছিল, তাফসীরকারেরা নিজেরাই তাতে একমত হননি। আর কুরতুবী যে মতকে বেশি সঠিক বলেছেন, তা আয়াতটিকে প্রত্যেক মুসলিমের জন্য খুলে দেয়। সা'দীর মাপকাঠি ফেরে নিজের দিকে: রাসূল ﷺ যা এনেছেন তার জ্ঞান ও তাতে বিশ্বাস, আর তাঁর আদেশের হিকমত বোঝা। আয়াত পাঠকের সামনে যে প্রশ্ন রেখে যায়, তা অন্য কে দেখে তা নয়। প্রশ্ন হলো, পড়ার সময় আমি কী দেখি, আর যে পথ দেখি, তাতে হাঁটি কি না।"
          }
        ]
      }
    ]
  },
  "34:7": {
    "sections": [
      {
        "h": {
          "en": "After the Seers, the Scoffers",
          "bn": "যারা দেখে, তারপর যারা হাসে"
        },
        "p": [
          {
            "en": "Wa qala alladhina kafaru: and those who disbelieve said. The verse just before, 34:6, showed people who were given knowledge and who see that what came down to the Prophet ﷺ is the truth. Now the other side speaks. Al-Qurtubi ties the speakers to words already heard in the surah: this is a report, he says, about those who said, 'The Hour will not come to us.' In 34:3 that was a flat denial. Here the same denial has become something to entertain other people with.",
            "bn": "ওয়া কালাল্লাযীনা কাফারূ: আর যারা কুফরি করেছে তারা বলল। ঠিক আগের আয়াত ৩৪:৬ দেখিয়েছে জ্ঞানপ্রাপ্ত মানুষদের, যারা দেখে যে নবী ﷺ-এর কাছে যা নেমেছে তা সত্য। এবার মুখ খোলে অন্য পক্ষ। এরা কারা, কুরতুবী তা সূরার আগের কথার সঙ্গে মিলিয়ে দেন: যারা বলেছিল 'কিয়ামত আমাদের কাছে আসবে না', এ খবর তাদেরই। ৩৪:৩ আয়াতে সেটা ছিল সোজাসাপ্টা অস্বীকার। এখানে সেই অস্বীকারই হয়ে গেছে অন্যদের আমোদ জোগানোর জিনিস।"
          },
          {
            "en": "At-Tabari has them say it among themselves: shall we point you, people, to a man? Al-Muyassar and as-Sa'di read it the same way. Qatada, in at-Tabari's chain, says who they were: the idolaters of Quraysh, and the idolaters among the people. The man is not addressed, only talked about, and al-Baghawi, al-Muyassar and as-Sa'di each say who is meant: Muhammad ﷺ. Before the message is ever discussed, the verse lets us overhear how it was being passed on.",
            "bn": "তাবারীর ব্যাখ্যায় কথাটা তারা বলছে একে অন্যকে: ওহে লোকেরা, তোমাদের কি এক ব্যক্তির সন্ধান দেব? মুয়াসসার আর সা'দীও একে তাদের নিজেদের মধ্যকার কথা হিসেবে পড়েন। তারা কারা, তাবারীর সনদে কাতাদা তা বলে দেন: কুরাইশের মুশরিকেরা, আর মানুষের মধ্যে যারা মুশরিক। যাঁর কথা হচ্ছে, তাঁকে কেউ কিছু বলছে না, শুধু তাঁকে নিয়ে বলছে। তিনি যে মুহাম্মাদ ﷺ, বাগাভী, মুয়াসসার ও সা'দী তিনজনই তা জানিয়ে দেন। বার্তাটা নিয়ে কোনো আলোচনা শুরুর আগেই আয়াত আমাদের শুনিয়ে দেয়, লোকের মুখে মুখে সেটা কীভাবে ছড়াচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Line, Several Tones",
          "bn": "এক বাক্যে কয়েক রকম সুর"
        },
        "p": [
          {
            "en": "The verse says only that they said it. How they said it the commentators draw out, and each puts the weight somewhere different. At-Tabari hears wonder: they marvelled at his promising them a raising after death. Al-Baghawi has them denying the raising and marvelling at it. Ibn Kathir names two things, that they thought the coming of the Hour far-fetched and that they mocked the Messenger ﷺ for telling of it. Al-Muyassar says it was said in mockery, out of the excess of their denial, and al-Qurtubi too traces it to that excess.",
            "bn": "আয়াত শুধু এটুকু বলে যে তারা কথাটা বলেছিল। কোন সুরে বলেছিল, সেটা খুলে দেখান তাফসীরকারেরা, আর একেকজন জোর দেন একেক জায়গায়। তাবারী শোনেন বিস্ময়: মৃত্যুর পর তাদের আবার ওঠানো হবে, এ প্রতিশ্রুতি শুনে তারা অবাক হয়েছিল। বাগাভীর কথায় তারা পুনরুত্থান অস্বীকার করছিল, আবার তা নিয়ে অবাকও হচ্ছিল। ইবন কাসীর দুটি জিনিস ধরেন: কিয়ামত আসাকে তারা অসম্ভব ভাবত, আর সে খবর দেওয়ার জন্য রাসূল ﷺ-কে নিয়ে ঠাট্টা করত। মুয়াসসার বলে, কথাটা ছিল বিদ্রূপ, এসেছিল চরম অস্বীকার থেকে। কুরতুবীও এর মূলে সেই চরম অস্বীকারই দেখেন।"
          },
          {
            "en": "As-Sa'di puts three together in one line: they said it by way of denial, of ridicule, and of thinking it far-fetched. Ma'arif al-Qur'an calls it an exercise of mockery, something they used to say, and gives it a voice: 'come, let us identify an unusual person for your benefit'. These are not rival readings of a hard word. They describe one sentence that can carry denial, disbelief and a laugh at once, and none of the commentators sets his own tone against another's.",
            "bn": "সা'দী এক লাইনেই তিনটিকে একসঙ্গে আনেন: তারা কথাটা বলেছিল অস্বীকার করে, বিদ্রূপ করে, আর ব্যাপারটাকে অসম্ভব ভেবে। মাআরিফুল কুরআন একে বলে বিদ্রূপেরই চর্চা, যা তারা বলে বেড়াত, আর তাদের মুখে কথাটা বসিয়ে দেয় এভাবে: 'এসো, তোমাদের উপকারের জন্য এক আজব মানুষ চিনিয়ে দিই'। এগুলো কোনো কঠিন শব্দের পরস্পরবিরোধী ব্যাখ্যা নয়। বাক্য একটাই, আর তাতে অস্বীকার, অবিশ্বাস আর হাসি একসঙ্গে থাকতে পারে। তাফসীরকারদের কেউ নিজের শোনা সুরকে অন্যের বিপরীতে দাঁড় করান না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stranger They Knew Well",
          "bn": "চেনা মানুষ, অচেনার ভান"
        },
        "p": [
          {
            "en": "The sharpest question about this verse concerns one small word, rajul, a man. Al-Qurtubi passes on how az-Zamakhshari put it. The Messenger of Allah ﷺ was well known, a landmark among Quraysh, and his news of the raising was common talk among them. So why did they speak of him as some man, without saying who, and offer to point him out, the way one points to an unknown person in an unknown matter?",
            "bn": "এ আয়াত নিয়ে সবচেয়ে ধারালো প্রশ্নটা ছোট্ট একটা শব্দ ঘিরে: রাজুল, এক লোক। যামাখশারী প্রশ্নটা যেভাবে তুলেছেন, কুরতুবী তা উদ্ধৃত করেন। রাসূলুল্লাহ ﷺ কুরাইশের মধ্যে সুপরিচিত ছিলেন, সবার চেনা এক মানুষ। তিনি যে পুনরুত্থানের খবর দেন, সেটাও তাদের মধ্যে ছড়িয়ে ছিল। তাহলে কে তা না বলে তারা কেন বলল 'এক লোক'? কেন এমনভাবে তাঁর সন্ধান দিতে চাইল, যেভাবে অজানা কোনো ব্যাপারে অচেনা কারও সন্ধান দেওয়া হয়?"
          },
          {
            "en": "His answer is that they meant it as jeering, mockery and ridicule. They gave it the shape of the riddles people put to each other for laughter and amusement, pretending not to know him or what he was about. The missing name is the joke. On this reading the word rajul does not show that they lacked information. It shows what they chose to do with the information they had.",
            "bn": "তাঁর উত্তর হলো, তাদের উদ্দেশ্য ছিল টিটকারি, ঠাট্টা আর উপহাস। হাসি-তামাশার জন্য মানুষ একে অন্যকে যেমন ধাঁধা ধরে, কথাটাকে তারা সেই ছাঁচে ঢেলেছিল। ভান করেছিল, যেন তাঁকেও চেনে না, তাঁর ব্যাপারটাও জানে না। নামটা না বলাই এখানে তামাশা। এভাবে পড়লে রাজুল শব্দটা তাদের না জানার প্রমাণ নয়। যা জানত তা দিয়ে তারা কী করল, শব্দটা সেটাই দেখায়।"
          },
          {
            "en": "Ma'arif al-Qur'an says much the same: the people deriding him knew him perfectly well, yet spoke as if they knew nothing else about him except that he tells people the dead will rise, and they chose that manner on purpose. As-Sa'di describes what the talk was meant to make of him: a man who had brought something strange, until he became, in their claim, a show to look at and a wonder to laugh at. 'In their claim' is as-Sa'di's own guard, and it matters. The picture belongs to the mockers, not to him.",
            "bn": "মাআরিফুল কুরআনও প্রায় একই কথা বলে: যারা তাঁকে নিয়ে হাসছিল, তারা তাঁকে খুব ভালো করেই চিনত। তবু এমনভাবে বলল, যেন মৃতরা আবার জীবিত হবে, এ খবর দেওয়া ছাড়া তাঁর সম্পর্কে আর কিছুই জানে না। আর এ ঢঙটা তারা বেছে নিয়েছিল ইচ্ছা করেই। এসব কথায় তারা তাঁকে কী বানাতে চেয়েছিল, সা'দী তা বলেন: এমন এক লোক, যে অদ্ভুত কিছু নিয়ে এসেছে, শেষে তাদের দাবিমতে সে হয়ে গেছে তাকিয়ে দেখার তামাশা আর হাসাহাসির আজব জিনিস। 'তাদের দাবিমতে' কথাটা সা'দীর নিজের দেওয়া বাঁধ, আর সেটা জরুরি। ছবিটা বিদ্রূপকারীদের আঁকা, তাঁর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Torn With Every Tearing",
          "bn": "ছিঁড়ে একেবারে ছড়িয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Idha muzziqtum kulla mumazzaq: when you have been torn with every tearing. Al-Qurtubi explains the word from daily life. Mazq is the ripping of things, and a torn garment is called maziq, mamzuq, mutamazziq or mumazzaq. Here he gives the sense as scattering: when you have been scattered with every scattering. Al-Baghawi keeps both ideas, cut up completely and scattered completely, and adds where it ends: you have become dust. Ma'arif al-Qur'an likewise speaks of the body coming apart until all its particles are dispersed separately.",
            "bn": "ইযা মুযযিকতুম কুল্লা মুমাযযাক: যখন তোমরা ছিঁড়ে সম্পূর্ণ ছিন্নভিন্ন হয়ে যাবে। কুরতুবী শব্দটা বোঝান রোজকার জীবন থেকে। মাযক মানে কোনো কিছু ছিঁড়ে ফেলা। ছেঁড়া কাপড়কে বলা হয় মাযীক, মামযূক, মুতামাযযিক বা মুমাযযাক। এখানে অর্থটা তিনি করেন ছড়িয়ে যাওয়া দিয়ে: যখন তোমরা পুরোপুরি ছড়িয়ে পড়বে। বাগাভী দুটি ভাবই রাখেন, সম্পূর্ণ কেটে টুকরো হওয়া আর সম্পূর্ণ ছড়িয়ে যাওয়া। শেষটা কোথায়, তা-ও বলেন: তোমরা মাটি হয়ে গেছ। মাআরিফুল কুরআনও বলে শরীর এমনভাবে ভেঙে যাওয়ার কথা, যেখানে তার প্রতিটি কণা আলাদা হয়ে ছড়িয়ে পড়ে।"
          },
          {
            "en": "The early voices in at-Tabari describe how a body comes to that state. Qatada: when the earth has consumed you and you have become crumbled remains and bones, and beasts and birds have torn you. Ibn Zayd: when you have worn away and become bones, dust and crumbled remains, and that, he says, is every tearing. Ibn Kathir looks at how far it goes: your bodies have been scattered in the earth and have gone every way in it.",
            "bn": "শরীর কীভাবে সে অবস্থায় পৌঁছায়, তাবারীর বর্ণনায় আগের যুগের আলেমেরা তা বলেন। কাতাদা: যখন মাটি তোমাদের খেয়ে ফেলবে, তোমরা হয়ে যাবে গুঁড়ো হওয়া অবশেষ আর হাড়, আর হিংস্র প্রাণী ও পাখি তোমাদের ছিঁড়ে ফেলবে। ইবন যায়দ: যখন তোমরা ক্ষয়ে গিয়ে হাড়, মাটি আর গুঁড়ো হয়ে যাবে। তাঁর কথায়, সম্পূর্ণ ছিন্নভিন্ন হওয়া মানে এটাই। ইবন কাসীর দেখেন ব্যাপারটা কত দূর গড়ায়: তোমাদের দেহ জমিনে ছড়িয়ে পড়েছে, আর তার ভেতর নানা দিকে চলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back as You Were, Made New",
          "bn": "আগের মতোই, তবু নতুন সৃষ্টি"
        },
        "p": [
          {
            "en": "Innakum la-fi khalqin jadid: you will surely be in a new creation. At-Tabari explains: you will come back as you were before death, created anew, so that 'as you were' and 'new' stand side by side. Qatada says simply that you will be given life and raised. Ibn Kathir adds provision to life: you will return alive, provided for, after all that. Al-Muyassar names the place, raised alive from your graves. Ma'arif al-Qur'an has it that you will be reshaped into the form you once were and made to stand up alive.",
            "bn": "ইন্নাকুম লাফী খালকিন জাদীদ: তোমরা অবশ্যই থাকবে নতুন এক সৃষ্টিতে। তাবারী বোঝান: মৃত্যুর আগে যেমন ছিলে, নতুন সৃষ্টি হয়ে তেমনই ফিরে আসবে। 'আগের মতো' আর 'নতুন', দুটি কথা তিনি পাশাপাশি রাখেন। কাতাদা সোজা কথায় বলেন, তোমাদের জীবন দেওয়া হবে, আবার ওঠানো হবে। ইবন কাসীর জীবনের সঙ্গে রিযিকও যোগ করেন: এত কিছুর পর তোমরা জীবিত হয়ে ফিরবে, রিযিকও পাবে। মুয়াসসার জায়গাটাও বলে দেয়: কবর থেকে জীবিত করে ওঠানো হবে। মাআরিফুল কুরআনের ভাষায়, একদিন যে আকৃতিতে ছিলে, সে আকৃতিতেই আবার গড়ে তোমাদের জীবিত দাঁড় করানো হবে।"
          },
          {
            "en": "Several of them also dwell on the order of events. At-Tabari says 'after' twice: after you have been cut to pieces in the earth, and after you have become crumbled remains in the dust, you will come back. Ibn Kathir explains innakum itself as 'that is, after this condition', and closes with 'after that' once more. Al-Qurtubi puts the whole message briefly: he says to you that you will be raised after decay in the graves. Ma'arif al-Qur'an has the mockers say it too, 'even after all that'. None of them softens the tearing to make the return easier to believe.",
            "bn": "কোনটার পর কোনটা, সেদিকেও কয়েকজন নজর দেন। তাবারী 'পর' কথাটা দুবার বলেন: জমিনে টুকরো টুকরো হয়ে যাওয়ার পর, আর মাটিতে গুঁড়ো হয়ে যাওয়ার পর তোমরা ফিরে আসবে। ইবন কাসীর ইন্নাকুম শব্দটাই বোঝান 'অর্থাৎ এ অবস্থার পর' বলে, শেষে আবারও বলেন 'এর পর'। কুরতুবী পুরো খবরটা অল্প কথায় বলেন: তিনি তোমাদের বলেন, কবরে পচে যাওয়ার পর তোমাদের আবার ওঠানো হবে। মাআরিফুল কুরআনে বিদ্রূপকারীদের মুখেও সেই কথা, 'এত কিছুর পরও'। ফিরে আসাটা বিশ্বাস করা সহজ হবে, এই ভেবে তাঁদের কেউ ছিন্নভিন্ন হওয়ার কথাটা হালকা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Promise Inside the Jeer",
          "bn": "ঠাট্টার ভেতরেই রয়ে গেল প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Idha, when, has to hang on some word in the sentence, and al-Qurtubi goes through the candidates. It cannot be 'he tells you', because he is not telling them at the time they are torn. It cannot be what follows inna, because that does not act on what stands before it. An-Nahhas ties it to the tearing. Al-Mahdawi does not accept that, since the tearing is annexed to idha and so cannot govern it. Some allowed it by taking idha as a conditional, a use al-Qurtubi says is found mostly in poetry. Az-Zajjaj allowed an unspoken verb: when you are torn completely, you will be raised.",
            "bn": "ইযা, অর্থাৎ 'যখন', শব্দটা বাক্যের কোন কথার সঙ্গে বাঁধা, কুরতুবী তা একে একে খতিয়ে দেখেন। 'তোমাদের খবর দেয়' কথাটার সঙ্গে বাঁধা যায় না, কারণ খবরটা তিনি ছিন্নভিন্ন হওয়ার সময়ে দিচ্ছেন না। ইন্না শব্দের পরের অংশের সঙ্গেও না, কারণ সে অংশ নিজের আগের কথার উপর কাজ করে না। নাহহাস একে বাঁধেন ছিন্নভিন্ন হওয়ার সঙ্গে। মাহদাবী তা মানেন না, কারণ ওই ক্রিয়াটা ইযা শব্দের সঙ্গেই জুড়ে আছে, তাই তার উপর কাজ করতে পারে না। কেউ কেউ ইযাকে শর্তের অর্থে ধরে এর সুযোগ দেন, তবে কুরতুবীর কথায় এমন ব্যবহার বেশির ভাগই কবিতায়। যাজ্জাজ একটা উহ্য ক্রিয়া ধরার সুযোগ রাখেন: যখন তোমরা সম্পূর্ণ ছিন্নভিন্ন হবে, তোমাদের ওঠানো হবে।"
          },
          {
            "en": "At-Tabari takes up a later word, innakum, you will surely be. After 'he tells you' one might expect annakum, with a fatha. The verse has a kasra instead: 'he tells you' is not made to govern it, and the clause begins afresh. His reason is that news is a report and a saying, so the kasra quotes by the sense of 'he tells you' and not by its wording, as though it were said: he says to you, 'You will surely be in a new creation.' Al-Baghawi and al-Qurtubi also gloss the telling as 'he says to you'. So the closing words are heard as the man's own.",
            "bn": "তাবারী কথা বলেন পরের একটা শব্দ নিয়ে, ইন্নাকুম, অর্থাৎ 'তোমরা অবশ্যই'। 'তোমাদের খবর দেয়' কথাটার পর ফাতহা দিয়ে আন্নাকুম আসবে, এমনটা মনে হতে পারে। আয়াতে এসেছে কাসরা: 'খবর দেয়' কথাটাকে এর উপর কাজ করতে দেওয়া হয়নি, বাক্যাংশটা শুরু হয়েছে নতুন করে। কারণ হিসেবে তিনি বলেন, সংবাদ মানেই খবর আর কথা। তাই কাসরা এখানে উদ্ধৃতি বোঝায় 'খবর দেয়' কথাটার অর্থ ধরে, শব্দ ধরে নয়, যেন বলা হলো: সে তোমাদের বলে, 'তোমরা অবশ্যই নতুন এক সৃষ্টিতে থাকবে।' বাগাভী আর কুরতুবীও খবর দেওয়াকে বোঝান 'তোমাদের বলে' দিয়ে। তাই শেষ কথাগুলো শোনা যায় সেই মানুষটির নিজের কথা হিসেবে।"
          },
          {
            "en": "What the line says, then, was truly his message. Ma'arif al-Qur'an writes that the Prophet ﷺ used to tell people that the Hour will come and the dead will live again, and urged them to put their faith in it. Az-Zamakhshari, as al-Qurtubi quotes him, says his news of the raising was common talk among Quraysh. What the mockers added was the tone. Under it the promise is all there: the body comes apart completely, and after that comes a new creation.",
            "bn": "তাহলে বাক্যটা যা বলে, তা সত্যিই তাঁর বার্তা। মাআরিফুল কুরআন লেখে, নবী ﷺ মানুষকে বলতেন কিয়ামত আসবে, মৃতরা আবার জীবিত হবে, আর তাতে ঈমান আনার তাগিদ দিতেন। কুরতুবীর উদ্ধৃতিতে যামাখশারীও বলেন, তাঁর দেওয়া পুনরুত্থানের খবর কুরাইশের মধ্যে ছড়িয়ে ছিল। বিদ্রূপকারীরা যোগ করেছে সুরটা। সে সুরের নিচে প্রতিশ্রুতির পুরোটাই আছে: শরীর একেবারে ছড়িয়ে যাবে, তারপর আসবে নতুন সৃষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Their Sentence Leaves Out",
          "bn": "তাদের কথায় যা নেই"
        },
        "p": [
          {
            "en": "As-Sa'di observes that the verse also gives the reason the raising seemed far-fetched to them, and he spells it out in their voice: how can he say you will be raised, after decay has torn you apart, your joints have been parted and your limbs have vanished? The word 'after', which the commentators put into the promise, here becomes the objection. Their whole case is about bodies. It looks at what the ground does to people, and it stops there.",
            "bn": "সা'দী খেয়াল করেন, পুনরুত্থান তাদের কাছে কেন অসম্ভব মনে হয়, আয়াত সে কারণটাও বলে দেয়। তাদের মুখের কথা হিসেবেই তিনি সেটা খুলে বলেন: পচন তোমাদের ছিঁড়ে ফেলেছে, জোড়াগুলো আলাদা হয়ে গেছে, অঙ্গপ্রত্যঙ্গ মিলিয়ে গেছে, এর পরও সে কীভাবে বলে তোমাদের আবার ওঠানো হবে? তাফসীরকারেরা প্রতিশ্রুতির ভেতরে যে 'পর' কথাটা রাখেন, এখানে সেটাই হয়ে যায় আপত্তি। তাদের যুক্তির পুরোটাই শরীর নিয়ে। মাটি মানুষের কী করে, তারা সেটুকু দেখে, দেখে সেখানেই থেমে যায়।"
          },
          {
            "en": "What follows is this article's own reflection, not a commentator's. Their sentence has a man in it, people being told, and bodies in pieces, but at this point it does not mention Allah. Nobody asks who made those bodies the first time, or by whose power they would be made again. The surah does not leave that open: 34:3 has already spoken of the One from whom not a speck is hidden, and 34:9 will point to the sky and the earth. The reflection on 13:5 meets a similar objection.",
            "bn": "এবারের কথাটুকু কোনো তাফসীরকারের নয়, এ লেখার নিজের ভাবনা। তাদের বাক্যে একজন মানুষ আছে, শ্রোতা আছে, টুকরো টুকরো শরীর আছে। কিন্তু এ পর্যন্ত আল্লাহর কথা নেই। এ শরীর প্রথমবার কে গড়েছিলেন, আবার গড়া হলে কার ক্ষমতায় হবে, সে প্রশ্ন কেউ তোলে না। সূরা তা খোলা রাখেনি। ৩৪:৩ আগেই বলেছে সেই সত্তার কথা, যাঁর কাছ থেকে একটা কণাও লুকানো নেই। ৩৪:৯ দেখাবে আকাশ আর জমিনের দিকে। এমন এক আপত্তির কথা আছে ১৩:৫ আয়াতের আলোচনাতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking the Laughter Out",
          "bn": "হাসিটুকু সরিয়ে রেখে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, and none tells of a particular incident behind it. What they give is the speakers and their manner. So the verse should be kept to what it describes: people of that day who knew the Messenger ﷺ, had heard his news, and made a riddle of him. It licenses nothing against any living person or community. In az-Zamakhshari's account those speakers were pretending not to know, and an honest question about the Rising is not that. Nor is the verse a tool for shaming someone whose belief is weak or still forming.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করে না, এর পেছনে বিশেষ কোনো ঘটনার কথাও বলে না। তারা জানায় শুধু কারা বলেছিল আর কীভাবে বলেছিল। তাই আয়াত যা বর্ণনা করে, তাকে সেখানেই রাখা দরকার: সেদিনের কিছু মানুষ, যারা রাসূল ﷺ-কে চিনত, তাঁর খবর শুনেছিল, আর তাঁকে নিয়ে ধাঁধা বানিয়েছিল। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। যামাখশারীর বর্ণনায় ওই লোকেরা না জানার ভান করছিল, পুনরুত্থান নিয়ে সৎ প্রশ্ন তেমন কিছু নয়। যার ঈমান দুর্বল বা এখনো গড়ে উঠছে, তাকে লজ্জা দেওয়ার হাতিয়ারও এ আয়াত নয়।"
          },
          {
            "en": "The last word here is our own and not a commentator's. Without the tone, their sentence says that you will come apart completely and that this will not be the end of you. It touches the people we have buried, and it touches the hands we are using now. The mockers offered to point out the man who says so. A believer can take the directions seriously, go to what he brought, and live as someone who will be made again.",
            "bn": "শেষ কথাটা এ লেখার নিজের, কোনো তাফসীরকারের নয়। সুরটুকু বাদ দিলে তাদের বাক্যটা বলে: তোমরা একেবারে ছড়িয়ে যাবে, আর তাতেও তোমাদের শেষ হবে না। যাদের আমরা কবরে রেখে এসেছি, এ খবর তাদের নিয়ে। যে হাত দিয়ে এখন কাজ করছি, তা নিয়েও। এ কথা যিনি বলেন, বিদ্রূপকারীরা তাঁর সন্ধান দিতে চেয়েছিল। মুমিন সে সন্ধানকে সত্যিই কাজে লাগাতে পারে। তিনি যা এনেছেন তার কাছে যেতে পারে, আর বাঁচতে পারে এমন মানুষ হয়ে, যাকে আবার গড়া হবে।"
          }
        ]
      }
    ]
  },
  "34:8": {
    "sections": [
      {
        "h": {
          "en": "A Question Passed Among Them",
          "bn": "মুখে মুখে ঘোরা এক প্রশ্ন"
        },
        "p": [
          {
            "en": "A-ftara 'ala Allahi kadhiban am bihi jinna: has he invented a lie about Allah, or is there madness in him? The words continue the speech begun in 34:7, where those who disbelieved offered to point people to a man who tells them that, once they are torn apart completely, they will be in a new creation. At-Tabari reads the whole exchange as something they said among themselves, marvelling at the Messenger of Allah ﷺ for promising them that. Al-Qurtubi likewise says the clause goes back to what the idolaters had just said.",
            "bn": "আফতারা আলাল্লাহি কাযিবান আম বিহী জিন্নাহ: সে কি আল্লাহর নামে মিথ্যা বানিয়েছে, নাকি তার মধ্যে আছে উন্মাদনা? কথাগুলো ৩৪:৭-এ শুরু হওয়া সংলাপেরই বাকি অংশ। সেখানে কাফিররা লোকদের এমন এক মানুষের সন্ধান দিতে চেয়েছিল, যিনি বলেন, পুরোপুরি ছিন্নভিন্ন হয়ে যাওয়ার পরও তোমরা নতুন সৃষ্টিতে ফিরবে। তাবারীর পাঠে গোটা কথোপকথন তাদের নিজেদের মধ্যে চালাচালি। রাসূলুল্লাহ ﷺ তাদের এমন প্রতিশ্রুতি দিচ্ছেন, এতে তারা অবাক হয়ে একে অন্যকে কথাগুলো বলছিল। কুরতুবীও বলেন, বাক্যটি মুশরিকদের ঠিক আগের কথার সঙ্গেই জোড়া।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's chain, puts it the same way: then some of them said to others. The scene is not a debate with the Prophet ﷺ but talk behind him, a verdict passed around a circle. Ma'arif al-Qur'an explains what drove the remark. To them, the idea that particles of a body wholly disintegrated could come back together, become a human body again and live, was so unreasonable that it hardly deserved a hearing. So whoever claimed it had to be either forging against Allah or not in his right mind.",
            "bn": "তাবারীর সনদে ইবন যায়দও একই কথা বলেন: তারপর তাদের কেউ কেউ অন্যদের বলল। দৃশ্যটি তাই নবী ﷺ-এর সঙ্গে মুখোমুখি তর্ক নয়। এ হলো তাঁর আড়ালে চলা আলাপ, এক বৈঠকে হাতে হাতে ঘোরা রায়। কথাটির পেছনের তাড়না মাআরিফুল কুরআন খুলে বলে। তাদের চোখে পুরোপুরি গলে যাওয়া দেহের কণাগুলো আবার জোড়া লেগে মানুষের শরীর হবে, তাতে প্রাণও ফিরবে, এ ধারণা এতই অযৌক্তিক যে তা শোনারও যোগ্য নয়। তাই যে এমন দাবি করে, হয় সে আল্লাহর নামে বানিয়ে বলছে, নয়তো তার বুদ্ধি ঠিক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hamza That Makes It Ask",
          "bn": "যে হামযা বাক্যকে প্রশ্ন বানায়"
        },
        "p": [
          {
            "en": "Iftara, he invented, is a verb of the pattern ifta'ala, which begins with a connecting alif. Al-Baghawi, al-Qurtubi and at-Tabari all explain that the hamza of the question has entered on that connecting alif, so the connecting alif falls away and the question's hamza is voiced with a fatha. Al-Qurtubi adds that the fatha is what separates the two kinds of alif, and refers back to his fuller treatment of the same form in Surah Maryam, at the words a-ttala'a al-ghayb.",
            "bn": "ইফতারা, অর্থাৎ সে বানিয়েছে, ইফতাআলা ছাঁচের ক্রিয়া, যার শুরুতে থাকে সংযোগের আলিফ। বাগাভী, কুরতুবী ও তাবারী তিনজনই ব্যাখ্যা করেন, প্রশ্নের হামযা এসে বসেছে সেই সংযোগের আলিফের উপর। তাই সংযোগের আলিফ ঝরে গেছে, আর প্রশ্নের হামযা উচ্চারিত হচ্ছে যবর দিয়ে। কুরতুবী যোগ করেন, এই যবরই দুই রকম আলিফের মধ্যে পার্থক্য গড়ে দেয়। একই গঠনের বিস্তারিত আলোচনার জন্য তিনি সূরা মারইয়ামের আত্তালাআল গাইব শব্দের ব্যাখ্যার দিকে ইঙ্গিত করেন।"
          },
          {
            "en": "At-Tabari gives parallels where the same thing happens: sawa'un 'alayhim a-staghfarta lahum, bi-yadayya a-stakbarta, and a-stafa al-banat. In a-l-ana and a-l-dhakarayn, he adds, the joined alif itself carries a fatha, so dropping it would erase the difference between question and statement; there the vowel is lengthened instead. The point for the reader is plain: a-ftara is a question, has he invented, and not a report that he did.",
            "bn": "তাবারী এমন আরও কয়েকটি জায়গা দেখান, যেখানে ঠিক এটাই ঘটেছে: সাওয়াউন আলাইহিম আসতাগফারতা লাহুম, বিইয়াদাইয়া আসতাকবারতা, আর আসতাফাল বানাত। তিনি আরও বলেন, আলআনা ও আযযাকারাইন শব্দে জোড়া আলিফটি নিজেই যবরযুক্ত। সেটি ফেলে দিলে প্রশ্ন আর সংবাদের পার্থক্য মুছে যেত, তাই সেখানে টেনে পড়া হয়। পাঠকের জন্য কথাটা সোজা: আফতারা একটি প্রশ্ন, সে কি বানিয়েছে? এটা বানিয়েছে বলে কোনো খবর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Answers and No Third",
          "bn": "দুটি উত্তর, তৃতীয়টি নেই"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first option: did this man, who promises that after being torn apart we will be in a new creation, forge a lie against Allah, fabricating falsehood and inventing a false saying about Him? Al-Qurtubi defines al-iftira' as al-ikhtilaq, making something up. For the second option at-Tabari writes simply: or is he out of his mind, so that he speaks what has no meaning. Al-Qurtubi and the Muyassar give the same sense in other words: so that he speaks of what he does not know.",
            "bn": "প্রথম বিকল্পের ব্যাখ্যায় তাবারী লেখেন: যে লোক বলছে ছিন্নভিন্ন হওয়ার পর আমরা নতুন সৃষ্টিতে ফিরব, সে কি আল্লাহর নামে মিথ্যা রটাচ্ছে? তাঁর উপর বাতিল কথা গড়ে নিচ্ছে, মনগড়া মিথ্যা চাপাচ্ছে? কুরতুবী ইফতিরার সংজ্ঞা দেন ইখতিলাক দিয়ে, অর্থাৎ বানিয়ে তোলা। দ্বিতীয় বিকল্পের বেলায় তাবারী সংক্ষেপে বলেন: নাকি তার বুদ্ধি লোপ পেয়েছে, তাই এমন কথা বলে যার কোনো অর্থ নেই। কুরতুবী ও মুয়াসসার অন্য শব্দে একই অর্থ দেন: সে এমন কিছু বলছে যা সে নিজেই জানে না।"
          },
          {
            "en": "Qatadah, in at-Tabari's chain, says they said it in denial: either he is lying about Allah, or he is not sane. Ibn Kathir, in the abridged English, draws out what separates the two. Either he is deliberately fabricating and claiming that Allah revealed it to him, or he is not doing it deliberately but is deluded. One charge is about his honesty, the other about his mind. Between them they cover the case where he knows he is wrong and the case where he does not.",
            "bn": "তাবারীর সনদে কাতাদা বলেন, অস্বীকার করেই তারা কথাটা বলেছিল: হয় সে আল্লাহর নামে মিথ্যা বলছে, নয়তো তার মাথা ঠিক নেই। ইবন কাসীর, সংক্ষিপ্ত ইংরেজি সংস্করণে, দুই অভিযোগের ফারাকটা স্পষ্ট করেন। হয় সে জেনেশুনে বানিয়ে বলছে আর দাবি করছে আল্লাহ তা নাযিল করেছেন, নয়তো সে ইচ্ছা করে করছে না, বিভ্রমে পড়েছে। একটি অভিযোগ তাঁর সততা নিয়ে, অন্যটি তাঁর বুদ্ধি নিয়ে। দুটো মিলে দুই দিকই ঢেকে দেয়: তিনি নিজের ভুল জানেন, কিংবা জানেন না।"
          },
          {
            "en": "What the pair leaves out is the possibility that he is right. The question has been built so that every answer ends with the message rejected, and neither answer requires them to look at the claim itself. The verse refuses the frame rather than answering each charge. As-Sa'di says all of this came from them by way of stubbornness and wrongdoing, and the next section shows how he argues it.",
            "bn": "দুটি বিকল্পের বাইরে যা পড়ে থাকে, তা হলো তিনি সঠিক, এই সম্ভাবনা। প্রশ্নটা এমনভাবে সাজানো যে যে উত্তরই আসুক, বার্তাটা বাতিল হয়ে যায়। কোনো উত্তরেই দাবিটা খুঁটিয়ে দেখার দরকার পড়ে না। আয়াতটি তাই আলাদা আলাদা অভিযোগের জবাব না দিয়ে গোটা কাঠামোটাই নাকচ করে দেয়। সা'দী বলেন, এসব কথা তাদের মুখ থেকে বেরিয়েছিল জেদ আর জুলুম থেকে। তিনি কীভাবে এ যুক্তি দাঁড় করান, পরের অংশে তা দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Effort Gives Them Away",
          "bn": "তাদের দৌড়ঝাঁপই তাদের ধরিয়ে দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di's case rests on what the speakers knew. They knew, he says, that he was the most truthful of Allah's creation and the soundest of them in mind. Part of the evidence is their own conduct: they returned to their hostility again and again, and spent their lives and their wealth turning people away from him. The effort they poured into opposing him shows that they did not believe their own description of him.",
            "bn": "সা'দীর যুক্তির ভিত্তি হলো, বক্তারা নিজেরা কী জানত। তিনি বলেন, তারা জানত যে তিনি আল্লাহর সৃষ্টির মধ্যে সবচেয়ে সত্যবাদী, আর বুদ্ধিতে সবচেয়ে পরিপক্ব। তার প্রমাণের একটা অংশ তাদের নিজেদের আচরণ। শত্রুতায় তারা বারবার ফিরে এসেছে, মানুষকে তাঁর কাছ থেকে ফেরাতে নিজেদের জান আর মাল ঢেলে দিয়েছে। বিরোধিতায় তারা যে শ্রম ঢেলেছে, তা-ই দেখিয়ে দেয় যে তাঁর সম্পর্কে নিজেদের দেওয়া বর্ণনা তারা নিজেরাই বিশ্বাস করত না।"
          },
          {
            "en": "He then addresses them directly. If he were really a liar who had lost his reason, he says, it would not have been fitting for you, people whose minds are not pure, to pay attention to what he said or to make so much of his call. A sensible person does not turn his gaze towards a person whose mind has gone, nor let his words reach him so deeply. Had it not been for your stubbornness and wrongdoing, you would have hurried to answer him and accepted his call.",
            "bn": "এরপর তিনি সরাসরি তাদের সম্বোধন করেন। তিনি বলেন, সে যদি সত্যিই বুদ্ধিহারা মিথ্যাবাদী হতো, তাহলে হে অশুদ্ধ বুদ্ধির লোকেরা, তার কথায় কান দেওয়া বা তার দাওয়াত নিয়ে এত মাতামাতি করা তোমাদের সাজত না। যার বুদ্ধি লোপ পেয়েছে, বুদ্ধিমান মানুষ তার দিকে ফিরেও তাকায় না, তার কথা মনের এত গভীরে পৌঁছাতেও দেয় না। তোমাদের জেদ আর জুলুম না থাকলে তোমরা ছুটে গিয়ে তাঁর ডাকে সাড়া দিতে, তাঁর দাওয়াত কবুল করতে।"
          },
          {
            "en": "As-Sa'di closes the thought with 10:101: what do signs and warnings avail a people who will not believe? His point is that the obstacle was never a lack of evidence. A people can be shown everything and still reach for a label, because the label spares them the claim. The second half of the verse names the root of that refusal: they do not believe in the Hereafter.",
            "bn": "সা'দী কথাটা শেষ করেন ১০:১০১ আয়াত দিয়ে: যে জাতি ঈমান আনবে না, নিদর্শন আর সতর্কবাণী তাদের কী কাজে আসে? তাঁর বক্তব্য হলো, বাধাটা কখনো প্রমাণের অভাব ছিল না। একটি জাতিকে সবকিছু দেখানো যায়, তবু তারা একটা তকমা খুঁজে নেয়, কারণ তকমা তাদের দাবিটার মুখোমুখি হওয়া থেকে বাঁচিয়ে দেয়। আয়াতের দ্বিতীয় অর্ধেক সেই অস্বীকারের মূল কারণের নাম বলে দেয়: তারা আখিরাতে বিশ্বাস করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bal: The Answer Turns Around",
          "bn": "বাল: জবাব ঘুরে দাঁড়ায়"
        },
        "p": [
          {
            "en": "Bal, rather, is the hinge of the verse. Ibn Kathir introduces what follows as Allah's reply to them, and reads bal as: the matter is not as they claimed, nor as they supposed. On the contrary, Muhammad ﷺ is the truthful one, the righteous and rightly guided, who came with the truth, and they are the liars and the ignorant. At-Tabari gives the same opening: the matter is not as these idolaters said about Muhammad ﷺ, nor as they thought of him when they made their two charges.",
            "bn": "বাল, বরং, এই শব্দেই আয়াতটি মোড় নেয়। ইবন কাসীর পরের অংশকে তাদের প্রতি আল্লাহর জবাব হিসেবে পরিচয় করান, আর বাল-এর অর্থ করেন: ব্যাপারটা তেমন নয়, যেমন তারা দাবি করেছে বা ভেবেছে। বরং মুহাম্মাদ ﷺ-ই সত্যবাদী, সৎ ও সঠিক পথের মানুষ, যিনি সত্য নিয়ে এসেছেন, আর মিথ্যাবাদী ও অজ্ঞ তো তারাই। তাবারীও একইভাবে শুরু করেন: এই মুশরিকরা মুহাম্মাদ ﷺ সম্পর্কে যা বলেছে, আর দুই অভিযোগ তুলে তাঁকে নিয়ে যা ভেবেছে, ব্যাপারটা তেমন নয়।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar put the reply briefly: rather, he is the most truthful of the truthful. Then notice where the sentence goes. The question was about him; the answer is about them. It says those who do not believe in the Hereafter are in the punishment and the far error. The accusers find themselves the subject of the verdict they meant to pass.",
            "bn": "কুরতুবী ও মুয়াসসার জবাবটা দেন অল্প কথায়: বরং তিনি সত্যবাদীদের মধ্যে সবচেয়ে সত্যবাদী। এবার খেয়াল করুন বাক্যটা কোন দিকে যায়। প্রশ্ন ছিল তাঁকে নিয়ে, জবাব এল তাদের নিয়ে। আয়াত বলে, যারা আখিরাতে ঈমান আনে না, তারাই শাস্তি আর সুদূর গুমরাহিতে। যে রায় তারা দিতে চেয়েছিল, অভিযোগকারীরা নিজেরাই হয়ে গেল সে রায়ের বিষয়।"
          },
          {
            "en": "At-Tabari draws the line between their state and their speech. Those among these idolaters who do not believe in the Hereafter are in that condition, he says, and for that reason they say about him what they say. The slander is a symptom, and the verse names its cause. As-Sa'di notes that the description reaches wider than the speakers: those who do not believe in the Hereafter, among them the ones who said this.",
            "bn": "তাদের অবস্থা আর তাদের কথার মধ্যে সংযোগটা তাবারী স্পষ্ট করে দেন। তিনি বলেন, এই মুশরিকদের মধ্যে যারা আখিরাতে বিশ্বাস করে না, তারা ওই অবস্থায় আছে, আর সে কারণেই তাঁর সম্পর্কে তারা যা বলার বলে। অপবাদটা তাই রোগের উপসর্গ, আর আয়াতটি তার কারণ চিনিয়ে দেয়। সা'দী লক্ষ করেন, বর্ণনাটা বক্তাদের চেয়ে বড় পরিসর ছোঁয়: যারা আখিরাতে বিশ্বাস করে না, আর তাদেরই মধ্যে আছে এ কথা যারা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Punishment: When?",
          "bn": "শাস্তির মধ্যে: কখন?"
        },
        "p": [
          {
            "en": "Fi al-'adhabi wa-d-dalali al-ba'id: in the punishment and the far error. The Arabic has no verb here, only a statement of where they are, and the commentators divide over when the first half holds. Ibn Kathir reads it of the present, through its cause: in the punishment means in the disbelief that leads them to Allah's punishment. The far error is their distance from the truth in this world.",
            "bn": "ফিল আযাবি ওয়াদ্দালালিল বাঈদ: শাস্তি আর সুদূর গুমরাহির মধ্যে। আরবিতে এখানে কোনো ক্রিয়া নেই, শুধু বলা হয়েছে তারা কোথায় আছে। প্রথম অংশটি কখনকার, তা নিয়ে তাফসীরকারদের মত দুই দিকে যায়। ইবন কাসীর একে বর্তমানের কথা হিসেবে পড়েন, কারণের মধ্য দিয়ে। তাঁর মতে শাস্তির মধ্যে থাকা মানে এমন কুফরিতে থাকা, যা তাদের আল্লাহর শাস্তির দিকে নিয়ে যায়। আর সুদূর গুমরাহি হলো দুনিয়াতে সত্য থেকে তাদের দূরত্ব।"
          },
          {
            "en": "At-Tabari reads the punishment as the Hereafter's: they are in Allah's punishment in the Hereafter, and in the far going away from the road of truth. The Muyassar is explicit on both halves: the lasting punishment in the Hereafter, and the error far from what is right in this world. Al-Qurtubi divides the two nouns across two days: whoever denies the resurrection is tomorrow in the punishment and today in the error. As-Sa'di glosses the punishment as great wretchedness without tying it to a time.",
            "bn": "তাবারী শাস্তিকে আখিরাতের শাস্তি হিসেবে পড়েন: তারা আখিরাতে আল্লাহর শাস্তির মধ্যে থাকবে, আর আছে সত্যের পথ থেকে বহু দূরে সরে যাওয়ার মধ্যে। মুয়াসসার দুই অংশই স্পষ্ট করে বলে: আখিরাতে চিরস্থায়ী শাস্তি, আর দুনিয়াতে সঠিক পথ থেকে দূরের গুমরাহি। কুরতুবী দুটি শব্দকে দুই দিনে ভাগ করেন: যে পুনরুত্থান অস্বীকার করে, সে আগামীকাল শাস্তিতে থাকবে, আর আজ আছে গুমরাহিতে। সা'দী শাস্তির অর্থ করেন মহা দুর্ভাগ্য, কোনো সময়ের সঙ্গে না বেঁধে।"
          },
          {
            "en": "So the disagreement is real and narrow: Ibn Kathir places them in the punishment now, through the unbelief that leads to it; at-Tabari, al-Qurtubi and the Muyassar place the punishment in the Hereafter. Ibn Kathir, al-Qurtubi, the Muyassar and al-Baghawi all place the error in this world. The English translation printed with this verse follows the second reading, supplying will be before the punishment and are in before the error, while the Bengali translation shown with it simply says they lie in both.",
            "bn": "মতভেদটা তাই বাস্তব, তবে সরু। ইবন কাসীর তাদের এখনই শাস্তির মধ্যে দেখেন, সেই কুফরির মধ্য দিয়ে যা শাস্তির দিকে নিয়ে যায়। তাবারী, কুরতুবী ও মুয়াসসার শাস্তিকে রাখেন আখিরাতে। ইবন কাসীর, কুরতুবী, মুয়াসসার ও বাগাভী সবাই গুমরাহিকে রাখেন এই দুনিয়াতে। এ আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদটি দ্বিতীয় পাঠ অনুসরণ করে, শাস্তির আগে will be আর গুমরাহির আগে are in জুড়ে দিয়ে। অথচ বাংলা অনুবাদ সরাসরি বলে, তারা দুটোর মধ্যেই পড়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Error Runs",
          "bn": "গুমরাহি কত দূর গড়ায়"
        },
        "p": [
          {
            "en": "Al-ba'id, far, measures the error by distance from the road. At-Tabari speaks of going far from the road of truth and from the straight way; as-Sa'di of an error that is not near to what is right. Al-Qurtubi says what made it so far. They ended by ascribing incapacity to God, as if He could not raise the dead, and by ascribing fabrication to the Messenger whom Allah had supported with miracles. The two charges in their question are, on his reading, the two steps of that distance.",
            "bn": "আল বাঈদ, দূর, শব্দটি গুমরাহিকে মাপে পথ থেকে দূরত্ব দিয়ে। তাবারী বলেন সত্যের পথ আর সরল রাস্তা থেকে দূরে সরে যাওয়ার কথা। সা'দী বলেন এমন গুমরাহির কথা, যা সঠিকের কাছাকাছিও নেই। এত দূর কেন, তা বলেন কুরতুবী। তারা শেষ পর্যন্ত আল্লাহকে অক্ষম ঠাওরাল, যেন তিনি মৃতকে ওঠাতে পারেন না। আর যাঁকে আল্লাহ মুজিযা দিয়ে শক্তি জুগিয়েছেন, তাঁর উপর চাপাল বানিয়ে বলার অপবাদ। তাঁর পাঠে প্রশ্নের দুই অভিযোগই সেই দূরত্বের দুই ধাপ।"
          },
          {
            "en": "As-Sa'di asks what wretchedness and error could be greater than theirs, and lists it: denying Allah's power to raise the dead, rejecting His Messenger who brought that news, mocking him, and being certain that what they held was the truth. So they saw the truth as falsehood, and falsehood and error as truth and guidance. That last turn is the far end of the road. An error that knows itself can still come back. An error that has renamed itself guidance has stopped looking for the way.",
            "bn": "সা'দী প্রশ্ন তোলেন, এর চেয়ে বড় দুর্ভাগ্য আর গুমরাহি কী হতে পারে? তারপর গুনে গুনে বলেন: মৃতকে ওঠানোর ব্যাপারে আল্লাহর ক্ষমতা অস্বীকার, সে খবর যিনি এনেছেন সেই রাসূলকে মিথ্যা বলা, তাঁকে নিয়ে বিদ্রূপ, আর নিজেদের ধারণাকেই নিশ্চিত সত্য বলে আঁকড়ে থাকা। এভাবে তারা সত্যকে দেখল বাতিল হিসেবে, আর বাতিল ও গুমরাহিকে দেখল সত্য ও হিদায়াত হিসেবে। পথের শেষ প্রান্ত এটাই। যে ভুল নিজেকে ভুল বলে চেনে, সে এখনো ফিরতে পারে। কিন্তু যে ভুল নিজের নাম বদলে হিদায়াত রেখেছে, সে আর পথ খোঁজে না।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's chain, links the verse to the oaths the Prophet ﷺ was told to swear so that they might take heed, and recites two of them: say, yes, by my Lord, you will surely be raised (64:7), and the oath of 34:3, which this series has already treated. Read this way, the answer to their far error is not a counter-label but a sworn word that what they denied is coming.",
            "bn": "তাবারীর সনদে ইবন যায়দ আয়াতটিকে সেই শপথগুলোর সঙ্গে জোড়েন, যা নবী ﷺ-কে করতে বলা হয়েছিল, যাতে তারা শিক্ষা নেয়। তিনি দুটি তিলাওয়াত করেন: বলুন, হ্যাঁ, আমার রবের শপথ, তোমাদের অবশ্যই ওঠানো হবে (৬৪:৭), আর ৩৪:৩-এর শপথ, যার আলোচনা এ ধারায় আগেই হয়েছে। এভাবে পড়লে তাদের সুদূর গুমরাহির জবাব কোনো পাল্টা তকমা নয়, বরং শপথ করা কথা: যা তারা অস্বীকার করেছে, তা আসছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Sky and the Earth",
          "bn": "তারপর আকাশ ও জমিন"
        },
        "p": [
          {
            "en": "The verse does not end the exchange. Ibn Kathir, in the abridged English, notes that Allah then warns them of His power in the creation of the heavens and the earth, and 34:9 asks whether they have not looked at what is before them and behind them of the sky and the earth. The deniers had called the new creation unreasonable; the next verse points them to a creation already standing over and beneath them. That argument belongs to 34:9.",
            "bn": "আলাপ এ আয়াতে শেষ হয় না। ইবন কাসীর, সংক্ষিপ্ত ইংরেজি সংস্করণে, উল্লেখ করেন যে এরপর আল্লাহ আকাশ ও জমিন সৃষ্টিতে নিজের ক্ষমতার কথা বলে তাদের সতর্ক করেন। ৩৪:৯ জিজ্ঞেস করে, তারা কি তাদের সামনে আর পেছনে আকাশ ও জমিনের দিকে তাকায়নি? অস্বীকারকারীরা নতুন সৃষ্টিকে অযৌক্তিক বলেছিল। পরের আয়াত তাদের দেখিয়ে দেয় এমন এক সৃষ্টি, যা আগে থেকেই তাদের মাথার উপরে আর পায়ের নিচে দাঁড়িয়ে আছে। সে যুক্তি ৩৪:৯-এর আলোচনার বিষয়।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, and none gives an occasion of revelation beyond the placement already described: the words of those who disbelieved, answered in the same breath. The verse describes what particular deniers said about the Messenger ﷺ and what their denial of the Hereafter meant for them. It licenses nothing against any living person or community, and it hands no one the right to place another person in the punishment it names.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি। ওপরে বলা প্রসঙ্গের বাইরে কোনো শানে নুযূলও দেয়নি: কাফিরদের কথা, আর একই নিঃশ্বাসে তার জবাব। আয়াতটি বর্ণনা করে, নির্দিষ্ট কিছু অস্বীকারকারী রাসূল ﷺ সম্পর্কে কী বলেছিল, আর আখিরাত অস্বীকার তাদের জন্য কী অর্থ বহন করেছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতে যে শাস্তির কথা আছে, তাতে অন্য কাউকে বসিয়ে দেওয়ার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "For the reader, the verse is a test. At-Tabari's line, that their unbelief in the Hereafter is why they said what they said, works in both directions. What we believe about the meeting with Allah shapes what we are willing to hear. When a reminder about the Hereafter unsettles us, the easy move is to question the motive or the sanity of whoever brought it. The verse asks us to weigh the claim instead, and to notice how near or far we stand from it.",
            "bn": "পাঠকের জন্য আয়াতটি এক পরীক্ষা। তাবারীর কথা, আখিরাতে অবিশ্বাসের কারণেই তারা যা বলার বলেছিল, দুই দিকেই খাটে। আল্লাহর সঙ্গে সাক্ষাৎ নিয়ে আমাদের বিশ্বাসই ঠিক করে দেয়, আমরা কী শুনতে রাজি। আখিরাতের কোনো স্মরণ যখন অস্বস্তি জাগায়, সহজ পথ হলো বাহকের নিয়ত বা বুদ্ধি নিয়ে প্রশ্ন তোলা। আয়াতটি বলে, তার বদলে কথাটা মেপে দেখুন, আর খেয়াল করুন, আপনি নিজে তা থেকে কত কাছে বা কত দূরে দাঁড়িয়ে আছেন।"
          }
        ]
      }
    ]
  },
  "34:9": {
    "sections": [
      {
        "h": {
          "en": "Mockers Asked to Look",
          "bn": "বিদ্রূপের জবাবে তাকানোর ডাক"
        },
        "p": [
          {
            "en": "A-fa-lam yaraw: have they not, then, looked? The they are the people of the two verses before. In 34:7 they joked about a man who says that scattered bodies will be made anew, and in 34:8 they asked whether he had lied about Allah or lost his mind. At-Tabari carries that question into his comment here: have they not looked, these people who deny the return, who reject being raised after death, and who said this about Our Messenger Muhammad ﷺ?",
            "bn": "আফালাম ইয়ারাও: তবে কি তারা তাকিয়ে দেখেনি? এই 'তারা' আগের দুই আয়াতের লোকেরা। ৩৪:৭ আয়াতে তারা এমন এক ব্যক্তিকে নিয়ে ঠাট্টা করেছিল, যিনি বলেন ছড়িয়ে পড়া দেহ আবার নতুন করে গড়া হবে। ৩৪:৮ আয়াতে তাদের প্রশ্ন ছিল, তিনি আল্লাহর নামে মিথ্যা বলছেন, নাকি তাঁর মাথা ঠিক নেই। তাবারী সেই প্রশ্নটাই এখানকার ব্যাখ্যায় টেনে আনেন: যারা ফিরে যাওয়াকে অস্বীকার করে, মৃত্যুর পর ওঠানো মানে না, আর আমার রাসূল মুহাম্মাদ ﷺ সম্পর্কে এমন কথা বলেছে, তারা কি তাকিয়ে দেখেনি?"
          },
          {
            "en": "So the reply does not stay with the insult. The reflection on 34:8 follows how that verse turned the charge around; here the subject moves from the speaker to the world. Ibn Kathir says Allah is now drawing their attention to His power in creating the heavens and the earth. As-Sa'di says He is pointing them to a proof that reason itself can follow, showing that the raising they thought far-fetched is not far-fetched at all. They are not told to be silent, but to look.",
            "bn": "জবাবটা তাই অপমানে আটকে থাকে না। ৩৪:৮ আয়াতের আলোচনায় দেখা যায়, অভিযোগটা কীভাবে তাদের দিকেই ঘুরে গেল। এ আয়াত কথার মোড় ঘুরিয়ে দেয় বক্তার দিক থেকে জগতের দিকে। ইবন কাসীর বলেন, আসমান ও জমিন সৃষ্টিতে আল্লাহর যে কুদরত, এখন তিনি সেদিকে তাদের সজাগ করছেন। সা'দী বলেন, আল্লাহ তাদের এমন দলিল ধরিয়ে দিচ্ছেন যা বিবেক দিয়েই বোঝা যায়। যে পুনরুত্থানকে তারা অসম্ভব ভেবেছিল, এ দলিল দেখায় তা মোটেই অসম্ভব নয়। তাদের চুপ করতে বলা হয়নি, তাকাতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whichever Way You Turn",
          "bn": "যেদিকেই মুখ ফেরাও"
        },
        "p": [
          {
            "en": "Ma bayna aydihim wa-ma khalfahum mina s-sama'i wa-l-ard: what is before them and what is behind them of the sky and the earth. The verse names two directions, and each commentary explains them in its own words. Ibn Kathir says: wherever they head and wherever they go, the sky is over them, shading them, and the earth is beneath them. He sets 51:47 and 51:48 beside it, where Allah speaks of the sky He built and the earth He spread out.",
            "bn": "মা বাইনা আইদীহিম ওয়ামা খালফাহুম মিনাস সামাই ওয়াল আরদ: আকাশ ও পৃথিবীর যা কিছু তাদের সামনে আর যা কিছু তাদের পেছনে। আয়াত নাম নিয়েছে দুটি দিকের, আর একেক তাফসীর তা একেক কথায় বোঝায়। ইবন কাসীর বলেন: তারা যেদিকেই মুখ করুক, যেখানেই যাক, আকাশ উপর থেকে তাদের ছায়া দিচ্ছে, আর জমিন আছে পায়ের নিচে। পাশে তিনি রাখেন ৫১:৪৭ ও ৫১:৪৮ আয়াত, যেখানে আল্লাহ তাঁর বানানো আকাশ আর তাঁর বিছিয়ে দেওয়া জমিনের কথা বলেন।"
          },
          {
            "en": "Qatada's words come down in two forms. Ibn Kathir gives them through Ma'mar: if you look to your right or to your left, in front of you or behind you, you see the sky and the earth. At-Tabari gives them through Sa'id: they look to their right and their left, how the sky has encompassed them. The first is almost an instruction. Anyone can test it by turning once around on the spot.",
            "bn": "কাতাদার কথাটি দুইভাবে পৌঁছেছে। মা'মারের সূত্রে ইবন কাসীর আনেন: তুমি যদি ডানে বা বামে, সামনে বা পেছনে তাকাও, আকাশ আর পৃথিবীই দেখবে। সাঈদের সূত্রে তাবারী আনেন: তারা ডানে-বামে তাকিয়ে দেখে, আকাশ কীভাবে তাদের ঘিরে রেখেছে। প্রথম কথাটা যেন হাতে-কলমে দেখার নির্দেশ। যেকোনো মানুষ এক জায়গায় দাঁড়িয়ে একবার ঘুরে দেখতে পারে।"
          },
          {
            "en": "Others hear something firmer than scenery in this. At-Tabari says they should learn that wherever they are, My earth and My sky surround them, from before and behind, from right and left. Al-Baghawi has almost the same words and adds: they do not get out of its regions, and Mine is the power over them. Al-Qurtubi says the heavens and the earth are His dominion and surround them on every side. On these readings the view that fills the eye is also an enclosure, and it has an Owner.",
            "bn": "অন্যরা এতে শুধু দৃশ্য দেখেন না, আরও শক্ত কিছু শোনেন। তাবারী বলেন, তারা যেন জেনে নেয়, যেখানেই থাকুক আমার জমিন ও আমার আকাশ তাদের ঘিরে আছে, সামনে-পেছনে, ডানে-বামে। বাগাভী প্রায় একই কথা বলে যোগ করেন: এর সীমানা থেকে তারা বেরোতে পারে না, আর তাদের উপর ক্ষমতা আমারই। কুরতুবী বলেন, আসমান ও জমিন আল্লাহর মালিকানায়, আর এ দুটো সব দিক থেকে তাদের ঘিরে আছে। এসব ব্যাখ্যায় চোখজুড়ানো দৃশ্যটাই আবার এক বেষ্টনী, আর তার মালিক আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Granting More, Refusing Less",
          "bn": "বড়টা মেনে ছোটটায় আপত্তি"
        },
        "p": [
          {
            "en": "How does a look at the sky answer a joke about graves? As-Sa'di lays out the steps. Had they looked, they would have seen in the sky and the earth a power that dazzles minds. Their making, their vastness and all the creatures in them are greater than bringing people back from their graves. What, then, drives them to deny this while they accept what is bigger? Ibn Kathir reasons in the same way: He who could make skies so high and wide, and earths so low, long and broad, is able to restore bodies and revive decayed bones.",
            "bn": "কবর নিয়ে করা ঠাট্টার জবাব আকাশের দিকে তাকালে মেলে কীভাবে? সা'দী ধাপগুলো সাজিয়ে দেন। তাকালে তারা আসমান ও জমিনে এমন কুদরত দেখত, যাতে বুদ্ধি হতবাক হয়ে যায়। এ দুটোর সৃষ্টি, বিশালতা আর ভেতরের যত মাখলুক, সব মিলিয়ে তা মানুষকে মৃত্যুর পর কবর থেকে ফিরিয়ে আনার চেয়ে বড়। তাহলে বড়টা মেনে নিয়ে ছোটটা অস্বীকার করার কারণ কী? ইবন কাসীরের যুক্তিও একই পথের: এত উঁচু ও প্রশস্ত আকাশ, এত নিচু, লম্বা ও চওড়া জমিন যিনি গড়তে পেরেছেন, তিনি দেহ ফিরিয়ে আনতে আর পচে যাওয়া হাড়ে প্রাণ দিতেও পারেন।"
          },
          {
            "en": "Ibn Kathir cites 36:81 and 40:57 for this, and the reflection on 40:57 takes the comparison further. As-Sa'di then lets an answer be given for the deniers: yes, but this is news of something unseen until now; they have not witnessed it, and so they denied it. One great work stands before their eyes, the other has only been promised, and they measured the promise by their eyes instead of by its Maker.",
            "bn": "এ কথার পক্ষে ইবন কাসীর আনেন ৩৬:৮১ ও ৪০:৫৭ আয়াত। তুলনাটি আরও বিস্তারে আছে ৪০:৫৭ আয়াতের আলোচনায়। এরপর অস্বীকারকারীদের হয়ে সা'দী একটা উত্তর তুলে ধরেন: হ্যাঁ, কিন্তু এ তো এখন পর্যন্ত গায়েবের খবর। তারা তা চোখে দেখেনি, তাই মানেনি। একটি বিরাট কাজ চোখের সামনে দাঁড়িয়ে আছে, অন্যটির শুধু ওয়াদা এসেছে। ওয়াদাটা তারা মাপল নিজের চোখ দিয়ে, যিনি ওয়াদা করেছেন তাঁকে দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Blessing Could Turn",
          "bn": "নিয়ামতই যখন উল্টে যেতে পারে"
        },
        "p": [
          {
            "en": "Then comes the second half: in nasha' nakhsif bihimu l-arda aw nusqit 'alayhim kisafan mina s-sama', if We will, We make the earth swallow them, or drop on them pieces of the sky. Ma'arif al-Qur'an finds two messages in the verse. One invites: ponder what has been created, and the coming of the Resurrection stops seeming improbable. The other warns: if they hold on to their denial, the very same blessings could be made a punishment for them. The two things named are the very floor and roof just pointed out.",
            "bn": "এরপর আয়াতের দ্বিতীয় অংশ: ইন নাশা' নাখসিফ বিহিমুল আরদা আও নুসকিত আলাইহিম কিসাফাম মিনাস সামা', আমি চাইলে তাদেরসহ জমিন ধসিয়ে দিই, অথবা তাদের উপর আকাশের টুকরো ফেলে দিই। মাআরিফুল কুরআন এ আয়াতে দুটি বার্তা পায়। একটি ডাকে: সৃষ্টি নিয়ে ভাবো, কিয়ামতের আগমন আর অসম্ভব মনে হবে না। অন্যটি সতর্ক করে: অস্বীকারে অটল থাকলে এই নিয়ামতগুলোকেই তাদের জন্য শাস্তি বানিয়ে দেওয়া যায়। একটু আগে যে মেঝে আর ছাদ দেখানো হলো, নাম এসেছে ঠিক সে দুটোরই।"
          },
          {
            "en": "As-Sa'di explains why such a turn would need no effort: the earth and the sky are under Our direction, and if We commanded them they would not disobey. At-Tabari reads the looking and the warning as one movement. They should see that they are surrounded and hold back from their denial, wary that We might command the earth to sink with them or the sky to fall on them in pieces. Al-Qurtubi turns it into a question: how, then, do they feel safe from the sinking and the falling?",
            "bn": "এমন উল্টে যেতে কেন কোনো আয়োজন লাগে না, সা'দী তা বুঝিয়ে দেন: জমিন ও আসমান আমার পরিচালনার অধীন, হুকুম দিলে এরা অবাধ্য হতো না। তাবারীর কাছে তাকানো আর সতর্ক হওয়া একটাই কাজ। তারা দেখুক কীভাবে ঘেরা আছে, আর তাতে নিজেদের অস্বীকার থেকে সরে আসুক, এই ভয়ে যে আমি জমিনকে তাদের নিয়ে ধসে যেতে বা আকাশকে টুকরো হয়ে তাদের উপর পড়তে হুকুম দিতে পারি। কুরতুবী কথাটাকে প্রশ্ন বানান: তাহলে ধস আর পতন থেকে তারা নিজেদের নিরাপদ ভাবে কীভাবে?"
          },
          {
            "en": "Several of them recall that this has happened. Qatada, in at-Tabari's chain, says: as We made it swallow those who were before them. The Muyassar names Qarun for the earth, and for the sky the people of Shu'ayb (AS), on whom it rained fire. Al-Qurtubi names Qarun and the Companions of the Thicket. Those accounts have their own reflections, on 28:81 and 26:189.",
            "bn": "কয়েকজন মনে করিয়ে দেন, এমন ঘটনা আগে ঘটেছে। তাবারীর সনদে কাতাদা বলেন: যেমন তাদের আগের লোকদের আমি ধসিয়ে দিয়েছিলাম। মুয়াসসার জমিনের বেলায় কারূনের নাম নেয়, আর আকাশের বেলায় শুআইব (আঃ)-এর জাতির, যাদের উপর আগুন ঝরেছিল। কুরতুবী নাম নেন কারূন আর আইকাবাসীর। সেসব ঘটনার আলাদা আলোচনা আছে ২৮:৮১ ও ২৬:১৮৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "We Will, or He Wills",
          "bn": "'আমি চাইলে', নাকি 'তিনি চাইলে'"
        },
        "p": [
          {
            "en": "The three verbs of this sentence are recited in two ways. Al-Qurtubi and al-Baghawi report that Hamza and al-Kisa'i read them with ya: if He wills, He makes the earth swallow them or drops. The others read them with nun: if We will, We do so. Al-Baghawi explains the ya by what came before, since Allah has already been mentioned. Al-Qurtubi spells out its sense, that if Allah wills He commands the earth or the sky, and says the nun expresses majesty. The pronoun changes; the will is His in both.",
            "bn": "এ বাক্যের তিনটি ক্রিয়া দুইভাবে পড়া হয়। কুরতুবী ও বাগাভী জানান, হামযা ও কিসাঈ পড়েন ইয়া দিয়ে: তিনি চাইলে তাদেরসহ জমিন ধসিয়ে দেন বা ফেলে দেন। বাকিরা পড়েন নূন দিয়ে: আমি চাইলে তা করি। ইয়া কেন, বাগাভী তা বোঝান আগের কথা দিয়ে, কারণ আল্লাহর উল্লেখ আগেই হয়েছে। কুরতুবী সে পাঠের অর্থ খুলে দেন: আল্লাহ চাইলে জমিনকে বা আকাশকে হুকুম দেন। আর নূনের পাঠে, তাঁর কথায়, মহিমা প্রকাশ পায়। বলার ধরন বদলায়, যাঁর ইচ্ছা তিনি একই থাকেন।"
          },
          {
            "en": "The word for what would fall also has two readings. Al-Qurtubi gives kisafan, with a vowel on the sin, to as-Sulami and Hafs, and kisfan, unvowelled, to the rest, and refers back to what he said in Surat al-Isra'. There he cites scholars who differ over whether the unvowelled form is singular or plural; the reflection on 17:92 sets that out. On our verse Qatada says pieces of the sky, while the Muyassar and as-Sa'di speak of punishment. None of them says how large, or how many.",
            "bn": "যা পড়বে, তার শব্দটিরও দুই কিরাআত আছে। কুরতুবীর বর্ণনায় সীনে যবর দিয়ে কিসাফান পড়েন সুলামী ও হাফস, আর সাকিন দিয়ে কিসফান পড়েন বাকিরা। বিস্তারিতের জন্য তিনি সূরা আল-ইসরার আলোচনায় ফিরে যেতে বলেন। সেখানে তিনি আলিমদের মতভেদ আনেন, সাকিন রূপটি একবচন নাকি বহুবচন। ১৭:৯২ আয়াতের আলোচনায় তা সাজানো আছে। আমাদের আয়াতে কাতাদা বলেন আকাশের টুকরো, আর মুয়াসসার ও সা'দী বলেন আযাবের কথা। কত বড়, কয়টি, তা তাঁরা কেউ বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Ground Still Holds",
          "bn": "মাটি এখনো টিকে আছে কেন"
        },
        "p": [
          {
            "en": "The sentence begins with if. Al-Qurtubi says the verse tells us that He who was able to create the heavens and the earth is able to raise the dead, and able also to hasten the punishment of these people. The verse does not say that it was done. People who had just mocked Allah's Messenger ﷺ still had solid ground beneath them. Ibn Kathir calls this a delay, out of forbearance and pardon, and the reflection on 17:92 takes up his words.",
            "bn": "বাক্যটা শুরু হয়েছে 'যদি' দিয়ে। কুরতুবী বলেন, আয়াতটি জানিয়ে দেয়: আসমান ও জমিন যিনি সৃষ্টি করতে পেরেছেন, তিনি মৃতকে ওঠাতে সক্ষম, আর এদের শাস্তি এগিয়ে আনতেও সক্ষম। তা ঘটানো হয়েছে, এমন কথা আয়াতে নেই। একটু আগে যারা আল্লাহর রাসূল ﷺ-কে নিয়ে ঠাট্টা করেছে, তাদের পায়ের নিচেও মাটি শক্তই ছিল। ইবন কাসীর একে বলেন সহনশীলতা ও ক্ষমার কারণে পিছিয়ে দেওয়া। তাঁর সে কথার আলোচনা আছে ১৭:৯২ আয়াতে।"
          },
          {
            "en": "One limit must be stated plainly. The verse warns particular deniers of what Allah could do; it does not explain an earthquake, a landslide, a sinkhole or anything that falls from above today. Nobody who dies or loses a home in such an event is accused by it, and it licenses nothing against any living person or community. Whoever hears the warning can take it to his own heart, not aim it at someone else. Towards those who have been struck, it gives us no verdict to pronounce, and they are owed our help and our prayers.",
            "bn": "একটা সীমা পরিষ্কার করে বলা দরকার। আল্লাহ কী করতে পারেন, আয়াতটি নির্দিষ্ট কিছু অস্বীকারকারীকে সে ব্যাপারে সতর্ক করে। আজকের কোনো ভূমিকম্প, পাহাড়ধস, মাটি দেবে যাওয়া বা উপর থেকে কিছু পড়ার ব্যাখ্যা এটি নয়। এমন ঘটনায় যিনি প্রাণ হারান বা ঘর হারান, এ আয়াত তাঁকে দোষী করে না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। সতর্কবাণীটা যে শোনে, সে তা নিজের মনে নিতে পারে, অন্যের দিকে তাক করার জন্য তা নয়। বিপদে পড়া মানুষের ব্যাপারে এটি আমাদের হাতে কোনো রায় তুলে দেয় না। আমাদের সাহায্য আর দোয়া তাঁদের পাওনা।"
          }
        ]
      },
      {
        "h": {
          "en": "In That: In What, Exactly?",
          "bn": "'এতে' মানে ঠিক কীসে?"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-aya: surely in that is a sign. The commentators do not all point to the same place. At-Tabari says it is the way the sky and the earth encompass Allah's servants. As-Sa'di says it is their creation and the creatures in them, Ibn Kathir that it is in looking at their creation, and al-Baghawi says it is what you see of them. Al-Qurtubi and the Muyassar take in more: it is everything just mentioned of Our power.",
            "bn": "ইন্না ফী যালিকা লাআয়াহ: নিশ্চয়ই এতে আছে নিদর্শন। 'এতে' বলতে কী বোঝায়, তাফসীরকারেরা সবাই এক জায়গায় আঙুল রাখেন না। তাবারীর মতে, আসমান ও জমিন যেভাবে আল্লাহর বান্দাদের ঘিরে আছে, সেটাই। সা'দীর মতে, আসমান-জমিনের সৃষ্টি আর এদের ভেতরের যত মাখলুক। ইবন কাসীরের মতে, এদের সৃষ্টির দিকে তাকানোতে। বাগাভীর মতে, আসমান-জমিনের যা কিছু তোমরা দেখো। কুরতুবী ও মুয়াসসারের পরিধি আরও বড়: আমার কুদরতের যা কিছু এইমাত্র বলা হলো, সবটাই।"
          },
          {
            "en": "They also word differently what the sign shows. For Ibn Kathir and al-Baghawi it is evidence of the very thing that was mocked, Allah's power to raise the dead. At-Tabari draws it wider: it shows that He who did this is not kept from anything He wants to do, and nothing He wills is too hard for Him. If nothing is beyond Him, then neither is the act these people had picked out to laugh at.",
            "bn": "নিদর্শনটা কী দেখায়, সে কথাও তাঁরা একভাবে বলেন না। ইবন কাসীর ও বাগাভীর কাছে এটি ঠিক সেই জিনিসের প্রমাণ, যা নিয়ে ঠাট্টা হয়েছিল: মৃতকে ওঠানোর কুদরত আল্লাহর আছে। তাবারী আরও বড় করে বলেন: যিনি এ কাজ করেছেন, তিনি যা করতে চান তাতে তাঁকে ঠেকানোর কিছু নেই, আর তিনি যা চান তা তাঁর জন্য কঠিনও নয়। কিছুই যদি তাঁর সাধ্যের বাইরে না থাকে, তবে যে একটি কাজ বেছে নিয়ে এরা হেসেছিল, সেটিও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign for the Returning",
          "bn": "যে ফিরে আসে, নিদর্শন তার"
        },
        "p": [
          {
            "en": "The sky is over everyone, yet the sign is said to be li-kulli 'abdin munib, for every servant who turns back. Qatada explained munib in more than one wording: in Ibn Kathir, one who repents, and also one who comes towards Allah; in at-Tabari, one who comes forward repenting. At-Tabari's own gloss is longer: he has returned to his Lord in repentance, come back to knowing that He is One, acknowledged His lordship and yielded to His obedience. Al-Qurtubi and al-Baghawi say he returns to Allah with his heart. Ibn Kathir calls him discerning and understanding, always returning to Allah.",
            "bn": "আকাশ সবার মাথার উপরেই আছে, তবু নিদর্শনটির কথা বলা হয়েছে লিকুল্লি আবদিম মুনীব, ফিরে আসা প্রত্যেক বান্দার জন্য। মুনীব শব্দের ব্যাখ্যায় কাতাদার একটির বেশি কথা পৌঁছেছে। ইবন কাসীরে আছে, যে তওবা করে; আবার, যে আল্লাহর দিকে এগিয়ে আসে। তাবারীতে আছে, যে তওবা করে এগিয়ে আসে। তাবারীর নিজের ব্যাখ্যা আরও লম্বা: সে তওবা করে রবের কাছে ফিরেছে, তাঁর একত্বের জ্ঞানে ফিরে এসেছে, তাঁকে রব বলে মেনেছে, তাঁর আনুগত্যে নত হয়েছে। কুরতুবী ও বাগাভী বলেন, সে অন্তর দিয়ে আল্লাহর কাছে ফেরে। ইবন কাসীর তাকে বলেন বুঝমান ও বিচক্ষণ, যে বারবার আল্লাহর কাছে ফিরে আসে।"
          },
          {
            "en": "Why name this person when the sign is open to all? Because it is he, al-Qurtubi answers, who benefits from thinking about Allah's proofs and signs. As-Sa'di makes it a matter of degree. The more a servant turns to Allah, the more he gains from the signs, because his wishes and concerns already face his Lord and he goes back to Him in every affair. So he looks at created things with thought and takes a lesson, not with the heedless look that brings no benefit.",
            "bn": "নিদর্শন তো সবার জন্য খোলা, তাহলে এ মানুষটির নাম কেন? কুরতুবীর উত্তর: আল্লাহর দলিল আর নিদর্শন নিয়ে ভেবে উপকার পায় সে-ই। সা'দী একে দেখেন কমবেশির ব্যাপার হিসেবে। বান্দা যত বেশি আল্লাহর দিকে ফেরে, নিদর্শন থেকে তত বেশি পায়। কারণ তার ইচ্ছা আর ভাবনা আগে থেকেই রবের দিকে মুখ করে আছে, প্রতিটি ব্যাপারে সে তাঁর কাছেই ফিরে যায়। তাই সৃষ্টির দিকে সে তাকায় চিন্তা আর শিক্ষা নিয়ে। সে দৃষ্টি গাফেলের দৃষ্টি নয়, যাতে কোনো লাভ নেই।"
          },
          {
            "en": "There is hope in that kulli, every. What follows is this page's own reflection. The verse does not ask how far anyone had gone, or how late the turning came; it does not shut the door even on those who had been laughing. Someone who has been far from Allah for years can still be this servant. The same three words, li-kulli 'abdin munib, close 50:8, again after the sky and the earth. And the very next verse, 34:10, speaks of a servant of Allah, Dawud (AS), with whom mountains and birds were told to join in praise.",
            "bn": "এই 'কুল্লি', 'প্রত্যেক', শব্দটায় আশা আছে। এখানে যা বলা হচ্ছে তা এ লেখার নিজের ভাবনা। কে কত দূর চলে গিয়েছিল, কত দেরিতে ফিরল, আয়াত তা জিজ্ঞেস করে না। যারা একটু আগে হাসছিল, তাদের মুখের উপরেও দরজা বন্ধ করে না। বহু বছর আল্লাহ থেকে দূরে থাকা মানুষও এই বান্দা হতে পারে। একই তিনটি শব্দ, লিকুল্লি আবদিম মুনীব, ৫০:৮ আয়াতেরও শেষে আছে, সেখানেও আকাশ আর পৃথিবীর কথার পরে। আর ঠিক পরের আয়াত ৩৪:১০ বলে আল্লাহর এক বান্দা দাঊদ (আঃ)-এর কথা, যাঁর সঙ্গে তাসবীহে যোগ দিতে বলা হয়েছিল পাহাড় আর পাখিদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for Guard on Every Side",
          "bn": "সব দিক থেকে হেফাজতের দোয়া"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or gives an occasion for it. One general narration does share its directions, and the link is ours. Abu Dawud (5074) relates from 'Abdullah ibn 'Umar (RA) that the Messenger of Allah ﷺ never gave up certain supplications, evening and morning. In them he asks to be guarded in front and behind, right and left, and from above, and seeks refuge from harm that comes from below. Waki', one of its narrators, explains that last part as being swallowed by the earth. Abu Dawud gives no grading; the reflection on 7:17 has the wording.",
            "bn": "এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও বলেনি। তবে একটি সাধারণ বর্ণনায় এ আয়াতের দিকগুলো পাওয়া যায়; মিলটা আমাদের টানা। আবু দাউদ (৫০৭৪) আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণনা করেন, সন্ধ্যায় ও সকালে রাসূলুল্লাহ ﷺ কিছু দোয়া কখনো ছাড়তেন না। তাতে তিনি সামনে-পেছনে, ডানে-বামে ও উপর থেকে হেফাজত চান, আর নিচ থেকে আসা ক্ষতি থেকে আশ্রয় চান। বর্ণনাকারীদের একজন, ওয়াকী, শেষ অংশের ব্যাখ্যা দেন মাটিতে ধসে যাওয়া। আবু দাউদ কোনো মান উল্লেখ করেননি। দোয়ার কথাগুলো আছে ৭:১৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "So a believer can carry this verse through a day. The deniers were asked to look around them and take warning; whoever turns back looks around and asks for shelter, from Him who alone holds both the ground and the sky. Step outside once today and do what Qatada described: right, left, in front, behind. Then let the looking end where the verse ends, in a turning back.",
            "bn": "মুমিন তাই সারা দিন এ আয়াত সঙ্গে রাখতে পারে। অস্বীকারকারীদের বলা হয়েছিল চারপাশে তাকিয়ে সতর্ক হতে। যে ফিরে আসে, সে চারপাশে তাকিয়ে আশ্রয় চায়, তাঁরই কাছে, যিনি একা মাটি আর আকাশ দুটোই ধরে রেখেছেন। তাই আজ একবার বাইরে গিয়ে কাতাদা যেমন বলেছেন তেমনই তাকান: ডানে, বামে, সামনে, পেছনে। তারপর আয়াত যেখানে শেষ হয়েছে, আপনার তাকানোও শেষ হোক সেখানে, ফিরে আসায়।"
          }
        ]
      }
    ]
  },
  "34:10": {
    "sections": [
      {
        "h": {
          "en": "From Scoffers to a Servant",
          "bn": "বিদ্রূপকারীদের পর এক বান্দা"
        },
        "p": [
          {
            "en": "The verses before this one belong to the deniers. In 34:7 and 34:8 they mock a man who says they will be raised after their bodies are torn apart, and ask whether he has lied about Allah or is possessed. 34:9 answers by pointing at the sky above them and the ground beneath them, and closes: in that is a sign for every servant who turns back, munib. Then, with wa-laqad, and We certainly, the surah turns to a servant of Allah and to what he was given.",
            "bn": "এর আগের আয়াতগুলো অস্বীকারকারীদের। ৩৪:৭ ও ৩৪:৮ আয়াতে তারা এমন একজন মানুষকে নিয়ে ঠাট্টা করে, যিনি বলেন শরীর ছিন্নভিন্ন হয়ে যাওয়ার পরও তাদের আবার ওঠানো হবে। তারা প্রশ্ন তোলে, লোকটা কি আল্লাহর নামে মিথ্যা বানিয়েছে, নাকি তাকে জিনে ধরেছে? ৩৪:৯ আয়াত জবাব দেয় মাথার উপরের আকাশ আর পায়ের নিচের মাটি দেখিয়ে। আয়াতটি শেষ হয় এ কথায়: এতে নিদর্শন আছে আল্লাহর দিকে ফিরে আসা প্রত্যেক বান্দার জন্য, মুনীব। তারপর ওয়া লাকাদ, নিশ্চয়ই আমি, এই শব্দে সূরা ফিরে তাকায় আল্লাহর এক বান্দার দিকে, আর তাঁকে কী দেওয়া হয়েছিল সেদিকে।"
          },
          {
            "en": "Two of the commentaries name the purpose of the turn, and they place it differently. Al-Qurtubi reads it as addressed to those who denied the prophethood of Muhammad ﷺ: sending messengers is nothing new, for We sent messengers before, supported them with miracles and punished those who opposed them. Ma'arif al-Qur'an ties it to the denial of resurrection just answered: the stories of Dawud and Sulayman (AS) show Allah's power through acts people thought impossible, such as making iron as soft as wax. The verse itself names neither audience.",
            "bn": "এই মোড় ঘোরার উদ্দেশ্য দুটি তাফসীর বলে দেয়, তবে দুই রকমভাবে। কুরতুবীর মতে কথাটা তাদের উদ্দেশে, যারা মুহাম্মাদ ﷺ-এর নবুওয়াত অস্বীকার করত। রাসূল পাঠানো নতুন কিছু নয়। আগেও আমি রাসূল পাঠিয়েছি, মুজিযা দিয়ে তাঁদের সাহায্য করেছি, আর বিরোধীদের শাস্তি দিয়েছি। মাআরিফুল কুরআন একে জুড়ে দেয় সদ্য জবাব পাওয়া পুনরুত্থান-অস্বীকারের সঙ্গে। দাঊদ ও সুলাইমান (আঃ)-এর কাহিনি দেখায়, মানুষ যা অসম্ভব ভাবত, যেমন লোহাকে মোমের মতো নরম করা, আল্লাহ তা ঘটিয়ে নিজের কুদরত দেখিয়েছেন। আয়াত নিজে কোনো শ্রোতার নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bounty, and Its Source",
          "bn": "অনুগ্রহ ও তার উৎস"
        },
        "p": [
          {
            "en": "Wa-laqad atayna Dawuda minna fadlan: and We certainly gave Dawud bounty from Us. Al-Qurtubi glosses fadl as a matter by which We preferred him over others, then records that the scholars named nine things it might be: prophethood; the Zabur; knowledge, citing 27:15; strength, citing 38:17, the possessor of might; the subjecting of mountains and people; and four more, among them just judgement, the softening of iron and beauty of voice. Ma'arif al-Qur'an glosses the word as excess, favour or grace: attributes given to him beyond others.",
            "bn": "ওয়া লাকাদ আতাইনা দাঊদা মিন্না ফাদলা: আর নিশ্চয়ই আমি দাঊদকে আমার পক্ষ থেকে অনুগ্রহ দিয়েছিলাম। কুরতুবী ফাদলের অর্থ করেন এমন বিষয়, যা দিয়ে আমি তাঁকে অন্যদের উপর মর্যাদা দিয়েছি। তারপর জানান, এ অনুগ্রহ কী ছিল তা নিয়ে আলিমরা নয়টি জিনিসের কথা বলেছেন। নবুওয়াত; যাবূর; জ্ঞান, প্রমাণ ২৭:১৫; শক্তি, প্রমাণ ৩৮:১৭ আয়াতের 'যাল আইদ'; পাহাড় ও মানুষকে বশীভূত করা; আর বাকি চারটি, যার মধ্যে আছে ন্যায়বিচার, লোহা নরম করা ও সুন্দর কণ্ঠ। মাআরিফুল কুরআন শব্দটির অর্থ করে বাড়তি, অনুগ্রহ বা দয়া: অন্যদের চেয়ে বেশি করে তাঁকে দেওয়া কিছু গুণ।"
          },
          {
            "en": "The other commentators give shorter lists that fall inside his. Al-Baghawi names prophethood and the Book, then, under it is said, kingship, and then everything Dawud was singled out for, beauty of voice, softened iron and the rest. The Muyassar says prophethood, a Book and knowledge. Ibn Kathir speaks of prophethood joined with firm kingship and numerous troops, and of a mighty voice. As-Sa'di widens it to beneficial knowledge, righteous action, and blessings of religion and of this world. Whatever the content, the small word minna, from Us, names the Giver before the gift.",
            "bn": "অন্য তাফসীরকারদের তালিকা ছোট, আর সবগুলোই কুরতুবীর তালিকার ভেতরে পড়ে। বাগাভী বলেন নবুওয়াত ও কিতাব। তারপর 'বলা হয়' দিয়ে আনেন রাজত্ব, আর এরপর দাঊদ (আঃ)-কে বিশেষভাবে যা কিছু দেওয়া হয়েছিল: সুন্দর কণ্ঠ, নরম লোহা ইত্যাদি। মুয়াসসার বলে নবুওয়াত, কিতাব ও জ্ঞান। ইবন কাসীর বলেন নবুওয়াতের সঙ্গে মজবুত রাজত্ব আর বিপুল সৈন্যবাহিনীর কথা, আর এক বিশাল কণ্ঠের কথা। সা'দী একে আরও প্রশস্ত করেন: উপকারী জ্ঞান, নেক আমল, দ্বীন ও দুনিয়ার নিয়ামত। অনুগ্রহটা যা-ই হোক, ছোট্ট শব্দ মিন্না, আমার পক্ষ থেকে, দানের আগে দাতার কথা বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Send the Praise Back",
          "bn": "তাসবীহ ফিরিয়ে দাও"
        },
        "p": [
          {
            "en": "Ya jibalu awwibi ma'ahu: O mountains, awwibi with him. At-Tabari supplies the unspoken and We said, and glosses the command as glorify with him when he glorifies. He then gathers the early authorities who said sabbihi, glorify: Ibn Abbas by two routes, Mujahid by two, Qatada with the addition when he glorified, Ibn Zayd, who adds and the birds too, ad-Dahhak and Abu Abd ar-Rahman. Ibn Kathir names Ibn Abbas and Mujahid for the same gloss.",
            "bn": "ইয়া জিবালু আওয়িবী মাআহু: হে পর্বতমালা, তার সঙ্গে আওয়িবী। তাবারী না-বলা কথাটা জুড়ে দেন, 'আর আমি বললাম', আর আদেশটির অর্থ করেন: সে যখন তাসবীহ পড়ে, তোমরাও তার সঙ্গে তাসবীহ পড়ো। এরপর তিনি একে একে আনেন আগের যুগের সেই আলিমদের, যাঁরা অর্থ বলেছেন সাব্বিহী, তাসবীহ পড়ো। ইবন আব্বাস (রাঃ) দুই সূত্রে, মুজাহিদ দুই সূত্রে, কাতাদা 'যখন সে তাসবীহ পড়ে' যোগ করে, ইবন যায়দ 'পাখিরাও' যোগ করে, আর দাহহাক ও আবু আবদুর রহমান। ইবন কাসীরও এ অর্থের জন্য ইবন আব্বাস ও মুজাহিদের নাম নেন।"
          },
          {
            "en": "Two of them add a note on the word. At-Tabari says that ta'wib among the Arabs means returning, and a man's spending the night at home with his family, and cites a line of verse for it. Abu Maysara, reported by at-Tabari and al-Qurtubi, said the word means glorify in the language of Abyssinia. Ibn Kathir finds that doubtful, because ta'wib in Arabic already means tarji', sending back: the mountains and birds were ordered to send their voices back with his. The right meaning, he concludes, is return with him, glorifying with him.",
            "bn": "দুজন শব্দটি নিয়ে আলাদা মন্তব্য করেন। তাবারী বলেন, আরবদের কাছে তা'বীব মানে ফিরে আসা, আর রাতে নিজের ঘরে পরিবারের কাছে থাকা। এর পক্ষে তিনি একটি কবিতার চরণ উদ্ধৃত করেন। আবু মাইসারা বলেছিলেন, শব্দটি হাবশার ভাষায় 'তাসবীহ পড়ো' অর্থে। তাবারী ও কুরতুবী দুজনেই তাঁর কথা এনেছেন। ইবন কাসীর এ মত সন্দেহজনক মনে করেন, কারণ আরবিতে তা'বীব শব্দের মানেই তারজী', অর্থাৎ ফিরিয়ে দেওয়া। পাহাড় ও পাখিকে আদেশ করা হয়েছিল তাঁর কণ্ঠের সঙ্গে নিজেদের কণ্ঠ ফিরিয়ে দিতে। তাঁর সিদ্ধান্ত: সঠিক অর্থ হলো, তার সঙ্গে ফিরিয়ে বলো, তার সঙ্গে তাসবীহ পড়তে পড়তে।"
          },
          {
            "en": "Ma'arif al-Qur'an follows the same line, deriving awwibi from ta'wib, to return or repeat: once Dawud (AS) began his remembrance and glorification, the mountains were to repeat the same words after him. As-Sa'di describes the mountains and birds repeating the glorification and praise of their Lord in answer to him. Across these glosses one thing does not move. The hills are not told simply to praise; they are told to praise ma'ahu, with him, keeping time with one man's voice.",
            "bn": "মাআরিফুল কুরআনও একই পথে চলে। আওয়িবী এসেছে তা'বীব থেকে, যার অর্থ ফিরে আসা বা পুনরাবৃত্তি করা। দাঊদ (আঃ) যখন জিকির ও তাসবীহ শুরু করতেন, পাহাড়ের কাজ ছিল তাঁর পরে সেই একই শব্দগুলো আবার বলা। সা'দীর ভাষায়, পাহাড় ও পাখি তাঁর জবাবে নিজেদের রবের তাসবীহ ও প্রশংসা ফিরিয়ে ফিরিয়ে বলত। এই সব ব্যাখ্যায় একটা কথা স্থির থাকে। পাহাড়কে শুধু তাসবীহ পড়তে বলা হয়নি, বলা হয়েছে মাআহু, তার সঙ্গে। একজন মানুষের কণ্ঠের তালে তাল মিলিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day's Journey, or a Lament",
          "bn": "দিনভর পথচলা, নাকি বিলাপ"
        },
        "p": [
          {
            "en": "Another line of meaning comes from travel. Ibn Kathir reports that az-Zajjaji, in his grammar al-Jumal, read it as travel with him the whole day, ta'wib being the day's journey and isad the night's. Ibn Kathir calls this very strange, found with no one else; the language allows it, he grants, but it is far from the meaning here. Al-Baghawi, citing al-Qutaybi, keeps the travel sense but turns it to praise: as if Allah said, spend the whole day glorifying with him. Ibn Kathir's rejection and al-Qutaybi's use of the travel sense stand side by side.",
            "bn": "অর্থের আরেকটি ধারা এসেছে পথচলা থেকে। ইবন কাসীর জানান, যাজ্জাজী তাঁর ব্যাকরণগ্রন্থ আল-জুমালে এর অর্থ করেছেন: সারাদিন তার সঙ্গে চলো। তাঁর মতে তা'বীব হলো দিনভর চলা, আর ইসআদ রাতভর চলা। ইবন কাসীর একে খুবই অদ্ভুত বলেন, আর কারও কাছে তিনি এ মত পাননি। ভাষায় এর সুযোগ আছে, তিনি মানেন, কিন্তু এখানে আয়াতের অর্থ থেকে তা অনেক দূরে। বাগাভী কুতাইবীর বরাতে পথচলার অর্থটা রাখেন, তবে তাকে তাসবীহের দিকে ঘুরিয়ে দেন। যেন আল্লাহ বলছেন: সারাটা দিন তার সঙ্গে তাসবীহে কাটাও। ইবন কাসীরের প্রত্যাখ্যান আর কুতাইবীর পথচলা-অর্থের ব্যবহার, দুটোই পাশাপাশি থাকে।"
          },
          {
            "en": "There was also a variant reading. At-Tabari reports that some read ubi ma'ahu, from aba ya'ubu, meaning go about with him, and says he does not permit it, because it departs from the reading of the authoritative body of reciters. Al-Qurtubi names al-Hasan and Qatada among those who read ubi, return with him. Wahb ibn Munabbih, in al-Baghawi and al-Qurtubi, gave a different sense again: lament with him. No chain to the Prophet ﷺ stands behind it.",
            "bn": "একটি ভিন্ন কিরাআতও ছিল। তাবারী জানান, কেউ কেউ পড়তেন ঊবী মাআহু, আবা ইয়াঊবু থেকে, অর্থ: তার সঙ্গে ঘুরে বেড়াও। তাবারী বলেন, এভাবে পড়া তিনি জায়েয মনে করেন না, কারণ তা প্রামাণ্য কারীদের সম্মিলিত কিরাআতের বিপরীত। কুরতুবী জানান, যাঁরা ঊবী পড়তেন, অর্থাৎ তার সঙ্গে ফিরে এসো, তাঁদের মধ্যে ছিলেন হাসান ও কাতাদা। ওয়াহব ইবন মুনাব্বিহ আবার আরেক অর্থ দেন: তার সঙ্গে বিলাপ করো। বাগাভী ও কুরতুবী দুজনেই তা এনেছেন। নবী ﷺ পর্যন্ত কোনো সনদ এ ব্যাখ্যার পেছনে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift, Not an Echo",
          "bn": "প্রতিধ্বনি নয়, অনুগ্রহ"
        },
        "p": [
          {
            "en": "As-Sa'di asks why this was a blessing and gives several answers. It was among Dawud's particular gifts, given to no one before or after him. Seeing solid things and animals answer one another in praise would stir him, and stir others, to remember Allah. Many scholars, he adds, said it was delight at Dawud's voice: when he repeated glorification in a voice beyond any other, all who heard were moved, humans and jinn, even birds and mountains. Lastly, he may earn the reward of their glorifying, since he was its cause.",
            "bn": "এ ঘটনা কেন অনুগ্রহ, সা'দী সে প্রশ্ন তোলেন আর কয়েকটি জবাব দেন। এটা দাঊদ (আঃ)-এর বিশেষ দানগুলোর একটি, যা তাঁর আগে বা পরে আর কাউকে দেওয়া হয়নি। নিষ্প্রাণ বস্তু আর প্রাণীদের পরস্পর তাসবীহে সাড়া দিতে দেখলে তাঁর মনে, অন্যদের মনেও, আল্লাহর জিকিরের আগ্রহ জেগে উঠত। তিনি আরও বলেন, অনেক আলিমের মতে এটা ছিল দাঊদের কণ্ঠে মুগ্ধ হওয়া। অতুলনীয় সেই কণ্ঠে তিনি তাসবীহ ফিরিয়ে ফিরিয়ে পড়লে যে-ই শুনত সে-ই আবিষ্ট হতো, মানুষ, জিন, এমনকি পাখি আর পাহাড়ও। শেষে বলেন, হয়তো তাদের তাসবীহের সওয়াবও তিনি পাবেন, কারণ তিনিই এর উপলক্ষ।"
          },
          {
            "en": "Al-Qurtubi gives the theological account: Allah created glorification in the mountains as He created speech in the tree, so that people heard from them what is heard from a person glorifying, a miracle for Dawud. Wahb, as al-Qurtubi reports him, offers a more physical picture, which al-Baghawi also gives. When Dawud called out, the mountains answered with their echo and the birds gathered over him, and the echo people hear in mountains today, he says, dates from that.",
            "bn": "কুরতুবী দেন আকীদাগত ব্যাখ্যা। আল্লাহ যেমন গাছের ভেতর কথা সৃষ্টি করেছিলেন, তেমনি পাহাড়ের ভেতর তাসবীহ সৃষ্টি করেছিলেন। ফলে তাসবীহ পাঠকারীর মুখে যা শোনা যায়, মানুষ পাহাড় থেকেও তা-ই শুনত। এটা ছিল দাঊদ (আঃ)-এর মুজিযা। কুরতুবীর বর্ণনায় ওয়াহবের ছবিটা আরও বস্তুগত, বাগাভীতেও একই ছবি আছে। দাঊদ ডাক দিলে পাহাড় প্রতিধ্বনিতে জবাব দিত, আর পাখিরা তাঁর মাথার উপর এসে জড়ো হতো। ওয়াহবের দাবি, আজ পাহাড়ে মানুষ যে প্রতিধ্বনি শোনে তার শুরু সেখান থেকেই।"
          },
          {
            "en": "Ma'arif al-Qur'an argues against reading the scene as an echo. The mountains repeating after Dawud, it says, was not the reverberation heard inside a dome or a well, because the Qur'an presents it as a special grace given to him, while reverberation is a physical thing that works for anyone, even a disbeliever. Being a miracle, it adds, the glorifying must have been heard and understood by ordinary listeners, and it goes beyond the praise of all creation in 17:44. The two pictures are left side by side.",
            "bn": "মাআরিফুল কুরআন দৃশ্যটিকে প্রতিধ্বনি ভাবার বিপক্ষে যুক্তি দেয়। দাঊদের পরে পাহাড়ের ফিরিয়ে বলা গম্বুজ বা কুয়ার ভেতরের প্রতিধ্বনির মতো ছিল না। কারণ কুরআন একে তাঁর প্রতি বিশেষ অনুগ্রহ হিসেবে উল্লেখ করেছে। আর প্রতিধ্বনি নিছক বস্তুগত ব্যাপার, যেকোনো মানুষের বেলায় ঘটে, কাফিরের বেলায়ও। মাআরিফ আরও বলে, মুজিযা ছিল বলেই সাধারণ শ্রোতারা এ তাসবীহ শুনত ও বুঝত। আর ১৭:৪৪ আয়াতে সমস্ত সৃষ্টির যে তাসবীহের কথা আছে, এটা তার অতিরিক্ত কিছু। ওয়াহবের প্রতিধ্বনি আর মাআরিফের প্রত্যাখ্যান, দুই ছবিই এখানে পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Birds in the Same Company",
          "bn": "একই দলে পাখিরাও"
        },
        "p": [
          {
            "en": "Wa-t-tayra, and the birds, follows the vocative in the accusative case, and the commentators explain why. At-Tabari gives two ways: either the birds were addressed as the mountains were, which is Ibn Zayd's view, or a verb is understood, and We subjected the birds to him. Al-Qurtubi cites Sibawayh for the first, Abu Amr ibn al-Ala for an implied subjected, and al-Kisa'i for a link back to We gave: and We gave him the birds. He and al-Baghawi also report a nominative reading, wa-t-tayru.",
            "bn": "ওয়াত তাইরা, আর পাখিরা। সম্বোধনের পরে শব্দটি যবর নিয়ে এসেছে, তাফসীরকারেরা এর কারণ ব্যাখ্যা করেন। তাবারী দুটি পথ দেখান। হয় পাহাড়ের মতো পাখিদেরও ডাকা হয়েছিল, এটা ইবন যায়দের মত। নয়তো একটি ক্রিয়া উহ্য আছে: আর আমি পাখিদের তার বশীভূত করেছিলাম। কুরতুবী প্রথম মতের জন্য সীবাওয়াইহের নাম নেন, উহ্য 'বশীভূত করলাম'-এর জন্য আবু আমর ইবনুল আলার, আর 'আমি দিয়েছিলাম'-এর দিকে ফেরানোর জন্য কিসাঈর: আর তাকে পাখিও দিয়েছিলাম। তিনি ও বাগাভী পেশ দিয়ে ওয়াত তাইরু পড়ার কথাও জানান।"
          },
          {
            "en": "Whether the birds were summoned with the hills or subjected beside them, every reading keeps them in the same company. Ma'arif al-Qur'an links the scene to 38:18 and 38:19: the mountains glorifying with him at evening and sunrise, and the birds gathered. The wording there repays notice. 38:17 calls Dawud awwab, and 38:19 ends kullun lahu awwab; both words come from the root of awwibi. The command to the hills carries the very quality the Qur'an praises in the man.",
            "bn": "পাখিদের পাহাড়ের সঙ্গে ডাকা হোক বা পাশাপাশি বশ করা হোক, প্রতিটি কিরাআতে তারা একই দলে থাকে। মাআরিফুল কুরআন দৃশ্যটি জুড়ে দেয় ৩৮:১৮ ও ৩৮:১৯ আয়াতের সঙ্গে: পাহাড় সন্ধ্যায় ও সকালে তাঁর সঙ্গে তাসবীহ পড়ত, আর পাখিরা জড়ো হতো। সেখানকার শব্দচয়ন লক্ষ করার মতো। ৩৮:১৭ আয়াতে দাঊদকে বলা হয়েছে আওয়াব, আর ৩৮:১৯ শেষ হয়েছে কুল্লুন লাহু আওয়াব দিয়ে। দুটো শব্দই আওয়িবীর ধাতু থেকে। পাহাড়কে দেওয়া আদেশে সেই গুণটিই আছে, যে গুণের জন্য কুরআন মানুষটির প্রশংসা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Flutes of the Family of Dawud",
          "bn": "দাঊদ পরিবারের বাঁশি"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both bring a hadith here. Ibn Kathir, citing the Sahih, says the Prophet ﷺ heard Abu Musa al-Ash'ari (RA) reciting at night, stopped and listened. Al-Bukhari records the words from Abu Musa himself (Sahih al-Bukhari 5048): O Abu Musa! You have been given one of the mazamir (sweet melodious voices) of the family of David. Muslim has it too (Sahih Muslim 793), one of his chains adding that the Prophet ﷺ had listened to Abu Musa's recitation the night before.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এখানে একটি হাদীস আনেন। ইবন কাসীর সহীহের বরাতে বলেন, নবী ﷺ রাতে আবু মূসা আশআরী (রাঃ)-এর তিলাওয়াত শুনে থেমে দাঁড়ান, মন দিয়ে শোনেন। বুখারী আবু মূসার নিজের বর্ণনায় কথাটি এনেছেন (সহীহ বুখারী ৫০৪৮): হে আবু মূসা! তোমাকে দাঊদ পরিবারের মাযামীর, অর্থাৎ সুমধুর কণ্ঠগুলোর একটি দেওয়া হয়েছে। মুসলিমও হাদীসটি এনেছেন (সহীহ মুসলিম ৭৯৩)। তাঁর এক সনদে আছে, নবী ﷺ আগের রাতে আবু মূসার তিলাওয়াত শুনছিলেন।"
          },
          {
            "en": "Al-Qurtubi explains the word: the scholars say mizmar and mazmur mean a beautiful voice, and the piping instrument took its name from it. A beautiful voice, he says, is a gift and favour from Allah, and he counts it the ninth of the nine bounties. Many jurists of the great cities, he adds, approved of reciting with adornment and tarji', the very word Ibn Kathir used for the mountains' answer. The hadith is not about the verse's revelation; the two commentators attach it to show what Dawud's gift sounded like.",
            "bn": "কুরতুবী শব্দটির ব্যাখ্যা দেন। আলিমদের মতে মিযমার ও মাযমূর মানে সুন্দর কণ্ঠ, আর বাঁশির মতো বাদ্যযন্ত্রের নাম মিযমার হয়েছে সেখান থেকেই। তিনি বলেন, সুন্দর কণ্ঠ আল্লাহর দান ও অনুগ্রহ, আর নয়টি অনুগ্রহের নবমটি হিসেবে একে গণ্য করেন। তিনি আরও জানান, বিভিন্ন শহরের অনেক ফকীহ সুন্দর করে, তারজী' সহকারে তিলাওয়াত পছন্দ করেছেন। পাহাড়ের জবাব বোঝাতে ইবন কাসীর ঠিক এই শব্দটিই ব্যবহার করেছিলেন। হাদীসটি এ আয়াত নাযিলের প্রেক্ষাপট নয়। দাঊদ (আঃ)-এর দান কেমন শোনাত তা বোঝাতে দুই তাফসীরকার একে এখানে জুড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Iron Like Dough in His Hand",
          "bn": "তাঁর হাতে খামিরের মতো লোহা"
        },
        "p": [
          {
            "en": "Wa-alanna lahu al-hadid: and We made iron soft for him. At-Tabari says it is reported that iron was in his hand like wet clay, shaped as he wished without fire or hammering, and gives Qatada: he would shape it by hand without putting it in fire. Ibn Kathir names al-Hasan al-Basri, Qatada and al-A'mash: he needed neither fire nor hammer, but twisted it in his hand like threads. In al-Qurtubi, Ibn Abbas says it became like wax for him, al-Hasan like dough, and as-Suddi like wet clay, dough and wax.",
            "bn": "ওয়া আলান্না লাহুল হাদীদ: আর আমি তার জন্য লোহাকে নরম করে দিয়েছিলাম। তাবারী বলেন, বর্ণিত আছে যে লোহা তাঁর হাতে ভেজা মাটির মতো ছিল, আগুন বা হাতুড়ি ছাড়াই তিনি ইচ্ছেমতো আকার দিতেন। কাতাদার কথাও তিনি আনেন: আগুনে না দিয়েই তিনি হাত দিয়ে তা গড়তেন। ইবন কাসীর নাম নেন হাসান বসরী, কাতাদা ও আ'মাশের: তাঁর আগুন বা হাতুড়ি লাগত না, সুতার মতো হাতে পাকিয়ে নিতেন। কুরতুবীতে ইবন আব্বাস (রাঃ) বলেন মোমের মতো, হাসান বলেন খামিরের মতো, আর সুদ্দী বলেন ভেজা মাটি, খামির ও মোমের মতো।"
          },
          {
            "en": "The Muyassar and al-Baghawi also say like dough, al-Baghawi with wax beside it. These are the early commentators' likenesses, not words of the Prophet ﷺ. Al-Qurtubi also records, under it is said, that Dawud was given a strength with which he bent iron. So the wonder is placed in the metal made soft or in the hand made strong, while the verse says only We softened it. Its purpose comes in 34:11, make full coats of mail; Qatada, in Ibn Kathir's abridged English, and al-Qurtubi say Dawud was the first to make them, where before people wore plates.",
            "bn": "মুয়াসসার ও বাগাভীও বলেন খামিরের মতো, বাগাভী সঙ্গে মোমের কথাও বলেন। এগুলো আগের যুগের তাফসীরকারদের উপমা, নবী ﷺ-এর বাণী নয়। কুরতুবী 'বলা হয়' দিয়ে আরেকটি মত আনেন: দাঊদকে এমন শক্তি দেওয়া হয়েছিল যা দিয়ে তিনি লোহা বাঁকাতেন। তাহলে বিস্ময়টা কেউ দেখেন ধাতু নরম হওয়ায়, কেউ হাত শক্ত হওয়ায়। আয়াত শুধু বলে: আমি নরম করেছিলাম। কী জন্য, তা আসে ৩৪:১১ আয়াতে: পূর্ণ মাপের বর্ম বানাও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কাতাদা, আর কুরতুবীও বলেন, দাঊদই প্রথম এমন বর্ম বানান, তার আগে মানুষ পাত পরত।"
          }
        ]
      },
      {
        "h": {
          "en": "Eating From His Own Work",
          "bn": "নিজ হাতের উপার্জনে আহার"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the verse: people of virtue may learn crafts, and living by them does not lower their standing but adds to their merit, since it brings humility, independence from others and lawful earning free of anyone's favour. He then cites a hadith in the Sahih. Al-Bukhari records it from al-Miqdam (Sahih al-Bukhari 2072): \"Nobody has ever eaten a better meal than that which one has earned by working with one's own hands. The Prophet (ﷺ) of Allah, David used to eat from the earnings of his manual labor.\" Al-Baghawi quotes a shorter wording.",
            "bn": "কুরতুবী আয়াত থেকে একটি মাসআলা বের করেন। মর্যাদাবান মানুষও হাতের কাজ শিখতে পারেন, আর তা দিয়ে জীবিকা চালালে তাঁদের মর্যাদা কমে না, বরং বাড়ে। কারণ এতে মনে বিনয় আসে, অন্যের মুখাপেক্ষী থাকতে হয় না, আর কারও খোঁটা ছাড়া হালাল রুজি মেলে। এরপর তিনি সহীহ থেকে একটি হাদীস আনেন। বুখারী তা মিকদাম (রাঃ)-এর বর্ণনায় এনেছেন (সহীহ বুখারী ২০৭২): \"নিজ হাতের উপার্জনের চেয়ে উত্তম খাবার কেউ কখনো খায়নি। আল্লাহর নবী দাঊদ (আঃ) নিজ হাতের উপার্জন থেকে খেতেন।\" (আমাদের অনুবাদ) বাগাভী এর চেয়ে ছোট একটি ভাষ্য উদ্ধৃত করেন।"
          },
          {
            "en": "Both commentators also relay a story of why the iron was softened, which al-Baghawi introduces as what is narrated in the akhbar: an angel in human form met Dawud while he went about in disguise and spoke of his living from the public treasury, and Dawud asked Allah for a means of his own. It has no chain to the Prophet ﷺ, and its price for a coat changes from one telling to the next. It belongs with the isra'iliyyat, told and not built on. What stands is the verse and the sound hadith: a prophet given iron worked it and ate from his work.",
            "bn": "দুই তাফসীরকার লোহা নরম হওয়ার কারণ নিয়ে একটি কাহিনিও বর্ণনা করেন। বাগাভী শুরু করেন 'আখবারে যেমন বর্ণিত' বলে। ছদ্মবেশে ঘুরে বেড়ানো দাঊদের সঙ্গে মানুষের রূপে এক ফেরেশতার দেখা হয়। ফেরেশতা বাইতুল মাল থেকে তাঁর জীবিকা চালানোর কথা তোলেন, আর দাঊদ আল্লাহর কাছে নিজের উপার্জনের একটা উপায় চান। এর পেছনে নবী ﷺ পর্যন্ত কোনো সনদ নেই, এক বর্মের দামও এক বর্ণনা থেকে আরেক বর্ণনায় বদলে যায়। এটা ইসরাঈলিয়্যাতের অংশ, বলা যায় কিন্তু এর উপর কিছু দাঁড় করানো যায় না। টিকে থাকে আয়াত আর সহীহ হাদীসের কথা: লোহা পেয়ে একজন নবী তা দিয়ে কাজ করেছেন, আর নিজের কাজের উপার্জন খেয়েছেন।"
          }
        ]
      }
    ]
  },
  "34:11": {
    "sections": [
      {
        "h": {
          "en": "Soft Iron Receives an Order",
          "bn": "নরম লোহা, এবার কাজের হুকুম"
        },
        "p": [
          {
            "en": "34:10 ended with iron made soft for Dawud (AS). This verse opens with what the soft iron is for. At-Tabari supplies the link between them: and We charged him, make sabighat. As-Sa'di reads one favour unfolding in steps: Allah softened the iron so that he could make full coats of mail, and taught him how the work is done. Ma'arif al-Qur'an says the same of the softening, that it was there to make the work easy, and it counts the words about measuring as the last stage of his training in the craft.",
            "bn": "৩৪:১০ শেষ হয়েছিল দাঊদ (আঃ)-এর জন্য লোহা নরম করে দেওয়ার কথায়। সেই নরম লোহা কোন কাজে লাগবে, এ আয়াত শুরু হয় তা দিয়ে। দুই আয়াতের মাঝের কথাটা তাবারী জুড়ে দেন: আর আমি তাঁকে দায়িত্ব দিলাম, সাবিগাত বানাও। সা'দী দেখেন একই অনুগ্রহ ধাপে ধাপে খুলছে। আল্লাহ লোহা নরম করলেন, যাতে তিনি পূর্ণ মাপের বর্ম বানাতে পারেন, আবার কাজটা কীভাবে করতে হয় তা-ও শেখালেন। মাআরিফুল কুরআনও বলে, লোহা নরম করা হয়েছিল কাজ সহজ করার জন্য। মাপের কথাটাকে এ তাফসীর ধরে তাঁর কারিগরি শিক্ষার শেষ ধাপ হিসেবে।"
          },
          {
            "en": "What follows is our own observation, not a commentator's. The verse holds three commands and one statement. The first two speak to a single craftsman: make, and measure. The third is plural and takes in others: work righteousness, all of you. Then comes the statement that stands behind all three: I see what you do. A reader arriving from the singing mountains of 34:10 might expect more marvels. What he meets is a workbench, with instructions about size and fit. The gift came first, and the work began at once.",
            "bn": "এবারের কথাটা আমাদের নিজেদের লক্ষ করা, কোনো তাফসীরকারের নয়। আয়াতে আছে তিনটি আদেশ আর একটি ঘোষণা। প্রথম দুটি আদেশ একজন কারিগরকে: বানাও, আর মাপ ঠিক রাখো। তৃতীয়টি বহুবচনে, তাতে অন্যরাও শামিল: তোমরা সবাই নেক আমল করো। তারপর সেই ঘোষণা, যা তিন আদেশেরই পেছনে দাঁড়িয়ে আছে: তোমরা যা করো আমি তা দেখি। ৩৪:১০ আয়াতে পাহাড়ের তাসবীহ শুনে এসে পাঠক হয়তো আরও বিস্ময়ের অপেক্ষায় থাকেন। সামনে পান কাজের টেবিল, সঙ্গে মাপজোখের নির্দেশ। আগে এসেছে দান, আর কাজ শুরু হয়েছে সঙ্গে সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Full Enough to Cover",
          "bn": "গা ঢাকার মতো পূর্ণ"
        },
        "p": [
          {
            "en": "Sabighat is a description standing by itself: full ones. The verse does not name the object, and the commentators supply it: coats of mail. At-Tabari explains the word as coats that are complete and whole, and brings Ibn Zayd's gloss, coats of iron mail. Al-Qurtubi goes to usage: a coat of mail or a garment is said to be sabigh when it covers everything it is worn over and some of it is left over. Al-Baghawi pictures them as full, wide and so long that they trail on the ground. Al-Muyassar says complete and wide.",
            "bn": "সাবিগাত আসলে একটা গুণের নাম, একা দাঁড়িয়ে আছে: পূর্ণ মাপের জিনিস। কোন জিনিস, আয়াত তা বলে না। তাফসীরকারেরা বলে দেন: বর্ম। তাবারীর ব্যাখ্যায় এগুলো পুরোপুরি সম্পূর্ণ বর্ম। ইবন যায়দের কথাও তিনি আনেন: লোহার বর্ম। কুরতুবী যান শব্দের ব্যবহারে। বর্ম বা কাপড় যার গায়ে ওঠে তার সবটা ঢেকে দিয়েও যখন কিছু বাড়তি থাকে, তখন তাকে সাবিগ বলা হয়। বাগাভীর ছবিতে বর্মগুলো পূর্ণ, চওড়া আর এত লম্বা যে মাটিতে ঘষা খায়। মুয়াসসার বলে, সম্পূর্ণ ও প্রশস্ত।"
          },
          {
            "en": "The Qur'an uses the same root for Allah's own giving. In 31:20 He has asbagha, made full, His favours upon you, seen and unseen; the reflection on 31:20 takes up that verb. Setting the two side by side is our observation, not something the commentaries read here say. Yet it gives the order a certain warmth. The craftsman is asked to give other people a fullness like the fullness he has been given. And the first thing asked of his work concerns the person who will stand inside it: let nothing of them be left uncovered.",
            "bn": "আল্লাহর নিজের দানের বেলায়ও কুরআন এই একই ধাতুর শব্দ এনেছে। ৩১:২০ আয়াতে তিনি তোমাদের উপর তাঁর দেখা ও না-দেখা নিয়ামত আসবাগা করেছেন, মানে পূর্ণ করে দিয়েছেন। ক্রিয়াটির আলোচনা আছে ৩১:২০ আয়াতের পাতায়। দুই আয়াতকে পাশাপাশি রাখাটা আমাদের কাজ, এখানে পড়া তাফসীরগুলো তা বলেনি। তবু এতে হুকুমটার মধ্যে একটা উষ্ণতা টের পাওয়া যায়। কারিগর নিজে যেমন ভরপুর পেয়েছেন, অন্যকেও তেমনি ভরপুর দিতে বলা হচ্ছে। তাঁর কাজের কাছে প্রথম দাবিটাই সেই মানুষকে নিয়ে, যে এর ভেতরে দাঁড়াবে: তার কিছুই যেন খোলা না থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivet, Ring or Weave",
          "bn": "পিন, কড়া, নাকি বুনন"
        },
        "p": [
          {
            "en": "Then wa-qaddir fi as-sard: and measure in the sard. At-Tabari says the interpreters differed over this last word. Some said it is the rivet that closes the rings, and he cites Qatada: the sard is the pins in the rings. Others said it is the rings themselves, and he cites Ibn Zayd: measure those rings. From Ibn 'Abbas (RA) he brings a third explanation, the holes of the mail, where its rivets are made firm. Ibn Kathir carries a different report from Ibn 'Abbas (RA), in which the sard is the rings of iron.",
            "bn": "এরপর ওয়া কাদ্দির ফিস সারদ: আর সারদে মাপ ঠিক রাখো। তাবারী বলেন, শেষ শব্দটা নিয়ে ব্যাখ্যাকারেরা একমত নন। একদল বলেন, কড়ার মুখ যে পিন দিয়ে আটকানো হয় সেটাই সারদ। এ মতে তিনি কাতাদার কথা আনেন: সারদ হলো কড়ার ভেতরের পিন। আরেক দল বলেন, সারদ মানে কড়াগুলোই। এখানে তিনি আনেন ইবন যায়দের কথা: ওই কড়াগুলোর মাপ ঠিক করো। ইবন আব্বাস (রাঃ) থেকে তিনি তৃতীয় একটি ব্যাখ্যাও আনেন: বর্মের ছিদ্র, যেখানে পিন শক্ত হয়ে বসে। ইবন কাসীর আবার ইবন আব্বাস (রাঃ) থেকে ভিন্ন একটি বর্ণনা আনেন, সেখানে সারদ মানে লোহার কড়া।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi take sard as the weaving of mail, and note that its maker is called a sarrad or a zarrad. Al-Baghawi also records the rivet, under it is said. Al-Qurtubi adds that the verb is used for stitching, and that in mail it means making it firm and setting its rings in even order. As-Sa'di describes the steps: shape it into rings, then pass one into another. None of them argues against the other readings. Pin, hole, ring and weave, we may add, all belong to one joint, and a fault in any of them is a fault in the coat.",
            "bn": "কুরতুবী ও বাগাভী সারদকে ধরেন বর্ম বোনা অর্থে। তাঁরা জানান, এর কারিগরকে সাররাদ বা যাররাদ বলা হয়। বাগাভী 'বলা হয়' দিয়ে পিনের অর্থটাও রাখেন। কুরতুবী আরও বলেন, সেলাইয়ের বেলায়ও এ ক্রিয়া চলে। বর্মের ক্ষেত্রে এর মানে তাকে মজবুত করা, আর কড়াগুলো একটার পর একটা সমান সারিতে বসানো। সা'দী কাজের ধাপ বলেন: আগে কড়া বানাও, তারপর একটার ভেতর আরেকটা ঢোকাও। অন্য মতগুলোকে কেউ খণ্ডন করেন না। আমাদের কথাটা এই: পিন, ছিদ্র, কড়া আর বুনন সবই এক জোড়ের অংশ, এর যেকোনোটায় খুঁত থাকলে খুঁত থাকে গোটা বর্মে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure Between Two Faults",
          "bn": "দুই খুঁতের মাঝখানে মাপ"
        },
        "p": [
          {
            "en": "What exactly was to be measured? Most of the early answers look at the pin. At-Tabari explains: do not make the pin thick and the ring narrow, so that the ring breaks, nor the ring wide and the pin thin, so that it slips about inside. He brings Mujahid and al-Hakam to the same effect, and al-Qurtubi gives it from Ibn 'Abbas (RA). Ibn Zayd, in al-Qurtubi, looks at the ring: not so small that the mail is too weak to defend, nor so large that its wearer suffers for it. Al-Muyassar follows him, and says the large ring weighs the wearer down.",
            "bn": "ঠিক কোন জিনিসের মাপ নিতে বলা হলো? আগের যুগের বেশির ভাগ উত্তর পিনের দিকে তাকায়। তাবারী বোঝান: পিন মোটা আর কড়া সরু কোরো না, তাতে কড়া ভেঙে যাবে। আবার কড়া চওড়া আর পিন চিকন কোরো না, তাতে পিন ভেতরে নড়বড় করবে। একই কথা তিনি মুজাহিদ ও হাকাম থেকে আনেন, আর কুরতুবী আনেন ইবন আব্বাস (রাঃ) থেকে। কুরতুবীর বর্ণনায় ইবন যায়দ তাকান কড়ার দিকে। কড়া এত ছোট নয় যে বর্ম দুর্বল হয়ে আঘাত ঠেকাতে পারবে না, এত বড়ও নয় যে যে পরবে তারই কষ্ট হবে। মুয়াসসারও এ পথে হাঁটে, আর বলে বড় কড়া পরিধানকারীর গায়ে ভারী হয়ে চাপে।"
          },
          {
            "en": "Qatada, in al-Qurtubi, looks at the whole coat. Armour before Dawud (AS) was made of plates and was heavy, so he was told to measure out both lightness and strength. Al-Qurtubi spells it out: do not chase strength until the coat is heavy, nor lightness until the protection is gone. Al-Baghawi says to keep to the middle and to what is needed. Ma'arif al-Qur'an speaks of links that match, so that the coat is strong and good to look at, and concludes that beauty in made things is desirable. In all these accounts, we may add, there are two ways to fail, with the craft between them.",
            "bn": "কুরতুবীর আনা কাতাদার কথায় চোখ যায় গোটা বর্মের দিকে। দাঊদ (আঃ)-এর আগে বর্ম হতো পাতের, আর তা ছিল ভারী। তাই তাঁকে বলা হলো হালকা আর মজবুত, দুটোরই মাপ রাখতে। কুরতুবী খুলে বলেন: মজবুত করতে গিয়ে ভারী কোরো না, হালকা করতে গিয়ে সুরক্ষাটাই হারিয়ো না। বাগাভী বলেন, মাঝামাঝি থাকো, যতটুকু দরকার ততটুকু। মাআরিফুল কুরআন বলে সমান মাপের কড়ার কথা, যাতে বর্ম মজবুত হয়, দেখতেও ভালো লাগে। এ থেকে তাদের সিদ্ধান্ত, বানানো জিনিসের সৌন্দর্যের দিকেও নজর রাখা ভালো। আমরা এটুকু যোগ করি: প্রতিটি ব্যাখ্যাতেই ভুল করার পথ দুটি, আর কারিগরি বেঁচে থাকে সেই দুইয়ের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ring After Ring, Word After Word",
          "bn": "কড়ার পর কড়া, কথার পর কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi then follows sard out of the workshop. People use it of speech and of fasting, he says, when the parts are brought one straight after another in a single row. He recalls what 'A'isha (RA) said of the Prophet's ﷺ way of talking. Sahih al-Bukhari (3567) has it from her: \"The Prophet (ﷺ) used to talk so clearly that if somebody wanted to count the number of his words, he could do so.\" Al-Qurtubi brings the hadith to explain a word. It is not about this verse, and no commentary read here attaches a hadith to the verse's meaning.",
            "bn": "কুরতুবী এরপর সারদ শব্দটাকে কারখানার বাইরে নিয়ে যান। কথা আর রোজার বেলায়ও মানুষ শব্দটা বলে, যখন একটার ঠিক পরে আরেকটা এক সারিতে আসতে থাকে। নবী ﷺ কীভাবে কথা বলতেন, সে বিষয়ে আয়েশা (রাঃ)-এর কথা তিনি স্মরণ করান। সহীহ বুখারীতে (৩৫৬৭) তাঁর বর্ণনা এসেছে: \"নবী ﷺ এমনভাবে কথা বলতেন যে কেউ তাঁর কথা গুনতে চাইলে গুনে ফেলতে পারত।\" (আমাদের অনুবাদ) কুরতুবী হাদীসটি এনেছেন একটা শব্দ বোঝাতে। এটি এ আয়াত সম্পর্কে নয়। এখানে পড়া কোনো তাফসীরই আয়াতের অর্থের সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          },
          {
            "en": "In a second narration under the same number, 'A'isha (RA) says that the Prophet ﷺ did not run his talk together as others did, and her verb is yasrud, from the same root as the sard of our verse. The contrast that follows is ours. In a coat of mail, unbroken succession is the virtue: where ring fails to follow ring, a blade gets in. In speech that is meant to teach, the small gap is the virtue, because it lets the listener keep what was said. It is one word, and its right measure changes with the work in hand.",
            "bn": "একই নম্বরের দ্বিতীয় বর্ণনায় আয়েশা (রাঃ) বলেন, অন্যরা যেমন একটানা কথা বলে যায়, নবী ﷺ তেমন বলতেন না। সেখানে তাঁর ক্রিয়াটি ইয়াসরুদ, আমাদের আয়াতের সারদ যে ধাতুর, সেই একই ধাতুর। এরপরের তুলনাটা আমাদের। বর্মে ফাঁক না রেখে একটার পর একটা বসানোই গুণ, কারণ কড়ার পর কড়া না এলে সেই ফাঁকে ফলা ঢুকে পড়ে। কিন্তু যে কথা শেখানোর জন্য বলা, তাতে অল্প একটু ফাঁকই গুণ, কারণ শ্রোতা তখন কথাটা ধরে রাখতে পারে। শব্দ একটাই, অথচ কাজ বদলালে তার ঠিক মাপও বদলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Hour Left for Worship",
          "bn": "ইবাদতের জন্য রাখা সময়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an records one more sense of measure, which it takes from Ruh al-Ma'ani and credits to some early commentators without naming them. On this view the thing to be measured is time. The craft was to have a fixed share of the day, so that it would not swallow most of it and disturb Dawud's (AS) worship and his duties of state. From this the author draws a counsel for people in industry and labour: keep some time for worship and for your own growth, and keep your hours in order. The other commentaries read here all measure the metal.",
            "bn": "মাপের আরও একটা অর্থ মাআরিফুল কুরআনে আছে। রূহুল মাআনী থেকে নিয়ে এ তাফসীর তা আগের যুগের কয়েকজন ব্যাখ্যাকারের মত বলে জানায়, নাম বলে না। এ মতে মাপতে বলা হয়েছে সময়। বর্মের কাজ দিনের একটা নির্দিষ্ট অংশ নেবে। তা যেন দিনের বেশির ভাগ গিলে না ফেলে, আর দাঊদ (আঃ)-এর ইবাদত ও রাষ্ট্রের দায়িত্বে ব্যাঘাত না ঘটায়। এ থেকে লেখক শিল্প ও শ্রমের মানুষদের একটা পরামর্শ দেন: ইবাদত আর নিজের উন্নতির জন্য কিছু সময় রাখুন, কাজের সময়টা গুছিয়ে নিন। এখানে পড়া বাকি তাফসীরগুলো সবাই মাপে ধাতুকে।"
          },
          {
            "en": "Less common as it is, the reading sits well beside the next words, we may say, since the verse moves straight from the links to righteous work. How prayer was kept alive in that household is told in the reflection on 34:13. For us the question is plain enough. Work rarely announces that it has taken too much. It borrows the half hour before sunset, then the evening, then the talk we owed a child. A pin too thick splits the ring that holds it, and a job that has outgrown its place can do the same to a life.",
            "bn": "মতটা কম প্রচলিত। তবু আমাদের মনে হয়, পরের কথাটার পাশে তা বেশ মানায়, কারণ কড়ার কথা বলেই আয়াত চলে যায় নেক আমলে। ওই পরিবারে নামাজ কীভাবে জারি থাকত, তা আছে ৩৪:১৩ আয়াতের আলোচনায়। আমাদের জন্য প্রশ্নটা সোজা। কাজ যে বেশি জায়গা নিয়ে ফেলেছে, সে কথা কাজ নিজে কখনো জানান দেয় না। প্রথমে সে ধার নেয় মাগরিবের আগের আধা ঘণ্টা, তারপর গোটা সন্ধ্যা, তারপর সন্তানের সঙ্গে গল্প করার সময়টুকু। পিন বেশি মোটা হলে যে কড়া তাকে ধরে রাখে সেটাই ফেটে যায়। নিজের সীমা ছাড়ানো কাজও জীবনের সঙ্গে তা-ই করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Command Turns Plural",
          "bn": "এবার ডাক সবাইকে"
        },
        "p": [
          {
            "en": "Wa-'malu salihan: and work righteousness. The verb is now plural. At-Tabari explains it as, work, O Dawud, you and your family, in obedience to Allah. Al-Qurtubi, al-Baghawi and al-Muyassar also hear Dawud (AS) and his household addressed, and al-Qurtubi compares 34:13, where the family of Dawud is told to work in thanks. Ibn Kathir ties the command to the gift: work righteously in the blessings Allah has given you. As-Sa'di likewise hears a call to thanks, since the favours on him and his family have just been told.",
            "bn": "ওয়ামালূ সালিহা: আর তোমরা নেক আমল করো। ক্রিয়াটি এবার বহুবচনে। তাবারী অর্থ করেন: হে দাঊদ, তুমি ও তোমার পরিবার আল্লাহর আনুগত্যে কাজ করো। কুরতুবী, বাগাভী ও মুয়াসসারও বলেন, কথাটা দাঊদ (আঃ) ও তাঁর পরিবারকে বলা। কুরতুবী তুলনা টানেন ৩৪:১৩ আয়াতের সঙ্গে, যেখানে দাঊদের পরিবারকে শোকরের সঙ্গে কাজ করতে বলা হয়েছে। ইবন কাসীর আদেশটাকে জুড়ে দেন দানের সঙ্গে: আল্লাহ তোমাদের যে নিয়ামত দিয়েছেন, তাতে নেক আমল করো। সা'দীও এখানে শোনেন শোকরের ডাক, কারণ এইমাত্র বলা হলো তাঁর ও তাঁর পরিবারের উপর অনুগ্রহের কথা।"
          },
          {
            "en": "As-Sa'di adds how such work is done: be mindful of Allah in it, by making it sound and by guarding it from whatever would spoil it. We notice how well those words would suit a coat of mail. The verse itself invites the comparison, for it uses one verb for both, i'mal for the armour and i'malu for righteousness. A good deed, too, can be left loose, done without thought and soon shaken out. It can be forced, driven so hard that it cracks the one who carries it. It asks for the same patient fitting.",
            "bn": "এমন আমল কীভাবে করতে হয়, সা'দী তা-ও বলেন। কাজের মধ্যে আল্লাহকে খেয়ালে রাখো, কাজটাকে ঠিকঠাক করে তোলো, আর যা তাকে নষ্ট করে তা থেকে বাঁচাও। আমরা লক্ষ করি, কথাগুলো একটা বর্মের বেলায়ও কী সুন্দর খাটে। তুলনাটা আয়াত নিজেই মনে করিয়ে দেয়, কারণ দুই জায়গায় ক্রিয়া একই: বর্মের জন্য ইমাল, নেক আমলের জন্য ইমালূ। নেক আমলও ঢিলা থেকে যেতে পারে। বেখেয়ালে করা হয়, তারপর অল্পতেই খসে পড়ে। আবার জোর করে এত চাপানো হতে পারে যে, যে মানুষ তা বইছে সে-ই ভেঙে পড়ে। কড়া আর পিনের মতো এখানেও দরকার ধৈর্য ধরে মাপে মাপে বসানো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Coat That Fed Others",
          "bn": "যে বর্মে অন্যের রুটি জুটত"
        },
        "p": [
          {
            "en": "The object in this verse is made to guard a body. Ibn Zayd and al-Muyassar judge the ring by whether the mail can defend, and as-Sa'di quotes 21:80 here, where the craft is taught to protect you. That the Prophet ﷺ himself wore mail is noted in the reflection on 16:81. The verse tells of a prophet taught to make protective clothing. It does not praise war, and it gives no licence for aggression against any living person or community. Ma'arif al-Qur'an takes from it the honour of useful making, and says that looking down on labourers is a sin.",
            "bn": "এ আয়াতের জিনিসটা বানানো হয় শরীর বাঁচাতে। ইবন যায়দ ও মুয়াসসার কড়ার মাপ বিচার করেন এ দিয়ে যে বর্মটা আঘাত ঠেকাতে পারবে কি না। সা'দী এখানে ২১:৮০ আয়াত আনেন, যেখানে এ কারিগরি শেখানো হয়েছে তোমাদের বাঁচাতে। নবী ﷺ নিজেও যে বর্ম পরেছেন, সে কথা আছে ১৬:৮১ আয়াতের আলোচনায়। আয়াতটি বলছে একজন নবীকে সুরক্ষার পোশাক বানানো শেখানোর কথা। যুদ্ধের প্রশংসা এতে নেই, আজকের কোনো মানুষ বা গোষ্ঠীর উপর আগ্রাসনের অনুমতিও নেই। মাআরিফুল কুরআন এখান থেকে তুলে আনে দরকারি জিনিস বানানোর মর্যাদা, আর বলে শ্রমিককে ছোট করে দেখা গুনাহ।"
          },
          {
            "en": "Ibn Kathir carries two early reports about the coats. Ibn Shawdhab said Dawud (AS) finished one each day and sold it for six thousand dirhams, two thousand for himself and his family and four thousand to feed the Children of Israel fine bread. Wahb ibn Munabbih said he gave away a third, lived with his family on a third, and kept a third to give day by day. These are not words of the Prophet ﷺ, and they do not match in detail. What is sound, that Dawud (AS) ate from the work of his hands, is quoted in the reflection on 34:10.",
            "bn": "বর্মগুলোর দাম কোথায় যেত, সে বিষয়ে ইবন কাসীর আগের যুগের দুটি বর্ণনা আনেন। ইবন শাওযাব বলেন, দাঊদ (আঃ) প্রতিদিন একটা বর্ম শেষ করে ৬ হাজার দিরহামে বিক্রি করতেন। ২ হাজার রাখতেন নিজের ও পরিবারের জন্য, আর ৪ হাজার দিয়ে বনী ইসরাঈলকে ভালো রুটি খাওয়াতেন। ওয়াহব ইবন মুনাব্বিহ বলেন, দামের এক-তৃতীয়াংশ তিনি সদকা করতেন, এক-তৃতীয়াংশে নিজে ও পরিবার চলতেন, আর বাকি এক-তৃতীয়াংশ রেখে দিতেন দিনে দিনে দান করার জন্য। এগুলো নবী ﷺ-এর কথা নয়, খুঁটিনাটিও মেলে না। যা সহীহ সূত্রে এসেছে তা হলো, দাঊদ (আঃ) নিজ হাতের উপার্জন খেতেন। হাদীসটি আছে ৩৪:১০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen Down to the Rivet",
          "bn": "ছোট্ট পিনটাও তাঁর চোখে"
        },
        "p": [
          {
            "en": "Inni bima ta'maluna basir: I, of what you do, am Seeing. At-Tabari explains: I have sight of what you and your followers do, none of it is hidden from Me, and I will repay you and them for all of it. Ibn Kathir says, watching over you, seeing your deeds and your words. As-Sa'di and al-Muyassar also say that nothing of it is hidden from Him. One small turn is worth noticing, and this is our remark. In 34:10 the gifts come in the plural of majesty, We gave and We made soft. Here, where the work is seen, the verse says I.",
            "bn": "ইন্নী বিমা তা'মালূনা বাসীর: তোমরা যা করো, আমি তা দেখি। তাবারী বোঝান: তুমি ও তোমার অনুসারীরা যা করো তা আমার দৃষ্টিতে আছে, তার কিছুই আমার কাছে গোপন নয়, আর সবকিছুর প্রতিদান আমি তোমাকে ও তাদের দেব। ইবন কাসীর বলেন, তিনি তোমাদের উপর নজর রাখছেন, তোমাদের কাজ ও কথা দেখছেন। সা'দী ও মুয়াসসারও বলেন, এর কিছুই তাঁর কাছে গোপন থাকে না। ছোট্ট একটা বাঁক চোখে পড়ার মতো, আর এ কথা আমাদের। ৩৪:১০ আয়াতের আরবিতে দানের কথা এসেছে মর্যাদাসূচক বহুবচনে: আমরা দিয়েছি, আমরা নরম করেছি। এখানে, কাজ দেখার বেলায়, আরবিতে আছে একবচন: আমি।"
          },
          {
            "en": "So the verse ends where the craftsman might feel most alone, bent over a pin that no buyer will ever inspect. The closing thought is ours. Most honest work has such places: the dose a nurse counts twice, the sum a clerk checks again, the wire behind the wall. People will trust it without knowing it was there. Allah knows. That need not frighten anyone who is trying, since the One who sees is the One who softened the iron to begin with. Before the day closes, choose one hidden part of your work and make it right, not loose and not forced, for Him.",
            "bn": "আয়াত তাই শেষ হয় এমন জায়গায়, যেখানে কারিগর হয়তো সবচেয়ে একা। ঝুঁকে আছেন একটা পিনের উপর, যা কোনো ক্রেতা কখনো পরখ করবে না। শেষ ভাবনাটা আমাদের। সৎ কাজের প্রায় সবটাতেই এমন জায়গা থাকে। নার্স যে ওষুধের মাত্রা দুবার গোনেন, হিসাবরক্ষক যে যোগফল আবার মেলান, দেয়ালের আড়ালের যে তার। মানুষ তার উপর ভরসা করবে, অথচ জানবেও না সেটা ছিল। আল্লাহ জানেন। যে চেষ্টা করছে তার এতে ভয় পাওয়ার কিছু নেই, কারণ যিনি দেখছেন তিনিই তো শুরুতে লোহা নরম করে দিয়েছিলেন। আজ দিন ফুরানোর আগে নিজের কাজের একটা আড়ালের অংশ বেছে নিন। সেটা ঠিক করুন তাঁর জন্য, ঢিলাও নয়, জোর করেও নয়।"
          }
        ]
      }
    ]
  },
  "34:12": {
    "sections": [
      {
        "h": {
          "en": "The Wind Made to Serve",
          "bn": "বাতাস তাঁর অধীনে"
        },
        "p": [
          {
            "en": "The verse opens by handing Sulayman (AS) the wind. At-Tabari raises the reading first: most reciters read ar-riha in the accusative, so the sense runs, and We subjected the wind for Sulayman, while Asim read ar-rihu in the nominative. At-Tabari prefers the accusative on the agreed practice of the reciters. Al-Qurtubi notes that the meaning does not really change, since none subjects the wind but Allah; even the nominative reading carries that this dominion was granted, not seized by the hand that held it.",
            "bn": "আয়াতের শুরুতেই বাতাস তুলে দেওয়া হয় সুলাইমান (আঃ)-এর হাতে। তাবারী আগে কিরাআতের কথা তোলেন: অধিকাংশ ক্বারী পড়েন আর-রীহা, কর্মকারকে, অর্থ দাঁড়ায় আর আমি সুলাইমানের জন্য বাতাসকে অধীন করে দিয়েছি; আসিম পড়েন আর-রীহু, কর্তৃকারকে। তাবারী ক্বারীদের স্বীকৃত আমলের ভিত্তিতে কর্মকারকের পাঠকেই প্রাধান্য দেন। কুরতুবী বলেন, অর্থে আসলে তফাত হয় না, কারণ বাতাসকে আল্লাহ ছাড়া কেউ অধীন করতে পারে না। কর্তৃকারকের পাঠেও তাই অর্থ থাকে: এ কর্তৃত্ব দেওয়া হয়েছিল, ধারক নিজে ছিনিয়ে নেয়নি।"
          },
          {
            "en": "Then the measure: ghuduwwuha shahr wa-rawahuha shahr. At-Tabari reads the wind's course from dawn to midday as a month's travel, and from midday to night as another month's travel. The Muyassar and as-Sa'di say the same, that in a single day it crossed what would take two months on the ground. At-Tabari quotes Qatadah plainly: it journeyed two months in one day. The gift was not speed for its own sake, but a reach no mount could ever give a king.",
            "bn": "এরপর আসে মাপ: গুদুউহা শাহর ওয়া রাওয়াহুহা শাহর। তাবারীর পাঠে ভোর থেকে দুপুর পর্যন্ত বাতাসের যাত্রা ছিল এক মাসের পথ, আর দুপুর থেকে রাত পর্যন্ত আরও এক মাসের পথ। মুয়াসসার আর সা'দীও একই কথা বলেন: এক দিনে তা এতটা পথ পাড়ি দিত, মাটির উপর দিয়ে যেতে যাতে দুই মাস লাগত। তাবারী কাতাদার কথা সোজাসুজি উদ্ধৃত করেন: এক দিনে দুই মাসের পথ। এ দানের মূল কথা কেবল গতি নয়; এমন নাগাল, যা কোনো বাহন কোনো রাজাকে কোনোদিন দিতে পারে না।"
          },
          {
            "en": "Al-Hasan al-Basri pictured the route. As Ibn Kathir relays it, Sulayman (AS) would set out in the morning, come down at Istakhr to eat, then fly on and pass the night at Kabul; between Damascus and Istakhr lies a month's hard riding, and between Istakhr and Kabul the same again. Al-Qurtubi carries a like image from Bayt al-Maqdis. The commentators differ over the cities but not over the claim: a throne of state moved on the air at the word of a man who had not made the wind.",
            "bn": "আল-হাসান বসরী পথটা এঁকেছেন। ইবন কাসীর যেভাবে বর্ণনা করেন, সুলাইমান (আঃ) সকালে রওনা হতেন, ইসতাখরে নেমে খাবার খেতেন, তারপর আবার উড়ে গিয়ে রাত কাটাতেন কাবুলে। দামেস্ক থেকে ইসতাখর এক মাসের কঠিন সফর, আর ইসতাখর থেকে কাবুল আবার ততটাই। কুরতুবী একই রকম ছবি আনেন বাইতুল মাকদিস থেকে। তাফসীরকারেরা শহরগুলো নিয়ে ভিন্ন মত দেন, তবে দাবির জায়গায় এক: রাজসিংহাসন বাতাসে ভেসে চলত এমন একজনের কথায়, যে বাতাস নিজে বানায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Spring of Molten Brass",
          "bn": "গলিত তামার ঝরনা"
        },
        "p": [
          {
            "en": "Next: wa-asalna lahu ayn al-qitr, and We made a spring of qitr flow for him. At-Tabari glosses asalna as, We melted the copper for him and made it run. Ibn Kathir gathers a long line of early authorities. Ibn Abbas, Mujahid, Ikrimah, Qatadah, as-Suddi and others all read qitr as copper, nuhas. The grammarian al-Khalil, quoted by al-Qurtubi, fixes the sense tighter still: qitr is molten copper. Metal hard in the hand was made to pour like water, so that vessels and tools could be shaped from it.",
            "bn": "এরপর: ওয়া আসালনা লাহু আইনাল ক্বিতর, আমি তার জন্য ক্বিতরের এক ঝরনা প্রবাহিত করলাম। তাবারী আসালনা-র ব্যাখ্যায় বলেন, আমি তার জন্য তামা গলিয়ে দিয়েছি আর তা বইয়ে দিয়েছি। ইবন কাসীর আগের যুগের বহু আলেমের মত একসঙ্গে এনেছেন। ইবন আব্বাস, মুজাহিদ, ইকরিমা, কাতাদা, সুদ্দী প্রমুখ সবাই বলেন, ক্বিতর মানে তামা, নুহাস। ব্যাকরণবিদ খলীল, কুরতুবী যাঁর কথা উদ্ধৃত করেন, অর্থটা আরও নির্দিষ্ট করে দেন: ক্বিতর হলো গলিত তামা। হাতে যে ধাতু শক্ত, তা পানির মতো ঢালা গেল, যাতে তা দিয়ে পাত্র আর যন্ত্র গড়া যায়।"
          },
          {
            "en": "The mufassirun differ once the verse falls silent. Qatadah held the source lay in Yemen, and that what people smelt today is only from what Allah brought out for Sulayman (AS). As-Suddi and al-Baghawi report that the copper ran for three days. But al-Qurtubi records al-Qushayri's caution against the figure: it may be a slip by a narrator, since a report from Mujahid speaks of where it flowed, from Sana, and not of how long. The verse gives the spring; the detail is where the reports begin.",
            "bn": "আয়াত যেখানে থেমে যায়, তাফসীরকারদের মতভেদ সেখান থেকে শুরু। কাতাদার মতে ঝরনার উৎস ছিল ইয়েমেনে, আর মানুষ আজ যত তামা গলায়, তা সবই আল্লাহ সুলাইমান (আঃ)-এর জন্য যা বের করেছিলেন তারই অংশ। সুদ্দী ও বাগাভী বলেন, তামা তিন দিন ধরে বয়েছিল। কিন্তু কুরতুবী এই সংখ্যা নিয়ে কুশায়রীর সতর্কতা তুলে ধরেন: এটা কোনো বর্ণনাকারীর ভুল হতে পারে, কারণ মুজাহিদের এক বর্ণনায় আছে ঝরনা কোথা থেকে বইত, সানআ থেকে; কত দিন বইত, সে কথা নেই। আয়াত দেয় শুধু ঝরনাটুকু; খুঁটিনাটি আসে বর্ণনা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "By His Lord's Leave",
          "bn": "তাঁর রবের অনুমতিক্রমে"
        },
        "p": [
          {
            "en": "The third gift is stranger: wa-mina al-jinni man yamalu bayna yadayhi bi-idhni rabbih, and among the jinn were those who worked before him by his Lord's leave. Ibn Kathir reads it as a subjection: Allah placed the jinn at his service, by His decree and power, to build whatever Sulayman (AS) wished. Al-Baghawi cites Ibn Abbas, that Allah subdued the jinn for him and commanded them to obey. As-Sa'di adds that they had no power to refuse his order. The labour was real, but the leave behind it was never Sulayman's own.",
            "bn": "তৃতীয় দানটি আরও বিস্ময়কর: ওয়া মিনাল জিন্নি মান ইয়ামালু বাইনা ইয়াদাইহি বিইজনি রাব্বিহ, আর জ্বিনদের মধ্যে কিছু ছিল যারা তাঁর রবের অনুমতিক্রমে তাঁর সামনে কাজ করত। ইবন কাসীর একে দেখেন অধীন করে দেওয়া হিসেবে: আল্লাহ নিজ হুকুম ও কুদরতে জ্বিনদের তাঁর সেবায় লাগিয়ে দেন, যাতে সুলাইমান (আঃ) যা চান, তারা তা-ই গড়ে দেয়। বাগাভী ইবন আব্বাসের বরাতে বলেন, আল্লাহ জ্বিনদের তাঁর অধীন করে দেন আর তাঁর আনুগত্যের হুকুম দেন। সা'দী যোগ করেন, তাঁর হুকুম অমান্য করার সাধ্য তাদের ছিল না। খাটুনি সত্যিই ছিল, কিন্তু তার পেছনের অনুমতি কখনো সুলাইমানের নিজের ছিল না।"
          },
          {
            "en": "Ma'arif al-Qur'an pauses on the words bayna yadayhi, before him. It takes them to mark how different this subjection was from the Qur'an's harnessing of the sun and moon for all people. Here the jinn worked like vassals set to their tasks in front of their master. Yet the governing clause stays bi-idhni rabbih. The master gave the command, but the command itself ran on a leave granted from above him, and that leave could be lifted as surely and as quietly as it had once been given.",
            "bn": "মাআরিফুল কুরআন থামে বাইনা ইয়াদাইহি, 'তাঁর সামনে' কথাটির উপর। এর মতে, কথাটি বুঝিয়ে দেয় এ অধীনতা কতটা আলাদা ছিল কুরআনে বলা সূর্য-চাঁদকে অধীন করে দেওয়া থেকে, যা সব মানুষের জন্য। এখানে জ্বিনেরা কাজ করত মনিবের সামনে কাজে লাগানো অনুগত প্রজার মতো। তবু সবকিছুর উপর কথা থেকে যায় বিইজনি রাব্বিহ। হুকুম দিতেন মনিব, কিন্তু সেই হুকুম চলত উপর থেকে পাওয়া অনুমতির জোরে। আর যেভাবে নিঃশব্দে সে অনুমতি দেওয়া হয়েছিল, ঠিক তেমনি নিঃশব্দে, নিশ্চিতভাবে তা তুলেও নেওয়া যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Even the Jinn Answer",
          "bn": "জ্বিনেরাও জবাবদিহি করে"
        },
        "p": [
          {
            "en": "The verse will not let even these workers stand outside judgement: wa-man yazigh minhum an amrina nudhiqhu min adhab as-sair, and whoever of them deviates from Our command, We make him taste the punishment of the Blaze. At-Tabari reads amrina as the command to obey Sulayman (AS), and yazigh as turning aside from it. The one who serves is still a servant of Allah first, held to the same account as any creature who is told to obey and then refuses, however strong he may be.",
            "bn": "এই শ্রমিকদেরও আয়াত বিচারের বাইরে রাখে না: ওয়া মাঁই ইয়াযিগ মিনহুম আন আমরিনা নুযিকহু মিন আযাবিস সাঈর, তাদের মধ্যে যে আমার হুকুম থেকে সরে যায়, তাকে আমি জ্বলন্ত আগুনের শাস্তি আস্বাদন করাব। তাবারীর মতে আমরিনা মানে সুলাইমান (আঃ)-এর আনুগত্যের হুকুম, আর ইয়াযিগ মানে তা থেকে সরে যাওয়া। যে সেবা করে, সে-ও আগে আল্লাহর বান্দা। যত শক্তিশালীই হোক, হুকুম পেয়ে যে অমান্য করে এমন যেকোনো সৃষ্টির মতো তাকেও একই জবাবদিহি করতে হবে।"
          },
          {
            "en": "Here the commentators part ways over the timing. Most, al-Qurtubi reports, placed the punishment in the Hereafter, the fire of Jahannam. Others, and al-Baghawi names them too, read it of this world: an angel stood over the jinn with a lash of fire and struck whoever broke from Sulayman's order. The verse itself fixes neither age, and both readings keep its force: that subjection does not cancel accountability, not for the strongest creature bound to a task.",
            "bn": "শাস্তিটা কখন, এ নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। কুরতুবী জানান, অধিকাংশের মতে এ শাস্তি আখিরাতে, জাহান্নামের আগুনে। অন্যরা, বাগাভীও যাঁদের নাম উল্লেখ করেন, একে দুনিয়ার শাস্তি বলেছেন: এক ফেরেশতা আগুনের চাবুক হাতে জ্বিনদের উপর দাঁড়িয়ে থাকতেন, আর যে সুলাইমানের হুকুম ভাঙত তাকে আঘাত করতেন। আয়াত নিজে কোনো সময় নির্দিষ্ট করে না, আর দুই ব্যাখ্যাতেই এর জোর অটুট থাকে: অধীন হলেই জবাবদিহি মাফ হয় না, কাজে বাঁধা সবচেয়ে শক্তিশালী সৃষ্টিরও না।"
          },
          {
            "en": "Ma'arif al-Qur'an answers an old objection: if the jinn are made of fire, how does fire punish them? Its reply is measured. Man is made of dust, yet a stone still bruises him, because dust is only his dominant element. So it is with the jinn and fire. The point is not the chemistry but the principle: no nature exempts a creature from the reckoning, and whoever deviates will feel exactly what deviation earns.",
            "bn": "মাআরিফুল কুরআন পুরনো এক আপত্তির জবাব দেয়: জ্বিন তো আগুনের তৈরি, আগুন তাকে শাস্তি দেবে কীভাবে? এর জবাব মাপা। মানুষ মাটির তৈরি, তবু পাথর তাকে আঘাত করে, কারণ মাটি তার প্রধান উপাদান মাত্র। জ্বিন আর আগুনের বেলায়ও তাই। কথাটা রসায়ন নিয়ে নয়, নীতির: কোনো প্রকৃতিই সৃষ্টিকে হিসাব থেকে ছাড় দেয় না, আর যে সরে যায় সে সরে যাওয়ার ফল ঠিকই পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Jinn Caught at Night",
          "bn": "রাতে ধরা পড়া জ্বিন"
        },
        "p": [
          {
            "en": "A sound narration binds this verse to the Prophet's own night. Al-Bukhari records from Abu Hurayra (RA) that the Prophet ﷺ said an ifrit of the jinn broke loose upon him the night before to cut off his prayer, and Allah gave him power over it. He meant to tie it to a pillar of the mosque for all to see by morning, but he remembered the words of his brother Sulayman (AS): “My Lord, forgive me and grant me a kingdom that will not befit anyone after me” (38:35). So he sent it away.",
            "bn": "এক সহীহ বর্ণনা এ আয়াতকে নবী ﷺ-এর নিজের এক রাতের সঙ্গে গেঁথে দেয়। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন যে নবী ﷺ বলেছেন, গত রাতে জ্বিনের এক ইফরীত তাঁর উপর হামলে পড়েছিল তাঁর নামাজ ভেঙে দিতে, আর আল্লাহ তাকে তাঁর আয়ত্তে এনে দেন। তিনি চেয়েছিলেন তাকে মসজিদের কোনো এক খুঁটির সঙ্গে বেঁধে রাখতে, যাতে সকালে সবাই দেখতে পায়; কিন্তু তাঁর ভাই সুলাইমান (আঃ)-এর কথা মনে পড়ল: 'হে আমার রব, আমাকে ক্ষমা করুন আর আমাকে এমন রাজত্ব দিন যা আমার পরে কারও জন্য শোভা পাবে না' (৩৮:৩৫)। তাই তিনি তাকে ছেড়ে দিলেন।"
          },
          {
            "en": "The hadith is the verse read back. The same jinn that laboured before Sulayman by leave, the Prophet ﷺ could have displayed as a captive, and he let it go, out of deference to a dominion Allah had reserved to one man. Sulayman's kingdom was singular because Allah made it so, not because Sulayman reached out and took it. The grading is al-Bukhari's own, in his Sahih; nothing here needs to be stretched to carry the meaning of the verse.",
            "bn": "হাদিসটিতে যেন আয়াতটিই আবার পড়া হলো। যে জাতের জ্বিন অনুমতি নিয়ে সুলাইমানের সামনে খাটত, তাদেরই একটিকে নবী ﷺ বন্দি করে সবাইকে দেখাতে পারতেন। তবু তিনি তাকে ছেড়ে দিলেন, কারণ আল্লাহ যে রাজত্ব একজন মানুষের জন্য আলাদা করে রেখেছিলেন, তার প্রতি তিনি সম্মান দেখালেন। সুলাইমানের রাজত্ব অনন্য হয়েছিল আল্লাহ তাকে অনন্য করেছিলেন বলে, সুলাইমান হাত বাড়িয়ে তা নিয়ে নিয়েছিলেন বলে নয়। হাদিসটির মান বুখারীর নিজের নির্ধারিত, তাঁর সহীহ গ্রন্থে; আয়াতের অর্থ বোঝাতে এখানে কোনো কিছু টেনে লম্বা করার দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Power Held on Loan",
          "bn": "ধারে পাওয়া ক্ষমতা"
        },
        "p": [
          {
            "en": "Gather the three gifts and one phrase governs them all: the wind, the molten brass, and the labour of the jinn, each tied to bi-idhni rabbih. As-Sa'di draws the thread. Allah subjected the wind, eased the means of working the copper, and set the jinn under command, so that no part of the power stood on its own feet. A kingdom this vast could have tempted its holder to think it his. The verse forecloses that thought before it can even form: the leave is the Lord's.",
            "bn": "তিনটি দান পাশাপাশি রাখুন, দেখবেন একটি কথাই সবগুলোর উপর কর্তৃত্ব করছে: বাতাস, গলিত তামা আর জ্বিনের খাটুনি, প্রতিটিই বাঁধা বিইজনি রাব্বিহ-র সঙ্গে। সা'দী যোগসূত্রটা দেখিয়ে দেন। আল্লাহ বাতাসকে অধীন করলেন, তামা দিয়ে কাজ করার উপায় সহজ করলেন, জ্বিনদের হুকুমের অধীনে রাখলেন; ফলে এ ক্ষমতার কোনো অংশই নিজের জোরে দাঁড়িয়ে ছিল না। এত বিশাল রাজত্ব পেলে মালিকের মনে হতেই পারত, এ তো আমারই। আয়াত সে ভাবনা মনে জাগার আগেই থামিয়ে দেয়: অনুমতি রবের।"
          },
          {
            "en": "This is kingship under God, not magic in a man's hand. The wind obeyed a decree, not a spell; the copper flowed by Allah's making, not by Sulayman's (AS) craft; the jinn served by leave, not by any formula Sulayman worked. Strip the leave away and nothing remains but a man like any other. What the verse gives Sulayman it quietly asks of every reader who holds a little power: to know the source, and to hold the gift open-handed, as something set down with him for a while.",
            "bn": "এ হলো আল্লাহর অধীনে রাজত্ব, মানুষের হাতের জাদু নয়। বাতাস মানত আল্লাহর হুকুম, কোনো মন্ত্র নয়; তামা বইত আল্লাহর সৃষ্টিতে, সুলাইমান (আঃ)-এর কারিগরিতে নয়; জ্বিন খাটত অনুমতিতে, সুলাইমানের পড়া কোনো তন্ত্রমন্ত্রে নয়। অনুমতিটা সরিয়ে নিন, পড়ে থাকবেন আর দশজনের মতো একজন মানুষ। আয়াত সুলাইমানকে যা দেয়, চুপিচুপি তা-ই চায় এমন প্রতিটি পাঠকের কাছে, যার হাতে সামান্য হলেও ক্ষমতা আছে: উৎসটা চিনে রাখা, আর দানটা খোলা হাতে ধরে রাখা, যেন কিছুদিনের জন্য তার কাছে রেখে যাওয়া আমানত।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Text Stops",
          "bn": "যেখানে আয়াত থেমে যায়"
        },
        "p": [
          {
            "en": "It is worth marking where the Qur'an falls silent and the storytellers begin. The verse gives the wind, the brass and the jinn, and no more. Around it the reports pile up detail: a throne borne on the air, a vast vessel carrying armies, inscriptions left by Sulayman's (AS) companions. The mufassirun themselves pass these on as reports, not as the verse. At-Tabari and al-Qurtubi relay such accounts with their chains, yet the lesson does not rest on any of them. It rests on the plain words.",
            "bn": "কোথায় কুরআন চুপ করে আর গল্পকারেরা শুরু করে, তা চিহ্নিত করা দরকার। আয়াত দেয় বাতাস, তামা আর জ্বিন, এর বেশি নয়। এর চারপাশে বর্ণনা জমে ওঠে: বাতাসে ভাসা সিংহাসন, সৈন্য বয়ে নেওয়া বিশাল যান, সুলাইমান (আঃ)-এর সঙ্গীদের রেখে যাওয়া লেখা। তাফসীরকারেরা নিজেরাই এগুলো বর্ণনা হিসেবে চালান, আয়াত হিসেবে নয়। তাবারী ও কুরতুবী এমন বর্ণনা সনদসহ আনেন, তবু শিক্ষাটা এর কোনোটির উপর দাঁড়িয়ে নেই। তা দাঁড়িয়ে আছে সোজা শব্দগুলোর উপর।"
          },
          {
            "en": "The restraint matters. Much of what later tradition heaped onto Sulayman belongs to Israelite lore, and the sounder commentators keep it at arm's length, reporting without endorsing. A reader loses nothing by doing the same. The wonder of the verse is not the scale of the marvels but the clause that leashes them, and that clause stands whether or not a city by the Tigris really bore an inscription. Read for the leave, and the tales become decoration a person can set aside.",
            "bn": "এই সংযমের দাম আছে। পরের যুগের বর্ণনায় সুলাইমানের নামে যা কিছু জোড়া হয়েছে, তার অনেকটাই ইসরাইলি কিস্সা। ভালো তাফসীরকারেরা এগুলো থেকে দূরত্ব রাখেন; বর্ণনা করেন, কিন্তু সত্য বলে সমর্থন করেন না। পাঠকও তা-ই করলে কিছু হারান না। আয়াতের বিস্ময় অলৌকিক ঘটনাগুলোর বিশালতায় নয়, বরং সেই কথাটিতে, যা এগুলোকে লাগাম দিয়ে বেঁধে রাখে। দজলার পাড়ের কোনো শহরে সত্যিই কোনো লেখা ছিল কি না, তাতে সে কথার কিছু যায় আসে না। অনুমতির দিকে চোখ রেখে পড়ুন, তখন গল্পগুলো নিছক সাজসজ্জা, চাইলে সরিয়ে রাখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Trust We Carry",
          "bn": "আমানত বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse that follows tells the family of Dawud (AS) to work in thanks (34:13), and that is where this one lands for anyone who is not a prophet. If the greatest dominion ever granted was held by leave and owed to the Giver, then the small powers of an ordinary life are held on the very same terms. A salary, a skill, authority over a few people, a healthy body: each arrives by a leave that can be withdrawn, and each will be asked about.",
            "bn": "পরের আয়াত দাঊদ (আঃ)-এর পরিবারকে বলে কৃতজ্ঞতা নিয়ে কাজ করতে (৩৪:১৩), আর নবী নন এমন যে কারও জন্য এ আয়াতের শিক্ষা গিয়ে দাঁড়ায় সেখানেই। মানুষকে দেওয়া সবচেয়ে বড় রাজত্বও যদি অনুমতিতে চলে থাকে, আর তার জন্য দাতার কাছে ঋণ থেকে থাকে, তবে সাধারণ জীবনের ছোটখাটো ক্ষমতাগুলোও ঠিক একই শর্তে পাওয়া। বেতন, দক্ষতা, কয়েকজন মানুষের উপর কর্তৃত্ব, সুস্থ শরীর: প্রতিটিই আসে এমন অনুমতিতে যা তুলে নেওয়া যায়, আর প্রতিটির ব্যাপারেই জিজ্ঞেস করা হবে।"
          },
          {
            "en": "So the response the verse trains is not fear of the gift but honesty about it. The grateful servant uses what he is lent in the way its Owner would have it used, and does not mistake a loan for a deed of ownership. Sulayman (AS) commanded the wind and still called the kingdom a thing granted; the reader who commands far less can hardly call his own more than that. Hold it as a trust, spend it in obedience, and be ready to give the account.",
            "bn": "তাই আয়াত আমাদের যা শেখায় তা দানকে ভয় পাওয়া নয়, দানের ব্যাপারে সৎ থাকা। কৃতজ্ঞ বান্দা যা ধার পেয়েছে, তা ব্যবহার করে মালিক যেভাবে চান সেভাবে; ধারকে মালিকানার দলিল ভেবে ভুল করে না। সুলাইমান (আঃ) বাতাসকে হুকুম করতেন, তবু রাজত্বকে বলতেন দান। যে পাঠকের হাতে তার চেয়ে অনেক কম, সে নিজেরটাকে এর বেশি কিছু বলে কীভাবে? একে আমানত হিসেবে ধরে রাখুন, আনুগত্যের পথে খরচ করুন, আর হিসাব দেওয়ার জন্য তৈরি থাকুন।"
          }
        ]
      }
    ]
  },
  "34:13": {
    "sections": [
      {
        "h": {
          "en": "After the Wind and the Spring",
          "bn": "বাতাস ও ঝরনার পরে"
        },
        "p": [
          {
            "en": "The verse finishes a sentence that 34:12 begins. There Allah names what He gave Sulayman (AS): the wind, whose morning course was a month's journey and its evening course a month; a spring of qitr made to flow for him, which Ibn Kathir's sources gloss as copper; and among the jinn those who worked before him by his Lord's leave, with the Blaze for any who turned from the command. Our verse opens with ya'maluna lahu, they made for him, and at-Tabari names the subject at once: the jinn make for Sulayman whatever he wishes.",
            "bn": "আয়াতটি ৩৪:১২-এ শুরু হওয়া বাক্যেরই শেষ অংশ। সেখানে আল্লাহ জানান সুলাইমান (আঃ)-কে তিনি কী কী দিয়েছিলেন। বাতাস, যার সকালের যাত্রা এক মাসের পথ, বিকেলের যাত্রাও এক মাসের। কিতরের এক ঝরনা, ইবন কাসীরের বর্ণনাকারীরা যাকে তামা বলেছেন। আর জিনদের একদল, যারা রবের অনুমতিতে তাঁর সামনে কাজ করত। আদেশ অমান্য করলে তাদের জন্য ছিল জ্বলন্ত আগুন। আমাদের আয়াত শুরু হয় ইয়া'মালূনা লাহু দিয়ে: তারা তাঁর জন্য বানাত। কারা বানাত, তাবারী তখনই বলে দেন: জিনেরা সুলাইমানের জন্য বানাত, যা তিনি চাইতেন।"
          },
          {
            "en": "Four kinds of work follow, in this order: maharib, tamathil, jifan like jawab, and qudur rasiyat. Then, with no linking word, the speech turns to a household: work, O family of Dawud, in thanks; and few of My servants are the thankful. The next verse, 34:14, closes the account of Sulayman (AS): when death was decreed for him, nothing showed the jinn that he had died except a creature of the earth eating his staff. So the verse stands between a list of gifts and an ending.",
            "bn": "এরপর চারটি কাজের তালিকা, এই ক্রমে: মাহারীব, তামাসীল, জাওয়াবের মতো জিফান, আর কুদূর রাসিয়াত। তারপর কোনো সংযোগ শব্দ ছাড়াই কথা ঘুরে যায় একটি পরিবারের দিকে: হে দাউদের পরিবার, কৃতজ্ঞতা হিসেবে কাজ করো; আর আমার বান্দাদের মধ্যে কৃতজ্ঞ অল্পই। পরের আয়াত ৩৪:১৪ সুলাইমান (আঃ)-এর কাহিনি শেষ করে। আল্লাহ যখন তাঁর মৃত্যু নির্ধারণ করলেন, জিনেরা টেরই পেল না। শুধু মাটির এক পোকা তাঁর লাঠি খাচ্ছিল, সেটাই তাদের জানিয়ে দিল। আয়াতটির অবস্থান তাই নিয়ামতের তালিকা আর এক বিদায়ের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Maharib, Rooms Raised High",
          "bn": "মাহারীব: উঁচু ও সম্মানিত ঘর"
        },
        "p": [
          {
            "en": "At-Tabari defines the mihrab as the front of every mosque, house and place of prayer, citing the poet 'Adi ibn Zayd for the word, and then lists the early readings. Mujahid: buildings smaller than palaces. Qatada: palaces and mosques. Ibn Zayd: dwellings, reciting 3:39, where the angels called Zakariyya (AS) as he stood praying in the mihrab. Ad-Dahhak: mosques. Ibn Kathir begins with the fine building, the noblest part of a dwelling and its front, and gives the same names. The Muyassar keeps to mosques for worship.",
            "bn": "তাবারীর সংজ্ঞায় মিহরাব হলো যেকোনো মসজিদ, ঘর বা নামাজের জায়গার সামনের অংশ। শব্দটির প্রমাণ হিসেবে তিনি কবি আদী ইবন যায়দের পঙক্তি আনেন। তারপর প্রথম যুগের ব্যাখ্যাগুলো সাজান। মুজাহিদ বলেন, প্রাসাদের চেয়ে ছোট দালান। কাতাদা বলেন, প্রাসাদ ও মসজিদ। ইবন যায়দ বলেন, বাসগৃহ, আর সঙ্গে তিলাওয়াত করেন ৩:৩৯, যেখানে যাকারিয়া (আঃ) মিহরাবে দাঁড়িয়ে নামাজ পড়ছিলেন আর ফেরেশতারা তাঁকে ডাকলেন। দাহহাক বলেন, মসজিদ। ইবন কাসীর শুরু করেন সুন্দর ইমারত দিয়ে, যা বাসস্থানের সবচেয়ে মর্যাদাপূর্ণ ও সামনের অংশ, তারপর একই নামগুলো আনেন। মুয়াসসার শুধু ইবাদতের মসজিদের কথা বলে।"
          },
          {
            "en": "Al-Qurtubi starts from the language: a mihrab is any raised place, and the place of prayer took the name because it should be raised and honoured. Abu 'Ubayda called it the noblest room of the house; another view makes it a fine upper room reached by steps, and al-Qurtubi points to 38:21, where the disputants climbed the wall of the mihrab, and 19:11, where Zakariyya (AS) came out to his people from it. As-Sa'di reads every vaulted, firmly built structure. Al-Baghawi reads mosques and lofty buildings, and counts Bayt al-Maqdis among them.",
            "bn": "কুরতুবী শুরু করেন ভাষা থেকে। আরবিতে মিহরাব মানে যেকোনো উঁচু জায়গা। নামাজের স্থানকে এ নাম দেওয়া হয়েছে, কারণ তাকে উঁচু রাখা ও সম্মান করা উচিত। আবু উবায়দার মতে মিহরাব বাড়ির সবচেয়ে মর্যাদাপূর্ণ কক্ষ। আরেক মতে সিঁড়ি বেয়ে ওঠা সুন্দর উপরতলার ঘর। এর পক্ষে কুরতুবী দেখান ৩৮:২১, যেখানে বিবাদীরা মিহরাবের দেয়াল টপকে এসেছিল, আর ১৯:১১, যেখানে যাকারিয়া (আঃ) মিহরাব থেকে বেরিয়ে নিজের কওমের সামনে এলেন। সা'দীর মতে খিলান দেওয়া, মজবুত করে গাঁথা যেকোনো ইমারত। বাগাভী বলেন, মসজিদ ও উঁচু দালান, আর এর মধ্যে তিনি বায়তুল মাকদিসকেও গণ্য করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Likenesses of Brass and Glass",
          "bn": "তামা আর কাচের প্রতিকৃতি"
        },
        "p": [
          {
            "en": "Tamathil is the plural of timthal, which al-Qurtubi defines as anything shaped in the likeness of something, living or not. What they were, the readings differ. Ibn Kathir reports from 'Atiyya al-'Awfi, ad-Dahhak and as-Suddi that they were images, from Mujahid that they were of brass, and from Qatada that they were of clay and glass; in at-Tabari, Qatada says glass and the like. As-Sa'di reads images of animals and of lifeless things, a sign of the jinn's skill. Another report in al-Qurtubi makes them likenesses of things that are not animals.",
            "bn": "তামাসীল হলো তিমসালের বহুবচন। কুরতুবীর সংজ্ঞায় তিমসাল মানে কোনো কিছুর আদলে গড়া যেকোনো জিনিস, প্রাণী হোক বা না হোক। এগুলো আসলে কী ছিল, তা নিয়ে ব্যাখ্যা ভিন্ন। ইবন কাসীর আতিয়্যা আল-আওফী, দাহহাক ও সুদ্দী থেকে আনেন যে এগুলো ছিল ছবি। মুজাহিদ বলেন, তামার তৈরি। কাতাদা বলেন, মাটি আর কাচের। তাবারীর বর্ণনায় কাতাদা বলেন, কাচ ও এ জাতীয় জিনিসের। সা'দীর মতে প্রাণী ও নিষ্প্রাণ বস্তুর ছবি, যা জিনদের কারিগরি দক্ষতার নিদর্শন। কুরতুবীর এক বর্ণনায় এগুলো ছিল এমন সব জিনিসের প্রতিকৃতি, যা প্রাণী নয়।"
          },
          {
            "en": "Al-Baghawi lists brass, copper, glass and marble, then two reports opened with 'it is said': that they shaped lions and birds, or that images of angels, prophets and the righteous were set in places of worship so that people would grow in devotion. He adds, with a 'perhaps', that they may have been permitted in their law, as 'Isa (AS) shaped birds from clay. Al-Qurtubi is firmer: the verse indicates that making images was permitted in that age, and this was abrogated by the law of Muhammad ﷺ. Ma'arif al-Qur'an says the same of Sulayman's law.",
            "bn": "বাগাভী তামা, পিতল, কাচ ও মার্বেলের কথা বলেন। তারপর 'বলা হয়' দিয়ে দুটি বর্ণনা আনেন। এক, তারা সিংহ আর পাখির মূর্তি গড়ত। দুই, ইবাদতের স্থানে ফেরেশতা, নবী ও নেককারদের ছবি রাখা হতো, যাতে মানুষ দেখে ইবাদতে আরও মন দেয়। তিনি 'হয়তো' শব্দ জুড়ে যোগ করেন, তাদের শরীয়তে হয়তো এটা বৈধ ছিল, যেমন ঈসা (আঃ) মাটি দিয়ে পাখি গড়তেন। কুরতুবী কথাটা আরও দৃঢ়ভাবে বলেন। তাঁর মতে আয়াতটি দেখায় যে সে যুগে ছবি বানানো বৈধ ছিল, আর মুহাম্মাদ ﷺ-এর শরীয়ত তা রহিত করেছে। মাআরিফুল কুরআনও সুলাইমান (আঃ)-এর শরীয়ত সম্পর্কে একই কথা বলে।"
          },
          {
            "en": "Al-Qurtubi also records a dispute. Makki reported a group that permitted image-making and argued from this verse; Ibn 'Atiyya called that a mistake and said he knew of no leading scholar who allowed it. An-Nahhas, before Makki, gave both sides: some held images allowed on the strength of this verse and the account of the Messiah, while others held that the Prophet's ﷺ prohibition is established and abrogated what was allowed before, because he was sent when images were worshipped. Al-Qurtubi then gives pages of hadith and legal detail, which belong to the books of law.",
            "bn": "কুরতুবী একটি মতবিরোধও লিপিবদ্ধ করেন। মাক্কী এমন এক দলের কথা জানান, যারা ছবি বানানো জায়েজ বলত আর এ আয়াতকে দলিল করত। ইবন আতিয়্যা একে ভুল বলেছেন, আর বলেছেন, শীর্ষস্থানীয় কোনো আলেম একে জায়েজ বলেছেন বলে তাঁর জানা নেই। মাক্কীর আগে নাহহাস দুই পক্ষের কথাই এনেছিলেন। একদলের মতে এ আয়াত আর মাসীহের ঘটনার ভিত্তিতে ছবি জায়েজ। অন্যদলের মতে নবী ﷺ-এর নিষেধ প্রমাণিত, আর তা আগের বৈধতাকে রহিত করেছে, কারণ তিনি এমন সময়ে প্রেরিত হয়েছিলেন যখন ছবির পূজা হতো। এরপর কুরতুবী পাতার পর পাতা হাদীস ও ফিকহি খুঁটিনাটি আনেন। সেসব আলোচনার জায়গা ফিকহের কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowls Like Cisterns, Fixed Pots",
          "bn": "হাউজের মতো পাত্র, অনড় ডেগ"
        },
        "p": [
          {
            "en": "Jifan are large bowls, and jawab, at-Tabari explains, is the plural of jabiya, the basin in which water is gathered; he cites al-A'sha's line of a bowl brimming like an Iraqi elder's cistern. Ibn 'Abbas, in one chain, says like a hollow in the ground, and in another, like basins. Mujahid says camel troughs; Qatada says bowls like the earth's hollows where water pools, for their size. As-Sa'di says great pools, made for food, since Sulayman (AS) needed what others did not. Al-Baghawi reports, with 'it is said', that a thousand men would eat at one bowl.",
            "bn": "জিফান মানে বড় বড় পাত্র। তাবারী বুঝিয়ে দেন, জাওয়াব হলো জাবিয়ার বহুবচন, অর্থাৎ যে হাউজে পানি জমা করা হয়। প্রমাণ হিসেবে তিনি আ'শার পঙক্তি আনেন, যেখানে একটি খাবারের পাত্র ইরাকি বৃদ্ধের পানির চৌবাচ্চার মতো উপচে পড়ছে। ইবন আব্বাস (রাঃ) এক সনদে বলেন, মাটির গর্তের মতো; আরেক সনদে বলেন, হাউজের মতো। মুজাহিদ বলেন, উটের পানির হাউজ। কাতাদা বলেন, আকারে মাটির সেই গর্তের মতো, যেখানে পানি জমে থাকে। সা'দীর মতে বড় বড় পুকুরের মতো, খাবারের জন্য বানানো, কারণ সুলাইমান (আঃ)-এর এমন জিনিস লাগত যা অন্যদের লাগত না। বাগাভী 'বলা হয়' দিয়ে আনেন, একটি পাত্রে এক হাজার লোক বসে খেত।"
          },
          {
            "en": "Qudur rasiyat are pots that stay put. At-Tabari: fixed, never moved from their places because of their size. Ibn Zayd likens them to mountains, which Allah also calls rasiyat. 'Ikrima, in Ibn Kathir, says their stands were part of them. Al-Qurtubi reports from Sa'id ibn Jubayr that they were brass pots in Persia, and from ad-Dahhak that they were made from mountains; al-Baghawi says they had legs, were climbed by ladders, and stood in Yemen. Ibn al-'Arabi, quoted by al-Qurtubi, saw such pots at a Sufi lodge, where all cooked together and ate together, none taking more than another.",
            "bn": "কুদূর রাসিয়াত মানে এমন ডেগ, যা জায়গা থেকে নড়ে না। তাবারী বলেন, আকারে এত বড় যে নিজের জায়গা থেকে কখনো সরানো হতো না। ইবন যায়দ এগুলোকে পাহাড়ের সঙ্গে তুলনা করেন, কারণ আল্লাহ পাহাড়কেও রাসিয়াত বলেছেন। ইবন কাসীরের বর্ণনায় ইকরিমা বলেন, এগুলোর চুলার পায়াও ছিল এগুলোরই অংশ। কুরতুবী সাঈদ ইবন জুবায়র থেকে আনেন, এগুলো ছিল পারস্যের তামার ডেগ। দাহহাক থেকে আনেন, এগুলো পাহাড় কেটে বানানো। বাগাভী বলেন, এগুলোর পায়া ছিল, সিঁড়ি দিয়ে উঠতে হতো, আর এগুলো ছিল ইয়েমেনে। কুরতুবী ইবনুল আরাবীর কথাও আনেন। তিনি এক সুফি খানকায় এমন ডেগ দেখেছিলেন। সেখানে সবাই একসঙ্গে রাঁধত, একসঙ্গে খেত, কেউ কারও চেয়ে বেশি নিত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Is Worked",
          "bn": "যে শোকর কাজে আদায় হয়"
        },
        "p": [
          {
            "en": "Then the turn: i'malu aala Dawuda shukran. At-Tabari supplies the words left unsaid, and We said to them, and explains why shukran follows i'malu: work here means thank your Lord by obeying Him, and acting on what pleases Allah is itself thanks to Him. The thanks is owed for the favours that set Dawud's family apart from the rest of creation, together with those they shared with all. Ibn Kathir allows two parsings, and says that either way thanks is by deed as it is by word and intention.",
            "bn": "এরপর কথার মোড় ঘোরে: ই'মালূ আ-লা দাউদা শুকরা। তাবারী উহ্য কথাটুকু পূরণ করে দেন: আর আমি তাদের বললাম। তারপর ব্যাখ্যা করেন, শুকরা শব্দটি কেন ই'মালূর পরে এল। এখানে কাজ করো মানে তোমাদের রবের আনুগত্য করে তাঁর শোকর আদায় করো। আল্লাহ যাতে খুশি হন সে অনুযায়ী আমল করাটাই তাঁর প্রতি শোকর। এই শোকর পাওনা সেই নিয়ামতের জন্য, যা দিয়ে আল্লাহ দাউদের পরিবারকে বাকি সৃষ্টি থেকে আলাদা করেছিলেন, সঙ্গে সবার সঙ্গে ভাগ করা নিয়ামতগুলোর জন্যও। ইবন কাসীর ব্যাকরণের দুটি ব্যাখ্যাই মেনে নিয়ে বলেন, যেভাবেই পড়া হোক, শোকর যেমন কথায় ও নিয়তে হয়, তেমনি হয় কাজেও।"
          },
          {
            "en": "Ibn Kathir quotes a line for the threefold thanks: my favours won from me three things, my hand, my tongue, and the hidden heart. Ma'arif al-Qur'an notes that the Qur'an could have said simply thank Me, and suggests that this wording points to thanks in practice. Who the family is, the commentators differ. As-Sa'di says Dawud, his children and his household, since the favour fell on all of them; al-Baghawi reports both that it means Dawud himself and that it means Dawud, Sulayman and their household.",
            "bn": "তিন রকম শোকর বোঝাতে ইবন কাসীর একটি পঙক্তি আনেন: আমার কাছ থেকে তোমার নিয়ামত তিনটি জিনিস আদায় করে নিয়েছে, আমার হাত, আমার জিহ্বা আর আড়ালে থাকা অন্তর। মাআরিফুল কুরআন খেয়াল করে, কুরআন চাইলে শুধু আমার শোকর করো বলতে পারত। এই শব্দচয়ন হয়তো ইঙ্গিত দেয় যে চাওয়া হয়েছিল কাজের শোকর। দাউদের পরিবার বলতে কারা, তা নিয়ে মুফাসসিররা একমত নন। সা'দী বলেন, দাউদ (আঃ), তাঁর সন্তানেরা ও পরিবারের লোকেরা, কারণ নিয়ামত সবার উপরেই এসেছিল। বাগাভী দুটি মতই আনেন: এক মতে শুধু দাউদ (আঃ) নিজে, আরেক মতে দাউদ, সুলাইমান ও তাঁদের পরিবার।"
          },
          {
            "en": "The early sayings press the same point. Abu 'Abd ar-Rahman al-Hubuli, in Ibn Kathir's report from Ibn Jarir: prayer is thanks, fasting is thanks, every good thing you do for Allah is thanks, and the best thanks is praise. Muhammad ibn Ka'b, in at-Tabari: thanks is fear of Allah and working in obedience to Him. Ibn Zayd: praise is one part of thanks. Az-Zuhri, in al-Qurtubi, reads the command as say al-hamdu lillah, and al-Qurtubi adds Sufyan ibn 'Uyayna's view that the thanks asked in 31:14 is the five prayers.",
            "bn": "প্রথম যুগের কথাগুলোও একই দিকে ইশারা করে। ইবন কাসীর ইবন জারীর থেকে আবু আবদির রহমান আল-হুবুলীর কথা আনেন: নামাজ শোকর, রোজা শোকর, আল্লাহর জন্য যত ভালো কাজ করো সবই শোকর, আর সেরা শোকর হলো হামদ। তাবারীর বর্ণনায় মুহাম্মাদ ইবন কা'ব বলেন, শোকর মানে আল্লাহকে ভয় করা আর তাঁর আনুগত্যে আমল করা। ইবন যায়দ বলেন, হামদ শোকরের একটি অংশ। কুরতুবীর বর্ণনায় যুহরী আদেশটির অর্থ করেন: বলো আলহামদু লিল্লাহ। কুরতুবী সুফইয়ান ইবন উয়াইনার মতও যোগ করেন, ৩১:১৪-এ যে শোকর চাওয়া হয়েছে তা হলো পাঁচ ওয়াক্ত নামাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Never Without Prayer",
          "bn": "যে ঘরে নামাজ কখনো থামত না"
        },
        "p": [
          {
            "en": "Ibn Kathir, through Ibn Abi Hatim, and al-Baghawi both carry a report from Thabit al-Bunani: Dawud (AS) had divided the prayer among his household, so that no hour of the night or day passed without someone of the family of Dawud standing in prayer. Ibn Kathir notes that such a command is said to one already doing the deed. Al-Qurtubi gives Mujahid's account: when the command came, Dawud asked Sulayman to take the day's prayer while he took the night; Sulayman said he could not, then agreed to take it up to the noon prayer, as one narrator recalled.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে, আর বাগাভীও, সাবিত আল-বুনানীর একটি বর্ণনা আনেন। দাউদ (আঃ) নামাজের সময় পরিবারের সদস্যদের মধ্যে ভাগ করে দিয়েছিলেন। ফলে রাত বা দিনের এমন কোনো মুহূর্ত যেত না, যখন দাউদের পরিবারের কেউ না কেউ নামাজে দাঁড়িয়ে থাকতেন না। ইবন কাসীর বলেন, এমন আদেশ তাকেই দেওয়া হয়, যে আগে থেকেই কাজটা করছে। কুরতুবী মুজাহিদের বর্ণনা আনেন। আদেশ আসার পর দাউদ (আঃ) সুলাইমান (আঃ)-কে বললেন, দিনের নামাজ তুমি সামলাও, রাতেরটা আমি সামলাব। সুলাইমান বললেন, পারব না। পরে রাজি হলেন জোহরের নামাজ পর্যন্ত সামলাতে, এক বর্ণনাকারীর যেমন মনে পড়ে।"
          },
          {
            "en": "Ibn Kathir then cites a hadith from the two Sahihs. In Sahih al-Bukhari (1131), 'Abdullah ibn 'Amr ibn al-'As (RA) reports that Allah's Messenger ﷺ told him: 'The most beloved prayer to Allah is that of David and the most beloved fasts to Allah are those of David. He used to sleep for half of the night and then pray for one third of the night and again sleep for its sixth part and used to fast on alternate days.' Al-Bukhari placed it in his Sahih. The wording Ibn Kathir quotes adds that he never fled when he met the enemy.",
            "bn": "এরপর ইবন কাসীর দুই সহীহ গ্রন্থ, বুখারী ও মুসলিম থেকে একটি হাদীস আনেন। সহীহ বুখারীতে (১১৩১) আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বলেন, আল্লাহর রাসূল ﷺ তাঁকে বলেছেন: আল্লাহর কাছে সবচেয়ে প্রিয় নামাজ দাউদের নামাজ, আর আল্লাহর কাছে সবচেয়ে প্রিয় রোজা দাউদের রোজা। তিনি রাতের অর্ধেক ঘুমাতেন, তারপর এক-তৃতীয়াংশ নামাজ পড়তেন, তারপর আবার ষষ্ঠাংশ ঘুমাতেন। আর তিনি এক দিন রোজা রাখতেন, এক দিন রাখতেন না। বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন। ইবন কাসীর যে শব্দে হাদীসটি উদ্ধৃত করেন, তাতে আরেকটি কথা আছে: শত্রুর মুখোমুখি হলে তিনি কখনো পালাতেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanking for the Power to Thank",
          "bn": "শোকরের সামর্থ্যের জন্যও শোকর"
        },
        "p": [
          {
            "en": "Ibn Kathir, through Ibn Abi Hatim from Fudayl, records Dawud's (AS) question: O Lord, how can I thank You, when thanks itself is a favour from You? The answer came: now you have thanked Me, since you know the favour is from Me. Al-Qurtubi carries a version opened with 'it is reported'. As-Sa'di defines thanks as the heart's acknowledgement of Allah's favour, receiving it as one in need of it, spending it in His obedience and keeping it from disobedience. Al-Qurtubi's definition is close: owning the favour to its Giver and using it in His obedience.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ফুদাইল থেকে দাউদ (আঃ)-এর একটি প্রশ্ন আনেন: হে রব, আমি কীভাবে তোমার শোকর করব, যখন শোকর করতে পারাটাও তোমারই দেওয়া নিয়ামত? জবাব এল: এখন তুমি আমার শোকর করলে, কারণ তুমি জেনেছ নিয়ামতটা আমার কাছ থেকে। কুরতুবী 'বর্ণিত আছে' বলে এর একটি রূপ আনেন। সা'দীর সংজ্ঞায় শোকর মানে অন্তরে আল্লাহর অনুগ্রহ স্বীকার করা, নিজেকে তার মুখাপেক্ষী জেনে তা গ্রহণ করা, তাঁর আনুগত্যে তা খরচ করা আর গুনাহের কাজে খরচ হওয়া থেকে তাকে বাঁচিয়ে রাখা। কুরতুবীর সংজ্ঞাও কাছাকাছি: নিয়ামত দাতার বলে স্বীকার করা আর তাঁর আনুগত্যে তা কাজে লাগানো।"
          },
          {
            "en": "Al-Qurtubi then cites Muslim's report, which stands in his Sahih (2820): 'A'isha (RA) reported that when Allah's Messenger ﷺ prayed, he stood so long that his feet were swollen. 'A'isha said: Allah's Messenger, you do this when your earlier and later sins have been pardoned for you? He said: 'A'isha, should I not be a thankful servant? From the Qur'an and the Sunna together al-Qurtubi concludes that thanks, on their plain sense, is the work of the body and not of the tongue alone.",
            "bn": "এরপর কুরতুবী মুসলিমের একটি বর্ণনা আনেন, যা মুসলিম তাঁর সহীহ গ্রন্থে (২৮২০) এনেছেন। আয়েশা (রাঃ) বলেন, আল্লাহর রাসূল ﷺ নামাজে এত দীর্ঘ সময় দাঁড়িয়ে থাকতেন যে তাঁর পা ফুলে যেত। আয়েশা (রাঃ) বললেন, হে আল্লাহর রাসূল, আপনি এমন করছেন, অথচ আপনার আগের ও পরের সব গুনাহ মাফ করে দেওয়া হয়েছে? তিনি বললেন: আয়েশা, আমি কি একজন শোকরগুজার বান্দা হব না? কুরআন ও সুন্নাহ মিলিয়ে কুরতুবীর সিদ্ধান্ত: এ দুয়ের সোজা অর্থে শোকর শরীরের আমল, শুধু জিহ্বার কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Among the Few",
          "bn": "অল্প কয়েকজনের দলে থাকার দোয়া"
        },
        "p": [
          {
            "en": "The verse closes: wa qalilun min 'ibadiya ash-shakur. At-Tabari glosses the few as those sincere in My oneness who single out My obedience and thank Me for My favour; from Ibn 'Abbas he gives: few of My servants hold true to tawhid. Al-Baghawi: whoever works in My obedience as thanks for My favour. Ibn Kathir calls it a report of what is the case. The Muyassar: few thank Allah much, and Dawud and his family were among the few. As-Sa'di: most did not thank Allah for the favours given and the harms turned away.",
            "bn": "আয়াতের শেষ কথা: ওয়া কালীলুম মিন ইবাদিয়াশ শাকূর। তাবারীর ব্যাখ্যায় সেই অল্প কয়েকজন হলো যারা আমার একত্বে একনিষ্ঠ, আনুগত্য শুধু আমার জন্য রাখে আর আমার নিয়ামতের শোকর করে। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: আমার বান্দাদের মধ্যে খাঁটি তাওহীদওয়ালা অল্পই। বাগাভী বলেন, যে আমার নিয়ামতের শোকর হিসেবে আমার আনুগত্যে আমল করে। ইবন কাসীর বলেন, এটা বাস্তবে যা ঘটে তারই খবর। মুয়াসসার বলে, আল্লাহর বেশি বেশি শোকর করে অল্প লোকই, আর দাউদ (আঃ) ও তাঁর পরিবার ছিলেন সেই অল্পদের মধ্যে। সা'দী বলেন, বেশিরভাগ মানুষ আল্লাহর দেওয়া নিয়ামত আর সরিয়ে দেওয়া বিপদের জন্য তাঁর শোকর করেনি।"
          },
          {
            "en": "Al-Qurtubi gives a reason: the thankful are few because good is less than evil and obedience less than disobedience, by what was decreed beforehand, and he joins the verse to 38:24, except those who believe and do righteous deeds, and few they are. The line, he says, may address the family of Dawud or Muhammad ﷺ; Ibn 'Atiyya holds that either way it carries a warning and an urging. Then al-Qurtubi tells of 'Umar ibn al-Khattab (RA), who heard a man pray: O Allah, make me one of the few.",
            "bn": "কুরতুবী একটি কারণও বলেন: শোকরগুজার অল্প, কারণ পূর্বনির্ধারিত তাকদীর অনুযায়ী ভালো মন্দের চেয়ে কম, আনুগত্য নাফরমানির চেয়ে কম। এর সঙ্গে তিনি জুড়ে দেন ৩৮:২৪: তবে যারা ঈমান এনেছে ও নেক আমল করেছে, আর তারা খুবই অল্প। তিনি বলেন, কথাটি দাউদের পরিবারকেও বলা হতে পারে, মুহাম্মাদ ﷺ-কেও। ইবন আতিয়্যার মতে, যেভাবেই ধরা হোক, এতে আছে সতর্কবার্তা আর উৎসাহ। তারপর কুরতুবী উমর ইবনুল খাত্তাব (রাঃ)-এর একটি ঘটনা বলেন। তিনি শুনলেন, এক লোক দোয়া করছে: হে আল্লাহ, আমাকে অল্পদের দলে রাখো।"
          },
          {
            "en": "Asked what that prayer was, the man said he meant this verse, and 'Umar said, addressing himself: everyone knows more than you, 'Umar. Al-Qurtubi closes with reports about Sulayman (AS), opened with 'it is reported': that he ate barley, fed his family coarse flour and the poor fine flour, and never ate his fill, saying he feared that if he did, he would forget the hungry. Al-Qurtubi calls this thanks, and a mark of the few. The verse's own list began with bowls large enough to feed crowds.",
            "bn": "এ কেমন দোয়া, জিজ্ঞেস করলে লোকটি বলল, সে এ আয়াতটির কথা ভেবেই বলেছে। উমর (রাঃ) তখন নিজেকেই বললেন: হে উমর, সবাই তোমার চেয়ে বেশি জানে। কুরতুবী শেষ করেন সুলাইমান (আঃ) সম্পর্কে কয়েকটি বর্ণনা দিয়ে, যা তিনি 'বর্ণিত আছে' বলে আনেন। তিনি নিজে যব খেতেন, পরিবারকে খাওয়াতেন মোটা আটা, আর মিসকিনদের দিতেন মিহি আটা। কখনো পেট ভরে খেতেন না। কারণ জিজ্ঞেস করলে বলতেন, ভয় হয়, পেট ভরে খেলে ক্ষুধার্তদের কথা ভুলে যাব। কুরতুবী একে বলেন শোকর, আর অল্পদের লক্ষণ। আর আয়াতের তালিকা তো শুরুই হয়েছিল এমন পাত্র দিয়ে, যাতে দলে দলে মানুষ খেতে পারে।"
          }
        ]
      }
    ]
  },
  "34:14": {
    "sections": [
      {
        "h": {
          "en": "After the Kingdom, the Decree",
          "bn": "রাজত্বের পরে এল ফয়সালা"
        },
        "p": [
          {
            "en": "The two verses before this listed what Allah gave Sulayman (AS): the wind, the flowing copper, the jinn at work before him, and a call to the family of Dawud (AS) to work in thanks (34:12 and 34:13). This verse goes straight to the end: fa-lamma qadayna 'alayhi al-mawt, so when We decreed death for him. At-Tabari glosses it: when We carried out Our decree of death upon Sulayman (AS), and he died. Al-Qurtubi hears in the verb a judgement already given, like a matter finished with, and then death coming to pass.",
            "bn": "এর আগের দুই আয়াতে ছিল সুলাইমান (আঃ)-কে আল্লাহ কী কী দিয়েছিলেন তার তালিকা: বাতাস, গলিত তামার স্রোত, তাঁর সামনে কাজে লেগে থাকা জিন, আর দাউদ (আঃ)-এর পরিবারের প্রতি শোকর হিসেবে কাজ করার ডাক (৩৪:১২ ও ৩৪:১৩)। এ আয়াত সোজা চলে যায় শেষ কথায়: ফালাম্মা কাদাইনা আলাইহিল মাওত, তারপর যখন আমি তাঁর মৃত্যুর ফয়সালা করলাম। তাবারীর ব্যাখ্যা: যখন আমি সুলাইমান (আঃ)-এর উপর মৃত্যুর ফয়সালা কার্যকর করলাম, আর তিনি ইন্তেকাল করলেন। কুরতুবী ক্রিয়াটির মধ্যে শোনেন এমন এক রায়, যা হয়েই গেছে, যেন ব্যাপারটা চুকে গেছে; তারপর মৃত্যু এসে পড়ল।"
          },
          {
            "en": "The One who speaks here is the One who gave the kingdom. Ma'arif al-Qur'an draws the first lesson from this: a ruler whose command reached people, jinn, birds and the wind had no way past death, which came at the time set for it. We add 21:34, which says the same: no human being before the Prophet ﷺ was given lasting life. In a report at-Tabari carries, 'Ata' says that Sulayman (AS) was at prayer and died while standing in it. Ibn Zayd adds, in a longer account, that what he did was no flight from the angel of death.",
            "bn": "এখানে যিনি কথা বলছেন, রাজত্বটাও তাঁরই দেওয়া। মাআরিফুল কুরআন এখান থেকে প্রথম যে শিক্ষা নেয় তা হলো, মানুষ, জিন, পাখি আর বাতাস পর্যন্ত যাঁর হুকুম চলত, মৃত্যু এড়ানোর পথ তাঁরও ছিল না; আর তা এসেছে ঠিক নির্ধারিত সময়ে। এর সঙ্গে আমরা ২১:৩৪ আয়াতটি যোগ করি, তাতেও একই কথা: নবী ﷺ-এর আগে কোনো মানুষকেই চিরকালের জীবন দেওয়া হয়নি। তাবারীর আনা এক বর্ণনায় আতা বলেন, সুলাইমান (আঃ) নামাজ পড়ছিলেন, সেই দাঁড়ানো অবস্থাতেই তাঁর ইন্তেকাল হয়। ইবন যায়দ এক দীর্ঘ বর্ণনার ভেতরে যোগ করেন, তিনি যা করেছিলেন তা মৃত্যুর ফেরেশতার কাছ থেকে পালানো ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "News Brought by a Wood-Eater",
          "bn": "কাঠখেকো এক প্রাণীর আনা খবর"
        },
        "p": [
          {
            "en": "Ma dallahum 'ala mawtihi illa dabbatu al-ard: nothing showed them his death except a creature of the earth. At-Tabari takes 'them' to be the jinn, and the creature to be the arada, the termite, which got into the staff he was leaning on and ate it. He carries that identification from Ibn 'Abbas and Mujahid. Ibn Zayd speaks more generally of a creature that eats wood, called al-qadih. Al-Qurtubi sets these down as two views, though al-Jawhari, whom he quotes, calls the arada itself a small creature that eats wood.",
            "bn": "মা দাল্লাহুম আলা মাওতিহী ইল্লা দাব্বাতুল আরদ: মাটির এক প্রাণী ছাড়া আর কিছুই তাদের তাঁর মৃত্যুর কথা জানায়নি। তাবারীর মতে এখানে 'তাদের' মানে জিনদের, আর প্রাণীটি হলো আরাদা, অর্থাৎ উইপোকা। যে লাঠিতে তিনি ভর দিয়ে ছিলেন, পোকা তাতে ঢুকে তা খেয়ে ফেলে। এই পরিচয় তিনি আনেন ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে। ইবন যায়দ কথাটা আরেকটু সাধারণভাবে বলেন: কাঠখেকো এক প্রাণী, যার নাম কাদিহ। কুরতুবী এ দুটিকে দুই মত হিসেবে সাজান। তবে তাঁরই উদ্ধৃত জাওহারী বলেন, আরাদা নিজেই ছোট এক প্রাণী, যা কাঠ খায়।"
          },
          {
            "en": "The sentence denies everything, then makes one tiny exception. An 'ifrit had once offered to bring a throne to Sulayman (AS) before he could rise from his place (27:39, a link of ours), yet none of that strength told the jinn what had happened in front of them. Al-Qurtubi explains the creature's part: it was the cause by which his death came to light. It carried no message of its own. As-Sa'di says that it was given power over the staff and went on feeding on it until the wood wore away.",
            "bn": "বাক্যটি আগে সব অস্বীকার করে, তারপর রাখে একটি ব্যতিক্রম, আর তা অতি ক্ষুদ্র। একবার এক ইফরীত বলেছিল, সুলাইমান (আঃ) নিজের জায়গা থেকে ওঠার আগেই সে সিংহাসন এনে দেবে (২৭:৩৯, মিলটা আমাদের টানা)। অথচ চোখের সামনে কী ঘটে গেছে, এত শক্তি জিনদের তা জানাতে পারল না। প্রাণীটির ভূমিকা কুরতুবী বুঝিয়ে বলেন: তার কারণেই মৃত্যুটা প্রকাশ পেয়েছে। নিজের কোনো বার্তা সে বয়ে আনেনি। সা'দী বলেন, লাঠিটির উপর তাকে ক্ষমতা দেওয়া হয়েছিল, আর সে তা খেতেই থাকল, যতক্ষণ না কাঠ ক্ষয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Minsa'a, the Staff He Leaned On",
          "bn": "মিনসাআ: যে লাঠিতে ছিল ভর"
        },
        "p": [
          {
            "en": "Ta'kulu minsa'atah, eating his staff; the word is found in the Qur'an only here. Ibn 'Abbas, Mujahid, Qatada and Ibn Zayd all gloss minsa'a as 'asa, a staff. Its origin is disputed. As-Suddi called it Ethiopian. Al-Qushayri, in al-Qurtubi, mentions the view that it is from the speech of Yemen. Others derive it within Arabic from nasa'a, to drive animals on with a call, because a staff is what things are driven with.",
            "bn": "তা'কুলু মিনসাআতাহু, তাঁর লাঠি খাচ্ছিল। কুরআনে শব্দটি শুধু এখানেই এসেছে। ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও ইবন যায়দ সবাই বলেন, মিনসাআ মানে আসা, অর্থাৎ লাঠি। শব্দটি এল কোথা থেকে, তা নিয়ে মতভেদ আছে। সুদ্দীর মতে এটি হাবশার ভাষার শব্দ। কুরতুবীর উদ্ধৃতিতে কুশাইরী আরেকটি মত জানান: শব্দটি ইয়েমেনের ভাষার। অন্যরা আরবির ভেতরেই এর মূল খোঁজেন: নাসাআ, পশুকে হাঁক দিয়ে তাড়িয়ে নেওয়া, কারণ লাঠি দিয়েই তো তাড়ানো হয়।"
          },
          {
            "en": "The reciters differ by one letter. Those of Madinah and Abu 'Amr read minsatahu, without the hamza; the others, al-Baghawi says, read it with the hamza, and both are Arabic usage. At-Tabari says that learned reciters have used each with one meaning, so whoever recites either is correct, though he himself chooses the hamza as the original. From the same root, he and al-Baghawi cite the expression nasa'a Allahu fi ajalik, may Allah put back your term. They bring it only for the language.",
            "bn": "কিরাআতের পার্থক্য এক অক্ষরের। মদীনার কারীরা ও আবু আমর পড়েন মিনসাতাহু, হামযা ছাড়া। বাগাভী বলেন, বাকিরা পড়েন হামযা দিয়ে, আর দুটিই আরবদের মুখে চলে। তাবারীর মতে আলেম কারীরা দুইভাবেই পড়েছেন, অর্থ একই, তাই যে যেভাবে পড়ুক সে সঠিক; তবে মূল রূপ বলে তিনি নিজে হামযাকে বেছে নেন। একই ধাতু থেকে তিনি ও বাগাভী একটি আরবি কথা আনেন, নাসাআল্লাহু ফী আজালিক: আল্লাহ তোমার মেয়াদ পিছিয়ে দিন। তাঁরা এটি এনেছেন শুধু ভাষার খাতিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Work Went On Around Him",
          "bn": "তাঁকে ঘিরে কাজ চলতেই থাকল"
        },
        "p": [
          {
            "en": "What passed between the decree and its coming to light, the verse leaves almost unsaid, and as-Sa'di fills it in briefly. Sulayman (AS) was leaning on his staff; whenever the jinn passed him they took him to be alive and stood in awe of him, and so they went out to their work as before. Al-Baghawi gives a reason why nothing seemed strange to them. His prayer had been long before that time too, so they did not wonder that he stayed inside.",
            "bn": "ফয়সালা আর তা জানাজানি হওয়ার মাঝখানে কী ঘটেছিল, আয়াত তা প্রায় না বলেই রাখে। সা'দী অল্প কথায় জায়গাটা ভরেন। সুলাইমান (আঃ) লাঠিতে ভর দিয়ে ছিলেন। জিনেরা পাশ দিয়ে যাওয়ার সময় তাঁকে জীবিত ভাবত, তাঁকে সমীহ করত, আর আগের মতোই কাজে চলে যেত। কিছুই কেন তাদের অদ্ভুত লাগেনি, বাগাভী তার একটি কারণ বলেন। এর আগেও তিনি দীর্ঘ সময় নামাজে কাটাতেন, তাই তাঁর ভেতরে থেকে যাওয়া দেখে তারা অবাক হয়নি।"
          },
          {
            "en": "How long this lasted, the verse does not say. At-Tabari writes of a full year after his death, and Qatada also speaks of a year; Ibn Kathir says a long time, about a year; as-Sa'di writes a whole year, but adds 'as it is said'. His age is reported just as variously, fifty-three or sixty-seven in al-Qurtubi, and so are the years of his reign. Nothing in the verse rests on any of these numbers.",
            "bn": "এভাবে কতদিন গেল, আয়াত বলে না। তাবারী লেখেন, তাঁর মৃত্যুর পর পুরো এক বছর। কাতাদাও এক বছরের কথা বলেন। ইবন কাসীরের ভাষায় দীর্ঘ সময়, প্রায় এক বছর। সা'দী পুরো এক বছর লিখেও জুড়ে দেন 'যেমন বলা হয়'। তাঁর বয়স নিয়েও বর্ণনা এমনই নানারকম; কুরতুবীতে আছে তিপ্পান্ন, আবার সাতষট্টি বছর। রাজত্বের বছর নিয়েও তাই। আয়াতের কোনো কথাই এসব সংখ্যার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Two of the fuller stories told about the verse are only mentioned here. One concerns a tree that grew where he prayed. Some raise it to the Prophet ﷺ, but the commentaries read here bring no collector's grading for it, so its content is left out and nothing rests on it. The other is as-Suddi's long account, which goes on to what the jinn did for the termite. Ibn Kathir judges that it was received from the scholars of the People of the Book, to be neither affirmed nor denied where the truth is silent.",
            "bn": "আয়াতটি নিয়ে বলা দীর্ঘ কাহিনিগুলোর দুটি এখানে শুধু উল্লেখ করা হলো। একটি এক গাছ নিয়ে, যা তাঁর নামাজের জায়গায় গজিয়েছিল। কেউ কেউ একে নবী ﷺ-এর কথা হিসেবে বর্ণনা করেন। তবে এখানে পড়া তাফসীরগুলো এর জন্য কোনো সংকলকের দেওয়া মান আনেনি। তাই এর বিষয়বস্তু বাদ রাখা হলো, এর উপর কিছু দাঁড়ও করানো হলো না। অন্যটি সুদ্দীর দীর্ঘ বর্ণনা, যা উইপোকার জন্য জিনেরা কী করেছিল সে পর্যন্ত যায়। ইবন কাসীরের বিচারে এটি আহলে কিতাবের আলেমদের কাছ থেকে পাওয়া। সত্য যেখানে নীরব, সেখানে একে সত্যও বলা হবে না, মিথ্যাও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning It, or Laid Bare",
          "bn": "জিনেরা জানল, নাকি ধরা পড়ল"
        },
        "p": [
          {
            "en": "Fa-lamma kharra, when he fell, tabayyanat al-jinnu: a verb that can mean to see clearly or to become clear. In the first sense the jinn are the ones who learned. Al-Baghawi reads: the jinn knew and were certain that, had they known the unseen, they would not have stayed in that toil. Allah willed by this, he says, that the jinn should know that they do not know it, for in their ignorance they had supposed they did. The Muyassar too says that the jinn then knew. Az-Zajjaj, in al-Qurtubi, has them perceive his death.",
            "bn": "ফালাম্মা খাররা, তারপর যখন তিনি পড়ে গেলেন, তাবাইয়ানাতিল জিন্নু। ক্রিয়াটির দুই অর্থ হয়: স্পষ্ট করে জানা, আবার স্পষ্ট হয়ে যাওয়া। প্রথম অর্থে যারা জানল তারা জিনেরাই। বাগাভী বলেন, জিনেরা জানল ও নিশ্চিত হলো যে গায়েব জানলে তারা ওই কষ্টে পড়ে থাকত না। তাঁর কথায়, আল্লাহ এর মাধ্যমে চেয়েছেন জিনেরা জানুক যে তারা গায়েব জানে না; অজ্ঞতার কারণে তারা ভাবত, জানে। মুয়াসসারও বলে, তখন জিনেরা জানল। কুরতুবীর উদ্ধৃতিতে যাজ্জাজ বলেন, জিনেরা তাঁর মৃত্যুর কথা টের পেল।"
          },
          {
            "en": "In the second sense the jinn are what became clear, and people are the ones who saw. Al-Baghawi reports from al-Azhari that the jinn were laid bare to mankind: it came to light that they do not know the unseen, after they had confused people about it. Al-Qurtubi records it as the affair of the jinn becoming clear, with a word left unsaid, as in 'ask the town' (12:82). At-Tabari's grammar runs the same way: when he fell, it was uncovered that the jinn, had they known the unseen, would not have stayed. As-Sa'di too says that it was people who saw it.",
            "bn": "দ্বিতীয় অর্থে স্পষ্ট হয়ে গেল জিনদের অবস্থা, আর তা দেখল মানুষ। বাগাভী আযহারী থেকে আনেন, জিনেরা মানুষের সামনে ধরা পড়ে গেল। প্রকাশ পেল যে তারা গায়েব জানে না, অথচ আগে এ নিয়ে মানুষকে তারা ধাঁধায় রেখেছিল। কুরতুবী মতটি আনেন এভাবে: জিনদের ব্যাপারটা স্পষ্ট হলো, মাঝের একটি শব্দ উহ্য, যেমন 'জনপদকে জিজ্ঞেস করুন' (১২:৮২)। তাবারীর ব্যাকরণ-ব্যাখ্যাও এ পথেই যায়: তিনি যখন পড়ে গেলেন, তখন উন্মোচিত হলো যে জিনেরা গায়েব জানলে সেখানে পড়ে থাকত না। সা'দীও বলেন, তা দেখেছিল মানুষ।"
          },
          {
            "en": "Ibn Kathir holds the two together: it became clear to the jinn, and to people as well, that the jinn do not know the unseen, though they used to imagine it and make people imagine it. His sentence names two faults, misleading oneself and misleading others, and one moment answered both. Those who had made the claim saw it fail, and so did those who had believed it.",
            "bn": "ইবন কাসীর দুটিকে একসঙ্গে ধরেন। জিনদের কাছে, মানুষের কাছেও, স্পষ্ট হয়ে গেল যে জিনেরা গায়েব জানে না; অথচ তারা নিজেরা উল্টোটা ভাবত, মানুষকেও তাই ভাবাত। তাঁর বাক্যে দুটি দোষের কথা আছে, নিজেকে ভুল বোঝানো আর অন্যকে ভুল বোঝানো। একটি মুহূর্তই দুটির জবাব দিয়ে দিল। দাবি যারা করেছিল, তারা দেখল দাবিটা টিকল না; যারা বিশ্বাস করেছিল, তারাও তাই দেখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reasons It Stayed Hidden",
          "bn": "গোপন থাকার দুই কারণ"
        },
        "p": [
          {
            "en": "Why was the death hidden at all? Al-Qurtubi, who says that Sulayman (AS) himself asked Allah for this, sets out two reasons. The first came from Qatada and others: the jinn claimed to know the unseen. In at-Tabari's report, Qatada says they used to tell people that they knew what tomorrow holds, so they were tested by the death of Sulayman (AS), and toiled that year without sensing it. As-Sa'di puts it as Allah's purpose: they had deceived people, and He willed to show His servants that the claim was false.",
            "bn": "মৃত্যুটা আদৌ গোপন রইল কেন? কুরতুবী বলেন, সুলাইমান (আঃ) নিজেই আল্লাহর কাছে তা চেয়েছিলেন, আর এর দুটি কারণ তিনি আনেন। প্রথমটি কাতাদা ও অন্যদের: জিনেরা গায়েব জানার দাবি করত। তাবারীর বর্ণনায় কাতাদা বলেন, তারা মানুষকে বলত, আগামীকাল কী হবে তা তারা জানে। তাই সুলাইমান (আঃ)-এর মৃত্যু দিয়ে তাদের পরীক্ষা করা হলো; সে বছর তারা খেটেই চলল, কিছুই টের পেল না। সা'দী একে বলেন আল্লাহর ইচ্ছা: এ দাবি দিয়ে তারা মানুষকে ধোঁকা দিয়েছিল, আর তিনি বান্দাদের দেখাতে চাইলেন যে দাবিটা মিথ্যা।"
          },
          {
            "en": "The second reason, which al-Qurtubi opens with 'it is said', is that Bayt al-Maqdis was not yet finished, and, as Ma'arif al-Qur'an explains, the jinn would have stopped had they known. Ma'arif accepts both reasons. Al-Qurtubi thinks it sounder that it was completed in Sulayman's (AS) lifetime, arguing from a hadith of 'Abdullah ibn 'Amr (RA) about what he asked for once it was built. An-Nasa'i (693) records it without a grading of his own; a version is quoted in the reflection on 38:35. Ma'arif suggests that only some work remained. That hadith concerns the building; the commentaries read here attach none from the well-known collections to the verse itself.",
            "bn": "দ্বিতীয় কারণটি কুরতুবী আনেন 'বলা হয়' দিয়ে: বায়তুল মাকদিসের কাজ তখনো শেষ হয়নি। মাআরিফুল কুরআন বুঝিয়ে বলে, জানতে পারলে জিনেরা কাজ থামিয়ে দিত। মাআরিফ দুটি কারণই মেনে নেয়। কুরতুবীর কাছে বেশি সঠিক হলো, ইমারতটি সুলাইমান (আঃ)-এর জীবদ্দশাতেই শেষ হয়েছিল। তাঁর দলিল আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি হাদীস, নির্মাণ শেষে সুলাইমান (আঃ) কী চেয়েছিলেন সে বিষয়ে। নাসাঈ (৬৯৩) এটি এনেছেন, নিজে কোনো মান বলেননি; এর একটি রূপ উদ্ধৃত আছে ৩৮:৩৫ আয়াতের আলোচনায়। মাআরিফের ধারণা, হয়তো শুধু কিছু কাজ বাকি ছিল। হাদীসটি ইমারত নিয়ে। খোদ আয়াতটির সঙ্গে এখানে পড়া তাফসীরগুলো প্রসিদ্ধ সংকলনের কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Undone by Their Own Staying",
          "bn": "থেকে যাওয়াই দাবি ভেঙে দিল"
        },
        "p": [
          {
            "en": "The verse then argues: law kanu ya'lamuna al-ghayba ma labithu, had they known the unseen, they would not have stayed. The proof is in what they did. As-Sa'di puts it plainly: they would have known of Sulayman's (AS) death, news they were most eager for, to be free of what they were in. Al-muhin, the humiliating, at-Tabari glosses as that which abases. The commentators explain this punishment as the work itself: in al-Qurtubi's words, forced service, carrying, building and the rest. 34:12 has already said that they worked by his Lord's leave.",
            "bn": "এরপর আয়াত যুক্তি দেয়: লাও কানূ ইয়া'লামূনাল গাইবা মা লাবিসূ, গায়েব জানলে তারা পড়ে থাকত না। প্রমাণ তাদের নিজেদের কাজই। সা'দী সোজা কথায় বলেন, গায়েব জানলে তারা সুলাইমান (আঃ)-এর মৃত্যুর কথা জানত। এ খবরের জন্যই তারা সবচেয়ে উদগ্রীব ছিল, যাতে ওই অবস্থা থেকে বাঁচে। মুহীন মানে অপমানকর; তাবারীর ব্যাখ্যায় যা হেয় করে। তাফসীরকারেরা বলেন, এ শাস্তি হলো কাজটাই। কুরতুবীর ভাষায় বেগার খাটা, বোঝা বওয়া, ইমারত গড়া ইত্যাদি। আর তারা যে তাঁর রবের অনুমতিতেই কাজ করত, ৩৪:১২ তা আগেই বলে দিয়েছে।"
          },
          {
            "en": "Other verses say as much, though the choice is ours. The jinn who listened to the Qur'an admit that they do not know whether evil or right guidance is intended for those on earth (72:10). In 27:65 the Prophet ﷺ is told to say that none in the heavens and the earth knows the unseen except Allah, and He discloses it only to a messenger He approves (72:26 and 72:27). The Muyassar says our verse voids the belief of some people that the jinn know the unseen. Ma'arif al-Qur'an adds that people amazed by the jinn's work might have come to worship them, and this event removed that danger.",
            "bn": "কুরআনের অন্য আয়াতও এ কথাই বলে, তবে আয়াতগুলো আমরাই বেছে এনেছি। যে জিনেরা কুরআন শুনেছিল, তারা নিজেরাই স্বীকার করে: পৃথিবীবাসীর জন্য মন্দ চাওয়া হচ্ছে, নাকি তাদের রব তাদের সঠিক পথ দিতে চান, তারা জানে না (৭২:১০)। ২৭:৬৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, আসমান ও জমিনে আল্লাহ ছাড়া কেউ গায়েব জানে না। আর তিনি তা জানান শুধু তাঁর পছন্দের কোনো রাসূলকে (৭২:২৬ ও ৭২:২৭)। আমাদের আয়াত থেকে মুয়াসসারের সিদ্ধান্ত: জিনেরা গায়েব জানে বলে কিছু মানুষের যে বিশ্বাস, তা বাতিল। মাআরিফুল কুরআন যোগ করে, জিনদের বিস্ময়কর কাজ দেখে মানুষ হয়তো তাদের পূজা শুরু করত, এ ঘটনা সে আশঙ্কাও দূর করল।"
          },
          {
            "en": "This is said of those jinn and of their claim. It is no verdict on the jinn as a whole, who say of themselves that some are righteous and some are not (72:11, also our reference), and it licenses nothing against any living person or community. When someone says they know what is coming, through the jinn or by any other road, the claim can be measured by this verse and declined. But the verse names nobody, and no one may use it to accuse a neighbour of soothsaying or of dealing with jinn.",
            "bn": "কথাটা ওই জিনদের আর তাদের দাবি নিয়ে। গোটা জিন জাতির বিরুদ্ধে রায় এটি নয়; তারা নিজেরাই বলে, তাদের মধ্যে নেককার আছে, আবার অন্যরকমও আছে (৭২:১১, এটিও আমাদের আনা)। আজ বেঁচে আছে এমন কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধেও আয়াতটি কিছুর অনুমতি দেয় না। জিনের মাধ্যমে হোক বা অন্য কোনো উপায়ে, কেউ ভবিষ্যৎ জানার দাবি করলে দাবিটা এ আয়াত দিয়ে মাপা যায়, আর তা মেনে নেওয়া চলে না। কিন্তু আয়াত কারও নাম নেয়নি। একে হাতে নিয়ে প্রতিবেশীকে গণক বলা বা তার বিরুদ্ধে জিন নিয়ে কারবারের অভিযোগ তোলার অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wood Under Our Weight",
          "bn": "যে কাঠে আমাদের ভর"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an sees in the staff a lesson about means: the causes and instruments of this world do their work as long as Allah lets them, and when He does not, they fail, as this support failed through a termite. We lean on things that look just as firm: a salary, good health, a careful plan, someone who always answers our call. Leaning is no fault; Sulayman (AS) leaned on a staff. The mistake is to forget Who keeps the wood whole. So use the means, thank Allah for them, and keep the heart's trust for Him.",
            "bn": "লাঠিটির মধ্যে মাআরিফুল কুরআন উপায়-উপকরণ নিয়ে একটি শিক্ষা দেখে। দুনিয়ার সব উপায় ততক্ষণই কাজ করে, যতক্ষণ আল্লাহ করতে দেন। তিনি না দিলে তা অকেজো হয়ে যায়, যেমন উইপোকার কারণে এই ভরটুকু সরে গিয়েছিল। আমরাও এমন অনেক কিছুতে ভর দিই, যা একইরকম শক্ত দেখায়: মাসের বেতন, ভালো স্বাস্থ্য, গুছিয়ে রাখা পরিকল্পনা, ডাকলেই সাড়া দেয় এমন মানুষ। ভর দেওয়া দোষের নয়, সুলাইমান (আঃ)-ও লাঠিতে ভর দিয়েছিলেন। ভুল হয় তখন, যখন ভুলে যাই কাঠটাকে অটুট রাখেন কে। তাই উপায় কাজে লাগান, তার জন্য শোকর করুন, আর অন্তরের ভরসা রাখুন আল্লাহর উপর।"
          },
          {
            "en": "Two habits can be taken from the verse. The first is to say 'I do not know' when we do not, instead of passing off a guess about someone's future, illness or intentions as knowledge. The second is to live as people whose term is written but unseen, so that death finds us at something we would want to be found doing. We add Sulayman's (AS) own prayer in 27:19, which asks to be enabled to give thanks, to do righteous work that pleases Allah, and to be admitted by His mercy among His righteous servants. The next verse turns to Saba', and to gratitude tested again.",
            "bn": "আয়াতটি থেকে দুটি অভ্যাস নেওয়া যায়। প্রথমটি হলো, না জানলে 'জানি না' বলা। কারও ভবিষ্যৎ, অসুখ বা মনের ইচ্ছা নিয়ে অনুমান করে তাকে জ্ঞান বলে চালিয়ে না দেওয়া। দ্বিতীয়টি হলো এমন মানুষের মতো বাঁচা, যার মেয়াদ লেখা আছে কিন্তু চোখে দেখা যায় না; যাতে মৃত্যু এসে আমাদের এমন কাজে পায়, যে কাজে থাকতেই আমরা চাইতাম। এর সঙ্গে আমরা মেলাই ২৭:১৯ আয়াতে সুলাইমান (আঃ)-এর নিজের দোয়া। সেখানে তিনি চান শোকর করার তাওফীক, আল্লাহর পছন্দের নেক আমল, আর তাঁর রহমতে নেককার বান্দাদের দলে জায়গা। পরের আয়াতে কথা ঘুরে যায় সাবার দিকে, যেখানে আবার শোকরেরই পরীক্ষা।"
          }
        ]
      }
    ]
  },
  "34:15": {
    "sections": [
      {
        "h": {
          "en": "From One House to a People",
          "bn": "এক ঘর থেকে এক জাতির দিকে"
        },
        "p": [
          {
            "en": "The surah has just spent five verses on a single house: the bounty given to Dawud (AS), the wind and the spring of copper given to Sulayman (AS), the call to work in thanks, and a king's death (34:10 to 34:14). Now it turns to a whole people. La-qad kana li-saba'in fi maskanihim ayah: there was for Saba', in their dwelling, a sign. Ma'arif al-Qur'an marks the change: after the miracles shown at the hands of past prophets, the text now speaks of the limitless blessings given to Saba', who were later punished for ingratitude.",
            "bn": "সূরাটি এইমাত্র পাঁচ আয়াত জুড়ে এক ঘরের কথা বলেছে। দাউদ (আঃ)-কে দেওয়া অনুগ্রহ, সুলাইমান (আঃ)-এর বাতাস আর তামার ঝরনা, শোকরের সঙ্গে কাজ করার ডাক, শেষে এক বাদশাহর মৃত্যু (৩৪:১০ থেকে ৩৪:১৪)। এবার কথা ঘোরে গোটা এক জাতির দিকে। লাকাদ কানা লিসাবাইন ফী মাসকানিহিম আয়াহ: সাবার জন্য তাদের বাসভূমিতে ছিল এক নিদর্শন। মাআরিফুল কুরআন এই মোড়টা ধরিয়ে দেয়। আগের নবীদের হাতে দেখানো মুজিযার পর এখন আসছে সাবাকে দেওয়া অঢেল নিয়ামতের কথা, অকৃতজ্ঞতার জন্য পরে যাদের শাস্তি হয়েছিল।"
          },
          {
            "en": "The verse itself holds only the blessing. Its twenty words name the people, the sign, two gardens, a command to eat and give thanks, a good land and a forgiving Lord. No fault has been mentioned yet, and no ruin. Those begin with the next verse, and they are left here to the reflections on 34:16, 34:18 and 34:19. What this verse lets us ask is a quieter question: what does it look like when a people have been given enough, and what are they told to do with it?",
            "bn": "এ আয়াতে আছে শুধু নিয়ামত। বিশটি শব্দে আসে জাতির নাম, নিদর্শন, দুই বাগান, খাওয়া আর শোকরের আদেশ, ভালো এক দেশ আর ক্ষমাশীল রব। এখনো কোনো দোষের কথা নেই, ধ্বংসের কথাও নেই। সেসব শুরু হয় পরের আয়াতে। তাই তা তোলা রইল ৩৪:১৬, ৩৪:১৮ ও ৩৪:১৯ আয়াতের আলোচনার জন্য। এ আয়াত আমাদের জিজ্ঞেস করতে দেয় শান্ত এক প্রশ্ন। কোনো জাতি যখন যথেষ্ট পায়, তখন তাদের জীবনটা দেখতে কেমন হয়? আর তা নিয়ে কী করতে বলা হয় তাদের?"
          }
        ]
      },
      {
        "h": {
          "en": "The Tribe at Ma'rib",
          "bn": "মা'রিবের সেই গোত্র"
        },
        "p": [
          {
            "en": "Who were they? As-Sa'di calls Saba' a well-known tribe in the nearer parts of Yemen, whose dwelling was a town called Ma'rib. Ibn Kathir widens the name to the kings of Yemen and its people, among them the rulers called the Tababi'a, and Bilqis, the queen of Sulayman's (AS) story, whose people the hoopoe reports on in 27:22. They lived, he says, in blessing and happiness, with wide provision, crops and fruits.",
            "bn": "তারা কারা? সা'দী বলেন, সাবা ইয়ামানের কাছের দিকের এক পরিচিত গোত্র, তাদের বাস ছিল মা'রিব নামের এক জনপদে। ইবন কাসীর নামটাকে আরও ছড়িয়ে দেন: ইয়ামানের রাজা ও অধিবাসীরা। তাবাবিআ নামে পরিচিত শাসকেরা তাদেরই মধ্যে, আর সুলাইমান (আঃ)-এর কাহিনির রানি বিলকীসও, যাঁর জাতির খবর হুদহুদ আনে ২৭:২২ আয়াতে। তিনি বলেন, তারা ছিল সুখে ও নিয়ামতে, রিযক, ফসল আর ফলের প্রাচুর্যে।"
          },
          {
            "en": "A narration from Farwah ibn Musayk (RA) about who Saba' was is brought here by at-Tabari, al-Baghawi, al-Qurtubi and Ibn Kathir. At-Tirmidhi (3222) grades it hasan gharib; Abu Dawud (3988) has it with no grading beside it. It is only mentioned here, and nothing on this page rests on it; the reflection on 34:16 gives what the scholars of descent wrote. Ibn Kathir also relays, from Ibn Abi Hatim, a version that would make it the occasion of these verses. He finds something strange in that, because it has the verse coming down in Madinah, while the surah is wholly Makkan. So no occasion is claimed here.",
            "bn": "সাবা কে ছিলেন, এ নিয়ে ফারওয়া ইবন মুসাইক (রাঃ)-এর একটি বর্ণনা এখানে আনেন তাবারী, বাগাভী, কুরতুবী ও ইবন কাসীর। তিরমিযী (৩২২২) একে হাসান গরীব বলেছেন। আবু দাউদেও (৩৯৮৮) তা আছে, পাশে কোনো মান লেখা নেই। এখানে শুধু উল্লেখ রইল, এ পাতার কোনো কথা এর উপর দাঁড়িয়ে নেই। বংশবিদেরা কী লিখেছেন, তা আছে ৩৪:১৬ আয়াতের আলোচনায়। ইবন কাসীর ইবন আবী হাতিম থেকে এর এমন এক রূপও আনেন, যেখানে এটিই হয়ে দাঁড়ায় আয়াতগুলো নাযিলের উপলক্ষ। তাতে তিনি অদ্ভুত কিছু দেখেন, কারণ সেখানে আয়াতটি নাযিল হয় মদীনায়, অথচ সূরাটি পুরোপুরি মাক্কী। তাই এখানে কোনো উপলক্ষের দাবি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Neighbour's Story, Kindly Told",
          "bn": "পড়শির কাহিনি, দরদ করে বলা"
        },
        "p": [
          {
            "en": "Why tell of this people? As-Sa'di answers with a mercy. It is of Allah's favour and gentleness to people in general, he says, and to the Arabs in particular, that He told in the Qur'an the news of destroyed and punished peoples who had lived beside the Arabs. Their traces could be seen, and their story passed from mouth to mouth. That makes the account easier to believe, he says, and brings its counsel nearer.",
            "bn": "এই জাতির কথা কেন বলা হলো? সা'দীর জবাবে আছে এক রহমতের কথা। তিনি বলেন, সব মানুষের প্রতি, বিশেষ করে আরবদের প্রতি এ আল্লাহর অনুগ্রহ ও কোমলতা যে কুরআনে তিনি এমন সব ধ্বংসপ্রাপ্ত ও শাস্তি পাওয়া জাতির খবর শুনিয়েছেন, যারা ছিল আরবদেরই পড়শি। তাদের চিহ্ন চোখে দেখা যেত, তাদের কাহিনি লোকের মুখে মুখে ফিরত। এতে কথাটা বিশ্বাস করা সহজ হয়, নসীহতও কাছে আসে।"
          },
          {
            "en": "A neighbour's story can also be misused, so this needs saying plainly. This verse describes gifts given to a people of the distant past, and the verses after it describe their turning away. It licenses nothing against any living person or community, in Yemen or anywhere else, and it lays no blame on anyone who traces a family line to Saba'. By as-Sa'di's account the story was told out of gentleness, to bring counsel close. Whoever uses it to look down on a people has turned that purpose around.",
            "bn": "পড়শির কাহিনির অপব্যবহারও হতে পারে, তাই কথাটা সোজাসুজি বলা দরকার। এ আয়াত বহু আগের এক জাতিকে দেওয়া নিয়ামতের বর্ণনা দেয়, পরের আয়াতগুলো বর্ণনা দেয় তাদের মুখ ফেরানোর। ইয়ামানে হোক বা অন্য কোথাও, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যাঁদের বংশ সাবায় গিয়ে মেলে, তাঁদের উপরও কোনো দোষ চাপায় না। সা'দীর কথায়, এ কাহিনি শোনানো হয়েছে কোমলতা থেকে, নসীহতকে কাছে আনতে। একে হাতে নিয়ে যে কোনো জাতিকে ছোট করে, সে উদ্দেশ্যটাই উল্টে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Where They Lived",
          "bn": "যেখানে বাস, সেখানেই নিদর্শন"
        },
        "p": [
          {
            "en": "Fi maskanihim, in their dwelling. Al-Baghawi says that Hamza and Hafs read the word as a singular, maskanihim, al-Kisa'i as a singular with another vowel, maskinihim, and the others as a plural, masakinihim, their dwellings. At-Tabari finds the readings close in meaning and holds whoever recites any of them to be right. An-Nahhas, in al-Qurtubi, allows that the singular may stand for the plural. Singular or plural, the word puts the sign at home. They did not have to travel to see it. They only had to look up from their own doorsteps.",
            "bn": "ফী মাসকানিহিম, তাদের বাসভূমিতে। বাগাভী বলেন, হামযা ও হাফস শব্দটি একবচনে পড়েন, মাসকানিহিম। কিসাঈও একবচনে পড়েন, তবে অন্য স্বরে, মাসকিনিহিম। বাকিরা পড়েন বহুবচনে, মাসাকিনিহিম, তাদের বাসস্থানগুলোতে। তাবারীর মতে কিরাআতগুলোর অর্থ কাছাকাছি, যিনি যেটিই পড়ুন, ঠিক পড়েন। কুরতুবীর বর্ণনায় নাহহাস বলেন, একবচনটি বহুবচনের জায়গায়ও বসতে পারে। এক হোক বা অনেক, শব্দটি নিদর্শনকে রাখে ঘরের কাছে। তা দেখতে তাদের সফরে বেরোতে হতো না। নিজের দরজায় দাঁড়িয়ে চোখ তুললেই হতো।"
          },
          {
            "en": "A sign of what? At-Tabari says: a clear mark and a plain proof that they had no lord except the One who had given them the favours they were living in. Al-Baghawi says: a pointer to Our oneness and Our power. Al-Qurtubi thinks about the fruit itself. If all creatures joined together to bring a fruit out of a piece of wood, he says, they could not do it, nor find their way to all its kinds, colours, tastes, scents and blossoms. Such things come only from One who knows and is able.",
            "bn": "কীসের নিদর্শন? তাবারী বলেন: স্পষ্ট এক আলামত আর পরিষ্কার এক দলীল যে, যিনি তাদের এসব নিয়ামতে রেখেছেন তিনি ছাড়া তাদের কোনো রব নেই। বাগাভী বলেন: আমার একত্ব ও ক্ষমতার প্রমাণ। কুরতুবী ভাবেন খোদ ফলটা নিয়ে। তিনি বলেন, গোটা সৃষ্টি এক হয়ে চেষ্টা করলেও এক টুকরো কাঠ থেকে একটা ফল বের করতে পারত না। ফলের এত জাত, রং, স্বাদ, ঘ্রাণ আর ফুলের পথও তারা খুঁজে পেত না। এসব আসতে পারে শুধু এমন একজনের কাছ থেকে, যিনি জানেন এবং পারেন।"
          },
          {
            "en": "As-Sa'di counts what was held back along with what was given. The sign, for him, is the blessings Allah poured on them and the harms He turned away from them, and both called on them to worship Him and thank Him. That is a wider sign than a garden. A garden can be pointed at. The illness that did not come and the fear that did not enter the house leave nothing to point at, and so they are the easiest gifts to miss. By his measure a day on which nothing went wrong is also asking for thanks.",
            "bn": "যা দেওয়া হয়েছিল, তার সঙ্গে যা ঠেকিয়ে রাখা হয়েছিল, সা'দী দুটোই গোনেন। তাঁর মতে নিদর্শন হলো আল্লাহ তাদের উপর যে নিয়ামত ঢেলেছেন আর তাদের থেকে যে বিপদ সরিয়েছেন। দুটোই তাদের ডাকছিল তাঁর ইবাদত আর শোকরের দিকে। বাগানের চেয়ে এ নিদর্শন বড়। বাগান আঙুল দিয়ে দেখানো যায়। কিন্তু যে অসুখ আসেনি, যে ভয় ঘরে ঢোকেনি, তা দেখানোর উপায় নেই। তাই এই নিয়ামতগুলোই সবচেয়ে সহজে চোখ এড়ায়। তাঁর মাপে, যে দিনটায় কোনো অঘটন ঘটেনি, সে দিনও শোকর চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards on Either Hand",
          "bn": "দুই পাশে ফলের বাগান"
        },
        "p": [
          {
            "en": "Jannatani 'an yaminin wa shimal: two gardens, on the right and on the left. At-Tabari, al-Baghawi and Ibn Kathir read these words as the explanation of the sign: the gardens were the sign. Ibn Zayd, in al-Qurtubi, held instead that the sign was a town where no gnat, fly, flea, scorpion or snake was ever seen; Qatada told of a woman's basket filling as she walked beneath the trees, a picture kept under 34:18. These are reports from early commentators, not words of the verse, which speaks only of two gardens.",
            "bn": "জান্নাতানি আঁই ইয়ামীনিন ওয়া শিমাল: দুটি বাগান, ডানে আর বামে। তাবারী, বাগাভী ও ইবন কাসীর এ কথাকে পড়েন নিদর্শনের ব্যাখ্যা হিসেবে। বাগান দুটিই ছিল নিদর্শন। কুরতুবীর বর্ণনায় ইবন যায়দের মত আলাদা। তাঁর কাছে নিদর্শন ছিল এমন এক জনপদ, যেখানে কখনো মশা, মাছি, পিসু, বিচ্ছু বা সাপ দেখা যায়নি। কাতাদা বলেছেন গাছতলায় হাঁটতে হাঁটতে এক নারীর ঝুড়ি ভরে ওঠার কথা, সে ছবি আছে ৩৪:১৮ আয়াতের আলোচনায়। এগুলো আগের যুগের তাফসীরকারদের বর্ণনা, আয়াতের কথা নয়। আয়াত বলে শুধু দুটি বাগানের কথা।"
          },
          {
            "en": "Right and left of what? At-Tabari says two orchards between two mountains, to the right and left of whoever came to them. Al-Baghawi says to the right and left of the valley, and gives the other with 'it is said'. Ibn Kathir sets them on the two mountain sides, with the town between. Al-Qushayri, in al-Qurtubi, thinks the count is not the point: the words mean to the right and to the left, a land full of orchards, trees and fruit, whose shade sheltered people. On any of these readings, whichever way a person turned, there was something to be thankful for.",
            "bn": "কীসের ডানে, কীসের বামে? তাবারী বলেন, দুই পাহাড়ের মাঝে দুটি বাগান, যে সেখানে আসত তার ডানে আর বামে। বাগাভী বলেন, উপত্যকার ডানে আর বামে, অন্য কথাটি আনেন 'বলা হয়' বলে। ইবন কাসীর বাগান দুটিকে রাখেন দুই পাহাড়ের দিকে, মাঝখানে জনপদ। কুরতুবীর বর্ণনায় কুশাইরী মনে করেন, এখানে সংখ্যাটা আসল কথা নয়। অর্থ হলো ডান দিক আর বাম দিক, অর্থাৎ বাগান, গাছ আর ফলে ভরা এক দেশ, যার ছায়ায় মানুষ আশ্রয় পেত। যে ব্যাখ্যাই ধরা হোক, মানুষ যেদিকেই ফিরত, সেদিকেই শোকর করার মতো কিছু ছিল।"
          },
          {
            "en": "As-Sa'di tells how they were watered. The people had a great valley into which many floods ran, and they built a firm dam where the water gathered. From there they shared it out to the orchards on the valley's right and left, and the two gardens gave them fruit enough. So there was planning here, and labour. Even so, the next words of the verse call the fruit your Lord's provision. The work of their hands did not change whose gift it was. What became of the dam is told under 34:16.",
            "bn": "বাগানে পানি আসত কীভাবে, সা'দী তা বলেন। তাদের ছিল বিরাট এক উপত্যকা, অনেক ঢল এসে নামত সেখানে। তারা মজবুত এক বাঁধ গড়েছিল, পানি জমত সেখানে। সেখান থেকে উপত্যকার ডান আর বামের বাগানে তারা পানি ভাগ করে দিত, আর দুই বাগান তাদের যথেষ্ট ফল দিত। অর্থাৎ এর পেছনে বুদ্ধি ছিল, খাটুনিও ছিল। তবু আয়াতের পরের কথাই এই ফলকে বলে তোমাদের রবের রিযক। নিজ হাতে খাটলেও দানটা যাঁর, তাঁরই রইল। বাঁধের কী হলো, তা ৩৪:১৬ আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eat First, Then Be Grateful",
          "bn": "আগে খাও, তারপর শোকর করো"
        },
        "p": [
          {
            "en": "Kulu min rizqi rabbikum wa-shkuru lah: eat of your Lord's provision, and be grateful to Him. The verse does not name the speaker. Al-Baghawi supplies: it was said to them. Al-Qurtubi gives two explanations. In the first no command was actually spoken; they were given the means to enjoy these gifts. In the second, under 'it is said', the messengers told them that Allah had made this lawful for them, so let them thank Him with obedience. Ibn Kathir too speaks of messengers who told them to eat and to give thanks.",
            "bn": "কুলূ মির রিযকি রব্বিকুম ওয়াশকুরূ লাহ: তোমাদের রবের রিযক থেকে খাও, আর তাঁর শোকর করো। কথাটা কে বলছেন, আয়াতে তা নেই। বাগাভী জুড়ে দেন: তাদের বলা হয়েছিল। কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে মুখে কোনো আদেশ দেওয়া হয়নি, এসব নিয়ামত ভোগ করার সুযোগ তাদের দেওয়া হয়েছিল। দ্বিতীয়টি তিনি আনেন 'বলা হয়' বলে। রাসূলগণ তাদের বলেছিলেন, আল্লাহ তোমাদের জন্য এসব হালাল করেছেন, তাই আনুগত্য দিয়ে তাঁর শোকর করো। ইবন কাসীরও রাসূলদের কথা বলেন, যাঁরা তাদের খেতে আর শোকর করতে বলেছিলেন।"
          },
          {
            "en": "Enjoyment comes first in the sentence, and nothing in it treats the fruit as a trap. Thanks is then explained by deeds. Al-Baghawi: the meaning is, act in obedience to Him. Ibn Kathir: thank Him by holding to His oneness and worshipping Him. The family of Dawud (AS) was told the same in 34:13, to work in thanks. No commentary read here attaches a hadith about eating and thanks to this verse. A general hadith, in Muslim (2734) from Anas (RA), says that Allah is pleased with a servant who praises Him over food and drink; the reflection on 36:34 has it.",
            "bn": "বাক্যে আগে আসে ভোগ করার কথা, আর ফলকে কোথাও ফাঁদ বলা হয়নি। তারপর শোকরের ব্যাখ্যা আসে কাজ দিয়ে। বাগাভী বলেন, এর মানে তাঁর আনুগত্যে আমল করো। ইবন কাসীর বলেন, তাঁর তাওহীদ আঁকড়ে ধরে আর তাঁর ইবাদত করে শোকর করো। ৩৪:১৩ আয়াতে দাউদ (আঃ)-এর পরিবারকেও বলা হয়েছিল শোকরের সঙ্গে কাজ করতে। এখানে পড়া কোনো তাফসীর খাওয়া ও শোকর নিয়ে কোনো হাদীস এ আয়াতের সঙ্গে জোড়েনি। সাধারণ এক হাদীস আছে মুসলিমে (২৭৩৪), আনাস (রাঃ) থেকে: খাবার ও পানীয়ের জন্য যে বান্দা আল্লাহর প্রশংসা করে, তিনি তার উপর সন্তুষ্ট হন। তা আছে ৩৬:৩৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Soil, Air and Safety",
          "bn": "মাটি, বাতাস আর নিরাপত্তা"
        },
        "p": [
          {
            "en": "Baldatun tayyibah: a good land. At-Tabari says the statement before it ends at 'be grateful to Him', and a new sentence opens here. What made it good? Not salt marsh, he says, and he recalls Ibn Zayd's report of a town free of pests. Al-Qurtubi offers its plentiful fruit first, then the same two. As-Sa'di names fine air, little that was unwholesome, and easy provision; al-Muyassar, generous soil and good air. Mujahid, in al-Qurtubi, says it was San'a. The praise falls on the place, and thanks for a place includes caring for it.",
            "bn": "বালদাতুন তাইয়িবাহ: ভালো এক দেশ। তাবারী বলেন, আগের কথা শেষ হয়েছে 'তাঁর শোকর করো' পর্যন্ত, এখান থেকে নতুন কথা শুরু। দেশটা ভালো কীসে? তিনি বলেন, তা লোনা জলাভূমি ছিল না, আর মনে করিয়ে দেন ইবন যায়দের বর্ণনা, পোকামাকড়হীন এক জনপদের কথা। কুরতুবী আগে বলেন ফলের প্রাচুর্য, তারপর ওই দুটি কথাও। সা'দী বলেন চমৎকার বাতাস, অস্বাস্থ্যকর কিছু কম, আর সহজ রিযক। মুয়াসসার বলে উর্বর মাটি আর ভালো বাতাস। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, এটি সান'আ। প্রশংসাটা জায়গার, আর জায়গার শোকরের মধ্যে তার যত্ন নেওয়াও পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Mention Forgiveness Here?",
          "bn": "এখানে ক্ষমার কথা কেন?"
        },
        "p": [
          {
            "en": "Wa rabbun ghafur: and a forgiving Lord. No sin has been named, yet forgiveness is offered. At-Tabari reads: a Lord who forgives your sins, if you obey Him. Muqatil, in al-Baghawi, ties it to thanks: if you thank Him for what He provided, He forgives sins. Ibn Kathir: He forgives you if you continue upon tawhid. As-Sa'di counts it as a further blessing of theirs, a promise that if they were grateful He would forgive them and have mercy on them. A grateful people, then, is not imagined as a people without faults.",
            "bn": "ওয়া রব্বুন গাফূর: আর ক্ষমাশীল এক রব। কোনো গুনাহের কথা বলা হয়নি, তবু ক্ষমার কথা এসে গেছে। তাবারী পড়েন: এমন রব, যিনি তোমাদের গুনাহ মাফ করবেন, যদি তাঁর আনুগত্য করো। বাগাভীর বর্ণনায় মুকাতিল একে বাঁধেন শোকরের সঙ্গে: তাঁর দেওয়া রিযকের শোকর করলে তিনি গুনাহ মাফ করেন। ইবন কাসীর বলেন, তাওহীদের উপর অটল থাকলে তিনি ক্ষমা করবেন। সা'দী একে তাদের আরেকটি নিয়ামত হিসেবে গোনেন। এ এক ওয়াদা: শোকর করলে তিনি মাফ করবেন, রহম করবেন। কৃতজ্ঞ জাতি মানে তাই নিষ্পাপ জাতি নয়।"
          },
          {
            "en": "Al-Qurtubi looks at the pair. The One who favours you with this land, he says, is a Lord who covers your sins; He joined for them the forgiveness of their sins and the goodness of their land, and He did not join these for all His creation. He then relays two further views, each with 'it is said'. One takes the mention of forgiveness as a hint that provision may have something unlawful in it. The other takes the favour to be His sparing them, for a time, the punishment that uproots a people for denying earlier prophets.",
            "bn": "কুরতুবী তাকান জোড়াটার দিকে। তিনি বলেন, যিনি তোমাদের এই দেশ দিয়ে অনুগ্রহ করেছেন, তিনি এমন রব যিনি তোমাদের গুনাহ ঢেকে দেন। তাদের জন্য তিনি গুনাহের মাফ আর দেশের সৌন্দর্য একসঙ্গে দিয়েছিলেন, সব সৃষ্টির জন্য এ দুটো এভাবে একত্র করেননি। তারপর তিনি 'বলা হয়' বলে আরও দুটি মত আনেন। এক মতে ক্ষমার কথাটা একটা ইশারা, রিযকের মধ্যে হারাম কিছু মিশে থাকতে পারে। আরেক মতে অনুগ্রহটা হলো, আগের নবীদের মিথ্যাবাদী বলার পরও সমূলে ধ্বংস করার শাস্তি থেকে তিনি কিছুকাল তাদের রেহাই দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Gardens Still Stand",
          "bn": "বাগান যখন এখনো দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The next verse begins with their turning away (34:16). It is worth staying in this one a little longer. For the length of twenty words everything is still in place: water, shade, fruit, a command that asks for nothing cruel, a Lord ready to forgive. Many of our own days are like that. So name one thing on your right and one on your left today, and say whose provision it is. Do one act of obedience as thanks for it. And ask forgiveness now, in the good season, without waiting for a loss to teach you how.",
            "bn": "পরের আয়াত শুরু হয় তাদের মুখ ফেরানো দিয়ে (৩৪:১৬)। তার আগে এ আয়াতে আরেকটু থামা ভালো। এই বিশ শব্দ জুড়ে সবকিছু এখনো ঠিকঠাক। পানি আছে, ছায়া আছে, ফল আছে, আছে এমন এক আদেশ যাতে কোনো কষ্ট চাপানো নেই, আর ক্ষমা করতে প্রস্তুত এক রব। আমাদের অনেক দিনও এমনই কাটে। আজ তাই নিজের ডানের একটা আর বামের একটা জিনিসের নাম নিন, আর বলুন এ কার রিযক। তার শোকরে একটা আনুগত্যের কাজ করুন। আর মাফ চান এখনই, এই সুদিনে। হারিয়ে শেখার জন্য বসে থাকবেন না।"
          }
        ]
      }
    ]
  },
  "34:16": {
    "sections": [
      {
        "h": {
          "en": "One Word: They Turned Away",
          "bn": "এক শব্দে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Fa-a'radu: so they turned away. The verse opens on a single verb, and the fa ties it to the verse before, where Saba' were shown two gardens on the right and the left and told to eat from their Lord's provision and be grateful to Him (34:15). Their reply is not given in words but as a turning of the face. At-Tabari glosses it as turning from obedience to their Lord and refusing to follow what their messengers called them to. The Muyassar names both halves: they turned from Allah's command and from thanking Him, and they denied the messengers.",
            "bn": "ফাআ'রাদূ: তারা মুখ ফিরিয়ে নিল। আয়াত শুরু হয় একটিমাত্র ক্রিয়া দিয়ে, আর শুরুর 'ফা' অক্ষরটি একে বেঁধে দেয় ঠিক আগের আয়াতের সঙ্গে। সেখানে সাবাকে ডানে-বামে দুই বাগান দেখানো হয়েছিল, আর বলা হয়েছিল রবের রিযক খাও, তাঁর শোকর আদায় করো (৩৪:১৫)। সেই ডাকের জবাব তারা মুখে দেয়নি, দিয়েছে মুখ ঘুরিয়ে। তাবারী এর ব্যাখ্যা দেন এভাবে: তারা রবের আনুগত্য থেকে সরে গেল, আর রাসূলগণ যেদিকে ডেকেছিলেন সেদিকে যেতে অস্বীকার করল। মুয়াসসার দুটো দিকই উল্লেখ করে: তারা আল্লাহর আদেশ আর তাঁর শোকর থেকে মুখ ফেরাল, আর রাসূলদের মিথ্যা বলল।"
          },
          {
            "en": "Ibn Kathir says what they turned from and what they turned to: away from Allah's oneness, His worship and thanks for what He had given them, and towards worship of the sun, and he cites the hoopoe's report in 27:22 to 27:24 as the witness. Al-Qurtubi adds that the turning came after they had been Muslims. As-Sa'di reads it as weariness with blessing: they turned from the Giver, grew insolent with the gift and tired of it, until they asked that their journeys be lengthened, the request the passage records in 34:19.",
            "bn": "ইবন কাসীর বলেন তারা কী ছেড়ে কোন দিকে গেল। তারা আল্লাহর তাওহীদ, তাঁর ইবাদত আর দেওয়া নিয়ামতের শোকর ছেড়ে সূর্যপূজার দিকে ঝুঁকেছিল। সাক্ষী হিসেবে তিনি ২৭:২২ থেকে ২৭:২৪ আয়াতে হুদহুদের খবরটি উদ্ধৃত করেন। কুরতুবী যোগ করেন, এই মুখ ফেরানো ঘটেছিল তারা মুসলিম থাকার পরে। সা'দী একে দেখেন নিয়ামতের প্রতি বিরক্তি হিসেবে। যিনি দিয়েছেন তাঁর থেকে তারা মুখ ফেরাল, নিয়ামত পেয়ে অহংকারী হলো, তাতে ক্লান্ত হয়ে পড়ল। শেষে চেয়ে বসল তাদের সফরের দূরত্ব যেন বাড়িয়ে দেওয়া হয়, যে আবদারের কথা ৩৪:১৯ আয়াতে আছে।"
          },
          {
            "en": "How many prophets came to them is a matter of report, and the reports differ. Al-Qurtubi gives thirteen prophets from as-Suddi and Wahb ibn Munabbih together; at-Tabari has thirteen from Wahb through Ibn Ishaq; Ibn Kathir has as-Suddi saying twelve thousand and closes with: and Allah knows best. Al-Baghawi carries Wahb's account of their answer: they knew of no favour Allah had done them, so let their Lord withhold these blessings if He could. The verse itself is spare. It records the turning and moves straight to what it brought.",
            "bn": "তাদের কাছে কতজন নবী এসেছিলেন, তা বর্ণনার বিষয়, আর বর্ণনাগুলো এক নয়। কুরতুবী সুদ্দী ও ওয়াহব ইবন মুনাব্বিহ দুজনের সূত্রে তেরোজন নবীর কথা বলেন। তাবারী ইবন ইসহাকের মাধ্যমে ওয়াহব থেকে তেরোজনই আনেন। ইবন কাসীরের বর্ণনায় সুদ্দী বলেছেন ১২ হাজার, আর ইবন কাসীর শেষ করেন 'আল্লাহই ভালো জানেন' বলে। বাগাভী ওয়াহবের সূত্রে তাদের জবাবটিও আনেন: আল্লাহর কোনো অনুগ্রহ তারা নিজেদের উপর দেখে না, তাদের রব পারলে এসব নিয়ামত আটকে দিক। আয়াতটি নিজে কিন্তু সংক্ষিপ্ত। মুখ ফেরানোর কথা বলেই সে সোজা চলে যায় তার পরিণতিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Meanings of al-'Arim",
          "bn": "আল-আরিমের চার অর্থ"
        },
        "p": [
          {
            "en": "Then: so We sent upon them sayl al-'arim, the flood of al-'Arim. The commentators give the word several senses, each with a name behind it. The first is the dam. At-Tabari, in his own voice, says al-'arim is the musannat, the embankment that holds back water, its singular 'arima, and he cites the poet al-A'sha, who says that al-'arim effaced Ma'rib. He relays from al-Mughira ibn Hakim that the word means the musannat in the speech of Himyar, and from Abu Maysara that it does so in the dialect of Yemen. Al-Qurtubi reports the dam from Ibn Abbas.",
            "bn": "তারপর: আমি তাদের উপর পাঠালাম সাইলুল আরিম, আরিমের বন্যা। তাফসীরকারেরা শব্দটির কয়েকটি অর্থ দেন, আর প্রতিটি অর্থের পেছনে কারও না কারও নাম আছে। প্রথম অর্থ বাঁধ। তাবারী নিজের ভাষ্যে বলেন, আরিম হলো মুসান্নাত, অর্থাৎ যে বাঁধ পানি আটকে রাখে। এর একবচন আরিমা। প্রমাণ হিসেবে তিনি কবি আ'শার পঙক্তি আনেন, যেখানে বলা হয়েছে আরিম মা'রিবকে মুছে দিয়েছে। মুগীরা ইবন হাকীম থেকে তিনি বর্ণনা করেন, হিমইয়ারের ভাষায় এর অর্থ মুসান্নাত। আবু মাইসারা বলেছেন, ইয়ামানের বুলিতে এর অর্থ তা-ই। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বাঁধ অর্থটি বর্ণনা করেন।"
          },
          {
            "en": "The second is the valley. At-Tabari reports that Ibn Abbas called it a valley in Yemen, and that Qatada and ad-Dahhak described a valley into which the streams of many wadis gathered; al-Qurtubi gives 'Ata' for al-'Arim as the valley's name. The third makes the word an attribute rather than a name. Mujahid said: severe, and Ibn Abbas, by another chain, said the same; at-Tabari files this under those who held that al-'arim describes the embankment rather than naming it. Al-Qurtubi adds from Ibn Abbas that it was heavy rain, and from Mujahid that it was red water Allah sent into the dam, which split it.",
            "bn": "দ্বিতীয় অর্থ উপত্যকা। তাবারী বর্ণনা করেন, ইবন আব্বাস (রাঃ) একে ইয়ামানের এক উপত্যকা বলেছেন। কাতাদা ও দাহহাক বলেছেন এমন এক উপত্যকার কথা, যেখানে নানা দিকের নালা এসে মিশত। কুরতুবী আতা থেকে আনেন, আরিম ওই উপত্যকারই নাম। তৃতীয় অর্থে শব্দটি নাম নয়, বিশেষণ। মুজাহিদ বলেছেন: প্রচণ্ড। অন্য এক সূত্রে ইবন আব্বাস (রাঃ)-ও তা-ই বলেছেন। তাবারী এ কথাকে রাখেন তাদের মতের মধ্যে, যারা বলেন আরিম বাঁধের নাম নয়, বাঁধের গুণ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও আনেন, এটি ছিল মুষলধারে বৃষ্টি। আর মুজাহিদ থেকে আনেন, এ ছিল লাল পানি, যা আল্লাহ বাঁধের ভেতর পাঠালেন আর তা বাঁধ চিরে ফেলল।"
          },
          {
            "en": "The fourth is the rat. Al-Qurtubi reports az-Zajjaj saying that al-'Arim was the name of the rat that bored through the dam, the one called al-khuld, and that Qatada said so too; the flood was named after its cause. He adds that Ibn al-A'rabi counted it among the names of the mouse. Ibn Kathir lists the waters, the valley, the rat and abundant water, each introduced with 'it is said'. Al-Qurtubi and al-Baghawi trace the word to 'arama, fierceness and force, so that a man called 'arim is a hard one. Ma'arif al-Qur'an judges the dam the sense most in keeping with the context.",
            "bn": "চতুর্থ অর্থ ইঁদুর। কুরতুবী যাজ্জাজের কথা আনেন: আরিম সেই ইঁদুরের নাম, যে বাঁধ ফুটো করেছিল, যাকে খুলদ বলা হয়। কাতাদাও এ কথা বলেছেন। বন্যাকে তার কারণের নামেই ডাকা হয়েছে। কুরতুবী আরও জানান, ইবনুল আরাবী আরিমকে ইঁদুরের নামগুলোর একটি বলে গণ্য করেছেন। ইবন কাসীর 'বলা হয়' দিয়ে চারটি মত সাজান: পানি, উপত্যকা, ইঁদুর আর প্রচুর পানি। কুরতুবী ও বাগাভী শব্দটির মূল খুঁজে পান 'আরামা'য়, যার অর্থ উগ্রতা ও শক্তি। তাই কঠোর মানুষকে বলা হয় আরিম। মাআরিফুল কুরআনের বিচারে প্রসঙ্গের সঙ্গে সবচেয়ে মানানসই অর্থ বাঁধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Gates One Above Another",
          "bn": "একটির উপর আরেকটি দরজা"
        },
        "p": [
          {
            "en": "The reports that describe the dam come from early narrators, and the commentators present them as reports. At-Tabari carries one from al-Mughira ibn Hakim: when Bilqis came to rule, her people were fighting over the water of their valley, so she had the valley closed with al-'arim between the two mountains. She gave it gates one above another, and below it a great pool with twelve outlets, one for each of their channels, and shared the water out among them. Qatada, in at-Tabari, says only that they closed the gap between the mountains with pitch and stone and set gates in it.",
            "bn": "বাঁধের বিবরণ যেসব বর্ণনায় আছে, সেগুলো প্রথম যুগের বর্ণনাকারীদের কথা, আর তাফসীরকারেরাও এগুলোকে বর্ণনা হিসেবেই পেশ করেন। তাবারী মুগীরা ইবন হাকীম থেকে একটি বর্ণনা আনেন। বিলকীস যখন রাজত্বে বসলেন, তাঁর লোকেরা উপত্যকার পানি নিয়ে লড়াই করছিল। তাই তিনি দুই পাহাড়ের মাঝখানে আরিম দিয়ে উপত্যকাটি বন্ধ করিয়ে দিলেন। তাতে একটির উপর আরেকটি দরজা বসালেন। নিচে বানালেন বিশাল এক জলাধার, তাদের নালার সংখ্যা অনুযায়ী তাতে বারোটি মুখ। এভাবে পানি তাদের মধ্যে ভাগ করে দিতেন। তাবারীর বর্ণনায় কাতাদা শুধু এটুকু বলেন: তারা আলকাতরা আর পাথর দিয়ে দুই পাহাড়ের ফাঁক বন্ধ করে তাতে দরজা বসিয়েছিল।"
          },
          {
            "en": "Al-Baghawi names Bilqis as the builder on the authority of Ibn Abbas, Wahb and others, and describes three gates: they drew water from the highest, then the second, then the lowest, and it lasted until the next year's water returned. Al-Qurtubi has the three gates from Qatada, and brings the attribution to Bilqis with 'it is narrated'. Ibn Kathir, in the abridged English, speaks only of their ancient kings. The verse names none of this. It says that a flood was sent, and leaves the stones, the gates and the builder to those who reported them.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ), ওয়াহব ও অন্যদের সূত্রে বিলকীসকেই নির্মাতা বলেন, আর তিনটি দরজার বিবরণ দেন। লোকেরা প্রথমে সবচেয়ে উঁচু দরজা থেকে পানি নিত, তারপর দ্বিতীয়টি থেকে, তারপর সবচেয়ে নিচেরটি থেকে। পরের বছর নতুন পানি আসা পর্যন্ত তা ফুরাত না। কুরতুবী তিন দরজার কথা আনেন কাতাদা থেকে, আর বিলকীসের নির্মাণের কথা আনেন 'বর্ণিত আছে' বলে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে শুধু তাদের প্রাচীন রাজাদের কথা আছে। আয়াত এর কোনোটিই উল্লেখ করে না। সে শুধু বলে বন্যা পাঠানো হয়েছিল। পাথর, দরজা আর নির্মাতার বিবরণ সে ছেড়ে দেয় বর্ণনাকারীদের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cats at Every Crack",
          "bn": "প্রতিটি ফাটলে বিড়াল"
        },
        "p": [
          {
            "en": "How the dam failed is also reported. At-Tabari, al-Qurtubi and al-Baghawi carry Wahb ibn Munabbih's account with his framing: the people claimed to find in their lore and soothsaying that a mouse would ruin their dam, so they tied a cat beside every gap between two stones. When the time came, a red mouse, as they relate, fought one cat until it drew back, slipped into the gap and burrowed until the dam was weakened, while they knew nothing. Qatada, in at-Tabari, calls it a rat named al-khuld that bored the dam from beneath. In the texts fetched, none of it reaches the Prophet ﷺ.",
            "bn": "বাঁধ কীভাবে ভাঙল, সেটাও বর্ণনার বিষয়। তাবারী, কুরতুবী ও বাগাভী তিনজনই ওয়াহব ইবন মুনাব্বিহের বর্ণনা আনেন, আর তাঁর কথার কাঠামোও রেখে দেন। লোকেরা দাবি করত, তাদের বিদ্যা আর গণকদের কথায় তারা পেয়েছে যে একটা ইঁদুর তাদের বাঁধ ধ্বংস করবে। তাই দুই পাথরের মাঝের প্রতিটি ফাঁকের পাশে তারা একটা করে বিড়াল বেঁধে রাখল। সময় এলে, তারা যেমন বর্ণনা করে, এক লাল ইঁদুর একটা বিড়ালের সঙ্গে লড়ে তাকে পিছু হটিয়ে দিল। তারপর ফাঁকে ঢুকে খুঁড়তে খুঁড়তে বাঁধ দুর্বল করে ফেলল, অথচ তারা কিছুই টের পেল না। তাবারীর বর্ণনায় কাতাদা বলেন, খুলদ নামের এক ইঁদুর নিচ থেকে বাঁধ ফুটো করেছিল। সংগৃহীত তাফসীরগুলোর কোথাও এসব খুঁটিনাটি নবী ﷺ পর্যন্ত পৌঁছায় না।"
          },
          {
            "en": "At-Tabari then records a difference over what the breach did. One group, Wahb, Qatada and ad-Dahhak among them, say the water burst out over the gardens and drowned them. In a report from Ibn Abbas, a creature of the earth bored a hole and the water ran off to a place other than the one they used, so the gardens dried. At-Tabari prefers the first as closer to the outward wording: sending the flood upon them means making it flow over them or their land, not turning it away. Ibn Kathir's account holds both: the water swept the valley, then drained from the slopes, and the trees withered.",
            "bn": "এরপর তাবারী একটি মতভেদ লিপিবদ্ধ করেন: ফাটলটা আসলে কী ঘটিয়েছিল? ওয়াহব, কাতাদা, দাহহাকসহ একদল বলেন, পানি উপচে বাগানের উপর পড়ে সব ডুবিয়ে দিয়েছিল। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় আছে, মাটির এক প্রাণী বাঁধে ফুটো করেছিল, ফলে পানি তাদের কাজে লাগার জায়গা ছেড়ে অন্য দিকে বয়ে গেল, আর বাগান শুকিয়ে গেল। তাবারী প্রথম মতটিকে আয়াতের বাহ্যিক শব্দের বেশি কাছের বলে পছন্দ করেন। তাদের উপর বন্যা পাঠানোর মানে পানি তাদের বা তাদের জমির উপর বইয়ে দেওয়া, তাদের থেকে সরিয়ে নেওয়া নয়। ইবন কাসীরের বর্ণনায় দুটোই আছে: পানি উপত্যকা ভাসিয়ে নিল, তারপর ঢাল থেকে সরে গেল, আর সেখানকার গাছ শুকিয়ে মরল।"
          }
        ]
      },
      {
        "h": {
          "en": "Arak, Tamarisk and Wild Lote",
          "bn": "আরাক, ঝাউ আর বুনো কুল"
        },
        "p": [
          {
            "en": "Then the exchange: and We replaced their two gardens with two gardens dhawatay ukulin khamt, bearing the fruit of khamt. Most of the named authorities make khamt the arak tree. At-Tabari reports it from Ibn Abbas, al-Hasan, Mujahid, Qatada, ad-Dahhak and Ibn Zayd, and Qatada adds that its fruit is called barir; al-Baghawi calls this the view of most commentators. Others define it by taste. Az-Zajjaj and al-Mubarrad, in al-Baghawi, call khamt any plant so bitter it cannot be eaten; Abu 'Ubayda, in al-Qurtubi, any thorny tree with bitterness in it. The Muyassar says simply: bitter fruit, foul to the taste.",
            "bn": "তারপর বদলের কথা: আমি তাদের দুই বাগানের বদলে দিলাম এমন দুই বাগান, যাতে আছে 'উকুলিন খামত', খামতের ফল। নাম উল্লেখ করা অধিকাংশ আলেমের মতে খামত হলো আরাক গাছ। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ), হাসান, মুজাহিদ, কাতাদা, দাহহাক ও ইবন যায়দ থেকে। কাতাদা যোগ করেন, এর ফলকে বলা হয় বারীর। বাগাভী একে অধিকাংশ তাফসীরকারের মত বলেন। কেউ কেউ আবার সংজ্ঞা দেন স্বাদ দিয়ে। বাগাভীর বর্ণনায় যাজ্জাজ ও মুবাররাদ বলেন, যে উদ্ভিদ এত তেতো যে খাওয়া যায় না, তাই খামত। কুরতুবীর বর্ণনায় আবু উবাইদা বলেন, তেতো স্বাদের যেকোনো কাঁটাওয়ালা গাছ। মুয়াসসার সোজা বলে দেয়: তেতো ফল, খেতে বিস্বাদ।"
          },
          {
            "en": "Athl is tamarisk, as Ibn Abbas said in at-Tabari, or a tree like tamarisk but larger, or, it was said, samur; the Muyassar adds that it bears no fruit. Then wa-shay'in min sidrin qalil: and something of a little lote. Al-Qurtubi relays from al-Azhari that lote is of two kinds: a useless wild one with inedible fruit, and one by water that bears nabq. Al-Baghawi says the lote here was the wild kind. Ibn Kathir explains the 'little': lote was the best of the replacement trees, so only a little of it was left. Al-Qurtubi allows that 'little' may cover the whole list.",
            "bn": "'আসল' শব্দের অর্থ ঝাউগাছ, তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) এমনই বলেছেন। কারও মতে ঝাউয়ের মতো তবে তার চেয়ে বড় এক গাছ, আবার কারও মতে সামুর গাছ। মুয়াসসার যোগ করে, এতে কোনো ফল ধরে না। তারপর 'ওয়া শাইয়িম মিন সিদরিন কালীল': আর অল্প কিছু কুলগাছ। কুরতুবী আযহারী থেকে আনেন, কুলগাছ দুই রকম। একটা বুনো, কোনো কাজে আসে না, ফলও খাওয়া যায় না। আরেকটা জন্মায় পানির ধারে, তার ফলকে বলে নাবক। বাগাভী বলেন, এখানকার কুলগাছ ছিল বুনো জাতের। 'অল্প' শব্দের ব্যাখ্যা দেন ইবন কাসীর: বদলে পাওয়া গাছগুলোর মধ্যে কুলই ছিল সবচেয়ে ভালো, তাই তা রইল অল্পই। কুরতুবী সম্ভাবনা রাখেন যে 'অল্প' কথাটা গোটা তালিকার উপরই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens Only by Contrast",
          "bn": "নামে বাগান, কাজে নয়"
        },
        "p": [
          {
            "en": "Why call these thickets gardens at all? Al-Qurtubi relays al-Qushayri: the trees of the open country are not called a jannah, a garden or orchard, but because the second stands opposite the first, the word is used of it, as in the verse, and the recompense of an evil is an evil like it (42:40). The second pair exists only as the shadow of the first. Qatada, in at-Tabari and al-Qurtubi, put the reversal in one line: the people's trees were among the best of trees, and Allah made them among the worst, because of their deeds.",
            "bn": "এই ঝোপঝাড়কে বাগান বলা হলো কেন? কুরতুবী কুশাইরীর কথা আনেন। মরু-প্রান্তরের গাছপালাকে জান্নাত বা বাগান বলা হয় না। কিন্তু দ্বিতীয়টি প্রথমটির মুখোমুখি দাঁড়িয়েছে বলেই তার বেলায় একই শব্দ এসেছে। যেমন অন্য আয়াতে আছে, মন্দের প্রতিফল তারই মতো মন্দ (৪২:৪০)। দ্বিতীয় জোড়া বাগান তাই কেবল প্রথম জোড়ার ছায়া। কাতাদা, যাঁর কথা তাবারী ও কুরতুবী দুজনেই এনেছেন, উল্টে যাওয়াটা এক বাক্যে বলে দেন: লোকদের গাছ ছিল সেরা গাছের মধ্যে, আর তাদের আমলের কারণে আল্লাহ সেগুলোকে বানিয়ে দিলেন নিকৃষ্ট গাছ।"
          },
          {
            "en": "As-Sa'di sees a closer fit still. Allah, he writes, punished them through the very blessing that had made them overstep, and wiped it out over them; the ukul left to them was a little food that did them no good. He ends: this is of the same kind as their deed. Ma'arif al-Qur'an makes the same point about the dam: the flood is tied to al-'arim because the thing that had been their security and prosperity was turned into their calamity. The next verse then names the reason plainly: that was how We repaid them, because they disbelieved (34:17).",
            "bn": "সা'দী আরও নিবিড় একটা মিল দেখেন। তিনি লেখেন, যে নিয়ামত তাদের সীমালঙ্ঘনে ঠেলে দিয়েছিল, আল্লাহ সেই নিয়ামতের মধ্য দিয়েই তাদের শাস্তি দিলেন, আর তা তাদের উপর থেকে মুছে দিলেন। তাদের জন্য যে ফল বাকি রইল, তা সামান্য খাবার, কোনো কাজে আসে না। তাঁর শেষ কথা: এ তাদের কাজেরই জাতের প্রতিফল। মাআরিফুল কুরআন বাঁধ নিয়েও একই কথা বলে। বন্যাকে আরিমের নামে ডাকা হয়েছে, কারণ যে জিনিস ছিল তাদের নিরাপত্তা আর সমৃদ্ধির উৎস, তাকেই তাদের বিপদে পরিণত করা হলো। পরের আয়াত কারণটা সোজাসুজি বলে দেয়: তাদের কুফরির কারণে আমি তাদের এই প্রতিফল দিলাম (৩৪:১৭)।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Saba' Was",
          "bn": "সাবা কে ছিলেন"
        },
        "p": [
          {
            "en": "No tafsir read here for this verse attaches a sound hadith to the flood or the trees. The one prophetic narration Ibn Kathir brings concerns who Saba' was, and belongs to the passage, not to this verse. At-Tirmidhi records it (3222) from Farwah ibn Musayk al-Muradi (RA) and grades it hasan gharib. It is therefore only mentioned here. Its topic is the man after whom the people were named and the tribes that came from him; its wording is left out, and nothing in this section rests on it.",
            "bn": "এ আয়াতের জন্য এখানে পড়া কোনো তাফসীর বন্যা বা গাছপালার প্রসঙ্গে কোনো সহীহ হাদীস আনেনি। ইবন কাসীর নবী ﷺ-এর যে একটি বর্ণনা আনেন, তা সাবা কে ছিলেন সে সম্পর্কে। তাই এটি গোটা অংশের সঙ্গে যুক্ত, বিশেষভাবে এ আয়াতের সঙ্গে নয়। তিরমিযী (৩২২২) ফারওয়া ইবন মুসাইক আল-মুরাদী (রাঃ) থেকে তা বর্ণনা করেছেন আর হাসান গরীব বলেছেন। তাই এখানে শুধু উল্লেখ রইল। বিষয় হলো সেই মানুষটি, যাঁর নামে জাতির নাম, আর তাঁর থেকে আসা গোত্রগুলো। এর ভাষা আনা হলো না, এ অংশের কোনো কথাও এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "For the name itself Ibn Kathir turns to the genealogists, Muhammad ibn Ishaq among them. In their account Saba' was 'Abd Shams ibn Yashjub ibn Ya'rub ibn Qahtan. That is the word of scholars of descent, not a saying of the Prophet ﷺ. Ibn Kathir then follows the people past the flood. When the dam gave way and they were scattered through the land, some of them settled in Yathrib and a group in Syria. On 34:19 he adds that the Arabs came to say of any people broken up that they were scattered like Saba'.",
            "bn": "নামটির ব্যাপারে ইবন কাসীর যান বংশবিদদের কাছে, তাঁদের মধ্যে আছেন মুহাম্মাদ ইবন ইসহাক। তাঁদের বিবরণে সাবা হলেন আবদু শামস ইবন ইয়াশজুব ইবন ইয়া'রুব ইবন কাহতান। এটি বংশবিদদের কথা, নবী ﷺ-এর বাণী নয়। এরপর ইবন কাসীর বন্যার পরে সেই মানুষদের পিছু নেন। বাঁধ ভেঙে তারা যখন দেশে দেশে ছড়িয়ে পড়ল, তাদের কেউ কেউ বসতি গড়ল ইয়াসরিবে, আর একদল সিরিয়ায়। ৩৪:১৯ আয়াতের আলোচনায় তিনি আরও বলেন, কোনো জাতি ছিন্নভিন্ন হয়ে গেলে আরবরা বলত, তারা সাবার মতো ছড়িয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saba's Heirs Are Not Accused",
          "bn": "সাবার বংশধরেরা অভিযুক্ত নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one people, in one land, in an age long past, who were given gardens and told to give thanks, and who turned away. It licenses nothing against any living person or community. It is no verdict on anyone living in that land today, and no warrant to call any tribe or nation cursed. The commentators point the other way. Ibn Kathir records that the Ansar of Madinah, both Aws and Khazraj, were from Ghassan, of the Arabs of Saba' who settled in Yathrib after the dispersal; al-Qurtubi mentions the same view with 'it is said'.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে, যা সে বর্ণনা করে। বহু আগের এক যুগে, এক দেশে, এক জাতি, যাদের বাগান দেওয়া হয়েছিল, শোকর করতে বলা হয়েছিল, আর তারা মুখ ফিরিয়ে নিয়েছিল। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ যারা ওই দেশে বাস করে, তাদের উপর এ কোনো রায় নয়। কোনো গোত্র বা জাতিকে অভিশপ্ত বলার সনদও নয়। তাফসীরকারেরা বরং উল্টো দিকেই ইঙ্গিত করেন। ইবন কাসীর লেখেন, মদীনার আনসার, আওস ও খাযরাজ দুই গোত্রই, ছিলেন গাসসানের লোক, সাবার সেই আরবদের অংশ, যারা ছড়িয়ে পড়ার পর ইয়াসরিবে বসতি গড়েছিলেন। কুরতুবীও 'বলা হয়' বলে একই মত উল্লেখ করেন।"
          },
          {
            "en": "So among the descendants of the scattered were the very Helpers of the Prophet ﷺ. The story is addressed to the reader, not to anyone's lineage. The passage closes its account by saying that in this are signs for everyone patient and grateful (34:19), and the preceding verse had already set the measure: eat from your Lord's provision and be grateful to Him. The question the verse leaves is not who Saba' were, but what I do with the gardens on my own right and left, and whether my thanks reaches past the tongue into the way I use them.",
            "bn": "অর্থাৎ ছড়িয়ে পড়া সেই মানুষদের বংশধরদের মধ্যেই ছিলেন নবী ﷺ-এর আনসার, তাঁর সাহায্যকারীরা। কাহিনিটা পাঠকের উদ্দেশে, কোনো জাতির বংশপরিচয়ের বিরুদ্ধে নয়। এ অংশ তার বর্ণনা শেষ করে এই বলে যে, এতে প্রত্যেক ধৈর্যশীল ও কৃতজ্ঞ মানুষের জন্য নিদর্শন আছে (৩৪:১৯)। আর এর আগের আয়াতই মাপকাঠি ঠিক করে দিয়েছিল: রবের রিযক খাও, তাঁর শোকর আদায় করো। আয়াতটি যে প্রশ্ন রেখে যায় তা এই নয় যে সাবা কারা ছিল। প্রশ্নটা হলো, আমার নিজের ডানে-বামে যে বাগান, তা নিয়ে আমি কী করছি। আমার শোকর কি মুখ পেরিয়ে সেই বাগান ব্যবহারের ধরনেও পৌঁছায়?"
          }
        ]
      }
    ]
  },
  "34:17": {
    "sections": [
      {
        "h": {
          "en": "The Cause, Named Afterwards",
          "bn": "কারণটা বলা হলো পরে"
        },
        "p": [
          {
            "en": "Dhalika jazaynahum bima kafaru: that is how We repaid them, because they disbelieved. The reflection on 34:16 tells of the flood and the bitter gardens. This verse looks back at them and gives the cause. At-Tabari unfolds the pointing word: this which We did to these people of Saba', sending the flood upon them until their wealth perished and their gardens lay in ruins, was a requital from Us for their disbelief in Us and their denial of Our messengers.",
            "bn": "যালিকা জাযাইনাহুম বিমা কাফারূ: তাদের কুফরির কারণে আমি তাদের এই প্রতিফল দিলাম। বন্যা আর তেতো ফলের বাগানের কথা আছে ৩৪:১৬ আয়াতের আলোচনায়। এ আয়াত সেদিকে ফিরে তাকায় আর কারণটা জানিয়ে দেয়। 'এই' বলতে কী বোঝানো হলো, তাবারী তা খুলে বলেন: সাবার এই লোকদের সঙ্গে আমি যা করলাম, তাদের উপর বন্যা পাঠালাম, শেষে তাদের সম্পদ ধ্বংস হলো আর বাগান উজাড় হলো, এ সবই আমার পক্ষ থেকে প্রতিফল। তারা আমাকে অস্বীকার করেছে, আমার রাসূলদের মিথ্যাবাদী বলেছে।"
          },
          {
            "en": "The word order carries part of the sense. At-Tabari and al-Qurtubi both explain that dhalika, that, is the object of the verb, placed ahead of it: We repaid them that, for their disbelief. Al-Qurtubi takes the word to mean the exchange of the gardens, and so does the Muyassar, which calls it an exchange from good to bad. As-Sa'di sees a symmetry. They had exchanged fair thanks for ugly ingratitude, he writes, and so that blessing was exchanged for what the passage describes.",
            "bn": "বাক্যের গড়নও কিছু বলে। তাবারী ও কুরতুবী দুজনেই বোঝান, 'যালিকা' বা 'এই' শব্দটা আসলে ক্রিয়ার কর্ম, আগে এনে বসানো হয়েছে। সোজা করে বললে দাঁড়ায়: কুফরির কারণে আমি তাদের দিলাম এই প্রতিফল। কুরতুবীর কাছে 'এই' মানে বাগান বদলে যাওয়া। মুয়াসসারও তা-ই বলে, ভালো থেকে মন্দে বদলে যাওয়া। সা'দী এখানে একটা মিল খুঁজে পান। তিনি লেখেন, তারা সুন্দর শোকর বদলে নিয়েছিল কুৎসিত অকৃতজ্ঞতা দিয়ে, তাই তাদের সেই নিয়ামতও বদলে গেল আয়াতে বলা জিনিসগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ungrateful and Unbelieving at Once",
          "bn": "অকৃতজ্ঞতা আর অবিশ্বাস একসঙ্গে"
        },
        "p": [
          {
            "en": "What does kafaru say they did? Ma'arif al-Qur'an notes that kufr has two meanings, ungratefulness and denial of the true faith, and holds that both apply here because Saba' did both: they were ungrateful, and they rejected the prophets sent to them. The Muyassar joins the same two, their disbelief and their failure to thank Allah for His favours. In 34:15 they had been told to eat from their Lord's provision and be grateful to Him. They let go of thanks and faith together.",
            "bn": "'কাফারূ' শব্দটা তাদের কোন কাজের কথা বলে? মাআরিফুল কুরআন জানায়, কুফর শব্দের দুটি অর্থ: অকৃতজ্ঞতা, আর সত্য দ্বীনকে অস্বীকার করা। এখানে দুটিই খাটে, কারণ সাবা দুটিই করেছিল। তারা নিয়ামতের শোকর করেনি, আবার তাদের কাছে পাঠানো নবীদেরও ফিরিয়ে দিয়েছে। মুয়াসসারও দুটোকে পাশাপাশি রাখে: তাদের কুফরি, আর আল্লাহর নিয়ামতের শোকর না করা। ৩৪:১৫ আয়াতে তাদের বলা হয়েছিল রবের রিযক খেতে আর তাঁর শোকর আদায় করতে। শোকর আর ঈমান, দুটোই তারা একসঙ্গে ছেড়ে দিয়েছিল।"
          },
          {
            "en": "Ma'arif then stops at a difficulty. It has told of thirteen prophets sent to Saba', yet it has also placed the flood in the gap between 'Isa (AS) and Muhammad ﷺ, when, according to the majority of Muslim scholars, no prophet was sent. How can both stand? Its answer comes from Ruh al-Ma'ani. A flood during the gap does not mean that the prophets came during it too; they may have come earlier, while the people's defiance grew worse later, and then the punishment arrived. It ends with: Allah knows best. The count of thirteen is itself a matter of report, as the reflection on 34:16 shows.",
            "bn": "এরপর মাআরিফ একটা জটিলতার সামনে থামে। সে বলেছে, সাবার কাছে তেরোজন নবী পাঠানো হয়েছিল। আবার বলেছে, বন্যাটা হয়েছিল ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মাঝের বিরতির সময়ে। অথচ অধিকাংশ মুসলিম আলেমের মতে সে সময়ে কোনো নবী পাঠানো হয়নি। দুটো কথা একসঙ্গে টেকে কীভাবে? উত্তর সে নেয় রূহুল মাআনী থেকে। বন্যা ওই বিরতির সময়ে হয়েছে বলে নবীরাও তখনই এসেছিলেন, এমন কোনো কথা নেই। তাঁরা হয়তো আগেই এসেছিলেন, আর লোকদের অবাধ্যতা চরমে ওঠে পরে, তখনই আসে শাস্তি। শেষে সে বলে: আল্লাহই ভালো জানেন। তেরো সংখ্যাটাও বর্ণনার ব্যাপার, ৩৪:১৬ আয়াতের আলোচনায় তা দেখানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Kafur?",
          "bn": "কাফূর বলতে কে"
        },
        "p": [
          {
            "en": "The second half is a question: wa hal nujazi illa al-kafur, and do We repay any but the kafur? The commentators explain the word by what is being denied. At-Tabari, and Muqatil in al-Baghawi, say: the one ungrateful for Allah's favours. As-Sa'di says: whoever disbelieved in Allah and was insolent with the blessing. The Muyassar says: the denier who goes to extremes in disbelief. Ma'arif al-Qur'an explains the form: kafur is the emphatic of kafir, someone very ungrateful or an absolute disbeliever.",
            "bn": "আয়াতের দ্বিতীয় অংশ একটা প্রশ্ন: ওয়া হাল নুজাযী ইল্লাল কাফূর, কাফূর ছাড়া আর কাকে আমি এমন প্রতিফল দিই? কী অস্বীকার করা হচ্ছে, তা দিয়েই তাফসীরকারেরা শব্দটা বোঝান। তাবারী বলেন, আল্লাহর নিয়ামতের প্রতি যে অকৃতজ্ঞ। বাগাভীর উদ্ধৃতিতে মুকাতিলও একই কথা বলেন। সা'দী বলেন, যে আল্লাহকে অস্বীকার করেছে আর নিয়ামত পেয়ে উদ্ধত হয়েছে। মুয়াসসার বলে, যে অস্বীকারকারী কুফরিতে সীমা ছাড়িয়ে যায়। শব্দের গড়নটা বোঝায় মাআরিফুল কুরআন: কাফূর হলো কাফির শব্দের জোরালো রূপ, অর্থাৎ ভীষণ অকৃতজ্ঞ কিংবা পুরোপুরি অবিশ্বাসী।"
          },
          {
            "en": "Within the surah the word has an opposite. In 34:13 the family of Dawud (AS) are told to work in gratitude, and the verse adds that few of My servants are shakur, deeply grateful. In 34:19 the story of Saba' closes with signs for everyone patient and shakur. Kafur stands between the two, built on the same pattern. This is our own observation, not a commentator's. The house of Dawud and the people of Saba' were both given much; what differs is which word came to fit.",
            "bn": "এই সূরার ভেতরেই শব্দটার বিপরীত আছে। ৩৪:১৩ আয়াতে দাঊদ (আঃ)-এর পরিবারকে বলা হয়েছে শোকরের সঙ্গে কাজ করতে, তারপর জানানো হয়েছে, আমার বান্দাদের মধ্যে অল্পই শাকূর, অর্থাৎ গভীরভাবে কৃতজ্ঞ। ৩৪:১৯ আয়াতে সাবার কাহিনি শেষ হয় এই বলে যে, এতে নিদর্শন আছে প্রত্যেক ধৈর্যশীল ও শাকূর মানুষের জন্য। এ দুইয়ের মাঝখানে বসে আছে কাফূর, একই ছাঁচে গড়া শব্দ। কথাটা আমাদের নিজেদের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। দাঊদের পরিবার আর সাবার লোক, অনেক পেয়েছিল দুপক্ষই। তফাত শুধু এই যে কার গায়ে কোন শব্দটা বসল।"
          }
        ]
      },
      {
        "h": {
          "en": "We Repay, or Is Repaid",
          "bn": "প্রতিফল দিই, নাকি দেওয়া হয়"
        },
        "p": [
          {
            "en": "The verb is recited in two ways. Al-Qurtubi and al-Baghawi list Hamza, al-Kisa'i, Hafs and Ya'qub for nujazi with al-kafura: do We repay any but the ungrateful? The others recite yujaza with al-kafuru: is any but the ungrateful repaid? Abu 'Ubayd and Abu Hatim chose the first, because the words before it are We repaid them, not they were repaid. At-Tabari says both are well known among the reciters of the great cities and close in meaning, and whoever recites either is correct.",
            "bn": "ক্রিয়াটি দুভাবে পড়া হয়। কুরতুবী ও বাগাভীর তালিকায় হামযা, কিসাঈ, হাফস ও ইয়াকুব পড়েন 'নুজাযী', সঙ্গে 'আল-কাফূরা': অকৃতজ্ঞ ছাড়া আর কাকে আমি প্রতিফল দিই? বাকিরা পড়েন 'ইউজাযা', সঙ্গে 'আল-কাফূরু': অকৃতজ্ঞ ছাড়া আর কাকে প্রতিফল দেওয়া হয়? আবু উবাইদ ও আবু হাতিম প্রথমটি বেছে নেন। কারণ এর আগের কথাটা হলো 'আমি তাদের প্রতিফল দিলাম', 'তাদের প্রতিফল দেওয়া হলো' নয়। তাবারী বলেন, বড় শহরগুলোর কারীদের কাছে দুটি কিরাআতই সুপরিচিত, অর্থও কাছাকাছি। যে যেটাই পড়ুক, সে ঠিক পড়ে।"
          },
          {
            "en": "An-Nahhas, in al-Qurtubi, finds the matter wide and the meaning plain, and gives an example. If one person says that Allah created Adam (AS) from clay, and another says that Adam was created from clay, the meaning is one. What neither reading removes is a harder question, about who is repaid. The verse says: none but the ungrateful. Yet 4:123 says that whoever does a wrong will be repaid for it. How do the two fit together?",
            "bn": "কুরতুবীর উদ্ধৃতিতে নাহহাস বলেন, ব্যাপারটায় যথেষ্ট অবকাশ আছে, অর্থও পরিষ্কার। তিনি উদাহরণ দেন। একজন বলল, আল্লাহ আদম (আঃ)-কে মাটি থেকে সৃষ্টি করেছেন। আরেকজন বলল, আদমকে মাটি থেকে সৃষ্টি করা হয়েছে। অর্থ তো একই। তবে এর চেয়ে কঠিন একটা প্রশ্ন দুই কিরাআতের কোনোটাতেই মেটে না: প্রতিফল পায় কে? এ আয়াত বলছে, অকৃতজ্ঞ ছাড়া কেউ নয়। অথচ ৪:১২৩ বলছে, যে মন্দ কাজ করবে সে তার প্রতিফল পাবে। দুটো কথা মেলে কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi's Hardest Question Here",
          "bn": "কুরতুবীর চোখে সবচেয়ে কঠিন প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi says this verse holds a question, and no question in the surah is harder: why did Allah single out the kafur for repayment and not mention people who commit sins? Then he records what the scholars said. One group answered that this particular repayment, being uprooted and destroyed, comes only to those who disbelieved. Al-Baghawi words it the same way: is anyone repaid with the like of this but the kafur? Ma'arif, from Ruh al-Ma'ani, agrees: what is meant is not punishment in every sense, but a mass punishment like the one sent upon Saba'.",
            "bn": "কুরতুবী বলেন, এ আয়াতে এমন একটা প্রশ্ন আছে, গোটা সূরায় যার চেয়ে কঠিন প্রশ্ন আর নেই: আল্লাহ প্রতিফলের কথায় শুধু কাফূরকে আলাদা করলেন কেন, গুনাহগারদের কথা বললেন না কেন? তারপর তিনি আলেমদের জবাবগুলো তুলে ধরেন। একদল বলেন, বিশেষ এই প্রতিফল, অর্থাৎ সমূলে উপড়ে ফেলা আর ধ্বংস করা, শুধু তাদেরই জোটে যারা কুফরি করেছে। বাগাভীর কথাও একই: এমন প্রতিফল কাফূর ছাড়া আর কেউ কি পায়? রূহুল মাআনী থেকে মাআরিফও এতে একমত। এখানে সব ধরনের শাস্তির কথা বলা হয়নি, বলা হয়েছে সাবার উপর যেমন এসেছিল তেমন সামষ্টিক শাস্তির কথা।"
          },
          {
            "en": "Not everyone kept the verse to disbelievers. Qutrub, al-Qurtubi notes, said the opposite: he applied it to people of sin who are not disbelievers, and took it to mean whoever is ungrateful for blessings and commits major sins. At-Tabari, whose own answer comes next, also sets the people of major sins beside disbelief when he names who is repaid like for like. Their difference stands as they left it.",
            "bn": "তবে সবাই আয়াতটিকে কাফিরদের মধ্যে আটকে রাখেননি। কুরতুবী জানান, কুতরুবের মত এর উল্টো। তিনি আয়াতটি নিয়ে গেছেন সেই গুনাহগারদের দিকে, যারা কাফির নয়। তাঁর মতে এখানে বলা হচ্ছে সেই মানুষের কথা, যে নিয়ামতের প্রতি অকৃতজ্ঞ আর কবীরা গুনাহ করে। তাবারীর নিজের জবাব আসছে পরের অংশে। সেখানে সমান সমান প্রতিফল কারা পায়, তা বলতে গিয়ে তিনিও কুফরির পাশে কবীরা গুনাহকারীদের রাখেন। তাঁদের মতভেদ যেমন ছিল, এখানে তেমনই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Like for Like, or Generosity",
          "bn": "সমান সমান, নাকি অনুগ্রহ"
        },
        "p": [
          {
            "en": "Another answer rests on the verb itself. Mujahid, in at-Tabari, explains nujazi as We punish. Al-Baghawi notes the usage: yujazi is said of punishment, yajzi of reward. Al-Farra' says that the believer is yujza and not yujaza, rewarded for his deeds and not paid back for his evil ones. Al-Qurtubi gives the reason: Allah wipes away the believer's evil deeds, while the disbeliever is repaid for every evil he did. He also grants that the longer verb can stand figuratively for the shorter, and this verse itself uses the shorter, jazaynahum, of a punishment.",
            "bn": "আরেকটা জবাব দাঁড়িয়ে আছে ক্রিয়াটির উপরেই। তাবারীর বর্ণনায় মুজাহিদ 'নুজাযী' শব্দের অর্থ করেন: আমি শাস্তি দিই। বাগাভী ব্যবহারটা ধরিয়ে দেন: শাস্তির বেলায় বলা হয় 'ইউজাযী', সওয়াবের বেলায় 'ইয়াজযী'। ফাররা বলেন, মুমিনের বেলায় 'ইউজযা' হয়, 'ইউজাযা' নয়। মানে সে আমলের সওয়াব পায়, মন্দ কাজের পাল্টা শোধ তাকে দেওয়া হয় না। কারণটা বলেন কুরতুবী: আল্লাহ মুমিনের গুনাহ মুছে দেন, আর কাফির তার প্রতিটি মন্দ কাজের প্রতিফল পায়। তিনি এ-ও মানেন যে রূপক অর্থে লম্বা ক্রিয়াটি ছোটটির জায়গায় বসতে পারে। আর এই আয়াত নিজেই শাস্তির বেলায় ছোট ক্রিয়াটি এনেছে: জাযাইনাহুম।"
          },
          {
            "en": "At-Tabari raises the objection himself. Does Allah not reward the people of faith for their righteous deeds? Then how can repayment belong to the kafur alone? He answers that repayment here means mukafa'a, the return of equal for equal. Allah promised believers bounty: for one good deed ten like it, and beyond that a multiplying without end. He promised the wrongdoer that one evil deed would bring its like. So the believer's reward comes with generosity added, while the kafur receives the equivalent of his deed, and none of his sins is forgiven him.",
            "bn": "আপত্তিটা তাবারী নিজেই তোলেন। আল্লাহ কি ঈমানদারদের নেক আমলের প্রতিদান দেন না? তাহলে প্রতিফল শুধু কাফূরের হয় কীভাবে? তাঁর জবাব: এখানে প্রতিফল মানে মুকাফাআ, সমানের বদলে সমান ফেরত দেওয়া। মুমিনদের আল্লাহ কথা দিয়েছেন অনুগ্রহের। এক নেকির বদলে তার মতো দশটি, তারপর এমন বৃদ্ধি যার শেষ নেই। আর অপরাধীকে কথা দিয়েছেন, এক গুনাহের বদলে তার সমান একটিই। তাই মুমিনের প্রতিদানের সঙ্গে জুড়ে থাকে বাড়তি অনুগ্রহ। আর কাফূর পায় ঠিক তার কাজের সমান, তার কোনো গুনাহই মাফ করা হয় না।"
          },
          {
            "en": "Al-Hasan al-Basri says it most briefly. In Ibn Kathir his words are that Allah has spoken the truth, and that none is punished with the like of his deed except the kafur. In al-Qurtubi they are shorter still: like for like. Ma'arif explains that a believer is granted some concession even in his sins. Heard this way, the warning has good news folded inside it: a believer's whole hope is to be met with something other than exactness.",
            "bn": "সবচেয়ে ছোট করে বলেন হাসান বসরী। ইবন কাসীরের বর্ণনায় তাঁর কথা: আল্লাহ সত্য বলেছেন, কাফূর ছাড়া আর কাউকে তার কাজের হুবহু সমান শাস্তি দেওয়া হয় না। কুরতুবীর উদ্ধৃতিতে কথাটা আরও ছোট: সমানের বদলে সমান। মাআরিফ বুঝিয়ে বলে, মুমিন তার গুনাহের ব্যাপারেও কিছু ছাড় পায়। এভাবে শুনলে সতর্কবাণীর ভাঁজেই সুসংবাদ লুকানো। মুমিনের সব আশা তো এই যে তার সঙ্গে হুবহু হিসাবের আচরণ করা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reckoning Gone Through Closely",
          "bn": "যে হিসাবে খুঁটিনাটি ধরা হয়"
        },
        "p": [
          {
            "en": "Tawus placed the difference on the Day of Reckoning. In Ibn Kathir he says that none is closely questioned except the kafur; al-Qurtubi adds his other half, that the believer is not closely questioned. An-Nahhas, in al-Qurtubi, holds that the best thing said on the verse is al-Hasan's like for like, together with a narration of 'A'isha (RA). Hearing the Prophet ﷺ warn about being reckoned, she asked about the easy reckoning of 84:8, and he told a mere presentation apart from a reckoning gone through closely. Al-Bukhari records it (4939), and the reflection on 84:6 quotes it in full. The narration does not mention this verse.",
            "bn": "তাউস তফাতটা দেখেন হিসাবের দিনে। ইবন কাসীরের বর্ণনায় তিনি বলেন, কাফূর ছাড়া আর কাউকে খুঁটিয়ে জেরা করা হবে না। কুরতুবী তাঁর কথার অন্য অর্ধেকও আনেন: মুমিনের হিসাব খুঁটিয়ে ধরা হবে না। কুরতুবীর উদ্ধৃতিতে নাহহাসের মত, এ আয়াত নিয়ে সবচেয়ে ভালো কথা হাসানের 'সমানের বদলে সমান', আর তার সঙ্গে আয়েশা (রাঃ)-এর একটি বর্ণনা। হিসাব নেওয়া নিয়ে নবী ﷺ-এর সতর্কবাণী শুনে তিনি ৮৪:৮ আয়াতের সহজ হিসাবের কথা জিজ্ঞেস করেন। তিনি ﷺ তখন নিছক পেশ করা আর খুঁটিয়ে নেওয়া হিসাবকে আলাদা করে দেন। বুখারী এটি বর্ণনা করেছেন (৪৯৩৯), পুরো পাঠ আছে ৮৪:৬ আয়াতের আলোচনায়। বর্ণনাটিতে এ আয়াতের উল্লেখ নেই।"
          },
          {
            "en": "At-Tabari closes with Qatada, who says that when Allah wants to honour a servant, He accepts his good deeds. Qatada then mentions a report, as something told to us and with no Companion named, about a man hurt on a road in Madinah who came to the Prophet ﷺ; its subject is when the punishment for a sin arrives. At-Tirmidhi has a narration on that subject from Anas (RA) (2396) and grades it hasan gharib. Both are only mentioned here; nothing rests on them.",
            "bn": "তাবারী শেষ করেন কাতাদার কথায়। কাতাদা বলেন, আল্লাহ যখন কোনো বান্দাকে সম্মান দিতে চান, তার নেক আমল কবুল করেন। এরপর তিনি একটি বর্ণনার কথা তোলেন, 'আমাদের কাছে বলা হয়েছে' বলে, কোনো সাহাবীর নাম ছাড়াই। মদীনার এক পথে আঘাত পাওয়া এক লোক নবী ﷺ-এর কাছে এসেছিল। বর্ণনাটির বিষয়, গুনাহের শাস্তি কখন আসে। একই বিষয়ে তিরমিযীতে আনাস (রাঃ) থেকে একটি বর্ণনা আছে (২৩৯৬), তিরমিযী সেটিকে হাসান গরীব বলেছেন। দুটিরই এখানে শুধু উল্লেখ রইল, এ আলোচনার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin Still Costs a Believer",
          "bn": "মুমিনের গুনাহেরও দাম আছে"
        },
        "p": [
          {
            "en": "None of this tells a believer that sin is free. Ma'arif warns that if the verse denied every punishment for Muslims, it would run against all the verses and sound hadiths which show that sinful Muslims too will be punished in Hell to the measure of their deeds, then brought out because of their faith and admitted to Paradise. It adds an explanation from Ruh al-Ma'ani: for such a person the pain is a cleansing, as gold is heated in a furnace to drive out what does not belong. The purpose differs. The fire is still to be feared.",
            "bn": "এসব কথার মানে এই নয় যে মুমিনের গুনাহ করলে কিছু আসে-যায় না। মাআরিফ সতর্ক করে দেয়, আয়াতটি যদি মুসলিমদের সব শাস্তিই নাকচ করত, তবে তা সেই সব আয়াত আর সহীহ হাদীসের বিরুদ্ধে যেত, যেগুলো দেখায় যে গুনাহগার মুসলিমও আমলের মাপে জাহান্নামের শাস্তি পাবে, তারপর ঈমানের কারণে সেখান থেকে বের হয়ে জান্নাতে যাবে। রূহুল মাআনী থেকে একটা ব্যাখ্যাও সে আনে: এমন মানুষের জন্য কষ্টটা আসলে পরিশুদ্ধি, যেমন সোনা চুল্লিতে তাতিয়ে খাদ বের করা হয়। উদ্দেশ্য আলাদা। কিন্তু আগুনকে ভয় করতে হবে ঠিকই।"
          },
          {
            "en": "Ibn Kathir brings a saying nearer to daily life, relayed by Ibn Abi Hatim from Ibn Khayra, one of the companions of 'Ali (RA). The recompense of sin, he said, is weakness in worship, tightness in livelihood and difficulty in pleasure. Asked about the last, he said that a man meets no lawful pleasure but something comes to spoil it for him. This is not a hadith, and Ibn Kathir gives it no grading. Ma'arif reads it as showing the kind of punishment that Muslims who sin are given. It is a mirror for oneself, not a scale for a neighbour's hardship.",
            "bn": "ইবন কাসীর এমন একটি কথা আনেন যা রোজকার জীবনের আরও কাছে। ইবন আবী হাতিমের সূত্রে এটি ইবন খায়রার কথা, যিনি আলী (রাঃ)-এর সঙ্গীদের একজন। তিনি বলেন, গুনাহের প্রতিফল হলো ইবাদতে দুর্বলতা, জীবিকায় টানাটানি আর আনন্দে বাধা। শেষেরটা কী, জিজ্ঞেস করা হলে বলেন, হালাল কোনো আনন্দ সামনে এলেই কিছু একটা এসে তা মাটি করে দেয়। এটি হাদীস নয়, ইবন কাসীর এর কোনো মানও বলেননি। মাআরিফ এতে দেখে, গুনাহগার মুসলিমকে কী ধরনের শাস্তি দেওয়া হয়। কথাটা নিজেকে দেখার আয়না, প্রতিবেশীর কষ্ট মাপার দাঁড়িপাল্লা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Disaster Is Ours to Label",
          "bn": "দুর্যোগের গায়ে নাম লেখা নয়"
        },
        "p": [
          {
            "en": "In this verse Allah Himself tells us why He repaid. Only for that reason can anyone say it of Saba'. No such word has come down about any flood, drought, earthquake or epidemic of our own time, so none of us may call such a thing a punishment on the people it struck. The verse describes a people of the past, and it licenses nothing against any living person or community. Nor does kafur hand us a name to pin on anyone. The word is Allah's, and He knows what each heart did with His gifts.",
            "bn": "এ আয়াতে আল্লাহ নিজেই জানাচ্ছেন, কেন তিনি প্রতিফল দিয়েছেন। সাবার ব্যাপারে কথাটা বলা যায় শুধু এ কারণেই। আমাদের সময়ের কোনো বন্যা, খরা, ভূমিকম্প বা মহামারি নিয়ে এমন কোনো ওহী আসেনি। তাই যাদের উপর তা আসে, তাদের জন্য সেটা শাস্তি, এ কথা বলার অধিকার আমাদের কারও নেই। আয়াতটি অতীতের এক জাতির বর্ণনা দেয়, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কাফূর শব্দটাও কারও গায়ে সেঁটে দেওয়ার জন্য আমাদের হাতে দেওয়া হয়নি। শব্দটা আল্লাহর, আর কোন অন্তর তাঁর নিয়ামত নিয়ে কী করেছে তা তিনিই জানেন।"
          },
          {
            "en": "A general narration, not attached to this verse, shows how little an onlooker can tell. 'A'isha (RA) asked the Prophet ﷺ about plague, and in al-Bukhari (5734) he answered: \"Plague was a punishment which Allah used to send on whom He wished, but Allah made it a blessing for the believers. None (among the believers) remains patient in a land in which plague has broken out and considers that nothing will befall him except what Allah has ordained for him, but that Allah will grant him a reward similar to that of a martyr.\" The reflection on 7:134 draws the same caution.",
            "bn": "বাইরে থেকে দেখে কত কম বোঝা যায়, একটি সাধারণ হাদীস তা দেখিয়ে দেয়। হাদীসটি এ আয়াতের সঙ্গে যুক্ত নয়। আয়েশা (রাঃ) নবী ﷺ-কে প্লেগ নিয়ে জিজ্ঞেস করেছিলেন। বুখারীতে (৫৭৩৪) তাঁর জবাব: \"এটা ছিল এক আযাব, আল্লাহ যার উপর চাইতেন পাঠাতেন। পরে আল্লাহ একে মুমিনদের জন্য রহমত বানিয়ে দেন। প্লেগ ছড়িয়ে পড়লে যে বান্দা নিজের এলাকায় ধৈর্য ধরে থেকে যায়, আর জানে যে আল্লাহ তার জন্য যা লিখে রেখেছেন তা ছাড়া কিছুই তাকে স্পর্শ করবে না, তার জন্য আছে শহীদের সওয়াবের মতো সওয়াব।\" (আমাদের অনুবাদ) ৭:১৩৪ আয়াতের আলোচনাতেও একই সতর্কতা আছে।"
          },
          {
            "en": "What remains is a question for the one reading. Saba' were not repaid for owning gardens; they had been told to eat from them. So the answer to this verse is small and daily. Name one gift before the day ends, and the One who gave it. Use it in a way He loves. When an ease is taken away, ask forgiveness before asking why. And ask Him for what the kafur does not get: a deed accepted, and a sin let go.",
            "bn": "শেষে যে প্রশ্নটা থাকে, তা পাঠকের নিজের জন্য। বাগান ছিল বলে সাবা এই প্রতিফল পায়নি, বাগানের ফল খেতে তো তাদের বলাই হয়েছিল। তাই এ আয়াতের জবাবটাও ছোট আর রোজকার। দিন ফুরানোর আগে একটা নিয়ামতের নাম নিন, আর মনে করুন কে দিয়েছেন। তিনি যেভাবে পছন্দ করেন, সেভাবে তা ব্যবহার করুন। কোনো আরাম হাতছাড়া হলে 'কেন' জিজ্ঞেস করার আগে মাফ চান। আর তাঁর কাছে চান সেটাই, যা কাফূর পায় না: আমল কবুল হোক, গুনাহ মাফ হোক।"
          }
        ]
      }
    ]
  },
  "34:18": {
    "sections": [
      {
        "h": {
          "en": "A Further Gift, Told Late",
          "bn": "পরে বলা আরেক নিয়ামত"
        },
        "p": [
          {
            "en": "The story of Saba' has already reached its ruin. Verse 34:15 set out the two gardens and the command to eat and give thanks; 34:16 sent the flood of the dam; 34:17 closed with a question: and do We repay any but the ungrateful? Then the account steps back. Wa ja'alna bainahum wa baina l-qura llati barakna fiha qura zahiratan: and We placed between them and the towns We had blessed towns that could be seen. The verse does not move the story on. It adds to the list of what had been given.",
            "bn": "সাবার কাহিনি ততক্ষণে ধ্বংস পর্যন্ত পৌঁছে গেছে। ৩৪:১৫ আয়াতে এসেছে দুই বাগান আর খাওয়া ও শোকর করার আদেশ। ৩৪:১৬ আয়াতে নেমেছে বাঁধভাঙা বন্যা। ৩৪:১৭ আয়াত শেষ হয়েছে একটি প্রশ্নে: অকৃতজ্ঞ ছাড়া আর কাকে আমি এমন প্রতিদান দিই? এরপর বর্ণনা এক কদম পিছিয়ে যায়। ওয়া জাআলনা বাইনাহুম ওয়া বাইনাল কুরাল্লাতী বারাকনা ফীহা কুরা যাহিরাহ: তাদের আর আমার বরকত দেওয়া জনপদগুলোর মাঝে আমি এমন সব জনপদ বসিয়েছিলাম, যা চোখে পড়ত। আয়াতটি কাহিনিকে সামনে নেয় না। যা দেওয়া হয়েছিল, তার তালিকায় আরেকটি যোগ করে।"
          },
          {
            "en": "At-Tabari introduces it as Allah telling of the blessing He had given these people who wronged themselves. Ma'arif al-Qur'an calls it yet another blessing given to Saba'. Ibn Kathir opens with a picture of the life they had: comfort and plenty, easy lands and safe places, villages close together and joined, with many trees, crops and fruits, so that their traveller needed to carry neither provision nor water. The verse has four parts: the blessed towns, the visible towns between, the measured journey, and the command to travel in safety.",
            "bn": "তাবারী শুরুতেই বলেন, যে লোকেরা নিজেদের উপর যুলম করেছিল, তাদের দেওয়া নিয়ামতের খবর আল্লাহ এখানে দিচ্ছেন। মাআরিফুল কুরআনের ভাষায়, সাবার লোকদের উপর এ আরেকটি নিয়ামত। ইবন কাসীর তাদের জীবনের একটা ছবি এঁকে শুরু করেন: সুখ আর প্রাচুর্য, সহজ দেশ আর নিরাপদ জায়গা, কাছাকাছি গায়ে গায়ে লাগা গ্রাম, তাতে প্রচুর গাছ, ফসল আর ফল। ফলে তাদের মুসাফিরকে খাবার বা পানি বয়ে নিতে হতো না। আয়াতের চারটি অংশ: বরকতময় জনপদ, মাঝের দৃশ্যমান জনপদ, মেপে দেওয়া সফর, আর নিরাপদে চলার আদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Ash-Sham, the Holy Land, or San'a",
          "bn": "শাম, পবিত্র ভূমি, নাকি সানআ"
        },
        "p": [
          {
            "en": "Which were the towns We had blessed? Most early authorities named one land. Ibn Kathir lists Mujahid, al-Hasan, Sa'id ibn Jubayr, Zayd ibn Aslam through Malik, Qatada, ad-Dahhak, as-Suddi, Ibn Zayd and others as saying: the towns of ash-Sham, meaning that Saba' travelled from Yemen to ash-Sham through visible, connected villages. At-Tabari gives this as his own reading and supports it with chains to Mujahid and Qatada. Al-Baghawi says the same and names the blessing: water and trees. The Muyassar marks both ends: the people of Saba', in Yemen, and the blessed towns, ash-Sham.",
            "bn": "বরকত দেওয়া জনপদগুলো কোথায়? প্রথম যুগের বেশির ভাগ আলিম একটি ভূমির নাম নিয়েছেন। ইবন কাসীর মুজাহিদ, হাসান, সাঈদ ইবন জুবাইর, মালিকের সূত্রে যায়দ ইবন আসলাম, কাতাদা, দাহহাক, সুদ্দী, ইবন যায়দ ও আরও অনেকের নাম দিয়ে বলেন, তাঁদের মতে এগুলো শামের জনপদ। অর্থাৎ সাবার লোকেরা ইয়েমেন থেকে শামে যেত চোখে পড়া, গায়ে গায়ে লাগা গ্রামের ভেতর দিয়ে। তাবারী এটিকেই নিজের ব্যাখ্যা হিসেবে নেন এবং মুজাহিদ ও কাতাদা পর্যন্ত সনদ দিয়ে তা সমর্থন করেন। বাগাভীও শামের কথা বলেন, আর বরকতের নামও দেন: পানি আর গাছ। মুয়াসসার দুই মাথাই চিহ্নিত করে: এক দিকে ইয়েমেনের সাবাবাসী, অন্য দিকে বরকতময় জনপদ শাম।"
          },
          {
            "en": "Al-Qurtubi opens with al-Hasan, who said the verse means between Yemen and ash-Sham; in al-Qurtubi's text the blessed towns are then given as ash-Sham, al-Urdunn and Filastin. Ma'arif al-Qur'an says the phrase probably means the countryside of Syria, because in several verses of the Qur'an the descent of mercy is tied to that land; it names none of those verses, and neither does this page. It places the road between the city of Ma'arib and Syria, a long and uneven way in the conditions of that time.",
            "bn": "কুরতুবী শুরু করেন হাসানের কথা দিয়ে: আয়াতের অর্থ ইয়েমেন আর শামের মাঝখান। এরপর কুরতুবীর লেখায় বরকতময় জনপদের নাম আসে শাম, উরদুন আর ফিলিস্তিন। মাআরিফুল কুরআন বলে, কথাটি সম্ভবত সিরিয়ার গ্রামাঞ্চল বোঝায়, কারণ কুরআনের একাধিক আয়াতে রহমত নেমে আসার কথা বিশেষভাবে ওই দেশের সঙ্গে জোড়া। কোন কোন আয়াত, মাআরিফ তা বলেনি, এ লেখাও বলছে না। মাআরিফের হিসাবে পথটা ছিল মাআরিব শহর থেকে সিরিয়া পর্যন্ত। সে যুগের অবস্থায় এ পথ ছিল লম্বা আর উঁচুনিচু।"
          },
          {
            "en": "Two other answers stand beside it. At-Tabari records, as said by some, that the blessed towns meant Bayt al-Maqdis, and gives a chain to Ibn 'Abbas (RA): the land We blessed is the holy land. Ibn Kathir has it from Ibn 'Abbas through al-'Awfi in the words Bayt al-Maqdis. The third moves the towns south: Ibn Kathir reports Wahb ibn Munabbih saying they were villages in San'a, and Abu Malik the same. As-Sa'di leans this way: the apparent meaning, he says, is the villages of San'a, said by more than one of the early generations; and it is said, ash-Sham. At-Tabari and as-Sa'di lean opposite ways; the question stays open.",
            "bn": "এর পাশে আরও দুটি উত্তর আছে। তাবারী কারও কারও মত হিসেবে উল্লেখ করেন যে বরকতময় জনপদ মানে বাইতুল মাকদিস, আর ইবন আব্বাস (রাঃ) পর্যন্ত সনদ দেন: যে ভূমিতে আমি বরকত দিয়েছি, তা পবিত্র ভূমি। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস থেকে একই কথা আনেন, শব্দটা সেখানে বাইতুল মাকদিস। তৃতীয় উত্তর জনপদগুলোকে দক্ষিণে নিয়ে যায়। ইবন কাসীর জানান, ওয়াহব ইবন মুনাব্বিহ বলেছেন এগুলো সানআর গ্রাম, আবু মালিকও তা-ই বলেছেন। সা'দী এ দিকেই ঝোঁকেন। তাঁর কথায়, বাহ্যত এগুলো সানআর গ্রাম, সালাফের একাধিকজন তা বলেছেন, আর বলা হয়, এ হলো শাম। তাবারী আর সা'দী দুই দিকে ঝুঁকেছেন। প্রশ্নটা এখানে খোলাই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Next Town in View",
          "bn": "সামনের গ্রাম চোখের সামনেই"
        },
        "p": [
          {
            "en": "Then qura zahiratan, towns that were zahira. Each reading of the word comes with a name. Qatada, in at-Tabari, says: connected. Al-Hasan says: villages joined to one another, and he pictures the traveller setting out in the morning, taking his midday rest in one village, then moving on in the afternoon to lodge for the night in another. Ibn 'Abbas, through al-'Awfi, says they were Arab villages between al-Madina and ash-Sham, and ad-Dahhak says the same. Mujahid, in at-Tabari's chain, answers with a single word, as-sarawat, which at-Tabari records without explaining.",
            "bn": "এরপর কুরা যাহিরাহ, অর্থাৎ যাহির জনপদ। শব্দটির প্রতিটি ব্যাখ্যার সঙ্গে একজনের নাম জড়িয়ে আছে। তাবারীতে কাতাদা বলেন: পরস্পর যুক্ত। হাসান বলেন: একটার সঙ্গে আরেকটা লাগোয়া গ্রাম। তিনি মুসাফিরের ছবিও আঁকেন। সকালে বের হয়ে সে দুপুরের বিশ্রাম নেয় এক গ্রামে, বিকেলে আবার রওনা দিয়ে রাতের আশ্রয় নেয় আরেক গ্রামে। আওফীর সূত্রে ইবন আব্বাস বলেন, এগুলো মদীনা আর শামের মাঝের আরব গ্রাম, দাহহাকও একই কথা বলেন। তাবারীর সনদে মুজাহিদের উত্তর একটিমাত্র শব্দ: আস-সারাওয়াত। তাবারী শব্দটি উদ্ধৃত করেছেন, কোনো ব্যাখ্যা দেননি।"
          },
          {
            "en": "Al-Qurtubi adds two more. Al-Mubarrad took zahira to mean raised. Others said the towns were called zahira because they showed themselves: when you left one, the next appeared to you, so they were known, as one says of a matter that it is zahir, meaning known. Al-Baghawi has the same sense: connected, the second showing from the first because it was so near. Ibn Kathir: plain and clear, known to travellers. The Muyassar: towns joined together, each seen from the next.",
            "bn": "কুরতুবী আরও দুটি অর্থ যোগ করেন। মুবাররাদের মতে যাহিরাহ মানে উঁচু। অন্যরা বলেছেন, জনপদগুলোকে যাহিরাহ বলা হয়েছে কারণ সেগুলো নিজেরাই দেখা দিত। একটা থেকে বের হলেই পরেরটা চোখে পড়ত, তাই সেগুলো ছিল চেনা। আরবিতে কোনো বিষয়কে যাহির বললে বোঝায় তা জানা। বাগাভীর অর্থও কাছাকাছি: পরস্পর যুক্ত, এত কাছে যে প্রথমটা থেকেই দ্বিতীয়টা দেখা যেত। ইবন কাসীর বলেন: স্পষ্ট, পরিষ্কার, মুসাফিরদের চেনা। মুয়াসসার বলে: গায়ে গায়ে লাগা শহর, একটা থেকে আরেকটা দেখা যায়।"
          },
          {
            "en": "The commentators also relay figures, marked as reports. Al-Qurtubi, explaining the blessing, gives under 'it was said' 4,700 villages, blessed with trees, fruit and water, and adds that the blessing may instead lie in their great number. Al-Baghawi gives the same count, also as something said, of connected villages from Saba' to ash-Sham. Al-Qurtubi relays a further report: a village with a market at every mile, and that this was the cause of the road's safety. Nothing on this page rests on the figures.",
            "bn": "তাফসীরকারেরা কিছু সংখ্যাও আনেন, তবে বর্ণনা হিসেবে চিহ্নিত করেই। কুরতুবী বরকতের ব্যাখ্যায় 'বলা হয়েছে' বলে আনেন ৪,৭০০ গ্রামের কথা, যেগুলোতে গাছ, ফল আর পানির বরকত ছিল। সঙ্গে যোগ করেন, বরকত হয়তো ছিল এদের বিপুল সংখ্যাতেই। বাগাভীও 'বলা হয়েছে' বলে একই সংখ্যা দেন, সাবা থেকে শাম পর্যন্ত গায়ে গায়ে লাগা গ্রাম। কুরতুবী আরেকটি বর্ণনাও আনেন: প্রতি মাইলে বাজারসহ একটা করে গ্রাম ছিল, আর এটাই ছিল পথের নিরাপত্তার কারণ। এ লেখার কোনো কথা এসব সংখ্যার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Half a Day Between Stops",
          "bn": "দুই মনজিলের মাঝে আধা দিন"
        },
        "p": [
          {
            "en": "Wa qaddarna fiha s-sayr: and We measured out the journey in them. At-Tabari explains it as travel set in measure, from stopping-place to stopping-place and village to village, so that they halted only in a village and set out only from a village. Al-Qurtubi gives the measure: half a day between every two villages, so that the midday rest fell in one and the night in the next. Al-Baghawi has the same half day. Ma'arif al-Qur'an fills in the day: leave in the morning, stop to eat or rest, set off after Zuhr, and reach the next stage by sundown.",
            "bn": "ওয়া কাদ্দারনা ফীহাস সাইর: আর আমি সেগুলোর মাঝে সফর মেপে দিয়েছিলাম। তাবারী বোঝান, সফরটা ছিল মাপা, এক মনজিল থেকে আরেক মনজিল, এক গ্রাম থেকে আরেক গ্রাম। তারা থামত কেবল কোনো গ্রামে, রওনাও দিত কোনো গ্রাম থেকেই। কুরতুবী মাপটা বলে দেন: প্রতি দুই গ্রামের মাঝে আধা দিনের পথ, যাতে দুপুরের বিশ্রাম হয় এক গ্রামে আর রাত কাটে পরেরটায়। বাগাভীতেও একই আধা দিন। মাআরিফুল কুরআন পুরো দিনটা সাজিয়ে দেখায়: সকালে বের হওয়া, পথে থেমে খাওয়া বা জিরিয়ে নেওয়া, যোহরের পর আবার রওনা, আর সূর্য ডোবার আগে পরের মনজিলে পৌঁছানো।"
          },
          {
            "en": "Al-Qurtubi then adds a line about people. A person pushes hard on a journey, he says, only for lack of provision and water and for fear of the road; when he finds provision and safety, he does not burden himself, and halts where he likes. As-Sa'di reads the measure from the traveller's side: a set journey that they knew and could judge by, so that they did not lose their way through nights and days. His reason: Allah knew their need, in their trade and their earnings, for the blessed land, and prepared the means that made reaching it easy.",
            "bn": "এরপর কুরতুবী মানুষের স্বভাব নিয়ে একটি কথা যোগ করেন। তাঁর কথায়, সফরে মানুষ প্রাণপণে ছোটে কেবল তখনই, যখন খাবার আর পানি থাকে না, কিংবা পথের ভয় থাকে। খাবার আর নিরাপত্তা পেলে সে নিজের উপর কষ্ট চাপায় না, যেখানে ইচ্ছা থেমে যায়। সা'দী মাপটাকে দেখেন মুসাফিরের দিক থেকে। এমন নির্দিষ্ট সফর, যা তারা চিনত আর যার হিসাব ধরে চলতে পারত, ফলে রাতে-দিনে পথ হারাত না। তাঁর দেওয়া কারণ: আল্লাহ জানতেন, ব্যবসা আর রোজগারের জন্য বরকতময় ভূমিতে যাওয়া তাদের দরকার। তাই সেখানে পৌঁছানো সহজ করার সব উপায় তিনি তাদের জন্য তৈরি করে দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Basket and a Spindle",
          "bn": "মাথায় ঝুড়ি, হাতে চরকা"
        },
        "p": [
          {
            "en": "The early commentators fixed the plenty in one image. At-Tabari has it from al-Hasan, through Abu Raja': a woman would set her basket on her head and busy her hands with her spindle, and she would not reach her house before the basket was full of every kind of fruit. Qatada gives it with 'it was mentioned to us': it filled with fruit before she returned to her family, without her picking anything. Ibn Zayd adds that she spent the night in a village carrying neither provision nor water for the way to ash-Sham.",
            "bn": "প্রাচুর্যের কথাটা প্রথম যুগের মুফাসসিরেরা একটি ছবিতে ধরে রেখেছেন। তাবারী আবু রাজার মাধ্যমে হাসান থেকে আনেন: এক নারী মাথায় ঝুড়ি রেখে হাতে চরকা কাটতে কাটতে চলত। ঘরে পৌঁছার আগেই ঝুড়িটা নানা রকম ফলে ভরে যেত। কাতাদা কথাটা বলেন 'আমাদের কাছে বলা হয়েছে' দিয়ে শুরু করে: পরিবারের কাছে ফেরার আগেই ঝুড়ি ফলে ভরে যেত, অথচ সে নিজে একটা ফলও পাড়েনি। ইবন যায়দ যোগ করেন, সে রাত কাটাত কোনো গ্রামে, আর শাম পর্যন্ত পথের জন্য খাবার বা পানি কিছুই বয়ে নিত না।"
          },
          {
            "en": "Qatada adds the traveller: a man would set out carrying neither provision nor waterskin, because of what had been spread out for that people. Al-Qurtubi relays the woman and her basket from al-Hasan, and al-Baghawi from Qatada, each adding that the whole way between Yemen and ash-Sham was like that. These are reports from the early generations, not hadith, and the image is theirs. Its point holds without pressing the details: the fruit came to the traveller rather than the traveller going in search of it, and the road carried its own food.",
            "bn": "কাতাদা মুসাফিরের কথাও যোগ করেন: কোনো পুরুষ সফরে বের হতো খাবার বা পানির মশক ছাড়াই, কারণ সে জাতির জন্য সবকিছু বিছিয়ে রাখা ছিল। কুরতুবী ঝুড়ির কাহিনিটা আনেন হাসান থেকে, বাগাভী কাতাদা থেকে। দুজনেই যোগ করেন, ইয়েমেন থেকে শাম পর্যন্ত গোটা পথটাই ছিল এমন। এগুলো প্রথম যুগের আলিমদের বর্ণনা, হাদীস নয়। ছবিটাও তাঁদের আঁকা। খুঁটিনাটি নিয়ে টানাটানি না করলেও মূল কথাটা ঠিক থাকে: মুসাফিরকে ফল খুঁজতে যেতে হতো না, ফলই তার কাছে আসত। পথ নিজেই নিজের খাবার বয়ে চলত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Reports",
          "bn": "যে আদেশ আসলে খবর"
        },
        "p": [
          {
            "en": "Siru fiha layaliya wa ayyaman aminin: travel in them, nights and days, in safety. Who says this? At-Tabari supplies the missing words: and We said to them, travel in these villages between your towns and the blessed towns. Al-Qurtubi agrees that 'We said' is implied, then names the kind of command: a command of enabling. They travelled where and when they wished, so it is a command in the sense of a report. Al-Baghawi gives both, the second under 'it was said': We enabled them to travel, and they travelled.",
            "bn": "সীরূ ফীহা লায়ালিয়া ওয়া আইয়ামান আমিনীন: সেগুলোর মাঝে রাতে ও দিনে নিরাপদে চলো। কথাটা কে বলছে? তাবারী উহ্য শব্দগুলো জুড়ে দেন: আর আমি তাদের বলেছিলাম, তোমাদের জনপদ আর বরকতময় জনপদের মাঝের এসব গ্রামে চলাফেরা করো। কুরতুবীও মানেন যে 'আমি বলেছিলাম' কথাটা উহ্য আছে। এরপর তিনি আদেশের ধরনটা চিনিয়ে দেন: এ হলো সুযোগ করে দেওয়ার আদেশ। তারা যেখানে ও যখন ইচ্ছা, নিরাপদে চলে যেত। তাই এটি এমন আদেশ, যার অর্থ আসলে খবর। বাগাভী দুটিই রাখেন, দ্বিতীয়টি 'বলা হয়েছে' বলে: আমি তাদের চলার সামর্থ্য দিয়েছিলাম, আর তারা চলত।"
          },
          {
            "en": "The two nouns carry no article: nights and days, not the nights and the days. Al-Qurtubi says the indefinite form points to the shortness of their journeys, since they had no need of long travel when what they needed was along the way. The Muyassar and al-Baghawi both read the phrase as at any time you wish, by night or by day. A road safe only in daylight is half a road. This road was open at every hour, and the hour was the traveller's to choose.",
            "bn": "লায়ালী আর আইয়াম, দুটি শব্দই অনির্দিষ্ট রূপে এসেছে, নির্দিষ্ট রাত বা নির্দিষ্ট দিন বোঝায়নি। কুরতুবী বলেন, এই অনির্দিষ্ট রূপ তাদের সফর যে ছোট ছিল সেদিকে ইঙ্গিত করে। যা দরকার তা পথেই পাওয়া যেত, তাই লম্বা সফরের প্রয়োজন পড়ত না। মুয়াসসার আর বাগাভী দুজনেই অর্থ করেন: রাতে হোক বা দিনে, যখন ইচ্ছা। যে পথ শুধু দিনের আলোয় নিরাপদ, সে পথ অর্ধেক পথ। এ পথ খোলা ছিল প্রতিটি প্রহরে, আর কোন প্রহরে চলবে, সেটা মুসাফির নিজেই ঠিক করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From Hunger and Wrong",
          "bn": "ক্ষুধা আর জুলুমের ভয় নেই"
        },
        "p": [
          {
            "en": "Aminin, in safety. At-Tabari names what they did not fear: hunger, thirst, or wrong from anyone. Qatada, in his chain, says they feared neither wrong nor hunger, setting out in the morning to rest at midday and in the afternoon to spend the night in a village of gardens and a river. The Muyassar adds the enemy: they feared no enemy, and no hunger or thirst. Ibn Zayd says simply that there was no fear in it. Ibn Kathir: safety was theirs on the road by night and by day.",
            "bn": "আমিনীন, নিরাপদে। তাবারী বলে দেন, তারা কীসের ভয় পেত না: ক্ষুধা, তৃষ্ণা, কিংবা কারও জুলুম। তাঁর সনদে কাতাদা বলেন, তারা জুলুম বা ক্ষুধার ভয় করত না। সকালে বের হয়ে দুপুরে জিরোত, বিকেলে বের হয়ে রাত কাটাত বাগান আর নদীওয়ালা কোনো গ্রামে। মুয়াসসার শত্রুর কথা যোগ করে: শত্রুর ভয় ছিল না, ক্ষুধা-তৃষ্ণার ভয়ও না। ইবন যায়দ সংক্ষেপে বলেন, সেখানে কোনো ভয় ছিল না। ইবন কাসীরের কথায়, রাতে-দিনে সফরে নিরাপত্তা তাদের জন্য নিশ্চিত ছিল।"
          },
          {
            "en": "Al-Qurtubi relays from Qatada a stronger picture: they travelled four months' journey in safety, none disturbing another, and if a man met his father's killer he would not stir against him. Ma'arif al-Qur'an counts the security as a third blessing: theft and highway robbery were unknown, and one could travel at any hour without concern. As-Sa'di: this is of the completeness of Allah's blessing on them, that He made them safe from fear. Provision without safety would still have left a hard road.",
            "bn": "কুরতুবী কাতাদা থেকে আরও জোরালো একটি ছবি আনেন: তারা ৪ মাসের পথ নিরাপদে পাড়ি দিত, কেউ কাউকে উত্যক্ত করত না। কেউ বাবার হত্যাকারীর মুখোমুখি হলেও তার দিকে হাত বাড়াত না। মাআরিফুল কুরআন এই নিরাপত্তাকে তৃতীয় নিয়ামত হিসেবে গোনে: চুরি আর রাহাজানি সেখানে অজানা ছিল, যে কোনো সময় নিশ্চিন্তে সফর করা যেত। সা'দীর কথায়, আল্লাহ যে তাদের ভয় থেকে নিরাপদ রেখেছিলেন, এ তাদের উপর তাঁর নিয়ামতের পরিপূর্ণতার অংশ। নিরাপত্তা না থাকলে খাবার থাকা সত্ত্বেও পথটা কঠিনই থেকে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Then They Asked for Distance",
          "bn": "তবু তারা চাইল দূরত্ব"
        },
        "p": [
          {
            "en": "The next verse tells what followed: and they said, our Lord, lengthen the distance between our journeys, and they wronged themselves, so We made them tales and scattered them utterly (34:19). Ibn Kathir, taking the two verses together, reports from Ibn 'Abbas, Mujahid, al-Hasan and others that they wanted long stretches of empty wilderness, carrying provisions through heat and fear. Al-Baghawi, on this verse, says they grew insolent and did not bear well-being with patience. The page on 34:16 already points here, and 34:20 follows the thread.",
            "bn": "পরের আয়াত বলে এরপর কী হলো: তারা বলল, হে আমাদের রব, আমাদের সফরের মাঝের দূরত্ব বাড়িয়ে দিন। তারা নিজেদের উপর যুলম করল। ফলে আমি তাদের বানিয়ে দিলাম লোকের মুখের গল্প, আর তাদের পুরোপুরি ছিন্নভিন্ন করে দিলাম (৩৪:১৯)। ইবন কাসীর দুটি আয়াত একসঙ্গে আলোচনা করে ইবন আব্বাস, মুজাহিদ, হাসান ও অন্যদের থেকে জানান: তারা চেয়েছিল জনমানবহীন লম্বা প্রান্তর, যেখানে খাবার বয়ে নিতে হয়, যেতে হয় গরমে আর ভয়ে। বাগাভী এ আয়াতেই বলেন, তারা অহংকারী হয়ে উঠল, সুখ-শান্তিতে ধৈর্য রাখতে পারল না। ৩৪:১৬ আয়াতের লেখা আগেই এদিকে ইশারা করেছে, আর ৩৪:২০ আয়াত সূত্রটা এগিয়ে নেয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. Under the next verse, Ibn Kathir relays from Imam Ahmad a narration of Sa'd ibn Abi Waqqas (RA) on the believer's thanks and patience, without a grading; it is only noted here. He also records the saying of Mutarrif: 'How blessed is the grateful, patient servant. If he is given something, he gives thanks, and if he is tested, he bears it with patience.' The passage itself closes on the same two words: signs for everyone patient and grateful.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। পরের আয়াতের আলোচনায় ইবন কাসীর ইমাম আহমাদ থেকে সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-এর একটি বর্ণনা আনেন, বিষয় মুমিনের শোকর আর সবর। সেখানে এর কোনো মান উল্লেখ নেই, তাই এখানে শুধু তার উল্লেখটুকুই থাকল। তিনি মুতাররিফের একটি কথাও এনেছেন: 'কতই না সৌভাগ্যবান সেই কৃতজ্ঞ, ধৈর্যশীল বান্দা! তাকে কিছু দেওয়া হলে সে শোকর করে, আর পরীক্ষায় ফেলা হলে সবর করে।' সাবার কাহিনিও শেষ হয় এই দুই শব্দে: প্রত্যেক ধৈর্যশীল, কৃতজ্ঞের জন্য নিদর্শন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a past people, Saba', given a safe and easy road. It sets no penalty and licenses nothing against any living person or community. Yemen, San'a, ash-Sham, Bayt al-Maqdis, al-Urdunn and Filastin stand here as the commentators name them, points on an old trade road, with no bearing on any land or state today; the page on 34:16 says the same of Saba's descendants. The question left is mine: which easy stages carry my days, and do I thank the One who set them?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: অতীতের এক জাতি, সাবা, যাদের নিরাপদ আর সহজ একটা পথ দেওয়া হয়েছিল। এতে কোনো শাস্তির বিধান নেই, আর আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। ইয়েমেন, সানআ, শাম, বাইতুল মাকদিস, উরদুন আর ফিলিস্তিন, এ নামগুলো এখানে এসেছে তাফসীরকারেরা যেভাবে বলেছেন সেভাবে, এক পুরোনো বাণিজ্যপথের ঠিকানা হিসেবে। আজকের কোনো দেশ বা রাষ্ট্রের সঙ্গে এর সম্পর্ক নেই। ৩৪:১৬ আয়াতের লেখা সাবার বংশধরদের ব্যাপারেও একই কথা বলে। প্রশ্নটা থেকে যায় আমার কাছে: কোন সহজ মনজিলগুলো আমার দিনগুলোকে বয়ে নিয়ে যায়, আর যিনি সেগুলো বসিয়েছেন, আমি কি তাঁর শোকর করি?"
          }
        ]
      }
    ]
  },
  "34:19": {
    "sections": [
      {
        "h": {
          "en": "Their Answer to Safety",
          "bn": "নিরাপত্তার জবাবে তাদের কথা"
        },
        "p": [
          {
            "en": "The verse before ended on a gift: travel in them, nights and days, in safety (34:18). This verse opens with what was said back. Fa-qalu rabbana ba'id bayna asfarina: so they said, our Lord, lengthen the distance between our journeys. The towns along the road, the measured stages and the safety belong to the reflection on 34:18 and are not retold here. What is new is speech. In 34:16 Saba' only turned away; here, for the first time in this passage, their own words are given.",
            "bn": "আগের আয়াত শেষ হয়েছিল এক নিয়ামতের কথায়: সেগুলোর মাঝে রাতে ও দিনে নিরাপদে চলো (৩৪:১৮)। এ আয়াত শুরু হয় তার জবাব দিয়ে। ফাকালূ রব্বানা বাইদ বাইনা আসফারিনা: তারা বলল, হে আমাদের রব, আমাদের সফরের মাঝে দূরত্ব বাড়িয়ে দিন। পথের ধারের জনপদ, মাপা মনজিল আর নিরাপত্তার কথা ৩৪:১৮ আয়াতের আলোচনায় আছে, এখানে আর বলা হচ্ছে না। নতুন হলো তাদের মুখের কথা। ৩৪:১৬ আয়াতে সাবা শুধু মুখ ফিরিয়ে নিয়েছিল। এই অংশে এখানেই প্রথম তাদের নিজেদের কথা শোনা যায়।"
          },
          {
            "en": "The Arabic is nineteen words, and it moves in four steps: what they said, what they did to themselves, what Allah made of them, and for whom it is a sign. The first step has drawn the most discussion, because a change of vowels in one verb turns a prayer into a complaint, and the commentators weighed both. The middle steps sit behind an Arabic proverb. The last names patience and gratitude, and it is there that the commentators place the lesson for whoever hears the story.",
            "bn": "আরবিতে আয়াতটি ১৯ শব্দের, আর এগোয় ৪ ধাপে: তারা কী বলল, নিজেদের কী করল, আল্লাহ তাদের কী বানালেন, আর এ নিদর্শন কার জন্য। সবচেয়ে বেশি আলোচনা প্রথম ধাপ নিয়ে। কারণ একটি ক্রিয়ার হরকত বদলালেই দোয়া হয়ে যায় অভিযোগ, আর তাফসীরকারেরা দুটো দিকই যাচাই করেছেন। মাঝের দুই ধাপের সঙ্গে জড়িয়ে আছে আরবির এক প্রবাদ। শেষ ধাপে আসে সবর আর শোকরের নাম। কাহিনি যে শুনছে তার শিক্ষাটা তাফসীরকারেরা সেখানেই দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for Distance",
          "bn": "দূরত্ব চেয়ে দোয়া"
        },
        "p": [
          {
            "en": "Most reciters read ba'id, a request. At-Tabari gives it to the readers of Madina and Kufa in general, and calls it supplication and asking. Some of the people of Makka and Basra, he says, read ba''id, with the 'ayn doubled and no alif, and that too is supplication. Al-Qurtubi names those behind the second form: Ibn Kathir the reader, who is not the commentator, Abu 'Amr, and Hisham from Ibn 'Amir. An-Nahhas, whom he quotes, says the two verbs carry one meaning, as qaraba and qarraba do.",
            "bn": "বেশির ভাগ কারী পড়েন বাইদ, অর্থাৎ অনুরোধ। তাবারীর ভাষ্যে এটি মদীনা ও কুফার সাধারণ কারীদের পাঠ, আর তিনি একে বলেন দোয়া ও চাওয়া। মক্কা ও বসরার কেউ কেউ পড়তেন বাইইদ, আলিফ ছাড়া, আইন হরফে তাশদীদ দিয়ে। তাঁর মতে সেটিও দোয়া। দ্বিতীয় পাঠটি কাদের, কুরতুবী তাঁদের নাম দেন: কারী ইবন কাসীর (ইনি তাফসীরকার ইবন কাসীর নন), আবু আমর, আর ইবন আমির থেকে হিশাম। কুরতুবী নাহহাসের কথা আনেন: দুই ক্রিয়ার অর্থ একই, যেমন কারাবা আর কাররাবার অর্থ এক।"
          },
          {
            "en": "On either form, rabbana is a call: O our Lord. At-Tabari spells out what was being asked: put deserts and wastes between us and ash-Sham, so that we may ride our mounts through them and carry provisions with us. Al-Baghawi has almost the same words. Al-Muyassar puts it from the side of the towns: set our towns far apart, so that the journey between them is long and we find no inhabited place on our way. In each wording, what they ask to lose is the nearness they had been given.",
            "bn": "দুই পাঠেই রব্বানা হলো ডাক: হে আমাদের রব। কী চাওয়া হচ্ছিল, তাবারী তা খুলে বলেন: আমাদের আর শামের মাঝে মরুভূমি ও জনহীন প্রান্তর বসিয়ে দিন, যেন আমরা বাহনে চড়ে তা পাড়ি দিই আর সঙ্গে পাথেয় বয়ে নিই। বাগাভীর কথাও প্রায় একই। মুয়াসসার কথাটা বলে জনপদের দিক থেকে: আমাদের জনপদগুলো দূরে দূরে সরিয়ে দিন, যাতে মাঝের সফর লম্বা হয় আর পথে কোনো আবাদ জনপদ না পড়ে। যেভাবেই বলা হোক, যে কাছাকাছি থাকাটা তাদের দেওয়া হয়েছিল, তারা সেটাই হারাতে চাইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words, Now a Grievance",
          "bn": "একই কথা যখন নালিশ"
        },
        "p": [
          {
            "en": "Another reading changes who is doing what. Al-Baghawi gives it to Ya'qub the reader, and al-Qurtubi lists him among several: rabbuna ba'ada, with our Lord as the subject and the verb in the past. Now nothing is being asked. They are reporting: our Lord has put our journeys far apart. Al-Baghawi explains that it is as if they counted their short journeys long, out of insolence. Al-Qurtubi unfolds it from the other side, as if Allah were saying: We brought their journeys near to them, and they said, in arrogance, that their journeys had been made far.",
            "bn": "আরেকটি পাঠে কে কী করছে, সেটাই বদলে যায়। বাগাভী এটিকে কারী ইয়াকূবের পাঠ বলেন, কুরতুবীও কয়েকজনের মধ্যে তাঁর নাম দেন: রব্বুনা বাআদা। এখানে 'আমাদের রব' হলেন কর্তা, আর ক্রিয়াটি অতীতের। এখন আর কিছু চাওয়া হচ্ছে না। তারা খবর দিচ্ছে: আমাদের রব আমাদের সফরগুলো দূরের করে দিয়েছেন। বাগাভীর ব্যাখ্যা, নিয়ামতের দেমাগে তারা যেন কাছের সফরকেই দূরের মনে করছিল। কুরতুবী কথাটা উল্টো দিক থেকে খুলে দেন, যেন আল্লাহ বলছেন: আমি তাদের সফর কাছের করে দিলাম, আর তারা অহংকার করে বলল, আমাদের সফর তো দূরের করে দেওয়া হয়েছে।"
          },
          {
            "en": "Abu Hatim, in al-Qurtubi, chose this reading. They did not ask for distance, he argued; they wanted something nearer still than that nearness, out of insolence and vanity, along with their disbelief. At-Tabari stood on the other side. He accepted only the two forms of request, because those were the readings known in the cities, and he added that the explanations of the early commentators support a prayer and not a report. Both men are describing ingratitude. They differ over whether it spoke as a wish or as a complaint.",
            "bn": "কুরতুবীর বর্ণনায় আবু হাতিম এই পাঠই বেছে নিয়েছেন। তাঁর যুক্তি, তারা দূরত্ব চায়নি। দেমাগ আর আত্মগরিমায়, সঙ্গে কুফরি তো ছিলই, তারা চেয়েছিল ওই কাছের চেয়েও কাছের কিছু। তাবারী দাঁড়িয়েছেন অন্য পাশে। তিনি শুধু অনুরোধের দুই পাঠ মেনেছেন, কারণ শহরে শহরে এ দুটোই পরিচিত ছিল। তিনি আরও বলেন, প্রথম যুগের মুফাসসিরদের ব্যাখ্যাও দোয়ার পক্ষে, খবরের পক্ষে নয়। দুজনেই অকৃতজ্ঞতার কথা বলছেন। তফাত শুধু এই যে, সেটা মুখ খুলেছিল আবদার হয়ে, নাকি নালিশ হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "First They Asked, Then Complained",
          "bn": "আগে চাইল, পরে নালিশ করল"
        },
        "p": [
          {
            "en": "An-Nahhas, quoted by al-Qurtubi, declines to choose. When readings differ in meaning, he says, it is not allowed to call one of them better than another. Each tells us something about these people. One tells that they called on their Lord, out of insolence, to put distance between their journeys. The other tells that when He did this to them, they spoke of it and complained; and for the complaint he points to a saying of Ibn 'Abbas.",
            "bn": "কুরতুবীর উদ্ধৃত নাহহাস কোনোটা বেছে নিতে রাজি নন। তাঁর কথা, পাঠভেদে অর্থ আলাদা হলে একটাকে আরেকটার চেয়ে ভালো বলা জায়েয নয়। প্রতিটি পাঠ এই মানুষগুলোর ব্যাপারে কিছু না কিছু জানায়। একটি জানায়, দেমাগের বশে তারা রবকে ডেকে সফরের মাঝে দূরত্ব চেয়েছিল। অন্যটি জানায়, তিনি যখন তা-ই করলেন, তারা সে কথা জানাল আর নালিশ করল। নালিশের বেলায় তিনি ইবন আব্বাস (রাঃ)-এর একটি কথার দিকে ইঙ্গিত করেন।"
          },
          {
            "en": "On his account the two readings are two moments of one story, and the second is harder to look at than the first. A people tire of an easy road and ask for a hard one. The hard road comes, and the same mouths object to it. This article keeps both readings, as an-Nahhas does, and leaves at-Tabari's and Abu Hatim's choices standing as theirs. One thing is constant between the prayer and the complaint: the name they use. In both of them He is our Lord.",
            "bn": "তাঁর হিসাবে দুই পাঠ একই কাহিনির দুই মুহূর্ত, আর দ্বিতীয়টার দিকে তাকানো প্রথমটার চেয়ে কঠিন। সহজ পথে অরুচি ধরে গেলে এক জাতি কঠিন পথ চেয়ে বসল। কঠিন পথ এল, আর সেই একই মুখ তাতে আপত্তি তুলল। এ লেখা নাহহাসের মতো দুটি পাঠই রেখে দিচ্ছে। তাবারী আর আবু হাতিমের পছন্দ তাঁদের নিজেদের মত হিসেবেই থাকছে। দোয়া আর নালিশের মাঝে একটা জিনিস বদলায়নি, তা হলো তাঁকে ডাকার নাম। দুই জায়গাতেই তিনি 'আমাদের রব'।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit That Was Too Near",
          "bn": "হাতের কাছের ফলে অরুচি"
        },
        "p": [
          {
            "en": "Why would anyone ask for this? The early commentators answer with small pictures. Ibn 'Abbas (RA), in at-Tabari's chain, has them say that if the fruit of their gardens were farther off than it was, they would be likelier to crave it. Abu Malik says their towns in Yemen were joined, each looking out on the next, and they grew insolent over that. Ibn Zayd has them wanting to spend their nights in open desert. Mujahid, in al-Baghawi, says they grew insolent with the blessing and weary of rest.",
            "bn": "এমন জিনিস কেউ চাইবে কেন? প্রথম যুগের মুফাসসিরেরা জবাব দেন ছোট ছোট ছবি দিয়ে। তাবারীর সনদে ইবন আব্বাস (রাঃ) তাদের কথাটা শোনান: আমাদের বাগানের ফল আরও দূরে হলে সেটা খাওয়ার ইচ্ছা বেশি জাগত। আবু মালিক বলেন, ইয়েমেনে তাদের জনপদগুলো ছিল গায়ে গায়ে লাগা, একটা থেকে আরেকটা দেখা যেত, আর এতেই তাদের দেমাগ বেড়ে গেল। ইবন যায়দের বর্ণনায় তারা রাত কাটাতে চাইছিল খোলা মরুভূমিতে। বাগাভীর উদ্ধৃতিতে মুজাহিদ বলেন, নিয়ামত পেয়ে তারা বেপরোয়া হলো আর আরামে ক্লান্ত হয়ে পড়ল।"
          },
          {
            "en": "The commentators then name what lay beneath. At-Tabari calls it ignorance of the worth of well-being. Qatada says they belittled the honour Allah had shown them. Al-Qurtubi says they tired of rest and wished for long journeys and toil in earning a living. One word returns in nearly all of these accounts: batar, insolence over a blessing. None of the commentaries read here faults travel or hard work in themselves. What they fault is holding a gift from Allah and finding it beneath one's notice.",
            "bn": "এর তলায় কী ছিল, তাফসীরকারেরা এরপর তার নাম দেন। তাবারী বলেন, সুখ-নিরাপত্তার কদর না জানা। কাতাদা বলেন, আল্লাহর দেওয়া সম্মানকে তারা তুচ্ছ করেছিল। কুরতুবী বলেন, আরামে ক্লান্ত হয়ে তারা চাইল লম্বা সফর আর রুজির জন্য খাটুনি। প্রায় সব বর্ণনায় একটা শব্দ ঘুরেফিরে আসে: বাতার, মানে নিয়ামত পেয়ে দেমাগ। এখানে দেখা কোনো তাফসীরই সফর বা পরিশ্রমকে দোষ দেয়নি। দোষটা হলো আল্লাহর দেওয়া জিনিস হাতে নিয়ে সেটাকে পাত্তা না দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Given Exactly What They Wanted",
          "bn": "যা চাইল, তা-ই পেল"
        },
        "p": [
          {
            "en": "They were answered. At-Tabari says their Lord hastened the response to them, and al-Baghawi says the same in a short clause. At-Tabari and al-Qurtubi both set beside it the words of 8:32, where people asked for stones from the sky or a painful punishment if this was indeed the truth from Allah; what became of that request is told under 8:32. In at-Tabari's phrase, He gave them what they had desired and asked for. A quick answer, in this story, was no sign of favour.",
            "bn": "তাদের কথার জবাব এসেছিল। তাবারী বলেন, রব তাদের চাওয়া তাড়াতাড়িই পূরণ করলেন। বাগাভীও ছোট এক বাক্যে একই কথা বলেন। তাবারী ও কুরতুবী দুজনেই এর পাশে রাখেন ৮:৩২ আয়াতের কথা। সেখানে কিছু লোক বলেছিল, এ যদি সত্যিই আল্লাহর পক্ষ থেকে হয়, তবে আকাশ থেকে পাথর বা কঠিন আযাব আসুক। সেই আবদারের কী হলো, তা ৮:৩২ আয়াতের আলোচনায় আছে। তাবারীর ভাষায়, তারা যা চেয়েছিল আর যার আবদার করেছিল, তিনি তাদের তা-ই দিলেন। এ কাহিনিতে চাইতেই পেয়ে যাওয়াটা আল্লাহর সন্তুষ্টির লক্ষণ ছিল না।"
          },
          {
            "en": "Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an bring a milder-sounding parallel: the request put to Musa (AS) in 2:61 for herbs, lentils and onions, by people who were being fed manna and quails. Ibn Kathir then cites two verses about whole towns, one that grew insolent over its living (28:58) and one, safe and provided for, that denied Allah's favours (16:112). Each has its own reflection. Placed side by side, they suggest what he saw in common: comfort that was held without thanks.",
            "bn": "ইবন কাসীর, কুরতুবী আর মাআরিফুল কুরআন শুনতে নরম একটা মিল দেখান: ২:৬১ আয়াতে মূসা (আঃ)-এর কাছে শাক, ডাল আর পেঁয়াজের আবদার। যারা চাইছিল, তাদের খাবার ছিল মান্না আর সালওয়া। এরপর ইবন কাসীর গোটা জনপদ নিয়ে দুটি আয়াত আনেন। একটি জনপদ নিজের সচ্ছলতা নিয়ে দেমাগ করেছিল (২৮:৫৮)। আরেকটি নিরাপদ ছিল, রিযিকও পেত, অথচ আল্লাহর নিয়ামত অস্বীকার করল (১৬:১১২)। প্রতিটি আয়াতের আলাদা আলোচনা আছে। পাশাপাশি রাখলে বোঝা যায়, তিনি কোথায় মিল দেখেছেন: আরাম হাতে ছিল, শোকর ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Harm Came Home",
          "bn": "ক্ষতি ফিরল নিজেদের ঘরে"
        },
        "p": [
          {
            "en": "Wa-zalamu anfusahum: and they wronged themselves. The commentators describe the wrong in different terms. Ibn Kathir and al-Qurtubi say: by their disbelief. As-Sa'di says: by their disbelief in Allah and in His blessing. At-Tabari says it was their acting in ways that angered Allah, acts of disobedience that made His punishment due. Al-Baghawi says: by insolence and transgression. These need not exclude one another, but each is given here as its author gives it.",
            "bn": "ওয়া যালামূ আনফুসাহুম: আর তারা নিজেদের উপর যুলম করল। যুলমটা কী ছিল, তাফসীরকারেরা তা নানা ভাষায় বলেন। ইবন কাসীর ও কুরতুবী বলেন: কুফরি করে। সা'দী বলেন: আল্লাহকে আর তাঁর নিয়ামতকে অস্বীকার করে। তাবারীর মতে যুলমটা ছিল আল্লাহকে নারাজ করার মতো কাজ, এমন নাফরমানি যাতে তাঁর শাস্তি পাওনা হয়ে যায়। বাগাভী বলেন: দেমাগ আর সীমা ছাড়িয়ে যাওয়া। একটা মানলে আরেকটা বাদ দিতে হয়, এমন নয়। তবে যাঁর কথা যেমন, এখানে তেমনই রাখা হলো।"
          },
          {
            "en": "As-Sa'di carries the thought further. Allah punished them, he says, through this same blessing that had made them overstep, and wiped it out; the flood he then mentions is described under 34:16. The wording of the verse puts the weight on Saba' too. They aimed their words at the road, and the next clause names the people the words struck. It says nothing of any loss to Allah, whom they addressed, or to the towns along the way. The harm is counted against the ones who asked.",
            "bn": "সা'দী কথাটা আরেক ধাপ এগিয়ে নেন। তাঁর মতে, যে নিয়ামত তাদের বেপরোয়া করেছিল, আল্লাহ সেই নিয়ামত দিয়েই তাদের শাস্তি দিলেন, সেটা মুছে দিলেন। এরপর তিনি যে বন্যার কথা বলেন, তার বিবরণ আছে ৩৪:১৬ আয়াতের আলোচনায়। আয়াতের ভাষাতেও জোরটা পড়ে সাবার নিজেদের উপর। তারা কথা ছুড়েছিল পথের দিকে, আর পরের বাক্যই বলে দেয় সে কথা কার গায়ে লাগল। যাঁকে তারা ডেকেছিল, সেই আল্লাহর কোনো ক্ষতির কথা এখানে নেই। পথের জনপদগুলোর ক্ষতির কথাও না। ক্ষতিটা লেখা হলো যারা চেয়েছিল তাদেরই নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattered Like the Hands of Saba'",
          "bn": "সাবার হাতের মতো ছড়িয়ে পড়া"
        },
        "p": [
          {
            "en": "Fa-ja'alnahum ahadith: so We made them tales. The same phrase stands in 23:44, where the word is discussed. Here Ibn Kathir explains that they became something for people to talk about in the evening, and al-Baghawi adds the use of it: a lesson for those after them. Wa-mazzaqnahum kulla mumazzaq: and We tore them apart completely. Al-Baghawi reads: We scattered them in every direction of the land. Ibn Kathir dwells on what was lost, for they had been together, on close terms and living pleasantly.",
            "bn": "ফাজাআলনাহুম আহাদীস: ফলে আমি তাদের বানিয়ে দিলাম লোকের মুখের কাহিনি। একই কথা ২৩:৪৪ আয়াতেও আছে, শব্দটার আলোচনা সেখানেই। এখানে ইবন কাসীর বলেন, তারা হয়ে গেল মানুষের রাতের আসরের গল্প। বাগাভী তার কাজটাও বলে দেন: পরের লোকদের জন্য শিক্ষা। ওয়া মাযযাকনাহুম কুল্লা মুমাযযাক: আর আমি তাদের একেবারে ছিন্নভিন্ন করে দিলাম। বাগাভীর অর্থ: দেশের সব দিকে আমি তাদের ছড়িয়ে দিলাম। কী হারাল, ইবন কাসীর সেদিকে তাকান: তারা ছিল একসঙ্গে, মিলেমিশে, সুখের জীবনে।"
          },
          {
            "en": "Arabic kept the memory as a saying. At-Tabari, Ibn Kathir and al-Qurtubi all record that when a group broke up, the Arabs would say tafarraqu aydiya Saba', they scattered like the hands of Saba', or in another form ayadiya Saba'. Al-Qurtubi explains the hands as the ways and roads Saba' took. So the people who asked for longer roads became the Arabs' image for roads that part. The verse says they were made into talk, and the proverb is a piece of that talk.",
            "bn": "আরবি ভাষা সেই স্মৃতি ধরে রেখেছে এক প্রবাদে। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই লেখেন, কোনো দল ভেঙে ছড়িয়ে গেলে আরবরা বলত তাফাররাকূ আইদিয়া সাবা, অর্থাৎ তারা সাবার হাতের মতো ছড়িয়ে পড়ল। আরেক রূপে কথাটা আয়াদিয়া সাবা। কুরতুবীর ব্যাখ্যায় হাত মানে সাবার চলে যাওয়ার পথ আর রাস্তা। যারা লম্বা পথ চেয়েছিল, আরবদের মুখে তারাই হয়ে গেল আলাদা হয়ে যাওয়া পথের উপমা। আয়াত বলে তাদের কাহিনি বানানো হলো। প্রবাদটা সেই কাহিনিরই একটা টুকরো।"
          },
          {
            "en": "Where did they go? Ash-Sha'bi's list appears in at-Tabari, Ibn Kathir and al-Qurtubi: Ghassan to ash-Sham, the Ansar to Yathrib, Khuza'a to Tihama and the Azd to Oman. Al-Baghawi has a somewhat longer form of it. There are also stories of a soothsayer who foresaw the scattering. Ibn Ishaq opens his with the words they claim, and Ibn Kathir calls another of them strange and astonishing, so they are only noted here. Ma'arif al-Qur'an says some of the people perished where they were and others spread out in small groups.",
            "bn": "তারা গেল কোথায়? শা'বীর তালিকাটা তাবারী, ইবন কাসীর ও কুরতুবীতে আছে: গাসসান শামে, আনসার ইয়াসরিবে, খুযাআ তিহামায়, আযদ ওমানে। বাগাভীতে তালিকাটা আরেকটু লম্বা। এক গণকের গল্পও চালু আছে, যে নাকি এই ছড়িয়ে পড়া আগেই টের পেয়েছিল। ইবন ইসহাক তাঁর বর্ণনা শুরুই করেন 'লোকে দাবি করে' বলে। আরেকটি বর্ণনাকে ইবন কাসীর বলেন অদ্ভুত আর আশ্চর্য। তাই এখানে শুধু উল্লেখটুকু থাকল। মাআরিফুল কুরআন বলে, কেউ কেউ সেখানেই ধ্বংস হয়, অন্যরা ছোট ছোট দলে নানা দেশে ছড়িয়ে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Has Work in Ease",
          "bn": "আরামের দিনেও সবর লাগে"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin li-kulli sabbarin shakur: in that are signs for everyone deeply patient, deeply grateful. The pair is studied under 42:33. On this verse the commentators differ over what the patience is for. Ibn Kathir and al-Muyassar say hardship; al-Qurtubi and al-Baghawi say keeping away from sins, though al-Baghawi also quotes Muqatil, who means the believer of this community, patient in trial and thankful in comfort. At-Tabari hears two dues owed to Allah: thanks when He gives, and patience when He tests.",
            "bn": "ইন্না ফী যালিকা লাআয়াতিল লিকুল্লি সাব্বারিন শাকূর: এতে নিদর্শন আছে প্রত্যেক পরম ধৈর্যশীল, পরম কৃতজ্ঞের জন্য। শব্দজোড়া নিয়ে আলোচনা আছে ৪২:৩৩ আয়াতে। এ আয়াতে সবরটা কীসের উপর, তা নিয়ে তাফসীরকারদের কথা এক নয়। ইবন কাসীর ও মুয়াসসার বলেন, কষ্টের উপর। কুরতুবী ও বাগাভী বলেন, গুনাহ থেকে দূরে থাকার উপর। তবে বাগাভী মুকাতিলের কথাও আনেন: এ হলো এই উম্মতের মুমিন, যে বিপদে ধৈর্য ধরে আর সুখে শোকর করে। তাবারী এতে আল্লাহর দুটি পাওনা দেখেন: তিনি দিলে শোকর, আর পরীক্ষায় ফেললে সবর।"
          },
          {
            "en": "Al-Qurtubi's first remark on the verse adds a third place for it: Saba' did not bear well-being with patience. So there is a patience for easy days too, which stays content with what is near. Ibn Kathir recalls here a hadith on the believer's patience and thanks. Muslim (2999) has it from Suhayb (RA); its gist is that ease met with thanks and trouble met with patience both turn out well for the believer. The wording is under 14:6.",
            "bn": "আয়াতের ব্যাখ্যার শুরুতেই কুরতুবীর একটা কথা সবরের তৃতীয় এক জায়গা দেখায়: সাবা সুখ-নিরাপত্তার উপর সবর করতে পারেনি। অর্থাৎ সহজ দিনেরও একটা সবর আছে, যা কাছের জিনিসে সন্তুষ্ট থাকে। মুমিনের সবর ও শোকর নিয়ে ইবন কাসীর এখানে একটি হাদীস মনে করিয়ে দেন। মুসলিমে (২৯৯৯) সেটি সুহাইব (রাঃ) থেকে এসেছে। সারকথা, সুখে শোকর আর কষ্টে সবর, দুটোই মুমিনের জন্য ভালো হয়ে দাঁড়ায়। পুরো কথাটা আছে ১৪:৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse tells what a people of the past said, and what became of them. It licenses nothing against any living person or community, and it is no verdict on Saba's descendants. By ash-Sha'bi's list the Ansar themselves were among the scattered. The question it leaves is mine: which nearness in my life have I begun to find too near, and have I thanked Allah for it yet?",
            "bn": "আয়াতটি জানায় অতীতের এক জাতি কী বলেছিল, আর তাদের কী হয়েছিল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুর অনুমতি দেয় না। সাবার বংশধরদের উপরও এ কোনো রায় নয়। শা'বীর তালিকা ধরলে আনসাররাও ছিলেন সেই ছড়িয়ে পড়া মানুষদের মধ্যে। যে প্রশ্ন থেকে যায়, সেটা আমার নিজের: আমার জীবনে কাছের কোন জিনিসটা এখন বড় বেশি কাছের লাগছে, আর তার জন্য আমি কি আল্লাহর শোকর করেছি?"
          }
        ]
      }
    ]
  },
  "34:20": {
    "sections": [
      {
        "h": {
          "en": "The Guess Behind Saba's Fall",
          "bn": "সাবার পতনের পেছনে এক আন্দাজ"
        },
        "p": [
          {
            "en": "Wa-laqad saddaqa 'alayhim Iblisu zannahu fa-ttaba'uhu illa fariqan mina l-mu'minin: and Iblis indeed proved his assumption true about them, so they followed him, except a party of the believers. In Arabic it is ten words, placed straight after 34:19, where Saba' asked for longer journeys, wronged themselves, and were turned into tales and scattered. The story has told what befell them. This verse turns to the one who had guessed that it would, and to what exactly he had guessed.",
            "bn": "ওয়া লাকাদ সাদ্দাকা আলাইহিম ইবলীসু যান্নাহু ফাত্তাবাউহু ইল্লা ফারীকাম মিনাল মুমিনীন: তাদের ব্যাপারে ইবলীস তার ধারণা সত্য প্রমাণ করল, ফলে মুমিনদের একটি দল ছাড়া তারা সবাই তার অনুসরণ করল। আরবিতে মোট দশটি শব্দ। আয়াতটি বসেছে ৩৪:১৯-এর ঠিক পরে। সেখানে সাবার লোকেরা সফরের দূরত্ব বাড়িয়ে দেওয়ার দোয়া করেছিল, নিজেদের উপর জুলুম করেছিল, তারপর তারা হয়ে গেল লোকমুখের কাহিনি, ছড়িয়ে-ছিটিয়ে গেল চারদিকে। তাদের কী হয়েছিল, কাহিনি তা বলে দিয়েছে। এবার নজর সেই সত্তার দিকে, যে আগেই আন্দাজ করেছিল এমনটা ঘটবে। আর ঠিক কী আন্দাজ সে করেছিল, সেদিকেও।"
          },
          {
            "en": "Ibn Kathir frames the turn: having told the story of Saba' and how they followed desire and Shaytan, Allah tells of them and their likes who follow Iblis and desire and go against right guidance. Al-Muyassar gives the verse in a sentence: Iblis guessed, without certainty, that he would lead the children of Adam astray and that they would obey him in disobeying Allah; it came true, and they obeyed him and disobeyed their Lord, except a party of believers in Allah who held firm in obeying Him.",
            "bn": "ইবন কাসীর মোড়টা এভাবে ধরেন। সাবার কাহিনি, আর তারা কীভাবে প্রবৃত্তি ও শয়তানের পিছু নিয়েছিল, তা বলার পর আল্লাহ জানাচ্ছেন তাদের কথা। সঙ্গে তাদের মতো আর সবার কথাও, যারা ইবলীস আর প্রবৃত্তির অনুসরণ করে, সঠিক পথ ও হিদায়াতের উল্টো দিকে হাঁটে। মুয়াসসার পুরো আয়াতটা এক বাক্যে বলে দেয়। ইবলীস নিশ্চিত না হয়েই আন্দাজ করেছিল, সে আদমসন্তানদের পথভ্রষ্ট করবে, আর আল্লাহর নাফরমানিতে তারা তার কথা মানবে। তাদের ব্যাপারে আন্দাজটা সত্য হলো। তারা তাকে মানল, নিজেদের রবের নাফরমানি করল। ব্যতিক্রম শুধু আল্লাহর প্রতি ঈমান আনা একটি দল, যারা তাঁর আনুগত্যে অটল থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Saddaqa, or Simply Sadaqa",
          "bn": "সাদ্দাকা, নাকি শুধু সাদাকা"
        },
        "p": [
          {
            "en": "The verb is read two ways, and at-Tabari sets them side by side. The Kufan readers in general read saddaqa, with the dal doubled: Iblis spoke from a guess, then made it true in them, through their following him. The readers of Madina, Sham and Basra read sadaqa, with a single dal: his guess proved true about them. Al-Qurtubi names readers for each, among them 'Asim, Hamza, al-Kisa'i and Ibn 'Abbas for the doubled form, and Nafi', Abu 'Amr, Ibn Kathir the reader and Ibn 'Amir for the single.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়, আর তাবারী দুটো রূপ পাশাপাশি রাখেন। কুফার কারীরা সাধারণভাবে পড়েন সাদ্দাকা, দালে তাশদীদ দিয়ে। অর্থ দাঁড়ায়: ইবলীস কথাটা বলেছিল আন্দাজ থেকে, তারপর তাদের অনুসরণের ভেতর দিয়ে তাদের মধ্যেই সেটা সত্য করে তুলল। মদীনা, শাম ও বসরার কারীরা পড়েন সাদাকা, তাশদীদ ছাড়া: তাদের ব্যাপারে তার আন্দাজ সত্য হলো। কুরতুবী দুই দিকেরই কয়েকজন কারীর নাম দেন। তাশদীদের দিকে আছেন আসিম, হামযা, কিসাঈ আর ইবন আব্বাস (রাঃ)। তাশদীদ ছাড়া রূপের দিকে নাফি, আবু আমর, কারী ইবন কাসীর ও ইবন আমির।"
          },
          {
            "en": "At-Tabari does not choose. Both, he says, are known readings close in meaning, since Iblis's guess about the disbelievers among the children of Adam proved true: the guess he voiced in 7:17, that Allah would not find most of them grateful, and in 4:119, that he would lead them astray and fill them with false hopes. The enemy of Allah said it, at-Tabari adds, as a guess and not from knowledge, and it became true by their following him. Whichever the reciter reads, he is right.",
            "bn": "তাবারী কোনোটাকেই বাদ দেন না। তাঁর মতে দুটোই পরিচিত কিরাআত, অর্থও কাছাকাছি। কারণ আদমসন্তানদের মধ্যে যারা কাফির, তাদের ব্যাপারে ইবলীসের আন্দাজ সত্য হয়েছে। এ সেই আন্দাজ, যা সে মুখে এনেছিল ৭:১৭ আয়াতে: তাদের বেশির ভাগকে আপনি কৃতজ্ঞ পাবেন না। আর ৪:১১৯ আয়াতে: আমি তাদের পথভ্রষ্ট করবই, মিথ্যা আশায় ভরিয়ে দেব। তাবারী যোগ করেন, আল্লাহর এই দুশমন কথাটা বলেছিল আন্দাজে, জেনে নয়। তাদের অনুসরণের ফলেই তা সত্যে পরিণত হলো। তাই কারী দুই কিরাআতের যেটাতেই পড়ুন, ঠিকই পড়েছেন।"
          },
          {
            "en": "The early glosses lean on the doubled form. Ibn 'Abbas, through Abu l-Jawza', read it with the shadda and said: he guessed a guess, and made his guess come true. Mujahid, in at-Tabari's chain, said: he guessed a guess, and they followed his guess; al-Qurtubi's version of Mujahid has: it turned out as he guessed. The two lines put the weight in different places. In the first, Iblis makes the guess good; in the second, the people do, by following. At-Tabari's phrase above holds both at once.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো তাশদীদের রূপটির দিকেই ঝোঁকে। আবুল জাওযার সূত্রে ইবন আব্বাস (রাঃ) তাশদীদ দিয়ে পড়েছেন এবং বলেছেন: সে একটা আন্দাজ করল, তারপর নিজের আন্দাজ সত্য করে ছাড়ল। তাবারীর সনদে মুজাহিদ বলেন: সে আন্দাজ করল, আর তারা তার আন্দাজের পিছু নিল। কুরতুবীর বর্ণনায় মুজাহিদের কথাটা এরকম: যেমন আন্দাজ করেছিল, তেমনই হলো। দুই বক্তব্যের জোর দুই জায়গায়। প্রথমটিতে আন্দাজ সত্য করে ইবলীস নিজে। দ্বিতীয়টিতে করে মানুষ, তার পিছু নিয়ে। তাবারীর উপরের কথাটা দুটোকেই একসঙ্গে ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Readings in al-Qurtubi",
          "bn": "কুরতুবীর তালিকায় চারটি কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts four readings. The first is the single dal with zannahu accusative, and he gives two accounts of the case. Az-Zajjaj takes it as a verbal noun or an adverb: Iblis was true in his guess. Abu 'Ali takes it as a direct object: Iblis made good the guess he voiced in 7:16, that he would lie in wait for them on the straight path, and in saying he would lead them all astray; the verb, he notes, can take an object, as in sadaqa l-hadith. The second, the doubled dal, makes the guess its object.",
            "bn": "কুরতুবী চারটি কিরাআত গুনিয়ে দেন। প্রথমটি তাশদীদ ছাড়া সাদাকা, আর যান্নাহু শব্দে যবর। এই যবর কেন, তা নিয়ে তিনি দুটি ব্যাখ্যা আনেন। যাজ্জাজের মতে শব্দটি মাসদার বা যরফ হিসেবে এসেছে: ইবলীস তার আন্দাজে সত্য প্রমাণিত হলো। আবু আলীর মতে আন্দাজটাই ক্রিয়ার সরাসরি কর্ম। অর্থাৎ ইবলীস সেই আন্দাজ সত্য করল, যা সে বলেছিল ৭:১৬ আয়াতে: আমি তাদের জন্য আপনার সরল পথে ওত পেতে বসে থাকব। আর বলেছিল: তাদের সবাইকে পথভ্রষ্ট করব। আবু আলী জানান, এ ক্রিয়া সরাসরি কর্ম নিতে পারে, যেমন বলা হয় সাদাকাল হাদীস। দ্বিতীয়টি তাশদীদসহ সাদ্দাকা, সেখানে আন্দাজটাই সোজাসুজি কর্ম।"
          },
          {
            "en": "The other two are rare. A third, reported from Ja'far ibn Muhammad, makes Iblis the object and the guess the subject: Iblis's guess about them proved true. Abu Hatim said he saw no sense in it; al-Farra' allowed it, and az-Zajjaj recorded it. A fourth makes both nouns nominative, with zannuhu standing in for Iblis as a badal al-ishtimal. None of the four changes the event. They differ only over the sentence: whether it is Iblis who proves true, or his guess.",
            "bn": "বাকি দুটি বিরল। তৃতীয়টি জা'ফর ইবন মুহাম্মাদ থেকে বর্ণিত। এতে ইবলীস হয়ে যায় কর্ম, আর আন্দাজ হয় কর্তা: তাদের ব্যাপারে ইবলীসের আন্দাজ সত্য হলো। আবু হাতিম বলেছেন, তাঁর দৃষ্টিতে এ কিরাআতের কোনো যুক্তি নেই। তবে ফাররা একে বৈধ ধরেছেন, যাজ্জাজও এর উল্লেখ করেছেন। চতুর্থটিতে দুটি শব্দেই পেশ, আর যান্নুহু ইবলীসের জায়গায় বসেছে বদলুল ইশতিমাল হিসেবে। চারটির কোনোটিই ঘটনাটা বদলায় না। তফাত কেবল বাক্যের গড়নে: সত্য প্রমাণিত হলো ইবলীস নিজে, নাকি তার আন্দাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Words Behind the Guess",
          "bn": "আন্দাজের পেছনের কথাগুলো"
        },
        "p": [
          {
            "en": "Which guess? The commentators point to words of Iblis recorded elsewhere in the Qur'an. Al-Baghawi cites 38:82, by Your might I will lead them all astray, and 7:17, You will not find most of them grateful. As-Sa'di cites 38:82 and 38:83 and calls it a guess, not certainty: Iblis does not know the unseen, and no word had reached him from Allah that he would mislead them all except those excepted. Ibn Qutayba, in al-Baghawi, says that when Iblis spoke, after being granted respite, he was not certain it would come to pass.",
            "bn": "কোন আন্দাজ? তাফসীরকারেরা দেখিয়ে দেন ইবলীসের সেই কথাগুলো, যা কুরআন অন্য জায়গায় তুলে রেখেছে। বাগাভী উদ্ধৃত করেন ৩৮:৮২, আপনার ইজ্জতের কসম, আমি তাদের সবাইকে পথভ্রষ্ট করব, আর ৭:১৭, তাদের বেশির ভাগকে আপনি কৃতজ্ঞ পাবেন না। সা'দী উদ্ধৃত করেন ৩৮:৮২ ও ৩৮:৮৩। তাঁর কথায়, এটা ছিল আন্দাজ, নিশ্চিত জ্ঞান নয়। কারণ ইবলীস গায়েব জানে না, আর আল্লাহর কাছ থেকে তার কাছে এমন কোনো খবরও আসেনি যে, যাদের বাদ রাখা হয়েছে তারা ছাড়া সবাইকে সে বিপথে নেবে। বাগাভীতে ইবন কুতাইবা বলেন, অবকাশ পাওয়ার পর ইবলীস যখন কথাটা বলেছিল, তখন সে নিশ্চিত ছিল না যে তা ঘটবেই।"
          },
          {
            "en": "Others report what he is said to have said, a clause each. Ibn 'Abbas, in al-Qurtubi: Iblis said he was created from fire and Adam (AS) from clay, and fire burns everything, so he would seize Adam's offspring, all but a few. Zayd ibn Aslam, in al-Qurtubi, and Ibn Zayd, in at-Tabari: Iblis asked his Lord to consider these whom He had honoured over him, most of whom would not be grateful; Ibn Zayd adds that it was a guess without knowledge. Al-Kalbi, in al-Qurtubi: he guessed that if he led them astray, they would obey him.",
            "bn": "কেউ কেউ বর্ণনা করেন, ইবলীস কী বলেছিল। প্রত্যেকটার জন্য এক বাক্যই যথেষ্ট। কুরতুবীতে ইবন আব্বাস (রাঃ): ইবলীস বলেছিল, আমাকে আগুন থেকে আর আদম (আঃ)-কে মাটি থেকে সৃষ্টি করা হয়েছে, আর আগুন সবকিছু পুড়িয়ে দেয়, তাই অল্প কিছু ছাড়া তার বংশধরদের আমি কবজা করে ফেলব। কুরতুবীতে যায়দ ইবন আসলাম, আর তাবারীতে ইবন যায়দ: ইবলীস তার রবকে বলেছিল, এদের দেখুন, যাদের আপনি আমার উপর মর্যাদা দিয়েছেন, এদের বেশির ভাগকে আপনি কৃতজ্ঞ পাবেন না। ইবন যায়দের বর্ণনায় যোগ আছে, এটা ছিল না-জেনে করা আন্দাজ। কুরতুবীতে কালবী: সে আন্দাজ করেছিল, পথভ্রষ্ট করলে তারা তার কথা মানবে।"
          },
          {
            "en": "Qatada, in at-Tabari, holds both facts in a line: it was only a guess he guessed, and Allah does not confirm a liar nor belie a truthful one. How Iblis could guess so well is answered under 7:17 and 17:62, and is not retold here. Of al-Qurtubi's answers a clause will do: given power in 17:64 to stir up whom he could, he first thought he would own them all; told in 15:42 that some were beyond him, he judged that his followers would outnumber those of Adam (AS), because of the desires placed inside human beings.",
            "bn": "তাবারীতে কাতাদা দুটো কথা এক লাইনে ধরে রাখেন: এ ছিল নিছক এক আন্দাজ, যা সে করেছিল; আর আল্লাহ মিথ্যাবাদীকে সত্যবাদী বলেন না, সত্যবাদীকেও মিথ্যাবাদী বলেন না। ইবলীস এত মিলিয়ে আন্দাজ করল কী করে, তার জবাব আছে ৭:১৭ ও ১৭:৬২ আয়াতের আলোচনায়, এখানে আবার বলা হচ্ছে না। কুরতুবীর জবাবগুলোর একটির জন্য এক বাক্যই যথেষ্ট। ১৭:৬৪ আয়াতে যাকে পারে তাকে উসকে দেওয়ার শক্তি পেয়ে সে প্রথমে ভেবেছিল সবাইকেই দখলে নেবে। পরে ১৫:৪২ আয়াতে যখন জানল কিছু বান্দা তার নাগালের বাইরে, তখন আন্দাজ করল, তার অনুসারীরা আদম (আঃ)-এর অনুসারীদের চেয়ে বেশি হবে, কারণ মানুষের ভেতরে কামনা-বাসনা রেখে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boast After the Descent",
          "bn": "নেমে আসার পর এক দম্ভ"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri gives the guess a moment. Ibn Kathir relays his account, saying Ibn Abi Hatim narrated it, and al-Qurtubi has a shorter form: when Adam (AS) was sent down from the Garden with Hawwa, Iblis came down glad at what he had got from the two of them, and said that if he had got from the parents what he had, the offspring would be weaker and weaker. That, al-Hasan says, was a guess from Iblis, and in his telling the verse was revealed about it. Neither commentator gives the report a grading.",
            "bn": "হাসান বসরী এই আন্দাজকে একটা মুহূর্তের সঙ্গে জুড়ে দেন। ইবন কাসীর তাঁর বর্ণনাটি আনেন এবং বলেন, ইবন আবী হাতিম এটি বর্ণনা করেছেন; কুরতুবীতেও এর সংক্ষিপ্ত রূপ আছে। আদম (আঃ)-কে যখন হাওয়ার সঙ্গে জান্নাত থেকে নামিয়ে দেওয়া হলো, তখন ইবলীসও নামল, তাঁদের দুজনের কাছ থেকে যা পেয়েছে তাতে খুশি হয়ে। সে বলল, বাবা-মায়ের কাছ থেকেই যদি এতটা পেয়ে থাকি, সন্তানেরা তো আরও দুর্বল, আরও দুর্বল। হাসান বলেন, এ ছিল ইবলীসের আন্দাজ, আর তাঁর বর্ণনামতে আয়াতটি নাযিল হয়েছিল এ নিয়েই। দুই তাফসীরকারের কেউই বর্ণনাটির মান উল্লেখ করেননি।"
          },
          {
            "en": "The words about Adam (AS) are Iblis's boast as al-Hasan reports it; this article adds nothing about him. Ibn Kathir's version runs on: Iblis vows not to leave the son of Adam while there is life in him, and the report closes with a reply attributed to Allah about repentance and answered prayer. Since that reply comes as divine speech only through Ibn Abi Hatim, ungraded, this article names its subject and does not quote it. Al-Hasan's line on repentance before the death rattle is discussed under 4:17.",
            "bn": "আদম (আঃ) সম্পর্কে কথাগুলো হাসান বসরীর বর্ণনায় ইবলীসের দম্ভ। এ লেখা তাঁর সম্পর্কে কিছুই যোগ করে না। ইবন কাসীরের বর্ণনা আরও এগোয়। ইবলীস কসম খায়, আদমসন্তানের দেহে যতক্ষণ প্রাণ আছে, ততক্ষণ সে তার পিছু ছাড়বে না। তারপর বর্ণনাটি শেষ হয় তওবা আর দোয়া কবুল হওয়া নিয়ে আল্লাহর প্রতি আরোপিত একটি জবাবে। জবাবটি আল্লাহর বাণী হিসেবে এসেছে কেবল ইবন আবী হাতিমের সূত্রে, কোনো মান উল্লেখ ছাড়া। তাই এ লেখা শুধু তার বিষয়টুকু জানায়, উদ্ধৃতি দেয় না। মৃত্যুর গড়গড়ানির আগে তওবা নিয়ে হাসানের কথা আলোচিত হয়েছে ৪:১৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "About Whom: Saba or All",
          "bn": "কাদের ব্যাপারে: সাবা, নাকি সবাই"
        },
        "p": [
          {
            "en": "'Alayhim, about them: about whom? The first answer keeps to the story. At-Tabari, explaining the doubled reading, names them as those whose two gardens Allah replaced with gardens of bitter fruit, as a punishment. Al-Baghawi, on the single reading, says: about the people of Saba'. Al-Qurtubi gives the same under it is said, describing them as people who disbelieved and changed after they had been Muslims, except some of them who believed their messengers. Ibn Kathir keeps Saba' and widens it a little: them, and their likes who follow Iblis and desire.",
            "bn": "আলাইহিম, তাদের ব্যাপারে। কাদের ব্যাপারে? প্রথম জবাব কাহিনির ভেতরেই থাকে। তাশদীদওয়ালা কিরাআতের ব্যাখ্যায় তাবারী তাদের চিনিয়ে দেন: শাস্তি হিসেবে যাদের দুই বাগান বদলে আল্লাহ দিয়েছিলেন তেতো ফলের বাগান। তাশদীদ ছাড়া কিরাআতের আলোচনায় বাগাভী বলেন: সাবার লোকদের ব্যাপারে। কুরতুবীও 'বলা হয়' বলে একই কথা আনেন, আর তাদের পরিচয় দেন এভাবে: মুসলিম থাকার পর যারা কুফরি করেছিল, বদলে গিয়েছিল; শুধু তাদের কিছু লোক নিজেদের রাসূলদের উপর ঈমান এনেছিল। ইবন কাসীর সাবাকে রেখেই পরিধি একটু বাড়ান: তারা, আর তাদের মতো যারা ইবলীস ও প্রবৃত্তির পিছু নেয়।"
          },
          {
            "en": "The second answer is general. Mujahid, in al-Qurtubi and al-Baghawi, says it is about all people, except those who obeyed Allah. As-Sa'di holds both in view. He first counts Saba' among those about whom Iblis proved his guess true, they and their likes. Then he allows another reading: the story of Saba' may end with 34:19, signs for everyone patient and grateful, and the verse begin afresh, with 'alayhim meaning humankind at large, so that it is general for everyone who follows Iblis.",
            "bn": "দ্বিতীয় জবাব সর্বজনীন। কুরতুবী ও বাগাভীতে মুজাহিদ বলেন, আয়াতটি সব মানুষের ব্যাপারে, শুধু তারা বাদে যারা আল্লাহর আনুগত্য করেছে। সা'দী দুটো দিকই সামনে রাখেন। প্রথমে তিনি সাবাকে গণ্য করেন তাদের মধ্যে, যাদের ব্যাপারে ইবলীস তার আন্দাজ সত্য করেছে: তারা আর তাদের মতো লোকেরা। তারপর আরেকটি সম্ভাবনাও খোলা রাখেন। হয়তো সাবার কাহিনি শেষ হয়েছে ৩৪:১৯ আয়াতে, প্রত্যেক ধৈর্যশীল কৃতজ্ঞের জন্য নিদর্শনের কথায়। এরপর নতুন করে শুরু, আর আলাইহিম মানে গোটা মানবজাতি। তাহলে আয়াতটি ইবলীসের প্রত্যেক অনুসারীর বেলায় খাটে।"
          },
          {
            "en": "The commentators leave both open, and so does this article. Read either way, the verse describes the people it describes: Saba', or those across time who follow Iblis. It hands the reader no list. It gives no licence to place any living person, family, nation or community among them, and it supports no ruling or penalty against anyone today. Its use for the reader is a question asked of oneself.",
            "bn": "তাফসীরকারেরা দুটো পথই খোলা রেখেছেন, এ লেখাও তাই রাখছে। যেভাবেই পড়া হোক, আয়াতটি বর্ণনা করে কেবল তাদের কথা, যাদের কথা এতে আছে: সাবার লোকেরা, কিংবা যুগে যুগে ইবলীসের অনুসারীরা। পাঠকের হাতে এটি কোনো তালিকা তুলে দেয় না। জীবিত কোনো মানুষ, পরিবার, জাতি বা সম্প্রদায়কে তাদের দলে ফেলার অনুমতি এতে নেই। আজ কারও বিরুদ্ধে কোনো বিধান বা শাস্তির ভিত্তিও এ আয়াত নয়। পাঠকের জন্য এর কাজ একটাই: নিজেকে প্রশ্ন করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Some Believers, or All of Them",
          "bn": "কিছু মুমিন, নাকি সব মুমিন"
        },
        "p": [
          {
            "en": "Illa fariqan mina l-mu'minin, except a party of the believers. Al-Qurtubi records two views on what min does here. On the first it divides: only some believers are meant, because many believers commit sins and give way to Iblis in some acts of disobedience, so that of the believers too only a party stayed safe. They, he says, are those meant in 15:42, where Allah tells Iblis he has no authority over His servants. Al-Baghawi has a similar view under it is said: the believers who obey Allah and do not disobey Him.",
            "bn": "ইল্লা ফারীকাম মিনাল মুমিনীন, মুমিনদের একটি দল ছাড়া। এখানে 'মিন' কী কাজ করছে, তা নিয়ে কুরতুবী দুটি মত আনেন। প্রথম মতে 'মিন' ভাগ করে: মুমিনদের একাংশই উদ্দেশ্য। কারণ অনেক মুমিনও গুনাহ করে, কোনো কোনো নাফরমানিতে ইবলীসের কথা মেনে নেয়। ফলে মুমিনদের মধ্যেও কেবল একটি দলই নিরাপদ থেকেছে। কুরতুবীর মতে এরাই ১৫:৪২ আয়াতের উদ্দিষ্ট, যেখানে আল্লাহ ইবলীসকে বলেন, আমার বান্দাদের উপর তোমার কোনো আধিপত্য নেই। বাগাভী 'বলা হয়' বলে কাছাকাছি একটি মত আনেন: যে মুমিনরা আল্লাহর আনুগত্য করে, তাঁর নাফরমানি করে না।"
          },
          {
            "en": "On the second view, min explains rather than divides. Al-Qurtubi gives it from Ibn 'Abbas: they are the believers, all of them. Al-Baghawi gives the reason, as as-Suddi reports it from Ibn 'Abbas: the believers did not follow Iblis in the root of the religion. He too cites 15:42, My servants, over them you have no authority, and reads My servants as the believers. So the two views quote the same verse and draw different scopes from it. One measures the exception by sins; the other by the root of faith.",
            "bn": "দ্বিতীয় মতে 'মিন' ভাগ করে না, ব্যাখ্যা করে। কুরতুবী এটি আনেন ইবন আব্বাস (রাঃ) থেকে: এরা মুমিনরা, সবাই। বাগাভী কারণটাও দেন, সুদ্দী ইবন আব্বাস (রাঃ) থেকে যেভাবে বর্ণনা করেছেন: দ্বীনের মূল বিষয়ে মুমিনরা ইবলীসের অনুসরণ করেনি। তিনিও উদ্ধৃত করেন ১৫:৪২, আমার বান্দাদের উপর তোমার কোনো আধিপত্য নেই, আর 'আমার বান্দা' বলতে বোঝেন মুমিনদের। দুই মতই তাহলে একই আয়াত টানে, অথচ পরিধি টানে ভিন্ন। একটি ব্যতিক্রম মাপে গুনাহ দিয়ে, অন্যটি ঈমানের মূল দিয়ে।"
          },
          {
            "en": "Three commentators describe the party without taking either side. At-Tabari: believers in Allah who stood firm in obeying Him and in disobeying Iblis. Al-Muyassar: those who stood firm in obeying Allah. As-Sa'di ties it to the story: those who did not repay Allah's blessing with ingratitude, for they never came under Iblis's guess. This article leaves the two views where al-Qurtubi and al-Baghawi leave them, and uses neither to sort any living believer into the party or out of it.",
            "bn": "তিনজন তাফসীরকার কোনো পক্ষ না নিয়ে দলটির বর্ণনা দেন। তাবারী: আল্লাহর প্রতি ঈমান আনা সেই লোকেরা, যারা তাঁর আনুগত্যে আর ইবলীসকে অমান্য করায় অটল ছিল। মুয়াসসার: যারা আল্লাহর আনুগত্যে অটল ছিল। সা'দী দলটিকে কাহিনির সঙ্গে জুড়ে দেন: যারা আল্লাহর নিয়ামতের জবাবে নাশোকরি করেনি, ইবলীসের আন্দাজের আওতায় তারা কখনো পড়েনি। এ লেখা দুই মতকে সেখানেই রাখছে, যেখানে কুরতুবী আর বাগাভী রেখেছেন। জীবিত কোনো মুমিনকে দলের ভেতরে বা বাইরে ফেলতে এর কোনোটাই কাজে লাগানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving His Guess Unproven",
          "bn": "তার আন্দাজ মিথ্যা করে দেওয়া"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it, so none is cited here. What stays is the verse's own shape. Iblis spoke without knowledge; at-Tabari, as-Sa'di and al-Muyassar all say so. His guess needed something outside him to come true, and Saba' supplied it by following. The next verse, 34:21, denies him any authority over them, and its article takes that up. Between the guess and the following stood the people's own choice.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস আনা হচ্ছে না। বাকি থাকে আয়াতের নিজের গড়ন। ইবলীস কথা বলেছিল না জেনে; তাবারী, সা'দী আর মুয়াসসার সবাই সে কথা বলেন। তার আন্দাজ সত্য হতে বাইরের কিছু দরকার ছিল, আর সাবার লোকেরা পিছু নিয়ে সেটা জুগিয়ে দিল। পরের আয়াত, ৩৪:২১, তাদের উপর তার কোনো আধিপত্য থাকার কথা নাকচ করে দেয়; সে আলোচনা সেই আয়াতের লেখায়। আন্দাজ আর অনুসরণের মাঝখানে দাঁড়িয়ে ছিল মানুষের নিজের বাছাই।"
          },
          {
            "en": "That leaves a question for each reader, asked of himself and of no one else. Saba' had two gardens, safe roads and a forgiving Lord, and turned away. As-Sa'di's picture of the excepted party, those who did not meet Allah's blessing with ingratitude, ties the exception to the gratitude the surah has been asking for since 34:13. The guess is still standing. Each act of thanks, each obedience, each return after a slip, is a small answer to it, given by a person about himself.",
            "bn": "তাহলে আপনার সামনে একটা প্রশ্ন থাকে, যা করতে হবে নিজেকেই, অন্য কাউকে নয়। সাবার ছিল দুই বাগান, নিরাপদ পথ আর ক্ষমাশীল রব, তবু তারা মুখ ফিরিয়ে নিল। ব্যতিক্রমী দলের যে ছবি সা'দী আঁকেন, অর্থাৎ যারা আল্লাহর নিয়ামতের জবাবে নাশোকরি করেনি, তা এই ব্যতিক্রমকে বেঁধে দেয় সেই শোকরের সঙ্গে, যা সূরাটি ৩৪:১৩ থেকে চেয়ে আসছে। আন্দাজটা এখনো দাঁড়িয়ে আছে। প্রতিটি শোকর, প্রতিটি আনুগত্য, পা পিছলানোর পর প্রতিটি ফিরে আসা তার একেকটা ছোট্ট জবাব, যা মানুষ দেয় নিজের ব্যাপারে।"
          }
        ]
      }
    ]
  },
  "34:21": {
    "sections": [
      {
        "h": {
          "en": "After the Fall of Saba",
          "bn": "সাবার পতনের পর"
        },
        "p": [
          {
            "en": "The verse before this closed the story of Saba with a grim line: Iblees had proved true his guess about them, and they followed him, all but a party of believers (34:20). A whole people, blessed with gardens and safe roads, had been led off the path. Now comes the correction that keeps the blame where it belongs. Their leader is at once cut down to size: and he had over them no authority. The ruin was real, but the power behind it was not what it seemed.",
            "bn": "এর আগের আয়াত সাবার কাহিনি শেষ করেছে এক কঠিন কথায়: ইবলীস তাদের ব্যাপারে নিজের ধারণা সত্য প্রমাণ করল, আর মুমিনদের একটি দল ছাড়া সবাই তার পেছনে চলল (৩৪:২০)। বাগান আর নিরাপদ পথের নিয়ামত পাওয়া গোটা একটা জাতি পথ হারাল। এবার আসে সেই সংশোধনী, যা দোষটাকে তার আসল জায়গায় রাখে। যাকে তারা নেতা মেনেছিল, তার আসল ওজন সঙ্গে সঙ্গে দেখিয়ে দেওয়া হয়: তাদের উপর তার কোনো ক্ষমতা ছিল না। ধ্বংস সত্যিই হয়েছিল, কিন্তু তার পেছনের শক্তিকে যতটা বড় মনে হচ্ছিল, ততটা সে ছিল না।"
          },
          {
            "en": "This is the Qur'an's habit after a tale of destruction: it refuses to let the tempter carry the weight of the sin. The people of Saba fell because they turned ungrateful and wronged themselves, as the earlier verses said; Iblees only found them willing. Read in its place, the verse is less about him than about them, and about every reader after them. It asks a quiet question: if he had no real grip, what exactly made them fall?",
            "bn": "ধ্বংসের কাহিনির পর কুরআনের এটাই চেনা রীতি: গুনাহের বোঝা সে প্ররোচনাকারীর ঘাড়ে চাপতে দেয় না। সাবার লোকেরা পড়ে গিয়েছিল, কারণ তারা অকৃতজ্ঞ হয়েছিল আর নিজেদের উপর জুলুম করেছিল, আগের আয়াতগুলো যেমন বলেছে। ইবলীস শুধু তাদের রাজি অবস্থায় পেয়েছিল। প্রসঙ্গের ভেতরে রেখে পড়লে আয়াতটি ইবলীসের চেয়ে বেশি কথা বলে তাদের নিয়ে, আর তাদের পরে আসা প্রতিটি পাঠককে নিয়ে। আয়াত চুপচাপ একটা প্রশ্ন রেখে যায়: তার যদি সত্যিকারের কোনো দখলই না থাকে, তবে তাদের ফেলে দিল ঠিক কী?"
          }
        ]
      },
      {
        "h": {
          "en": "The Power He Never Held",
          "bn": "যে ক্ষমতা তার ছিল না"
        },
        "p": [
          {
            "en": "Start with the word the verse denies him: sultan. Al-Qurtubi gives it two senses. In its first, sultan is quwwa, raw force; he had no power to crush them onto disbelief. In the second it is hujja, a proof or binding argument; he had no case that could compel their minds. Either way the door is shut. Whatever moved the people of Saba, it was not a chain on the wrist or an argument they could not answer.",
            "bn": "শুরু করা যাক সেই শব্দটি দিয়ে, আয়াত বলছে যা তার ছিল না: সুলতান। কুরতুবী এর দুটি অর্থ দেন। প্রথম অর্থে সুলতান হলো কুওয়াত, সোজা গায়ের জোর; জোর করে তাদের কুফরে ঠেলে দেওয়ার শক্তি তার ছিল না। দ্বিতীয় অর্থে তা হুজ্জত, অর্থাৎ প্রমাণ বা অকাট্য যুক্তি; তাদের মনকে মানতে বাধ্য করার মতো কোনো দলিল তার ছিল না। যে অর্থেই ধরুন, দরজা বন্ধ। সাবার লোকদের যা-ই টেনে নিয়ে থাকুক, তা হাতে পরানো শিকল ছিল না, জবাব দেওয়া যায় না এমন যুক্তিও ছিল না।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both preserve a striking line from al-Hasan al-Basri. By God, he said, Iblees never struck them with a staff, nor a sword, nor a whip; it was nothing but false hopes and delusion that he called them to, and they answered him. Ibn Abbas reads the denied sultan as hujja, a proof, in the same breath. The tempter has no weapon and no winning case. He has a voice, and the whole of his trade is getting that voice listened to.",
            "bn": "তাবারী আর ইবন কাসীর দুজনেই হাসান বসরীর একটি মনে রাখার মতো কথা সংরক্ষণ করেছেন। তিনি বলেন, আল্লাহর কসম, ইবলীস তাদের কখনো লাঠি দিয়ে মারেনি, তলোয়ার দিয়ে নয়, চাবুক দিয়েও নয়; সে কেবল মিথ্যা আশা আর ধোঁকার দিকে ডেকেছে, আর তারা সাড়া দিয়েছে। একই প্রসঙ্গে ইবন আব্বাস বলেন, আয়াতে যে সুলতান তার ছিল না বলা হয়েছে, তা হলো হুজ্জত, অর্থাৎ প্রমাণ। প্ররোচনাকারীর হাতে কোনো অস্ত্র নেই, জেতার মতো কোনো যুক্তিও নেই। আছে শুধু একটা কণ্ঠ, আর তার সব কারবার সেই কণ্ঠ মানুষকে শোনানো নিয়ে।"
          },
          {
            "en": "Al-Qurtubi presses the same point and names what was really at work. Iblees did not force them onto disbelief, he writes; all that came from him was the call and the making of sin look attractive. And the people followed, he adds, out of appetite, out of blind imitation, out of the whim of the lower self, not out of any proof or evidence. The verse, then, does not only shrink the devil. It hands the reader back his own responsibility.",
            "bn": "কুরতুবী একই কথায় জোর দেন আর আসল ব্যাপারটা চিনিয়ে দেন। তিনি লেখেন, ইবলীস তাদের কুফরের দিকে বাধ্য করেনি; তার কাছ থেকে যা এসেছে তা হলো ডাক আর গুনাহকে সুন্দর করে দেখানো। আর মানুষ তাকে অনুসরণ করেছে, তিনি যোগ করেন, খায়েশ থেকে, অন্ধ অনুকরণ থেকে, নফসের খেয়াল থেকে; কোনো প্রমাণ বা দলিল থেকে নয়। তাই আয়াতটি শুধু শয়তানকে ছোট করে না। পাঠকের কাঁধে তার নিজের দায়ও ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only a Call, Never a Grip",
          "bn": "কেবল ডাক, কোনো দখল নয়"
        },
        "p": [
          {
            "en": "Elsewhere the Qur'an lets Iblees say this himself, after the reckoning. When the matter is decided, he stands before his followers and disowns them: I had no authority over you, except that I called you and you answered me; so do not blame me, blame yourselves (14:22). It is the same verdict our verse gives, now in the tempter's own mouth. He claims no more than a call. The answering was always the hearer's act, and on the Day he will say so to their faces.",
            "bn": "অন্যত্র কুরআন হিসাবের পর ইবলীসকে নিজ মুখে এ কথা বলতে দেয়। ফয়সালা হয়ে গেলে সে তার অনুসারীদের সামনে দাঁড়িয়ে তাদের থেকে দায় ঝেড়ে ফেলে: তোমাদের উপর আমার কোনো ক্ষমতা ছিল না, কেবল আমি তোমাদের ডেকেছি আর তোমরা সাড়া দিয়েছ; তাই আমাকে দোষ দিয়ো না, নিজেদেরই দোষ দাও (১৪:২২)। আমাদের আয়াত যে রায় দেয়, এ সেই একই রায়, এবার প্ররোচনাকারীর নিজের মুখে। সে ডাক ছাড়া আর কিছুর দাবি করে না। সাড়া দেওয়াটা সবসময় শ্রোতার কাজ, আর কিয়ামতের দিন সে তাদের মুখের উপর এটাই বলবে।"
          },
          {
            "en": "This is why the verse matters far beyond a single ruined tribe. If the devil could compel, nobody could be blamed for obeying him, and nobody could be praised for resisting. But a call can be turned down. The same Iblees called the party of believers in Saba, and they said no. His voice reached everyone; it mastered only those who chose to listen. Between his whisper and a person's sin there is always a gap, and in that gap sits the freedom that makes us answerable.",
            "bn": "এ জন্যই আয়াতটির গুরুত্ব ধ্বংস হয়ে যাওয়া এক গোত্রের কাহিনি ছাড়িয়ে অনেক দূর যায়। শয়তান যদি জোর করতে পারত, তবে তার কথা মানার জন্য কাউকে দোষ দেওয়া যেত না, আর ঠেকানোর জন্যও কারও প্রশংসা প্রাপ্য হতো না। কিন্তু ডাক ফিরিয়ে দেওয়া যায়। সাবার মুমিন দলটিকেও এই ইবলীসই ডেকেছিল, আর তারা না বলে দিয়েছিল। তার কণ্ঠ সবার কানে পৌঁছেছিল; কাবু করেছিল কেবল তাদের, যারা শুনতে চেয়েছিল। তার ফিসফিস আর মানুষের গুনাহের মাঝখানে সবসময় একটা ফাঁক থাকে। সেই ফাঁকেই আমাদের স্বাধীনতা, আর এই স্বাধীনতার কারণেই আমাদের জবাবদিহি করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception That Explains",
          "bn": "যে ব্যতিক্রম ব্যাখ্যা দেয়"
        },
        "p": [
          {
            "en": "Then comes the exception: except that We might make evident who believes in the Hereafter from who is in doubt of it. Al-Qurtubi notes that this except does not attach to having authority at all; the sense is, We gave him no authority over them, but We let him tempt them, so that the test might run. He calls it a cut-off exception, where except carries the force of but. The devil was loosed not as a power over people but as the instrument of an exam.",
            "bn": "তারপর আসে ব্যতিক্রম: তবে যাতে প্রকাশ পায়, কে আখিরাতে বিশ্বাস করে আর কে তাতে সন্দেহে আছে। কুরতুবী বলেন, এই 'তবে' আসলে ক্ষমতা থাকার সঙ্গে জড়ায় না; অর্থটা হলো, আমরা তাদের উপর তাকে কোনো ক্ষমতা দিইনি, কিন্তু তাদের প্ররোচিত করতে দিয়েছি, যাতে পরীক্ষাটা চলে। তিনি একে বলেন বিচ্ছিন্ন ব্যতিক্রম, যেখানে 'তবে' শব্দটি 'কিন্তু' অর্থ বহন করে। শয়তানকে ছাড়া হয়েছিল মানুষের উপর কোনো ক্ষমতা হিসেবে নয়, বরং এক পরীক্ষার হাতিয়ার হিসেবে।"
          },
          {
            "en": "As-Sa'di gives the exception a vivid image. The point, he says, is that the market of testing might open; by it the truthful is known from the liar, and sound faith is told apart from faith that is not. God made the devil a trial, he writes, by which He tests His servants and brings out the foul from the good. Temptation, on this reading, is not an accident in a believer's life. It is the examination hall itself, and standing in it is part of what faith is for.",
            "bn": "সাদী এই ব্যতিক্রম বোঝাতে একটা জীবন্ত ছবি আঁকেন। তিনি বলেন, উদ্দেশ্য হলো পরীক্ষার বাজার যেন বসে যায়; এতে সত্যবাদী আর মিথ্যুক আলাদা হয়ে যায়, খাঁটি ঈমান আর ভেজাল ঈমান চেনা যায়। তিনি লেখেন, আল্লাহ শয়তানকে বানিয়েছেন এক পরীক্ষা, যা দিয়ে তিনি তাঁর বান্দাদের যাচাই করেন আর ভালো থেকে মন্দকে বেছে আলাদা করেন। এ ব্যাখ্যায় প্রলোভন মুমিনের জীবনে কোনো দুর্ঘটনা নয়। এটাই পরীক্ষার হল, আর সেখানে দাঁড়ানোও ঈমানের কাজেরই অংশ।"
          },
          {
            "en": "At-Tabari carries the same from Qatada: it was only a trial, so that God might know the believer from the ingrate. Notice what the exception does to the earlier verses. The gardens turned bitter, the roads made unsafe, the tribe scattered into tales, and now the tempter let loose among them; all of it is folded into a single purpose. None of it was God losing control of His creation. Every hardship, down to the whisper in the ear, was a question put to the heart.",
            "bn": "তাবারী কাতাদা থেকে একই কথা আনেন: এ ছিল শুধুই এক পরীক্ষা, যাতে আল্লাহ জানেন কে মুমিন আর কে অকৃতজ্ঞ। খেয়াল করুন, এই ব্যতিক্রম আগের আয়াতগুলোকে কোন আলোয় দেখায়। বাগান তেতো হয়ে গেল, পথ অনিরাপদ হলো, গোত্র ছড়িয়ে গিয়ে লোকমুখের কাহিনি হয়ে রইল, আর এখন তাদের মাঝে প্ররোচনাকারীকে ছেড়ে দেওয়া হলো; সবটাই একটি উদ্দেশ্যে গাঁথা। এর কোনোটাই এমন নয় যে আল্লাহ তাঁর সৃষ্টির উপর নিয়ন্ত্রণ হারিয়েছেন। প্রতিটি কষ্ট, কানে আসা ফিসফিস পর্যন্ত, ছিল অন্তরের সামনে রাখা একেকটি প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing as Bringing to Light",
          "bn": "জানা মানে প্রকাশ করা"
        },
        "p": [
          {
            "en": "A single phrase needs care: that We might make evident. Taken flatly, it could sound as if God learns something He did not know, which cannot be. Al-Baghawi answers it directly. What is meant, he writes, is the knowledge of a thing's occurrence and coming into the open; it was already known to Him in the unseen. God's knowledge does not grow. What the test does is turn what He always knew into something that has actually happened, visible and done.",
            "bn": "একটা কথায় সতর্ক হওয়া দরকার: যাতে আমরা প্রকাশ করি। সোজা অর্থে নিলে মনে হতে পারে, আল্লাহ এমন কিছু জানছেন যা তিনি জানতেন না, যা অসম্ভব। বাগাভী এর সরাসরি জবাব দেন। তিনি লেখেন, উদ্দেশ্য হলো কোনো কিছুর ঘটে যাওয়া আর সামনে প্রকাশ পাওয়ার জ্ঞান; অদৃশ্যে তা তাঁর কাছে আগেই জানা ছিল। আল্লাহর জ্ঞান বাড়ে না। পরীক্ষা যা করে তা হলো, তিনি চিরকাল যা জানতেন তাকে সত্যি ঘটে যাওয়া, দৃশ্যমান আর সম্পন্ন এক ঘটনায় বদলে দেয়।"
          },
          {
            "en": "Al-Qurtubi lays out the same distinction in his own terms. The knowing here, he says, is the knowledge of the witnessed, the knowledge by which reward and punishment are tied to a person; as for the unseen, God had already known it. He records other readings too: that you yourselves may know, or that Our friends and the angels may know, or simply that We may set apart, distinguishing the good from the foul. Each keeps God's knowledge perfect and moves the verb toward what is shown.",
            "bn": "কুরতুবী একই পার্থক্য নিজের ভাষায় খুলে বলেন। এখানে জানা মানে, তিনি বলেন, প্রত্যক্ষের জ্ঞান, যে জ্ঞানের সঙ্গে বান্দার সওয়াব আর শাস্তি বাঁধা; আর অদৃশ্য তো আল্লাহ আগেই জেনে রেখেছেন। তিনি আরও কিছু পাঠও তুলে ধরেন: যাতে তোমরা নিজেরা জানো, কিংবা যাতে আমাদের বন্ধু আর ফেরেশতারা জানেন, কিংবা কেবল যাতে আমরা আলাদা করি, ভালোকে মন্দ থেকে পৃথক করি। প্রতিটি পাঠই আল্লাহর জ্ঞানকে পরিপূর্ণ রাখে আর ক্রিয়াটিকে যা প্রকাশ পায় তার দিকে ঠেলে দেয়।"
          },
          {
            "en": "At-Tabari ties the knowing to the record: it was so that Our party and allies might know who believes from who is in doubt, and so the believer earns reward and the denier earns punishment by a deed actually done. This is the mercy hidden in the grammar. God does not condemn a heart for what He knows it would do; He lets the deed come out, so the verdict rests on something real. The test is not for His sake. It is so the judgment will be plainly just.",
            "bn": "তাবারী এই জানাকে লিখে রাখার সঙ্গে জুড়ে দেন: উদ্দেশ্য ছিল আমাদের দল আর বন্ধুরা যেন জানতে পারে কে বিশ্বাস করে আর কে সন্দেহে আছে, আর মুমিন যেন সওয়াব পায় এবং অস্বীকারকারী শাস্তি পায় সত্যিই করা আমলের জন্য। ব্যাকরণের ভেতরে লুকানো রহমত এখানেই। কোনো অন্তর কী করত বলে আল্লাহ জানেন, শুধু সেটুকুর জন্য তিনি তাকে দোষী সাব্যস্ত করেন না; তিনি আমলটাকে বাইরে আসতে দেন, যাতে রায় দাঁড়ায় সত্যিকারের কিছুর উপর। পরীক্ষা তাঁর নিজের প্রয়োজনে নয়। পরীক্ষা এ জন্য, যাতে বিচারটা পরিষ্কারভাবে ন্যায্য হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Believer and Doubter Parted",
          "bn": "বিশ্বাসী ও সন্দিহান আলাদা"
        },
        "p": [
          {
            "en": "The line the test draws is precise: who believes in the Hereafter from who is in doubt of it. Ibn Kathir reads it as showing who truly holds that the Hereafter is coming, with its reckoning and reward, so that such a person worships his Lord well in this world, apart from the heart left in doubt. The whole exam, then, measures a single thing: whether a heart really reckons with what comes after death, or only half believes it while living for here.",
            "bn": "পরীক্ষা যে রেখা টানে, তা একেবারে নিখুঁত: কে আখিরাতে বিশ্বাস করে আর কে তাতে সন্দেহে আছে। ইবন কাসীরের ব্যাখ্যায়, এতে প্রকাশ পায় কে সত্যিই বিশ্বাস রাখে যে আখিরাত আসছে, তার হিসাব আর প্রতিদান নিয়ে, ফলে সে দুনিয়াতে তার রবের ইবাদত ভালোভাবে করে; আর সে আলাদা হয়ে যায় সন্দেহে পড়ে থাকা অন্তর থেকে। তাই গোটা পরীক্ষা একটা জিনিসই মাপে: অন্তর কি সত্যিই মৃত্যুর পরের জীবনের হিসাব মাথায় রাখে, নাকি দুনিয়ার জন্য বাঁচতে বাঁচতে তা আধাআধি বিশ্বাস করে।"
          },
          {
            "en": "As-Sa'di sharpens the contrast between the two kinds of faith the test exposes. There is the faith that is sound, he writes, which holds steady under trial and under the doubts the devil throws at it; and there is the faith that is not firm, which trembles at the smallest doubt and falls away at the faintest call to the opposite. The same whisper reaches both. It steadies the first into proof of itself and strips the second of its disguise.",
            "bn": "পরীক্ষায় যে দুই রকম ঈমান ধরা পড়ে, সাদী তাদের তফাত আরও স্পষ্ট করেন। তিনি লেখেন, এক ঈমান খাঁটি: পরীক্ষায় আর শয়তানের ছুড়ে দেওয়া সন্দেহে তা অটল থাকে। আরেক ঈমান মজবুত নয়: সামান্য সন্দেহেই কেঁপে ওঠে, উল্টো দিকের হালকা ডাকেই খসে পড়ে। একই ফিসফিস দুজনের কাছেই পৌঁছায়। প্রথম ঈমানকে তা আরও মজবুত করে, তাকে নিজের সত্যতার প্রমাণ বানিয়ে দেয়; আর দ্বিতীয়টির মুখোশ খুলে দেয়।"
          },
          {
            "en": "A word of caution belongs here. The verse describes the people of Saba, a community long gone, and the sorting it speaks of is God's alone, read off hearts that He alone sees. It gives no reader the right to look at any living person or people and rule them among the doubters, or among the followers of the devil. Who truly believes and who is in doubt is exactly the thing the verse reserves for God's knowledge. Our task is our own heart, not the verdict on anyone else's.",
            "bn": "এখানে একটা সতর্কতার কথা বলা দরকার। আয়াতটি সাবার লোকদের কথা বলছে, যারা বহু আগেই হারিয়ে গেছে। আর এ যে বাছাইয়ের কথা বলে, তা কেবল আল্লাহর কাজ; অন্তর তিনিই দেখেন, তিনিই পড়েন। কোনো জীবিত মানুষ বা জাতির দিকে তাকিয়ে তাদের সন্দেহকারীদের দলে বা শয়তানের অনুসারীদের দলে ফেলে দেওয়ার অধিকার এ আয়াত কোনো পাঠককে দেয় না। কে সত্যিই বিশ্বাস করে আর কে সন্দেহে আছে, ঠিক এই জিনিসটাই আয়াত আল্লাহর জ্ঞানের জন্য রেখে দিয়েছে। আমাদের কাজ নিজের অন্তর নিয়ে, অন্যের অন্তরের রায় দেওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Who Refused",
          "bn": "যে পুরুষ ফিরিয়ে দিল"
        },
        "p": [
          {
            "en": "No tafsir read here attaches a saying of the Prophet, peace be upon him, directly to this verse. But a single sound hadith shows the test in a single face. Abu Hurairah, may God be pleased with him, reports that the Prophet named those whom God will shade on the Day when there is no shade but His, among them a man whom a woman of beauty and rank calls to herself, and he says: I fear God (al-Bukhari, 660). The call came. He refused it.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো বাণীকে সরাসরি এ আয়াতের সঙ্গে জোড়েনি। তবে একটি সহীহ হাদিস পরীক্ষাটিকে একজন মানুষের চেহারায় দেখিয়ে দেয়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ সেই লোকদের কথা বলেছেন, যাদের আল্লাহ সেদিন নিজের ছায়া দেবেন যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তাদের একজন সেই পুরুষ, যাকে রূপসী ও সম্ভ্রান্ত কোনো নারী নিজের দিকে ডাকে, আর সে বলে: আমি আল্লাহকে ভয় করি (বুখারী, ৬৬০)। ডাক এসেছিল। সে ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "This narration is general and was not said about our verse, but it fits it like a key. The man faced precisely what the verse describes: a call, with no power to compel him, leaving the choice his own. His answer, I fear God, is the believer in the Hereafter made visible, the heart that reckons with the reckoning. Being in al-Bukhari's collection, the report is sound by his standard. It puts a face on the sorting: temptation knocked, and faith answered.",
            "bn": "এ বর্ণনা সাধারণ, আমাদের আয়াত প্রসঙ্গে বলা হয়নি; তবু চাবি যেমন তালায় বসে, তেমনি আয়াতের সঙ্গে মিলে যায়। লোকটির সামনে এসেছিল ঠিক তা-ই, যা আয়াত বর্ণনা করে: একটা ডাক, যার তাকে বাধ্য করার কোনো ক্ষমতা নেই, সিদ্ধান্ত পুরোপুরি তার নিজের। তার জবাব, আমি আল্লাহকে ভয় করি, যেন আখিরাতে বিশ্বাসী মানুষটিকে চোখের সামনে দেখা; এমন অন্তর, যে হিসাবের দিনকে সত্যিই হিসাবে রাখে। হাদিসটি বুখারীর সংকলনে আছে বলে তাঁর মানদণ্ডে সহীহ। বাছাইয়ের ব্যাপারটা এতে একটা চেনা চেহারা পায়: প্রলোভন দরজায় কড়া নেড়েছিল, আর জবাব দিয়েছিল ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Lord Guards Everything",
          "bn": "আপনার রব সব হিফাযতকারী"
        },
        "p": [
          {
            "en": "The verse ends on a line of calm: and your Lord, over all things, is Guardian. At-Tabari explains that God is Keeper over the deeds of these deniers and over everything else; not the knowledge of a thing escapes Him, and He will repay them all on the Day of Resurrection for the good and evil they earned. The test is not chaos. Every whisper, every answer, every turning away is being kept, with nothing dropped and nothing forgotten.",
            "bn": "আয়াত শেষ হয় এক প্রশান্তির কথায়: আর আপনার রব সব কিছুর উপর হিফাযতকারী। তাবারী বলেন, আল্লাহ এই অস্বীকারকারীদের আমলের উপর আর বাকি সব কিছুর উপর রক্ষক; কোনো কিছুর জ্ঞান তাঁর অগোচরে যায় না, আর কিয়ামতের দিন তাদের অর্জিত ভালো-মন্দ সবকিছুর প্রতিদান তিনি দেবেন। পরীক্ষা কোনো বিশৃঙ্খলা নয়। প্রতিটি ফিসফিস, প্রতিটি সাড়া, প্রতিটি মুখ ফিরিয়ে নেওয়া রক্ষিত হচ্ছে, কিছুই বাদ পড়ছে না, কিছুই ভোলা হচ্ছে না।"
          },
          {
            "en": "As-Sa'di unfolds what is guarded: God guards His servants, guards their deeds for them, and guards their reward, so He will pay it back in full. Ibn Kathir hears both edges in the word. Despite His watching, he writes, those who followed Iblees went astray; and by that same watching and care, the believers who followed the messengers were saved. The Guardian does not cancel the test. He surrounds it, so that no striving is wasted and no straying is His doing.",
            "bn": "সাদী খুলে বলেন কী কী রক্ষিত হয়: আল্লাহ তাঁর বান্দাদের রক্ষা করেন, তাদের জন্য তাদের আমল রক্ষা করেন, আর তাদের প্রতিদান রক্ষা করেন, যাতে তা পুরোপুরি চুকিয়ে দেন। ইবন কাসীর শব্দটিতে দুই দিকই শোনেন। তিনি লেখেন, তাঁর তত্ত্বাবধান সত্ত্বেও যারা ইবলীসকে অনুসরণ করল তারা পথ হারাল; আর সেই একই তত্ত্বাবধান আর যত্নে রাসূলদের অনুসারী মুমিনরা বেঁচে গেল। রক্ষক পরীক্ষাকে বাতিল করেন না। তিনি তাকে ঘিরে রাখেন, যাতে কোনো চেষ্টা বৃথা না যায় আর কোনো পথভ্রষ্টতা তাঁর কাজ না হয়।"
          },
          {
            "en": "So the verse that strips the devil of power ends by handing all power back to God. The tempter has only a voice; your Lord has everything, including the final word on what that voice did to you. That is where the fear belongs, and where the hope belongs too. No pull toward wrong is stronger than your refusal, backed by the Lord who guards you. And no quiet act of faith, made when only He was watching, will slip through His keeping.",
            "bn": "তাই যে আয়াত শয়তানকে ক্ষমতাহীন করে, তা শেষ হয় সব ক্ষমতা আল্লাহর হাতে ফিরিয়ে দিয়ে। প্ররোচনাকারীর আছে কেবল একটা কণ্ঠ; আপনার রবের আছে সবকিছু, সেই কণ্ঠ আপনার সঙ্গে কী করল তার চূড়ান্ত রায়ও। ভয়ের জায়গা এখানেই, আশারও জায়গা এখানেই। অন্যায়ের কোনো টানই আপনার 'না'-এর চেয়ে জোরালো নয়, যখন সেই 'না'-এর পেছনে আছেন আপনার হিফাযতকারী রব। আর যখন শুধু তিনিই দেখছিলেন, তখন চুপিচুপি করা ঈমানের ছোট্ট কোনো কাজও তাঁর হিফাযত থেকে ফসকে যাবে না।"
          }
        ]
      }
    ]
  },
  "34:22": {
    "sections": [
      {
        "h": {
          "en": "Two Stories, Then a Summons",
          "bn": "দুই কাহিনির পর এক আহ্বান"
        },
        "p": [
          {
            "en": "Qul id'ū alladhīna za'amtum min dūni'llāh: say, call on those you claim besides Allah. The surah turns here from story to address. It has just told of Dawud and Sulayman (AS), given favours and thankful, and of Saba, given gardens and ungrateful. At-Tabari ties both stories to this command in one sentence. This is what We did with Our friend and whoever obeyed Us, and that is what We did with Saba when they spurned Our favour; so say, O Muhammad, to those of your people who deny Our favours to them.",
            "bn": "কুলিদ'উল্লাযীনা যা'আমতুম মিন দূনিল্লাহ: বলুন, আল্লাহকে ছেড়ে যাদেরকে তোমরা (ইলাহ) মনে করো, তাদের ডাকো। এখানে এসে সূরা কাহিনি থেকে সরাসরি সম্বোধনে চলে যায়। একটু আগেই এসেছে দাউদ (আঃ) ও সুলাইমান (আঃ)-এর কথা, যাঁরা নিয়ামত পেয়ে শোকর করেছিলেন। এসেছে সাবার কথাও, যারা বাগান পেয়ে নাশোকরি করেছিল। তাবারী দুই কাহিনিকে একটি বাক্যে এই আদেশের সঙ্গে জুড়ে দেন। আমার বন্ধু আর আমার আনুগত্যকারীর সঙ্গে আমি এই করেছি, আর সাবা যখন আমার নিয়ামত নিয়ে অহংকার করল, তাদের সঙ্গে করেছি ওই। তাই হে মুহাম্মাদ, আপনার কওমের যারা তাদের উপর আমার নিয়ামত অস্বীকার করে, তাদের বলুন।"
          },
          {
            "en": "Al-Qurtubi makes the same link and says what the stories were for. What has been told of Dawud and Sulayman and of Saba, he writes, is among the traces of My power; so ask these idolaters whether their partners have power over any of that. Then he names the register of the command: hādhā khiṭābu tawbīkh, this is speech of rebuke. The summons is not an invitation to try again. It sets the claimed gods beside the acts just narrated and lets the distance between them speak.",
            "bn": "কুরতুবীও একই সংযোগ টানেন, আর বলে দেন কাহিনিগুলো কেন এসেছে। দাউদ, সুলাইমান আর সাবার যে ঘটনা বলা হলো, তাঁর ভাষায় তা আমার কুদরতের নিদর্শন। কাজেই এই মুশরিকদের জিজ্ঞেস করুন, তাদের শরীকদের কি এর কোনো কিছুর উপর ক্ষমতা আছে? তারপর তিনি আদেশটির সুরও চিনিয়ে দেন: হাযা খিতাবু তাওবীখ, এ হলো তিরস্কারের ভাষা। আবার চেষ্টা করে দেখার দাওয়াত এটি নয়। দাবি করা উপাস্যদের আয়াত দাঁড় করিয়ে দেয় সদ্য বর্ণিত কাজগুলোর পাশে। তারপর দুয়ের মাঝের দূরত্বই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Words Held Back",
          "bn": "যে কথা উহ্য রাখা হলো"
        },
        "p": [
          {
            "en": "Call them, but to do what? The verse does not say, and the commentators fill the gap. Al-Qurtubi says fīhi iḍmār, something is held unspoken, and supplies it: call those you claimed were gods besides Allah, to benefit you or to ward off what Allah has decreed against you, for they own none of that. Al-Baghawi also finds a ḥadhf, an omission, and fills it differently: call them to lift the harm that came down on you in the years of hunger.",
            "bn": "ডাকতে বলা হলো, কিন্তু কিসের জন্য? আয়াত তা বলে না, আর তাফসীরকারেরা সেই ফাঁকটা পূরণ করেন। কুরতুবী বলেন, ফীহি ইদমার, এখানে একটা কথা উহ্য আছে। তিনি তা খুলে বলেন: যাদের তোমরা আল্লাহকে ছেড়ে ইলাহ মনে করো, তাদের ডাকো, যেন তারা তোমাদের উপকার করে, কিংবা আল্লাহ তোমাদের উপর যা ফয়সালা করেছেন তা ঠেকিয়ে দেয়। তারা এর কিছুরই মালিক নয়। বাগাভীও এখানে হাযফ, অর্থাৎ বাদ পড়া কথা দেখেন, তবে পূরণ করেন অন্যভাবে: দুর্ভিক্ষের বছরগুলোতে তোমাদের উপর যে কষ্ট নেমেছিল, তা দূর করতে তাদের ডাকো।"
          },
          {
            "en": "At-Tabari's filling draws on the two stories. Ask them, he says, to do for you some of what We did with those whose affair We described, whether favour given or hope cut off; if they cannot, know that you are in falsehood, because partnership in lordship is neither fitting nor allowed. The Muyassar makes it practical: turn to them in your needs, for they will not answer you. As-Sa'di says the command binds the idolaters to the helplessness of their gods. Each filling names a different object, and each ends in the same silence.",
            "bn": "তাবারী শূন্যস্থানটা পূরণ করেন আগের দুই কাহিনি থেকে। তাঁর ভাষায়: যাদের কথা আমি বললাম, তাদের সঙ্গে আমি যা করেছি, নিয়ামত দেওয়া হোক বা আশা ছিন্ন করা, তার কিছু তোমাদের জন্য করে দিতে বলো ওদের। না পারলে জেনে রাখো, তোমরা বাতিলের উপর আছ। কারণ রুবূবিয়্যাতে শরীক থাকা শোভনও নয়, বৈধও নয়। মুয়াসসার কথাটাকে দৈনন্দিন জীবনে নামিয়ে আনে: প্রয়োজনে ওদের কাছে যাও, ওরা তোমাদের ডাকে সাড়া দেবে না। সা'দী বলেন, এই আদেশ মুশরিকদের তাদের উপাস্যের অক্ষমতার সামনে বেঁধে দেয়। প্রত্যেকে আলাদা উদ্দেশ্যের কথা বলেন, কিন্তু সবার শেষেই একই নীরবতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lighter Than a Small Ant",
          "bn": "ছোট্ট পিঁপড়ার চেয়েও হালকা"
        },
        "p": [
          {
            "en": "Then the first denial: lā yamlikūna mithqāla dharratin fi's-samāwāti wa lā fi'l-arḍ, they do not own an atom's weight in the heavens or on the earth. The Muyassar glosses mithqāl dharra as wazn namla ṣaghīra, the weight of a small ant. The verse takes the smallest weight there is and denies them even that. The same measure is used in 34:3, where not an atom's weight in the heavens or on the earth escapes Allah's knowledge. He misses nothing of the smallest thing; they own nothing of it.",
            "bn": "তারপর প্রথম অস্বীকার: লা ইয়ামলিকূনা মিসকালা যাররাতিন ফিস সামাওয়াতি ওয়ালা ফিল আরদ, আসমানে বা যমীনে তারা অণু পরিমাণ কিছুরও মালিক নয়। মুয়াসসার মিসকালা যাররার অর্থ করে ওয়াযনু নামলাতিন সাগীরা, একটা ছোট্ট পিঁপড়ার ওজন। যত ছোট ওজন কল্পনা করা যায়, আয়াত সেটাই তুলে ধরে, আর তাদের সেটুকু মালিকানাও অস্বীকার করে। একই মাপ এসেছে ৩৪:৩ আয়াতে। সেখানে বলা হয়েছে, আসমান বা যমীনের অণু পরিমাণ কিছুও আল্লাহর জ্ঞানের বাইরে থাকে না। সবচেয়ে ছোট জিনিসের কিছুই তাঁর অজানা নয়, আর ওরা তার কিছুরই মালিক নয়।"
          },
          {
            "en": "At-Tabari spells out what they fail to own: min khayrin wa lā sharrin wa lā ḍarrin wa lā naf', neither good nor evil, neither harm nor benefit. Al-Baghawi gives the same four words. At-Tabari then asks the question the clause invites: fa-kayfa yakūnu ilāhan man kāna kadhālik, so how can one be a god who is like that? Ibn Kathir sets 35:13 beside it, where those called on besides Him own not even a qiṭmīr. Two verses, two of the smallest measures, and the same verdict.",
            "bn": "তাবারী খুলে বলেন, কিসের মালিক তারা নয়: মিন খাইরিন ওয়ালা শাররিন ওয়ালা দাররিন ওয়ালা নাফ', ভালো-মন্দ কিছুর নয়, ক্ষতি বা উপকার কোনোটিরই নয়। বাগাভীও এই চারটি শব্দই আনেন। তারপর তাবারী সেই প্রশ্ন তোলেন, যা বাক্যটি নিজেই জাগায়: ফাকাইফা ইয়াকূনু ইলাহান মান কানা কাযালিক, যার অবস্থা এমন, সে ইলাহ হয় কী করে? ইবন কাসীর এর পাশে রাখেন ৩৫:১৩ আয়াত, যেখানে বলা হয়েছে, তাঁকে ছেড়ে যাদের ডাকা হয়, তারা একটা কিতমীরেরও মালিক নয়। দুই আয়াতে দুই সবচেয়ে ছোট মাপ, আর রায় একটাই।"
          },
          {
            "en": "As-Sa'di reads the first clause as already covering two kinds of holding. They own nothing 'alā wajhi'l-istiqlāl, on their own, nor 'alā wajhi'l-ishtirāk, by way of partnership; wa li-hādhā qāla, and that is why He went on to say that they have no share in either. Ibn Kathir places the same pair, on their own and as partners, on that second clause instead. Both kinds of holding are named, so that a claim cannot hide behind the other.",
            "bn": "সা'দীর মতে প্রথম বাক্যেই দুই ধরনের মালিকানা অস্বীকার করা হয়েছে। তারা 'আলা ওয়াজহিল ইসতিকলাল, এককভাবে কিছুর মালিক নয়, আবার 'আলা ওয়াজহিল ইশতিরাক, অংশীদার হিসেবেও নয়। তিনি বলেন, ওয়া লিহাযা কালা, এ জন্যই আল্লাহ এরপর বলেছেন যে এ দুয়ে তাদের কোনো ভাগ নেই। ইবন কাসীর এই জোড়াটিকে, অর্থাৎ একক ও যৌথ মালিকানাকে, বসান পরের বাক্যের ব্যাখ্যায়। দুই ধরনের মালিকানাই নাম ধরে বলা হলো, যাতে একটার আড়ালে অন্যটার দাবি লুকাতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Divided Nor Shared",
          "bn": "ভাগ করাও নয়, যৌথও নয়"
        },
        "p": [
          {
            "en": "Wa mā lahum fīhimā min shirk: and they have no share in either. Al-Baghawi glosses shirk simply as shirka, partnership. At-Tabari gives the clause its sharpest reasoning. Ownership of owned things, he says, belongs to an owner in only two ways: maqsūman, divided, so that each holds a marked portion, or mushā'an, held in common, so that each holds an undivided share of the whole. These gods own not the weight of an atom either way, lā mushā'an wa lā maqsūman.",
            "bn": "ওয়ামা লাহুম ফীহিমা মিন শিরক: এ দুয়ে তাদের কোনো ভাগ নেই। বাগাভী শিরকের অর্থ করেন সরাসরি শিরকা, অংশীদারত্ব। তাবারী এ বাক্যের সবচেয়ে ধারালো যুক্তিটা দেন। তাঁর কথায়, মালিকানাধীন জিনিসে মালিকের মালিকানা থাকে মাত্র দুইভাবে। হয় মাকসূম, ভাগ করা, যেখানে প্রত্যেকের অংশ চিহ্নিত। নয়তো মুশা', যৌথ, যেখানে প্রত্যেকের ভাগ গোটা জিনিসে ছড়িয়ে থাকে, আলাদা করা থাকে না। এই উপাস্যরা কোনোভাবেই অণু পরিমাণ কিছুর মালিক নয়, লা মুশা'আন ওয়ালা মাকসূমান, যৌথভাবেও নয়, ভাগ করেও নয়।"
          },
          {
            "en": "His conclusion comes as a question: so how can one who is like this be a partner to the One who owns all of it? The clause closes a line of retreat. Someone pressed on the first clause might say his god owns nothing alone but holds a part jointly with Allah. On at-Tabari's account a joint holding would still be a holding, and there is none. As-Sa'di puts it briefly: lā shirka qalīl wa lā kathīr, no share, small or great. In 35:40 the same denial returns as a question: have they a share in the heavens?",
            "bn": "তাবারীর উপসংহারও একটা প্রশ্ন: যার অবস্থা এমন, সে কী করে তাঁর শরীক হয়, যিনি এর সব কিছুর মালিক? এ বাক্য পিছু হটার একটা পথ বন্ধ করে দেয়। প্রথম বাক্যে কোণঠাসা হয়ে কেউ বলতে পারত, আমার উপাস্য একা কিছুর মালিক নয় বটে, তবে আল্লাহর সঙ্গে যৌথভাবে একটা অংশ তার আছে। তাবারীর হিসাবে যৌথ মালিকানাও তো মালিকানা, আর সেটাও নেই। সা'দী কথাটা বলেন সংক্ষেপে: লা শিরকা কালীলুন ওয়ালা কাসীর, কম-বেশি কোনো ভাগই নেই। ৩৫:৪০ আয়াতে একই অস্বীকার ফিরে আসে প্রশ্নের রূপে: আসমানে কি তাদের কোনো অংশ আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "No Minister Beside the King",
          "bn": "বাদশাহর পাশে কোনো উজির নেই"
        },
        "p": [
          {
            "en": "Wa mā lahu minhum min ẓahīr: and He has no helper from among them. Here the pronoun turns. The first two clauses spoke of what they have; this one speaks of what He has, and denies that He has anything from them. Qatada, in the chain at-Tabari gives, glosses ẓahīr as min 'awnin bi-shay', any help in anything, and Ibn Kathir relays Qatada's gloss in nearly the same words.",
            "bn": "ওয়ামা লাহু মিনহুম মিন যাহীর: আর তাদের মধ্যে কেউ তাঁর সাহায্যকারী নয়। এখানে সর্বনামের দিক বদলে যায়। প্রথম দুই বাক্য বলেছিল তাদের কী আছে। এ বাক্য বলে তাঁর কী আছে, আর জানিয়ে দেয়, তাদের কাছ থেকে তিনি কিছুই পান না। তাবারী যে সনদে কাতাদার কথা আনেন, তাতে কাতাদা যাহীরের অর্থ করেন মিন 'আওনিন বিশাই', কোনো বিষয়ে কোনো সাহায্য। ইবন কাসীরও কাতাদার এই ব্যাখ্যা প্রায় একই শব্দে উদ্ধৃত করেন।"
          },
          {
            "en": "At-Tabari explains why the clause is needed after the other two. Allah has no helper among them in creating any of it or in preserving it, since they own nothing of it, in common or divided, fa-yuqālu: huwa laka sharīk, so that it might be said: he is a partner to you, because he helped, even if he owns nothing. A helper who owns nothing could still claim a partner's standing by his service. The verse denies the service too. Al-Qurtubi and the Muyassar draw the consequence: Allah alone brings things into being, so He alone is worshipped.",
            "bn": "অন্য দুই বাক্যের পর এ বাক্যের দরকার কেন, তাবারী তা ব্যাখ্যা করেন। এর কিছু সৃষ্টি করায় বা রক্ষা করায় তাদের কেউ আল্লাহর সাহায্যকারী নয়, কারণ যৌথভাবে বা ভাগ করে, কোনোভাবেই তারা এর কিছুর মালিক নয়। নইলে বলা যেত, ফায়ুকালু: হুয়া লাকা শারীক, সে তোমার শরীক, কারণ সে সাহায্য করেছে, মালিক না হলেও। যে কিছুর মালিক নয়, সেও সেবার জোরে শরীকের মর্যাদা দাবি করতে পারত। আয়াত সেই সেবাটাও অস্বীকার করে। কুরতুবী আর মুয়াসসার এর ফল টেনে বলেন: অস্তিত্ব দান করেন একমাত্র আল্লাহ, তাই ইবাদতও একমাত্র তাঁরই।"
          },
          {
            "en": "As-Sa'di frames the clause as the answer to an objection he voices himself. It remains for someone to say: even so, they may be a'wān, aides, to the Owner, and wuzarā', His ministers, so calling on them is useful; because the king needs them, they settle the needs of whoever attaches himself to them. Allah denied this rank as well, he says: He has among them no mu'āwin wa wazīr, no assistant or minister to help Him in the kingdom and its ordering. Ibn Kathir turns it around: all creation is fuqarā' ilayh, in need of Him, and 'abīd ladayh, slaves before Him.",
            "bn": "সা'দী এ বাক্যকে দেখেন একটা আপত্তির জবাব হিসেবে, যে আপত্তি তিনি নিজেই তুলে ধরেন। কেউ বলতে পারে, তবু তো তারা মালিকের আ'ওয়ান, সহকারী, আর উযারা, তাঁর উজির হতে পারে। তাহলে তাদের ডাকা কাজে আসবে, কারণ বাদশাহর তাদের দরকার, আর সেই সুবাদে তারা তাদের সঙ্গে যারা লেগে থাকে, তাদের প্রয়োজন মিটিয়ে দেয়। সা'দী বলেন, আল্লাহ এই স্তরটাও অস্বীকার করেছেন: রাজত্ব ও পরিচালনায় সাহায্য করার মতো কোনো মু'আউয়িন বা উজির তাদের মধ্যে তাঁর নেই। ইবন কাসীর কথাটা উল্টো দিক থেকে বলেন: সমগ্র সৃষ্টি ফুকারা ইলাইহি, তাঁর মুখাপেক্ষী, আর 'আবীদুন লাদাইহি, তাঁর সামনে বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Intercession Was Left",
          "bn": "বাকি ছিল শুধু সুপারিশ"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at this verse. His comment on 34:23 opens: fa-lam yabqa illa'sh-shafā'a, so nothing was left but intercession, and He denied that with the words, intercession avails nothing with Him except for whomever He permits. Then he names the whole sequence. These are the kinds of ta'alluqāt, attachments, by which idolaters cling to their rivals and idols, whether humans, trees or other things. Allah cut them all and showed them void, in a way that severs the stuff of shirk and cuts its roots.",
            "bn": "সা'দী এ আয়াতে থেমে যান না। ৩৪:২৩ আয়াতের ব্যাখ্যা তিনি শুরু করেন এভাবে: ফালাম ইয়াবকা ইল্লাশ শাফা'আ, বাকি রইল শুধু সুপারিশ। আল্লাহ সেটাও নাকচ করে দিলেন এই কথায়: তিনি যাকে অনুমতি দেন, সে ছাড়া তাঁর কাছে কারও সুপারিশ কাজে আসে না। তারপর তিনি পুরো ধারাটির নাম দেন। এগুলো হলো সেই তা'আল্লুকাত, আঁকড়ে ধরার নানা অবলম্বন, যা দিয়ে মুশরিকরা তাদের মানুষ, গাছ বা অন্য কোনো উপাস্য আর মূর্তির সঙ্গে লেগে থাকে। আল্লাহ সবগুলো কেটে দিয়েছেন, এগুলোর অসারতা এমনভাবে দেখিয়েছেন যে শিরকের রসদ ফুরিয়ে যায়, শিকড় কাটা পড়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 34:22 and 34:23 together, reads the same denials as answers to three different groups. The first, which it calls the most absurd, held the stone idols to be partners of Allah in all His powers, and the opening of 34:22 refutes them. The second held the idols to be His helpers in managing the universe, and the last clause of the verse answers them. The third claimed neither, only that the idols were so close to Allah that their intercession was always approved, and 34:23 refutes that.",
            "bn": "মাআরিফুল কুরআন ৩৪:২২ ও ৩৪:২৩ আয়াত একসঙ্গে আলোচনা করে, আর একই অস্বীকারগুলোকে দেখে তিনটি দলের তিনটি জবাব হিসেবে। প্রথম দল, যাদের ধারণাকে সে সবচেয়ে অযৌক্তিক বলে, পাথরের মূর্তিকে আল্লাহর সব ক্ষমতায় তাঁর শরীক মনে করত। ৩৪:২২ আয়াতের শুরুর অংশ তাদের খণ্ডন করে। দ্বিতীয় দল মূর্তিগুলোকে বিশ্বজগৎ পরিচালনায় আল্লাহর সাহায্যকারী মনে করত। আয়াতের শেষ বাক্য তাদের জবাব। তৃতীয় দল এর কোনোটাই দাবি করত না। তারা শুধু বলত, মূর্তিগুলো আল্লাহর এত কাছের যে তাদের সুপারিশ সব সময় কবুল হয়। ৩৪:২৩ আয়াত সেই ধারণা খণ্ডন করে।"
          },
          {
            "en": "The two framings differ in shape. As-Sa'di reads one ladder of retreats in the reasoning of a worshipper; Ma'arif reads three separate creeds, each with its own reply. Both end at the next verse, and intercession by His leave belongs to it, together with the report from al-Bukhari that Ibn Kathir brings there on the angels who hear His word. No commentary fetched for 34:22 attaches a hadith to this verse itself.",
            "bn": "দুই ব্যাখ্যার কাঠামো আলাদা। সা'দী দেখেন একজন উপাসকের মনের ভেতর পিছু হটার একটা সিঁড়ি। মাআরিফ দেখে তিনটি আলাদা বিশ্বাস, প্রত্যেকটির আলাদা জবাব। দুটোই গিয়ে থামে পরের আয়াতে। আল্লাহর অনুমতিসাপেক্ষ সুপারিশের আলোচনা সেই আয়াতেরই। ইবন কাসীর বুখারী থেকে ফেরেশতাদের তাঁর বাণী শোনার যে বর্ণনা আনেন, সেটাও ওই আয়াতের ব্যাখ্যায়। ৩৪:২২ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hope Beneath the Calling",
          "bn": "ডাকের পেছনের আশা"
        },
        "p": [
          {
            "en": "As-Sa'di then names what the denials are aimed at. The idolater calls on and worships other than Allah only li-mā yarjū minhu mina'n-naf', for the benefit he hopes from it, and that hope is what brought him to shirk. So if whatever he calls on owns no benefit or harm, is no partner of the Owner, no aide or helper to the Owner, and cannot intercede without the Owner's leave, then such calling and such worship is error in reason and void in the law.",
            "bn": "সা'দী এরপর বলে দেন, এই অস্বীকারগুলোর লক্ষ্য কী। মুশরিক আল্লাহ ছাড়া অন্যকে ডাকে আর তার ইবাদত করে লিমা ইয়ারজূ মিনহু মিনান নাফ', তার কাছ থেকে যে উপকারের আশা করে, সেই জন্য। এই আশাই তাকে শিরকে টেনে আনে। কাজেই যাকে সে ডাকে, সে যদি উপকার-ক্ষতির মালিক না হয়, মালিকের শরীক না হয়, মালিকের সহকারী বা সাহায্যকারী না হয়, আর মালিকের অনুমতি ছাড়া সুপারিশও করতে না পারে, তাহলে এমন ডাক আর এমন ইবাদত বুদ্ধির বিচারে গোমরাহি, শরীয়তের বিচারে বাতিল।"
          },
          {
            "en": "This moves the verse from idols to the heart. On as-Sa'di's reading no one turns to a stone for its own sake; he turns to what he hopes it will bring. So the verse argues with the hope, and it does so by inventory: ownership, share, help, and in the next verse intercession, every place a hope might rest. As-Sa'di adds that the seeker's aim turns back on him. He wanted benefit from them, and what Allah shows him is its falseness and its absence, and in other verses its harm.",
            "bn": "এ ব্যাখ্যা আয়াতটিকে মূর্তি থেকে সরিয়ে আনে মনের ভেতরে। সা'দীর পাঠে কেউ পাথরের দিকে পাথরের জন্য ফেরে না। ফেরে এই আশায় যে সে কিছু এনে দেবে। তাই আয়াত তর্ক করে সেই আশার সঙ্গে, আর করে একটা একটা করে হিসাব মিলিয়ে: মালিকানা, অংশীদারত্ব, সাহায্য, আর পরের আয়াতে সুপারিশ। আশা যেখানে যেখানে ভর দিতে পারে, সব জায়গা। সা'দী যোগ করেন, খোঁজকারীর উদ্দেশ্য উল্টে তার উপরই ফিরে আসে। সে চেয়েছিল উপকার, আর আল্লাহ তাকে দেখিয়ে দেন সেই উপকার মিথ্যা, আসলে তার অস্তিত্বই নেই। অন্য আয়াতে দেখান, তা বরং ক্ষতি।"
          },
          {
            "en": "A believer can run the same inventory on himself. The hopes that compete with Allah are rarely carved images. They are an employer whose goodwill seems to decide one's living, a doctor treated as if the cure were his, a balance in the bank that feels like safety. Using such means is not what the verse condemns. Its question is whether I have quietly given one of them ownership, a share, or the post of a helper Allah needs. If I have, the verse takes that back.",
            "bn": "একজন মুমিন নিজের উপরও এই হিসাব চালাতে পারেন। আল্লাহর সঙ্গে পাল্লা দেয় এমন আশাগুলো সাধারণত খোদাই করা মূর্তি নয়। হতে পারে এমন কোনো মালিক, যার সন্তুষ্টিই যেন রুটি-রুজির ফয়সালা করে। হতে পারে এমন ডাক্তার, যাকে দেখা হয় যেন আরোগ্য তাঁরই হাতে। কিংবা ব্যাংকের এমন অঙ্ক, যাকেই নিরাপত্তা মনে হয়। এসব মাধ্যম কাজে লাগানোকে আয়াত দোষ দেয় না। আয়াতের প্রশ্ন হলো, আমি কি চুপিসারে এদের কাউকে মালিকানা দিয়ে ফেলেছি, ভাগ দিয়ে ফেলেছি, কিংবা এমন সহকারীর পদ দিয়েছি, যেন আল্লাহর তাকে দরকার? দিয়ে থাকলে আয়াত তা ফিরিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Challenge, Not a Licence",
          "bn": "চ্যালেঞ্জ, অনুমতিপত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses the idolaters of the Prophet's ﷺ own time, whom al-Baghawi names as the disbelievers of Makkah, and it describes what the text describes: the helplessness of the gods they called on. It licenses nothing against any living person or community. It gives no one a warrant to mock what others revere or to harm those who revere it. The Prophet ﷺ is told to say, and the argument does the rest.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতের সম্বোধন নবী ﷺ-এর সমকালের মুশরিকদের প্রতি, বাগাভী যাদের বলেন মক্কার কাফির। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: তারা যাদের ডাকত, সেই উপাস্যদের অক্ষমতা। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অন্যরা যাকে সম্মান করে, তাকে উপহাস করার বা সেই মানুষদের ক্ষতি করার কোনো ছাড়পত্র এখানে নেই। নবী ﷺ-কে বলা হয়েছে কথাটা বলতে, বাকিটা যুক্তিই করে।"
          },
          {
            "en": "Notice also whom the Muyassar lists among those called on: al-aṣnām wa'l-malā'ika wa'l-bashar, idols, angels and human beings. The verse denies them all ownership, share and the place of a helper. It does not thereby lower the angels or the righteous; it takes from them only what was never theirs. Ibn Kathir opens with the verse's purpose: Allah makes clear that He is the one God with no peer and no partner, al-mustaqill bi'l-amri waḥdah, alone in command, with none to share, contest or oppose. Whoever else is called on, the heavens and the earth answer to One.",
            "bn": "আরও খেয়াল করুন, মুয়াসসার কাদের নাম নেয়, যাদের ডাকা হয়: আল-আসনাম ওয়াল মালাইকা ওয়াল বাশার, মূর্তি, ফেরেশতা আর মানুষ। আয়াত এদের সবার মালিকানা, অংশীদারত্ব আর সাহায্যকারীর আসন অস্বীকার করে। এতে ফেরেশতা বা নেককার মানুষের মর্যাদা কমে না। যা কখনো তাদের ছিল না, আয়াত শুধু সেটুকুই তাদের থেকে সরিয়ে নেয়। ইবন কাসীর ব্যাখ্যা শুরু করেন আয়াতের উদ্দেশ্য দিয়ে: আল্লাহ স্পষ্ট করে দেন যে তিনিই একমাত্র ইলাহ, যাঁর কোনো সমকক্ষ নেই, শরীক নেই। আল-মুসতাকিল্লু বিল আমরি ওয়াহদাহ, সব বিষয়ে তিনি একাই ফয়সালাকারী, তাঁর সঙ্গে ভাগ বসানোর, বিবাদ করার বা বিরোধিতা করার কেউ নেই। আর যাকেই ডাকা হোক, আসমান আর যমীন জবাবদিহি করে শুধু একজনের কাছে।"
          }
        ]
      }
    ]
  },
  "34:23": {
    "sections": [
      {
        "h": {
          "en": "One Hope Still Standing",
          "bn": "টিকে থাকা একটিমাত্র আশা"
        },
        "p": [
          {
            "en": "Wa la tanfa'u ash-shafa'atu 'indahu illa li-man adhina lah: intercession does not benefit with Him, except for one whom He permits. The verse before, 34:22, denied the claimed gods an atom's weight of ownership, any share, and any part as a helper. One hope was still standing: that they might at least put in a word. The reflection on 34:22 tells how the chain of denials closes. The subject here is the rule itself, and the scene of awe after it.",
            "bn": "ওয়ালা তানফা'উশ শাফা'আতু ইনদাহূ ইল্লা লিমান আযিনা লাহ: তাঁর কাছে সুপারিশ কাজে আসে না, তবে যাকে তিনি অনুমতি দেন তার কথা আলাদা। আগের আয়াত ৩৪:২২ বলে দিয়েছে, যাদের উপাস্য বানানো হয়েছে তারা অণু পরিমাণ কিছুর মালিক নয়, শরীক নয়, সাহায্যকারীও নয়। তখনো একটা আশা টিকে ছিল: তারা অন্তত দুটো কথা তো বলে দিতে পারে। একের পর এক অস্বীকার কীভাবে পূর্ণ হলো, তা আছে ৩৪:২২ আয়াতের আলোচনায়। এখানকার বিষয় খোদ নিয়মটা, আর তার পরের সেই ভয়-জাগানো দৃশ্য।"
          },
          {
            "en": "Al-Baghawi says the words were spoken to give the lie to people who said: these are our intercessors with Allah. At-Tabari turns the rule into a question put to them. Intercession benefits nobody with Allah except those for whom He gives leave, and He gives no friend of His leave to plead for those who disbelieve in Him. How then, he asks the idolaters, can you worship others besides Allah, claiming that they bring you nearer to Him and plead for you?",
            "bn": "বাগাভী বলেন, কথাটা এসেছে তাদের মিথ্যা ধরিয়ে দিতে, যারা বলত: এরা আল্লাহর কাছে আমাদের সুপারিশকারী। তাবারী নিয়মটাকে তাদের সামনে প্রশ্ন বানিয়ে রাখেন। আল্লাহ যার জন্য অনুমতি দেন, সে ছাড়া কারও কাজে সুপারিশ আসে না। আর যারা তাঁকে অস্বীকার করে, তাদের জন্য সুপারিশের অনুমতি তিনি তাঁর কোনো প্রিয় বান্দাকেই দেন না। তাহলে, মুশরিকদের তিনি জিজ্ঞেস করেন, আল্লাহকে ছেড়ে অন্যের ইবাদত করো কী করে, আর দাবি করো যে তারা তোমাদের তাঁর কাছে পৌঁছে দেবে, তোমাদের হয়ে সুপারিশ করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Given the Leave",
          "bn": "অনুমতিটা আসলে কার"
        },
        "p": [
          {
            "en": "The phrase li-man adhina lah can point to two people: whoever pleads, or whoever is pleaded for. At-Tabari first says it is al-mashfu' lahu, the person interceded for; yet when he sums up the verse at the end, he words it as the person permitted to intercede. Al-Qurtubi says it may go back to the intercessors or to those they plead for. Al-Baghawi gives the leave to intercede first, then allows the other sense.",
            "bn": "লিমান আযিনা লাহ কথাটা দুজনের দিকে যেতে পারে: যে সুপারিশ করে, কিংবা যার জন্য সুপারিশ করা হয়। তাবারী প্রথমে বলেন, এ হলো আল-মাশফূ' লাহু, যার জন্য সুপারিশ। অথচ শেষে আয়াতের সারকথা বলার সময় তাঁর ভাষায় সে হয়ে যায় সুপারিশের অনুমতি পাওয়া ব্যক্তি। কুরতুবী বলেন, কথাটা সুপারিশকারীদের দিকেও ফিরতে পারে, যাদের জন্য সুপারিশ তাদের দিকেও। বাগাভী আগে বলেন সুপারিশ করার অনুমতির কথা, তারপর অন্য অর্থটিরও সুযোগ রাখেন।"
          },
          {
            "en": "The verb is recited in two accepted ways: adhina, He permitted, and udhina, permission was given. Al-Qurtubi and al-Baghawi name Abu 'Amr, Hamza and al-Kisa'i for the second. Al-Qurtubi adds that the permitter is Allah either way. Ibn Kathir gives the reason behind the rule: because of His greatness and majesty, nobody dares to intercede with Him about anything until He has given leave.",
            "bn": "ক্রিয়াটি দুটি স্বীকৃত কিরাআতে পড়া হয়: আযিনা, তিনি অনুমতি দিয়েছেন, আর উযিনা, অনুমতি দেওয়া হয়েছে। দ্বিতীয়টির জন্য কুরতুবী ও বাগাভী আবু আমর, হামযা ও কিসাঈর নাম নেন। কুরতুবী যোগ করেন, দুই পাঠেই অনুমতিদাতা আল্লাহ। নিয়মটার পেছনের কারণ বলেন ইবন কাসীর: আল্লাহর মহত্ত্ব আর প্রতাপের সামনে কেউ কোনো বিষয়ে সুপারিশের সাহসই করে না, যতক্ষণ না তিনি অনুমতি দেন।"
          },
          {
            "en": "He sets three verses beside it, 2:255, 53:26 and 21:28, each with its own reflection. Then he gives the highest example. The Prophet ﷺ, whom he calls the greatest intercessor with Allah, will fall in prostration when he stands to plead for all creation, and remain so for as long as Allah wills, until he is told to raise his head and intercede. The reflection on 39:44 has al-Bukhari's wording of such a report.",
            "bn": "এর পাশে তিনি তিনটি আয়াত রাখেন: ২:২৫৫, ৫৩:২৬ ও ২১:২৮। প্রতিটির আলাদা আলোচনা আছে। তারপর আনেন সবচেয়ে বড় উদাহরণ। নবী ﷺ, যাঁকে তিনি বলেন আল্লাহর কাছে সবচেয়ে বড় সুপারিশকারী, সমস্ত সৃষ্টির জন্য সুপারিশে দাঁড়িয়ে সিজদায় পড়ে যাবেন। আল্লাহ যতক্ষণ চান ততক্ষণ সেভাবেই থাকবেন। তারপর তাঁকে বলা হবে মাথা তুলতে, সুপারিশ করতে। এমন এক বর্ণনা বুখারীর ভাষায় আছে ৩৯:৪৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Lifts Fear",
          "bn": "যে ক্রিয়া ভয় সরায়"
        },
        "p": [
          {
            "en": "Hatta idha fuzzi'a 'an qulubihim: until, when terror is lifted from their hearts. The word is built on faza', fright, yet here it says that fright has gone. At-Tabari explains: until it is cleared from their hearts, and the terror is removed from them and leaves. He reports the gloss juliya, it was cleared, from Ibn 'Abbas (RA), and the same from Qatada. Al-Baghawi says the form means the taking away of fright.",
            "bn": "হাত্তা ইযা ফুযযি'আ আন কুলূবিহিম: অবশেষে যখন তাদের অন্তর থেকে ভয় সরিয়ে নেওয়া হয়। শব্দটি গড়া ফাযা' থেকে, মানে আতঙ্ক। অথচ এখানে তা বলছে, আতঙ্ক কেটে গেছে। তাবারীর ব্যাখ্যা: যখন তাদের অন্তর থেকে তা দূর হয়, ভয়টা সরে যায়, চলে যায়। তিনি ইবন আব্বাস (রাঃ) থেকে জুলিয়া, অর্থাৎ দূর করা হলো, এই অর্থ আনেন, কাতাদা থেকেও তা-ই। বাগাভী বলেন, শব্দের এই গঠন মানে ভয় দূর করা।"
          },
          {
            "en": "At-Tabari notes that the Arabs used the word in two opposite ways. The brave man to whom frightening matters are brought is called mufazza', and so is the coward who takes fright at everything. There is also a second accepted recitation, which al-Baghawi gives from Ibn 'Amir and Ya'qub: fazza'a, He lifted the terror. Al-Qurtubi says both mean the same, that the terror was removed. What the verse leaves unsaid is whose hearts these are, and there the commentators part.",
            "bn": "তাবারী জানান, আরবরা শব্দটি দুই উল্টো অর্থে ব্যবহার করত। ভয়ের ব্যাপার ঘটলে লোকে যে সাহসী মানুষের কাছে ছুটে যায়, তাকে বলে মুফাযযা'। আবার যে ভীরু সবকিছুতেই ভয় পায়, তাকেও বলে মুফাযযা'। এখানে আরেকটি স্বীকৃত কিরাআতও আছে, বাগাভী যা আনেন ইবন আমির ও ইয়াকূব থেকে: ফাযযা'আ, তিনি ভয় সরিয়ে দিলেন। কুরতুবী বলেন, দুটোর অর্থ একই: ভয় সরিয়ে নেওয়া হলো। আয়াত যা খুলে বলেনি তা হলো, এ অন্তরগুলো কাদের। তাফসীরকারদের পথ আলাদা হয় এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When Heaven Hears the Command",
          "bn": "আসমান যখন হুকুম শোনে"
        },
        "p": [
          {
            "en": "On the first view the hearts are the angels', and what overcomes them is hearing Allah speak the revelation. At-Tabari gives it from Ibn Mas'ud (RA) by way of ash-Sha'bi: when a matter arises with the Lord of the Throne, the angels below hear a sound like a chain dragged over smooth rock, and they swoon. When the terror has left their hearts they call to each other, what has your Lord said? And whoever wishes answers: the truth, and He is the Most High, the Most Great. Masruq's words are close to these, and at-Tabari cites Ibn 'Abbas (RA) for the angels too.",
            "bn": "প্রথম মতে অন্তরগুলো ফেরেশতাদের, আর তাঁরা অভিভূত হন আল্লাহকে ওহী বলতে শুনে। তাবারী এটি আনেন শা'বীর সূত্রে ইবন মাসউদ (রাঃ) থেকে: আরশের মালিকের কাছে কোনো বিষয় ঘটলে নিচের ফেরেশতারা এমন শব্দ শোনেন, যেন মসৃণ পাথরের উপর দিয়ে শিকল টানা হচ্ছে, আর তাঁরা বেহুঁশ হয়ে পড়েন। অন্তর থেকে ভয় চলে গেলে তাঁরা একে অন্যকে ডেকে বলেন, তোমাদের রব কী বললেন? যিনি চান তিনি জবাব দেন: সত্য, আর তিনিই সর্বোচ্চ, সবচেয়ে মহান। মাসরূকের কথাও এর কাছাকাছি, আর ফেরেশতাদের পক্ষে তাবারী ইবন আব্বাস (রাঃ)-এর বর্ণনাও আনেন।"
          },
          {
            "en": "The verse's own words stand in a hadith of the Prophet ﷺ about the angels. Al-Bukhari records it from Abu Hurayra (RA), once ending at these words (7481) and once, under this very verse, in a longer form (4800). In gist, when Allah decrees a matter in heaven the angels beat their wings in submission to His word, which sounds like a chain on rock; once fear leaves their hearts, the verse's question and answer follow. The reflection on 37:8 quotes the opening. The longer form goes on to the eavesdroppers, taken up at 15:18, 37:8 and 72:9; the last also gives Muslim's report of how the news passes down.",
            "bn": "আয়াতের নিজের শব্দগুলোই এসেছে ফেরেশতাদের নিয়ে নবী ﷺ-এর এক হাদীসে। বুখারী এটি এনেছেন আবু হুরায়রা (রাঃ) থেকে, একবার এই শব্দগুলো পর্যন্ত (৭৪৮১), আরেকবার ঠিক এ আয়াতের তাফসীরে, দীর্ঘ রূপে (৪৮০০)। সারকথা, আল্লাহ আসমানে কোনো বিষয়ের ফয়সালা করলে ফেরেশতারা তাঁর কথার সামনে নত হয়ে ডানা ঝাপটান, আর সেই কথার আওয়াজ যেন পাথরের উপর শিকল টানার মতো। অন্তর থেকে ভয় কেটে গেলে আসে আয়াতের সেই প্রশ্ন আর জবাব। হাদীসের শুরুটা উদ্ধৃত আছে ৩৭:৮ আয়াতের আলোচনায়। দীর্ঘ রূপে এরপর আসে আড়ি পেতে কথা চুরি করা শয়তানদের প্রসঙ্গ, যার আলোচনা আছে ১৫:১৮, ৩৭:৮ ও ৭২:৯ আয়াতে। আসমান থেকে আসমানে খবর নামার যে বর্ণনা মুসলিম এনেছেন, তা-ও আছে ৭২:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Has the Hour Come?",
          "bn": "কিয়ামত কি এসে গেল"
        },
        "p": [
          {
            "en": "Others keep the angels but give the terror a different cause: they fear that the Hour has come. At-Tabari has this from Qatada. Allah reveals to Jibril, and the angels take fright in case it is something of the Hour; once their hearts are cleared and they know it is not, they ask what their Lord has said. He records a third cause from ad-Dahhak, citing Ibn Mas'ud (RA): when the angels who record deeds are sent down, a loud sound is heard, and those below think it is the Hour and fall in prostration.",
            "bn": "কেউ কেউ ফেরেশতাদের কথাই বলেন, তবে ভয়ের কারণ বলেন অন্য: তাঁরা ভাবেন, কিয়ামত বুঝি এসে গেল। তাবারী এটি এনেছেন কাতাদা থেকে। আল্লাহ জিবরীলের কাছে ওহী পাঠান, আর ফেরেশতারা আতঙ্কিত হন, না জানি এটা কিয়ামতেরই কোনো ব্যাপার। অন্তর হালকা হলে, তা নয় জানতে পারলে, তাঁরা জিজ্ঞেস করেন, রব কী বললেন। তৃতীয় এক কারণ তিনি আনেন দাহহাক থেকে, যিনি ইবন মাসউদ (রাঃ)-এর বরাত দেন: মানুষের আমল লেখেন যে ফেরেশতারা, তাঁদের যখন নিচে পাঠানো হয় তখন প্রচণ্ড শব্দ শোনা যায়। নিচের ফেরেশতারা একে কিয়ামত ভেবে সিজদায় পড়ে যান।"
          },
          {
            "en": "Al-Baghawi ties this fear to one moment, from Muqatil, al-Kalbi and as-Suddi. Between 'Isa (AS) and Muhammad ﷺ there was a long interval in which the angels heard no revelation. When he was sent and they heard it again, they thought the Hour had come, because among the people of the heavens his coming is one of its signs. Then Jibril came down past heaven after heaven, and they raised their heads and asked. Al-Qurtubi has a similar account from al-Kalbi and Ka'b. These are early commentators' words, not a hadith.",
            "bn": "বাগাভী এই ভয়কে বাঁধেন একটা নির্দিষ্ট মুহূর্তের সঙ্গে, মুকাতিল, কালবী ও সুদ্দীর কথায়। ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মাঝে ছিল দীর্ঘ এক বিরতি, যখন ফেরেশতারা কোনো ওহী শোনেননি। আল্লাহ মুহাম্মাদ ﷺ-কে পাঠালেন, তাঁরা আবার ওহী শুনলেন, আর ভাবলেন কিয়ামত এসে গেছে। কারণ আসমানবাসীদের কাছে তাঁর আগমন কিয়ামতের অন্যতম আলামত। তারপর জিবরীল একের পর এক আসমান পেরিয়ে নামলেন, তাঁরা মাথা তুলে প্রশ্ন করলেন। কুরতুবী কাছাকাছি বিবরণ আনেন কালবী ও কা'ব থেকে। এগুলো আগের যুগের তাফসীরকারদের কথা, হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Hearts That Once Denied",
          "bn": "নাকি যে অন্তর অস্বীকার করেছিল"
        },
        "p": [
          {
            "en": "On the second view the hearts are the idolaters'. At-Tabari has it from Ibn Zayd: Shaytan is lifted away from their hearts and leaves them, with their false hopes and what misled them. This, he says, is about the children of Adam, at death; they affirm the truth when affirming it no longer helps. Al-Baghawi gives al-Hasan and Ibn Zayd together: as death comes down on them the angels ask what their Lord had said in the world, so that the proof against them is complete, and they answer, the truth.",
            "bn": "দ্বিতীয় মতে অন্তরগুলো মুশরিকদের। তাবারী এটি এনেছেন ইবন যায়দ থেকে: শয়তান তাদের অন্তর থেকে সরে যায়, তাদের ছেড়ে চলে যায়। সঙ্গে যায় তাদের মিথ্যা আশা, আর যা কিছু তাদের পথ ভোলাত। তাঁর কথায়, এ হলো আদম-সন্তানদের ব্যাপার, মৃত্যুর সময়ের। তারা তখন সত্য স্বীকার করে, যখন স্বীকারে আর কোনো লাভ নেই। বাগাভী হাসান ও ইবন যায়দের কথা একসঙ্গে আনেন: তাদের উপর মৃত্যু নেমে এলে ফেরেশতারা জিজ্ঞেস করেন, দুনিয়ায় তোমাদের রব কী বলেছিলেন? উদ্দেশ্য, তাদের বিরুদ্ধে প্রমাণ যেন পূর্ণ হয়। তারা বলে, সত্য।"
          },
          {
            "en": "Others look to the Day itself. Mujahid said the cover is lifted from their hearts on the Day of Resurrection. At-Tabari quotes him only on the meaning of the verb, before the dispute over whose hearts; Ibn Kathir and al-Qurtubi list him with those who mean the idolaters. Ibn Kathir describes that view as covering both moments, the approach of death and the Day, when they wake from the heedlessness they lived in and their minds come back to them.",
            "bn": "কেউ তাকান খোদ কিয়ামতের দিনের দিকে। মুজাহিদ বলেন, কিয়ামতের দিন তাদের অন্তর থেকে পর্দা সরিয়ে দেওয়া হবে। তাবারী তাঁর কথা আনেন শুধু ক্রিয়ার অর্থ বোঝাতে, অন্তর কাদের সেই মতভেদ শুরু হওয়ার আগে। আর ইবন কাসীর ও কুরতুবী তাঁকে রাখেন তাঁদের দলে, যাঁরা মুশরিকদের কথা বোঝেন। ইবন কাসীরের বিবরণে এ মত দুটি মুহূর্তকেই ধরে: মৃত্যু যখন কাছে, আর কিয়ামতের দিন, যখন তারা দুনিয়ার গাফলতি থেকে জেগে ওঠে আর হুঁশ ফিরে পায়।"
          },
          {
            "en": "As-Sa'di puts this reading first. On the Day, when the terror leaves the idolaters and their minds return, they are asked about their state in the world and their denial, and they admit that what Allah said, and His messengers conveyed, is the truth. His ground is the wording: the idolaters are mentioned there, and a pronoun as a rule goes back to the nearest thing mentioned. He calls this meaning the more apparent, as the context shows, and then sets out the angels as a second possibility.",
            "bn": "সা'দী এ ব্যাখ্যাটাই আগে রাখেন। কিয়ামতের দিন মুশরিকদের ভয় কেটে গেলে, হুঁশ ফিরলে, তাদের জিজ্ঞেস করা হবে দুনিয়ায় তাদের অবস্থা আর অস্বীকার নিয়ে। তখন তারা মেনে নেবে, আল্লাহ যা বলেছেন আর তাঁর রাসূলরা যা জানিয়েছেন, তা-ই সত্য। তাঁর ভিত্তি আয়াতের শব্দ: এখানে উল্লেখ আছে মুশরিকদেরই, আর সর্বনাম সাধারণত ফেরে সবচেয়ে কাছে যার উল্লেখ, তার দিকে। তিনি বলেন, এ অর্থ বেশি স্পষ্ট, আগের-পরের কথা এ দিকেই ইঙ্গিত করে। তারপর দ্বিতীয় সম্ভাবনা হিসেবে আনেন ফেরেশতাদের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Grounds, Side by Side",
          "bn": "পাশাপাশি দুই যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari states his own preference. The most fitting view, he says, is what ash-Sha'bi reported from Ibn Mas'ud (RA), that these are the angels. His ground is a report from the Prophet ﷺ which he himself holds to be sound and to support it. Ibn Kathir notes that choice and firmly agrees, citing the hadiths and early reports. The Muyassar gives the angels alone. As-Sa'di finds the idolaters the more apparent sense. So at-Tabari and Ibn Kathir lean on narration, as-Sa'di on the run of the words. Both are set down here with their holders, and no verdict is added.",
            "bn": "তাবারী নিজের পছন্দ বলে দেন। তাঁর মতে সবচেয়ে সঠিক হলো শা'বী ইবন মাসউদ (রাঃ) থেকে যা এনেছেন, অর্থাৎ এরা ফেরেশতা। তাঁর ভিত্তি নবী ﷺ থেকে আসা এক বর্ণনা, যাকে তিনি নিজে সহীহ মনে করেন আর এ মতের সমর্থন বলে ধরেন। ইবন কাসীর এ পছন্দের কথা জানিয়ে জোর দিয়ে একমত হন, হাদীস ও আগের যুগের বর্ণনার ভিত্তিতে। মুয়াসসার শুধু ফেরেশতাদের কথাই বলে। সা'দীর কাছে মুশরিকদের অর্থটাই বেশি স্পষ্ট। তাবারী ও ইবন কাসীর তাহলে ভর দেন বর্ণনার উপর, সা'দী কথার ধারার উপর। এখানে দুটোই যাঁর যাঁর নামসহ রাখা হলো, কোনো রায় যোগ করা হলো না।"
          },
          {
            "en": "Al-Qurtubi gives a reading that ties the two halves of the verse together, and at-Tabari's closing paraphrase joins them in a similar way. Something is left unsaid, al-Qurtubi explains: whoever is given leave is terrified when it reaches him, in awe of Allah's word and in fear of falling short in it. When the terror passes, the prophets and angels who were permitted ask the angels above them, what has your Lord said? The truth, comes the answer: He has given you leave to intercede for the believers. This leave, he says, may be in this world or in the Hereafter.",
            "bn": "কুরতুবী এমন এক ব্যাখ্যা দেন, যা আয়াতের দুই অংশকে জুড়ে দেয়। তাবারীর শেষের সারকথাও দুই অংশকে অনেকটা এভাবেই মেলায়। কুরতুবীর কথায়, এখানে কিছু কথা উহ্য আছে: যাকে অনুমতি দেওয়া হলো, অনুমতি পৌঁছানোমাত্র সে ভীত হয়ে পড়ে। আল্লাহর কথার সম্ভ্রমে, আর তা পালনে কোথাও ত্রুটি হয়ে যায় কি না সেই আশঙ্কায়। ভয় কাটলে অনুমতি পাওয়া নবী ও ফেরেশতারা উপরের ফেরেশতাদের জিজ্ঞেস করেন, তোমাদের রব কী বললেন? জবাব আসে, সত্য: তিনি তোমাদের মুমিনদের জন্য সুপারিশের অনুমতি দিয়েছেন। এই অনুমতি, তিনি বলেন, দুনিয়াতেও হতে পারে, আখিরাতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added, Nothing Left Out",
          "bn": "বাড়ানো নেই, কমানোও নেই"
        },
        "p": [
          {
            "en": "Qalu al-haqq: they say, the truth. Ibn Kathir takes it that they report what He said with nothing added and nothing left out. As-Sa'di, on the angels' reading, allows two forms: a short answer, because they know He says only what is true, or repeating the words they heard, which are part of the truth. In at-Tabari's report from Ibn 'Abbas (RA), they knew that Allah says nothing but truth and fulfils what He promises. On the other reading the same word is a confession that comes too late.",
            "bn": "কালুল হাক্ক: তারা বলে, সত্য। ইবন কাসীর বোঝেন, আল্লাহ যা বলেছেন তাঁরা তা-ই জানান, কিছু না বাড়িয়ে, কিছু না কমিয়ে। ফেরেশতাদের ব্যাখ্যায় সা'দী দুটি রূপের কথা বলেন। হতে পারে এ এক সংক্ষিপ্ত জবাব, কারণ তাঁরা জানেন তিনি সত্য ছাড়া কিছু বলেন না। আবার হতে পারে, শোনা কথাগুলোই তাঁরা হুবহু বলে দেন, আর সেটাও সত্যেরই অংশ। তাবারীর আনা ইবন আব্বাস (রাঃ)-এর বর্ণনায় তাঁরা জানতেন, আল্লাহ সত্য ছাড়া বলেন না, যে ওয়াদা দেন তা পূর্ণ করেন। অন্য ব্যাখ্যায় এই একই শব্দ দেরিতে আসা স্বীকারোক্তি।"
          },
          {
            "en": "Wa huwa al-'Aliyyu al-Kabir: and He is the Most High, the Most Great. The Muyassar explains that He is high in His essence, His power and His rank, and greater than everything. As-Sa'di adds a sign of that highness: His judgement stands above all, and souls submit to it, even the souls of the proud. Al-Qurtubi draws the consequence: He may judge among His servants as He wills.",
            "bn": "ওয়া হুয়াল আলিয়্যুল কাবীর: আর তিনিই সর্বোচ্চ, সবচেয়ে মহান। মুয়াসসারের ব্যাখ্যায় তিনি সত্তায় উঁচু, ক্ষমতায় উঁচু, মর্যাদায় উঁচু, আর সবকিছুর চেয়ে বড়। সা'দী সেই উচ্চতার একটা চিহ্ন যোগ করেন: তাঁর ফয়সালা সবার উপরে থাকে, সব প্রাণ তার সামনে নত হয়, অহংকারীদের প্রাণও। কুরতুবী এর ফল টানেন এভাবে: বান্দাদের মাঝে তিনি যা চান সেই ফয়সালাই দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Awe Teaches",
          "bn": "এই সম্ভ্রম যা শেখায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws the lesson: the angels, chosen and raised as they are, cannot plead for anyone without leave, and when it comes they are overcome; how then would idols plead? As-Sa'di asks how anyone could turn from worshipping such a Lord alone, when those nearest to Him are brought so low on hearing Him speak. Ma'arif al-Qur'an adds that even once permitted, interceding is not easy for the angels, because of the awe in their hearts.",
            "bn": "শিক্ষাটা কুরতুবী টেনে দেন: ফেরেশতারা বাছাই করা, উঁচু মর্যাদার। তবু অনুমতি না পেলে তাঁরা কারও জন্য সুপারিশ করতে পারেন না, আর অনুমতি এলে অভিভূত হয়ে পড়েন। তাহলে মূর্তি সুপারিশ করবে কী করে? সা'দীর প্রশ্ন, যাঁর কথা শুনে তাঁর সবচেয়ে কাছের বান্দারাও এতটা নত হয়ে যান, একমাত্র তাঁর ইবাদত থেকে কেউ মুখ ফেরায় কীভাবে? মাআরিফুল কুরআন যোগ করে, অনুমতি পাওয়ার পরও সুপারিশ ফেরেশতাদের জন্য সহজ নয়, কারণ তাঁদের অন্তরে আছে আল্লাহর ভয়।"
          },
          {
            "en": "This must be said plainly. The verse answers the idolaters of its own time and describes what it describes. It licenses nothing against any living person or community, and it gives no one the right to announce who will or will not be interceded for. Intercession is not denied here; it is kept in Allah's hand. For the reader that is a reason to ask Him directly, to listen when His words are recited, and to say the truth while saying it still helps.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জবাব দেয় তার নিজের সময়ের মুশরিকদের, আর যা বর্ণনা করে তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কার জন্য সুপারিশ হবে আর কার জন্য হবে না, তা ঘোষণা করার অধিকারও কাউকে দেয় না। সুপারিশকে এখানে অস্বীকার করা হয়নি, রাখা হয়েছে আল্লাহর হাতে। পাঠকের জন্য এর মানে, সরাসরি তাঁর কাছেই চাওয়া, তাঁর কথা তিলাওয়াত হলে মন দিয়ে শোনা, আর সত্যকে সত্য বলা, যতক্ষণ বলায় লাভ আছে।"
          }
        ]
      }
    ]
  },
  "34:24": {
    "sections": [
      {
        "h": {
          "en": "After the Claimed Partners",
          "bn": "দাবি করা শরিকদের পরে"
        },
        "p": [
          {
            "en": "Qul man yarzuqukum mina s-samawati wa-l-ard: say, who provides for you from the heavens and the earth? The question comes at the end of a sustained challenge. In 34:22 the Prophet ﷺ is told to say: call on those you claim beside Allah. They own not an atom's weight in the heavens or on the earth, hold no share in either and are no helper of His. In 34:23 intercession with Him benefits no one except whom He permits. Now the argument turns from what the partners lack to what Allah gives.",
            "bn": "কুল মাই ইয়ারযুকুকুম মিনাস সামাওয়াতি ওয়াল আরদ: বলো, আসমান ও জমিন থেকে কে তোমাদের রিযিক দেন? প্রশ্নটা আসে টানা এক চ্যালেঞ্জের শেষে। ৩৪:২২ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল: আল্লাহকে বাদ দিয়ে যাদের তোমরা দাবি করো, তাদের ডাকো। আসমানে বা জমিনে তারা অণু পরিমাণেরও মালিক নয়, দুটির কোনোটিতে তাদের অংশ নেই, তারা তাঁর সাহায্যকারীও নয়। ৩৪:২৩ আয়াতে বলা হলো, তাঁর কাছে সুপারিশ কারও কাজে আসবে না, তিনি যাকে অনুমতি দেন সে ছাড়া। এবার যুক্তির মুখ ঘুরে যায়। শরিকদের কী নেই, সে কথা শেষ। এখন কথা, আল্লাহ কী দেন।"
          },
          {
            "en": "Al-Qurtubi makes the link explicit. Having said that their gods own not an atom's weight of what the Lord has power over, He affirms the point, and the affirmation is this question. As-Sa'di frames it as a command to the Prophet ﷺ: say this to whoever associates partners with Allah, and ask him for the proof of his shirk. The atom's weight itself is worked through in the reflection on 34:22. This verse takes its conclusion and presses it into the daily bread of its hearers.",
            "bn": "যোগসূত্রটা কুরতুবী খোলাখুলি দেখান। রব যা কিছুর উপর ক্ষমতা রাখেন, তার অণু পরিমাণেরও মালিক ওদের উপাস্যরা নয়, এ কথা বলার পর আল্লাহ বিষয়টা পাকা করেন, আর সেই পাকা করাটাই এই প্রশ্ন। সা'দী একে দেখেন নবী ﷺ-এর প্রতি এক আদেশ হিসেবে: যে আল্লাহর সঙ্গে শরিক করে তাকে এ কথা বলো, আর তার শিরকের পক্ষে প্রমাণ কী, তা জিজ্ঞেস করো। অণুর ওজনের আলোচনা ৩৪:২২ আয়াতের প্রবন্ধে আছে। এ আয়াত সেখানকার সিদ্ধান্তটা তুলে এনে রাখে প্রত্যেক শ্রোতার রোজকার খাবারের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything That Feeds You",
          "bn": "যা কিছু আপনাকে খাওয়ায়"
        },
        "p": [
          {
            "en": "What comes from the heavens? At-Tabari names it: Allah's sending down rain upon them, life for their tilled land and soundness for their livelihoods, and His subjecting the sun, the moon and the stars to their benefit and to the benefit of their food. From the earth He brings out their food and the food of their livestock. Al-Qurtubi gives the heavenly share as rain, the sun, the moon and the stars and the benefits in them, and the earthly share as the water and plants that come out of the ground.",
            "bn": "আসমান থেকে কী আসে? তাবারী তা গুনে দেন। আল্লাহ সেখান থেকে বৃষ্টি নামান, তাতে চাষের জমি প্রাণ পায়, জীবিকা ঠিক থাকে। সূর্য, চাঁদ আর তারাকে তিনি কাজে লাগিয়ে দেন মানুষের উপকারে, তাদের খাবারের উপকারে। আর জমিন থেকে তিনি বের করে আনেন মানুষের খাবার, তাদের গবাদিপশুর খাবারও। কুরতুবীর হিসাবে আসমানের ভাগে আছে বৃষ্টি, সূর্য, চাঁদ, তারা আর এসবের ভেতরে থাকা নানা উপকার। জমিনের ভাগে আছে মাটি থেকে বেরিয়ে আসা পানি আর উদ্ভিদ।"
          },
          {
            "en": "The shorter commentaries keep to the bare pair. Al-Baghawi: from the heavens, rain; from the earth, plants. The Muyassar adds that the earth also gives minerals and other things. As-Sa'di opens the list wider: the rain sent down, the plants made to grow, the rivers made to burst forth, the fruit brought out of the trees and every kind of animal, all of it made for their benefit and their provision. The reflection on 27:64 works through the rain-and-crop argument at length; here it serves a single question.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলো শুধু জোড়াটুকু রাখে। বাগাভী বলেন, আসমানের রিযিক বৃষ্টি, জমিনের রিযিক উদ্ভিদ। মুয়াসসার যোগ করে, জমিন থেকে আসে খনিজ আর আরও নানা কিছু। সা'দী তালিকাটা আরও বড় করেন। তিনি বৃষ্টি নামান, উদ্ভিদ গজান, নদী বইয়ে দেন, গাছ থেকে ফল বের করে আনেন। সব রকমের প্রাণীও তিনি বানিয়েছেন মানুষের উপকার আর রিযিকের জন্য। বৃষ্টি আর ফসলের এই যুক্তি নিয়ে বিস্তারিত আলোচনা আছে ২৭:৬৪ আয়াতের প্রবন্ধে। এখানে তা কাজ করে একটিমাত্র প্রশ্নের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Placed in His Mouth",
          "bn": "উত্তরটাও তাঁর মুখে"
        },
        "p": [
          {
            "en": "Then comes the turn in the verse: qul Allah, say: Allah. The questioner is told to answer too. At-Tabari explains that the people's own reply has been left out, because the speech already points to it, and he supplies it: if they say, we do not know, then say: the One who provides that for you is Allah. Al-Qurtubi gives the reason: They could not say, this is the work of our gods, so they would say, we do not know. If they said instead that Allah provides for them, the proof that He alone should be worshipped would stand.",
            "bn": "এরপর আয়াতের মোড়: কুলিল্লাহ, বলো: আল্লাহ। যিনি প্রশ্ন করছেন, উত্তরটাও তাঁকেই দিতে বলা হচ্ছে। তাবারী বুঝিয়ে বলেন, লোকদের নিজেদের উত্তর এখানে বাদ রাখা হয়েছে, কারণ বাক্যটাই সেদিকে ইশারা করে। তারপর তিনি সেটা পূরণ করে দেন: তারা যদি বলে, আমরা জানি না, তবে বলো, যিনি তোমাদের এসব রিযিক দেন তিনি আল্লাহ। এমন উত্তরের কারণ দেখান কুরতুবী। এ তো আমাদের উপাস্যদের কাজ, এ কথা বলার উপায় তাদের ছিল না, তাই তারা বলত, আমরা জানি না। আর যদি বলত, আল্লাহই আমাদের রিযিক দেন, তাহলে প্রমাণ দাঁড়িয়ে যেত যে ইবাদত একমাত্র তাঁরই প্রাপ্য।"
          },
          {
            "en": "Others picture the gap differently. As-Sa'di and the Muyassar say they must admit that it is Allah, and if they will not, the Prophet ﷺ is to say it for them; as-Sa'di adds that you will find no one to push this saying back. Ibn Kathir draws the conclusion. They used to admit that none but Allah provided for them, so let them know likewise that there is no god but Him. As-Sa'di asks the question this leaves: why then worship beside Him what provides you nothing?",
            "bn": "অন্যরা ফাঁকটা দেখেন অন্যভাবে। সা'দী আর মুয়াসসার বলেন, আল্লাহর কথা তাদের মানতেই হবে। না মানলে নবী ﷺ নিজেই তা বলে দেবেন। সা'দী আরও বলেন, এ কথা ঠেকিয়ে দেওয়ার মতো কাউকে আপনি পাবেন না। ইবন কাসীর এখান থেকে সিদ্ধান্ত টানেন। আল্লাহ ছাড়া কেউ তাদের রিযিক দেয় না, এ কথা তারা মানত। তাহলে এটাও জেনে নিক যে তিনি ছাড়া কোনো ইলাহ নেই। সা'দী সেই প্রশ্নটা তোলেন, যা এরপর বাকি থাকে: তাহলে যে কিছুই রিযিক দেয় না, তাঁর পাশাপাশি তার ইবাদত কেন করো?"
          }
        ]
      },
      {
        "h": {
          "en": "One Party on Each Road",
          "bn": "দুই পথে দুই দল"
        },
        "p": [
          {
            "en": "Wa-inna aw iyyakum la-'ala hudan aw fi dalalin mubin: and indeed, either we or you are upon guidance or in clear error. At-Tabari's paraphrase keeps both options open: say to them, we are upon guidance or in error, or you are in error or upon guidance. Ibn Kathir calls it laff wa nashr and explains: One of the two parties is in falsehood and the other in the right; there is no way for both to be on guidance, or both in error. One of us is correct, and we have set up the proof of tawhid, which shows your shirk to be false.",
            "bn": "ওয়া ইন্না আও ইয়্যাকুম লাআলা হুদান আও ফী দালালিম মুবীন: আর নিশ্চয়ই আমরা অথবা তোমরা, হয় হিদায়াতের উপর, নয় স্পষ্ট গোমরাহিতে। তাবারীর ব্যাখ্যায় দুই সম্ভাবনাই খোলা থাকে: তাদের বলো, আমরা হিদায়াতে আছি বা গোমরাহিতে, অথবা তোমরা গোমরাহিতে আছ বা হিদায়াতে। ইবন কাসীর একে বলেন লাফ ওয়া নাশর, তারপর বুঝিয়ে দেন। দুই দলের একটি বাতিলের উপর, অন্যটি হকের উপর। দুই দলই হিদায়াতে থাকবে বা দুই দলই গোমরাহিতে, তা হওয়ার কোনো পথ নেই। আমাদের একজনই ঠিক পথে। আর আমরা তাওহীদের প্রমাণ দাঁড় করিয়েছি, যা দেখিয়ে দেয় তোমাদের শিরক বাতিল।"
          },
          {
            "en": "The early reports read the sentence the same way. Qatada, in at-Tabari's chain and in Ibn Kathir, says that the Companions of Muhammad ﷺ said this to the idolaters: by Allah, we and you are not on one affair; one of the two parties is guided. 'Ikrima and Ziyad ibn Abi Maryam, in at-Tabari (through Khusayf) and Ibn Kathir, give the meaning flatly: we are upon guidance and you are in clear error. These are reports from early commentators, not words of the Prophet ﷺ. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "প্রথম যুগের বর্ণনাগুলোও বাক্যটা একইভাবে পড়ে। কাতাদা বলেন, তাবারী সনদসহ এবং ইবন কাসীরও তা এনেছেন: মুহাম্মাদ ﷺ-এর সাহাবিরা মুশরিকদের এ কথা বলতেন, আল্লাহর কসম, আমরা আর তোমরা একই অবস্থানে নেই, দুই দলের একটিই হিদায়াতপ্রাপ্ত। ইকরিমা আর যিয়াদ ইবন আবী মারইয়াম অর্থটা বলেন সোজাসুজি: আমরা হিদায়াতের উপর, আর তোমরা স্পষ্ট গোমরাহিতে। তাবারী তাঁদের কথা আনেন খুসাইফের সূত্রে, ইবন কাসীরও তাঁদের নাম নেন। এগুলো প্রথম যুগের তাফসীরকারদের বর্ণনা, নবী ﷺ-এর বাণী নয়। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fairness Inside the Argument",
          "bn": "যুক্তির ভেতরে ইনসাফ"
        },
        "p": [
          {
            "en": "Why put it as a choice at all? Al-Qurtubi and al-Baghawi answer in nearly the same words. This is not doubt; it is insaf fi l-hujja, fairness in argument. A man says to another, one of us is lying, while he knows that he himself is truthful and his companion is the liar. Al-Qurtubi spells out the sense: we and you are not on one affair but on two opposed affairs. One party is guided, and that is us; the other is astray, and that is you.",
            "bn": "তাহলে বিষয়টাকে দুই বিকল্পের আকারে রাখা কেন? কুরতুবী আর বাগাভী প্রায় একই ভাষায় উত্তর দেন। এটা সন্দেহ নয়। এ হলো ইনসাফ ফিল হুজ্জাহ, যুক্তিতর্কে ন্যায্যতা। কেউ অন্যজনকে বলে, আমাদের একজন মিথ্যা বলছে। অথচ সে জানে, সে নিজে সত্যবাদী আর তার সঙ্গীই মিথ্যুক। কুরতুবী অর্থটা খুলে বলেন: আমরা আর তোমরা একই অবস্থানে নেই, আছি পরস্পরবিরোধী দুই অবস্থানে। এক দল হিদায়াতপ্রাপ্ত, সে আমরা। অন্য দল পথভ্রষ্ট, সে তোমরা।"
          },
          {
            "en": "The result, in al-Qurtubi's words, is that He gave them the lie in a way finer than stating it outright, and the meaning is: you are the ones astray, since you associated partners with Him who provides for you from the heavens and the earth. Al-Baghawi says He gave them the lie without stating it, and he names the two sides: the Prophet ﷺ and those who follow him are upon guidance, and whoever opposes him is in error. The fairness lies in the form of the sentence, not in any uncertainty about its answer.",
            "bn": "কুরতুবীর ভাষায় ফলটা দাঁড়ায় এই: আল্লাহ তাদের মিথ্যাকে মিথ্যা বললেন, তবে সরাসরি মিথ্যাবাদী বলার চেয়ে সুন্দর ভঙ্গিতে। অর্থ হলো, পথভ্রষ্ট তোমরাই, কারণ যিনি আসমান ও জমিন থেকে তোমাদের রিযিক দেন, তাঁর সঙ্গে তোমরা শরিক করেছ। বাগাভী বলেন, আল্লাহ তাদের মিথ্যাবাদী বললেন খোলাখুলি না বলেই। দুই পক্ষের নামও তিনি দেন: নবী ﷺ আর তাঁর অনুসারীরা হিদায়াতের উপর, আর যে তাঁর বিরোধিতা করে সে গোমরাহিতে। ন্যায্যতাটা বাক্যের গড়নে। উত্তর নিয়ে কোনো অনিশ্চয়তা এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Weighs the Or",
          "bn": "তাবারীর পাল্লায় ‘আও’"
        },
        "p": [
          {
            "en": "The small word aw, or, divided the grammarians, as at-Tabari reports. One Basran says it is not doubt: a master may tell his slave, one of us will beat the other, and no hearer is unsure who will do the beating. Another Basran reads aw as wa, meaning and, and cites a line of Jarir in which aw joins two clans, Tha'laba and Riyah, and means both. A Kufan grammarian grants that the meaning is and, but holds that aw is not wa: it serves a choice left to the hearer, as in take a dirham or two if you like.",
            "bn": "ছোট্ট শব্দ ‘আও’, অর্থাৎ অথবা, নিয়ে ব্যাকরণবিদেরা একমত হননি। তাবারী তাঁদের মতগুলো সাজিয়ে দেন। বসরার একজন বলেন, এখানে সন্দেহের কিছু নেই। মনিব তার দাসকে বলতে পারে, আমাদের একজন অন্যজনকে মারবে। মারবে কে, তা নিয়ে কোনো শ্রোতার মনে খটকা থাকে না। বসরার আরেকজন ‘আও’-কে নেন ‘ওয়া’, অর্থাৎ এবং, অর্থে। প্রমাণ হিসেবে আনেন জারীরের একটি পঙক্তি, যেখানে ‘আও’ দুই গোত্র সা'লাবা আর রিয়াহকে জুড়েছে, আর বোঝাচ্ছে দুটোকেই। কুফার এক ব্যাকরণবিদ মানেন, অর্থটা ‘এবং’-এরই। তবে তাঁর মতে ‘আও’ ‘ওয়া’ নয়। ‘আও’ আসে শ্রোতার হাতে ছেড়ে দেওয়া বাছাইয়ের জন্য, যেমন: চাইলে এক দিরহাম নাও বা দুই।"
          },
          {
            "en": "Al-Qurtubi reports a similar split. For the Basrans aw keeps its own sense and is not for doubt; it is how Arabs speak when the speaker knows the meaning and chooses not to spell it out. Al-Mubarrad, as al-Qurtubi reports him, likens it to a clear-sighted man saying to his companion, one of us is lying, the meaning already known. Abu 'Ubayda and al-Farra', al-Qurtubi says, took aw to mean and; al-Baghawi gives that reading to some. All of them agree on who is guided; they differ over how the word carries it.",
            "bn": "কুরতুবীও প্রায় একই রকম মতভেদের কথা বলেন। বসরার ব্যাকরণবিদদের মতে ‘আও’ নিজের অর্থেই আছে, সন্দেহ বোঝাতে আসেনি। আরবরা এভাবেই কথা বলে, যখন বক্তা অর্থটা জানে কিন্তু খুলে বলতে চায় না। কুরতুবীর বর্ণনায় মুবাররাদ এর তুলনা দেন এমন একজন দূরদর্শী মানুষের সঙ্গে, যে সঙ্গীকে বলে, আমাদের একজন মিথ্যা বলছে, আর অর্থটা দুজনেরই জানা। কুরতুবী বলেন, আবু উবাইদা আর ফাররা ‘আও’-কে নিয়েছেন ‘এবং’ অর্থে। বাগাভী এই মত দেন ‘কারও কারও’ নামে। হিদায়াতপ্রাপ্ত কে, সে ব্যাপারে এই ব্যাকরণবিদদের প্রত্যেকেই একমত। মতভেদ শুধু শব্দটা সে অর্থ কীভাবে বহন করে, তা নিয়ে।"
          },
          {
            "en": "At-Tabari then gives his own judgement. The correct view, he says, is that this is a command from Allah to His Prophet to give the lie to those he was told to address, in the most beautiful way of giving the lie, as a man says to a companion whose report he means to reject: one of us is a liar, meaning his companion and not himself. For that meaning, at-Tabari says, the sentence was built with aw. The Kufan he cites gives a daily example: to a man swearing to a false report, one says, say: if Allah wills, or: as far as I think.",
            "bn": "এরপর তাবারী নিজের রায় দেন। তাঁর মতে সঠিক কথা হলো, এটা নবীর প্রতি আল্লাহর আদেশ: যাদের সম্বোধন করতে বলা হয়েছে, তাদের মিথ্যাকে মিথ্যা বলো, তবে সবচেয়ে সুন্দর ভঙ্গিতে। যেমন কেউ সঙ্গীর কোনো খবর নাকচ করতে চাইলে বলে, আমাদের একজন মিথ্যাবাদী। বলছে সে সঙ্গীকেই, নিজেকে নয়। তাবারী বলেন, এই অর্থের জন্যই বাক্যটা ‘আও’ দিয়ে গড়া। তিনি যে কুফী ব্যাকরণবিদের কথা আনেন, তিনি রোজকার কথাবার্তা থেকে একটি নজির দেন। কেউ কসম খেয়ে মিথ্যা খবর দিলে তাকে বলা হয়: বলো, ইনশাআল্লাহ, অথবা বলো, আমার ধারণামতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised Upon It, Sunk in It",
          "bn": "উপরে আসীন, ভেতরে নিমজ্জিত"
        },
        "p": [
          {
            "en": "As-Sa'di reads the two prepositions of the verse. One of the two groups, of us and of you, is upon guidance, raised above it, or in clear error, sunk in it. The Muyassar says much the same: upon guidance and firmly settled in it, or in plain error and immersed in it. The reflection on 2:4 and 2:5 sets out this contrast of 'ala and fi. Here it is enough to notice that the guided stand on something, while the astray are inside something.",
            "bn": "আয়াতের দুটি অব্যয় নিয়ে সা'দী ভাবেন। আমাদের আর তোমাদের দুই দলের একটি হিদায়াতের উপর, তার উপরে আসীন। নয়তো স্পষ্ট গোমরাহিতে, তার ভেতরে ডুবে আছে। মুয়াসসারের কথাও প্রায় এক: হিদায়াতের উপর, তাতে মজবুতভাবে প্রতিষ্ঠিত, নয়তো প্রকাশ্য গোমরাহিতে, তাতে নিমজ্জিত। ‘আলা’ (উপরে) আর ‘ফী’ (ভেতরে), এই দুইয়ের তফাত নিয়ে আলোচনা আছে ২:৪ ও ২:৫ আয়াতের প্রবন্ধে। এখানে শুধু এটুকু খেয়াল রাখাই যথেষ্ট: হিদায়াতপ্রাপ্ত দাঁড়িয়ে আছে কিছুর উপর, আর পথভ্রষ্ট আটকে আছে কিছুর ভেতরে।"
          },
          {
            "en": "As-Sa'di then turns to the speaker. This, he says, is speech spoken by someone to whom the truth has become clear, the right course plain, and who is certain of the truth he holds and of the falsity of his opponent's position. We have laid out proofs, clear to us and to you, by which it is known with certainty who is right and who is wrong, who is guided and who astray, so that naming the side after that has no benefit.",
            "bn": "এরপর সা'দী নজর দেন বক্তার দিকে। তাঁর মতে এ কথা বলে সেই মানুষ, যার কাছে সত্য পরিষ্কার হয়ে গেছে, সঠিক পথ স্পষ্ট। নিজে যে সত্যের উপর আছে তা নিয়ে সে নিশ্চিত, প্রতিপক্ষের অবস্থান যে বাতিল তা নিয়েও। আমরা এমন সব প্রমাণ খুলে দেখিয়েছি, যা আমাদের কাছেও স্পষ্ট, তোমাদের কাছেও। তা থেকে সন্দেহাতীতভাবে জানা যায়, আমাদের মধ্যে কে হকের উপর আর কে বাতিলের উপর, কে হিদায়াতপ্রাপ্ত আর কে পথভ্রষ্ট। এরপর আর নাম ধরে বলে দেওয়ার কোনো ফায়দা থাকে না।"
          },
          {
            "en": "His closing image is a weighing. Set whoever calls to the worship of the Creator, who gave every blessing and turned away every harm, beside whoever draws near to what can neither create nor provide. It becomes clear which party is guided and which astray, and the verse does not need to name it, because, in as-Sa'di's closing words, the description of the state is clearer than the tongue of speech.",
            "bn": "শেষে সা'দী দুই পাল্লায় মাপেন। এক দিকে সেই মানুষ, যে ডাকে স্রষ্টার ইবাদতের দিকে, যিনি সব নিয়ামত দিয়েছেন, সব বিপদ সরিয়ে দিয়েছেন। অন্য দিকে সেই মানুষ, যে নৈকট্য খোঁজে এমন কিছুর, যা সৃষ্টিও করতে পারে না, রিযিকও দিতে পারে না। কোন দল হিদায়াতপ্রাপ্ত আর কোন দল পথভ্রষ্ট, তখন পরিষ্কার হয়ে যায়। আয়াতকে আর নাম বলে দিতে হয় না। কারণ সা'দীর শেষ কথায়: অবস্থার বর্ণনা মুখের কথার চেয়ে বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Label Unspoken",
          "bn": "তকমাটা মুখে না এনে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, drawing on al-Qurtubi and Bayan al-Qur'an, reads the verse as a lesson in address. By this point the proofs were complete, and the occasion seemed to call for telling the idolaters plainly that they were astray. Yet they are not called kafirs or the misguided here. The choice is put to them instead: one of the two sides is on the path of truth, and now it is up to you to think and decide which. A direct label could have made the hearer angry; the gentler form leaves even a hardened opponent considering what is proposed.",
            "bn": "মাআরিফুল কুরআন, কুরতুবী আর বায়ানুল কুরআনের সূত্রে, আয়াতটিকে সম্বোধনের এক শিক্ষা হিসেবে পড়ে। প্রমাণ ততক্ষণে পূর্ণ হয়ে গেছে। পরিস্থিতি যেন দাবি করছিল মুশরিকদের সোজাসুজি পথভ্রষ্ট বলে দেওয়ার। তবু এখানে তাদের কাফির বা গোমরাহ বলা হয়নি। বরং বিকল্পটা তাদের সামনে রাখা হয়েছে: দুই পক্ষের একটি সত্যের পথে, এবার তোমরা ভেবে ঠিক করো সেটা কোনটি। সরাসরি তকমা দিলে শ্রোতা রেগে যেতে পারত। নরম এই ধরন কট্টর প্রতিপক্ষকেও প্রস্তাবটা নিয়ে ভাবতে বাধ্য করে।"
          },
          {
            "en": "Ma'arif ties this to 16:125, argue with them in the way that is best, and warns that when the method is ignored, opponents turn adamant and cling to their error more firmly. That command has a reflection of its own. The surah keeps the same manner in the next verse, 34:25: you will not be asked about what we committed, and we will not be asked about what you do. Ibn Kathir, in the English abridgement, reads it with 10:41 and with Surat al-Kafirun as a disowning. Then 34:26 says their Lord will gather both sides and judge between them in truth.",
            "bn": "মাআরিফ এর সঙ্গে জুড়ে দেয় ১৬:১২৫ আয়াত, তাদের সঙ্গে বিতর্ক করো সর্বোত্তম পন্থায়। সতর্কও করে: এ পদ্ধতি উপেক্ষা করলে প্রতিপক্ষ জেদি হয়ে ওঠে, নিজের ভুল আরও শক্ত করে আঁকড়ে ধরে। সে আদেশ নিয়ে আলাদা প্রবন্ধ আছে। পরের আয়াত ৩৪:২৫-এও সূরাটি একই ধরন ধরে রাখে: আমাদের অপরাধের জন্য তোমাদের জিজ্ঞেস করা হবে না, আর তোমাদের কাজের জন্য আমাদেরও জিজ্ঞেস করা হবে না। ইবন কাসীর, ইংরেজি সংক্ষিপ্ত সংস্করণে, একে ১০:৪১ আয়াত আর সূরা কাফিরূনের সঙ্গে মিলিয়ে সম্পর্কচ্ছেদের ঘোষণা হিসেবে পড়েন। তারপর ৩৪:২৬ জানায়, তাদের রব দুই পক্ষকে একত্র করবেন এবং তাদের মধ্যে সত্যের সঙ্গে ফয়সালা করবেন।"
          },
          {
            "en": "The verse was spoken to the idolaters of Makkah, and it declines even to name them astray, though the case against their worship had been made. It records one argument at one moment of the call. It names no present-day group, licenses nothing against any living person or community, and sets out no ruling or penalty. What it hands the reader is a question to ask at every meal, and a manner of speaking about the truth that trusts the evidence to do its work.",
            "bn": "আয়াতটি বলা হয়েছিল মক্কার মুশরিকদের উদ্দেশে। তাদের উপাসনার বিরুদ্ধে যুক্তি পুরো হয়ে যাওয়ার পরও আয়াত তাদের পথভ্রষ্ট বলে নাম ধরে ডাকেনি। দাওয়াতের একটি সময়ের একটি বিতর্কের কথা এখানে লেখা আছে। আজকের কোনো দলের নাম এতে নেই। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, কোনো বিধান বা শাস্তিও এতে নেই। পাঠকের হাতে আয়াতটি তুলে দেয় এমন এক প্রশ্ন, যা প্রতিবার খেতে বসে করা যায়। আর দেয় সত্য নিয়ে কথা বলার এমন এক ধরন, যা প্রমাণের উপর ভরসা রাখে।"
          }
        ]
      }
    ]
  },
  "34:25": {
    "sections": [
      {
        "h": {
          "en": "After the Choice Was Put",
          "bn": "বিকল্পটা সামনে রাখার পর"
        },
        "p": [
          {
            "en": "Qul la tus'aluna 'amma ajramna wa-la nus'alu 'amma ta'malun: say, you will not be asked about what we committed, and we will not be asked about what you do. The verse is nine Arabic words, and the Prophet ﷺ is told to say them to the people he was calling. Since 34:22 this is the fourth time the passage has given him the command qul, say. The verse before it ended on a choice: either we or you are upon guidance or in clear error. This one says what neither side will be asked about: the deeds of the other.",
            "bn": "কুল লা তুসআলূনা আম্মা আজরামনা ওয়ালা নুসআলু আম্মা তা'মালূন: বলো, আমরা যে অপরাধ করেছি তা নিয়ে তোমাদের জিজ্ঞেস করা হবে না, আর তোমরা যা করো তা নিয়ে আমাদের জিজ্ঞেস করা হবে না। আরবিতে নয়টি শব্দ। নবী ﷺ যাদের ডাকছিলেন, তাদেরই এ কথা বলতে বলা হয়েছে। ৩৪:২২ থেকে ধরলে এ নিয়ে চারবার তাঁকে বলা হলো ‘কুল’, বলো। আগের আয়াত থেমেছিল একটি বিকল্পে: হয় আমরা, না হয় তোমরা হিদায়াতের উপর, অথবা স্পষ্ট গোমরাহিতে। এই আয়াত জানায়, কোনো পক্ষকেই অন্য পক্ষের কাজ নিয়ে জিজ্ঞেস করা হবে না।"
          },
          {
            "en": "At-Tabari runs the two verses together. In his paraphrase the Prophet ﷺ is to say to these idolaters: one of our two parties is upon guidance and the other is in error; you will not be asked about any offence we committed, and we will not be asked about any deed you do. The reflection on 34:24 explains the fairness of putting it as 'one of our two parties'. Here the two parties, still not told which is which, are each handed their own account.",
            "bn": "তাবারী দুই আয়াতকে এক নিঃশ্বাসে পড়েন। তাঁর ব্যাখ্যায় নবী ﷺ এই মুশরিকদের বলবেন: আমাদের দুই দলের একটি হিদায়াতের উপর, অন্যটি গোমরাহিতে। আমরা যে অপরাধ করেছি তা নিয়ে তোমাদের জিজ্ঞেস করা হবে না, আর তোমরা যে কাজ করো তা নিয়ে আমাদের জিজ্ঞেস করা হবে না। প্রথম কথাটি ওভাবে বলার মধ্যে যে ইনসাফ আছে, তার আলোচনা আছে ৩৪:২৪ আয়াতের প্রবন্ধে। এখানেও বলা হয়নি কোন দল কোনটি। শুধু যার যার হিসাব তার তার হাতে তুলে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hard Word for Ourselves",
          "bn": "নিজেদের বেলায় কড়া শব্দ"
        },
        "p": [
          {
            "en": "The verb used for the speakers' own side is ajramna, from the same root as jurm, an offence. The commentaries give it different weights. Al-Qurtubi's gloss is the plainest: iktasabna, what we have earned. Al-Muyassar has dhunubina, our sins. At-Tabari keeps the root and says whatever offence we committed. As-Sa'di writes our offending and our sins, and then adds two words: law adhnabna, if we had sinned. With that addition he reads the phrase as something supposed, and not as something confessed.",
            "bn": "বক্তাদের নিজেদের পক্ষের জন্য যে ক্রিয়া এসেছে তা হলো আজরামনা। এর মূল আর ‘জুরম’ শব্দের মূল একই, জুরম মানে অপরাধ। তাফসীরগুলো শব্দটিকে সমান ওজনে নেয় না। কুরতুবীর অর্থ সবচেয়ে সাদামাটা: ইকতাসাবনা, আমরা যা অর্জন করেছি। মুয়াসসার বলে যুনূবিনা, আমাদের গুনাহ। তাবারী মূল শব্দটাই রাখেন: আমরা যে অপরাধ করেছি। সা'দী লেখেন আমাদের অপরাধ ও আমাদের গুনাহ, তারপর জুড়ে দেন দুটি শব্দ: লাও আযনাবনা, যদি আমরা গুনাহ করে থাকতাম। এই সংযোজনে তাঁর কাছে কথাটা দাঁড়ায় ধরে নেওয়া কথা, স্বীকারোক্তি নয়।"
          },
          {
            "en": "None of the commentaries consulted here says that the Prophet ﷺ had done wrong. He is given these words by command, and they are courtesy in argument. As-Sa'di shows it here with his 'if', and by asking both sides to take the road of fairness. On 34:50, if I should err, I would only err against myself, he says outright that such a sentence comes down to the opponent's ground for the sake of argument; the reflection on that verse tells more. Reading 34:50 beside this verse is this article's own step; none of the commentaries consulted here does so.",
            "bn": "এখানে দেখা কোনো তাফসীরই বলেনি যে নবী ﷺ কোনো অন্যায় করেছিলেন। শব্দগুলো তিনি বলছেন আল্লাহর আদেশে, আর এ হলো তর্কের সৌজন্য। সা'দী এখানে তা দেখান তাঁর ‘যদি’ দিয়ে, আর দুই পক্ষকেই ইনসাফের পথে চলতে বলে। ৩৪:৫০ আয়াতে আছে: আমি যদি পথ হারাই, তবে নিজের ক্ষতিতেই পথ হারাব। সেখানে তিনি সোজাসুজি বলেন, এমন কথা বলা হয় তর্কের খাতিরে প্রতিপক্ষের জায়গায় নেমে এসে। বাকি আলোচনা ওই আয়াতের প্রবন্ধে। ৩৪:৫০ আয়াতকে এ আয়াতের পাশে রেখে পড়া এই লেখার নিজের কাজ, এখানে দেখা কোনো তাফসীর তা করেনি।"
          },
          {
            "en": "Two more observations are this article's own; none of the commentaries consulted here makes them on this verse. In 11:35 the words to be said are: if I have invented it, then upon me is my crime. Some take the speaker there to be Nuh (AS), others the Prophet ﷺ. That sentence too supposes a thing only to settle who would bear it. But there the harder root falls on the opponents as well, mimma tujrimun, of the crimes you commit. Here they hear only ma ta'malun, what you do, and the hard word is kept for the speakers' own side.",
            "bn": "আরও দুটি কথা এই লেখার নিজের পর্যবেক্ষণ, এখানে দেখা কোনো তাফসীর এ আয়াতে তা বলেনি। ১১:৩৫ আয়াতে বলতে বলা হয়েছে: আমি যদি এটা বানিয়ে থাকি, তবে আমার অপরাধ আমারই উপর। কারও মতে সেখানে বক্তা নূহ (আঃ), কারও মতে নবী ﷺ। সে বাক্যেও একটা কথা ধরে নেওয়া হয়েছে শুধু এটুকু মীমাংসা করতে যে দায়টা কার হতো। তবে সেখানে কড়া শব্দটি প্রতিপক্ষের বেলাতেও এসেছে: মিম্মা তুজরিমূন, তোমরা যে অপরাধ করো তা থেকে। এখানে তারা শোনে শুধু মা তা'মালূন, তোমরা যা করো। কড়া শব্দটি থাকে বক্তাদের নিজেদের পক্ষের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sentence Runs Both Ways",
          "bn": "কথাটা দুদিকেই খাটে"
        },
        "p": [
          {
            "en": "The verb of asking comes twice, once for them and once for us, and it is negated both times. The commentators keep the balance audible. At-Tabari puts in the pronouns the Arabic verbs already carry: you, antum, will not be asked about ours, and we, nahnu, will not be asked about yours. Al-Qurtubi adds a small word to the second half, aydan: nor are we, likewise, asked about what you do. The rule that protects the hearers also binds the speakers.",
            "bn": "জিজ্ঞেস করার ক্রিয়াটি এসেছে দুবার, একবার তাদের জন্য, একবার আমাদের জন্য। দুবারই না-বোধক। এই সমতা তাফসীরকারদের কথাতেও শোনা যায়। আরবি ক্রিয়ার ভেতরে যে সর্বনাম লুকিয়ে আছে, তাবারী তা আলাদা করে বসিয়ে দেন: তোমাদের, আনতুম, জিজ্ঞেস করা হবে না আমাদেরটা নিয়ে, আর আমাদের, নাহনু, জিজ্ঞেস করা হবে না তোমাদেরটা নিয়ে। কুরতুবী দ্বিতীয় অর্ধেকে ছোট্ট একটা শব্দ যোগ করেন, আইদান: তেমনি আমাদেরও জিজ্ঞেস করা হবে না। যে নিয়ম শ্রোতাদের বাঁচায়, সেই নিয়মে বক্তারাও বাঁধা।"
          },
          {
            "en": "Elsewhere one half is said alone. In 2:134 it is about a people long gone: you will not be asked about what they used to do. And 6:164 states the rule for everyone: no bearer of burdens bears the burden of another. The reflections on those two verses unfold each of them. What is particular to 34:25 is the setting. Two living parties stand in the middle of an argument, and the speaker puts his own side under the hard word first, as a thing supposed, before he comes to anything the others do.",
            "bn": "অন্য জায়গায় শুধু একটি অর্ধেক এসেছে। ২:১৩৪ আয়াতে কথাটা বহু আগে গত হওয়া এক জাতিকে নিয়ে: তারা যা করত তা নিয়ে তোমাদের জিজ্ঞেস করা হবে না। আর ৬:১৬৪ সবার জন্য নিয়মটা বলে দেয়: কোনো ভারবাহী অন্যের ভার বইবে না। দুটি আয়াতের আলোচনাই নিজ নিজ প্রবন্ধে আছে। ৩৪:২৫ আয়াতের নিজস্বতা তার পরিবেশে। জীবিত দুটি পক্ষ তর্কের মাঝখানে দাঁড়িয়ে। আর যিনি কথা বলছেন, তিনি অন্যদের কাজের কথায় যাওয়ার আগে কড়া শব্দটা বসাচ্ছেন নিজের পক্ষের উপর, ধরে নেওয়া কথা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Parted Until You Answer",
          "bn": "সাড়া দিলেই দূরত্ব শেষ"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the meaning as at-tabarri minhum, declaring oneself free of them, and then spells it out: you are not of us and we are not of you. Rather, we call you to Allah, to His oneness and to worshipping Him alone. If you answer, you are of us and we are of you; and if you deny, then we are free of you and you are free of us. Al-Muyassar gives the same ground in one clause: because we are free of you and of your disbelief.",
            "bn": "ইবন কাসীর অর্থটা দেন এভাবে: আত-তাবাররি মিনহুম, তাদের সঙ্গে সম্পর্ক নেই বলে ঘোষণা। তারপর খুলে বলেন: তোমরা আমাদের কেউ নও, আমরাও তোমাদের কেউ নই। বরং আমরা তোমাদের ডাকি আল্লাহর দিকে, তাঁর তাওহীদের দিকে, একমাত্র তাঁর ইবাদতের দিকে। সাড়া দিলে তোমরা আমাদের, আমরাও তোমাদের। আর মিথ্যা বললে আমরা তোমাদের থেকে মুক্ত, তোমরাও আমাদের থেকে মুক্ত। মুয়াসসার একই কারণ দেয় এক বাক্যে: কারণ আমরা তোমাদের থেকে এবং তোমাদের কুফর থেকে মুক্ত।"
          },
          {
            "en": "In Ibn Kathir's paraphrase an invitation stands between the two statements of distance, and the distance depends on the reply to it. The line runs along one question, whether the call is answered, and whoever answers it has crossed that line at once. Whether such disowning falls on the person or on the deed is discussed under 26:216, where two commentators answer differently.",
            "bn": "ইবন কাসীরের ব্যাখ্যায় দূরত্বের দুটি ঘোষণার মাঝে আছে একটি দাওয়াত, আর সেই দাওয়াতের জবাবের উপরই দূরত্বটা নির্ভর করছে। সীমারেখা একটাই প্রশ্নে: ডাকে সাড়া দেওয়া হলো কি না। যে সাড়া দেয়, সে তখনই রেখার এপারে। এমন সম্পর্কহীনতা মানুষটির সঙ্গে, নাকি তার কাজের সঙ্গে, সে আলোচনা আছে ২৬:২১৬ আয়াতের প্রবন্ধে। সেখানে দুজন তাফসীরকার দুই রকম উত্তর দেন।"
          },
          {
            "en": "Ibn Kathir sets two passages beside the verse. One is 10:41: if they deny you, say, for me are my deeds and for you are your deeds; you are free of what I do, and I am free of what you do. The other is Surat al-Kafirun, which ends: for you is your religion, and for me is my religion. He does not compare their wording; the comparison is this article's own. The first speaks of being clear of deeds, and the second of two religions. This verse speaks of being questioned, and so it looks ahead to a Day.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে দুটি জায়গা রাখেন। একটি ১০:৪১: তারা তোমাকে মিথ্যাবাদী বললে বলো, আমার আমল আমার, তোমাদের আমল তোমাদের; আমি যা করি তা থেকে তোমরা মুক্ত, তোমরা যা করো তা থেকে আমি মুক্ত। অন্যটি সূরা কাফিরূন, যার শেষ কথা: তোমাদের দ্বীন তোমাদের, আমার দ্বীন আমার। তিনি তিনটির শব্দ মিলিয়ে দেখেননি, তুলনাটা এই লেখার নিজের। প্রথমটি বলে কাজ থেকে মুক্ত থাকার কথা, দ্বিতীয়টি দুই দ্বীনের কথা। আর এই আয়াত বলে জিজ্ঞাসাবাদের কথা, তাই এর চোখ সামনের এক দিনের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing to Lose by Your No",
          "bn": "তোমাদের ‘না’-তে আমার ক্ষতি নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears goodwill in the second half. He puts the meaning in the speaker's own mouth: by what I call you to, I intend only good for you; it is not that any harm from your disbelief would reach me. He compares it to the last verse of al-Kafirun, and adds that Allah recompenses everyone. On his reading, 'we will not be asked about what you do' tells the hearers why the caller keeps calling. It is for their sake.",
            "bn": "দ্বিতীয় অর্ধেকে কুরতুবী শুনতে পান কল্যাণকামনা। তিনি বক্তার নিজের মুখেই অর্থটা বসান: তোমাদের যেদিকে ডাকছি, তাতে আমি শুধু তোমাদের ভালোই চাই। তোমাদের কুফরের ক্ষতি আমার গায়ে লাগবে, ব্যাপারটা তা নয়। তিনি একে মেলান সূরা কাফিরূনের শেষ আয়াতের সঙ্গে। সেই সঙ্গে যোগ করেন, আল্লাহই সবাইকে প্রতিদান দেবেন। তাঁর এই পাঠে ‘তোমরা যা করো তা নিয়ে আমাদের জিজ্ঞেস করা হবে না’ কথাটা শ্রোতাদের জানিয়ে দেয়, আহ্বানকারী কেন ডেকেই চলেছেন। ডাকছেন তাদেরই জন্য।"
          },
          {
            "en": "Think of how advice usually sounds. If my mistake will cost you something, I may suspect that you correct me to protect yourself. Someone who will never be charged for my choices, and who still comes back to speak to me, must have another reason. The surah clears away a like suspicion about money in 34:47, and the reflection on that verse takes it up.",
            "bn": "উপদেশ সাধারণত আমাদের কানে কেমন লাগে, ভেবে দেখুন। আমার ভুলের মাশুল যদি আপনাকে দিতে হয়, তবে সন্দেহ হতেই পারে যে নিজেকে বাঁচাতেই আপনি আমাকে শুধরে দিচ্ছেন। কিন্তু আমার কাজের দায় যার ঘাড়ে কখনো পড়বে না, সে-ও যদি বারবার এসে কথা বলে, তবে কারণটা নিশ্চয়ই অন্য। টাকাপয়সা নিয়ে এ রকম একটা সন্দেহ সূরাটি দূর করে ৩৪:৪৭ আয়াতে। সে আলোচনা আছে ওই আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave What We Did Aside",
          "bn": "আমাদের কাজের কথা থাক"
        },
        "p": [
          {
            "en": "As-Sa'di draws from the verse a way to hold an argument. Let the aim, ours and yours, he writes, be to seek the realities of things and to take the road of fairness. Leave aside what we used to do, and do not let it be a barrier that keeps you from following the truth. His paraphrase asks the hearers for very little: only not to put the believers' record in the place of the question.",
            "bn": "সা'দী এ আয়াত থেকে তর্কের একটা আদব বের করে আনেন। তিনি লেখেন, আমাদের আর তোমাদের লক্ষ্য হোক আসল সত্যটা খোঁজা আর ইনসাফের পথে চলা। আমরা কী করতাম, সে কথা ছেড়ে দাও। তা যেন সত্য মানার পথে তোমাদের বাধা না হয়। শ্রোতাদের কাছে এ খুব ছোট একটা চাওয়া। শুধু এটুকু: আসল প্রশ্নের জায়গায় যেন মুমিনদের অতীত এনে বসানো না হয়।"
          },
          {
            "en": "He then gives his reason. The judgements of this world run on what is outward, and in it the truth is to be followed and falsehood avoided. As for deeds, they have another abode, where the best of judges gives the ruling and the most just of the just decides between those who dispute. So two matters are kept apart. What is true can be weighed here, now, by anyone. What each person's deeds were worth belongs to a court that neither side in the argument sits on.",
            "bn": "এরপর তিনি কারণটা বলেন। দুনিয়ার বিধান চলে বাইরে যা দেখা যায় তার উপর। এখানে করণীয় হলো সত্যকে মানা আর বাতিল থেকে দূরে থাকা। আর আমলের জন্য আছে অন্য এক ঘর। সেখানে ফয়সালা দেবেন সব বিচারকের শ্রেষ্ঠ বিচারক, আর বিবাদীদের মধ্যে মীমাংসা করবেন সবচেয়ে ন্যায়পরায়ণ সত্তা। দুটি বিষয় তাই আলাদা থাকল। সত্য কোনটি, তা এখানেই, এখনই, যে কেউ যাচাই করতে পারে। কার আমলের দাম কত, তার বিচার যে আদালতে, তর্কের কোনো পক্ষই সেখানে বিচারকের আসনে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Truce, Then a Dispute",
          "bn": "সন্ধির আয়াত, আর একটি মতভেদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi also describes what kind of verse this is: ayat muhadana wa mutaraka, a verse of truce and of leaving one another be. He says that it is abrogated by the sword. Then he records another statement, introduced only with 'it is said' and given no name: this came down before the verse of the sword. None of the other commentaries consulted here speaks of abrogation at this verse. On a similar clause in 42:15 al-Qurtubi himself records the opposite view as well, that the clause is not abrogated; the reflection on that verse sets out both sides. It is reported here with no ruling drawn from it.",
            "bn": "এটি কোন ধরনের আয়াত, কুরতুবী তা-ও বলেন: আয়াতু মুহাদানা ওয়া মুতারাকা, সন্ধির আয়াত, একে অন্যকে নিজের অবস্থায় ছেড়ে দেওয়ার আয়াত। তাঁর কথায়, তরবারির বিধানে এটি রহিত হয়েছে। এরপর কারও নাম না দিয়ে শুধু ‘বলা হয়’ বলে আরেকটি কথা আনেন: এটি নাযিল হয়েছিল তরবারির আয়াতের আগে। এখানে দেখা অন্য কোনো তাফসীর এ আয়াতে রহিত হওয়ার কথা তোলেনি। ৪২:১৫ আয়াতের কাছাকাছি একটি অংশে কুরতুবী নিজেই উল্টো মতটিও লিখেছেন: সেটি রহিত নয়। দুই পক্ষের কথাই আছে ওই আয়াতের প্রবন্ধে। এখানে শুধু জানানো হলো, এ থেকে কোনো বিধান টানা হয়নি।"
          },
          {
            "en": "One thing should be said plainly. The verse gives words to be spoken to the idolaters of the Prophet's ﷺ own time, and it licenses nothing against any living person or community. It is no permission to cut someone off, and no excuse to stop advising them. The surah itself does not stop calling after it. In 34:28 the Prophet ﷺ is sent to all mankind with good news and warning, and in 34:46 he is told to say: I only advise you of one thing. None of the commentaries consulted here attaches a hadith or an occasion to this verse.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াতের কথাগুলো বলতে বলা হয়েছিল নবী ﷺ-এর নিজের সময়ের মুশরিকদের। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কাউকে ছেঁটে ফেলার ছাড়পত্র এ নয়, উপদেশ দেওয়া বন্ধ করার অজুহাতও নয়। এ আয়াতের পর সূরাটির ডাক থেমে যায়নি। ৩৪:২৮ আয়াতে নবী ﷺ সমগ্র মানুষের কাছে প্রেরিত, সুসংবাদ আর সতর্কবাণী নিয়ে। ৩৪:৪৬ আয়াতে তাঁকে বলতে বলা হয়েছে: আমি তোমাদের শুধু একটি উপদেশ দিচ্ছি। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের কোনো ঘটনা জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question That Remains",
          "bn": "যে প্রশ্নটা থেকেই যায়"
        },
        "p": [
          {
            "en": "To say that you will not be asked about us is not to say that you will not be asked. Al-Qurtubi's remark that Allah recompenses everyone already closes that gap. So does 7:6, a link made here, and it does so for both sides at once: We will surely question those to whom a message was sent, and We will surely question the messengers. The next verse, 34:26, names the gathering at which the two sides will be judged.",
            "bn": "আমাদের নিয়ে তোমাদের জিজ্ঞেস করা হবে না, এর মানে এই নয় যে তোমাদের জিজ্ঞেসই করা হবে না। কুরতুবী যে বলেন আল্লাহ সবাইকে প্রতিদান দেবেন, তাতেই এই ফাঁক বন্ধ হয়ে যায়। ৭:৬ আয়াতও তা বন্ধ করে, দুই পক্ষের জন্য একসঙ্গে (এই যোগসূত্র এ লেখার): যাদের কাছে রাসূল পাঠানো হয়েছিল তাদের আমি অবশ্যই জিজ্ঞেস করব, আর রাসূলদেরও অবশ্যই জিজ্ঞেস করব। পরের আয়াত ৩৪:২৬ জানায় সেই সমাবেশের কথা, যেখানে দুই পক্ষের ফয়সালা হবে।"
          },
          {
            "en": "For a reader today the verse loosens two knots. One is the habit of keeping a file on religious people, so that their failings can stand between me and what I already know to be true. The other is the opposite burden, lying awake over a brother or a child as if their refusal would be written under my name. I owe them honest advice, given for their good and offered more than once. I do not owe an answer for what they do with it. For my own deeds, I do.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি দুটি গিঁট আলগা করে। একটা হলো ধার্মিক মানুষদের দোষের তালিকা জমিয়ে রাখার অভ্যাস, যাতে আমি যা সত্য বলে জানি তার সামনে ওই দোষগুলোকে দাঁড় করিয়ে দিতে পারি। অন্যটা এর উল্টো বোঝা। ভাই বা সন্তানের কথা ভেবে রাত জাগি, যেন তার মুখ ফিরিয়ে নেওয়াটা আমার নামেই লেখা হবে। তাদের কাছে আমার দায় হলো আন্তরিক উপদেশ, তাদেরই ভালোর জন্য, একবারে থেমে না গিয়ে। সে উপদেশ নিয়ে তারা কী করবে, তার জবাব আমাকে দিতে হবে না। আমার নিজের আমলের জবাব দিতে হবে।"
          }
        ]
      }
    ]
  },
  "34:27": {
    "sections": [
      {
        "h": {
          "en": "The Sixth Command to Say",
          "bn": "ষষ্ঠবারের মতো 'বলো'"
        },
        "p": [
          {
            "en": "Qul arūniya alladhīna alḥaqtum bihi shurakā'. Say: show me those you have attached to Him as partners. This is the sixth time in six verses that the Prophet ﷺ is told to say something. From 34:22 the passage has been a run of commands to speak: call on those you claim, ask who provides for you, tell them neither side answers for the other, tell them our Lord will gather us. This verse closes the run with a demand, then a single word of refusal, then the name of Allah with two of His names.",
            "bn": "কুল আরূনিয়াল্লাযীনা আলহাকতুম বিহী শুরাকা: বলো, তোমরা যাদেরকে তাঁর সঙ্গে শরীক হিসেবে জুড়ে দিয়েছ, তাদের আমাকে দেখাও। ছয়টি আয়াতের মধ্যে এ নিয়ে ষষ্ঠবার নবী ﷺ-কে কিছু বলতে বলা হলো। ৩৪:২২ থেকে পুরো অংশটাই একের পর এক মুখে বলার নির্দেশ: যাদের তোমরা দাবি করো তাদের ডাকো, জিজ্ঞেস করো কে তোমাদের রিযক দেন, জানিয়ে দাও এক পক্ষ অন্য পক্ষের জন্য জবাবদিহি করবে না, জানিয়ে দাও আমাদের রব আমাদের একত্র করবেন। এই আয়াতে ধারাটা শেষ হয় তিনটি ধাপে। প্রথমে একটি দাবি, তারপর প্রত্যাখ্যানের একটিমাত্র শব্দ, তারপর আল্লাহর নাম ও তাঁর দুটি গুণবাচক নাম।"
          },
          {
            "en": "At-Tabari names the speaker and the hearers at once. Allah says to His Prophet Muhammad ﷺ: say, O Muhammad, to these people who associate gods and idols with Allah, show me, O people, those you have joined to Him. As-Sa'di widens the speaker. Say to them, O Messenger, he writes, wa man nāba manābaka, and whoever stands in your place. On his reading the challenge is not fixed to one debate in Makkah. Whoever speaks for the oneness of Allah after the Prophet ﷺ may put the same question in the same words.",
            "bn": "তাবারী এক বাক্যেই বক্তা ও শ্রোতা দুজনকে চিনিয়ে দেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, যারা আল্লাহর সঙ্গে নানা উপাস্য আর মূর্তিকে শরীক করে, তাদের বলো, হে লোকেরা, যাদের তোমরা তাঁর সঙ্গে জুড়ে দিয়েছ, তাদের আমাকে দেখাও। সা'দী বক্তার পরিধি আরও বাড়ান। তাঁর ভাষায়: হে রাসূল, তাদের বলো তুমি, আর ওয়া মান নাবা মানাবাকা, তোমার জায়গায় যে দাঁড়ায় সেও। তাঁর পাঠে চ্যালেঞ্জটা মক্কার কোনো এক বিতর্কে আটকে নেই। নবী ﷺ-এর পরে যে-ই আল্লাহর একত্বের পক্ষে কথা বলে, সে একই প্রশ্ন একই ভাষায় তুলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing With the Heart",
          "bn": "হৃদয়ের দেখা, চোখের দেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the verb itself. Arūnī here, he says, may come from ru'yat al-qalb, the seeing of the heart, which is knowing. Then the verb takes three objects and shurakā' is the third, and the sense is 'arrifūnī: make known to me the idols and images you have made partners with Allah. Did they share in the creation of anything? Then make clear what it is. And if not, why do you worship them?",
            "bn": "কুরতুবী থামেন ক্রিয়াটির উপরেই। তাঁর মতে এখানে আরূনী আসতে পারে রু'ইয়াতুল কালব থেকে, অর্থাৎ অন্তরের দেখা, যার মানে জানা। তখন ক্রিয়াটি তিনটি কর্ম নেয়, আর শুরাকা হয় তৃতীয় কর্ম। অর্থ দাঁড়ায় আররিফূনী: যে মূর্তি আর প্রতিমাগুলোকে তোমরা আল্লাহর শরীক বানিয়েছ, তাদের আমাকে চিনিয়ে দাও। তারা কি কোনো কিছুর সৃষ্টিতে অংশ নিয়েছে? তাহলে খুলে বলো সেটা কী। আর যদি না নিয়ে থাকে, তবে তাদের ইবাদত করো কেন?"
          },
          {
            "en": "He then allows a second reading. Arūnī may come from ru'yat al-baṣar, the seeing of the eye. On that reading shurakā' is a ḥāl, a word describing a state: show me them, as partners, standing before me in that role. The first reading asks the idolaters for knowledge, the second asks them for something visible. On both readings the demand is the same in substance. Produce what you claim, in a form that can be checked.",
            "bn": "এরপর তিনি দ্বিতীয় একটি পাঠেরও সুযোগ রাখেন। আরূনী আসতে পারে রু'ইয়াতুল বাসার থেকে, অর্থাৎ চোখের দেখা। সে পাঠে শুরাকা হয় হাল, মানে অবস্থা বোঝানো শব্দ: শরীক হিসেবে, সেই ভূমিকায় দাঁড় করিয়ে তাদের আমাকে দেখাও। প্রথম পাঠে মুশরিকদের কাছে চাওয়া হচ্ছে জ্ঞান, দ্বিতীয় পাঠে চোখে দেখার মতো কিছু। দুই পাঠেই দাবির সারকথা এক: যা দাবি করছ, তা এমনভাবে হাজির করো যাতে যাচাই করা যায়।"
          },
          {
            "en": "The shorter commentaries lean toward the first sense. Al-Baghawi glosses arūnī as a'limūnī, inform me. The Muyassar adds the means of the showing: show me bi'l-ḥujja wa'd-dalīl, by proof and by evidence, those you have joined to Allah and made His partners in worship. So the showing the commentators have in mind is a showing of argument. That is why the verse reads as a challenge and not as mockery. It asks for evidence and waits for it.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলো প্রথম অর্থের দিকেই ঝোঁকে। বাগাভী আরূনী-র ব্যাখ্যা দেন আ'লিমূনী দিয়ে, অর্থাৎ আমাকে জানাও। মুয়াসসার দেখানোর মাধ্যমটাও বলে দেয়: যাদের তোমরা আল্লাহর সঙ্গে জুড়ে ইবাদতে তাঁর শরীক বানিয়েছ, তাদের বিল-হুজ্জাতি ওয়াদ-দালীল, অর্থাৎ যুক্তি আর প্রমাণ দিয়ে আমাকে দেখাও। তাহলে তাফসীরকারেরা যে দেখানোর কথা ভাবছেন, তা আসলে যুক্তি দেখানো। এ কারণেই আয়াতটি ঠাট্টা নয়, চ্যালেঞ্জ। আয়াত প্রমাণ চায়, আর তার জন্য অপেক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Joining Was Theirs",
          "bn": "জুড়ে দিয়েছিল তারাই"
        },
        "p": [
          {
            "en": "Then the verb that names the offence: alḥaqtum, you have attached, you have joined on. At-Tabari unfolds it: those you joined to Allah, fa-ṣayyartumūhum lahu shurakā' fī 'ibādatikum iyyāhum, and so turned them into His partners in your worship of them. In his wording the partnership is not something the idols ever held. It was conferred on them, and the act that conferred it was the worship itself. Ibn Kathir says the same: these gods you made andād, rivals to Allah, and turned into an 'adl, an equal to Him.",
            "bn": "এরপর সেই ক্রিয়া, যা অপরাধটার নাম বলে দেয়: আলহাকতুম, তোমরা জুড়ে দিয়েছ, লাগিয়ে দিয়েছ। তাবারী শব্দটি খুলে বলেন: যাদের তোমরা আল্লাহর সঙ্গে জুড়ে দিয়েছ, ফা সাইয়ারতুমূহুম লাহু শুরাকা ফী ইবাদাতিকুম ইয়্যাহুম, তাদের ইবাদত করে করে তোমরাই তাদের তাঁর শরীক বানিয়ে ফেলেছ। তাবারীর ভাষায় এই অংশীদারি মূর্তিগুলোর নিজেদের কখনো ছিল না। তা তাদের গায়ে চাপানো হয়েছে, আর চাপিয়েছে ইবাদত নিজেই। ইবন কাসীর ভিন্ন শব্দে একই কথা বলেন: এই উপাস্যদের তোমরা আল্লাহর আনদাদ, অর্থাৎ প্রতিদ্বন্দ্বী বানিয়েছ, তাঁর আদল, অর্থাৎ সমকক্ষ করে তুলেছ।"
          },
          {
            "en": "The grammar carries the same point. The subject of alḥaqtum is you. The partners did nothing to join themselves to Allah; the worshippers did the joining, and the verse holds them to it. As-Sa'di makes the claim explicit when he restates the challenge: show me those you have attached to Allah bi-za'mikum al-bāṭil, by your false claim. His word za'm echoes the opening of the run in 34:22, alladhīna za'amtum, those you claim. A partner that exists only as a claim has nothing behind it to show.",
            "bn": "ব্যাকরণও একই কথা বলে। আলহাকতুম ক্রিয়ার কর্তা হলো 'তোমরা'। শরীকেরা নিজেরা আল্লাহর সঙ্গে জুড়ে যায়নি। জুড়ে দিয়েছে উপাসকেরা, আর আয়াত সে দায় তাদের উপরেই রাখে। চ্যালেঞ্জটা নতুন করে বলার সময় সা'দী কথাটা স্পষ্ট করে দেন: যাদের তোমরা বি-যা'মিকুমুল বাতিল, অর্থাৎ নিজেদের মিথ্যা দাবির জোরে আল্লাহর সঙ্গে জুড়েছ, তাদের আমাকে দেখাও। তাঁর যা'ম শব্দটা মনে করিয়ে দেয় ৩৪:২২ আয়াতের শুরু, আল্লাযীনা যা'আমতুম, যাদের তোমরা দাবি করো। যে শরীকের অস্তিত্ব শুধু দাবিতে, তার পেছনে দেখানোর মতো কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Something to Point At",
          "bn": "আঙুল তোলার মতো কিছু"
        },
        "p": [
          {
            "en": "What would count as showing them? At-Tabari answers by filling in the question: show me mādhā khalaqū mina'l-arḍ am lahum shirkun fi's-samāwāt, what they have created of the earth, or whether they have a share in the heavens. His words are the wording of 35:40 and 46:4, where the same demand stands in the text with the same verb, arūnī. Elsewhere, 31:11 puts it in its barest form: this is the creation of Allah, so show me what those besides Him have created.",
            "bn": "কী দেখালে তাদের দেখানো হলো বলা যাবে? তাবারী প্রশ্নটা পূর্ণ করে এর জবাব দেন: আমাকে দেখাও মাযা খালাকূ মিনাল আরদি আম লাহুম শিরকুন ফিস-সামাওয়াত, পৃথিবীর কী তারা সৃষ্টি করেছে, কিংবা আসমানে তাদের কোনো অংশ আছে কি না। তাঁর এ কথাগুলো হুবহু ৩৫:৪০ ও ৪৬:৪ আয়াতের ভাষা, যেখানে একই ক্রিয়া আরূনী দিয়ে একই দাবি তোলা হয়েছে। আর ৩১:১১ আয়াত কথাটা বলে সবচেয়ে সাদামাটা রূপে: এ হলো আল্লাহর সৃষ্টি, এবার আমাকে দেখাও তিনি ছাড়া অন্যেরা কী সৃষ্টি করেছে।"
          },
          {
            "en": "Al-Baghawi puts the test as two questions: hal yakhluqūn wa hal yarzuqūn, do they create, and do they provide? The Muyassar keeps one: did they create anything? These are the questions the run-up has already pressed. In 34:22 the claimed gods own not an atom's weight in the heavens or on the earth, and in 34:24 the answer to who provides is Allah. Here the verse gathers what came before into one demand. Show what they did.",
            "bn": "বাগাভী পরীক্ষাটা রাখেন দুটি প্রশ্নে: হাল ইয়াখলুকূন ওয়া হাল ইয়ারযুকূন, তারা কি সৃষ্টি করে, তারা কি রিযক দেয়? মুয়াসসার রাখে একটিই: তারা কি কিছু সৃষ্টি করেছে? আগের আয়াতগুলো এ প্রশ্নগুলোই তুলে এসেছে। ৩৪:২২ আয়াতে দাবি করা উপাস্যেরা আসমানে বা যমীনে অণু পরিমাণেরও মালিক নয়, আর ৩৪:২৪ আয়াতে কে রিযক দেন তার জবাব আল্লাহ। এখানে আয়াতটি আগের সব কথা এক দাবিতে গুটিয়ে আনে: তারা কী করেছে, দেখাও।"
          },
          {
            "en": "As-Sa'di asks a different kind of question. Where are they, he writes, and where is the road to knowing them? Are they on the earth or in the sky? For the Knower of the unseen and the seen has told us that there is no partner to Him in existence. He cites 10:18, do you inform Allah of what He does not know in the heavens or on the earth, and 10:66, they follow nothing but assumption. Likewise, he adds, the chosen of His creation among the prophets and messengers know of no partner for Him.",
            "bn": "সা'দী ভিন্ন ধরনের প্রশ্ন করেন। তিনি লেখেন: তারা কোথায়? তাদের চেনার পথটাই বা কোথায়? তারা কি যমীনে আছে, নাকি আসমানে? কারণ যিনি গায়েব ও প্রকাশ্য সব জানেন, তিনি আমাদের জানিয়ে দিয়েছেন যে অস্তিত্বের জগতে তাঁর কোনো শরীক নেই। এর সমর্থনে তিনি আনেন ১০:১৮ আয়াত, তোমরা কি আল্লাহকে এমন কিছুর খবর দিচ্ছ যা তিনি আসমানে বা যমীনে জানেন না? আর ১০:৬৬ আয়াত, তারা ধারণা ছাড়া আর কিছুর অনুসরণ করে না। সঙ্গে যোগ করেন, তাঁর সৃষ্টির বিশেষ বান্দারা, নবী ও রাসূলগণও তাঁর কোনো শরীকের কথা জানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A No Before Any Reply",
          "bn": "জবাবের আগেই 'না'"
        },
        "p": [
          {
            "en": "Then one word: kallā. Al-Qurtubi gives two readings and leaves both standing. On the first, kallā means laysa'l-amru kamā za'amtum, the matter is not as you claimed. On the second, introduced with qīla, it is said, kallā answers a reply the text leaves out. It is as if He said, show me those you have attached to Him as partners; they said, they are the idols; and He said, kallā, He has no partners. The first refuses the claim; the second refuses the answer they would give.",
            "bn": "তারপর একটি শব্দ: কাল্লা। কুরতুবী দুটি পাঠ উল্লেখ করেন, আর দুটিকেই রেখে দেন। প্রথম পাঠে কাল্লা মানে লাইসাল আমরু কামা যা'আমতুম, ব্যাপারটা তোমাদের দাবির মতো নয়। দ্বিতীয় পাঠ তিনি আনেন কীলা, অর্থাৎ 'বলা হয়' দিয়ে। এ পাঠে কাল্লা এমন এক জবাবকে নাকচ করে, যা আয়াতে উহ্য রাখা হয়েছে। যেন তিনি বললেন, যাদের তোমরা তাঁর সঙ্গে শরীক হিসেবে জুড়ে দিয়েছ তাদের দেখাও। তারা বলল, এরা তো মূর্তিগুলো। তিনি বললেন, কাল্লা, তাঁর কোনো শরীক নেই। প্রথম পাঠ নাকচ করে দাবিটাকে, দ্বিতীয়টি নাকচ করে তাদের সম্ভাব্য জবাবকে।"
          },
          {
            "en": "At-Tabari gives kallā its bluntest gloss: kadhabū, they lied. The matter is not as they described, nor as they made out and said, that Allah has a partner. As-Sa'di explains why the word comes so fast: hādha's-su'āl lā yumkinuhum al-ijābatu 'anhu, this is a question they cannot answer, and for that reason He said kallā. Ibn Kathir unpacks the single word into four denials. He has no naẓīr, no peer; no nadīd, no rival; no sharīk, no partner; and no 'adīl, no equal.",
            "bn": "তাবারী কাল্লা-র সবচেয়ে সোজাসাপটা ব্যাখ্যা দেন: কাযাবূ, তারা মিথ্যা বলেছে। তারা যেভাবে বর্ণনা করেছে, যেভাবে বানিয়ে বলেছে যে আল্লাহর শরীক আছে, ব্যাপারটা মোটেই তেমন নয়। শব্দটি এত দ্রুত কেন আসে, তা বলেন সা'দী: হাযাস সুআলু লা ইউমকিনুহুমুল ইজাবাতু আনহু, এ এমন প্রশ্ন যার জবাব দেওয়া তাদের পক্ষে সম্ভব নয়, তাই তিনি বললেন কাল্লা। ইবন কাসীর এই এক শব্দকে খুলে চারটি নাকচে ভাগ করেন। তাঁর কোনো নাযীর, অর্থাৎ সমতুল্য নেই। নাদীদ, অর্থাৎ প্রতিদ্বন্দ্বী নেই। শারীক, অর্থাৎ অংশীদার নেই। আর আদীল, অর্থাৎ সমকক্ষও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Partners Should Stand",
          "bn": "শরীকের জায়গায় তাঁর নাম"
        },
        "p": [
          {
            "en": "Bal huwa'llāh: rather, He is Allah. Ibn Kathir reads the name as al-wāḥid al-aḥad alladhī lā sharīka lah, the One, the Only, who has no partner. At-Tabari reads it as al-ma'būd, the One who is worshipped, and adds a second denial beyond the fact: lā yaṣluḥu an yakūna lahu sharīkun fī mulkih, it is not even fitting that He should have a partner in His dominion. As-Sa'di puts it in terms of what is owed: none deserves to be taken as god and served in worship except Him.",
            "bn": "বাল হুওয়াল্লাহ: বরং তিনিই আল্লাহ। ইবন কাসীর নামটির ব্যাখ্যা দেন আল-ওয়াহিদুল আহাদুল্লাযী লা শারীকা লাহু দিয়ে, যিনি এক ও একমাত্র, যাঁর কোনো শরীক নেই। তাবারীর কাছে এর অর্থ আল-মা'বূদ, যাঁর ইবাদত করা হয়। এরপর তিনি বাস্তবতার বাইরেও আরেকটি নাকচ যোগ করেন: লা ইয়াসলুহু আন ইয়াকূনা লাহু শারীকুন ফী মুলকিহী, তাঁর রাজত্বে তাঁর কোনো শরীক থাকা শোভনই নয়। সা'দী কথাটা বলেন প্রাপ্যের ভাষায়: তিনি ছাড়া আর কেউ ইলাহ হিসেবে গৃহীত হওয়ার আর ইবাদত পাওয়ার যোগ্য নয়।"
          },
          {
            "en": "Al-Baghawi closes the verse with a question of his own: fa-annā yakūnu lahu sharīkun fī mulkih, so how could He have a partner in His dominion? Look at what the verse does with the space it opened. It asked for the partners to be brought forward, and in the place where they should have stood it puts a name. It does not list their failings again; 34:22 and 34:24 had done that. The answer to show me is not a counter-picture. It is He, named, with nothing beside Him.",
            "bn": "বাগাভী আয়াতের আলোচনা শেষ করেন নিজের একটি প্রশ্ন দিয়ে: ফা আন্না ইয়াকূনু লাহু শারীকুন ফী মুলকিহী, তাহলে তাঁর রাজত্বে তাঁর শরীক হয় কী করে? খেয়াল করুন, আয়াতটি যে জায়গা খুলেছিল সেখানে কী রাখে। শরীকদের সামনে হাজির করতে বলা হয়েছিল। যেখানে তাদের দাঁড়ানোর কথা, সেখানে আয়াত বসিয়ে দেয় একটি নাম। তাদের অক্ষমতার তালিকা আর নতুন করে দেয় না, সে কাজ ৩৪:২২ ও ৩৪:২৪ আয়াত আগেই সেরেছে। 'দেখাও' কথার জবাব পাল্টা কোনো ছবি নয়। জবাব তিনি নিজে, নাম ধরে, পাশে আর কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty Over All, Wise in All",
          "bn": "সবার উপর পরাক্রম, সবকিছুতে প্রজ্ঞা"
        },
        "p": [
          {
            "en": "The two closing names are read with different emphases. At-Tabari and the Muyassar take al-'Azīz as mighty fī intiqāmihi mimman ashraka bih, in His retribution on whoever associates partners with Him; the name faces the people addressed, as a warning. Ibn Kathir takes it as the might by which He has subdued everything and prevailed over everything. As-Sa'di draws the consequence for the partners themselves: everything besides Him is maqhūr, musakhkhar, mudabbar, subdued, made to serve, and governed. Al-Baghawi glosses it al-ghālib 'alā amrih, prevailing over His affair, the phrase of 12:21.",
            "bn": "শেষের দুটি নাম তাফসীরকারেরা পড়েন ভিন্ন ভিন্ন জোর দিয়ে। তাবারী ও মুয়াসসার আল-আযীয বুঝেছেন ফী ইনতিকামিহী মিম্মান আশরাকা বিহী অর্থে, অর্থাৎ যে তাঁর সঙ্গে শরীক করে তার থেকে প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী। এখানে নামটি সতর্কবাণী হয়ে সম্বোধিত লোকদের দিকেই মুখ করে আছে। ইবন কাসীরের কাছে এ সেই পরাক্রম, যা দিয়ে তিনি সবকিছুকে বশে এনেছেন, সবকিছুর উপর বিজয়ী হয়েছেন। সা'দী এর ফল টানেন শরীকদের উপর: তিনি ছাড়া সবকিছুই মাকহূর, মুসাখখার, মুদাববার, অর্থাৎ পরাভূত, কাজে নিয়োজিত, পরিচালিত। বাগাভীর ব্যাখ্যা আল-গালিবু আলা আমরিহী, নিজের কাজে তিনি সর্বজয়ী, যা ১২:২১ আয়াতের ভাষা।"
          },
          {
            "en": "Al-Ḥakīm is read the same way, from narrower to wider. At-Tabari has Him wise fī tadbīrihi khalqah, in His ordering of His creation, and al-Baghawi says the same. The Muyassar adds His words and His deeds to that ordering. Ibn Kathir extends it to four spheres: wise in His acts and His words, in His shar', the law He gives, and in His qadar, what He decrees. The two names together answer the challenge from both sides. No one can stand against Him, and nothing He has made or commanded is without purpose.",
            "bn": "আল-হাকীম নামটিও একইভাবে সংকীর্ণ থেকে প্রশস্ত অর্থে পড়া হয়। তাবারীর মতে তিনি প্রজ্ঞাময় ফী তাদবীরিহী খালকাহু, নিজের সৃষ্টিকে পরিচালনায়। বাগাভীও একই কথা বলেন। মুয়াসসার এর সঙ্গে জুড়ে দেয় তাঁর কথা ও কাজ। ইবন কাসীর একে চারটি ক্ষেত্রে ছড়িয়ে দেন: তাঁর কাজে ও কথায়, তাঁর শার'-এ, অর্থাৎ যে বিধান তিনি দেন, আর তাঁর কদর-এ, অর্থাৎ যা তিনি নির্ধারণ করেন। দুটি নাম মিলে চ্যালেঞ্জের জবাব দেয় দুই দিক থেকে। কেউ তাঁর মোকাবিলায় দাঁড়াতে পারে না, আর তাঁর সৃষ্টি বা হুকুমের কোনোটাই উদ্দেশ্যহীন নয়।"
          },
          {
            "en": "As-Sa'di turns al-Ḥakīm into an argument. He perfected what He created and made excellent what He legislated. If the wisdom of His law held nothing except this, he writes, it would be enough: that He commanded His oneness and sincere devotion to Him, loved it, and made it the road to salvation, and forbade associating partners with Him and taking rivals besides Him, and made that the road to misery and ruin. How much more, he adds, when everything He commands and forbids is full of wisdom.",
            "bn": "সা'দী আল-হাকীম নামটিকে একটি যুক্তিতে রূপ দেন। যা তিনি সৃষ্টি করেছেন নিখুঁত করেছেন, যা বিধান দিয়েছেন উত্তম করেছেন। তাঁর বিধানের প্রজ্ঞায় যদি শুধু এটুকুই থাকত, তবু যথেষ্ট হতো, সা'দী লেখেন: তিনি তাওহীদ আর একনিষ্ঠ দ্বীনের হুকুম দিয়েছেন, তা ভালোবেসেছেন, আর তাকে মুক্তির পথ বানিয়েছেন। শিরক আর তাঁকে বাদ দিয়ে প্রতিদ্বন্দ্বী গ্রহণ নিষেধ করেছেন, আর তাকে দুর্ভাগ্য ও ধ্বংসের পথ বানিয়েছেন। এটুকুই তাঁর প্রজ্ঞার পূর্ণতার প্রমাণ হিসেবে যথেষ্ট। তাহলে কেমন হবে, যখন তাঁর প্রতিটি আদেশ আর প্রতিটি নিষেধই প্রজ্ঞায় ভরা?"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Makkah, Asked of Us",
          "bn": "মক্কাকে বলা, আমাদের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "It needs saying plainly. The verse addresses the idolaters of the Prophet's ﷺ own time, the people at-Tabari calls those who associate gods and idols with Allah, and it describes a challenge put to them and the answer the verse itself supplies. It licenses nothing against any living person or community: no insult, no harm, and no verdict on anyone's final end. The Prophet ﷺ is told to say, to ask, and to wait for evidence. None of the commentaries fetched here attaches a hadith or an occasion of revelation to this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সম্বোধন করেছে নবী ﷺ-এর নিজের যুগের মুশরিকদের, তাবারীর ভাষায়, যারা আল্লাহর সঙ্গে নানা উপাস্য আর মূর্তিকে শরীক করে। আয়াত তাদের সামনে রাখা একটি চ্যালেঞ্জ আর আয়াতেরই দেওয়া জবাবের বর্ণনা দেয়। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। গালি দেওয়া নয়, ক্ষতি করা নয়, কারও শেষ পরিণতি নিয়ে রায় দেওয়াও নয়। নবী ﷺ-কে বলা হয়েছে শুধু বলতে, প্রশ্ন করতে আর প্রমাণের অপেক্ষা করতে। এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি।"
          },
          {
            "en": "The manner fits the passage. Ma'arif al-Qur'an, commenting on 34:24 within this same group of verses, observes that the addressees there are not called disbelievers or people gone astray. The Qur'an leaves them to judge which side is guided, an approach it credits to al-Qurtubi and Bayan al-Qur'an and ties to 16:125, argue with them in the way that is best. That remark is made on 34:24, not on this verse. Yet 34:27 keeps the same register. It does not call names. It asks for something to be shown.",
            "bn": "আয়াতের এই ভঙ্গি পুরো অংশটার সঙ্গেই মেলে। মাআরিফুল কুরআন এই একই আয়াতগুচ্ছের ভেতরে ৩৪:২৪ আয়াতের আলোচনায় দেখায়, সেখানে সম্বোধিত লোকদের কাফির বা পথভ্রষ্ট বলে ডাকা হয়নি। কোন পক্ষ হিদায়াতের উপর আছে, সে বিচার কুরআন তাদের হাতেই ছেড়ে দিয়েছে। এ পর্যবেক্ষণ মাআরিফ নিয়েছে কুরতুবী ও বয়ানুল কুরআন থেকে, আর যুক্ত করেছে ১৬:১২৫ আয়াতের সঙ্গে: উত্তম পন্থায় তাদের সঙ্গে বিতর্ক করো। কথাটা ৩৪:২৪ আয়াত নিয়ে, এই আয়াত নিয়ে নয়। তবু ৩৪:২৭ আয়াতও একই সুরে কথা বলে। কাউকে গালমন্দ করে না। শুধু দেখাতে বলে।"
          },
          {
            "en": "And the question does not stay in Makkah. As-Sa'di's whoever stands in your place means the believer may ask it, and the honest believer asks it first of himself. What have I attached to Allah in my own heart, a patron, a fear, a hope I treat as if it could give or withhold? If I were told to show what it has created or provided, I would find nothing to point to. That emptiness is the verse's gift. It clears the place, and then it says the name: He is Allah, the Mighty, the Wise.",
            "bn": "প্রশ্নটা মক্কাতেই থেমে থাকে না। সা'দীর 'তোমার জায়গায় যে দাঁড়ায়' কথার মানে, মুমিনও এ প্রশ্ন তুলতে পারে। আর সৎ মুমিন প্রশ্নটা সবার আগে নিজেকেই করে। আমার নিজের মনে আমি আল্লাহর সঙ্গে কী জুড়ে দিয়েছি? কোনো পৃষ্ঠপোষক, কোনো ভয়, কোনো আশা, যেন সে দিতে পারে বা আটকে রাখতে পারে? যদি বলা হয়, দেখাও সে কী সৃষ্টি করেছে, কী রিযক দিয়েছে, আঙুল তোলার মতো কিছুই খুঁজে পাব না। এই শূন্যতাই আয়াতের উপহার। আয়াত জায়গাটা খালি করে দেয়, তারপর নামটি উচ্চারণ করে: তিনিই আল্লাহ, মহাপরাক্রমশালী, মহাপ্রজ্ঞাময়।"
          }
        ]
      }
    ]
  },
  "34:28": {
    "sections": [
      {
        "h": {
          "en": "Where the Argument Turns",
          "bn": "যেখানে কথার মোড় ঘোরে"
        },
        "p": [
          {
            "en": "The verses just before it had been dismantling the gods of Makkah. Call on those you claim besides Allah, 34:22 says; they own not an atom's weight in the heavens or the earth, hold no share in either, and lend Him no help. Show me those you have attached to Him as partners, 34:27 presses, then answers itself: there is nothing to show. Having emptied the false gods of every power, the Qur'an turns, in 34:28, to the Messenger it did send: wa mā arsalnāka illā kāffatan li'n-nās bashīran wa nadhīran — We sent you only, comprehensively, to all mankind, as a bearer of glad tidings and a warner.",
            "bn": "এর ঠিক আগের আয়াতগুলো মক্কার দেবতাদের একে একে ভেঙে দিচ্ছিল। ৩৪:২২ বলছে, আল্লাহ ছাড়া যাদের তোমরা উপাস্য মনে করো, তাদের ডাকো; আসমান-জমিনে অণু পরিমাণ জিনিসেরও তারা মালিক নয়, এ দুটিতে তাদের কোনো অংশ নেই, আর আল্লাহকে তারা কোনো সাহায্যও করে না। ৩৪:২৭ চেপে ধরে: যাদের তাঁর সঙ্গে অংশীদার বানিয়ে জুড়ে দিয়েছ, আমাকে দেখাও তো। তারপর নিজেই জবাব দেয়: দেখানোর মতো কিছুই নেই। মিথ্যা উপাস্যদের হাত থেকে সব ক্ষমতা কেড়ে নেওয়ার পর কুরআন ৩৪:২৮-এ ফেরে সেই রাসূলের দিকে, যাঁকে আল্লাহ সত্যিই পাঠিয়েছেন: ওয়া মা আরসালনাকা ইল্লা কাফ্‌ফাতান লিন্‌নাসি বাশীরাও ওয়া নাযীরা। আমি তোমাকে সমগ্র মানবজাতির কাছে কেবল সুসংবাদদাতা ও সতর্ককারী করেই পাঠিয়েছি।"
          },
          {
            "en": "Ibn Kathir opens his comment by naming the one addressed: Allah speaks here to His servant and Messenger Muhammad ﷺ. He reads kāffatan li'n-nās as to the whole of creation among those bound by accountability, and ties it to two other verses, 7:158, Say, O mankind, I am the Messenger of Allah to you all, and 25:1, that he be a warner to all the worlds. The whole weight of the sentence rests on one word, kāffah, and the rest of its meaning turns around it.",
            "bn": "ইবন কাসীর তাফসীর শুরু করেন কাকে বলা হচ্ছে তা জানিয়ে: এখানে আল্লাহ কথা বলছেন তাঁর বান্দা ও রাসূল মুহাম্মদ ﷺ-এর সঙ্গে। কাফ্‌ফাতান লিন্‌নাস-এর অর্থ তিনি করেন এভাবে: সৃষ্টির মধ্যে যাদের উপর শরীয়তের দায় আছে, তাদের সবার কাছে। এর সঙ্গে তিনি আরও দুটি আয়াত মিলিয়ে দেন। ৭:১৫৮: বলো, হে মানুষ, আমি তোমাদের সবার কাছে আল্লাহর রাসূল। আর ২৫:১: যাতে তিনি সারা জগতের জন্য সতর্ককারী হন। গোটা বাক্যের ভার একটি শব্দের উপর, কাফ্‌ফাহ; বাকি সব অর্থ তাকে ঘিরেই ঘোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading Against the Grammar",
          "bn": "ব্যাকরণের উল্টো পথে এক পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with the word order. The sentence as it stands reads kāffatan li'n-nās, but the sense, he says, is li'n-nāsi kāffatan — for the people, all of them. There is taqdīm wa ta'khīr here, a fronting and a postponing: the word that grammar would place last has been pulled to the front. Read straight, kāffatan carries the meaning of 'āmmatan, in general, to everyone. So the first and plainest sense of the verse is that the Messenger was sent to all people, with no group left outside the address.",
            "bn": "কুরতুবী শুরু করেন শব্দের ক্রম দিয়ে। আয়াতে আছে কাফ্‌ফাতান লিন্‌নাস, কিন্তু তিনি বলেন, অর্থটা হলো লিন্‌নাসি কাফ্‌ফাতান: মানুষের জন্য, তাদের সবার জন্য। এখানে আছে তাকদীম ওয়া তাখীর, অর্থাৎ আগ-পিছ করা: ব্যাকরণ মতে যে শব্দের জায়গা শেষে, তাকে টেনে সামনে আনা হয়েছে। সোজাসুজি পড়লে কাফ্‌ফাতান মানে আম্মাতান, অর্থাৎ সাধারণভাবে সবার কাছে। তাই আয়াতের প্রথম ও সবচেয়ে সরল অর্থ: রাসূলকে পাঠানো হয়েছে সব মানুষের কাছে, কোনো দলকেই এই ডাকের বাইরে রাখা হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the same grammar and draws the point out. The word kāffah, it explains, is grammatically a ḥāl, an adverbial state, tied to nās, the people; so the ordinary arrangement would have been li'n-nāsi kāffatan, for the people as a whole. But to put a clear accent on the universality of this mission, kāffah was set to come earlier in the line. The displacement is not loose style; it is emphasis built into the syntax. The word means universal, inclusive of all, with no one excluded from it.",
            "bn": "মাআরিফুল কুরআন একই ব্যাকরণ ধরে কথাটা আরও খুলে বলে। মাআরিফ বুঝিয়ে দেয়, কাফ্‌ফাহ শব্দটি ব্যাকরণে হাল, অর্থাৎ অবস্থাবাচক পদ, আর তা যুক্ত নাস তথা মানুষের সঙ্গে। তাই স্বাভাবিক ক্রম হতো লিন্‌নাসি কাফ্‌ফাতান, গোটা মানবজাতির জন্য। কিন্তু এই রিসালাত যে সবার জন্য, সে কথায় স্পষ্ট জোর দিতে কাফ্‌ফাহ-কে আগে এনে বসানো হয়েছে। এই আগ-পিছ এলোমেলো লেখার ঢং নয়; জোরটা বাক্যের গঠনেই গেঁথে দেওয়া। শব্দটির মানে সর্বজনীন: সবাইকে ঘিরে, কাউকে বাদ না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Word About You",
          "bn": "নাকি কথাটা তোমাকে নিয়ে"
        },
        "p": [
          {
            "en": "But Qurtubi does not stop at one reading, and the alternatives attach the word to the Messenger rather than to the people. Az-Zajjāj took it as illā jāmi'an li'n-nās, We sent you only as one who gathers the people, by warning and conveyance, making al-kāffah mean al-jāmi', the gatherer. Others read kāffan li'n-nās, one who restrains them: he holds them back from the disbelief they are in and calls them to Islam, the final hā' added for intensity. A third reading supplies a dropped word, dhā kāffatin, a possessor of restraint, drawing on kaff ath-thawb, the hemming of a garment by folding its two edges together.",
            "bn": "তবে কুরতুবী এক ব্যাখ্যাতেই থামেন না, আর বাকি ব্যাখ্যাগুলো শব্দটিকে মানুষের বদলে রাসূলের সঙ্গে জোড়ে। যাজ্জাজ একে নিয়েছেন ইল্লা জামিআন লিন্‌নাস অর্থে: আমি তোমাকে কেবল মানুষকে একত্র করার জন্য পাঠিয়েছি, সতর্ক করে আর বার্তা পৌঁছে দিয়ে। এতে কাফ্‌ফাহ মানে দাঁড়ায় জামি, অর্থাৎ যিনি একত্র করেন। অন্যরা পড়েন কাফ্‌ফান লিন্‌নাস, অর্থাৎ যিনি তাদের ঠেকান: তারা যে কুফরে আছে তা থেকে তাদের বিরত রাখেন আর ইসলামের দিকে ডাকেন; শেষের হা যোগ হয়েছে জোর বোঝাতে। তৃতীয় এক ব্যাখ্যায় একটি শব্দ উহ্য ধরা হয়: 'যা কাফ্‌ফাতিন', অর্থাৎ ঠেকানোর অধিকারী। এর উৎস কাফ্‌ফুস সাউব, মানে কাপড়ের দুই কিনারা ভাঁজ করে মুড়ে সেলাই করা।"
          },
          {
            "en": "Al-Baghawi records the same restraining sense: kāffah as kāffan, one who holds the people back from the disbelief they are in, the hā' again for emphasis. So the grammar leaves a real fork. Is kāffatan a word about the people, that he was sent to all of them, or a word about the Messenger, that he was sent as a restrainer and gatherer of them? The commentators hold both without forcing a choice, though the sense most of them lead with, and the one the whole passage leans on, is the first: the reach of the message to everyone.",
            "bn": "বাগাভীও একই ঠেকানোর অর্থ উল্লেখ করেন: কাফ্‌ফাহ মানে কাফ্‌ফান, অর্থাৎ যিনি মানুষকে তাদের কুফর থেকে ফিরিয়ে রাখেন; শেষের হা এখানেও জোরের জন্য। ফলে ব্যাকরণে সত্যিই দুটি পথ খোলা থাকে। কাফ্‌ফাতান কি মানুষ সম্পর্কে কথা, অর্থাৎ তাঁকে তাদের সবার কাছে পাঠানো হয়েছে? নাকি রাসূল সম্পর্কে কথা, অর্থাৎ তাঁকে পাঠানো হয়েছে মানুষকে ফিরিয়ে রাখার ও একত্র করার দায়িত্ব দিয়ে? তাফসীরকারেরা কোনোটিকে জোর করে বেছে না নিয়ে দুটিই রাখেন। তবে তাঁদের বেশির ভাগ প্রথম অর্থটিকেই আগে আনেন, আর গোটা প্রসঙ্গও তার উপরেই ভর দেয়: বার্তা পৌঁছায় সবার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Every People, Not One",
          "bn": "এক জাতির নয়, সব জাতির কাছে"
        },
        "p": [
          {
            "en": "At-Tabari fills in what 'all people' rules out. Allah did not send you, he writes, to the idolaters of your own people alone, but kāffatan li'n-nāsi ajma'īn — to all mankind together, the Arab among them and the non-Arab, the red and the black — a bearer of good news to whoever obeys you and a warner to whoever calls you a liar. Al-Baghawi reads the same breadth into li'n-nās: to the people in general, to their red and their black. The scope is drawn in the plainest terms, across every nation and every colour.",
            "bn": "সব মানুষ কথাটা কোন সংকীর্ণ অর্থকে নাকচ করে দেয়, তাবারী তা খুলে বলেন। তিনি লেখেন, আল্লাহ তোমাকে কেবল তোমার নিজ জাতির মুশরিকদের কাছে পাঠাননি, বরং কাফ্‌ফাতান লিন্‌নাসি আজমাঈন, অর্থাৎ গোটা মানবজাতির কাছে পাঠিয়েছেন: আরব-অনারব, লাল-কালো সবার কাছে। যে তোমার আনুগত্য করবে তার জন্য তুমি সুসংবাদদাতা, আর যে তোমাকে মিথ্যাবাদী বলবে তার জন্য সতর্ককারী। বাগাভীও লিন্‌নাস শব্দে একই ব্যাপকতা দেখেন: সাধারণভাবে সব মানুষের কাছে, তাদের লাল ও কালো সবার কাছে। পরিধিটা বলা হয়েছে একেবারে সোজা ভাষায়: প্রতিটি জাতি, প্রতিটি বর্ণ।"
          },
          {
            "en": "Ibn Kathir gathers the early voices to the same point. Muhammad bin Ka'b glossed the verse simply as ilā an-nās 'āmmatan, to the people at large. Qatadah went further and drew the consequence: Allah sent Muhammad ﷺ to the Arabs and the non-Arabs alike, so the most honoured of them with Allah is the one most obedient to Him. The universality carries a leveller inside it. Once the message is for everyone, no people and no language holds a rank of its own; the only standing that counts is obedience.",
            "bn": "ইবন কাসীর প্রথম যুগের আলেমদের কথা এক জায়গায় এনে একই সিদ্ধান্তে পৌঁছান। মুহাম্মদ ইবন কাব আয়াতটির সহজ ব্যাখ্যা দেন: ইলান্‌নাসি আম্মাতান, অর্থাৎ সাধারণভাবে সব মানুষের কাছে। কাতাদা আরও এগিয়ে এর ফলটাও বলে দেন: আল্লাহ মুহাম্মদ ﷺ-কে আরব ও অনারব সবার কাছে পাঠিয়েছেন, তাই তাদের মধ্যে আল্লাহর কাছে সবচেয়ে সম্মানিত সে-ই, যে তাঁর সবচেয়ে বেশি অনুগত। এই সর্বজনীনতার ভেতরেই আছে সবাইকে সমান করে দেওয়ার কথা। বার্তা যখন সবার জন্য, তখন কোনো জাতি বা ভাষার আলাদা কোনো মর্যাদা থাকে না; মর্যাদা মাপা হয় কেবল আনুগত্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Jinn and Every Age",
          "bn": "জিন ও সব যুগের জন্য"
        },
        "p": [
          {
            "en": "Ibn Kathir cites Ibn Abbas, who stretches the word wider still. Ibn Abbas held that Allah favoured Muhammad ﷺ over the dwellers of heaven and over the prophets; asked how over the prophets, he answered from the Qur'an. Of every earlier messenger Allah said, We sent no messenger except in the tongue of his people (14:4); but to this Prophet He said, We sent you only kāffatan li'n-nās. So He sent him, Ibn Abbas concluded, to both the jinn and mankind. The words I was sent to the black and the red, Ibn Kathir adds, Mujāhid reads as jinn and mankind, and others as Arab and non-Arab; both are sound.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যাতে শব্দটির পরিধি আরও বেড়ে যায়। ইবন আব্বাস বলতেন, আল্লাহ মুহাম্মদ ﷺ-কে আসমানবাসীদের উপর এবং নবীদের উপর মর্যাদা দিয়েছেন। নবীদের উপর কীভাবে, জিজ্ঞেস করা হলে তিনি জবাব দেন কুরআন থেকেই। আগের প্রত্যেক রাসূল সম্পর্কে আল্লাহ বলেছেন, আমি প্রত্যেক রাসূলকে তার জাতির ভাষাতেই পাঠিয়েছি (১৪:৪); কিন্তু এই নবীকে বলেছেন, আমি তোমাকে কেবল কাফ্‌ফাতান লিন্‌নাস করে পাঠিয়েছি। ইবন আব্বাসের সিদ্ধান্ত: তাই আল্লাহ তাঁকে জিন ও মানুষ উভয়ের কাছেই পাঠিয়েছেন। ইবন কাসীর আরও বলেন, 'আমাকে কালো ও লালের কাছে পাঠানো হয়েছে' কথাটিকে মুজাহিদ বোঝেন জিন ও মানুষ অর্থে, আর অন্যরা আরব ও অনারব অর্থে; দুটিই সঠিক।"
          },
          {
            "en": "Ma'arif al-Qur'an gathers the reach along a second axis as well. The mission is not for human beings only but for the jinn alongside them, and not for those who stood in the Prophet's own lifetime only but for every generation that would follow, on to the last day. 'All mankind' is therefore a claim about time as much as about place: no later age falls outside the address, and no reader of any century can treat the call as spoken past them to some earlier world.",
            "bn": "মাআরিফুল কুরআন এই ব্যাপকতাকে আরেক দিক থেকেও দেখে। এই রিসালাত কেবল মানুষের জন্য নয়, তাদের সঙ্গে জিনের জন্যও। আর কেবল নবীর ﷺ জীবদ্দশায় যারা ছিল তাদের জন্যও নয়, বরং এর পরে আসা প্রতিটি প্রজন্মের জন্য, কিয়ামত পর্যন্ত। তাই সমগ্র মানবজাতি কথাটা যেমন স্থানের, তেমনি সময়েরও দাবি। পরের কোনো যুগ এই ডাকের বাইরে পড়ে না, আর কোনো শতাব্দীর পাঠকই ভাবতে পারেন না যে ডাকটা তাঁকে পাশ কাটিয়ে আগের কোনো যুগের লোকদের উদ্দেশে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hadith of the Five",
          "bn": "পাঁচটি জিনিসের হাদিস"
        },
        "p": [
          {
            "en": "The Prophet ﷺ stated the point himself, in a hadith Jābir bin ʿAbdullāh reports and both al-Bukhārī and Muslim record, sound by their own criterion. Al-Bukhārī's text (335) reads: 'I have been given five things which were not given to anyone before me. I was made victorious by awe cast the distance of a month's journey. The earth has been made for me a place of prayer and a means of purification, so whenever the time of prayer comes, any man of my nation may pray. The spoils of war have been made lawful for me, and were not lawful for anyone before me.' (our translation)",
            "bn": "নবী ﷺ নিজেই কথাটা বলে গেছেন। হাদিসটি জাবির ইবন আবদুল্লাহ (রাঃ) বর্ণনা করেছেন, আর বুখারী ও মুসলিম দুজনেই তা সংকলন করেছেন; তাঁদের নিজ মানদণ্ডে এটি সহীহ। বুখারীর পাঠ (৩৩৫) এরকম: \"আমাকে এমন পাঁচটি জিনিস দেওয়া হয়েছে, যা আমার আগে কাউকে দেওয়া হয়নি। এক মাসের পথের দূরত্ব থেকেই ভীতি ছড়িয়ে দিয়ে আমাকে বিজয়ী করা হয়েছে। গোটা জমিনকে আমার জন্য সালাতের জায়গা ও পবিত্রতার উপায় করা হয়েছে; তাই আমার উম্মতের যে কেউ যেখানেই সালাতের সময় পাবে, সেখানেই সালাত পড়ে নেবে। গনীমত আমার জন্য হালাল করা হয়েছে, যা আমার আগে কারও জন্য হালাল ছিল না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "He continued: 'I have been given intercession; and every prophet used to be sent to his own people only, but I have been sent to all mankind.' (our translation) That last gift is this very verse, spoken by the one it was revealed about. Ibn Kathir cites the hadith directly under kāffatan li'n-nās, Ma'arif al-Qur'an under the same word, and al-Baghawi reports it from Jābir for its closing clause. The first four gifts mark out what set this Prophet ﷺ apart from those before him; the fifth names the very scope the verse had already fixed.",
            "bn": "তিনি আরও বলেন: \"আমাকে শাফাআত দেওয়া হয়েছে। আর আগে প্রত্যেক নবীকে পাঠানো হতো কেবল তাঁর নিজ জাতির কাছে, কিন্তু আমাকে পাঠানো হয়েছে সমগ্র মানবজাতির কাছে।\" (আমাদের অনুবাদ) এই শেষ দানটি আসলে এই আয়াতই, যাঁর সম্পর্কে আয়াতটি নাজিল হয়েছে তাঁরই মুখে উচ্চারিত। ইবন কাসীর হাদিসটি এনেছেন সরাসরি কাফ্‌ফাতান লিন্‌নাস-এর ব্যাখ্যায়, মাআরিফুল কুরআনও একই শব্দের আলোচনায়, আর বাগাভী এর শেষ বাক্যটির জন্য জাবির (রাঃ) থেকে এটি বর্ণনা করেন। প্রথম চারটি দান দেখায়, আগের নবীদের থেকে এই নবীকে ﷺ কী আলাদা করেছে; পঞ্চমটি সেই পরিধিরই কথা বলে, যা আয়াত আগেই ঠিক করে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why This Must Be Last",
          "bn": "কেন তিনিই শেষ নবী"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a further consequence that the word carries. If the mission runs to every people and every age, then its reach across time has an implication the verse does not state but entails: this Prophet ﷺ must be the last and final one, with no prophet to come after him. A commission that never expires does not leave room for a successor. The universality the verse asserts and the finality the Qur'an teaches elsewhere are, on this reading, two sides of a single claim.",
            "bn": "মাআরিফুল কুরআন শব্দটি থেকে আরও একটি ফল বের করে। রিসালাত যদি প্রতিটি জাতি ও প্রতিটি যুগ পর্যন্ত পৌঁছায়, তাহলে সময়ের এই বিস্তার থেকে একটা কথা নিজে থেকেই এসে যায়, আয়াত যা মুখে বলে না: এই নবী ﷺ-কেই হতে হবে শেষ নবী, তাঁর পরে আর কোনো নবী আসবেন না। যে দায়িত্বের মেয়াদ কখনো ফুরায় না, সেখানে উত্তরসূরির জায়গা থাকে না। এই ব্যাখ্যা অনুযায়ী আয়াত যে সর্বজনীনতার ঘোষণা দেয় আর কুরআন অন্যত্র যে খতমে নবুওয়াত শেখায়, দুটি একই দাবির দুই পিঠ।"
          },
          {
            "en": "The reasoning Ma'arif gives is plain. A new prophet was sent, it observes, when the teaching of the prophet before him had been distorted or altered, to set the people right again. But the law of this Prophet ﷺ and his Book, the Qur'an, stand under a guarantee Allah took upon Himself: their protection until the last day. Since the message survives in its original state, with nothing lost to tampering, there is no gap left for another prophet to fill. The scope of the mission and its permanence hold together.",
            "bn": "মাআরিফের যুক্তিটা সোজা। আগে নতুন নবী পাঠানো হতো তখনই, যখন আগের নবীর শিক্ষা বিকৃত হয়ে যেত বা বদলে যেত; উদ্দেশ্য ছিল মানুষকে আবার সঠিক পথে ফেরানো। কিন্তু এই নবীর ﷺ শরীয়ত আর তাঁর কিতাব কুরআনের হিফাজতের দায়িত্ব আল্লাহ নিজেই নিয়েছেন, শেষ দিন পর্যন্ত। বার্তা যেহেতু তার আসল রূপেই টিকে আছে, বিকৃতিতে কিছুই হারায়নি, তাই আরেক নবী এসে পূরণ করবেন এমন কোনো ফাঁক আর নেই। রিসালাতের পরিধি আর তার স্থায়িত্ব একে অন্যকে ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tidings, Warning, and the Unknowing",
          "bn": "সুসংবাদ, সতর্কতা ও অজ্ঞতা"
        },
        "p": [
          {
            "en": "The two offices named in the verse, bashīr and nadhīr, the commentators read as a matched pair: Ibn Kathir and al-Qurtubi take the bringer of glad tidings to carry the news of Paradise to whoever obeys, and the warner to warn of the Fire whoever disbelieves. As-Sa'di frames the whole task narrowly. The Messenger was sent only to give these tidings and this warning, and to tell people which deeds earn each; beyond that, laysa laka min al-amri shay' — the matter is not yours at all. Whatever the deniers demand of him is not his office; it rests with Allah.",
            "bn": "আয়াতে দুটি দায়িত্বের নাম আছে, বাশীর ও নাযীর, আর তাফসীরকারেরা এ দুটিকে জোড়া হিসেবে পড়েন। ইবন কাসীর ও কুরতুবীর মতে সুসংবাদদাতা জান্নাতের খবর দেন তাকে, যে আনুগত্য করে; আর সতর্ককারী জাহান্নামের ভয় দেখান তাকে, যে কুফরি করে। সাদী গোটা কাজটাকে একটা ছোট গণ্ডিতে বাঁধেন। রাসূলকে পাঠানো হয়েছে কেবল এই সুসংবাদ ও সতর্কবাণী দিতে, আর মানুষকে জানাতে কোন আমলে কোনটি মেলে। এর বাইরে, লাইসা লাকা মিনাল আমরি শাই: এ বিষয়ে তোমার কোনো এখতিয়ারই নেই। অস্বীকারকারীরা তাঁর কাছে যা দাবি করে, তা তাঁর দায়িত্ব নয়; তা আল্লাহর হাতে।"
          },
          {
            "en": "Then the turn: wa lākinna akthara an-nās lā yaʿlamūn, but most of the people do not know. Al-Qurtubi reads it as not knowing what is with Allah — these are the idolaters, who in that hour outnumbered the believers. As-Sa'di sharpens it: they have no sound knowledge, being either ignorant or obstinate, men who do not act on what they know, so it is as though they know nothing. From that unknowing, he adds, they turned the Messenger's refusal of their demands into a reason to reject his call. Al-Muyassar keeps it simple: not knowing the truth, they turn away from it.",
            "bn": "তারপর মোড় ঘোরে: ওয়া লাকিন্না আকসারান্‌নাসি লা ইয়ালামূন, কিন্তু অধিকাংশ মানুষ জানে না। কুরতুবীর মতে এর মানে, আল্লাহর কাছে কী আছে তা তারা জানে না; এরা সেই মুশরিকরা, যারা তখন সংখ্যায় মুমিনদের চেয়ে বেশি ছিল। সাদী কথাটা আরও ধারালো করেন: তাদের কোনো সঠিক জ্ঞান নেই; তারা হয় মূর্খ, নয়তো একগুঁয়ে, যা জানে সে অনুযায়ী আমল করে না, তাই যেন কিছুই জানে না। তিনি আরও বলেন, এই অজ্ঞতা থেকেই তারা রাসূল তাদের দাবি পূরণ করেননি বলে সেটাকেই তাঁর দাওয়াত প্রত্যাখ্যানের অজুহাত বানিয়েছে। মুয়াসসার সহজ করে বলে: সত্য জানে না বলেই তারা তা থেকে মুখ ফিরিয়ে নেয়।"
          },
          {
            "en": "So the verse closes not on the crowd but on a quiet fact about it: the call is sent to all, and most of those it is sent to never learn that it is. That leaves the reader who does know in a particular place. To read the word kāffah rightly is to see oneself standing inside it, not to marvel that the message is vast but to feel that it is addressed. What the verse asks of such a reader is small and exact: to take the news as meant for him, and to pass it on to the age the mission had already reached past him toward.",
            "bn": "তাই আয়াত শেষ হয় ভিড়ের উপর নয়, ভিড় সম্পর্কে এক নীরব সত্যের উপর: ডাক পাঠানো হয়েছে সবার কাছে, অথচ যাদের কাছে পাঠানো, তাদের বেশির ভাগ কখনো জানতেই পারে না যে ডাকটা তাদেরই জন্য। ফলে যে পাঠক জানেন, তাঁর অবস্থান আলাদা। কাফ্‌ফাহ শব্দটা ঠিকভাবে পড়া মানে নিজেকে তার ভেতরে দাঁড়ানো দেখা। বার্তা কত বিশাল, তা ভেবে অবাক হওয়া নয়; বরং টের পাওয়া যে কথাটা আমাকেই বলা হচ্ছে। এমন পাঠকের কাছে আয়াতের চাওয়া ছোট, কিন্তু নির্দিষ্ট: খবরটাকে নিজের জন্য পাঠানো বলে গ্রহণ করা, আর তা পৌঁছে দেওয়া পরের যুগের কাছে, যে যুগ পর্যন্ত রিসালাত তাঁকে ছাড়িয়ে আগেই পৌঁছে গেছে।"
          }
        ]
      }
    ]
  },
  "34:30": {
    "sections": [
      {
        "h": {
          "en": "A Date Asked, a Day Given",
          "bn": "তারিখের প্রশ্ন, দিনের জবাব"
        },
        "p": [
          {
            "en": "Wa yaquluna mata hadha al-wa'du in kuntum sadiqin: and they say, when is this promise, if you are truthful? That is 34:29, and the verse here is its answer. The question comes straight after 34:28 has told the Prophet ﷺ that he was sent to all mankind as a bringer of good tidings and a warner, though most people do not know. The warner had spoken of a Day to come. His hearers did not ask what it would bring. They asked him to name its date.",
            "bn": "ওয়া ইয়াকূলূনা মাতা হাযাল ওয়া'দু ইন কুনতুম সাদিকীন: তারা বলে, তোমরা সত্যবাদী হলে বলো, এই প্রতিশ্রুতি কবে? এটি ৩৪:২৯ আয়াত, আর আলোচ্য আয়াতটি তারই জবাব। প্রশ্নটা এসেছে ৩৪:২৮ আয়াতের ঠিক পরে। সেখানে নবী ﷺ-কে জানানো হয়েছে, তাঁকে পাঠানো হয়েছে গোটা মানবজাতির জন্য সুসংবাদদাতা ও সতর্ককারী করে, যদিও অধিকাংশ মানুষ তা জানে না। সতর্ককারী এক আগামী দিনের কথা বলেছিলেন। শ্রোতারা জানতে চায়নি, সে দিন কী নিয়ে আসবে। তারা চেয়েছিল, তিনি দিনটার তারিখ বলে দিন।"
          },
          {
            "en": "Ibn Kathir, in the abridged English commentary that takes 34:28 to 34:30 together, reads the question as a sign of how unlikely the disbelievers thought it that the Hour would ever come. He sets 42:18 beside it: those who believe not therein seek to hasten it, while those who believe are fearful of it, and know that it is the very truth. A single Day draws opposite postures from those who hear of it. The taunt itself is examined in the reflection on 27:71; the interest here is the reply.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৩৪:২৮ থেকে ৩৪:৩০ আয়াত একসঙ্গে আলোচনা করে। সেখানে তিনি প্রশ্নটিকে দেখেন এর চিহ্ন হিসেবে যে কিয়ামত কোনোদিন আসবে, কাফিররা তা প্রায় অসম্ভব ভাবত। পাশে রাখেন ৪২:১৮ আয়াত: যারা তাতে বিশ্বাস করে না, তারাই তা তাড়াতাড়ি চায়, আর যারা বিশ্বাস করে, তারা তাকে ভয় করে এবং জানে যে তা সত্য। একই দিনের খবর শুনে মানুষ দাঁড়ায় দুই বিপরীত অবস্থানে। ঠাট্টাটা নিয়ে আলোচনা আছে ২৭:৭১ আয়াতের প্রতিফলনে। এখানে দেখার বিষয় জবাবটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Promise Answered by Appointment",
          "bn": "ওয়াদার জবাবে মীআদ"
        },
        "p": [
          {
            "en": "Qul lakum mi'adu yawmin: say, for you is the appointment of a Day. The reply takes up the questioners' own word. They asked about al-wa'd, the promise; they are answered with a mi'ad, and both words grow from the same root, w-'-d. Al-Qurtubi glosses it briefly: al-mi'ad al-miqat, the appointment is the appointed time. A promise can sound open, something that may come or may not. An appointment is a promise whose time is already set, even when the person who hears it is not told what that time is.",
            "bn": "কুল লাকুম মীআদু ইয়াওম: বলো, তোমাদের জন্য আছে এক দিনের নির্ধারিত সময়। জবাবটা প্রশ্নকারীদের নিজেদের শব্দটাই তুলে নেয়। তারা জিজ্ঞেস করেছিল আল-ওয়া'দ, অর্থাৎ প্রতিশ্রুতি নিয়ে। জবাবে পেল মীআদ। দুটি শব্দই এসেছে একই ধাতু থেকে: ওয়াও, আইন, দাল। কুরতুবী অল্প কথায় অর্থ বলে দেন: আল-মীআদ মানে আল-মীকাত, নির্ধারিত সময়। প্রতিশ্রুতি শুনলে মনে হতে পারে খোলা কোনো কথা, আসতেও পারে, না-ও আসতে পারে। কিন্তু মীআদ এমন প্রতিশ্রুতি, যার সময় আগেই ঠিক হয়ে আছে, শ্রোতাকে সে সময় জানানো না হলেও।"
          },
          {
            "en": "As-Sa'di frames the command the same way. Say to them, he writes, informing them of the time of its occurrence, of which there is no doubt. Yet the verse names no year, no month, no day of the week. What it tells about that time is that it exists and is settled. The demand for a date is met with the certainty of a date, without the date itself. Al-Qurtubi also records how the grammarians construe mi'adu yawmin, including a reading that puts the Day in apposition to the appointment and makes lakum the predicate.",
            "bn": "সা'দীও আদেশটিকে একইভাবে দেখেন। তিনি লেখেন, তাদের বলো, তার ঘটার সময়ের খবর দিয়ে, যে সময়ে কোনো সন্দেহ নেই। অথচ আয়াতে কোনো বছর নেই, মাস নেই, সপ্তাহের কোনো বারের নামও নেই। সময়টা সম্পর্কে আয়াত যা জানায় তা হলো, সময়টা আছে এবং স্থির হয়ে আছে। তারিখের দাবির জবাবে এল তারিখের নিশ্চয়তা, তারিখটা ছাড়াই। কুরতুবী আরও উল্লেখ করেন, ব্যাকরণবিদেরা মীআদু ইয়াওম কথাটি কয়েকভাবে বিশ্লেষণ করেছেন। তার একটিতে ইয়াওম শব্দটি মীআদের বদল, আর লাকুম হলো বিধেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Out and Set Down",
          "bn": "গুনে রাখা, লিখে রাখা"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic commentary gathers several words for a fixed thing. For you is an appointment mu'ajjal, deferred; ma'dud, counted; muharrar, set down exactly. It is neither increased nor reduced, and when it comes it is not put back an hour nor brought forward. Then he cites two passages. In 71:4, the term of Allah, when it comes, is not deferred. In 11:104 and 11:105, We do not delay it except for a counted term; on the Day it comes no soul will speak except by His leave, and among them are the wretched and the blessed.",
            "bn": "ইবন কাসীরের আরবি তাফসীর স্থির কোনো কিছু বোঝাতে কয়েকটি শব্দ পাশাপাশি সাজায়। তোমাদের জন্য আছে এমন এক নির্ধারিত সময়, যা মুআজ্জাল, অর্থাৎ পিছিয়ে রাখা, মা'দূদ, অর্থাৎ গুনে রাখা, আর মুহাররার, অর্থাৎ নিখুঁতভাবে লিখে রাখা। তা বাড়েও না, কমেও না। আর যখন আসে, তখন এক মুহূর্তও পেছানো হয় না, এগিয়েও আনা হয় না। এরপর তিনি দুটি জায়গা উদ্ধৃত করেন। ৭১:৪ আয়াতে: আল্লাহর নির্ধারিত সময় যখন আসে, তখন তা পেছানো হয় না। আর ১১:১০৪ ও ১১:১০৫ আয়াতে: আমি তা পিছিয়ে রাখি শুধু এক গোনা মেয়াদ পর্যন্ত। যেদিন তা আসবে, তাঁর অনুমতি ছাড়া কেউ কথা বলতে পারবে না। তাদের মধ্যে কেউ হবে হতভাগা, কেউ সৌভাগ্যবান।"
          },
          {
            "en": "The word ma'dud in his gloss is the word of 11:104, so the explanation is partly the Qur'an read through itself. A counted thing has a number, and a number runs out. The abridged English Ibn Kathir says it plainly: an appointed time which is fixed and cannot be changed or altered. Notice that his Arabic puts deferred and counted side by side. The deferral is not a loosening of the appointment. It is itself measured, part of what was set.",
            "bn": "তাঁর ব্যাখ্যার মা'দূদ শব্দটি ১১:১০৪ আয়াতেরই শব্দ। ফলে ব্যাখ্যার একটা অংশ আসলে কুরআন দিয়েই কুরআন পড়া। যা গোনা, তার একটা সংখ্যা আছে, আর সংখ্যা একসময় ফুরায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর কথাটা সোজাসুজি বলে: এমন এক নির্ধারিত সময়, যা স্থির, যার কোনো বদল বা রদবদল হয় না। খেয়াল করুন, তাঁর আরবি বাক্যে 'পিছিয়ে রাখা' আর 'গুনে রাখা' পাশাপাশি বসেছে। পিছিয়ে রাখা মানে সময়টা ঢিলে হয়ে যাওয়া নয়। পেছানোটাও মাপা, ঠিক করে রাখা ব্যবস্থারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Raising, Death, or Badr",
          "bn": "পুনরুত্থান, মৃত্যু, নাকি বদর"
        },
        "p": [
          {
            "en": "Which appointment is meant? The commentators answer differently, and the difference is worth keeping as it stands. Al-Qurtubi's first gloss is the time of the raising, waqt al-ba'th. Al-Baghawi says it means the Day of Resurrection. Al-Muyassar says the same: an appointment that will come to you without fail, the appointment of the Day of Resurrection. At-Tabari keeps close to the words of the verse: a Day that is coming to you. On this reading the verse meets 34:29 head on, since the promise being mocked was the Hour itself.",
            "bn": "কোন নির্ধারিত সময়ের কথা বলা হচ্ছে? তাফসীরকারেরা ভিন্ন ভিন্ন উত্তর দেন, আর মতভেদটা যেমন আছে তেমনই রাখা দরকার। কুরতুবীর প্রথম ব্যাখ্যা: পুনরুত্থানের সময়, ওয়াকতুল বা'স। বাগাভী বলেন, এর মানে কিয়ামতের দিন। মুয়াসসারও একই কথা বলে: এমন এক নির্ধারিত সময়, যা তোমাদের কাছে আসবেই, আর তা কিয়ামতের দিনের নির্ধারিত সময়। তাবারী আয়াতের শব্দের কাছাকাছি থাকেন: এমন এক দিন, যা তোমাদের কাছে আসছে। এ পাঠে আয়াতটি সরাসরি ৩৪:২৯ আয়াতের প্রশ্নের মুখোমুখি জবাব, কারণ যে প্রতিশ্রুতি নিয়ে ঠাট্টা হচ্ছিল, তা ছিল কিয়ামত নিজেই।"
          },
          {
            "en": "Al-Qurtubi then reports a second reading, introduced with qila, it is said: the time when death arrives. Before the Day of Resurrection, it explains, you have a fixed time in which you die, and then you will know the truth of what I said. Al-Baghawi gives the same reading a name. Ad-Dahhak said: the day of death, from which you will not be put back or put forward by having your term lengthened or shortened. On this reading the appointment is not a single date for all but a date for each.",
            "bn": "এরপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়' বলে দ্বিতীয় একটি ব্যাখ্যা আনেন: মৃত্যু উপস্থিত হওয়ার সময়। ব্যাখ্যাটি বলে, কিয়ামতের আগেই তোমাদের জন্য একটা নির্দিষ্ট সময় আছে, যখন তোমরা মারা যাবে, আর তখন আমার কথার সত্যতা জানতে পারবে। বাগাভী এ ব্যাখ্যার সঙ্গে একটি নাম যুক্ত করেন। দাহহাক বলেছেন: মৃত্যুর দিন। তোমাদের মেয়াদ বাড়িয়ে বা কমিয়ে সে দিন থেকে তোমাদের পিছিয়েও দেওয়া হবে না, এগিয়েও আনা হবে না। এ পাঠে নির্ধারিত সময় সবার জন্য একটিমাত্র তারিখ নয়, প্রত্যেকের জন্য আলাদা তারিখ।"
          },
          {
            "en": "A third reading, which al-Qurtubi also introduces with it is said, takes the Day as the day of Badr, because that day was the appointment of their punishment in this world in Allah's judgement. That is a report about an event long past, and it carries no instruction for anyone today. Al-Qurtubi places the raising first and the other two after it as reports. The texts consulted for this verse go no further, and this reflection leaves the readings side by side without choosing among them.",
            "bn": "তৃতীয় একটি ব্যাখ্যা, যা কুরতুবী একইভাবে 'বলা হয়' বলে আনেন, দিনটিকে বদরের দিন ধরে। কারণ আল্লাহর ফয়সালায় সেই দিনই ছিল দুনিয়াতে তাদের শাস্তির নির্ধারিত সময়। এটা বহু আগে ঘটে যাওয়া এক ঘটনার বিবরণ, আজকের কারও জন্য এতে কোনো নির্দেশনা নেই। কুরতুবী পুনরুত্থানকে রাখেন প্রথমে, বাকি দুটিকে তার পরে, বর্ণনা হিসেবে। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এর বেশি কিছু বলে না। তাই এখানে ব্যাখ্যাগুলো পাশাপাশিই থাকল, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Each Hour Was For",
          "bn": "কোন মুহূর্ত কীসের জন্য"
        },
        "p": [
          {
            "en": "La tasta'khiruna 'anhu sa'atan wa la tastaqdimun: you will not remain behind it an hour, nor go ahead of it. At-Tabari spells out what each refused hour would have been for. You will not be put back from it when it comes to you by an hour, he writes, so as to be given time for repentance and turning back, at-tawba wa l-inaba; nor brought forward before it with the punishment, because Allah made that a term for you. Al-Muyassar gives the same in matching halves: not an hour later for repentance, not an hour sooner for punishment.",
            "bn": "লা তাসতা'খিরূনা আনহু সাআতাও ওয়ালা তাসতাকদিমূন: তোমরা তা থেকে এক মুহূর্তও পিছিয়ে থাকতে পারবে না, এগিয়েও যেতে পারবে না। প্রত্যাখ্যাত প্রতিটি মুহূর্ত কীসের জন্য হতো, তাবারী তা খুলে বলেন। তিনি লেখেন, দিনটি যখন তোমাদের কাছে আসবে, তখন তোমাদের এক মুহূর্তও পেছানো হবে না যে তোমরা তওবা আর আল্লাহর দিকে ফেরার (আত-তাওবা ওয়াল ইনাবা) সুযোগ পাবে। আর শাস্তি দিয়ে তার আগে এগিয়েও আনা হবে না, কারণ আল্লাহ তোমাদের জন্য সেটাকেই মেয়াদ বানিয়েছেন। মুয়াসসার একই কথা বলে সমান দুই ভাগে: তওবার জন্য এক মুহূর্ত পরে নয়, শাস্তির জন্য এক মুহূর্ত আগে নয়।"
          },
          {
            "en": "Set against the question of 34:29, the two halves meet two wishes. The scoffer, in the words of 42:18 that Ibn Kathir recalls, wants the Day hastened. That is the hour forward, and it is refused. Whoever is overtaken by the appointment would want an hour more in which to repent. That is the hour back, and it is refused as well. Neither the impatience that mocks nor the fear that pleads can move the appointment by the smallest measure.",
            "bn": "৩৪:২৯ আয়াতের প্রশ্নের পাশে রাখলে দেখা যায়, আয়াতের দুই অংশ দুটি চাওয়ার মুখোমুখি দাঁড়ায়। ইবন কাসীর যে ৪২:১৮ আয়াতের কথা মনে করিয়ে দেন, তার ভাষায় ঠাট্টাকারী চায় দিনটা তাড়াতাড়ি আসুক। এ হলো সামনের মুহূর্ত, আর তা দেওয়া হবে না। আবার নির্ধারিত সময় যাকে ধরে ফেলে, সে চাইবে তওবার জন্য আরেকটু সময়। এ হলো পেছনের মুহূর্ত, সেটাও দেওয়া হবে না। ঠাট্টার অধৈর্য বা কাকুতির ভয়, কোনোটাই নির্ধারিত সময়কে সামান্যতম নড়াতে পারে না।"
          },
          {
            "en": "At-Tabari's reason is short: because Allah made that a term for you. Nothing in the people explains the fixing, neither their mockery nor their fear. And the refusal is tied to the moment of arrival, when it comes to you, in his words. Read the other way round, the hour for repentance is closed only then. Until the appointment arrives, the time for turning back has not been withdrawn, and that is where a reply to the deniers becomes a word to any listener who still has time.",
            "bn": "তাবারীর দেওয়া কারণটি ছোট: কারণ আল্লাহ তোমাদের জন্য সেটাকেই মেয়াদ বানিয়েছেন। মানুষের ঠাট্টা বা ভয়, তাদের ভেতরের কোনো কিছু দিয়েই এই স্থির করে দেওয়ার ব্যাখ্যা হয় না। আর প্রত্যাখ্যানটা বাঁধা আছে আগমনের মুহূর্তের সঙ্গে, তাঁর ভাষায়: যখন তা তোমাদের কাছে আসবে। উল্টো দিক থেকে পড়লে, তওবার সময় বন্ধ হয় কেবল তখনই। নির্ধারিত সময় আসার আগ পর্যন্ত ফিরে আসার সুযোগ তুলে নেওয়া হয়নি। এখানেই অস্বীকারকারীদের দেওয়া জবাব হয়ে যায় সেই প্রত্যেক শ্রোতার জন্য বার্তা, যার হাতে এখনো সময় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Delay Is Not Absence",
          "bn": "দেরি মানে না-থাকা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's paraphrase carries a clause that names the danger: fa-la yaghurrannakum ta'khiruhu, so let its delay not deceive you. The question of 34:29 was itself built on delay. The warning had been given and the Day had not come, and its not coming was taken for an answer. Al-Qurtubi's clause reads the same silence the other way. The time has not been forgotten or cancelled; it is being kept until it arrives.",
            "bn": "কুরতুবীর ব্যাখ্যায় একটি বাক্যাংশ আছে, যা বিপদটার নাম ধরে বলে দেয়: ফালা ইয়াগুররান্নাকুম তা'খীরুহু, তার দেরি যেন তোমাদের ধোঁকায় না ফেলে। ৩৪:২৯ আয়াতের প্রশ্নটাই দাঁড়িয়ে ছিল দেরির ওপর। সতর্ক করা হয়েছিল, অথচ দিনটা আসেনি, আর না আসাটাকেই তারা জবাব বলে ধরে নিয়েছিল। কুরতুবীর বাক্যটি একই নীরবতাকে পড়ে উল্টো দিক থেকে। সময়টা ভুলে যাওয়া হয়নি, বাতিলও হয়নি। আসার দিন পর্যন্ত তা তোলা আছে।"
          },
          {
            "en": "11:104, which Ibn Kathir brings in, says the same from the side of the One who sets the term: We do not delay it except for a counted term. The delay is His act and has a measure; it is not a gap in the plan. A reader may carry al-Qurtubi's warning over to the reading that takes the appointment as death. Whoever treats the time remaining to him as if it had no end has been deceived by exactly the delay the clause names.",
            "bn": "ইবন কাসীর যে ১১:১০৪ আয়াত টেনে আনেন, তা একই কথা বলে মেয়াদ যিনি ঠিক করেন তাঁর দিক থেকে: আমি তা পিছিয়ে রাখি শুধু এক গোনা মেয়াদ পর্যন্ত। দেরিটা তাঁরই কাজ, তার একটা মাপ আছে। পরিকল্পনার ভেতরে এ কোনো ফাঁক নয়। পাঠক চাইলে কুরতুবীর সতর্কবাণীটি সেই ব্যাখ্যার বেলাতেও খাটাতে পারেন, যা নির্ধারিত সময়কে মৃত্যু হিসেবে পড়ে। যে মানুষ নিজের বাকি সময়টাকে অফুরান মনে করে, সে ঠিক সেই দেরির ধোঁকাতেই পড়েছে, যার কথা বাক্যটি বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to the Questioners Themselves",
          "bn": "প্রশ্নকারীদের মুখের ওপর"
        },
        "p": [
          {
            "en": "The second half of the verse is close to a sentence the Qur'an uses elsewhere, and those places have their own reflections. In 7:34 and 10:49 it follows the words for every nation is a term; in 16:61 it follows the people Allah defers to a named term. There it is said about others: when their term comes, they will not remain behind an hour, nor go ahead. Here it is said to the questioners themselves: lakum, for you, and la tasta'khiruna, you will not remain behind.",
            "bn": "আয়াতের দ্বিতীয় অংশটি কুরআনের অন্য জায়গার এক বাক্যের কাছাকাছি, আর সেসব জায়গার আলাদা প্রতিফলন আছে। ৭:৩৪ ও ১০:৪৯ আয়াতে বাক্যটি আসে 'প্রত্যেক জাতির জন্য এক মেয়াদ আছে' কথাটির পরে। ১৬:৬১ আয়াতে আসে সেই মানুষদের কথার পরে, যাদের আল্লাহ এক নির্দিষ্ট মেয়াদ পর্যন্ত অবকাশ দেন। সেখানে কথাটা অন্যদের সম্পর্কে: যখন তাদের মেয়াদ আসে, তারা এক মুহূর্তও পিছিয়ে থাকে না, এগিয়েও যায় না। এখানে কথাটা সরাসরি প্রশ্নকারীদের উদ্দেশে: লাকুম, তোমাদের জন্য, আর লা তাসতা'খিরূন, তোমরা পিছিয়ে থাকতে পারবে না।"
          },
          {
            "en": "The command qul, say, opens this verse as it opened each of 34:24 to 34:27, and 34:26 has already said that our Lord will bring us together and then judge between us in truth. The Prophet ﷺ is given the words to speak. He does not argue over the date, nor defend the truthfulness that 34:29 had called into question. He states the appointment and stops there. On al-Qurtubi's death reading, each hearer will in time know the truth of what was said.",
            "bn": "কুল, বলো, এই আদেশ দিয়েই আয়াতটি শুরু, যেমন শুরু হয়েছিল ৩৪:২৪ থেকে ৩৪:২৭ পর্যন্ত প্রতিটি আয়াত। ৩৪:২৬ আয়াত আগেই বলে দিয়েছে, আমাদের রব আমাদের একত্র করবেন, তারপর আমাদের মধ্যে সত্যের সঙ্গে ফয়সালা করবেন। নবী ﷺ-কে বলার কথাটা দিয়ে দেওয়া হয়েছে। তিনি তারিখ নিয়ে তর্ক করেন না। ৩৪:২৯ আয়াত যে সত্যবাদিতা নিয়ে প্রশ্ন তুলেছিল, তার পক্ষে সাফাইও দেন না। তিনি শুধু নির্ধারিত সময়ের কথা জানিয়ে থেমে যান। কুরতুবীর উল্লেখ করা মৃত্যুর ব্যাখ্যায়, প্রত্যেক শ্রোতা যথাসময়ে বলা কথার সত্যতা জেনে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision for a Fixed Day",
          "bn": "নির্ধারিত দিনের পাথেয়"
        },
        "p": [
          {
            "en": "Two commentators end on the same instruction, word for word. Al-Muyassar and as-Sa'di both close with fa-hdharu dhalika l-yawma wa a'iddu lahu 'uddatahu: so beware that Day, and make ready for it what it requires. A fixed appointment is more than a threat to those who mocked it. For anyone who believes it, it is a schedule, and a schedule asks for preparation. The question stops being when, and becomes what will be ready by then.",
            "bn": "দুজন তাফসীরকার শেষ করেন হুবহু একই নির্দেশ দিয়ে। মুয়াসসার আর সা'দী দুজনেরই শেষ কথা: ফাহযারূ যালিকাল ইয়াওমা ওয়া আইদ্দূ লাহু উদ্দাতাহু, সেই দিনকে ভয় করো, আর তার জন্য যা দরকার তা প্রস্তুত করে রাখো। নির্ধারিত সময় শুধু ঠাট্টাকারীদের জন্য হুমকি নয়। যে তাতে বিশ্বাস করে, তার কাছে এ এক সময়সূচি, আর সময়সূচি প্রস্তুতি দাবি করে। প্রশ্নটা তখন আর 'কবে' থাকে না, হয়ে যায়: ততদিনে কী তৈরি থাকবে?"
          },
          {
            "en": "The believers' half of 42:18, which Ibn Kathir set beside the question, describes that preparation from within: those who believe are fearful of it, and know that it is the very truth. That fear is not panic. It is the seriousness of someone who knows the time is set without knowing when it falls, and so does not waste the hours not yet refused. Among the commentaries consulted for this verse, none attaches a hadith to it.",
            "bn": "ইবন কাসীর প্রশ্নটির পাশে যে ৪২:১৮ আয়াত রেখেছিলেন, তার মুমিনদের অংশটি এ প্রস্তুতির ভেতরের ছবি দেয়: যারা বিশ্বাস করে, তারা তাকে ভয় করে এবং জানে যে তা সত্য। এ ভয় আতঙ্ক নয়। এ হলো এমন মানুষের গাম্ভীর্য, যে জানে সময়টা ঠিক হয়ে আছে, কিন্তু কবে আসবে জানে না। তাই যে মুহূর্তগুলো এখনো কেড়ে নেওয়া হয়নি, সেগুলো সে নষ্ট করে না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "This needs saying plainly. The verse answers the deniers who put the question of 34:29 in the time of the Prophet ﷺ. It describes what it describes and licenses nothing against any living person or community: no one may point at others today as people whose appointment has been fixed against them. The reading that names Badr is a report about a past event and nothing more. What the verse leaves to a reader now is a question about his own appointment, and about the hours before it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সময়ের সেই অস্বীকারকারীদের জবাব, যারা ৩৪:২৯ আয়াতের প্রশ্নটি তুলেছিল। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অন্যদের দিকে আঙুল তুলে কেউ বলতে পারে না যে এদের বিরুদ্ধেই নির্ধারিত সময় ঠিক হয়ে আছে। বদরের কথা বলা ব্যাখ্যাটি অতীতের এক ঘটনার বিবরণ, তার বেশি কিছু নয়। আজকের পাঠকের জন্য আয়াতটি রেখে যায় একটি প্রশ্ন: তার নিজের নির্ধারিত সময়, আর তার আগের মুহূর্তগুলো।"
          }
        ]
      }
    ]
  },
  "34:31": {
    "sections": [
      {
        "h": {
          "en": "Refused Here, Held There",
          "bn": "এখানে অস্বীকার, সেখানে আটক"
        },
        "p": [
          {
            "en": "Wa qala alladhina kafaru lan nu'mina bi-hadha al-Qur'ani wa la bi-alladhi bayna yadayhi: and those who disbelieve say, we will never believe in this Qur'an nor in what is before it. As-Sa'di reads the verse in sequence with what has just been said. Allah had told those who hastened the punishment that their appointed Day must come when its term arrives (34:29 and 34:30). Here He shows their state on that Day, stood before their Lord, leaders and followers gathered together in disbelief and error.",
            "bn": "ওয়া কালাল্লাযীনা কাফারূ লান নু'মিনা বিহাযাল কুরআনি ওয়া লা বিল্লাযী বাইনা ইয়াদাইহি: আর কাফিররা বলে, এ কুরআনে আমরা কখনো ঈমান আনব না, এর আগে যা আছে তাতেও না। সা'দী আয়াতটিকে পড়েন ঠিক আগের কথার সঙ্গে মিলিয়ে। যারা শাস্তি নিয়ে তাড়াহুড়া করছিল, আল্লাহ তাদের বলেছিলেন, মেয়াদ পূর্ণ হলে তাদের নির্ধারিত দিন আসবেই (৩৪:২৯ ও ৩৪:৩০)। এখানে তিনি দেখান সেদিন তাদের অবস্থা কেমন হবে। তাদের দাঁড় করানো হয়েছে রবের সামনে, আর নেতা ও অনুসারী সবাই সেখানে একত্র, কুফর আর গোমরাহিতে একই কাতারে।"
          },
          {
            "en": "The commentators name the speakers in different terms. At-Tabari says they are the idolaters of the Arabs, refusing the Qur'an that Muhammad ﷺ brought and the scripture that another brought before it. Al-Qurtubi says the verse means the disbelievers of Quraysh, and records from Ibn Jurayj that the man who said it was Abu Jahl ibn Hisham. Ibn Kathir frames the clause as Allah's report of the disbelievers' persistence in transgression and stubbornness, and of their insistence on not believing the Qur'an and what it told of the Return.",
            "bn": "কারা এ কথা বলেছিল, তাফসীরকারেরা তা বলেন ভিন্ন ভিন্ন শব্দে। তাবারীর মতে তারা আরবের মুশরিকরা। মুহাম্মাদ ﷺ যে কুরআন এনেছেন সেটাও তারা মানে না, তাঁর আগে অন্য কেউ যে কিতাব এনেছেন সেটাও না। কুরতুবী বলেন, এখানে উদ্দেশ্য কুরাইশের কাফিররা। তিনি ইবন জুরাইজ থেকে উল্লেখ করেন, কথাটা যে বলেছিল সে আবু জাহল ইবন হিশাম। ইবন কাসীর এ অংশকে দেখেন আল্লাহর দেওয়া এক খবর হিসেবে: কাফিররা তাদের সীমালঙ্ঘন আর জেদে অটল, কুরআনে এবং কুরআন যে পুনরুত্থানের সংবাদ দেয় তাতে ঈমান না আনার ব্যাপারে তারা নাছোড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Books, or the Return",
          "bn": "আগের কিতাব, নাকি আখিরাত"
        },
        "p": [
          {
            "en": "Bayna yadayhi, literally between its hands, is whatever stands before the Qur'an. At-Tabari, with his chain to Qatada, gives the idolaters' words as: we will not believe in this Qur'an nor in what came before it of the books and the prophets. Al-Qurtubi relays the same from Sa'id from Qatada. Al-Baghawi names the Torah and the Injil. The Muyassar names the Torah, the Injil and the Zabur, and states the conclusion plainly: they belied all of Allah's books.",
            "bn": "বাইনা ইয়াদাইহি, শব্দে শব্দে 'তার দুই হাতের মাঝে', মানে কুরআনের সামনে বা আগে যা আছে। তাবারী নিজের সনদে কাতাদা থেকে মুশরিকদের কথাটা এভাবে আনেন: এ কুরআনে আমরা ঈমান আনব না, এর আগে যত কিতাব আর নবী এসেছেন তাঁদের প্রতিও না। কুরতুবীও সাঈদের সূত্রে কাতাদা থেকে একই কথা উদ্ধৃত করেন। বাগাভী নাম ধরে বলেন তাওরাত ও ইনজীলের কথা। মুয়াসসার যোগ করে যাবূরও, আর ফলাফলটা সোজাসুজি বলে দেয়: তারা আল্লাহর সব কিতাবকেই মিথ্যা বলেছে।"
          },
          {
            "en": "Al-Qurtubi then records a second reading without naming its holder, under the words it is said: what is before it means the Hereafter. Al-Jalalayn holds the first reading but ties it to the second. What preceded it, such as the Torah and the Gospel, both contain proofs of the Resurrection, and they were rejected because the Resurrection itself was denied. Most commentators read here give the earlier scriptures; al-Qurtubi alone records the Hereafter, and gives no name for it.",
            "bn": "এরপর কুরতুবী আরেকটি ব্যাখ্যা আনেন 'বলা হয়' কথাটি দিয়ে, কার মত তা না বলে: আগে যা আছে মানে আখিরাত। এ আয়াতের ব্যাখ্যায় জালালাইন প্রথম ব্যাখ্যাটাই নেয়, তবে দ্বিতীয়টার সঙ্গে তাকে জুড়ে দেয়। কুরআনের আগে যা এসেছে, যেমন তাওরাত ও ইনজীল, দুটোতেই পুনরুত্থানের প্রমাণ আছে। পুনরুত্থানকেই তারা অস্বীকার করত, তাই এগুলোকেও প্রত্যাখ্যান করেছে। এখানে যত তাফসীর দেখা হয়েছে তার বেশিরভাগ বলে আগের কিতাবের কথা। আখিরাতের ব্যাখ্যা আনেন কেবল কুরতুবী, আর তিনিও কারও নাম বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trusted Until It Agreed",
          "bn": "সায় দেওয়া পর্যন্তই ভরসা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more account, again under it is said. The People of the Book told the idolaters that the description of Muhammad was in their scripture, and that they should go and question him. They questioned him, and what he said matched what the People of the Book had told them. Then the idolaters declared: we will not believe in this Qur'an, nor in what was sent down before it of the Torah and the Injil; rather, we disbelieve in all of it.",
            "bn": "কুরতুবী আরও একটি বিবরণ আনেন, এবারও 'বলা হয়' দিয়ে। আহলে কিতাব মুশরিকদের বলেছিল, মুহাম্মাদের বর্ণনা আমাদের কিতাবে আছে, তোমরা গিয়ে তাঁকে জিজ্ঞেস করো। তারা জিজ্ঞেস করল। তিনি যা বললেন, আহলে কিতাবের কথার সঙ্গে তা হুবহু মিলে গেল। তখন মুশরিকরা ঘোষণা দিল: এ কুরআনে আমরা ঈমান আনব না, এর আগে নাজিল হওয়া তাওরাত আর ইনজীলেও না। আমরা বরং সবগুলোকেই অস্বীকার করি।"
          },
          {
            "en": "Al-Qurtubi draws the lesson himself. Before this, he says, they used to consult the People of the Book and argue from their word, so the refusal exposed their contradiction and their little knowledge. The account has no chain in his text, and no entry from al-Wahidi on its occasion was found, so it is given here as al-Qurtubi's report, not as an established occasion of revelation. Its point holds without that: a witness trusted until the moment it confirmed what they meant to refuse.",
            "bn": "শিক্ষাটা কুরতুবী নিজেই টেনে দেন। তিনি বলেন, এর আগে তারা আহলে কিতাবের কাছে যেত আর তাদের কথাকে দলিল বানিয়ে তর্ক করত। তাই এ প্রত্যাখ্যানে ধরা পড়ল তাদের স্ববিরোধ আর জ্ঞানের দৈন্য। কুরতুবীর লেখায় এ বিবরণের কোনো সনদ নেই। এ আয়াতের শানে নুযূল নিয়ে ওয়াহিদীর কোনো ভুক্তিও পাওয়া যায়নি। তাই এখানে এটা কুরতুবীর আনা বিবরণ, প্রতিষ্ঠিত শানে নুযূল নয়। তবু মূল কথাটা টিকে থাকে: যে সাক্ষীর কথা তারা মানত, সে সাক্ষী তাদের অপছন্দের সত্যে সায় দিতেই তারা তাকেও ছুড়ে ফেলল।"
          }
        ]
      },
      {
        "h": {
          "en": "Stood and Detained for Reckoning",
          "bn": "হিসাবের জন্য আটকে রাখা"
        },
        "p": [
          {
            "en": "Wa law tara idh az-zalimuna mawqufuna 'inda rabbihim: and if you could see when the wrongdoers are made to stand before their Lord. Al-Qurtubi and al-Baghawi take the address to be to Muhammad ﷺ, and the Muyassar to the Messenger. Mawqufun is passive: they do not take their stand, they are stood. Al-Baghawi, al-Qurtubi and the Muyassar all explain it as mahbusun, held or detained, al-Qurtubi adding at the station of the reckoning, and the Muyassar for the reckoning.",
            "bn": "ওয়া লাও তারা ইয যযালিমূনা মাওকূফূনা ইনদা রাব্বিহিম: তুমি যদি দেখতে, যখন যালিমদের তাদের রবের সামনে দাঁড় করিয়ে রাখা হবে। কুরতুবী ও বাগাভীর মতে এখানে সম্বোধন মুহাম্মাদ ﷺ-কে, মুয়াসসারের ভাষায় রাসূলকে। মাওকূফূন কর্মবাচ্য শব্দ। তারা নিজেরা গিয়ে দাঁড়ায় না, তাদের দাঁড় করানো হয়। বাগাভী, কুরতুবী আর মুয়াসসার তিনজনই এর অর্থ করেন মাহবূসূন, অর্থাৎ আটক। কুরতুবী যোগ করেন, হিসাবের স্থানে আটক। মুয়াসসার বলে, হিসাবের জন্য আটক।"
          },
          {
            "en": "The sentence that opens with law is never finished. Al-Qurtubi says the answer of law is omitted, and supplies it: you would have seen a dreadful, terrible matter. The Muyassar supplies the same, you would see something appalling, and as-Sa'di writes that you would see a great matter and a grave terror. The Qur'an leaves the gap open and lets the listener fill it. Ibn Kathir names the tone of the passage: Allah speaks here threatening and warning them, telling of their humiliating stations before Him as they quarrel and contend.",
            "bn": "'লাও' দিয়ে যে বাক্য শুরু হয়, সেটা আর শেষ হয় না। কুরতুবী বলেন, 'লাও'-এর জবাব এখানে উহ্য। তিনি নিজে তা পূরণ করে দেন: তুমি দেখতে এক ভয়াবহ, বীভৎস ব্যাপার। মুয়াসসারও একই কথা বলে, তুমি দেখতে ভয়ংকর কিছু। সা'দী লেখেন, তুমি দেখতে এক বিরাট ব্যাপার আর গুরুতর আতঙ্ক। কুরআন ফাঁকটা খোলা রাখে, শ্রোতা নিজেই তা ভরে নেয়। পুরো অংশের সুর কী, ইবন কাসীর তা ধরিয়ে দেন। আল্লাহ এখানে তাদের হুমকি দিচ্ছেন, সতর্ক করছেন। তাঁর সামনে তাদের লাঞ্ছিত অবস্থার খবর দিচ্ছেন, যখন তারা একে অপরের সঙ্গে ঝগড়া আর বিতর্কে লিপ্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Allies Trading the Blame",
          "bn": "মিত্ররা যখন দোষ চালাচালি করে"
        },
        "p": [
          {
            "en": "Yarji'u ba'duhum ila ba'din al-qawl: they throw words back to one another. At-Tabari explains it as yatalawamun, they blame each other, each disputing with the other. Al-Baghawi says each returns the other's words in argument. The Muyassar renders it as an exchange of speech in which each casts reproach upon the other, and Ibn Kathir describes it as their quarrelling and contending. The phrase pictures words passed back and forth, with no one willing to keep them in his own hands.",
            "bn": "ইয়ারজিউ বা'দুহুম ইলা বা'দিনিল কাওল: তারা একে অপরের দিকে কথা ছুড়ে ফেরত পাঠাবে। তাবারী এর ব্যাখ্যা করেন ইয়াতালাওয়ামূন দিয়ে, মানে তারা পরস্পরকে দোষারোপ করবে, একজন আরেকজনের সঙ্গে বাদানুবাদ করবে। বাগাভী বলেন, তর্কের মধ্যে একজন আরেকজনের কথা তাকেই ফিরিয়ে দেবে। মুয়াসসারের ভাষায়, তারা নিজেদের মধ্যে কথা চালাচালি করবে, প্রত্যেকে অন্যের উপর ভর্ৎসনা চাপাবে। ইবন কাসীর একে বলেন তাদের ঝগড়া আর বাকবিতণ্ডা। শব্দগুলো যেন কথার এক ছবি আঁকে, যা হাত থেকে হাতে ঘোরে, কেউ নিজের কাছে রাখতে চায় না।"
          },
          {
            "en": "Al-Qurtubi adds the detail that makes the scene bitter. They trade words with blame and reproach, he says, after having been in the world close friends who supported one another. The same people who stood together to say lan nu'min, we will never believe, now face each other as opponents. The verse does not need to announce that their alliance was hollow. It shows the alliance at the moment it is tested, before their Lord, and lets the quarrel speak for itself.",
            "bn": "কুরতুবী এমন একটা খুঁটিনাটি যোগ করেন, যা দৃশ্যটাকে আরও তিক্ত করে তোলে। তিনি বলেন, তারা দোষারোপ আর ভর্ৎসনা নিয়ে কথা চালাচালি করবে, অথচ দুনিয়াতে তারা ছিল ঘনিষ্ঠ বন্ধু, একে অপরের সহায়। যে লোকেরা একসঙ্গে দাঁড়িয়ে বলেছিল লান নু'মিন, আমরা কখনো ঈমান আনব না, তারাই এখন পরস্পরের প্রতিপক্ষ। তাদের জোট যে ফাঁপা ছিল, আয়াতকে তা আলাদা করে ঘোষণা করতে হয় না। রবের সামনে পরীক্ষার মুহূর্তে জোটটা কেমন দেখায়, আয়াত শুধু সেটাই দেখায়। বাকিটা বলে দেয় তাদের ঝগড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Looked Down On, Lifted Up",
          "bn": "যাদের ছোট করে রাখা হয়েছিল"
        },
        "p": [
          {
            "en": "Then the verse gives the first words of the quarrel. Yaqulu alladhina istud'ifu lilladhina istakbaru: those who were made weak say to those who were arrogant. Al-Baghawi explains istud'ifu as istuhqiru, those who were looked down upon, and says they are the followers. Ibn Kathir and as-Sa'di also identify them as the followers. At-Tabari specifies that this was their state in the world: those who were weak there speak to those who used to carry themselves proudly over them there.",
            "bn": "এরপর আয়াত শোনায় ঝগড়ার প্রথম কথাগুলো। ইয়াকূলুল্লাযীনাস তুদ'ইফূ লিল্লাযীনাস তাকবারূ: যাদের দুর্বল করে রাখা হয়েছিল, তারা দাম্ভিকদের বলবে। বাগাভী ইসতুদ'ইফূর অর্থ করেন ইসতুহকিরূ, মানে যাদের তুচ্ছ চোখে দেখা হত। তিনি বলেন, এরা অনুসারী। ইবন কাসীর ও সা'দীও এদের অনুসারী বলেই চিহ্নিত করেন। তাবারী স্পষ্ট করে দেন, এটা ছিল দুনিয়াতে তাদের অবস্থা। দুনিয়াতে যারা দুর্বল ছিল, তারা কথা বলছে তাদের সঙ্গে, যারা সেখানে তাদের উপর দম্ভ দেখাত।"
          },
          {
            "en": "The other party is named by its pride. Ibn Kathir calls them the followers' leaders and masters; al-Baghawi, the leaders and the nobles; al-Qurtubi, the leaders and the chiefs; at-Tabari, through the followers' own words, the heads and great ones of the world. The Muyassar adds a description: the leaders and chiefs who went astray and led others astray. Al-Qurtubi notes that the weak here are themselves among the disbelievers. Whatever their rank was in the world, both parties now stand in the same place.",
            "bn": "অন্য দলের পরিচয় তাদের অহংকারেই। ইবন কাসীর তাদের বলেন অনুসারীদের নেতা ও কর্তা। বাগাভী বলেন নেতা ও অভিজাত, কুরতুবী বলেন নেতা ও সর্দার। তাবারী অনুসারীদের মুখের কথায় তাদের ডাকেন দুনিয়ার মাথা আর বড় বড় লোক। মুয়াসসার আরেকটু যোগ করে: এরা সেই নেতা ও সর্দার, যারা নিজেরা পথ হারিয়েছে, অন্যদেরও পথভ্রষ্ট করেছে। কুরতুবী মনে করিয়ে দেন, এখানকার দুর্বলরাও কাফিরদেরই অংশ। দুনিয়াতে কার কী মর্যাদা ছিল তাতে কিছু আসে যায় না। দুই দলই এখন দাঁড়িয়ে একই জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Had You Not Been There",
          "bn": "তোমরা না থাকলে"
        },
        "p": [
          {
            "en": "Lawla antum la-kunna mu'minin: if not for you, we would have been believers. Each commentator spells out what the followers mean. Ibn Kathir: had you not barred us, we would have followed the messengers and believed in what they brought us. Al-Baghawi: you kept us from believing in Allah and His Messenger. Al-Qurtubi: you seduced us and led us astray. The Muyassar: had you not misled us from guidance. At-Tabari: we would have been believers in Allah and His signs.",
            "bn": "লাওলা আনতুম লাকুন্না মু'মিনীন: তোমরা না থাকলে আমরা অবশ্যই মু'মিন হতাম। অনুসারীরা এ কথায় কী বোঝাতে চায়, প্রত্যেক তাফসীরকার তা খুলে বলেন। ইবন কাসীর: তোমরা যদি আমাদের বাধা না দিতে, আমরা রাসূলদের অনুসরণ করতাম, তাঁরা যা এনেছিলেন তাতে ঈমান আনতাম। বাগাভী: আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান থেকে তোমরাই আমাদের ঠেকিয়ে রেখেছিলে। কুরতুবী: তোমরাই আমাদের ফুসলিয়েছ, পথভ্রষ্ট করেছ। মুয়াসসার: তোমরা হিদায়াত থেকে আমাদের বিপথে না নিলে। তাবারী: আমরা আল্লাহ ও তাঁর আয়াতের প্রতি ঈমানদার হতাম।"
          },
          {
            "en": "As-Sa'di goes a step further and names the aim behind the words. In his gloss they say: you came between us and faith and made disbelief attractive to us, and so we followed you in it. Their purpose in saying this, he writes, is that the punishment should fall on the leaders and not on themselves. The sentence presents itself as a confession of what happened, but it works as a plea to move the account onto someone else's shoulders.",
            "bn": "সা'দী আরও এক ধাপ এগিয়ে কথাগুলোর পেছনের উদ্দেশ্যটা বলে দেন। তাঁর ব্যাখ্যায় তারা বলছে: তোমরা আমাদের আর ঈমানের মাঝে দেয়াল হয়ে দাঁড়িয়েছিলে, কুফরকে আমাদের চোখে সুন্দর করে দেখিয়েছিলে, তাই আমরা তোমাদের পেছনে চলেছি। তিনি লেখেন, এ কথা বলার উদ্দেশ্য হল শাস্তিটা যেন নেতাদের উপর পড়ে, তাদের নিজেদের উপর নয়। বাক্যটা শুনতে যা ঘটেছিল তার স্বীকারোক্তি। কিন্তু আসলে এটা এক আবেদন, নিজের হিসাবটা অন্যের ঘাড়ে তুলে দেওয়ার।"
          },
          {
            "en": "Al-Qurtubi also pauses on the form of the words. The eloquent usage, he says, is lawla antum, with the independent pronoun. Some Arabs say lawlakum, as Sibawayh reports, in which lawla puts the attached pronoun in the genitive, while a noun after it is nominative as a subject whose predicate is dropped. Muhammad ibn Yazid holds that lawlakum is not permissible: since a noun after lawla is nominative by agreement, the pronoun in its place must be nominative too. Al-Qurtubi records both views.",
            "bn": "শব্দের গঠন নিয়েও কুরতুবী একটু থামেন। তিনি বলেন, বিশুদ্ধ রীতি হল লাওলা আনতুম, স্বতন্ত্র সর্বনাম দিয়ে। সীবাওয়াইহ বর্ণনা করেন, কিছু আরব বলে লাওলাকুম। সেখানে লাওলা যুক্ত সর্বনামকে যের দেয়, আর তার পরে স্পষ্ট বিশেষ্য এলে সেটা উদ্দেশ্য হিসেবে পেশ পায়, বিধেয় থাকে উহ্য। মুহাম্মাদ ইবন ইয়াযীদ বলেন, লাওলাকুম বৈধ নয়। লাওলার পরে বিশেষ্য পেশযুক্ত হয়, এতে সবাই একমত। তাই তার জায়গায় সর্বনাম এলে সেটাকেও পেশযুক্ত হতে হবে। কুরতুবী দুটো মতই উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Chiefs Disown the Charge",
          "bn": "সর্দাররা দায় মানে না"
        },
        "p": [
          {
            "en": "The quarrel does not end with the followers. In 34:32 the arrogant answer: did we turn you away from guidance after it had come to you? No, you were criminals. Ibn Kathir paraphrases their defence: we did no more than call you, and you followed us without evidence or proof, going against the evidence the messengers brought because of your own desires; it was your own choice. In 34:33 the followers answer again: no, it was plotting by night and day, when you ordered us to disbelieve in Allah and set up equals to Him.",
            "bn": "ঝগড়া অনুসারীদের কথাতেই থামে না। ৩৪:৩২ আয়াতে দাম্ভিকরা জবাব দেয়: তোমাদের কাছে হিদায়াত আসার পর আমরা কি তোমাদের তা থেকে ফিরিয়ে রেখেছিলাম? বরং তোমরাই ছিলে অপরাধী। ইবন কাসীর তাদের আত্মপক্ষের কথাটা নিজের ভাষায় বলেন: আমরা শুধু তোমাদের ডেকেছিলাম। তোমরা কোনো দলিল-প্রমাণ ছাড়াই আমাদের পেছনে এসেছ। রাসূলরা যে প্রমাণ এনেছিলেন, নিজেদের খেয়ালখুশিতে তার বিরুদ্ধে গেছ। সেটা ছিল তোমাদেরই পছন্দ। ৩৪:৩৩ আয়াতে অনুসারীরা আবার জবাব দেয়: না, এ ছিল তোমাদের দিনরাতের চক্রান্ত, যখন তোমরা আমাদের হুকুম দিতে আল্লাহকে অস্বীকার করতে আর তাঁর সমকক্ষ দাঁড় করাতে।"
          },
          {
            "en": "Ibn Kathir explains that plotting as tempting them with promises and false hopes, and telling them they were rightly guided. He then reads the close of 34:33: both parties conceal their regret when they see the punishment, and each is recompensed for what he used to do, the leaders for their deeds and the followers for theirs. He sets 7:38 beside it, where Allah says that for each there is a double portion. The same exchange appears elsewhere in the Qur'an, among other places in 14:21 and in 40:47 and 40:48.",
            "bn": "ইবন কাসীর সেই চক্রান্তের ব্যাখ্যা দেন এভাবে: প্রতিশ্রুতি আর মিথ্যা আশা দিয়ে তাদের প্রলুব্ধ করা, আর বোঝানো যে তারা সঠিক পথেই আছে। এরপর তিনি ৩৪:৩৩ আয়াতের শেষাংশ পড়েন। শাস্তি দেখে দুই দলই মনের অনুতাপ গোপন রাখবে। প্রত্যেককে প্রতিফল দেওয়া হবে তার নিজের আমলের: নেতাদের তাদের কাজের, অনুসারীদের তাদের কাজের। এর পাশে তিনি রাখেন ৭:৩৮, যেখানে আল্লাহ বলেন, প্রত্যেকের জন্যই রয়েছে দ্বিগুণ। একই রকম কথোপকথন কুরআনের আরও কয়েক জায়গায় আছে, যেমন ১৪:২১ আয়াতে, এবং ৪০:৪৭ ও ৪০:৪৮ আয়াতে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. Ibn Kathir, on 34:33, relays a narration from Ibn Abi Hatim about the people of Hell; it is given there with no grading and does not concern this verse, so it is only mentioned here. Nor is there a confirmed occasion of revelation. The nearest thing is the report al-Qurtubi gives under it is said, and that was treated above as his account and nothing more. The verse's own words carry the weight.",
            "bn": "এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর ৩৪:৩৩ আয়াতের আলোচনায় ইবন আবী হাতিম থেকে জাহান্নামীদের নিয়ে একটি বর্ণনা আনেন। সেখানে এর কোনো মান উল্লেখ নেই, আর এটা এ আয়াতের বিষয়ও নয়, তাই এখানে শুধু তার উল্লেখটুকু থাকল। প্রমাণিত কোনো শানে নুযূলও নেই। সবচেয়ে কাছের জিনিস কুরতুবীর 'বলা হয়' দিয়ে আনা বিবরণটি, আর উপরে সেটাকে তাঁর আনা বিবরণ হিসেবেই দেখা হয়েছে, এর বেশি নয়। ভার বহন করে আয়াতের নিজের শব্দগুলোই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene Shown in Advance",
          "bn": "আগেভাগে দেখানো দৃশ্য"
        },
        "p": [
          {
            "en": "The verse describes what it describes: a group in Makkah who refused the Qur'an and the scriptures before it, and the wrongdoers standing before their Lord. It names no living person, and it licenses no one to point at a community today and assign it a place in that scene, whether as leader or as follower. The reckoning of every soul belongs to Allah alone. What the verse hands the reader is a warning shown in advance, not a verdict to pass on others.",
            "bn": "আয়াত যা বর্ণনা করে, ঠিক ততটুকুই বর্ণনা করে। মক্কার একদল লোক কুরআন আর তার আগের কিতাবগুলো প্রত্যাখ্যান করেছিল, আর যালিমরা দাঁড়িয়ে আছে তাদের রবের সামনে। আয়াতে কোনো জীবিত মানুষের নাম নেই। আজকের কোনো সম্প্রদায়ের দিকে আঙুল তুলে তাকে ওই দৃশ্যে নেতা বা অনুসারীর জায়গায় বসিয়ে দেওয়ার অনুমতিও এ আয়াত কাউকে দেয় না। প্রত্যেক মানুষের হিসাব কেবল আল্লাহর হাতে। আয়াত পাঠকের হাতে তুলে দেয় আগেভাগে দেখানো এক সতর্কবার্তা, অন্যের উপর রায় দেওয়ার কোনো হুকুম নয়।"
          },
          {
            "en": "Read that way, it speaks to both seats. To anyone who leads, at home, in a mosque or at work, it says that a call to wrong is a weight carried into that standing. To anyone who follows, it says that lawla antum does not move the account: the leaders' reply in 34:32 and the recompense in 34:33 leave each answerable for his own deeds. Guidance reached both parties in the world. The scene is shown now, while it can still be acted on, so that no one has to reach for that sentence on the Day.",
            "bn": "এভাবে পড়লে আয়াত দুই আসনের মানুষকেই কিছু বলে। যে নেতৃত্ব দেয়, ঘরে হোক, মসজিদে হোক বা কাজের জায়গায়, তাকে বলে: অন্যায়ের দিকে ডাক দেওয়া এক বোঝা, যা সেদিনের দাঁড়ানো পর্যন্ত বয়ে নিতে হবে। যে অনুসরণ করে, তাকে বলে: 'তোমরা না থাকলে' কথাটা হিসাব সরিয়ে দেয় না। ৩৪:৩২ আয়াতে নেতাদের জবাব আর ৩৪:৩৩ আয়াতের প্রতিফল প্রত্যেককে তার নিজের আমলের জন্য দায়ী রাখে। দুনিয়াতে হিদায়াত দুই দলের কাছেই পৌঁছেছিল। দৃশ্যটা দেখানো হচ্ছে এখন, যখন এ নিয়ে কিছু করার সময় আছে, যাতে সেদিন কাউকে ওই বাক্যের আশ্রয় নিতে না হয়।"
          }
        ]
      }
    ]
  },
  "34:33": {
    "sections": [
      {
        "h": {
          "en": "No, Answered With No",
          "bn": "'বরং'-এর জবাবে 'বরং'"
        },
        "p": [
          {
            "en": "In 34:32 the arrogant threw the charge back at those who had followed them: bal kuntum mujrimin, no, you were criminals. Here the weak answer with the same small word. Bal makru l-layli wa n-nahar: no, it was the plotting of night and day. At-Tabari, and Qatada as al-Qurtubi relays him, complete the sentence with the leaders' own verb. They had asked, did we turn you away? The answer comes, your plotting turned us away. The reflection on 34:31 follows the quarrel to this point; this one stays with the reply.",
            "bn": "৩৪:৩২ আয়াতে দাম্ভিকরা অভিযোগটা ফিরিয়ে দিয়েছিল তাদেরই অনুসারীদের দিকে: বাল কুনতুম মুজরিমীন, বরং তোমরাই ছিলে অপরাধী। এখানে দুর্বলরা জবাব দেয় সেই একই ছোট্ট শব্দ দিয়ে। বাল মাকরুল লাইলি ওয়ান নাহার: বরং এ ছিল রাত-দিনের চক্রান্ত। বাক্যটা পুরো করতে গিয়ে তাবারী নেতাদের মুখের ক্রিয়াটাই ফিরিয়ে আনেন। কুরতুবীর উদ্ধৃতিতে কাতাদাও তা-ই করেন। নেতারা জানতে চেয়েছিল, আমরা কি তোমাদের ফিরিয়ে রেখেছিলাম? জবাব আসে, তোমাদের চক্রান্তই আমাদের ফিরিয়ে রেখেছিল। ৩৪:৩১ আয়াতের আলোচনা ঝগড়াটাকে এ পর্যন্ত নিয়ে এসেছে। এখানে আমরা থামব এই জবাবটার কাছে।"
          },
          {
            "en": "At-Tabari is careful about who is speaking. The weak here are themselves among those who disbelieved in Allah; in the world they were followers of their chiefs in misguidance, and the arrogant were chiefs over them in it. So nobody in this exchange denies the disbelief. They dispute only where it came from. The reply also leaves the leaders' strongest point untouched, that guidance had already come to them. The verse does not remark on that silence. A reader may.",
            "bn": "কথা বলছে কারা, তাবারী তা পরিষ্কার করে দেন। এই দুর্বলরাও আল্লাহকে অস্বীকার করা লোকদেরই অংশ। দুনিয়াতে তারা গোমরাহির পথে সর্দারদের পেছনে চলত, আর দাম্ভিকরা ছিল সেই পথে তাদের সর্দার। তাই এ কথোপকথনে কুফরের কথা কেউ অস্বীকার করছে না। ঝগড়া শুধু এ নিয়ে যে তা এল কোথা থেকে। নেতাদের সবচেয়ে জোরালো কথাটারও কোনো জবাব এখানে নেই: হিদায়াত তো তাদের কাছে আগেই এসেছিল। আয়াত এই নীরবতা নিয়ে কিছু বলে না। তবে পাঠকের চোখে তা পড়তেই পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Night Is Accused",
          "bn": "দোষ কেন রাতের নামে"
        },
        "p": [
          {
            "en": "Makr, al-Qurtubi says, is at root trickery and deceit in the speech of the Arabs. Yet nights and days trick no one, and the phrase names no trickster. Most of the commentators supply him. Ibn Zayd, in at-Tabari, has the followers say: your plotting against us in the night and the day, you great ones and chiefs, until you moved us away from the worship of Allah. Qatada reads it the same way. An-Nahhas, in al-Qurtubi, gives the sense as: your calling us to disbelief is what brought us to this.",
            "bn": "কুরতুবী বলেন, আরবদের ভাষায় মাকর শব্দের মূলে আছে ছলচাতুরী আর ধোঁকা। কিন্তু রাত বা দিন তো কাউকে ধোঁকা দেয় না, আর ধোঁকাবাজ কে, বাক্যে তার নামও নেই। বেশির ভাগ তাফসীরকার সেই নামটা বসিয়ে দেন। তাবারীর আনা বর্ণনায় ইবন যায়দ অনুসারীদের কথাটা বলেন এভাবে: হে বড় বড় লোক, হে সর্দারেরা, রাতে-দিনে তোমরা আমাদের সঙ্গে চক্রান্ত করেছ, শেষে আল্লাহর ইবাদত থেকেই আমাদের সরিয়ে দিয়েছ। কাতাদাও একইভাবে বোঝেন। কুরতুবীর কিতাবে নাহহাস অর্থটা দেন এই: তোমরা আমাদের কুফরের দিকে ডেকেছ, সেটাই আমাদের এ পর্যন্ত এনেছে।"
          },
          {
            "en": "At-Tabari explains the wording as a freedom the Arabs allow themselves when the meaning is known: a quality is moved from its owner to something else. They tell a man, your day fasts and your night stands in prayer, though it is he who fasts and stands. He supports it with half a line of verse, which al-Qurtubi quotes in full and names as Jarir's. The poet tells Umm Ghaylan that she blamed them for travelling by night while she slept, and that the night of the riding beasts is no sleeper. The riders are awake, so the night is called awake.",
            "bn": "এমন বলার ধরনটা তাবারী বুঝিয়ে দেন। অর্থ জানা থাকলে আরবরা কথায় এটুকু স্বাধীনতা নেয়, একজনের গুণ সরিয়ে অন্য কিছুর গায়ে বসায়। কাউকে তারা বলে, তোমার দিন রোজা রাখে, তোমার রাত নামাজে দাঁড়ায়। অথচ রোজা রাখে মানুষটাই, দাঁড়ায়ও সে। প্রমাণ হিসেবে তিনি আনেন কবিতার আধখানা চরণ। কুরতুবী পুরো চরণটা দেন, আর জানান, কবি জারীর। কবি উম্মু গাইলানকে বলছেন: রাতের সফরের জন্য তুমি আমাদের দোষ দিলে, অথচ নিজে ঘুমিয়ে রইলে। সওয়ারি উটের রাত তো ঘুমায় না। জেগে থাকে আরোহীরা, তাই রাতকেই বলা হলো জাগ্রত।"
          },
          {
            "en": "Al-Qurtubi's text adds a parallel from the Qur'an. In 71:4 the term is called Allah's term; elsewhere, as in 7:34, it is their term, because it is theirs to meet. A thing can be named after more than its maker. So the plotting belongs to the people who did it, and it is named after the night and the day because those are where it happened. What the figure adds, on our reading, is extent. The followers point to no single order on no single day. They say it filled all the time they had.",
            "bn": "কুরতুবীর কিতাবে কুরআন থেকেই এর একটা নজির আছে। ৭১:৪ আয়াতে নির্ধারিত সময়টাকে বলা হয়েছে আল্লাহর সময়। আবার অন্যখানে, যেমন ৭:৩৪ আয়াতে, সেটাই তাদের সময়, কারণ মেয়াদটা তাদেরই। কোনো জিনিসের নাম তাই শুধু তার কর্তার সঙ্গেই জুড়তে হবে, এমন নয়। চক্রান্ত করেছে মানুষ, কিন্তু ঘটেছে রাতে আর দিনে, তাই নাম হয়েছে রাত-দিনের চক্রান্ত। আমাদের পাঠে, এভাবে বলায় ব্যাপ্তিটা ধরা পড়ে। অনুসারীরা কোনো বিশেষ দিনের বিশেষ হুকুমের দিকে আঙুল তুলছে না। তারা বলছে, তাদের গোটা সময়টাই এতে ভরা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "When Days Simply Pass",
          "bn": "দিন যখন শুধু কেটে যায়"
        },
        "p": [
          {
            "en": "A second account looks at the night and the day themselves. After giving his own view, at-Tabari relays with his chain from Sa'id ibn Jubayr that the phrase means the passing of night and day. Al-Qurtubi records it from him with a few words more: the passing of night and day over them, so they grew heedless. No plotter appears in this version. The days go by and attention wears thin.",
            "bn": "আরেকটি ব্যাখ্যা তাকায় খোদ রাত আর দিনের দিকে। তাবারী নিজের মত দেওয়ার পর সনদসহ সাঈদ ইবন জুবাইরের কথা আনেন: এর অর্থ রাত-দিনের বয়ে যাওয়া। কুরতুবী তাঁর থেকেই আরেকটু বেশি শোনান: রাত আর দিন তাদের উপর দিয়ে বয়ে গেছে, আর তারা গাফেল হয়ে পড়েছে। এ ব্যাখ্যায় কোনো চক্রান্তকারী নেই। দিন কেটে যায়, আর মনোযোগ একটু একটু করে ক্ষয়ে আসে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi add a related wording under it is said, without naming who held it. Al-Baghawi has long safety and long hope in the night and the day; al-Qurtubi has long safety alone. Both set beside it the words of 57:16 about earlier people over whom a long span passed, and al-Baghawi carries the quotation on to its result, that their hearts hardened. That verse has its own reflection. The thought we take from it here is that safety, when it lasts, can be mistaken for approval.",
            "bn": "বাগাভী আর কুরতুবী কাছাকাছি আরেকটা কথা আনেন 'বলা হয়' বলে, কার মত তা জানান না। বাগাভীর ভাষায়, রাত-দিনের চক্রান্ত মানে তাতে দীর্ঘ নিরাপত্তা আর দীর্ঘ আশা। কুরতুবী বলেন শুধু দীর্ঘ নিরাপত্তার কথা। দুজনেই পাশে রাখেন ৫৭:১৬ আয়াতের কথা, যেখানে আগের যুগের লোকদের উপর দিয়ে লম্বা সময় পেরিয়ে গিয়েছিল। বাগাভী উদ্ধৃতিটা টেনে নেন ফল পর্যন্ত: তাদের অন্তর শক্ত হয়ে গেল। সে আয়াতের আলাদা আলোচনা আছে। এখানে আমরা তা থেকে এটুকু নিচ্ছি: নিরাপত্তা অনেক দিন টিকলে মানুষ সেটাকেই সম্মতি ভেবে বসতে পারে।"
          },
          {
            "en": "The texts read here do not force these into one meaning. At-Tabari argues for the first, and al-Baghawi opens with it. Set side by side, though, they describe two ways a person is carried off without noticing: by voices that do not stop, and by time that does not seem to run out. The first leaves someone to blame. The second leaves no one, which may be why it is harder to see in oneself.",
            "bn": "এখানে পড়া তাফসীরগুলো দুই ব্যাখ্যাকে জোর করে একটি অর্থে মেলায় না। তাবারী যুক্তি দেন প্রথমটির পক্ষে, বাগাভীও শুরু করেন সেটি দিয়েই। তবে পাশাপাশি রাখলে দেখা যায়, টের না পেয়ে মানুষ ভেসে যায় দুই ভাবে। কখনো এমন কণ্ঠে, যা থামে না। কখনো এমন সময়ে, যা ফুরাবে বলে মনে হয় না। প্রথমটায় দোষ দেওয়ার মতো কেউ থাকে। দ্বিতীয়টায় কেউ থাকে না। হয়তো এ কারণেই নিজের ভেতরে সেটা ধরা বেশি কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong Praised, Truth Run Down",
          "bn": "মন্দের প্রশংসা, সত্যের নিন্দা"
        },
        "p": [
          {
            "en": "What did the plotting consist of? As-Sa'di answers in the followers' voice, and the answer has two halves. You made disbelief look good to us, called us to it, and said it was the truth. And you attacked the truth, made it look ugly, and claimed it was falsehood. Your scheming did not let up, he has them say, until you had led us astray. Neither half is a blow or a chain. Praise for one thing and contempt for another, kept up long enough, did the work.",
            "bn": "সেই চক্রান্তে ছিলটা কী? সা'দী উত্তর দেন অনুসারীদের জবানিতে, আর উত্তরের দুটি ভাগ। একদিকে তোমরা কুফরকে আমাদের চোখে সুন্দর করে তুলতে, তার দিকে ডাকতে, বলতে এটাই হক। অন্যদিকে হককে আক্রমণ করতে, কুৎসিত করে দেখাতে, দাবি করতে সেটাই বাতিল। তাঁর ভাষায় তারা বলছে, আমাদের পথ থেকে সরিয়ে না দেওয়া পর্যন্ত তোমাদের ফন্দি থামেনি। এর কোনো ভাগেই মারধর নেই, শিকলও নেই। একটা জিনিসের প্রশংসা আর আরেকটার নিন্দা, অনেক দিন ধরে চলতে থাকায় কাজটা হয়ে গেছে।"
          },
          {
            "en": "In Ibn Kathir's wording, the followers remember assurances. You deceived us and raised our hopes, they say, and told us that we were on guidance and had hold of something, and now all of it proves false. That detail deserves a pause, since someone told he has already arrived does not ask the way. Sufyan ath-Thawri, in al-Qurtubi, glosses the plotting with the plainest word of all: your work in the night and the day. The verse itself ends on that root, with what they used to do. The link is ours, not his.",
            "bn": "ইবন কাসীরের বর্ণনায় অনুসারীদের মনে পড়ে আশ্বাসের কথা। তোমরা আমাদের ধোঁকা দিয়েছ, আশা দেখিয়েছ, তারা বলে। বলেছ আমরা হিদায়াতের উপরেই আছি, আমাদের হাতে শক্ত কিছু আছে। এখন দেখা যাচ্ছে সবই মিথ্যা। কথাটার সামনে একটু থামা দরকার, কারণ যাকে বলা হয় তুমি পৌঁছে গেছ, সে আর পথ জিজ্ঞেস করে না। কুরতুবীর কিতাবে সুফিয়ান সাওরী চক্রান্তের অর্থ দেন সবচেয়ে সাদামাটা শব্দে: রাতে আর দিনে তোমাদের আমল। আয়াতও শেষ হয় সেই একই মূলের শব্দে, তারা যা করত। এ যোগসূত্র আমাদের, তাঁর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ordered by You, Done by Us",
          "bn": "হুকুম তোমাদের, কাজ আমাদের"
        },
        "p": [
          {
            "en": "Idh ta'murunana an nakfura bi-llahi wa naj'ala lahu andada: when you ordered us to disbelieve in Allah and set up equals to Him. At-Tabari explains andad as likes and counterparts in worship and divinity, and relays from Qatada the word partners. Al-Qurtubi quotes Muhammad ibn Yazid: so-and-so is the nidd of so-and-so means that he is his like. The word is studied under 2:22, and the grammar of the ordering under 26:98.",
            "bn": "ইয তা'মুরূনানা আন নাকফুরা বিল্লাহি ওয়া নাজ'আলা লাহূ আন্দাদা: যখন তোমরা আমাদের হুকুম দিতে আল্লাহকে অস্বীকার করতে আর তাঁর সমকক্ষ দাঁড় করাতে। তাবারী আন্দাদের অর্থ করেন ইবাদতে ও ইলাহ হওয়ায় তাঁর মতো আর তাঁর সদৃশ, আর কাতাদা থেকে আনেন 'শরীক' শব্দটি। কুরতুবী মুহাম্মাদ ইবন ইয়াযীদের কথা উদ্ধৃত করেন: অমুক অমুকের নিদ্দ, মানে সে তারই মতো। শব্দটির আলোচনা আছে ২:২২ আয়াতে, আর হুকুম দেওয়ার ক্রিয়াটির ব্যাকরণ ২৬:৯৮ আয়াতে।"
          },
          {
            "en": "Ordering is a strong verb, and some commentators choose gentler ones when they explain it. As-Sa'di writes that you call us to it; the Muyassar, that you used to ask it of us. None of them says why. Look also at who acts in the rest of the clause: that we disbelieve, that we set up. The order may have come from the chiefs, but in the followers' own sentence the disbelieving is done by us. On our reading, the plea carries its answer inside it.",
            "bn": "হুকুম দেওয়া কথাটা বেশ জোরালো। ব্যাখ্যা করতে গিয়ে কোনো কোনো তাফসীরকার তাই নরম শব্দ বেছে নেন। সা'দী লেখেন, তোমরা আমাদের সেদিকে ডাকতে। মুয়াসসার লেখে, তোমরা আমাদের কাছে তা চাইতে। কেন এই শব্দ, তা কেউ বলেননি। এবার দেখুন, বাক্যের বাকি অংশে কাজটা করছে কে: আমরা যেন অস্বীকার করি, আমরা যেন সমকক্ষ দাঁড় করাই। হুকুম হয়তো সর্দারদের, কিন্তু অনুসারীদের নিজেদের বাক্যেই কুফরটা করছে 'আমরা'। আমাদের পাঠে, এ অজুহাতের জবাব লুকিয়ে আছে তার নিজের ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Regret Both Sides Share",
          "bn": "যে অনুতাপে দুই দলই এক"
        },
        "p": [
          {
            "en": "Wa asarru n-nadamata lamma ra'awu l-'adhab: and they kept their regret within, or let it show, when they saw the punishment. The same clause stands in 10:54, and the reflection there sets out the dispute over the verb. There at-Tabari spoke of chiefs hiding regret from their followers. Here Ibn Kathir gives it to all of them, masters and followers, each sorry for what he had done, and the Muyassar gives it to each of the two groups.",
            "bn": "ওয়া আসাররুন নাদামাতা লাম্মা রাআউল 'আযাব: শাস্তি দেখে তারা অনুতাপ মনে চেপে রাখল, অথবা প্রকাশ করে ফেলল। হুবহু এ কথাটাই আছে ১০:৫৪ আয়াতে, আর ক্রিয়াটি নিয়ে মতভেদ সেখানকার আলোচনায় এসেছে। সেখানে তাবারী বলেছিলেন, সর্দাররা অনুসারীদের কাছ থেকে অনুতাপ লুকাবে। এখানে ইবন কাসীর অনুতাপ দেন সবাইকেই, কর্তা আর অনুসারী, প্রত্যেকে নিজের করা কাজের জন্য অনুতপ্ত। মুয়াসসারও বলে, দুই দলের প্রত্যেকেই।"
          },
          {
            "en": "Al-Qurtubi's list for this verse has two entries that suit a quarrel. In one, they spoke of their regret among themselves and did not say it aloud, as 20:62 and 21:3 speak of private talk; Qatada, in at-Tabari, says much the same with a single word, baynahum, between them. In the other, for those who take the verb as showing, what they showed was the cry of 26:102: if only we had another turn, and could be among the believers.",
            "bn": "এ আয়াতে কুরতুবী যে মতগুলো জড়ো করেন, তার দুটি ঝগড়ার দৃশ্যের সঙ্গে বেশ মেলে। একটি মতে, অনুতাপের কথা তারা বলাবলি করবে নিজেদের মধ্যে, জোর গলায় নয়, যেমন গোপন পরামর্শের কথা আছে ২০:৬২ ও ২১:৩ আয়াতে। তাবারীর আনা কাতাদার ব্যাখ্যাও একটি শব্দে প্রায় একই কথা বলে: বাইনাহুম, নিজেদের মধ্যে। অন্য মতটি তাদের, যারা ক্রিয়াটির অর্থ করেন প্রকাশ করা। তাদের কাছে সেই প্রকাশ হলো ২৬:১০২ আয়াতের আর্তি: আরেকবার যদি ফিরতে পারতাম, তাহলে মু'মিনদের দলে থাকতাম।"
          },
          {
            "en": "As-Sa'di arranges it as a sequence. First the arguing falls away, for each now knows that he did wrong and has earned this. The regret is complete, but it stays secret, because to speak would be to confess against himself and be disgraced. Then, at some of the standings of that Day and on entering the Fire, they say it openly. He cites the wrongdoer of 25:27 and 25:28, who wishes he had never taken so-and-so for a friend, and the admission in 67:10 and 67:11.",
            "bn": "সা'দী একে সাজান ধাপে ধাপে। প্রথমে তর্ক থেমে যায়, কারণ প্রত্যেকে এখন জানে, যুলম সে নিজেই করেছে, এ শাস্তি তার পাওনা। অনুতাপে মন ভরে ওঠে, তবু সে চেপে রাখে। মুখ খুললেই তো নিজের বিরুদ্ধে স্বীকারোক্তি, আর তাতে অপমান। এরপর কিয়ামতের কোনো কোনো পর্যায়ে, আর জাহান্নামে ঢোকার সময়, তারা সেটা প্রকাশ্যেই বলে। তিনি আনেন ২৫:২৭ ও ২৫:২৮ আয়াতের সেই যালিমের কথা, যে আফসোস করে, অমুককে যদি বন্ধু না বানাতাম। আর আনেন ৬৭:১০ ও ৬৭:১১ আয়াতের স্বীকারোক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Repaid for Their Own Work",
          "bn": "প্রতিফল যার যার কাজের"
        },
        "p": [
          {
            "en": "Then Allah says that He puts collars on the necks of those who disbelieved. Aghlal is the plural of ghull; at-Tabari and Ibn Kathir describe hands bound up to the neck. Whose necks? Al-Baghawi answers, followers and followed together, and al-Qurtubi gives this first. He also relays, as something said, that the sentence on regret is complete and a new one begins about the rest of the disbelievers. Both stand. When a saying about these chains was repeated to Abu Sulayman ad-Darani, Ibn Kathir relates, he wept.",
            "bn": "এরপর আল্লাহ বলেন, যারা কুফরি করেছে তিনি তাদের গলায় বেড়ি পরাবেন। আগলাল হলো গুল্ল শব্দের বহুবচন। তাবারী ও ইবন কাসীরের বর্ণনায়, হাত বাঁধা থাকবে গলার সঙ্গে। কাদের গলা? বাগাভীর উত্তর, অনুসারী আর যাদের অনুসরণ করা হয়েছে, সবার। কুরতুবীও প্রথমে এটাই বলেন। তিনি 'বলা হয়' বলে আরেকটা মতও আনেন: অনুতাপের কথা আগের বাক্যেই শেষ, এখান থেকে বাকি কাফিরদের নিয়ে নতুন বাক্য শুরু। দুটি মতই থাকল। ইবন কাসীর জানান, এসব শিকল নিয়ে একটি উক্তি আবু সুলাইমান দারানীকে শোনানো হলে তিনি কেঁদে ফেলেন।"
          },
          {
            "en": "The last words are a question: are they repaid except for what they used to do? At-Tabari says that Allah does this to them only as the return for the evil deeds they did in the world. Ibn Kathir divides the return, to the leaders according to them and to the followers according to them. Notice what the verse leaves alone. It never says the plotting did not happen. The leaders' part is counted to the leaders, the followers' part to the followers, and the plea moves nothing from one side to the other.",
            "bn": "আয়াতের শেষ কথাটি এক প্রশ্ন: তারা যা করত, তার বাইরে কি তাদের কোনো প্রতিফল দেওয়া হবে? তাবারী বলেন, দুনিয়াতে তারা যেসব মন্দ কাজ করত, আল্লাহ শুধু তারই বদলা দেন। ইবন কাসীর এই বদলা ভাগ করে দেখান: নেতাদের জন্য নেতাদের হিসাবে, অনুসারীদের জন্য অনুসারীদের হিসাবে। একটা জিনিস খেয়াল করুন। চক্রান্ত হয়নি, এমন কথা আয়াত কোথাও বলে না। নেতাদের অংশ লেখা হয় নেতাদের নামে, অনুসারীদের অংশ অনুসারীদের নামে। অজুহাত দিয়ে এক পাশের কিছুই অন্য পাশে সরানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Ours to Assign",
          "bn": "ভূমিকা বণ্টন আমাদের কাজ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes leaders, followers and disbelievers as the text describes them, on a Day when Allah alone judges. It licenses nothing against any living person or community. It gives no one the right to point at somebody today and call him the plotter, or to tell a person who was misled that these collars are his. The Muyassar draws from it a stern warning against following those who call to misguidance, and a warning belongs first to whoever is hearing it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নেতা, অনুসারী আর কাফিরদের কথা বলে ঠিক যেভাবে পাঠে আছে, এমন এক দিনের দৃশ্যে, যেদিন বিচার শুধু আল্লাহর। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কারও দিকে আঙুল তুলে তাকে চক্রান্তকারী বলার অধিকার কেউ এখান থেকে পায় না। যে মানুষ কারও কথায় ভুল পথে গেছে, তাকে এ কথা বলার অধিকারও নয় যে এই বেড়ি তারই। গোমরাহির দিকে যারা ডাকে তাদের পেছনে চলা নিয়ে মুয়াসসার এ আয়াত থেকে কঠিন সতর্কবার্তা নেয়। আর সতর্কবার্তা সবার আগে তারই জন্য, যে তা শুনছে।"
          },
          {
            "en": "As-Sa'di weighs what the quarrel gained them: nothing, except that each side disowned the other, and a great regret. That is reason enough not to carry it on here, on either side's behalf. The commentaries read here attach no sound hadith to this verse and give no occasion for its revelation. What can be said here comes from the verse's own words and from what the commentators make of them.",
            "bn": "সা'দী দেখান, এ ঝগড়ায় তাদের লাভ হলো কী: কিছুই না, শুধু একে অন্যের সঙ্গে সম্পর্ক অস্বীকার করা, আর বিরাট এক অনুতাপ। কোনো এক পক্ষের হয়ে সে ঝগড়া এখানে টেনে না চলার জন্য এটুকু কারণই যথেষ্ট। এখানে পড়া তাফসীরগুলো এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়ে না, নাযিলের কোনো প্রেক্ষাপটও দেয় না। এ আলোচনার ভিত্তি তাই আয়াতের নিজের শব্দ, আর তাফসীরকারেরা তা থেকে যা বুঝেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Hours, Used Well",
          "bn": "সেই রাত-দিনই, ভালো কাজে"
        },
        "p": [
          {
            "en": "The Qur'an uses this pair of words for better things too. In 71:5 Nuh (AS) tells his Lord that he called his people night and day. In 25:62 Allah made the night and the day follow one another for whoever wishes to remember or to give thanks. The commentators read here do not bring these beside our verse; we do. The hours are the same. What fills them, again and again, can wear a heart down or wake it.",
            "bn": "রাত আর দিনের এই জোড়া কুরআনে ভালো কাজের কথাতেও এসেছে। ৭১:৫ আয়াতে নূহ (আঃ) তাঁর রবকে বলেন, তিনি তাঁর জাতিকে রাত-দিন ডেকেছেন। ২৫:৬২ আয়াতে আল্লাহ রাত আর দিনকে একের পর এক আসতে দিয়েছেন তার জন্য, যে স্মরণ করতে চায় বা শোকর করতে চায়। এখানে পড়া তাফসীরকারেরা আয়াতগুলোকে পাশাপাশি আনেননি, আনছি আমরা। সময় সেই একই। বারবার যা দিয়ে তা ভরা হয়, তাতেই অন্তর ক্ষয়ে যেতে পারে, আবার জেগেও উঠতে পারে।"
          },
          {
            "en": "So the useful question is what is being repeated to me. Which words reach me last at night and first in the morning, and do they make a wrong look pretty or a duty look foolish? Has a long quiet stretch persuaded me that nothing is being asked? And if others listen to me, a child, a student, a friend, what do my own repeated words make easy for them? A verse recited at night and thought about by day is repetition too, and it can begin tonight.",
            "bn": "কাজের প্রশ্নটা তাই এই: আমার কানে বারবার কী আসছে? রাতে সবার শেষে আর সকালে সবার আগে কোন কথাগুলো আমার কাছে পৌঁছায়? সেগুলো কি অন্যায়কে সুন্দর করে তোলে, নাকি কোনো ফরজ কাজকে হাস্যকর করে দেখায়? অনেক দিনের নিশ্চিন্ত জীবন কি আমাকে বুঝিয়ে ফেলেছে যে আমার কাছে কিছুই চাওয়া হচ্ছে না? সন্তান, ছাত্র বা বন্ধু, আমার কথা যারা শোনে, আমার বারবার বলা কথা তাদের জন্য কোন পথ সহজ করে দিচ্ছে? রাতে তিলাওয়াত করা একটি আয়াত নিয়ে দিনে ভাবা, সেটাও তো বারবার ফিরে আসা কথা। তার শুরু আজ রাতেই হতে পারে।"
          }
        ]
      }
    ]
  },
  "34:34": {
    "sections": [
      {
        "h": {
          "en": "The Warner and the Comfortable",
          "bn": "সতর্ককারী ও আরামপ্রিয়রা"
        },
        "p": [
          {
            "en": "The verse opens with a sweeping negation that hardens into a law of history. And We did not send into a town any warner except that its affluent said, Indeed we, in that with which you were sent, are disbelievers. The construction leaves nothing outside it: not one town, not one warner, escapes the rule. The commentators read the opening as Allah consoling His Prophet. The rejection he was meeting in Makkah was no fresh misfortune aimed at him alone. It was the oldest reflex of the comfortable, repeated in every town a warner had ever entered.",
            "bn": "আয়াত শুরু হয় এক ঢালাও না-বাচক কথায়, যা শেষে ইতিহাসের এক নিয়ম হয়ে দাঁড়ায়। আমি যখনই কোনো জনপদে সতর্ককারী পাঠিয়েছি, সেখানকার বিত্তবানরা বলেছে, তোমাদেরকে যা দিয়ে পাঠানো হয়েছে আমরা তা অস্বীকার করি। বাক্যের গড়নই এমন যে কিছুই এর বাইরে থাকে না: একটি জনপদও না, একজন সতর্ককারীও না। তাফসিরকারদের মতে শুরুর এই কথায় আল্লাহ তাঁর নবী ﷺ-কে সান্ত্বনা দিচ্ছেন। মক্কায় তিনি যে প্রত্যাখ্যানের মুখে পড়ছিলেন, তা কেবল তাঁকে লক্ষ্য করে আসা নতুন কোনো বিপদ ছিল না। এ ছিল আরামে থাকা মানুষের সবচেয়ে পুরনো অভ্যাস; যেখানেই সতর্ককারী গেছেন, সেখানেই তা ফিরে এসেছে।"
          },
          {
            "en": "At-Tabari paraphrases the warner as someone who warns a people of Allah's punishment should they persist in disobeying Him, and names the speakers of refusal as its great ones and its chiefs in misguidance. The warning and the refusal are set side by side on purpose. A warner's whole message is that this life is answerable, that ease is held on loan and a reckoning is coming. The people most heavily invested in the present arrangement are exactly the ones who least want to be told that the arrangement will end.",
            "bn": "তাবারীর ব্যাখ্যায় সতর্ককারী সেই ব্যক্তি, যিনি কোনো জাতিকে সাবধান করেন: আল্লাহর নাফরমানিতে অটল থাকলে তাঁর শাস্তি নেমে আসবে। আর প্রত্যাখ্যানের কথা যারা বলে, তাদের তিনি চেনান জনপদের বড় লোক ও গোমরাহির নেতা হিসেবে। সতর্কবাণী আর প্রত্যাখ্যান ইচ্ছা করেই পাশাপাশি রাখা হয়েছে। সতর্ককারীর গোটা কথাটাই হলো: এই জীবনের হিসাব দিতে হবে, আরাম ধার করা জিনিস, আর হিসাবের দিন আসছে। বর্তমান অবস্থার সঙ্গে যাদের স্বার্থ সবচেয়ে বেশি জড়ানো, ঠিক তারাই শুনতে চায় না যে এই অবস্থা একদিন শেষ হবে।"
          },
          {
            "en": "The commentators also stress what kind of figure a nadhir is. A warner is not first of all a bringer of good news but a sentry who cries danger: a reckoning is on its way, and the life you have built is not the whole of the account. That message is least welcome where life already feels settled and secure. So the verse frames the Prophet's rejection not as a personal failure at all, but as the ordinary price of carrying a warning into a town grown comfortable in its own forgetting.",
            "bn": "তাফসিরকারেরা এ-ও মনে করিয়ে দেন, নাযীর বা সতর্ককারী কেমন মানুষ। সতর্ককারী সবার আগে সুসংবাদদাতা নন; তিনি পাহারাদার, যিনি বিপদের সংকেত দেন: হিসাব আসছে, আর আপনি যে জীবন গড়ে তুলেছেন সেটাই পুরো হিসাব নয়। জীবন যেখানে আগে থেকেই থিতু আর নিশ্চিন্ত, এই কথা সেখানেই সবচেয়ে অপছন্দের। তাই আয়াত নবী ﷺ-এর প্রতি এই প্রত্যাখ্যানকে তাঁর ব্যক্তিগত ব্যর্থতা হিসেবে মোটেই দেখায় না। বরং দেখায়, গাফিলতির আরামে ডুবে থাকা জনপদে সতর্কবাণী নিয়ে গেলে এই দাম দিতেই হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Mutrafun Are",
          "bn": "মুতরাফ আসলে কারা"
        },
        "p": [
          {
            "en": "The word the verse uses for them is mutrafun, and the commentators are unusually agreed on its weight. Ibn Kathir glosses them as the people of comfort, pomp, wealth and leadership, while al-Baghawi and al-Qurtubi both read mutrafuha simply as its chiefs and its rich. The Muyassar is blunter still, rendering them as those immersed in pleasures and desires. The root is taraf, a life abounding in ease and plenty. A mutraf, then, is not merely a man with money, but someone whom plenty has softened, spoiled and lulled.",
            "bn": "আয়াত তাদের জন্য যে শব্দ ব্যবহার করে তা হলো মুতরাফ, আর এর ভার নিয়ে তাফসিরকারেরা বিরল এক ঐকমত্যে পৌঁছান। ইবন কাসীর তাদের বোঝান আরাম, জাঁকজমক, সম্পদ আর নেতৃত্বের অধিকারী হিসেবে। বাগভী ও কুরতুবী দুজনেই মুতরাফদের পড়েন সোজা কথায় জনপদের নেতা আর বিত্তবান বলে। মুয়াসসার আরও খোলাখুলি, তাদের বলে ভোগ আর কামনায় ডুবে থাকা মানুষ। মূল ধাতু তারাফ, মানে আরাম আর প্রাচুর্যে ভরা জীবন। তাই মুতরাফ কেবল টাকাওয়ালা লোক নয়, বরং এমন কেউ যাকে প্রাচুর্য নরম করেছে, নষ্ট করেছে, আর আচ্ছন্ন করে রেখেছে।"
          },
          {
            "en": "So the verse is not naming a bank balance; it is naming a condition of the heart. Qatadah, quoted by both at-Tabari and al-Qurtubi, sharpens the picture to their tyrants, their leaders and their heads in evil. Ma'arif al-Qur'an draws the same thread out: the word denotes the rich of a community who have grown arrogant and careless about what is right and what is wrong. Wealth here has done something to the person. It has bred a sense of entitlement that meets any call to accountability as if it were a personal insult.",
            "bn": "তাই আয়াত কোনো ব্যাংক ব্যালেন্সের কথা বলছে না, বলছে হৃদয়ের এক অবস্থার কথা। তাবারী ও কুরতুবী দুজনেই কাতাদার একটি কথা এনেছেন, যাতে ছবিটা আরও স্পষ্ট হয়: এরা জনপদের স্বৈরাচারী, নেতা আর অনিষ্টের হোতা। মাআরিফুল কুরআনও একই কথা খুলে বলে: শব্দটি বোঝায় সমাজের সেই ধনীদের, যারা অহংকারী হয়ে উঠেছে আর ভালো-মন্দের তোয়াক্কা করে না। এখানে সম্পদ মানুষটির ভেতরে কিছু একটা বদলে দিয়েছে। তার মনে জন্ম দিয়েছে এক ধরনের দাবিদারি ভাব, যা হিসাবের যেকোনো ডাককে নেয় ব্যক্তিগত অপমান হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Ease Turns Insolent",
          "bn": "আরাম যখন অহংকার হয়"
        },
        "p": [
          {
            "en": "As-Sa'di states the mechanism in a single compact line. When Allah sends a messenger to a town, he writes, its mutrafun reject him, and their comfort made them insolent, and they boasted of it. That is the whole arc in a single sentence: bounty, then insolence, then boasting. The blessing that should have bent them low in gratitude instead puffed them up. Ease did not merely leave them indifferent to the warner. It actively armoured them against him, because to receive him would mean admitting that their comfort was a trust, and not a trophy to parade.",
            "bn": "ব্যাপারটা কীভাবে ঘটে, আস-সাদী তা বলে দেন এক ছোট্ট বাক্যে। তিনি লেখেন, আল্লাহ যখন কোনো জনপদে রাসূল পাঠান, সেখানকার মুতরাফরা তাঁকে অস্বীকার করে; তাদের আরাম তাদের উদ্ধত করে তুলেছিল, আর তারা তা নিয়ে বড়াই করত। পুরো পথটা এক বাক্যেই: নিয়ামত, তারপর ঔদ্ধত্য, তারপর বড়াই। যে নিয়ামত তাদের কৃতজ্ঞতায় নুইয়ে দেওয়ার কথা ছিল, তা উল্টো তাদের ফুলিয়ে তুলল। আরাম তাদের কেবল সতর্ককারীর ব্যাপারে উদাসীন করে রাখেনি। বরং তাঁর বিরুদ্ধে বর্ম হয়ে দাঁড়িয়েছিল, কারণ তাঁকে মেনে নেওয়া মানে স্বীকার করা যে তাদের আরাম একটি আমানত, দেখিয়ে বেড়ানোর মতো কোনো পুরস্কার নয়।"
          },
          {
            "en": "This is why the pattern proves so stubborn across the ages. A warner asks a person to hold his wealth loosely, to answer for how it was earned and how it was spent, and to bow before Someone higher than himself. For a heart that has quietly made comfort its measure of worth, every one of those words lands as a threat. Poverty has little to defend, so it can afford to hear a new claim on its life. Luxury has everything to defend, and so it reaches, almost by reflex, for the oldest defence there is: we disbelieve.",
            "bn": "এ কারণেই যুগে যুগে এই ধারা এত একগুঁয়ে হয়ে টিকে থাকে। সতর্ককারী মানুষের কাছে চান, সে যেন সম্পদ আলগা হাতে ধরে, কীভাবে আয় করল আর কীভাবে খরচ করল তার জবাব দেয়, আর নিজের চেয়ে মহান সত্তার সামনে মাথা নোয়ায়। যে হৃদয় চুপচাপ আরামকেই নিজের মূল্যের মাপকাঠি বানিয়ে ফেলেছে, তার কাছে এর প্রতিটি কথা হুমকির মতো শোনায়। গরিবের আগলে রাখার মতো তেমন কিছু নেই, তাই নিজের জীবনের উপর নতুন এক দাবির কথা সে শুনতে পারে। বিলাসের আগলে রাখার আছে সবকিছু, তাই সে প্রায় অভ্যাসবশেই আঁকড়ে ধরে সবচেয়ে পুরনো আত্মরক্ষা: আমরা মানি না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Faces Everywhere",
          "bn": "প্রতি জনপদে একই দল"
        },
        "p": [
          {
            "en": "Ibn Kathir reads this verse as an instance of a type the Qur'an draws again and again, and he lines the parallels up. The people of Nuh sneered, Shall we believe in you when the lowest of people follow you (26:111). The arrogant chiefs of Salih's people told the weak believers among them, Indeed we disbelieve in that which you believe (7:75 and 7:76), the very wording that echoes here. And when a town is marked for ruin, Allah says He commands its mutrafin, who then transgress in it until the word of punishment falls due upon it (17:16).",
            "bn": "ইবন কাসীর এই আয়াতকে দেখেন এমন এক ধারার দৃষ্টান্ত হিসেবে, যা কুরআন বারবার এঁকেছে, আর তিনি মিলগুলো পাশাপাশি সাজিয়ে দেন। নূহ (আঃ)-এর জাতি ঠাট্টা করে বলেছিল, আমরা কি তোমার প্রতি ঈমান আনব, অথচ সবচেয়ে নিচু লোকেরা তোমার অনুসরণ করছে (২৬:১১১)। সালিহ (আঃ)-এর জাতির অহংকারী নেতারা তাদের দুর্বল মুমিনদের বলেছিল, তোমরা যাতে ঈমান এনেছ আমরা তা অস্বীকার করি (৭:৭৫ ও ৭:৭৬); এখানকার কথাও হুবহু সেই সুরে। আর কোনো জনপদকে ধ্বংসের জন্য নির্ধারণ করা হলে, আল্লাহ বলেন, তিনি তার মুতরাফদের আদেশ দেন; তারা সেখানে সীমা ছাড়ায়, শেষে শাস্তির ফয়সালা তার উপর অবধারিত হয়ে যায় (১৭:১৬)।"
          },
          {
            "en": "This surah had already shown the scene in close-up. A few verses earlier, on the Day of Judgement, the weak who were led astray turn on those who were arrogant over them, and the arrogant deny they ever blocked the road, insisting the weak were criminals of their own accord (34:31 and 34:32). Here the Qur'an names who those arrogant ones were while the towns still stood. They were the mutrafun, the people with the most to lose, setting the tone of refusal that the crowd beneath them would then take up and follow.",
            "bn": "এই সূরা আগেই দৃশ্যটা কাছ থেকে দেখিয়েছে। কয়েক আয়াত আগে বিচারের দিনের ছবি: যে দুর্বলদের পথভ্রষ্ট করা হয়েছিল, তারা তাদের উপর দাপট দেখানো অহংকারীদের দিকে তেড়ে ওঠে। অহংকারীরা অস্বীকার করে যে তারা কখনো পথ আটকেছিল, জোর দিয়ে বলে, দুর্বলরা নিজেরাই অপরাধী ছিল (৩৪:৩১ ও ৩৪:৩২)। এখানে কুরআন জানিয়ে দেয়, জনপদগুলো যখন টিকে ছিল, তখন সেই অহংকারীরা কারা ছিল। তারাই মুতরাফ, যাদের হারানোর ছিল সবচেয়ে বেশি। প্রত্যাখ্যানের সুর তারাই বেঁধে দিত, আর তাদের নিচের ভিড় সেই সুর তুলে নিয়ে তাদের পিছে চলত।"
          }
        ]
      },
      {
        "h": {
          "en": "Heraclius Questions Abu Sufyan",
          "bn": "হিরাক্লিয়াস ও আবু সুফিয়ান"
        },
        "p": [
          {
            "en": "The clearest living commentary on this verse is a scene Ibn Kathir himself attaches to it, recorded in Sahih al-Bukhari (no. 7). When Heraclius, the Byzantine emperor, summoned Abu Sufyan, then still an enemy of Islam, he put a long series of questions to him about the Prophet. Among them was this one: do the nobles follow him, or the poor? Abu Sufyan answered truthfully, it is the poor who follow him. Heraclius then drew the conclusion himself: all the apostles have been followed by this very class of people. He had read the old scriptures and saw the pattern at once.",
            "bn": "এই আয়াতের সবচেয়ে স্পষ্ট জীবন্ত ব্যাখ্যা একটি ঘটনা, যা ইবন কাসীর নিজেই এর সঙ্গে জুড়ে দিয়েছেন; ঘটনাটি আছে সহীহ বুখারীতে (৭ নং)। রোমসম্রাট হিরাক্লিয়াস আবু সুফিয়ানকে ডেকে পাঠান; আবু সুফিয়ান তখনো ইসলামের শত্রু। সম্রাট তাঁকে নবী ﷺ সম্পর্কে একের পর এক প্রশ্ন করেন। তার একটি ছিল: অভিজাতরা কি তাঁর অনুসরণ করে, নাকি গরিবরা? আবু সুফিয়ান সত্যি জবাবই দেন: গরিবরাই তাঁর অনুসরণ করে। তখন হিরাক্লিয়াস নিজেই সিদ্ধান্ত টানেন: সব রাসূলের অনুসারী হয়েছে এই শ্রেণির মানুষই। তিনি পুরনো কিতাবগুলো পড়েছিলেন, তাই ধারাটা সঙ্গে সঙ্গে চিনে ফেলেন।"
          },
          {
            "en": "The point is not that poverty is holy or that wealth is sin. It is that the first to answer a messenger are usually those with nothing invested in the old order, and the last are those who profit from keeping it. Heraclius grasped this as a proof that the Prophet was true. The mutrafun of Makkah took the very same fact and read it backwards, turning the plainness of the early Muslims into a reason for contempt. One man saw the sign and leaned toward it; the others saw it and sneered, and the difference between them was the heart, not the income.",
            "bn": "কথাটা এই নয় যে দারিদ্র্য পবিত্র আর সম্পদ গুনাহ। কথাটা হলো, রাসূলের ডাকে প্রথমে সাড়া দেয় সাধারণত তারাই, পুরনো ব্যবস্থায় যাদের কোনো স্বার্থ জড়িয়ে নেই; আর সবার শেষে আসে তারা, যারা সেই ব্যবস্থা টিকিয়ে রেখে লাভ তোলে। হিরাক্লিয়াস এটাকেই নবী ﷺ সত্য হওয়ার প্রমাণ হিসেবে ধরলেন। মক্কার মুতরাফরা একই সত্যকে উল্টো করে পড়ল, প্রথম মুসলিমদের সাদামাটা অবস্থাকে বানাল তুচ্ছ করার কারণ। একজন নিদর্শন দেখে তার দিকে ঝুঁকলেন, বাকিরা দেখে বিদ্রূপ করল। তাদের তফাতটা ছিল হৃদয়ে, আয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Occasion Behind the Verse",
          "bn": "আয়াত নাজিলের পেছনের ঘটনা"
        },
        "p": [
          {
            "en": "Ibn Kathir reports, on the authority of Ibn Abi Hatim, an occasion for the verse. Two business partners worked together; one travelled to the coast while the other stayed. When the Prophet was sent, the man on the coast wrote asking who had followed him, and his partner replied that none of the Quraysh had, only the poor and lowly. The traveller, who studied the earlier scriptures, left his trade and came to the Prophet. Hearing his call, he declared, I bear witness that you are the Messenger of Allah; asked how he knew, he said no prophet is first followed except by the weak and the poor.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আয়াত নাজিলের একটি উপলক্ষ বর্ণনা করেন। দুই ব্যবসায়ী অংশীদার একসঙ্গে কাজ করতেন, একজন উপকূলে চলে যান আর অন্যজন থেকে যান। নবী ﷺ প্রেরিত হলে উপকূলের লোকটি চিঠি লিখে জানতে চান কারা তাঁর অনুসরণ করছে, আর তাঁর সঙ্গী জবাবে লেখেন কুরাইশের কেউ করেনি, শুধু নিচু আর গরিব লোকেরা করেছে। সেই পর্যটক, যিনি আগের কিতাবগুলো পড়তেন, ব্যবসা ছেড়ে নবী ﷺ-এর কাছে এসে তাঁর ডাক শোনেন, আর তখনই বলে ওঠেন, আমি সাক্ষ্য দিচ্ছি আপনি আল্লাহর রাসূল। কীভাবে জানলেন জিজ্ঞেস করা হলে তিনি বলেন, কোনো নবীর অনুসারী প্রথমে হয় কেবল দুর্বল আর গরিবরাই।"
          },
          {
            "en": "This report reaches only a Successor and so is mursal rather than fully connected, and it is a commentary narration, not the basis of any ruling. Ma'arif al-Qur'an relays it from Ibn Kathir and Mazhari in the same spirit. What it illustrates is the verse's own logic read from the other side. The believing traveller treated the poverty of the first Muslims as a seal of the message's truth, which is precisely the reading the town's affluent refused. The same plain fact divides the humble heart from the mutraf one, and sends each to an opposite verdict.",
            "bn": "বর্ণনাটি কেবল এক তাবিয়ি পর্যন্ত পৌঁছায়, তাই সনদ পুরো যুক্ত নয়, এটি মুরসাল। তা ছাড়া এটি তাফসিরের বর্ণনা, কোনো বিধানের ভিত্তি নয়। মাআরিফুল কুরআনও একই দৃষ্টিতে ইবন কাসীর ও মাজহারী থেকে এটি এনেছে। ঘটনাটি দেখায় আয়াতেরই যুক্তি, তবে উল্টো দিক থেকে। ঈমান আনা সেই পর্যটক প্রথম মুসলিমদের দারিদ্র্যকে নিলেন বার্তা সত্য হওয়ার সিলমোহর হিসেবে; জনপদের বিত্তবানরা ঠিক এই পাঠটাই মানতে চায়নি। একই সাদামাটা সত্য বিনয়ী হৃদয়কে মুতরাফ হৃদয় থেকে আলাদা করে দেয়, আর দুজনকে পৌঁছে দেয় দুই বিপরীত সিদ্ধান্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Spares",
          "bn": "আয়াত কী দোষ দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly, because the verse is easy to misuse. It condemns a posture, not a possession. What Allah censures here is the mutraf attitude: the arrogance bred by ease, the heedless appetite for luxury, the reflex to fight any truth that asks something of you. It does not condemn wealth itself. Wealth earned honestly and spent rightly is nowhere blamed in the Qur'an, and this verse gives no warrant to despise the rich as a class, nor to assume that a comfortable person must be an enemy of the truth.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, কারণ আয়াতটির অপব্যবহার করা সহজ। আয়াত দোষ দেয় একটা মনোভাবকে, সম্পদের মালিকানাকে নয়। আল্লাহ এখানে নিন্দা করছেন মুতরাফ মনোভাবের: আরাম থেকে জন্মানো অহংকার, ভোগবিলাসের বেপরোয়া লোভ, আর যে সত্য আপনার কাছে কিছু দাবি করে, তার বিরুদ্ধে সঙ্গে সঙ্গে লড়তে নামার অভ্যাস। সম্পদকে তিনি দোষ দেন না। সৎভাবে আয় করা আর ঠিক পথে খরচ করা সম্পদের নিন্দা কুরআনের কোথাও নেই। এই আয়াত দিয়ে ধনীদের একটা শ্রেণি হিসেবে ঘৃণা করা যায় না, আর এটাও ধরে নেওয়া যায় না যে সচ্ছল মানুষমাত্রই সত্যের শত্রু।"
          },
          {
            "en": "The surah itself guards against the misreading. A couple of verses on, Allah says it is not your wealth or your children that bring you nearer to Us in position, but rather one who has believed and done righteousness (34:37). Wealth is not the measure, in either direction; faith and action are. The warning is against letting riches become the thing you serve and defend, not against owning them at all. A believer can be wealthy and humble before his Lord, just as a poor man can be arrogant, grasping and hard. The heart, not the ledger, is what is on trial.",
            "bn": "সূরা নিজেই এই ভুল পাঠ থেকে পাহারা দেয়। কয়েক আয়াত পরেই আল্লাহ বলেন, তোমাদের ধনসম্পদ বা সন্তান তোমাদের মর্যাদায় আমার নিকটবর্তী করবে না; নিকটবর্তী হবে সে, যে ঈমান আনে আর সৎকাজ করে (৩৪:৩৭)। সম্পদ কোনো দিক থেকেই মাপকাঠি নয়; মাপকাঠি ঈমান আর আমল। সতর্কবাণীটা সম্পদের মালিক হওয়ার বিরুদ্ধে নয়। সতর্কতা হলো, সম্পদ যেন এমন জিনিস না হয়ে ওঠে, যার সেবায় আপনি জীবন কাটান আর যাকে আগলে রাখতে লড়েন। একজন মুমিন ধনী হয়েও তাঁর রবের সামনে বিনয়ী থাকতে পারেন, যেমন একজন গরিবও হতে পারে অহংকারী, লোভী আর কঠোর। বিচার হয় হৃদয়ের, হিসাবের খাতার নয়।"
          },
          {
            "en": "Ibn Kathir, closing this passage, brings a hadith that Muslim also recorded (2564), on hearts and deeds being what Allah looks at, and not looks or wealth. Its wording is given in the reflection on 34:37, so only the gist stands here. That gist sets the verse straight. The mutrafun were not condemned for owning things but for what the owning had done inside them, and for the boast that follows in the very next verse, where they claim their greater wealth and children prove that they will never be the ones punished (34:35).",
            "bn": "এই অংশ শেষ করতে গিয়ে ইবন কাসীর নবী ﷺ-এর একটি হাদিস আনেন, যা মুসলিমও (২৫৬৪) বর্ণনা করেছেন। বিষয়: আল্লাহ দেখেন অন্তর আর আমল, চেহারা বা সম্পদ নয়। হাদিসটির ভাষ্য আছে ৩৪:৩৭ আয়াতের তাদাব্বুরে, এখানে শুধু সারকথা। এই সারকথাই আয়াতের সঠিক অর্থ ঠিক করে দেয়। মুতরাফদের দোষ ধনের মালিক হওয়া নয়; দোষ হলো, সেই মালিকানা তাদের ভেতরে যা করেছে, আর ঠিক পরের আয়াতের সেই বড়াই, যেখানে তারা দাবি করে, তাদের বেশি ধন আর সন্তানই প্রমাণ যে তাদের কখনো শাস্তি দেওয়া হবে না (৩৪:৩৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror for the Secure",
          "bn": "নিশ্চিন্তদের জন্য এক আয়না"
        },
        "p": [
          {
            "en": "The verse is a diagnosis, and the honest reader turns it inward. Most of us are not tyrants of a town, yet most of us hold some comfort we would fight to keep, some arrangement of life we would rather not have questioned too closely. The test it sets is simple. When a reminder reaches me that my time, my money and my ease are a trust I will answer for, is my first instinct to receive it, or to go looking for the reason it does not quite apply to me? That reflex is the mutraf in miniature.",
            "bn": "আয়াতটি রোগ ধরিয়ে দেয়, আর সৎ পাঠক তা নিজের দিকে ফেরান। আমাদের বেশির ভাগই কোনো জনপদের স্বৈরাচারী নই, তবু আমাদের বেশির ভাগেরই এমন কিছু আরাম আছে যা রাখতে আমরা লড়তে রাজি, জীবনের এমন কোনো সাজানো অবস্থা আছে যা নিয়ে কেউ বেশি ঘাঁটুক তা চাই না। আয়াত যে পরীক্ষা রাখে তা সহজ। আমার সময়, আমার টাকা আর আমার আরাম যে আমানত, যার হিসাব দিতে হবে, এ কথা কানে এলে আমার প্রথম ঝোঁক কি তা গ্রহণ করা, নাকি খুঁজতে বের হওয়া কেন এটা ঠিক আমার বেলায় খাটে না? সেই ঝোঁকটাই ছোট আকারের মুতরাফ।"
          },
          {
            "en": "The mercy in the warning is that the pattern can be broken. The traveller from the coast had a comfortable trade and left it the moment the truth became clear to him. The poor who followed the prophets had far less to surrender, but the door they walked through stands open to anyone willing to hold his comfort with a loose hand. To receive a warner gladly, to let a claim on your life land rather than deflect it, is to step out of the oldest refusal in history and onto the side of the few who stopped and listened.",
            "bn": "সতর্কবাণীর ভেতরের রহমত হলো, এই ধারা ভাঙা যায়। উপকূলের সেই পর্যটকের আরামের ব্যবসা ছিল, আর সত্য স্পষ্ট হওয়ামাত্র তিনি তা ছেড়ে দিয়েছিলেন। নবীদের অনুসারী গরিবদের ছাড়ার মতো ছিল আরও কম; কিন্তু যে দরজা দিয়ে তাঁরা ঢুকেছিলেন, তা খোলা আছে এমন যে কারও জন্য, যে নিজের আরাম আলগা হাতে ধরতে রাজি। সতর্ককারীকে খুশি মনে গ্রহণ করা, জীবনের উপর আসা দাবিকে পাশ কাটিয়ে না গিয়ে মনে লাগতে দেওয়া: এটাই ইতিহাসের সবচেয়ে পুরনো প্রত্যাখ্যান থেকে বেরিয়ে আসা, আর সেই অল্প কজনের দলে দাঁড়ানো, যারা থেমে কান পেতেছিল।"
          }
        ]
      }
    ]
  },
  "34:37": {
    "sections": [
      {
        "h": {
          "en": "The Boast Taken as Proof",
          "bn": "প্রাচুর্যকে প্রমাণ ভাবা"
        },
        "p": [
          {
            "en": "Two verses earlier the comfortable of every town speak for themselves: we are more in wealth and children, and we are not to be punished (34:35). It is an argument, not only a boast. Ibn Kathir, in his commentary on the passage, sets out its logic: they took their wealth and their many children as a sign that Allah loved them and cared for them, and reasoned that whoever gave them this here would not punish them in the Hereafter. 34:36 answers the first half: He widens and narrows provision as He wills, and most people do not know.",
            "bn": "দুই আয়াত আগে প্রতিটি জনপদের সচ্ছল লোকেরা নিজেরাই নিজেদের কথা বলেছে: ধন-সম্পদ আর সন্তানে আমরা বেশি, আমাদের শাস্তি হবে না (৩৪:৩৫)। এটা শুধু অহংকার নয়, এক ধরনের যুক্তিও। ইবন কাসীর এ অংশের তাফসীরে যুক্তিটা খুলে দেখান। তারা নিজেদের সম্পদ আর অনেক সন্তানকে ধরে নিয়েছিল আল্লাহর ভালোবাসা ও যত্নের আলামত হিসেবে। তাদের হিসাব ছিল, যিনি দুনিয়াতে এত দিলেন, তিনি আখিরাতে শাস্তি দেবেন না। যুক্তির প্রথম অর্ধেকের জবাব দিয়েছে ৩৪:৩৬: রিযক তিনি যার জন্য চান প্রশস্ত করেন, যার জন্য চান সীমিত করেন, কিন্তু অধিকাংশ মানুষ তা জানে না।"
          },
          {
            "en": "This verse answers the rest. Wa ma amwalukum wa la awladukum bi-llati tuqarribukum 'indana zulfa: it is not your wealth or your children that bring you near to Us. At-Tabari hears the address precisely: the wealth you boast of over people, the children you carry yourselves arrogantly with. Ibn Kathir names the mistaken inference itself: these are no proof of Our love for you, nor of Our care for you. Qatada, in at-Tabari, gives the practical rule: people are not to be weighed by abundance of wealth and children, for the disbeliever may be given wealth, and it may be held back from the believer.",
            "bn": "বাকি অর্ধেকের জবাব এই আয়াতে। ওয়ামা আমওয়ালুকুম ওয়ালা আওলাদুকুম বিল্লাতী তুকাররিবুকুম ইনদানা যুলফা: তোমাদের সম্পদ আর তোমাদের সন্তান এমন কিছু নয়, যা তোমাদের আমার কাছে নিয়ে আসে। তাবারী সম্বোধনটা ঠিক ঠিক ধরেন: যে সম্পদ নিয়ে তোমরা মানুষের উপর গর্ব করো, যে সন্তানদের নিয়ে তোমরা বড়াই করো। ইবন কাসীর ভুল সিদ্ধান্তটার নামই বলে দেন: এগুলো তোমাদের প্রতি আমার ভালোবাসার প্রমাণ নয়, তোমাদের প্রতি আমার যত্নেরও নয়। তাবারীর বর্ণনায় কাতাদা কাজের নিয়মটা দেন: সম্পদ আর সন্তানের আধিক্য দিয়ে মানুষকে মাপা যায় না। কাফিরকেও সম্পদ দেওয়া হয়, আর মুমিনের কাছ থেকে কখনো তা আটকে রাখা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nearness of Standing",
          "bn": "মর্যাদার নৈকট্য"
        },
        "p": [
          {
            "en": "Zulfa is the noun of nearness. Mujahid, reported by at-Tabari and al-Qurtubi, glosses it in one word, qurba, nearness, and al-Qurtubi adds that zulfa means qurba. Al-Akhfash, cited by both al-Qurtubi and al-Baghawi, treats it as a noun standing in for the verbal noun, as if the verse said: that bring you near to Us a bringing-near. Al-Muyassar spells out what that nearness is: they do not bring you near to Us, nor raise your ranks. The nearness in question is one of standing with Allah.",
            "bn": "যুলফা মানে নৈকট্য। তাবারী ও কুরতুবী মুজাহিদের যে ব্যাখ্যা আনেন, তা এক শব্দের: কুরবা, অর্থাৎ নিকটে আসা। কুরতুবী যোগ করেন, যুলফা আর কুরবা একই অর্থ। কুরতুবী ও বাগাভী দুজনেই আখফাশের মত উদ্ধৃত করেন: শব্দটি ক্রিয়াবাচক বিশেষ্যের জায়গায় বসেছে, যেন বলা হয়েছে: যা তোমাদের আমার নিকটে আনে, এক নিকটে আনা। মুয়াসসার নৈকট্যটা কী, তা খুলে বলে: এগুলো তোমাদের আমার নিকটে আনে না, তোমাদের মর্যাদাও বাড়ায় না। তাই এখানে কথা হচ্ছে আল্লাহর কাছে মানুষের মর্যাদা নিয়ে।"
          },
          {
            "en": "A small point of grammar carries the meaning. The verse names two things, wealth and children, then uses a singular relative, allati, not a dual. At-Tabari explains that each word is a plural, and a plural of either kind can take allati; he adds that if someone said only one of the two was meant, the view would not be far-fetched, and cites a line of Qays ibn al-Khatim in which one predicate serves two subjects. Al-Qurtubi reports al-Farra' taking allati for both together, and az-Zajjaj reading an ellipsis: your wealth does not bring you near, nor do your children.",
            "bn": "ব্যাকরণের ছোট একটা বিষয়ও অর্থ বহন করে। আয়াতে দুটি জিনিসের নাম আছে, সম্পদ আর সন্তান। অথচ পরে এসেছে একবচনের সম্বন্ধবাচক শব্দ আল্লাতী, দ্বিবচন নয়। তাবারীর ব্যাখ্যা, দুটি শব্দই বহুবচন, আর যে কোনো বহুবচনের সঙ্গে আল্লাতী বসতে পারে। তিনি আরও বলেন, কেউ যদি বলে দুটির একটিই উদ্দেশ্য, সে মতও অসম্ভব নয়। প্রমাণ হিসেবে তিনি কায়স ইবনুল খাতীমের একটি পঙক্তি আনেন, যেখানে এক বিধেয় দুই কর্তার কাজ করে। কুরতুবী জানান, ফাররা আল্লাতীকে দুটির জন্যই ধরেছেন। আর যাজ্জাজ এখানে একটি উহ্য অংশ পড়েছেন: তোমাদের সম্পদ তোমাদের কাছে আনে না, তোমাদের সন্তানও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Allah Looks",
          "bn": "আল্লাহ যেখানে তাকান"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith to this verse. He gives it first from Imam Ahmad, through Abu Hurayrah (RA), and notes that Muslim and Ibn Majah recorded it from Kathir ibn Hisham, from Ja'far ibn Burqan. The narration in Sahih Muslim with that chain, the third wording under number 2564, is also from Abu Hurayrah (RA), that Allah's Messenger ﷺ said: \"Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds.\" Muslim placed it in his Sahih, the collection of reports he judged sound.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে একটি হাদীস যুক্ত করেছেন। প্রথমে তিনি আনেন ইমাম আহমাদের সূত্রে, আবু হুরায়রা (রাঃ) থেকে। তারপর জানান, মুসলিম ও ইবন মাজাহ হাদীসটি কাসীর ইবন হিশাম থেকে, জা'ফর ইবন বুরকানের সূত্রে বর্ণনা করেছেন। সহীহ মুসলিমে এই সূত্রের বর্ণনাটি ২৫৬৪ নম্বর হাদীসের তৃতীয় পাঠ। আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"নিশ্চয়ই আল্লাহ তোমাদের চেহারা ও তোমাদের সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর ও তোমাদের আমলের দিকে।\" (আমাদের অনুবাদ) মুসলিম এটি তাঁর সহীহ গ্রন্থে রেখেছেন, যেখানে তিনি কেবল বিশুদ্ধ বলে বিবেচিত বর্ণনা এনেছেন।"
          },
          {
            "en": "Set beside the verse, the narration sorts two lists. Faces and wealth belong with what the deniers counted, along with the sons who stood behind them; hearts and deeds belong with what the verse's exception names, faith and righteous work. Ibn Kathir draws the link himself. For this reason, he says, the verse continues: except whoever believes and does righteousness, meaning that only faith and righteous action bring you near to Us. What the gaze rests on is what a person can actually choose and shape.",
            "bn": "আয়াতের পাশে রাখলে হাদীসটি দুটি তালিকা আলাদা করে দেয়। চেহারা আর সম্পদ পড়ে সেই তালিকায়, যা অস্বীকারকারীরা গুনত, সঙ্গে ছিল পেছনে দাঁড়ানো ছেলেরা। অন্তর আর আমল পড়ে সেই তালিকায়, যার নাম আয়াতের ব্যতিক্রম অংশে এসেছে: ঈমান আর নেক আমল। যোগসূত্রটা ইবন কাসীর নিজেই দেখান। তিনি বলেন, এ কারণেই আয়াত এগিয়ে বলেছে: তবে যে ঈমান আনে ও নেক আমল করে। অর্থাৎ ঈমান আর নেক আমলই তোমাদের আমার নিকটে আনে। আল্লাহর দৃষ্টি যেখানে, মানুষ ঠিক সেটাই বেছে নিতে আর গড়ে তুলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Read the Exception",
          "bn": "ব্যতিক্রমের দুই পাঠ"
        },
        "p": [
          {
            "en": "Illa man amana wa 'amila salihan: except whoever believes and does righteousness. At-Tabari says the people of interpretation differed over its sense. On one reading the exception is joined to what precedes it: wealth and children bring no one near, except the believer who acts righteously, whose wealth and children do bring him near when he obeys Allah in them and pays Allah's due in them. At-Tabari gives this from Ibn Zayd, who said their wealth and children did not harm the believers in this world. Al-Qurtubi relays a similar line from Sa'id ibn Jubayr.",
            "bn": "ইল্লা মান আমানা ওয়া আমিলা সালিহান: তবে যে ঈমান আনে ও নেক আমল করে। তাবারী বলেন, এর অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। এক পাঠে ব্যতিক্রমটি আগের কথার সঙ্গে যুক্ত। অর্থাৎ সম্পদ আর সন্তান কাউকে নিকটে আনে না, কেবল সেই মুমিন ছাড়া যে নেক আমল করে। তার সম্পদ আর সন্তান তাকে নিকটে আনে, যখন সে এগুলোর ব্যাপারে আল্লাহর আনুগত্য করে আর এগুলোতে আল্লাহর হক আদায় করে। তাবারী এ মত আনেন ইবন যায়দ থেকে, যিনি বলেছেন, দুনিয়াতে মুমিনদের সম্পদ আর সন্তান তাদের ক্ষতি করেনি। কুরতুবী একই ধরনের কথা আনেন সাঈদ ইবন জুবাইর থেকে।"
          },
          {
            "en": "The second reading cuts the exception off: it is not wealth that brings near, but whoever believes and does righteousness, his faith and his deeds bring him near. Al-Baghawi glosses illa as lakin, but rather, and relates from Ibn 'Abbas (RA): he means that his faith and his deed bring him near to Me. Al-Qurtubi takes the same line, calling it a disconnected exception, and records an-Nahhas rejecting az-Zajjaj's view that man replaces the you in tuqarribukum, since that you is the one addressed. At-Tabari also allows man to begin a clause of its own: it is none but whoever believes.",
            "bn": "দ্বিতীয় পাঠে ব্যতিক্রমটি আলাদা। অর্থাৎ সম্পদ কাউকে নিকটে আনে না, বরং যে ঈমান আনে আর নেক আমল করে, তার ঈমান আর আমলই তাকে নিকটে আনে। বাগাভী ইল্লার অর্থ করেন লাকিন, মানে বরং। তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: উদ্দেশ্য হলো, তার ঈমান আর তার আমল তাকে আমার নিকটে আনে। কুরতুবীও এ পথেই যান এবং একে বিচ্ছিন্ন ব্যতিক্রম বলেন। যাজ্জাজের মত ছিল, মান শব্দটি তুকাররিবুকুম-এর তোমাদের-এর বদলি। কুরতুবী জানান, নাহহাস এ মত ভুল বলেছেন, কারণ তোমাদের তো সম্বোধিত ব্যক্তি। তাবারী আরও একটি সম্ভাবনা রাখেন: মান থেকে নতুন বাক্য শুরু, অর্থাৎ সে তো কেবল সেই, যে ঈমান এনেছে।"
          },
          {
            "en": "The difference is real, and the commentators leave it standing. On the first reading the believer's wealth is itself drawn into the nearness by how it is used; on the second it stays outside the account, and only faith and deeds are counted. Ibn Kathir's gloss sits with the second: only faith and righteous action bring near. As-Sa'di, without arguing the grammar, defines the two terms: faith in what the messengers brought, and righteous action, which he calls a necessary consequence of faith.",
            "bn": "মতভেদটা আসল, আর তাফসীরকারেরা একে মতভেদ হিসেবেই রেখে দেন। প্রথম পাঠে মুমিনের সম্পদ তার ব্যবহারের গুণে নিজেই নৈকট্যের অংশ হয়ে যায়। দ্বিতীয় পাঠে সম্পদ হিসাবের বাইরে থাকে, গোনা হয় শুধু ঈমান আর আমল। ইবন কাসীরের ব্যাখ্যা দ্বিতীয়টির কাছাকাছি: কেবল ঈমান আর নেক আমলই নিকটে আনে। সা'দী ব্যাকরণের তর্কে না গিয়ে দুটি শব্দের সংজ্ঞা দেন। ঈমান মানে রাসূলগণ যা নিয়ে এসেছেন তার প্রতি বিশ্বাস। আর নেক আমল, তাঁর ভাষায়, ঈমানের অবিচ্ছেদ্য ফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Tawus Asks to Be Spared",
          "bn": "তাউসের দোয়া ও তার জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi records, through Layth, that Tawus used to pray: O Allah, grant me faith and deeds, and keep wealth and children away from me, for I heard among what You revealed: it is not your wealth or your children that bring you near to Us, except whoever believes and does righteousness. Al-Qurtubi answers at once: the saying of Tawus is open to question. The meaning, and Allah knows best, is: keep from me the wealth and children that lead into transgression, or that have no good in them. As for righteous wealth and a righteous child for a righteous man, how excellent that is.",
            "bn": "কুরতুবী লাইসের সূত্রে বর্ণনা করেন, তাউস দোয়া করতেন: হে আল্লাহ, আমাকে ঈমান আর আমল দাও, আর সম্পদ ও সন্তান থেকে আমাকে দূরে রাখো। কারণ তোমার নাযিল করা বাণীতে আমি শুনেছি: তোমাদের সম্পদ আর সন্তান এমন কিছু নয়, যা তোমাদের আমার নিকটে আনে, তবে যে ঈমান আনে ও নেক আমল করে। কুরতুবী সঙ্গে সঙ্গে জবাব দেন: তাউসের এ কথা প্রশ্নসাপেক্ষ। আল্লাহই ভালো জানেন, অর্থ হবে এমন সম্পদ আর সন্তান থেকে দূরে রাখো, যা সীমালঙ্ঘনে ঠেলে দেয় কিংবা যাতে কোনো কল্যাণ নেই। আর নেককার মানুষের হাতে নেক সম্পদ, নেক সন্তান, সে তো কত উত্তম!"
          },
          {
            "en": "Al-Qurtubi then notes that this very verse has been used as evidence by those who rank wealth above poverty, and relays Muhammad ibn Ka'b: when the believer is rich and God-fearing, Allah gives him his reward twice, by this verse. He reports the view without weighing it further at this point. So within one commentary the verse is cited by a man who asked to be spared wealth and by a man who read in it the rich believer's double reward, and al-Qurtubi gives both a hearing.",
            "bn": "এরপর কুরতুবী জানান, যারা দারিদ্র্যের চেয়ে সচ্ছলতাকে শ্রেষ্ঠ বলেন, তারা এই আয়াতকেই দলিল হিসেবে এনেছেন। তিনি মুহাম্মাদ ইবন কা'বের কথা উদ্ধৃত করেন: মুমিন যখন ধনী ও তাকওয়াবান হয়, আল্লাহ এ আয়াত অনুযায়ী তাকে দ্বিগুণ প্রতিদান দেন। এখানে তিনি মতটি আর যাচাই করেন না, শুধু উল্লেখ করেন। ফলে একই তাফসীরে আয়াতটি দুজনের মুখে আসে। একজন দোয়া করেছেন সম্পদ থেকে দূরে থাকার, আরেকজন এতে দেখেছেন ধনী মুমিনের দ্বিগুণ প্রতিদান। কুরতুবী দুজনের কথাই শোনান।"
          },
          {
            "en": "That range is the guard against misreading. The verse describes a particular argument made by particular people, who held up their wealth and children against the warners sent to them. It licenses nothing against any living person or community, and it condemns no one for being rich. Wealth here is neither the proof of favour the deniers took it for nor a stain on whoever holds it. What the verse refuses is the inference from having to standing.",
            "bn": "ভুল পাঠ থেকে বাঁচার রক্ষাকবচ এই বৈচিত্র্য। আয়াতটি নির্দিষ্ট কিছু মানুষের নির্দিষ্ট একটি যুক্তির কথা বলে, যারা সতর্ককারীদের সামনে নিজেদের সম্পদ আর সন্তানকে ঢাল বানিয়েছিল। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু বলার অনুমতি এ আয়াত দেয় না। ধনী হওয়ার কারণে কাউকে দোষীও সাব্যস্ত করে না। সম্পদ এখানে অস্বীকারকারীদের ধারণামতো আল্লাহর অনুগ্রহের প্রমাণ নয়, আবার যার হাতে আছে তার গায়ে দাগও নয়। আয়াত যা নাকচ করে, তা হলো এই সিদ্ধান্ত: যার বেশি আছে, আল্লাহর কাছে তার মর্যাদাও বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten, Seven Hundred, and More",
          "bn": "দশ, সাতশো, তারও বেশি"
        },
        "p": [
          {
            "en": "Fa-ula'ika lahum jaza'u-d-di'fi bima 'amilu: for them is the reward of the di'f for what they did. The translation says double, but the commentators read di'f as multiplying, not a simple twofold. At-Tabari: theirs from Allah for their righteous deeds is the multiple of reward, ten for one. Ibn Zayd, in at-Tabari: by their deeds one becomes ten, and in the path of Allah one becomes 700. Ibn Kathir and al-Baghawi give the same range: the good deed is multiplied by ten, up to 700.",
            "bn": "ফাউলাইকা লাহুম জাযাউদ দি'ফি বিমা আমিলূ: তাদের জন্য আছে দি'ফের প্রতিদান, তাদের কাজের বিনিময়ে। অনুবাদে কখনো দ্বিগুণ লেখা হয়, কিন্তু তাফসীরকারেরা দি'ফকে পড়েন বহুগুণ বৃদ্ধি হিসেবে, শুধু দুই গুণ নয়। তাবারী বলেন, নেক আমলের বদলে আল্লাহর কাছে তাদের জন্য আছে বহুগুণ সওয়াব, একটির বদলে ১০টি। তাবারীর বর্ণনায় ইবন যায়দ বলেন, আমলের বিনিময়ে একটি হয় ১০টি, আর আল্লাহর পথে একটি হয় ৭০০টি। ইবন কাসীর ও বাগাভীও একই সীমা দেন: একটি নেকি ১০ গুণ থেকে ৭০০ গুণ পর্যন্ত বাড়ানো হয়।"
          },
          {
            "en": "Others leave the upper end open. As-Sa'di: ten like it, up to 700, up to many multiples that none knows but Allah. Al-Muyassar: ten like it, up to whatever increase Allah wills. Al-Qurtubi ties the phrase to 6:160, whoever brings a good deed has ten like it, and explains the construction two ways: the reward of the multiplying, a verbal noun joined to its object, or di'f in a plural sense, the reward of the multiples, as one says haqq al-yaqin. Either way, he says, one becomes ten, up to what Allah wills of increase.",
            "bn": "কেউ কেউ ঊর্ধ্বসীমা খোলা রাখেন। সা'দী বলেন, ১০ গুণ, সেখান থেকে ৭০০ গুণ, তারপর আরও অনেক গুণ, যার হিসাব আল্লাহ ছাড়া কেউ জানে না। মুয়াসসার বলে, ১০ গুণ, তারপর আল্লাহ যতটা চান ততটা বৃদ্ধি। কুরতুবী বাক্যাংশটিকে জুড়ে দেন ৬:১৬০ আয়াতের সঙ্গে: যে একটি নেকি নিয়ে আসবে, তার জন্য আছে তার ১০ গুণ। গঠনটি তিনি দুভাবে ব্যাখ্যা করেন। এক, বৃদ্ধি করার প্রতিদান, যেখানে ক্রিয়াবাচক বিশেষ্য তার কর্মের সঙ্গে যুক্ত। দুই, দি'ফ এখানে বহুবচনের অর্থে, অর্থাৎ বহু গুণের প্রতিদান, যেমন বলা হয় হাক্কুল ইয়াকীন। দুই ব্যাখ্যাতেই একটি হয় ১০টি, তারপর আল্লাহ যতটা চান।"
          },
          {
            "en": "Ma'arif al-Qur'an takes di'f as the likes of a thing and reads it against the context: as the wealthy keep amassing in this world, Allah increases the return of His accepted servants in the Hereafter many times over, ten for one, then up to 700, and not bounded even there. Al-Qurtubi and al-Baghawi also record that Ya'qub read jaza'an with tanwin and ad-di'fu in the nominative, giving the sense: theirs is the multiple, as a reward.",
            "bn": "মাআরিফুল কুরআন দি'ফের অর্থ করে কোনো কিছুর সমান আরও কিছু, আর প্রসঙ্গের আলোয় পড়ে। দুনিয়াতে ধনীরা যেমন সম্পদ জমাতেই থাকে, আল্লাহ তেমনি আখিরাতে তাঁর কবুল করা বান্দাদের প্রতিদান বহুগুণ বাড়িয়ে দেবেন। একটির বদলে ১০টি, তারপর ৭০০ পর্যন্ত, আর সেখানেও সীমা টানা নেই। কুরতুবী ও বাগাভী আরও জানান, ইয়াকুব পড়েছেন জাযাআন, তানউইনসহ, আর আদ-দি'ফু, পেশযুক্ত। তখন অর্থ দাঁড়ায়: প্রতিদান হিসেবে তাদের জন্য আছে বহুগুণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Chambers Raised Above",
          "bn": "উঁচু কক্ষের নিবাস"
        },
        "p": [
          {
            "en": "Wa hum fi-l-ghurufati aminun: and they are in the upper chambers, secure. Ma'arif al-Qur'an explains a ghurfa as a part of a building set apart and raised above the rest. Ibn Kathir: in the high dwellings of Paradise. As-Sa'di heightens it: dwellings lofty and raised very high, where they live settled and at ease. Al-Qurtubi reports from Ibn 'Abbas (RA) that they are rooms of ruby, chrysolite and pearl. Against the boast of 34:35, the verse sets a dwelling that no one comes to by owning.",
            "bn": "ওয়া হুম ফিল গুরুফাতি আমিনূন: আর তারা থাকবে উঁচু কক্ষগুলোতে, নিরাপদে। মাআরিফুল কুরআন গুরফার ব্যাখ্যা দেয়: ভবনের এমন অংশ, যা বাকি অংশ থেকে আলাদা আর উঁচুতে। ইবন কাসীর বলেন, জান্নাতের উঁচু মনযিলগুলোতে। সা'দী আরও উঁচুতে তোলেন: অনেক উঁচু, সুউচ্চ নিবাস, যেখানে তারা স্থির হয়ে প্রশান্তিতে বাস করবে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এগুলো ইয়াকুত, যবরজদ আর মুক্তার কক্ষ। ৩৪:৩৫ আয়াতের বড়াইয়ের বিপরীতে আয়াতটি এমন এক নিবাসের কথা বলে, যা মালিকানার জোরে কেউ পায় না।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi record that Hamza read fi-l-ghurfa, in the singular, matching they will be rewarded with the ghurfa (25:75), while the rest read the plural, matching We will settle them in chambers of Paradise (29:58); al-Qurtubi adds that the singular can stand for the whole kind. Ibn Kathir also relays, from Ibn Abi Hatim, a narration from 'Ali (RA) about rooms in Paradise whose outsides are seen from within. At-Tirmidhi records it through the same narrator, 'Abd ar-Rahman ibn Ishaq, calls it gharib, and notes criticism of his memory, so nothing is built on it here.",
            "bn": "বাগাভী ও কুরতুবী জানান, হামযা পড়েছেন ফিল গুরফা, একবচনে, যা মেলে ২৫:৭৫ আয়াতের সঙ্গে: তাদের প্রতিদান দেওয়া হবে গুরফা দিয়ে। বাকিরা পড়েছেন বহুবচনে, যা মেলে ২৯:৫৮ আয়াতের সঙ্গে: আমি তাদের জান্নাতের উঁচু কক্ষগুলোতে স্থান দেব। কুরতুবী যোগ করেন, একবচন গোটা শ্রেণিকেও বোঝাতে পারে। ইবন কাসীর ইবন আবী হাতিম থেকে আলী (রাঃ)-এর একটি বর্ণনাও আনেন, জান্নাতের এমন কক্ষের কথা, যার বাইরেটা ভেতর থেকে দেখা যায়। তিরমিযী একই বর্ণনাকারী আবদুর রহমান ইবন ইসহাকের সূত্রে এটি এনে একে গারীব বলেছেন, আর তাঁর স্মৃতিশক্তি নিয়ে সমালোচনার কথা জানিয়েছেন। তাই এখানে এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Safety They Only Claimed",
          "bn": "যে নিরাপত্তা তারা দাবি করেছিল"
        },
        "p": [
          {
            "en": "The verse ends on aminun, secure, and the word answers the deniers exactly. They had said, we are not to be punished (34:35), a safety claimed on the strength of what they held. Here safety is given, and the commentators fill in its reach. At-Tabari: secure from the punishment of Allah. Ibn Kathir: secure from every hardship, fear and harm, and from every evil a person might guard against. Al-Qurtubi and al-Muyassar name the punishment, death and sorrows, al-Qurtubi adding sickness. As-Sa'di adds that they are secure from whatever would cloud their delight, from ever being made to leave, and from grief within.",
            "bn": "আয়াত শেষ হয় আমিনূন শব্দে, নিরাপদ। শব্দটি অস্বীকারকারীদের কথার ঠিক জবাব। তারা বলেছিল, আমাদের শাস্তি হবে না (৩৪:৩৫)। হাতে যা ছিল তার জোরে তারা নিরাপত্তা দাবি করেছিল। এখানে নিরাপত্তা দেওয়া হচ্ছে, আর তাফসীরকারেরা তার পরিধি দেখান। তাবারী: আল্লাহর আযাব থেকে নিরাপদ। ইবন কাসীর: সব কষ্ট, ভয় আর যন্ত্রণা থেকে, এমন সব অনিষ্ট থেকে যার আশঙ্কা মানুষ করে। কুরতুবী ও মুয়াসসার উল্লেখ করেন আযাব, মৃত্যু আর দুঃখের কথা, কুরতুবী রোগও যোগ করেন। সা'দী বলেন, তাদের আনন্দ ম্লান করার মতো সবকিছু থেকে তারা নিরাপদ, সেখান থেকে বের হওয়া থেকেও, আর ভেতরের দুঃখ থেকেও।"
          },
          {
            "en": "Read as a whole, the verse moves the question of nearness from what a person holds to what a person believes and does. Nothing in it tells the reader to despise what Allah has given, or to look down on those who have more. It asks where a person's confidence rests. The deniers rested theirs on property and sons and called it safety. The verse names faith and righteous work instead, a reward multiplied past counting, and a room raised high where no fear follows.",
            "bn": "পুরো আয়াত একসঙ্গে পড়লে দেখা যায়, নৈকট্যের প্রশ্নটা সরে যায় মানুষের হাতে কী আছে সেখান থেকে, মানুষ কী বিশ্বাস করে আর কী করে সেখানে। আল্লাহর দেওয়া জিনিসকে তুচ্ছ ভাবতে, কিংবা যাদের বেশি আছে তাদের ছোট চোখে দেখতে আয়াতটি বলে না। শুধু জিজ্ঞেস করে, আপনার ভরসা কোথায় দাঁড়িয়ে আছে। অস্বীকারকারীরা ভরসা রেখেছিল সম্পত্তি আর ছেলেদের উপর, আর তাকেই নিরাপত্তা ভেবেছিল। আয়াত তার বদলে দেখায় ঈমান আর নেক আমল, গুনে শেষ করা যায় না এমন বহুগুণ প্রতিদান, আর এমন উঁচু কক্ষ যেখানে কোনো ভয় পিছু নেয় না।"
          }
        ]
      }
    ]
  },
  "34:39": {
    "sections": [
      {
        "h": {
          "en": "Answering the Boast of Plenty",
          "bn": "প্রাচুর্যের অহংকারের জবাব"
        },
        "p": [
          {
            "en": "This verse closes an argument that begins at 34:34, where the affluent of every town are said to reject the warner sent to them. 34:35 gives their reasoning: we have more wealth and children, and we will not be punished. 34:36 answers that my Lord extends provision for whom He wills and restricts it, and 34:37 adds that neither wealth nor children bring anyone near to Allah, only faith and righteous deeds. Two verses later, this verse returns to the same sentence about provision and attaches a promise to it.",
            "bn": "আয়াতটি একটা যুক্তির শেষ কথা, যার শুরু ৩৪:৩৪ আয়াতে। সেখানে বলা হয়েছে, প্রতিটি জনপদের বিত্তবানরা তাদের কাছে পাঠানো সতর্ককারীকে প্রত্যাখ্যান করেছে। ৩৪:৩৫ আয়াতে তাদের যুক্তি: আমাদের ধন-সম্পদ আর সন্তান বেশি, আমাদের শাস্তি হবে না। ৩৪:৩৬ আয়াত জবাব দেয়, আমার রব যার জন্য চান রিযক প্রশস্ত করেন, আবার সীমিত করেন। ৩৪:৩৭ আয়াত যোগ করে, ধন বা সন্তান কাউকে আল্লাহর কাছে পৌঁছে দেয় না, পৌঁছে দেয় ঈমান আর নেক আমল। দুই আয়াত পরে এই আয়াত রিযকের সেই বাক্যে ফিরে আসে, এবার সঙ্গে একটা ওয়াদা নিয়ে।"
          },
          {
            "en": "Al-Muyassar names the audience at once: say, O Messenger, to these who are deluded by wealth and children. Al-Qurtubi uses almost the same words and draws the conclusion he takes the verse to want: do not be deceived by wealth and children, but spend them in obedience to Allah, for whatever you spend in obedience to Allah, He replaces. On this reading the second half of the verse is the practical answer to the boast. Wealth proves nothing about rank, so the wise use of it is to give it.",
            "bn": "মুয়াসসার শুরুতেই শ্রোতাদের চিনিয়ে দেয়: হে রাসূল, ধন-সম্পদ আর সন্তান নিয়ে যারা ধোঁকায় পড়ে আছে, তাদের বলুন। কুরতুবীও প্রায় একই কথা বলেন। তারপর তিনি সেই সিদ্ধান্তে পৌঁছান, যা তাঁর মতে আয়াতের উদ্দেশ্য: ধন আর সন্তান নিয়ে ধোঁকায় পড়ো না, বরং আল্লাহর আনুগত্যে তা খরচ করো, কারণ আল্লাহর আনুগত্যে যা খরচ করবে, তিনি তার বদলা দেবেন। এই পাঠে আয়াতের দ্বিতীয় অংশটাই অহংকারের বাস্তব জবাব। সম্পদ মর্যাদার কোনো প্রমাণ নয়, তাই তার সবচেয়ে বুদ্ধিমান ব্যবহার হলো দান করা।"
          },
          {
            "en": "One thing needs saying plainly. These verses describe what they describe: a group who argued from their own prosperity against the warners sent to them. They license nothing against any living person or community, and they do not turn the wealthy as a class into the people of 34:35. This verse goes on to address everyone who spends, and 34:37 opens nearness to anyone who believes and does good, rich or poor. The reader's question is not who those boasters were, but whether the same reasoning lives anywhere in one's own heart.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতগুলো যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে: একদল লোক, যারা নিজেদের সচ্ছলতাকে দলিল বানিয়ে সতর্ককারীদের বিরুদ্ধে তর্ক করেছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। ধনীদের গোটা শ্রেণিকেও এগুলো ৩৪:৩৫ আয়াতের লোক বানায় না। এই আয়াত নিজেই সব দানকারীকে সম্বোধন করে, আর ৩৪:৩৭ আয়াত ধনী-গরিব নির্বিশেষে ঈমান ও নেক আমলের মানুষের জন্য নৈকট্যের দরজা খোলা রাখে। তাই পাঠকের প্রশ্ন এটা নয় যে ওই অহংকারীরা কারা ছিল। প্রশ্ন হলো, সেই একই যুক্তি নিজের মনের কোথাও বাসা বেঁধে আছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Twice, for a Reason",
          "bn": "একই বাক্য, দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "The opening almost repeats 34:36: say, my Lord extends provision for whom He wills and restricts it. Al-Qurtubi gives the briefest account of the repetition: it is repeated for emphasis, kurrira ta'kidan. As-Sa'di sees a purpose in the structure. Allah restated that He extends and restricts provision, he says, in order to build on it the words that follow, whatever you spend of anything. The promise of replacement rests on the earlier fact, since the One who replaces is the One who widens and narrows.",
            "bn": "আয়াতের শুরুটা প্রায় হুবহু ৩৪:৩৬ আয়াত: বলুন, আমার রব যার জন্য চান রিযক প্রশস্ত করেন, আবার সীমিত করেন। এই পুনরাবৃত্তির সবচেয়ে সংক্ষিপ্ত ব্যাখ্যা কুরতুবীর: জোর দেওয়ার জন্য কথাটা আবার বলা হয়েছে। সা'দী এর গঠনে একটা উদ্দেশ্য দেখেন। তাঁর মতে আল্লাহ রিযক বাড়ানো-কমানোর কথা আবার বলেছেন, যাতে তার উপর পরের কথাটা দাঁড় করানো যায়: তোমরা যা কিছুই খরচ করো। বদলা দেওয়ার ওয়াদা তাই আগের সত্যের উপর ভর করে আছে। যিনি বদলা দেবেন, রিযক প্রশস্ত আর সংকুচিত তো তিনিই করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an notices that the two verses are not identical. This one adds min 'ibadihi, of His servants, and lahu, for him, after restricts. From of His servants it gathers that the rule is put here to believers, to warn them against loving comfort so much that their hearts tighten when spending is due, while 34:36 was addressed to those who boasted of wealth and children. It notes that Ashraf Ali Thanavi took the same approach in his Bayan ul-Qur'an.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, দুই আয়াত হুবহু এক নয়। এখানে বাড়তি আছে মিন ইবাদিহী, অর্থাৎ তাঁর বান্দাদের মধ্যে, আর সীমিত করার পরে লাহূ, অর্থাৎ তার জন্য। তাঁর বান্দাদের মধ্যে কথাটা থেকে মাআরিফ বুঝে নেয়, এখানে নিয়মটা বলা হচ্ছে মুমিনদের উদ্দেশে। উদ্দেশ্য তাদের সাবধান করা, যেন আরাম-আয়েশের মায়া এত না বাড়ে যে খরচের সময় এলে মন সংকুচিত হয়ে যায়। অন্যদিকে ৩৪:৩৬ আয়াতের শ্রোতা ছিল ধন আর সন্তানের গর্বে গর্বিত লোকেরা। মাআরিফ জানায়, আশরাফ আলী থানভী তাঁর বায়ানুল কুরআনে একই পথ ধরেছেন।"
          },
          {
            "en": "Ma'arif also reports a second reading from some commentators: 34:36 speaks of provision divided among different people, and this verse of one person in different states, with more at one time and much less at another, which the word lahu suggests. On the audience, the sources part ways. Al-Muyassar and al-Qurtubi take this verse too as said to those deluded by wealth and children, while Ma'arif takes it as said to believers. Both readings stand in the commentaries, and both are kept here.",
            "bn": "মাআরিফ কিছু তাফসীরকারের আরেকটা ব্যাখ্যাও আনে। ৩৪:৩৬ আয়াতে কথা হচ্ছে ভিন্ন ভিন্ন মানুষের মধ্যে রিযক ভাগের, আর এই আয়াতে একই মানুষের ভিন্ন ভিন্ন অবস্থার। কখনো তার হাতে বেশি থাকে, কখনো অনেক কম। লাহূ শব্দটি এদিকেই ইঙ্গিত করে। শ্রোতা কারা, সে প্রশ্নে অবশ্য উৎসগুলোর পথ আলাদা। মুয়াসসার আর কুরতুবী এই আয়াতকেও ধন আর সন্তান নিয়ে ধোঁকায় পড়া লোকদের প্রতি বলা কথা ধরেন। মাআরিফ ধরে মুমিনদের প্রতি বলা কথা। দুই ব্যাখ্যাই তাফসীরে আছে, এখানেও দুটোই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Wide for One, Tight for Another",
          "bn": "কারও জন্য প্রশস্ত, কারও জন্য সংকীর্ণ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads yabsutu and yaqdiru through wisdom. He extends provision, he says, according to the wisdom He has in it: on one He spreads much wealth, on another He narrows his provision until it is very tight, and in this He has a wisdom that no one else grasps. Al-Muyassar says the same in fewer words: He widens provision for whom He wills and tightens it for whom He wills, for a wisdom He knows. Neither treats a full purse or an empty one as a verdict on its owner.",
            "bn": "ইয়াবসুতু আর ইয়াকদিরু, এই দুই ক্রিয়াকে ইবন কাসীর পড়েন হিকমতের আলোয়। তাঁর ভাষায়, আল্লাহ রিযক বাড়ান সেই হিকমত অনুযায়ী, যা এর মধ্যে তাঁর আছে। একজনকে তিনি অঢেল সম্পদ দেন, আরেকজনের রিযক এতটাই সংকুচিত করেন যে টানাটানি লেগেই থাকে। এর পেছনে তাঁর এমন হিকমত আছে, যা আর কেউ ধরতে পারে না। মুয়াসসার একই কথা বলে আরও অল্প কথায়: যার জন্য চান রিযক প্রশস্ত করেন, যার জন্য চান সংকুচিত করেন, এমন এক হিকমতে যা তিনিই জানেন। ভরা থলে বা খালি থলে, কোনোটাকেই তাঁরা মালিকের ব্যাপারে রায় হিসেবে দেখেন না।"
          },
          {
            "en": "At-Tabari says it outright. Allah widens provision for whom He wills, sometimes to honour him and sometimes not; He restricts it for whom He wills, sometimes to humble him and sometimes not, but as a trial and a test, mihnatan wa-khtibaran. That sentence is a direct reply to 34:35. The boasters read their wealth as proof they would not be punished. At-Tabari's reading says the same wealth may be a test, and the same poverty may be a test too.",
            "bn": "তাবারী কথাটা খোলাখুলিই বলেন। আল্লাহ যার জন্য চান রিযক প্রশস্ত করেন, কখনো তাকে সম্মান দিতে, কখনো সম্মানের জন্য নয়। যার জন্য চান সংকুচিত করেন, কখনো তাকে হেয় করতে, কখনো সেজন্য নয়, বরং পরীক্ষা আর যাচাই হিসেবে। এ বাক্য ৩৪:৩৫ আয়াতের সরাসরি জবাব। অহংকারীরা নিজেদের সম্পদকে দেখেছিল শাস্তি না হওয়ার প্রমাণ হিসেবে। তাবারীর ব্যাখ্যা বলে, সেই সম্পদও হতে পারে পরীক্ষা, আর অভাবও হতে পারে তেমনই এক পরীক্ষা।"
          },
          {
            "en": "Ibn Kathir then sets the verse beside 17:21: see how We have favoured some of them over others, and the Hereafter is greater in ranks. As people differ here, some destitute and some living in plenty, so they will differ there, some in the high chambers and some in the depths. He adds the hadith that Muslim records (1054) from 'Abdullah ibn 'Amr (RA), that the Messenger of Allah ﷺ said: He has succeeded who has accepted Islam, has been given enough to suffice, and whom Allah has made content with what He gave him.",
            "bn": "এরপর ইবন কাসীর আয়াতটিকে রাখেন ১৭:২১ আয়াতের পাশে: দেখো, আমি কীভাবে তাদের কাউকে কারও উপর মর্যাদা দিয়েছি, আর আখিরাত তো মর্যাদায় আরও বড়। দুনিয়ায় যেমন মানুষে মানুষে ফারাক, কেউ নিঃস্ব, কেউ প্রাচুর্যে, আখিরাতেও তেমনি ফারাক হবে। কেউ থাকবে সুউচ্চ প্রাসাদে, কেউ অতল গভীরে। তিনি যোগ করেন সেই হাদীস, যা মুসলিম (১০৫৪) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেছেন। রাসূলুল্লাহ ﷺ বলেছেন: সে সফল হয়েছে, যে ইসলাম গ্রহণ করেছে, যাকে প্রয়োজন মেটানোর মতো রিযক দেওয়া হয়েছে, আর আল্লাহ তাকে যা দিয়েছেন তাতে তাকে তুষ্ট করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Here, There, or Both",
          "bn": "দুনিয়ায়, আখিরাতে, না দুটোতেই"
        },
        "p": [
          {
            "en": "Fa-huwa yukhlifuh: He will replace it. Al-Qurtubi notes an implied phrase, He will replace it for you, since Arabic says akhlafa lahu and akhlafa 'alayhi for giving someone a khalaf, a substitute. The question is where it comes. Ibn Kathir answers: in this world by a substitute, and in the Hereafter by recompense and reward. Al-Muyassar gives the same pair, a substitute here and reward there. On their reading the promise has two parts, one for each life.",
            "bn": "ফাহুয়া ইউখলিফুহূ: তিনি তার বদলা দেবেন। কুরতুবী এখানে একটা উহ্য অংশ দেখান: তিনি তোমাদের জন্য তার বদলা দেবেন। কারণ আরবিতে কাউকে কোনো কিছুর খালাফ, অর্থাৎ বিকল্প দেওয়া বোঝাতে আখলাফা লাহূ আর আখলাফা আলাইহি দুটোই বলা হয়। প্রশ্ন হলো, বদলা আসবে কোথায়। ইবন কাসীরের উত্তর: দুনিয়ায় বিকল্প দিয়ে, আর আখিরাতে প্রতিদান ও সওয়াব দিয়ে। মুয়াসসারও একই জোড়া দেয়, দুনিয়ায় বিকল্প, আখিরাতে সওয়াব। তাঁদের পাঠে ওয়াদাটার দুটো অংশ, দুই জীবনের জন্য একটা করে।"
          },
          {
            "en": "Al-Qurtubi frames it differently: the substitute comes either in this world or in the Hereafter. Sometimes there is no replacement here, he says, and then it is like supplication, which is answered, or expiates, or is stored up, and the storing is like reward. Al-Baghawi reports al-Kalbi in the same spirit: He either hastens it in this world or stores it for the giver in the Hereafter. Ma'arif al-Qur'an allows all three: sometimes here, sometimes there, sometimes both. Al-Baghawi adds that whatever replacement there is, it is from Him.",
            "bn": "কুরতুবী বিষয়টা একটু অন্যভাবে বলেন: বদলা আসে হয় দুনিয়ায়, নয় আখিরাতে। তাঁর মতে কখনো দুনিয়ায় কোনো বদলা আসে না। তখন এটা দোয়ার মতো, যা হয় কবুল হয়, নয় গুনাহ মুছে দেয়, নয় জমা থাকে। আর এখানে জমা থাকাটাই সওয়াবের মতো। বাগাভী কালবী থেকে একই সুরের কথা আনেন: হয় তিনি দুনিয়াতেই তা তাড়াতাড়ি দিয়ে দেন, নয় আখিরাতের জন্য দাতার নামে জমা রাখেন। মাআরিফুল কুরআন তিনটিই মানে: কখনো দুনিয়ায়, কখনো আখিরাতে, কখনো দুটোতেই। বাগাভী আরও বলেন, যে বদলাই আসুক, তা তাঁর কাছ থেকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Angels Each Morning",
          "bn": "ফেরেশতাদের ভোরের দোয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches a hadith from Sahih Muslim, and al-Baghawi brings it with his own chain through al-Bukhari. In Muslim's wording (1010), from Abu Hurayrah (RA), the Messenger of Allah ﷺ said: \"There is never a day wherein servants (of God) get up at morn, but are not visited by two angels. One of them says: O Allah, give him more who spends (for the sake of Allah), and the other says: O Allah, bring destruction to one who withholds.\" Al-Bukhari records it too (1442). In the Arabic the first angel asks for a khalaf, the word al-Qurtubi uses to gloss yukhlifuh.",
            "bn": "কুরতুবী এখানে সহীহ মুসলিমের একটি হাদীস জুড়ে দেন, আর বাগাভী একই হাদীস আনেন বুখারী হয়ে নিজের সনদে। মুসলিমের ভাষায় (১০১০), আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: \"এমন কোনো দিন নেই, যেদিন বান্দারা ভোরে ওঠে আর দুজন ফেরেশতা নেমে আসেন না। তাঁদের একজন বলেন, হে আল্লাহ, দানকারীকে বদলা দিন। অন্যজন বলেন, হে আল্লাহ, যে আটকে রাখে তাকে ধ্বংস দিন।\" (আমাদের অনুবাদ) বুখারীও (১৪৪২) হাদীসটি বর্ণনা করেছেন। ফেরেশতা যে খালাফ চান, ইউখলিফুহূর ব্যাখ্যায় কুরতুবী সেই শব্দটিই ব্যবহার করেন।"
          },
          {
            "en": "Al-Qurtubi places a second report from Muslim beside it. Muslim records it (993): \"Abu Huraira reported Allah's Messenger (ﷺ) as saying that Allah, the Most Blessed and High, said: O son of Adam, spend. I will spend on you. The right hand of Allah is full and overflowing and in nothing would diminish it, by overspending day and night.\" Al-Qurtubi calls both an indication of replacement in this world, in kind, when the spending is in obedience to Allah. Ibn Kathir and Ma'arif al-Qur'an cite the same pair.",
            "bn": "কুরতুবী এর পাশে মুসলিম থেকে আরেকটি বর্ণনা রাখেন। মুসলিমের ভাষায় (৯৯৩), আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"বরকতময় ও মহান আল্লাহ বলেছেন, হে আদম সন্তান, খরচ করো, আমি তোমার জন্য খরচ করব।\" তিনি আরও বলেছেন: \"আল্লাহর ডান হাত পরিপূর্ণ, অবিরাম দিয়ে চলেছে। রাত-দিন কোনো কিছুই তা কমায় না।\" (আমাদের অনুবাদ) কুরতুবীর মতে দুটো হাদীসই দুনিয়াতে খরচের সমপরিমাণ বদলার ইঙ্গিত, যদি খরচটা হয় আল্লাহর আনুগত্যে। ইবন কাসীর আর মাআরিফুল কুরআনও এই দুটো হাদীস উল্লেখ করেছে।"
          },
          {
            "en": "Al-Baghawi adds a third, with his own chain, which Muslim also records (2588) from Abu Hurayrah (RA); the reflection on 42:40 quotes it whole. In brief, giving charity does not make wealth less, pardoning others brings a person honour from Allah, and whoever is humble for His sake is raised by Him. All three reports stand in Muslim's Sahih, the collection he made of narrations he judged sound. None of them names an amount or a date for the replacement.",
            "bn": "বাগাভী নিজের সনদে তৃতীয় আরেকটি হাদীস আনেন, যা মুসলিমও (২৫৮৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। ৪২:৪০ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। সংক্ষেপে, দান করলে সম্পদ কমে যায় না, অন্যকে ক্ষমা করলে আল্লাহর কাছ থেকে সম্মান মেলে, আর যে তাঁর জন্য বিনয়ী হয়, তিনি তাকে উঁচুতে তোলেন। তিনটি বর্ণনাই মুসলিমের সহীহ গ্রন্থে আছে, যে গ্রন্থ তিনি সাজিয়েছেন নিজের বিচারে বিশুদ্ধ বর্ণনা দিয়ে। এগুলোর কোনোটিই কোনো পরিমাণ বা সময় বেঁধে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Spending the Promise Covers",
          "bn": "কোন খরচে এই ওয়াদা"
        },
        "p": [
          {
            "en": "The commentators do not attach the promise to every outlay. At-Tabari reads it as whatever you spend in obedience to Allah. Ibn Kathir says: in what He has commanded you and permitted you. As-Sa'di makes it concrete, obligatory or recommended spending on a relative, a neighbour, the poor, an orphan or others, and warns against a thought: do not imagine that spending diminishes provision. At-Tabari and al-Baghawi both report Sa'id ibn Jubayr's limit: what is spent without extravagance and without stinginess.",
            "bn": "তাফসীরকারেরা এই ওয়াদাকে প্রতিটি খরচের সঙ্গে জোড়েন না। তাবারীর পাঠে এর অর্থ, আল্লাহর আনুগত্যে তোমরা যা খরচ করো। ইবন কাসীর বলেন, যা তিনি তোমাদের আদেশ করেছেন আর যা তোমাদের জন্য বৈধ করেছেন, তাতে খরচ। সা'দী আরও নির্দিষ্ট করে বলেন: ফরজ বা মুস্তাহাব খরচ, আত্মীয়, প্রতিবেশী, মিসকীন, এতিম বা অন্য কারও জন্য। সঙ্গে একটা ধারণা থেকেও সাবধান করেন: ভেবো না যে খরচ করলে রিযক কমে যায়। তাবারী আর বাগাভী দুজনেই সাঈদ ইবন জুবাইরের শর্তটি আনেন: যা অপচয় ছাড়া আর কৃপণতা ছাড়া খরচ করা হয়।"
          },
          {
            "en": "Al-Qurtubi discusses a narration he relates from ad-Daraqutni, through Jabir, which excepts spending on building or in sin; he notes only that Ibn Ma'in declared one narrator reliable, so it is not quoted here as a hadith. His own conclusion is measured. Spending in sin, he says, is by agreement neither rewarded nor replaced. As for building, what is needed to shelter a person and keep him safe is replaced and rewarded. Ma'arif al-Qur'an draws the same line: spending outside the Shari'ah carries no promise of return.",
            "bn": "কুরতুবী একটি বর্ণনা নিয়ে আলোচনা করেন, যা তিনি দারাকুতনী থেকে জাবির (রাঃ)-এর সূত্রে আনেন। তাতে দালানকোঠা আর গুনাহের কাজে খরচকে ওয়াদার বাইরে রাখা হয়েছে। এর সনদ নিয়ে তিনি শুধু এটুকু বলেন যে ইবন মাঈন এক বর্ণনাকারীকে নির্ভরযোগ্য বলেছেন। তাই এখানে এটিকে হাদীস হিসেবে উদ্ধৃত করা হলো না। কুরতুবীর নিজের সিদ্ধান্ত মাপা। গুনাহের কাজে খরচের কোনো সওয়াব বা বদলা নেই, এতে কোনো মতভেদ নেই। আর ঘরবাড়ির মধ্যে যা মানুষকে আশ্রয় দেয় ও নিরাপদ রাখে, তার বদলা আর সওয়াব দুটোই আছে। মাআরিফুল কুরআনও একই সীমা টানে: শরীয়তের বাইরের খরচে বদলার কোনো ওয়াদা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Word of Caution",
          "bn": "মুজাহিদের সাবধানবাণী"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Baghawi both record a caution from Mujahid: let none of you misread this verse, whatever you spend of anything, He will replace it. If one of you has what keeps him going, let him be moderate with it, for provision is apportioned. Al-Baghawi's version gives the danger he had in mind: perhaps a man's provision is small, and he spends as though his provision had been widened. The promise does not cancel the measure the verse began with.",
            "bn": "ইবন কাসীর আর বাগাভী দুজনেই মুজাহিদের একটি সাবধানবাণী উল্লেখ করেন: তোমাদের কেউ যেন এই আয়াতের ভুল ব্যাখ্যা না করে, তোমরা যা কিছুই খরচ করো, তিনি তার বদলা দেবেন। তোমাদের কারও কাছে যদি চলার মতো কিছু থাকে, সে যেন তাতে মিতব্যয়ী হয়, কারণ রিযক তো বণ্টন করা। বাগাভীর বর্ণনায় তিনি কোন বিপদের কথা ভাবছিলেন, তাও আছে: হয়তো কারও রিযক অল্প, অথচ সে খরচ করছে এমনভাবে, যেন তার রিযক প্রশস্ত। ওয়াদাটা তাই আয়াতের শুরুর মাপজোককে বাতিল করে না।"
          },
          {
            "en": "Ibn Kathir also cites a report from Hudhayfa in which the Prophet ﷺ is said to warn of a harsh time when the well-off will clutch what they hold for fear of spending, and then to recite this verse. Ibn Kathir himself calls it gharib from this route, with weakness in its chain, so it is not relied on here. The sound reports already carry the point: the angels pray against withholding, and Mujahid warns against reckless reading.",
            "bn": "ইবন কাসীর হুযাইফা (রাঃ) থেকে একটি বর্ণনাও আনেন। তাতে বলা হয়, নবী ﷺ এক কঠিন সময়ের কথা বলে সতর্ক করেছিলেন, যখন সচ্ছল লোকেরা খরচের ভয়ে হাতের জিনিস কামড়ে ধরে রাখবে, তারপর এই আয়াত তিলাওয়াত করেছিলেন। ইবন কাসীর নিজেই বলেন, এই সূত্রে বর্ণনাটি গরীব, আর এর সনদে দুর্বলতা আছে। তাই এখানে এর উপর ভর করা হলো না। বিশুদ্ধ বর্ণনাগুলোই কথাটা পৌঁছে দেয়: ফেরেশতারা দোয়া করেন আটকে রাখার বিরুদ্ধে, আর মুজাহিদ সাবধান করেন বেপরোয়া ব্যাখ্যার বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "None Provides as He Does",
          "bn": "তাঁর মতো রিযক কেউ দেয় না"
        },
        "p": [
          {
            "en": "Wa huwa khayru-r-raziqin: and He is the best of providers. The superlative implies that others are called providers too, and the commentators explain in what sense. At-Tabari says He is the best of those of whom it is said that they provide, since the word is used of others below Him: so-and-so provides for his family and dependants. Al-Qurtubi gives a similar case, a man providing for his household and a ruler for his troops, and al-Baghawi glosses it as the best of those who give and provide.",
            "bn": "ওয়া হুয়া খাইরুর রাযিকীন: আর তিনিই সর্বশ্রেষ্ঠ রিযকদাতা। শ্রেষ্ঠত্বের এই রূপ বুঝিয়ে দেয় যে অন্যদেরও রিযকদাতা বলা হয়। কোন অর্থে, তাফসীরকারেরা তা খুলে বলেন। তাবারী বলেন, যাদের সম্পর্কে বলা হয় যে তারা রিযক দেয়, তিনি তাদের সবার সেরা। কারণ শব্দটা তাঁর নিচের লোকদের বেলাতেও বলা হয়, যেমন: অমুক তার পরিবার-পরিজনের রিযক জোগায়। কুরতুবীও এমন উদাহরণ দেন: মানুষ তার পরিবারের রিযক জোগায়, শাসক তার সৈন্যদের। আর বাগাভী এর অর্থ করেন, যারা দেয় ও রিযক জোগায়, তিনি তাদের সেরা।"
          },
          {
            "en": "Al-Qurtubi then draws the difference. A created provider gives from wealth he holds, and then it runs out; Allah provides from treasuries that neither perish nor end. And whoever brings a thing out of nonexistence into being is the Provider in reality, as Allah says in 51:58: Allah is the Provider, the Possessor of strength, the Firm. On his reading the comparison lends the word to people while keeping its full meaning for Allah alone.",
            "bn": "এরপর কুরতুবী পার্থক্যটা দেখান। সৃষ্ট রিযকদাতা দেয় নিজের মালিকানার সম্পদ থেকে, তারপর একসময় তা ফুরিয়ে যায়। আল্লাহ রিযক দেন এমন ভান্ডার থেকে, যা কখনো শেষ হয় না, যার কোনো সীমা নেই। আর যিনি কোনো কিছুকে অস্তিত্বহীনতা থেকে অস্তিত্বে আনেন, প্রকৃত রিযকদাতা তো তিনিই। যেমন ৫১:৫৮ আয়াতে আল্লাহ বলেন: আল্লাহই রিযকদাতা, প্রবল শক্তির অধিকারী, সুদৃঢ়। কুরতুবীর পাঠে এই তুলনা মানুষকে শব্দটা ধার দেয়, কিন্তু এর পূর্ণ অর্থ রেখে দেয় কেবল আল্লাহর জন্য।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di close on the same instruction: so seek provision from Him, al-Muyassar adds alone, and strive in the means He has commanded you. Both halves belong together. The promise does not make spending reckless, and the means do not make seeking a living faithless. The verse leaves the reader a small, honest test: notice what you actually hold back, and why, and set that fear beside the Lord who widens, narrows and replaces.",
            "bn": "মুয়াসসার আর সা'দী একই নির্দেশে শেষ করেন: তাই তাঁর কাছেই রিযক চাও, মুয়াসসার যোগ করে কেবল তাঁর কাছে, আর তিনি যেসব উপায় অবলম্বনের আদেশ দিয়েছেন, তাতে চেষ্টা করো। দুটো কথা একসঙ্গেই চলে। ওয়াদা খরচকে বেপরোয়া বানায় না, আবার উপায় অবলম্বন রিযকের খোঁজকে ঈমানহীন করে না। আয়াতটি পাঠকের হাতে একটা ছোট, সৎ পরীক্ষা রেখে যায়। আপনি আসলে কী আটকে রাখছেন, কেন রাখছেন, তা খেয়াল করুন। তারপর সেই ভয়টাকে রাখুন সেই রবের পাশে, যিনি রিযক প্রশস্ত করেন, সংকুচিত করেন, আর বদলা দেন।"
          }
        ]
      }
    ]
  },
  "34:42-43": {
    "sections": [
      {
        "h": {
          "en": "Out of the Angels' Answer",
          "bn": "ফেরেশতাদের জবাবের পরেই"
        },
        "p": [
          {
            "en": "These two verses hold one scene and the reason for it. In 34:40 Allah gathers them all and asks the angels whether these people used to worship them. In 34:41 the angels answer: glory be to You, You are our protector, not they; rather, they worshipped the jinn. Ibn Kathir, treating 34:40 to 34:42 together, takes the jinn here to be the devils, since it was they who made the worship of idols attractive and led people astray. Then 34:42 opens with fa, so: what follows grows out of that disowning.",
            "bn": "এই দুটি আয়াতে আছে একটি দৃশ্য আর সেই দৃশ্যের কারণ। ৩৪:৪০ আয়াতে আল্লাহ সবাইকে একত্র করেন এবং ফেরেশতাদের জিজ্ঞেস করেন, এরা কি তোমাদের পূজা করত? ৩৪:৪১ আয়াতে ফেরেশতারা জবাব দেন: আপনি পবিত্র, আপনিই আমাদের অভিভাবক, ওরা নয়; বরং ওরা জিনদের পূজা করত। ৩৪:৪০ থেকে ৩৪:৪২ পর্যন্ত একসঙ্গে আলোচনায় ইবন কাসীর এখানে জিন বলতে শয়তানদের বোঝেন। কারণ মূর্তিপূজাকে তারাই মানুষের চোখে সুন্দর করে দেখিয়েছিল, তারাই পথভ্রষ্ট করেছিল। এরপর ৩৪:৪২ শুরু হয় 'ফা' দিয়ে, অর্থাৎ 'সুতরাং'। পরের কথাগুলো ওই অস্বীকৃতি থেকেই জন্ম নেয়।"
          },
          {
            "en": "As-Sa'di states the link outright. Once the angels had declared themselves free of those who worshipped them, he says, Allah turned and addressed them: today none of you holds benefit or harm for another. Al-Baghawi likewise opens the verse with the words then Allah says. The order is worth noticing. Ibn Kathir describes the questioning as a rebuke of the idolaters before all of creation. The worshippers have just heard those they called on refuse them in public, and only then are they told what that refusal means for them.",
            "bn": "সা'দী সংযোগটা সরাসরি বলে দেন। ফেরেশতারা যখন তাদের পূজারিদের থেকে নিজেদের সম্পর্কহীন ঘোষণা করলেন, তখন আল্লাহ তাদের সম্বোধন করে বললেন: আজ তোমাদের কেউ কারও জন্য উপকার বা ক্ষতির মালিক নয়। বাগাভীও আয়াতটি শুরু করেন এই কথা দিয়ে: তারপর আল্লাহ বলবেন। ক্রমটা খেয়াল করার মতো। ইবন কাসীরের ভাষায় এই জিজ্ঞাসাবাদ গোটা সৃষ্টির সামনে মুশরিকদের তিরস্কার। যাদের তারা ডাকত, তাদের মুখেই প্রকাশ্যে প্রত্যাখ্যান শুনল পূজারিরা। তার পরেই তাদের জানানো হলো, এই প্রত্যাখ্যানের অর্থ তাদের জন্য কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Which Side",
          "bn": "কথাটা কোন পক্ষকে"
        },
        "p": [
          {
            "en": "Who is the you in none of you? The commentators read it two ways. At-Tabari takes the words as spoken to the angels: today, you angels, none of you holds for those who worshipped you in the world any benefit by which they could profit you. He reads the harm in both directions too, harm they might bring on you or you on them. On his reading the sentence closes every account between the worshipped and their worshippers, whichever way it might have run.",
            "bn": "'তোমাদের কেউ' বলতে কারা? তাফসীরকারেরা কথাটা দুইভাবে পড়েন। তাবারীর মতে কথাটা ফেরেশতাদের উদ্দেশে বলা: আজ হে ফেরেশতারা, দুনিয়ায় যারা তোমাদের পূজা করত, তাদের জন্য তোমাদের কেউ এমন কোনো উপকারের মালিক নয়, যা দিয়ে তারা তোমাদের উপকার করতে পারে। ক্ষতির কথাও তিনি দুই দিক থেকে পড়েন: তারা তোমাদের ক্ষতি করবে, কিংবা তোমরা তাদের। তাঁর পাঠে বাক্যটি পূজিত আর পূজারির মধ্যকার সব হিসাব বন্ধ করে দেয়, তা যে দিক থেকেই চলত।"
          },
          {
            "en": "Ibn Kathir hears the words as addressed to the idolaters. No benefit will reach you today, he explains, from the rivals and idols whose help you hoped for, whose worship you had stored up for your hardships and your distress; today they hold neither benefit nor harm for you. Al-Muyassar puts it as a plain rule: on the Day of Gathering the worshipped hold no benefit or harm for those who worshipped them. Al-Jalalayn reads it the same way, and Tanwir al-Miqbas names the parties as the angels and the jinn, in relation to the Banu Malih.",
            "bn": "ইবন কাসীর কথাটাকে শোনেন মুশরিকদের উদ্দেশে বলা হিসেবে। তাঁর ব্যাখ্যা: যেসব শরিক আর মূর্তির কাছে তোমরা উপকারের আশা করতে, বিপদ আর দুঃসময়ের জন্য যাদের পূজা জমিয়ে রেখেছিলে, আজ তাদের কাছ থেকে তোমাদের কোনো উপকার আসবে না; আজ তারা তোমাদের উপকার বা ক্ষতি কোনোটারই মালিক নয়। মুয়াসসার কথাটা সোজা নিয়মের মতো বলে: হাশরের দিন পূজিতরা পূজারিদের জন্য কোনো উপকার বা ক্ষতির মালিক নয়। জালালাইনও একইভাবে পড়ে। আর তানবীরুল মিকবাস দুই পক্ষের নাম দেয়: ফেরেশতা ও জিন, বনু মালীহের ক্ষেত্রে।"
          },
          {
            "en": "Al-Qurtubi records a third angle under the words it is said: that the angels cannot ward off harm from those who worshipped them, a noun having been left unspoken in the Arabic. The difference between at-Tabari and Ibn Kathir is real, and both readings are kept here without choosing. Yet they meet in the result. Whether the sentence faces the angels or the idolaters, the line between them is cut, and nothing passes across it in either direction.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে তৃতীয় একটি দিক উল্লেখ করেন: ফেরেশতারা তাদের পূজারিদের উপর থেকে ক্ষতি সরাতে পারবেন না। আরবি বাক্যে একটি শব্দ উহ্য রাখা হয়েছে, এ পাঠ সেই ভিত্তিতে। তাবারী আর ইবন কাসীরের পার্থক্যটা সত্যিকারের। এখানে দুটো পাঠই রাখা হলো, কোনোটাকে বেছে না নিয়ে। তবে ফলাফলে দুটো এক জায়গায় মেলে। বাক্যটি ফেরেশতাদের দিকে হোক বা মুশরিকদের দিকে, দুই পক্ষের মাঝের সুতো কেটে গেছে। কোনো দিক থেকেই আর কিছু পার হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Intercession Gone, Threat Gone",
          "bn": "সুপারিশও নেই, ভয়ও নেই"
        },
        "p": [
          {
            "en": "What benefit and what harm are meant? Al-Qurtubi glosses the benefit as intercession and rescue, and the harm as punishment and destruction. Al-Baghawi says the same in fewer words: no benefit by intercession, no harm by punishment. Then he names the point: he means that they are powerless, with neither benefit nor harm in their hands. Al-Jalalayn has benefit through intercession and hurt through chastisement, and Tanwir al-Miqbas speaks of no intercession and no turning the torment away.",
            "bn": "কোন উপকার আর কোন ক্ষতির কথা বলা হচ্ছে? কুরতুবী উপকারের ব্যাখ্যা দেন সুপারিশ ও মুক্তি দিয়ে, আর ক্ষতির ব্যাখ্যা দেন শাস্তি ও ধ্বংস দিয়ে। বাগাভী একই কথা বলেন আরও কম শব্দে: সুপারিশ দিয়ে কোনো উপকার নয়, শাস্তি দিয়ে কোনো ক্ষতিও নয়। তারপর আসল কথাটা বলে দেন: উদ্দেশ্য এটাই যে তারা অক্ষম, উপকার বা ক্ষতি কিছুই তাদের হাতে নেই। জালালাইনে আছে সুপারিশের মাধ্যমে উপকার আর শাস্তির মাধ্যমে ক্ষতি। তানবীরুল মিকবাস বলে, কোনো সুপারিশ নেই, আযাব ঠেকানোও নেই।"
          },
          {
            "en": "As-Sa'di reads the line as a severing: the ties between you are cut, and you are cut off from one another. It is worth pausing on why harm is named beside benefit. People can tie more than hope to something other than Allah; they can tie fear to it as well, and keep both alive for years. Here both are emptied in one sentence. What was hoped from no longer helps, and what was dreaded no longer threatens. Only one judgement is left standing.",
            "bn": "সা'দী লাইনটিকে পড়েন বিচ্ছেদ হিসেবে: তোমাদের মাঝের সব বন্ধন ছিন্ন হয়েছে, তোমরা একে অপর থেকে বিচ্ছিন্ন হয়ে গেছ। উপকারের পাশে ক্ষতির কথাও কেন এল, একটু থেমে ভাবার মতো। আল্লাহ ছাড়া অন্য কিছুর সঙ্গে মানুষ শুধু আশা বাঁধে না, ভয়ও বাঁধে। বছরের পর বছর দুটোকেই সে জিইয়ে রাখে। এখানে একটি বাক্যেই দুটো খালি হয়ে যায়। যার কাছে আশা ছিল, সে আর সাহায্য করে না। যাকে ভয় পাওয়া হতো, সে আর ভয় দেখাতে পারে না। দাঁড়িয়ে থাকে কেবল একটি বিচার।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Set Out of Place",
          "bn": "ইবাদত ভুল ঠিকানায়"
        },
        "p": [
          {
            "en": "Then: and We will say to those who did wrong. At-Tabari defines the wrong precisely. They are those who worshipped other than Allah, and so put worship somewhere other than its place, giving it to someone to whom it should never belong. The wrong, on his account, is a misplacing. Ibn Kathir names them in a phrase: they are the idolaters. Tanwir al-Miqbas has those who ascribed partners to Allah, and al-Jalalayn has those who disbelieved.",
            "bn": "তারপর: আর যারা যুলম করেছে তাদের আমি বলব। তাবারী যুলমের সংজ্ঞা দেন নিখুঁতভাবে। এরা তারা, যারা আল্লাহ ছাড়া অন্যের ইবাদত করেছে। ফলে ইবাদতকে তারা তার আসল জায়গা থেকে সরিয়ে অন্য জায়গায় রেখেছে, দিয়েছে এমন কাউকে, যার তা পাওয়ার কোনো হক নেই। তাঁর ব্যাখ্যায় যুলম মানে জিনিসকে ভুল জায়গায় রাখা। ইবন কাসীর এক কথায় তাদের পরিচয় দেন: এরা মুশরিক। তানবীরুল মিকবাসে আছে, যারা আল্লাহর সঙ্গে শরিক করেছে। জালালাইনে আছে, যারা কুফরি করেছে।"
          },
          {
            "en": "Two others draw the circle a little wider. As-Sa'di says they did wrong by disbelief and by sins, and al-Muyassar says they wronged themselves by associating partners with Allah and by sins. Neither drops the first meaning: as-Sa'di names disbelief first, and al-Muyassar names shirk first. The difference is of breadth, and it is worth holding gently. The verse's context is the worship of others beside Allah, and that is where all of them begin.",
            "bn": "দুজন বৃত্তটা আরেকটু বড় করে আঁকেন। সা'দী বলেন, তারা যুলম করেছে কুফরি আর গুনাহ দিয়ে। মুয়াসসার বলে, শিরক আর গুনাহ দিয়ে তারা নিজেদের উপর যুলম করেছে। কেউই প্রথম অর্থটা বাদ দেননি। সা'দী প্রথমে বলেন কুফরির কথা, মুয়াসসার প্রথমে বলে শিরকের কথা। পার্থক্যটা পরিধির, আর সেটা আলতো করে ধরে রাখাই ভালো। আয়াতের প্রসঙ্গ আল্লাহর পাশে অন্যের ইবাদত, আর সবার ব্যাখ্যা শুরু হয় সেখান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasting What Was Denied",
          "bn": "অস্বীকারের স্বাদ"
        },
        "p": [
          {
            "en": "The command follows: taste the punishment of the Fire which you used to deny. Who says it? The verse says We will say, and al-Qurtubi allows two readings: it may be Allah who says taste to them, or the angels. Ibn Kathir gives the tone. It is said to them, he writes, as reproach and rebuke. At-Tabari fills in the timeline: the Fire you used to deny in the world, and now you have come to it.",
            "bn": "এরপর আদেশ: যে আগুনকে তোমরা মিথ্যা বলতে, তার শাস্তির স্বাদ নাও। কথাটা কে বলবেন? আয়াতে আছে 'আমি বলব'। কুরতুবী দুটি সম্ভাবনা রাখেন: 'স্বাদ নাও' কথাটা আল্লাহ নিজে বলতে পারেন, ফেরেশতারাও বলতে পারেন। ইবন কাসীর জানান কথাটার সুর কেমন। তাঁর ভাষায়, এটা তাদের বলা হবে ভর্ৎসনা আর তিরস্কার হিসেবে। তাবারী সময়ের ধারাটা পূর্ণ করেন: দুনিয়ায় যে আগুনকে তোমরা মিথ্যা বলতে, এখন তোমরা তার কাছে এসে পৌঁছেছ।"
          },
          {
            "en": "As-Sa'di places the words after they have been brought into the Fire. Today, he paraphrases, you have seen it with your own eyes and entered it, as recompense for your denial, and as punishment for what that denial produced in you: you never fled from what leads to it. His point reaches past the Day. Denying the Fire did not stay a mistaken opinion. It removed the reason to run, and so the denier walked toward the very thing he denied.",
            "bn": "সা'দী কথাগুলোর সময় ধরেন তাদের আগুনে ঢোকানোর পরে। তাঁর ভাষ্যে: আজ তোমরা নিজের চোখে তা দেখলে, তাতে ঢুকলে। এটা তোমাদের অস্বীকারের প্রতিদান। আর সেই অস্বীকার তোমাদের ভেতরে যা জন্ম দিয়েছিল, এটা তারও শাস্তি: যে পথ আগুনের দিকে নেয়, তা থেকে তোমরা কখনো পালাওনি। তাঁর কথা কিয়ামতের দিন ছাড়িয়েও যায়। আগুনকে অস্বীকার করা শুধু একটা ভুল মত হয়ে থাকেনি। এতে পালানোর কারণটাই মুছে গিয়েছিল। ফলে যা সে অস্বীকার করত, ঠিক সেদিকেই সে হেঁটে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Fresh From His Lips",
          "bn": "তাঁর মুখ থেকে সদ্য শোনা"
        },
        "p": [
          {
            "en": "Verse 43 turns from that Day back to the world, and gives the cause. Ibn Kathir opens it this way: Allah tells of the disbelievers that they deserve punishment from Him, because when His clear verses were recited to them they heard them fresh and tender, ghadda tariyya, from the tongue of His Messenger ﷺ. Al-Jalalayn also has the verses recited by the tongue of the Prophet ﷺ. Nothing reached them second-hand. They heard the Qur'an from the very man it came down upon.",
            "bn": "৪৩ নম্বর আয়াত সেই দিন থেকে ফিরে আসে দুনিয়ায়, আর কারণটা জানায়। ইবন কাসীর এভাবে শুরু করেন: আল্লাহ কাফিরদের সম্পর্কে জানাচ্ছেন যে তারা তাঁর শাস্তির উপযুক্ত। কারণ তাঁর স্পষ্ট আয়াত যখন তাদের সামনে পড়া হতো, তারা তা শুনত তাঁর রাসূল ﷺ-এর মুখ থেকে, একেবারে সদ্য আর তাজা অবস্থায়। জালালাইনেও আছে, আয়াতগুলো পড়া হতো নবী ﷺ-এর মুখে। তাদের কাছে কিছুই অন্যের মুখ ঘুরে পৌঁছায়নি। যাঁর উপর কুরআন নাযিল হয়েছিল, তাঁর মুখ থেকেই তারা তা শুনেছিল।"
          },
          {
            "en": "What made the verses bayyinat, clear? At-Tabari says they were plain in showing that they are truth from Allah. Tanwir al-Miqbas adds that they set out the lawful and the unlawful. As-Sa'di dwells longest. These are Allah's clear verses, His evident proofs and decisive arguments, pointing to every good and forbidding every evil. They were the greatest blessing that ever came to these people, a favour that called for faith, assent and surrender. And they met it, he says, with the opposite of what it deserved.",
            "bn": "আয়াতগুলোকে স্পষ্ট বলা হলো কেন? তাবারী বলেন, এগুলো যে আল্লাহর পক্ষ থেকে আসা সত্য, তা এগুলোতেই পরিষ্কার। তানবীরুল মিকবাস যোগ করে, এগুলো হালাল ও হারাম খুলে বলে। সবচেয়ে বেশি সময় দেন সা'দী। তাঁর ভাষায়, এগুলো আল্লাহর স্পষ্ট আয়াত, তাঁর প্রকাশ্য দলিল আর অকাট্য প্রমাণ। সব কল্যাণের দিকে পথ দেখায়, সব মন্দ থেকে নিষেধ করে। তাদের কাছে আসা সবচেয়ে বড় নিয়ামত ছিল এটাই। এমন অনুগ্রহের জবাব হওয়ার কথা ছিল ঈমান, সত্য বলে মেনে নেওয়া আর আত্মসমর্পণ। অথচ তারা এর জবাব দিল, তাঁর কথায়, ঠিক উল্টোটা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fathers Made Into Proof",
          "bn": "বাপদাদাই যখন দলিল"
        },
        "p": [
          {
            "en": "The first reply aims at the man, not the message. Al-Baghawi and al-Qurtubi both say that this means Muhammad ﷺ. At-Tabari voices it as an appeal to the crowd: do not follow Muhammad, for he is only a man who wants to turn you from the idols your fathers worshipped and to change your religion and theirs. Al-Qurtubi reads your fathers as your forebears and the gods they served. Ibn Kathir names the assumption underneath: they held that their fathers' religion was the truth and that what the Messenger brought was falsehood.",
            "bn": "প্রথম জবাবের লক্ষ্য বার্তা নয়, মানুষটি। বাগাভী ও কুরতুবী দুজনেই বলেন, 'এ' বলতে মুহাম্মদ ﷺ। তাবারী জবাবটা পেশ করেন জনতার প্রতি আবেদনের সুরে: মুহাম্মদকে অনুসরণ কোরো না। সে তো এমন এক লোক, যে তোমাদের বাপদাদার পূজিত মূর্তিগুলো থেকে তোমাদের ফেরাতে চায়, তোমাদের আর তোমাদের বাপদাদার ধর্ম পাল্টে দিতে চায়। কুরতুবী 'বাপদাদা' বলতে বোঝেন পূর্বপুরুষদের আর তারা যেসব উপাস্যের পূজা করত তাদের। নিচে চাপা পড়া ধারণাটা ইবন কাসীর খুলে দেন: তারা মনে করত বাপদাদার ধর্মই সত্য, আর রাসূল যা এনেছেন তা বাতিল।"
          },
          {
            "en": "As-Sa'di hears the charge as a confession of motive. This is his aim, they were saying, when he commands you to devote yourselves to Allah alone: that you abandon the customs of the fathers you revere and walk behind. So they turned the truth away with the sayings of people who had gone astray, he says, and brought neither a proof nor even a doubt worth the name. He then widens it: every truth that is turned away is, in the end, turned away only with such sayings, and these men are the pattern for every rejecter until the Day of Resurrection.",
            "bn": "সা'দী অভিযোগটিকে শোনেন উদ্দেশ্যের স্বীকারোক্তি হিসেবে। তারা আসলে বলছিল: সে যখন তোমাদের একমাত্র আল্লাহর জন্য ইবাদতকে খাঁটি করতে বলে, তখন তার উদ্দেশ্য এটাই যে তোমরা বাপদাদার রীতি ছেড়ে দাও, যাদের তোমরা সম্মান করো, যাদের পেছনে পেছনে চলো। সা'দী বলেন, এভাবে তারা পথহারা লোকদের কথা দিয়ে সত্যকে ফিরিয়ে দিল। কোনো দলিল আনল না, এমনকি কোনো সংশয়ও না। তারপর তিনি কথাটা বিস্তৃত করেন: যে সত্যকেই ফিরিয়ে দেওয়া হয়, শেষ পর্যন্ত তা ফেরানো হয় এমন কথা দিয়েই। কিয়ামত পর্যন্ত সত্য প্রত্যাখ্যানকারী প্রত্যেকের জন্য এরাই নমুনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lie, Then Magic",
          "bn": "প্রথমে মিথ্যা, তারপর জাদু"
        },
        "p": [
          {
            "en": "As-Sa'di marks the turn to the second reply. Having argued from what their fathers did, he says, they then attacked the truth itself: this is nothing but a lie that this man has fabricated. At-Tabari glosses ifk as a lie and muftara as made up and conjured by guesswork. Ibn Kathir, al-Qurtubi and al-Baghawi agree that this second this means the Qur'an. Al-Muyassar voices the charge in full: what you recite to us, Muhammad, is an invented lie that you brought from yourself, not from Allah.",
            "bn": "দ্বিতীয় জবাবের মোড়টা সা'দী চিহ্নিত করেন। বাপদাদার কাজকে দলিল বানানোর পর তারা আক্রমণ করল খোদ সত্যকে: এ তো এই লোকের বানানো এক মিথ্যা ছাড়া কিছু নয়। তাবারী 'ইফক' শব্দের অর্থ বলেন মিথ্যা, আর 'মুফতারা' মানে বানানো, আন্দাজে গড়া। ইবন কাসীর, কুরতুবী ও বাগাভী একমত যে এবারের 'এ' বলতে কুরআন। মুয়াসসার অভিযোগটা পুরো তুলে ধরে: হে মুহাম্মদ, তুমি আমাদের যা পড়ে শোনাও, তা বানানো মিথ্যা। তুমি নিজের কাছ থেকে এনেছ, আল্লাহর কাছ থেকে নয়।"
          },
          {
            "en": "The third reply comes from those who disbelieved, said of the truth when it came to them. Here the commentators differ over what the truth is. At-Tabari says it means Muhammad ﷺ, when Allah sent him as a prophet. Al-Muyassar, al-Jalalayn and Tanwir al-Miqbas say it means the Qur'an. Both readings are kept, without a position. On the word magic, at-Tabari reads mubin as magic plain to whoever sees it and considers it, and al-Baghawi simply as clear. As-Sa'di adds why they said it: to deny the truth, and to sell the charge to the foolish.",
            "bn": "তৃতীয় জবাব আসে কাফিরদের মুখ থেকে, সত্য যখন তাদের কাছে এল তখন সেই সত্য সম্পর্কে। এখানে 'সত্য' বলতে কী, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী বলেন, এর অর্থ মুহাম্মদ ﷺ, যখন আল্লাহ তাঁকে নবী করে পাঠালেন। মুয়াসসার, জালালাইন ও তানবীরুল মিকবাস বলে, এর অর্থ কুরআন। দুটো মতই রাখা হলো, কোনো পক্ষ না নিয়ে। জাদুর কথায় তাবারী 'মুবীন' পড়েন এভাবে: যে দেখে আর ভেবে দেখে, তার কাছে যা জাদু বলে স্পষ্ট। বাগাভী শুধু বলেন, স্পষ্ট। সা'দী জানান কেন তারা এ কথা বলত: সত্যকে অস্বীকার করতে, আর নির্বোধদের মধ্যে অভিযোগটা চালু করে দিতে।"
          },
          {
            "en": "Were these the same people saying different things? Al-Qurtubi gives two answers. At times they said magic, and at times they said a lie; or perhaps some of them said magic and others said a lie. The verse's own wording shifts too. Twice it says they said, and the third time it names the speakers: those who disbelieved. Whichever way it is read, three labels were spent on one message, and not one of them came with an argument attached.",
            "bn": "একই লোকেরা কি ভিন্ন ভিন্ন কথা বলছিল? কুরতুবী দুটি উত্তর দেন। কখনো তারা বলত জাদু, কখনো বলত মিথ্যা। আবার হতে পারে, তাদের কেউ বলত জাদু, কেউ বলত মিথ্যা। আয়াতের নিজের শব্দেও একটা বদল আছে। দুবার বলা হয়েছে 'তারা বলল', আর তৃতীয়বার বক্তাদের নাম দেওয়া হয়েছে: যারা কুফরি করেছিল। যেভাবেই পড়া হোক, একটি বার্তার উপর তিনটি তকমা লাগানো হলো। তার কোনোটির সঙ্গেই কোনো যুক্তি আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Hearing Ends",
          "bn": "শোনার সুযোগ ফুরানোর আগে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for these two verses attaches a hadith to them, and none gives an occasion of revelation; the placement in the surah is the context. The surah answers the charges itself. On 34:44 Ibn Kathir notes that Allah had sent the Arabs no Book and no warner before this, that they used to wish for such a thing, and that when it came they rejected it. Then 34:46 asks them to stand for Allah, in pairs or alone, and think.",
            "bn": "এই দুটি আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এগুলোর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, শানে নুযূলও বলেনি। সূরার ভেতরে আয়াতদুটির অবস্থানই এদের প্রসঙ্গ। অভিযোগগুলোর জবাব সূরা নিজেই দেয়। ৩৪:৪৪ আয়াতের আলোচনায় ইবন কাসীর জানান, এর আগে আল্লাহ আরবদের কাছে কোনো কিতাব বা সতর্ককারী পাঠাননি। তারা এমন কিছুর আশা করত, অথচ যখন তা এল, তারা তা প্রত্যাখ্যান করল। তারপর ৩৪:৪৬ আয়াত তাদের ডাকে আল্লাহর জন্য দাঁড়াতে, দুজন দুজন করে বা একা একা, আর ভেবে দেখতে।"
          },
          {
            "en": "This needs saying plainly. The verses describe what the text describes: a scene on the Day of Gathering, and the words of those in Makkah who rejected the Prophet ﷺ. They license nothing against any living person or community, and they hand no one the right to say who will taste the Fire. What they hand the reader is a question. What am I leaning on that will have nothing to give on that Day? And when something clear is recited to me, do I answer it, or only label it?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতদুটি যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে: হাশরের দিনের একটি দৃশ্য, আর মক্কার যারা নবী ﷺ-কে প্রত্যাখ্যান করেছিল তাদের কথা। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কে আগুনের স্বাদ নেবে, তা বলার অধিকারও কারও হাতে তুলে দেয় না। পাঠকের হাতে এগুলো তুলে দেয় একটি প্রশ্ন। আমি এমন কিসের উপর ভর দিয়ে আছি, যা সেদিন কিছুই দিতে পারবে না? আর স্পষ্ট কিছু যখন আমার সামনে পড়া হয়, আমি কি তার জবাব দিই, নাকি শুধু একটা তকমা লাগিয়ে দিই?"
          }
        ]
      }
    ]
  },
  "34:46": {
    "sections": [
      {
        "h": {
          "en": "Answered Without Anger",
          "bn": "রাগ ছাড়া জবাব"
        },
        "p": [
          {
            "en": "The men of Makkah had settled on their verdict before the evidence was in. The verses just before this passage report their words: when the clear signs were recited they called them an invented lie and plain magic (34:43). They had already fixed a label on the man who brought the message, mad and possessed. The reply here does not raise its voice or return the insult. It makes a surprising request. Not that they believe, not yet, but that they first do one honest thing.",
            "bn": "মক্কার লোকেরা প্রমাণ হাতে আসার আগেই রায় দিয়ে বসে ছিল। ঠিক এর আগের আয়াতগুলো তাদের কথাই তুলে ধরে: স্পষ্ট নিদর্শন তিলাওয়াত করা হলে তারা বলত, এ মনগড়া মিথ্যা, এ খোলা যাদু (৩৪:৪৩)। যিনি বাণী নিয়ে এসেছেন তাঁর গায়ে তারা আগেই সিল মেরে দিয়েছিল, পাগল আর উন্মাদ। এ আয়াতের জবাব গলা চড়ায় না, গালির বদলে গালিও দেয় না। বরং একটা অবাক করা অনুরোধ রাখে। এখনই ঈমান আনতে বলা হচ্ছে না; বলা হচ্ছে, আগে শুধু একটা সৎ কাজ করতে।"
          },
          {
            "en": "Say, I advise you of one thing, the verse begins: that you stand for Allah, in pairs and singly, and then reflect. There is no madness in your companion; he is only a warner to you before a severe punishment (34:46). Everything the slander claimed is met not with an argument hurled back but with a method. The cure for a false charge of madness, the verse implies, is calm and honest thought. Give the man a fair hearing, and the charge will not survive it.",
            "bn": "আয়াত শুরু হয় এভাবে: বলো, আমি তোমাদের একটি বিষয়ে নসীহত করছি: তোমরা আল্লাহর উদ্দেশ্যে দাঁড়াও, দুজন দুজন করে আর একা একা, তারপর ভেবে দেখো। তোমাদের সঙ্গীর মধ্যে কোনো পাগলামি নেই; সামনে আসা কঠিন শাস্তির আগে সে তো তোমাদের জন্য কেবল একজন সতর্ককারী (৩৪:৪৬)। অপবাদে যত কথা বলা হয়েছিল, তার জবাব আসে পাল্টা যুক্তি ছুড়ে দিয়ে নয়, একটা পদ্ধতি দেখিয়ে। আয়াতের ইঙ্গিত, পাগলামির মিথ্যা অভিযোগের ওষুধ হলো ঠান্ডা মাথায় সৎভাবে চিন্তা করা। মানুষটির কথা ন্যায্যভাবে শুনুন, অভিযোগটা আর টিকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Thing",
          "bn": "সেই একটি বিষয়"
        },
        "p": [
          {
            "en": "What is the one thing he is told to advise? The commentators read bi-wāḥida in more than one way, and the difference is worth seeing. Mujahid took it to mean obedience to Allah, a single counsel that gathers everything else inside it. Others, reporting from Ibn Abbas and as-Suddi, read it as the word that denies every false god and affirms the true one, lā ilāha illā Allāh. A further reading makes it the Qur'an itself, since the whole of admonition is folded within it.",
            "bn": "তাঁকে যে একটি বিষয়ের নসীহত করতে বলা হলো, সেটি কী? মুফাসসিরগণ 'বিওয়াহিদাহ' শব্দের একাধিক ব্যাখ্যা করেছেন, আর পার্থক্যটা দেখার মতো। মুজাহিদের মতে এর মানে আল্লাহর আনুগত্য, এমন এক উপদেশ, যার ভেতরে বাকি সব কিছু ধরা আছে। ইবন আব্বাস ও সুদ্দী থেকে বর্ণিত আরেক ব্যাখ্যায় এটি সেই কালিমা, যা সব মিথ্যা উপাস্যকে নাকচ করে আর একমাত্র সত্য ইলাহকে স্বীকার করে: লা ইলাহা ইল্লাল্লাহ। আরেক ব্যাখ্যায় এটি স্বয়ং কুরআন, কারণ সব উপদেশই এর ভেতরে গুটিয়ে আছে।"
          },
          {
            "en": "There is also the plainest reading, which at-Tabari and al-Baghawi set out: the one thing is simply a single trait, and the clause that follows spells out what it is, that you stand for Allah. On this reading both phrases name a single act; the second explains the first. As-Sa'di adds a gracious note. This is a fair path, he says, for the Prophet ﷺ is not asking them to accept his word blindly, nor to abandon their own without cause. He asks only for honest attention.",
            "bn": "সবচেয়ে সরল ব্যাখ্যাটি দিয়েছেন তাবারী ও বাগভী: একটি বিষয় মানে স্রেফ একটি গুণ, আর পরের বাক্যই বলে দেয় সেটি কী, অর্থাৎ তোমরা আল্লাহর উদ্দেশ্যে দাঁড়াও। এ ব্যাখ্যায় দুটি বাক্যাংশ একই কাজের কথা বলে; দ্বিতীয়টি প্রথমটির ব্যাখ্যা। সা'দী একটি সুন্দর কথা যোগ করেন। তাঁর মতে এটা ন্যায্য পথ, কারণ নবী ﷺ তাদের চোখ বুজে তাঁর কথা মেনে নিতে বলছেন না, আবার বিনা কারণে নিজেদের মত ছেড়ে দিতেও বলছেন না। তিনি চান কেবল সৎ মনোযোগটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Rise for His Sake",
          "bn": "তাঁরই উদ্দেশ্যে ওঠা"
        },
        "p": [
          {
            "en": "To stand for Allah does not mean rising from a seat. Al-Qurtubi is explicit that the standing here is not the standing that is the opposite of sitting; it is a rising to seek the truth, as when a man is said to have stood up to handle some affair, meaning he undertook it for God's sake and to draw near to Him. He points to the same usage elsewhere, where believers are told to stand firm for orphans in justice (4:127). Al-Baghawi reads the phrase in just the same way.",
            "bn": "আল্লাহর উদ্দেশ্যে দাঁড়ানো মানে আসন ছেড়ে উঠে দাঁড়ানো নয়। কুরতুবী স্পষ্ট করে বলেন, এখানে দাঁড়ানো সেই দাঁড়ানো নয় যা বসার উল্টো; এ হলো সত্যের খোঁজে উঠে দাঁড়ানো। যেমন বলা হয়, অমুক কোনো কাজের ভার নিয়ে দাঁড়িয়েছে, অর্থাৎ আল্লাহর জন্য আর তাঁর নৈকট্যের আশায় সে কাজটি হাতে নিয়েছে। তিনি কুরআনের আরেক জায়গার একই ব্যবহার দেখান, যেখানে মুমিনদের বলা হয় এতিমদের ব্যাপারে ইনসাফে দৃঢ় থাকতে (৪:১২৭)। বাগভীও ঠিক একইভাবে বাক্যটি পড়েন।"
          },
          {
            "en": "What matters is the inner condition of that standing. Ibn Kathir glosses it as rising purely for Allah, with no whim and no tribal partisanship driving you. Ma'arif al-Qur'an puts it as coming to the question with a mind washed clean of earlier beliefs, so that old habits of thought cannot block the truth before it is weighed. As-Sa'di hears in the words a call to rise with resolve and energy, intent on following what is right, sincere before God. The posture asked for is of the heart, not the knees.",
            "bn": "আসল কথা হলো, সেই দাঁড়ানোর পেছনে মনের অবস্থা কেমন। ইবন কাসীরের ব্যাখ্যায় এর মানে খাঁটিভাবে আল্লাহর জন্য উঠে দাঁড়ানো, যেখানে মনের খেয়াল বা গোত্রের টান আপনাকে চালায় না। মাআরিফুল কুরআন বলে, আগের বিশ্বাস থেকে মনকে ধুয়ে পরিষ্কার করে প্রশ্নটার সামনে আসতে হবে, যাতে পুরোনো চিন্তার অভ্যাস সত্যকে যাচাই করার আগেই আটকে দিতে না পারে। সা'দী এ কথায় শোনেন দৃঢ় সংকল্প আর উদ্যম নিয়ে উঠে দাঁড়ানোর ডাক: সঠিক পথ অনুসরণের নিয়তে, আল্লাহর সামনে ইখলাসের সঙ্গে। যে ভঙ্গি চাওয়া হচ্ছে তা হৃদয়ের, হাঁটুর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "In Twos and Ones",
          "bn": "দু'জনে আর একা"
        },
        "p": [
          {
            "en": "Then comes the striking instruction: in pairs and singly, mathnā wa furādā. At-Tabari reads it as two by two and one by one, and draws out the method hidden inside it. Let a man stand with another and let the two question each other honestly: did you ever once know madness in Muhammad ﷺ? Then let each withdraw alone and turn the matter over by himself. Qatada gives the same picture, a man and then a pair. The number is not the point; the setting is.",
            "bn": "এরপর আসে চমকপ্রদ নির্দেশ: দু'জন দু'জন করে আর একা একা, মাসনা ওয়া ফুরাদা। তাবারী একে পড়েন দুই দুই করে আর এক এক করে, আর এর ভেতরে লুকানো পদ্ধতিটা টেনে বের করেন। একজন আরেকজনের সঙ্গে দাঁড়াক, আর দু'জনে সৎভাবে একে অন্যকে জিজ্ঞেস করুক: মুহাম্মাদ ﷺ-এর মধ্যে কি কখনো একটুও উন্মাদনা দেখেছ? তারপর প্রত্যেকে একা সরে গিয়ে নিজের মনে বিষয়টা নাড়াচাড়া করুক। কাতাদা একই ছবি আঁকেন, একজন আর তারপর দুজন। সংখ্যাটা আসল কথা নয়, আসল হলো পরিবেশ।"
          },
          {
            "en": "Al-Qurtubi gathers several senses of the pairing. As-Suddi read it as alone and together; another transmitted view is judging by your own view and then consulting someone else; al-Qutaybi has you examining the matter with a companion while pondering it within yourself. Al-Mawardi even offered that the pair is the work of the day, when a man has help, and the solitary is the work of the night, when he stands alone. All of them circle a single idea, al-Qurtubi notes: these are the ways honest thought actually happens.",
            "bn": "কুরতুবী এই জোড়া আর একার কয়েকটি অর্থ এক জায়গায় এনেছেন। সুদ্দীর মতে এর মানে একা এবং একসঙ্গে। আরেকটি বর্ণিত মত হলো, আগে নিজের বিবেচনায় বিচার করা, তারপর অন্যের সঙ্গে পরামর্শ করা। কুতাইবীর ব্যাখ্যায়, একজন সঙ্গীকে নিয়ে বিষয়টা যাচাই করা, আর সেইসঙ্গে নিজের মনে ভাবা। মাওয়ারদী তো এমনও বলেছেন যে জোড়া হলো দিনের কাজ, যখন মানুষ সাহায্য পায়, আর একা হলো রাতের কাজ, যখন সে একলা। কুরতুবী মন্তব্য করেন, সব মতই একটি কথার চারপাশে ঘোরে: সৎ চিন্তা আসলে এভাবেই হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the two as two honest ways of weighing anything: to think it through quietly on your own, or to talk it over with trusted friends and elders and reach a conclusion together. Take whichever suits you, the verse allows. What every reading refuses is the roaring assembly where no one truly thinks, where a chant decides and a label sticks. Truth is not found in the crowd that has already made up its mind. It is found in the quiet pair, or in the honest hour alone.",
            "bn": "মাআরিফুল কুরআন এই দুটিকে দেখে কোনো কিছু যাচাই করার দুটি সৎ উপায় হিসেবে: হয় চুপচাপ নিজে নিজে ভেবে দেখা, নয়তো বিশ্বস্ত বন্ধু ও মুরুব্বিদের সঙ্গে আলোচনা করে একসঙ্গে সিদ্ধান্তে পৌঁছানো। আয়াত অনুমতি দেয়, যেটা আপনার জন্য সুবিধা, সেটাই নিন। কিন্তু কোনো ব্যাখ্যাই মেনে নেয় না সেই হইচইয়ের সমাবেশ, যেখানে কেউ সত্যি সত্যি ভাবে না, যেখানে স্লোগানই রায় দেয় আর একবার লাগানো তকমা আর ওঠে না। যে ভিড় আগেই মন ঠিক করে ফেলেছে, সেখানে সত্য মেলে না। সত্য মেলে নিরিবিলি দুজনের আলাপে, কিংবা একা কাটানো সৎ মুহূর্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Think It Through",
          "bn": "তারপর ভেবে দেখুন"
        },
        "p": [
          {
            "en": "Only after the standing and the pairing comes the verb that carries the weight: thumma tatafakkarū, then reflect. Al-Qurtubi fills in what that reflection would examine. Have you ever caught your companion in a lie? Have you seen any madness in him, or any disorder in his conduct? Did he keep company with those who claim knowledge of magic, or sit learning old tales and poring over books? Did you ever know him to covet your wealth? Could any of you produce even a single sura to match what he brings?",
            "bn": "দাঁড়ানো আর দুজন দুজন হওয়ার পরেই আসে সেই ক্রিয়া, যার উপর আসল ভার: সুম্মা তাতাফাক্কারু, তারপর ভেবে দেখো। কুরতুবী বলে দেন সেই ভাবনা কী কী যাচাই করবে। তোমরা কি কখনো তোমাদের সঙ্গীকে মিথ্যায় ধরেছ? তার মধ্যে কি কোনো উন্মাদনা দেখেছ, নাকি তার আচরণে কোনো এলোমেলো ভাব? সে কি যাদুর জ্ঞানের দাবিদারদের সঙ্গে চলাফেরা করত, নাকি পুরোনো গল্পগাথা শিখে কিতাব ঘেঁটে বসে থাকত? তোমাদের সম্পদের লোভে তাকে কি কখনো পেয়েছ? তোমাদের কেউ কি তার আনা বাণীর মতো একটিমাত্র সূরাও বানিয়ে আনতে পারবে?"
          },
          {
            "en": "Weigh those questions honestly, al-Qurtubi says, and the man's truthfulness becomes plain; so why the stubbornness? Here the commentators part company over a small but telling matter, where the sentence pauses. Abu Hatim and Ibn al-Anbari placed the stop at then reflect, leaving the reflection open and unbounded. Muqatil, as al-Baghawi reports, took the reflection to be upon the heavens and the earth, so that a person would know their Maker is one with no partner, then read there is no madness in your companion as a fresh beginning.",
            "bn": "কুরতুবী বলেন, প্রশ্নগুলো সৎভাবে বিচার করলেই মানুষটির সত্যবাদিতা স্পষ্ট হয়ে যায়; তাহলে এত একগুঁয়েমি কেন? এখানে ছোট কিন্তু অর্থপূর্ণ একটি বিষয়ে মুফাসসিরদের মত আলাদা হয়ে যায়: বাক্যটি থামে কোথায়। আবু হাতিম ও ইবনুল আম্বারী থেমেছেন 'তারপর ভেবে দেখো'-তে, ফলে ভাবনাটা খোলা থাকে, কোনো সীমায় বাঁধা থাকে না। বাগভী জানান, মুকাতিল এই ভাবনাকে ধরেছেন আসমান ও জমিন নিয়ে, যাতে মানুষ বুঝতে পারে এদের স্রষ্টা এক, তাঁর কোনো শরিক নেই। তারপর তিনি 'তোমাদের সঙ্গীর মধ্যে কোনো উন্মাদনা নেই' কথাটিকে পড়েছেন নতুন বাক্যের শুরু হিসেবে।"
          },
          {
            "en": "Most of the commentators, though, keep the reflection fastened to the man himself: reflect, and you will find there is no madness in your companion. The grammar lets both readings stand, and the verse loses nothing either way. Whether thought is turned toward the signs of creation or toward the life of the one who calls them, honest reflection arrives at the same place. What the verse will not permit is a verdict reached with no reflection behind it at all.",
            "bn": "তবে অধিকাংশ মুফাসসির ভাবনাকে মানুষটির সঙ্গেই বেঁধে রাখেন: ভেবে দেখো, দেখবে তোমাদের সঙ্গীর মধ্যে উন্মাদনা নেই। ব্যাকরণ দুই পাঠকেই টিকতে দেয়, আর কোনো পাঠেই আয়াতের কিছু হারায় না। ভাবনা সৃষ্টির নিদর্শনের দিকে ফিরুক কিংবা যিনি তাদের ডাকছেন সেই একজনের জীবনের দিকে, সৎ ভাবনা একই জায়গায় গিয়ে পৌঁছায়। আয়াত যা কিছুতেই মানবে না, তা হলো ভাবনা ছাড়াই দেওয়া কোনো রায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man You Know",
          "bn": "চেনা সেই মানুষ"
        },
        "p": [
          {
            "en": "Notice the word the verse chooses: ṣāḥibikum, your companion. Ma'arif al-Qur'an draws out the hint buried in it. A stranger arriving from nowhere, with a past no one can check, might be brushed aside as mad when he speaks against a whole people's creed. But this is not that. He is one of you. He has lived his whole life in your own city, among your households, by day and by night, and nothing about him is hidden from you. He spent forty years among you before a single word of this was spoken.",
            "bn": "আয়াত কোন শব্দটি বেছে নিয়েছে, লক্ষ করুন: 'সাহিবিকুম', তোমাদের সঙ্গী। মাআরিফুল কুরআন এর ভেতরে লুকানো ইঙ্গিতটি বের করে আনে। কোথা থেকে এসেছে কেউ জানে না, যার অতীত কেউ যাচাই করতে পারে না, এমন অচেনা কেউ গোটা জাতির বিশ্বাসের বিরুদ্ধে কথা বললে হয়তো তাকে পাগল বলে উড়িয়ে দেওয়া যায়। কিন্তু ইনি তো তেমন নন। তিনি তোমাদেরই একজন। সারা জীবন তিনি কাটিয়েছেন তোমাদেরই শহরে, তোমাদের ঘরবাড়ির মাঝে, দিনে-রাতে; তাঁর কোনো কিছুই তোমাদের কাছে গোপন নয়। এসব কথার একটিও বলার আগে তিনি তোমাদের মধ্যে চল্লিশ বছর কাটিয়েছেন।"
          },
          {
            "en": "From his childhood to his manhood everything about him had been before their eyes, Ma'arif notes, and in all that time no one had found a single word or deed of his that ran against reason, good sense or gentleness. As-Sa'di makes the point sharply: the people addressed here are the very ones who know him, who know the first of his affair and the last of it. The charge of madness fails precisely because the accusers are the people best placed to test it, and they never once did.",
            "bn": "মাআরিফ মনে করিয়ে দেয়, শৈশব থেকে যৌবন পর্যন্ত তাঁর সবকিছুই ছিল তাদের চোখের সামনে, আর এত বছরে কেউ তাঁর এমন একটি কথা বা কাজও পায়নি, যা বুদ্ধি, বিবেচনা বা নম্রতার বিরুদ্ধে যায়। সা'দী কথাটা ধারালোভাবে বলেন: এখানে যাদের সম্বোধন করা হচ্ছে, তারাই তো তাঁকে চেনে, তাঁর জীবনের শুরু আর শেষ দুই-ই জানে। পাগলামির অভিযোগ টেকে না ঠিক এ কারণেই: যাচাই করার সবচেয়ে ভালো সুযোগ ছিল অভিযোগকারীদেরই, অথচ তারা একবারও তা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bearing of the Sane",
          "bn": "সুস্থ মনের ভঙ্গি"
        },
        "p": [
          {
            "en": "As-Sa'di offers a portrait to set beside the slander. If they would truly reflect, he says, they would see that the Prophet's ﷺ bearing is nothing like the bearing of the mad, with their choking and their convulsions and their wandering stare. His manner is the finest of manners, his movements the most composed, and he is the most complete of people in dignity, calm, humility and restraint. Such poise, as-Sa'di observes, belongs only to a man of the soundest and weightiest mind.",
            "bn": "অপবাদের পাশে রাখার মতো একটি ছবি আঁকেন সা'দী। তিনি বলেন, তারা যদি সত্যিই ভেবে দেখত, তাহলে দেখত নবী ﷺ-এর চালচলন পাগলের চালচলনের মতো মোটেই নয়; পাগলের মতো দম আটকে আসা, খিঁচুনি আর উদ্ভ্রান্ত দৃষ্টি তাঁর নেই। তাঁর আচরণ সবচেয়ে সুন্দর, চলাফেরা সবচেয়ে ধীরস্থির, আর মর্যাদা, প্রশান্তি, বিনয় ও সংযমে তিনি মানুষের মধ্যে সবচেয়ে পরিপূর্ণ। সা'দীর মন্তব্য, এমন স্থিরতা কেবল তারই থাকে, যার বুদ্ধি সবচেয়ে সুস্থ আর সবচেয়ে গভীর।"
          },
          {
            "en": "Then let them weigh his speech, as-Sa'di continues, words so clear and so fine that they fill hearts with faith and peace, purify the soul, and summon people to the noblest character while warning them off the basest. When he spoke, eyes were fixed on him in awe and reverence. Does any of this resemble the raving of a disordered mind? The claim is not that his sanity must be taken on trust; it is that the evidence for it lies in plain view, for anyone willing to look.",
            "bn": "সা'দী আরও বলেন, তারপর তারা তাঁর কথাগুলো ওজন করে দেখুক। কথাগুলো এত স্পষ্ট আর এত সুন্দর যে হৃদয়কে ঈমান ও প্রশান্তিতে ভরে দেয়, আত্মাকে পবিত্র করে, মানুষকে সবচেয়ে উঁচু চরিত্রের দিকে ডাকে আর নিচু স্বভাব থেকে সাবধান করে। তিনি যখন কথা বলতেন, শ্রদ্ধা আর সম্ভ্রমে সবার চোখ তাঁর দিকে আটকে থাকত। এর কোনোটা কি বিকৃত মনের প্রলাপের মতো? দাবি এটা নয় যে তাঁর সুস্থতা চোখ বুজে মেনে নিতে হবে। দাবি হলো, এর প্রমাণ সবার চোখের সামনেই আছে, যে দেখতে চায় তার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warner on the Hill",
          "bn": "পাহাড়ের সতর্ককারী"
        },
        "p": [
          {
            "en": "The verse closes by naming what the man truly is: only a warner to you before a severe punishment. Al-Bukhari preserves a scene that turns the words into an event. Ibn Abbas related that the Prophet ﷺ climbed the hill of Safa and called the clans of Quraysh together. When they had gathered he asked: if I told you a cavalry was in the valley, about to raid you, would you believe me? They answered, yes; we have never known you to tell us anything but the truth.",
            "bn": "আয়াত শেষ হয় মানুষটির আসল পরিচয় জানিয়ে: সামনের কঠিন শাস্তির আগে সে তোমাদের জন্য কেবল একজন সতর্ককারী। বুখারীতে সংরক্ষিত একটি ঘটনায় এই কথাগুলো যেন চোখের সামনে ঘটে যায়। ইবন আব্বাস বর্ণনা করেন, নবী ﷺ সাফা পাহাড়ে উঠে কুরাইশের গোত্রগুলোকে ডাকলেন। তারা জড়ো হলে তিনি জিজ্ঞেস করলেন: আমি যদি বলি, উপত্যকায় একদল অশ্বারোহী তোমাদের উপর হামলা করতে তৈরি, তোমরা কি আমার কথা বিশ্বাস করবে? তারা বলল, হ্যাঁ; তোমার মুখে আমরা কখনো সত্য ছাড়া কিছু শুনিনি।"
          },
          {
            "en": "On that admission he spoke to them the very phrase this verse carries: then I am a warner to you before a severe punishment. The report stands in the collection of al-Bukhari, who placed it among the soundest narrations. The people who conceded, without hesitation, that he had never once lied to them were the same people now calling him mad. Their own words answered their own charge. The man they would trust with their lives in a warning of real danger could not be the madman they described.",
            "bn": "তাদের এই স্বীকারোক্তির পরেই তিনি তাদের সেই কথাটি বললেন, যা এ আয়াতে আছে: তাহলে সামনের কঠিন শাস্তির আগে আমি তোমাদের জন্য একজন সতর্ককারী। বর্ণনাটি আছে বুখারীর সংকলনে, যিনি একে সবচেয়ে বিশুদ্ধ বর্ণনাগুলোর মধ্যে স্থান দিয়েছেন। যারা দ্বিধা না করেই মেনে নিল যে তিনি কখনো তাদের কাছে মিথ্যা বলেননি, তারাই এখন তাঁকে পাগল বলছে। তাদের নিজেদের কথাই তাদের অভিযোগের জবাব দিয়ে দিল। সত্যিকারের বিপদের খবরে যাঁর কথায় তারা নিজেদের জীবন বাজি রাখত, তিনি কিছুতেই তাদের বর্ণনার সেই পাগল হতে পারেন না।"
          },
          {
            "en": "There is a quiet dignity in all of this for the reader. The verse makes no demand for surrender; it asks for thought, and stakes the Prophet's ﷺ truthfulness on the result. A message confident enough to say step back, go off in pairs or alone, and think it through is a message with nothing to hide. That invitation still stands. A faith that asks you to reflect before you accept it is a faith that does not fear the light of an honest and unhurried mind.",
            "bn": "পাঠকের জন্য এসবের মধ্যে আছে এক নীরব মর্যাদা। আয়াত চোখ বুজে মেনে নেওয়ার দাবি করে না; চায় চিন্তা, আর সেই চিন্তার ফলের উপরই নবী ﷺ-এর সত্যবাদিতাকে বাজি রাখে। যে বার্তা এতটা আত্মবিশ্বাসী যে বলতে পারে, একটু সরে দাঁড়াও, দুজনে বা একা গিয়ে ভালো করে ভেবে দেখো, সে বার্তার লুকানোর কিছু নেই। সেই আহ্বান আজও খোলা। যে বিশ্বাস গ্রহণ করার আগে আপনাকে ভাবতে বলে, সে বিশ্বাস সৎ ও ধীরস্থির মনের আলোকে ভয় পায় না।"
          }
        ]
      }
    ]
  },
  "34:47": {
    "sections": [
      {
        "h": {
          "en": "After the Charge of Madness",
          "bn": "পাগলামির অভিযোগের পর"
        },
        "p": [
          {
            "en": "Qul ma sa'altukum min ajrin fa-huwa lakum: say, whatever wage I have asked of you, it is yours. The verse sits inside a run of five verses, 34:46 to 34:50, each opening with the command qul, say. The run answers the charges set out in 34:43, where the Prophet ﷺ was called a man who wants to turn people from what their fathers worshipped, and what he recited was called a lie invented and plain magic. Just before it, 34:46 has declared that there is no madness in their companion.",
            "bn": "কুল মা সাআলতুকুম মিন আজরিন ফাহুয়া লাকুম: বলো, আমি তোমাদের কাছে যে পারিশ্রমিকই চেয়ে থাকি, তা তোমাদেরই। ৩৪:৪৬ থেকে ৩৪:৫০ পর্যন্ত পরপর পাঁচটি আয়াত শুরু হয়েছে একই আদেশে: কুল, বলো। এই ধারাটি জবাব দিচ্ছে ৩৪:৪৩ আয়াতের অভিযোগগুলোর। সেখানে নবী ﷺ সম্পর্কে বলা হয়েছিল, লোকটা মানুষকে বাপদাদার উপাস্য থেকে ফিরিয়ে নিতে চায়। তিনি যা তিলাওয়াত করতেন, তাকে বলা হয়েছিল বানানো মিথ্যা আর স্পষ্ট জাদু। ঠিক আগের আয়াত, ৩৪:৪৬, জানিয়ে দিয়েছে যে তাদের সঙ্গীর মধ্যে কোনো পাগলামি নেই।"
          },
          {
            "en": "Who is being told? Ibn Kathir says Allah is commanding His Messenger to say it to the mushrikun, those who set partners beside Him. At-Tabari names them more closely: your people who deny you and reject what you brought them from your Lord. Al-Muyassar says simply, to the disbelievers. As-Sa'di reads the verse as clearing another obstacle that keeps souls from following the caller to the truth: that he takes the wealth of those who answer him, and a fee for his call. Allah, he says, made plain His Messenger's ﷺ freedom from that.",
            "bn": "কথাটা কাদের বলা হচ্ছে? ইবন কাসীর বলেন, আল্লাহ তাঁর রাসূলকে আদেশ দিচ্ছেন মুশরিকদের এ কথা বলতে, অর্থাৎ যারা তাঁর সঙ্গে শরিক করে। তাবারী আরেকটু খুলে বলেন: তোমার সেই কওমকে, যারা তোমাকে মিথ্যাবাদী বলে আর তোমার রবের কাছ থেকে আনা বাণী ফিরিয়ে দেয়। মুয়াসসার শুধু বলে, কাফিরদের। সা'দী আয়াতটিকে দেখেন আরেকটি বাধা সরানোর কাজ হিসেবে। সত্যের দিকে আহ্বানকারীর অনুসরণ থেকে মানুষের মনকে যা আটকে রাখে, তার একটি হলো এই ধারণা যে তিনি সাড়াদানকারীদের সম্পদ নেন, দাওয়াতের বিনিময়ে মজুরি নেন। তাঁর ভাষায়, আল্লাহ এ থেকে তাঁর রাসূল ﷺ-এর পবিত্রতা স্পষ্ট করে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Fee Would Cover",
          "bn": "ফি হলে কিসের বিনিময়ে"
        },
        "p": [
          {
            "en": "The commentators read ajr here as a ju'l, a fee. Qatada, in the report at-Tabari gives, glosses it with that word, and al-Qurtubi and al-Baghawi use it too; the article on 52:40 works through this vocabulary, so it is not repeated here. Ibn Kathir's phrase reaches a step further: I want from you neither a fee nor a gift, ju'lan wa la 'ata'an. On his reading the refusal covers what might be handed over freely, not only what might be charged as a price.",
            "bn": "তাফসীরকারেরা এখানে আজর শব্দটি পড়েন জু'ল অর্থে, মানে ফি বা পারিশ্রমিক। তাবারীর আনা বর্ণনায় কাতাদা এ শব্দ দিয়েই এর ব্যাখ্যা দেন। কুরতুবী আর বাগাভীও একই শব্দ ব্যবহার করেন। এসব শব্দের আলোচনা আছে ৫২:৪০ আয়াতের প্রবন্ধে, তাই এখানে আর টানা হলো না। ইবন কাসীর এক ধাপ এগিয়ে বলেন: আমি তোমাদের কাছে কোনো ফি চাই না, কোনো উপহারও না, জু'লান ওয়ালা আতাআন। তাঁর পাঠে প্রত্যাখ্যানটা শুধু দাম হিসেবে চাওয়া জিনিসের বেলায় নয়, খুশি হয়ে হাতে তুলে দেওয়া জিনিসের বেলায়ও।"
          },
          {
            "en": "A fee is always a fee for something, and the commentators name the work. At-Tabari lists it in full: for my warning you of Allah's punishment and making you fear His might, and for my sincere counsel in commanding you to believe in Allah and act in obedience to Him. Ibn Kathir's list runs close to his: for conveying Allah's message to you, my counsel to you, and my commanding you to worship Allah. Al-Qurtubi and al-Baghawi keep to a single item, the conveying of the message, and Qatada puts it in a word: I did not ask you a fee for Islam.",
            "bn": "ফি সব সময় কোনো কাজের বিনিময়ে হয়, আর তাফসীরকারেরা সেই কাজের নামও বলে দেন। তাবারী পুরো তালিকা দেন: আল্লাহর আজাব সম্পর্কে তোমাদের সতর্ক করা, তাঁর পাকড়াওয়ের ভয় দেখানো, আর আল্লাহর প্রতি ঈমান আনতে ও তাঁর আনুগত্যে আমল করতে বলে তোমাদের প্রতি আমার আন্তরিক নসিহত। ইবন কাসীরের তালিকা প্রায় একই রকম: আল্লাহর রিসালাত তোমাদের কাছে পৌঁছে দেওয়া, তোমাদের নসিহত করা, আর আল্লাহর ইবাদতের আদেশ দেওয়া। কুরতুবী ও বাগাভী থামেন শুধু রিসালাত পৌঁছে দেওয়ায়। আর কাতাদা পুরো কথাটা এক কথায় বলেন: ইসলামের জন্য আমি তোমাদের কাছে কোনো ফি চাইনি।"
          },
          {
            "en": "Two glosses place the fee elsewhere. As-Sa'di attaches it to the hearers' side of the exchange: a wage for your following the truth. Al-Muyassar attaches it to what was delivered: a wage for the good I have brought you. Laid side by side, the lists describe work of real worth: warning, counsel, the conveying of a message, and the good it carries. Nothing worthless is being offered free here. The work could have commanded a price, and the verse still sets none.",
            "bn": "দুটি ব্যাখ্যা ফি-টিকে অন্য জায়গায় বসায়। সা'দী একে জুড়ে দেন শ্রোতাদের দিকের সঙ্গে: তোমাদের সত্য অনুসরণের বিনিময়ে মজুরি। মুয়াসসার জুড়ে দেয় যা পৌঁছে দেওয়া হয়েছে তার সঙ্গে: তোমাদের কাছে যে কল্যাণ নিয়ে এসেছি, তার বিনিময়ে মজুরি। তালিকাগুলো পাশাপাশি রাখলে বোঝা যায়, কাজটা মোটেও তুচ্ছ নয়। সতর্ক করা, নসিহত, বাণী পৌঁছানো, আর সে বাণীর ভেতরের কল্যাণ। মূল্যহীন কিছু এখানে বিনা পয়সায় দেওয়া হচ্ছে না। এমন কাজের দাম চাওয়াই যেত, তবু আয়াতটি কোনো দাম ধরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yours, With No Need of It",
          "bn": "তোমাদেরই, আমার দরকার নেই"
        },
        "p": [
          {
            "en": "Then comes fa-huwa lakum, then it is yours, and these words appear nowhere else in the Qur'an. Read flatly, they sound like a refund, as though money had changed hands. At-Tabari reads them otherwise: it is yours, I have no need of it. Then he restates the verse in plain terms: say to them, I did not ask you a fee for that, which would give you cause to suspect me and think I called you to follow me only for money I would take from you. The people of interpretation, he adds, said the same.",
            "bn": "তারপর আসে ফাহুয়া লাকুম, তবে তা তোমাদেরই। কুরআনের আর কোথাও এ কথাটি নেই। সোজাসুজি পড়লে মনে হয় টাকা ফেরত দেওয়ার ঘোষণা, যেন আগে টাকা হাতবদল হয়েছিল। তাবারী তা পড়েন অন্যভাবে: তা তোমাদেরই, আমার এর কোনো দরকার নেই। তারপর গোটা আয়াতটা তিনি সহজ কথায় আবার বলেন: তাদের বলো, এর জন্য আমি তোমাদের কাছে কোনো ফি চাইনি। চাইলে তোমরা আমাকে সন্দেহ করার সুযোগ পেতে, ভাবতে যে তোমাদের কাছ থেকে কিছু টাকা নেব বলেই আমি তোমাদের আমার অনুসরণে ডেকেছি। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনটাই বলেছেন।"
          },
          {
            "en": "Al-Baghawi gives the same sense and then explains the idiom. The meaning of it is yours, he says, is that I asked you for nothing, as someone says: whatever of this is mine, I have given it to you, meaning there is nothing of mine in it. The phrase hands over a share that does not exist, and in doing so it says that no claim is being kept back. The article on 12:104 takes up at-Tabari's gloss about suspicion there. What this verse adds is the idiom.",
            "bn": "বাগাভীও একই অর্থ দেন, তারপর বাগধারাটা খুলে বলেন। তাঁর মতে 'তা তোমাদেরই' মানে, আমি তোমাদের কাছে কিছুই চাইনি। যেমন কেউ বলে: এর মধ্যে আমার যা আছে, তা তোমাকে দিয়ে দিলাম। মানে, এতে আমার কিছুই নেই। কথাটা এমন এক ভাগ হাতে তুলে দেয়, যার কোনো অস্তিত্বই নেই। আর এভাবেই জানিয়ে দেয় যে কোনো দাবি হাতে রেখে দেওয়া হচ্ছে না। সন্দেহ নিয়ে তাবারীর ব্যাখ্যা আলোচিত হয়েছে ১২:১০৪ আয়াতের প্রবন্ধে। এ আয়াতে নতুন যা যোগ হলো, তা এই বাগধারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wage Supposed, Then Returned",
          "bn": "কল্পিত মজুরি, ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi supplies the missing condition: that fee is yours, if I had asked it of you. As-Sa'di frames the words as a declaration before witnesses: I call you to witness that that wage, on the supposition, is yours. His phrase 'ala at-taqdir, on the supposition, marks the wage as hypothetical. No fee exists. If it did, it would already belong to the people it was supposedly taken from, and they themselves are called to witness the handing over.",
            "bn": "কুরতুবী না-বলা শর্তটা জুড়ে দেন: সেই ফি তোমাদেরই, যদি আমি তা তোমাদের কাছে চেয়ে থাকি। সা'দী কথাটাকে সাজান সাক্ষী রেখে দেওয়া ঘোষণা হিসেবে: আমি তোমাদের সাক্ষী রাখছি, সেই মজুরি, ধরে নিলেও, তোমাদেরই। তাঁর 'আলাত তাকদীর' কথাটি, মানে ধরে নিলে, মজুরিটাকে নিছক কল্পিত বলে চিহ্নিত করে। কোনো ফি আসলে নেই। থাকলেও তা আগে থেকেই তাদের, যাদের কাছ থেকে তা নেওয়া হয়েছে বলে ধরা হচ্ছে। আর হাতবদলের সাক্ষী হতে ডাকা হচ্ছে তাদেরকেই।"
          },
          {
            "en": "These readings widen each other rather than compete. At-Tabari has a man with no need of the money; al-Baghawi has an idiom of disowning; al-Qurtubi has a condition never met; as-Sa'di has a supposed wage returned under witness. All of them arrive at the same place: nothing was asked, and nothing is owed. As-Sa'di's I call you to witness also leans towards the verse's last clause, where the witness named is Allah. A promise made before people is about to be placed before Him.",
            "bn": "এ ব্যাখ্যাগুলো একে অন্যের সঙ্গে লড়ে না, বরং একে অন্যকে প্রশস্ত করে। তাবারীর পাঠে এমন এক মানুষ, যাঁর ওই টাকার কোনো দরকার নেই। বাগাভীর পাঠে দায় ঝেড়ে ফেলার এক বাগধারা। কুরতুবীর পাঠে এমন শর্ত, যা কখনো পূরণ হয়নি। সা'দীর পাঠে সাক্ষী রেখে ফিরিয়ে দেওয়া এক কল্পিত মজুরি। সবগুলো এসে মেলে একই জায়গায়: কিছুই চাওয়া হয়নি, কারও কাছে কিছু পাওনাও নেই। সা'দীর 'সাক্ষী রাখছি' কথাটা আয়াতের শেষ অংশের দিকেও ঝুঁকে আছে, যেখানে সাক্ষী হিসেবে নাম এসেছে আল্লাহর। মানুষের সামনে দেওয়া কথা এবার রাখা হচ্ছে তাঁর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Twice",
          "bn": "একই শব্দ, দুই অর্থে"
        },
        "p": [
          {
            "en": "In ajriya illa 'ala Allah: my wage is only upon Allah. The word ajr comes twice in this short verse, and the commentators gloss it differently each time. The first, the wage not asked of people, at-Tabari, al-Qurtubi and al-Baghawi call a ju'l, a fee. The second, the wage awaited from Allah, at-Tabari and al-Baghawi call thawabi, my reward, and Ibn Kathir says: I seek the reward of that only from Allah. The same word names a fee when people would pay it and a reward when Allah gives it.",
            "bn": "ইন আজরিয়া ইল্লা আলাল্লাহ: আমার পারিশ্রমিক কেবল আল্লাহর কাছে। এই ছোট আয়াতে আজর শব্দটি এসেছে দুবার, আর তাফসীরকারেরা দুই জায়গায় দুই রকম ব্যাখ্যা দেন। প্রথমটি, যে পারিশ্রমিক মানুষের কাছে চাওয়া হয়নি, তাকে তাবারী, কুরতুবী ও বাগাভী বলেন জু'ল, মানে ফি। দ্বিতীয়টি, যে পারিশ্রমিকের অপেক্ষা আল্লাহর কাছে, তাকে তাবারী ও বাগাভী বলেন সাওয়াবী, আমার প্রতিদান। আর ইবন কাসীর বলেন: এর প্রতিদান আমি কেবল আল্লাহর কাছেই চাই। একই শব্দ মানুষ দিলে হয় ফি, আর আল্লাহ দিলে হয় প্রতিদান।"
          },
          {
            "en": "At-Tabari also says what the reward is for: my calling you to faith in Allah and to acting in obedience to Him, and my conveying His message to you. That is the very work for which no fee was taken from the people. The work does not change; only the payer does. He and al-Baghawi both render the Arabic in with ma, a plain negation, so the sense is: there is no reward of mine except with Allah. Al-Muyassar calls it the wage I await.",
            "bn": "প্রতিদান কিসের, তাবারী সেটাও বলেন: আল্লাহর প্রতি ঈমান আর তাঁর আনুগত্যে আমলের দিকে তোমাদের ডাকা, আর তাঁর রিসালাত তোমাদের কাছে পৌঁছে দেওয়া। মানুষের কাছ থেকে যে কাজের জন্য কোনো ফি নেওয়া হয়নি, এটা ঠিক সেই কাজই। কাজ বদলায় না, বদলায় শুধু কে তার দাম দেবেন। তাবারী ও বাগাভী দুজনেই আরবি 'ইন' শব্দটিকে ব্যাখ্যা করেন 'মা' দিয়ে, যা সোজা না-বোধক। তাই অর্থ দাঁড়ায়: আল্লাহর কাছে ছাড়া আমার কোনো প্রতিদান নেই। মুয়াসসার একে বলে: যে মজুরির অপেক্ষায় আমি আছি।"
          },
          {
            "en": "The line has a near twin in the Qur'an. In 10:72 Nuh (AS) tells his people: fa-ma sa'altukum min ajrin, in ajriya illa 'ala Allah, no wage have I asked of you; my wage is only upon Allah. The verb and its past form are the same, and so is the second sentence. Here the Prophet ﷺ is told to say those words and add two things: fa-huwa lakum, and the witness. The articles on 26:109, 12:104, 52:40, 25:57, 11:29 and 6:90 work through the no-wage line itself, and the one on 42:23 takes up a claim linking that verse to this; here the focus is what 34:47 adds.",
            "bn": "কুরআনে এ কথার প্রায় হুবহু আরেকটি রূপ আছে। ১০:৭২ আয়াতে নূহ (আঃ) তাঁর কওমকে বলেন: ফামা সাআলতুকুম মিন আজরিন, ইন আজরিয়া ইল্লা আলাল্লাহ, আমি তোমাদের কাছে কোনো পারিশ্রমিক চাইনি; আমার পারিশ্রমিক কেবল আল্লাহর কাছে। ক্রিয়াটি একই, তার অতীত কালের রূপও একই, দ্বিতীয় বাক্যটিও হুবহু। এখানে নবী ﷺ-কে সেই কথাগুলো বলতে বলা হয়েছে, সঙ্গে দুটি জিনিস যোগ করে: ফাহুয়া লাকুম, আর সাক্ষীর কথা। পারিশ্রমিক না চাওয়ার কথাটি নিয়ে আলোচনা আছে ২৬:১০৯, ১২:১০৪, ৫২:৪০, ২৫:৫৭, ১১:২৯ ও ৬:৯০ আয়াতের প্রবন্ধে। ৪২:২৩ আয়াতের প্রবন্ধে আছে এমন এক দাবির আলোচনা, যা সে আয়াতকে এ আয়াতের সঙ্গে জোড়ে। এখানে মনোযোগ ৩৪:৪৭ নতুন যা যোগ করে, তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Witness for the Caller",
          "bn": "আহ্বানকারীর পক্ষে সাক্ষী"
        },
        "p": [
          {
            "en": "Wa huwa 'ala kulli shay'in shahid: and He is, over all things, witness. At-Tabari reads it as testimony for the speaker: Allah is witness to the truth of what I say to you, testifying for me to it, and over everything else besides. Ibn Kathir says He knows all matters: what I am upon in telling of Him that He sent me to you, and what you are upon. The abridged English of Ibn Kathir puts it this way: \"He knows everything about me and the manner in which I am conveying the Message to you, and He knows all about you.\"",
            "bn": "ওয়া হুয়া আলা কুল্লি শাইয়িন শাহীদ: আর তিনি সব কিছুর উপর সাক্ষী। তাবারী একে পড়েন বক্তার পক্ষে সাক্ষ্য হিসেবে: আমি তোমাদের যা বলছি, তার সত্যতার সাক্ষী আল্লাহ। তিনি আমার পক্ষে তার সাক্ষ্য দেন, আর এর বাইরের সব কিছুরও তিনি সাক্ষী। ইবন কাসীর বলেন, তিনি সব বিষয় জানেন। তিনি আমাকে তোমাদের কাছে পাঠিয়েছেন, তাঁর পক্ষ থেকে এ সংবাদ দিতে গিয়ে আমি কোন অবস্থায় আছি, তা তিনি জানেন। তোমরা কোন অবস্থায় আছ, তাও জানেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটি এমন: আমার সম্পর্কে সব কিছু, আর আমি কীভাবে তোমাদের কাছে বাণী পৌঁছে দিচ্ছি, সবই তিনি জানেন, আর তোমাদের সম্পর্কেও সব জানেন।"
          },
          {
            "en": "As-Sa'di draws the consequence. His knowledge encompasses what I call to, he says, so if I were lying, He would seize me with His punishment. In his reading the clause works as evidence. A man who asks no fee has left himself no worldly gain from the message, and a man who calls Allah to witness it has made himself answerable for it before Him. The hearers are not asked to trust the speaker's word alone; the word is set before the Witness.",
            "bn": "সা'দী এর ফলটা টেনে বলেন: আমি যেদিকে ডাকছি, তাঁর জ্ঞান তা ঘিরে আছে। তাই আমি মিথ্যাবাদী হলে তিনি আমাকে তাঁর শাস্তিতে পাকড়াও করতেন। তাঁর পাঠে এ অংশটা নিজেই এক প্রমাণ। যে কোনো ফি চায় না, এ বার্তা থেকে দুনিয়ার কোনো লাভ সে নিজের জন্য রাখেনি। আর যে আল্লাহকে এর সাক্ষী বানায়, সে তাঁর সামনে এর দায় নিজের কাঁধে তুলে নিয়েছে। শ্রোতাদের শুধু বক্তার মুখের কথায় ভরসা করতে বলা হচ্ছে না। কথাটা রাখা হয়েছে সেই সাক্ষীর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Watching Both Sides' Deeds",
          "bn": "দুই পক্ষের আমলের সাক্ষী"
        },
        "p": [
          {
            "en": "Other commentators turn the witness towards deeds on both sides. Al-Qurtubi glosses shahid with three words, raqib, 'alim and hadir: watchful, knowing and present to my deeds and your deeds; nothing is hidden from Him, so He repays all. Al-Muyassar ties the same thought to the reward clause: my wage that I await is only from Allah, who looks upon my deeds and yours; nothing is hidden from Him, and He repays everyone as each deserves. As-Sa'di's second half meets them: He is witness over your deeds too; He will keep them against you, then repay you for them.",
            "bn": "অন্য তাফসীরকারেরা সাক্ষ্যকে ঘুরিয়ে দেন দুই পক্ষের আমলের দিকে। কুরতুবী শাহীদের ব্যাখ্যা দেন তিনটি শব্দে: রাকীব, আলীম, হাযির। অর্থাৎ আমার আমল আর তোমাদের আমলের উপর তিনি নজর রাখেন, তা জানেন, তার সামনে উপস্থিত থাকেন। তাঁর কাছে কিছুই গোপন নয়, তাই তিনি সবাইকে প্রতিদান দেবেন। মুয়াসসার একই ভাবনা জুড়ে দেয় প্রতিদানের অংশের সঙ্গে: যে মজুরির অপেক্ষায় আছি, তা কেবল আল্লাহর কাছে, যিনি আমার আমল আর তোমাদের আমল দেখেন। তাঁর কাছে কিছুই লুকানো নেই, তিনি প্রত্যেককে তার প্রাপ্য অনুযায়ী প্রতিদান দেবেন। সা'দীর ব্যাখ্যার দ্বিতীয় অংশও এখানে এসে মেলে: তিনি তোমাদের আমলেরও সাক্ষী, তা তোমাদের বিরুদ্ধে সংরক্ষণ করবেন, তারপর তার প্রতিদান দেবেন।"
          },
          {
            "en": "So the witness faces two ways, and the commentators keep both. Towards the Messenger ﷺ it vouches for his truthfulness and holds his reward. Towards the hearers it records what they do with the call. Ibn Kathir's phrase holds both in a single breath: what I am upon, and what you are upon. The verse that declined a fee from people closes by naming who keeps the account, for the caller and for those who are called.",
            "bn": "তাহলে সাক্ষ্যের মুখ দুই দিকে, আর তাফসীরকারেরা দুটোই ধরে রাখেন। রাসূল ﷺ-এর দিকে তা তাঁর সত্যবাদিতার পক্ষে সাক্ষ্য দেয়, তাঁর প্রতিদান জমা রাখে। শ্রোতাদের দিকে তা লিখে রাখে, দাওয়াত পেয়ে তারা কী করল। ইবন কাসীরের কথায় দুটো এসেছে এক নিঃশ্বাসে: আমি কিসের উপর আছি, আর তোমরা কিসের উপর আছ। যে আয়াত মানুষের কাছ থেকে ফি নিতে অস্বীকার করল, তার শেষে জানিয়ে দেওয়া হলো হিসাব রাখছেন কে, যিনি ডাকছেন তাঁর জন্যও, যাদের ডাকা হচ্ছে তাদের জন্যও।"
          },
          {
            "en": "The next verse carries the thought on: qul inna rabbi yaqdhifu bil-haqqi 'allamu al-ghuyub, say, indeed my Lord casts the truth, Knower of the unseen. In the grouped passage of his English abridgement that covers 34:47 to 34:50, Ibn Kathir compares it to 40:15, quoted there as \"He sends the Revelation by His command to any of His servants He wills\", and explains that He sends the angel to whomsoever He wills. He who witnesses all things is also He who sends the truth down.",
            "bn": "পরের আয়াত ভাবনাটা আরও এগিয়ে নেয়: কুল ইন্না রাব্বী ইয়াকযিফু বিলহাক্কি আল্লামুল গুয়ূব, বলো, আমার রব সত্য নিক্ষেপ করেন, তিনি অদৃশ্যের মহাজ্ঞানী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৩৪:৪৭ থেকে ৩৪:৫০ একসঙ্গে আলোচিত হয়েছে। সেখানে তিনি এ আয়াতকে মিলিয়ে দেখেন ৪০:১৫ আয়াতের সঙ্গে, যার উদ্ধৃতি সেখানে এভাবে: তিনি নিজের আদেশে তাঁর বান্দাদের মধ্যে যার কাছে ইচ্ছা ওহি পাঠান। ব্যাখ্যায় বলেন, যার কাছে ইচ্ছা তিনি ফেরেশতা পাঠান। যিনি সব কিছুর সাক্ষী, সত্য নাজিলও করেন তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Every Reader",
          "bn": "প্রত্যেক পাঠকের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The grouped passage of Ibn Kathir that covers it does carry narrations, but they belong to 34:49 and 34:50, not to this verse, so none is used here. The verse was spoken to the deniers of Makkah, the mushrikun in Ibn Kathir's word. It reports what they were told, and it licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাজিলের কোনো উপলক্ষও বলেনি। ইবন কাসীরের যে সম্মিলিত অংশে এ আয়াত আছে, তাতে কিছু বর্ণনা আছে ঠিকই, কিন্তু সেগুলো ৩৪:৪৯ ও ৩৪:৫০ আয়াতের, এ আয়াতের নয়। তাই এখানে কোনোটিই নেওয়া হয়নি। আয়াতটি বলা হয়েছিল মক্কার অস্বীকারকারীদের, ইবন কাসীরের ভাষায় মুশরিকদের। তাদের যা বলা হয়েছিল, আয়াতটি তা-ই জানায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "As-Sa'di's obstacle is a statement about the Messenger ﷺ and the suspicion his own people could have held. Whether a teacher, an imam or a preacher today may take a salary is a separate question of law. None of the commentaries fetched here raises it at this verse, and this article does not settle it from these words. What the verse does give every reader is a question to turn inward rather than outward, towards their own motives.",
            "bn": "সা'দী যে বাধার কথা বলেছেন, তা রাসূল ﷺ আর তাঁর নিজের কওমের মনে জাগতে পারা সন্দেহ নিয়ে। আজকের কোনো শিক্ষক, ইমাম বা বক্তা বেতন নিতে পারেন কি না, সেটা ফিকহের আলাদা প্রশ্ন। এখানে সংগ্রহ করা কোনো তাফসীর এ আয়াতে সে প্রশ্ন তোলেনি, আর এ প্রবন্ধও এ আয়াতের কথা দিয়ে তার মীমাংসা করছে না। তবে আয়াতটি প্রত্যেক পাঠকের হাতে একটা প্রশ্ন তুলে দেয়। সে প্রশ্ন অন্যের দিকে নয়, নিজের নিয়তের দিকে ঘোরানোর।"
          },
          {
            "en": "When I speak for what is right, the verse asks what I stand to collect, in money, in thanks or in standing, and whether I would say it the same way with nothing to collect. When I hear what is right, it asks whether I have used a guess about the speaker's gain as a reason not to listen. Here the motive was laid bare before it could be doubted. And over both the speaker and the hearer stands the Witness, who knows what each is upon.",
            "bn": "ভালো কথা বলার সময় আয়াতটি আমাকে জিজ্ঞেস করে: এতে আমি কী আদায় করতে চাই, টাকা, ধন্যবাদ, নাকি মর্যাদা? আদায়ের কিছু না থাকলেও কি একইভাবে বলতাম? আর ভালো কথা শোনার সময় জিজ্ঞেস করে: বক্তার লাভ নিয়ে আন্দাজকে কি আমি না শোনার অজুহাত বানিয়েছি? এখানে মতলবটা সন্দেহ জাগার আগেই খোলাখুলি জানিয়ে দেওয়া হয়েছিল। আর বক্তা ও শ্রোতা দুজনের উপরেই আছেন সেই সাক্ষী, যিনি জানেন কে কোন অবস্থায় আছে।"
          }
        ]
      }
    ]
  },
  "34:49": {
    "sections": [
      {
        "h": {
          "en": "A Verdict After the Charges",
          "bn": "অভিযোগের পরে এক রায়"
        },
        "p": [
          {
            "en": "The verse falls at the end of a long exchange. When Allah's clear signs were recited, the deniers in 34:43 brushed them aside three ways at once: this is only a man who wants to pull you from your fathers' worship, this is only an invented lie, this is only plain magic. A run of commands beginning with Say then answers them, until 34:48 declares that my Lord hurls the truth. Our verse is the verdict that closes the case: the truth has come, and falsehood can neither begin anything nor bring it back.",
            "bn": "আয়াতটি এসেছে এক দীর্ঘ বাদানুবাদের শেষে। ৩৪:৪৩-এ দেখা যায়, আল্লাহর স্পষ্ট আয়াত তিলাওয়াত করা হলে অস্বীকারকারীরা একসঙ্গে তিন দিক থেকে তা উড়িয়ে দিত: এ তো এমন এক লোক, যে তোমাদের বাপদাদার ইবাদত থেকে তোমাদের সরিয়ে দিতে চায়; এ তো মনগড়া মিথ্যা; এ তো নিছক যাদু। এরপর 'বলো' দিয়ে শুরু হওয়া একের পর এক নির্দেশে তাদের জবাব দেওয়া হয়, শেষে ৩৪:৪৮ ঘোষণা করে: আমার রব সত্য ছুড়ে মারেন। আমাদের আয়াতটি সেই রায়, যা মামলার নিষ্পত্তি করে দেয়: সত্য এসে গেছে, আর মিথ্যা নতুন কিছু শুরুও করতে পারে না, ফিরিয়েও আনতে পারে না।"
          },
          {
            "en": "The sentence itself is spare, only a handful of words, and it moves in two beats. First a thing that has happened: the truth has come, arrived, is now present. Then a thing that cannot happen: falsehood can neither originate nor restore. The Prophet ﷺ is told to announce it, not to argue it. By the time a herald says the truth has come, the arguing is behind him; what is left is to name who has won and what the loser can still do, which is nothing.",
            "bn": "বাক্যটি ছোট, মাত্র কয়েকটি শব্দ, আর তা চলে দুই তালে। প্রথমে যা ঘটে গেছে: সত্য এসে গেছে, পৌঁছে গেছে, এখন উপস্থিত। তারপর যা ঘটতে পারে না: মিথ্যা নতুন কিছু শুরুও করতে পারে না, ফিরিয়েও আনতে পারে না। নবী ﷺ-কে বলা হচ্ছে এটা ঘোষণা করতে, তর্ক করতে নয়। ঘোষক যখন বলে সত্য এসে গেছে, তর্ক তখন পেছনে ফেলে আসা। বাকি থাকে শুধু জানিয়ে দেওয়া, কে জিতল আর হেরে যাওয়া পক্ষ এখন কী করতে পারে। উত্তর: কিছুই না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reach of Ḥaqq",
          "bn": "হক শব্দটির ব্যাপ্তি"
        },
        "p": [
          {
            "en": "The commentators read al-ḥaqq, the truth that has come, along a clear range. Qatada, cited by both at-Tabari and al-Qurtubi, says it is the Qur'an. At-Tabari widens this to the Qur'an and the revelation of Allah, since the verse answers those who called the recitation magic and lies. Al-Baghawi names it the Qur'an and Islam together, the message and the whole way of life it brings. On every reading the truth that has arrived is not a mood or a slogan; it is a concrete thing, sent down, that a person can hear, follow and stand on.",
            "bn": "যে 'হক' বা সত্য এসে গেছে, তাফসীরকারেরা তার অর্থ করেছেন কাছাকাছি কয়েকভাবে। তাবারী ও কুরতুবী দুজনেই কাতাদার কথা এনেছেন: এটি কুরআন। তাবারী অর্থটা আরও বড় করে বলেন, কুরআন ও আল্লাহর ওহি, কারণ আয়াতটি তাদেরই জবাব দিচ্ছে, যারা তিলাওয়াতকে যাদু আর মিথ্যা বলেছিল। বাগভী বলেন, কুরআন ও ইসলাম একসঙ্গে: বার্তা, আর সেই বার্তা যে পূর্ণ জীবনব্যবস্থা নিয়ে আসে। কোনো ব্যাখ্যাতেই এই সত্য কোনো মেজাজ বা স্লোগান নয়। এটি বাস্তব জিনিস, আল্লাহর নাজিল করা, যা মানুষ শুনতে পারে, মেনে চলতে পারে, যার উপর দাঁড়াতে পারে।"
          },
          {
            "en": "Ibn Kathir and al-Muyassar add a second note: what has come is the Qur'an and the great Law, the whole revealed order, from God. Al-Qurtubi passes on a grammarian's reading from an-Nahhas, that the sense is the owner of the truth has come, meaning the Book in which the proofs and the arguments are gathered. As-Sa'di draws the picture out: the truth has appeared and become plain, standing like the sun at noon, its authority now in the open. The differences are small, and they point one way: something real has landed, and it is bright enough to end the dispute.",
            "bn": "ইবন কাসীর ও মুয়াসসার আরেকটি কথা যোগ করেন: যা এসেছে তা হলো আল্লাহর পক্ষ থেকে কুরআন ও মহান শরীয়ত, অর্থাৎ নাজিল করা পূর্ণ বিধান। কুরতুবী ব্যাকরণবিদ নাহহাসের একটি ব্যাখ্যা আনেন: অর্থ হলো, হকের মালিক এসে গেছে, মানে সেই কিতাব, যাতে সব প্রমাণ আর যুক্তি জমা আছে। সা'দী ছবিটা ফুটিয়ে তোলেন: সত্য প্রকাশ পেয়েছে, স্পষ্ট হয়ে গেছে, দাঁড়িয়ে আছে দুপুরের সূর্যের মতো, তার কর্তৃত্ব এখন সবার সামনে। পার্থক্যগুলো সামান্য, আর সবগুলোর ইশারা একই দিকে: সত্যিকারের কিছু এসে পৌঁছেছে, আর তা এত উজ্জ্বল যে বিবাদ মিটিয়ে দেয়।"
          },
          {
            "en": "Note the tense as well. Jāʾa is past: the truth has come, not is coming or will come. The commentators treat this as a settled fact, not a forecast. What was once awaited — a Book, a messenger, a clear criterion — is now here, in hand, recited in the open. That is why the deniers' charges in 34:43, that it was only magic or an invented tale, collapse: you can dispute a promise, but the truth being described has already arrived and can be heard. The argument is over because the thing argued about is now present.",
            "bn": "ক্রিয়ার কালটিও লক্ষ করুন। 'জা-আ' অতীত কাল: সত্য এসে গেছে; আসছে বা আসবে, এমন নয়। তাফসীরকারেরা একে মীমাংসিত ঘটনা হিসেবে ধরেন, ভবিষ্যদ্বাণী হিসেবে নয়। একটি কিতাব, একজন রাসূল, স্পষ্ট এক মানদণ্ড: একসময় যার অপেক্ষা ছিল, তা এখন হাতের কাছে, প্রকাশ্যে তিলাওয়াত হচ্ছে। এজন্যই ৩৪:৪৩-এ অস্বীকারকারীদের অভিযোগ, এটা নিছক যাদু বা মনগড়া গল্প, ভেঙে পড়ে। প্রতিশ্রুতি নিয়ে তর্ক করা যায়, কিন্তু যে সত্যের কথা বলা হচ্ছে তা তো এসেই গেছে, কান পাতলেই শোনা যায়। তর্ক শেষ, কারণ যা নিয়ে তর্ক, সেটাই এখন সামনে হাজির।"
          }
        ]
      },
      {
        "h": {
          "en": "A Throw That Shatters",
          "bn": "এক ছোঁড়াতেই চুরমার"
        },
        "p": [
          {
            "en": "The verse before ours sets the scene. In 34:48 the command is, Say, my Lord hurls the truth, He who knows every unseen thing. Ma'arif al-Qur'an pauses on the verb: qadhf means to strike by throwing, and the word is chosen to show what follows the impact. It paints truth as something heavy flung down onto something frail, which shatters on contact. So when the next verse says the truth has come, it has not drifted in. It has been thrown, by the Knower of the unseen, and it lands with force.",
            "bn": "দৃশ্যটা তৈরি করে দেয় আগের আয়াত। ৩৪:৪৮ আয়াতে নির্দেশ: বল, আমার প্রতিপালক সত্য ছুঁড়ে মারেন, যিনি সব অদৃশ্যের খবর জানেন। মাআরিফুল কুরআন এখানে ক্রিয়াটির দিকে বিশেষ নজর দেয়। 'কাযফ' মানে ছুঁড়ে মেরে আঘাত করা, আর এই শব্দ বাছাইয়ের কারণ, আঘাতের পর কী ঘটে তা দেখানো। ছবিটা এমন: ভারী কিছু ছুঁড়ে ফেলা হলো ভঙ্গুর কিছুর উপর, আর ছোঁয়া লাগতেই তা চুরমার হয়ে গেল। তাই পরের আয়াত যখন বলে সত্য এসে গেছে, বুঝতে হবে সত্য ভেসে ভেসে আসেনি। অদৃশ্যের জ্ঞানী নিজে তা ছুঁড়ে মেরেছেন, আর তা আছড়ে পড়েছে প্রবল জোরে।"
          },
          {
            "en": "Ibn Kathir reaches for a sister verse to make the image exact. In 21:18 Allah says, rather, We hurl the truth against falsehood so it crushes it, and at once falsehood is gone. At-Tabari records the same link through Ibn Zayd, who reads my Lord hurls the truth by that verse: God flings the truth onto the false, the false is destroyed, and the true stands. This is why the arrival in our verse is a victory already won. Truth is not pleading for room; it has struck, and falsehood is lying broken.",
            "bn": "ছবিটা নিখুঁত করতে ইবন কাসীর একই ধাঁচের আরেকটি আয়াত টেনে আনেন। ২১:১৮ আয়াতে আল্লাহ বলেন, বরং আমি সত্যকে মিথ্যার উপর ছুঁড়ে মারি, ফলে তা তাকে চূর্ণ করে দেয়, আর তক্ষুনি মিথ্যা নিশ্চিহ্ন হয়ে যায়। তাবারীও ইবন যায়দের সূত্রে এই যোগটা উল্লেখ করেন। ইবন যায়দ 'আমার প্রতিপালক সত্য ছুঁড়ে মারেন' কথাটি ওই আয়াতের আলোয় বোঝেন: আল্লাহ মিথ্যার উপর সত্য ছুঁড়ে মারেন, মিথ্যা ধ্বংস হয়ে যায়, আর সত্য টিকে থাকে। তাই আমাদের আয়াতে সত্যের আসা মানেই জয়, আর সে জয় আগেই হয়ে গেছে। সত্য জায়গা চেয়ে কাকুতি-মিনতি করছে না। আঘাত সে হেনে ফেলেছে, আর মিথ্যা ভেঙেচুরে পড়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood That Cannot Begin",
          "bn": "যে মিথ্যা কিছু শুরুই করতে পারে না"
        },
        "p": [
          {
            "en": "One reading fixes on what falsehood is and says it is the arch-liar himself. At-Tabari explains yubdiʾ as to bring a creation into being: falsehood originates no creation at all. Who is this falsehood? The commentators he follows answer: Iblīs. Qatada reads it so through at-Tabari, al-Qurtubi and al-Baghawi alike, and al-Baghawi adds that this is also the view of Muqātil and al-Kalbī, while others say the falsehood here is the idols. On this reading the line is a flat denial of power: Iblīs, or the idol, creates nobody.",
            "bn": "এক পাঠের নজর মিথ্যার পরিচয়ের দিকে। এই পাঠ বলে, এখানে মিথ্যা মানে স্বয়ং সবচেয়ে বড় মিথ্যাবাদী। তাবারী 'ইউবদিউ'-র অর্থ করেন কোনো সৃষ্টিকে অস্তিত্বে আনা: মিথ্যা কোনো সৃষ্টিরই সূচনা করে না। তাহলে এই মিথ্যা কে? তাবারী যে তাফসীরকারদের অনুসরণ করেন, তাঁদের উত্তর: ইবলীস। তাবারী, কুরতুবী ও বাগভী তিনজনের কাছেই কাতাদার এই ব্যাখ্যা পাওয়া যায়। বাগভী আরও বলেন, মুকাতিল ও কালবীরও এই মত; আবার কেউ কেউ বলেন, এখানে মিথ্যা মানে মূর্তি। এই পাঠে আয়াতটি সোজাসুজি ক্ষমতা অস্বীকার করে: ইবলীস হোক বা মূর্তি, সে কাউকে সৃষ্টি করে না।"
          },
          {
            "en": "The second verb, yuʿīd, extends the denial. At-Tabari glosses it as to bring something back alive after it has perished — resurrection. Qatada's line, in at-Tabari's words, is that Iblīs creates no one and raises no one from the dead. So the two powers the verse strips away are exactly the two that belong to God alone: to originate a creature and to bring it back. Ibn Kathir reports that Qatada and as-Suddī held this Iblīs reading, then adds a careful note: true as it is, he does not think it is what the verse chiefly means here.",
            "bn": "দ্বিতীয় ক্রিয়া 'ইউঈদু' এই অস্বীকারকে আরও এক ধাপ এগিয়ে নেয়। তাবারী এর অর্থ করেন, কোনো কিছু ধ্বংস হয়ে যাওয়ার পর তাকে আবার জীবিত করা, অর্থাৎ পুনরুত্থান। তাবারীর ভাষায় কাতাদার কথা হলো, ইবলীস কাউকে সৃষ্টি করে না, মৃত্যুর পর কাউকে জীবিতও করে না। তাহলে আয়াতটি মিথ্যার কাছ থেকে যে দুটি ক্ষমতা কেড়ে নেয়, ঠিক সে দুটিই কেবল আল্লাহর: কোনো সৃষ্টিকে প্রথমবার অস্তিত্বে আনা, আর তাকে আবার ফিরিয়ে আনা। ইবন কাসীর জানান, কাতাদা ও সুদ্দী এই ইবলীস-পাঠ গ্রহণ করেছেন। তারপর তিনি সাবধানে যোগ করেন: কথাটা সত্য, তবে তাঁর মতে এখানে আয়াতের মূল উদ্দেশ্য এটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Nothing Left Over",
          "bn": "অথবা, কিছুই আর বাকি নেই"
        },
        "p": [
          {
            "en": "The other reading fixes less on who falsehood is and more on what is left of it. Al-Qurtubi notes that the particle mā can be read two ways. Taken as a negation, the sentence says falsehood originates and restores nothing. Taken as a question — what thing? — it asks: now that the truth has come, what is left to falsehood that it could begin again or bring back? The answer is nothing of it remains. He likens it to 69:8, do you see any remnant of them, which means you see none.",
            "bn": "অন্য পাঠের নজর মিথ্যার পরিচয়ে ততটা নয়, যতটা মিথ্যার আর কী বাকি রইল তাতে। কুরতুবী বলেন, 'মা' অব্যয়টি দুইভাবে পড়া যায়। না-বাচক ধরলে অর্থ দাঁড়ায়: মিথ্যা কিছুই শুরু করে না, কিছুই ফিরিয়েও আনে না। প্রশ্নবোধক ধরলে, অর্থাৎ 'কোন জিনিস?', বাক্যটি জিজ্ঞেস করে: সত্য তো এসে গেছে, এখন মিথ্যার আর কী বাকি আছে যা সে নতুন করে শুরু করবে বা ফিরিয়ে আনবে? উত্তর: তার কিছুই আর অবশিষ্ট নেই। তিনি এর তুলনা দেন ৬৯:৮ আয়াতের সঙ্গে: তাদের কোনো অবশিষ্ট কি দেখতে পাও? মানে, একটিও দেখতে পাবে না।"
          },
          {
            "en": "This is the sense Ibn Kathir himself prefers. After truth arrives, he writes, falsehood is left with no speech, no leadership, no word — nothing to say and no standing from which to say it. Al-Muyassar puts it plainly: falsehood has gone and its authority has crumbled, so nothing of it is left to begin or to repeat. As-Sa'di agrees, that its whole matter has collapsed and its rule is finished, so it can neither start nor return. On this reading the verse is less about the devil's limits and more about falsehood's expiry.",
            "bn": "ইবন কাসীর নিজে এই অর্থটিই পছন্দ করেন। তিনি লেখেন, সত্য আসার পর মিথ্যার আর কোনো বক্তব্য থাকে না, নেতৃত্ব থাকে না, একটি কথাও থাকে না। বলার মতো কিছু নেই, বলার মতো অবস্থানও নেই। আল-মুয়াসসার সহজ করে বলে: মিথ্যা বিদায় নিয়েছে, তার দাপট ভেঙে পড়েছে, তাই শুরু করার বা আবার করার মতো তার কিছুই বাকি নেই। সা'দীও একমত: মিথ্যার পুরো ব্যাপারটাই ধসে পড়েছে, তার রাজত্ব শেষ, তাই সে শুরুও করতে পারে না, ফিরেও আসতে পারে না। এই পাঠে আয়াতের কথা শয়তানের সীমা নিয়ে ততটা নয়, যতটা মিথ্যার মেয়াদ ফুরিয়ে যাওয়া নিয়ে।"
          },
          {
            "en": "The two readings need not quarrel. One says the named falsehood — Iblīs or the idol — has no power to create or revive; the other says falsehood as such has nothing left to begin or repeat once truth lands. Ibn Kathir leans to the second and calls the first true but not the main intent; the earlier authorities he cites lean to the first. Either way the line lands in the same place: whatever falsehood is, and however little of it survives, it can make nothing and mend nothing. The verse does not soften; it only chooses where to aim.",
            "bn": "দুই পাঠকে মুখোমুখি দাঁড় করানোর দরকার নেই। এক পাঠ বলে, যে মিথ্যার নাম নেওয়া হয়েছে, ইবলীস হোক বা মূর্তি, তার সৃষ্টি করার বা আবার জীবিত করার ক্ষমতা নেই। অন্য পাঠ বলে, সত্য আছড়ে পড়ার পর মিথ্যার শুরু করার বা আবার করার মতো কিছুই বাকি থাকে না। ইবন কাসীর দ্বিতীয়টির দিকে ঝোঁকেন; প্রথমটিকে তিনি সত্য বলেন, তবে মূল উদ্দেশ্য বলেন না। তাঁর উদ্ধৃত পূর্বসূরিরা ঝোঁকেন প্রথমটির দিকে। যেভাবেই পড়ুন, কথা গিয়ে দাঁড়ায় একই জায়গায়: মিথ্যা যা-ই হোক, তার যত সামান্যই টিকে থাকুক, সে কিছু গড়তে পারে না, কিছু সারাতেও পারে না। আয়াতটি সুর নরম করে না, শুধু বেছে নেয় কোথায় তাক করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside Its Twin Verse",
          "bn": "যমজ আয়াতের পাশে"
        },
        "p": [
          {
            "en": "A reader will hear an echo of another verse. In 17:81 the words run, the truth has come and falsehood has vanished; falsehood was ever bound to vanish. Both verses open with the same proclamation, the truth has come, so they are often read together. But their closings differ, and the difference is the point. The twin verse in 17:81 says falsehood is gone. Our verse goes further and tells us what the gone thing can never do: it cannot begin, and it cannot bring back.",
            "bn": "পাঠক এখানে আরেকটি আয়াতের প্রতিধ্বনি শুনবেন। ১৭:৮১ আয়াতে আছে: সত্য এসে গেছে আর মিথ্যা বিলুপ্ত হয়েছে; মিথ্যা তো বিলুপ্ত হওয়ারই ছিল। দুটি আয়াতই শুরু হয় একই ঘোষণায়, সত্য এসে গেছে, তাই দুটিকে প্রায়ই একসঙ্গে পড়া হয়। কিন্তু দুটির শেষ অংশ আলাদা, আর আসল কথা ওই পার্থক্যেই। যমজ আয়াত ১৭:৮১ বলে, মিথ্যা চলে গেছে। আমাদের আয়াত আরও এগিয়ে যায়। যে মিথ্যা বিদায় নিয়েছে, সে কোন কাজ কোনোদিন পারবে না, তাও জানিয়ে দেয়: সে শুরু করতে পারে না, ফিরিয়েও আনতে পারে না।"
          },
          {
            "en": "Look at the pair of verbs. Yubdiʾ is the first act, to originate, to do a thing for the very first time. Yuʿīd is the repeat, to bring a thing back, to do it again after it has ended. Between them they cover every way a thing can come to be: freshly, or once more. Denying falsehood both is denying it any generative power at all. It cannot author a new lie that will stand, and it cannot resurrect an old one that truth has already buried. That is why the verse closes the matter and does not merely scold it.",
            "bn": "ক্রিয়া দুটির দিকে তাকান। 'ইউবদিউ' হলো প্রথম কাজ: সূচনা করা, কোনো কিছু একেবারে প্রথমবার করা। 'ইউঈদু' হলো পুনরাবৃত্তি: কোনো কিছু ফিরিয়ে আনা, শেষ হয়ে যাওয়ার পর আবার করা। কোনো জিনিস অস্তিত্বে আসার পথ এই দুটিই: হয় নতুন করে, নয়তো আরেকবার। মিথ্যার বেলায় দুটিই অস্বীকার করা মানে, কিছু জন্ম দেওয়ার কোনো ক্ষমতাই তার নেই। সে এমন নতুন মিথ্যা বানাতে পারে না যা টিকে থাকবে। আর যে পুরোনো মিথ্যাকে সত্য আগেই কবর দিয়েছে, তাকেও আবার জাগিয়ে তুলতে পারে না। এজন্যই আয়াতটি শুধু ধমক দিয়ে থামে না, বিষয়টার ইতি টেনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Conquest of Makkah",
          "bn": "মক্কা বিজয়ের দিনে"
        },
        "p": [
          {
            "en": "The verse was once recited as a deed, not only read. Al-Bukhari records, from ʿAbdullāh ibn Masʿūd, that when the Prophet ﷺ entered Mecca on the day of the Conquest there were 360 idols set around the Kaʿba. He began striking them with a stick in his hand, saying, The truth has come and falsehood has vanished; the truth has come, and falsehood can neither begin anything nor bring it back. The report is in Ṣaḥīḥ al-Bukhārī, so it carries his grading of soundness.",
            "bn": "একদিন এই আয়াত শুধু পড়াই হয়নি, কাজে করে দেখানো হয়েছিল। বুখারী আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন: মক্কা বিজয়ের দিন নবী ﷺ যখন মক্কায় প্রবেশ করেন, তখন কাবার চারপাশে ৩৬০টি মূর্তি বসানো ছিল। তিনি হাতের লাঠি দিয়ে সেগুলোতে খোঁচা দিতে দিতে বলছিলেন: সত্য এসে গেছে আর মিথ্যা বিলুপ্ত হয়েছে; সত্য এসে গেছে, আর মিথ্যা কিছু শুরুও করতে পারে না, ফিরিয়েও আনতে পারে না। বর্ণনাটি সহীহ বুখারীতে আছে, অর্থাৎ বুখারী নিজে একে সহীহ বলে গ্রহণ করেছেন।"
          },
          {
            "en": "Ibn Kathir traces the same report through Mujāhid, from Abū Maʿmar, from Ibn Masʿūd, and notes that al-Bukhārī, Muslim, at-Tirmidhī and an-Nasāʾī all carry it. The scene fits the words exactly. The idols were falsehood with nothing behind them, unable to create or to save, and the day they fell the Prophet ﷺ did not argue with them; he announced their end. He paired the vanishing of 17:81 with the impotence of our verse, naming at once what was finished and what it could never do again.",
            "bn": "ইবন কাসীর একই বর্ণনা মুজাহিদ থেকে, তিনি আবু মা'মার থেকে, তিনি ইবন মাসউদ (রাঃ) থেকে উল্লেখ করেন, আর জানান যে বুখারী, মুসলিম, তিরমিযী ও নাসায়ী সবাই এটি বর্ণনা করেছেন। দৃশ্যটি আয়াতের কথার সঙ্গে হুবহু মিলে যায়। মূর্তিগুলো ছিল এমন মিথ্যা, যার পেছনে কিছুই নেই; না পারে সৃষ্টি করতে, না পারে বাঁচাতে। যেদিন সেগুলো ভেঙে পড়ল, নবী ﷺ তাদের সঙ্গে তর্কে যাননি, শুধু তাদের সমাপ্তি ঘোষণা করেছেন। ১৭:৮১ আয়াতের বিলুপ্তির কথার সঙ্গে তিনি জুড়ে দিলেন আমাদের আয়াতের অক্ষমতার কথা। একসঙ্গেই বলে দিলেন, কোনটা শেষ হয়ে গেল, আর সেটা আর কোনোদিন কোন কাজ পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where to Place Your Weight",
          "bn": "ভর রাখবেন কিসের উপর"
        },
        "p": [
          {
            "en": "The verse is a word of steadiness for anyone who feels outnumbered by what is false. Falsehood can be loud, organised, well funded; none of that is the same as power to create. It can borrow time and make noise, but it cannot author a future, and it cannot raise what truth has laid to rest. Measured by what it can actually make, it makes nothing. The believer is asked to see the contest the way the verse sees it, and to stop being impressed by sheer volume.",
            "bn": "মিথ্যার পাল্লা ভারী দেখে যাঁর মনে হয় তিনি সংখ্যায় কম পড়ে গেছেন, তাঁর জন্য এ আয়াত অবিচল থাকার কথা শোনায়। মিথ্যার গলা চড়া হতে পারে, সে সুসংগঠিত হতে পারে, তার টাকার জোরও থাকতে পারে। কিন্তু এর কোনোটাই সৃষ্টি করার ক্ষমতা নয়। সে সময় ধার করতে পারে, শোরগোল তুলতে পারে, কিন্তু কোনো ভবিষ্যৎ গড়তে পারে না। আর সত্য যাকে কবরে শুইয়ে দিয়েছে, তাকে আবার দাঁড় করাতেও পারে না। আসলে সে কী বানাতে পারে, সেই হিসাবে মাপলে দেখা যায়, সে কিছুই বানায় না। মুমিনের কাছে চাওয়া হচ্ছে, আয়াত যেভাবে লড়াইটা দেখে, তিনিও যেন সেভাবে দেখেন, আর শুধু শোরগোলের জোর দেখে মুগ্ধ হওয়া ছেড়ে দেন।"
          },
          {
            "en": "So the question comes home. If falsehood has no future, why do I spend so much of mine defending it, fearing it, or borrowing from it? Every hour I build on something false is built on a thing that cannot begin or return — on rubble. Every hour I build on what has come from God is built on what has already won. The practice is simple to say and slow to live: move my weight, little by little, off what only looks strong and onto what will still be standing when the dust settles.",
            "bn": "তাই প্রশ্নটা এবার নিজের কাছে ফেরে। মিথ্যার যদি কোনো ভবিষ্যৎ না থাকে, তবে আমি কেন আমার ভবিষ্যতের এত বড় অংশ খরচ করি তাকে আগলে রাখতে, তাকে ভয় পেতে, কিংবা তার কাছে ধার নিতে? মিথ্যার উপর গড়া আমার প্রতিটি ঘণ্টা দাঁড়িয়ে আছে এমন কিছুর উপর, যা শুরুও করতে পারে না, ফিরেও আসতে পারে না; এক কথায়, ধ্বংসস্তূপের উপর। আর আল্লাহর কাছ থেকে যা এসেছে, তার উপর গড়া প্রতিটি ঘণ্টা দাঁড়িয়ে আছে এমন কিছুর উপর, যার জয় আগেই হয়ে গেছে। আমলটা মুখে বলা সহজ, জীবনে আনতে সময় লাগে: যা শুধু দেখতে শক্ত, তার উপর থেকে একটু একটু করে নিজের ভর সরিয়ে আনা, আর রাখা তার উপর, যা ধুলো থিতিয়ে গেলেও দাঁড়িয়ে থাকবে।"
          }
        ]
      }
    ]
  },
  "34:50": {
    "sections": [
      {
        "h": {
          "en": "A Charge Behind the Sentence",
          "bn": "কথাটির পেছনের অভিযোগ"
        },
        "p": [
          {
            "en": "Qul in dalaltu fa-innama adillu 'ala nafsi: say, if I go astray, I go astray only against myself. A sentence like this needs its setting, and two commentators supply it. Al-Baghawi says the disbelievers of Makkah used to tell the Prophet ﷺ: you went astray when you left the religion of your fathers. Al-Qurtubi reports the same charge in nearly the same words. So the word astray enters the conversation from their side. The verse takes it up because they had thrown it, and answers them in the term they chose.",
            "bn": "কুল ইন দালালতু ফাইন্নামা আদিল্লু আলা নাফসী: বলো, আমি যদি পথ হারাই, তবে তা কেবল আমার নিজেরই বিরুদ্ধে। এমন কথা বুঝতে হলে পেছনের ঘটনাটা জানা চাই, আর দুজন তাফসীরকার তা জানিয়ে দেন। বাগাভী বলেন, মক্কার কাফেররা নবী ﷺ-কে বলত: বাপ-দাদার ধর্ম ছেড়ে তুমি পথ হারিয়েছ। কুরতুবীও প্রায় একই ভাষায় অভিযোগটি আনেন। তাহলে 'পথহারা' শব্দটা আলাপে ঢুকেছে তাদের দিক থেকে। শব্দটা তারা ছুঁড়েছিল বলেই আয়াত তা হাতে তুলে নেয়, আর তাদের বেছে নেওয়া শব্দ দিয়েই জবাব দেয়।"
          },
          {
            "en": "The charge fits its place in the surah. In 34:43 he was called a man bent on turning people from what their fathers worshipped. As-Sa'di reads our verse against that kind of talk. The truth of the call had become clear, he says, while those who denied it kept accusing the Messenger ﷺ of straying. So they were told the truth and shown that they could not resist it, and told that this accusation harms the truth in nothing and pushes back nothing of what he brought. Neither al-Baghawi nor al-Qurtubi gives a chain for the taunt; they offer it as background.",
            "bn": "সূরার ভেতরে অভিযোগটির জায়গাও মেলে। ৩৪:৪৩ আয়াতে তাঁকে বলা হয়েছিল এমন এক লোক, যে মানুষকে বাপ-দাদার উপাস্য থেকে সরাতে চায়। সা'দী আয়াতটি পড়েন এ ধরনের কথারই জবাব হিসেবে। তিনি বলেন, দাওয়াতের সত্যতা তখন পরিষ্কার হয়ে গেছে, তবু অস্বীকারকারীরা রাসূল ﷺ-কে পথহারা বলেই যাচ্ছিল। তাই তাদের সামনে সত্য খুলে ধরা হলো, দেখিয়ে দেওয়া হলো যে তা ঠেকানোর সাধ্য তাদের নেই। জানিয়ে দেওয়া হলো, এই অপবাদে সত্যের কোনো ক্ষতি হয় না, তাঁর আনা কোনো কিছুও আটকে যায় না। বাগাভী বা কুরতুবী কেউই কটাক্ষটির কোনো সনদ দেননি; তাঁরা তা এনেছেন পটভূমি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Supposed, Never Admitted",
          "bn": "ধরে নেওয়া, মেনে নেওয়া নয়"
        },
        "p": [
          {
            "en": "Does the if concede anything? As-Sa'di closes that door himself. In the middle of his paraphrase he stops to say wa-hashahu min dhalik, far be that from him, and names what the sentence is doing: it speaks 'ala sabil at-tanazzul fi l-mujadala, by way of coming down to the opponent's ground in an argument. A false premise is allowed to stand for a moment, only so that the listener can see how little it would give him. The Prophet ﷺ is granting them a line of reasoning, not a fact about himself.",
            "bn": "'যদি' বলায় কি কিছু মেনে নেওয়া হলো? সা'দী নিজেই সে দরজা বন্ধ করে দেন। আয়াতের অর্থ বলতে বলতে মাঝপথে থেমে তিনি বলেন, ওয়া হাশাহু মিন যালিক: এ থেকে তিনি বহু দূরে, পবিত্র। তারপর বলে দেন বাক্যটি আসলে কী করছে। এ কথা বলা হচ্ছে আলা সাবীলিত তানাযযুলি ফিল মুজাদালাহ, অর্থাৎ তর্কে প্রতিপক্ষের জায়গায় নেমে এসে। একটা ভুল কথাকে মুহূর্তের জন্য দাঁড়াতে দেওয়া হয়, যাতে শ্রোতা দেখতে পায় তা থেকে তার কত কম লাভ। নবী ﷺ এখানে তাদের যুক্তির খাতিরে একটা কথা ধরে নিচ্ছেন, নিজের সম্পর্কে কোনো তথ্য দিচ্ছেন না।"
          },
          {
            "en": "Al-Qurtubi makes the same point with two words. His paraphrase runs: say, Muhammad, if I have gone astray as you claim, then I go astray only against myself. Kama taz'umun, as you claim, keeps the claim in their mouths. At-Tabari and the Muyassar explain the condition without a remark of this kind; at-Tabari spells it out as straying from guidance and travelling a road other than the truth, and he too leaves it inside the if. The reflection on 6:15 looks at another condition that the Prophet ﷺ was told to speak about himself.",
            "bn": "কুরতুবী একই কথা বলেন মাত্র দুটি শব্দে। তাঁর ভাষায় অর্থ দাঁড়ায়: বলো, হে মুহাম্মদ, তোমাদের দাবিমতো আমি যদি পথ হারিয়ে থাকি, তবে তা কেবল আমার নিজেরই বিরুদ্ধে। কামা তাযউমূন, 'তোমরা যেমন দাবি করো', কথাটা দাবিটিকে তাদের মুখেই রেখে দেয়। তাবারী আর মুয়াসসার শর্তটির অর্থ বলেন এমন কোনো মন্তব্য ছাড়াই। তাবারী খুলে বলেন: হিদায়াত থেকে সরে গিয়ে সত্য ছাড়া অন্য পথে চলা। তবে তিনিও কথাটিকে 'যদি'র ভেতরেই রাখেন। নবী ﷺ-কে নিজের সম্পর্কে আরেকটি শর্তের কথা বলতে বলা হয়েছিল, ৬:১৫ আয়াতের আলোচনায় তা এসেছে।"
          },
          {
            "en": "The plain statement stands elsewhere, and it uses the same verb. Ma dalla sahibukum wa-ma ghawa, says 53:2: your companion has not strayed, nor has he erred. At-Tabari explains there that he has not swerved from the truth or left it, but is upon uprightness and soundness; Ibn Kathir calls the verse a testimony for the Messenger ﷺ that he follows the truth and is not astray. So the supposition of 34:50 has to be read beside a denial that carries an oath. The reflection on 53:2 follows that verse word by word.",
            "bn": "সোজাসুজি কথাটা আছে অন্য জায়গায়, আর সেখানে ক্রিয়াটিও একই। ৫৩:২ আয়াতে বলা হয়েছে, মা দাল্লা সাহিবুকুম ওয়ামা গাওয়া: তোমাদের সঙ্গী পথ হারাননি, বিপথেও যাননি। সেখানে তাবারী বোঝান, তিনি সত্য থেকে সরেননি, তা ছেড়েও যাননি; তিনি আছেন সরল ও সঠিক পথে। ইবন কাসীর আয়াতটিকে বলেন রাসূল ﷺ-এর পক্ষে এক সাক্ষ্য: তিনি সত্যের অনুসারী, পথহারা নন। তাই ৩৪:৫০ আয়াতের ধরে নেওয়া কথাটি পড়তে হবে শপথ দিয়ে করা সেই অস্বীকৃতির পাশে রেখে। ৫৩:২ আয়াতের আলোচনায় সেটির প্রতিটি শব্দ ধরে কথা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Loss It Would Be",
          "bn": "ক্ষতিটা হতো কার"
        },
        "p": [
          {
            "en": "'Ala nafsi, against myself: what would fall on him in the case supposed? Two answers are given. At-Tabari says harm: the damage of straying from guidance would be on my own self. Al-Baghawi, al-Qurtubi and the Muyassar say sin: the ithm of my straying would be on my own self. The first looks at what a wrong road does to the one who walks it, the second at what he must answer for. None of them argues against the other gloss, and on either one the weight rests on a single person.",
            "bn": "আলা নাফসী, আমার নিজের বিরুদ্ধে। যে অবস্থাটা ধরে নেওয়া হলো, তাতে তাঁর উপর কী এসে পড়ত? উত্তর এসেছে দুই রকম। তাবারী বলেন ক্ষতি: হিদায়াত থেকে সরে যাওয়ার ক্ষতি পড়ত আমার নিজেরই উপর। বাগাভী, কুরতুবী আর মুয়াসসার বলেন গুনাহ: পথ হারানোর গুনাহ পড়ত আমার নিজেরই উপর। প্রথম অর্থ দেখে, ভুল পথ পথিকের কী দশা করে। দ্বিতীয় অর্থ দেখে, তাকে কিসের জবাব দিতে হয়। কেউই অন্য অর্থটির বিরুদ্ধে কিছু বলেননি। দুই অর্থেই বোঝাটা থাকে একজন মানুষের কাঁধে।"
          },
          {
            "en": "The measure is not peculiar to him. In 39:41 it is laid on everyone: whoever is guided, it is for his own self, and whoever strays, strays only against it. At-Tabari says there that such a person drives ruin and destruction towards himself, and as-Sa'di that he harms Allah in nothing. The reflections on 17:15 and 27:92 follow the same rule. What 34:50 adds is the speaker. The Messenger ﷺ, who announces this measure to others, is told to state it about himself too, and to do so in front of the people accusing him.",
            "bn": "এই মাপকাঠি শুধু তাঁর জন্য নয়। ৩৯:৪১ আয়াতে তা রাখা হয়েছে সবার উপর: যে সঠিক পথ ধরে, সে তা ধরে নিজেরই জন্য; আর যে পথ হারায়, সে হারায় কেবল নিজেরই বিরুদ্ধে। সেখানে তাবারী বলেন, এমন মানুষ ধ্বংস আর বিনাশকে নিজের দিকেই টেনে আনে। সা'দী বলেন, সে আল্লাহর কোনো ক্ষতি করে না। ১৭:১৫ ও ২৭:৯২ আয়াতের আলোচনায় এই নিয়মটিই এসেছে। ৩৪:৫০ এতে যোগ করে বক্তাকে। যে রাসূল ﷺ অন্যদের এই মাপকাঠি শোনান, তাঁকেই বলা হলো কথাটা নিজের বেলায়ও বলতে, তাও তাঁকে যারা দোষ দিচ্ছে, তাদেরই সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof That Does Not Lean",
          "bn": "যে প্রমাণ কারও মুখাপেক্ষী নয়"
        },
        "p": [
          {
            "en": "As-Sa'di says how far such straying would reach. Were it so, it would be confined to himself and not pass over to anyone else. The rest of this paragraph is our own inference from his words, not his. The reply leaves the accusers with very little. Even if everything they said about him were granted, it would give them no reason to refuse the truth they had been shown, and the message would still be standing in front of them, unanswered. They had been talking about the man; the sentence leaves them facing what he brought.",
            "bn": "সেই পথ হারানো কত দূর গড়াত, সা'দী তা বলে দেন। তেমন কিছু হলেও তা তাঁর নিজের মধ্যেই আটকে থাকত, অন্য কারও দিকে যেত না। এই অনুচ্ছেদের বাকিটুকু তাঁর কথা থেকে আমাদের নিজেদের বোঝা, তাঁর বক্তব্য নয়। জবাবটির পর অভিযোগকারীদের হাতে আর তেমন কিছু থাকে না। তাঁর সম্পর্কে তাদের সব কথা মেনে নিলেও, যে সত্য তাদের দেখানো হয়েছে তা ফিরিয়ে দেওয়ার কোনো কারণ তাতে মেলে না। বার্তাটি তখনো তাদের সামনে দাঁড়িয়ে, জবাবহীন। তারা কথা বলছিল মানুষটিকে নিয়ে; বাক্যটি তাদের দাঁড় করিয়ে দেয় তাঁর আনা বার্তার মুখোমুখি।"
          },
          {
            "en": "Al-Qurtubi also passes on another way to connect the verse, opening it with qila, it is said. It ties our verse not to the taunt but to 34:48, where the Lord hurls the truth. The sense is then: say, my Lord casts the truth and makes the proof clear, and the straying of whoever strays does not cancel the proof. Had I strayed, I would have harmed myself; it would not have cancelled Allah's proof. And if I am guided, that is Allah's favour, since He made me firm upon the proof.",
            "bn": "আয়াতটিকে আগের কথার সঙ্গে জোড়ার আরেকটি পথও কুরতুবী জানান, শুরু করেন 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে। এখানে সংযোগটা কটাক্ষের সঙ্গে নয়, ৩৪:৪৮ আয়াতের সঙ্গে, যেখানে রব সত্যকে ছুঁড়ে মারেন। তখন অর্থ দাঁড়ায়: বলো, আমার রব সত্য ছুঁড়ে দেন, প্রমাণ পরিষ্কার করে দেন, আর কারও পথ হারানোয় সেই প্রমাণ বাতিল হয় না। আমি পথ হারালে নিজের ক্ষতি করতাম, আল্লাহর প্রমাণ তাতে বাতিল হতো না। আর আমি যদি সঠিক পথে থাকি, তবে তা আল্লাহর অনুগ্রহ, কারণ তিনিই আমাকে প্রমাণের উপর অটল রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Second Half Changes Shape",
          "bn": "দ্বিতীয় অর্ধেকের গড়ন আলাদা"
        },
        "p": [
          {
            "en": "Wa-ini htadaytu fa-bima yuhi ilayya rabbi: and if I am guided, it is by what my Lord reveals to me. After the first half a listener might expect a mirror: if I stray, against myself; if I am guided, for myself. That is how 39:41 is balanced. Here the two halves do not match. Straying is traced to the self, guidance to the Lord. As-Sa'di fills in what is being disowned: that is not from myself, nor from my might and my strength; my guidance is only by what my Lord reveals to me.",
            "bn": "ওয়া ইনিহতাদাইতু ফাবিমা ইউহী ইলাইয়া রাব্বী: আর আমি যদি সঠিক পথে থাকি, তবে তা আমার রব আমার কাছে যে ওহী পাঠান তারই কারণে। প্রথম অর্ধেক শুনে শ্রোতা হয়তো ভাববে, পরেরটাও হবে তারই আয়না: পথ হারালে নিজের বিরুদ্ধে, পথ পেলে নিজের জন্য। ৩৯:৪১ আয়াতে দুই দিক এভাবেই মেলানো। এখানে দুই অর্ধেক সেভাবে মেলে না। পথ হারানোর দায় যায় নিজের দিকে, হিদায়াতের কৃতিত্ব যায় রবের দিকে। কোন দাবি ছেড়ে দেওয়া হচ্ছে, সা'দী তা বলে দেন: এ আমার নিজের থেকে নয়, আমার শক্তি-সামর্থ্য থেকেও নয়; আমার হিদায়াত কেবল রবের পাঠানো ওহীর মাধ্যমে।"
          },
          {
            "en": "Ibn Kathir gathers the whole verse under one rule. All good is from Allah; in the revelation and clear truth that He has sent down lie guidance, clarity and right direction; and whoever goes astray does so from his own self. He words this for people in general, whoever they may be, and does not turn it into a remark about the Prophet ﷺ. The reflection on 4:79 studies a verse built on a similar contrast, where good is from Allah and harm from oneself, along with the questions that contrast raises.",
            "bn": "ইবন কাসীর পুরো আয়াতকে একটি নিয়মের নিচে আনেন। সব কল্যাণ আল্লাহর কাছ থেকে। তিনি যে ওহী আর স্পষ্ট সত্য নাযিল করেছেন, তাতেই আছে হিদায়াত, ব্যাখ্যা আর সঠিক দিশা। আর যে পথ হারায়, সে হারায় নিজের দিক থেকেই। কথাটা তিনি বলেন সাধারণভাবে, যে কোনো মানুষের জন্য; নবী ﷺ সম্পর্কে মন্তব্য বানান না। ৪:৭৯ আয়াতেও কাছাকাছি একটা বৈপরীত্য আছে, যেখানে কল্যাণ আল্লাহর কাছ থেকে আর অকল্যাণ নিজের থেকে। তা থেকে যেসব প্রশ্ন ওঠে, সেই আয়াতের আলোচনায় সেগুলো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Revelation and the Strength to Follow",
          "bn": "ওহী, আর তা মেনে চলার শক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di adds a line that opens the verse to its readers. The revelation is the substance of my guidance, he paraphrases, just as it is the substance of the guidance of others. What follows is our own reflection on that line. Revelation comes to the Messenger ﷺ and to no one else in that audience, yet what guides him is the very thing he recites to all of them. He claims no private store of insight that he is keeping back. Whoever wants to be guided as he was is being pointed to the same source, already spoken aloud in their hearing.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা আয়াতটিকে পাঠকের জন্যও খুলে দেয়। তাঁর ভাষায়, ওহীই আমার হিদায়াতের উপাদান, যেমন তা অন্যদের হিদায়াতেরও উপাদান। এর পরের কথাগুলো ওই বাক্য নিয়ে আমাদের নিজেদের ভাবনা। ওই শ্রোতাদের মধ্যে ওহী আসে কেবল রাসূল ﷺ-এর কাছে। অথচ যা তাঁকে পথ দেখায়, ঠিক সেটাই তিনি সবাইকে পড়ে শোনান। নিজের কাছে গোপন কোনো জ্ঞান জমিয়ে রেখেছেন, এমন দাবি তিনি করেন না। তাঁর মতো হিদায়াত যে পেতে চায়, তাকে দেখিয়ে দেওয়া হচ্ছে সেই একই উৎস, যা তাদের সামনেই উঁচু গলায় পড়া হয়ে গেছে।"
          },
          {
            "en": "What is it that his Lord reveals? Al-Baghawi answers: of the Qur'an and wisdom. Al-Qurtubi says: of wisdom and clear explanation. At-Tabari keeps the general word, Allah's revelation which He reveals to me, and sets a second gift beside it: His tawfiq, the success He grants, in staying upright upon the road of truth and the path of guidance. He has already explained being guided as having gone straight upon the truth. So in his account the message shows the road, and walking it straight is also something given.",
            "bn": "তাঁর রব কী ওহী করেন? বাগাভী উত্তর দেন: কুরআন ও হিকমাহ। কুরতুবী বলেন: হিকমাহ ও স্পষ্ট বর্ণনা। তাবারী কথাটা সাধারণই রাখেন, আল্লাহর ওহী যা তিনি আমার কাছে পাঠান। তারপর এর পাশে বসান আরেকটি দান: তাঁর তাওফীক, সত্যের রাস্তা আর হিদায়াতের পথে সোজা থাকার সামর্থ্য। হিদায়াত পাওয়ার অর্থও তিনি আগেই বলেছেন: সত্যের উপর সোজা হয়ে চলা। তাঁর ব্যাখ্যায় তাহলে বার্তা পথ দেখায়, আর সেই পথে সোজা হাঁটতে পারাটাও পাওয়া জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud Marks His Opinion",
          "bn": "ইবন মাসঊদ নিজের মতকে চিনিয়ে দেন"
        },
        "p": [
          {
            "en": "Ibn Kathir illustrates the verse with a Companion's habit of speech. 'Abdullah ibn Mas'ud (RA) was asked about a wife whose dower had never been fixed. He said he would answer by his own opinion: if it was correct it was from Allah, and if it was a mistake it was from himself and from the Shaytan, with Allah and His Messenger free of it. The sentence is built like the verse, with credit sent upward and error kept at home. These are the words of Ibn Mas'ud, not a hadith of the Prophet ﷺ.",
            "bn": "আয়াতটি বোঝাতে ইবন কাসীর আনেন একজন সাহাবীর কথা বলার ধরন। আবদুল্লাহ ইবন মাসঊদ (রাঃ)-কে এমন এক স্ত্রীর ব্যাপারে জিজ্ঞেস করা হয়, যার মোহর ঠিক করা হয়নি। তিনি বলেন, এ নিয়ে তিনি নিজের মত দেবেন। তা ঠিক হলে আল্লাহর পক্ষ থেকে, ভুল হলে তাঁর নিজের আর শয়তানের পক্ষ থেকে; আল্লাহ ও তাঁর রাসূল তা থেকে মুক্ত। বাক্যটির গড়ন আয়াতের মতোই: কৃতিত্ব যায় উপরের দিকে, ভুল থাকে নিজের কাছে। এ কথা ইবন মাসঊদের, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "Sunan Abi Dawud (2116) carries the event at more length. People kept coming to him about it for a month, or many times, before he gave his view. Then, in the published English, he said: \"If it is erroneous, that is from me and from Satan. Allah and His Apostle are free from its responsibility.\" Some men of Ashja' stood up and testified that the Prophet ﷺ had judged a case among them in the same way, and Ibn Mas'ud was very pleased. The entry shows no grading from Abu Dawud.",
            "bn": "সুনানে আবু দাউদে (২১১৬) ঘটনাটি আরও বিস্তারিত আছে। মত দেওয়ার আগে লোকে এ নিয়ে তাঁর কাছে এক মাস ধরে, কিংবা বহুবার, আসা-যাওয়া করেছিল। শেষে তিনি বলেন: \"আর যদি ভুল হয়, তবে তা আমার আর শয়তানের পক্ষ থেকে; আল্লাহ ও তাঁর রাসূল তা থেকে মুক্ত\" (আমাদের অনুবাদ)। তখন আশজা গোত্রের কয়েকজন দাঁড়িয়ে সাক্ষ্য দেন, তাঁদের এক ঘটনায় নবী ﷺ ঠিক এমন ফয়সালাই দিয়েছিলেন। শুনে ইবন মাসঊদ ভীষণ খুশি হন। বর্ণনাটির সঙ্গে আবু দাউদের কোনো মান উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing Both Sides, Near to Each",
          "bn": "দুই পক্ষই শোনেন, দুজনেরই কাছে"
        },
        "p": [
          {
            "en": "Innahu sami'un qarib: He is Hearing, Near. At-Tabari keeps the ending inside the dispute. My Lord hears what I say to you and preserves it, and it is He who will repay me for my truthfulness in it. Nor is He far from me, so that hearing what I say, what you say and what others say should be hard for Him. He is near to every speaker and hears all that he utters, nearer to him than the jugular vein, the phrase of 50:16. The accusation and the answer were both heard.",
            "bn": "ইন্নাহু সামীউন কারীব: তিনি সব শোনেন, তিনি কাছেই। তাবারী শেষ কথাটিকেও রাখেন ওই বিতর্কের ভেতরে। আমি তোমাদের যা বলি, আমার রব তা শোনেন ও সংরক্ষণ করেন, আর এতে আমার সত্যবাদিতার প্রতিদান তিনিই দেবেন। তিনি আমার থেকে দূরেও নন যে আমার কথা, তোমাদের কথা আর অন্যদের কথা শোনা তাঁর জন্য কঠিন হবে। প্রত্যেক বক্তার তিনি কাছে, সে যা উচ্চারণ করে সবই শোনেন; তার ঘাড়ের শিরার চেয়েও তিনি কাছে, যে কথা আছে ৫০:১৬ আয়াতে। অভিযোগ আর জবাব, দুটোই তাহলে শোনা হচ্ছিল।"
          },
          {
            "en": "Others turn towards the one who calls on Him. Al-Qurtubi: He hears whoever calls Him and is near in answering. As-Sa'di: He hears all words and sounds, and is near to whoever calls Him, asks Him and worships Him. The Muyassar joins both: He hears what I say to you, and is near to whoever calls and asks. Ibn Kathir recalls here a report of Abu Musa (RA), found in the two Sahihs, in which travellers raising their voices are told that the One they call is neither deaf nor absent. Its wording is in the reflection on 2:186.",
            "bn": "অন্যরা মুখ ফেরান তাঁকে যে ডাকে তার দিকে। কুরতুবী বলেন, যে তাঁকে ডাকে তার কথা তিনি শোনেন, আর সাড়া দিতে তিনি কাছেই। সা'দী বলেন, সব কথা, সব আওয়াজ তিনি শোনেন; আর যে তাঁকে ডাকে, তাঁর কাছে চায়, তাঁর ইবাদত করে, তিনি তার কাছে। মুয়াসসার দুটোকে মেলায়: আমি তোমাদের যা বলি তা তিনি শোনেন, আর যে ডাকে ও চায় তার তিনি কাছে। ইবন কাসীর এখানে আবু মূসা (রাঃ)-এর একটি বর্ণনা মনে করিয়ে দেন, যা দুই সহীহ গ্রন্থেই আছে। সেখানে উঁচু গলায় ডাকতে থাকা মুসাফিরদের জানানো হয়, যাঁকে তারা ডাকছে তিনি বধিরও নন, অনুপস্থিতও নন। বর্ণনাটির ভাষা আছে ২:১৮৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Someone Calls Me Lost",
          "bn": "কেউ যখন আমাকে পথহারা বলে"
        },
        "p": [
          {
            "en": "These words were given to the Prophet ﷺ for a particular exchange, with the people of Makkah who denied him. They record what was said to them and license nothing against any living person or community. Nor do they hand anyone a phrase for brushing off advice, as if my mistakes were nobody's concern. It was he who was advising them, and he was answering an accusation. A believer who is corrected borrows the calm of the sentence, not an excuse from it.",
            "bn": "কথাগুলো নবী ﷺ-কে দেওয়া হয়েছিল নির্দিষ্ট এক আলাপের জন্য, মক্কার যে লোকেরা তাঁকে অস্বীকার করছিল তাদের সঙ্গে। তাদের কী বলা হয়েছিল, আয়াত তা জানায়; আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। নসীহত উড়িয়ে দেওয়ার বুলিও এতে নেই, যেন আমার ভুল নিয়ে কারও কিছু বলার নেই। নসীহত তো করছিলেন তিনিই, আর জবাব দিচ্ছিলেন এক অপবাদের। কেউ ভুল ধরিয়ে দিলে মুমিন এই বাক্য থেকে নেবে এর শান্ত ভাবটা, অজুহাত নয়।"
          },
          {
            "en": "So the verse leaves some work to do. When I am told that I am wrong, can I say suppose I am, and look, before I defend myself? When I give a view on a matter of religion, do I say clearly that it is only my view? When something in my worship goes well, do I remember by what I was guided to it, and go back to that revelation for more? And when an argument grows loud, do I speak as if I knew that He who hears is near to both of us?",
            "bn": "আয়াতটি তাই আমার হাতে কিছু কাজ দিয়ে যায়। কেউ যখন বলে আমি ভুল করছি, নিজের পক্ষে দাঁড়ানোর আগে আমি কি বলতে পারি, ধরা যাক তা-ই, আর একবার ফিরে দেখতে পারি? দ্বীনের কোনো বিষয়ে মত দিলে আমি কি পরিষ্কার করে বলি যে এটা শুধু আমার মত? ইবাদতে কিছু ভালো হলে কি মনে রাখি কিসের মাধ্যমে সেই পথ পেয়েছিলাম, আর আরও পাওয়ার জন্য সেই ওহীর কাছেই ফিরে যাই? আর তর্ক যখন চড়া হয়ে ওঠে, আমি কি এমন মানুষের মতো কথা বলি, যে জানে সর্বশ্রোতা আমাদের দুজনেরই কাছে?"
          }
        ]
      }
    ]
  },
  "34:51": {
    "sections": [
      {
        "h": {
          "en": "Five Replies, Then a Sight",
          "bn": "পাঁচটি জবাব, তারপর এক দৃশ্য"
        },
        "p": [
          {
            "en": "Five verses in a row, 34:46 to 34:50, begin with qul, say. The Prophet ﷺ is handed answer after answer for the people who denied him. In 34:51 no new answer is dictated. The speech turns to him instead: wa-law tara idh fazi'u, and if you could see, when they are terrified. Then fa-la fawta, no escape, and wa-ukhidhu min makanin qarib, they are seized from a place near. The verse is ten Arabic words long. The argument has stopped; now there is something to look at.",
            "bn": "৩৪:৪৬ থেকে ৩৪:৫০, পরপর পাঁচটি আয়াত শুরু হয়েছে 'কুল' দিয়ে: বলো। যারা নবী ﷺ-কে মিথ্যা বলছিল, তাদের জন্য তাঁর হাতে একের পর এক জবাব তুলে দেওয়া হয়েছে। ৩৪:৫১ আয়াতে এসে নতুন কোনো জবাব শেখানো হয় না। কথা এবার ঘুরে যায় তাঁর নিজের দিকে: ওয়ালাও তারা ইয ফাযিঊ, তুমি যদি দেখতে, যখন তারা আতঙ্কিত হবে। তারপর ফালা ফাওতা, কোনো রেহাই নেই। ওয়া উখিযূ মিম মাকানিন কারীব, আর তাদের ধরা হবে কাছের জায়গা থেকে। আয়াতে শব্দ মোট দশটি। তর্ক থেমে গেছে, এখন শুধু চেয়ে দেখার পালা।"
          },
          {
            "en": "The sentence says if and never says then. Al-Baghawi notes that something has been left out and supplies it: you would have seen a matter to take a lesson from. The Muyassar has: you would have seen a tremendous matter. As-Sa'di piles up words: an appalling matter, a dreadful sight, a grim state. The same unfinished opening stands in 34:31, and the reflection on 6:27 explains what such a silence does. Al-Baghawi's completion adds a purpose: the sight is meant to teach.",
            "bn": "বাক্যে 'যদি' আছে, 'তাহলে' নেই। বাগাভী ধরিয়ে দেন যে এখানে কিছু কথা উহ্য আছে, আর নিজেই তা পূরণ করেন: তুমি দেখতে এমন এক ব্যাপার, যা থেকে শিক্ষা নিতে। মুয়াসসারের পূরণ: তুমি দেখতে এক বিরাট ব্যাপার। সা'দী একের পর এক শব্দ সাজান: ভয়াবহ ব্যাপার, বীভৎস দৃশ্য, বিকট অবস্থা। এমন অসমাপ্ত 'তুমি যদি দেখতে' আছে ৩৪:৩১ আয়াতেও। এই নীরবতা শ্রোতার মনে কী করে, তা আছে ৬:২৭ আয়াতের আলোচনায়। বাগাভীর পূরণে বাড়তি পাওয়া যায় উদ্দেশ্যটুকু: দৃশ্যটা শেখানোর জন্য।"
          },
          {
            "en": "Who is the you? At-Tabari and Ibn Kathir both add a name: O Muhammad. The Muyassar writes O Messenger. As-Sa'di begins there and then widens it: O Messenger, and whoever stands in your place. The verse speaks first to a man whose sanity his own people had questioned (34:46), and lets him see where their confidence ends. On as-Sa'di's wording, others may stand beside him and look at the same scene.",
            "bn": "এই 'তুমি' কে? তাবারী ও ইবন কাসীর দুজনেই একটি নাম যোগ করে উত্তর দেন: হে মুহাম্মাদ, তুমি যদি দেখতে। মুয়াসসারের ভাষায়, হে রাসূল। সা'দীও সেখান থেকেই শুরু করেন, তারপর পরিধি বাড়ান: হে রাসূল, আর যে তোমার জায়গায় দাঁড়ায়। আয়াতটি সবার আগে এমন একজনের উদ্দেশে বলা, যাঁর সুস্থতা নিয়ে তাঁর নিজের লোকেরাই প্রশ্ন তুলেছিল (৩৪:৪৬)। তাদের সেই আত্মবিশ্বাস কোথায় গিয়ে ফুরায়, আয়াত তাঁকে তা দেখিয়ে দেয়। আর সা'দীর কথা ধরলে অন্যরাও তাঁর পাশে দাঁড়িয়ে একই দৃশ্যের দিকে তাকাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Terror, or Answering a Cry",
          "bn": "আতঙ্ক, নাকি ডাকে সাড়া"
        },
        "p": [
          {
            "en": "Fazi'u: they were terrified. As-Sa'di says what it is they see. They are terrified when they have seen the punishment, what the messengers had told them of it, and what they had denied. What frightens them had been described to them beforehand. Al-Qurtubi introduces the verse in the same spirit: it tells of the disbelievers at a time when they are driven to know the truth. The surah has used this root once already. In 34:23 terror is lifted from hearts; here no lifting is mentioned.",
            "bn": "ফাযিঊ: তারা আতঙ্কিত হলো। কী দেখে, সা'দী তা বলে দেন। তারা আতঙ্কিত হয় যখন দেখতে পায় আযাব, সে সম্পর্কে রাসূলরা তাদের যা জানিয়েছিলেন, আর যা তারা মিথ্যা বলে উড়িয়ে দিয়েছিল। অর্থাৎ যা দেখে এত ভয়, তার বর্ণনা তারা আগেই শুনেছে। কুরতুবীও আয়াতের আলোচনা শুরু করেন এই সুরে: এখানে আছে কাফিরদের সেই সময়ের অবস্থা, যখন সত্যকে চিনতে তারা বাধ্য। একই ধাতুর শব্দ এ সূরায় আগেও একবার এসেছে। ৩৪:২৩ আয়াতে অন্তর থেকে আতঙ্ক সরিয়ে দেওয়ার কথা আছে। এখানে সরানোর কোনো কথা নেই।"
          },
          {
            "en": "Al-Qurtubi then allows a second sense, introduced with it is possible. Arabs also say fazi'a of a man who answers someone crying out for help when fear has come upon him. He supports this with words said to the Ansar but names no collection, so they are only mentioned here. He does not say what they would be answering here, and none of the other commentaries read here takes the idea up. The reflection on 27:87 weighs the same two senses there.",
            "bn": "এরপর কুরতুবী 'হতে পারে' বলে দ্বিতীয় একটি অর্থের জায়গা রাখেন। ভয়ে পড়ে কেউ সাহায্যের জন্য চিৎকার করলে যে লোক সাড়া দেয়, তার বেলায়ও আরবরা বলে ফাযিআ। প্রমাণ হিসেবে তিনি আনসারদের উদ্দেশে বলা একটি কথা আনেন, তবে কোন হাদীসগ্রন্থে তা আছে বলেন না। তাই এখানে শুধু উল্লেখটুকুই থাকল। এ আয়াতে তারা কিসের ডাকে সাড়া দেবে, তিনি তা বলেননি। এখানে পড়া অন্য কোনো তাফসীরেও কথাটি আসেনি। ২৭:৮৭ আয়াতের আলোচনায় তার নিজের শব্দটি নিয়েও এই দুই অর্থ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Places for the Scene",
          "bn": "দৃশ্যটা কোন সময়ের"
        },
        "p": [
          {
            "en": "Some place the scene in the Hereafter. At-Tabari relays from al-Hasan that they were terrified on the Day of Resurrection when they came out of their graves. Al-Qurtubi has that from him too, along with another: their terror inside the graves, at the Shout. Qatada, in at-Tabari, says it is when they saw Allah's punishment; in al-Baghawi, at the raising, as they leave their graves. Ma'arif al-Qur'an says most commentators take the verse to speak of the Day of Resurrection.",
            "bn": "কেউ কেউ দৃশ্যটাকে রাখেন আখিরাতে। তাবারী হাসান থেকে বর্ণনা করেন, কিয়ামতের দিন কবর থেকে বের হওয়ার সময় তারা আতঙ্কিত হয়েছে। কুরতুবীও তাঁর কাছ থেকে এ কথা আনেন, সঙ্গে আনেন আরেকটি: কবরের ভেতরেই বিকট আওয়াজ শুনে তাদের আতঙ্ক। তাবারীর বর্ণনায় কাতাদার কথা হলো, এটা সেই সময়, যখন তারা আল্লাহর আযাব চোখে দেখেছে। বাগাভীর বর্ণনায় তিনি বলেন, পুনরুত্থানের সময়, যখন তারা কবর থেকে বের হয়। মাআরিফুল কুরআন জানায়, বেশির ভাগ তাফসীরকারের মতে আয়াতটি কিয়ামতের দিনের কথা বলছে।"
          },
          {
            "en": "Others place it in this world. Ibn 'Abbas (RA) and ad-Dahhak, in at-Tabari, call it punishment of this world. Ibn Zayd says these are the idolaters slain at Badr, and reads the verses that way to the end of the surah. As-Suddi, in al-Qurtubi, and ad-Dahhak, in al-Baghawi, also name Badr. Al-Qurtubi reports from Ibn 'Abbas a wider sense: when death, or some other might of Allah, comes down on them. Ma'arif al-Qur'an likewise records the view that the hour is the agony of death.",
            "bn": "অন্যরা দৃশ্যটাকে রাখেন দুনিয়ায়। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) ও দাহহাক একে বলেছেন দুনিয়ার আযাব। ইবন যায়দ বলেন, এরা বদরে নিহত মুশরিক, আর সূরার শেষ পর্যন্ত আয়াতগুলোকে তিনি এভাবেই পড়েন। কুরতুবীর বর্ণনায় সুদ্দী আর বাগাভীর বর্ণনায় দাহহাকও বদরের কথা বলেছেন। কুরতুবী ইবন আব্বাস থেকে আরও প্রশস্ত একটি অর্থ আনেন: যখন মৃত্যু বা আল্লাহর অন্য কোনো কঠিন পাকড়াও তাদের উপর নেমে আসে। মাআরিফুল কুরআনও একটি মত লিখে রাখে যে সময়টা মৃত্যুযন্ত্রণার।"
          },
          {
            "en": "Two commentators state a preference. At-Tabari argues from what surrounds the verse: the lines before it tell of the idolaters of the Prophet's own people and threaten them, so this is likelier to be about them than about something not yet mentioned. That settles who is meant; his paraphrase puts their fear at the sight of Allah's punishment and names no day. Ibn Kathir names it: the sound view is the Day of Resurrection, though what the others mention is connected to it. The reflection on 34:52 sets the views out further; no side is taken here.",
            "bn": "দুজন তাফসীরকার নিজেদের পছন্দ জানিয়েছেন। তাবারীর যুক্তি আসে আগের আয়াতগুলো থেকে। সেখানে নবী ﷺ-এর নিজের কওমের মুশরিকদের কথা আছে, তাদের প্রতি হুঁশিয়ারিও আছে। তাই যার উল্লেখই হয়নি তার চেয়ে এ আয়াতে তাদের কথা থাকাই বেশি মানানসই। এতে ঠিক হয় কাদের কথা। ব্যাখ্যা করার সময় তিনি ভয়টাকে রাখেন আল্লাহর আযাব চোখে দেখার মুহূর্তে, কোনো দিনের নাম বলেন না। ইবন কাসীর নাম বলেন: সঠিক মত হলো কিয়ামতের দিন, তবে অন্যরা যা বলেছেন তাও এর সঙ্গে যুক্ত। মতগুলো আরও বিস্তারিত আছে ৩৪:৫২ আয়াতের আলোচনায়। এখানে কোনো পক্ষ নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized Without a Chase",
          "bn": "ধাওয়া ছাড়াই ধরা"
        },
        "p": [
          {
            "en": "Fa-la fawta is brief, and the early glosses are brief with it. Ibn 'Abbas (RA): no deliverance. Ad-Dahhak: no flight. Mujahid, in al-Qurtubi: no place to flee to. At-Tabari spells it out: there is no way for them, at that time, to slip past, or defeat Us by running, and be saved from Our punishment. Al-Baghawi also puts it in the divine voice, they will not escape Me, and sets beside it 38:3, when it was no time for getting away. That phrase has its own reflection at 38:3.",
            "bn": "ফালা ফাওতা কথাটা ছোট, প্রথম যুগের ব্যাখ্যাগুলোও তেমনি ছোট। ইবন আব্বাস (রাঃ): কোনো মুক্তি নেই। দাহহাক: কোনো পালানো নেই। কুরতুবীর বর্ণনায় মুজাহিদ: পালানোর কোনো জায়গা নেই। তাবারী কথাটা খুলে বলেন: তখন নিজেদের নিয়ে পাশ কাটিয়ে যাওয়ার, কিংবা দৌড়ে পালিয়ে আমাকে হার মানিয়ে আমার আযাব থেকে বেঁচে যাওয়ার কোনো পথ তাদের থাকবে না। বাগাভীও কথাটা আনেন আল্লাহর জবানিতে: তারা আমার হাত থেকে ছুটে যেতে পারবে না। পাশে রাখেন ৩৮:৩ আয়াত, যেখানে আছে, তখন আর সরে পড়ার সময় ছিল না। সে বাক্যের আলোচনা আছে ৩৮:৩ আয়াতে।"
          },
          {
            "en": "Ibn Kathir lists what is missing: no place to run, no stronghold, no refuge. His second word, wazar, is the word of 75:11, discussed there. Then comes the seizing. They get no chance to run, he says, but are taken from the first instant. Ma'arif al-Qur'an compares it with what we know. In this world a culprit who runs has to be searched for. There, all are seized from where they are.",
            "bn": "কী কী নেই, ইবন কাসীর তার তালিকা দেন: পালানোর জায়গা নেই, দুর্গ নেই, আশ্রয় নেই। দ্বিতীয়টির জন্য তাঁর শব্দ 'ওয়াযার', যা কুরআনে এসেছে ৭৫:১১ আয়াতে। শব্দটির আলোচনা সেখানেই আছে। এরপর ধরার কথা। তিনি বলেন, দৌড়ানোর সুযোগ তারা পাবে না, প্রথম মুহূর্তেই ধরা পড়ে যাবে। মাআরিফুল কুরআন আমাদের চেনা অভিজ্ঞতার সঙ্গে মিলিয়ে দেখায়। দুনিয়ায় অপরাধী পালালে তাকে খুঁজে বের করতে হয়। সেখানে যে যেখানে আছে সেখান থেকেই ধরা পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Near to What?",
          "bn": "কার কাছে, কিসের কাছে?"
        },
        "p": [
          {
            "en": "Wa-ukhidhu, they were seized, does not say by whom, and min makanin qarib, from a place near, does not say near to what. At-Tabari fills both gaps. Allah seized them with His punishment from a near place, because wherever they were they were near to Allah and not far from Him. Al-Qurtubi and al-Baghawi give the same thought, each after another answer: wherever they are, they are near to Allah and do not escape Him. On this reading the near place is every place they could have stood.",
            "bn": "ওয়া উখিযূ, তাদের ধরা হলো। কে ধরল, তা বলা নেই। মিম মাকানিন কারীব, কাছের জায়গা থেকে। কিসের কাছে, তাও বলা নেই। তাবারী দুটো ফাঁকই পূরণ করেন। আল্লাহ নিজের আযাব দিয়ে তাদের ধরেছেন কাছের জায়গা থেকে, কারণ তারা যেখানেই থাকুক, আল্লাহর কাছেই ছিল, তাঁর থেকে দূরে ছিল না। কুরতুবী ও বাগাভীও আগে অন্য একটি উত্তর দিয়ে তারপর একই কথা আনেন: যেখানেই থাকুক, তারা আল্লাহর কাছে, তাঁর হাত থেকে ছুটে যেতে পারে না। এভাবে পড়লে তারা যেখানে যেখানে দাঁড়াতে পারত, তার সবটাই কাছের জায়গা।"
          },
          {
            "en": "Others look at the ground. Al-Qurtubi's first answer is: from the graves. Those who take this as the terror of the Resurrection, he adds, say they were taken from the belly of the earth to its surface; al-Baghawi has the same under it is said. Ibn Kathir relays from Mujahid, 'Atiyya al-'Awfi and Qatada: from beneath their feet, which al-Baghawi gives from al-Kalbi. For those who place the scene at death, al-Qurtubi has: their souls were taken where they were, and they could not flee from dying.",
            "bn": "অন্যরা তাকান মাটির দিকে। কুরতুবীর প্রথম উত্তর: কবর থেকে। তিনি আরও বলেন, যাঁরা একে কিয়ামতের আতঙ্ক মনে করেন, তাঁদের কথা হলো, মাটির পেট থেকে তুলে তাদের উপরে আনা হয়েছে। বাগাভীও 'বলা হয়' বলে একই কথা আনেন। ইবন কাসীর মুজাহিদ, আতিয়্যা আওফী ও কাতাদা থেকে বর্ণনা করেন: তাদের পায়ের নিচ থেকে। বাগাভী এ কথা আনেন কালবী থেকে। আর যাঁরা দৃশ্যটাকে মৃত্যুর সময়ে রাখেন, তাঁদের জন্য কুরতুবীর কাছে আছে: যে যেখানে ছিল সেখানেই রূহ কবজ হয়েছে, মৃত্যু থেকে পালানো সম্ভব হয়নি।"
          },
          {
            "en": "A third group measures the distance to the punishment itself. As-Sa'di: they are not far from the place of punishment; they are seized, then thrown into the Fire. The Muyassar: they were seized to the Fire from a place within easy reach. Al-Qurtubi records this too, under it is said: a place near to Hell, and they were cast into it. And those who read the verse of Badr, or of a seizing on earth, say they were taken in this world before being taken in the Hereafter. None of these answers leaves them any distance to use.",
            "bn": "তৃতীয় একদল মাপেন খোদ আযাবের সঙ্গে দূরত্ব। সা'দী বলেন, আযাবের জায়গা থেকে তারা দূরে নয়; তাদের ধরা হবে, তারপর আগুনে ছুড়ে ফেলা হবে। মুয়াসসারের ভাষায়, হাত বাড়ালেই পাওয়া যায় এমন কাছের জায়গা থেকে তাদের ধরে আগুনে নেওয়া হবে। কুরতুবীও 'বলা হয়' বলে এ কথা লেখেন: জাহান্নামের কাছের এক জায়গা থেকে, তারপর তাতে নিক্ষেপ। আর যাঁরা আয়াতে বদর বা দুনিয়ার কোনো পাকড়াও দেখেন, তাঁরা বলেন, আখিরাতে ধরা পড়ার আগে দুনিয়াতেই তারা ধরা পড়েছে। উত্তর আলাদা আলাদা। কিন্তু পালানোর মতো এতটুকু দূরত্ব কোনোটিতেই বাকি থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Army Left Unnamed",
          "bn": "যে বাহিনীর নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "Some early voices heard in the verse an army that the earth swallows at al-Bayda'. At-Tabari relays this from Sa'id, whom al-Qurtubi names as Sa'id ibn Jubayr, and al-Baghawi from Ibn Abza. Al-Qurtubi also passes on a report in the name of Ibn 'Abbas (RA), with no chain and no grading. Under this view stands a long narration raised to the Prophet ﷺ, which Ibn Kathir rejects outright. The reflection on 34:52 tells how it travelled, and nothing of its content is repeated here.",
            "bn": "প্রথম যুগের কেউ কেউ এ আয়াতে শুনেছেন এক বাহিনীর কথা, বায়দায় মাটি যাদের গিলে ফেলে। তাবারী এ মত আনেন সাঈদ থেকে, কুরতুবী যাঁর পুরো নাম বলেন সাঈদ ইবন জুবাইর। বাগাভী আনেন ইবন আবযা থেকে। ইবন আব্বাস (রাঃ)-এর নামেও কুরতুবী একটি বর্ণনা দেন, তবে তার কোনো সনদ বা মান বলেন না। এ মতের পক্ষে নবী ﷺ-এর নামে একটি দীর্ঘ বর্ণনাও আছে, যা ইবন কাসীর সোজাসুজি নাকচ করেছেন। সেটি কীভাবে ছড়িয়েছে, তা আছে ৩৪:৫২ আয়াতের আলোচনায়। এর ভেতরের কোনো কথা এখানে তোলা হলো না।"
          },
          {
            "en": "A sound narration about an army swallowed at al-Bayda' does exist. It is in Sahih al-Bukhari (2118), and the reflection on 22:25 gives its wording. None of the commentaries read here cites that entry for 34:51, and none attaches any other sound hadith to the verse. So the army remains one early view among several. The verse names no army, date or country. Matching it to people in the news adds what the text does not say.",
            "bn": "বায়দায় মাটিতে ধসে যাওয়া এক বাহিনী নিয়ে সহীহ হাদীস অবশ্য আছে। সেটি আছে সহীহ বুখারীতে (২১১৮), আর তার ভাষ্য দেওয়া আছে ২২:২৫ আয়াতের আলোচনায়। তবে এখানে পড়া কোনো তাফসীর ৩৪:৫১ আয়াতের জন্য সেই হাদীসটি আনেনি, অন্য কোনো সহীহ হাদীসও এর সঙ্গে যুক্ত করেনি। কাজেই বাহিনীর কথাটি প্রথম যুগের কয়েকটি মতের একটি হয়েই থাকে। আয়াতে কোনো বাহিনী, তারিখ বা দেশের নাম নেই। খবরের কোনো মানুষের সঙ্গে একে মেলালে আয়াতে যা নেই তা-ই জুড়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, One Verse Apart",
          "bn": "এক আয়াত আগে-পরে একই শব্দ"
        },
        "p": [
          {
            "en": "What follows is our own comparison. Verse 34:50 ends with innahu sami'un qarib: He is Hearing, Near. Verse 34:51 ends with min makanin qarib. One word closes both. First it steadies a messenger whose Lord hears what is said to him. Then, if we follow at-Tabari, the same nearness is why no one gets away. What differs is whether a person was calling on Him or running from Him. The reflection on 2:186 follows the first kind of nearness.",
            "bn": "এবারের তুলনাটা আমাদের নিজেদের। ৩৪:৫০ আয়াত শেষ হয় 'ইন্নাহূ সামীউন কারীব' দিয়ে: তিনি সব শোনেন, তিনি কাছেই। ৩৪:৫১ আয়াত শেষ হয় 'মিম মাকানিন কারীব' দিয়ে। দুটোরই শেষ শব্দ এক। প্রথমটিতে শব্দটি সাহস জোগায় একজন রাসূলকে, যাঁকে যা বলা হচ্ছে তার সবই তাঁর রব শুনছেন। দ্বিতীয়টিতে, তাবারীর ব্যাখ্যা ধরলে, সেই একই নৈকট্যের কারণে কেউ পালাতে পারে না। তফাতটা মানুষের দিকে: সে তাঁকে ডাকছিল, নাকি তাঁর কাছ থেকে পালাচ্ছিল। প্রথম রকমের নৈকট্যের কথা আছে ২:১৮৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "The phrase min makanin qarib stands in one other verse of the Qur'an, 50:41: listen for the Day the caller calls from a near place. There a call comes; here a seizing. After our verse the surah turns to the opposite phrase, min makanin ba'id, from a place far, in 34:52 and again in 34:53. The reflection on 34:52 reads near and far together. Notice only the order: they are seized from near, and then they speak of faith, which by that time is far off.",
            "bn": "'মিম মাকানিন কারীব' কথাটি কুরআনে আর একটি আয়াতেই আছে, ৫০:৪১: কান পেতে শোনো সেই দিনের কথা, যেদিন আহ্বানকারী ডাকবে কাছের জায়গা থেকে। সেখানে কাছ থেকে আসে ডাক, এখানে আসে পাকড়াও। এ আয়াতের পরে সূরা চলে যায় উল্টো কথাটিতে: মিম মাকানিম বাঈদ, দূরের জায়গা থেকে। তা আছে ৩৪:৫২ আয়াতে, আবার ৩৪:৫৩ আয়াতে। কাছে আর দূরে মিলিয়ে পড়া হয়েছে ৩৪:৫২ আয়াতের আলোচনায়। এখানে শুধু ক্রমটা খেয়াল করলেই চলে। আগে তারা কাছ থেকে ধরা পড়ে, তারপর মুখে আনে ঈমানের কথা, আর ততক্ষণে ঈমান চলে গেছে অনেক দূরে।"
          },
          {
            "en": "A general narration, not attached to this verse, speaks of nearness in two directions. In Sahih al-Bukhari (6488) 'Abdullah (RA) relates from the Prophet ﷺ that the Garden is closer to each of us than the strap of our own shoe, and that the Fire is just as close. The reflection on 57:20 gives the wording. It was said to people still walking about in their shoes. What is near can be walked towards or turned away from, and for the living both are possible.",
            "bn": "একটি সাধারণ হাদীস আছে, এ আয়াতের সঙ্গে যুক্ত নয়, যেখানে নৈকট্যের কথা এসেছে দুই দিকেই। সহীহ বুখারীতে (৬৪৮৮) আবদুল্লাহ (রাঃ) নবী ﷺ থেকে বর্ণনা করেন যে জান্নাত আমাদের প্রত্যেকের কাছে নিজের জুতার ফিতার চেয়েও নিকটে, আর জাহান্নামও ঠিক ততটাই। ভাষ্যটি আছে ৫৭:২০ আয়াতের আলোচনায়। কথাটা বলা হয়েছে এমন মানুষকে, যারা এখনো জুতা পায়ে হাঁটছে। যা কাছে, তার দিকে এগোনো যায়, আবার মুখ ফিরিয়ে সরেও আসা যায়। যে বেঁচে আছে, তার জন্য দুটো পথই এখনো খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "While Fear Can Still Help",
          "bn": "ভয় যখন এখনো কাজে লাগে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes people who denied the Messenger ﷺ, at the moment they face what they denied. It licenses nothing against any living person or community, and lets no one say of a named individual that this will be their end. Nor is another's terror a thing to enjoy. Al-Baghawi's word for the sight was a lesson. A lesson is for the one who looks, and the first life it asks about is the reader's own.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বলছে তাদের কথা, যারা রাসূল ﷺ-কে মিথ্যা বলেছিল, আর বলছে সেই মুহূর্তের কথা, যখন অস্বীকার করা জিনিসটাই তাদের সামনে এসে দাঁড়ায়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নাম ধরে কারও সম্পর্কে 'তার পরিণতি এটাই হবে' বলার অধিকারও কাউকে দেয় না। অন্যের আতঙ্ক উপভোগ করার জিনিসও নয়। বাগাভী এ দৃশ্যকে বলেছেন শিক্ষা নেওয়ার ব্যাপার। যে দেখে, শিক্ষা নিতে হয় তাকেই। আর সবার আগে প্রশ্ন ওঠে পাঠকের নিজের জীবন নিয়ে।"
          },
          {
            "en": "One mistake the verse corrects is taking delay for escape. Another general narration, in Sahih al-Bukhari (4686) from Abu Musa (RA), says that Allah gives a wrongdoer time, and that once He seizes him there is no release; the reflection on 11:20 quotes it in full. Someone who cheated a worker, or kept a sister from her inheritance, may pass many quiet years. The quiet proves only that there is still time to pay back what was taken. Our verse shows the hour when that time has run out.",
            "bn": "এ আয়াত একটা ভুল ভাঙে: দেরি মানেই রেহাই নয়। আরেকটি সাধারণ হাদীস আছে সহীহ বুখারীতে (৪৬৮৬), আবূ মূসা (রাঃ) থেকে। তার মর্ম হলো, আল্লাহ যালিমকে সময় দেন, কিন্তু একবার ধরলে আর ছাড় নেই। পুরো ভাষ্য আছে ১১:২০ আয়াতের আলোচনায়। কেউ হয়তো শ্রমিকের মজুরি মেরেছে, কিংবা বোনকে তার মীরাসের ভাগ দেয়নি, তারপর বহু বছর নির্বিঘ্নে কেটে গেছে। এই শান্ত সময় শুধু এটুকুই বলে যে কেড়ে নেওয়া জিনিস ফিরিয়ে দেওয়ার সময় এখনো আছে। আমাদের আয়াত দেখায় সেই মুহূর্ত, যখন সময়টা ফুরিয়ে গেছে।"
          },
          {
            "en": "The Qur'an uses the same word for terror in a promise. In 27:89, whoever comes with a good deed will have better than it, and such people are safe from the terror of that Day. So this fear is not laid on every soul alike. It can be met early, while it still changes something: a debt returned, a prayer no longer put off, a wrong admitted to the person who suffered it. If you could see, says the verse. We have been told. What would we do tonight if we had seen?",
            "bn": "আতঙ্কের এই একই শব্দ কুরআন একটি প্রতিশ্রুতিতেও এনেছে। ২৭:৮৯ আয়াতে আছে, যে ভালো কাজ নিয়ে আসবে, সে পাবে তার চেয়েও ভালো কিছু, আর এমন মানুষেরা সেদিনের আতঙ্ক থেকে নিরাপদ। কাজেই এ আয়াতের ভয় সবার ভাগ্যে সমান নয়। ভয়টাকে আগেভাগেই মনে জায়গা দেওয়া যায়, যখন তা কিছু বদলাতে পারে: একটা ঋণ শোধ হয়, নামাজ আর পিছিয়ে যায় না, যার উপর অন্যায় করেছি তার কাছে গিয়ে দোষ স্বীকার করা হয়। আয়াত বলছে, তুমি যদি দেখতে! আমাদের তো জানিয়ে দেওয়া হয়েছে। নিজের চোখে দেখলে আজ রাতে আমরা কী করতাম?"
          }
        ]
      }
    ]
  },
  "34:52": {
    "sections": [
      {
        "h": {
          "en": "Belief Spoken Too Late",
          "bn": "দেরিতে মুখে আনা ঈমান"
        },
        "p": [
          {
            "en": "Wa-qalu amanna bihi: and they will say, we believe in it. The scene began one verse earlier. In 34:51 the Prophet ﷺ is told: if you could see when they are terrified, with no escape, seized from a place close by. Now the same people speak, and what they say is the very sentence they refused for years. The verse lets them finish it, then asks a single question: wa-anna lahumu at-tanawushu min makanin ba'id, and how can they reach it from a place far away?",
            "bn": "ওয়া কালূ আমান্না বিহী: আর তারা বলবে, আমরা এতে ঈমান আনলাম। দৃশ্যটা শুরু হয়েছে এক আয়াত আগে। ৩৪:৫১ আয়াতে নবী ﷺ-কে বলা হচ্ছে: তুমি যদি দেখতে, যখন তারা আতঙ্কে কাঁপবে, পালানোর পথ থাকবে না, আর একেবারে কাছের জায়গা থেকে তাদের ধরে ফেলা হবে। এবার সেই লোকেরাই মুখ খোলে। বছরের পর বছর যে কথাটা তারা মানতে চায়নি, ঠিক সেটাই এখন তাদের মুখে। আয়াত তাদের কথাটা শেষ করতে দেয়, তারপর একটিমাত্র প্রশ্ন রাখে: ওয়া আন্না লাহুমুত তানাউশু মিম মাকানিম বাঈদ, এত দূরের জায়গা থেকে তারা তার নাগাল পাবে কী করে?"
          },
          {
            "en": "At-Tabari takes the speakers to be the idolaters at the moment they saw Allah's punishment with their own eyes, and he cites Qatada for the same timing: they said it then, when they saw the punishment. As-Sa'di keeps the frame just as tight: they said it in that state, we believe in Allah, and we affirm what we used to deny. Nothing in the verse calls their words false. What it names is not a lack of sincerity but a problem of place. A sentence can be true and still be said where it no longer counts.",
            "bn": "তাবারীর মতে বক্তারা হলো সেই মুশরিকেরা, যখন তারা আল্লাহর আযাব নিজের চোখে দেখে ফেলেছে। একই সময়ের কথা তিনি কাতাদা থেকেও আনেন: তারা কথাটা বলেছিল তখনই, যখন আযাব দেখল। সা'দীও কাঠামোটা একই রকম আঁটসাঁট রাখেন। তাঁর ভাষায়, সেই অবস্থায় তারা বলল, আমরা আল্লাহর উপর ঈমান আনলাম, যা অস্বীকার করতাম তা মেনে নিলাম। আয়াতের কোথাও তাদের কথাকে মিথ্যা বলা হয়নি। সমস্যাটা আন্তরিকতার নয়, জায়গার। কথা সত্য হলেও এমন জায়গায় বলা হতে পারে, যেখানে তার আর কোনো দাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Believing in What, Exactly",
          "bn": "ঈমান ঠিক কিসের উপর"
        },
        "p": [
          {
            "en": "The pronoun in bihi, in it, carries no name, and the commentators fill it in different ways. Al-Qurtubi takes it as the Qur'an, then lists three other early answers: Mujahid said in Allah, Mighty and Majestic; al-Hasan said in the resurrection; Qatada said in the Messenger ﷺ. Ma'arif al-Qur'an holds two of these together: the Qur'an, or the messenger of Allah to whom it was revealed. Each of these answers names something these same people had mocked or denied earlier in the surah.",
            "bn": "বিহী, অর্থাৎ 'এতে', এই সর্বনামের সঙ্গে কোনো নাম জুড়ে দেওয়া হয়নি। তাফসীরকারেরা শূন্যস্থানটা পূরণ করেন ভিন্ন ভিন্নভাবে। কুরতুবী এটিকে কুরআন ধরেন, তারপর প্রথম যুগের আরও তিনটি মত তুলে ধরেন। মুজাহিদ বলেছেন, মহান ও মহিমান্বিত আল্লাহর উপর। হাসান বলেছেন, পুনরুত্থানের উপর। কাতাদা বলেছেন, রাসূল ﷺ-এর উপর। মাআরিফুল কুরআন দুটি মত একসঙ্গে রাখে: কুরআনের উপর, অথবা যে রাসূলের উপর তা নাযিল হয়েছে তাঁর উপর। লক্ষ করার বিষয়, প্রতিটি উত্তরেই এমন কিছুর নাম আসে, যা নিয়ে এই লোকেরাই সূরার আগের অংশে ঠাট্টা করেছে বা যাকে অস্বীকার করেছে।"
          },
          {
            "en": "Others widen the circle rather than choose. At-Tabari glosses we believe in it as we believe in Allah, His Book and His Messenger, says the people of interpretation held the like, and cites Mujahid's we believe in Allah. Ibn Kathir has them say on the Day of Resurrection that they believe in Allah, His Books and His Messengers, and sets beside it 32:12: our Lord, we have seen and heard, so send us back and we will do righteous deeds; we are now certain. Al-Muyassar gives the same wide list.",
            "bn": "কেউ কেউ একটি বেছে না নিয়ে পরিধিটা বড় করেন। তাবারী 'আমরা এতে ঈমান আনলাম' কথাটির ব্যাখ্যা দেন এভাবে: আমরা আল্লাহ, তাঁর কিতাব ও তাঁর রাসূলের উপর ঈমান আনলাম। তিনি বলেন, তাফসীরের আলেমরাও এমনটাই বলেছেন, আর প্রমাণ হিসেবে মুজাহিদের কথা আনেন: আমরা আল্লাহর উপর ঈমান আনলাম। ইবন কাসীরের বর্ণনায় কিয়ামতের দিন তারা বলবে, আমরা আল্লাহ, তাঁর কিতাবসমূহ ও তাঁর রাসূলদের উপর ঈমান আনলাম। এর পাশে তিনি রাখেন ৩২:১২ আয়াত: হে আমাদের রব, আমরা দেখলাম ও শুনলাম, এবার আমাদের ফিরিয়ে দিন, আমরা নেক আমল করব, এখন আমরা দৃঢ় বিশ্বাসী। মুয়াসসারও একই বড় তালিকা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reaching for the Trough",
          "bn": "চৌবাচ্চার নাগাল"
        },
        "p": [
          {
            "en": "At-tanawush is a word of reaching. Al-Qurtubi relays from Ibn as-Sikkit that when a man reaches for another to seize him by the head and beard, the Arabs say nashahu yanushuhu nawshan. He quotes a line of rajaz about a camel that reaches for the trough nawshan from above, and explains it: she takes the trough's water from above and drinks so deeply that the draught carries her across the open desert with no need of other water. From the same root, he adds, comes munawasha in battle, when the two sides draw close.",
            "bn": "আত-তানাউশ নাগাল পাওয়ার শব্দ। কুরতুবী ইবনুস সিক্কীত থেকে বর্ণনা করেন: কেউ যখন কারও মাথা আর দাড়ি ধরে ফেলার জন্য হাত বাড়ায়, আরবরা বলে নাশাহূ ইয়ানূশুহূ নাওশা। এরপর তিনি রাজায ছন্দের একটি পঙক্তি আনেন, যেখানে এক উটনী উপর থেকে চৌবাচ্চার নাগাল পায়। ব্যাখ্যাও দেন তিনি: উটনীটি উপর থেকে চৌবাচ্চার পানি টেনে নেয়, আর এত গভীরভাবে পান করে যে সেই এক চুমুকেই সে খোলা মরুভূমি পার হয়ে যায়, আর কোনো পানির দরকার পড়ে না। তিনি আরও বলেন, একই ধাতু থেকে এসেছে যুদ্ধের মুনাওশা শব্দটি, যখন দুই পক্ষ পরস্পরের কাছাকাছি চলে আসে।"
          },
          {
            "en": "At-Tabari adds that when two sides in war come close enough for their spears but have not yet clashed, it is said tanawasha al-qawm, and that nushtuhu means I took it from near. Ma'arif al-Qur'an draws the picture out: the word means to pick something up by stretching out the hand, and a person can pick up only what is near; if it is very far, it is out of reach. Ibn Kathir closes his explanation on the same image: there is no way for them, just as there is no way for a man to get a thing he reaches for from afar.",
            "bn": "তাবারী যোগ করেন, যুদ্ধে দুই পক্ষ যখন বর্শার নাগালের মধ্যে চলে আসে অথচ এখনো সংঘর্ষ বাধেনি, তখন বলা হয় তানাওয়াশাল কাওম। আর নুশতুহূ মানে, আমি জিনিসটা কাছ থেকে নিলাম। মাআরিফুল কুরআন ছবিটা আরও খুলে বলে: শব্দটির অর্থ হাত বাড়িয়ে কিছু তুলে নেওয়া। হাত বাড়িয়ে কেবল কাছের জিনিসই তোলা যায়, খুব দূরে হলে তা নাগালের বাইরে। ইবন কাসীরও তাঁর ব্যাখ্যা শেষ করেন এই ছবিতে: তাদের জন্য আর কোনো পথ নেই, ঠিক যেমন দূর থেকে হাত বাড়ানো মানুষের পক্ষে জিনিসটা পাওয়ার কোনো পথ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With a Hamza",
          "bn": "হামযা দিয়ে পড়লে"
        },
        "p": [
          {
            "en": "The word has two recognised readings. At-Tabari reports that most readers of Madina read at-tanawush without a hamza, meaning taking, while most readers of Kufa and Basra read at-tana'ush with a hamza, from a root he defines as slowness, holding back. With it comes his small contrast: tana'ashtu the thing means I took it from far off. Al-Qurtubi relays from Abu Ishaq the sense this reading yields: from where would they have movement towards what has already gone far away?",
            "bn": "শব্দটির দুটি স্বীকৃত পাঠ আছে। তাবারী জানান, মদীনার অধিকাংশ কারী হামযা ছাড়া আত-তানাউশ পড়তেন, যার অর্থ নাগাল পাওয়া। আর কূফা ও বসরার অধিকাংশ কারী পড়তেন হামযাসহ আত-তানা'উশ, এমন এক ধাতু থেকে, যার অর্থ তাঁর ব্যাখ্যায় ধীরগতি, পিছিয়ে থাকা। এর সঙ্গে তিনি একটি ছোট্ট পার্থক্যও দেখান: তানা'আশতুশ শাই মানে, আমি জিনিসটা দূর থেকে নিলাম। কুরতুবী আবূ ইসহাক থেকে এই পাঠের অর্থ তুলে ধরেন: যা আগেই বহু দূরে সরে গেছে, তার দিকে এগোনোর শক্তি তারা কোথায় পাবে?"
          },
          {
            "en": "Al-Qurtubi names the readers of the hamza as Abu Amr, al-Kisa'i, al-A'mash and Hamza; al-Baghawi names Abu Amr, Hamza, al-Kisa'i and Abu Bakr, and says the rest read a plain waw with no lengthening and no hamza. The hamza reading had a critic. Al-Qurtubi reports through an-Nahhas that Abu Ubayda thought it unlikely, since with a hamza the word means distance, and the verse would then ask: how can they have distance from a far place?",
            "bn": "কুরতুবী হামযার কারীদের নাম বলেন আবূ আমর, কিসাঈ, আ'মাশ ও হামযা। বাগাভী বলেন আবূ আমর, হামযা, কিসাঈ ও আবূ বকর, আর জানান যে বাকিরা মদ ও হামযা ছাড়া খালি ওয়াও দিয়ে পড়েছেন। হামযার পাঠের একজন সমালোচকও ছিলেন। কুরতুবী নাহহাসের সূত্রে বর্ণনা করেন, আবূ উবাইদা এ পাঠকে দূরবর্তী মনে করতেন। তাঁর যুক্তি: হামযাসহ শব্দটির অর্থ দূরত্ব। তাহলে আয়াতের অর্থ দাঁড়াবে, দূরের জায়গা থেকে তারা দূরত্ব পাবে কী করে?"
          },
          {
            "en": "An-Nahhas answers, in al-Qurtubi's report, that the reading is permissible and good and has two explanations in Arabic. In one, the root has no hamza, and the waw took one because its vowel is weak, as wuqqitat, from waqt, time, became uqqitat in 77:11; at-Tabari offers the same explanation. In the other, the root means slow movement. Al-Jawhari defines the hamzated word as lagging and growing distant, and al-Farra' says the two forms are close. At-Tabari's ruling covers both: two known readings, close in meaning, and whichever one reads is right.",
            "bn": "কুরতুবীর বর্ণনায় নাহহাস এর জবাব দেন: পাঠটি বৈধ ও সুন্দর, আর আরবি ভাষায় এর দুটি ব্যাখ্যা আছে। প্রথম ব্যাখ্যায় মূল শব্দে হামযা নেই। ওয়াও-এর স্বর দুর্বল বলে তা হামযায় বদলে গেছে, ঠিক যেমন ৭৭:১১ আয়াতের উক্কিতাত শব্দটির আদি রূপ ওয়ুক্কিতাত, কারণ তা এসেছে ওয়াক্ত, অর্থাৎ সময় থেকে। তাবারীও একই ব্যাখ্যা দেন। দ্বিতীয় ব্যাখ্যায় ধাতুটির অর্থ ধীরে নড়াচড়া। জাওহারী হামযাসহ শব্দটির অর্থ বলেন পিছিয়ে পড়া ও দূরে সরে যাওয়া। আর ফাররা বলেন, দুই রূপের অর্থ কাছাকাছি। তাবারীর সিদ্ধান্ত দুই পাঠকেই ধারণ করে: দুটিই পরিচিত পাঠ, অর্থে কাছাকাছি, আর যে কোনোটিতে পড়লে পাঠক সঠিক পথেই আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Reach Back For",
          "bn": "যার দিকে তারা হাত বাড়ায়"
        },
        "p": [
          {
            "en": "If the word is reaching, what is being reached for? Ibn Abbas, in reports at-Tabari carries through more than one chain, said: they ask to be sent back, and it is no time for sending back. Al-Qurtubi gives the same from Ibn Abbas and ad-Dahhak, at-tanawush is the return, and glosses it: they seek a return to the world in order to believe, and how far off that is. As-Suddi, in al-Qurtubi, says it is repentance: they sought it when it had gone far, for repentance is accepted only in the world.",
            "bn": "শব্দটি যদি নাগাল পাওয়ার হয়, তবে তারা নাগাল পেতে চায় কিসের? তাবারী একাধিক সনদে ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা ফিরে যেতে চাইবে, অথচ তখন ফেরার সময় নয়। কুরতুবী ইবন আব্বাস (রাঃ) ও দাহহাক থেকে একই কথা দেন যে তানাউশ মানে ফিরে যাওয়া। তাঁর ব্যাখ্যায়, তারা ঈমান আনার জন্য দুনিয়ায় ফিরে যেতে চায়, আর সে আশা কত দূরের! কুরতুবীর বর্ণনায় সুদ্দী বলেন, এটি তওবা। তওবা যখন দূরে সরে গেছে, তখন তারা তা চেয়েছে, অথচ তওবা কবুল হয় কেবল দুনিয়াতেই।"
          },
          {
            "en": "Mujahid comes down in two forms. At-Tabari's chain has him say: the return. Ibn Kathir has him say: the taking of that. Ibn Kathir adds az-Zuhri, their reaching for faith while in the Hereafter, when the world has been cut off from them, and al-Hasan al-Basri: they sought the matter from where it cannot be reached, and reached for faith from a place far away. He gives Ibn Abbas too, they sought a return to the world and repentance from their state, and it is a time for neither, and says Muhammad ibn Ka'b al-Qurazi said the same.",
            "bn": "মুজাহিদের কথা দুই রূপে পৌঁছেছে। তাবারীর সনদে তিনি বলেন: ফিরে যাওয়া। ইবন কাসীরের বর্ণনায় তিনি বলেন: সেটার নাগাল পাওয়া। ইবন কাসীর যুহরীর কথাও আনেন: আখিরাতে পৌঁছে ঈমানের দিকে হাত বাড়ানো, যখন দুনিয়ার সঙ্গে তাদের যোগ ছিন্ন হয়ে গেছে। হাসান বসরী বলেন: যেখান থেকে পাওয়া যায় না, সেখান থেকে তারা জিনিসটা চেয়েছে, দূরের জায়গা থেকে ঈমানের দিকে হাত বাড়িয়েছে। ইবন আব্বাস (রাঃ)-এর কথাও তিনি দেন: তারা দুনিয়ায় ফেরা আর নিজেদের অবস্থা থেকে তওবা চেয়েছে, অথচ এখন ফেরারও সময় নয়, তওবারও নয়। মুহাম্মাদ ইবন কা'ব কুরাযীও একই কথা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Moment of Terror",
          "bn": "কোন সময়ের আতঙ্ক"
        },
        "p": [
          {
            "en": "When is this said? The answer hangs on 34:51, and there the commentators genuinely differ. At-Tabari sets out the camps. Ibn Abbas and ad-Dahhak said it is punishment in this world. Ibn Zayd said it concerns the idolaters slain at Badr, and on our verse he glosses we believe in it as said after the killing. Sa'id, named by al-Qurtubi as Sa'id ibn Jubayr, said they are the army the earth swallows at al-Bayda', of whom one man is left to tell people what befell his companions. Al-Hasan said they are terrified on the Day of Resurrection, coming out of their graves.",
            "bn": "কথাটা বলা হবে কখন? উত্তর নির্ভর করে ৩৪:৫১ আয়াতের উপর, আর সেখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। তাবারী মতগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) ও দাহহাক বলেছেন, এটি দুনিয়ার আযাব। ইবন যায়দ বলেছেন, এটি বদরে নিহত মুশরিকদের কথা। আমাদের আয়াতে 'আমরা এতে ঈমান আনলাম' কথাটিকেও তিনি নিহত হওয়ার পরের কথা বলে ব্যাখ্যা করেন। সাঈদ, কুরতুবী যাঁকে সাঈদ ইবন জুবাইর বলে চিনিয়েছেন, বলেছেন: এরা সেই বাহিনী, যাদের বায়দায় মাটি গিলে ফেলবে, আর তাদের একজনমাত্র বেঁচে থাকবে সঙ্গীদের পরিণতির খবর মানুষকে জানাতে। হাসান বলেছেন, কিয়ামতের দিন কবর থেকে বের হওয়ার সময় তারা আতঙ্কিত হবে।"
          },
          {
            "en": "Al-Qurtubi adds the hour of death: their terror in this world when death descends on them, or some other of Allah's punishment, a meaning he reports from Ibn Abbas. He gives as-Suddi's Badr in sharper form, when they could neither flee nor turn back to repentance. Al-Baghawi records Ibn Abza's view that they were swallowed at al-Bayda'. On our verse itself, he offers two times for the words we believe in it, each introduced as it is said: at the point of despair, or at the resurrection.",
            "bn": "কুরতুবী মৃত্যুর মুহূর্তটিও যোগ করেন: দুনিয়াতেই তাদের আতঙ্ক, যখন মৃত্যু বা আল্লাহর অন্য কোনো শাস্তি তাদের উপর নেমে আসে। এ অর্থ তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। সুদ্দীর মতে বদরের কথাটা তিনি আরও স্পষ্ট করে আনেন: সেদিন তারা পালাতেও পারেনি, তওবার দিকে ফিরতেও পারেনি। বাগাভী ইবন আবযার মত লিখে রাখেন যে তাদের বায়দায় মাটিতে ধসিয়ে দেওয়া হয়েছিল। আর আমাদের আয়াতে 'আমরা এতে ঈমান আনলাম' কথাটির জন্য তিনি দুটি সময়ের কথা বলেন, দুটিই 'বলা হয়' দিয়ে শুরু: নিরাশ হয়ে পড়ার মুহূর্তে, অথবা পুনরুত্থানের সময়।"
          },
          {
            "en": "Two of the commentators state a preference, and they do not agree. At-Tabari holds that the view nearest the plain text makes this Allah's threat to the idolaters of the Prophet's own people who denied him, since the verses before speak of them: if you could see them, Muhammad, terrified at the sight of Allah's punishment. Ibn Kathir holds that the sound view is the Day of Resurrection, the greatest calamity, while allowing that what the others mention is connected to it. Both positions stand here side by side, unresolved.",
            "bn": "দুজন তাফসীরকার নিজেদের পছন্দের কথা বলেছেন, আর তাঁরা একমত নন। তাবারীর মতে আয়াতের বাহ্যিক অর্থের সবচেয়ে কাছের ব্যাখ্যা হলো, এটি নবী ﷺ-এর নিজের কওমের সেই মুশরিকদের প্রতি আল্লাহর হুঁশিয়ারি, যারা তাঁকে মিথ্যা বলেছিল। কারণ আগের আয়াতগুলো তাদের নিয়েই। অর্থাৎ, হে মুহাম্মাদ, তুমি যদি তাদের দেখতে, যখন আল্লাহর আযাব দেখে তারা আতঙ্কিত হবে। ইবন কাসীরের মতে সঠিক ব্যাখ্যা কিয়ামতের দিন, যা সবচেয়ে বড় মহাবিপদ। তবে অন্যরা যা বলেছেন, তাও এর সঙ্গে যুক্ত বলে তিনি মেনে নেন। দুটি মতই এখানে পাশাপাশি থাকল, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Without Footing",
          "bn": "ভিত্তিহীন এক বর্ণনা"
        },
        "p": [
          {
            "en": "Under the army view, at-Tabari relays a long narration in the name of Hudhayfa ibn al-Yaman (RA), telling of strife, two armies sent out, and a swallowing at al-Bayda'. Al-Qurtubi quotes it as well, from his own book at-Tadhkira. Yet at-Tabari himself records what its transmitter Rawwad ibn al-Jarrah said when asked whether he had heard it from Sufyan ath-Thawri, read it to him, or heard it read to him: no, each time. Some people brought it to him, read it out, then went away narrating it from him.",
            "bn": "বাহিনীর মতের অধীনে তাবারী হুযাইফা ইবনুল ইয়ামান (রাঃ)-এর নামে একটি দীর্ঘ বর্ণনা আনেন। তাতে আছে ফিতনা, দুটি বাহিনী পাঠানো, আর বায়দায় মাটিতে ধসে যাওয়ার কথা। কুরতুবীও নিজের গ্রন্থ আত-তাযকিরা থেকে বর্ণনাটি উদ্ধৃত করেন। অথচ তাবারী নিজেই লিখে রেখেছেন, বর্ণনাকারী রাওয়াদ ইবনুল জাররাহকে জিজ্ঞেস করা হয়েছিল: আপনি কি এটি সুফইয়ান সাওরী থেকে শুনেছেন? তাঁকে পড়ে শুনিয়েছেন? আপনার উপস্থিতিতে কি তাঁকে পড়ে শোনানো হয়েছে? প্রতিবারই তিনি বলেছেন, না। কিছু লোক বর্ণনাটি নিয়ে তাঁর কাছে এসেছিল, পড়ে শুনিয়েছিল, তারপর চলে গিয়ে তাঁর নামেই সেটি বর্ণনা করতে শুরু করে।"
          },
          {
            "en": "Ibn Kathir is blunter. He says Ibn Jarir relayed, about an army swallowed between Makkah and Madina, a hadith that is fabricated entirely, and gave no warning of it, which he calls a strange thing from him. So this narration carries no weight here, and none of the commentaries read for these verses attaches a sound hadith to 34:52. One thing must be said plainly: the verses describe deniers at their reckoning, as the text describes them. They license nothing against any living person or community, and they name no army of any present day.",
            "bn": "ইবন কাসীর আরও সোজাসুজি বলেন। তাঁর ভাষায়, মক্কা ও মদীনার মাঝখানে মাটিতে ধসে যাওয়া এক বাহিনী নিয়ে ইবন জারীর এমন একটি হাদীস এনেছেন, যা পুরোপুরি জাল, অথচ সে বিষয়ে কোনো সতর্কবাণী দেননি। তাঁর কাছ থেকে এটা বিস্ময়কর ও অদ্ভুত ব্যাপার। তাই এখানে এ বর্ণনার কোনো ওজন নেই। আর এ আয়াতগুলোর যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই ৩৪:৫২ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। একটি কথা সোজাসুজি বলা দরকার। আয়াতগুলো হিসাবের মুহূর্তে অস্বীকারকারীদের যে ছবি আঁকে, কেবল সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না, আর বর্তমান কালের কোনো বাহিনীকেও চিহ্নিত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Once, Far Now",
          "bn": "একদিন কাছে, আজ দূরে"
        },
        "p": [
          {
            "en": "Read the three verses together and a pattern of distance appears. In 34:51 they are seized min makanin qarib, from a place near. In 34:52 they reach min makanin ba'id, from a place far. In 34:53 they had disbelieved in it before and used to hurl at the unseen, again min makanin ba'id. Ibn Kathir, commenting on 34:51 to 34:54 together, explains that hurling through Zayd ibn Aslam: by guessing. The far place from which they once threw conjecture is now the place from which they stretch out a hand.",
            "bn": "তিনটি আয়াত একসঙ্গে পড়লে দূরত্বের একটা নকশা চোখে পড়ে। ৩৪:৫১ আয়াতে তাদের ধরা হয় মিম মাকানিন কারীব, কাছের জায়গা থেকে। ৩৪:৫২ আয়াতে তারা হাত বাড়ায় মিম মাকানিম বাঈদ, দূরের জায়গা থেকে। ৩৪:৫৩ আয়াতে বলা হয়, তারা আগেই তা অস্বীকার করেছিল, আর অদৃশ্যের দিকে ঢিল ছুঁড়ত, এখানেও মিম মাকানিম বাঈদ। ইবন কাসীর ৩৪:৫১ থেকে ৩৪:৫৪ পর্যন্ত একসঙ্গে ব্যাখ্যা করতে গিয়ে যায়দ ইবন আসলামের সূত্রে এই ছোঁড়ার অর্থ বলেন: আন্দাজে। যে দূর থেকে একসময় তারা অনুমানের ঢিল ছুঁড়ত, আজ সেখান থেকেই তারা হাত বাড়াচ্ছে।"
          },
          {
            "en": "What is the far place? At-Tabari, with Mujahid in his chain, and al-Baghawi say: from the Hereafter to the world; al-Qurtubi says simply, from the Hereafter. At-Tabari explains why the place is called far. They said it at the Resurrection, and accepted repentance was only ever in the world; the world has gone and become far from the Hereafter. Ibn Kathir says they have reached the abode of the Hereafter, an abode of recompense, not an abode of trial; had they believed in the world, it would have benefited them.",
            "bn": "দূরের জায়গাটা কী? তাবারী, তাঁর সনদে মুজাহিদ, আর বাগাভী বলেন: আখিরাত থেকে দুনিয়ার দিকে। কুরতুবী শুধু বলেন: আখিরাত থেকে। জায়গাটাকে কেন দূর বলা হলো, তাবারী তার কারণ বলেন। তারা কথাটা বলেছে কিয়ামতের দিন, আর কবুল হওয়ার মতো তওবা ছিল কেবল দুনিয়াতেই। দুনিয়া চলে গেছে, আখিরাত থেকে তা এখন অনেক দূরে। ইবন কাসীর বলেন, তারা পৌঁছে গেছে আখিরাতের ঘরে। সেটা প্রতিদানের ঘর, পরীক্ষার ঘর নয়। দুনিয়াতে ঈমান আনলে তা তাদের কাজে আসত।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, carries the point to the deathbed: whoever repents at death has no repentance, and he recites 4:18, nor those who die while they are disbelievers. Al-Muyassar names the lost place outright: its place is the world, and there they disbelieved. As-Sa'di sets the mercy inside the warning: had they believed while it was possible, their faith would have been accepted. That is where the verse leaves its reader. The place of faith is the world, and whoever is reading this is still in it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ কথাটাকে মৃত্যুশয্যা পর্যন্ত টেনে নেন: মৃত্যুর সময় যে তওবা করে, তার তওবা নেই। তারপর তিনি ৪:১৮ আয়াত পড়েন: আর তাদের জন্যও নয়, যারা কাফির অবস্থায় মারা যায়। মুয়াসসার হারানো জায়গাটার নাম সরাসরি বলে দেয়: ঈমানের জায়গা দুনিয়া, আর সেখানেই তারা কুফরি করেছে। সা'দী সতর্কবাণীর ভেতরেই রহমতের কথাটা রাখেন: সম্ভব থাকার সময় ঈমান আনলে তাদের ঈমান কবুল হতো। আয়াত পাঠককে এখানেই রেখে যায়। ঈমানের জায়গা এই দুনিয়া, আর যিনি এ লেখা পড়ছেন, তিনি এখনো এখানেই আছেন।"
          }
        ]
      }
    ]
  },
  "34:54": {
    "sections": [
      {
        "h": {
          "en": "Where Saba' Is Sealed",
          "bn": "যেখানে সাবার সমাপ্তি"
        },
        "p": [
          {
            "en": "Wa-hila baynahum wa-bayna ma yashtahun: and a barrier is set between them and what they desire. These fifteen Arabic words close Surah Saba'. At-Tabari, al-Qurtubi, Ibn Kathir, as-Sa'di and Ma'arif al-Qur'an each end their commentary on the surah here. The scene they finish began in 34:51, with the deniers terrified and seized from a place near, and went on in 34:52, where they cry, we believe in it. The 34:52 article follows that scene. This verse adds three last strokes: a barrier, a precedent and a cause.",
            "bn": "ওয়া হীলা বাইনাহুম ওয়া বাইনা মা ইয়াশতাহূন: আর তাদের ও তাদের কামনার মাঝে আড়াল টেনে দেওয়া হলো। আরবিতে পনেরোটি শব্দ, আর এখানেই সূরা সাবা শেষ। তাবারী, কুরতুবী, ইবন কাসীর, সা'দী ও মাআরিফুল কুরআন, সবাই এখানে এসে সূরার তাফসীর শেষ করেছেন। দৃশ্যটা শুরু হয়েছিল ৩৪:৫১ আয়াতে। অস্বীকারকারীরা আতঙ্কিত, আর কাছের জায়গা থেকেই তাদের পাকড়াও করা হচ্ছে। ৩৪:৫২ আয়াতে তারা চিৎকার করে বলে, আমরা এতে ঈমান আনলাম। সেই দৃশ্যের আলোচনা ৩৪:৫২ আয়াতের প্রবন্ধে আছে। এ আয়াত তাতে শেষ তিনটি আঁচড় যোগ করে: একটি আড়াল, একটি পূর্বদৃষ্টান্ত, আর একটি কারণ।"
          },
          {
            "en": "The verb hila is passive, and the clause does not name who sets the barrier. Al-Qurtubi traces it to the root h-w-l: the waw's vowel passed to the ha', the waw turned into a ya', and its own vowel was dropped as too heavy. At-Tabari supplies the agent at the next clause, in Allah's voice: We set the barrier between them. His opening paraphrase fixes the moment: a barrier was set between these idolaters, terrified and saying we believe in it, and what they desired then, faith in what they had denied in the world. And there was no way for them to it.",
            "bn": "হীলা ক্রিয়াটি কর্মবাচ্যে। আড়াল কে টানলেন, বাক্যটি নিজে তা বলে না। কুরতুবী এর মূল দেখান হা-ওয়াও-লাম। ওয়াও-এর স্বরচিহ্ন সরে গেছে হা-এর উপর, ওয়াও বদলে হয়েছে ইয়া, আর ভারী বলে তার নিজের স্বরচিহ্ন বাদ পড়েছে। কর্তার নাম তাবারী নেন পরের বাক্যাংশে পৌঁছে, আল্লাহর জবানিতে: আমরাই তাদের মাঝে আড়াল টেনেছি। তাঁর শুরুর ব্যাখ্যা মুহূর্তটা স্থির করে দেয়। এই মুশরিকরা যখন আতঙ্কিত হয়ে বলল, আমরা ঈমান আনলাম, তখন তাদের আর তাদের সেই সময়ের কামনার মাঝে আড়াল পড়ল। সেই কামনা হলো, দুনিয়ায় যা অস্বীকার করত, তার উপর ঈমান। আর সেখানে পৌঁছানোর কোনো পথ তাদের ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Barred From Faith Itself",
          "bn": "খোদ ঈমান থেকে আটকে দেওয়া"
        },
        "p": [
          {
            "en": "What is it they desire? The first answer is faith itself. At-Tabari gives it from al-Hasan al-Basri through four separate chains, each in nearly the same words: a barrier was set between them and faith in Allah, or simply, between them and faith. Ibn Kathir names al-Hasan, ad-Dahhak and others for the same reading, and al-Baghawi puts faith first in his list of what was barred.",
            "bn": "তারা কী কামনা করে? প্রথম উত্তর: খোদ ঈমান। তাবারী এ মত হাসান বসরী থেকে চারটি আলাদা সনদে আনেন, প্রায় একই কথায়: তাদের আর আল্লাহর উপর ঈমানের মাঝে আড়াল টানা হলো। কোনো সনদে শুধু এটুকু: তাদের আর ঈমানের মাঝে। ইবন কাসীর এ ব্যাখ্যার পক্ষে হাসান বসরী, দাহহাক ও আরও কয়েকজনের নাম নেন। বাগাভীর তালিকাতেও আটকে দেওয়া জিনিসগুলোর প্রথমটি ঈমান।"
          },
          {
            "en": "At-Tabari argues for his choice. These people, he says, wished only when they saw Allah's punishment with their own eyes, and Allah has already told what they wished for: they said, we believe in it. Allah answered, how can they reach it from a place far away, when they had disbelieved before, in the world? Since the passage runs that way, it is more fitting to read and a barrier is set between them and what they desire as news that they have no way to what they wished for, than as news about anything else.",
            "bn": "তাবারী নিজের পছন্দের পক্ষে যুক্তি দেন। তাঁর কথা হলো, এরা আকাঙ্ক্ষা করেছিল কেবল তখন, যখন আল্লাহর আযাব নিজের চোখে দেখল। আর কী চেয়েছিল, আল্লাহ তা জানিয়েই দিয়েছেন: তারা বলেছিল, আমরা এতে ঈমান আনলাম। আল্লাহ জবাব দিয়েছেন, এত দূরের জায়গা থেকে তারা এর নাগাল পাবে কীভাবে, অথচ আগে দুনিয়াতে তারা একে অস্বীকার করেছিল? প্রসঙ্গ যখন এমন, তখন এ বাক্যকে এই খবর হিসেবে পড়াই বেশি সংগত যে তারা যা চেয়েছিল, সেখানে পৌঁছানোর কোনো পথ তাদের নেই। অন্য কোনো বিষয়ের খবর ধরে পড়া ততটা সংগত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Repent, or to Go Back",
          "bn": "তওবা, নাকি ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "Close beside faith stand answers about turning back, and at-Tabari files them under his own reading, not among the others. Mujahid, through Shibl from Ibn Abi Najih, says: barred from returning to the world in order to repent. Qatada says the people longed for obedience to Allah, wishing they had practised it in the world, when they saw what they saw. Al-Qurtubi calls this Qatada's position and gives its reason: such obedience belonged to the world, and the world had passed away by then. He also records, as it is said: rescue from the punishment.",
            "bn": "ঈমানের ঠিক পাশেই আছে ফিরে আসার কথা। তাবারী এগুলো রেখেছেন নিজের মতের অধীনে, অন্য দলের মধ্যে নয়। মুজাহিদ, শিবলের সূত্রে ইবন আবী নাজীহ থেকে, বলেন: তওবা করার জন্য দুনিয়ায় ফিরে যাওয়া থেকে তাদের আটকে দেওয়া হলো। কাতাদা বলেন, যা দেখার তা যখন তারা দেখল, তখন মনে আকাঙ্ক্ষা জাগল, আহা, দুনিয়াতে যদি আল্লাহর আনুগত্য করে আসতাম! কুরতুবী একে কাতাদার মত বলে উল্লেখ করেন, কারণও দেন: সেই আনুগত্যের জায়গা ছিল দুনিয়া, আর তখন দুনিয়া বিদায় নিয়েছে। 'বলা হয়' বলে তিনি আরও আনেন: আযাব থেকে মুক্তি।"
          },
          {
            "en": "Al-Baghawi gathers three in a single line: faith, repentance and the return to the world. Al-Muyassar joins two: repentance, and going back to the world so as to believe. Ibn Kathir gives repentance its own name, from as-Suddi, and says of it: this is the choice of Ibn Jarir, that is, at-Tabari. The text of at-Tabari read for this verse, quoted in the section before, argues for faith and does not cite as-Suddi here. Both statements stand here as written.",
            "bn": "বাগাভী এক লাইনে তিনটি জিনিস একসঙ্গে বলেন: ঈমান, তওবা আর দুনিয়ায় ফিরে যাওয়া। মুয়াসসার দুটি জুড়ে দেয়: তওবা, আর ঈমান আনার জন্য দুনিয়ায় ফেরা। ইবন কাসীর সুদ্দী থেকে তওবার কথাটা আলাদা করে আনেন, তারপর বলেন: এটাই ইবন জারীরের, অর্থাৎ তাবারীর, পছন্দ। অথচ এ আয়াতে তাবারীর যে লেখা পড়া হয়েছে, আগের অংশে যার উদ্ধৃতি এসেছে, তা যুক্তি দেয় ঈমানের পক্ষে, আর এখানে সুদ্দীর নামও নেয় না। দুটি কথাই এখানে যেমন লেখা, তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Left Behind Them",
          "bn": "যা তারা পেছনে ফেলে এল"
        },
        "p": [
          {
            "en": "Other answers look to the world itself. At-Tabari introduces it with others said: barred from what they desire of wealth, children and the splendour of the world. Mujahid appears here too, now through Warqa' from the same Ibn Abi Najih: from wealth, or a child, or splendour. Ibn Zayd says: in the world they were in, and life. Ibn Kathir gives Mujahid as this world, with its wealth, splendour and family, says the like is reported from Ibn 'Abbas, Ibn 'Umar and ar-Rabi' ibn Anas, and adds that it is the view of al-Bukhari and a group.",
            "bn": "অন্য উত্তরগুলো তাকায় খোদ দুনিয়ার দিকে। তাবারী এ মত শুরু করেন 'অন্যরা বলেছেন' বলে: ধনসম্পদ, সন্তান আর দুনিয়ার চাকচিক্য, তাদের কামনার এসব জিনিস থেকে তাদের আটকে দেওয়া হলো। মুজাহিদ এখানেও আছেন, এবার ওয়ারকার সূত্রে, সেই ইবন আবী নাজীহ থেকেই: সম্পদ, কিংবা সন্তান, কিংবা চাকচিক্য। ইবন যায়দ বলেন: যে দুনিয়ায় তারা ছিল, আর জীবন। ইবন কাসীরের বর্ণনায় মুজাহিদের কথা: এই দুনিয়া, তার সম্পদ, চাকচিক্য আর পরিবার। তিনি জানান, এমন কথা ইবন আব্বাস (রাঃ), ইবন উমর (রাঃ) ও রাবী' ইবন আনাস থেকেও বর্ণিত। সঙ্গে যোগ করেন, এটাই বুখারী ও একদল আলেমের মত।"
          },
          {
            "en": "As-Sa'di fills out the list: desires and pleasures, children, wealth, servants and soldiers. Then the picture: they were left alone with their deeds; they came singly, as they were created, and left what they had been granted behind their backs. His wording echoes 6:94, where Allah says to such people, you have come to Us singly as We created you the first time. Al-Qurtubi and al-Baghawi each record this reading under it is said: for al-Qurtubi, their wealth and families in the world; for al-Baghawi, the bliss of the world and its bloom.",
            "bn": "সা'দী তালিকাটা আরও ভরিয়ে দেন: প্রবৃত্তির চাওয়া আর ভোগের স্বাদ, সন্তান, সম্পদ, সেবক আর সৈন্যসামন্ত। তারপর একটি ছবি আঁকেন: তারা নিজেদের আমল নিয়ে একা পড়ে গেল। এল একা একা, যেমন তাদের সৃষ্টি করা হয়েছিল, আর যা কিছু দেওয়া হয়েছিল, সব ফেলে এল পিঠের পেছনে। তাঁর এ কথায় ৬:৯৪ আয়াতের প্রতিধ্বনি আছে, যেখানে আল্লাহ এমন লোকদের বলেন: তোমরা আমার কাছে এসেছ একা একা, যেমন প্রথমবার তোমাদের সৃষ্টি করেছিলাম। কুরতুবী আর বাগাভী দুজনেই এ মত আনেন 'বলা হয়' বলে। কুরতুবীর ভাষায়: দুনিয়াতে তাদের ধনসম্পদ আর পরিবার। বাগাভীর ভাষায়: দুনিয়ার সুখ আর তার জৌলুস।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Worlds at Once",
          "bn": "একসঙ্গে দুই জগৎ"
        },
        "p": [
          {
            "en": "So is it faith, or the world? Ibn Kathir answers directly: the correct view is that there is no contradiction between the two sayings. A barrier was set between them and their desires in the world, and between them and what they sought in the Hereafter, and they were kept from it. Ma'arif al-Qur'an likewise holds both. On the Day of Judgement they will seek salvation and Paradise and fail to have it; at the time of death, the worldly wealth they wished for is kept from them by the barrier of death.",
            "bn": "তাহলে ঈমান, নাকি দুনিয়া? ইবন কাসীর সরাসরি উত্তর দেন: সঠিক কথা হলো, দুই মতের মধ্যে কোনো বিরোধ নেই। দুনিয়াতে তাদের কামনার জিনিস আর তাদের মাঝে আড়াল পড়েছে, আবার আখিরাতে যা চাইল, তার মাঝেও। দুটো থেকেই তারা বঞ্চিত। মাআরিফুল কুরআনও দুটোই রাখে। কিয়ামতের দিন তারা মুক্তি আর জান্নাত চাইবে, কিন্তু পাবে না। আবার মৃত্যুর সময়েও কথাটা খাটে: যে দুনিয়াবি সম্পদ তারা চাইত, মৃত্যুর আড়াল তাকে তাদের কাছ থেকে সরিয়ে রাখে।"
          },
          {
            "en": "At-Tabari weighed the same answers and chose faith, because the passage has just reported what they wished for. Ibn Kathir and Ma'arif al-Qur'an let the barrier fall across both worlds. The two positions stand side by side here. Ma yashtahun, what they desire, names no object in the Arabic, and that open place is where the readings divide.",
            "bn": "তাবারী একই উত্তরগুলো ওজন করে বেছে নিয়েছিলেন ঈমান, কারণ ঠিক আগেই আয়াত জানিয়েছে তারা কী চেয়েছিল। ইবন কাসীর আর মাআরিফুল কুরআন আড়ালটাকে দুই জগতেই বিছিয়ে দেন। দুটি অবস্থানই এখানে পাশাপাশি থাকল। মা ইয়াশতাহূন, অর্থাৎ যা তারা কামনা করে, কথাটি আরবিতে কোনো নির্দিষ্ট জিনিসের নাম নেয় না। মতের ভাগাভাগি ঠিক এই খোলা জায়গাটাতেই।"
          },
          {
            "en": "Ibn Kathir also records, from Ibn Abi Hatim, a long report through 'Ikrima from Ibn 'Abbas about a young Israelite heir. He himself calls it gharib and says its soundness is in question. He reads its fit to the verse in this sense: that the disbelievers all die with their souls clinging to the life of this world, as this deluded man went after what he wanted and death came on him suddenly. The article does not treat the report as the occasion of the verse, and draws nothing else from it.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে আরও একটি লম্বা বর্ণনা আনেন। সনদ ইকরিমা হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত, আর গল্পটা বনী ইসরাঈলের এক তরুণ উত্তরাধিকারীকে নিয়ে। তিনি নিজেই একে গারীব বলেন, আর জানান, এর বিশুদ্ধতা নিয়ে প্রশ্ন আছে। আয়াতের সঙ্গে এর মিল তিনি দেখান এই অর্থে: কাফিররা সবাই এমন অবস্থায় মারা যায় যে তাদের প্রাণ দুনিয়ার জীবনে আটকে থাকে। যেমন ধোঁকায় পড়া এই লোকটি নিজের চাওয়ার পেছনে ছুটেছিল, আর হঠাৎ মৃত্যু এসে তাকে ধরে ফেলল। প্রবন্ধ এ বর্ণনাকে আয়াত নাযিলের প্রেক্ষাপট ধরে না, এ থেকে অন্য কিছুও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Kind, Who Went Before",
          "bn": "আগে যারা একই পথে ছিল"
        },
        "p": [
          {
            "en": "Kama fu'ila bi-ashya'ihim min qabl: as was done with their kind before. At-Tabari and al-Qurtubi both explain the shape of the word. Ashya' is the plural of shiya', and shiya' is the plural of shi'a, so ashya' is a plural of a plural. Ma'arif al-Qur'an gives the sense of the singular: one who follows someone and thinks as he does is called his shi'a, his partisan. The ashya' of these deniers, then, are all who held the same course before them.",
            "bn": "কামা ফুইলা বিআশইয়াইহিম মিন কাবল: যেমনটা আগে করা হয়েছিল তাদের সমগোত্রীয়দের সঙ্গে। শব্দটির গড়ন তাবারী আর কুরতুবী দুজনেই বুঝিয়ে দেন। আশইয়া' হলো শিয়া'-এর বহুবচন, আর শিয়া' হলো শী'আর বহুবচন। অর্থাৎ আশইয়া' বহুবচনেরও বহুবচন। একবচনের অর্থ দেয় মাআরিফুল কুরআন: যে কাউকে অনুসরণ করে আর তার মতো করে ভাবে, তাকে বলা হয় তার শী'আ, তার অনুসারী। তাহলে এই অস্বীকারকারীদের আশইয়া' হলো তারা সবাই, যারা তাদের আগে একই পথ ধরে চলেছিল।"
          },
          {
            "en": "Who exactly? A report in at-Tabari through Ibn Abi Najih: the disbelievers before them. Al-Qurtubi: those who passed among the bygone generations that disbelieved. Al-Baghawi: their peers, those in the same state among the disbelievers. Al-Muyassar: their likes among the disbelievers of former nations. As-Sa'di: the earlier nations, when destruction came to them. Every gloss looks back in time. The verse describes, as the text describes, the idolaters of that day and the nations before them. It licenses nothing against any living person or community, and no one alive is to be counted among these ashya'.",
            "bn": "ঠিক কারা? ইবন আবী নাজীহের সূত্রে তাবারীর এক বর্ণনায়: তাদের আগের কাফিররা। কুরতুবী: অতীতের কাফির প্রজন্মগুলোর যারা গত হয়েছে। বাগাভী: তাদের সমকক্ষ, কাফিরদের মধ্যে যারা একই অবস্থায় ছিল। মুয়াসসার: পূর্ববর্তী জাতিগুলোর কাফিরদের মধ্যে তাদের মতো লোকেরা। সা'দী: আগের জাতিগুলো, যখন তাদের উপর ধ্বংস নেমে এসেছিল। প্রতিটি ব্যাখ্যাই অতীতের দিকে তাকায়। আয়াতটি সেই সময়ের মুশরিক আর তাদের আগের জাতিগুলোর কথাই বলে, ঠিক যেভাবে পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ বেঁচে থাকা কাউকে এই আশইয়া'-র মধ্যে গণ্য করার সুযোগও নেই।"
          },
          {
            "en": "And what was done to them? At-Tabari, again in Allah's voice: We did not accept their faith at that time, just as We did not accept it, at such a time, from their likes. Qatada, in at-Tabari, places the precedent in this world: when they saw the punishment, faith was not accepted from them. Al-Baghawi says faith and repentance were not accepted at the time of despair. Ibn Kathir recalls the nations who denied the messengers and wished they had believed once Allah's might came, and sets 40:84 and 40:85 beside it.",
            "bn": "আর তাদের সঙ্গে কী করা হয়েছিল? তাবারী আবারও আল্লাহর জবানিতে বলেন: সে সময় আমরা তাদের ঈমান কবুল করিনি, যেমন এমন সময়ে তাদের মতো অন্যদের ঈমানও কবুল করিনি। তাবারীর বর্ণনায় কাতাদা দৃষ্টান্তটা রাখেন এই দুনিয়াতেই: আযাব দেখার পর তাদের ঈমান কবুল করা হয়নি। বাগাভী বলেন, হতাশার সময়ে তাদের ঈমান ও তওবা কবুল হয়নি। ইবন কাসীর স্মরণ করান রসূলদের অস্বীকারকারী অতীত জাতিগুলোর কথা। আল্লাহর শাস্তি নেমে আসার পর তারা চেয়েছিল, আহা, যদি ঈমান আনতাম! তিনি পাশে রাখেন ৪০:৮৪ ও ৪০:৮৫ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt That Breeds Disquiet",
          "bn": "যে সন্দেহ অস্থিরতা জন্মায়"
        },
        "p": [
          {
            "en": "Innahum kanu fi shakkin murib: indeed, they were in disquieting doubt. Doubt of what? Al-Qurtubi: of the messengers, the Raising, the Garden and the Fire; and, as it is said, of religion and tawhid, adding that the meaning is one. Al-Muyassar names the messengers, the Raising and the Reckoning, and al-Baghawi the Raising and the punishment coming down on them. Ma'arif al-Qur'an puts it in terms of the Prophet ﷺ: they did not believe in his prophethood, nor were they certain that the Qur'an is Allah's word.",
            "bn": "ইন্নাহুম কানূ ফী শাক্কিম মুরীব: নিশ্চয়ই তারা ছিল অস্থির-করা সন্দেহে। কিসের সন্দেহ? কুরতুবী বলেন: রসূলদের ব্যাপারে, পুনরুত্থান, জান্নাত আর জাহান্নামের ব্যাপারে। 'বলা হয়' বলে আরেকটি কথা আনেন: দ্বীন ও তাওহীদের ব্যাপারে। তারপর বলেন, অর্থ একই। মুয়াসসার নাম নেয় রসূল, পুনরুত্থান আর হিসাবের। বাগাভী বলেন, পুনরুত্থান আর তাদের উপর আযাব নেমে আসার ব্যাপারে। মাআরিফুল কুরআন কথাটা বলে নবী ﷺ-কে ঘিরে: তারা তাঁর নবুওয়াতে ঈমান আনেনি, আর কুরআন যে আল্লাহর বাণী, সে বিষয়েও তাদের দৃঢ় বিশ্বাস ছিল না।"
          },
          {
            "en": "At-Tabari is the most concrete. Before, in the world, they doubted the punishment their prophet had warned of: unless they turned back from disbelief and the worship of idols, Allah would destroy them, soon in this world and later in the Hereafter. Murib, he says, is a doubt that brings on its holder something that disquiets him with harm. He takes it from araba ar-rajul, said of a man who did something suspicious, and quotes a rajaz line about one Abu Dhu'ayb who sniffs at the poet whenever he returns, as though, at-Tabari explains, I had brought him something suspicious.",
            "bn": "তাবারীর ব্যাখ্যা সবচেয়ে নির্দিষ্ট। আগে, দুনিয়াতে, তারা সন্দেহে ছিল সেই আযাব নিয়ে, যার ব্যাপারে তাদের নবী সতর্ক করেছিলেন। কুফর আর মূর্তিপূজা থেকে ফিরে না এলে আল্লাহ তাদের ধ্বংস করবেন, দুনিয়াতে শিগগিরই, আর আখিরাতে পরে। তাবারী বলেন, মুরীব এমন সন্দেহ, যা তার ধারকের উপর ক্ষতির অস্থিরতা ডেকে আনে। শব্দটি তিনি নেন আরাবার রাজুল কথাটি থেকে, যা বলা হয় সন্দেহজনক কাজ করে বসা লোকের বেলায়। সাক্ষী হিসেবে আনেন রাজায ছন্দের একটি কবিতা। কবির নালিশ, আবু যুআইব নামের এক লোক, তিনি বাইরে থেকে ফিরলেই তাঁর গা শুঁকে দেখে। তাবারীর ব্যাখ্যায় শেষ কথাটির মানে: যেন আমি তার কাছে সন্দেহজনক কিছু নিয়ে এসেছি।"
          },
          {
            "en": "Al-Qurtubi gives two ways to read murib. It may mean something that arouses suspicion, from araba ar-rajul, a man became suspect. Or, for those who take it from rayb, doubt and accusation, shakkun murib is emphasis, as the Arabs say 'ajabun 'ajib, a wondrous wonder. Al-Baghawi says it cast suspicion and accusation on them. As-Sa'di turns to the heart: a doubt producing suspicion and disquiet of heart, and so they did not believe, and were not granted a chance to make amends when they asked for one. The same phrase recurs in 11:110 and 14:9.",
            "bn": "কুরতুবী মুরীব শব্দটি পড়ার দুটি পথ দেখান। এক, যা সন্দেহ জাগায়। আরাবার রাজুল মানে লোকটি সন্দেহভাজন হয়ে গেল। দুই, যাঁরা শব্দটি রাইব থেকে নেন, অর্থাৎ সন্দেহ ও অভিযোগ, তাঁদের মতে শাক্কুন মুরীব জোর দেওয়ার রীতি। আরবরা যেমন বলে আজাবুন আজীব, আশ্চর্যের চেয়েও আশ্চর্য। বাগাভী বলেন, এ সন্দেহ তাদের উপর সংশয় আর অভিযোগ চাপিয়ে দেয়। সা'দী তাকান হৃদয়ের দিকে: এমন সন্দেহ, যা সংশয় আর মনের অস্থিরতা জন্ম দেয়। এ কারণেই তারা ঈমান আনেনি। আর যখন ভুল শুধরে নেওয়ার সুযোগ চাইল, সে সুযোগ মেলেনি। একই কথা ১১:১১০ ও ১৪:৯ আয়াতেও এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dying on Doubt, Raised on It",
          "bn": "সন্দেহে মৃত্যু, সন্দেহেই ওঠা"
        },
        "p": [
          {
            "en": "Ibn Kathir ties it to what came before: in the world they were in doubt and suspicion, and that is why faith was not accepted from them when they saw the punishment. At-Tabari and Ibn Kathir both place kanu, they were, in the world: the doubt was the state they lived in. Ibn Kathir then closes his commentary on the surah with a saying of Qatada: beware of doubt and suspicion, for whoever dies on doubt is raised on it, and whoever dies on certainty is raised on it.",
            "bn": "ইবন কাসীর একে আগের কথার সঙ্গে জুড়ে দেন: দুনিয়াতে তারা সন্দেহ আর সংশয়ে ছিল, তাই আযাব চোখে দেখার সময় তাদের ঈমান কবুল হয়নি। কানূ, অর্থাৎ তারা ছিল, শব্দটিকে তাবারী আর ইবন কাসীর দুজনেই দুনিয়ার জীবনের সঙ্গে জোড়েন। সন্দেহটাই ছিল তাদের জীবনের অবস্থা। এরপর ইবন কাসীর সূরার তাফসীর শেষ করেন কাতাদার একটি কথা দিয়ে: সন্দেহ আর সংশয় থেকে সাবধান! যে সন্দেহের উপর মারা যায়, তাকে সন্দেহের উপরই ওঠানো হবে। আর যে ইয়াকীনের উপর মারা যায়, তাকে ওঠানো হবে ইয়াকীনের উপর।"
          },
          {
            "en": "No commentary read for this verse attaches a hadith to it. A general narration, not tied to this verse, runs close to Qatada's words. Muslim records it in his Sahih (2878): \"Jabir reported: I heard Allah's Apostle (ﷺ) as saying. Every servant would be raised (in the same very state) in which he dies.\" Qatada's warning and this report point the same way.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে জোড়া নয়, কাতাদার কথার খুব কাছাকাছি। মুসলিম তাঁর সহীহ গ্রন্থে (২৮৭৮) তা এনেছেন: জাবির (রাঃ) বলেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: প্রত্যেক বান্দাকে সেই অবস্থাতেই ওঠানো হবে, যে অবস্থায় সে মারা যায় (আমাদের অনুবাদ)। কাতাদার সতর্কবাণী আর এই হাদীস একই দিকে ইশারা করে।"
          },
          {
            "en": "Saba' thus ends by naming the cause after the result. The barrier came at the moment of seeing; the doubt had been there long before it. Earlier in the surah, 34:46 asked the same hearers for one thing: to stand for Allah in pairs or alone, and then reflect. The reader still stands on the near side of the barrier, before what al-Baghawi calls the time of despair, while that kind of reflection can still change where a life ends.",
            "bn": "এভাবে সূরা সাবা ফলের পরে কারণের নাম বলে শেষ হয়। আড়াল এসেছিল দেখার মুহূর্তে, অথচ সন্দেহ ছিল তার অনেক আগে থেকে। এ সূরারই ৩৪:৪৬ আয়াত একই শ্রোতাদের কাছে একটিমাত্র জিনিস চেয়েছিল: আল্লাহর জন্য দুজন দুজন করে বা একা একা দাঁড়াও, তারপর চিন্তা করো। পাঠক এখনো আড়ালের এপারে দাঁড়িয়ে, বাগাভী যাকে হতাশার সময় বলেন, তার আগে। এখনো এমন চিন্তা বদলে দিতে পারে, একটি জীবন কোথায় গিয়ে শেষ হবে।"
          }
        ]
      }
    ]
  }
});
