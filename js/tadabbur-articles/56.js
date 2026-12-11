/**
 * Tadabbur long-form articles — surah 56.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "56:1": {
    "sections": [
      {
        "h": {
          "en": "Three Words, One Root",
          "bn": "তিন শব্দ, এক ধাতু"
        },
        "p": [
          {
            "en": "Idha waqa'at al-waqi'ah: when the Occurrence occurs. Surah al-Waqi'ah opens with three Arabic words and takes its name from the last of them. The verb waqa'at and its subject al-waqi'ah come from one root, w-q-', which the Qur'an uses again for the same event at 69:15 and for a punishment bound to happen at 70:1. The line says, almost literally, when the thing that happens happens. It gives the event no colour and no date, only the fact of its coming.",
            "bn": "ইযা ওয়াকাআতিল ওয়াকিআ: যখন সেই অবশ্যম্ভাবী ঘটনা ঘটবে। সূরা ওয়াকিআ শুরু হয় তিনটি আরবি শব্দে, আর সূরার নামটি এসেছে শেষ শব্দ থেকে। ক্রিয়া ওয়াকাআত আর কর্তা আল-ওয়াকিআ, দুটোই এক ধাতুর, ও-ক-আ। কুরআন এই ধাতু আবার আনে ৬৯:১৫ আয়াতে, একই ঘটনার জন্য, আর ৭০:১ আয়াতে, অবধারিত এক শাস্তির জন্য। আক্ষরিকভাবে আয়াতটি প্রায় এমন: যা ঘটার, তা যখন ঘটবে। ঘটনাটির কোনো রং নেই, তারিখ নেই। আছে শুধু তার আসার খবর।"
          },
          {
            "en": "The opening is a conditional clause held open. The next two verses add that nothing will belie its occurrence (56:2) and that it brings some down and raises others (56:3). At 56:4 a second when begins, with the earth shaken, and that verse has its own article here. Then 56:7 sorts people into three kinds, and 56:8 and 56:10 name two of them, each discussed in its own place. This article stays with the first three words: what the Occurrence is, why it bears that name, how the sentence is built, and what the commentators record about the surah.",
            "bn": "শুরুর বাক্যটি শর্তের, আর তার উত্তর এখনো ঝুলে আছে। পরের দুই আয়াত জানায়, তার সংঘটনকে মিথ্যা বলার কেউ থাকবে না (৫৬:২), আর সে কাউকে নামিয়ে দেবে, কাউকে তুলে ধরবে (৫৬:৩)। ৫৬:৪ আয়াতে শুরু হয় দ্বিতীয় 'যখন', পৃথিবী কেঁপে ওঠার কথা দিয়ে। সে আয়াতের আলাদা প্রবন্ধ আছে। তারপর ৫৬:৭ মানুষকে তিন ভাগে ভাগ করে, আর ৫৬:৮ ও ৫৬:১০ তার দুই দলের নাম নেয়। সেগুলোর আলোচনাও নিজ নিজ জায়গায়। এ প্রবন্ধ থাকবে প্রথম তিনটি শব্দ নিয়ে: ঘটনাটি কী, এ নাম কেন, বাক্যটি কীভাবে গড়া, আর গোটা সূরা সম্পর্কে তাফসীরকারেরা কী লিখে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkan, Save a Few Verses",
          "bn": "মক্কী, কয়েকটি আয়াত বাদে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his commentary on the surah with a single phrase: it is Makkan. Al-Qurtubi gives the same verdict with names behind it: Makkan in the view of al-Hasan, 'Ikrimah, Jabir and 'Ata'. He then records two reports of exceptions. The first, from a name his text gives as Ibn Qatada, says one verse came down in Madinah: And you make your provision that you deny (56:82). On every view he relays, the body of the surah is Makkan; the reports differ only over which few verses, if any, came down elsewhere and when.",
            "bn": "ইবন কাসীর সূরার তাফসীর শুরু করেন এক কথায়: সূরাটি মক্কী। কুরতুবীও একই রায় দেন, সঙ্গে নামও দেন: হাসান, ইকরিমা, জাবির ও আতার মতে সূরাটি মক্কী। তারপর তিনি দুটি ব্যতিক্রমের কথা তুলে ধরেন। প্রথমটি এমন এক নামে, যা তাঁর পাঠে আছে ইবন কাতাদা হিসেবে। তাতে বলা হয়, একটি আয়াত নাযিল হয়েছিল মদীনায়: আর তোমরা মিথ্যা বলাকেই নিজেদের রিযিক বানিয়ে নাও (৫৬:৮২)। তিনি যত মত এনেছেন, সবগুলোতেই সূরার মূল অংশ মক্কী। মতভেদ শুধু এ নিয়ে যে অল্প কয়েকটি আয়াত অন্য কোথাও, অন্য সময়ে নাযিল হয়েছিল কি না।"
          },
          {
            "en": "The second report is al-Kalbi's: Makkan except four verses. Two of them, Is it to this statement that you are indifferent (56:81) and the verse after it, he says came down on a journey towards Makkah; the other two, a company of the former peoples and a company of the later peoples (56:39 and 56:40), came down on the journey to Madinah. Al-Qurtubi sets the views side by side and does not choose between them. On every account, the opening when belongs to the Makkan core.",
            "bn": "দ্বিতীয় বর্ণনা কালবীর: চারটি আয়াত বাদে সূরাটি মক্কী। তাঁর ভাষ্যে, এর দুটি, তোমরা কি এই বাণীকেই তুচ্ছ করছ (৫৬:৮১) আর তার পরের আয়াত, নাযিল হয়েছিল মক্কার দিকে এক সফরে। বাকি দুটি, পূর্ববর্তীদের মধ্য থেকে একদল ও পরবর্তীদের মধ্য থেকে একদল (৫৬:৩৯ ও ৫৬:৪০) নাযিল হয়েছিল মদীনার সফরে। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। প্রতিটি বর্ণনাতেই শুরুর 'যখন' সূরার মক্কী অংশের ভেতরে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cry That Comes Down",
          "bn": "নেমে আসা সেই আওয়াজ"
        },
        "p": [
          {
            "en": "At-Tabari explains the verse in one sentence: when the Cry of the Resurrection comes down, and that is when the Trumpet is blown for the rising of the Hour. His word for the Cry is as-sayha, a shout or blast, and his verb is nazalat, it descended. He supports it with a single early voice. Ad-Dahhak, in at-Tabari's report, said of when the Occurrence occurs: meaning the Cry. On this reading al-waqi'ah first names a sound: the Trumpet's blast falling on creation as the Hour begins to stand.",
            "bn": "তাবারী আয়াতটির ব্যাখ্যা দেন এক বাক্যে: যখন কিয়ামতের সেই আওয়াজ নেমে আসবে, আর তা হলো কিয়ামত কায়েমের জন্য শিঙায় ফুঁ দেওয়ার সময়। আওয়াজের জন্য তাঁর শব্দ আস-সাইহা, মানে চিৎকার বা বিকট ধ্বনি। আর ক্রিয়া নাযালাত, অর্থাৎ নেমে এল। এর সমর্থনে তিনি আনেন আগের যুগের একটি কণ্ঠ। তাবারীর বর্ণনায় দাহহাক বলেছেন, যখন সেই ঘটনা ঘটবে, মানে সেই আওয়াজ। এই পাঠে আল-ওয়াকিআ আগে একটি ধ্বনির নাম, তারপর একটি দিনের। শিঙার ফুঁ যে মুহূর্তে সৃষ্টির উপর নেমে আসে আর কিয়ামত দাঁড়াতে শুরু করে, সেই মুহূর্ত।"
          },
          {
            "en": "Others name the whole event first. Al-Baghawi writes: when the Resurrection rises; and then, with it is said, when the Cry of the Resurrection comes down, which is the last blast. Al-Qurtubi gives the Resurrection rising and adds that what is meant is the last blast. The Muyassar, explaining the first three verses together, keeps only the first part: when the Resurrection rises. As-Sa'di's comment on the verse, in the text available here, breaks off after one clause: Allah tells of the state of the Occurrence that must come to pass, which is the Resurrection.",
            "bn": "অন্যরা আগে পুরো ঘটনার নাম নেন। বাগাভী লেখেন: যখন কিয়ামত কায়েম হবে। তারপর 'বলা হয়' কথাটি দিয়ে আনেন: যখন কিয়ামতের আওয়াজ নেমে আসবে, আর তা শেষ ফুঁৎকার। কুরতুবীও বলেন কিয়ামত কায়েম হওয়ার কথা, সঙ্গে যোগ করেন যে উদ্দেশ্য শেষ ফুঁৎকার। মুয়াসসার প্রথম তিনটি আয়াত একসঙ্গে ব্যাখ্যা করে, আর রাখে শুধু প্রথম অংশটুকু: যখন কিয়ামত কায়েম হবে। এখানে পাওয়া পাঠে সা'দীর মন্তব্য একটি বাক্যাংশের পরেই থেমে গেছে: আল্লাহ জানাচ্ছেন সেই ঘটনার অবস্থা, যা ঘটতেই হবে, আর তা কিয়ামত।"
          },
          {
            "en": "The two descriptions are less opposed than they first look. One names the Day; the other names the sound that opens it. At-Tabari already holds them in one sentence, the Cry coming down when the Trumpet is blown for the Hour. Al-Baghawi keeps them as two statements, with the second introduced as something said. Al-Qurtubi joins them as an event and its intended moment. Whichever is meant, the verse begins at the point where waiting ends and nothing can be pushed back to tomorrow.",
            "bn": "প্রথম দেখায় যতটা মনে হয়, দুই বর্ণনা ততটা বিপরীত নয়। একটি দিনটির নাম নেয়, অন্যটি সেই ধ্বনির, যা দিনটিকে খুলে দেয়। তাবারী দুটোকে আগেই এক বাক্যে বেঁধেছেন: কিয়ামতের জন্য শিঙায় ফুঁ দেওয়ার সময় আওয়াজ নেমে আসে। বাগাভী দুটোকে রাখেন দুই কথা হিসেবে, দ্বিতীয়টি 'বলা হয়' দিয়ে। কুরতুবী দুটোকে জোড়েন ঘটনা আর তার উদ্দিষ্ট মুহূর্ত হিসেবে। যেটাই উদ্দেশ্য হোক, আয়াত শুরু হয় ঠিক সেখানে, যেখানে অপেক্ষা ফুরায়, আর কোনো কিছুই আর কালকের জন্য তুলে রাখা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Given to Warn",
          "bn": "সতর্ক করার জন্য নাম"
        },
        "p": [
          {
            "en": "At-Tabari's second report goes back to Ibn 'Abbas (RA), on when the Occurrence occurs: al-Waqi'ah, at-Tamma, as-Sakhkha and the like are among the names of the Resurrection; Allah made it great and warned His servants of it. Ibn Kathir says the same in brief: al-Waqi'ah is one of the names of the Day of Resurrection. The word works here as a name, one of several the Qur'an gives a single Day.",
            "bn": "তাবারীর দ্বিতীয় বর্ণনা পৌঁছায় ইবন আব্বাস (রাঃ) পর্যন্ত। 'যখন সেই ঘটনা ঘটবে' প্রসঙ্গে তিনি বলেন: আল-ওয়াকিআ, আত-তাম্মা, আস-সাখখা এবং এ ধরনের আরও কিছু কিয়ামতের নাম। আল্লাহ তাকে মহান করে তুলেছেন আর তাঁর বান্দাদের তা থেকে সাবধান করেছেন। ইবন কাসীর সংক্ষেপে একই কথা বলেন: আল-ওয়াকিআ কিয়ামত দিবসের নামগুলোর একটি। এখানে শব্দটি কাজ করে নাম হিসেবে। একই দিনের জন্য কুরআন যে কয়েকটি নাম দেয়, এটি তার একটি।"
          },
          {
            "en": "The other two names in his list stand in the Qur'an in sentences shaped much like this one. But when there comes the greatest Overwhelming, at-Tamma al-kubra (79:34). But when there comes the Deafening Blast, as-Sakhkha (80:33). Each opens with a when and a Day named by what it does. Al-Waqi'ah returns at 69:15, then on that Day the Occurrence will occur, and Ibn Kathir cites that verse here. One name speaks of what overwhelms, one of what deafens, and this one of what simply comes to pass.",
            "bn": "তাঁর তালিকার বাকি দুটি নাম কুরআনে এসেছে প্রায় এই আয়াতের মতো গড়নের বাক্যে। ৭৯:৩৪ আয়াতে: অতঃপর যখন আসবে মহাবিপর্যয়, আত-তাম্মাতুল কুবরা। ৮০:৩৩ আয়াতে: অতঃপর যখন আসবে কান-ফাটানো সেই ধ্বনি, আস-সাখখা। প্রতিটি শুরু হয় 'যখন' দিয়ে, আর দিনটির নাম আসে সে কী করে তা দিয়ে। আল-ওয়াকিআ আবার আসে ৬৯:১৫ আয়াতে: সেদিন ঘটে যাবে সেই ঘটনা। ইবন কাসীর এখানে সে আয়াতটি উদ্ধৃত করেন। একটি নাম বলে যা ছেয়ে ফেলে, একটি বলে যা কান বধির করে দেয়, আর এটি বলে যা কেবল ঘটে যায়।"
          },
          {
            "en": "The report also gives the reason behind the naming, in two verbs: Allah made the Day great, and He warned His servants of it. A name chosen to warn is itself a kind of care, since whoever is warned is told before the event, while there is still time to act on the telling. Read this way, the opening of the surah is not a threat thrown at an audience but notice given to people who can still change course.",
            "bn": "বর্ণনাটি নামকরণের কারণও জানায়, দুটি ক্রিয়ায়: আল্লাহ দিনটিকে মহান করেছেন, আর বান্দাদের তা থেকে সাবধান করেছেন। সাবধান করার জন্য বেছে নেওয়া নাম নিজেই এক ধরনের যত্ন। যাকে সাবধান করা হয়, তাকে জানানো হয় ঘটনার আগে, যখন শুনে কিছু করার সময় তখনো হাতে আছে। এভাবে পড়লে সূরার শুরু শ্রোতার দিকে ছুড়ে দেওয়া হুমকি নয়। এটি আগাম খবর, এমন মানুষের জন্য যারা এখনো পথ বদলাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Near, Heavy, or Certain",
          "bn": "নিকট, ভারী, নাকি নিশ্চিত"
        },
        "p": [
          {
            "en": "Why should this Day be called the Occurrence? The commentators give three reasons. Al-Qurtubi offers two: it is named waqi'ah because it falls soon, from near at hand; and, introduced with it is said, because of the many hardships that fall within it. Ibn Kathir gives a third: the Day bears the name because its being and its existence are certain, and he cites 69:15. Ma'arif al-Qur'an, following Ibn Kathir, puts it as a Day about whose coming there is no room for doubt, real and sure to come to pass.",
            "bn": "এই দিনকে 'ঘটনা' বলা হয় কেন? তাফসীরকারেরা তিনটি কারণ দেন। কুরতুবী দেন দুটি। প্রথমত, এর নাম ওয়াকিআ কারণ এটি ঘটবে কাছাকাছি সময়ে, দূরে নয়। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে: কারণ এতে বহু কষ্ট ও বিপদ এসে পড়বে। ইবন কাসীর দেন তৃতীয় কারণ: দিনটি ঘটবেই, তার অস্তিত্ব নিশ্চিত, তাই এ নাম। সঙ্গে তিনি উদ্ধৃত করেন ৬৯:১৫ আয়াত। মাআরিফুল কুরআন ইবন কাসীরকে অনুসরণ করে বলে: এ দিনের আগমনে সন্দেহের কোনো জায়গা নেই, এটি সত্য এবং অবশ্যই ঘটবে।"
          },
          {
            "en": "As-Sa'di's surviving clause, the Occurrence that must come to pass, sits close to Ibn Kathir's reason. The three explanations are not exclusive, but the commentators give them as separate reasons and none of the texts fetched here ranks them, so this article leaves them side by side. Nearness says the Day is closer than it feels. Hardship says it will weigh on those it falls upon. Certainty says that, whatever its timing and its weight, it will not fail to arrive.",
            "bn": "সা'দীর যে বাক্যাংশটুকু টিকে আছে, যা ঘটতেই হবে সেই ঘটনা, তা ইবন কাসীরের কারণের কাছাকাছি। তিনটি ব্যাখ্যা একে অপরকে বাতিল করে না। তবে তাফসীরকারেরা এগুলো আলাদা কারণ হিসেবেই দিয়েছেন, আর এখানে পড়া কোনো পাঠ এদের মধ্যে ক্রম ঠিক করে দেয়নি। তাই এ প্রবন্ধ তিনটিকে পাশাপাশিই রাখছে। নৈকট্য বলে, দিনটি যতটা দূরে মনে হয় ততটা দূরে নয়। কষ্ট বলে, যাদের উপর তা আসবে তাদের উপর তা ভারী হয়ে নামবে। নিশ্চয়তা বলে, সময় আর ভার যেমনই হোক, দিনটি আসতে ব্যর্থ হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Opening When Lands",
          "bn": "প্রথম 'যখন' কোথায় গিয়ে থামে"
        },
        "p": [
          {
            "en": "A sentence that begins with idha, when, normally waits for its main clause. Al-Qurtubi notes first that something is left unsaid at the start: remember when the Occurrence occurs, with the command to remember understood. Read that way, the verse is an instruction to the listener to hold the Day in mind. He then records a second view, from al-Jurjani, which removes the waiting altogether by reading the opening word differently, before returning to where the first view finds the sentence's answer.",
            "bn": "ইযা, অর্থাৎ 'যখন', দিয়ে শুরু হওয়া বাক্য সাধারণত তার মূল অংশের অপেক্ষায় থাকে। কুরতুবী প্রথমে বলেন, শুরুতে একটি কথা উহ্য আছে: স্মরণ করো, যখন সেই ঘটনা ঘটবে। স্মরণ করার আদেশটি বোঝা যায়, বলা হয়নি। এভাবে পড়লে আয়াতটি শ্রোতার প্রতি এক নির্দেশ: দিনটিকে মনে রাখো। তারপর তিনি জুরজানীর একটি মত আনেন, যা শুরুর শব্দটিকে ভিন্নভাবে পড়ে অপেক্ষাটাই তুলে দেয়। এরপর ফিরে আসেন প্রথম মতে, বাক্যের উত্তর সেখানে কোথায়, সে কথায়।"
          },
          {
            "en": "Al-Jurjani, in al-Qurtubi's report, takes idha as a connective that adds no time-condition, so the meaning becomes: the Occurrence has occurred. He compares the Hour has drawn near (54:1) and the command of Allah has come (16:1), and the way people say the fast has come when they mean it has drawn close. On this reading the past tense speaks of nearness: the Day is so close that it is told as already done. The hearer stands at its edge, not waiting for a clause.",
            "bn": "কুরতুবীর বর্ণনায় জুরজানী ইযাকে ধরেন সংযোগসূচক শব্দ হিসেবে, যা কোনো সময়ের শর্ত যোগ করে না। তখন অর্থ দাঁড়ায়: সেই ঘটনা ঘটে গেছে। তুলনা হিসেবে তিনি আনেন, কিয়ামত নিকটবর্তী হয়েছে (৫৪:১), আর আল্লাহর আদেশ এসে গেছে (১৬:১)। লোকে যেমন বলে রোযা এসে গেছে, অথচ বোঝায় রোযা কাছে চলে এসেছে। এই পাঠে অতীতকাল নৈকট্যের কথা বলে। দিনটি এত কাছে যে তাকে ঘটে যাওয়া ঘটনার মতো করে বলা হচ্ছে। শ্রোতাকে বাক্যের বাকিটার অপেক্ষায় রাখা হয় না, দাঁড় করানো হয় দিনটির একেবারে কিনারায়।"
          },
          {
            "en": "Al-Qurtubi closes the note with the other side: on the first view, idha is a word of time, and its answer is So the companions of the right, what are the companions of the right (56:8). The sentence then stretches from 56:1 to 56:8, holding its main clause back until people are sorted. The article on 56:4 treats the second when and where it attaches, so the matter is only marked here. Al-Qurtubi does not decide between the two views, and nothing fetched for this verse settles it, so both readings are left standing.",
            "bn": "কুরতুবী আলোচনাটি শেষ করেন অন্য দিকটি দিয়ে: প্রথম মতে ইযা সময়বাচক শব্দ, আর তার উত্তর হলো, অতঃপর ডান দিকের লোকেরা, কেমন সেই ডান দিকের লোকেরা (৫৬:৮)। তাহলে বাক্যটি ৫৬:১ থেকে ৫৬:৮ পর্যন্ত ছড়িয়ে থাকে, আর মানুষকে ভাগ করার আগ পর্যন্ত মূল কথাটা ধরে রাখে। দ্বিতীয় 'যখন' এবং সেটি কোথায় গিয়ে যুক্ত হয়, তা ৫৬:৪ আয়াতের প্রবন্ধে আলোচিত, তাই এখানে শুধু ইঙ্গিত রইল। কুরতুবী দুই মতের কোনোটিকে চূড়ান্ত বলেন না, আর এ আয়াতের জন্য পড়া কোনো পাঠও তা মীমাংসা করে না। তাই দুটি পাঠই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Told of the Surah",
          "bn": "সূরাটি নিয়ে যা বর্ণিত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a saying of Masruq that describes the surah as a whole: whoever wants to know the news of the first and the last, the news of the people of the Garden and the people of the Fire, and the news of the people of this world and the people of the Hereafter, let him recite Surah al-Waqi'ah. These are Masruq's own words, not words raised to the Prophet ﷺ. They read like a table of contents, and the opening when is its first line: every later section of the surah happens under the Day these three words announce.",
            "bn": "কুরতুবী মাসরূকের একটি উক্তি উল্লেখ করেন, যা গোটা সূরার পরিচয় দেয়: যে আগের ও পরের লোকদের খবর জানতে চায়, জান্নাতবাসী ও জাহান্নামবাসীর খবর জানতে চায়, দুনিয়ার লোক ও আখিরাতের লোকের খবর জানতে চায়, সে যেন সূরা ওয়াকিআ পড়ে। এ কথা মাসরূকের নিজের, নবী ﷺ-এর দিকে সম্পৃক্ত কথা নয়। পড়লে মনে হয় যেন একটি সূচিপত্র, আর তার প্রথম লাইন এই শুরুর 'যখন'। সূরার পরের প্রতিটি অংশ ঘটে সেই দিনের ছায়ায়, যার ঘোষণা দেয় এই তিনটি শব্দ।"
          },
          {
            "en": "Ibn Kathir opens with a report that at-Tirmidhi records (Tirmidhi 3297) about grey hair, which names this surah among others; at-Tirmidhi grades it hasan gharib, known to him from Ibn 'Abbas only through this one route, so it is mentioned here and nothing is built on it. Ibn Kathir also relays from Ahmad, through Jabir ibn Samurah (RA), a report about what was recited in the dawn prayer; it comes only through his relay, with no grading given, and is likewise only mentioned.",
            "bn": "ইবন কাসীর শুরু করেন তিরমিযীর একটি বর্ণনা দিয়ে (তিরমিযী ৩২৯৭)। বর্ণনাটি চুল পেকে যাওয়া নিয়ে, আর তাতে আরও কয়েকটি সূরার সঙ্গে এই সূরার নামও আছে। তিরমিযী একে হাসান গারীব বলেছেন, আর জানিয়েছেন যে ইবন আব্বাস থেকে এটি তিনি কেবল এই একটি সূত্রেই জানেন। তাই এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না। ইবন কাসীর আহমাদ থেকে জাবির ইবন সামুরা (রাঃ)-এর সূত্রে একটি বর্ণনাও আনেন, ফজরের নামাযে কী পড়া হতো সে বিষয়ে। এটি কেবল তাঁর উদ্ধৃতিতেই এসেছে, কোনো মান উল্লেখ ছাড়া, তাই এটিও শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "The most widely retold report is a deathbed visit by 'Uthman (RA) to Ibn Mas'ud (RA), ending in a narration about reciting the surah every night. Ibn Kathir relays it from Ibn 'Asakir and Abu Ya'la and lays out its routes: Ibn 'Asakir corrects one narrator's name, one route drops a link, and another runs through a different narrator, Abu Fatimah. Al-Qurtubi relays it from Ibn 'Abd al-Barr and ath-Tha'labi, and Ma'arif retells it from Ibn Kathir. None of them grades it here, so it is only mentioned. No commentary fetched for this verse attaches a sound hadith to it.",
            "bn": "সবচেয়ে বেশি যে বর্ণনা ঘুরে ফেরে, তা ইবন মাসউদ (রাঃ)-এর মৃত্যুশয্যায় উসমান (রাঃ)-এর দেখতে যাওয়ার ঘটনা, যার শেষে আছে প্রতি রাতে এ সূরা পড়া নিয়ে একটি বর্ণনা। ইবন কাসীর এটি আনেন ইবন আসাকির ও আবু ইয়া'লা থেকে, আর এর সূত্রগুলো সাজিয়ে দেখান। ইবন আসাকির নিজে এক বর্ণনাকারীর নাম শুধরে দেন, এক সূত্রে একজন বর্ণনাকারী বাদ পড়েছেন, আরেক সূত্র গেছে ভিন্ন এক বর্ণনাকারী আবু ফাতিমার মাধ্যমে। কুরতুবী এটি আনেন ইবন আব্দিল বার ও সা'লাবী থেকে, আর মাআরিফুল কুরআন বলে ইবন কাসীরের সূত্রে। এখানে তাঁদের কেউ এর মান উল্লেখ করেননি, তাই শুধু উল্লেখ রইল। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Planning Around a Certain Day",
          "bn": "নিশ্চিত দিনকে হিসাবে রেখে"
        },
        "p": [
          {
            "en": "The verse gives no date, and none of the commentators above supplies it. What they agree on is the kind of thing the Day is: something that falls on people rather than something they walk towards at their own pace. At-Tabari hears a cry coming down; al-Qurtubi and al-Baghawi a final blast; Ibn Kathir a Day certain in its being; Ibn 'Abbas, in at-Tabari's report, a name meant to warn. The verse places its hearer before an appointment that will be kept, written down or not.",
            "bn": "আয়াত কোনো তারিখ দেয় না, উপরের তাফসীরকারদের কেউও দেন না। তাঁরা একমত দিনটির ধরন নিয়ে। এটি এমন কিছু, যা মানুষের উপর এসে পড়ে, মানুষ নিজের গতিতে হেঁটে যার কাছে যায় না। তাবারী শোনেন নেমে আসা এক আওয়াজ, কুরতুবী ও বাগাভী শেষ ফুঁৎকার। ইবন কাসীর দেখেন এমন দিন, যার অস্তিত্ব নিশ্চিত। আর তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) দেখেন সাবধান করার জন্য দেওয়া এক নাম। আয়াতটি শ্রোতাকে দাঁড় করায় এমন এক সাক্ষাতের সামনে, যা কোনো ডায়েরিতে লেখা থাকুক বা না থাকুক, ঘটবেই।"
          },
          {
            "en": "A believer can let that certainty shape ordinary days. Debts can be settled before they are called in, apologies made in time, prayers kept on time rather than moved to later. It needs only the word the surah opens with, taken as seriously as a meeting fixed in the calendar. The next verse adds that no one will belie the Occurrence when it comes. Before it comes, the choice of how to meet it is still open, and that is the mercy hidden inside the warning.",
            "bn": "সেই নিশ্চয়তা একজন মুমিন তার সাধারণ দিনগুলোতেও কাজে লাগাতে পারেন। ঋণ শোধ করা যায় চাওয়ার আগেই। মাফ চাওয়া যায় সময় থাকতেই। নামায পড়া যায় সময়মতো, পরে করব বলে ফেলে না রেখে। দরকার শুধু সূরার প্রথম শব্দটিকে ততটা গুরুত্ব দেওয়া, যতটা দিই ক্যালেন্ডারে লেখা কোনো সাক্ষাৎকে। পরের আয়াত বলে, সে ঘটনা যখন ঘটবে, তখন তাকে অস্বীকার করার কেউ থাকবে না। কিন্তু ঘটার আগে, কীভাবে তার মুখোমুখি হব, সে পথ এখনো খোলা। সতর্কবাণীর ভেতরে লুকানো রহমত এটাই।"
          }
        ]
      }
    ]
  },
  "56:4": {
    "sections": [
      {
        "h": {
          "en": "A Second When Begins",
          "bn": "দ্বিতীয় 'যখন'-এর শুরু"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah opens on a single condition: idha waqa'ati al-waqi'ah, when the Event befalls (56:1). Two short verses follow, that nothing can belie its befalling and that it brings some low and raises others (56:2 and 56:3). Then a second condition begins, in four words: idha rujjati al-ardu rajjan, when the earth is shaken, a shaking. The verb rujjat is passive, so the earth is acted upon rather than acting, and the verbal noun rajjan closes the verse on the same root.",
            "bn": "সূরা আল-ওয়াকিআ শুরু হয় একটিমাত্র শর্ত দিয়ে: ইযা ওয়াকাআতিল ওয়াকিআ, যখন সেই ঘটনা ঘটে যাবে (৫৬:১)। এরপর দুটি ছোট আয়াত। তার সংঘটনকে কেউ মিথ্যা বলতে পারবে না, আর তা কাউকে নামাবে, কাউকে ওঠাবে (৫৬:২ ও ৫৬:৩)। তারপর চারটি শব্দে শুরু হয় দ্বিতীয় শর্ত: ইযা রুজ্জাতিল আরদু রাজ্জা, যখন পৃথিবীকে প্রবল কাঁপুনিতে কাঁপানো হবে। রুজ্জাত ক্রিয়াটি কর্মবাচ্যে। পৃথিবী এখানে নিজে কিছু করছে না, তার উপর কিছু করা হচ্ছে। আয়াতের শেষ শব্দ রাজ্জা একই ধাতুর মাসদার, তাই আয়াতটি শেষও হয় সেই ধাতুতেই।"
          },
          {
            "en": "The next two verses carry the scene further: the mountains are crumbled and become scattered dust (56:5 and 56:6). After that, people become three kinds (56:7), and those groups are named in the verses that follow. This article stays with the shaking of the earth and leaves the mountains and the three groups to their own verses. What the commentators consulted for this verse say about it is not long, but it is exact, and it falls into four parts: the word, the reports, the pictures, and the grammar.",
            "bn": "পরের দুটি আয়াত দৃশ্যটাকে আরও এগিয়ে নেয়। পাহাড় চূর্ণ হয়ে বিক্ষিপ্ত ধুলায় পরিণত হবে (৫৬:৫ ও ৫৬:৬)। তারপর মানুষ তিনটি দলে ভাগ হবে (৫৬:৭), আর পরের আয়াতগুলোতে সেই দলগুলোর নাম আসে। এ লেখা থাকবে শুধু পৃথিবীর কাঁপুনি নিয়ে। পাহাড় আর তিন দলের কথা তাদের নিজ নিজ আয়াতের জন্য তোলা রইল। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলোর আলোচনা লম্বা নয়, তবে নিখুঁত। তা চারটি ভাগে সাজানো যায়: শব্দের অর্থ, পূর্বসূরিদের বর্ণনা, উপমার ছবি, আর বাক্যগঠন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Root Means Motion",
          "bn": "ধাতুর মূল অর্থ নড়াচড়া"
        },
        "p": [
          {
            "en": "Al-Baghawi states the base meaning plainly: the root of rajj in the language is tahrik, setting something in motion, and the Arabs say rajajtuhu fa-rtajja, I moved it and it moved. Al-Qurtubi gives the verb with its forms, rajjahu yarujjuhu rajjan, meaning he moved it and shook it. He also records the phrase naqatun rajja', which he explains as a she-camel with a great hump, and he leaves that entry as it stands, without tying it to the verse.",
            "bn": "বাগাভী মূল অর্থটা সোজা ভাষায় বলেন। ভাষায় রাজ্জ শব্দের মূল হলো তাহরীক, অর্থাৎ কোনো কিছুকে নাড়ানো। আরবরা বলে রাজাজতুহু ফারতাজ্জা: আমি তাকে নাড়ালাম, আর সে নড়ে উঠল। কুরতুবী ক্রিয়াটির রূপগুলো দেখান, রাজ্জাহু ইয়ারুজ্জুহু রাজ্জান, মানে সে তাকে নাড়াল ও কাঁপাল। তিনি নাকাতুন রাজ্জা কথাটিও উল্লেখ করেন, যার ব্যাখ্যা দেন বড় কুঁজওয়ালা উটনী। তবে এ তথ্যটুকু তিনি যেমন আছে তেমনই রেখে দেন, আয়াতের সঙ্গে জোড়া লাগান না।"
          },
          {
            "en": "At-Tabari takes his illustration from archery. He glosses the verse as: when the earth is quaked and moved with a moving, and explains the word from the Arab saying that the arrow yartajju in the target, meaning that it quivers and shudders. An arrow that has struck its mark and trembles there is the image he chooses. As-Sa'di, the briefest of all, gives two verbs: it was moved, and it convulsed. Four commentators, and each one places motion at the centre of the word.",
            "bn": "তাবারী উদাহরণ নেন তীর ছোড়া থেকে। তাঁর ব্যাখ্যায় আয়াতের অর্থ: যখন পৃথিবীতে ভূকম্পন ঘটানো হবে আর তাকে প্রবলভাবে নাড়ানো হবে। শব্দটা তিনি বোঝান আরবদের একটি কথা দিয়ে: তীর লক্ষ্যবস্তুতে ইয়ারতাজ্জু করছে, মানে থরথর করে কাঁপছে। লক্ষ্যে গেঁথে গিয়ে যে তীর কাঁপতে থাকে, তাবারী সেই ছবিটাই বেছে নেন। সা'দী সবার চেয়ে সংক্ষেপে বলেন, দুটি ক্রিয়ায়: তাকে নাড়ানো হলো, আর সে টলে উঠল। চারজন তাফসীরকার, আর প্রত্যেকেই শব্দটির কেন্দ্রে রাখেন নড়াচড়াকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Quaked, Say the Early Voices",
          "bn": "পূর্বসূরিদের ভাষায় ভূকম্পন"
        },
        "p": [
          {
            "en": "At-Tabari then names those who said the same, each with his chain. From Ibn Abbas, through Ali ibn Abi Talha: zalzalaha, He quaked it. From Mujahid, through Ibn Abi Najih: zulzilat, it was quaked. From Qatada he gives two transmissions with slightly different wording, one through Sa'id, zulzilat zalzalatan, it was quaked with a quaking, and one through Ma'mar, zulzilat zilzalan. He introduces the list by saying that the people of interpretation said the like of what he had said.",
            "bn": "এরপর তাবারী সনদসহ জানান, আর কারা একই কথা বলেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন: যালযালাহা, তিনি তাকে প্রকম্পিত করলেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন: যুলযিলাত, তাকে প্রকম্পিত করা হলো। কাতাদা থেকে তিনি দুটি বর্ণনা আনেন, শব্দে সামান্য তফাত। সাঈদের সূত্রে: যুলযিলাত যালযালাতান, এক কম্পনে তাকে কাঁপানো হলো। মা'মারের সূত্রে: যুলযিলাত যিলযালান। তালিকাটা শুরুর আগে তাবারী বলে নেন, তিনি যা বলেছেন, ব্যাখ্যাকারেরাও সে রকমই বলেছেন।"
          },
          {
            "en": "Ibn Kathir gathers the same names in one line: Ibn Abbas, Mujahid, Qatada and more than one other said it means zulzilat zilzalan, quaked with a quaking, and his printed text adds shadidan, violent, in brackets. Al-Qurtubi gives the gloss zulzilat wa-hurrikat, quaked and moved, from Mujahid and others. He also preserves one further line from Ibn Abbas: ar-rajjah is a violent movement for which a sound is heard. In that report, then, the shaking is not silent.",
            "bn": "ইবন কাসীর একই নামগুলো এক লাইনে জড়ো করেন। ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা আর আরও অনেকে বলেছেন, এর অর্থ যুলযিলাত যিলযালান, এক কম্পনে কাঁপানো হলো। তাঁর ছাপা পাঠে বন্ধনীর ভেতরে শাদীদান শব্দটি যোগ করা, মানে প্রচণ্ড। কুরতুবী মুজাহিদ ও অন্যদের থেকে অর্থ আনেন: যুলযিলাত ওয়া হুররিকাত, কাঁপানো হলো আর নাড়ানো হলো। ইবন আব্বাস (রাঃ)-এর আরেকটি কথাও তিনি সংরক্ষণ করেন: আর-রাজ্জা হলো এমন প্রচণ্ড নড়াচড়া, যার শব্দ শোনা যায়। এ বর্ণনা অনুযায়ী কাঁপুনিটা তাই নিঃশব্দ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sieve and a Cradle",
          "bn": "চালনি আর দোলনা"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the motion as making the earth shudder and heave along its length and its breadth; the English abridgement of his work renders this as over all of its surface and through its depths. Ar-Rabi' ibn Anas, whom he quotes, gives the most homely image in the material: the earth will be shaken with what is in it as a sieve is shaken with what is in it. The picture is of a whole surface moving together with everything it holds.",
            "bn": "ইবন কাসীর এ নড়াচড়ার বর্ণনা দেন এভাবে: পৃথিবী তার দৈর্ঘ্য আর প্রস্থ জুড়ে কেঁপে উঠবে, টলতে থাকবে। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এসেছে আরেকটু ভিন্ন রূপে: তার গোটা উপরিভাগ জুড়ে আর গভীর তলদেশ পর্যন্ত। তিনি রাবী ইবন আনাসের যে কথা উদ্ধৃত করেন, তাতে আছে সবচেয়ে ঘরোয়া ছবিটি। চালনিতে যা থাকে তা নিয়ে চালনি যেমন ঝাঁকুনি খায়, তেমনি পৃথিবীও তার ভেতরের সবকিছু নিয়ে ঝাঁকুনি খাবে। গোটা জমিন নড়ছে, সঙ্গে নড়ছে তার বুকে যা আছে সবই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both report a second picture, under the words the commentators said: the earth shakes as a child is rocked in the cradle, until everything on it collapses. Al-Qurtubi's wording goes on: and everything on it breaks, of the mountains and other things. Al-Baghawi has every building on it collapsing, and everything on it, mountains and others, breaking. The two texts differ by a word, a building in one and whatever is on it in the other, and agree on the outcome.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই আরেকটি ছবি আনেন, 'মুফাসসিরগণ বলেছেন' কথাটি দিয়ে। দোলনায় শিশু যেমন দোলে, পৃথিবী তেমনি দুলবে, যতক্ষণ না তার উপরের সবকিছু ধসে পড়ে। কুরতুবীর ভাষ্য আরও এগোয়: পাহাড়সহ তার উপরের সব জিনিস ভেঙে পড়বে। বাগাভীর ভাষ্যে ধসে পড়ে তার উপরের প্রতিটি দালান, আর পাহাড়সহ উপরের সবকিছু ভেঙে যায়। দুই পাঠে তফাত একটি শব্দের। একটিতে 'দালান', অন্যটিতে 'যা কিছু আছে'। পরিণতির ব্যাপারে দুটিই এক।"
          },
          {
            "en": "The Muyassar, which treats 56:4 to 56:6 as one sentence, gives only this for the present verse: when the earth is moved with a severe moving. Its gloss then runs on to the mountains, which belong to the next verse. The cradle image deserves a moment's attention, because a cradle is made to rock a sleeping child gently. In the commentators' picture the same motion is pushed until nothing on the surface of the earth is left standing.",
            "bn": "মুয়াসসার ৫৬:৪ থেকে ৫৬:৬ পর্যন্ত একটিমাত্র বাক্যে ব্যাখ্যা করে। এ আয়াতের জন্য তাতে আছে শুধু এটুকু: যখন পৃথিবীকে প্রচণ্ডভাবে নাড়ানো হবে। এরপর ব্যাখ্যা চলে যায় পাহাড়ের দিকে, যা পরের আয়াতের বিষয়। দোলনার ছবিটা নিয়ে একটু থামা দরকার। দোলনা তো বানানোই হয় ঘুমন্ত শিশুকে আলতো করে দোলানোর জন্য। মুফাসসিরদের ছবিতে সেই দোলাই এত তীব্র হয় যে জমিনের উপর আর কিছুই দাঁড়িয়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trembling Before Its Lord",
          "bn": "রবের ভয়ে কম্পমান জমিন"
        },
        "p": [
          {
            "en": "Al-Kalbi, quoted by both al-Qurtubi and al-Baghawi, gives a reason rather than a picture. When Allah reveals to the earth, he says, it convulses in fear of Allah. The word he uses for the fear is faraq. On this reading the shaking is not only something done to the earth from outside; it is also the earth's own response to a command from its Lord, and the passive verb of the verse sits beside an earth that answers.",
            "bn": "কালবীর কথা কুরতুবী আর বাগাভী দুজনেই উদ্ধৃত করেন। তিনি ছবি দেন না, দেন একটা কারণ। আল্লাহ যখন পৃথিবীর কাছে ওহি পাঠাবেন, তখন আল্লাহর ভয়ে সে কেঁপে উঠবে। ভয় বোঝাতে তাঁর ব্যবহৃত শব্দটি হলো ফারাক। এ ব্যাখ্যায় কাঁপুনিটা শুধু বাইরে থেকে পৃথিবীর উপর চাপানো কিছু নয়। রবের হুকুমে পৃথিবীর নিজের সাড়াও এর ভেতরে আছে। আয়াতের কর্মবাচ্য ক্রিয়ার পাশে তাই দাঁড়িয়ে যায় এক সাড়া দেওয়া পৃথিবী।"
          },
          {
            "en": "The reading invites a comparison that the commentators leave to the reader. The earth, in al-Kalbi's line, receives a command and trembles. People receive many words, a whole surah of them, and can listen without being moved at all. Neither the verse nor al-Kalbi draws that contrast; it is a question for the one reciting, not a claim about the text. What his line gives is an earth that responds to its Lord when He addresses it.",
            "bn": "এ ব্যাখ্যা একটা তুলনার দিকে ইঙ্গিত দেয়, যা মুফাসসিরগণ পাঠকের হাতেই ছেড়ে দেন। কালবীর কথায় পৃথিবী একটি হুকুম পায়, আর কেঁপে ওঠে। মানুষ পায় অনেক কথা, পুরো একটা সূরা, তবু শুনে যেতে পারে একটুও না নড়ে। এ তুলনা আয়াতও করে না, কালবীও করেন না। এ প্রশ্ন তিলাওয়াতকারীর নিজের জন্য, আয়াতের অর্থ হিসেবে দাবি নয়। কালবীর কথায় আমরা পাই এমন এক পৃথিবী, রব সম্বোধন করলে যে সাড়া দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Second When Attaches",
          "bn": "দ্বিতীয় 'যখন' কোথায় বাঁধা"
        },
        "p": [
          {
            "en": "Of the commentators consulted for this verse, al-Qurtubi alone asks how this second idha relates to the first. He begins by stating that its position is accusative as a badal, a substitute, for idha waqa'at in 56:1. A substitute stands in the place of what it replaces, so on this reading the second clause names the same time as the first: the Event befalls, and that is when the earth is shaken.",
            "bn": "এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর মধ্যে শুধু কুরতুবীই প্রশ্ন তোলেন, দ্বিতীয় ইযা-র সঙ্গে প্রথমটির সম্পর্ক কী। তিনি শুরুতেই বলেন, এর অবস্থান নসবের, আর তা ৫৬:১ আয়াতের ইযা ওয়াকাআত-এর বদল। বদল যে শব্দের বদলে আসে, ঠিক তার জায়গাতেই বসে। তাই এ পাঠে দ্বিতীয় বাক্যাংশ প্রথমটির সেই একই সময়ের কথা বলে। সেই ঘটনা যখন ঘটবে, ঠিক তখনই পৃথিবী কাঁপবে।"
          },
          {
            "en": "He then allows a second option: that it is governed by khafidatun rafi'ah in 56:3, so that the Event lowers and raises at the time when the earth is shaken and the mountains crumbled. He gives the reason for this reading as well: at that moment what is high is brought low, and what is low is raised. A third view, introduced with it has been said and credited to az-Zajjaj and al-Jurjani, reads the sense as: the Event befalls when the earth is shaken.",
            "bn": "এরপর তিনি দ্বিতীয় একটি সম্ভাবনাও মেনে নেন। ৫৬:৩ আয়াতের খাফিদাতুর রাফিআ শব্দ দুটিই একে নিয়ন্ত্রণ করতে পারে। তখন অর্থ দাঁড়ায়: পৃথিবী যখন কাঁপবে আর পাহাড় চূর্ণ হবে, সেই সময়ে ঘটনাটি নামাবে আর ওঠাবে। এ পাঠের কারণও তিনি বলে দেন। তখন যা উঁচু তা নিচু হবে, যা নিচু তা উঁচু হবে। তৃতীয় মতটি তিনি আনেন 'বলা হয়েছে' দিয়ে, আর তা যাজ্জাজ ও জুরজানীর বলে উল্লেখ করেন। তাতে অর্থ: পৃথিবী যখন কাঁপবে, তখন সেই ঘটনা ঘটবে।"
          },
          {
            "en": "A fourth view, also under it has been said, supplies an unstated verb: remember when the earth is shaken. Al-Qurtubi states the substitute reading first, permits the second, and reports the last two as views of others, without refuting any of them; this article leaves the matter where he leaves it. The other commentators consulted for this verse explain its words without addressing its grammar, so on this question the record gathered here is al-Qurtubi's alone.",
            "bn": "চতুর্থ মতটিও আসে 'বলা হয়েছে' দিয়ে। তাতে একটি অনুক্ত ক্রিয়া ধরে নেওয়া হয়: স্মরণ করো, যখন পৃথিবী কাঁপবে। কুরতুবী প্রথমে বদলের পাঠটা নিজে বলেন, দ্বিতীয়টাকে বৈধ বলেন, আর শেষ দুটি অন্যদের মত হিসেবে উল্লেখ করেন। কোনোটিকেই তিনি খণ্ডন করেন না। এ লেখাও বিষয়টা সেখানেই রাখছে, যেখানে তিনি রেখেছেন। অন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো শব্দের ব্যাখ্যা দেয়, বাক্যগঠনে যায় না। তাই এ প্রশ্নে এখানে যা আছে, তা কেবল কুরতুবীর।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verbal Noun, Repeated Quaking",
          "bn": "এক মাসদার, বারবার কম্পন"
        },
        "p": [
          {
            "en": "The verse ends on rajjan, the verbal noun of its own verb. Al-Qurtubi's comment on it is short: rajjan is a masdar, and it is evidence of the repetition of the quaking. He does not describe it as emphasis; he reads it as a sign that the shaking comes more than once. None of the other commentators consulted for this verse comments on the verbal noun as such, so this observation, too, rests on him alone.",
            "bn": "আয়াতটি শেষ হয় রাজ্জান শব্দে, যা তার নিজের ক্রিয়ারই মাসদার। এ নিয়ে কুরতুবীর মন্তব্য ছোট: রাজ্জান মাসদার, আর তা প্রমাণ করে যে কম্পন বারবার হবে। তিনি একে জোর দেওয়ার উপায় বলেন না। তাঁর পাঠে এটি ইঙ্গিত দেয় যে কাঁপুনি একবারে শেষ হবে না। সংগৃহীত অন্য কোনো তাফসীর এই মাসদার নিয়ে আলাদা করে কিছু বলে না। তাই এ পর্যবেক্ষণটিও কেবল তাঁর।"
          },
          {
            "en": "Their glosses do, however, keep the same doubled shape. At-Tabari writes hurrikat tahrikan, moved with a moving; Qatada, in Ma'mar's transmission, says zulzilat zilzalan; Ibn Kathir writes hurrikat tahrikan; and the Muyassar has tahrikan shadidan, a severe moving. The commentators explain a doubled phrase with doubled phrases of their own. That is an observation about their wording only, not a ruling that any of them makes about the verse.",
            "bn": "তবে তাঁদের ব্যাখ্যার ভাষাতেও সেই একই দ্বিরুক্ত গড়ন থেকে গেছে। তাবারী লেখেন হুররিকাত তাহরীকান, নাড়ানোর মতো করে নাড়ানো হলো। মা'মারের সূত্রে কাতাদা বলেন যুলযিলাত যিলযালান। ইবন কাসীর লেখেন হুররিকাত তাহরীকান। মুয়াসসারে আছে তাহরীকান শাদীদান, প্রচণ্ড নাড়ানি। দ্বিরুক্ত শব্দবন্ধের ব্যাখ্যা তাঁরা দিয়েছেন নিজেদেরই দ্বিরুক্ত শব্দবন্ধে। এটুকু শুধু তাঁদের ভাষা নিয়ে একটা লক্ষ করার বিষয়। আয়াত নিয়ে তাঁদের কারও কোনো সিদ্ধান্ত এটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Quaking Named Elsewhere",
          "bn": "অন্য আয়াতে একই কম্পন"
        },
        "p": [
          {
            "en": "Ibn Kathir, in both the Arabic and the English abridgement, sets two verses beside this verse with the words: and this is like His saying. The first is 99:1, which the abridgement renders: when the earth is shaken with its earthquake. The second is 22:1: O mankind, have taqwa of your Lord; verily, the earthquake of the Hour is a terrible thing. No other commentator consulted for this verse adds a cross-reference, so these two parallels are his.",
            "bn": "ইবন কাসীর, আরবি মূলে আর ইংরেজি সংক্ষেপে দুই জায়গাতেই, এ আয়াতের পাশে আরও দুটি আয়াত রাখেন। ভূমিকা হিসেবে বলেন: এটা তাঁর এই বাণীর মতো। প্রথমটি ৯৯:১: যখন পৃথিবী তার প্রবল কম্পনে প্রকম্পিত হবে। দ্বিতীয়টি ২২:১: হে মানুষ, তোমাদের রবকে ভয় করো, নিশ্চয়ই কিয়ামতের কম্পন এক ভয়ংকর ব্যাপার। সংগৃহীত অন্য কোনো তাফসীর এ আয়াতের জন্য আর কোনো আয়াতের উল্লেখ করে না। এই দুটি মিল তাই তাঁরই দেখানো।"
          },
          {
            "en": "The second parallel changes the register. In 56:4 the quaking is described and nothing is commanded. In 22:1 the same kind of quaking is named a terrible thing and set directly after a command, to have taqwa of one's Lord. Ibn Kathir does not draw out the link, but placing the verses side by side lets the reader hear the shaking of 56:4 next to that instruction. Read together, the description does not stand alone as spectacle.",
            "bn": "দ্বিতীয় মিলটি সুর বদলে দেয়। ৫৬:৪ আয়াতে কম্পনের বর্ণনা আছে, কোনো হুকুম নেই। ২২:১ আয়াতে একই ধরনের কম্পনকে বলা হয়েছে ভয়ংকর ব্যাপার, আর তা এসেছে সরাসরি একটি হুকুমের পরে: নিজের রবকে ভয় করো। ইবন কাসীর যোগসূত্রটা খুলে বলেন না। তবে আয়াত দুটি পাশাপাশি রাখায় পাঠক ৫৬:৪ আয়াতের কাঁপুনি শোনেন সেই হুকুমের পাশে। একসঙ্গে পড়লে বর্ণনাটা আর নিছক দৃশ্য হয়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stays Outside This Reading",
          "bn": "এ পাঠের বাইরে যা থাকল"
        },
        "p": [
          {
            "en": "No hadith attaches to this verse in the commentaries consulted for it. Al-Qurtubi cites a narration about travelling by sea when it heaves, but only to show how the verb is used of waves; it is not about this verse, it was not confirmed here, and it is not quoted. Ibn Kathir's opening report concerns the surah as a whole, not this verse. The note from Ma'arif al-Qur'an in this group speaks to 56:3 alone, so it is not used.",
            "bn": "সংগৃহীত তাফসীরগুলোতে এ আয়াতের সঙ্গে যুক্ত কোনো হাদিস নেই। কুরতুবী সমুদ্র উত্তাল থাকার সময় সমুদ্রযাত্রা নিয়ে একটি বর্ণনা আনেন। তবে তা শুধু দেখানোর জন্য যে ঢেউয়ের বেলায় ক্রিয়াটি কীভাবে ব্যবহৃত হয়। বর্ণনাটি এ আয়াত নিয়ে নয়, এখানে তা যাচাইও হয়নি, আর উদ্ধৃতও করা হয়নি। ইবন কাসীর সূরার শুরুতে যে বর্ণনা আনেন, তা পুরো সূরা নিয়ে, এ আয়াত নিয়ে নয়। এ আয়াতগুচ্ছে মাআরিফুল কুরআনের টীকাটি কেবল ৫৬:৩ আয়াত নিয়ে, তাই সেটি এখানে নেওয়া হয়নি।"
          },
          {
            "en": "The verse describes the earth at the onset of the Day of Resurrection, which Ibn Kathir names al-Waqi'ah. It is not a statement about the tremors that strike regions of the world now. It gives no basis for treating any such event as a sign of the times, and no licence to read any disaster as aimed at the people it struck. The commentators' language stays with the Day itself, and the reading here stays there with them.",
            "bn": "আয়াতটি বলছে কিয়ামতের সূচনায় পৃথিবীর অবস্থার কথা। ইবন কাসীর সেই দিনকেই বলেন আল-ওয়াকিআ। আজ পৃথিবীর নানা অঞ্চলে যে ভূমিকম্প হয়, এ আয়াত তার বিবরণ নয়। এমন কোনো ঘটনাকে যুগের আলামত বানানোর ভিত্তি এ আয়াত দেয় না। কোনো দুর্যোগ যাদের উপর এসেছে, সেটি তাদেরই লক্ষ্য করে পাঠানো, এমন কথা বলার সুযোগও দেয় না। মুফাসসিরদের ভাষা থেকেছে সেই দিনটির ভেতরেই, এ লেখাও সেখানেই থাকছে।"
          },
          {
            "en": "What remains for the reader is the picture itself: the ground that holds everything, moved by its Lord. The arrow trembling in its target, the sieve, the cradle, the sound in Ibn Abbas's report, each makes the most familiar thing in human life unfamiliar. The surah will go on to ask who goes where once the ground has moved. This verse asks only that the reader notice what they stand on, and whose command could set it trembling.",
            "bn": "পাঠকের জন্য থেকে যায় ছবিটা নিজেই: যে জমিন সবকিছু ধরে রাখে, তাকেই নাড়িয়ে দিচ্ছেন তার রব। লক্ষ্যে গেঁথে কাঁপতে থাকা তীর, চালনি, দোলনা, ইবন আব্বাস (রাঃ)-এর বর্ণনায় সেই শব্দ। প্রতিটি ছবি মানুষের জীবনের সবচেয়ে চেনা জিনিসটাকে অচেনা করে তোলে। মাটি নড়ে ওঠার পর কে কোথায় যাবে, সূরাটি সামনে সে কথা বলবে। এ আয়াত শুধু চায়, পাঠক খেয়াল করুক সে কিসের উপর দাঁড়িয়ে আছে, আর কার হুকুমে তা কেঁপে উঠতে পারে।"
          }
        ]
      }
    ]
  },
  "56:5": {
    "sections": [
      {
        "h": {
          "en": "After the Ground, the Mountains",
          "bn": "মাটির পরে পাহাড়"
        },
        "p": [
          {
            "en": "Wa-bussati l-jibalu bassa: and the mountains are crumbled, a crumbling. Three Arabic words follow the shaking of the earth in 56:4 and lead straight into 56:6, where the mountains become dust scattered on the air. Al-Muyassar reads the three verses as one sentence: the earth is moved violently, the mountains are crumbled into fine fragments, and they turn into dust flying in the air, blown about by the wind. The verb bussat is passive, so the verse tells what happens to the mountains without naming the one who does it.",
            "bn": "ওয়া বুসসাতিল জিবালু বাসসা: আর পাহাড়গুলো চূর্ণ করা হবে, পুরোপুরি চূর্ণ। ৫৬:৪ আয়াতে পৃথিবী কেঁপে ওঠার পরেই এই তিনটি আরবি শব্দ আসে, আর সোজা নিয়ে যায় ৫৬:৬ আয়াতে, যেখানে পাহাড় হয়ে যায় বাতাসে ছড়ানো ধুলো। মুয়াসসার তিনটি আয়াতকে একটানা এক বাক্য হিসেবে পড়ে: পৃথিবীকে প্রচণ্ডভাবে নাড়ানো হবে, পাহাড়গুলোকে মিহি টুকরো করে গুঁড়ো করা হবে, তারপর সেগুলো বাতাসে উড়ে বেড়ানো ধুলো হয়ে যাবে, যা হাওয়ায় উড়িয়ে নেয়। বুসসাত ক্রিয়াটি কর্মবাচ্যে। তাই আয়াত বলে পাহাড়ের কী হবে, কিন্তু কে তা করবেন সে নাম মুখে আনে না।"
          },
          {
            "en": "What is new in this verse is one root, b-s-s, and the commentators do not agree on which of its senses is meant. Most say crumbled. Some say moistened, as flour is wetted. Others say broken, uprooted, spread out, or driven along like camels. Al-Qurtubi, after laying these out, ends with a short verdict: the meaning is close. This article follows that verdict. It sets the readings side by side as shades of one scene, names who said each, and settles none of them.",
            "bn": "এ আয়াতে নতুন যা আছে, তা একটি ধাতু: ব-স-স। কোন অর্থটি এখানে উদ্দেশ্য, তা নিয়ে তাফসীরকারেরা একমত নন। বেশিরভাগ বলেন, গুঁড়ো করা হবে। কেউ বলেন, আটা যেমন ভেজানো হয় তেমন ভিজিয়ে দেওয়া হবে। আবার কেউ বলেন ভেঙে ফেলা, শিকড়সহ উপড়ে ফেলা, ছড়িয়ে দেওয়া, কিংবা উটের পালের মতো হাঁকিয়ে নেওয়া। এসব মত সাজিয়ে কুরতুবী ছোট্ট একটি রায় দিয়ে শেষ করেন: অর্থগুলো কাছাকাছি। এ লেখা সেই রায় মেনেই চলবে। মতগুলো পাশাপাশি রাখা হবে একই দৃশ্যের নানা রং হিসেবে, কে কী বলেছেন তা জানানো হবে, কিন্তু কোনোটির পক্ষে রায় দেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Crumbled Into Small Pieces",
          "bn": "টুকরো টুকরো হয়ে গুঁড়ো"
        },
        "p": [
          {
            "en": "At-Tabari gathers the first reading with its chains. Through 'Ali ibn Abi Talha, Ibn 'Abbas said futtitat fatta: crumbled, a crumbling. Mujahid said crumbled in two chains, one through Ibn Abi Najih and one through Jarir from Mansur. 'Ikrima said the same in nearly the same words, and so did Isma'il as-Suddi together with Abu Salih, in a single chain. At-Tabari then says that the people of interpretation spoke along the lines of what he himself had said.",
            "bn": "প্রথম মতটি তাবারী তার সনদগুলোসহ একত্র করেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, ফুত্তিতাত ফাত্তা: গুঁড়ো করা হলো, পুরোপুরি গুঁড়ো। মুজাহিদের কাছ থেকে দুটি সনদে একই কথা এসেছে: একটি ইবন আবী নাজীহের সূত্রে, অন্যটি জারীরের মাধ্যমে মানসূরের সূত্রে। ইকরিমাও প্রায় একই শব্দে তা বলেছেন। ইসমাঈল সুদ্দী আর আবু সালিহ থেকেও এক সনদে একই কথা এসেছে। এরপর তাবারী জানান, তিনি নিজে যা বলেছেন, তাফসীরের আলেমরাও সেভাবেই বলেছেন।"
          },
          {
            "en": "Ibn Kathir names Ibn 'Abbas, Mujahid, 'Ikrima and Qatada for this reading and adds 'and others'; his abridged English renders it 'relentlessly pulverized'. As-Sa'di gives a single word: futtitat, crumbled. Al-Qurtubi opens his entry the same way and gives the gloss to Ibn 'Abbas. Al-Baghawi opens with crumbling as well, in his own words, though he joins to it a second image that the next section takes up. Of all the readings, this one has the widest support.",
            "bn": "ইবন কাসীর এই মতের জন্য ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা ও কাতাদার নাম নেন, সঙ্গে যোগ করেন: আরও অনেকে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে এর অনুবাদ দাঁড়িয়েছে 'নির্মমভাবে পিষে ফেলা'। সা'দী একটি শব্দই বলেন: ফুত্তিতাত, গুঁড়ো করা হলো। কুরতুবীও তাঁর আলোচনা এভাবেই শুরু করেন এবং ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর নামে দেন। বাগাভীও নিজের ভাষায় শুরু করেন গুঁড়ো হওয়ার কথা দিয়ে। তবে তিনি তার সঙ্গে আরেকটি ছবি জুড়ে দেন, যা পরের অংশে আসছে। সব মতের মধ্যে এটির পক্ষেই সমর্থন সবচেয়ে বেশি।"
          },
          {
            "en": "The plainest reading is also the starkest. The mountains, the heaviest and most lasting things a listener in Makkah could see around him, are broken into pieces small enough for the wind to lift. Those who hold this reading say nothing about how long it takes or by what means it happens. They keep to the result, and the next verse names that result as scattered dust. The verse leaves the mountains' undoing in the hand of the One whose name it does not need to say.",
            "bn": "সবচেয়ে সরল মতটিই সবচেয়ে কঠিন ছবি আঁকে। মক্কার একজন শ্রোতা চারপাশে যা দেখত, তার মধ্যে সবচেয়ে ভারী আর সবচেয়ে টেকসই ছিল পাহাড়। সেই পাহাড় ভেঙে এমন ছোট ছোট কণা হবে, যা বাতাস উড়িয়ে নিতে পারে। এ মত যাঁরা দেন, তাঁরা বলেন না কতক্ষণ লাগবে বা কীভাবে ঘটবে। তাঁরা শুধু পরিণতির কথা বলেন, আর পরের আয়াত সেই পরিণতির নাম দেয় ছড়ানো ধুলো। পাহাড় ভেঙে পড়ার কাজটা আয়াত রেখে দেয় তাঁর হাতে, যাঁর নাম বলার প্রয়োজনই পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Flour Wetted for the Road",
          "bn": "পথের জন্য ভেজানো ছাতু"
        },
        "p": [
          {
            "en": "A second reading takes bass from the kitchen. At-Tabari explains the verb in his own voice: the mountains were crumbled and became like mabsus flour, and mabsus means moistened. He then defines the word the Arabs used for such food: basisa is flour or sawiq, a meal of roasted grain, moistened and taken as provision for the road. Al-Qurtubi gives the same word a little more detail: sawiq or flour wetted with ghee or oil, eaten without being cooked, and sometimes carried as provision.",
            "bn": "দ্বিতীয় মতটি বাস শব্দটা নিয়ে আসে রান্নাঘর থেকে। তাবারী নিজের ভাষায় ক্রিয়াটির ব্যাখ্যা দেন: পাহাড়গুলো গুঁড়ো হয়ে মাবসূস আটার মতো হয়ে গেল, আর মাবসূস মানে ভেজানো। তারপর তিনি আরবদের একটি খাবারের নাম বুঝিয়ে দেন। বাসীসা হলো আটা বা ছাতু, অর্থাৎ ভাজা শস্যের গুঁড়ো, যা ভিজিয়ে পথের সম্বল হিসেবে সঙ্গে নেওয়া হয়। কুরতুবী একই শব্দের আরেকটু বিবরণ দেন: ঘি বা তেলে ভেজানো ছাতু কিংবা আটা, যা রান্না না করেই খাওয়া হয়, কখনো সফরের সম্বলও হয়।"
          },
          {
            "en": "Mujahid stands behind this image. In two of at-Tabari's chains, both through Sufyan from Mansur, he says of the verse: as sawiq is moistened. Al-Qurtubi relays him as 'as flour is moistened', and al-Baghawi, in his own gloss, gives the fuller line: crumbled, so that they became like mabsus flour, which is the moistened kind. The same Mujahid is also reported saying simply crumbled, so in his reports the two images sit side by side.",
            "bn": "এই ছবির পেছনে আছেন মুজাহিদ। তাবারীর দুটি সনদে, দুটোই সুফিয়ানের মাধ্যমে মানসূরের সূত্রে, তিনি আয়াত সম্পর্কে বলেন: যেমন ছাতু ভেজানো হয়। কুরতুবী তাঁর কথা আনেন এভাবে: যেমন আটা ভেজানো হয়। বাগাভী নিজের ব্যাখ্যায় পূর্ণ বাক্যটি দেন: গুঁড়ো করা হলো, ফলে তা মাবসূস আটার মতো হয়ে গেল, অর্থাৎ ভেজানো আটা। আবার এই মুজাহিদ থেকেই শুধু 'গুঁড়ো করা হলো' কথাটিও বর্ণিত আছে। তাই তাঁর বর্ণনায় দুটি ছবি পাশাপাশিই থাকে।"
          },
          {
            "en": "Al-Qurtubi explains what the comparison adds. The meaning, he says, is that the mountains were mixed and became like flour wetted with a little water: they turn to earth, and their parts mingle with each other. At-Tabari sets the image beside 73:14, where the mountains become a heap of loose sand. On this reading the rock is not merely shattered into separate stones; it loses its shape and runs together, as dry flour does once water reaches it.",
            "bn": "উপমাটি কী যোগ করে, কুরতুবী তা বুঝিয়ে বলেন। তাঁর ভাষায় অর্থ হলো, পাহাড়গুলোকে মিশিয়ে দেওয়া হলো, আর তা অল্প পানিতে ভেজানো আটার মতো হয়ে গেল। অর্থাৎ পাহাড় মাটি হয়ে যাবে, আর তার এক অংশ আরেক অংশের সঙ্গে মিশে যাবে। তাবারী এ ছবির পাশে রাখেন ৭৩:১৪ আয়াত, যেখানে পাহাড় হয়ে যায় ঝুরঝুরে বালুর স্তূপ। এ মতে পাথর শুধু আলাদা আলাদা টুকরো হয়ে ভাঙে না। শুকনো আটায় পানি পড়লে যেমন হয়, তেমনি তার আকার হারিয়ে যায়, সব একসঙ্গে মিশে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hungry Thief's Rajaz",
          "bn": "ক্ষুধার্ত এক চোরের ছড়া"
        },
        "p": [
          {
            "en": "Both at-Tabari and al-Qurtubi support this sense with a couplet of rajaz verse. A thief from Ghatafan, as the story goes, wanted to bake bread but feared he would be hurried away before it was done, so he ate the dough unbaked. His first line runs: la takhbiza khubzan wa bussa bassa, 'do not bake bread, you two; just wet the flour and eat' (our translation). At-Tabari introduces the story with 'it was mentioned'; al-Qurtubi names Abu 'Ubayda as the one who reported it.",
            "bn": "তাবারী ও কুরতুবী দুজনেই এ অর্থের পক্ষে রাজায ছন্দের দুই চরণের একটি ছড়া আনেন। গল্পটা এরকম: গাতফান গোত্রের এক চোর রুটি সেঁকতে চেয়েছিল। কিন্তু ভয় পেল, রুটি হওয়ার আগেই তাকে তাড়াহুড়ো করে সরে পড়তে হবে। তাই সে কাঁচা খামিরই খেয়ে ফেলল। তার প্রথম চরণ: লা তাখবিযা খুবযান ওয়া বুসসা বাসসা, 'তোমরা দুজন রুটি সেঁকো না, শুধু আটা ভিজিয়ে খেয়ে নাও' (আমাদের অনুবাদ)। তাবারী গল্পটা শুরু করেন 'উল্লেখ করা হয়েছে' বলে, আর কুরতুবী জানান, এটি বর্ণনা করেছেন আবু উবায়দা।"
          },
          {
            "en": "The two commentators agree on the first line and differ on the second. In al-Qurtubi it reads wa la tutila bi-munakhin habsa, 'and do not stay long at a resting place' (our translation), which suits a man in a hurry. At-Tabari's second line has other wording. The printed edition of at-Tabari carries a long footnote on the poem and on what lexicographers said about the verse; that note belongs to the edition's editor, not to at-Tabari, and nothing from it is used here.",
            "bn": "প্রথম চরণে দুই তাফসীরকার একমত, দ্বিতীয় চরণে আলাদা। কুরতুবীতে তা এরকম: ওয়া লা তুতীলা বিমুনাখিন হাবসা, 'আর কোনো বিশ্রামের জায়গায় বেশিক্ষণ থেমো না' (আমাদের অনুবাদ)। তাড়াহুড়োয় থাকা মানুষের মুখে কথাটা মানিয়ে যায়। তাবারীর দ্বিতীয় চরণের শব্দ ভিন্ন। তাবারীর ছাপা সংস্করণে ছড়াটি নিয়ে এবং আয়াত সম্পর্কে অভিধানবিদদের মত নিয়ে লম্বা একটি টীকা আছে। সেটি সম্পাদকের লেখা, তাবারীর নয়, তাই এখানে তা থেকে কিছুই নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Broken, Uprooted, Poured Out",
          "bn": "ভাঙা, উপড়ানো, ঢেলে দেওয়া বালু"
        },
        "p": [
          {
            "en": "Other early voices describe the end state rather than the texture. Al-Baghawi reports that Sa'id ibn al-Musayyab and as-Suddi said kusirat kasra: broken, a breaking. Al-Hasan, in both al-Baghawi and al-Qurtubi, said the mountains are torn up from their roots and go, and both commentators point to 20:105 as its counterpart, where the mountains are blasted away. 'Atiyya, in al-Qurtubi, said they are spread out flat like sand and earth.",
            "bn": "আগেকার আরও কয়েকজন পাহাড়ের গড়নের চেয়ে তার শেষ দশার কথা বলেন। বাগাভী জানান, সাঈদ ইবনুল মুসাইয়িব ও সুদ্দী বলেছেন, কুসিরাত কাসরা: ভেঙে ফেলা হলো, পুরোপুরি ভাঙা। হাসান বলেছেন, পাহাড়গুলোকে শিকড়সহ উপড়ে ফেলা হবে, তারপর সেগুলো চলে যাবে। তাঁর এ কথা বাগাভী ও কুরতুবী দুজনেই এনেছেন, আর দুজনেই এর জোড়া হিসেবে দেখিয়েছেন ২০:১০৫ আয়াত, যেখানে পাহাড়কে উড়িয়ে ছড়িয়ে দেওয়ার কথা আছে। কুরতুবীর বর্ণনায় আতিয়্যা বলেছেন, পাহাড়গুলোকে বালু আর মাটির মতো সমান করে বিছিয়ে দেওয়া হবে।"
          },
          {
            "en": "Ibn Zayd took his answer from the Qur'an itself. In at-Tabari's chain and in Ibn Kathir, he says they became kathiban mahila, the heap of poured sand of 73:14, 'as Allah said'. Al-Baghawi gives a close reading from Ibn Kaysan: they were made a heap of loose sand after they had been lofty and tall. That last clause sets the contrast squarely. On one side stand height and bulk; on the other, a mound that slides at a touch.",
            "bn": "ইবন যায়দ উত্তর নিয়েছেন কুরআন থেকেই। তাবারীর সনদে এবং ইবন কাসীরে তিনি বলেন, পাহাড়গুলো হয়ে গেল কাসীবান মাহীলা, ৭৩:১৪ আয়াতে বর্ণিত ঝরে পড়া বালুর স্তূপ, 'যেমন আল্লাহ বলেছেন'। বাগাভী এর কাছাকাছি একটি মত আনেন ইবন কায়সান থেকে: সুউচ্চ আর দীর্ঘ থাকার পর সেগুলোকে বানানো হলো ঝুরঝুরে বালুর স্তূপ। শেষ কথাটুকু বৈপরীত্যটা স্পষ্ট করে দেয়। একদিকে উচ্চতা আর বিশালতা, অন্যদিকে এমন এক ঢিবি, যা ছুঁলেই ধসে পড়ে।"
          },
          {
            "en": "Al-Qurtubi adds three more short glosses near the end of his entry. Mujahid: they flowed, a flowing, as a torrent flows. 'Ikrima: they were demolished, a demolishing. Al-Hasan: they were cut, a cutting. Each speaker uses the pattern of the verse itself, a passive verb followed by its own verbal noun, so each reads as a paraphrase of bussat bassa rather than an addition to it. Taken together, they show the same mountains at different moments of their undoing.",
            "bn": "আলোচনার শেষ দিকে কুরতুবী আরও তিনটি ছোট ব্যাখ্যা যোগ করেন। মুজাহিদ: সেগুলো স্রোতের মতো বয়ে গেল। ইকরিমা: সেগুলো ধসিয়ে দেওয়া হলো। হাসান: সেগুলো কেটে টুকরো টুকরো করা হলো। প্রত্যেকে আয়াতের নিজস্ব গড়নটাই ব্যবহার করেছেন: কর্মবাচ্যের ক্রিয়া, তারপর একই ধাতুর ক্রিয়াবিশেষ্য। তাই প্রতিটি কথা বুসসাত বাসসার নতুন সংযোজন নয়, বরং তারই ব্যাখ্যামূলক পুনর্কথন। সব মিলিয়ে দেখলে মনে হয়, একই পাহাড়ের ধ্বংসের ভিন্ন ভিন্ন মুহূর্ত দেখা যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bass, the Herder's Call",
          "bn": "বাস বাস: উট হাঁকানোর ডাক"
        },
        "p": [
          {
            "en": "A different line of reading takes bass as movement, not texture. Al-Qurtubi introduces it with 'it is said': al-bass is driving, so the mountains were driven along. He supports it from two language scholars. Abu Zayd said al-bass is driving, as in bassastu l-ibil, I drove the camels. Abu 'Ubayd said that bassastu and absastu are two dialect forms of one verb, used when you urge camels on and call out to them: bass, bass.",
            "bn": "আরেক ধারার পাঠে বাস মানে গড়ন নয়, চলা। কুরতুবী এ মত আনেন 'বলা হয়' কথাটি দিয়ে: আল-বাস মানে হাঁকিয়ে নেওয়া, অর্থাৎ পাহাড়গুলোকে হাঁকিয়ে নেওয়া হলো। এর পক্ষে তিনি দুজন ভাষাবিদের কথা আনেন। আবু যায়দ বলেছেন, আল-বাস মানে হাঁকানো, যেমন বলা হয় বাসাসতুল ইবিল, আমি উটগুলো হাঁকিয়ে নিলাম। আবু উবায়দ বলেছেন, বাসাসতু আর আবসাসতু একই ক্রিয়ার দুটি আঞ্চলিক রূপ। উটকে তাড়া দিয়ে যখন ডাকা হয় 'বাস, বাস', তখন এ শব্দ বলা হয়।"
          },
          {
            "en": "Two early names hold this sense for the verse. Al-Baghawi reports al-Kalbi: they were set moving over the face of the earth. Al-Qurtubi reports Muhammad ibn Ka'b: suyyirat sayra, they were made to travel. On this reading the mountains are not yet dust. They are loosened and driven, like a herd, before they come apart. The verse then moves from the shaken ground of 56:4 to mountains on the move, and the dust of 56:6 is where their journey ends.",
            "bn": "আয়াতের ব্যাখ্যায় এ অর্থ ধরে রেখেছেন আগেকার দুজন। বাগাভী কালবীর কথা আনেন: পাহাড়গুলোকে পৃথিবীর বুকের উপর দিয়ে চালিয়ে নেওয়া হলো। কুরতুবী আনেন মুহাম্মাদ ইবন কা'বের কথা: সুয়্যিরাত সায়রা, সেগুলোকে চলতে বাধ্য করা হলো। এ পাঠে পাহাড় তখনো ধুলো হয়নি। ভেঙে পড়ার আগে পালের মতো সেগুলোকে আলগা করে হাঁকিয়ে নেওয়া হয়। তখন আয়াতের ছবি এগোয় ৫৬:৪ আয়াতের কেঁপে ওঠা মাটি থেকে চলমান পাহাড়ের দিকে, আর ৫৬:৬ আয়াতের ধুলোয় এসে সেই যাত্রা শেষ হয়।"
          },
          {
            "en": "Al-Qurtubi closes the point with an Arab saying: ju'a bihi min hassika wa bassika, it was brought from your hass and your bass. Abu Zayd, he says, transmitted both words with an i-vowel, and he explains them: from wherever you could perceive it, and from wherever your travel could reach it. The phrase keeps the root tied to going and reaching, which is the sense this group of readers hears in the verse.",
            "bn": "কুরতুবী এ প্রসঙ্গ শেষ করেন আরবদের একটি প্রবাদ দিয়ে: জী'আ বিহী মিন হাসসিকা ওয়া বাসসিকা, অর্থাৎ তোমার হাসস আর বাসস থেকে তা আনা হলো। তিনি জানান, আবু যায়দ শব্দ দুটি ই-কার দিয়ে বর্ণনা করেছেন। আর ব্যাখ্যাও দেন: যেখান থেকে তুমি তা টের পেয়েছ, আর যেখান পর্যন্ত তোমার পথচলা পৌঁছেছে। প্রবাদটি ধাতুটিকে যাওয়া আর পৌঁছানোর অর্থের সঙ্গেই বেঁধে রাখে। এ দলের পাঠকেরা আয়াতে ঠিক এই অর্থটিই শোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Heard Leaving Madinah",
          "bn": "মদিনা ছেড়ে যাওয়ার হাদীসে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also brings two hadiths, and only as witnesses for this driving sense of the word, not as an explanation of the verse. He quotes them without naming a collection. The first, about people leaving Madinah for Yemen, Syria and Iraq, could be checked: Muslim records it in his Sahih from Sufyan ibn Abi Zuhayr, in wording a little different from al-Qurtubi's. None of the commentaries fetched for this verse attaches a sound hadith to the verse itself.",
            "bn": "কুরতুবী দুটি হাদীসও আনেন, তবে কেবল শব্দটির এই হাঁকানো অর্থের সাক্ষী হিসেবে, আয়াতের ব্যাখ্যা হিসেবে নয়। কোন গ্রন্থ থেকে নিয়েছেন, তা তিনি বলেন না। প্রথমটি মদিনা ছেড়ে ইয়েমেন, শাম ও ইরাকে চলে যাওয়া মানুষদের নিয়ে, আর সেটি যাচাই করা গেছে। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে সুফিয়ান ইবন আবী যুহাইর (রাঃ) থেকে এটি বর্ণনা করেছেন, তবে শব্দ কুরতুবীর শব্দ থেকে কিছুটা আলাদা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "In Muslim (1388a), Sufyan reported Allah's Messenger ﷺ as saying: \"Syria will be conquered and some people will go out of Medina along with their families driving their camels. and Medina is better for them if they were to know it. Then Yemen will be conquered and some people will go out of Medina along with their families driving their camels, and Medina is better for them if they were to know it. Then Iraq will be conquered and some people will go out of it along with their families driving their camels, and Medina is better for them if they were to know it.\"",
            "bn": "সহীহ মুসলিমে (১৩৮৮ক) সুফিয়ান (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"শাম বিজিত হবে, তখন মদিনা থেকে একদল লোক পরিবার নিয়ে বাহন হাঁকিয়ে বেরিয়ে যাবে, অথচ তারা যদি জানত, মদিনাই তাদের জন্য উত্তম। তারপর ইয়েমেন বিজিত হবে, তখন মদিনা থেকে একদল লোক পরিবার নিয়ে বাহন হাঁকিয়ে বেরিয়ে যাবে, অথচ তারা যদি জানত, মদিনাই তাদের জন্য উত্তম। তারপর ইরাক বিজিত হবে, তখন মদিনা থেকে একদল লোক পরিবার নিয়ে বাহন হাঁকিয়ে বেরিয়ে যাবে, অথচ তারা যদি জানত, মদিনাই তাদের জন্য উত্তম।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The Arabic verb there is yabussun, which the English renders 'driving their camels', the very sense al-Qurtubi wanted from it. Al-Bukhari records the same report from Sufyan (1875), where the Arabic has the other form, yubissun, matching Abu 'Ubayd's remark that the verb has two dialect forms; its English translation does not keep the camel image. Al-Qurtubi's second hadith, about the people of Yemen and their families, is given without a source and could not be confirmed, so it is only mentioned here.",
            "bn": "সেখানে আরবি ক্রিয়াটি ইয়াবুসসূন, ইংরেজি অনুবাদে যার অর্থ করা হয়েছে উট হাঁকিয়ে নেওয়া। কুরতুবী শব্দটি থেকে ঠিক এই অর্থটাই চেয়েছিলেন। ইমাম বুখারীও সুফিয়ান (রাঃ) থেকে একই হাদীস বর্ণনা করেছেন (১৮৭৫)। সেখানে আরবিতে ক্রিয়াটির অন্য রূপ, ইউবিসসূন। এটি আবু উবায়দের সেই কথার সঙ্গে মেলে যে ক্রিয়াটির দুটি আঞ্চলিক রূপ আছে। তবে সে বর্ণনার ইংরেজি অনুবাদে উটের ছবিটা নেই। কুরতুবীর দ্বিতীয় হাদীসটি ইয়েমেনবাসী ও তাদের পরিবার নিয়ে। তিনি কোনো সূত্র দেননি, আর তা যাচাইও করা যায়নি, তাই এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Close in Meaning, One Scene",
          "bn": "কাছাকাছি অর্থ, একটিই দৃশ্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi's verdict, al-ma'na mutaqarib, the meaning is close, is the right frame for all of this. Crumbled, wetted, broken, uprooted, spread, poured, driven: each speaker caught one moment of the same undoing. Ibn Kathir, after the next verse, gathers it under a wider heading: this passage is like other verses that tell of mountains moved from their places, demolished and blown from their bases, until they are like carded wool. 56:6 then gives the end of the scene in its own words.",
            "bn": "কুরতুবীর রায়, আল-মা'না মুতাকারিব, অর্থাৎ অর্থগুলো কাছাকাছি, এ পুরো আলোচনার জন্য সঠিক কাঠামো। গুঁড়ো করা, ভেজানো, ভাঙা, উপড়ানো, বিছানো, ঢালা, হাঁকানো: প্রত্যেক বক্তা একই ধ্বংসের একেকটি মুহূর্ত ধরেছেন। ইবন কাসীর পরের আয়াতের আলোচনায় সবটাকে আরও বড় এক শিরোনামে আনেন। তাঁর মতে এ অংশ সেসব আয়াতের মতো, যেগুলো বলে পাহাড়কে জায়গা থেকে সরানো হবে, ধসিয়ে দেওয়া হবে, ভিত থেকে উড়িয়ে দেওয়া হবে, শেষে তা হবে ধুনা পশমের মতো। তারপর ৫৬:৬ আয়াত নিজের ভাষায় দৃশ্যটির শেষটুকু বলে দেয়।"
          },
          {
            "en": "The verse speaks of mountains, and of a Day already named as certain in 56:1. It gives the listener no command, yet the picture does its work. The things people call immovable are named among the first to go, and they go at their Lord's command, with no resistance described. Whatever a person leans on as permanent, a position, a plan or a strength, is held in place for a time. What remains after that is what was done for Allah, and the verses that follow begin to sort people into three kinds.",
            "bn": "আয়াত কথা বলে পাহাড় নিয়ে, আর সেই দিন নিয়ে, যাকে ৫৬:১ আয়াত আগেই নিশ্চিত বলে ঘোষণা করেছে। শ্রোতাকে এখানে কোনো হুকুম দেওয়া হয়নি, তবু ছবিটা নিজের কাজ করে যায়। যেসব জিনিসকে মানুষ অনড় বলে, সেগুলোই আগে বিদায় নেয়, আর বিদায় নেয় তাদের রবের হুকুমে, কোনো বাধা দেওয়ার কথা আয়াতে নেই। মানুষ যার উপর চিরস্থায়ী ভেবে ভর দেয়, পদ হোক, পরিকল্পনা হোক বা শক্তি, তা কিছুদিনের জন্যই জায়গায় আছে। তারপর থাকে কেবল আল্লাহর জন্য করা আমল। আর পরের আয়াতগুলো মানুষকে তিনটি দলে ভাগ করতে শুরু করে।"
          }
        ]
      }
    ]
  },
  "56:8": {
    "sections": [
      {
        "h": {
          "en": "Three Kinds, Then a Name",
          "bn": "তিন ভাগ, তারপর প্রথম নাম"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah opens on the Event: the earth is shaken, and the mountains crumble into scattered dust (56:4 to 56:6). Then it turns to people: wa-kuntum azwajan thalathah, and you will be three kinds (56:7). At-Tabari glosses this as: you, O people, will be three kinds and sorts. Through his chain, Qatadah says the three are the stations of people on the Day of Resurrection. Our verse then names the first of them: fa-ashab al-maymanah ma ashab al-maymanah, then the companions of the right, what are the companions of the right?",
            "bn": "সূরা ওয়াকিআ শুরু হয় সেই মহাঘটনা দিয়ে। পৃথিবী প্রবলভাবে কেঁপে ওঠে, পাহাড় চূর্ণ হয়ে বিক্ষিপ্ত ধুলোয় পরিণত হয় (৫৬:৪ থেকে ৫৬:৬)। তারপর আলোচনা আসে মানুষের দিকে: ওয়া কুনতুম আযওয়াজান সালাসাহ, আর তোমরা হবে তিনটি শ্রেণি (৫৬:৭)। তাবারী এর ব্যাখ্যা দেন এভাবে: হে মানুষ, তোমরা হবে তিন প্রকার, তিন ধরন। নিজের সনদে তিনি কাতাদার কথা আনেন: এই তিন হলো কিয়ামতের দিন মানুষের তিন অবস্থান। এরপর আমাদের আয়াত প্রথম দলের নাম নেয়: ফা আসহাবুল মাইমানাহ, মা আসহাবুল মাইমানাহ। তখন ডান দিকের দল, কী সেই ডান দিকের দল!"
          },
          {
            "en": "The commentators give the word azwaj several near-synonyms. Ibn Kathir collects them: Ibn Abbas, asked by Yazid ar-Raqashi, said three categories; Mujahid said three parties; Maymun ibn Mihran said three throngs. Al-Baghawi also says categories. As-Sa'di adds the ground of the split: you will be divided into three groups according to your deeds, good and bad. Al-Qurtubi gives the word its root sense: three kinds, each matching what it belongs with, as one spouse matches the other. Then, he says, Allah made clear who they are.",
            "bn": "আযওয়াজ শব্দের কাছাকাছি কয়েকটি অর্থ তাফসীরকারেরা দিয়েছেন। ইবন কাসীর সেগুলো একসঙ্গে এনেছেন। ইয়াযীদ আর-রাকাশী জিজ্ঞেস করলে ইবন আব্বাস (রাঃ) বলেন, তিনটি শ্রেণি। মুজাহিদ বলেন, তিন দল। মাইমুন ইবন মিহরান বলেন, তিন ঝাঁক। বাগাভীও বলেন, শ্রেণি। সা'দী ভাগের ভিত্তিটাও জানিয়ে দেন: ভালো-মন্দ আমল অনুযায়ী তোমরা তিন দলে ভাগ হয়ে যাবে। কুরতুবী শব্দটিকে তার মূল অর্থে ফেরান। প্রতিটি শ্রেণি মেলে তার নিজের জাতের সঙ্গে, যেমন দম্পতির একজন অপরজনের জোড়া। তারপর, তিনি বলেন, আল্লাহ স্পষ্ট করে দিলেন তারা কারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report Doubles as Explanation",
          "bn": "খবরের ভেতরেই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari calls this verse a bayan, an explanation from Allah of the three pairs just announced. The surah said you will be three, and the three are the companions of the right, the companions of the left and the forerunners. Allah, he says, let the report about each group stand in place of a separate explanation, because the speech itself shows its meaning. As-Sa'di puts the same move in a phrase: then He set out in detail the states of the three pairs. The detail begins here, with the right named first.",
            "bn": "তাবারী এ আয়াতকে বলেন বায়ান, অর্থাৎ সদ্য ঘোষিত তিন জোড়ার ব্যাপারে আল্লাহর দেওয়া ব্যাখ্যা। সূরা বলেছে, তোমরা হবে তিনটি ভাগ। সেই তিন হলো ডান দিকের দল, বাম দিকের দল আর অগ্রবর্তীরা। তাবারীর মতে আল্লাহ প্রত্যেক দলের খবরটাকেই আলাদা ব্যাখ্যার কাজ করতে দিয়েছেন, কারণ কথার ভেতরেই তার অর্থ ধরা পড়ে। সা'দী একই কথা এক বাক্যে বলেন: তারপর তিনি তিন জোড়ার অবস্থা খুলে খুলে বর্ণনা করলেন। সেই বর্ণনা শুরু হয় এখান থেকে, আর প্রথমে আসে ডান দিকের দলের নাম।"
          },
          {
            "en": "Al-Jalalayn parses the verse as a single sentence. Fa-ashab al-maymanah is the subject, and its predicate is what follows, ma ashab al-maymanah, a question. So the statement made about the group is a question about the group, and the name is spoken twice within five Arabic words. The left receives the same shape in the next verse (56:9), and the forerunners a doubled name of their own (56:10); each of those has its own discussion. This article stays with the first group and with its name.",
            "bn": "জালালাইন আয়াতটিকে একটিমাত্র বাক্য হিসেবে বিশ্লেষণ করেন। ফা আসহাবুল মাইমানাহ হলো উদ্দেশ্য, আর তার বিধেয় পরের অংশ, মা আসহাবুল মাইমানাহ, যা একটি প্রশ্ন। অর্থাৎ দলটির সম্পর্কে যে খবর দেওয়া হচ্ছে, তা নিজেই দলটিকে নিয়ে এক প্রশ্ন। আরবি পাঁচ শব্দের ভেতরে নামটি এসেছে দুবার। পরের আয়াতে বাম দিকের দলও একই গড়ন পায় (৫৬:৯), আর অগ্রবর্তীরা পায় নিজেদের দ্বিরুক্ত নাম (৫৬:১০)। সেগুলোর আলোচনা তাদের নিজ নিজ জায়গায়। এ লেখা থাকবে প্রথম দলটি আর তার নাম নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Asked in Wonder",
          "bn": "বিস্ময়ে ভরা এক প্রশ্ন"
        },
        "p": [
          {
            "en": "What does the question ask? At-Tabari answers that Allah is making His Prophet ﷺ marvel at them, and he paraphrases: what a thing are the companions of the right, the ones led off to the right towards Paradise. Al-Baghawi says the same, that Allah made His Prophet ﷺ wonder, and gives the Arabic pattern behind it: people say Zayd, ma Zayd! and means that Zayd is formidable. The question is not seeking information. It points at something whose greatness the speaker leaves unsaid.",
            "bn": "প্রশ্নটা আসলে কী জানতে চায়? তাবারীর উত্তর: আল্লাহ তাঁর নবী ﷺ-কে তাদের ব্যাপারে বিস্মিত করছেন। তিনি অর্থটা এভাবে খুলে বলেন: কী অসাধারণ সেই ডান দিকের দল, যাদের ডান দিক দিয়ে জান্নাতের পথে নিয়ে যাওয়া হয়! বাগাভীও বলেন, আল্লাহ তাঁর নবী ﷺ-কে বিস্মিত করেছেন। পেছনের আরবি বাকরীতিটাও তিনি দেখান। লোকে বলে, যায়দ, মা যায়দ! মানে যায়দ বড় শক্ত মানুষ। কাজেই এখানে প্রশ্ন কোনো তথ্য খুঁজছে না। প্রশ্নটা এমন কিছুর দিকে ইশারা করে, যার মহত্ত্ব বক্তা ইচ্ছা করেই মুখে বলেন না।"
          },
          {
            "en": "Other commentators name the effect directly. As-Sa'di calls the phrase a magnifying of their affair and an exalting of their states. The Muyassar renders the verse: the companions of the right, people of the high station, how great is their standing! Al-Jalalayn calls it a glorification of their status on account of their entering Paradise. None of them supplies an answer to the question. They describe what the question does, and the verse itself never gives its answer in this place.",
            "bn": "অন্য তাফসীরকারেরা প্রভাবটার নাম সরাসরি বলেন। সা'দীর ভাষায়, এ হলো তাদের মর্যাদাকে বড় করে দেখানো, তাদের অবস্থাকে মহিমান্বিত করা। মুয়াসসার আয়াতটির অর্থ করে এভাবে: ডান দিকের দল, উঁচু মর্যাদার মানুষ, কত মহান তাদের অবস্থান! জালালাইন বলেন, জান্নাতে প্রবেশের কারণে এ তাদের মর্যাদার মহিমা ঘোষণা। প্রশ্নের কোনো উত্তর তাঁদের কেউ দেন না। প্রশ্নটা কী কাজ করছে, তাঁরা শুধু সেটুকুই বলেন। আয়াতও এখানে নিজের প্রশ্নের জবাব দেয় না।"
          },
          {
            "en": "The same pattern serves the opposite group. In the next verse the left receive an identical question, and the Muyassar, glossing both verses together, turns its exclamation around: the companions of the left, people of the low station, how evil is their state! One grammatical form carries wonder at honour in one verse and dread at loss in the next, and only the name it repeats tells the listener which. The repetition magnifies; what it magnifies depends on whose name is repeated.",
            "bn": "এই একই গড়ন বিপরীত দলের বেলাতেও আসে। পরের আয়াতে বাম দিকের দলের জন্যও হুবহু একই প্রশ্ন। মুয়াসসার দুই আয়াতের অর্থ একসঙ্গে করেছে, আর সেখানে তার বিস্ময়ধ্বনি উল্টে যায়: বাম দিকের দল, নিচু অবস্থানের মানুষ, কত মন্দ তাদের দশা! একই বাক্যগঠন এক আয়াতে সম্মান দেখে বিস্ময় জাগায়, পরের আয়াতে ক্ষতির ভয়। কোনটা কোথায়, শ্রোতা তা বোঝে শুধু পুনরাবৃত্ত নামটি থেকে। পুনরাবৃত্তি বড় করে তোলে, কিন্তু কী বড় হবে তা ঠিক করে দেয় কার নাম ফিরে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Off Towards the Right",
          "bn": "ডান দিকের পথে যাত্রা"
        },
        "p": [
          {
            "en": "Why the right? The first answer is a direction. At-Tabari, al-Qurtubi and al-Baghawi give the same definition, nearly word for word: they are those who are taken along the right-hand side to Paradise. Ibn Kathir, commenting on the three kinds, places them on the right of the Throne and says they are taken towards the right. He adds a remark from as-Suddi: they are the bulk of the people of Paradise. On this reading the name describes where the group stands and which way it is led.",
            "bn": "ডান কেন? প্রথম উত্তর একটা দিক। তাবারী, কুরতুবী আর বাগাভী, এই তিনজন প্রায় হুবহু একই সংজ্ঞা দেন: এরা তারা, যাদের ডান দিক দিয়ে জান্নাতের দিকে নিয়ে যাওয়া হয়। ইবন কাসীর তিন শ্রেণির আলোচনায় তাদের স্থান দেন আরশের ডান পাশে, আর বলেন, তাদের নিয়ে যাওয়া হবে ডান দিকে। সঙ্গে তিনি সুদ্দীর একটি কথা যোগ করেন: জান্নাতবাসীদের বড় অংশই এরা। এ ব্যাখ্যায় নামটি বলে দেয় দলটি কোথায় দাঁড়ায়, আর কোন পথে তাদের নেওয়া হয়।"
          },
          {
            "en": "The second answer is a hand. Ad-Dahhak, in al-Baghawi, says they are those given their books in their right hands, and al-Jalalayn defines them the same way. Ibn Kathir joins this to the direction in one description. The Qur'an pictures the moment elsewhere: as for him who is given his book in his right hand, he will say, here, read my book (69:19), and the same opening appears in 84:7. The opposite case comes a few verses later, the one given his book in his left hand (69:25).",
            "bn": "দ্বিতীয় উত্তর একটা হাত। বাগাভীর বর্ণনায় দাহহাক বলেন, এরা তারা, যাদের আমলনামা দেওয়া হবে ডান হাতে। জালালাইনও তাদের সংজ্ঞা দেন এভাবেই। ইবন কাসীর দিক আর হাত, দুটোকে একই বর্ণনায় জুড়ে দেন। মুহূর্তটার ছবি কুরআন অন্যত্র এঁকেছে: যাকে তার আমলনামা ডান হাতে দেওয়া হবে, সে বলবে, এই নাও, আমার আমলনামা পড়ে দেখো (৬৯:১৯)। একই সূচনা আছে ৮৪:৭ আয়াতেও। বিপরীত চিত্র আসে কয়েক আয়াত পরে, যাকে আমলনামা দেওয়া হবে বাম হাতে (৬৯:২৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "On Adam's Right Side",
          "bn": "আদম (আঃ)-এর ডান পাশে"
        },
        "p": [
          {
            "en": "The third answer reaches back before birth. Al-Baghawi reports from Ibn Abbas that the companions of the right are those who were on the right of Adam (AS) when his offspring were brought out from his loins, and that Allah said of them: these are in Paradise, and I do not mind. Ibn Kathir, in his description of the three kinds, says the same group are those who came out from Adam's right side. Ma'arif al-Qur'an relays that description from Ibn Kathir.",
            "bn": "তৃতীয় উত্তর পৌঁছে যায় জন্মেরও আগে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ডান দিকের দল তারা, আদম (আঃ)-এর পিঠ থেকে যখন তাঁর বংশধরদের বের করা হয়েছিল, তখন যারা ছিল তাঁর ডান পাশে। তাদের সম্পর্কে আল্লাহ বলেছিলেন: এরা জান্নাতে যাবে, আর আমি কারও পরোয়া করি না। ইবন কাসীরও তিনটি শ্রেণির বর্ণনায় বলেন, এ দলটি তারা, যারা বেরিয়েছিল আদম (আঃ)-এর ডান পাশ থেকে। মাআরিফুল কুরআন ইবন কাসীরের এই বর্ণনাটিই উদ্ধৃত করেছে।"
          },
          {
            "en": "A sound narration speaks of Adam (AS) with people on his right and his left, though none of the commentators consulted attaches it to this verse. In the long account of the Night Journey in Sahih al-Bukhari (349), from Abu Dharr, the Prophet ﷺ says of the nearest heaven: \"there we saw a man sitting with some people on his right and some on his left. When he looked towards his right, he laughed and when he looked toward his left he wept.\" Gabriel told him: \"He is Adam and the people on his right and left are the souls of his offspring.\"",
            "bn": "একটি সহীহ বর্ণনায় আদম (আঃ)-এর কথা আছে, যাঁর ডানে ও বামে মানুষ। তবে যেসব তাফসীর দেখা হয়েছে, তাদের কেউ এটিকে এ আয়াতের সঙ্গে যুক্ত করেননি। সহীহ বুখারীতে (৩৪৯) আবু যর (রাঃ)-এর সূত্রে মিরাজের দীর্ঘ বর্ণনায় নবী ﷺ প্রথম আসমানের কথা বলেন: \"সেখানে আমরা এক ব্যক্তিকে বসা দেখলাম, যাঁর ডানে একদল মানুষ, বামেও একদল। ডান দিকে তাকালে তিনি হাসতেন, বাম দিকে তাকালে কাঁদতেন।\" জিবরীল (আঃ) তাঁকে বললেন: \"ইনি আদম, আর তাঁর ডানে-বামে এরা তাঁর সন্তানদের রূহ।\""
          },
          {
            "en": "The narration goes on: \"Those on his right are the people of Paradise and those on his left are the people of Hell.\" It is a general narration about Adam's offspring, and this article does not make it a comment on the verse. The commentators also keep deeds in view. Ibn Kathir names Adam's right side and the book handed to the right hand in the same breath, and as-Sa'di, as quoted above, grounds the whole division in good and bad deeds. The two strands are reported here side by side, without an argument built on either.",
            "bn": "বর্ণনাটি আরও বলে: \"তাঁর ডানের লোকেরা জান্নাতবাসী, আর বামের লোকেরা জাহান্নামবাসী।\" আদম (আঃ)-এর সন্তানদের নিয়ে এটি একটি সাধারণ বর্ণনা, এ লেখা একে আয়াতের ব্যাখ্যা বানায় না। তাফসীরকারেরা আমলের কথাও চোখের আড়াল করেন না। ইবন কাসীর আদম (আঃ)-এর ডান পাশ আর ডান হাতে আমলনামা পাওয়ার কথা একই নিঃশ্বাসে বলেন। আর আগেই এসেছে, সা'দী পুরো বিভাজনের ভিত্তি রেখেছেন ভালো-মন্দ আমলের উপর। দুটি ধারাই এখানে পাশাপাশি রাখা হলো, কোনোটার উপর আলাদা যুক্তি দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Blessed Upon Themselves",
          "bn": "নিজেদের জন্য বরকতময়"
        },
        "p": [
          {
            "en": "The fourth answer reads the name as a quality of life. Al-Baghawi reports from al-Hasan and ar-Rabi' that the companions of the right were mayamin, mubarakin 'ala anfusihim: people of good fortune, blessed upon their own selves, whose lifetimes were spent in obedience to Allah. They are, he adds, those who followed in excellence. The words maymanah, yamin and mayamin come from the same root, y-m-n, and this reading hears in the name the side of that root that means blessing and good fortune.",
            "bn": "চতুর্থ উত্তর নামটিকে পড়ে জীবনের এক গুণ হিসেবে। বাগাভী হাসান ও রাবী' থেকে বর্ণনা করেন: ডান দিকের দল ছিল মায়ামীন, মুবারাকীন আলা আনফুসিহিম। অর্থাৎ তারা ছিল সৌভাগ্যবান, নিজেদের জন্য বরকতময়, আর তাদের জীবন কেটেছে আল্লাহর আনুগত্যে। তিনি যোগ করেন, এরাই তারা, যারা নিষ্ঠার সঙ্গে অনুসরণ করেছে। মাইমানাহ, ইয়ামীন আর মায়ামীন, তিনটি শব্দই এসেছে একই ধাতু ই-ম-ন থেকে। এ ব্যাখ্যা নামের ভেতর শুনতে পায় সেই ধাতুর অন্য অর্থটি: বরকত আর সৌভাগ্য।"
          },
          {
            "en": "On this reading the right is no longer only a place or a hand. It describes what these people were to themselves before the Day came: lives that brought good to their owners because they were spent in obedience. Al-Baghawi sets the four explanations one after another, naming the source of the last three, and does not rank them. Ibn Kathir, as seen above, holds the Throne, Adam's side and the right hand together in one description. The article keeps both ways of presenting the readings as each commentator gave them.",
            "bn": "এ ব্যাখ্যায় ডান আর শুধু একটা জায়গা বা একটা হাত নয়। কিয়ামত আসার আগে এ মানুষগুলো নিজেদের জন্য কী ছিল, নামটি সেটাই বলে। তাদের জীবন আনুগত্যে কেটেছে, তাই সে জীবন নিজের মালিকের জন্যই কল্যাণ বয়ে এনেছে। বাগাভী চারটি ব্যাখ্যা একের পর এক দেন, শেষ তিনটির বক্তার নামসহ, আর কোনোটাকে আগে-পিছে সাজান না। ইবন কাসীর, যেমন আগে দেখা গেছে, আরশের পাশ, আদম (আঃ)-এর পাশ আর ডান হাত একই বর্ণনায় একসঙ্গে রাখেন। দুজনে যেভাবে দিয়েছেন, এ লেখা ব্যাখ্যাগুলো সেভাবেই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Kind With Its Like",
          "bn": "যে যার জাতের সঙ্গে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss of azwaj, kinds matched as spouses are matched, has a counterpart in a report Ibn Kathir cites through Ibn Abi Hatim. The report, from an-Nu'man ibn Bashir and ascribed to the Prophet ﷺ, links the pairing of souls in 81:7 to these verses: people joined with those whose deeds they shared. Ibn Kathir gives the report no grading in this passage, and this article could not confirm it in a graded collection, so its wording is not quoted as the Prophet's ﷺ. No commentator consulted attaches a sound hadith to this verse.",
            "bn": "আযওয়াজের ব্যাখ্যায় কুরতুবী বলেছিলেন, প্রতিটি শ্রেণি জোড়া মেলে নিজের জাতের সঙ্গে, যেমন স্বামী-স্ত্রীর জোড়া। একই ভাবনার কাছাকাছি একটি বর্ণনা ইবন কাসীর এনেছেন ইবন আবী হাতিমের সূত্রে। বর্ণনাটি নুমান ইবন বাশীর (রাঃ)-এর সূত্রে নবী ﷺ-এর দিকে সম্বন্ধিত। তাতে ৮১:৭ আয়াতে আত্মাদের জোড়া বাঁধার কথাকে এ আয়াতগুলোর সঙ্গে মেলানো হয়েছে। অর্থ দাঁড়ায়, যে যাদের মতো আমল করেছে, তাকে তাদের সঙ্গেই মেলানো হবে। এ জায়গায় ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেননি। মানসহ কোনো সংকলনে এ লেখা তা যাচাই করতে পারেনি, তাই এর শব্দগুলো নবী ﷺ-এর বাণী হিসেবে উদ্ধৃত করা হলো না। যেসব তাফসীর দেখা হয়েছে, তাদের কেউ এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেননি।"
          },
          {
            "en": "Ibn Kathir also gathers how the early generations counted the three. 'Uthman ibn Suraqah, son of the maternal aunt of 'Umar ibn al-Khattab, said: two in Paradise and one in the Fire. Ibn Jurayj reports from Ibn Abbas that the three are the ones named again at the end of this surah and in Surah Fatir. Ibn Kathir himself says that Allah divides people into the same three at the time of their death, at the close of the surah. That return to the three belongs to its own verses.",
            "bn": "প্রথম যুগের মানুষেরা তিন দলকে কীভাবে গুনতেন, ইবন কাসীর তাও একসঙ্গে এনেছেন। উমর ইবনুল খাত্তাব (রাঃ)-এর খালাতো ভাই উসমান ইবন সুরাকা বলেন: দুই দল জান্নাতে, একটি দল জাহান্নামে। ইবন জুরাইজ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এই তিনটি দলের কথাই আবার এসেছে এ সূরার শেষে আর সূরা ফাতিরে। ইবন কাসীর নিজে বলেন, মৃত্যুর সময়ও আল্লাহ মানুষকে এই তিন ভাগে ভাগ করেন, যেমন সূরার শেষ অংশে এসেছে। তিন দলে সেই ফিরে আসার আলোচনা তার নিজের আয়াতগুলোতেই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Verse Stops",
          "bn": "আয়াত যেখানে থামে"
        },
        "p": [
          {
            "en": "The surah returns to this group later under a slightly different name, ashab al-yamin (56:27), and the verses after it describe what they are given. That description has its own place and is not taken up here. Verse 56:8 does something narrower. It names the first of the three groups, asks a question about them that it leaves unanswered, and lets the listener feel the weight of that silence. The commentators explain the name and the wonder; the reward waits for its verses.",
            "bn": "সূরা পরে এ দলের কাছে ফিরে আসে সামান্য ভিন্ন নামে, আসহাবুল ইয়ামীন (৫৬:২৭)। তার পরের আয়াতগুলো বলে তাদের কী দেওয়া হবে। সেই বর্ণনার জায়গা আলাদা, এখানে তা আনা হলো না। ৫৬:৮ আয়াতের কাজ আরও সীমিত। সে তিনটি দলের প্রথমটির নাম নেয়, তাদের নিয়ে এমন এক প্রশ্ন তোলে যার উত্তর দেয় না, আর সেই নীরবতার ভার শ্রোতাকে অনুভব করতে দেয়। তাফসীরকারেরা নাম আর বিস্ময়ের ব্যাখ্যা দেন। প্রতিদানের কথা অপেক্ষা করে তার নিজের আয়াতের জন্য।"
          },
          {
            "en": "The verse describes three groups on the Day of Resurrection as the text describes them. It names no living person, and it licenses nothing against any person or community: no one may use it to place others among the left, or to promise anyone a seat among the right. What it hands the reader is a question about their own deeds, which as-Sa'di makes the ground of the whole division. The record taken in the right hand is written now, one day at a time.",
            "bn": "আয়াতটি কিয়ামতের দিনের তিনটি দলের বর্ণনা দেয়, ঠিক যেভাবে কুরআনের ভাষ্য তা দিয়েছে। এতে কোনো জীবিত মানুষের নাম নেই। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্যদের বাম দলে ফেলে দেওয়ার জন্য একে ব্যবহার করা যাবে না, কাউকে ডান দলে আসনের নিশ্চয়তা দেওয়ার জন্যও নয়। পাঠকের হাতে আয়াত তুলে দেয় তার নিজের আমল নিয়ে একটি প্রশ্ন, আর সা'দী সেই আমলকেই পুরো বিভাজনের ভিত্তি বলেছেন। ডান হাতে যে আমলনামা নেওয়া হবে, তা লেখা হচ্ছে এখনই, প্রতিদিন একটু একটু করে।"
          }
        ]
      }
    ]
  },
  "56:10": {
    "sections": [
      {
        "h": {
          "en": "The Third Group Comes Last",
          "bn": "তৃতীয় দলটি আসে সবার শেষে"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah has just told its listeners that they will become three kinds (56:7). Two are named at once, each followed by a phrase of wonder: the companions of the right, what are the companions of the right (56:8), and the companions of the left, what are the companions of the left (56:9). The third closes the list in two Arabic words, wa-s-sabiqun as-sabiqun: and the forerunners, the forerunners. At-Tabari opens his comment by placing them. They are the third pair, az-zawj ath-thalith, of the three the surah announced.",
            "bn": "সূরা ওয়াকিআ একটু আগেই শ্রোতাদের জানিয়েছে, তারা তিনটি ভাগে ভাগ হয়ে যাবে (৫৬:৭)। দুটি দলের নাম আসে সঙ্গে সঙ্গে, প্রত্যেকটির পরে বিস্ময়ের এক বাক্য। ডান দিকের দল, কেমন সে ডান দিকের দল (৫৬:৮)। বাম দিকের দল, কেমন সে বাম দিকের দল (৫৬:৯)। তৃতীয় দলটি তালিকা শেষ করে মাত্র দুটি আরবি শব্দে: ওয়াস-সাবিকূনাস-সাবিকূন, আর অগ্রবর্তীরা, অগ্রবর্তীরা। তাবারী তাঁর আলোচনা শুরু করেন এদের জায়গা চিনিয়ে দিয়ে। সূরা যে তিন দলের ঘোষণা দিয়েছে, এরা তার তৃতীয় দল, আয-যাওজুস-সালিস।"
          },
          {
            "en": "Ibn Kathir, in the abridged English rendering of his commentary, describes this third category as the foremost and nearest before Allah, in a better grade and status than those on the right and nearer to Him. He calls them the chiefs of those on the right, because they include the Messengers, Prophets, true believers and martyrs, and he says they are fewer in number. He also joins the three groups to another verse that divides people three ways: some wrong themselves, some keep a middle course, and some are, by Allah's leave, foremost in good deeds (35:32).",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি রূপে এই তৃতীয় দলের পরিচয় এভাবে: এরা আল্লাহর কাছে সবচেয়ে অগ্রগামী ও সবচেয়ে নিকটবর্তী। মর্যাদা আর স্তরে এরা ডান দিকের দলের চেয়েও উঁচুতে, আল্লাহর আরও কাছে। তিনি এদের বলেন ডান দিকের দলের নেতা, কারণ এদের মধ্যে আছেন রাসূলগণ, নবীগণ, সত্যনিষ্ঠ মুমিন আর শহীদগণ। সংখ্যায় এরা কম, সে কথাও তিনি বলেন। তিনটি দলকে তিনি আরেকটি আয়াতের সঙ্গে মিলিয়ে দেখান, যেখানে মানুষ তিন ভাগে ভাগ হয়েছে। কেউ নিজের উপর জুলুম করে, কেউ মাঝামাঝি পথে চলে, আর কেউ আল্লাহর অনুমতিতে নেক কাজে সবার আগে (৩৫:৩২)।"
          }
        ]
      },
      {
        "h": {
          "en": "Parsing the Doubled Word",
          "bn": "দুবার বলা শব্দের ব্যাকরণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two analyses of how the doubled word works. In the first, which he introduces with it is said, the first as-sabiqun is the subject, the second is tawkid, an emphasis that repeats it, and the predicate comes in the next verse: ula'ika al-muqarrabun, those are the ones brought near (56:11). In the second, which he gives as al-Zajjaj's, the first as-sabiqun is the subject and the second is its predicate. Al-Zajjaj then states the meaning: those who go ahead to obedience to Allah are those who go ahead to the mercy of Allah.",
            "bn": "দুবার আসা শব্দটি কীভাবে কাজ করছে, কুরতুবী তার দুটি বিশ্লেষণ উল্লেখ করেন। প্রথমটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে। এ মতে প্রথম আস-সাবিকূন উদ্দেশ্য, দ্বিতীয়টি তাওকীদ, অর্থাৎ জোর দেওয়ার জন্য পুনরাবৃত্তি। আর বিধেয় আসে পরের আয়াতে: উলাইকাল মুকাররাবূন, তারাই নৈকট্যপ্রাপ্ত (৫৬:১১)। দ্বিতীয় বিশ্লেষণটি তিনি দেন যাজ্জাজের নামে। তাঁর মতে প্রথম আস-সাবিকূন উদ্দেশ্য, দ্বিতীয়টিই তার বিধেয়। অর্থটাও যাজ্জাজ বলে দেন: আল্লাহর আনুগত্যে যারা আগে ছুটেছে, আল্লাহর রহমতের দিকেও তারাই আগে।"
          },
          {
            "en": "At-Tabari likewise gives two ways to explain why the forerunners stand in the nominative, and he lists both without preferring one. In the first, the first word is made nominative by the second, and the sense becomes the forerunners, the first ones, as one says the foremost, the first. In the second, it is made nominative by ula'ika al-muqarrabun, so the sentence runs on into 56:11. Explaining that phrase, he says these are the ones whom Allah brings near to Himself on the Day of Resurrection, when He admits them to Paradise.",
            "bn": "তাবারীও দেখান, আস-সাবিকূন শব্দটি কেন কর্তৃকারকে, তার দুটি ব্যাখ্যা হতে পারে। দুটিই তিনি উল্লেখ করেন, কোনো একটিকে অগ্রাধিকার না দিয়ে। এক ব্যাখ্যায় দ্বিতীয় শব্দটিই প্রথমটিকে কর্তৃকারকে এনেছে। তখন অর্থ দাঁড়ায়: অগ্রবর্তীরা, যারা প্রথম। যেমন লোকে বলে, সবার আগে যে, সে-ই প্রথম। অন্য ব্যাখ্যায় শব্দটি কর্তৃকারকে এসেছে উলাইকাল মুকাররাবূনের কারণে, ফলে বাক্যটি গড়িয়ে যায় ৫৬:১১ পর্যন্ত। সেই অংশের ব্যাখ্যায় তিনি বলেন, এরা তারাই, কিয়ামতের দিন জান্নাতে প্রবেশ করানোর সময় আল্লাহ যাদের নিজের কাছে টেনে নেবেন।"
          },
          {
            "en": "These are distinct readings of the same two words, and the commentators consulted here keep them side by side as alternatives. In one, the doubling is an emphasis that waits for its predicate in the next verse. In another, it is a complete sentence, in which going ahead here is matched by going ahead there. In a third, the second word carries the sense of being first. This article reports them as the commentators gave them and adds no reading of its own.",
            "bn": "একই দুটি শব্দের এগুলো আলাদা আলাদা পাঠ। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো এদের পাশাপাশি রেখেছে বিকল্প হিসেবে। এক পাঠে পুনরাবৃত্তিটা জোর দেওয়ার জন্য, বিধেয়ের জন্য তা অপেক্ষা করে পরের আয়াত পর্যন্ত। আরেক পাঠে এটি নিজেই পূর্ণ বাক্য: এখানে যে আগে, সেখানেও সে আগে। তৃতীয় পাঠে দ্বিতীয় শব্দটির মধ্যে আছে প্রথম হওয়ার অর্থ। তাফসীরকারেরা যেভাবে দিয়েছেন, এ লেখা সেভাবেই তা তুলে ধরছে। নিজের কোনো পাঠ যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahead Here, Ahead There",
          "bn": "এখানে আগে, সেখানেও আগে"
        },
        "p": [
          {
            "en": "Several commentators read the verse as a matching of this life and the next. The Muyassar puts it in one sentence: those who go ahead to good deeds in this world are those who go ahead to the high ranks in the Hereafter. As-Sa'di says almost the same, naming entry into the Gardens. Al-Baghawi reports from Ibn Abbas that those ahead to the hijrah are those ahead in the Hereafter, and from ar-Rabi' ibn Anas that those ahead in answering the Messenger ﷺ in this world are those ahead to Paradise in the end.",
            "bn": "কয়েকজন তাফসীরকার আয়াতটি পড়েছেন দুনিয়া আর আখিরাতের এক মিল হিসেবে। মুয়াসসার কথাটা বলে এক বাক্যে: দুনিয়ায় নেক কাজের দিকে যারা আগে ছোটে, আখিরাতে উঁচু মর্যাদার দিকেও তারাই আগে। সা'দীও প্রায় একই কথা বলেন, শুধু জান্নাতে প্রবেশের কথাটা স্পষ্ট করে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, হিজরতে যারা আগে, আখিরাতেও তারাই আগে। রাবী ইবন আনাস থেকে বর্ণনা করেন, দুনিয়ায় রাসূল ﷺ-এর ডাকে যারা আগে সাড়া দিয়েছে, শেষ ঠিকানায় জান্নাতের দিকেও তারাই আগে।"
          },
          {
            "en": "Ibn Kathir grounds the same reading in two commands. They were foremost, he says, in doing good as Allah commanded them: hasten to forgiveness from your Lord and a Garden as wide as the heavens and the earth (3:133), and race towards forgiveness from your Lord and a Garden as wide as the sky and the earth (57:21). Whoever goes ahead in this world and is first to good, he says, will in the Hereafter be among those ahead to honour, for the reward is of the same kind as the deed, and as you treat others, so you are treated.",
            "bn": "ইবন কাসীর এ পাঠের ভিত্তি খোঁজেন দুটি আদেশে। তাঁর কথায়, আল্লাহ যেমন হুকুম করেছেন, তেমনি এরা নেক কাজে সবার আগে ছিল। একটি আদেশ: তোমাদের রবের মাগফিরাত আর আসমান-জমিনের মতো প্রশস্ত জান্নাতের দিকে দ্রুত এগিয়ে যাও (৩:১৩৩)। অন্যটি: তোমাদের রবের মাগফিরাত আর আসমান-জমিনের মতো প্রশস্ত জান্নাতের দিকে পাল্লা দিয়ে ছোটো (৫৭:২১)। তিনি বলেন, দুনিয়ায় যে আগে এগিয়েছে, কল্যাণের দিকে প্রথম ছুটেছে, আখিরাতে সে সম্মানের দিকে অগ্রবর্তীদের দলে থাকবে। কারণ প্রতিদান আমলের ধরন অনুযায়ীই হয়। যেমন করবে, তেমন পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Crowd of Answers",
          "bn": "এক প্রশ্নের বহু জবাব"
        },
        "p": [
          {
            "en": "On who exactly is meant, the sources consulted for this verse give a long list, and none presents it as a ranking. Muhammad ibn Ka'b and Abu Hazrah Ya'qub ibn Mujahid, in Ibn Kathir, say they are the Prophets; Ma'arif al-Qur'an gives that view under the name of Mujahid. As-Suddi says they are the people of 'Illiyyin. Al-Hasan and Qatadah say they come from every nation, which al-Qurtubi words as those ahead to faith from every nation. Al-Baghawi has 'Ikrimah say those ahead to Islam, and Muqatil those ahead to answering the Prophets with faith.",
            "bn": "ঠিক কারা উদ্দেশ্য, এ আয়াতের জন্য দেখা তাফসীরগুলো তার লম্বা তালিকা দেয়, আর কোনোটিই তালিকাটিকে মর্যাদার ক্রম হিসেবে সাজায় না। ইবন কাসীরের বর্ণনায় মুহাম্মাদ ইবন কা'ব আর আবু হাযরা ইয়াকুব ইবন মুজাহিদ বলেন, এরা নবীগণ। মাআরিফুল কুরআন একই মত দেয় মুজাহিদের নামে। সুদ্দী বলেন, এরা ইল্লিয়্যীনের অধিবাসী। হাসান ও কাতাদা বলেন, এরা প্রত্যেক উম্মত থেকে আসবে। কুরতুবী তাঁদের কথাটা বলেন এভাবে: প্রত্যেক উম্মতের মধ্যে যারা ঈমানে আগে। বাগাভীর বর্ণনায় ইকরিমা বলেন, যারা ইসলামে আগে। আর মুকাতিল বলেন, যারা ঈমান এনে নবীদের ডাকে আগে সাড়া দিয়েছে।"
          },
          {
            "en": "Muhammad ibn Sirin says they are those who prayed towards both qiblas, and al-Qurtubi and al-Baghawi both give his proof: the first forerunners among the Emigrants and the Helpers (9:100). Others name a single deed. Ali ibn Abi Talib, in al-Qurtubi and al-Baghawi, says the five daily prayers; ad-Dahhak says jihad; Mujahid, in al-Qurtubi, says jihad and being first to set out for prayer. 'Uthman ibn Abi Sawda, in at-Tabari and Ibn Kathir, says the first of them to go to the mosques and the quickest to go out in the way of Allah.",
            "bn": "মুহাম্মাদ ইবন সীরীন বলেন, এরা তারা, যারা দুই কিবলার দিকেই নামাজ পড়েছে। কুরতুবী ও বাগাভী দুজনেই তাঁর দলিলটাও দেন: মুহাজির ও আনসারদের মধ্যে প্রথম অগ্রবর্তীরা (৯:১০০)। অন্যরা নির্দিষ্ট একটি আমলের নাম নেন। কুরতুবী ও বাগাভীর বর্ণনায় আলী ইবন আবী তালিব (রাঃ) বলেন, পাঁচ ওয়াক্ত নামাজে যারা আগে। দাহহাক বলেন জিহাদে। কুরতুবীর বর্ণনায় মুজাহিদ বলেন জিহাদে, আর নামাজের জন্য সবার আগে বেরিয়ে পড়ায়। তাবারী ও ইবন কাসীরের বর্ণনায় উসমান ইবন আবী সাওদা বলেন, মসজিদে যারা সবার আগে যায়, আর আল্লাহর পথে যারা সবচেয়ে দ্রুত বেরিয়ে পড়ে।"
          },
          {
            "en": "Sa'id ibn Jubayr, in both al-Qurtubi and al-Baghawi, says those quick to repentance and to acts of piety, citing the command to hasten to forgiveness (3:133) and the praise of those who hasten in good things and are foremost in them (23:61). Ibn Kaysan, in al-Baghawi, widens it to all that Allah calls to, and al-Qurazi there says to every good. Ka'b, as al-Baghawi reports, says they are the people of the Qur'an, crowned on the Day of Resurrection. Al-Qurtubi ends his list with it is said: everyone ahead to anything of righteousness.",
            "bn": "কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই সাঈদ ইবন জুবাইর বলেন, যারা তওবায় আর নেক আমলে দ্রুত। দলিল হিসেবে তিনি আনেন মাগফিরাতের দিকে দ্রুত এগোনোর আদেশ (৩:১৩৩), আর তাদের প্রশংসা, যারা কল্যাণের কাজে দ্রুত ছোটে এবং তাতে সবার আগে থাকে (২৩:৬১)। বাগাভীর বর্ণনায় ইবন কাইসান পরিধিটা বাড়িয়ে দেন: আল্লাহ যেদিকেই ডাকেন, সেদিকে যারা আগে। সেখানেই কুরাযী বলেন, সব ধরনের কল্যাণে যারা আগে। বাগাভী কা'ব থেকে বর্ণনা করেন, এরা কুরআনের ধারক, কিয়ামতের দিন যাদের মাথায় মুকুট থাকবে। কুরতুবী তালিকা শেষ করেন 'বলা হয়' দিয়ে: নেক কাজের যেকোনো একটিতে যে আগে, সে-ই এর অন্তর্ভুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Names From Earlier Nations",
          "bn": "আগের উম্মতগুলোর কয়েকটি নাম"
        },
        "p": [
          {
            "en": "Two reports name individual forerunners, and both are attributed to Ibn Abbas. Ibn Kathir cites, through Ibn Abi Hatim, that they are Yusha' ibn Nun, who went ahead to Musa (AS); the believer of the town in Surah Ya-Sin, who went ahead to 'Isa (AS); and Ali ibn Abi Talib, who went ahead to Muhammad ﷺ. Al-Qurtubi, citing al-Mawardi and opening with it is said, gives four: Hizqil, the believer of Pharaoh's family, from the nation of Musa (AS); Habib an-Najjar of Antioch, from the nation of 'Isa (AS); and Abu Bakr and 'Umar from this ummah.",
            "bn": "দুটি বর্ণনায় নির্দিষ্ট কয়েকজন অগ্রবর্তীর নাম এসেছে, আর দুটিই ইবন আব্বাস (রাঃ)-এর নামে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে উল্লেখ করেন: এরা ইউশা ইবন নূন, যিনি মূসা (আঃ)-এর প্রতি সবার আগে ঈমান আনেন। সূরা ইয়াসীনে বর্ণিত জনপদের সেই মুমিন, যিনি ঈসা (আঃ)-এর প্রতি সবার আগে ঈমান আনেন। আর আলী ইবন আবী তালিব (রাঃ), যিনি মুহাম্মাদ ﷺ-এর প্রতি সবার আগে ঈমান আনেন। কুরতুবী মাওয়ার্দীর বরাতে, 'বলা হয়' দিয়ে শুরু করে, চারজনের নাম দেন। মূসা (আঃ)-এর উম্মত থেকে ফেরাউন-পরিবারের মুমিন হিযকীল, ঈসা (আঃ)-এর উম্মত থেকে আন্তাকিয়ার হাবীব নাজ্জার, আর এই উম্মত থেকে আবু বকর ও উমর (রাঃ)।"
          },
          {
            "en": "The two lists differ, and this article keeps both as reported, without choosing between them or weighing their chains. Each names people who were first to believe in a prophet in their own time, which is how the reports themselves describe them. Neither commentator offers his list as the whole meaning; Ibn Kathir, a few lines later, says that all these sayings are sound. Nothing in either report, or in the verse, licenses a claim that any living group or community is, or is not, among the forerunners.",
            "bn": "দুটি তালিকা এক নয়। এ লেখা দুটিকেই বর্ণনা অনুযায়ী রাখছে, কোনোটিকে বেছে না নিয়ে, সনদও না মেপে। প্রতিটি তালিকায় এমন মানুষের নাম আছে, যাঁরা নিজ নিজ সময়ে একজন নবীর প্রতি সবার আগে ঈমান এনেছিলেন। বর্ণনাগুলো নিজেরাই তাঁদের এভাবে পরিচয় দেয়। কোনো তাফসীরকারই নিজের তালিকাকে আয়াতের পুরো অর্থ বলে পেশ করেননি। ইবন কাসীর কয়েক লাইন পরেই বলেন, এসব মতের সবগুলোই সঠিক। কোনো বর্ণনা, কিংবা আয়াতটি নিজে, এমন দাবির সুযোগ দেয় না যে আজকের কোনো দল বা গোষ্ঠী অগ্রবর্তীদের মধ্যে আছে, কিংবা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Commentators Weigh In",
          "bn": "দুই তাফসীরকারের নিজস্ব রায়"
        },
        "p": [
          {
            "en": "At-Tabari states his own reading before he lists anyone else's. The forerunners, he says, are the third pair, those who went ahead to faith in Allah and His Messenger, and they are the first Emigrants, al-muhajirun al-awwalun. He adds that the people of interpretation said something similar. He then reports the differing narrations: Qatadah on every nation, Ibn Sirin on the two qiblas, and 'Uthman ibn Abi Sawda on the mosques and the way of Allah. He gives his own conclusion and the others' side by side, and does not argue against theirs.",
            "bn": "অন্যদের মত আনার আগেই তাবারী নিজের পাঠটা বলে দেন। তাঁর কথায়, অগ্রবর্তীরা হলো তৃতীয় দল, যারা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমানে আগে ছিল। আর এরা হলো প্রথম যুগের মুহাজিররা, আল-মুহাজিরূনাল আওয়ালূন। তিনি যোগ করেন, তাফসীরের আলেমরাও এর কাছাকাছি কথা বলেছেন। তারপর তিনি ভিন্ন ভিন্ন বর্ণনা উল্লেখ করেন। কাতাদা বলেন প্রত্যেক উম্মতের কথা, ইবন সীরীন দুই কিবলার কথা, আর উসমান ইবন আবী সাওদা মসজিদ ও আল্লাহর পথের কথা। নিজের সিদ্ধান্ত আর অন্যদের মত তিনি পাশাপাশি রাখেন, তাঁদের বিরুদ্ধে যুক্তি দেন না।"
          },
          {
            "en": "Ibn Kathir, after listing the views, gives his judgement in a sentence: all these sayings are sound, because what is meant by the forerunners is those who hasten to do good deeds as they were commanded. Ma'arif al-Qur'an reports that conclusion and adds that the opinions do not conflict with one another, since the forerunners are those foremost in faith and righteous deeds in this world, and so foremost in the Hereafter in the reward that fits them. The two positions are reported here as each scholar gave them, without a ranking between them.",
            "bn": "মতগুলো একে একে উল্লেখ করার পর ইবন কাসীর একটিমাত্র বাক্যে রায় দেন: এ সব কথাই সঠিক। কারণ অগ্রবর্তী বলতে বোঝানো হয়েছে তাদের, যারা হুকুম অনুযায়ী নেক কাজে দ্রুত এগিয়ে যায়। মাআরিফুল কুরআন তাঁর এই সিদ্ধান্ত উল্লেখ করে, আর যোগ করে যে মতগুলোর মধ্যে কোনো বিরোধ নেই। কেননা অগ্রবর্তী তারাই, যারা দুনিয়ায় ঈমান ও নেক আমলে সবার আগে ছিল। তাই আখিরাতে তাদের উপযুক্ত প্রতিদানেও তারা সবার আগে। দুই আলেমের অবস্থান এখানে রাখা হলো যাঁর যেমন, দুটির মধ্যে কোনো ক্রম না টেনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Ruling Over Desire",
          "bn": "প্রবৃত্তির উপর জ্ঞানের শাসন"
        },
        "p": [
          {
            "en": "At-Tabari preserves a reading from Ibn Zayd that turns the three groups inward. He found desire, he said, in three thirds. In one person desire overpowers knowledge until knowledge is humbled; that one is of the pair bound for the Fire. In another, if Allah wills good for him, he wakes up and helps knowledge against desire, until Allah makes knowledge prevail, and his deeds are sealed that way. The third, the best of them all, is the one whose desire Allah has shamed by his knowledge, so that desire has no hope of winning or of any share.",
            "bn": "তাবারী ইবন যায়দের একটি পাঠ সংরক্ষণ করেছেন, যা তিন দলকে মানুষের ভেতরের দিকে ফিরিয়ে দেয়। তিনি বলেন, প্রবৃত্তিকে আমি তিনটি ভাগে পেয়েছি। একজনের ভেতরে প্রবৃত্তি জ্ঞানকে দাবিয়ে রাখে, জ্ঞান সেখানে লাঞ্ছিত। সে জাহান্নামের দলের লোক। আরেকজনের ব্যাপারে আল্লাহ কল্যাণ চাইলে সে জেগে ওঠে, প্রবৃত্তির বিরুদ্ধে জ্ঞানের সহায় হয়। শেষে আল্লাহ জ্ঞানকেই জয়ী করেন, আর তার আমলের সমাপ্তি হয় সেভাবেই। তৃতীয়জন সবার সেরা। তার জ্ঞান দিয়ে আল্লাহ তার প্রবৃত্তিকে এমন হেয় করে দিয়েছেন যে প্রবৃত্তি জেতার কিংবা কোনো ভাগ পাওয়ার আশাই করে না।"
          },
          {
            "en": "Ibn Zayd then maps them onto the surah: two pairs in Paradise and one in the Fire, the forerunner being the one in whom knowledge overcomes desire. Al-Qurtubi gives a similar threefold picture from Shumait ibn al-'Ajlan. One man starts out in good in his youth and keeps to it until he leaves the world: he is the forerunner brought near. Another spends his early life in sins and long heedlessness, then returns in repentance and dies on it: he is of the companions of the right. A third starts in sins and never leaves them: he is of the companions of the left.",
            "bn": "এরপর ইবন যায়দ এদের সূরার সঙ্গে মিলিয়ে দেন। দুই দল জান্নাতে, এক দল জাহান্নামে। আর অগ্রবর্তী সে-ই, যার ভেতরে জ্ঞান প্রবৃত্তির উপর বিজয়ী। কুরতুবী শুমাইত ইবন আজলান থেকে তিন রকম মানুষের প্রায় একই রকম ছবি আনেন। একজন কৈশোর থেকেই ভালো কাজ শুরু করে, দুনিয়া ছাড়া পর্যন্ত তাতে লেগে থাকে। সে-ই নৈকট্যপ্রাপ্ত অগ্রবর্তী। আরেকজন জীবনের শুরুটা কাটায় গুনাহে আর দীর্ঘ গাফলতিতে, তারপর তওবা করে ফেরে, আর সে অবস্থাতেই তার মৃত্যু হয়। সে ডান দিকের দলের। তৃতীয়জন গুনাহ দিয়ে শুরু করে, আর কখনো তা ছাড়ে না। সে বাম দিকের দলের।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Out, and What Follows",
          "bn": "যা বাদ রইল, যা সামনে আসছে"
        },
        "p": [
          {
            "en": "Ibn Kathir and Ma'arif al-Qur'an cite a report from the Musnad of Imam Ahmad, through 'A'ishah, about who are the forerunners on the Day of Resurrection, and al-Qurtubi mentions a similar wording through al-Mahdawi. This article could not confirm that report on a consulted hadith page with its collector's grading, so its wording is not quoted here. Ibn Kathir also cites a saying of 'Abdullah ibn 'Amr about the angels, and at-Tabari a narration through al-Hasan; neither is used. No sound hadith attached to this verse has been confirmed for this article.",
            "bn": "ইবন কাসীর ও মাআরিফুল কুরআন ইমাম আহমাদের মুসনাদ থেকে আয়েশা (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন, কিয়ামতের দিন অগ্রবর্তী কারা, সে বিষয়ে। কুরতুবীও মাহদাভীর বরাতে কাছাকাছি শব্দে তা উল্লেখ করেন। হাদিসের কোনো পাতায়, সংকলকের দেওয়া মানসহ, বর্ণনাটি এ লেখার জন্য যাচাই করা যায়নি। তাই এর ভাষ্য এখানে উদ্ধৃত হলো না। ইবন কাসীর ফেরেশতাদের নিয়ে আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি উক্তিও আনেন, আর তাবারী আনেন হাসানের সূত্রে একটি বর্ণনা। এর কোনোটিই ব্যবহার করা হয়নি। এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদিস এ লেখার জন্য নিশ্চিত করা যায়নি।"
          },
          {
            "en": "The verse also opens onto what comes next. The following verse names the forerunners al-muqarrabun, those brought near (56:11), in the Gardens of Bliss (56:12), and the surah then speaks of a large company of the earlier peoples and a few of the later ones (56:13 and 56:14). Those verses carry their own discussions, and this article leaves them to their place. Here the verse names the third group, and the commentators' answers to who they are run from the Prophets and named believers to anyone who hastens to good.",
            "bn": "আয়াতটি সামনের আলোচনার দরজাও খুলে দেয়। পরের আয়াত অগ্রবর্তীদের নাম দেয় আল-মুকাররাবূন, নৈকট্যপ্রাপ্ত (৫৬:১১), যারা থাকবে নিয়ামতে ভরা জান্নাতে (৫৬:১২)। তারপর সূরা বলে, এদের বড় একটি দল আগের লোকদের মধ্য থেকে, আর অল্প কয়েকজন পরের লোকদের মধ্য থেকে (৫৬:১৩ ও ৫৬:১৪)। ওই আয়াতগুলোর নিজস্ব আলোচনা আছে, এ লেখা সেগুলো তাদের জায়গাতেই রেখে দিচ্ছে। এখানে আয়াতটি তৃতীয় দলের নাম ঘোষণা করে। আর এরা কারা, সে প্রশ্নে তাফসীরকারদের জবাব নবীগণ ও নির্দিষ্ট কয়েকজন মুমিন থেকে শুরু করে পৌঁছে যায় কল্যাণের দিকে দ্রুত ছুটে চলা যেকোনো মানুষ পর্যন্ত।"
          }
        ]
      }
    ]
  },
  "56:11": {
    "sections": [
      {
        "h": {
          "en": "Two Words After the Race",
          "bn": "দৌড়ের পর দুটি শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah has sorted people into three kinds (56:7), named the companions of the right and the companions of the left (56:8 and 56:9), and closed the list with the forerunners, the word said twice (56:10). The next verse is two Arabic words, ula'ika al-muqarrabun: those are the ones brought near. A third verse then names the place, fi jannati n-na'im, in the Gardens of Bliss (56:12). Read together, 56:11 and 56:12 are the first thing the surah says about what the forerunners receive.",
            "bn": "সূরা আল-ওয়াকিয়া মানুষকে তিনটি দলে ভাগ করেছে (৫৬:৭)। ডান দিকের দল আর বাম দিকের দলের নাম এসেছে (৫৬:৮ ও ৫৬:৯), আর তালিকা শেষ হয়েছে অগ্রবর্তীদের দিয়ে, শব্দটা দুবার বলে (৫৬:১০)। এর পরের আয়াত (৫৬:১১) মাত্র দুটি আরবি শব্দ: উলাইকাল মুকাররাবূন, তারাই নৈকট্যপ্রাপ্ত। তার পরের আয়াত জায়গাটার নাম বলে দেয়: ফী জান্নাতিন নাঈম, নিয়ামতে ভরা জান্নাতে (৫৬:১২)। দুটো আয়াত একসঙ্গে পড়লে বোঝা যায়, অগ্রবর্তীরা কী পাবে, সে বিষয়ে সূরাটির প্রথম কথা এখানেই।"
          },
          {
            "en": "The sentence in 56:11 has no verb and no marker of time. A pointing word and a description stand side by side, and the Arabic leaves it there. English translations supply an 'are' because English needs one, and many add a bracket, near [to Allah], because the Arabic does not say near to whom. That bracket is the commentators' contribution, and the sections below show who supplies it and in what words.",
            "bn": "৫৬:১১ আয়াতের বাক্যে কোনো ক্রিয়া নেই, কালের কোনো চিহ্নও নেই। একটি নির্দেশক শব্দ আর একটি বিশেষণ পাশাপাশি বসেছে, আরবি এর বেশি কিছু বলেনি। ইংরেজিতে ক্রিয়া ছাড়া বাক্য চলে না, তাই অনুবাদে একটা ক্রিয়া জুড়তে হয়। অনেক অনুবাদ বন্ধনীতে লেখে (আল্লাহর) নৈকট্যপ্রাপ্ত, কারণ কার নৈকট্য, আরবিতে তা বলা নেই। বন্ধনীর কথাটুকু এসেছে তাফসীরকারদের কাছ থেকে। কে কোন ভাষায় তা বলেছেন, নিচের অংশগুলোতে সেটাই দেখানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought, Not Arriving",
          "bn": "নিজে আসা নয়, আনা হয়েছে"
        },
        "p": [
          {
            "en": "Al-muqarrabun is a passive participle. It comes from the root q-r-b, nearness, through the verb qarraba, to bring someone near. The form describes people to whom something has been done, so the word does not say that they came near; it says that they were brought near. The participle itself leaves the bringer unnamed, and the reader has to look for him in the context and the commentary.",
            "bn": "আল-মুকাররাবূন শব্দটি কর্মবাচ্য বিশেষণ। এর ধাতু ক-র-ব, যার মূল অর্থ নৈকট্য। শব্দটা এসেছে কাররাবা ক্রিয়া থেকে, মানে কাউকে কাছে টেনে আনা। এমন শব্দ বোঝায় সেই লোকদের, যাদের উপর কাজটা করা হয়েছে। তাই শব্দটা বলছে না যে তারা নিজেরা কাছে এসেছে। বলছে, তাদের কাছে আনা হয়েছে। কে আনলেন, শব্দের ভেতরে তাঁর নাম নেই। পাঠককে তা খুঁজতে হয় প্রসঙ্গে আর তাফসীরে।"
          },
          {
            "en": "The commentators fill that gap in a few words each. Al-Baghawi glosses the phrase with two words, min Allah: near to Allah. The Muyassar, in one sentence covering 56:10 to 56:12, calls them al-muqarrabun 'inda Allah, near in Allah's sight, and continues that their Lord admits them into the Gardens of Bliss. In both, the nearness is to Him and He is its giver. The forerunners did the racing in 56:10; the bringing near is described as something done for them.",
            "bn": "তাফসীরকারেরা অল্প কথায় এ ফাঁকটুকু পূরণ করেন। বাগাভী দুই শব্দে ব্যাখ্যা দেন: মিনাল্লাহ, আল্লাহর নিকটবর্তী। মুয়াসসার ৫৬:১০ থেকে ৫৬:১২ পর্যন্ত একটি বাক্যে ব্যাখ্যা করে। সেখানে তাদের বলা হয়েছে আল-মুকাররাবূনা ইনদাল্লাহ, আল্লাহর কাছে নৈকট্যপ্রাপ্ত। তারপর বলা হয়েছে, তাদের রব তাদের নিয়ামতে ভরা জান্নাতে প্রবেশ করাবেন। দুই ব্যাখ্যাতেই নৈকট্য আল্লাহর, আর যিনি তা দান করেন তিনিও আল্লাহ। ৫৬:১০ আয়াতে দৌড়টা ছিল অগ্রবর্তীদের নিজেদের। কাছে টেনে নেওয়ার কাজটা তাদের জন্য করা হয়েছে।"
          },
          {
            "en": "The surah does not set the gift against the effort. A few verses on, after the couches, cups and companions of the Garden, it says all this comes jaza'an bima kanu ya'malun, as a reward for what they used to do (56:24). So the text holds both together: those who were ahead in deed are brought near, and the bringing near is still their Lord's act. Neither half cancels the other, and the verse does not ask the reader to choose between them.",
            "bn": "সূরাটি দানকে চেষ্টার বিপরীতে দাঁড় করায় না। কয়েক আয়াত পরে, জান্নাতের আসন, পানপাত্র আর সঙ্গীদের কথা বলার পর, সূরা বলে: জাযাআম বিমা কানূ ইয়ামালূন, তারা যা করত তার প্রতিদানস্বরূপ (৫৬:২৪)। তাই আয়াতগুলো দুটো কথাই একসঙ্গে ধরে রাখে। আমলে যারা এগিয়ে ছিল, তাদের কাছে টেনে নেওয়া হয়। আবার কাছে টেনে নেওয়ার কাজটা তাদের রবেরই। একটা কথা অন্যটাকে বাতিল করে না। পাঠককেও দুটোর মধ্যে একটা বেছে নিতে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Station Above Theirs",
          "bn": "যার উপরে আর কোনো মর্যাদা নেই"
        },
        "p": [
          {
            "en": "As-Sa'di's entry for 56:11 in the quran.com edition gives only the verse text. His comment on it is filed under 56:12, which completes the same sentence, and there he reads the two verses as one. Those of whom this is the description, he says, are al-muqarrabun 'inda Allah, the ones brought near with Allah, in the Gardens of Bliss, in the highest of 'Illiyyin, in the lofty stations above which there is no station. His gloss adds height to nearness.",
            "bn": "কুরআন ডটকমের সংস্করণে ৫৬:১১ আয়াতের ঘরে সাদীর তাফসীরে শুধু আয়াতের পাঠটুকু আছে। তাঁর ব্যাখ্যা রাখা আছে ৫৬:১২ আয়াতের ঘরে, যে আয়াত একই বাক্যকে সম্পূর্ণ করে। সেখানে তিনি দুই আয়াতকে একসঙ্গে পড়েন। তিনি বলেন, যাদের এই বর্ণনা, তারাই আল্লাহর কাছে নৈকট্যপ্রাপ্ত। তারা থাকবে নিয়ামতে ভরা জান্নাতে, ইল্লিয়্যীনের সর্বোচ্চ স্তরে, এমন উঁচু মর্যাদায় যার উপরে আর কোনো মর্যাদা নেই। তাঁর ব্যাখ্যায় নৈকট্যের সঙ্গে যুক্ত হয়েছে উচ্চতাও।"
          },
          {
            "en": "The Muyassar speaks in the same register of rank. Its sentence on these verses makes the forerunners to good deeds in this world the forerunners to the darajat, the degrees or ranks, in the Hereafter, and then names them as the near ones whom their Lord admits to the Gardens. The article on 56:10 sets out that matching; here, both commentaries place the near at the top of an order, not merely inside the Garden.",
            "bn": "মুয়াসসারের ভাষাতেও মর্যাদার স্তরের কথা আছে। এ আয়াতগুলো নিয়ে তার বাক্যে বলা হয়েছে, দুনিয়ায় যারা ভালো কাজে আগে ছিল, আখিরাতে তারাই দারাজাত, অর্থাৎ উঁচু স্তরগুলোর দিকে আগে থাকবে। তারপর তাদের বলা হয়েছে নৈকট্যপ্রাপ্ত, যাদের রব তাদের জান্নাতে প্রবেশ করাবেন। এই মিলের কথা ৫৬:১০ আয়াতের প্রবন্ধে বিস্তারিত আছে। এখানে লক্ষ করার বিষয় হলো, দুই তাফসীরই নৈকট্যপ্রাপ্তদের রেখেছে একটা ক্রমের একেবারে উপরে, শুধু জান্নাতের ভেতরে নয়।"
          },
          {
            "en": "The surah's own layout agrees. The reward of the forerunners runs from 56:12 to 56:26, and only then does it turn to the companions of the right, repeating its question of wonder about them (56:27). The near are described first and at length, and the people of the right follow. The verse does not say how far apart the two stand. It gives the near their name and moves straight on to their Garden.",
            "bn": "সূরার নিজের বিন্যাসও একই কথা বলে। অগ্রবর্তীদের প্রতিদানের বর্ণনা চলে ৫৬:১২ থেকে ৫৬:২৬ পর্যন্ত। তারপরই সূরা ফেরে ডান দিকের দলের দিকে, আর তাদের নিয়ে বিস্ময়ের সেই প্রশ্নটা আবার করে (৫৬:২৭)। নৈকট্যপ্রাপ্তদের কথা আগে আসে, বিস্তারিতভাবে। ডান দিকের দল আসে তার পরে। দুই দলের মধ্যে ব্যবধান কতটা, আয়াতটি তা বলে না। শুধু নৈকট্যপ্রাপ্তদের নাম দিয়ে সোজা চলে যায় তাদের জান্নাতের বর্ণনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those, Meaning the Racers",
          "bn": "তারাই, অর্থাৎ যারা দৌড়েছিল"
        },
        "p": [
          {
            "en": "The pointing word ula'ika, those, looks back. Al-Qurtubi comments on the phrase with two words placed after it, min sifatihim: those are the ones brought near, of their description. As-Sa'di opens the same way, those of whom this is the description. Both treat the verse as a further description of the forerunners just named, not as a new group. The near of 56:11 are the racers of 56:10, now given a second name that says what became of them.",
            "bn": "উলাইকা, তারাই, এই নির্দেশক শব্দটা পেছনের দিকে ইঙ্গিত করে। কুরতুবী বাক্যাংশটির পরে শুধু দুটি শব্দ জোড়েন: মিন সিফাতিহিম। অর্থাৎ নৈকট্যপ্রাপ্ত হওয়া তাদের বৈশিষ্ট্যেরই অংশ। সাদীও একইভাবে শুরু করেন: যাদের এই বর্ণনা। দুজনেই আয়াতটিকে নতুন কোনো দল হিসেবে দেখেননি। দেখেছেন সদ্য উল্লেখ করা অগ্রবর্তীদেরই আরেকটা বর্ণনা হিসেবে। ৫৬:১১ আয়াতের নৈকট্যপ্রাপ্তরা ৫৬:১০ আয়াতের সেই দৌড়বিদরাই। এখন তাদের দ্বিতীয় একটা নাম দেওয়া হলো, যে নাম বলে দেয় শেষে তাদের কী হলো।"
          },
          {
            "en": "Ibn Kathir makes the link explicit. After arguing that the reward is of the same kind as the deed, he writes wa li-hadha qala ta'ala, and for this reason the Exalted said, and quotes 56:11 and 56:12. His argument itself, built on the commands to hasten and to race towards forgiveness (3:133 and 57:21), is set out in the article on 56:10 and is not repeated here. His edition labels the second command al-Hadid 22; in the mushaf it is 57:21, and that is the number given here.",
            "bn": "ইবন কাসীর সংযোগটা সরাসরি বলে দেন। প্রতিদান আমলের ধরন অনুযায়ীই হয়, এই যুক্তি দেওয়ার পর তিনি লেখেন: ওয়া লিহাযা কালা তাআলা, এ কারণেই মহান আল্লাহ বলেছেন। তারপর তিনি ৫৬:১১ ও ৫৬:১২ আয়াত উদ্ধৃত করেন। তাঁর যুক্তির ভিত্তি মাগফিরাতের দিকে দ্রুত এগোনো আর প্রতিযোগিতা করার দুটি নির্দেশ (৩:১৩৩ ও ৫৭:২১)। সেই যুক্তি ৫৬:১০ আয়াতের প্রবন্ধে বিস্তারিত আছে, এখানে আর বলা হলো না। তাঁর সংস্করণে দ্বিতীয় নির্দেশটিকে সূরা হাদীদের ২২ নম্বর আয়াত বলা হয়েছে। মুসহাফে আয়াতটি ৫৭:২১, এখানে সেই নম্বরই দেওয়া হলো।"
          },
          {
            "en": "Read this way, the verse quietly closes a loop. The forerunners were named only by what they did: they went ahead. Now they are named by what was done for them: they were brought near. The first name is about the road and the second about its end. The commentators consulted here do not add a condition or a qualification between the two; for them, the description of the racers and the name of the near belong to the same people.",
            "bn": "এভাবে পড়লে আয়াতটি নিঃশব্দে একটা বৃত্ত পূর্ণ করে। অগ্রবর্তীদের প্রথম নাম এসেছিল তাদের কাজ থেকে: তারা আগে গিয়েছিল। এবার নাম আসছে তাদের জন্য যা করা হলো তা থেকে: তাদের কাছে টেনে নেওয়া হয়েছে। প্রথম নামটা পথের কথা বলে, দ্বিতীয়টা পথের শেষের কথা। এখানে যাদের তাফসীর দেখা হয়েছে, তাঁরা দুই নামের মাঝে কোনো শর্ত বা বাড়তি কথা জোড়েননি। তাঁদের কাছে দৌড়বিদদের বর্ণনা আর নৈকট্যপ্রাপ্তদের নাম একই মানুষদের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Known From Below",
          "bn": "নিচ থেকে চেনা আলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds one more line, and he introduces it with wa-qila, and it is said. When a man of the forerunners who are brought near leaves his dwelling in the Garden, it is said, he has a light by which those below him recognise him. Al-Qurtubi gives no name for whoever said it and no chain of narration, and he neither endorses nor rejects it. The line is his entire comment on the verse beyond the gloss of their description.",
            "bn": "কুরতুবী আরও একটা কথা যোগ করেন, শুরু করেন ওয়া কীলা দিয়ে, অর্থাৎ বলা হয়। বলা হয়, অগ্রবর্তী নৈকট্যপ্রাপ্তদের কেউ যখন জান্নাতে নিজের ঘর থেকে বের হয়, তখন তার সঙ্গে থাকে এক আলো। তার নিচের স্তরের লোকেরা সেই আলো দেখে তাকে চিনে নেয়। কথাটা কে বলেছেন, কুরতুবী তা জানাননি, কোনো সনদও দেননি। তিনি কথাটাকে সমর্থনও করেননি, নাকচও করেননি। তাদের বৈশিষ্ট্যের ব্যাখ্যার বাইরে এ আয়াতে তাঁর মন্তব্য বলতে এইটুকুই।"
          },
          {
            "en": "A saying of that kind is reported here as al-Qurtubi gives it: an unattributed 'it is said', not a description from the Qur'an and not a narration confirmed from the Prophet ﷺ. It pictures what as-Sa'di's gloss implies, that the Garden has levels and that those below can see those above. The verse itself states neither light nor recognition. It states only that the forerunners are brought near, and any picture of how that nearness looks remains with the one who drew it.",
            "bn": "এ ধরনের কথা এখানে ঠিক সেভাবেই উল্লেখ করা হলো, যেভাবে কুরতুবী দিয়েছেন: নামহীন একটা 'বলা হয়'। এটা কুরআনের বর্ণনা নয়, নবী ﷺ থেকে প্রমাণিত কোনো বর্ণনাও নয়। সাদীর ব্যাখ্যায় যা ইঙ্গিতে আছে, কথাটা তারই একটা ছবি আঁকে। জান্নাতে স্তর আছে, আর নিচের স্তরের লোকেরা উপরের স্তরের লোকদের দেখতে পায়। আয়াতটি আলোর কথাও বলে না, চিনে নেওয়ার কথাও না। শুধু বলে, অগ্রবর্তীদের কাছে টেনে নেওয়া হয়েছে। সেই নৈকট্য দেখতে কেমন, তার যে ছবিই আঁকা হোক, দায় তার, যে এঁকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Verses of Nearness",
          "bn": "নৈকট্যের আট আয়াত"
        },
        "p": [
          {
            "en": "The plural al-muqarrabun, or al-muqarrabin in the other case, appears in eight verses of the Qur'an, and each throws light on this one. The angels are al-mala'ikatu l-muqarrabun, the angels brought near, who would never disdain to be servants of Allah (4:172). 'Isa (AS) is announced to Maryam as one of al-muqarrabin, distinguished in this world and the Hereafter (3:45). In Surah al-Mutaffifin the near witness the record of the righteous (83:21) and drink from a spring kept for them (83:28).",
            "bn": "বহুবচন আল-মুকাররাবূন, বা অন্য কারকে আল-মুকাররাবীন, কুরআনের আটটি আয়াতে এসেছে। প্রতিটি আয়াত এ আয়াতের উপর কিছু না কিছু আলো ফেলে। ফেরেশতারা আল-মালাইকাতুল মুকাররাবূন, নৈকট্যপ্রাপ্ত ফেরেশতা। আল্লাহর বান্দা হতে তারা কখনো লজ্জা বোধ করে না (৪:১৭২)। মারইয়ামকে ঈসা (আঃ)-এর সুসংবাদ দেওয়া হয় এই বলে যে তিনি দুনিয়া ও আখিরাতে সম্মানিত, আর নৈকট্যপ্রাপ্তদের একজন (৩:৪৫)। সূরা আল-মুতাফফিফীনে নৈকট্যপ্রাপ্তরা নেককারদের আমলনামা প্রত্যক্ষ করে (৮৩:২১)। আর তারা পান করে তাদের জন্য রাখা এক ঝরনা থেকে (৮৩:২৮)।"
          },
          {
            "en": "Two of the eight use the word in a very different mouth. When Pharaoh's magicians ask for a wage if they defeat Musa (AS), Pharaoh answers yes, and you will be among al-muqarrabin, the ones near to me (7:114, and again in 26:42). It is the same word, offered by a king as payment for serving him. The magicians, once they saw the truth, fell down in prostration and declared their faith in the Lord of the worlds (7:120 and 7:121), leaving that offer behind.",
            "bn": "আটটির মধ্যে দুটি আয়াতে শব্দটা এসেছে একেবারে ভিন্ন মুখে। ফিরআউনের জাদুকরেরা মূসা (আঃ)-কে হারাতে পারলে পারিশ্রমিক চেয়েছিল। ফিরআউন বলেছিল, হ্যাঁ, আর তোমরা আমার নৈকট্যপ্রাপ্তদের মধ্যে থাকবে (৭:১১৪, আবার ২৬:৪২)। শব্দ একই, কিন্তু এখানে এক রাজা তা দিচ্ছে নিজের সেবার মজুরি হিসেবে। সত্য দেখার পর সেই জাদুকরেরাই সিজদায় লুটিয়ে পড়ে। তারা ঘোষণা দেয়, জগৎসমূহের রবের উপর তারা ঈমান এনেছে (৭:১২০ ও ৭:১২১)। ফিরআউনের সেই প্রস্তাব পেছনে পড়ে থাকে।"
          },
          {
            "en": "The last of the eight is in this surah. At its close, al-Waqi'ah returns to the three kinds at the moment of death: if he was of the near, then for him is rawh and rayhan, rest and bounty, and a Garden of Bliss (56:88 and 56:89). The phrase jannatu na'im there echoes jannati n-na'im in 56:12. What 56:11 names in the scene of the Occurrence, the end of the surah also places at a person's last breath.",
            "bn": "আটটির শেষটি এই সূরাতেই। সমাপ্তিতে সূরা আল-ওয়াকিয়া মৃত্যুর মুহূর্তে আবার সেই তিনটি দলের কথা তোলে। যদি সে নৈকট্যপ্রাপ্তদের একজন হয়, তবে তার জন্য আছে রাওহ ও রাইহান, আরাম ও উত্তম রিজিক, আর নিয়ামতে ভরা জান্নাত (৫৬:৮৮ ও ৫৬:৮৯)। সেখানকার জান্নাতু নাঈম কথাটা ৫৬:১২ আয়াতের জান্নাতিন নাঈমের প্রতিধ্বনি। মহাঘটনার দৃশ্যে ৫৬:১১ আয়াত যে নাম দেয়, সূরার শেষ অংশ সেই নামকে নিয়ে আসে মানুষের শেষ নিঃশ্বাসের মুহূর্তেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Reports Around the Near",
          "bn": "নৈকট্যপ্রাপ্তদের ঘিরে তিন বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir places three reports around these verses, and none is used for meaning here. One, through 'A'ishah, concerns who will be first to the shade on the Day of Resurrection; he relays it only from Ahmad's Musnad, through Ibn Lahi'ah, with no grading. Another, through Mu'adh ibn Jabal, also from Ahmad alone, concerns the people of the right and the left, which belong to 56:8 and 56:9. Neither was confirmed on a hadith page with its collector's grading, so neither is quoted.",
            "bn": "এ আয়াতগুলোর আশপাশে ইবন কাসীর তিনটি বর্ণনা এনেছেন। অর্থ বোঝাতে এখানে তার কোনোটিই ব্যবহার করা হয়নি। একটি আয়েশা (রাঃ)-এর সূত্রে, কিয়ামতের দিন ছায়ার দিকে কারা আগে যাবে সে বিষয়ে। তিনি এটি এনেছেন শুধু আহমাদের মুসনাদ থেকে, ইবন লাহীআর সূত্রে, কোনো মান উল্লেখ ছাড়া। আরেকটি মুআয ইবন জাবাল (রাঃ)-এর সূত্রে, এটিও শুধু আহমাদ থেকে। এর বিষয় ডান দিকের আর বাম দিকের দল, যাদের কথা ৫৬:৮ ও ৫৬:৯ আয়াতে। কোনোটিই সংকলকের মানসহ কোনো হাদীসের পাতায় যাচাই করা যায়নি, তাই কোনোটির ভাষা উদ্ধৃত হলো না।"
          },
          {
            "en": "The third is a saying of the Companion 'Abdullah ibn 'Amr about the angels and the children of Adam, after which he recited 56:10 to 56:12. Ibn Kathir relays it through Ibn Abi Hatim and notes that ad-Darimi also recorded it in a book of his. It is a Companion's statement, relayed without a grading, and its wording is not given or built on here. No tafsir consulted for this verse attaches a sound hadith to it, and this article does not supply one.",
            "bn": "তৃতীয়টি সাহাবী আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি কথা, ফেরেশতা আর আদমসন্তানদের নিয়ে। কথাটা বলার পর তিনি ৫৬:১০ থেকে ৫৬:১২ আয়াত তিলাওয়াত করেন। ইবন কাসীর এটি এনেছেন ইবন আবী হাতিমের সূত্রে, আর জানিয়েছেন যে দারিমীও তাঁর এক কিতাবে এটি লিপিবদ্ধ করেছেন। এটা একজন সাহাবীর বক্তব্য, কোনো মান উল্লেখ ছাড়াই বর্ণিত। তাই এর ভাষা এখানে দেওয়া হলো না, এর উপর কিছু দাঁড় করানোও হলো না। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। এ প্রবন্ধও নিজে থেকে কোনো হাদীস জুড়ে দিচ্ছে না।"
          },
          {
            "en": "A general narration on drawing near, not attached to this verse by any commentator, is in Sahih al-Bukhari (6502), from Abu Hurairah, in which the Prophet ﷺ reports Allah's words. Part of it reads: \"And the most beloved things with which My slave comes nearer to Me, is what I have enjoined upon him; and My slave keeps on coming closer to Me through performing Nawafil (praying or doing extra deeds besides what is obligatory) till I love him.\" The narration continues beyond this. It uses the same root, q-r-b, and puts the obligations first.",
            "bn": "নৈকট্য নিয়ে একটা সাধারণ বর্ণনা আছে সহীহ বুখারীতে (৬৫০২), আবু হুরায়রা (রাঃ)-এর সূত্রে। কোনো তাফসীরকার একে এ আয়াতের সঙ্গে যুক্ত করেননি। সেখানে নবী ﷺ আল্লাহর বাণী বর্ণনা করেছেন। তার একাংশ এরকম: \"আমি বান্দার উপর যা ফরজ করেছি, তার চেয়ে প্রিয় কোনো কিছু দিয়ে সে আমার নৈকট্য লাভ করে না। আর আমার বান্দা নফল আমলের মাধ্যমে আমার নৈকট্য লাভ করতেই থাকে, শেষে আমি তাকে ভালোবাসি।\" (আমাদের অনুবাদ)। বর্ণনাটি এর পরেও চলেছে। এতেও এসেছে একই ধাতু ক-র-ব, আর ফরজকে রাখা হয়েছে সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Without a Roll Call",
          "bn": "নাম আছে, নামের তালিকা নেই"
        },
        "p": [
          {
            "en": "The verse names a group, not individuals. Who the forerunners are, the Prophets, the first believers of each prophet, those who prayed towards both qiblas, those first to the mosque, is a long list of answers that belongs to 56:10 and is discussed there. Here the verse only says what becomes of them. It gives no one the right to declare that any living person or community is among the near, or outside them; that verdict is the one the verse leaves entirely with the One who brings near.",
            "bn": "আয়াতটি একটা দলের নাম দেয়, আলাদা কোনো মানুষের নয়। অগ্রবর্তী কারা, এ নিয়ে অনেক উত্তর আছে। কেউ বলেছেন নবীগণ, কেউ প্রত্যেক নবীর প্রথম ঈমানদার, কেউ যারা দুই কিবলার দিকে নামাজ পড়েছে, কেউ যারা সবার আগে মসজিদে যায়। এ তালিকার জায়গা ৫৬:১০ আয়াত, সেখানেই তার আলোচনা। এ আয়াত শুধু বলে, শেষে তাদের কী হয়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায় নৈকট্যপ্রাপ্তদের দলে আছে কি নেই, এমন ঘোষণা দেওয়ার অধিকার আয়াতটি কাউকে দেয় না। সে রায় পুরোপুরি তাঁর হাতে, যিনি কাছে টেনে নেন।"
          },
          {
            "en": "The surah does go on to say something about their number. Its next verse begins thullatun mina l-awwalin, a large company of the earlier peoples (56:13), and the one after speaks of a few of the later peoples (56:14). Those verses carry their own discussion, and this article leaves them to it. What 56:11 settles is smaller and firmer: whoever the forerunners turn out to be, the name waiting for them is al-muqarrabun.",
            "bn": "তাদের সংখ্যা নিয়েও সূরা পরে কিছু বলে। পরের আয়াত শুরু হয় সুল্লাতুম মিনাল আওয়ালীন দিয়ে, পূর্ববর্তীদের মধ্য থেকে বহু সংখ্যক (৫৬:১৩)। তার পরের আয়াতে আছে পরবর্তীদের মধ্য থেকে অল্প সংখ্যকের কথা (৫৬:১৪)। ওই আয়াতগুলোর আলোচনা তাদের নিজেদের জায়গায়, এ প্রবন্ধ সেখানে যাচ্ছে না। ৫৬:১১ আয়াত যা নিশ্চিত করে, তা ছোট কিন্তু দৃঢ়। অগ্রবর্তী যারাই হোক, তাদের জন্য অপেক্ষা করছে একটাই নাম: আল-মুকাররাবূন।"
          },
          {
            "en": "That leaves the reader where the command in 57:21 leaves him, with a race that is still open. The near are described not by lineage or by any claim made about them, but as those who went ahead and were brought near. The first part is within a person's reach today; the second is in the hands of their Lord. The verse asks for the first and leaves the second to His giving.",
            "bn": "এতে পাঠক সেখানেই দাঁড়ান, যেখানে ৫৭:২১ আয়াতের নির্দেশ তাকে দাঁড় করায়: প্রতিযোগিতা এখনো চলছে। নৈকট্যপ্রাপ্তদের পরিচয় বংশ বা তাদের নিয়ে করা কোনো দাবি দিয়ে নয়। তাদের পরিচয়, তারা এগিয়ে গিয়েছিল আর তাদের কাছে টেনে নেওয়া হয়েছে। প্রথম অংশ আজই মানুষের নাগালে। দ্বিতীয় অংশ তার রবের হাতে। আয়াতটি প্রথমটা চায়, আর দ্বিতীয়টার ভার রাখে তাঁরই দানের উপর।"
          }
        ]
      }
    ]
  },
  "56:13": {
    "sections": [
      {
        "h": {
          "en": "Who Fills the Front Rank",
          "bn": "সামনের সারিতে কারা"
        },
        "p": [
          {
            "en": "The forerunners have been named and called the ones brought near, in the Gardens of Bliss (56:10 to 56:12). Now the surah turns from where they will be to who they will be. Thullatun mina l-awwalin: a company from the first. The verse is three Arabic words, and it cannot be read alone, because the next one completes it: wa qalilun mina l-akhirin, and a few from the later. Together they say that this highest group is drawn unevenly from two sources.",
            "bn": "অগ্রবর্তীদের নাম নেওয়া হয়েছে, তাদের বলা হয়েছে নৈকট্যপ্রাপ্ত, আর জানানো হয়েছে তারা থাকবে নি‘মাতে ভরা জান্নাতে (৫৬:১০ থেকে ৫৬:১২)। এবার সূরা বলছে তারা কারা হবে। সুল্লাতুম মিনাল আওয়ালীন: পূর্ববর্তীদের মধ্য থেকে একটি দল। আরবিতে মাত্র তিনটি শব্দ, তবে আয়াতটিকে একা পড়া যায় না। পরের আয়াত এসে কথাটা পূর্ণ করে: ওয়া কালীলুম মিনাল আখিরীন, আর পরবর্তীদের মধ্য থেকে অল্প কজন। দুই আয়াত মিলে জানায়, সবচেয়ে উঁচু এই দলটি দুই উৎস থেকে আসবে, তবে সমান হারে নয়।"
          },
          {
            "en": "The surah uses the same pair of words again. Describing the people of the right, it says a company from the first and a company from the later (56:39 and 56:40), with no few in it. Ma'arif al-Qur'an points to that contrast: among the forerunners the earlier supply many and the later few, while among the people of the right both supply a company. Who the first and the later are is where the commentators part ways.",
            "bn": "একই শব্দজোড়া সূরায় আবার আসবে। ডান দিকের দলের বর্ণনায় বলা হয়েছে, পূর্ববর্তীদের মধ্য থেকে একটি দল আর পরবর্তীদের মধ্য থেকেও একটি দল (৫৬:৩৯ ও ৫৬:৪০)। সেখানে অল্প কথাটি নেই। মাআরিফুল কুরআন এই পার্থক্যের দিকে দৃষ্টি আকর্ষণ করে। অগ্রবর্তীদের মধ্যে পূর্ববর্তীরা অনেক, পরবর্তীরা অল্প। ডান দিকের দলে দুই পক্ষই একেকটি বড় দল। পূর্ববর্তী কারা আর পরবর্তী কারা, এখানেই তাফসীরকারদের পথ আলাদা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Company Without a Count",
          "bn": "সংখ্যা বাঁধা নেই যে দলের"
        },
        "p": [
          {
            "en": "Thulla is a word for a group. Ibn Kathir glosses it simply as jama'a, a band of people. Al-Baghawi adds a precision: a band whose number is not fixed, ghayr mahsurat al-'adad. Ma'arif al-Qur'an gives the basic sense as a party or company, and reports az-Zamakhshari as saying that it means a throng, a large number of people. As-Sa'di and al-Muyassar both make the size plain, glossing it as a band of many.",
            "bn": "সুল্লা মানে একটি দল। ইবন কাসীর সংক্ষেপে এর অর্থ বলেন জামা‘আ, মানুষের একটি দল। বাগাভী আরেকটু নির্দিষ্ট করে বলেন: এমন দল, যার সংখ্যা বেঁধে দেওয়া নেই। মাআরিফুল কুরআন মূল অর্থ ধরে দল বা জামাত, আর যামাখশারীর বরাতে জানায় যে শব্দটি বোঝায় ভিড়, বিপুল সংখ্যক মানুষ। সা'দী ও মুয়াসসার দুজনই আকারটা খোলাখুলি বলে দেন: অনেক মানুষের একটি দল।"
          },
          {
            "en": "The contrast with the next verse carries the weight. Thulla stands against qalil, few, so whatever the company's exact size, the verse sets it beside a smaller number. Al-Qurtubi explains why the later are called few: only in relation to those before them. The earlier prophets were many, he says, so those who were first to believe among their followers were many, and together they outnumbered those of our umma who were first to believe.",
            "bn": "আসল ভার বহন করে পরের আয়াতের সঙ্গে তুলনাটা। সুল্লার বিপরীতে দাঁড়িয়ে আছে কালীল, অল্প। ফলে দলটির সঠিক সংখ্যা যা-ই হোক, আয়াত তার পাশে রেখেছে ছোট একটি সংখ্যা। পরবর্তীদের কেন অল্প বলা হলো, কুরতুবী তার ব্যাখ্যা দেন: আগের মানুষদের তুলনায়। আগের নবীরা ছিলেন অনেক, তাই তাঁদের অনুসারীদের মধ্যে আগে ঈমান আনা মানুষও ছিল অনেক। সব মিলিয়ে তারা আমাদের উম্মতের প্রথম ঈমান আনা মানুষদের ছাড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nations That Went Before",
          "bn": "আগে বিদায় নেওয়া জাতিগুলো"
        },
        "p": [
          {
            "en": "The first reading takes the first to mean the nations before this one. At-Tabari's gloss of the verse is a single line: a company from the past nations, jama'a min al-umam al-madiya. Al-Baghawi spells out the span: from the past nations, from the time of Adam (AS) to the time of our Prophet ﷺ. Al-Qurtubi opens with the same gloss, and explains the few of the next verse as those who believed in Muhammad ﷺ.",
            "bn": "প্রথম পাঠে পূর্ববর্তী মানে এই উম্মতের আগের জাতিগুলো। তাবারী আয়াতটির ব্যাখ্যা দেন এক লাইনে: অতীতের জাতিগুলোর মধ্য থেকে একটি দল। বাগাভী সময়ের পরিধিটা খুলে বলেন: আদম (আঃ)-এর সময় থেকে আমাদের নবী ﷺ-এর সময় পর্যন্ত অতীতের জাতিগুলো। কুরতুবীও শুরু করেন এই একই ব্যাখ্যা দিয়ে। আর পরের আয়াতের অল্প কজন বলতে তিনি বোঝান মুহাম্মাদ ﷺ-এর উপর যারা ঈমান এনেছে তাদের।"
          },
          {
            "en": "Al-Qurtubi gives this reading a voice from the early generations. Al-Hasan al-Basri, he reports, said: a company of those who passed before this umma, and a few of the Companions of Muhammad ﷺ; O Allah, make us among them by Your generosity. Al-Qurtubi closes his note with another line from al-Hasan: the forerunners of those who passed are more than our forerunners. Ibn Kathir confirms that this view is reported from Mujahid and al-Hasan, both through Ibn Abi Hatim.",
            "bn": "কুরতুবী এই পাঠের পক্ষে প্রথম যুগের একটি কণ্ঠ তুলে আনেন। তাঁর বর্ণনায় হাসান বসরী বলেছেন: এই উম্মতের আগে যারা চলে গেছে তাদের মধ্য থেকে একটি দল, আর মুহাম্মাদ ﷺ-এর সাহাবীদের মধ্য থেকে অল্প কজন। হে আল্লাহ, আপনার দয়ায় আমাদেরকে তাদের অন্তর্ভুক্ত করুন। কুরতুবী তাঁর আলোচনা শেষ করেন হাসানের আরেকটি কথা দিয়ে: যারা চলে গেছে তাদের অগ্রবর্তীরা আমাদের অগ্রবর্তীদের চেয়ে সংখ্যায় বেশি। ইবন কাসীরও নিশ্চিত করেন, এই মত মুজাহিদ ও হাসান থেকে বর্ণিত, দুটিই ইবন আবী হাতিমের সূত্রে।"
          },
          {
            "en": "Ibn Kathir adds that this was Ibn Jarir at-Tabari's choice, that at-Tabari related no other view and attributed this one to no one, and that he took support from a saying of the Prophet ﷺ. That saying is in Sahih al-Bukhari (876), from Abu Hurayra: the Muslims came last, yet will be foremost on the Day of Resurrection, though earlier nations received scripture before them. Ibn Kathir also counts the report of the Companions' worry, taken up below, as support for this reading.",
            "bn": "ইবন কাসীর আরও জানান, এটি ছিল ইবন জারীর তাবারীর বেছে নেওয়া মত। তাবারী অন্য কোনো মত উল্লেখ করেননি, এ মতকেও কারও নামে বলেননি। নবী ﷺ-এর একটি বাণী থেকে তিনি সমর্থন নিয়েছেন। সেই বাণী আছে সহীহ বুখারীতে (৮৭৬), আবু হুরায়রা (রাঃ) থেকে: মুসলিমরা এসেছে সবার শেষে, কিন্তু কিয়ামতের দিন তারাই থাকবে সবার আগে, যদিও আগের জাতিগুলো কিতাব পেয়েছিল তাদের আগে। সাহাবীদের দুশ্চিন্তার যে বর্ণনা সামনে আসছে, ইবন কাসীর সেটাকেও এই পাঠের সমর্থনে গণ্য করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Early Part of This Umma",
          "bn": "এই উম্মতের প্রথম ভাগ"
        },
        "p": [
          {
            "en": "Ibn Kathir does not accept that choice. He calls it open to question, indeed a weak saying, because by the text of the Qur'an this umma is the best of nations, a text Ma'arif al-Qur'an identifies as 3:110. So, he argues, it is unlikely that the ones brought near should be more numerous in other nations than in this one, unless all those nations together are set against it. His preferred reading keeps both groups inside this umma: a company from its early part, and a few from its later part.",
            "bn": "ইবন কাসীর এই মত মেনে নেন না। তাঁর ভাষায় মতটি প্রশ্নসাপেক্ষ, বরং দুর্বল। কারণ কুরআনের স্পষ্ট বক্তব্য অনুযায়ী এই উম্মত সব জাতির সেরা, আর মাআরিফুল কুরআন সেই বক্তব্যকে চিহ্নিত করে ৩:১১০ আয়াত হিসেবে। তাই তাঁর যুক্তি, নৈকট্যপ্রাপ্তরা এই উম্মতের চেয়ে অন্য জাতিগুলোতে বেশি হবে, এমনটা দূরের কথা। হ্যাঁ, সব জাতিকে একসঙ্গে ধরে এই এক উম্মতের সামনে দাঁড় করালে আলাদা কথা। তাঁর পছন্দের পাঠে দুই দলই এই উম্মতের ভেতরে: এর প্রথম ভাগ থেকে একটি বড় দল, আর পরের ভাগ থেকে অল্প কজন।"
          },
          {
            "en": "He supports it from the same early voices. Ibn Abi Hatim records that al-Hasan, coming to the verses on the forerunners, said: as for the forerunners, they have gone; but O Allah, make us among the people of the right. In another report al-Hasan read the passage and said of this verse: a company of those who passed of this umma. Muhammad ibn Sirin said of the two verses that they used to say, or to hope, that all of them would be from this umma.",
            "bn": "এ পাঠের পক্ষেও তিনি প্রথম যুগের সেই কণ্ঠগুলোই আনেন। ইবন আবী হাতিম বর্ণনা করেন, অগ্রবর্তীদের আয়াতে পৌঁছে হাসান বলেছিলেন: অগ্রবর্তীরা তো চলে গেছে। কিন্তু হে আল্লাহ, আমাদেরকে ডান দিকের দলের অন্তর্ভুক্ত করুন। আরেক বর্ণনায় হাসান পুরো অংশটা পড়ে এই আয়াত সম্পর্কে বলেন: এই উম্মতের যারা চলে গেছে তাদের মধ্য থেকে একটি দল। মুহাম্মাদ ইবন সীরীন দুই আয়াত প্রসঙ্গে বলেন, তাঁরা বলতেন, কিংবা আশা করতেন, এরা সবাই হবে এই উম্মত থেকেই।"
          },
          {
            "en": "So al-Hasan appears on both sides in the sources. Al-Qurtubi, and one report in Ibn Kathir, place the first company in earlier nations; another report in Ibn Kathir places it in this umma. This article records both as found and does not choose. Ma'arif al-Qur'an lists Ibn Kathir, Abu Hayyan, al-Qurtubi, Ruh al-Ma'ani and Mazhari for the second reading. The al-Qurtubi text consulted here, though, opens with the earlier nations, so only his own words are reported above.",
            "bn": "ফলে উৎসগুলোতে হাসান বসরীকে দুই দিকেই পাওয়া যায়। কুরতুবী এবং ইবন কাসীরের একটি বর্ণনা প্রথম দলটিকে রাখে আগের জাতিগুলোর মধ্যে। ইবন কাসীরেরই আরেকটি বর্ণনা রাখে এই উম্মতের মধ্যে। এ লেখা দুটিকেই যেমন পাওয়া গেছে তেমন রাখছে, কোনোটিকে বেছে নিচ্ছে না। মাআরিফুল কুরআন দ্বিতীয় পাঠের পক্ষে নাম নেয় ইবন কাসীর, আবু হাইয়ান, কুরতুবী, রূহুল মাআনী ও মাযহারীর। তবে এখানে দেখা কুরতুবীর মূল লেখা শুরু হয় আগের জাতিগুলোর কথা দিয়ে। তাই ওপরে শুধু তাঁর নিজের কথাই উদ্ধৃত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Commentaries Keep Both",
          "bn": "দুই তাফসীরে দুটিরই জায়গা"
        },
        "p": [
          {
            "en": "Two commentaries keep the question open rather than close it. Al-Muyassar describes the Gardens as entered by a large company from the early part of this umma and others from the other nations, and by a few from the last of this umma. As-Sa'di glosses the verse as a large band of the earlier ones of this umma and others. Both put the first of this umma at the centre, and both keep earlier nations in the company too.",
            "bn": "দুটি তাফসীর প্রশ্নটা বন্ধ না করে খোলা রাখে। মুয়াসসারের বর্ণনায় জান্নাতে প্রবেশ করবে এই উম্মতের প্রথম ভাগের এক বিরাট দল, সঙ্গে অন্যান্য জাতির মানুষও, আর এই উম্মতের শেষ ভাগের অল্প কজন। সা'দী আয়াতটির ব্যাখ্যা দেন এভাবে: এই উম্মতের প্রথম দিকের মানুষ ও অন্যদের মধ্য থেকে অনেক মানুষের একটি দল। দুজনেই এই উম্মতের প্রথম যুগকে কেন্দ্রে রাখেন, আবার আগের জাতিগুলোকেও দলের বাইরে রাখেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out the two views in turn. It records the first, from Mujahid and al-Hasan through Ibn Abi Hatim, as Ibn Jarir's preference and as the view taken in Bayan al-Qur'an; it then records the second, preferred by Ibn Kathir and the others it lists. The disagreement is real, and it is kept here as a disagreement. On either reading the verse honours those who came early and sets a high mark for those who come later.",
            "bn": "মাআরিফুল কুরআন দুটি মত পরপর তুলে ধরে। প্রথম মতটি, যা ইবন আবী হাতিমের সূত্রে মুজাহিদ ও হাসান থেকে বর্ণিত, সেটিকে বলে ইবন জারীরের পছন্দ, আর জানায় বয়ানুল কুরআনও এ মত নিয়েছে। তারপর আনে দ্বিতীয় মত, যা ইবন কাসীর ও তালিকার অন্যরা অগ্রাধিকার দিয়েছেন। মতভেদটা সত্যিকারের, এ লেখায় তাই এটি মতভেদ হিসেবেই থাকছে। যে পাঠই ধরা হোক, আয়াতটি আগে আসা মানুষদের সম্মান দেয়, আর পরে আসাদের সামনে রাখে উঁচু এক মানদণ্ড।"
          }
        ]
      },
      {
        "h": {
          "en": "The First of Every Nation",
          "bn": "প্রতিটি জাতির শুরুর মানুষেরা"
        },
        "p": [
          {
            "en": "There is no doubt, Ibn Kathir writes, that the first of every nation is better than its last, so the verse may cover all the nations, each by its own measure. For this he cites a saying established, in his words, in the Sahih collections by more than one route. Sahih Muslim (2533) has it from 'Abdullah ibn Mas'ud: \"The best of my Umma would be those of the generation nearest to mine. Then those nearest to them, then those nearest to them, then people would come whose witness would precede the oath and the oath will precede the witness.\"",
            "bn": "এরপর ইবন কাসীর লেখেন, প্রতিটি জাতির শুরুর মানুষ যে তার শেষের মানুষের চেয়ে উত্তম, এতে কোনো সন্দেহ নেই। তাই আয়াতটি সব জাতিকে ধরতে পারে, প্রত্যেককে তার নিজের মাপে। এর পক্ষে তিনি এমন একটি বাণী আনেন, যা তাঁর ভাষায় সহীহ গ্রন্থগুলোতে একাধিক সূত্রে প্রমাণিত। সহীহ মুসলিমে (২৫৩৩) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণিত: \"আমার উম্মতের সেরা মানুষ আমার যুগের, তারপর যারা তাদের পরে আসবে, তারপর যারা তাদের পরে আসবে। তারপর এমন লোকেরা আসবে যাদের সাক্ষ্য কসমের আগে চলে যাবে, আর কসম চলে যাবে সাক্ষ্যের আগে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Ibn Kathir also relays from Imam Ahmad a narration from 'Ammar ibn Yasir, raised to the Prophet ﷺ, on whether the first or the last part of the umma is better. It is not confirmed on a collection page here, so its wording is not given. Ibn Kathir does not set it against the hadith above. He reads it as meaning that the religion needs those who uphold it at the end of the umma, as it needed those who carried it at the start, while the merit stays with those who came first.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে আম্মার ইবন ইয়াসির (রাঃ)-এর একটি বর্ণনাও আনেন, যা নবী ﷺ-এর বাণী হিসেবে এসেছে। এর বিষয় উম্মতের প্রথম ভাগ উত্তম নাকি শেষ ভাগ। কোনো হাদীসগ্রন্থের পাতায় এখানে তা যাচাই করা যায়নি, তাই এর শব্দগুলো উদ্ধৃত করা হচ্ছে না। ইবন কাসীর একে ওপরের হাদীসের বিরোধী ধরেন না। তাঁর ব্যাখ্যায়, শুরুতে যারা দ্বীন বহন করে পৌঁছে দিয়েছে তাদের যেমন দরকার ছিল, তেমনি উম্মতের শেষ দিকে যারা দ্বীন আঁকড়ে থাকবে তাদেরও দরকার আছে। তবে মর্যাদা থাকে আগে আসা মানুষদেরই।"
          },
          {
            "en": "He gives an image for this: a crop needs the first rain and the later rain, but it depends most on the first, without which nothing would have sprouted. He then cites the promise that a group of this umma will stay on the truth until the Hour, which Sahih Muslim (1920) records from Thawban. That is the hope the word few leaves open: the later are fewer in the front rank, not absent from it.",
            "bn": "এর জন্য তিনি একটি উপমা দেন। ফসলের দরকার প্রথম বৃষ্টিও, পরের বৃষ্টিও। কিন্তু সবচেয়ে বেশি নির্ভর প্রথমটির উপর, কারণ সেটা না হলে মাটিতে কিছুই গজাত না। এরপর তিনি সেই প্রতিশ্রুতির কথা আনেন যে এই উম্মতের একটি দল কিয়ামত পর্যন্ত সত্যের উপর টিকে থাকবে। সহীহ মুসলিম (১৯২০) সাওবান (রাঃ) থেকে তা বর্ণনা করেছে। অল্প শব্দটি এই আশাই খোলা রাখে: সামনের সারিতে পরবর্তীরা সংখ্যায় কম, কিন্তু অনুপস্থিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Worry Among the Companions",
          "bn": "সাহাবীদের মনের ভার"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both report that these two verses weighed on the Companions. Ibn Kathir relays it from Abu Hurayra through Ibn Abi Hatim and Imam Ahmad, both by way of Sharik: when the verses came down it was hard on the Prophet's ﷺ Companions, and then the verses with a company from the later (56:39 and 56:40) came down. Neither commentator grades it. The words it raises to the Prophet ﷺ are not quoted here; that saying belongs to 56:40.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই জানান, এই দুই আয়াত সাহাবীদের মনে ভার হয়ে নেমেছিল। ইবন কাসীর বর্ণনাটি আনেন আবু হুরায়রা (রাঃ) থেকে, ইবন আবী হাতিম ও ইমাম আহমাদের সূত্রে, দুটিই শারীকের মাধ্যমে। আয়াত দুটি নাজিল হলে নবী ﷺ-এর সাহাবীদের কাছে কথাটা কঠিন লাগে। তারপর নাজিল হয় সেই আয়াত, যেখানে পরবর্তীদের মধ্য থেকেও একটি দলের কথা আছে (৫৬:৩৯ ও ৫৬:৪০)। দুই তাফসীরকারের কেউই এর মান উল্লেখ করেননি। এতে নবী ﷺ-এর নামে যে কথা এসেছে তা এখানে উদ্ধৃত হচ্ছে না, সে আলোচনার জায়গা ৫৬:৪০।"
          },
          {
            "en": "Al-Qurtubi relays the same report, opening with it is said and citing al-Mawardi and others, and adds that its meaning is established in Sahih Muslim from 'Abdullah ibn Mas'ud. Ibn Kathir also relays a fuller account from Jabir through Ibn 'Asakir, centred on a question from 'Umar about these verses. Ibn Kathir himself says that its chain needs looking into, and Ma'arif al-Qur'an repeats his reservation, so the account is only noted here and nothing is built on it.",
            "bn": "কুরতুবীও একই বর্ণনা আনেন, শুরু করেন 'বলা হয়' কথাটি দিয়ে, আর বরাত দেন মাওয়ারদী ও অন্যদের। সঙ্গে যোগ করেন, এর মর্ম সহীহ মুসলিমে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর হাদীসে প্রমাণিত। ইবন কাসীর জাবির (রাঃ) থেকে ইবন আসাকিরের সূত্রে আরও বিস্তারিত একটি বর্ণনাও আনেন, যার কেন্দ্রে আছে এই আয়াত নিয়ে উমর (রাঃ)-এর একটি প্রশ্ন। ইবন কাসীর নিজেই বলেন, এর সনদ খতিয়ে দেখার দরকার আছে। মাআরিফুল কুরআনও তাঁর এই আপত্তি তুলে ধরে। তাই বর্ণনাটির শুধু উল্লেখই থাকছে, এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "Ma'arif al-Qur'an raises a question about the report: 56:40 concerns the people of the right, while this verse concerns the forerunners, so how could one ease a worry about the other? It answers from Ruh al-Ma'ani: the Companions seem to have assumed that the same proportion would hold among the people of the right, and the later verse showed that it does not. Al-Qurtubi adds his own point. The report, he says, seems to imply that this verse was abrogated, but the likelier view is that this verse stands unabrogated, because it is a report, and because the two verses speak of two different groups.",
            "bn": "মাআরিফুল কুরআন বর্ণনাটি নিয়ে একটি প্রশ্ন তোলে। ৫৬:৪০ আয়াত ডান দিকের দলের কথা বলে, আর এই আয়াত অগ্রবর্তীদের কথা। তাহলে একটি আয়াত অন্যটি নিয়ে দুশ্চিন্তা দূর করে কীভাবে? উত্তর দেয় রূহুল মাআনী থেকে। সাহাবীরা সম্ভবত ধরে নিয়েছিলেন, ডান দিকের দলেও একই অনুপাত থাকবে। পরের আয়াত দেখিয়ে দিল, তা থাকবে না। কুরতুবী নিজের একটি কথা যোগ করেন। তাঁর মতে বর্ণনাটি থেকে যেন মনে হয়, এ আয়াত রহিত হয়ে গেছে। কিন্তু অধিক সঠিক মত হলো, এ আয়াত রহিত নয়। কারণ এটি একটি সংবাদ, আর দুই আয়াত কথা বলছে দুটি আলাদা দল নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Left for the Few",
          "bn": "অল্প কজনের জন্য রাখা জায়গা"
        },
        "p": [
          {
            "en": "This verse sorts the ones brought near by when they came, and it does so in the words of the One who will judge. It names no nation, family or living community, and it licenses nothing against any person or people: no one may use it to rank nations so as to belittle them, or to place anyone among the many or the few. Every reading above concerns ranks in the Hereafter, which Allah alone assigns.",
            "bn": "এ আয়াত নৈকট্যপ্রাপ্তদের ভাগ করে তারা কোন সময়ে এসেছে সে হিসেবে, আর সে ভাগ করেন স্বয়ং বিচারক। আয়াতে কোনো জাতি, বংশ বা আজকের কোনো জনগোষ্ঠীর নাম নেই। কোনো মানুষ বা জাতির বিরুদ্ধে এটি কোনো অনুমতিও দেয় না। কাউকে ছোট করতে জাতিগুলোর মধ্যে ক্রম সাজাতে, কিংবা কাউকে অনেকের দলে বা অল্পের দলে বসিয়ে দিতে এ আয়াত ব্যবহার করা যায় না। ওপরের প্রতিটি পাঠ আখিরাতের স্তর নিয়ে, আর সে স্তর নির্ধারণ করেন একমাত্র আল্লাহ।"
          },
          {
            "en": "Ma'arif al-Qur'an cites in this place a hadith that belongs to 3:110, not to this verse. Jami' at-Tirmidhi (3001) has it from Bahz ibn Hakim, from his father, from his grandfather: the Prophet ﷺ, speaking of the verse on the best nation, said: \"You are the completion of seventy nations, you are the best of them, and the most honorable of them to Allah.\" At-Tirmidhi grades it hasan. Ma'arif also relays reports from Abu Bakra and Ibn 'Abbas on 56:39 and 56:40; they are not confirmed on a collection page here and are not quoted.",
            "bn": "মাআরিফুল কুরআন এখানে একটি হাদীস আনে, যা আসলে ৩:১১০ আয়াতের সঙ্গে যুক্ত, এই আয়াতের সঙ্গে নয়। জামি‘ তিরমিযীতে (৩০০১) বাহয ইবন হাকীম তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেন: শ্রেষ্ঠ উম্মতের আয়াত প্রসঙ্গে নবী ﷺ বলেন: \"তোমরা সত্তরটি উম্মতকে পূর্ণ করছ। তোমরাই তাদের মধ্যে সেরা, আর আল্লাহর কাছে সবচেয়ে সম্মানিত।\" (আমাদের অনুবাদ) তিরমিযী একে হাসান বলেছেন। মাআরিফুল কুরআন ৫৬:৩৯ ও ৫৬:৪০ প্রসঙ্গে আবু বাকরা (রাঃ) ও ইবন আব্বাস (রাঃ) থেকেও বর্ণনা আনে। কোনো হাদীসগ্রন্থের পাতায় এখানে সেগুলো যাচাই করা যায়নি, তাই উদ্ধৃত হচ্ছে না।"
          },
          {
            "en": "Such praise is a charge to carry, not a rank to boast of. Al-Hasan's words show the right posture. Looking at the forerunners, he did not argue about where they came from; he said they had gone ahead, and asked to be counted among the people of the right. Whichever reading of the first and the later is correct, the verse leaves the reader the same task: to honour those who came early by doing what they did, while the place of the few is still open.",
            "bn": "এমন প্রশংসা বহন করার দায়িত্ব, গর্ব করার পদ নয়। হাসান বসরীর কথাতেই সঠিক মনোভাবটা ধরা পড়ে। অগ্রবর্তীদের দিকে তাকিয়ে তিনি তর্ক জোড়েননি তারা কোথা থেকে এসেছে। তিনি বলেছেন, তারা এগিয়ে চলে গেছে, আর দোয়া করেছেন যেন তাঁকে অন্তত ডান দিকের দলে গণ্য করা হয়। পূর্ববর্তী ও পরবর্তীর কোন পাঠ সঠিক, সে প্রশ্ন যেভাবেই মীমাংসা হোক, পাঠকের কাজ একই থাকে। আগে আসা মানুষদের সম্মান করুন তাঁদের মতো আমল করে, যতক্ষণ অল্প কজনের সেই জায়গা এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "56:15": {
    "sections": [
      {
        "h": {
          "en": "Where the Forerunners Sit",
          "bn": "অগ্রবর্তীদের বসার জায়গা"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah has named the forerunners and called them those brought near (56:10 and 56:11). It has placed them in the Gardens of Bliss (56:12) and counted them: a large company from the earlier ones, and a few from the later (56:13 and 56:14). Then comes this verse, three Arabic words: 'ala sururin mawdunah, on couches mawdunah. Al-Qurtubi supplies the subject that the verse leaves unspoken. The forerunners, in the Garden, are on couches; their sitting places are couches. The first thing the surah tells of their reward is where they sit.",
            "bn": "সূরা ওয়াকিয়া অগ্রবর্তীদের নাম নিয়েছে এবং তাদের বলেছে নৈকট্যপ্রাপ্ত (৫৬:১০ ও ৫৬:১১)। তাদের রেখেছে নিয়ামতে ভরা জান্নাতে (৫৬:১২), আর তাদের হিসাবও দিয়েছে: পূর্ববর্তীদের মধ্য থেকে বড় একটি দল, পরবর্তীদের মধ্য থেকে অল্প কয়েকজন (৫৬:১৩ ও ৫৬:১৪)। তারপর এই আয়াত, আরবিতে মাত্র তিনটি শব্দ: আলা সুরুরিম মাওদূনা, মাওদূনা আসনের উপর। আয়াতে কর্তার নাম নেই, কুরতুবী সেটা জুড়ে দেন। জান্নাতে অগ্রবর্তীরা থাকবে আসনের উপর, আসনগুলোই তাদের বসার জায়গা। প্রতিদানের কথা শুরুই হয় তারা কোথায় বসবে তা দিয়ে।"
          },
          {
            "en": "The Muyassar reads 56:13 to 56:16 as one sentence. A large company from the first part of this nation and from other nations, with a few from its last part, enter the Gardens on couches woven with gold, reclining on them and facing one another. The list then goes on with youths, cups, fruit and fowl (56:17 to 56:21), and in 56:24 it is called a reward for what they used to do. The word sururin is taken up at 52:20, and the reclining belongs to the next verse; this article stays with the single adjective, mawdunah.",
            "bn": "মুয়াসসার ৫৬:১৩ থেকে ৫৬:১৬ পর্যন্ত আয়াতগুলোকে এক বাক্যে পড়ে। এই উম্মতের প্রথম দিকের এবং অন্য উম্মতগুলোর বড় একটি দল, আর এই উম্মতের শেষ দিকের অল্প কয়েকজন জান্নাতে ঢুকবে। তারা থাকবে সোনায় বোনা আসনে, তাতে হেলান দিয়ে, একে অন্যের মুখোমুখি। এরপর তালিকা এগিয়ে চলে কিশোর সেবক, পানপাত্র, ফল আর পাখির গোশতের দিকে (৫৬:১৭ থেকে ৫৬:২১)। আর ৫৬:২৪ আয়াতে এসবকে বলা হয় তাদের আমলের প্রতিদান। সুরুর শব্দের আলোচনা এসেছে ৫২:২০ আয়াতে, আর হেলান দিয়ে বসার কথা পরের আয়াতের। এ লেখা থাকবে একটিমাত্র বিশেষণ নিয়ে: মাওদূনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Strand Laid Over Strand",
          "bn": "সুতোর উপর সুতো"
        },
        "p": [
          {
            "en": "At-Tabari opens with his own gloss: on top of couches that are woven, manshujah, with some of the work passed into the rest, the way the rings of a coat of mail are set one over another, doubled. Al-Baghawi says nearly the same in fewer words: woven, as the rings of mail are woven so that one enters into another. Neither is picturing a flat cloth. Both describe a close, interlocking work, layer passed through layer, the kind that lets armour hold under a blow.",
            "bn": "তাবারী শুরু করেন নিজের ব্যাখ্যা দিয়ে: এমন আসনের উপর, যা বোনা, মানসূজা। বুননের এক অংশ ঢুকে গেছে আরেক অংশের ভেতরে, ঠিক যেভাবে বর্মের কড়াগুলো একটার উপর আরেকটা বসিয়ে দ্বিগুণ করে জোড়া হয়। বাগাভী কম কথায় প্রায় একই কথা বলেন: বোনা, যেমন বর্মের কড়া বোনা হয় আর একটা আরেকটার ভেতরে ঢুকে যায়। দুজনের কেউই সমতল কাপড়ের ছবি আঁকছেন না। দুজনই বর্ণনা করছেন ঘন, একটার ভেতর আরেকটা গাঁথা কাজ। এমন বুনন বলেই আঘাতের মুখেও বর্ম টিকে থাকে।"
          },
          {
            "en": "Al-Qurtubi defines the root. Al-wadn, he says, is doubled weaving and stacking, an-nadd. He gives an everyday use: it is said that a man wadana stone and baked brick, one piece over another, and what he built is mawdun. A coat of mail mawdunah is one firmly made in its weave. A couch mawdun, he concludes, is one whose surface is like something woven. The word therefore carries two ideas together: pieces laid over one another, and the strength that such layering gives.",
            "bn": "কুরতুবী ধাতুটির সংজ্ঞা দেন। তাঁর ভাষায় ওয়াদন মানে দ্বিগুণ বুনন আর থরে থরে সাজানো, যাকে বলে নাদ্দ। প্রতিদিনের ভাষা থেকে উদাহরণও দেন। বলা হয়, অমুক পাথর আর পোড়া ইট একটার উপর আরেকটা ওয়াদানা করেছে, অর্থাৎ থরে থরে বসিয়েছে, আর তার গাঁথা জিনিসটা মাওদূন। মাওদূনা বর্ম হলো যার বুনন মজবুত। আর মাওদূন আসন, তাঁর উপসংহারে, যার উপরিভাগ বোনা জিনিসের মতো। শব্দটির ভেতরে তাই দুটি ধারণা একসঙ্গে আছে। একটার উপর আরেকটা রাখা, আর সেভাবে রাখার ফলে যে মজবুতি আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Of the Weaving of Dawud",
          "bn": "দাউদের বুনন"
        },
        "p": [
          {
            "en": "To show the word in use, at-Tabari quotes the poet al-A'sha, and al-Qurtubi quotes the same line: wa-min nasji Dawuda mawdunatan, tusaqu ma'a l-hayyi 'iran fa-'ira. Of Dawud's weaving, close-woven, carried along with the tribe, caravan after caravan. The poet is describing coats of mail carried along with the tribe. He calls fine mail the weaving of Dawud, and the adjective he picks for it is mawdunah. Al-Qurtubi then adds a second line by the same poet in which the word appears again.",
            "bn": "শব্দটি কীভাবে ব্যবহৃত হতো তা দেখাতে তাবারী কবি আ'শার একটি চরণ উদ্ধৃত করেন, কুরতুবীও একই চরণ আনেন: ওয়া মিন নাসজি দাউদা মাওদূনাতান, তুসাকু মাআল হাইয়ি ইরান ফাইরা। অর্থাৎ দাউদের বুননের ঘন গাঁথা বর্ম, গোত্রের সঙ্গে বয়ে নেওয়া হচ্ছে কাফেলার পর কাফেলায়। কবি বলছেন গোত্রের সঙ্গে বয়ে নেওয়া বর্মের কথা। উৎকৃষ্ট বর্মকে তিনি বলেন দাউদের বুনন, আর তার বিশেষণ হিসেবে বেছে নেন মাওদূনা শব্দটিই। কুরতুবী এরপর একই কবির আরেকটি চরণ আনেন, যেখানে শব্দটি আবার এসেছে।"
          },
          {
            "en": "The poet's phrase names Dawud, and the Qur'an too ties the making of mail to him. Allah says He taught Dawud (AS) the making of garments for people, to guard them in their battles (21:80). He softened iron for him and told him to make full coats and to measure the links (34:10 and 34:11). Al-A'sha's line shows that, to an Arab ear, mawdunah called up exactly this craft: rings passed through rings, doubled and closely fitted. That is the craft the commentators reach for when they explain the couches of the forerunners.",
            "bn": "কবির কথায় দাউদের নাম আছে, আর কুরআনও বর্ম তৈরির কাজকে তাঁর সঙ্গেই জুড়েছে। আল্লাহ বলেন, তিনি দাউদ (আঃ)-কে মানুষের জন্য পোশাক বানানো শিখিয়েছিলেন, যাতে যুদ্ধে তা তাদের রক্ষা করে (২১:৮০)। তাঁর জন্য লোহা নরম করে দিয়েছিলেন, আর বলেছিলেন পূর্ণ বর্ম বানাতে ও কড়াগুলো মেপে জুড়তে (৩৪:১০ ও ৩৪:১১)। আ'শার চরণ দেখায়, আরবের কানে মাওদূনা শুনলে ঠিক এই কারিগরির ছবিই ভেসে উঠত। কড়ার ভেতর কড়া, দ্বিগুণ করে, আঁটসাঁট করে বসানো। অগ্রবর্তীদের আসনের ব্যাখ্যায় তাফসীরকারেরা এই কারিগরিই টেনে আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Girth Strap and Laid Brick",
          "bn": "উটের পেটি আর গাঁথা ইট"
        },
        "p": [
          {
            "en": "At-Tabari's second witness comes from the saddle. The wadin of a she-camel is her girth strap, a band of leather thongs woven one upon another and doubled, like the rings of mail. Wadin, he notes, stands for mawdun: the pattern fa'il is used in place of maf'ul, just as qatil, slain, is said for maqtul. Al-Qurtubi gives the same derivation and quotes a half-line about a camel: ilayka ta'du qaliqan wadinuha, towards you she runs, her girth strap shaking.",
            "bn": "তাবারীর দ্বিতীয় সাক্ষী আসে উটের সাজ থেকে। উটনীর ওয়াদীন হলো তার পেটের নিচের বাঁধন, চামড়ার ফিতা একটার উপর আরেকটা বুনে দ্বিগুণ করা, ঠিক বর্মের কড়ার মতো। তাবারী বলেন, ওয়াদীন আসলে মাওদূন অর্থেই। ফাঈল ওজনটা এখানে মাফঊলের জায়গায় বসেছে, যেমন মাকতূল অর্থে বলা হয় কাতীল, নিহত। কুরতুবীও একই ব্যুৎপত্তি দেন, আর উট নিয়ে আধখানা একটি চরণ আনেন: ইলাইকা তা'দূ কালিকান ওয়াদীনুহা, তোমার দিকে সে ছুটে আসে, তার পেটের বাঁধন দুলতে থাকে।"
          },
          {
            "en": "In Ibn Kathir's summary of Ibn Jarir, that is at-Tabari, the camel's strap is braided, madfur, and the summary goes on: so too the couches in the Garden are braided with gold and pearls. At-Tabari adds a usage he reports as heard from some Arabs: the courses of baked brick are mawdun one upon another, meaning set close, in rows. Armour, strap and brickwork are different things, but each is made strong by pieces laid against each other, and that shared picture matters for the difference that follows.",
            "bn": "ইবন কাসীর ইবন জারীর, অর্থাৎ তাবারীর বক্তব্যের যে সারকথা আনেন, তাতে উটের বাঁধনকে বলা হয়েছে মাদফূর, বেণির মতো পাকানো। সারকথা এগিয়ে বলে, জান্নাতের আসনগুলোও তেমনি সোনা আর মুক্তা দিয়ে পাকিয়ে বোনা। তাবারী আরও একটি ব্যবহার আনেন, যা তাঁর ভাষ্যমতে কিছু আরবের মুখে শোনা গেছে। পোড়া ইটের সারি একটার উপর আরেকটা মাওদূন, মানে ঘন করে সারি বেঁধে বসানো। বর্ম, বাঁধন আর ইটের গাঁথনি আলাদা জিনিস। তবু প্রতিটিই মজবুত হয় একটার গায়ে আরেকটা টুকরো বসিয়ে। সামনের মতভেদ বুঝতে এই অভিন্ন ছবিটা কাজে লাগবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Threaded With Gold and Gems",
          "bn": "সোনা আর রত্নে গাঁথা"
        },
        "p": [
          {
            "en": "The gloss reported most widely is marmulah bi-dh-dhahab, woven with gold. At-Tabari gives it from Ibn 'Abbas through Mujahid, and from Mujahid himself by several chains. Ibn Kathir names Ibn 'Abbas and adds that Mujahid, 'Ikrimah, Sa'id ibn Jubayr, Zayd ibn Aslam, Qatadah, ad-Dahhak and others said the same. Ma'arif al-Qur'an reports the gloss from Ibn 'Abbas, cloth woven or worked with gold thread, as recorded by Ibn Jarir, Ibn Abi Hatim, al-Bayhaqi and others. The Muyassar gives this reading and no other.",
            "bn": "সবচেয়ে বেশি বর্ণিত ব্যাখ্যাটি হলো মারমূলা বিয্‌যাহাব, সোনা দিয়ে বোনা। তাবারী এটি আনেন মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) থেকে, আবার একাধিক সনদে মুজাহিদের নিজের কথা হিসেবেও। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর নাম নিয়ে জানান, মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবায়র, যায়দ ইবন আসলাম, কাতাদা, দাহহাক এবং আরও অনেকে একই কথা বলেছেন। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাটি আনে এভাবে: সোনার সুতোয় বোনা বা কারুকাজ করা কাপড়। সঙ্গে জানায়, ইবন জারীর, ইবন আবী হাতিম, বায়হাকী প্রমুখ তা বর্ণনা করেছেন। মুয়াসসার শুধু এই ব্যাখ্যাটিই দেয়, অন্য কোনোটি নয়।"
          },
          {
            "en": "Others set stones into the gold. 'Ikrimah, in at-Tabari's chain, says mushabbakah, latticed with pearl and ruby. As-Suddi, in Ibn Kathir, says woven with gold and pearl. Al-Qurtubi gathers what he calls the account in the commentaries: woven with rods of gold, latticed with pearl, ruby and zabarjad. Ma'mar, in at-Tabari, says woven and latticed. Ibn Zayd names a plainer material: woven with leather, like the camel's strap. And ad-Dahhak, in at-Tabari's chain, defines al-wadn as latticing and weaving: the middle of the couch is latticed and woven.",
            "bn": "কেউ কেউ সোনার সঙ্গে পাথরও বসিয়েছেন। তাবারীর সনদে ইকরিমা বলেন মুশাব্বাকা, মুক্তা আর ইয়াকূত দিয়ে জালির মতো গাঁথা। ইবন কাসীরের বর্ণনায় সুদ্দী বলেন, সোনা আর মুক্তা দিয়ে বোনা। কুরতুবী তাফসীরের কিতাবগুলোতে যা আছে তা একত্র করেন: সোনার শলাকা দিয়ে বোনা, মুক্তা, ইয়াকূত আর যাবারজাদ দিয়ে জালির মতো গাঁথা। তাবারীর বর্ণনায় মা'মার বলেন, জালির মতো বোনা। ইবন যায়দ সাদামাটা উপাদানের কথা বলেন: চামড়া দিয়ে বোনা, উটের পেটির মতো। আর তাবারীর সনদে দাহহাক ওয়াদনের সংজ্ঞা দেন জালি করা ও বোনা বলে। আসনের মাঝখানটা জালির মতো বোনা।"
          },
          {
            "en": "Qatadah, in at-Tabari, adds a word that is about comfort more than ornament. The mawdunah, he says, are the woven ones, and they are awthar as-surur, the softest and most cushioned of couches. The commentators' pictures are of gold and gems that catch the eye, and Qatadah's remark reminds the reader that the couch is also a place to rest. Those who hurried in this world, and often gave up rest for the sake of good, are seated there on what Qatadah calls the softest of couches.",
            "bn": "তাবারীর বর্ণনায় কাতাদা এমন একটি কথা যোগ করেন, যা সাজের চেয়ে আরামের বিষয়ে বেশি। তিনি বলেন, মাওদূনা মানে বোনা আসন, আর সেগুলো আওসারুস সুরুর, অর্থাৎ সবচেয়ে নরম ও আরামদায়ক আসন। তাফসীরকারদের আঁকা ছবিতে আছে সোনা আর রত্নের ঝলক, যা চোখ টানে। কাতাদার কথা মনে করিয়ে দেয়, আসন বিশ্রামেরও জায়গা। দুনিয়ায় যারা ভালো কাজে তাড়াহুড়া করেছে, নেকির জন্য প্রায়ই নিজের আরাম ছেড়ে দিয়েছে, সেখানে তারা বসবে এমন আসনে, যাকে কাতাদা বলেন সবচেয়ে নরম আসন।"
          }
        ]
      },
      {
        "h": {
          "en": "Woven, or Set in Rows",
          "bn": "বোনা, নাকি সারিবদ্ধ"
        },
        "p": [
          {
            "en": "One report goes another way. At-Tabari introduces it with the words others said: the meaning is masfufah, set in rows, and he gives it from Ibn 'Abbas through 'Ali. Al-Qurtubi also reports from Ibn 'Abbas that mawdunah means masfufah, and links it to another verse of the Qur'an: on couches set in rows (52:20). So two glosses come down from Ibn 'Abbas, woven with gold and set in rows, and the commentators record both of them.",
            "bn": "একটি বর্ণনা ভিন্ন দিকে যায়। তাবারী সেটি আনেন 'অন্যরা বলেছেন' কথাটি দিয়ে: এর অর্থ মাসফূফা, সারি করে সাজানো। এটি তিনি আনেন আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে মাওদূনা মানে মাসফূফা, আর কুরআনের আরেকটি আয়াতের সঙ্গে তা মিলিয়ে দেখান: সারিবদ্ধ আসনের উপর (৫২:২০)। ফলে ইবন আব্বাস (রাঃ) থেকে দুটি ব্যাখ্যা এসেছে। একটি সোনায় বোনা, অন্যটি সারিবদ্ধ। তাফসীরকারেরা দুটিই লিপিবদ্ধ করেছেন।"
          },
          {
            "en": "The reports about ad-Dahhak differ too. At-Tabari's chain gives him the weaving reading quoted above. Al-Baghawi, after his gloss of woven mail and the commentators' gold and gems, names ad-Dahhak for masfufah. At-Tabari's own opening gloss is the weaving, and he places the row reading under others said. This article reports both readings, as the commentators themselves do, and does not choose between them.",
            "bn": "দাহহাকের বর্ণনাতেও পার্থক্য আছে। তাবারীর সনদে তাঁর মুখে এসেছে বুননের ব্যাখ্যা, যা উপরে বলা হলো। বাগাভী বর্মের মতো বোনা বলার পর এবং তাফসীরকারদের সোনা আর রত্নের কথা আনার পর দাহহাকের নামে আনেন মাসফূফা অর্থটি। তাবারী নিজে যে ব্যাখ্যা দিয়ে শুরু করেন তা বুননের, আর সারির ব্যাখ্যাটি রাখেন 'অন্যরা বলেছেন' শিরোনামে। এ প্রবন্ধ দুটি ব্যাখ্যাই উল্লেখ করছে, যেমন তাফসীরকারেরা করেছেন। কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "The root makes room for both. Al-Qurtubi's own examples include stone and brick laid one over another, and he says a coat of mail mawdunah is firmly made in its weave, like something masfufah. At-Tabari's brick, heard from the Arabs, is set close and in rows. Weaving lays strands over each other, and a row sets seats beside each other. In both pictures things are put in order and joined closely, and neither picture is loose or careless.",
            "bn": "ধাতুটির ভেতরে দুটির জন্যই জায়গা আছে। কুরতুবীর নিজের উদাহরণেই আছে একটার উপর আরেকটা গাঁথা পাথর ও ইট। তিনি বলেন, মাওদূনা বর্ম মানে মজবুত করে বোনা বর্ম, মাসফূফার মতো। তাবারী আরবদের মুখে শোনা যে ইটের কথা আনেন, তাও ঘন করে সারি বেঁধে বসানো। বুননে সুতো পড়ে সুতোর উপর, আর সারিতে আসন বসে আসনের পাশে। দুই ছবিতেই সবকিছু সাজানো আর আঁটসাঁট করে জোড়া। কোনোটিতেই ঢিলেঢালা বা অগোছালো কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Adornment Only He Knows",
          "bn": "যে সাজ কেবল তিনিই জানেন"
        },
        "p": [
          {
            "en": "As-Sa'di's gloss is the widest of all. The couches are woven with gold and silver, pearl and gem, and other adornments that none knows but Allah. He names the materials people know and then says plainly that the full adornment lies beyond them. The commentators reach for gold, pearl and ruby because those were the finest things their hearers had seen. The verse itself names no material at all, and as-Sa'di's last clause keeps that silence in view.",
            "bn": "সা'দীর ব্যাখ্যা সবচেয়ে বিস্তৃত। আসনগুলো বোনা সোনা ও রুপা, মুক্তা ও রত্ন দিয়ে, আরও এমন সব সাজ দিয়ে যা আল্লাহ ছাড়া কেউ জানে না। মানুষের চেনা উপাদানগুলোর নাম তিনি নেন, তারপর সোজাসুজি বলে দেন, পুরো সাজ সেসবের বাইরে। তাফসীরকারেরা সোনা, মুক্তা আর ইয়াকূতের কথা আনেন, কারণ শ্রোতারা এর চেয়ে দামি কিছু দেখেনি। আয়াত নিজে কোনো উপাদানের নামই নেয়নি, আর সা'দীর শেষ কথাটি সেই নীরবতাকে চোখের সামনে রাখে।"
          },
          {
            "en": "None of the commentaries consulted attaches a hadith to this verse. A general narration, not tied to 56:15, matches as-Sa'di's last words. In Sahih al-Bukhari (3244), Abu Hurayrah reports that the Messenger of Allah ﷺ said: Allah said, I have prepared for My righteous servants what no eye has seen, no ear has heard, and has never occurred to a human heart. Then recite, if you wish: no soul knows what has been hidden for them of the comfort of eyes (32:17).",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ হাদীস, যা ৫৬:১৫ আয়াতের সঙ্গে সম্পৃক্ত নয়, সা'দীর শেষ কথার সঙ্গে মিলে যায়। সহীহ বুখারীতে (৩২৪৪) আবূ হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহ বলেন, আমি আমার নেক বান্দাদের জন্য এমন জিনিস প্রস্তুত রেখেছি যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কল্পনাও জাগেনি। চাইলে পড়ো: কেউ জানে না তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে (৩২:১৭)।"
          },
          {
            "en": "Seen this way, the gold and gems of the commentaries are a floor and not a ceiling. They tell the listener that the seat is at least as fine as the finest thing he has ever seen, and as-Sa'di and the hadith add that it is finer than he can picture. Hope does not need the details. It needs only to trust Him who prepared the seat, and to keep walking, however slowly, towards the place where it waits.",
            "bn": "এভাবে দেখলে তাফসীরের সোনা আর রত্ন হলো সর্বনিম্ন সীমা, সর্বোচ্চ নয়। শ্রোতাকে তা জানায়, আসনটি অন্তত তার দেখা সবচেয়ে সুন্দর জিনিসের মতো সুন্দর। আর সা'দীর কথা ও হাদীস যোগ করে, তা তার কল্পনার চেয়েও সুন্দর। আশার জন্য খুঁটিনাটি জানা জরুরি নয়। জরুরি শুধু যিনি আসনটি প্রস্তুত করেছেন তাঁর উপর ভরসা রাখা, আর ধীরে হলেও সেই জায়গার দিকে হাঁটতে থাকা, যেখানে আসনটি অপেক্ষা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Seat Is Still Being Earned",
          "bn": "আসনটি এখনো অর্জনের সুযোগ আছে"
        },
        "p": [
          {
            "en": "The couches are set for the forerunners, and the surah names them by one quality: they went ahead. In 56:24 the whole list of their blessings is called a reward for what they used to do. The reward is pictured, and the path to it is named in the same breath. The picture is therefore more than a prize to admire from a distance. It is an invitation, set before people who are still alive and still able to go ahead.",
            "bn": "আসনগুলো রাখা হয়েছে অগ্রবর্তীদের জন্য, আর সূরা তাদের চিনিয়েছে একটিমাত্র গুণে: তারা এগিয়ে গিয়েছিল। ৫৬:২৪ আয়াতে তাদের নিয়ামতের পুরো তালিকাকে বলা হয়েছে তারা যা করত তার প্রতিদান। প্রতিদানের ছবি আঁকা হয়েছে, আর একই সঙ্গে সেখানে পৌঁছার পথের নামও বলা হয়েছে। তাই এ ছবি দূর থেকে মুগ্ধ হয়ে দেখার মতো কোনো পুরস্কার মাত্র নয়। এ এক দাওয়াত, যা রাখা হয়েছে এমন মানুষদের সামনে, যারা এখনো বেঁচে আছে, এখনো এগিয়ে যাওয়ার সুযোগ যাদের হাতে।"
          },
          {
            "en": "The count in 56:14 leaves a door open: a few from the later ones. Ibn Kathir, in his comment on these verses, reports a difference over who the earlier and the later are, either earlier nations and this one, or the earlier and later generations of this nation. On either reading, the later have a place among the forerunners. Whoever reads the verse today is among the later, and the verse does not shut them out.",
            "bn": "৫৬:১৪ আয়াতের হিসাব একটি দরজা খোলা রাখে: পরবর্তীদের মধ্য থেকে অল্প কয়েকজন। ইবন কাসীর এ আয়াতগুলোর আলোচনায় একটি মতভেদ উল্লেখ করেন, পূর্ববর্তী আর পরবর্তী বলতে কাদের বোঝানো হয়েছে। এক মতে আগের উম্মতগুলো আর এই উম্মত। অন্য মতে এই উম্মতেরই আগের ও পরের প্রজন্ম। যে মতই ধরা হোক, পরবর্তীদের জন্যও অগ্রবর্তীদের মাঝে জায়গা আছে। আজ যিনি আয়াতটি পড়ছেন, তিনি পরবর্তীদেরই একজন, আর আয়াত তাঁকে বাইরে রাখেনি।"
          },
          {
            "en": "A reflection, offered as a reflection and not as a reading of the word: every picture the commentators use for mawdunah is of something made strong by many small pieces laid together, rings in mail, thongs in a strap, bricks in a course. Hurrying towards good is seldom one great leap. It is the prayer prayed on time today, the kindness not put off, the repentance made tonight rather than next year. The forerunners did not wait for a better day, and with Allah's help neither need we.",
            "bn": "শব্দের ব্যাখ্যা হিসেবে নয়, নিছক ভাবনা হিসেবে একটি কথা বলা যায়। মাওদূনা বোঝাতে তাফসীরকারেরা যত ছবি এনেছেন, সবই এমন জিনিসের, যা মজবুত হয় অনেক ছোট টুকরো পাশাপাশি গেঁথে। বর্মে কড়া, বাঁধনে ফিতা, গাঁথনিতে ইট। ভালো কাজে এগিয়ে যাওয়াও সাধারণত এক লাফে হয় না। আজকের নামাজটা সময়মতো পড়া, সদাচরণটা পিছিয়ে না রাখা, তওবাটা আগামী বছরের জন্য তুলে না রেখে আজ রাতেই করে ফেলা। অগ্রবর্তীরা ভালো দিনের অপেক্ষায় বসে থাকেনি। আল্লাহর সাহায্যে আমাদেরও বসে থাকার দরকার নেই।"
          }
        ]
      }
    ]
  },
  "56:17": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Couches",
          "bn": "আসনের পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah sorts people into three groups and then describes the forerunners: those brought near, in the Gardens of Pleasure (56:11 and 56:12). The two verses just before seat them on couches woven with ornament, reclining on them, facing each other (56:15 and 56:16). Verse 56:17 adds the first movement to that still scene, in four Arabic words: yatufu 'alayhim wildanun mukhalladun, there will circulate among them youths made everlasting. What the youths carry is named in the next verse: vessels, pitchers and a cup from a flowing spring (56:18).",
            "bn": "সূরা আল-ওয়াকিআ মানুষকে তিনটি দলে ভাগ করে, তারপর অগ্রগামীদের কথা বলে: তারা নৈকট্যপ্রাপ্ত, নিয়ামতে ভরা জান্নাতে থাকবে (৫৬:১১ ও ৫৬:১২)। ঠিক আগের আয়াত দুটি তাদের বসিয়ে দেয় কারুকাজ করা আসনে, হেলান দিয়ে, মুখোমুখি (৫৬:১৫ ও ৫৬:১৬)। স্থির সেই দৃশ্যে ৫৬:১৭ প্রথম নড়াচড়া আনে, আরবিতে মাত্র চারটি শব্দে: ইয়াতূফু আলাইহিম উইলদানুম মুখাল্লাদূন, চিরকিশোরেরা তাদের মাঝে ঘুরে ঘুরে আসবে। কিশোরেরা হাতে কী নিয়ে আসবে, তা আছে পরের আয়াতে: পানপাত্র, জগ আর প্রবাহিত ঝর্ণার পেয়ালা (৫৬:১৮)।"
          },
          {
            "en": "At-Tabari names the subject plainly: the youths go round these forerunners whom Allah has brought near in the Gardens of Pleasure. So the verse is not a general picture of Paradise. It continues the description of one group, the forerunners first named at 56:10. That placement shapes the reading. The seated ones do not move; others move around them. Two words then carry the weight of the verse, wildan and mukhalladun, and nearly everything the commentators say about it is an attempt to explain one of those two words.",
            "bn": "কারা সেবা পাবে, তাবারী তা সোজাসুজি বলে দেন: আল্লাহ যে অগ্রগামীদের নিয়ামতে ভরা জান্নাতে নিজের নৈকট্য দিয়েছেন, কিশোরেরা তাদেরই চারপাশে ঘুরবে। কাজেই আয়াতটি জান্নাতের সাধারণ কোনো ছবি নয়। এটি একটি নির্দিষ্ট দলের বর্ণনার ধারাবাহিকতা, যাদের প্রথম উল্লেখ ৫৬:১০ আয়াতে। এই অবস্থান থেকেই পাঠের দিক ঠিক হয়। যারা বসে আছে তারা নড়ে না, অন্যরা তাদের ঘিরে চলাফেরা করে। এরপর আয়াতের পুরো ভার দুটি শব্দের উপর: উইলদান আর মুখাল্লাদূন। তাফসীরকারেরা এ আয়াত নিয়ে যা বলেছেন, তার প্রায় সবই এই দুটির কোনো একটির ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Going Round in Service",
          "bn": "সেবায় ঘুরে ঘুরে আসা"
        },
        "p": [
          {
            "en": "Yatufu describes going round, circulating among people. The commentators say at once what the going round is for. Al-Baghawi glosses it in two words, lil-khidmah, for service. The Muyassar says the same, that youths go round them li-khidmatihim, to serve them, and carries its sentence straight on into the vessels of the next verse. As-Sa'di widens it a little: they go round the people of the Garden to serve them and to see to their needs.",
            "bn": "ইয়াতূফু মানে ঘুরে ঘুরে আসা, মানুষের মাঝে চলাফেরা করা। এই ঘোরাফেরা কিসের জন্য, তাফসীরকারেরা সঙ্গে সঙ্গেই তা বলে দেন। বাগাভী দুই শব্দে ব্যাখ্যা করেন: লিল-খিদমাহ, সেবার জন্য। মুয়াসসারও একই কথা বলে, কিশোরেরা তাদের চারপাশে ঘুরবে লি-খিদমাতিহিম, তাদের সেবা করতে। তারপর বাক্যটি সোজা চলে যায় পরের আয়াতের পানপাত্রের দিকে। সা'দী কথাটা একটু বিস্তৃত করেন: জান্নাতবাসীদের সেবা করতে আর তাদের প্রয়োজন মেটাতে তারা ঘুরে বেড়াবে।"
          },
          {
            "en": "The sources speak of this service only as part of the honour of those who receive it. Al-Qurtubi states the purpose of the scene at the close of his comment: the people of the Garden are in the most complete joy and blessing, and blessing is only completed when servants and youths surround a person. On his reading the verse does not open a separate subject. It finishes a picture of ease that began with the couches and the faces turned towards each other.",
            "bn": "উৎসগুলো এই সেবার কথা বলে কেবল সেবাপ্রাপ্তদের সম্মানের অংশ হিসেবে। কুরতুবী তাঁর ব্যাখ্যার শেষে দৃশ্যটির উদ্দেশ্য বলে দেন। জান্নাতবাসীরা থাকবে পরিপূর্ণ আনন্দ আর নিয়ামতের মধ্যে। আর নিয়ামত তখনই পূর্ণ হয়, যখন সেবক ও কিশোরেরা মানুষকে ঘিরে রাখে। তাঁর পাঠে আয়াতটি নতুন কোনো বিষয় খোলে না। আসন আর মুখোমুখি বসা মুখগুলো দিয়ে স্বস্তির যে ছবি শুরু হয়েছিল, এ আয়াত সেটিকেই পূর্ণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Young, Fair and Hidden",
          "bn": "কম বয়স, রূপ আর আড়াল"
        },
        "p": [
          {
            "en": "Wildan is explained by most of the commentators with another word, ghilman, youths or boys: al-Qurtubi, al-Baghawi and the Muyassar all use it. As-Sa'di describes them rather than defining them: young in years, at the utmost of beauty and radiance. Ibn Kathir's English abridgement renders the phrase immortal boys, and Ma'arif al-Qur'an, whose comment covers 56:15 to 56:17 together, gives the same rendering. The verse itself says nothing more about them.",
            "bn": "বেশির ভাগ তাফসীরকার উইলদান শব্দটি বোঝান আরেকটি শব্দ দিয়ে: গিলমান, অর্থাৎ কিশোর বা বালক। কুরতুবী, বাগাভী আর মুয়াসসার, তিনজনই এ শব্দ ব্যবহার করেছেন। সা'দী সংজ্ঞা না দিয়ে তাদের বর্ণনা দেন: বয়সে ছোট, রূপে আর উজ্জ্বলতায় চূড়ান্ত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে শব্দ দুটির অনুবাদ অমর কিশোর। মাআরিফুল কুরআন ৫৬:১৫ থেকে ৫৬:১৭ পর্যন্ত একসঙ্গে আলোচনা করে, সেখানেও একই অনুবাদ। এর বাইরে আয়াত তাদের সম্পর্কে আর কিছু বলে না।"
          },
          {
            "en": "As-Sa'di then reaches for another verse to describe them, quoting the words ka-annahum lu'lu'un maknun, as though they were hidden pearls. The phrase is from 52:24, where youths of their own go round the people of the Garden. He explains maknun as covered, so that nothing reaches them that would change them. In his comment the hidden pearl and the word mukhalladun point the same way: these youths are kept exactly as they are.",
            "bn": "এরপর সা'দী তাদের বর্ণনায় আরেকটি আয়াতের শব্দ টেনে আনেন: কাআন্নাহুম লু'লুউম মাকনূন, যেন তারা লুকিয়ে রাখা মুক্তা। কথাটি ৫২:২৪ আয়াতের, যেখানে জান্নাতবাসীদের নিজস্ব কিশোরেরা তাদের চারপাশে ঘুরে বেড়ায়। মাকনূনের অর্থ তিনি বলেন ঢেকে রাখা, যাতে বদলে দেওয়ার মতো কিছু তাদের ছুঁতে না পারে। তাঁর ব্যাখ্যায় লুকানো মুক্তা আর মুখাল্লাদূন শব্দ একই দিকে ইশারা করে: এই কিশোরেরা যেমন আছে, ঠিক তেমনই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Age That Never Moves",
          "bn": "যে বয়স আর এগোয় না"
        },
        "p": [
          {
            "en": "Mukhalladun is where the commentators spread out. The shortest gloss is Mujahid's, which at-Tabari gives with its chain through Ibn Abi Najih: la yamutun, they do not die. Al-Qurtubi gives it under Mujahid's name too. At-Tabari's own paraphrase adds a second element: youths of a single age, who do not change and do not die. Al-Baghawi joins three verbs together, they do not die, do not grow old and do not change, and the Muyassar keeps two of them: they do not age and they do not die.",
            "bn": "মুখাল্লাদূন শব্দে এসে তাফসীরকারদের ব্যাখ্যা নানা দিকে ছড়িয়ে পড়ে। সবচেয়ে ছোট ব্যাখ্যাটি মুজাহিদের। তাবারী ইবন আবী নাজীহের সূত্রে তা বর্ণনা করেন: লা ইয়ামূতূন, তারা মরবে না। কুরতুবীও একই ব্যাখ্যা দেন, মুজাহিদের নামেই। তাবারীর নিজের ভাষ্যে আরেকটি দিক যোগ হয়: একই বয়সের কিশোর, যারা বদলায় না, মরেও না। বাগাভী তিনটি ক্রিয়া একসঙ্গে রাখেন: তারা মরবে না, বুড়ো হবে না, বদলাবে না। মুয়াসসার রাখে দুটি: তারা বার্ধক্যে পৌঁছাবে না, মরবেও না।"
          },
          {
            "en": "Others stress age rather than death. Al-Qurtubi reports from al-Hasan and al-Kalbi that they do not grow old and do not change, and he supports it with a line of Imru' al-Qays in which mukhallad describes a fortunate man of few worries, who does not spend his nights in fear. Ibn Kathir, in the Arabic, says they are kept in a single state: they do not grow older than it, do not turn grey and do not change. His English abridgement and Ma'arif al-Qur'an both say they will never grow up, get old or change in shape.",
            "bn": "কেউ কেউ মৃত্যুর চেয়ে বয়সের দিকটিতে জোর দেন। কুরতুবী হাসান আর কালবী থেকে বর্ণনা করেন: তারা বুড়ো হবে না, বদলাবেও না। এর সমর্থনে তিনি ইমরুল কায়সের একটি পঙ্‌ক্তি আনেন। সেখানে মুখাল্লাদ বলা হয়েছে এমন সৌভাগ্যবান মানুষকে, যার দুশ্চিন্তা কম, যাকে ভয়ে ভয়ে রাত কাটাতে হয় না। ইবন কাসীর আরবিতে বলেন, তাদের রাখা হবে একই অবস্থায়: সেখান থেকে তারা বড় হবে না, চুল পাকবে না, বদলাবে না। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ আর মাআরিফুল কুরআন দুটোতেই আছে: তারা কখনো বড় হবে না, বুড়ো হবে না, চেহারাও বদলাবে না।"
          },
          {
            "en": "Two sources tie the meaning to Arabic usage. Al-Baghawi quotes al-Farra': the Arabs say of a man who has grown old without his hair greying, innahu la-mukhallad. At-Tabari cites the same usage without naming al-Farra', and adds that the word is formed from khuld, lasting permanence. Al-Baghawi also reports Ibn Kaysan: youths who are not moved from one state to another. As-Sa'di gathers these strands into one sentence: created for remaining and for permanence, they do not age, do not change, and do not grow beyond the years they have.",
            "bn": "দুটি উৎস অর্থটিকে আরবদের মুখের ভাষার সঙ্গে মিলিয়ে দেখায়। বাগাভী ফাররার কথা উদ্ধৃত করেন: কেউ বয়সে বড় হলো অথচ চুল পাকল না, আরবরা তাকে বলে ইন্নাহূ লা-মুখাল্লাদ। তাবারীও একই ব্যবহারের উল্লেখ করেন, তবে ফাররার নাম নেন না। সঙ্গে যোগ করেন, শব্দটি এসেছে খুলদ থেকে, যার মানে চিরস্থায়িত্ব। বাগাভী ইবন কায়সানের কথাও আনেন: এমন কিশোর, যাদের এক অবস্থা থেকে আরেক অবস্থায় সরানো হয় না। সা'দী সব সুতো এক বাক্যে বাঁধেন: থেকে যাওয়ার জন্য, চিরকালের জন্যই তাদের সৃষ্টি। তারা বুড়ো হয় না, বদলায় না, নিজের বয়স ছাড়িয়েও যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Earrings, Bracelets and Bliss",
          "bn": "কানের দুল, কাঁকন আর স্বাচ্ছন্দ্য"
        },
        "p": [
          {
            "en": "A second line of explanation reads mukhalladun as adornment rather than time. Sa'id ibn Jubayr, reported by both al-Qurtubi and al-Baghawi, says it means muqarratun, wearing earrings. Al-Qurtubi explains that an earring is called khulda, and that a whole set of jewellery goes by the same name. Al-Baghawi gives the verb behind it: khallada jariyatahu, said of adorning a girl with a khuld, which is the earring. At-Tabari records the view without naming anyone, as the saying of others: muqarratun musawwarun, wearing earrings and bracelets.",
            "bn": "ব্যাখ্যার দ্বিতীয় ধারাটি মুখাল্লাদূনকে সময়ের কথা হিসেবে না পড়ে সাজসজ্জার কথা হিসেবে পড়ে। কুরতুবী ও বাগাভী দুজনেই সাঈদ ইবন জুবাইরের মত আনেন: এর মানে মুকাররাতূন, কানে দুল পরা। কুরতুবী বলেন, কানের দুলকে বলা হয় খুলদা, আর পুরো এক প্রস্থ গয়নাকেও একই নামে ডাকা হয়। বাগাভী এর পেছনের ক্রিয়াটি দেখান: খাল্লাদা জারিয়াতাহূ, অর্থাৎ কোনো মেয়েকে খুলদ পরিয়ে সাজানো, আর খুলদ মানে কানের দুল। তাবারী কারও নাম না নিয়ে মতটি লিখেছেন 'অন্যরা বলেছেন' বলে: মুকাররাতূন মুসাওয়ারূন, কানে দুল আর হাতে কাঁকন পরা।"
          },
          {
            "en": "Al-Qurtubi lists further variants under qila, it was said. One is musawwarun, wearing bracelets, with something similar reported from al-Farra' and a line of verse in which women are described as mukhalladat with silver. Another takes muqarratun in the sense of girded, wearing belts. 'Ikrimah gives a different gloss altogether: mukhalladun means mun'amun, kept in comfort and ease. Al-Qurtubi sets these readings side by side with the ones about age and death, and he does not choose among them or say that any one is weaker than the others.",
            "bn": "কুরতুবী 'বলা হয়েছে' শিরোনামে আরও কয়েকটি মত আনেন। একটি হলো মুসাওয়ারূন, হাতে কাঁকন পরা। ফাররা থেকেও এর কাছাকাছি কথা এসেছে, সঙ্গে একটি পঙ্‌ক্তি, যেখানে নারীদের বলা হয়েছে রুপার গয়নায় মুখাল্লাদাত। আরেকটি মতে মুকাররাতূনের মানে কোমরবন্ধ পরা। ইকরিমার ব্যাখ্যা একেবারে ভিন্ন: মুখাল্লাদূন মানে মুনআমূন, আরাম আর স্বাচ্ছন্দ্যে রাখা। কুরতুবী এই মতগুলো বয়স ও মৃত্যুর ব্যাখ্যাগুলোর পাশাপাশি রেখেছেন। কোনোটি বেছে নেননি, কোনোটিকে দুর্বলও বলেননি।"
          },
          {
            "en": "At-Tabari is the one commentator here who weighs the two lines against each other. The more correct reading, he says, is that of those who explained it as not changing and not dying, because that is the more evident of the word's two meanings, and he supports it with the usage about a man who ages without greying. That is his preference, stated as his; the other sources list their glosses without ranking them, and so does this article.",
            "bn": "এখানে একমাত্র তাবারীই দুই ধারার মধ্যে তুলনা করে রায় দেন। তাঁর মতে বেশি সঠিক তাদের কথা, যারা ব্যাখ্যা করেছেন: তারা বদলাবে না, মরবেও না। কারণ শব্দটির দুই অর্থের মধ্যে এটিই বেশি স্পষ্ট। সমর্থনে তিনি আবার আনেন সেই বয়স্ক লোকের কথা, যার চুল পাকেনি। এটি তাঁর পছন্দ, এবং তাঁর পছন্দ হিসেবেই এখানে রইল। বাকি উৎসগুলো ক্রম ঠিক না করে শুধু ব্যাখ্যাগুলো তুলে ধরে, এই প্রবন্ধও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Children Are They?",
          "bn": "তারা কাদের সন্তান?"
        },
        "p": [
          {
            "en": "Who the wildan are is a question on which the commentators recorded several different answers. Al-Qurtubi gives one under qila, it was said: youths of a single age whom Allah brought into being for the people of the Garden, to go round them as He wills, without birth. Ma'arif al-Qur'an calls a related view the preferred opinion: that the youths of Paradise, like its fair maidens, will have been born in Paradise and will be the servants of its people.",
            "bn": "উইলদান কারা, এ প্রশ্নে তাফসীরকারেরা একাধিক ভিন্ন উত্তর লিপিবদ্ধ করেছেন। কুরতুবী 'বলা হয়েছে' বলে একটি মত আনেন: একই বয়সের কিছু কিশোর, যাদের আল্লাহ জান্নাতবাসীদের জন্যই সৃষ্টি করেছেন, জন্ম ছাড়াই, যেন তারা তাঁর ইচ্ছামতো তাদের চারপাশে ঘোরে। মাআরিফুল কুরআন কাছাকাছি একটি মতকে বলে অগ্রগণ্য মত: জান্নাতের হুরদের মতো জান্নাতের কিশোরেরাও জান্নাতেই জন্ম নেবে এবং জান্নাতবাসীদের সেবক হবে।"
          },
          {
            "en": "Al-Qurtubi then reports two views that identify the youths with children of this world. 'Ali ibn Abi Talib and al-Hasan al-Basri: the wildan here are the children of the Muslims who die young, having no good deed and no bad deed. Salman al-Farisi: the children of the polytheists are the servants of the people of the Garden. Right after this al-Qurtubi gives a reason from al-Hasan: they had no good deeds to be rewarded for and no bad deeds to be punished for, so they were placed in this position. He states no preference among these views.",
            "bn": "এরপর কুরতুবী এমন দুটি মত আনেন, যাতে এই কিশোরদের দুনিয়ার শিশুদের সঙ্গে মেলানো হয়েছে। আলী ইবন আবী তালিব (রাঃ) ও হাসান বসরীর মতে, এখানে উইলদান হলো মুসলমানদের সেই সন্তানেরা, যারা ছোট বয়সে মারা যায়, যাদের কোনো নেকিও নেই, গুনাহও নেই। সালমান ফারসী (রাঃ)-এর মতে, মুশরিকদের শিশুরাই জান্নাতবাসীদের সেবক। ঠিক এর পরে কুরতুবী হাসানের একটি যুক্তি আনেন: তাদের এমন নেকি ছিল না যার প্রতিদান দেওয়া হবে, এমন গুনাহও ছিল না যার শাস্তি দেওয়া হবে, তাই তাদের এই অবস্থানে রাখা হয়েছে। এই মতগুলোর কোনোটিকে কুরতুবী অগ্রাধিকার দেননি।"
          },
          {
            "en": "Al-Baghawi reports al-Hasan differently. In his text al-Hasan says they are the children of the people of this world, who had no good deeds to be rewarded for and no bad deeds to be punished for, and that because there is no birth in the Garden they are the servants of its people. So al-Hasan appears in al-Qurtubi with the children of the Muslims and in al-Baghawi with the children of the people of this world, while al-Baghawi's no birth in the Garden and al-Qurtubi's without birth sit differently from Ma'arif's born in Paradise. Each is recorded here as its source gives it, and none is reconciled.",
            "bn": "বাগাভী হাসানের কথা আনেন অন্যভাবে। তাঁর বর্ণনায় হাসান বলেন, এরা দুনিয়াবাসীদের সন্তান। তাদের এমন নেকি ছিল না যার প্রতিদান মিলবে, এমন গুনাহও ছিল না যার শাস্তি হবে। আর জান্নাতে যেহেতু কোনো জন্ম নেই, তাই তারাই জান্নাতবাসীদের সেবক। ফলে কুরতুবীর বর্ণনায় হাসানের নাম আসে মুসলমানদের সন্তানের সঙ্গে, আর বাগাভীর বর্ণনায় দুনিয়াবাসীদের সন্তানের সঙ্গে। বাগাভীর 'জান্নাতে জন্ম নেই' আর কুরতুবীর 'জন্ম ছাড়াই', এ দুটিও মাআরিফের 'জান্নাতে জন্ম নেবে' কথার সঙ্গে মেলে না। প্রতিটি মত এখানে তার উৎস যেভাবে দিয়েছে সেভাবেই রইল, কোনোটিকে অন্যটির সঙ্গে মেলানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Question Open",
          "bn": "প্রশ্নটি খোলা রাখা"
        },
        "p": [
          {
            "en": "This question touches something tender: what becomes of children who die before they can be held to account, including the children of those who did not believe. The verse does not answer it. It speaks of wildan and of their service; the children of believers, or of anyone else, are not named in its words. They come from the reports above, and those reports disagree with one another. Nothing in this article states the fate of any child. Where the commentators differ, the difference stays as they left it.",
            "bn": "প্রশ্নটি খুব স্পর্শকাতর একটি জায়গা ছুঁয়ে যায়: যে শিশুরা হিসাবের বয়সে পৌঁছানোর আগেই মারা যায়, যাদের মধ্যে অবিশ্বাসীদের সন্তানও আছে, তাদের কী হবে। আয়াত এর উত্তর দেয় না। আয়াত বলে শুধু উইলদানের কথা আর তাদের সেবার কথা। মুমিনদের সন্তান হোক বা অন্য কারও, কোনো শিশুর নাম আয়াতের শব্দে নেই। এসব এসেছে উপরের বর্ণনাগুলো থেকে, আর সেগুলো একটি আরেকটির সঙ্গে মেলে না। কোনো শিশুর পরিণতি এই প্রবন্ধ নিশ্চিত করে বলে না। তাফসীরকারদের মতভেদ যেখানে আছে, তাঁরা যেভাবে রেখে গেছেন সেভাবেই রইল।"
          },
          {
            "en": "No commentary consulted here on this verse attaches a sound hadith of the Prophet ﷺ to it. Salman al-Farisi's statement in al-Qurtubi is a Companion's saying, given without a chain or a grading. A report attributing the same content to the Prophet ﷺ was not found in any source consulted for this verse or confirmed on a hadith page, so it is not quoted and nothing rests on it. Ma'arif al-Qur'an says hadith narratives indicate thousands of such servants for each person in Paradise, but names no narration; that too stays unconfirmed.",
            "bn": "এ আয়াতের যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো সহীহ হাদিস এর সঙ্গে যুক্ত করেনি। কুরতুবীতে সালমান ফারসী (রাঃ)-এর যে কথা আছে, সেটি একজন সাহাবীর উক্তি, সেখানে কোনো সনদ বা মান উল্লেখ নেই। একই কথা নবী ﷺ-এর নামে বর্ণিত কোনো রেওয়ায়েত এ আয়াতের কোনো উৎসে পাওয়া যায়নি, কোনো হাদিসের পাতায়ও তা যাচাই হয়নি। তাই তা এখানে উদ্ধৃত হয়নি, কোনো কথাও তার উপর দাঁড়িয়ে নেই। মাআরিফুল কুরআন বলে, হাদিসের বর্ণনা থেকে বোঝা যায় প্রত্যেক জান্নাতবাসীর এমন হাজার হাজার সেবক থাকবে। কিন্তু কোনো বর্ণনার নাম সে দেয় না, তাই সেটিও অযাচাইকৃত রইল।"
          },
          {
            "en": "What the sources share is narrower, and still rich. Youths go round those brought near in order to serve them, and in most of the commentators' own glosses time does not alter them: they do not die, do not age, do not change. On the question of where the youths come from, early scholars gave different answers. A reader loses nothing by holding it as they did, as a matter reported and not settled, and by returning to what the verse plainly says.",
            "bn": "উৎসগুলো যেখানে একমত, সে জায়গাটা ছোট, তবু তাতে অনেক কিছু আছে। কিশোরেরা নৈকট্যপ্রাপ্তদের চারপাশে ঘুরবে তাদের সেবা করতে। আর বেশির ভাগ তাফসীরকারের নিজের ব্যাখ্যায় সময় তাদের গায়ে হাত দেয় না: তারা মরে না, বুড়ো হয় না, বদলায় না। কিশোরেরা কোথা থেকে আসে, সে প্রশ্নে প্রথম দিকের আলেমরা ভিন্ন ভিন্ন উত্তর দিয়েছেন। তাঁরা যেভাবে প্রশ্নটি ধরে রেখেছিলেন, পাঠকও সেভাবে ধরে রাখলে কিছু হারান না: বর্ণিত বিষয় হিসেবে, মীমাংসিত বিষয় হিসেবে নয়। তারপর ফিরে আসা যায় আয়াত যা স্পষ্ট বলে, সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Blessing Is Completed",
          "bn": "নিয়ামত যেখানে পূর্ণ হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's closing sentence gives the verse its point: blessing is completed when a person is surrounded by those who serve him. Set beside 56:15 and 56:16, the picture is of companions seated at ease, facing one another, while what they need is carried round to them. In this world even the person who is served must ask, wait and arrange. The reward of those brought near is drawn partly as rest from that. They are served, by youths whom the commentators describe with dignity and beauty, not with pity.",
            "bn": "কুরতুবীর শেষ বাক্যটিই আয়াতের মূল কথা ধরিয়ে দেয়: সেবা করার মানুষ যখন চারপাশ ঘিরে থাকে, তখনই নিয়ামত পূর্ণ হয়। ৫৬:১৫ ও ৫৬:১৬ আয়াতের পাশে রাখলে ছবিটা দাঁড়ায় এমন: সঙ্গীরা আরামে মুখোমুখি বসে আছে, আর যা দরকার তা ঘুরে ঘুরে তাদের কাছে আসছে। দুনিয়ায় যে সেবা পায়, তাকেও চাইতে হয়, অপেক্ষা করতে হয়, ব্যবস্থা করতে হয়। নৈকট্যপ্রাপ্তদের প্রতিদানের একটি দিক হলো এসব থেকে বিশ্রাম। তাদের সেবা করে এমন কিশোরেরা, যাদের তাফসীরকারেরা বর্ণনা করেছেন মর্যাদা আর সৌন্দর্য দিয়ে, করুণার চোখে নয়।"
          },
          {
            "en": "For a reader here the verse works better as a quiet mirror than as a puzzle. Most people both serve and are served: at home, at work, in shops and kitchens. Those who wait on us grow tired, grow older and change, as we do; the verse promises those brought near a service untouched by any of that. Meanwhile the dignity with which the commentators describe these youths is a reminder of how to treat those who serve us now, and the open question of their origin is a lesson in saying only what the text says.",
            "bn": "এই দুনিয়ার পাঠকের কাছে আয়াতটি সমাধান করার মতো ধাঁধা নয়, বরং নীরব এক আয়না হতে পারে। বেশির ভাগ মানুষ একই সঙ্গে সেবা করে আর সেবা পায়: ঘরে, কর্মস্থলে, দোকানে, রান্নাঘরে। যারা আমাদের সেবা করে, তারা আমাদের মতোই ক্লান্ত হয়, বয়সে বাড়ে, বদলে যায়। আয়াত নৈকট্যপ্রাপ্তদের এমন সেবার ওয়াদা দেয়, যাকে এসবের কিছুই ছোঁয় না। এদিকে তাফসীরকারেরা যে মর্যাদা দিয়ে এই কিশোরদের বর্ণনা করেছেন, তা মনে করিয়ে দেয়, আজ যারা আমাদের সেবা করে তাদের সঙ্গে কেমন আচরণ করা উচিত। আর তাদের উৎস নিয়ে খোলা প্রশ্নটি শেখায়, আয়াত যা বলে শুধু ততটুকুই বলতে।"
          }
        ]
      }
    ]
  },
  "56:19": {
    "sections": [
      {
        "h": {
          "en": "Five Words Close the Cup",
          "bn": "পাঁচ শব্দে পেয়ালার বর্ণনা শেষ"
        },
        "p": [
          {
            "en": "La yusadda'una 'anha wa-la yunzifun: no headache will they have from it, nor will they be drained. Five Arabic words finish a sentence that began two verses earlier. In 56:17 youths made eternal go round those brought near, and 56:18 names what they carry: vessels, pitchers and a cup from a flowing spring. This verse says what that cup does not do. Al-Muyassar, which explains 56:17 to 56:19 as one passage, calls its source a spring of wine running in the Garden, from which their heads do not ache and which does not take away their minds.",
            "bn": "লা ইউসাদ্দাঊনা আনহা ওয়া লা ইউনযিফূন: তা থেকে তাদের মাথাব্যথা হবে না, আর তারা নিঃশেষও হবে না। আরবিতে পাঁচটি শব্দ, আর এতেই শেষ হয় দুই আয়াত আগে শুরু হওয়া বাক্যটি। ৫৬:১৭ আয়াতে চিরকিশোরেরা নৈকট্যপ্রাপ্তদের চারপাশে ঘুরে বেড়ায়, ৫৬:১৮ বলে তাদের হাতে কী: পানপাত্র, কেটলি আর প্রবাহিত ঝর্ণার পেয়ালা। এ আয়াত জানায়, সেই পেয়ালা কী করে না। মুয়াসসার ৫৬:১৭ থেকে ৫৬:১৯ পর্যন্ত একটি অংশ হিসেবে ব্যাখ্যা করে। তার ভাষায় উৎসটি জান্নাতে বয়ে চলা সুরার ঝর্ণা। তা থেকে তাদের মাথা ধরে না, তাদের বুদ্ধিও তা কেড়ে নেয় না।"
          },
          {
            "en": "The verse is built from two negations joined by wa-la, and it describes the drink only by what it lacks. That choice points the listener to a comparison the commentators make at once. As-Sa'di writes that their heads do not ache from it as this world's wine makes its drinker's head ache, and that their minds are not drained by it as happens with this world's wine. Ibn Kathir reads the pair together and adds a turn: their minds stay steady even with its delighting strength and the pleasure it brings. Fruit follows in 56:20.",
            "bn": "আয়াতটি দুটি না-বাচক কথায় গড়া, মাঝে শুধু ওয়া লা। পানীয়টির পরিচয় দেওয়া হয়েছে কেবল তাতে কী নেই, তা দিয়ে। এতে শ্রোতার মন আপনা থেকেই একটা তুলনার দিকে যায়, আর তাফসীরকারেরা সে তুলনা সঙ্গে সঙ্গেই টানেন। সা'দী লেখেন, দুনিয়ার মদ যেমন পানকারীর মাথা ধরিয়ে দেয়, এ পানীয়তে তাদের মাথা ধরবে না। দুনিয়ার মদে যেমন বুদ্ধি লোপ পায়, এতে তেমন হবে না। ইবন কাসীর দুটো কথা একসঙ্গে পড়েন, আর যোগ করেন: এর মনমাতানো তেজ আর এর আনন্দের মাঝেও তাদের বুদ্ধি স্থির থাকে। এরপর ৫৬:২০ আয়াতে আসে ফলমূলের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ache Named From Splitting",
          "bn": "ফাটল থেকে ব্যথার নাম"
        },
        "p": [
          {
            "en": "Yusadda'una is a passive verb from the root s-d-'. Ma'arif al-Qur'an traces it to suda', headache, and adds that this world's wine, taken in quantity, gives its drinker a severe headache and makes him dizzy, while the wine of the Garden is free of such harm. Al-Qurtubi's gloss keeps a picture inside the word: la tansadi'u ru'usuhum, their heads do not split. The same root appears in 30:43, yawma'idhin yassadda'un, that Day they will be divided. The root holds both an ache and a parting, and that will matter in the next section.",
            "bn": "ইউসাদ্দাঊনা কর্মবাচ্য ক্রিয়া, ধাতু স-দ-আ। মাআরিফুল কুরআন একে সুদা' শব্দের সঙ্গে জোড়ে, যার মানে মাথাব্যথা। সেখানে আরও বলা হয়েছে, দুনিয়ার মদ বেশি পান করলে প্রচণ্ড মাথাব্যথা হয়, মাথা ঘোরে। জান্নাতের সুরা এমন ক্ষতি থেকে মুক্ত। কুরতুবীর ব্যাখ্যায় শব্দের ভেতরের ছবিটা টিকে থাকে: লা তানসাদিউ রুঊসুহুম, তাদের মাথা ফেটে যায় না। একই ধাতু এসেছে ৩০:৪৩ আয়াতে, ইয়াওমাইযিন ইয়াস্সাদ্দাঊন, সেদিন তারা আলাদা হয়ে যাবে। ধাতুটির মধ্যে তাই ব্যথাও আছে, বিচ্ছেদও আছে। পরের অংশে এ কথাটা কাজে লাগবে।"
          },
          {
            "en": "At-Tabari's gloss ties the ache to drunkenness: their heads are not made to ache from drinking it so that they grow drunk. He says the people of interpretation held the same, and gives the early glosses with their chains. Sa'id ibn Jubayr: their heads do not ache. Qatada, by two routes: there is no head pain in it, and their heads do not ache. Mujahid, through Mansur: their heads do not ache. Ad-Dahhak: it means pain of the head. Ibn Kathir lists the same reading from Mujahid, 'Ikrima, Sa'id ibn Jubayr, 'Atiyya, Qatada and as-Suddi.",
            "bn": "তাবারীর ব্যাখ্যায় মাথাব্যথা আর মাতলামি এক সুতোয় বাঁধা: তা পান করে তাদের মাথা ধরে না যে তারা মাতাল হয়ে পড়বে। তিনি বলেন, ব্যাখ্যাকারেরা এ কথাই বলেছেন, তারপর সনদসহ পূর্বসূরিদের ব্যাখ্যা আনেন। সাঈদ ইবন জুবাইর বলেন, তাদের মাথা ধরে না। কাতাদা থেকে দুই সূত্রে: এতে মাথার কোনো যন্ত্রণা নেই, আর তাদের মাথা ধরে না। মানসূরের সূত্রে মুজাহিদ বলেন, তাদের মাথা ধরে না। দাহহাক বলেন, এর মানে মাথার ব্যথা। ইবন কাসীর এই একই ব্যাখ্যা আনেন মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, আতিয়্যা, কাতাদা ও সুদ্দী থেকে।"
          },
          {
            "en": "One small word carries the phrase: 'anha, from it. At-Tabari unfolds it as 'an shurbiha, and al-Qurtubi and al-Baghawi as min shurbiha, both meaning from drinking it. The ache is denied at its source. The verse does not say the drinkers are soothed afterwards or that the pain passes quickly; it says the drinking itself produces none. Al-Qurtubi puts the point in a single line, and it is the best summary any of the commentators gives: it is pleasure without harm, unlike the drink of this world.",
            "bn": "পুরো কথাটা ঝুলে আছে একটি ছোট্ট শব্দে: আনহা, তা থেকে। তাবারী এর ব্যাখ্যা করেন আন শুরবিহা বলে, কুরতুবী ও বাগাভী মিন শুরবিহা বলে। দুটোরই অর্থ, তা পান করার ফলে। অর্থাৎ ব্যথাকে নাকচ করা হয়েছে একেবারে গোড়াতেই। আয়াত বলছে না যে পরে ব্যথা সেরে যাবে বা তাড়াতাড়ি কমে যাবে। বলছে, পান করা থেকেই কোনো ব্যথা জন্মায় না। কুরতুবী পুরো কথাটা এক লাইনে বলে দেন, আর তাফসীরকারদের মধ্যে এটাই সবচেয়ে গোছানো সারকথা: এ এক কষ্টহীন আনন্দ, দুনিয়ার পানীয়ের মতো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Reading of Parting",
          "bn": "মুজাহিদের বিচ্ছেদের পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi alone, among the commentaries fetched for this verse, reports a different vowelling. Mujahid, he writes, read la yassadda'una, in the sense of la yatasadda'una, they do not part from each other, and he compares it with yawma'idhin yassadda'un in 30:43. On that reading the negation concerns the company rather than the head: those who drink together are not scattered from their gathering. Al-Qurtubi gives it as Mujahid's reading and says nothing about who else read it or how it was received.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার মধ্যে কেবল কুরতুবী ভিন্ন এক উচ্চারণের খবর দেন। তিনি লেখেন, মুজাহিদ পড়েছেন লা ইয়াস্সাদ্দাঊনা, অর্থাৎ লা ইয়াতাসাদ্দাঊনা: তারা একে অপরের কাছ থেকে আলাদা হয়ে যায় না। এর তুলনা হিসেবে তিনি ৩০:৪৩ আয়াতের ইয়াওমাইযিন ইয়াস্সাদ্দাঊন উল্লেখ করেন। এই পাঠে না-বাচক কথাটা মাথা নিয়ে নয়, মজলিস নিয়ে: যারা একসঙ্গে পান করছে, তারা মজলিস ছেড়ে ছড়িয়ে পড়ে না। কুরতুবী একে মুজাহিদের পাঠ বলেই উল্লেখ করেন। আর কে এভাবে পড়েছেন বা পাঠটি কতটা গৃহীত হয়েছিল, সে বিষয়ে কিছু বলেন না।"
          },
          {
            "en": "Two cautions keep the report in its place. It is not among the readings at-Tabari discusses for this verse, where the only difference among the reciters he records concerns the last word. And at-Tabari's own chain from Mujahid, through Sufyan and Mansur, gives Mujahid's gloss as the ordinary one: their heads do not ache. This article records al-Qurtubi's report as a report and does not set it beside the received recitation. What it does show is how much a single root could carry for the earliest readers of the Qur'an.",
            "bn": "দুটি সতর্কতা খবরটিকে তার জায়গায় রাখে। প্রথমত, এ আয়াতে তাবারী যে পাঠভেদের আলোচনা করেন, তাতে এটি নেই। তাঁর বর্ণনায় কারীদের মতভেদ কেবল শেষ শব্দটি নিয়ে। দ্বিতীয়ত, সুফিয়ান ও মানসূরের সূত্রে তাবারী মুজাহিদের যে ব্যাখ্যা আনেন, তা সাধারণ ব্যাখ্যাই: তাদের মাথা ধরে না। তাই এই লেখা কুরতুবীর বর্ণনাকে কেবল বর্ণনা হিসেবেই রাখছে, প্রচলিত তিলাওয়াতের পাশে বসাচ্ছে না। তবে এটুকু বোঝা যায়, কুরআনের প্রথম যুগের পাঠকদের কাছে একটি ধাতু কত অর্থ বহন করতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatha or Kasra on the Zay",
          "bn": "যায়ে যবর, না যের"
        },
        "p": [
          {
            "en": "The second negation is where the reciters divide. At-Tabari reports that most reciters of Madina and Basra read yunzafuna, with a fatha on the zay, and took it to mean that their minds are not drained away. Most reciters of Kufa read yunzifuna, with a kasra, meaning that their drink does not run out. Al-Baghawi notes the same split in a short bracket: they do not become drunk, if it is read with the fatha, and whoever reads the kasra takes it as their drink not running out. The text printed with this verse here carries the kasra.",
            "bn": "দ্বিতীয় না-বাচক কথাটিতে এসে কারীদের পাঠ দুই ভাগ হয়ে যায়। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন ইউনযাফূনা, যায়ে যবর দিয়ে। তাঁরা এর অর্থ নিয়েছেন, তাদের বুদ্ধি নিঃশেষ হয় না। কূফার অধিকাংশ কারী পড়েছেন ইউনযিফূনা, যায়ে যের দিয়ে। তখন অর্থ দাঁড়ায়, তাদের পানীয় ফুরিয়ে যায় না। বাগাভীও ছোট্ট এক বন্ধনীতে একই ভাগের কথা বলেন: যবর দিয়ে পড়লে মানে, তারা মাতাল হয় না। আর যে যের দিয়ে পড়ে, তার কাছে মানে, তাদের পানীয় শেষ হয় না। এখানে আয়াতটির যে লিপি ছাপা আছে, তাতে যের।"
          },
          {
            "en": "Al-Qurtubi reports the Kufan reading in the same way and widens its meaning: their drink does not run out and their wine does not come to an end. For the fatha reading he glosses that they do not become drunk so that their minds go, and refers the reader back to his discussion in as-Saffat. At-Tabari also points back to as-Saffat. There, he says, he has already set out how the interpreters differed and stated what he holds correct, so he need not repeat it. In as-Saffat the matching words come in 37:47.",
            "bn": "কুরতুবীও কূফার পাঠ একইভাবে উল্লেখ করেন, আর তার অর্থ একটু বিস্তৃত করেন: তাদের পানীয় ফুরায় না, তাদের সুরাও শেষ হয় না। যবরের পাঠের ব্যাখ্যায় তিনি বলেন, তারা এমন মাতাল হয় না যে বুদ্ধি চলে যায়। এর বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা সাফফাতে ফেরত পাঠান। তাবারীও সূরা সাফফাতের দিকে ইঙ্গিত করেন। তাঁর ভাষায়, সেখানে তিনি ব্যাখ্যাকারদের মতভেদ আর নিজের কাছে সঠিক মত দুটোই বলে দিয়েছেন, তাই এখানে আর পুনরাবৃত্তি দরকার নেই। সূরা সাফফাতে মিলে যাওয়া শব্দগুলো এসেছে ৩৭:৪৭ আয়াতে।"
          },
          {
            "en": "His verdict for this verse is plain. Both are known readings, sound in meaning, and whichever of them a reader recites, he is right. He adds that the interpreters differed over the meaning just as the reciters differed over the vowel, and that he will quote some of them here so that no one thinks the meaning in this place differs from the meaning there. This article follows him in naming both readings and settling neither. One gives a mind that is never emptied, the other a cup that is never emptied.",
            "bn": "এ আয়াতে তাবারীর রায় পরিষ্কার। দুটোই পরিচিত পাঠ, দুটোরই অর্থ সঠিক। যে কারী যেটাই পড়ুক, সে ঠিকই পড়েছে। তিনি যোগ করেন, কারীরা যেমন স্বরচিহ্নে ভিন্ন হয়েছেন, ব্যাখ্যাকারেরাও তেমনি অর্থে ভিন্ন হয়েছেন। কেউ যেন না ভাবে এখানকার অর্থ সেখানকার অর্থ থেকে আলাদা, তাই তিনি এখানেও কয়েকজনের কথা উদ্ধৃত করবেন। এই লেখাও তাঁর পথ ধরে দুটি পাঠেরই নাম নিচ্ছে, কোনোটির পক্ষে রায় দিচ্ছে না। একটি পাঠে বুদ্ধি কখনো খালি হয় না, অন্যটিতে পেয়ালা কখনো খালি হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Well Drawn to the Bottom",
          "bn": "তলা পর্যন্ত সেঁচা কুয়া"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains the root nazf through an image: a well is said to be emptied this way when all its water has been drawn out of it. Here, it says, the meaning is that the spring of a person's mind or senses runs dry. For the Kufan sense al-Qurtubi cites a line of verse: by my life, whether you ran dry or sobered up, what poor drinking companions you were, family of Abjar (our translation). The verb there is anzaftum, you ran dry, set against sobering up, and he offers it for drink that runs out.",
            "bn": "মাআরিফুল কুরআন নাযফ ধাতুটি বোঝায় একটি ছবি দিয়ে: কুয়ার সব পানি তুলে ফেলে সেটা খালি হয়ে গেলে এ শব্দ বলা হয়। সেখানে বলা হয়েছে, এ আয়াতে মানে হলো মানুষের বুদ্ধি বা চেতনার ঝর্ণা শুকিয়ে যাওয়া। কূফার পাঠের অর্থের পক্ষে কুরতুবী একটি কবিতার চরণ আনেন: আমার জীবনের কসম, তোমাদের পানীয় ফুরিয়ে যাক কিংবা তোমরা হুঁশে ফিরে আসো, হে আবজারের বংশ, পানের সঙ্গী হিসেবে তোমরা ছিলে বড়ই মন্দ (আমাদের অনুবাদ)। চরণটির ক্রিয়া আনযাফতুম, হুঁশে ফেরার বিপরীতে রাখা। কুরতুবী একে পানীয় ফুরিয়ে যাওয়ার অর্থের প্রমাণ হিসেবে দেন।"
          },
          {
            "en": "For the fatha sense at-Tabari gives the early glosses with their chains. Sa'id ibn Jubayr and Mujahid: their minds are not drained; in a second wording from Mujahid, their minds do not go. Ad-Dahhak says the same. Qatada words it as a struggle that never happens: no one is overpowered in his mind. Ibn Kathir reports from the same early group that it does not take their minds away, and adds the line already met above: their minds stay steady with its delighting strength. The image of the emptied well fits both readings.",
            "bn": "যবরের পাঠের অর্থে তাবারী সনদসহ পূর্বসূরিদের ব্যাখ্যা আনেন। সাঈদ ইবন জুবাইর ও মুজাহিদ বলেন, তাদের বুদ্ধি নিঃশেষ হয় না। মুজাহিদ থেকে আরেক বর্ণনায় আছে, তাদের বুদ্ধি চলে যায় না। দাহহাকও একই কথা বলেন। কাতাদা কথাটা বলেন এমন এক লড়াইয়ের ভাষায়, যা কখনো ঘটে না: কারও বুদ্ধি পরাস্ত হয় না। ইবন কাসীর একই পূর্বসূরিদের থেকে আনেন, তা তাদের বুদ্ধি কেড়ে নেয় না। সঙ্গে আগের সেই কথাটিও: এর মনমাতানো তেজের মাঝেও তাদের বুদ্ধি স্থির থাকে। খালি কুয়ার ছবিটা দুই পাঠেই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Name, None of the Harm",
          "bn": "নাম এক, ক্ষতির ছিটেফোঁটাও নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both relay, from ad-Dahhak, a statement of Ibn 'Abbas (RA) that counts the harms which come with wine and says Allah described the wine of the Garden as free of them. The texts fetched here give it no chain beyond the words ad-Dahhak reported from Ibn 'Abbas, and neither commentator grades it. It is a Companion's remark, not words of the Prophet ﷺ, and it is mentioned here only as part of how the commentators read the verse. Nothing in this article rests on it.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি উক্তি আনেন। তাতে মদের সঙ্গে আসা ক্ষতিগুলো গোনা হয়েছে, আর বলা হয়েছে, আল্লাহ জান্নাতের সুরাকে সেগুলো থেকে মুক্ত বলে বর্ণনা করেছেন। এখানে আনা তাফসীরগুলোতে 'দাহহাক ইবন আব্বাস থেকে বর্ণনা করেছেন', এটুকু ছাড়া এর আর কোনো সনদ নেই। দুজনের কেউ এর মান নিয়েও কিছু বলেননি। এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। তাফসীরকারেরা আয়াতটি কীভাবে পড়েছেন, তার অংশ হিসেবেই কেবল এর উল্লেখ। এই লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "As-Sa'di draws a broader rule from the verse itself. Every kind of bliss in the Garden whose kind also exists in this world, he writes, is found there without any blight. He cites 47:15, which promises rivers of water unaltered, of milk whose taste never changes, of wine delicious to those who drink, and of purified honey. Here, he says, Allah has mentioned the Garden's wine and denied it every blight found in this world. The verse shows the pattern in one example: the name is shared, the harm is not.",
            "bn": "সা'দী আয়াত থেকেই একটি বড় নিয়ম বের করেন। তিনি লেখেন, জান্নাতের যত নিয়ামতের জাত দুনিয়াতেও আছে, জান্নাতে তার কোনোটিতেই কোনো দোষ থাকবে না। প্রমাণ হিসেবে তিনি ৪৭:১৫ আয়াত আনেন। সেখানে প্রতিশ্রুতি আছে এমন পানির নদীর, যা বিকৃত হয় না। এমন দুধের নদীর, যার স্বাদ বদলায় না। পানকারীদের জন্য সুস্বাদু সুরার নদীর, আর পরিশোধিত মধুর নদীর। তিনি বলেন, এখানে আল্লাহ জান্নাতের সুরার কথা বলেছেন, আর দুনিয়ার সুরায় যত দোষ থাকে, সবই তা থেকে নাকচ করেছেন। নাম এক, কিন্তু ক্ষতির ভাগ নেই।"
          },
          {
            "en": "The Qur'an says something close to this of the Garden's cup in as-Saffat. In 37:45 to 37:47 a cup from a flowing spring is passed round, white and delicious to the drinkers: la fiha ghawlun wa-la hum 'anha yunzafun, no bad effect is there in it, nor from it will they be drained. Two surahs, two lists of what is absent, and the same last word. Al-Qurtubi's short gloss on this verse could stand over both passages: pleasure without harm.",
            "bn": "সূরা সাফফাতেও জান্নাতের পেয়ালা নিয়ে কুরআন প্রায় একই কথা বলে। ৩৭:৪৫ থেকে ৩৭:৪৭ আয়াতে প্রবাহিত ঝর্ণার পেয়ালা ঘুরে ঘুরে পরিবেশন করা হয়, সাদা আর পানকারীদের জন্য সুস্বাদু: লা ফীহা গাওলুন ওয়া লা হুম আনহা ইউনযাফূন, তাতে কোনো ক্ষতিকর কিছু নেই, আর তা থেকে তারা নিঃশেষও হবে না। দুই সূরা, দুই জায়গায় কী নেই তার তালিকা, আর শেষ শব্দটা একই। এ আয়াতে কুরতুবীর ছোট্ট ব্যাখ্যাটি দুই জায়গার উপরই শিরোনাম হতে পারে: কষ্টহীন আনন্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden Here, Kept There",
          "bn": "এখানে হারাম, সেখানে জমা"
        },
        "p": [
          {
            "en": "None of this softens what the Qur'an says about wine in this life. In 5:90 khamr is named with gambling, stone altars and divining arrows as defilement from the work of Satan, and the believers are told to avoid it. The verse in al-Waqi'ah describes a drink of the Garden, given to those brought near, and 56:24 calls all of it a reward for what they used to do. It is a promise to the obedient. It gives no permission to drink anything that intoxicates now, and no argument that this world's wine is harmless in small amounts.",
            "bn": "এসব কথা দুনিয়ার মদ সম্পর্কে কুরআনের বিধানকে একটুও নরম করে না। ৫:৯০ আয়াতে মদকে জুয়া, মূর্তির বেদি আর ভাগ্য নির্ধারণের তীরের সঙ্গে এক কাতারে রেখে শয়তানের কাজের নোংরামি বলা হয়েছে, আর মুমিনদের তা বর্জন করতে বলা হয়েছে। সূরা ওয়াকিআর এ আয়াত বর্ণনা করছে জান্নাতের এক পানীয়, যা নৈকট্যপ্রাপ্তদের দেওয়া হবে। ৫৬:২৪ আয়াত এই সবকিছুকে বলেছে তাদের আমলের প্রতিদান। এটি অনুগতদের জন্য প্রতিশ্রুতি। এখন নেশা জাগায় এমন কিছু পান করার কোনো অনুমতি এতে নেই। দুনিয়ার মদ অল্প পরিমাণে নির্দোষ, এমন যুক্তিও এখান থেকে বের হয় না।"
          },
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to it. A general narration, not tied to this verse, keeps the two drinks apart in plain terms. In Sahih al-Bukhari (5575), from Ibn 'Umar: Allah's Messenger (ﷺ) said, \"Whoever drinks alcoholic drinks in the world and does not repent (before dying), will be deprived of it in the Hereafter.\" The verse and the hadith point the same way. The cup described in 56:19 is kept for those who held back from the forbidden one, and the words about repentance show that the way back stays open while life lasts.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়, দুই পানীয়কে পরিষ্কার আলাদা করে দেয়। সহীহ বুখারীতে (৫৫৭৫) ইবন উমার (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন: \"যে দুনিয়াতে মদ পান করে, তারপর তা থেকে তওবা করে না, আখিরাতে তাকে তা থেকে বঞ্চিত করা হবে\" (আমাদের অনুবাদ)। আয়াত আর হাদীস একই দিকে ইশারা করে। ৫৬:১৯ আয়াতে বর্ণিত পেয়ালা তাদের জন্য জমা, যারা হারাম পেয়ালা থেকে নিজেকে সরিয়ে রেখেছে। আর হাদীসে তওবার উল্লেখ বলে দেয়, জীবন থাকতে ফেরার পথ খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Joy That Leaves No Ache",
          "bn": "যে আনন্দ ব্যথা রেখে যায় না"
        },
        "p": [
          {
            "en": "Read slowly, the verse also says something about the pleasures of this life. A pleasure can be measured by what it leaves behind. This world's drink, as the commentators describe it, takes the head and then the mind; the Garden's leaves both untouched and keeps its delight. Even lawful pleasures here can be taken in a way that aches afterwards: food past need, nights without sleep, company that clouds judgement. The verse offers a quiet test for all of them: does this leave me clearer, or does it drain me?",
            "bn": "ধীরে পড়লে আয়াতটি দুনিয়ার আনন্দ নিয়েও কিছু বলে। কোনো আনন্দকে মাপা যায় সে পেছনে কী রেখে যায়, তা দিয়ে। তাফসীরকারদের বর্ণনায় দুনিয়ার মদ প্রথমে মাথা, তারপর বুদ্ধি কেড়ে নেয়। জান্নাতের পানীয় দুটোকেই অক্ষত রাখে, অথচ তার স্বাদ পুরোপুরি থাকে। এখানে হালাল আনন্দও এমনভাবে নেওয়া যায় যে পরে ব্যথা থেকে যায়: প্রয়োজনের বেশি খাওয়া, নির্ঘুম রাত, এমন সঙ্গ যা বিচারবুদ্ধি ঘোলা করে দেয়। আয়াতটি এ সবের জন্য একটি নিঃশব্দ পরীক্ষা দেয়: এটা কি আমাকে আরও পরিষ্কার করে, নাকি নিঃশেষ করে দেয়?"
          },
          {
            "en": "The gathering in these verses is shared by all who sit in it. Those brought near recline facing each other in 56:16, they are served together, and the cup costs none of them their reason. The verses that follow keep building the picture, with companions likened to hidden pearls in 56:22 and 56:23 and, in 56:25, a further thing they will not hear there. Whoever hopes to sit in that gathering can begin to practise it now: pleasures that keep the mind clear, company that brings people closer, and a hand kept back from the cup that is forbidden here.",
            "bn": "এ আয়াতগুলোর মজলিস সবার একসঙ্গে। ৫৬:১৬ আয়াতে নৈকট্যপ্রাপ্তরা মুখোমুখি হেলান দিয়ে বসে, তাদের একসঙ্গে পরিবেশন করা হয়, আর পেয়ালা কারও বুদ্ধি কেড়ে নেয় না। পরের আয়াতগুলো ছবিটাকে আরও পূর্ণ করে। ৫৬:২২ ও ৫৬:২৩ আয়াতে লুকিয়ে রাখা মুক্তোর মতো সঙ্গিনীদের কথা, আর ৫৬:২৫ আয়াতে সেখানে আরেকটি জিনিসের কথা, যা তারা শুনবে না। যে সেই মজলিসে বসার আশা রাখে, সে এখন থেকেই তার অনুশীলন শুরু করতে পারে। এমন আনন্দ, যা বুদ্ধি পরিষ্কার রাখে। এমন সঙ্গ, যা মানুষকে কাছে আনে। আর এখানে হারাম পেয়ালা থেকে গুটিয়ে রাখা হাত।"
          }
        ]
      }
    ]
  },
  "56:21": {
    "sections": [
      {
        "h": {
          "en": "Meat Follows the Fruit",
          "bn": "ফলের পরে পাখির গোশত"
        },
        "p": [
          {
            "en": "Wa-lahmi tayrin mimma yashtahun: and the meat of birds, from whatever they desire. The verse sits inside the passage on the foremost, those brought near, and from 56:15 that passage lists what they are given. They sit on woven couches facing each other; youths who do not age go round them (56:17) with cups, pitchers and a drink from a flowing spring (56:18) that brings no headache and no loss of mind (56:19), and fruit of what they choose (56:20). This verse adds meat.",
            "bn": "ওয়া লাহমি তাইরিম মিম্মা ইয়াশতাহূন: আর পাখির গোশত, যা তাঁদের মন চায়। আয়াতটি অগ্রগামী, অর্থাৎ নৈকট্যপ্রাপ্তদের প্রসঙ্গের ভেতরে। ৫৬:১৫ থেকে সেখানে গোনা হচ্ছে তাঁদের কী কী দেওয়া হবে। তাঁরা মুখোমুখি বসবেন কারুকাজ করা আসনে। চির কিশোররা তাঁদের চারপাশে ঘুরবে (৫৬:১৭), হাতে পানপাত্র, কেটলি আর ঝর্ণার প্রবাহিত পানীয় (৫৬:১৮)। সে পানীয়তে মাথা ধরে না, বুদ্ধিও লোপ পায় না (৫৬:১৯)। সঙ্গে থাকবে তাঁদের বেছে নেওয়া ফল (৫৬:২০)। এ আয়াত তালিকায় যোগ করে গোশত।"
          },
          {
            "en": "Two more verses complete the list. The next, 56:22 and 56:23, names companions likened to hidden pearls, and 56:24 closes it all as a reward for what they used to do. This article keeps to the four words of 56:21. The serving youths and the companions have their own pages at 56:17 and 56:22, and the fruit of 56:20 is only pointed to here. What follows is the grammar, the commentators' glosses, one graded hadith and the reports that must be held at a distance.",
            "bn": "তালিকা পূর্ণ হয় আরও দুই জায়গায়। ৫৬:২২ ও ৫৬:২৩ আয়াতে আসে লুকিয়ে রাখা মুক্তোর মতো সঙ্গিনীদের কথা, আর ৫৬:২৪ সবকিছুকে বলে তাঁদের আমলের প্রতিদান। এ লেখা ৫৬:২১-এর চারটি শব্দের মধ্যেই থাকবে। সেবায় নিয়োজিত কিশোর আর সঙ্গিনীদের আলোচনা আছে ৫৬:১৭ ও ৫৬:২২-এর আলাদা পাতায়। ৫৬:২০-এর ফলের দিকে এখানে শুধু ইশারা করা হবে। সামনে আছে ব্যাকরণ, তাফসীরকারদের ব্যাখ্যা, মান উল্লেখসহ একটি হাদীস, আর সেই বর্ণনাগুলো যাদের দূরত্ব রেখে দেখতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried In by Serving Hands",
          "bn": "সেবকের হাতে আনা খাবার"
        },
        "p": [
          {
            "en": "Lahm, meat, is in the genitive, and so is fakiha, fruit, in the verse before. Both continue the chain that began with bi-akwabin, with cups, in 56:18: the youths go round them with cups, and with fruit, and with meat. At-Tabari says exactly this: and they also go round them with the meat of birds, of the birds their souls desire. His word also points back to the servers of 56:17. The meat is not something the people of the Garden go and fetch; it is brought to them.",
            "bn": "লাহম, অর্থাৎ গোশত, শব্দটি যেরযুক্ত। আগের আয়াতের ফাকিহা, অর্থাৎ ফলও তাই। দুটোই জুড়ে আছে ৫৬:১৮-এর বি-আকওয়াবিন, মানে পানপাত্র নিয়ে, কথাটির সঙ্গে। কিশোররা তাঁদের চারপাশে ঘুরবে পানপাত্র নিয়ে, ফল নিয়ে, গোশত নিয়ে। তাবারী ঠিক এ কথাই বলেন: তারা আরও ঘুরবে পাখির গোশত নিয়ে, সেই পাখির, যা তাঁদের মন চায়। তাঁর ব্যাখ্যা ফিরে যায় ৫৬:১৭-এর সেবকদের কাছে। জান্নাতবাসীকে গোশত খুঁজে আনতে যেতে হবে না, তা তাঁদের কাছে পৌঁছে দেওয়া হবে।"
          },
          {
            "en": "Al-Muyassar, which reads 56:20 to 56:24 as one passage, names the servers outright: the boys go round them with the fruit they choose and with the meat of birds their souls long for. Ibn Kathir, who also takes 56:20 and 56:21 together, glosses the first half the same way: they go round them with whatever fruit they choose. Three commentators therefore read the meat as served, the last item carried by the same hands that carried the cups. On this there is no disagreement among the sources fetched.",
            "bn": "মুয়াসসার ৫৬:২০ থেকে ৫৬:২৪ একটি প্রসঙ্গ হিসেবে পড়ে এবং সেবকদের নাম সরাসরি বলে দেয়: কিশোররা তাঁদের চারপাশে ঘুরবে বেছে নেওয়া ফল আর মনের চাহিদামতো পাখির গোশত নিয়ে। ইবন কাসীরও ৫৬:২০ ও ৫৬:২১ একসঙ্গে ধরেন। প্রথম অংশের ব্যাখ্যায় তিনিও বলেন, তারা ঘুরবে তাঁদের পছন্দের ফল নিয়ে। তাহলে তিনজন তাফসীরকারের কাছেই গোশত পরিবেশন করা খাবার। যে হাত পানপাত্র এনেছিল, সেই হাতেই আসে তালিকার শেষ খাবার। যেসব তাফসীর এখানে দেখা হয়েছে, তাদের মধ্যে এ নিয়ে কোনো মতভেদ নেই।"
          },
          {
            "en": "Tayr, birds, is left unnamed. The verse gives no species, no size and no number, and the indefinite noun leaves the field open. Mimma joins min and ma: from among what. The sentence does not promise every bird there is; it promises birds drawn from whatever they desire, so the boundary is set by the wanting, not by a menu. Yashtahun, they desire, comes from shahwa, appetite, and it is the last word of the verse. The list of food ends on the people who eat it.",
            "bn": "তাইর, অর্থাৎ পাখি, শব্দটির কোনো নাম-পরিচয় নেই। কোন প্রজাতি, কত বড়, কয়টি, আয়াত কিছুই বলে না। অনির্দিষ্ট শব্দটা ক্ষেত্রটা খোলা রাখে। মিম্মা হলো মিন আর মা মিলে: যা থেকে। আয়াত দুনিয়ার সব পাখির ওয়াদা করছে না। ওয়াদা করছে তাঁদের চাওয়া থেকে বেছে আনা পাখির। সীমা টানে মনের চাওয়া, কোনো তালিকা নয়। ইয়াশতাহূন মানে তারা চায়, শব্দটি এসেছে শাহওয়া থেকে, যার অর্থ রুচি বা আকাঙ্ক্ষা। এটিই আয়াতের শেষ শব্দ। খাবারের তালিকা থামে যাঁরা খাবেন তাঁদের কাছে এসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen Fruit, Desired Meat",
          "bn": "বাছাই করা ফল, মনের চাওয়া গোশত"
        },
        "p": [
          {
            "en": "Set 56:20 and 56:21 side by side and they are built alike: a food, then mimma, then a verb. Fruit comes from what they yatakhayyarun, select; meat from what they yashtahun, desire. Ibn Kathir draws a ruling from the first half: the verse, he says, is evidence that it is permitted to eat fruit by picking among it. The narrations he adds in support concern fruit and belong with 56:20, so they are left there; the same goes for a dream report he places beside the fruit.",
            "bn": "৫৬:২০ আর ৫৬:২১ পাশাপাশি রাখলে দেখা যায় দুটো একই ছাঁচে গড়া: প্রথমে একটি খাবার, তারপর মিম্মা, তারপর একটি ক্রিয়া। ফল আসে তাঁরা যা ইয়াতাখাইয়ারূন, অর্থাৎ বেছে নেন, তা থেকে। গোশত আসে তাঁরা যা ইয়াশতাহূন, অর্থাৎ মন চায়, তা থেকে। ইবন কাসীর প্রথম অংশ থেকে একটি বিধান বের করেন। তাঁর মতে আয়াতটি প্রমাণ করে, ফলের মধ্য থেকে বেছে বেছে খাওয়া জায়েয। সমর্থনে তিনি যেসব বর্ণনা আনেন, সেগুলো ফল নিয়ে, তাই সেগুলোর জায়গা ৫৬:২০। ফলের পাশে রাখা একটি স্বপ্নের বর্ণনার বেলায়ও একই কথা।"
          },
          {
            "en": "Why the verb changes from selecting to desiring, none of the commentators fetched for this verse says, and this article will not invent a reason. What can be said is only what the words carry. One verb names a choice made among things already laid out; the other names an appetite that rises in the self. Taken together, the two verses cover both ways a person comes to food: picking from what is in front of him, and wanting what is not yet there.",
            "bn": "বেছে নেওয়া থেকে মনের চাওয়ায় ক্রিয়াটি কেন বদলাল, এ আয়াতের জন্য দেখা কোনো তাফসীরকার তা বলেননি। এ লেখাও নিজে থেকে কোনো কারণ বানাবে না। বলা যায় শুধু শব্দ যা বহন করে, ততটুকু। একটি ক্রিয়া বোঝায় সামনে সাজানো জিনিসের মধ্য থেকে বাছাই। অন্যটি বোঝায় ভেতর থেকে জেগে ওঠা রুচি। দুই আয়াত মিলে খাবারের কাছে মানুষের পৌঁছানোর দুটো পথই ধরে রাখে। একটি হলো সামনে যা আছে তা থেকে তুলে নেওয়া, অন্যটি হলো যা এখনো আসেনি তা চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Kind, Any Way Prepared",
          "bn": "যে পাখি, যেভাবে রান্না"
        },
        "p": [
          {
            "en": "As-Sa'di spells out how wide the promise runs. From every kind of bird they desire, he writes, and from whatever sort of its meat they want, and if they wish it roasted, or cooked, or otherwise. His gloss opens three doors at once: the kind of bird, the part of it, and the way it is prepared. None of these is named in the verse, and he does not name them either; he only says that each is left to their wish.",
            "bn": "ওয়াদাটা কতটা প্রশস্ত, সা'দী তা খুলে বলেন। তাঁর ভাষায়: যে জাতের পাখি তাঁরা চান, তার গোশতের যে অংশ তাঁরা চান, আর চাইলে ভুনা, চাইলে রান্না করা, কিংবা অন্য কোনোভাবে। তাঁর ব্যাখ্যা একসঙ্গে তিনটি দরজা খুলে দেয়: পাখির জাত, গোশতের অংশ আর রান্নার ধরন। আয়াতে এর কোনোটিরই নাম নেই, সা'দীও নাম দেন না। তিনি শুধু বলেন, প্রতিটি বিষয় তাঁদের ইচ্ছার উপর ছেড়ে দেওয়া।"
          },
          {
            "en": "At-Tabari and al-Muyassar place the desire in the same spot: in the nafs, the self. At-Tabari speaks of the birds tashtahihi nufusuhum, which their souls desire; al-Muyassar of what targhabu fihi nufusuhum, what their souls long for. The phrasing matters. The measure of the dish is not a cook's plan or a fixed portion but the inner wish of the one who will eat it. In this world appetite has to ask permission; in the Garden it is the measure.",
            "bn": "তাবারী আর মুয়াসসার চাওয়াটাকে রাখেন একই জায়গায়, নফসে, অর্থাৎ অন্তরে। তাবারী বলেন সেই পাখির কথা, যা তাঁদের নফস চায়। মুয়াসসার বলে, যার প্রতি তাঁদের নফস আগ্রহী। কথাটা গুরুত্বপূর্ণ। থালার মাপ ঠিক করে না কোনো বাবুর্চির পরিকল্পনা বা বাঁধা পরিমাণ, ঠিক করে যিনি খাবেন তাঁর অন্তরের ইচ্ছা। দুনিয়ায় রুচিকে অনুমতি নিয়ে চলতে হয়। জান্নাতে রুচিই মাপকাঠি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wish Crossing the Heart",
          "bn": "মনে উঁকি দেওয়া ইচ্ছা"
        },
        "p": [
          {
            "en": "Al-Baghawi gives one line from Ibn 'Abbas, with no chain attached: the meat of a bird crosses his heart, and it comes to be set out before him just as he desired. The gloss says nothing about the kind of bird or the cooking. It speaks of time. Between the wish and the dish there is no waiting, no asking and no labour; the thought is enough. That fits the verse's last word, yashtahun, which places the whole matter in the one who wants.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন, কোনো সনদ উল্লেখ ছাড়া: পাখির গোশতের কথা তাঁর মনে উঁকি দেয়, আর সঙ্গে সঙ্গে তা তাঁর সামনে হাজির হয়, ঠিক যেমনটি তিনি চেয়েছিলেন। এ ব্যাখ্যা পাখির জাত বা রান্না নিয়ে কিছু বলে না। কথা বলে সময় নিয়ে। ইচ্ছা আর থালার মাঝে কোনো অপেক্ষা নেই, চাইতে হয় না, খাটতেও হয় না। মনে আসাই যথেষ্ট। আয়াতের শেষ শব্দ ইয়াশতাহূনের সঙ্গে এ ব্যাখ্যা মেলে, কারণ সে শব্দ পুরো বিষয়টাকে রাখে যিনি চান তাঁর কাছে।"
          },
          {
            "en": "Al-Baghawi then adds a second line under the words wa-yuqal, and it is said: the bird lands on the man's platter, he eats of it what he desires, and then it flies off and goes. He gives it no name and no chain, and his wording marks it as a report in circulation, not as his own reading. The verse itself says only meat of birds from whatever they desire. The flying-off belongs to the it-is-said, and should be told that way if it is told at all.",
            "bn": "এরপর বাগাভী ওয়া ইউকাল, অর্থাৎ 'বলা হয়', কথাটি দিয়ে আরেকটি বিবরণ জুড়ে দেন: পাখিটি লোকটির থালায় এসে নামে, তিনি তা থেকে যতটা চান খান, তারপর পাখিটি উড়ে চলে যায়। এর কোনো বর্ণনাকারী বা সনদ তিনি উল্লেখ করেন না। তাঁর শব্দচয়নই বলে দেয় এটা লোকমুখে চলা কথা, তাঁর নিজের ব্যাখ্যা নয়। আয়াত শুধু বলে, পাখির গোশত, যা তাঁদের মন চায়। উড়ে যাওয়ার কথাটা 'বলা হয়'-এর অংশ। বলতে হলে সেভাবেই বলা উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Birds on the River al-Kawthar",
          "bn": "কাওসার নহরের পাখি"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his note on this verse with a hadith from at-Tirmidhi, and Ibn Kathir brings it too. At-Tirmidhi's wording (Jami' at-Tirmidhi 2542) runs: Anas bin Malik narrated that the Messenger of Allah ﷺ was asked, \"What is al-Kawthar?\" He said: \"That is a river that Allah has given me\" (that is, in Paradise) \"whiter than milk and sweeter than honey. In it are birds whose necks are like the necks of camels.\" 'Umar said: \"Indeed this is plump and luxurious then.\" So the Messenger of Allah ﷺ said, \"Those who consume it are more [plump] than it.\"",
            "bn": "কুরতুবী এ আয়াতের আলোচনা শুরু করেন তিরমিযীর একটি হাদীস দিয়ে, ইবন কাসীরও হাদীসটি আনেন। তিরমিযীর ভাষ্য (জামে তিরমিযী ২৫৪২) এরকম: আনাস ইবন মালিক (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করা হলো, \"কাওসার কী?\" তিনি বললেন: \"এটা একটি নহর, যা আল্লাহ আমাকে দিয়েছেন, জান্নাতে। দুধের চেয়ে সাদা, মধুর চেয়ে মিষ্টি। তাতে আছে এমন পাখি, যাদের গলা উটের গলার মতো।\" উমর (রাঃ) বললেন, \"তাহলে তো এগুলো বেশ নাদুসনুদুস, আরামে পালিত।\" রাসূলুল্লাহ ﷺ বললেন, \"যারা এগুলো খাবে, তারা এদের চেয়েও বেশি আরামে থাকবে।\""
          },
          {
            "en": "At-Tirmidhi grades it hasan, and that is how it stands here. Ibn Kathir also gives it through Ibn Abi d-Dunya and then notes at-Tirmidhi's route and grading. The hadith is about al-Kawthar and the birds on that river; it does not mention this verse, and nothing in it was said about 56:21. The commentators place it beside the verse because both speak of birds in the Garden. Read that way, it shows that the birds of 56:21 are no figure of speech in the Prophet's ﷺ own descriptions of Paradise.",
            "bn": "তিরমিযী হাদীসটিকে হাসান বলেছেন, এখানেও সেই মানেই রাখা হলো। ইবন কাসীর এটি ইবন আবিদ দুনইয়ার সূত্রেও আনেন, তারপর তিরমিযীর সূত্র ও তাঁর মান উল্লেখ করেন। হাদীসটি কাওসার আর সে নহরের পাখি নিয়ে। এতে এ আয়াতের উল্লেখ নেই, ৫৬:২১ নিয়ে এ কথা বলা হয়নি। দুটোই জান্নাতের পাখির কথা বলে, তাই তাফসীরকারেরা হাদীসটি আয়াতের পাশে রাখেন। সেভাবে পড়লে বোঝা যায়, জান্নাতের বর্ণনায় নবী ﷺ নিজেও পাখির কথা বলেছেন। ৫৬:২১-এর পাখি তাই নিছক উপমা নয়।"
          },
          {
            "en": "Notice where the exchange ends. 'Umar remarks on the birds, and the reply turns his gaze from the bird to the one who eats it. That is the same turn the verse makes on its own, ending not on the meat but on yashtahun, the wanting of the people served. The point of the promise is not the size of a bird. It is the state of those to whom it is brought, honoured guests whose wish is met before they ask.",
            "bn": "কথোপকথনটা কোথায় থামে, খেয়াল করুন। উমর (রাঃ) পাখি দেখে মন্তব্য করেন, আর জবাব তাঁর দৃষ্টি পাখি থেকে ঘুরিয়ে দেয় যে খাবে তার দিকে। আয়াতও নিজে একই মোড় নেয়। শেষ হয় গোশতে নয়, ইয়াশতাহূনে, অর্থাৎ যাঁদের পরিবেশন করা হচ্ছে তাঁদের চাওয়ায়। ওয়াদার আসল কথা পাখির আকার নয়। আসল কথা যাঁদের সামনে তা আনা হয়, তাঁদের অবস্থা। তাঁরা সম্মানিত অতিথি, চাওয়ার আগেই যাঁদের ইচ্ছা পূরণ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Kept at Arm's Length",
          "bn": "যে বর্ণনা দূরে রাখা হলো"
        },
        "p": [
          {
            "en": "The tafsirs gather more reports on the birds of the Garden, and most must be mentioned rather than quoted. Ibn Kathir relays from Imam Ahmad a report from Anas about the birds of Paradise and an exchange with Abu Bakr, and notes that Ahmad alone has it by that route; no grading is given. He relays from al-Maqdisi's book on the description of the Garden a report from Ibn 'Umar about the tree Tuba and the birds on it, and from Qatada a report about Abu Bakr introduced only with it was mentioned to us.",
            "bn": "জান্নাতের পাখি নিয়ে তাফসীরগুলোতে আরও বর্ণনা আছে, তবে বেশিরভাগই শুধু উল্লেখ করা চলে, উদ্ধৃত করা চলে না। ইবন কাসীর ইমাম আহমাদ থেকে আনাস (রাঃ)-এর একটি বর্ণনা আনেন। বিষয় জান্নাতের পাখি আর আবু বকর (রাঃ)-এর সঙ্গে একটি কথোপকথন। তিনি জানান, এ সূত্রে বর্ণনাটি শুধু আহমাদের কাছেই আছে, কোনো মান উল্লেখ করেন না। মাকদিসীর জান্নাতের বিবরণ বিষয়ক বই থেকে তিনি ইবন উমর (রাঃ)-এর একটি বর্ণনা আনেন, তূবা গাছ আর তার উপর বসা পাখি নিয়ে। কাতাদা থেকে আনেন আবু বকর (রাঃ) সংক্রান্ত আরেকটি বর্ণনা, যার শুরু শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' দিয়ে।"
          },
          {
            "en": "Two more come with warnings attached. A report from Abu Sa'id al-Khudri about a bird of Paradise and the food it yields is relayed by Ibn Kathir from Ibn Abi Hatim; Ibn Kathir then calls it very gharib and says al-Wassafi and his shaykh are both weak; al-Qurtubi gives it only as it is narrated. Al-Qurtubi also relays, through ath-Tha'labi, a report from Abu d-Darda' about the birds of the Garden, with no grading. Ibn Kathir relays from al-Hasan ibn 'Arafa a report from Ibn Mas'ud on the same theme, ungraded.",
            "bn": "আরও দুটি বর্ণনার সঙ্গে সতর্কতা জুড়ে আছে। আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা আছে জান্নাতের এক পাখি আর তা থেকে পাওয়া খাবার নিয়ে। ইবন কাসীর এটি ইবন আবী হাতিম থেকে আনেন, তারপর বলেন হাদীসটি খুবই গরীব, আর ওয়াসসাফী ও তাঁর শায়খ দুজনই দুর্বল। কুরতুবী এটি আনেন শুধু 'বর্ণিত আছে' বলে। কুরতুবী সা'লাবীর মাধ্যমে আবুদ দারদা (রাঃ) থেকেও জান্নাতের পাখি নিয়ে একটি বর্ণনা আনেন, কোনো মান ছাড়া। ইবন কাসীর হাসান ইবন আরাফা থেকে ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা আনেন একই বিষয়ে, সেটিরও মান উল্লেখ নেই।"
          },
          {
            "en": "Ibn Kathir closes with a saying of Ka'b describing the birds of the Garden, and judges its chain sound as far as Ka'b. That makes it Ka'b's own words, not the Prophet's ﷺ, and it is mentioned here as such. Ma'arif al-Qur'an, on this verse, refers to a Prophetic tradition without naming where it is recorded; since it cannot be traced from the text, it is set aside. None of this changes the meaning of the verse, which the commentators above read without needing any of it.",
            "bn": "ইবন কাসীর শেষ করেন কা'বের একটি কথা দিয়ে, যাতে জান্নাতের পাখির বর্ণনা আছে। তিনি বলেন, কা'ব পর্যন্ত এর সনদ সহীহ। অর্থাৎ এটা কা'বের নিজের কথা, নবী ﷺ-এর বাণী নয়, এখানে সেভাবেই উল্লেখ করা হলো। মাআরিফুল কুরআন এ আয়াতের আলোচনায় একটি হাদীসের দিকে ইশারা করে, কিন্তু কোথায় তা বর্ণিত, তা জানায় না। লেখা থেকে উৎস খুঁজে পাওয়া যায় না বলে সেটি বাদ রাখা হলো। এসব বর্ণনার কোনোটি আয়াতের অর্থ বদলায় না। উপরের তাফসীরকারেরা এগুলোর উপর ভর না দিয়েই আয়াতটি পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire Kept for Its Home",
          "bn": "চাওয়ার আসল ঠিকানা"
        },
        "p": [
          {
            "en": "Three verses on, the list closes with jaza'an bima kanu ya'malun, a reward for what they used to do (56:24). Al-Muyassar, reading 56:20 to 56:24 together, glosses it as a reward for the righteous deeds they did in the world. That line is the hinge of the whole passage; here it is only pointed to, as the frame of this verse. The meat of birds is not described as a pleasure the foremost stumble upon. It is set down at the end of a life of deeds.",
            "bn": "তিনটি আয়াত পরে তালিকা শেষ হয় জাযাআম বিমা কানূ ইয়া'মালূন দিয়ে, তাঁদের আমলের প্রতিদান (৫৬:২৪)। মুয়াসসার ৫৬:২০ থেকে ৫৬:২৪ একসঙ্গে পড়ে এর ব্যাখ্যা দেয়: দুনিয়ায় তাঁরা যে নেক আমল করতেন, তার প্রতিদান। পুরো প্রসঙ্গের কবজা এই আয়াত। এখানে শুধু ইশারা করা হলো, কারণ এ আয়াতকে তা-ই ঘিরে রাখে। পাখির গোশত এমন কোনো আনন্দ নয় যা অগ্রগামীরা হঠাৎ পেয়ে যান। এটা রাখা হয় আমলে ভরা এক জীবনের শেষে।"
          },
          {
            "en": "That gives the verse a lesson for the present without stretching it. Here, appetite has to be governed: what is lawful, how much, and when to say no. The verse does not shame desire; it promises a place where desire is simply answered. Those who keep their wants within bounds now are not killing them but sending them ahead. Speak of these delights as the Qur'an does, briefly and with dignity, without adding to what the reports say, and eat today's bread with thanks.",
            "bn": "এতে আয়াতটিকে না টেনেও বর্তমানের জন্য একটা শিক্ষা পাওয়া যায়। দুনিয়ায় রুচিকে শাসনে রাখতে হয়: কী হালাল, কতটুকু, কখন না বলতে হবে। আয়াত চাওয়াকে লজ্জার বিষয় বানায় না। বরং এমন এক জায়গার ওয়াদা দেয়, যেখানে চাওয়া সোজা পূরণ হয়। যাঁরা আজ নিজের চাওয়াকে সীমার ভেতরে রাখেন, তাঁরা চাওয়াকে মেরে ফেলছেন না, আগেভাগে পাঠিয়ে দিচ্ছেন। কুরআন যেভাবে বলে, এসব নিয়ামতের কথা সেভাবেই বলুন: সংক্ষেপে, মর্যাদা নিয়ে, বর্ণনার বাইরে কিছু না জুড়ে। আর আজকের রুটি খান শুকরিয়া নিয়ে।"
          }
        ]
      }
    ]
  },
  "56:22": {
    "sections": [
      {
        "h": {
          "en": "Two Words That End a List",
          "bn": "তালিকার শেষে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Wa hurun 'in: two words, the shortest verse in this stretch of al-Waqi'ah. They close a list that opens with couches for the forerunners, the group the surah introduced at 56:10, and runs on through cups carried round, fruit chosen at will and the meat of birds they desire, ending at 56:21. The Muyassar, which reads 56:20 to 56:24 as one passage, gives the plain sense in a single line: and they will have women with wide eyes, like pearls kept in their shells in purity and beauty.",
            "bn": "ওয়া হূরুন ঈন: মাত্র দুটি শব্দ, সূরা ওয়াকিআর এই অংশের সবচেয়ে ছোট আয়াত। একটা তালিকা এখানে শেষ হচ্ছে। শুরু হয়েছিল অগ্রগামীদের আসন দিয়ে, যে দলটির কথা সূরা ৫৬:১০ আয়াতে এনেছে। তারপর এসেছে ঘুরিয়ে পরিবেশন করা পেয়ালা, ইচ্ছেমতো বেছে নেওয়া ফল আর মন যা চায় সেই পাখির গোশত, যা ৫৬:২১ আয়াতে গিয়ে থামে। মুয়াসসার ৫৬:২০ থেকে ৫৬:২৪ পর্যন্ত এক অংশ হিসেবে পড়ে, আর এক বাক্যে সরল অর্থটা বলে দেয়: আর তাদের জন্য থাকবে বড় বড় চোখের নারী, ঝিনুকের ভেতরে সযত্নে রাখা মুক্তার মতো, স্বচ্ছ আর সুন্দর।"
          },
          {
            "en": "The Muyassar ends where 56:24 ends: all of this is a reward for the righteous deeds they used to do in the world. The pearls belong to 56:23 and the reward to 56:24, and each has its own page; here they only frame the two words. Two of the eight commentaries consulted for this page pass over the verse itself. Ma'arif al-Qur'an, in its group of 56:21 to 56:26, speaks only of the birds' meat, and Ibn Kathir's abridged English moves from the birds straight to the pearls. What follows rests on the other six.",
            "bn": "মুয়াসসার থামে সেখানে, যেখানে ৫৬:২৪ আয়াত থামে: এ সবই দুনিয়াতে তাদের করা নেক আমলের প্রতিদান। মুক্তার উপমা ৫৬:২৩ আয়াতের বিষয়, আর প্রতিদানের কথা ৫৬:২৪ আয়াতের। দুটোর জন্যই আলাদা পাতা আছে। এখানে তারা কেবল এই দুই শব্দকে দুই পাশ থেকে ঘিরে রাখছে। এই পাতার জন্য আনা আটটি তাফসীরের দুটি আয়াতটিকে পাশ কাটিয়ে গেছে। মাআরিফুল কুরআন ৫৬:২১ থেকে ৫৬:২৬ এক সঙ্গে আলোচনা করেছে, কিন্তু কথা বলেছে কেবল পাখির গোশত নিয়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য পাখির কথা থেকে সরাসরি চলে গেছে মুক্তার কথায়। পরের আলোচনা বাকি ছয়টির উপর দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear White, Deep Dark",
          "bn": "স্বচ্ছ সাদা, গাঢ় কালো"
        },
        "p": [
          {
            "en": "At-Tabari defines each word by its singular. Hur is the plural of hawra', and he explains her as she whose eye is pure in its white and intense in its black. 'In is the plural of 'ayna', and she is wide of eye, in beauty. Both words, then, are about the eyes in his account: the first about the contrast of their white and dark, the second about their size. Neither gloss reaches beyond the eye, and he adds nothing more to the pair.",
            "bn": "তাবারী প্রতিটি শব্দের অর্থ বলেন তার একবচন ধরে। হূর হলো হাওরা-র বহুবচন। হাওরা তিনি বলেন তাকে, যার চোখের সাদা অংশ স্বচ্ছ আর কালো অংশ খুব গাঢ়। ঈন হলো আইনা-র বহুবচন, অর্থাৎ সুন্দর বড় চোখের অধিকারিণী। তাঁর ব্যাখ্যায় তাই দুটি শব্দই চোখ নিয়ে। প্রথমটি চোখের সাদা আর কালোর বৈপরীত্য নিয়ে, দ্বিতীয়টি চোখের আকার নিয়ে। দুই ব্যাখ্যার কোনোটিই চোখের বাইরে যায় না, আর এ জোড়া শব্দে তিনি এর বেশি কিছু যোগ করেন না।"
          },
          {
            "en": "As-Sa'di reads the verse as and for them are hur 'in, and his glosses are a little fuller. The hawra' is the one in whose eye there is kohl and charm, beauty and splendour. The 'in are those with beautiful, large eyes. Then he gives a reason for the choice of feature: beauty of the eye in a woman is among the greatest signs of her beauty and loveliness. In his reading the verse speaks of the whole person through the eye, and stops there.",
            "bn": "সা'দী আয়াতটি পড়েন এভাবে: আর তাদের জন্য থাকবে হূরুন ঈন। তাঁর ব্যাখ্যা একটু বিস্তারিত। হাওরা সেই নারী, যার চোখে আছে সুরমার কালো আভা আর লাবণ্য, সৌন্দর্য আর দীপ্তি। ঈন মানে যাদের চোখ সুন্দর ও বড়। এরপর তিনি বলেন, এই বৈশিষ্ট্যটিই কেন বেছে নেওয়া হলো: নারীর চোখের সৌন্দর্য তার রূপ আর লাবণ্যের সবচেয়ে বড় প্রমাণগুলোর একটি। তাঁর পাঠে আয়াতটি চোখের মধ্য দিয়ে পুরো মানুষটির কথা বলে, আর সেখানেই থেমে যায়।"
          },
          {
            "en": "Al-Baghawi closes his entry with a report of how the words were explained: hur 'in, white, with large eyes. Here the whiteness seems to belong to the women themselves, where at-Tabari placed it in the white of the eye. The Muyassar keeps to the second word only: women with wide eyes. Across the four, the agreement is on the eye, wide and clear; the small difference is whether hur speaks of the eye's whiteness or of the person's. The sources leave it there, and so does this page.",
            "bn": "বাগাভী তাঁর আলোচনা শেষ করেন শব্দ দুটির একটি প্রচলিত ব্যাখ্যা উদ্ধৃত করে: হূরুন ঈন মানে শুভ্র, বড় বড় চোখের অধিকারিণী। এখানে শুভ্রতা যেন নারীদের নিজেদের, অথচ তাবারী শুভ্রতা রেখেছিলেন চোখের সাদা অংশে। মুয়াসসার শুধু দ্বিতীয় শব্দটি ধরে: বড় বড় চোখের নারী। চারটি ভাষ্যেরই মিল চোখের ব্যাপারে, চোখ বড় আর স্বচ্ছ। পার্থক্য সামান্য: হূর শব্দটি চোখের শুভ্রতার কথা বলে, নাকি মানুষটির শুভ্রতার। উৎসগুলো এখানেই থামে, এ পাতাও থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wa Hurun 'In, a Fresh Clause",
          "bn": "পেশ দিয়ে পড়া: নতুন বাক্য"
        },
        "p": [
          {
            "en": "The words were read in different ways, and the commentators record it. At-Tabari reports that some readers of Medina, Mecca and Kufa, and some of the people of Basra, read them in the nominative, wa hurun 'in, as the start of a new clause. Their reasoning, as he gives it: the hur are not among the things carried round, so the words cannot share the case of the fruit and the meat. The nominative means, he says, and with them are hur 'in, or and they have hur 'in.",
            "bn": "শব্দ দুটি একাধিকভাবে পড়া হয়েছে, আর তাফসীরকারেরা তা লিখে রেখেছেন। তাবারী জানান, মদীনা, মক্কা ও কূফার কিছু কারী এবং বসরার কিছু লোক শব্দ দুটি পেশ দিয়ে পড়েছেন: ওয়া হূরুন ঈন, নতুন এক বাক্যের শুরু হিসেবে। তাবারীর বর্ণনায় তাঁদের যুক্তি এই: হূরদের তো ঘুরিয়ে পরিবেশন করা হয় না। তাই ফল আর গোশতের সঙ্গে এ শব্দ দুটির বিভক্তি এক হতে পারে না। তাঁর ভাষায় পেশের অর্থ দাঁড়ায়: আর তাদের কাছে থাকবে হূরুন ঈন, অথবা তাদের জন্য থাকবে হূরুন ঈন।"
          },
          {
            "en": "Al-Qurtubi calls the nominative the reading of the majority, and says it was the choice of Abu 'Ubayd and Abu Hatim, with the sense and with them are hur 'in, again because the hur are not carried round. He adds two grammarians' routes to it. Al-Akhfash takes it by sense: they have cups, and they have hur 'in. Or the words join thullah, the multitude of 56:13, whose predicate is on couches inlaid, in 56:15; an indefinite may open the clause here because its adjective specifies it.",
            "bn": "কুরতুবী পেশ দিয়ে পড়াকে বলেন অধিকাংশের কিরাআত, আর জানান, আবু উবাইদ ও আবু হাতিম এটিই বেছে নিয়েছেন। অর্থ: আর তাদের কাছে থাকবে হূরুন ঈন। কারণ সেই একই, হূরদের ঘুরিয়ে পরিবেশন করা হয় না। এরপর তিনি ব্যাকরণবিদদের দুটি পথ উল্লেখ করেন। আখফাশ অর্থের দিক থেকে ধরেন: তাদের জন্য পেয়ালা আছে, তাদের জন্য হূরুন ঈনও আছে। অথবা শব্দ দুটি যুক্ত হবে ৫৬:১৩ আয়াতের সুল্লাহ, অর্থাৎ বড় দলের সঙ্গে, যার বিধেয় ৫৬:১৫ আয়াতের খচিত আসনের কথা। বিশেষণ শব্দটিকে নির্দিষ্ট করে দেয়, তাই অনির্দিষ্ট শব্দ দিয়েও এখানে বাক্য শুরু হতে পারে।"
          },
          {
            "en": "Ibn Kathir in Arabic says only that some read the nominative, meaning and for them therein are hur 'in. As-Sa'di's gloss, and for them are hur 'in, follows the same reading. Al-Baghawi says the rest of the readers took the nominative, and gives it a different sense: and hur 'in will go round among them, making the hur the ones who move about. He then cites al-Akhfash for the sense they have hur 'in. So even one vowel carries two explanations: something they possess, or those who come round to them.",
            "bn": "ইবন কাসীর আরবী তাফসীরে শুধু বলেন, কেউ কেউ পেশ দিয়ে পড়েছেন, যার অর্থ: আর সেখানে তাদের জন্য থাকবে হূরুন ঈন। সা'দীর ব্যাখ্যাও এই কিরাআত ধরেই: আর তাদের জন্য থাকবে হূরুন ঈন। বাগাভী বলেন, বাকি কারীরা পেশ দিয়ে পড়েছেন, কিন্তু অর্থ দেন ভিন্ন: আর হূরুন ঈন তাদের মাঝে ঘুরে বেড়াবে। অর্থাৎ ঘুরে আসছে হূররাই। এরপর তিনি আখফাশের কথা আনেন: তাদের জন্য আছে হূরুন ঈন। ফলে একটিমাত্র স্বরচিহ্নের ভেতরেও দুটি ব্যাখ্যা পাওয়া যায়। হয় তারা এমন কিছু যা ওদের কাছে থাকবে, নয়তো তারাই ঘুরে ঘুরে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wa Hurin 'In, Following the List",
          "bn": "যের দিয়ে পড়া: তালিকার অনুসরণে"
        },
        "p": [
          {
            "en": "The other reading puts both words in the genitive, wa hurin 'in. At-Tabari assigns it to most of the readers of Kufa and some of Medina. Al-Qurtubi names Hamza and al-Kisa'i among those who read it, along with others. Al-Baghawi names three: Abu Ja'far, Hamza and al-Kisa'i, reading the ra' and the nun with kasra, as if the verse said wa bi-hurin 'in, and with hur 'in, under the same preposition that governs the cups and jugs of 56:18.",
            "bn": "অন্য কিরাআতে দুটি শব্দই যের দিয়ে পড়া হয়: ওয়া হূরিন ঈন। তাবারী এটি কূফার অধিকাংশ কারী এবং মদীনার কিছু কারীর কিরাআত বলে উল্লেখ করেন। কুরতুবী যাঁরা এভাবে পড়েছেন তাঁদের মধ্যে হামযা ও কিসাঈর নাম নেন, সঙ্গে আরও কয়েকজন। বাগাভী তিনজনের নাম বলেন: আবু জা'ফর, হামযা ও কিসাঈ। তাঁরা রা আর নূন যের দিয়ে পড়েছেন, যেন আয়াতটি বলছে ওয়া বিহূরিন ঈন, অর্থাৎ হূরুন ঈনসহ। যে অব্যয়টি ৫৬:১৮ আয়াতের পেয়ালা আর জগের আগে বসেছে, সেটিই যেন এখানে কাজ করছে।"
          },
          {
            "en": "At-Tabari explains the genitive as following the case of what comes before it, the fruit and the meat, even though the hur are not among the things carried round. Because the intended meaning was well known, the last word followed the first in case. He cites a line of poetry: when the fair women come out one day and thin the brows and the eyes. Only brows are thinned; eyes are lined with kohl. The poet joined them in grammar because the listener knew the sense.",
            "bn": "তাবারীর ব্যাখ্যায় যের এসেছে আগের শব্দগুলোর, মানে ফল আর গোশতের, বিভক্তির অনুসরণে। অথচ হূররা ঘুরিয়ে পরিবেশন করার জিনিসের মধ্যে পড়ে না। উদ্দিষ্ট অর্থটা সবার জানা ছিল, তাই শেষের শব্দ বিভক্তিতে প্রথমের পিছু নিয়েছে। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন: সুন্দরী নারীরা যেদিন বেরিয়ে আসে আর ভ্রু ও চোখ সরু করে আঁকে। ভ্রু-ই কেবল সরু করে আঁকা হয়, চোখে দেওয়া হয় সুরমা। কবি ব্যাকরণে দুটিকে এক করেছেন, কারণ শ্রোতা অর্থটা বুঝত।"
          },
          {
            "en": "He adds a second line, in which one hears a rumbling of the innards and, of the hands, a roughness, though roughness cannot be heard. Al-Baghawi gives the same account in brief: the genitive follows the cups and jugs, the fruit and the birds' meat, in grammar, though the meanings differ, because the hur are not carried round; he cites the same verse about brows and eyes. Then, under it was said, he gives a smoother sense: they are honoured with fruit, the meat of birds and hur 'in.",
            "bn": "তিনি আরেকটি চরণ আনেন, যেখানে বলা হয়েছে, তার পেট থেকে গুড়গুড় শব্দ শোনা যায়, আর হাতের রুক্ষতাও। অথচ রুক্ষতা তো কানে শোনার জিনিস নয়। বাগাভী একই কথা সংক্ষেপে বলেন। ব্যাকরণে যের এসেছে পেয়ালা, জগ, ফল আর পাখির গোশতের অনুসরণে, যদিও অর্থ আলাদা, কারণ হূরদের ঘুরিয়ে পরিবেশন করা হয় না। তিনিও ভ্রু আর চোখের সেই চরণটি উদ্ধৃত করেন। এরপর 'বলা হয়' কথাটি দিয়ে তিনি আরও সহজ একটি অর্থ আনেন: ফল, পাখির গোশত আর হূরুন ঈন দিয়ে তাদের সম্মানিত করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to Cups or to Gardens",
          "bn": "পেয়ালার সঙ্গে, নাকি বাগানের সঙ্গে"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out where the genitive may attach. Al-Zajjaj, as he reports, joins it to bi-akwab, with cups, and carries it on the meaning: they take their delight in cups, fruit, meat and hur. Or it joins jannat, the gardens of delight in 56:12, so that they are in the gardens of delight and among the hur, with a governing word understood: in the companionship of hur. Al-Farra' takes it as following in form only, though the meanings differ, since the hur are not carried round.",
            "bn": "যের কোথায় যুক্ত হতে পারে, কুরতুবী তা গুছিয়ে বলেন। তাঁর বর্ণনা অনুযায়ী যাজ্জাজ একে জুড়ে দেন বিআকওয়াব (পেয়ালাসহ) শব্দের সঙ্গে, আর অর্থ ধরেন এভাবে: তারা আনন্দ উপভোগ করবে পেয়ালা, ফল, গোশত আর হূরদের সঙ্গে। নয়তো এটি জুড়বে ৫৬:১২ আয়াতের জান্নাতিন নাঈম, অর্থাৎ নিয়ামতের বাগানের সঙ্গে। তখন অর্থ হবে, তারা নিয়ামতের বাগানে থাকবে, থাকবে হূরদের মাঝেও। এখানে একটি শব্দ উহ্য ধরা হয়: হূরদের সাহচর্যে। ফাররার মতে এটি কেবল শব্দের গঠনে আগের শব্দের অনুসরণ, অর্থ আলাদা। কারণ হূরদের তো ঘুরিয়ে পরিবেশন করা হয় না।"
          },
          {
            "en": "Qutrub, also in al-Qurtubi, goes the other way. He joins the words to the cups and jugs plainly, with no appeal to meaning, and says it is not to be denied that the hur be brought round to them and that there be delight for them in that. So the same genitive, in one commentary, is read as form only by al-Farra' and as sense as well by Qutrub. Al-Qurtubi places the two views side by side and does not decide between them.",
            "bn": "কুরতুবীর তাফসীরেই কুতরুব উল্টো পথ ধরেন। তিনি শব্দ দুটিকে সরাসরি পেয়ালা আর সুরাহির সঙ্গে যুক্ত করেন, অর্থের আশ্রয় নেন না। তাঁর কথা, হূরদের তাদের কাছে নিয়ে আসা হবে আর তাতে তাদের আনন্দ থাকবে, এটা অস্বীকার করার কিছু নেই। ফলে একই তাফসীরে একই যের ফাররার কাছে কেবল শব্দের ব্যাপার, আর কুতরুবের কাছে অর্থেরও। কুরতুবী দুই মত পাশাপাশি রাখেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "Ibn Kathir in Arabic gives the genitive two possibilities. The first is grammatical following, and he quotes the run of verses from the boys going round in 56:17 down to wa hurin 'in, comparing 5:6, wipe your heads and your feet, and 76:21, green garments of fine silk and brocade. The second is that the hur are among those the immortal boys bring round, but in the palaces and tents, not in the open company of each other, the servants bringing the hur to them there. He closes with: and Allah knows best.",
            "bn": "ইবন কাসীর আরবী তাফসীরে যেরের দুটি সম্ভাবনা দেখান। প্রথমটি ব্যাকরণগত অনুসরণ। এর প্রমাণে তিনি ৫৬:১৭ আয়াতে কিশোরদের ঘুরে বেড়ানোর কথা থেকে ওয়া হূরিন ঈন পর্যন্ত পুরো অংশটি উদ্ধৃত করেন, আর তুলনা টানেন দুটি আয়াতের সঙ্গে: ৫:৬ আয়াতের 'তোমাদের মাথা ও পা মাসেহ করো', এবং ৭৬:২১ আয়াতের 'সবুজ মিহি রেশম ও মোটা রেশমের পোশাক'। দ্বিতীয় সম্ভাবনা হলো, চিরকিশোররা যাদের নিয়ে ঘুরে আসে, হূররাও তাদের মধ্যে। তবে তা প্রাসাদ আর তাঁবুর ভেতরে, পরস্পরের প্রকাশ্য মজলিসে নয়। সেবকেরা সেখানেই হূরদের তাদের কাছে নিয়ে আসবে। তিনি শেষ করেন এ কথায়: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Third Vowel, Rarely Read",
          "bn": "তৃতীয় স্বরচিহ্ন, বিরল কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his entry by saying the words were read with three endings: nominative, accusative and genitive. The accusative, wa huran 'inan, he assigns to al-Ash'hab al-'Uqayli, an-Nakha'i and 'Isa ibn 'Umar ath-Thaqafi, and says it is so in the codex of Ubayy. It rests on a verb understood, as if the verse said: and they are given in marriage to hur 'in. He adds that taking the accusative by sense is also good, because to have something carried round to them means to be given it.",
            "bn": "কুরতুবী আলোচনার শুরুতেই জানান, শব্দ দুটি তিন রকম শেষ-স্বরে পড়া হয়েছে: পেশ, যবর আর যের। যবরের কিরাআত, ওয়া হূরান ঈনান, তিনি আশহাব উকাইলী, নাখঈ এবং ঈসা ইবন উমর সাকাফীর বলে উল্লেখ করেন। তিনি আরও বলেন, উবাই (রাঃ)-এর মুসহাফেও এভাবেই আছে। এর ভিত্তি একটি উহ্য ক্রিয়া, যেন আয়াতটি বলছে: আর হূরুন ঈনের সঙ্গে তাদের বিয়ে দেওয়া হবে। তিনি যোগ করেন, অর্থের দিক থেকে যবর ধরাও ভালো, কারণ কোনো কিছু তাদের কাছে ঘুরিয়ে আনার মানেই তা তাদের দেওয়া।"
          },
          {
            "en": "Only al-Qurtubi among the six records this third reading. At-Tabari and al-Baghawi report two readings, and Ibn Kathir in Arabic discusses the nominative and the genitive. The page records the accusative as al-Qurtubi reports it, with its readers and its grammar, and goes no further. What the three endings share is plain from his own account: in each, the hur are part of what is given to the people of this passage, whether as what they have, what they are given or what is listed with their delights.",
            "bn": "ছয়টি তাফসীরের মধ্যে কেবল কুরতুবীই এই তৃতীয় কিরাআত উল্লেখ করেছেন। তাবারী আর বাগাভী দুটি কিরাআতের কথা বলেন, আর ইবন কাসীর আরবী তাফসীরে আলোচনা করেন পেশ আর যের নিয়ে। কুরতুবী যেভাবে বর্ণনা করেছেন, যবরের কিরাআত এ পাতায় ঠিক সেভাবেই রাখা হলো, কারীদের নাম আর ব্যাকরণসহ, এর বেশি নয়। তাঁর নিজের বর্ণনা থেকেই তিনটি স্বরচিহ্নের মিলটা স্পষ্ট। প্রতিটিতেই হূররা এ অংশে বর্ণিত লোকদের পাওয়া নিয়ামতের অংশ। এক পাঠে তারা ওদের নিজের, আরেক পাঠে ওদের দেওয়া উপহার, আরেক পাঠে ওদের অন্য নিয়ামতের সঙ্গে এক তালিকায় গোনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Readings Hold",
          "bn": "দুই কিরাআতই গ্রহণযোগ্য"
        },
        "p": [
          {
            "en": "The reason given for the nominative, that the hur are not carried round, did not go unanswered. Al-Qurtubi reports al-Kisa'i's reply: whoever reads the nominative and gives that reason must say the same of the fruit and the meat, since these are not carried round either; only the wine is. Al-Kisa'i is himself among the genitive readers named by al-Qurtubi and al-Baghawi. Al-Qurtubi still records the nominative as the majority reading and the choice of Abu 'Ubayd and Abu Hatim, and leaves both on record.",
            "bn": "পেশের পক্ষে কারণ দেখানো হয়েছিল, হূরদের তো ঘুরিয়ে পরিবেশন করা হয় না। এ যুক্তির জবাবও এসেছে। কুরতুবী কিসাঈর জবাব উদ্ধৃত করেন: যে পেশ দিয়ে পড়ে আর এই কারণ দেখায়, ফল আর গোশতের বেলাতেও তাকে একই কথা মানতে হবে। কারণ সেগুলোও ঘুরিয়ে পরিবেশন করা হয় না, ঘোরানো হয় শুধু পানীয়। কুরতুবী ও বাগাভী যেরের কারীদের মধ্যে কিসাঈর নামও নিয়েছেন। তবু কুরতুবী পেশকে অধিকাংশের কিরাআত আর আবু উবাইদ ও আবু হাতিমের পছন্দ হিসেবেই উল্লেখ করেন, আর দুটোকেই লিপিবদ্ধ রাখেন।"
          },
          {
            "en": "At-Tabari gives the verdict in his own voice. The right view, he says, is that these are two well-known readings, each read by a body of readers, and their meanings are close, so whichever of the two a reader recites, he is correct. Neither reading is set aside, and neither is ranked above the other in his entry. The page follows him in that. The grammarians argued over attachment and case; at-Tabari's own judgement is that the meanings stay close either way.",
            "bn": "তাবারী রায় দেন নিজের ভাষায়। তাঁর মতে সঠিক কথা হলো, এ দুটি সুপরিচিত কিরাআত। প্রত্যেকটি একদল কারী পড়েছেন, আর দুটির অর্থও কাছাকাছি। তাই যে কেউ যেকোনোটি পড়ুক, সে ঠিকই পড়ছে। তাঁর আলোচনায় কোনো কিরাআত বাদ পড়েনি, কোনোটিকে অন্যটির উপরে রাখাও হয়নি। এ পাতাও তাঁকেই অনুসরণ করছে। ব্যাকরণবিদেরা শব্দ কোথায় যুক্ত হবে আর কোন বিভক্তি হবে, তা নিয়ে তর্ক করেছেন। তবে তাবারীর নিজের বিচারে, যেভাবেই পড়া হোক, অর্থ কাছাকাছিই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Left Unopened",
          "bn": "যে প্রশ্ন খোলা হলো না"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is cited here. Nor does any of them discuss whether the hur are women of this world made new or beings created in Paradise; that question is not raised in these entries on this verse, and the page leaves it unopened. What they do say is said with restraint. They speak of the eye, its clearness, its dark and its width, and of beauty and charm, and they say no more than that.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়েনি। তাই এখানেও কোনো হাদিস উদ্ধৃত হচ্ছে না। হূররা কি দুনিয়ার নারীদেরই নতুন করে সৃষ্টি করা রূপ, নাকি জান্নাতেই সৃষ্ট আলাদা সত্তা, এ প্রশ্নও এই আয়াতের আলোচনায় কেউ তোলেননি। এ পাতাও প্রশ্নটি খুলছে না। তাঁরা যা বলেছেন, সংযমের সঙ্গে বলেছেন। কথা বলেছেন চোখ নিয়ে, তার স্বচ্ছতা, তার কালো আর তার বিস্তার নিয়ে, আর সৌন্দর্য ও লাবণ্য নিয়ে। এর বেশি কিছু বলেননি।"
          },
          {
            "en": "The two words do not stand alone for long. The next verse gives them a likeness, pearls kept hidden, and the one after names the whole list a reward for what they used to do. Those verses have their own pages. Here the order is enough: couches, cups, fruit, meat and then the hur, each named briefly, each a gift. The Muyassar's last clause, a reward for the righteous deeds they used to do in the world, is where the passage itself is heading.",
            "bn": "শব্দ দুটি বেশিক্ষণ একা দাঁড়িয়ে থাকে না। পরের আয়াত তাদের একটি উপমা দেয়, লুকিয়ে রাখা মুক্তা। তার পরের আয়াত পুরো তালিকাকে বলে তাদের আমলের প্রতিদান। সেই আয়াতগুলোর আলাদা পাতা আছে। এখানে ক্রমটুকুই যথেষ্ট: আসন, পেয়ালা, ফল, গোশত, তারপর হূর। প্রতিটির নাম অল্প কথায়, প্রতিটিই উপহার। মুয়াসসারের শেষ কথাটি হলো: দুনিয়াতে তারা যে নেক আমল করত, তার প্রতিদান। পুরো অংশটি নিজেও সেদিকেই এগোচ্ছে।"
          }
        ]
      }
    ]
  },
  "56:23": {
    "sections": [
      {
        "h": {
          "en": "A Likeness Added in Three Words",
          "bn": "তিন শব্দে জুড়ে দেওয়া উপমা"
        },
        "p": [
          {
            "en": "Ka-amthali l-lu'lu'i l-maknun: like the likenesses of pearls, well guarded. The verse has three Arabic words and no verb of its own. It leans on the verse before it, 56:22, which named the hur 'in, companions with clear, wide eyes, at the end of a list of what is given to the forerunners: couches, cups carried round, fruit chosen at will and the meat of birds. Those two words have a page of their own. This verse adds only what they are like, and the commentators keep their glosses on it short.",
            "bn": "কাআমসালিল লু'লুইল মাকনূন: সযত্নে আগলে রাখা মুক্তার মতো। আয়াতটি তিনটি আরবি শব্দের, এর নিজের কোনো ক্রিয়া নেই। পুরোটাই ভর দিয়ে আছে আগের আয়াত ৫৬:২২-এর ওপর। সেখানে অগ্রগামীদের দেওয়া নিয়ামতের তালিকা শেষ হয়েছে হূর ঈনের নামে, যাদের চোখ উজ্জ্বল আর ডাগর। তালিকায় আগে এসেছে আসন, ঘুরিয়ে আনা পেয়ালা, ইচ্ছেমতো বেছে নেওয়া ফল আর পাখির গোশত। ওই দুটি শব্দের আলোচনা আলাদা পাতায় আছে। এ আয়াত শুধু জানায়, তারা কিসের মতো। তাফসীরকারেরাও এখানে কথা বাড়াননি।"
          },
          {
            "en": "The Muyassar reads 56:20 to 56:24 as one passage and gives this verse a single clause within it: and they have women with wide eyes, like the likenesses of the pearl guarded in its shells, in clarity and beauty. The same sentence then runs straight on into the next verse: a reward for them for the righteous deeds they used to do in the world. That hinge, 56:24, has its own place and is only named here. It still shapes the reading of this one, because the likeness does not end in itself. It ends in deeds.",
            "bn": "মুয়াসসার ৫৬:২০ থেকে ৫৬:২৪ পর্যন্ত এক টানে পড়ে, আর এ আয়াতের জন্য রাখে তার একটিমাত্র অংশ: তাদের জন্য আছে ডাগর চোখের নারীরা, স্বচ্ছতা আর সৌন্দর্যে যারা ঝিনুকের ভেতরে সুরক্ষিত মুক্তার মতো। বাক্যটি সেখানে থামে না, সোজা চলে যায় পরের আয়াতে: দুনিয়ায় তারা যে নেক আমল করত, এ তারই প্রতিদান। ৫৬:২৪ আয়াতের নিজের জায়গা আছে, এখানে শুধু তার নামটুকু আসছে। তবু এ আয়াত বুঝতে সেটা জরুরি। কারণ উপমাটা নিজের ভেতরে শেষ হয় না, শেষ হয় আমলে গিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the Likenesses Of",
          "bn": "উপমার ভেতরে উপমা"
        },
        "p": [
          {
            "en": "The first word joins a particle of comparison to a noun of comparison. Ka- means like, and amthal is the plural of mithl, a likeness. Al-Qurtubi spells it out in his opening words: ka-amthal means mithl amthal, like the likenesses of the guarded pearl. So the wording does not say that they are pearls, nor even simply that they are like a pearl. It says they are like the likenesses of pearls. The comparison is held at two removes, and whatever the reader pictures, the text keeps a step between the image and what it points to.",
            "bn": "প্রথম শব্দটিতে তুলনার একটি অব্যয়ের সঙ্গে জুড়েছে তুলনার একটি বিশেষ্য। কা মানে মতো, আর আমসাল হলো মিসলের বহুবচন, যার অর্থ সাদৃশ্য বা নমুনা। কুরতুবী শুরুতেই খুলে বলেন: কাআমসাল মানে মিসলু আমসাল, অর্থাৎ সুরক্ষিত মুক্তার নমুনাগুলোর মতো। তাহলে আয়াত বলছে না যে তারা মুক্তা। এমনকি সোজাসুজি এটাও বলছে না যে তারা মুক্তার মতো। বলছে, তারা মুক্তার নমুনার মতো। তুলনাটা রাখা হয়েছে দুই ধাপ দূরে। পাঠক মনে যে ছবিই আঁকুন, আয়াত ছবি আর আসল জিনিসের মাঝে এক ধাপ ফাঁক রেখে দেয়।"
          },
          {
            "en": "Elsewhere the Qur'an gives similar images another shape. Of the companions in 37:49 it says ka-annahunna baydun maknun, as if they were eggs well guarded, and of the youths in 52:24, ka-annahum lu'lu'un maknun, as if they were pearls well guarded. Both open with ka-anna, as if. Here the opening is ka-amthal, and the pearl carries the definite article. Ibn Kathir and as-Sa'di both paraphrase this verse with ka-annahunna, as if they were, the shape of 37:49. None of the commentators consulted remarks on the difference, and the page notes it only as wording.",
            "bn": "অন্য জায়গায় কুরআন এ রকম ছবিকে অন্য গড়নে এনেছে। ৩৭:৪৯ আয়াতে সঙ্গিনীদের বেলায় এসেছে কাআন্নাহুন্না বাইদুম মাকনূন, তারা যেন সযত্নে ঢেকে রাখা ডিম। ৫২:২৪ আয়াতে কিশোরদের বেলায় এসেছে কাআন্নাহুম লু'লুউম মাকনূন, তারা যেন সুরক্ষিত মুক্তা। দুটোই শুরু হয়েছে কাআন্না দিয়ে, যার অর্থ যেন। এখানে শুরু কাআমসাল দিয়ে, আর মুক্তা শব্দে আছে নির্দিষ্টবাচক আল। ইবন কাসীর ও সা'দী দুজনেই এ আয়াতের ব্যাখ্যা দেন কাআন্নাহুন্না দিয়ে, ঠিক ৩৭:৪৯ আয়াতের গড়নে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ পার্থক্য নিয়ে কিছু বলেনি। এ পাতা তাই শুধু শব্দের পার্থক্য হিসেবেই কথাটা টুকে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whiteness Held Under Cover",
          "bn": "আবরণের নিচে শুভ্রতা"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is a single sentence. They, he says, in the clarity of their whiteness and in their beauty, are like the guarded pearl that has been kept safe in a kinn, a covering. Two things are compared: the clearness of a colour, and beauty in general. One reason is given for that clearness: the pearl has been kept. His word kinn comes from the same root as maknun, so he explains the adjective by naming the shelter it implies. A guarded pearl, in his sentence, is a pearl with something over it.",
            "bn": "তাবারীর ব্যাখ্যা একটিমাত্র বাক্যে। তিনি বলেন, শুভ্রতার স্বচ্ছতায় আর সৌন্দর্যে তারা সেই সুরক্ষিত মুক্তার মতো, যাকে কিন্নের ভেতরে, অর্থাৎ আবরণের ভেতরে রক্ষা করা হয়েছে। এখানে দুটি জিনিসের তুলনা: রঙের স্বচ্ছতা, আর সাধারণভাবে সৌন্দর্য। স্বচ্ছতার কারণও তিনি একটাই দেন: মুক্তাটিকে আগলে রাখা হয়েছে। তাঁর ব্যবহৃত কিন্ন শব্দটি মাকনূনের ধাতু থেকেই এসেছে। ফলে বিশেষণটির ব্যাখ্যা তিনি দেন সেই আশ্রয়ের নাম করে, যার ইঙ্গিত শব্দটির ভেতরেই আছে। তাঁর বাক্যে সুরক্ষিত মুক্তা মানে এমন মুক্তা, যার ওপর একটা আবরণ আছে।"
          },
          {
            "en": "Ibn Kathir in Arabic says nearly the same: as if they were the fresh pearl, al-lu'lu' ar-ratb, in its whiteness and its clarity. His word ratb means moist or fresh, and as-Sa'di uses it too. The Muyassar names the same pair as at-Tabari, clarity and beauty, and places the guarding in the shells: masun fi asdafihi, kept safe in its shells. So three sources meet on the core of the image. It is a pearl's white clearness, and it has lasted because something covered it.",
            "bn": "আরবি তাফসীরে ইবন কাসীর প্রায় একই কথা বলেন: তারা যেন শুভ্রতা আর স্বচ্ছতায় তাজা মুক্তা, আল-লু'লুউর রাতব। রাতব মানে আর্দ্র বা তাজা, সা'দীও এ শব্দ ব্যবহার করেন। মুয়াসসার তাবারীর মতোই দুটি গুণের নাম নেয়, স্বচ্ছতা আর সৌন্দর্য। আর সুরক্ষার জায়গা দেখায় ঝিনুকের খোলে: মাসূনুন ফী আসদাফিহি, নিজের ঝিনুকে সুরক্ষিত। তিনটি সূত্র তাই ছবির মূল জায়গায় এক হয়। সেটা হলো মুক্তার সাদা স্বচ্ছতা, যা টিকে আছে কারণ কিছু একটা তাকে ঢেকে রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Reach of Hands",
          "bn": "হাতের নাগালের বাইরে"
        },
        "p": [
          {
            "en": "Al-Baghawi defines al-maknun in a few words: al-makhzun fi s-sadaf, lam tamassahu l-aydi, stored in the shell, untouched by hands. The first half says where the pearl is kept, and the second what keeping it achieves. Al-Qurtubi gives the same second half and adds another thing held off: the pearl that hands have not touched and on which no dust has fallen. Then he states the result. Because of that, he says, it is at the utmost it can be of clarity and lustre.",
            "bn": "বাগাভী আল-মাকনূনের সংজ্ঞা দেন অল্প কথায়: আল-মাখযূনু ফিস সাদাফ, লাম তামাসসাহুল আইদী, ঝিনুকে জমা রাখা, কোনো হাত যাকে ছোঁয়নি। প্রথম অংশ জানায় মুক্তা কোথায় রাখা, দ্বিতীয় অংশ জানায় রেখে দেওয়ার ফল কী। কুরতুবী দ্বিতীয় অংশটুকু একইভাবে বলেন, আর দূরে রাখা আরেকটি জিনিসের কথা যোগ করেন: যে মুক্তায় হাত পড়েনি, ধুলোও জমেনি। তারপর তিনি ফলটা বলে দেন। এ কারণেই স্বচ্ছতা আর ঝলমলে দীপ্তিতে তা থাকে সর্বোচ্চ অবস্থায়।"
          },
          {
            "en": "Al-Qurtubi's word for that lustre is tala'lu', gleaming, and it is built on the same letters as lu'lu', pearl. In Arabic the pearl and its shining share a root, so his gloss stays inside the word it explains. As-Sa'di widens what the pearl is kept from. In his reading it is mastur, screened, from eyes, from the wind and from the sun. Each commentator names a little more of what the cover holds off: hands for al-Baghawi, hands and dust for al-Qurtubi, eyes, wind and sun for as-Sa'di.",
            "bn": "এই দীপ্তির জন্য কুরতুবী যে শব্দ ব্যবহার করেন, তা হলো তালা'লু', অর্থাৎ ঝিকমিক করা। শব্দটি গড়া হয়েছে লু'লু', অর্থাৎ মুক্তার একই অক্ষরগুলো দিয়ে। আরবিতে মুক্তা আর তার ঝলকের ধাতু এক। তাই কুরতুবীর ব্যাখ্যা যে শব্দের ব্যাখ্যা দিচ্ছে, তার গণ্ডির ভেতরেই থাকে। সা'দী মুক্তাকে আরও বেশি কিছু থেকে আড়াল করেন। তাঁর ব্যাখ্যায় তা মাস্তূর, আড়ালে রাখা: চোখ থেকে, বাতাস থেকে, রোদ থেকে। প্রত্যেক তাফসীরকার আবরণটা কী কী ঠেকিয়ে রাখে, তার তালিকায় একটু করে যোগ করেন। বাগাভীর কাছে হাত, কুরতুবীর কাছে হাত ও ধুলো, আর সা'দীর কাছে চোখ, বাতাস ও রোদ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Root for Shelter",
          "bn": "আশ্রয় বোঝানো এক ধাতু"
        },
        "p": [
          {
            "en": "Maknun comes from the root k-n-n, which in the Qur'an keeps to one idea: a covering that shelters or hides. In 16:81 Allah has made for people aknan in the mountains, places of shelter. In 27:74 and 28:69 the Lord knows ma tukinnu suduruhum, what their breasts conceal, and in 2:235 there is no blame for what a man keeps concealed within himself. Coverings, akinna, are placed over hearts in 6:25 and elsewhere. The cover can protect or it can hide; the word itself says only that something is held behind it.",
            "bn": "মাকনূন এসেছে ক-ন-ন ধাতু থেকে। কুরআনে এ ধাতু একটি ভাবকেই ধরে রাখে: এমন আবরণ, যা আশ্রয় দেয় বা আড়াল করে। ১৬:৮১ আয়াতে আল্লাহ মানুষের জন্য পাহাড়ে বানিয়েছেন আকনান, আশ্রয়ের জায়গা। ২৭:৭৪ ও ২৮:৬৯ আয়াতে রব জানেন মা তুকিন্নু সুদূরুহুম, তাদের অন্তর যা লুকিয়ে রাখে। ২:২৩৫ আয়াতে মানুষ মনের ভেতরে যা গোপন রাখে, তাতে কোনো দোষ নেই বলা হয়েছে। ৬:২৫ সহ আরও কয়েক জায়গায় অন্তরের ওপর আকিন্না, অর্থাৎ আবরণ রাখার কথা এসেছে। আবরণ রক্ষাও করতে পারে, আড়ালও করতে পারে। শব্দটা নিজে শুধু এটুকু বলে যে কিছু একটা তার পেছনে রাখা আছে।"
          },
          {
            "en": "The adjective maknun itself occurs four times. It describes the eggs of 37:49, the pearls the youths are likened to in 52:24, the pearls here, and, later in this same surah, the book that holds the Qur'an: fi kitabin maknun, in a book well guarded (56:78), which none touch but the purified (56:79). No commentator consulted for this verse links the two passages, and the page draws nothing from the link beyond the words. Yet the word does the same work in both places: what is maknun is kept out of reach of what would reach it.",
            "bn": "মাকনূন বিশেষণটি কুরআনে এসেছে ৪ বার। ৩৭:৪৯ আয়াতে ডিমের বেলায়, ৫২:২৪ আয়াতে কিশোরদের যে মুক্তার সঙ্গে তুলনা করা হয়েছে তার বেলায়, এখানে মুক্তার বেলায়। আর এই সূরারই সামনের দিকে সেই কিতাবের বেলায়, যার ভেতরে কুরআন সংরক্ষিত: ফী কিতাবিম মাকনূন, সুরক্ষিত কিতাবে (৫৬:৭৮), পবিত্ররা ছাড়া যাকে কেউ ছোঁয় না (৫৬:৭৯)। এ আয়াতের জন্য দেখা কোনো তাফসীরকার দুই জায়গাকে জোড়েননি। এ পাতাও শব্দের মিলের বাইরে কিছু টেনে বের করে না। তবু দুই জায়গায় শব্দটা একই কাজ করে: যা মাকনূন, তা রাখা থাকে নাগালের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Flaw on Any Side",
          "bn": "কোনো দিকেই খুঁত নেই"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest gloss. As if they were the pearl, white, fresh, clear and radiant, screened from eyes, wind and sun, whose colour is among the finest of colours, in which there is no flaw in any respect. So too the hur 'in, he goes on: there is no flaw in them in any respect; rather they are complete in their qualities and beautiful in their attributes. He then turns the image towards the one who looks. Whatever of it you consider, you find in it nothing but what gladdens the heart and delights the eye.",
            "bn": "সবচেয়ে পূর্ণ ব্যাখ্যা দেন সা'দী। তারা যেন মুক্তা: সাদা, তাজা, স্বচ্ছ আর উজ্জ্বল। চোখ, বাতাস আর রোদ থেকে আড়ালে রাখা। তার রং সবচেয়ে সুন্দর রংগুলোর একটি, কোনো দিক থেকেই তাতে কোনো খুঁত নেই। তারপর তিনি বলেন, হূর ঈনও তেমনি। কোনো দিক থেকে তাদের মধ্যে কোনো খুঁত নেই। বরং তাদের গুণাবলি পরিপূর্ণ, তাদের বৈশিষ্ট্য সুন্দর। এরপর তিনি ছবিটাকে ঘুরিয়ে দেন যে দেখছে তার দিকে। এর যে দিকেই আপনি মনোযোগ দিন, পাবেন শুধু এমন কিছু, যা মনকে খুশি করে আর চোখকে মুগ্ধ করে।"
          },
          {
            "en": "Al-Qurtubi points the likeness in a related direction. The women, he says, are alike in beauty from all their sides, with no side falling short of another. He supports it with a line of poetry, which in his text runs: as though she had been created inside the shell of a pearl, so every side of her is a face to one who watches (our translation). The poet's image is the pearl's own: there is no side of it that is not its face. Al-Qurtubi and as-Sa'di thus reach one point by two routes. Nothing in what is described falls short.",
            "bn": "কুরতুবী উপমাটিকে কাছাকাছি আরেক দিকে নিয়ে যান। তাঁর কথায়, সব দিক থেকেই তাদের সৌন্দর্য সমান, কোনো দিক অন্য দিকের চেয়ে কম নয়। কথাটির পক্ষে তিনি একটি কবিতার পঙক্তি আনেন: সে যেন জন্মেছে মুক্তার খোলের ভেতরে, তাই তার প্রতিটি দিকই চেয়ে থাকা মানুষের সামনে একটি মুখ (আমাদের অনুবাদ)। কবির ছবিটা আসলে মুক্তারই ছবি। মুক্তার এমন কোনো দিক নেই, যা তার মুখ নয়। এভাবে কুরতুবী আর সা'দী দুই পথ ধরে একই জায়গায় পৌঁছান। যার বর্ণনা দেওয়া হচ্ছে, তার কোথাও কোনো ঘাটতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Else Pearls Appear",
          "bn": "কুরআনের আর কোথায় মুক্তা"
        },
        "p": [
          {
            "en": "Ibn Kathir does not elaborate. He sends the reader back: the likeness came before in as-Saffat, as if they were eggs well guarded (37:49), and their description came before in ar-Rahman as well. He does not say which verses of ar-Rahman he means. In that surah the Qur'an likens the companions to rubies and coral (55:58), calls them hur kept in pavilions (55:72), and says they restrain their glances, untouched before them (55:56). Those verses have their own pages. Read together, the three surahs keep returning to two ideas: clear beauty, and being kept.",
            "bn": "ইবন কাসীর কথা বাড়ান না। তিনি পাঠককে পেছনে পাঠিয়ে দেন: এ উপমা আগে সূরা সাফফাতে এসেছে, তারা যেন সযত্নে ঢেকে রাখা ডিম (৩৭:৪৯), আর তাদের বর্ণনা সূরা আর-রহমানেও আগে এসেছে। আর-রহমানের কোন আয়াতের কথা তিনি বলছেন, তা উল্লেখ করেননি। সে সূরায় কুরআন সঙ্গিনীদের তুলনা করেছে পদ্মরাগ আর প্রবালের সঙ্গে (৫৫:৫৮), বলেছে তারা তাঁবুতে সুরক্ষিত হূর (৫৫:৭২), আর তারা দৃষ্টি সংযত রাখে, আগে কেউ তাদের স্পর্শ করেনি (৫৫:৫৬)। ওই আয়াতগুলোর আলাদা পাতা আছে। তিনটি সূরা মিলিয়ে পড়লে দুটি ভাব বারবার ফিরে আসে: স্বচ্ছ সৌন্দর্য, আর সুরক্ষিত থাকা।"
          },
          {
            "en": "The pearl itself appears in a handful of other places. It comes out of the two seas in 55:22. In 22:23 and 35:33 the people of the Garden are adorned with bracelets of gold and with pearl. In 52:24 the youths who go round are as if they were guarded pearls, and in 76:19, when you see them, you would think them scattered pearls, lu'lu'an manthura. The youths of 56:17 have their own page, and nothing here retells them. The words alone show the range: pearls guarded and pearls scattered, pearls worn and pearls drawn from the sea.",
            "bn": "মুক্তার কথা কুরআনের আরও কয়েকটি জায়গায় আছে। ৫৫:২২ আয়াতে তা বেরিয়ে আসে দুই সাগর থেকে। ২২:২৩ ও ৩৫:৩৩ আয়াতে জান্নাতবাসীদের সাজানো হবে সোনার কাঁকন আর মুক্তা দিয়ে। ৫২:২৪ আয়াতে যে কিশোরেরা ঘুরে ঘুরে সেবা করে, তারা যেন সুরক্ষিত মুক্তা। আর ৭৬:১৯ আয়াতে তাদের দেখলে মনে হবে ছড়িয়ে রাখা মুক্তা, লু'লুআম মানসূরা। ৫৬:১৭ আয়াতের কিশোরদের আলাদা পাতা আছে, এখানে তাদের কথা আবার বলা হচ্ছে না। শুধু শব্দগুলোই দেখিয়ে দেয় পরিসরটা কত বড়: আগলে রাখা মুক্তা আর ছড়ানো মুক্তা, গায়ে পরা মুক্তা আর সাগর থেকে তোলা মুক্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Material Set to One Side",
          "bn": "যা এ পাতায় রাখা হয়নি"
        },
        "p": [
          {
            "en": "Some material in the sources is left aside on purpose. Ibn Kathir opens his entry on this verse by discussing how the words before it, wa hurun 'in, were read, with parallels from 5:6 and 76:21. That belongs to 56:22, where it is treated, and it is not retold here. Ma'arif al-Qur'an, in its group of 56:21 to 56:26, speaks only of the meat of birds and says nothing on this verse. The English abridgement of Ibn Kathir available for this slot covers the verses before it rather than this verse, so it is not used.",
            "bn": "সূত্রের কিছু অংশ জেনেশুনেই বাদ রাখা হয়েছে। এ আয়াতের আলোচনা ইবন কাসীর শুরু করেন আগের শব্দ দুটি, ওয়া হূরুন ঈন, কীভাবে পড়া হয়েছে তা দিয়ে, আর তুলনা টানেন ৫:৬ ও ৭৬:২১ আয়াতের সঙ্গে। সে আলোচনা ৫৬:২২ আয়াতের, সেখানে তা এসেছে, এখানে আবার বলা হচ্ছে না। মাআরিফুল কুরআন ৫৬:২১ থেকে ৫৬:২৬ পর্যন্ত একসঙ্গে আলোচনা করে, কিন্তু কথা বলে শুধু পাখির গোশত নিয়ে, এ আয়াত নিয়ে কিছু বলে না। এ জায়গার জন্য ইবন কাসীরের যে সংক্ষিপ্ত ইংরেজি সংস্করণ পাওয়া গেছে, তা আগের আয়াতগুলো নিয়ে, এটি নিয়ে নয়। তাই সেটি ব্যবহার করা হয়নি।"
          },
          {
            "en": "Al-Baghawi follows his gloss with reports introduced only by yurwa, it is narrated, about light and adornment in the Garden. He names no narrator and gives no chain, and no grading attaches to them, so the page does not repeat their content and builds nothing on them. None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it, and none is cited here. What the sources do give is enough for three words: a pearl, its clearness, and the covering that kept it so.",
            "bn": "বাগাভী তাঁর ব্যাখ্যার পর কয়েকটি বর্ণনা আনেন শুধু 'ইউরওয়া', অর্থাৎ 'বর্ণিত আছে' বলে। সেগুলো জান্নাতের আলো আর সাজসজ্জা নিয়ে। তিনি কোনো বর্ণনাকারীর নাম বলেন না, কোনো সনদও দেন না, আর সেগুলোর কোনো মানও উল্লেখ নেই। তাই এ পাতা সেগুলোর বিষয়বস্তু তুলে ধরে না, সেগুলোর ওপর কিছু দাঁড় করায়ও না। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি, তাই এখানে কোনো হাদীস আনা হয়নি। তিনটি শব্দের জন্য সূত্রগুলো যা দেয়, তা-ই যথেষ্ট: একটি মুক্তা, তার স্বচ্ছতা, আর সেই আবরণ, যা তাকে এমন রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Now, Rewarded Then",
          "bn": "আজ আগলে রাখা, কাল প্রতিদান"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah promises in the Garden, and only as far as its words go. The whiteness in the glosses is the clearness of a pearl. It sets no standard of complexion for anyone in this world and gives no licence to rank people by their colour. Nor does the image of a guarded pearl make any woman here an object to be stored or displayed. The commentators speak with restraint, of clearness, of what was kept untouched, of no flaw, and the page keeps to that restraint.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জান্নাতে আল্লাহর প্রতিশ্রুতির বর্ণনা দেয়, আর তার শব্দ যতদূর যায়, ততদূরই। ব্যাখ্যাগুলোতে যে শুভ্রতার কথা, তা মুক্তার স্বচ্ছতা। এ দুনিয়ার কারও গায়ের রঙের জন্য তা কোনো মানদণ্ড নয়, রং দেখে মানুষকে ছোট-বড় করার কোনো অনুমতিও দেয় না। আগলে রাখা মুক্তার ছবি এখানকার কোনো নারীকে জমিয়ে রাখার বা প্রদর্শনের বস্তু বানায় না। তাফসীরকারেরা কথা বলেছেন সংযমের সঙ্গে: স্বচ্ছতা, অস্পৃষ্ট থাকা, খুঁতহীনতা। এ পাতাও সেই সংযমের মধ্যেই থাকে।"
          },
          {
            "en": "The next verse gives the reason for the whole list: a reward for what they used to do (56:24). Set beside this verse, it leaves a quiet lesson. What is guarded keeps its clearness, and what is given in the Garden is tied to deeds done here. Much in a life wears thin by being handled in public: intentions, private worship, the good that no one needs to see. Your Lord knows what the breasts conceal (27:74). A believer can keep some things maknun now, in their shell, and trust them to the One who sees.",
            "bn": "পুরো তালিকার কারণ জানিয়ে দেয় পরের আয়াত: তারা যা করত, তার প্রতিদান (৫৬:২৪)। এ আয়াতের পাশে রাখলে সেটা একটা নীরব শিক্ষা রেখে যায়। যা আগলে রাখা হয়, তার স্বচ্ছতা টিকে থাকে। আর জান্নাতে যা দেওয়া হবে, তা বাঁধা আছে এখানকার আমলের সঙ্গে। জীবনের অনেক কিছু সবার সামনে নাড়াচাড়া হতে হতে পাতলা হয়ে যায়: নিয়ত, একান্ত ইবাদত, এমন নেকি যা কারও দেখার দরকার নেই। অন্তর যা লুকিয়ে রাখে, আপনার রব তা জানেন (২৭:৭৪)। একজন মুমিন কিছু জিনিস এখনই মাকনূন রাখতে পারেন, ঝিনুকের ভেতরে, আর সেগুলো সঁপে দিতে পারেন সেই সত্তার হাতে, যিনি সব দেখেন।"
          }
        ]
      }
    ]
  },
  "56:25": {
    "sections": [
      {
        "h": {
          "en": "Six Words Turning to the Ear",
          "bn": "ছয় শব্দে কানের দিকে ফেরা"
        },
        "p": [
          {
            "en": "La yasma'una fiha laghwan wa la ta'thima: they will not hear therein idle talk, nor anything sinful. The verse has six words in Arabic. Until now the list of the Garden's gifts has been of things served, eaten and seen: cups from a flowing spring, fruit of their own choosing, the meat of whatever birds they desire, and companions with wide, beautiful eyes. Here the description moves to another sense. It no longer speaks of what reaches the hand or the eye, but of what reaches the ear, and what it promises is defined first by what is absent.",
            "bn": "লা ইয়াসমা'ঊনা ফীহা লাগবান ওয়া লা তা'সীমা: সেখানে তারা শুনবে না কোনো অনর্থক কথা, গুনাহের কোনো কথাও না। আরবিতে আয়াতটি মাত্র ৬টি শব্দের। এ পর্যন্ত জান্নাতের নিয়ামতের যে তালিকা চলছিল, তার সবই পরিবেশন করার, খাওয়ার আর দেখার জিনিস: বহমান ঝরনার পানপাত্র, নিজের পছন্দমতো ফল, মন যে পাখির গোশত চায় তা, আর ডাগর সুন্দর চোখের সঙ্গিনী। এখানে এসে বর্ণনা আরেক ইন্দ্রিয়ের দিকে ঘুরে যায়। হাতে বা চোখে যা পৌঁছায়, সে কথা আর নয়। এবার কথা কানে যা পৌঁছায় তা নিয়ে, আর সেই প্রতিশ্রুতির পরিচয় শুরু হয় যা থাকবে না তা দিয়ে।"
          },
          {
            "en": "Two verses frame it. Just before, 56:24 calls everything listed jaza'an bima kanu ya'malun, a reward for what they used to do. Earlier, 56:19 removed the harms of the drink; here it is the harms of speech that are removed. Just after, 56:26 completes the sentence with an exception: illa qilan salaman salama, only the saying, peace, peace. Ibn Kathir quotes the two verses together as one passage before explaining them, and the Muyassar explains both in a single sentence. This article reads 56:25 with that completion in view, while keeping its focus on the two words the verse negates.",
            "bn": "দুটি আয়াত একে দুদিক থেকে ঘিরে রেখেছে। ঠিক আগে ৫৬:২৪ আয়াত তালিকার সবকিছুকে বলেছে জাযাআম বিমা কানূ ইয়া'মালূন, তারা যা করত তার প্রতিদান। তারও আগে ৫৬:১৯ আয়াত পানীয়ের ক্ষতিগুলো সরিয়ে দিয়েছিল। এখানে সরানো হলো কথার ক্ষতি। ঠিক পরে ৫৬:২৬ আয়াত একটি ব্যতিক্রম জুড়ে বাক্যটি পূর্ণ করে: ইল্লা কীলান সালামান সালামা, কেবল একটি কথা, সালাম, সালাম। ইবন কাসীর ব্যাখ্যার আগে দুই আয়াত একসঙ্গে উদ্ধৃত করেন, যেন একই অংশ। মুয়াসসার দুটির ব্যাখ্যা দেয় এক বাক্যে। এই লেখাও ৫৬:২৫ পড়বে সেই পূর্ণতার কথা মাথায় রেখে, তবে মনোযোগ থাকবে আয়াতে নাকচ করা দুটি শব্দের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Untrue, or Simply Worthless",
          "bn": "অসত্য, নাকি নিছক মূল্যহীন"
        },
        "p": [
          {
            "en": "Laghw draws several glosses, and each can be traced to a named commentator. Al-Qurtubi reports from Ibn 'Abbas that the verse's pair, laghwan wa la ta'thima, means batilan wa la kadhiba: falsehood, and no lying. At-Tabari's own gloss matches the first half: they will not hear in it batil min al-qawl, falsehood in speech. The Muyassar uses the same word, saying they will not hear falsehood in the Garden. On this line of reading, laghw is speech that is untrue, and the first thing the verse removes from the Garden's company is the false word.",
            "bn": "লাগব শব্দের ব্যাখ্যা কয়েক রকম, আর প্রতিটির পেছনে একজন নির্দিষ্ট তাফসীরকারের নাম আছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আয়াতের জোড়া শব্দ লাগবান ওয়া লা তা'সীমা মানে বাতিলান ওয়া লা কাযিবা: বাতিল কথা নয়, মিথ্যাও নয়। তাবারীর নিজের ব্যাখ্যা প্রথম অংশের সঙ্গে মিলে যায়। তিনি বলেন, সেখানে তারা শুনবে না বাতিল মিনাল কাওল, অর্থাৎ বাতিল কথা। মুয়াসসারও একই শব্দ ব্যবহার করে: জান্নাতে তারা বাতিল কিছু শুনবে না। এই ধারায় লাগব মানে অসত্য কথা। জান্নাতের মজলিস থেকে আয়াতটি প্রথমেই সরিয়ে দেয় মিথ্যা কথাকে।"
          },
          {
            "en": "Other commentators look less at truth than at worth. Al-Qurtubi defines laghw as ma yulgha min al-kalam, what is discarded of speech, the word that is dropped because it counts for nothing. As-Sa'di says they will not hear in the Gardens of Bliss speech that is discarded and in which there is no benefit. Ibn Kathir gives the fullest description: laghi speech is ghathth, worthless, either empty of meaning or carrying a meaning that is base or feeble. He supports it with 88:11, where no laghiya, no idle word, is heard in the Garden.",
            "bn": "অন্য তাফসীরকারেরা সত্য-মিথ্যার চেয়ে কথার মূল্যের দিকে বেশি তাকান। কুরতুবীর সংজ্ঞায় লাগব হলো মা ইউলগা মিনাল কালাম, কথার যে অংশ ফেলে দেওয়া হয়, কারণ তার কোনো দাম নেই। সা'দী বলেন, নিয়ামতের জান্নাতে তারা এমন কথা শুনবে না যা ফেলে দেওয়ার মতো, যাতে কোনো উপকার নেই। সবচেয়ে বিস্তারিত বর্ণনা ইবন কাসীরের। তাঁর মতে লাগব কথা হলো গাছছ, অসার কথা। হয় তা অর্থশূন্য, নয়তো এমন অর্থ বহন করে যা তুচ্ছ বা দুর্বল। এর সমর্থনে তিনি ৮৮:১১ আয়াত আনেন, যেখানে বলা হয়েছে জান্নাতে কোনো লাগিয়াহ, কোনো অনর্থক কথা শোনা যাবে না।"
          },
          {
            "en": "These glosses do not contradict one another, and none of the commentators sets his own against another's. Read together, they describe two ways in which speech can fail. It can fail by being false, as in the glosses of Ibn 'Abbas, at-Tabari and the Muyassar. Or it can fail by being empty, as in those of al-Qurtubi, as-Sa'di and Ibn Kathir, where the word may be true and still be worth nothing to anyone. On the commentators' account, the verse removes both kinds from the Garden: nothing heard there is untrue, and nothing heard there is wasted.",
            "bn": "এই ব্যাখ্যাগুলো একটি আরেকটির বিরোধী নয়। কোনো তাফসীরকার নিজের ব্যাখ্যাকে অন্যের বিপরীতে দাঁড় করাননি। পাশাপাশি পড়লে বোঝা যায়, কথা দুইভাবে ব্যর্থ হতে পারে। এক, মিথ্যা হয়ে, যেমনটা ইবন আব্বাস (রাঃ), তাবারী আর মুয়াসসারের ব্যাখ্যায়। দুই, ফাঁপা হয়ে, যেমনটা কুরতুবী, সা'দী আর ইবন কাসীরের ব্যাখ্যায়। সেখানে কথাটা সত্য হলেও কারও কোনো কাজে আসে না। তাফসীরকারদের বিবরণ অনুযায়ী আয়াতটি জান্নাত থেকে দুটোকেই সরিয়ে দেয়। সেখানে যা শোনা যায় তার কিছুই অসত্য নয়, কিছুই বৃথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Leave a Stain",
          "bn": "যে কথা দাগ রেখে যায়"
        },
        "p": [
          {
            "en": "Ta'thim is a verbal noun from the root of ithm, sin, and here the commentators divide into sides. The first side reads it as speech that brings sin. At-Tabari says: laysa fiha ma yu'aththimuhum, there is nothing in it that makes them sinful. As-Sa'di says they will not hear speech that makes its speaker sinful. The Muyassar places the sin on the hearer's side: they do not hear anything they would incur sin by hearing. Ibn Kathir's gloss sits close to these: wa la ta'thima means no speech in which there is qubh, ugliness.",
            "bn": "তা'সীম শব্দটি ইসম, অর্থাৎ গুনাহ, ধাতু থেকে আসা ক্রিয়াবাচক বিশেষ্য। এখানে এসে তাফসীরকারেরা দুই দিকে ভাগ হয়ে যান। প্রথম দিকের মতে এটি এমন কথা যা গুনাহ ডেকে আনে। তাবারী বলেন: লাইসা ফীহা মা ইউআসসিমুহুম, সেখানে এমন কিছু নেই যা তাদের গুনাহগার বানায়। সা'দী বলেন, তারা এমন কথা শুনবে না যা বক্তাকে গুনাহগার করে। মুয়াসসার গুনাহটা রাখে শ্রোতার দিকে: এমন কিছু তারা শুনবে না, যা শুনলে তাদের গুনাহ হতো। ইবন কাসীরের ব্যাখ্যাও এদের কাছাকাছি। তাঁর মতে ওয়া লা তা'সীমা মানে এমন কোনো কথা নয়, যাতে আছে কুবহ, কদর্যতা।"
          },
          {
            "en": "Within this side there is still a difference of angle. For as-Sa'di the sin falls on the speaker; for the Muyassar it falls on the listener; at-Tabari's wording, nothing that makes them sinful, leaves both open. In the pairing al-Qurtubi reports from Ibn 'Abbas, kadhib, lying, stands where ta'thim stands in the verse, which makes the second word a kind of false speech too. What these readings share is that the verse names the content of a word: in the Garden there is no sentence whose substance is sin, ugliness or a lie.",
            "bn": "এই দিকের ভেতরেও দৃষ্টিকোণের পার্থক্য আছে। সা'দীর কাছে গুনাহ বর্তায় যে বলে তার উপর। মুয়াসসারের কাছে বর্তায় যে শোনে তার উপর। তাবারীর ভাষা, 'এমন কিছু নেই যা তাদের গুনাহগার বানায়', দুটোর পথই খোলা রাখে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে যে জোড়া ব্যাখ্যা বর্ণনা করেন, তাতে আয়াতের তা'সীমের জায়গায় বসেছে কাযিব, মিথ্যা। তাতে দ্বিতীয় শব্দটিও হয়ে যায় একরকম অসত্য কথা। এসব ব্যাখ্যার মিল এক জায়গায়: আয়াতটি কথার বিষয়বস্তুর কথা বলছে। জান্নাতে এমন কোনো বাক্য নেই, যার সারকথা গুনাহ, কদর্যতা বা মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Telling Someone, You Have Sinned",
          "bn": "কাউকে বলা, তুমি গুনাহ করেছ"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens a second side by looking at the form of the word. Ta'thim, he says, is the masdar of aththamtuhu, which means I said to him, you have sinned. On this reading the word names not sinful content but an accusation. He then quotes Muhammad ibn Ka'b: wa la ta'thima means la yu'aththimu ba'duhum ba'dan, they do not charge one another with sin. The Garden, on this view, is a company in which no one calls another a sinner, and no one hears himself called one.",
            "bn": "কুরতুবী শব্দের গঠনের দিকে তাকিয়ে দ্বিতীয় একটি দিক খুলে দেন। তাঁর মতে তা'সীম হলো আসসামতুহু ক্রিয়ার মাসদার, যার মানে: আমি তাকে বললাম, তুমি গুনাহ করেছ। এই পাঠে শব্দটি গুনাহের কথা বোঝায় না, বোঝায় অভিযোগ। এরপর তিনি মুহাম্মাদ ইবন কা'বের কথা উদ্ধৃত করেন: ওয়া লা তা'সীমা মানে লা ইউআসসিমু বা'দুহুম বা'দা, তারা একে অন্যকে গুনাহগার বলবে না। এই মতে জান্নাতের মজলিসে কেউ কাউকে পাপী বলে ডাকে না, কেউ নিজের সম্পর্কে এমন ডাক শোনেও না।"
          },
          {
            "en": "Al-Qurtubi also records Mujahid, who glosses the pair as shatman wa la ma'thaman: no abuse, and no sin. In that pairing laghw becomes reviling, speech aimed at another person to hurt him, which sits nearer the accusation reading than the falsehood one. So the sources give two sides. One, at-Tabari, as-Sa'di and the Muyassar, with Ibn Kathir close by, hears in ta'thim speech that carries sin. The other, through al-Qurtubi's account of the word and Muhammad ibn Ka'b, hears one person charging another with sin. Both are kept here, and neither is ranked.",
            "bn": "কুরতুবী মুজাহিদের ব্যাখ্যাও লিপিবদ্ধ করেন। তাঁর ভাষায় জোড়াটির মানে শাতমান ওয়া লা মা'সামা: গালি নয়, গুনাহও নয়। এই জোড়ায় লাগব হয়ে যায় গালাগাল, অর্থাৎ অন্যকে আঘাত করার জন্য ছোড়া কথা। এটি মিথ্যার ব্যাখ্যার চেয়ে অভিযোগের ব্যাখ্যার বেশি কাছাকাছি। তাহলে সূত্রগুলো দুটি দিক দেয়। একদিকে তাবারী, সা'দী আর মুয়াসসার, কাছাকাছি ইবন কাসীরও। তাঁরা তা'সীমে শোনেন গুনাহ বহনকারী কথা। অন্যদিকে কুরতুবীর শব্দবিশ্লেষণ আর মুহাম্মাদ ইবন কা'ব। তাঁরা এতে শোনেন একজনের অন্যজনকে গুনাহগার বলার কথা। এখানে দুটোই রাখা হলো, কোনোটিকে অন্যটির উপরে তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bread, Milk and One Verb",
          "bn": "রুটি, দুধ আর একটি ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari records a grammatical question about the verse. An unnamed scholar of the Arabs' speech from the people of Basra pointed out that ta'thim is not something heard; only laghw is heard. The verb yasma'una, they hear, nevertheless governs both nouns. The Basran's answer was that Arabic allows this, as in the phrase akaltu khubzan wa labanan, I ate bread and milk. Milk is not eaten, yet the sentence is sound, because the verb has with it something that is eaten. At-Tabari reports the remark and adds no judgement of his own.",
            "bn": "তাবারী আয়াতটি নিয়ে একটি ব্যাকরণগত প্রশ্নের কথা লিখে রেখেছেন। বসরার এক আরবি ভাষাবিদ, যাঁর নাম তিনি বলেননি, দেখিয়েছিলেন যে তা'সীম শোনার জিনিস নয়, শোনা যায় কেবল লাগব। তবু ইয়াসমা'ঊনা, তারা শুনবে, ক্রিয়াটি দুটো শব্দের উপরই কাজ করছে। বসরার সেই আলেমের জবাব: আরবি ভাষায় এমনটা চলে। যেমন বলা হয় আকালতু খুবযান ওয়া লাবানান, আমি রুটি আর দুধ খেলাম। দুধ তো খাওয়া হয় না, পান করা হয়। তবু বাক্যটি শুদ্ধ, কারণ ক্রিয়ার সঙ্গে খাওয়ার মতো একটা জিনিস আছে। তাবারী মন্তব্যটি উল্লেখ করেছেন, নিজের কোনো রায় যোগ করেননি।"
          },
          {
            "en": "The verb carries part of the promise in its own right. The verse does not only say that the people of the Garden will not speak idly or sinfully; it says that no such speech will reach their ears at all, from anyone. In this world a person can guard his own tongue and still sit through other people's falsehood, mockery and quarrels, and go home carrying what he heard. Whichever way ta'thim is read, as sinful speech or as an accusation, the verb promises an ear that nothing said in that company will hurt.",
            "bn": "ক্রিয়াটি নিজেও প্রতিশ্রুতির একটা অংশ বহন করে। আয়াত শুধু এটুকু বলছে না যে জান্নাতবাসীরা অনর্থক বা গুনাহের কথা বলবে না। বলছে, এমন কোনো কথা কারও মুখ থেকেই তাদের কানে পৌঁছাবে না। দুনিয়ায় মানুষ নিজের জিহ্বা সামলে রাখতে পারে, তবু অন্যের মিথ্যা, ঠাট্টা-বিদ্রূপ আর ঝগড়া বসে বসে শুনতে হয়, আর যা শুনল তার ভার নিয়ে ঘরে ফিরতে হয়। তা'সীমকে গুনাহের কথা ধরা হোক বা অভিযোগ, ক্রিয়াটি এমন এক কানের প্রতিশ্রুতি দেয়, যাকে সেই মজলিসের কোনো কথা আঘাত করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace, Said and Said Again",
          "bn": "সালাম, তারপর আবার সালাম"
        },
        "p": [
          {
            "en": "What is heard instead is given in 56:26. At-Tabari says they hear nothing of speech there except a saying that is salam, which he explains as aslam mimma takrah, the most free of anything you would dislike. The Muyassar reads the exception as speech free of these faults, together with the greeting they give each other. Ibn Kathir takes it as the greeting they give each other, citing 14:23, their greeting therein will be peace, and adds that their speech is also free of laghw and ithm, idle talk and sin.",
            "bn": "তার বদলে কী শোনা যাবে, তা আছে ৫৬:২৬ আয়াতে। তাবারী বলেন, সেখানে তারা কোনো কথাই শুনবে না, কেবল এমন কথা ছাড়া যা সালাম। এর ব্যাখ্যায় তিনি বলেন আসলামু মিম্মা তাকরাহ: আপনার অপছন্দের সবকিছু থেকে সবচেয়ে মুক্ত। মুয়াসসারের পাঠে ব্যতিক্রমটি হলো এসব দোষ থেকে মুক্ত কথা, সঙ্গে তাদের পরস্পরকে সালাম দেওয়া। ইবন কাসীর একে ধরেন তাদের একে অন্যকে দেওয়া সালাম হিসেবে। প্রমাণ হিসেবে আনেন ১৪:২৩ আয়াত, সেখানে তাদের অভিবাদন হবে সালাম। সঙ্গে যোগ করেন, তাদের কথাও লাগব আর ইসম থেকে মুক্ত, অর্থাৎ অনর্থক কথা আর গুনাহ থেকে।"
          },
          {
            "en": "Who gives the greeting is reported in more than one way. Al-Qurtubi gives Ibn 'Abbas: they greet one another. Al-Baghawi reports the same from 'Ata': they greet one another with salam. Al-Qurtubi then adds two more readings under qila, it is said: that the angels greet them, or that their Lord greets them, and he does not argue for either. He also lists the grammatical options, among them that salam describes the saying, with the second salam standing in for the first, which gives the sense of a saying in which they are safe from laghw.",
            "bn": "সালামটা কে দেয়, সে বিষয়ে একাধিক বর্ণনা আছে। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা একে অন্যকে সালাম দেবে। বাগাভী আতা থেকে একই কথা বর্ণনা করেন: তারা পরস্পরকে সালাম দিয়ে অভিবাদন জানাবে। এরপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়', শব্দে আরও দুটি মত যোগ করেন: ফেরেশতারা তাদের সালাম দেবে, অথবা তাদের রব তাদের সালাম দেবেন। এর কোনোটির পক্ষে তিনি যুক্তি দেননি। ব্যাকরণের সম্ভাবনাগুলোও তিনি গুনে দেখান। তার একটি হলো, সালাম শব্দটি 'কথা'র বিশেষণ, আর দ্বিতীয় সালাম প্রথমটিরই বদল। তখন অর্থ দাঁড়ায় এমন কথা, যাতে তারা লাগব থেকে নিরাপদ।"
          },
          {
            "en": "As-Sa'di draws a lesson from the exception. The saying, he says, is good speech, because the Garden is dar at-tayyibin, the abode of the good, and nothing is in it except what is good. He calls this evidence of the fine manners of the Garden's people in how they address one another: theirs is the best of speech, the most gladdening to souls and the most free of every laghw and sin. He closes with a short prayer, asking Allah of His bounty. The negation clears away the faults, and the exception says what fills their place.",
            "bn": "সা'দী ব্যতিক্রমটি থেকে একটি শিক্ষা টানেন। তাঁর মতে এই কথা হলো উত্তম কথা, কারণ জান্নাত হলো দারুত তাইয়্যিবীন, পবিত্র মানুষের ঘর, আর সেখানে ভালো ছাড়া কিছুই নেই। তিনি একে প্রমাণ হিসেবে দেখেন যে জান্নাতবাসীরা একে অন্যের সঙ্গে কথা বলায় কত সুন্দর আদব রাখে। তাদের কথাই সেরা কথা, মনকে সবচেয়ে বেশি আনন্দ দেয়, আর সব রকম লাগব ও গুনাহ থেকে সবচেয়ে বেশি মুক্ত। শেষে ছোট্ট এক দোয়ায় তিনি আল্লাহর কাছে তাঁর অনুগ্রহ চান। নাকচের অংশ দোষগুলো সরিয়ে দেয়, আর ব্যতিক্রমের অংশ বলে দেয় তাদের জায়গা কী দিয়ে ভরবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Promise, Several Wordings",
          "bn": "এক প্রতিশ্রুতি, নানা শব্দে"
        },
        "p": [
          {
            "en": "The Qur'an promises the same quiet in other places, each time with a different companion word. In 52:23, of the cup the people of the Garden pass between them: la laghwun fiha wa la ta'thim, no idle talk in it and no sin, the very pair this verse uses. In 78:35: la yasma'una fiha laghwan wa la kidhdhaba, they hear in it neither idle talk nor lying. In 19:62: la yasma'una fiha laghwan illa salama, they hear in it no idle talk, only peace. And in 88:11, which Ibn Kathir cites here: la tasma'u fiha laghiya, no idle word is heard in it.",
            "bn": "কুরআন আরও কয়েক জায়গায় একই প্রশান্তির প্রতিশ্রুতি দিয়েছে, প্রতিবার সঙ্গী শব্দটি আলাদা। ৫২:২৩ আয়াতে, জান্নাতবাসীরা যে পানপাত্র পরস্পরের হাতে তুলে দেয় তার বিষয়ে: লা লাগবুন ফীহা ওয়া লা তা'সীম, তাতে নেই অনর্থক কথা, নেই গুনাহ। এ আয়াতের জোড়াটিই সেখানে আছে। ৭৮:৩৫ আয়াতে: লা ইয়াসমা'ঊনা ফীহা লাগবান ওয়া লা কিযযাবা, সেখানে তারা শুনবে না অনর্থক কথা, মিথ্যাও না। ১৯:৬২ আয়াতে: লা ইয়াসমা'ঊনা ফীহা লাগবান ইল্লা সালামা, সেখানে তারা অনর্থক কথা শুনবে না, শুধু সালাম। আর ৮৮:১১ আয়াত, যা ইবন কাসীর এখানে উদ্ধৃত করেন: লা তাসমা'উ ফীহা লাগিয়াহ, সেখানে কোনো অনর্থক কথা শোনা যাবে না।"
          },
          {
            "en": "Set side by side, these verses repeat laghw every time and vary what stands beside it: sin, lying, or the exception of peace. Idle talk is among the things the Qur'an most often names as missing from the Garden. Here in al-Waqi'ah the pattern is at its fullest: two things are negated, and the peace that takes their place is said twice. None of the commentaries fetched for this verse attaches a hadith to it or reports an occasion of revelation for it, so none is offered here.",
            "bn": "আয়াতগুলো পাশাপাশি রাখলে দেখা যায়, লাগব প্রতিবারই আছে, বদলায় শুধু তার পাশের শব্দ: কখনো গুনাহ, কখনো মিথ্যা, কখনো সালামের ব্যতিক্রম। জান্নাতে যা থাকবে না বলে কুরআন বারবার উল্লেখ করেছে, অনর্থক কথা তার অন্যতম। আর সূরা ওয়াকিআর এই জায়গায় ছকটি সবচেয়ে পূর্ণ। এখানে দুটি জিনিস নাকচ করা হয়েছে, আর তাদের জায়গায় যে সালাম আসে, তা বলা হয়েছে দুবার। এই আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিতেই আয়াতের সঙ্গে যুক্ত কোনো হাদীস বা শানে নুযূল নেই। তাই এখানে তেমন কিছু দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tongue Trained Before Arrival",
          "bn": "পৌঁছানোর আগেই জিহ্বার তালিম"
        },
        "p": [
          {
            "en": "The verse describes the Garden; it is not a command, and it says nothing about any person or group in this world. Still, the commentators' glosses hand a reader a practical list. Falsehood, lying, empty talk, speech of no benefit, abuse, ugliness, and charging others with sin: every one of them is named as absent there. Every one of them is also within reach of an ordinary tongue on an ordinary day, at a meal, in a message, or in a conversation about someone who is not in the room to answer.",
            "bn": "আয়াতটি জান্নাতের বর্ণনা, কোনো হুকুম নয়। দুনিয়ার কোনো ব্যক্তি বা দল সম্পর্কে এতে কিছুই বলা হয়নি। তবু তাফসীরকারদের ব্যাখ্যা পাঠকের হাতে একটা কাজের তালিকা তুলে দেয়। বাতিল কথা, মিথ্যা, ফাঁপা আলাপ, উপকারহীন কথা, গালাগাল, কদর্যতা, অন্যকে গুনাহগার বলা: এর প্রতিটির কথা বলা হয়েছে যে সেখানে থাকবে না। আবার এর প্রতিটিই সাধারণ এক দিনে সাধারণ এক জিহ্বার নাগালের মধ্যে। খাবারের টেবিলে, কোনো মেসেজে, কিংবা এমন কারও সম্পর্কে আলাপে, যে জবাব দিতে সেখানে উপস্থিত নেই।"
          },
          {
            "en": "The exception in 56:26 adds the other half. As-Sa'di reads it as a sign of the fine manners of the Garden's people towards each other, and manners are learned by practice. A salam given with its meaning, a complaint left unspoken when it would only wound, a correction offered quietly instead of a public charge of sin: these are small ways of keeping, before arrival, the customs of a company we hope to join. The hope does not secure the seat, but it can shape the tongue we hope will some day be heard there.",
            "bn": "৫৬:২৬ আয়াতের ব্যতিক্রম বাকি অর্ধেকটা যোগ করে। সা'দী একে দেখেন জান্নাতবাসীদের পরস্পরের প্রতি সুন্দর আদবের নিদর্শন হিসেবে, আর আদব শেখা হয় চর্চায়। অর্থ বুঝে দেওয়া সালাম, যে অভিযোগ শুধু আঘাতই করবে তা মুখে না আনা, সবার সামনে কাউকে গুনাহগার না বলে নিরিবিলিতে শুধরে দেওয়া। যে মজলিসে যোগ দেওয়ার আশা রাখি, পৌঁছানোর আগেই তার রীতি মেনে চলার এগুলো ছোট ছোট উপায়। আশা থাকলেই আসন নিশ্চিত হয় না। তবে সেই আশা জিহ্বাকে গড়ে দিতে পারে, যে জিহ্বার কথা একদিন সেখানে শোনা যাবে বলে আমরা চাই।"
          }
        ]
      }
    ]
  },
  "56:27": {
    "sections": [
      {
        "h": {
          "en": "Turning to the Right Hand",
          "bn": "ডান হাতের দলের দিকে ফেরা"
        },
        "p": [
          {
            "en": "Wa-ashabu l-yamini ma ashabu l-yamin: and the companions of the right, what are the companions of the right? Five Arabic words, with the name said twice. The verse comes straight after 56:26, where the account of the foremost closes on a saying of peace, peace. Ibn Kathir's Arabic note marks the turn in one sentence: having mentioned the end of the foremost, who are those brought near, Allah joined to them the mention of the companions of the right, whom he calls al-abrar, the righteous.",
            "bn": "ওয়া আসহাবুল ইয়ামীনি মা আসহাবুল ইয়ামীন: আর ডান দিকের দল, কী সেই ডান দিকের দল? আরবিতে পাঁচটি শব্দ, তাতে নামটা দুবার। আয়াতটি আসে ঠিক ৫৬:২৬-এর পরে, যেখানে অগ্রবর্তীদের বর্ণনা শেষ হয়েছে সালাম, সালাম কথাটি দিয়ে। ইবন কাসীর তাঁর আরবি তাফসীরে একটিমাত্র বাক্যে মোড়টা চিহ্নিত করেন। অগ্রবর্তী, অর্থাৎ নৈকট্যপ্রাপ্তদের পরিণামের কথা বলার পর আল্লাহ তাদের সঙ্গে জুড়ে দিলেন ডান দিকের দলের কথা। এদের তিনি বলেন আল-আবরার, অর্থাৎ নেককার বান্দারা।"
          },
          {
            "en": "Al-Qurtubi chooses a different verb for the same move. The verse, he says, returned to the mention of the stations of the companions of the right, naming them with the word al-maymana that the surah used for them at 56:8. The return is the point. The group was introduced near the opening of the surah, set aside while the foremost were described, and is now taken up again. Its name and the three-way division of 56:7 to 56:10 belong to the article on 56:8 and are not reopened here.",
            "bn": "একই মোড়কে কুরতুবী প্রকাশ করেন অন্য একটি ক্রিয়া দিয়ে। তাঁর ভাষায়, আয়াতটি ফিরে এল ডান দিকের দলের মর্যাদার কথায়। এখানে তিনি তাদের নাম নেন আল-মাইমানা শব্দে, যে শব্দে সূরাটি ৫৬:৮ আয়াতে তাদের উল্লেখ করেছিল। ফিরে আসাটাই আসল কথা। সূরার শুরুর দিকে দলটির পরিচয় দেওয়া হয়েছিল, তারপর অগ্রবর্তীদের বর্ণনার সময় তাদের কথা থেমে ছিল, আর এখন আবার তা শুরু হলো। তাদের নাম আর ৫৬:৭ থেকে ৫৬:১০ পর্যন্ত তিন দলে ভাগের আলোচনা ৫৬:৮-এর প্রবন্ধের বিষয়, এখানে তা আবার খোলা হচ্ছে না।"
          },
          {
            "en": "What this article follows instead is the verse's own work. It asks a question, and the verses after it answer. The answer runs from 56:28 to 56:34 in a list of trees, shade, water, fruit and raised couches, and the account of this group closes at 56:38 to 56:40. The matching verse for the other side, 56:41, has its own article. Here the focus stays on the five words: what the question asks, why the name is said again, and how the reply begins.",
            "bn": "এ প্রবন্ধ বরং দেখবে আয়াতটি নিজে কী করে। আয়াতটি প্রশ্ন তোলে, আর পরের আয়াতগুলো উত্তর দেয়। উত্তর চলে ৫৬:২৮ থেকে ৫৬:৩৪ পর্যন্ত: গাছ, ছায়া, পানি, ফল আর উঁচু বিছানার এক তালিকা। এ দলের বর্ণনা শেষ হয় ৫৬:৩৮ থেকে ৫৬:৪০ আয়াতে। অপর পক্ষের জোড়া আয়াত ৫৬:৪১, তার আলাদা প্রবন্ধ আছে। এখানে মনোযোগ থাকবে ওই পাঁচটি শব্দেই: প্রশ্নটা কী জানতে চায়, নামটা কেন আবার বলা হলো, আর উত্তর কীভাবে শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Step Below the Near",
          "bn": "নৈকট্যপ্রাপ্তদের এক ধাপ নিচে"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the order of the passage with a saying of Maymun ibn Mihran, whom he quotes by name: the companions of the right are a rank below those brought near. The abridged English Ibn Kathir gives the same line, that those on the right are lesser in rank than the foremost in faith. The surah's own order agrees. The foremost were named at 56:10 and 56:11 as those brought near, and their reward was set out first; the companions of the right come second.",
            "bn": "অংশটির এই ক্রমের সমর্থনে ইবন কাসীর নাম ধরে মায়মুন ইবন মিহরানের একটি উক্তি আনেন: ডান দিকের দল নৈকট্যপ্রাপ্তদের চেয়ে এক স্তর নিচে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা আছে: ঈমানে অগ্রবর্তীদের তুলনায় ডান দিকের দলের মর্যাদা কম। সূরার নিজের ক্রমও তাই বলে। ৫৬:১০ ও ৫৬:১১ আয়াতে অগ্রবর্তীদের নাম এসেছে নৈকট্যপ্রাপ্ত হিসেবে, তাদের প্রতিদানের বর্ণনা এসেছে আগে। ডান দিকের দল আসে দ্বিতীয় স্থানে।"
          },
          {
            "en": "A lower rank is not a small one. Ibn Kathir's own word for this group, al-abrar, is a word of praise, and the verse that introduces them is built to make the listener wonder at them. The surah keeps the same two tiers to its end. At 56:88 and 56:89 it speaks of the one who was of those brought near, and at 56:90 and 56:91 of the one who was of the companions of the right, greeted with peace. That closing passage has its own article; here it is enough to see the order hold.",
            "bn": "নিচের স্তর মানে ছোট স্তর নয়। এ দলের জন্য ইবন কাসীরের নিজের শব্দ আল-আবরার, যা প্রশংসার শব্দ। আর যে আয়াতে তাদের কথা ফিরে আসে, তার গড়নই এমন যে শ্রোতা বিস্ময়ে থমকে যায়। সূরাটি শেষ পর্যন্ত এই দুই স্তর ধরে রাখে। ৫৬:৮৮ ও ৫৬:৮৯ আয়াতে আসে নৈকট্যপ্রাপ্তদের একজনের কথা, আর ৫৬:৯০ ও ৫৬:৯১ আয়াতে ডান দিকের দলের একজনের কথা, যাকে সালাম জানানো হয়। শেষের সেই অংশের আলাদা প্রবন্ধ আছে। এখানে শুধু এটুকু দেখার যে ক্রমটা বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their State and Their Ending",
          "bn": "তাদের হাল আর পরিণাম"
        },
        "p": [
          {
            "en": "Ma ashabu l-yamin: what are the companions of the right? The name has already said who they are, so the question must be asking something else. Ibn Kathir spells it out in three short questions: what thing are the companions of the right, what is their state, and how will their end be? On his reading the verse asks about condition and outcome. The abridged English renders it the same way: who are those on the right, what is their condition and what will their final destination be like.",
            "bn": "মা আসহাবুল ইয়ামীন: কী সেই ডান দিকের দল? তারা কারা, নামেই তা বলা হয়ে গেছে। তাই প্রশ্নটা অন্য কিছু জানতে চাইছে। ইবন কাসীর তিনটি ছোট প্রশ্নে কথাটা খুলে বলেন: ডান দিকের দল কোন জিনিস, তাদের অবস্থা কেমন, আর তাদের পরিণাম কেমন হবে? তাঁর পাঠে আয়াতটি জানতে চায় অবস্থা আর শেষ ফল। সংক্ষিপ্ত ইংরেজি সংস্করণও একইভাবে বলে: ডান দিকের লোকেরা কারা, তাদের অবস্থা কী, আর তাদের শেষ গন্তব্য কেমন হবে।"
          },
          {
            "en": "At-Tabari frames the verse as Allah's address to His Prophet Muhammad ﷺ, and then glosses the question: what thing are they, what is theirs, and what good has been prepared for them? He supports the gloss with a report through his own chain, Bishr from Yazid from Sa'id, reaching Qatada, who said of this verse: what is theirs, and what has been prepared for them. In both wordings the question looks forward. It is less about the people than about what is waiting for them.",
            "bn": "তাবারী আয়াতটিকে দেখেন তাঁর নবী মুহাম্মাদ ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে। তারপর প্রশ্নটির ব্যাখ্যা দেন: তারা কোন জিনিস, তাদের জন্য কী আছে, আর তাদের জন্য কী কল্যাণ প্রস্তুত রাখা হয়েছে? এ ব্যাখ্যার পক্ষে তিনি নিজের সনদে একটি বর্ণনা আনেন, বিশর থেকে ইয়াযীদ, তাঁর থেকে সাঈদ, সেখান থেকে কাতাদা পর্যন্ত। কাতাদা এ আয়াত সম্পর্কে বলেছেন: তাদের জন্য কী আছে, আর তাদের জন্য কী প্রস্তুত রাখা হয়েছে। দুই ভাষ্যেই প্রশ্নটা সামনের দিকে তাকায়। লোকগুলোর চেয়ে বেশি জানতে চায়, তাদের জন্য কী অপেক্ষা করছে।"
          },
          {
            "en": "The word prepared matters. A reward described as prepared is already in place before the people arrive. Qatada's gloss, carried by at-Tabari, turns the question into a pointer: look at what is ready for them. The verses that follow are then less a separate passage than the content of that readiness, listed item by item. This is why several commentators treat 56:27 together with what follows it, as the next sections show.",
            "bn": "প্রস্তুত শব্দটা গুরুত্বপূর্ণ। যে প্রতিদানকে প্রস্তুত বলা হয়, তা মানুষগুলো পৌঁছানোর আগেই তৈরি থাকে। তাবারীর আনা কাতাদার ব্যাখ্যা প্রশ্নটাকে একটা ইশারায় পরিণত করে: দেখো, তাদের জন্য কী তৈরি আছে। তখন পরের আয়াতগুলো আর আলাদা কোনো অংশ থাকে না, হয়ে ওঠে সেই প্রস্তুতির একেকটি জিনিসের তালিকা। এ কারণেই কয়েকজন তাফসীরকার ৫৬:২৭-কে পরের আয়াতগুলোর সঙ্গে মিলিয়ে পড়েন, পরের অংশগুলোতে তা দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Again to Magnify",
          "bn": "মহিমা বোঝাতে আবার বলা"
        },
        "p": [
          {
            "en": "Why say the name again rather than ask, what are they? Al-Qurtubi answers directly: the repetition is to magnify the bliss in which they are. On his reading the weight falls on the na'im, the blessing itself; the name is said twice because what it holds is great. As-Sa'di puts the weight on the people: their affair is great and their state immense. Al-Baghawi uses the language of wonder. Allah mentioned the companions of the right, he says, and expressed wonder at their affair.",
            "bn": "কী তারা, এটুকু না বলে নামটা আবার কেন বলা হলো? কুরতুবী সরাসরি উত্তর দেন: তারা যে নিয়ামতের মধ্যে আছে, তার মহত্ত্ব বোঝাতেই এই পুনরাবৃত্তি। তাঁর পাঠে ভার পড়ে নাঈম, অর্থাৎ নিয়ামতের উপর। নামটা দুবার আসে, কারণ তার ভেতরে যা আছে তা বিশাল। সা'দী ভার রাখেন মানুষগুলোর উপর: তাদের ব্যাপার মহান, তাদের অবস্থা বিরাট। বাগাভী বিস্ময়ের ভাষা বেছে নেন। তাঁর কথায়, আল্লাহ ডান দিকের দলের কথা বললেন এবং তাদের ব্যাপারে বিস্ময় প্রকাশ করলেন।"
          },
          {
            "en": "The Muyassar turns the question into an exclamation: and the companions of the right, how great is their standing and their recompense! It holds both sides at once, the rank of the people and the size of the reward. Set side by side, the four notes stress different things: al-Qurtubi the bliss, as-Sa'di their condition, al-Baghawi wonder, the Muyassar standing and reward together. None of them argues against another in the text consulted, and the readings sit together without strain.",
            "bn": "মুয়াসসার প্রশ্নটাকে বিস্ময়সূচক বাক্যে বদলে দেয়: আর ডান দিকের দল, কত মহান তাদের মর্যাদা আর প্রতিদান! এতে দুই দিকই একসঙ্গে ধরা আছে, মানুষগুলোর মর্যাদা আর প্রতিদানের বিশালতা। পাশাপাশি রাখলে চারটি ব্যাখ্যার জোর চার জায়গায়। কুরতুবীর জোর নিয়ামতে, সা'দীর জোর তাদের অবস্থায়, বাগাভীর জোর বিস্ময়ে, আর মুয়াসসারের জোর মর্যাদা ও প্রতিদান দুটোতেই। যে লেখা দেখা হয়েছে, তাতে কেউ কারও বিরোধিতা করেননি। পাঠগুলো স্বচ্ছন্দে পাশাপাশি থাকে।"
          },
          {
            "en": "The two translations on this site divide the same way. The English keeps the question: what are the companions of the right? The Bengali renders it as praise: how fortunate is the group of the right. Neither loses the verse, because the commentators themselves read the question as one that already carries its answer in its tone. A question of this kind is not asked to gather information. It is asked so that the listener stops, waits, and expects something remarkable to follow.",
            "bn": "এ সাইটের দুই অনুবাদও একইভাবে দুই দিকে যায়। ইংরেজি অনুবাদ প্রশ্নটাই রাখে: ডান দিকের দল কী? বাংলা অনুবাদ একে প্রশংসায় রূপ দেয়: কত ভাগ্যবান ডান দিকের দল! কোনোটাতেই আয়াতের অর্থ হারায় না। কারণ তাফসীরকারেরা নিজেরাই প্রশ্নটাকে এমনভাবে পড়েছেন যে তার সুরেই উত্তর লুকিয়ে আছে। এ ধরনের প্রশ্ন তথ্য জানার জন্য করা হয় না। করা হয় যাতে শ্রোতা থামে, অপেক্ষা করে, আর আশা করে যে অসাধারণ কিছু আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Right, Book in Hand",
          "bn": "ডানে চলা, ডান হাতে আমলনামা"
        },
        "p": [
          {
            "en": "At-Tabari says plainly who is meant. The companions of the right are those who are taken along the right-hand side on the Day of Resurrection, those who were given their books in their right hands. His gloss joins two images in one sentence: a direction of travel and the hand that receives the record. He does not set them against each other; both describe the same people on the same Day. This is his own explanation, given before any report.",
            "bn": "কাদের কথা বলা হচ্ছে, তাবারী তা সোজাসুজি বলেন। ডান দিকের দল তারা, কিয়ামতের দিন যাদের ডান দিকের পথে নিয়ে যাওয়া হবে, যাদের আমলনামা দেওয়া হয়েছে তাদের ডান হাতে। তাঁর ব্যাখ্যা এক বাক্যে দুটি ছবি জুড়ে দেয়: চলার দিক, আর যে হাতে আমলনামা আসে। দুটিকে তিনি পরস্পরের বিপরীতে দাঁড় করান না। দুটিই একই দিনে একই মানুষদের বর্ণনা। এটা তাঁর নিজের ব্যাখ্যা, কোনো বর্ণনা আনার আগেই দেওয়া।"
          },
          {
            "en": "He then records a second view, introduced with the words it has been said: that they are the children of the believers. He gives it a chain of his own, from Muhammad ibn Ma'mar through Abu Hisham al-Makhzumi, 'Abd al-Wahid, al-A'mash and 'Uthman ibn Qays, to Zadhan Abu 'Amr, who said he heard 'Ali ibn Abi Talib (RA) say of this verse: the companions of the right are the children of the believers. This is a Companion's statement as reported, not a saying of the Prophet ﷺ.",
            "bn": "এরপর তিনি দ্বিতীয় একটি মত উল্লেখ করেন, 'বলা হয়েছে' কথাটি দিয়ে: তারা হলো মুমিনদের শিশুসন্তান। এর জন্য তিনি নিজের একটি সনদ দেন। মুহাম্মাদ ইবন মা'মার থেকে আবু হিশাম আল-মাখযুমী, আব্দুল ওয়াহিদ, আল-আ'মাশ ও উসমান ইবন কায়স হয়ে যাযান আবু আমর পর্যন্ত। যাযান বলেছেন, তিনি আলী ইবন আবী তালিব (রাঃ)-কে এ আয়াত সম্পর্কে বলতে শুনেছেন: ডান দিকের দল হলো মুমিনদের শিশুসন্তান। এটি একজন সাহাবীর উক্তি, যেমনটা বর্ণিত হয়েছে। নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "At-Tabari does not weigh the two views against each other in this note, and he gives no judgement on the chain. The other commentaries consulted for this verse do not mention the children at all: Ibn Kathir calls the group the righteous, Ma'arif al-Qur'an speaks of believers, and the rest speak of their reward. This article keeps both views as at-Tabari records them, his own gloss and the report from 'Ali (RA), and does not choose between them.",
            "bn": "এই আলোচনায় তাবারী দুই মতের মধ্যে তুলনা করেন না, সনদ নিয়েও কোনো মন্তব্য করেন না। এ আয়াতের জন্য দেখা অন্য তাফসীরগুলো শিশুদের কথা একেবারেই বলে না। ইবন কাসীর দলটিকে বলেন নেককার, মাআরিফুল কুরআন বলে মুমিনদের কথা, আর বাকিরা কথা বলেন তাদের প্রতিদান নিয়ে। তাবারী যেভাবে লিখে রেখেছেন, এ প্রবন্ধ দুটি মতই সেভাবে রাখে: তাঁর নিজের ব্যাখ্যা, আর আলী (রাঃ)-এর বর্ণনা। কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Room for the Forgiven",
          "bn": "ক্ষমাপ্রাপ্তদের জন্য জায়গা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, citing the commentary called Mazhari, widens the group. The people of the right, it says, are in the first place the God-fearing and the righteous believers. Sinful believers will also join them: some through the sheer grace of Allah, others forgiven through the intercession of a prophet or a friend of Allah. Some will be punished for their sins first, and after that punishment they too will be purified and will join the people of the right.",
            "bn": "মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে দলটির পরিধি বাড়িয়ে দেখায়। তার কথায়, ডান দিকের দল প্রথমত মুত্তাকী ও নেককার মুমিনরা। গুনাহগার মুমিনরাও তাদের সঙ্গে যুক্ত হবে। কেউ শুধু আল্লাহর অনুগ্রহে, কেউ কোনো নবী বা আল্লাহর কোনো ওলীর সুপারিশে মাফ পেয়ে। কাউকে আগে তার গুনাহের শাস্তি ভোগ করতে হবে। সেই শাস্তির পর তারাও পরিশুদ্ধ হয়ে ডান দিকের দলে মিলিত হবে।"
          },
          {
            "en": "For these believers, Ma'arif al-Qur'an explains, the Fire works as a cleansing of the dross of their sins rather than as the end of their story. This reading belongs to Ma'arif al-Qur'an and its source; the other notes consulted for this verse do not discuss it. What it offers the reader is hope with its conditions intact: the way to the right is open to believers who fell short, and no one is told in advance who they are. It is a reason to repent, not to delay.",
            "bn": "মাআরিফুল কুরআন ব্যাখ্যা করে, এই মুমিনদের জন্য আগুন তাদের গল্পের শেষ নয়। তা বরং তাদের গুনাহের ময়লা ধুয়ে দেওয়ার উপায়। এ পাঠ মাআরিফুল কুরআন ও তার উৎসের। এ আয়াতের জন্য দেখা অন্য তাফসীরগুলো এ নিয়ে কিছু বলে না। পাঠকের জন্য এতে আছে শর্তসহ আশা। যে মুমিনরা পিছিয়ে পড়েছে, ডান দিকের পথ তাদের জন্যও খোলা, আর কারা তারা, আগে থেকে কাউকে বলা হয়নি। এটা তওবার কারণ, দেরি করার অজুহাত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Opens in Trees",
          "bn": "উত্তরের শুরু গাছের সারিতে"
        },
        "p": [
          {
            "en": "The question does not wait long. Ibn Kathir's Arabic note ends on the words: then He explained that, and said. The abridged English is plainer still: Allah next answers this question by saying, among lote trees with thorns removed. The Muyassar shows the same link in its layout. Its gloss for 56:27 to 56:34 is a single sentence: after the exclamation it runs straight on to the list, so that the question and its answer are read in one breath.",
            "bn": "প্রশ্নটা বেশিক্ষণ অপেক্ষায় থাকে না। ইবন কাসীরের আরবি আলোচনা শেষ হয় এই কথায়: তারপর তিনি তা ব্যাখ্যা করে বললেন। সংক্ষিপ্ত ইংরেজি সংস্করণ আরও সোজা: আল্লাহ এরপর এ প্রশ্নের উত্তর দেন এই বলে, কাঁটা ছাড়ানো বরই গাছের মাঝে। মুয়াসসারের বিন্যাসেও একই যোগসূত্র। ৫৬:২৭ থেকে ৫৬:৩৪ পর্যন্ত তার ব্যাখ্যা একটিমাত্র বাক্য। বিস্ময়ের পরই সে সরাসরি তালিকায় চলে যায়, ফলে প্রশ্ন আর উত্তর এক নিঃশ্বাসে পড়া হয়।"
          },
          {
            "en": "That list, in the Muyassar's words, is lote trees with no thorns, bananas stacked on each other, shade that lasts and does not fade, water flowing without end, abundant fruit that neither runs out nor is withheld, and furnishings raised up on couches. On the first item Ibn Kathir accepts two early meanings together, thornless and laden with fruit, and sets it against the lote tree of this world, thorny and sparse in fruit. The second tree has had its own article at 56:29; the rest await theirs.",
            "bn": "মুয়াসসারের ভাষায় তালিকাটি এমন: কাঁটাহীন বরই গাছ, থরে থরে সাজানো কলা, স্থায়ী ছায়া যা সরে যায় না, অবিরাম বয়ে চলা পানি, প্রচুর ফল যা ফুরোয় না, কেউ আটকেও রাখে না, আর আসনের উপর উঁচু করে রাখা বিছানা। প্রথম জিনিসটির ব্যাপারে ইবন কাসীর পূর্বসূরিদের দুটি অর্থ একসঙ্গে মেনে নেন: কাঁটাহীন, আর ফলে ভরা। দুনিয়ার বরই গাছ কাঁটায় ভরা, ফল কম, তিনি এর সঙ্গে তুলনা টানেন। দ্বিতীয় গাছটির প্রবন্ধ ৫৬:২৯-এ আছে, বাকিগুলো যার যার জায়গায় আসবে।"
          },
          {
            "en": "The account of this group closes at 56:38 with the words for the companions of the right, and then 56:39 and 56:40: a company of the former peoples and a company of the later. The abridged Ibn Kathir reads these as a multitude of those on the right coming from the earlier generations and a multitude from the later ones. So the question of 56:27 is framed on both sides: asked at the start, and answered by the time the group is named again.",
            "bn": "এ দলের বর্ণনা শেষ হয় ৫৬:৩৮ আয়াতে, 'ডান দিকের দলের জন্য' কথাটি দিয়ে। তারপর ৫৬:৩৯ ও ৫৬:৪০: পূর্ববর্তীদের মধ্য থেকে এক বড় দল, আর পরবর্তীদের মধ্য থেকে এক বড় দল। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ এর অর্থ করে: ডান দিকের দলের একটি বড় অংশ আসবে আগের প্রজন্মগুলো থেকে, আরেকটি বড় অংশ পরের প্রজন্মগুলো থেকে। এভাবে ৫৬:২৭-এর প্রশ্ন দুই দিক থেকে বাঁধা। শুরুতে প্রশ্ন, আর দলের নাম আবার আসার আগেই উত্তর পূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Under a Shade Unending",
          "bn": "যে ছায়া ফুরোয় না"
        },
        "p": [
          {
            "en": "No commentary consulted for this verse attaches a saying of the Prophet ﷺ to 56:27 itself. The nearest sound narration belongs to the answer. Abu Hurayrah (RA) reported that the Prophet ﷺ said: \"In Paradise there is a tree which is so big that a rider can travel in its shade for one hundred years without passing it; and if you wish, you can recite: 'In shade long extended.'\" Al-Bukhari records it in his Sahih (4881), and the recitation points to 56:30.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর ৫৬:২৭-এর সঙ্গে সরাসরি নবী ﷺ-এর কোনো বাণী যুক্ত করেনি। সবচেয়ে কাছের সহীহ বর্ণনাটি উত্তরের অংশের। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"জান্নাতে এমন একটি বিশাল গাছ আছে, যার ছায়ায় একজন আরোহী একশো বছর চলেও তা পার হতে পারবে না। চাইলে তোমরা পড়ো: 'আর বিস্তৃত ছায়া।'\" বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন (৪৮৮১), আর যে অংশ পড়তে বলা হয়েছে তা ৫৬:৩০।"
          },
          {
            "en": "Ibn Kathir cites the same report under 56:30 and adds that Muslim also collected it. It is quoted here for one reason: it shows the scale of what the question in 56:27 was pointing to. The verse asked, what are the companions of the right? Part of the answer is a shade so wide that a hundred years of riding would not cross it. A question asked in this way is meant to be heard while there is still time to act on it.",
            "bn": "ইবন কাসীর ৫৬:৩০-এর আলোচনায় একই বর্ণনা এনেছেন এবং বলেছেন, মুসলিমও এটি সংকলন করেছেন। এখানে বর্ণনাটি আনা একটিমাত্র কারণে: ৫৬:২৭-এর প্রশ্ন কোন বিশালতার দিকে ইশারা করছিল, তা বোঝাতে। আয়াত জানতে চেয়েছিল, কী সেই ডান দিকের দল? উত্তরের একটা অংশ এমন এক ছায়া, যা একজন আরোহী একশো বছর চলেও পার হতে পারবে না। এভাবে করা প্রশ্ন শোনানো হয় এমন সময়ে, যখন সে অনুযায়ী আমল করার সুযোগ এখনো আছে।"
          }
        ]
      }
    ]
  },
  "56:29": {
    "sections": [
      {
        "h": {
          "en": "The Second Tree of the Right",
          "bn": "ডান দিকের দ্বিতীয় গাছ"
        },
        "p": [
          {
            "en": "Wa-talhin mandud: two words in the Arabic, and the second tree in the garden of the companions of the right. The passage turned to them at 56:27 with a question that magnifies them: the companions of the right, what are the companions of the right? Then 56:28 began the answer: among lote trees, sidr, with their thorns removed. This verse is joined to the verse before by its opening wa, so the companions of the right are among talh as well, a talh that is mandud. Everything weighed below hangs on those two nouns.",
            "bn": "ওয়া তালহিম মানদূদ: আরবীতে মাত্র দুটি শব্দ, আর ডান দিকের দলের বাগানে এটি দ্বিতীয় গাছ। ৫৬:২৭ আয়াতে আলোচনা তাদের দিকে ফেরে এমন এক প্রশ্ন দিয়ে, যাতে তাদের মর্যাদা ফুটে ওঠে: ডান দিকের দল, কেমন সেই ডান দিকের দল? উত্তর শুরু হয় ৫৬:২৮ আয়াতে: তারা থাকবে কাঁটা ছাড়ানো সিদর বা বরই গাছের মাঝে। এ আয়াত শুরুর 'ওয়া' দিয়ে আগের আয়াতের সঙ্গে জোড়া। তাই ডান দিকের লোকেরা তালহ গাছের মাঝেও থাকবে, আর সে তালহ হবে মানদূদ। নিচের পুরো আলোচনা এই দুটি শব্দকে ঘিরেই।"
          },
          {
            "en": "The site's English renders the verse: And [banana] trees layered [with fruit]. Both brackets are the translator's additions. The Arabic names neither banana nor fruit, and the first bracket takes one side of a real disagreement among the commentators. The site's Bengali goes the same way, saying kola, banana, in plain text, with the fruit set in tiers. That choice has wide support, as the next section shows. Still, it is a reading of talh, not the word itself, and the other reading has its own names behind it.",
            "bn": "সাইটের ইংরেজি অনুবাদে আয়াতটির অর্থ: আর থরে থরে সাজানো কলা গাছ। তবে সেখানে 'কলা' আর 'ফলে' শব্দ দুটো বন্ধনীর ভেতরে, কারণ দুটোই অনুবাদকের যোগ করা। আরবীতে কলার নামও নেই, ফলের নামও নেই। প্রথম বন্ধনীটা তাফসীরকারদের এক সত্যিকারের মতভেদে একটা পক্ষ বেছে নিয়েছে। সাইটের বাংলা অনুবাদও একই পথে গেছে, বন্ধনী ছাড়াই লিখেছে কলা গাছ, যাতে থরে থরে সাজানো কলা। এ ব্যাখ্যার পেছনে সমর্থন অনেক, পরের অংশে তা দেখা যাবে। তবু এটা তালহ শব্দের একটা ব্যাখ্যা, শব্দটা নিজে নয়। অন্য ব্যাখ্যার পক্ষেও আলাদা আলেমদের নাম আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Banana, Say Most Reports",
          "bn": "বেশির ভাগ বর্ণনায় কলা"
        },
        "p": [
          {
            "en": "As for the people of interpretation among the Companions and the Followers, at-Tabari writes, they say it is al-mawz, the banana. He then lays out the chains. Ibn Abbas (RA) is asked about the talh again and again through Abu Sa'id ar-Raqashi, and each time answers that it is the banana; a man of Basra heard him say the same. Ali (RA) is reported, through al-Kalbi, saying it is the banana. Ata', Qasama and Qatada say so too, and in one chain Qatada's words are: we used to be told it is the banana.",
            "bn": "তাবারী লেখেন, সাহাবী ও তাবেয়ীদের মধ্যে যাঁরা তাফসীর করেছেন, তাঁরা বলেন এটা আল-মাওয, অর্থাৎ কলা। এরপর তিনি একে একে সনদগুলো সাজান। আবু সাঈদ আর-রাকাশীর সূত্রে বারবার দেখা যায়, ইবন আব্বাস (রাঃ)-কে তালহ সম্পর্কে জিজ্ঞেস করা হয়েছে, আর প্রতিবারই তিনি বলেছেন, এটা কলা। বসরার এক লোকও তাঁকে একই কথা বলতে শুনেছে। কালবীর সূত্রে আলী (রাঃ) থেকেও বর্ণিত, এটা কলা। আতা, কাসামা আর কাতাদাও তা-ই বলেন। এক সনদে কাতাদার কথাটা এরকম: আমাদের বলা হতো, এটা কলা।"
          },
          {
            "en": "Mujahid's wording is warmer: mawzukum, your bananas, and at-Tabari records a reason with it that a later section takes up. Ibn Zayd is the most careful voice on the list. Allah knows best, he says, except that the people of Yemen call the banana talh. Ibn Kathir, in Arabic, brings the same view through Ibn Abi Hatim from Abu Sa'id, then adds that it is reported from Ibn Abbas, Abu Hurayra, al-Hasan, Ikrima, Qasama ibn Zuhayr, Qatada and Abu Hazra, and was said by Mujahid and Ibn Zayd.",
            "bn": "মুজাহিদের শব্দটা আরও আপন: মাওযুকুম, তোমাদের কলা। তাবারী এর সঙ্গে তাঁর একটা কারণও লিখে রেখেছেন, যা পরের এক অংশে আসবে। তালিকায় সবচেয়ে সাবধানী কণ্ঠ ইবন যায়দের। তিনি বলেন, আল্লাহই ভালো জানেন, তবে ইয়েমেনের লোকেরা কলাকে তালহ বলে। ইবন কাসীর তাঁর আরবী তাফসীরে ইবন আবী হাতিমের সূত্রে আবু সাঈদ থেকে একই মত আনেন। তারপর যোগ করেন, এ মত বর্ণিত হয়েছে ইবন আব্বাস, আবু হুরায়রা, হাসান, ইকরিমা, কাসামা ইবন যুহাইর, কাতাদা ও আবু হাযরা থেকে। মুজাহিদ ও ইবন যায়দও এ কথা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi opens his note with the same answer: talh is the banana tree, its singular talha, said by most commentators, Ali and Ibn Abbas among them. Al-Baghawi says the same in fewer words. The Muyassar paraphrases the verse as bananas stacked one upon another, and Ma'arif al-Qur'an says talh refers to the banana tree. So the site's translation stands on a wide base. The question is whether that base is the only one, and the texts themselves say it is not.",
            "bn": "কুরতুবীও তাঁর আলোচনা শুরু করেন একই উত্তরে: তালহ মানে কলা গাছ, একবচনে তালহা। অধিকাংশ তাফসীরকার এ কথা বলেছেন, তাঁদের মধ্যে আছেন আলী ও ইবন আব্বাস। বাগাভীও অল্প কথায় তা-ই বলেন। মুয়াসসার আয়াতের অর্থ করেছে একটার উপর আরেকটা সাজানো কলা। মাআরিফুল কুরআনও বলে, তালহ মানে কলা গাছ। অর্থাৎ সাইটের অনুবাদ দাঁড়িয়ে আছে চওড়া ভিতের উপর। প্রশ্ন হলো, ভিত কি এই একটাই? তাফসীরের পাঠগুলো নিজেরাই বলে, না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Great Thorny Desert Tree",
          "bn": "মরুর বিশাল কাঁটাগাছ"
        },
        "p": [
          {
            "en": "At-Tabari himself places a different voice before the commentators. Ma'mar ibn al-Muthanna, Abu Ubayda, used to say that among the Arabs the talh is a great tree with many thorns, and he cited a camel-driver's verse: her guide gave her the good news and said, tomorrow you will see the talh. Al-Qurtubi and al-Baghawi give the same definition to al-Farra' and Abu Ubayda together. Al-Qurtubi names the poet as al-Ja'di and concludes that talh is any great tree with many thorns.",
            "bn": "তাবারী নিজেই তাফসীরকারদের মতের আগে আরেকটা কণ্ঠ বসিয়েছেন। মা'মার ইবনুল মুসান্না, অর্থাৎ আবু উবায়দা বলতেন, আরবদের কাছে তালহ হলো অনেক কাঁটাওয়ালা বিশাল গাছ। সাক্ষী হিসেবে তিনি এক উটচালকের কবিতা আনতেন: পথপ্রদর্শক উটনীকে সুখবর দিয়ে বলল, কাল তুমি তালহ দেখতে পাবে। কুরতুবী ও বাগাভী একই সংজ্ঞা দিয়েছেন ফাররা ও আবু উবায়দা দুজনের নামে। কুরতুবী কবির নাম বলেছেন জা'দী, আর সিদ্ধান্ত টেনেছেন: অনেক কাঁটাওয়ালা যেকোনো বিশাল গাছই তালহ।"
          },
          {
            "en": "Ibn Kathir in Arabic gives the tree its home: great trees found in the land of the Hijaz, of the thorny kind called 'idah, singular talha, a tree with many thorns. The English abridgment calls it a large thorny shrub that grew in the Hijaz. As-Sa'di takes this side and does not mention the banana at all. The talh is well known, he writes: large trees that grow in the open desert, whose branches are stacked with delicious, longed-for fruit. In his reading the tree is familiar, and the fruit is the gift.",
            "bn": "ইবন কাসীর তাঁর আরবী তাফসীরে গাছটার ঠিকানাও দেন: হিজাযের মাটিতে জন্মানো বিশাল গাছ, ইদাহ নামের কাঁটাগাছের জাত, একবচনে তালহা, প্রচুর কাঁটা তার। ইংরেজি সংক্ষেপে একে বলা হয়েছে হিজাযে জন্মানো বড় কাঁটাঝোপ। সা'দী এই পক্ষই নেন, কলার কথা মুখেই আনেন না। তিনি লেখেন, তালহ সবার চেনা, খোলা মরুভূমিতে জন্মানো বড় বড় গাছ। এখানে তার ডালে ডালে থরে থরে সাজানো সুস্বাদু, লোভনীয় ফল। তাঁর ব্যাখ্যায় গাছটা পরিচিত, উপহার হলো ফল।"
          },
          {
            "en": "How can a tree known for its thorns be a reward? Al-Qurtubi records the answer of az-Zajjaj: it may be in Paradise with its thorns removed. Az-Zajjaj also likens it to the umm ghaylan tree, which has a blossom of very fine scent. The hearers, he says, were addressed and promised what they loved, something like it, except that its excellence over the tree of this world is as the excellence of everything in Paradise over everything here. The familiar shape stays; the measure changes.",
            "bn": "যে গাছ কাঁটার জন্য পরিচিত, সেটা পুরস্কার হয় কী করে? কুরতুবী এর জবাবে যাজ্জাজের কথা এনেছেন: হতে পারে জান্নাতে তার কাঁটা সরিয়ে দেওয়া হয়েছে। যাজ্জাজ একে উম্মে গায়লান গাছের সঙ্গেও তুলনা করেন, যার ফুলের সুবাস খুব মনোরম। তিনি বলেন, শ্রোতাদের যা প্রিয় ছিল, তার মতো জিনিসেরই প্রতিশ্রুতি দেওয়া হয়েছে। তফাত শুধু এই, দুনিয়ার গাছের চেয়ে এর শ্রেষ্ঠত্ব ঠিক ততখানি, দুনিয়ার সবকিছুর চেয়ে জান্নাতের সবকিছুর শ্রেষ্ঠত্ব যতখানি। চেনা আকৃতি থাকে, মাপটা বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Change Hands",
          "bn": "এক কথা, ভিন্ন বক্তা"
        },
        "p": [
          {
            "en": "A middle position also appears, and the sources do not agree on whose it is. Ibn Kathir reports from Ibn Abbas that the talh of Paradise resembles the talh of this world, but has fruit sweeter than honey. Al-Qurtubi gives nearly the same sentence to as-Suddi. Whoever said it, the saying keeps the familiar tree of the desert and changes what it yields. It sits close to az-Zajjaj's thornless talh and to as-Sa'di's branches stacked with fruit.",
            "bn": "একটা মাঝামাঝি মতও আছে, তবে কথাটা কার, সে বিষয়ে সূত্রগুলো একমত নয়। ইবন কাসীর ইবন আব্বাস থেকে বর্ণনা করেন: জান্নাতের তালহ দেখতে দুনিয়ার তালহের মতো, কিন্তু তার ফল মধুর চেয়েও মিষ্টি। কুরতুবী প্রায় একই বাক্য দিয়েছেন সুদ্দীর নামে। যিনিই বলে থাকুন, কথাটা মরুভূমির চেনা গাছটাকে রেখে দেয়, বদলে দেয় তার ফলন। যাজ্জাজের কাঁটাহীন তালহ আর সা'দীর ফলভরা ডালের সঙ্গে এর মিল স্পষ্ট।"
          },
          {
            "en": "Al-Hasan is a second case. Ibn Kathir counts him among those from whom the banana is reported. Al-Qurtubi and al-Baghawi report him saying the opposite: it is not the banana, but a tree with cool shade, moist shade in al-Qurtubi's wording and pleasant shade in al-Baghawi's. This article does not choose between the two lines of report. It notes only that they give al-Hasan different answers, and that his answer as al-Qurtubi and al-Baghawi give it rests on shade rather than fruit.",
            "bn": "হাসানের ব্যাপারটাও এমন। ইবন কাসীর তাঁকে সেই দলে গুনেছেন, যাঁদের থেকে কলার ব্যাখ্যা বর্ণিত। অথচ কুরতুবী আর বাগাভী তাঁর মুখে উল্টো কথা বর্ণনা করেন: এটা কলা নয়, বরং শীতল ছায়াওয়ালা এক গাছ। কুরতুবীর ভাষায় ছায়াটা স্নিগ্ধ-আর্দ্র, বাগাভীর ভাষায় মনোরম। এ লেখা দুই ধারার বর্ণনার কোনোটাকে বেছে নিচ্ছে না। শুধু এটুকু দেখাচ্ছে: দুই ধারায় হাসানের উত্তর দুই রকম। আর কুরতুবী ও বাগাভীর বর্ণনায় তাঁর উত্তরের ভর ফলের উপর নয়, ছায়ার উপর।"
          },
          {
            "en": "Ibn Kathir closes with the remark that Ibn Jarir, that is at-Tabari, related no explanation but the banana. In at-Tabari's own text the commentators' explanations are indeed all the banana, yet he sets Abu Ubayda's account of the thorny tree before them as what talh means among the Arabs. In the passage consulted for this verse, he does not say in his own voice which of the two he prefers. So the disagreement stays open here, with names on both sides and no verdict added.",
            "bn": "ইবন কাসীর শেষ করেন এই মন্তব্যে: ইবন জারীর, মানে তাবারী, কলা ছাড়া আর কোনো ব্যাখ্যা উল্লেখ করেননি। তাবারীর নিজের লেখায় তাফসীরকারদের সব ব্যাখ্যা সত্যিই কলা। তবে তাঁদের আগেই তিনি আবু উবায়দার কথা এনেছেন: আরবদের কাছে তালহ মানে কাঁটাওয়ালা বিশাল গাছ। এ আয়াতের যে অংশ সংগ্রহ করা হয়েছে, তাতে দুটোর কোনটা তাঁর পছন্দ, তা তিনি নিজের ভাষায় বলেননি। তাই মতভেদটা এখানে খোলাই থাকছে। দুই দিকেই নাম আছে, কোনো রায় যোগ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Packed From Root to Crown",
          "bn": "গোড়া থেকে মাথা অবধি ঠাসা"
        },
        "p": [
          {
            "en": "Mandud comes from nadd, which al-Qurtubi defines as packing things close; the mandud is what has been packed. At-Tabari explains it as something whose parts have been set one upon another and gathered together, and he says the commentators said the like. Ibn Abbas: some of it on some. Mujahid: mutarakim, heaped up. Ibn Kathir adds as-Suddi's gloss, masfuf, set in rows. The Muyassar's paraphrase, stacked one on another, follows the same line.",
            "bn": "মানদূদ শব্দের মূলে আছে নাদ্দ। কুরতুবী এর অর্থ বলেন গায়ে গায়ে ঠেসে সাজানো, আর মানদূদ মানে যা এভাবে সাজানো হয়েছে। তাবারীর ব্যাখ্যায়, এর এক অংশ আরেক অংশের উপর রাখা, সব একসঙ্গে জড়ো করা। তিনি বলেন, তাফসীরকারেরাও এমনই বলেছেন। ইবন আব্বাস বলেছেন: একটার উপর আরেকটা। মুজাহিদ বলেছেন: মুতারাকিম, স্তূপ করা। ইবন কাসীর যোগ করেন সুদ্দীর ব্যাখ্যা: মাসফূফ, সারি সারি সাজানো। মুয়াসসারের ভাষ্যও একই পথে: একটার উপর আরেকটা সাজানো।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi draw the picture in full. The mandud is the tree laden with fruit from its beginning to its end, so that no bare trunk shows; it is packed solid. Al-Qurtubi cites a line of an-Nabigha for the word. Both then report Masruq: the trees of Paradise, from their roots to their branches, are fruit, all of it. Al-Qurtubi's version goes on: whenever a fruit is eaten, a better one returns in its place.",
            "bn": "কুরতুবী আর বাগাভী ছবিটা পুরোপুরি আঁকেন। মানদূদ হলো সেই গাছ, যা শুরু থেকে শেষ পর্যন্ত ফলে ভরা। তার কাণ্ডের কোনো খালি অংশ চোখে পড়ে না, পুরোটাই ঠাসা। শব্দটির সাক্ষী হিসেবে কুরতুবী নাবিগার একটা পঙ্‌ক্তি আনেন। দুজনেই এরপর মাসরূকের কথা বর্ণনা করেন: জান্নাতের গাছগুলো শিকড় থেকে ডালপালা পর্যন্ত পুরোটাই ফল। কুরতুবীর বর্ণনায় আরও আছে: যখনই একটা ফল খাওয়া হয়, তার জায়গায় আরও সুন্দর একটা ফল ফিরে আসে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the image that suits the banana reading: clustered, fruit piled on top of each other as in a bunch of bananas. On the desert-tree reading, the same word describes a tree that carries thorns in this world and, as az-Zajjaj and as-Sa'di picture it, carries fruit in Paradise. Either way, mandud does one job. It takes a tree the hearer already knows and fills it, without a gap, from the bottom to the top.",
            "bn": "মাআরিফুল কুরআন কলার ব্যাখ্যার সঙ্গে মানানসই একটা ছবি দেয়: গুচ্ছবদ্ধ, এক কাঁদি কলার মতো ফলের উপর ফল। মরুভূমির গাছের ব্যাখ্যায় একই শব্দ বলে এমন গাছের কথা, দুনিয়াতে যার গায়ে কাঁটা, আর যাজ্জাজ ও সা'দীর ছবিতে জান্নাতে যার গায়ে ফল। দুই ব্যাখ্যাতেই মানদূদের কাজ একটাই। শ্রোতার চেনা একটা গাছ নিয়ে সেটাকে নিচ থেকে উপর পর্যন্ত ফাঁকহীনভাবে ভরে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Ali and the Letter 'Ayn",
          "bn": "আলী (রাঃ) ও আইন অক্ষর"
        },
        "p": [
          {
            "en": "At-Tabari first notes that the verse is read with the letter ha', talh, and that so it stands in the copies of the main cities. He then reports that Ali ibn Abi Talib (RA) used to read wa-tal'in mandud, with 'ayn, using tal', the word the Qur'an uses of the date palm in 26:148 and 50:10. In one chain, through al-Hasan ibn Sa'd from Qays ibn Sa'd, a man recited talh before Ali, who said: what has talh to do with it? It is only tal' mandud. Then he recited tal'uha hadim.",
            "bn": "তাবারী প্রথমে জানান, আয়াতটি পড়া হয় 'হা' অক্ষর দিয়ে, তালহ, আর বড় বড় শহরের মুসহাফে এভাবেই লেখা। এরপর তিনি বর্ণনা করেন, আলী ইবন আবী তালিব (রাঃ) পড়তেন ওয়া তাল'ইম মানদূদ, 'আইন' দিয়ে। তাল' শব্দটা কুরআন খেজুর গাছের বেলায় ব্যবহার করেছে, ২৬:১৪৮ ও ৫০:১০ আয়াতে। হাসান ইবন সা'দের সূত্রে কায়স ইবন সা'দ থেকে একটি সনদে আছে: আলীর সামনে এক লোক তালহ পড়ল। তিনি বললেন, তালহের এখানে কী কাজ? এ তো তাল' মানদূদ। তারপর তিনি পড়লেন, তাল'উহা হাদীম।"
          },
          {
            "en": "They asked him: shall we not change it? He answered: the Qur'an is not to be stirred up today, nor altered. Al-Baghawi gives the same exchange through Mujalid, with the questioner pointing out that the copy has ha'. Al-Qurtubi calls Ali's reading contrary to the mushaf and quotes al-Qushayri: he preferred it, but did not see fit to put it in the mushaf against the script that had been agreed. Al-Qurtubi also gives Abu Bakr al-Anbari's chain, where Qays is named Qays ibn 'Ubad and the narrator Mujalid is unsure whether Qays recited it or heard it recited.",
            "bn": "লোকেরা জিজ্ঞেস করল, আমরা কি তা বদলে দেব না? তিনি জবাব দিলেন, কুরআনকে আজ নাড়াচাড়া করা হবে না, বদলানোও হবে না। বাগাভী মুজালিদের সূত্রে একই কথোপকথন আনেন। সেখানে প্রশ্নকারী মনে করিয়ে দেন, মুসহাফে তো 'হা' দিয়ে লেখা। কুরতুবী আলীর পাঠকে মুসহাফের বিপরীত বলেছেন। তিনি কুশাইরীর কথা উদ্ধৃত করেন: আলী এ পাঠ পছন্দ করেছিলেন, কিন্তু সর্বসম্মত লিপির বিরুদ্ধে গিয়ে তা মুসহাফে বসানো উচিত মনে করেননি। কুরতুবী আবু বকর আল-আনবারীর সনদও দেন। সেখানে কায়সের পুরো নাম কায়স ইবন উবাদ। আর বর্ণনাকারী মুজালিদ নিশ্চিত নন, কায়স নিজে পড়েছিলেন নাকি অন্য কেউ পড়ছিল।"
          },
          {
            "en": "Abu Bakr al-Anbari, as al-Qurtubi reports him, reads the answer differently from al-Qushayri: Ali returned to what is in the mushaf, knew it to be right, and let go of what he had said in haste. Ibn Kathir brings the report through Ibn Abi Hatim from an unnamed shaykh of Hamdan, and notes that on this reading the phrase would describe the sidr, thornless, with its tal' full of fruit. Al-Jawhari, he adds, counts talh as a dialect form of tal'. None of these sources grades the reports, and this article adds no grading.",
            "bn": "কুরতুবীর বর্ণনায় আবু বকর আল-আনবারী জবাবটা কুশাইরীর চেয়ে ভিন্নভাবে বোঝেন। তাঁর মতে আলী মুসহাফে যা আছে, সেদিকেই ফিরে গিয়েছিলেন। বুঝেছিলেন সেটাই সঠিক, আর তাড়াহুড়ায় যা বলে ফেলেছিলেন, তা ছেড়ে দিয়েছিলেন। ইবন কাসীর বর্ণনাটা আনেন ইবন আবী হাতিমের সূত্রে, হামদানের এক অনামা শায়খ থেকে। তিনি বলেন, এ পাঠ ধরলে কথাটা হবে সিদর গাছেরই বর্ণনা: কাঁটাহীন, আর তার তাল' ফলে ভরা। তিনি আরও জানান, জাওহারীর মতে তালহ হলো তাল' শব্দের একটা আঞ্চলিক রূপ। এ সূত্রগুলোর কোনোটি বর্ণনাগুলোর মান নির্ণয় করেনি, এ লেখাও কোনো মান যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shade of Wajj",
          "bn": "ওয়াজ্জের সেই ছায়া"
        },
        "p": [
          {
            "en": "Mujahid's gloss comes with a reason. At-Tabari reports him twice, once explaining talh as your bananas and once explaining mandud as heaped up, and both times he adds that they used to admire Wajj and its shade from its talh and its sidr. Ibn Kathir reads this as Quraysh being reminded, because they admired Wajj and its shade of talh and sidr. The texts consulted here name Wajj as a place and do not describe it further, so neither does this article.",
            "bn": "মুজাহিদের ব্যাখ্যার সঙ্গে একটা কারণও আছে। তাবারী তাঁর কথা দুবার এনেছেন। একবার তালহের ব্যাখ্যায়, তোমাদের কলা। আরেকবার মানদূদের ব্যাখ্যায়, স্তূপ করা। দুবারই তিনি যোগ করেছেন, তারা ওয়াজ্জ আর তার তালহ ও সিদর গাছের ছায়া দেখে মুগ্ধ হতো। ইবন কাসীর এর অর্থ করেছেন এভাবে: এ দিয়ে কুরাইশকে মনে করিয়ে দেওয়া হচ্ছে, কারণ ওয়াজ্জ আর তার তালহ ও সিদরের ছায়া তাদের মুগ্ধ করত। সংগৃহীত পাঠগুলো ওয়াজ্জকে একটা জায়গার নাম হিসেবেই উল্লেখ করে, এর বেশি কিছু বলে না। এ লেখাও তাই বেশি কিছু বলছে না।"
          },
          {
            "en": "This sits well with az-Zajjaj's remark that the hearers were promised what they loved, something like it, raised as far above it as Paradise is above this world. Sidr and talh stand side by side in 56:28 and 56:29, as they stand side by side in Mujahid's Wajj. Whether the talh is the banana or the desert tree, the promise is spoken in trees the first hearers knew, and then made better than anything they had known.",
            "bn": "যাজ্জাজের কথার সঙ্গে এটা ভালোভাবে মেলে: শ্রোতাদের যা প্রিয় ছিল, তার মতো জিনিসের প্রতিশ্রুতি দেওয়া হয়েছে, তবে জান্নাত যতখানি দুনিয়ার উপরে, ততখানি উপরে তুলে। ৫৬:২৮ ও ৫৬:২৯ আয়াতে সিদর আর তালহ পাশাপাশি দাঁড়িয়ে, যেমন পাশাপাশি দাঁড়িয়ে মুজাহিদের ওয়াজ্জে। তালহ কলা হোক বা মরুর গাছ, প্রতিশ্রুতিটা এসেছে প্রথম শ্রোতাদের চেনা গাছের ভাষায়। তারপর সেই গাছকে বানানো হয়েছে তাদের জানা যেকোনো কিছুর চেয়ে উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "Left for Neighbouring Verses",
          "bn": "পাশের আয়াতগুলোর জন্য রেখে দেওয়া"
        },
        "p": [
          {
            "en": "No hadith with a collector's grading is attached to this verse in the texts consulted for it. Ibn Kathir's English abridgment, under the neighbouring verse on the sidr, relates a report that a bedouin asked about the talh and its thorns, with an answer that each thorn becomes a fruit; but the text consulted here names no collection and gives no grading, so it is not quoted here. No occasion of revelation is given for the verse either.",
            "bn": "এ আয়াতের জন্য যেসব পাঠ সংগ্রহ করা হয়েছে, তাতে এর সঙ্গে এমন কোনো হাদিস নেই, যার মান সংকলক জানিয়েছেন। ইবন কাসীরের ইংরেজি সংক্ষেপে পাশের সিদরের আয়াতের আলোচনায় একটা বর্ণনা আছে। সেখানে এক বেদুইন তালহ আর তার কাঁটা নিয়ে প্রশ্ন করেন, আর উত্তরে বলা হয় প্রতিটি কাঁটার জায়গায় ফল হবে। কিন্তু সংগৃহীত পাঠে কোনো সংকলনের নাম নেই, মানও উল্লেখ নেই। তাই সেটি এখানে উদ্ধৃত করা হয়নি। আয়াতটির কোনো শানে নুযূলও পাঠগুলোতে আসেনি।"
          },
          {
            "en": "What follows, shade spread wide, water poured out, abundant fruit neither cut off nor forbidden, and raised couches, belongs to 56:30 to 56:34 and to their own study. Read with 56:28, this verse gives the companions of the right a garden of known trees made perfect: thorns taken away, fruit packed close. The commentators did not agree on which tree the talh is. Through every gloss of mandud, they did agree that it is full.",
            "bn": "এরপর আসছে বিস্তৃত ছায়া, প্রবাহিত পানি, অফুরন্ত ও অবারিত প্রচুর ফল, আর উঁচু বিছানা। সেগুলো ৫৬:৩০ থেকে ৫৬:৩৪ আয়াতের বিষয়, তাদের নিজস্ব আলোচনায় আসবে। ৫৬:২৮ আয়াতের সঙ্গে মিলিয়ে পড়লে এ আয়াত ডান দিকের লোকদের দেয় চেনা গাছের এক নিখুঁত বাগান: কাঁটা সরানো, ফল ঠাসা। তালহ ঠিক কোন গাছ, তা নিয়ে তাফসীরকারেরা একমত হননি। কিন্তু মানদূদের প্রতিটি ব্যাখ্যায় তাঁরা এক কথায় মিলেছেন: গাছটা ভরা।"
          }
        ]
      }
    ]
  },
  "56:31": {
    "sections": [
      {
        "h": {
          "en": "Water After the Shade",
          "bn": "ছায়ার পরে পানি"
        },
        "p": [
          {
            "en": "Wa-ma'in maskub: and water poured out. Two Arabic words, and the fourth gift in the answer to the question of 56:27, what are the companions of the right? The answer began at 56:28 with thornless lote trees, went on at 56:29 to the talh laden from root to crown, and at 56:30 to shade extended. After the water come abundant fruit, neither cut off nor withheld, at 56:32 and 56:33, and raised furnishings at 56:34. The question and the second tree have their own articles; the shade, the fruit and the couches are left for their own verses.",
            "bn": "ওয়া মা'ইন মাসকূব: আর ঢেলে দেওয়া পানি। আরবিতে দুটি শব্দ। ৫৬:২৭ আয়াতে প্রশ্ন ছিল, ডান দিকের দল, কেমন তারা? তার উত্তরে এটি চতুর্থ দান। উত্তর শুরু হয়েছিল ৫৬:২৮ আয়াতে কাঁটাহীন কুলগাছ দিয়ে। ৫৬:২৯ আয়াতে এল গোড়া থেকে মাথা পর্যন্ত ফলে ভরা তালহ, ৫৬:৩০ আয়াতে বিস্তৃত ছায়া। পানির পরে আসবে প্রচুর ফল, যা ফুরায় না আর আটকেও রাখা হয় না (৫৬:৩২ ও ৫৬:৩৩), তারপর উঁচু বিছানা (৫৬:৩৪)। প্রশ্নটি আর দ্বিতীয় গাছটি নিয়ে আলাদা প্রবন্ধ আছে। ছায়া, ফল আর বিছানার কথা থাকল তাদের নিজ নিজ আয়াতের জন্য।"
          },
          {
            "en": "Both words are indefinite, and the second has the same passive shape as mamdud in the verse before it: shade extended, water poured out. The verse names no source, no channel and no one who pours. It gives the thing and the state it is in, and stops. The site's English renders it 'and water poured out'. Its Bengali translation reads it as water flowing without pause, and that rendering already carries one of the explanations set out below, as the next sections show.",
            "bn": "দুটি শব্দই অনির্দিষ্ট। দ্বিতীয়টির গড়ন আগের আয়াতের মামদূদ শব্দের মতোই কর্মবাচ্য: বিস্তৃত ছায়া, ঢেলে দেওয়া পানি। পানির উৎস কোথায়, কোন নালা দিয়ে বয়, কে ঢালে, আয়াত তার কিছুই বলে না। শুধু জিনিসটি আর তার অবস্থা জানিয়ে থেমে যায়। এই সাইটের ইংরেজি অনুবাদে আছে 'and water poured out', অর্থাৎ ঢেলে দেওয়া পানি। বাংলা অনুবাদ একে পড়েছে অবিরাম প্রবহমান পানি হিসেবে। নিচে যে ব্যাখ্যাগুলো আসছে, তার একটি এই অনুবাদে আগেই ঢুকে আছে। পরের অংশগুলোতে তা স্পষ্ট হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pouring at the Root",
          "bn": "শব্দের মূলে ঢালা"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes to the root. The origin of as-sakb, he writes, is as-sabb, pouring. One says sakabahu sakban, he poured it, and as-sukub is its pouring out; the forms without an object are sakaba sukuban and insakaba insikaban, it poured, it spilled. So the water here is, in his words, ma' masbub, water that has been poured. At-Tabari reaches the same word by a shorter road: Allah is saying that in the garden there is also water maskub, meaning masbub sa'il, poured and running.",
            "bn": "কুরতুবী যান শব্দের মূলে। তিনি লেখেন, আস-সাকবের মূল অর্থ আস-সাব্ব, অর্থাৎ ঢালা। বলা হয় সাকাবাহু সাকবান, সে তা ঢালল। আস-সুকূব মানে তার ঢলে পড়া। কর্ম ছাড়া রূপগুলো হলো সাকাবা সুকূবান আর ইনসাকাবা ইনসিকাবান, অর্থাৎ ঢলে পড়ল, উপচে গেল। তাই তাঁর ভাষায় এখানকার পানি মা' মাসবূব, ঢেলে দেওয়া পানি। তাবারী একই জায়গায় পৌঁছান আরও ছোট পথে। তিনি বলেন, আল্লাহ জানাচ্ছেন জান্নাতে আরও আছে মাসকূব পানি, অর্থাৎ মাসবূব সাইল: ঢেলে দেওয়া আর বয়ে চলা।"
          },
          {
            "en": "Notice what the two glosses add to the bare root. Pouring alone could describe one jug tipped once and then set down. Neither commentator leaves it there. At-Tabari joins sa'il, running, to masbub; al-Qurtubi opens his comment with jarin la yanqati', flowing and never cut off, before he turns to the root at all. For both of them the poured water of this verse does not stop once it has been poured. It keeps moving, and that is the thread the other commentators take up, each in his own words.",
            "bn": "মূল শব্দের সঙ্গে দুই ব্যাখ্যা কী যোগ করল, সেটা খেয়াল করার মতো। শুধু ঢালা বললে এমনও হতে পারে যে একটা কলস একবার কাত করে আবার নামিয়ে রাখা হলো। দুজনের কেউই সেখানে থামেননি। তাবারী মাসবূবের সঙ্গে জুড়ে দেন সাইল, বয়ে চলা। কুরতুবী শব্দমূলের আলোচনায় যাওয়ার আগেই শুরু করেন জারিন লা ইয়ানকাতি' দিয়ে: বয়ে চলে, কখনো বন্ধ হয় না। দুজনের কাছেই এ আয়াতের পানি একবার ঢেলে থেমে যায় না, চলতেই থাকে। অন্য তাফসীরকারেরাও নিজ নিজ ভাষায় এই সুতোটাই ধরেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Running Where No Trench Was Dug",
          "bn": "খোঁড়া খাদ ছাড়াই বয়ে চলা"
        },
        "p": [
          {
            "en": "The most quoted early explanation is very short. At-Tabari gives it with his chain: Ibn Humayd told us, from Mihran, from Sufyan, that on wa-ma'in maskub he said yajri fi ghayri ukhdud, it runs without a channel. At-Tabari's chain names him only as Sufyan; Ibn Kathir's Arabic quotes the same words and names the speaker ath-Thawri. At-Tabari's own gloss closes with the same phrase, and al-Baghawi and al-Qurtubi both repeat it. On this picture the four agree, and none of them argues for it.",
            "bn": "প্রাথমিক যুগের যে ব্যাখ্যা সবচেয়ে বেশি উদ্ধৃত হয়, সেটা খুবই ছোট। তাবারী তা দেন সনদসহ: ইবন হুমাইদ আমাদের বলেছেন মিহরান থেকে, তিনি সুফিয়ান থেকে। সুফিয়ান ওয়া মা'ইন মাসকূব সম্পর্কে বলেছেন, ইয়াজরী ফী গাইরি উখদূদ, খাদ ছাড়াই বয়ে চলে। তাবারীর সনদে নামটা শুধু সুফিয়ান। ইবন কাসীরের আরবি তাফসীর একই কথা উদ্ধৃত করে বক্তার নাম বলে সাওরী। তাবারীর নিজের ব্যাখ্যাও শেষ হয় এই কথায়, আর বাগাভী ও কুরতুবী দুজনেই কথাটা আবার বলেন। এই ছবিতে চারজন একমত, যদিও কেউ এর পক্ষে আলাদা যুক্তি দেননি।"
          },
          {
            "en": "The word ukhdud is the one that gives the companions of the trench their name at 85:4: a cut dug into the ground. Water on earth needs such a bed. A river has banks, a canal is dug, a stream follows the fold of the land. The explanation says the water of the garden depends on none of that. It runs over open ground and keeps its course with nothing cut to hold it. Ma'arif al-Qur'an says the same thing in English: the water will be flowing constantly on the surface of the ground.",
            "bn": "উখদূদ সেই শব্দ, যা থেকে ৮৫:৪ আয়াতে আসহাবুল উখদূদ, খাদের লোকেরা, নাম পেয়েছে। মাটিতে খুঁড়ে তৈরি করা গর্ত বা খাদ। দুনিয়ার পানির এমন একটা খাত লাগে। নদীর থাকে দুই পাড়, খাল খুঁড়তে হয়, ঝরনা চলে জমির ভাঁজ ধরে। এ ব্যাখ্যা বলছে, জান্নাতের পানির এসবের কোনোটাই লাগে না। খোলা জমির উপর দিয়েই সে বয়, ধরে রাখার জন্য কিছু কাটা না থাকলেও পথ হারায় না। মাআরিফুল কুরআন ইংরেজিতে একই কথা বলে: পানি সারাক্ষণ বয়ে চলবে মাটির উপরিভাগ দিয়ে।"
          },
          {
            "en": "None of the commentators read here explains how water keeps a course without banks, and this article will not supply an explanation they do not give. The verse names a gift; the glosses describe its manner; its nature belongs to the unseen. What a reader can take is the contrast they draw. On earth, even plentiful water is held by what has been dug for it, by people who laboured to dig it. In the garden, by their account, no one digs and nothing holds it, and still it runs.",
            "bn": "পাড় ছাড়া পানি কীভাবে পথ ধরে রাখে, এখানে পড়া তাফসীরগুলোর কেউ তা ব্যাখ্যা করেননি। তাঁরা যা বলেননি, এ প্রবন্ধও তা বানিয়ে বলবে না। আয়াত একটি দানের নাম বলে, ব্যাখ্যাগুলো তার ধরন জানায়, আর তার আসল রূপ গায়েবের বিষয়। পাঠকের হাতে যা থাকে, তা হলো তাঁদের দেখানো বৈপরীত্য। দুনিয়ায় প্রচুর পানিও আটকে থাকে খুঁড়ে রাখা খাতে, আর সেই খাত খুঁড়তে মানুষকে খাটতে হয়েছে। তাঁদের বর্ণনায় জান্নাতে কেউ খোঁড়ে না, কিছু ধরেও রাখে না, তবু পানি বয়ে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Night and Day, Never Cut Off",
          "bn": "দিনরাত, কখনো বন্ধ নয়"
        },
        "p": [
          {
            "en": "A second thread runs through almost every gloss: the water does not stop. Al-Muyassar, which explains the whole answer from 56:27 to 56:34 in a single sentence, renders this item ma' jarin la yanqati', running water that is not cut off. Al-Baghawi writes masbub yajri da'iman, poured, running always, and ends with la yanqati'. Al-Qurtubi gives the fullest form: poured water that runs night and day, without a channel, not cut off from them. His last word, 'from them', turns the description towards the people of the right themselves.",
            "bn": "প্রায় প্রতিটি ব্যাখ্যায় আরেকটি সুতো আছে: পানি থামে না। মুয়াসসার ৫৬:২৭ থেকে ৫৬:৩৪ পর্যন্ত গোটা উত্তরটা এক বাক্যে ব্যাখ্যা করে। সেখানে এই দানটির রূপ মা' জারিন লা ইয়ানকাতি', বয়ে চলা পানি, যা বন্ধ হয় না। বাগাভী লেখেন মাসবূব ইয়াজরী দাইমান, ঢেলে দেওয়া, সবসময় বয়ে চলে, আর শেষ করেন লা ইয়ানকাতি' দিয়ে। সবচেয়ে পূর্ণ রূপটি কুরতুবীর: ঢেলে দেওয়া পানি, যা রাতদিন বয়, খাদ ছাড়াই, তাদের থেকে কখনো বিচ্ছিন্ন হয় না। শেষ কথাটি, 'তাদের থেকে', বর্ণনাটিকে ফিরিয়ে দেয় ডান দিকের মানুষদের দিকেই।"
          },
          {
            "en": "Al-Muyassar's sentence shows the same mark on the gifts around the water. The shade before it is da'im la yazul, lasting and never fading. The fruit after it neither runs out nor is cut off from them, and nothing withholds it. In that summary the water is one of several gifts that share a single quality: none of them comes to an end. The Qur'an itself says la maqtu'atin wa-la mamnu'a of the fruit at 56:33; al-Muyassar and the other glosses on this verse carry that 'never cut off' over to the water.",
            "bn": "মুয়াসসারের বাক্যে পানির আশপাশের দানগুলোতেও একই ছাপ। আগের ছায়া দাইম লা ইয়াযূল, স্থায়ী, কখনো সরে না। পরের ফল ফুরায় না, তাদের থেকে বিচ্ছিন্নও হয় না, আর কিছুই তা আটকে রাখে না। ওই সারসংক্ষেপে পানি এমন কয়েকটি দানের একটি, যাদের গুণ এক: কোনোটারই শেষ নেই। ফলের ব্যাপারে কুরআন নিজেই ৫৬:৩৩ আয়াতে বলেছে লা মাকতূআতিন ওয়ালা মামনূআ। মুয়াসসার আর এ আয়াতের অন্য ব্যাখ্যাগুলো সেই 'কখনো বন্ধ নয়' কথাটি পানির বেলাতেও টেনে এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty in as-Sa'di's Reading",
          "bn": "সা'দীর পাঠে প্রাচুর্য"
        },
        "p": [
          {
            "en": "As-Sa'di puts the weight elsewhere. His whole comment is a single line: maskub means plentiful, made of springs and of rivers that run freely, al-anhar as-sariha, and of waters that gush forth, al-miyah al-mutadaffiqa. He says nothing of channels, nor of night and day. Where at-Tabari and al-Baghawi describe the manner in which the water moves, as-Sa'di describes its quantity and its force. The singular noun in the verse, ma', becomes in his gloss many springs, many rivers and many waters.",
            "bn": "সা'দী জোর দেন অন্য জায়গায়। তাঁর পুরো ব্যাখ্যা এক লাইনের: মাসকূব মানে প্রচুর, অনেক ঝরনা আর অবাধে বয়ে চলা নদী, আল-আনহার আস-সারিহা, আর উছলে ওঠা পানি, আল-মিয়াহ আল-মুতাদাফফিকা। খাদের কথা তিনি বলেন না, রাতদিনের কথাও না। তাবারী আর বাগাভী দেখান পানি কীভাবে চলে। সা'দী দেখান তার পরিমাণ আর তার বেগ। আয়াতে মা' শব্দটা একবচন, তাঁর ব্যাখ্যায় তা হয়ে যায় অনেক ঝরনা, অনেক নদী, অনেক পানি।"
          },
          {
            "en": "These readings differ in emphasis, not in kind. Poured and running, without a channel, always, never cut off, plentiful and gushing: each is one side of a single picture, and no commentator read here rejects another's. The article sets them side by side as the sources give them and settles nothing between them. A reader who hears maskub as water flowing without pause, with the Bengali translation, and a reader who hears it as plenty, with as-Sa'di, are both standing on a gloss given for this verse.",
            "bn": "এসব ব্যাখ্যার তফাত জোরের জায়গায়, মূল কথায় নয়। ঢেলে দেওয়া আর বয়ে চলা, খাদ ছাড়া, সবসময়, কখনো বন্ধ নয়, প্রচুর আর উছলে ওঠা: সবগুলোই একই ছবির ভিন্ন ভিন্ন দিক। এখানে পড়া কোনো তাফসীরকার অন্যজনের কথা নাকচ করেননি। সূত্রে যেভাবে আছে, এ প্রবন্ধ সেভাবেই এগুলো পাশাপাশি রাখল, কোনোটিকে প্রাধান্য দিল না। বাংলা অনুবাদের মতো যিনি মাসকূবকে অবিরাম প্রবহমান পানি বোঝেন, আর সা'দীর মতো যিনি একে প্রাচুর্য বোঝেন, দুজনের পায়ের নিচেই এ আয়াতের কোনো না কোনো ব্যাখ্যা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bucket and the Rope",
          "bn": "বালতি আর দড়ির দেশ"
        },
        "p": [
          {
            "en": "Al-Qurtubi then asks why the garden is described this way, and he answers from its first hearers. The Arabs, he writes, were people of the open desert and of hot lands. Rivers were rare in their country, and they reached water only with the bucket and the rope, bi-d-dalwi wa-r-risha'. So they were promised in the garden the opposite of that. Water that runs of itself, with no channel dug for it, stands against water drawn up by hand, length by length, from the bottom of a well.",
            "bn": "কুরতুবী এরপর প্রশ্ন তোলেন, জান্নাতের বর্ণনা এভাবে কেন? উত্তর দেন প্রথম শ্রোতাদের দিকে তাকিয়ে। তিনি লেখেন, আরবরা ছিল মরু অঞ্চলের মানুষ, তাদের দেশ ছিল গরম। সেখানে নদী ছিল দুর্লভ। বালতি আর দড়ি ছাড়া তারা পানির নাগাল পেত না, বিদ-দালবি ওয়ার-রিশা'। তাই জান্নাতে তাদের প্রতিশ্রুতি দেওয়া হলো ঠিক তার উল্টোটার। কুয়ার তলা থেকে হাতে টেনে টেনে তোলা পানির বিপরীতে এমন পানি, যা কোনো খোঁড়া খাত ছাড়াই আপনা থেকে বয়ে চলে।"
          },
          {
            "en": "He widens the point to the whole passage. They were described, he says, the means of delight already known to them in this world: trees and their shade, waters and rivers and their steady running. That matches what the verses name from 56:28 to 56:31, trees first, then shade, then water. In al-Qurtubi's reading the choice of what is named speaks to the hearers' own longing. The promise opens with blessings its first audience already knew how to want, and then, in the verses that follow, keeps going.",
            "bn": "তিনি কথাটা পুরো অংশে ছড়িয়ে দেন। তাঁর ভাষায়, তাদের কাছে বর্ণনা করা হয়েছিল দুনিয়ায় তাদের চেনা আনন্দের উপকরণগুলো: গাছ আর তার ছায়া, পানি আর নদী আর তাদের অবিরাম বয়ে চলা। ৫৬:২৮ থেকে ৫৬:৩১ আয়াতে ঠিক এগুলোরই নাম এসেছে: আগে গাছ, তারপর ছায়া, তারপর পানি। কুরতুবীর পাঠে কোন জিনিসের নাম আসবে, সেটা বাছা হয়েছে শ্রোতাদের নিজের আকাঙ্ক্ষার দিকে তাকিয়ে। প্রথম শ্রোতারা যা চাইতে জানত, প্রতিশ্রুতি শুরু হয় সেখান থেকে, আর পরের আয়াতগুলোতে আরও এগিয়ে যায়।"
          },
          {
            "en": "The point travels well beyond Arabia. A reader in a city with a tap in every room may hear 'water poured out' and feel very little. The verse was not first heard by such a reader, and al-Qurtubi's note lets us hear it with the ears of people who drew water by bucket and rope. Wherever water is still scarce, the promise lands as it first landed. Wherever it is easy, the same two words ask for a pause before the glass, and some thought for those still drawing water the hard way.",
            "bn": "কথাটা আরব ভূখণ্ড ছাড়িয়েও খাটে। যে শহরে প্রতিটি ঘরে কল, সেখানকার পাঠক 'ঢেলে দেওয়া পানি' শুনে হয়তো তেমন কিছু অনুভব করেন না। কিন্তু প্রথম যারা আয়াতটি শুনেছিল, তারা এমন পাঠক ছিল না। কুরতুবীর এই কথা আমাদের সুযোগ দেয় আয়াতটি বালতি-দড়িতে পানি তোলা মানুষের কান দিয়ে শোনার। যেখানে পানি আজও দুর্লভ, প্রতিশ্রুতিটি সেখানে পৌঁছায় ঠিক প্রথম দিনের মতো। আর যেখানে পানি সহজ, সেখানে এই দুটি শব্দ গ্লাস হাতে নেওয়ার আগে একটু থামতে বলে, আর মনে করিয়ে দেয় তাদের কথা, যারা এখনো কষ্ট করে পানি তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers and Springs Elsewhere",
          "bn": "অন্য আয়াতের নদী ও ঝরনা"
        },
        "p": [
          {
            "en": "Ibn Kathir adds nothing further of his own here. After ath-Thawri's line he says the discussion was already given at the explanation of 47:15, fiha anharun min ma'in ghayri asin, in it are rivers of water unaltered, and that this spares repeating it. That is a pointer, and it is cited here only as a pointer; the verse in surah Muhammad, with its rivers of water, milk, wine and honey, has its own place. Ibn Kathir's abridged English, which covers 56:27 to 56:36 together, says nothing on the water.",
            "bn": "ইবন কাসীর এখানে নিজের থেকে আর কিছু যোগ করেন না। সাওরীর কথাটি উদ্ধৃত করে তিনি বলেন, ৪৭:১৫ আয়াতের ব্যাখ্যায় এ আলোচনা আগেই হয়ে গেছে, ফীহা আনহারুম মিম মা'ইন গাইরি আসিন, সেখানে আছে এমন পানির নদী যা বদলায় না। তাই এখানে আবার বলার দরকার নেই। এটা একটা ইশারা, আর এখানে তা ইশারা হিসেবেই উল্লেখ করা হলো। পানি, দুধ, শরাব আর মধুর নদীর কথা বলা সূরা মুহাম্মাদের সেই আয়াতের আলোচনা তার নিজের জায়গায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৬:২৭ থেকে ৫৬:৩৬ একসঙ্গে আলোচনা করে, পানির ব্যাপারে সেখানে কিছু নেই।"
          },
          {
            "en": "Other verses set water in the garden in their own words. 55:66 has two springs, naddakhatan, gushing, and has its own article; 55:50 has two springs flowing; 88:12, a flowing spring. 77:41 pairs the same two gifts that stand side by side here at 56:30 and 56:31: the righteous will be among shades and springs. 13:35 joins them as well: beneath the garden rivers flow, its fruit is lasting, and its shade. The pairing of water with shade is the Qur'an's own, made in more than one surah.",
            "bn": "অন্য আয়াতগুলো জান্নাতের পানির কথা বলে নিজ নিজ ভাষায়। ৫৫:৬৬ আয়াতে আছে দুটি উছলে ওঠা ঝরনা, নাদ্দাখাতান, যার আলাদা প্রবন্ধ আছে। ৫৫:৫০ আয়াতে দুটি বয়ে চলা ঝরনা, ৮৮:১২ আয়াতে একটি প্রবহমান ঝরনা। এখানে ৫৬:৩০ ও ৫৬:৩১ আয়াতে যে দুটি দান পাশাপাশি, ৭৭:৪১ আয়াতও সেই জোড়া বাঁধে: মুত্তাকীরা থাকবে ছায়া আর ঝরনার মাঝে। ১৩:৩৫ আয়াতেও দুটি একসঙ্গে: জান্নাতের নিচ দিয়ে নদী বয়ে যায়, তার ফল স্থায়ী, তার ছায়াও। পানির সঙ্গে ছায়ার এই জোড় কুরআনেরই, একাধিক সূরায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Smoke and Scalding Drink",
          "bn": "ধোঁয়া আর ফুটন্ত পানীয়"
        },
        "p": [
          {
            "en": "The surah sets this water against another drink. The companions of the left, at 56:42 to 56:44, are in scorching fire and scalding water, hamim, and in a shade of black smoke, neither cool nor generous. At 56:54 and 56:55 they drink hamim on top of their food, drinking as thirsty camels drink. The two scenes answer each other line by line: shade extended against smoke that gives no cool, water poured out and never cut off against a drink that scalds and does not quench.",
            "bn": "সূরাটি এই পানির বিপরীতে রেখেছে আরেক পানীয়। ৫৬:৪২ থেকে ৫৬:৪৪ আয়াতে বাম দিকের লোকেরা থাকবে ঝলসানো আগুন আর ফুটন্ত পানির মধ্যে, হামীম, আর কালো ধোঁয়ার ছায়ায়, যা না শীতল, না আরামদায়ক। ৫৬:৫৪ ও ৫৬:৫৫ আয়াতে তারা খাবারের উপর হামীম পান করবে, পিপাসার্ত উটের মতো করে। দুই দৃশ্য যেন লাইনে লাইনে একে অপরের জবাব। একদিকে বিস্তৃত ছায়া, অন্যদিকে এমন ধোঁয়া যাতে কোনো শীতলতা নেই। একদিকে ঢেলে দেওয়া, কখনো বন্ধ না হওয়া পানি, অন্যদিকে এমন পানীয় যা পোড়ায়, তৃষ্ণা মেটায় না।"
          },
          {
            "en": "Like every scene of punishment in the Qur'an, this scene describes what the text describes: the end of those whom the surah itself names, the companions of the left. It licenses nothing against any living person or community, and it hands no reader the seat of judge over anyone else. Its address is to the reader. While deeds are still possible, the two drinks are held up side by side so that each reader may look to his or her own road, and turn towards the water that is never cut off.",
            "bn": "কুরআনের শাস্তির প্রতিটি দৃশ্যের মতো এটিও শুধু তা-ই বর্ণনা করে, যা আয়াতে আছে: সূরাটি নিজে যাদের নাম বলেছে, সেই বাম দিকের লোকদের পরিণতি। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কোনো পাঠককে অন্যের বিচারকের আসনেও বসায় না। এর সম্বোধন পাঠকের নিজের প্রতি। আমলের সুযোগ থাকতে থাকতেই দুই পানীয় পাশাপাশি দেখানো হয়েছে, যাতে প্রত্যেকে নিজের পথের দিকে তাকায় এবং সেই পানির দিকে ফেরে, যা কখনো বন্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Water You Drink Now",
          "bn": "যে পানি আজ পান করছেন"
        },
        "p": [
          {
            "en": "The surah does not leave the subject of water in the next world alone. At 56:68 to 56:70 it turns to this world: have you seen the water that you drink? Is it you who brought it down from the clouds, or is it We who bring it down? If We willed, We could make it bitter; so why are you not grateful? The same Speaker who promises water poured out and never cut off asks the listener to look at the water in his own cup that has not yet been cut off.",
            "bn": "পরকালের পানির কথা বলেই সূরাটি থেমে যায়নি। ৫৬:৬৮ থেকে ৫৬:৭০ আয়াতে তা ফিরে আসে এই দুনিয়ায়: তোমরা যে পানি পান কর, তা কি ভেবে দেখেছ? মেঘ থেকে তা কি তোমরা নামাও, নাকি আমি নামাই? আমি চাইলে তা লোনা করে দিতে পারতাম, তবু কেন তোমরা শোকর কর না? যিনি ঢেলে দেওয়া, কখনো বন্ধ না হওয়া পানির প্রতিশ্রুতি দেন, তিনিই শ্রোতাকে বলছেন নিজের পেয়ালার দিকে তাকাতে, যে পানি এখনো বন্ধ হয়নি।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a hadith to it, and none gives an occasion of revelation, so it is read here from its words and its place alone. What it leaves is plain enough. A people who knew the bucket and the rope heard of water that runs without a channel, night and day. A reader today can hear the same two words both as a promise to hope for and as a reminder to give thanks, glass by glass, for the water still being given.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত নেই, শানে নুযূলও কেউ উল্লেখ করেননি। তাই এখানে আয়াতটি পড়া হলো শুধু তার শব্দ আর তার অবস্থান থেকে। যা রেখে যায়, তা যথেষ্ট পরিষ্কার। বালতি আর দড়ি চেনা মানুষেরা শুনেছিল এমন পানির কথা, যা খাদ ছাড়াই রাতদিন বয়ে চলে। আজকের পাঠকও একই দুটি শব্দ শুনতে পারেন দুইভাবে: আশা করার মতো এক প্রতিশ্রুতি হিসেবে, আর এখনো যে পানি দেওয়া হচ্ছে, প্রতিটি গ্লাসের জন্য তার শোকর আদায়ের তাগিদ হিসেবে।"
          }
        ]
      }
    ]
  },
  "56:33": {
    "sections": [
      {
        "h": {
          "en": "Two Denials After the Fruit",
          "bn": "ফলের পরে দুটি 'না'"
        },
        "p": [
          {
            "en": "La maqtu'atin wa la mamnu'atin: neither cut off nor withheld. The verse has four Arabic words, and none of them names a thing. They describe what the verse before named, 56:32, wa-fakihatin kathiratin, and abundant fruit, which is this verse's head. At-Tabari and as-Sa'di both quote the two verses as one phrase before they explain it. Each of the two words describes something that could be done to fruit, cutting it off or keeping it back, and each is denied with la.",
            "bn": "লা মাকতূআতিন ওয়া লা মামনূআহ: যা ফুরায় না, যা থেকে আটকানোও হয় না। আয়াতে আরবি শব্দ মাত্র চারটি, তার একটিও কোনো জিনিসের নাম নয়। শব্দগুলো বিশেষণ। আগের আয়াত ৫৬:৩২ যার নাম বলেছে, ওয়া ফাকিহাতিন কাসীরাহ, অর্থাৎ প্রচুর ফল, এ আয়াত তারই বর্ণনা। তাবারী ও সা'দী দুজনেই দুই আয়াতকে এক বাক্য হিসেবে উদ্ধৃত করে তারপর ব্যাখ্যায় যান। ফলের সঙ্গে দুটি কাজ করা যায়: তা ফুরিয়ে যেতে পারে, অথবা তা থেকে কাউকে ঠেকিয়ে রাখা যায়। দুটি শব্দ সেই দুটি কাজেরই নাম, আর প্রতিটির আগে বসেছে লা, অর্থাৎ না।"
          },
          {
            "en": "The verse sits near the end of the list that answers the question of 56:27 about the people of the right. Trees, shade and water have come before it, and raised couches follow in 56:34. The Muyassar explains the whole passage at once, and gives these two words in its own plain paraphrase: abundant fruit that does not run out and is not cut off from them, and no preventer keeps them from it. That is close to the verse's own wording, and it leaves both questions open.",
            "bn": "৫৬:২৭ আয়াতে প্রশ্ন ছিল, ডান দিকের দল কারা, কেমন তাদের অবস্থা। তার উত্তরে যে তালিকা আসে, এ আয়াত তার শেষের দিকে। আগে এসেছে গাছ, ছায়া আর পানি। পরে ৫৬:৩৪ আয়াতে আসে উঁচু বিছানা। মুয়াসসার পুরো অংশটি একসঙ্গে ব্যাখ্যা করে। এ দুটি শব্দকে সে নিজের সহজ ভাষায় বলে: প্রচুর ফল, যা ফুরায় না, তাদের কাছ থেকে বিচ্ছিন্নও হয় না, আর কোনো বাধা তাদের সেখান থেকে আটকায় না। কথাটা আয়াতের শব্দের খুব কাছাকাছি, আর দুটি প্রশ্নই সে খোলা রেখে দেয়।"
          },
          {
            "en": "Those two questions are what the commentators take up: cut off by what, and withheld by whom? Their answers run in several directions, and they overlap. One reads the first word against the calendar and the second against the obstacles of a tree. Another reads the second word against the walls and keepers of an orchard. A third pairs the two words with time and price, and Ibn 'Abbas (RA) looks at the moment of picking. The sections below give each answer with the names that carry it, and leave them side by side, as the sources do.",
            "bn": "তাফসীরকারেরা এই দুটি প্রশ্নই হাতে নেন: কীসে ফুরায়, আর কে আটকায়? তাঁদের উত্তর কয়েক দিকে যায়, আর একটি আরেকটির উপর এসে পড়ে। একদল প্রথম শব্দটিকে মেলান ঋতুর সঙ্গে, দ্বিতীয়টিকে গাছের বাধার সঙ্গে। আরেকদল দ্বিতীয় শব্দে দেখেন বাগানের দেয়াল আর পাহারাদার। তৃতীয় এক মত দুটি শব্দকে জোড়া বাঁধে সময় আর দামের সঙ্গে। আর ইবন আব্বাস (রাঃ) তাকান ফল ছেঁড়ার মুহূর্তের দিকে। নিচের অংশগুলোতে প্রতিটি উত্তর তার বক্তাদের নামসহ আসবে। উৎসগুলো যেমন রেখেছে, আমরাও সেগুলো তেমনি পাশাপাশি রাখব।"
          }
        ]
      },
      {
        "h": {
          "en": "No Season Brings an End",
          "bn": "কোনো মৌসুম শেষ টানে না"
        },
        "p": [
          {
            "en": "For at-Tabari the first word means that nothing of this fruit is cut off from them, whatever they want of it, at any time at all, as the fruits of summer are cut off in winter in this world. Al-Qurtubi opens with almost the same words: not cut off at any time, like the cutting off of summer fruits in winter. The comparison does the explaining. Everyone who heard the verse knew the empty branch of the off season, and the verse describes a tree that never has one.",
            "bn": "তাবারীর কাছে প্রথম শব্দের অর্থ: এ ফলের কিছুই তাদের কাছ থেকে বিচ্ছিন্ন হয় না, তারা যা চায়, যখনই চায়। দুনিয়ায় শীত এলে যেমন গ্রীষ্মের ফল ফুরিয়ে যায়, সেখানে তেমন হয় না। কুরতুবীও প্রায় একই কথায় শুরু করেন: কোনো সময়েই তা ফুরায় না, শীতে গ্রীষ্মের ফল যেভাবে ফুরায় সেভাবে নয়। তুলনাটাই এখানে ব্যাখ্যা। যারা আয়াতটি শুনেছিল, মৌসুম শেষের খালি ডাল তাদের সবার চেনা। আয়াত এমন গাছের কথা বলে, যার ডাল কখনো খালি হয় না।"
          },
          {
            "en": "As-Sa'di frames it as a contrast with this world: the Garden's fruit is not like the fruit of this world, which is cut off at one time or another; it is present always. Ibn Kathir names both ends of the year. It is not cut off in winter or in summer, he says; its eating is lasting and continuous, forever, and whatever they seek they find, and nothing is beyond their reach, by the power of Allah. The abridged English of his commentary keeps the same line.",
            "bn": "সা'দী কথাটা বলেন দুনিয়ার সঙ্গে তুলনা করে। জান্নাতের ফল দুনিয়ার ফলের মতো নয়, যা কোনো না কোনো সময় ফুরিয়ে যায়। তা সব সময় মজুদ থাকে। ইবন কাসীর বছরের দুই প্রান্তেরই নাম নেন। তিনি বলেন, শীতেও ফুরায় না, গ্রীষ্মেও না। তার খাওয়া স্থায়ী, চলতেই থাকে, চিরকাল। তারা যা খোঁজে তা-ই পায়, আল্লাহর কুদরতে কিছুই তাদের নাগালের বাইরে থাকে না। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an spells the picture out for a reader far from Arabia. In this world, it says, most fruits are seasonal: some bear in summer, some in winter, others in the rainy season, and once the season is over the fruit is no longer to be had. The supply of the fruits of Paradise never runs out in any season. Whenever they are desired, it adds, they will be there and easy to grasp, by Allah's power.",
            "bn": "মাআরিফুল কুরআন ছবিটা খুলে বলে আরব থেকে দূরের পাঠকের জন্য। দুনিয়ায় বেশিরভাগ ফল মৌসুমি। কোনোটা ধরে গ্রীষ্মে, কোনোটা শীতে, কোনোটা বর্ষায়। মৌসুম পেরোলে সে ফল আর পাওয়া যায় না। জান্নাতের ফলের যোগান কোনো মৌসুমেই ফুরায় না। মাআরিফ আরও বলে, যখনই মন চাইবে, আল্লাহর কুদরতে সে ফল হাজির থাকবে, হাতের নাগালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Picked, Yet Not Diminished",
          "bn": "ছেঁড়া হলেও কমে না"
        },
        "p": [
          {
            "en": "Al-Baghawi opens his note with Ibn 'Abbas, who reads both words in a single sentence: it is not cut off when it is picked, and it does not hold back from anyone who wants to take it. Where at-Tabari and al-Qurtubi look at the calendar, this reading looks at the moment a hand closes on the fruit. In this world, picking is itself a kind of cutting off; the branch is poorer afterwards. Ibn 'Abbas is reported to say that in the Garden it is not.",
            "bn": "বাগাভী তাঁর আলোচনা শুরু করেন ইবন আব্বাস (রাঃ)-কে দিয়ে। তিনি দুটি শব্দই এক বাক্যে পড়েন: ছেঁড়া হলেও তা ফুরায় না, আর যে নিতে চায় তার কাছ থেকে তা সরে থাকে না। তাবারী ও কুরতুবী তাকান ঋতুর দিকে। এ ব্যাখ্যা তাকায় সেই মুহূর্তের দিকে, যখন হাত ফলটা মুঠোয় নেয়। দুনিয়ায় ফল ছেঁড়াটাই এক রকম শেষ করে দেওয়া। ছেঁড়ার পরে ডালটা আগের চেয়ে খালি হয়ে যায়। ইবন আব্বাস (রাঃ)-এর বর্ণিত ব্যাখ্যা বলে, জান্নাতে তা হয় না।"
          },
          {
            "en": "Two of the commentators then allude to a narration about what becomes of a fruit once it has been picked. Ibn Kathir says it was mentioned earlier in his work in a hadith, and al-Baghawi introduces it with the words 'it came in the hadith'. Neither names a collection or gives a grading at this point, and we have not confirmed it on a hadith page. It is mentioned here so that the reader knows it exists, and nothing in this article rests on it.",
            "bn": "এরপর দুজন তাফসীরকার একটি বর্ণনার দিকে ইঙ্গিত করেন, ছেঁড়ার পরে ফলটির কী হয় তা নিয়ে। ইবন কাসীর বলেন, তাঁর গ্রন্থে আগে এক হাদীসে তা এসেছে। বাগাভী তা আনেন 'হাদীসে এসেছে' কথাটি দিয়ে। এখানে তাঁদের কেউই কোনো হাদীসগ্রন্থের নাম বলেননি, মানও জানাননি। আমরাও কোনো হাদীস পাতায় তা যাচাই করতে পারিনি। পাঠক যেন জানেন যে এমন বর্ণনা আছে, শুধু সে জন্য কথাটা উল্লেখ করা হলো। এ লেখার কোনো কথা তার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Thorn, No Reaching Up",
          "bn": "কাঁটাও নেই, নাগালের দূরত্বও নেই"
        },
        "p": [
          {
            "en": "The second word, mamnu'a, withheld, is where the readings spread out. Qatada's explanation comes with a full chain. At-Tabari gives it, from Muhammad ibn Bashshar, from Sulayman, from Abu Hilal, from Qatada, who said of these words: no thorn and no distance holds him back. Ibn Kathir relays Qatada with a further item: no branch, no thorn and no distance keeps them from reaching it. The obstacle in view is the tree itself.",
            "bn": "দ্বিতীয় শব্দ মামনূআহ, অর্থাৎ যা থেকে আটকানো হয়। ব্যাখ্যাগুলো ছড়িয়ে পড়ে এখান থেকেই। এখানে পূর্ণ সনদসহ যে ব্যাখ্যা আসে, তা কাতাদার। তাবারী তা আনেন এভাবে: মুহাম্মাদ ইবন বাশশার, সুলাইমান থেকে, তিনি আবু হিলাল থেকে, তিনি কাতাদা থেকে। কাতাদা এ শব্দ দুটি সম্পর্কে বলেন: কোনো কাঁটা, কোনো দূরত্ব তাকে আটকায় না। ইবন কাসীর কাতাদার কথাটা আনেন আরেকটি জিনিস যোগ করে: কোনো ডাল, কোনো কাঁটা, কোনো দূরত্ব তাদের হাত বাড়াতে বাধা দেয় না। এখানে বাধা বলতে বোঝানো হচ্ছে গাছটাকেই।"
          },
          {
            "en": "At-Tabari's own explanation builds on the same picture and adds an ending. Nothing comes between them and the fruit, he says, no thorn on its trees and no distance, as the fruits of this world are kept from many who want them by their height on the tree or the thorns on its branches. Rather, when one of them desires it, it falls into his mouth, or comes close to him so that he takes it with his hand. He adds that the people of interpretation said much the same.",
            "bn": "তাবারীর নিজের ব্যাখ্যা একই ছবির উপর দাঁড়ায়, শেষে আরেকটু যোগ করে। তিনি বলেন, তাদের আর ফলের মাঝে কিছুই আড়াল হয় না। গাছে কাঁটা নেই, দূরত্বও নেই। দুনিয়ার ফল তো অনেকের হাতে আসে না, কারণ তা গাছের উঁচুতে ঝোলে, নয়তো ডালে কাঁটা থাকে। কিন্তু সেখানে কারও মনে ফলের ইচ্ছা জাগলেই তা তার মুখে এসে পড়ে, অথবা এত কাছে নেমে আসে যে সে হাত দিয়ে নিয়ে নেয়। তিনি আরও বলেন, তাফসীরের আলেমরাও প্রায় এ কথাই বলেছেন।"
          },
          {
            "en": "As-Sa'di reads mamnu'a as hard to come by for whoever seeks it, and answers that the fruit's harvest is near, so that the servant takes it in whatever posture he happens to be. Al-Qurtubi records a version of this reading under 'it is said': no thorn, distance or wall stops whoever wants it; when the servant desires it, it draws near until he takes it. He cites 76:14 beside it, where the clusters are lowered within easy reach.",
            "bn": "সা'দী মামনূআহ বোঝেন এভাবে: যে খোঁজে তার জন্য যা পাওয়া কঠিন। তাঁর উত্তর, ফল পাড়ার জায়গা কাছেই, বান্দা যে অবস্থায়ই থাকুক, হাত বাড়িয়ে নিতে পারে। কুরতুবী 'বলা হয়' কথাটি দিয়ে এ ব্যাখ্যার আরেক রূপ আনেন: যে চায় তাকে কোনো কাঁটা, দূরত্ব বা দেয়াল ঠেকায় না। বান্দার মনে ইচ্ছা জাগলে ফল কাছে নেমে আসে, সে তা নিয়ে নেয়। পাশে তিনি উদ্ধৃত করেন ৭৬:১৪ আয়াত, যেখানে ফলের থোকা নামিয়ে দেওয়া হয়েছে একেবারে নাগালের মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards Without a Wall",
          "bn": "দেয়ালহীন বাগান"
        },
        "p": [
          {
            "en": "A different reading looks past the tree to its owner. Al-Qurtubi gives it first, before the thorn reading: wa la mamnu'atin means it is not fenced off, la yuhzaru 'alayha, as the fruits of this world are. Al-Baghawi relays the same from al-Qutaybi: it is not barred, as the orchards of this world are barred. Here what holds a person back is not a branch out of reach but a wall, a gate or a rule that says this fruit belongs to someone else.",
            "bn": "আরেকটি ব্যাখ্যা গাছ পেরিয়ে তাকায় তার মালিকের দিকে। কুরতুবী কাঁটার ব্যাখ্যার আগে এটাই প্রথমে আনেন। তাঁর কথায়, ওয়া লা মামনূআহ মানে তা ঘিরে নিষিদ্ধ করে রাখা হয় না, যেমন রাখা হয় দুনিয়ার ফল। বাগাভী একই কথা আনেন কুতাইবী থেকে: দুনিয়ার বাগান যেমন ঘেরা থাকে, সেখানে তেমন ঘেরা নেই। এখানে মানুষকে আটকায় নাগালের বাইরের কোনো ডাল নয়। আটকায় দেয়াল, ফটক, কিংবা এমন নিয়ম, যা বলে দেয় এ ফল অন্য কারও।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the picture concrete. In this world, it says, caretakers are appointed to look after gardens, and they stop people from picking the fruit; in the gardens of Paradise there is no such hindrance, and the people there pick whenever they wish. The second half of what al-Baghawi relays from Ibn 'Abbas sits easily with this reading too: the fruit does not hold back from anyone who wants to take it. None of these sources sets any reading against another.",
            "bn": "মাআরিফুল কুরআন ছবিটাকে চোখের সামনে এনে দেয়। দুনিয়ায় বাগান দেখাশোনার জন্য পাহারাদার রাখা হয়, তারা লোকজনকে ফল পাড়তে দেয় না। জান্নাতের বাগানে এমন কোনো বাধা নেই, সেখানকার বাসিন্দারা যখন খুশি ফল পাড়বে। বাগাভী ইবন আব্বাস (রাঃ) থেকে যা আনেন, তার দ্বিতীয় অংশও এ ব্যাখ্যার সঙ্গে সহজে মেলে: যে নিতে চায়, ফল তার কাছ থেকে সরে থাকে না। এ উৎসগুলোর কোনোটিই এক ব্যাখ্যাকে আরেকটির বিরুদ্ধে দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither by Time Nor by Price",
          "bn": "সময়েও না, দামেও না"
        },
        "p": [
          {
            "en": "A third reading takes the two words as a pair. Al-Qurtubi records it under 'it is said': laysat maqtu'atan bil-azman, wa la mamnu'atan bil-athman, not cut off by the seasons and not withheld by prices. Al-Baghawi gives the same pairing from 'some of them' and explains it: most of the fruits of this world are cut off when winter comes, and they are reached only with a price. The rhyme in the Arabic, azman and athman, makes the phrase easy to remember.",
            "bn": "তৃতীয় এক ব্যাখ্যা দুটি শব্দকে জোড়া হিসেবে পড়ে। কুরতুবী 'বলা হয়' দিয়ে তা আনেন: লাইসাত মাকতূআতান বিল আযমান, ওয়া লা মামনূআতান বিল আসমান। অর্থাৎ সময়ের কারণে তা ফুরায় না, দামের কারণে তা আটকে থাকে না। বাগাভী একই জোড়া আনেন 'কেউ কেউ বলেছেন' দিয়ে, আর ব্যাখ্যাও দেন। দুনিয়ার বেশিরভাগ ফল শীত এলে ফুরিয়ে যায়, আর দাম না দিয়ে তার কাছে পৌঁছানো যায় না। আরবিতে আযমান আর আসমান শব্দ দুটির মিল কথাটাকে মনে রাখা সহজ করে দেয়।"
          },
          {
            "en": "Set side by side, the readings do not cancel each other. At-Tabari states his reading and adds that the people of interpretation said the same. Al-Qurtubi gives three explanations, prefers none, and closes with 'and Allah knows best'. Al-Baghawi lists Ibn 'Abbas, 'some of them' and al-Qutaybi one after another without a verdict. The Muyassar's 'no preventer keeps them from it' is wide enough to hold every obstacle named. This article attributes each reading and settles none.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, ব্যাখ্যাগুলো একটি আরেকটিকে বাতিল করে না। তাবারী নিজের ব্যাখ্যা দিয়ে বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। কুরতুবী তিনটি ব্যাখ্যা আনেন, কোনোটিকে প্রাধান্য দেন না, শেষ করেন 'আল্লাহই ভালো জানেন' বলে। বাগাভী একের পর এক আনেন ইবন আব্বাস (রাঃ), 'কেউ কেউ' আর কুতাইবীর কথা, কোনো রায় দেন না। মুয়াসসারের 'কোনো বাধা তাদের আটকায় না' কথাটা এত বিস্তৃত যে উল্লেখিত সব বাধাই তার ভেতরে এঁটে যায়। এ লেখাও প্রতিটি ব্যাখ্যা তার বক্তার নামে রাখে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cluster Seen at the Eclipse",
          "bn": "গ্রহণের নামাযে দেখা থোকা"
        },
        "p": [
          {
            "en": "No sound hadith in the files explains these four words in particular; the narrations attached to them are the unsourced ones mentioned above. Ibn Kathir, in the abridged English of his commentary on this passage, brings reports about the fruit of the Garden in general. One is in Sahih al-Bukhari (Bukhari 1052) from 'Abdullah ibn 'Abbas (RA): during the eclipse prayer the people saw the Prophet ﷺ reach for something and then step back, and asked him about it.",
            "bn": "এই চারটি শব্দকে আলাদা করে ব্যাখ্যা করে এমন কোনো সহীহ হাদীস সংগৃহীত তাফসীরগুলোতে নেই। এগুলোর সঙ্গে যে বর্ণনা জোড়া হয়েছে, তা উপরে বলা সূত্রহীন বর্ণনাটি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের আলোচনায় জান্নাতের ফল নিয়ে সাধারণ কিছু বর্ণনা আনে। তার একটি সহীহ বুখারীতে আছে (বুখারী ১০৫২), আবদুল্লাহ ইবন আব্বাস (রাঃ)-এর সূত্রে। সূর্যগ্রহণের নামাযে লোকেরা দেখল, নবী ﷺ কিছু একটা ধরতে হাত বাড়ালেন, তারপর পিছিয়ে এলেন। তারা এ নিয়ে তাঁকে জিজ্ঞেস করল।"
          },
          {
            "en": "Part of his reply, in the quranx English, reads: \"I saw Paradise and stretched my hands towards a bunch (of its fruits) and had I taken it, you would have eaten from it as long as the world remains.\" Al-Bukhari's narration is not commentary on this verse, and Ibn Kathir does not present it as such. It speaks of the Garden's fruit in general. Read beside la maqtu'atin, though, it gives a measure: a single cluster that the world's whole remaining life would not have used up.",
            "bn": "তাঁর উত্তরের একাংশ এরকম: \"আমি জান্নাত দেখলাম, তারপর একটি থোকা ধরতে হাত বাড়ালাম। আমি যদি তা পেতাম, তবে দুনিয়া যতদিন টিকে থাকত, তোমরা ততদিন তা থেকে খেতে।\" (আমাদের অনুবাদ) বুখারীর এ বর্ণনা এ আয়াতের তাফসীর নয়, ইবন কাসীরও তাকে সেভাবে পেশ করেন না। এটি জান্নাতের ফলের সাধারণ কথা। তবু লা মাকতূআহর পাশে রাখলে একটা মাপ পাওয়া যায়: একটিমাত্র থোকা, দুনিয়ার বাকি গোটা আয়ুও যা শেষ করতে পারত না।"
          },
          {
            "en": "Ibn Kathir also calls the fruits many in kind, such as no eye has seen, no ear has heard of and no heart has imagined. That wording belongs to a narration al-Bukhari records (Bukhari 3244) about what is prepared in the Garden as a whole, not about its fruit in particular. He then cites 2:25, where the people of the Garden, given fruit, say this is what we were given before. His reading of it: the shape looks familiar, but the taste is different.",
            "bn": "ইবন কাসীর ফলগুলোকে বলেন নানা রকমের, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মন কল্পনাও করেনি। এ কথাগুলো বুখারীর একটি বর্ণনার (বুখারী ৩২৪৪), যা গোটা জান্নাতে কী প্রস্তুত রাখা হয়েছে তা নিয়ে, আলাদা করে ফল নিয়ে নয়। তারপর তিনি উদ্ধৃত করেন ২:২৫ আয়াত। সেখানে জান্নাতবাসীদের ফল দেওয়া হলে তারা বলে, এ তো আগেও আমাদের দেওয়া হয়েছিল। ইবন কাসীরের ব্যাখ্যা: দেখতে চেনা মনে হবে, কিন্তু স্বাদ আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision With Seasons and Gates",
          "bn": "মৌসুম আর ফটকে বাঁধা রিযিক"
        },
        "p": [
          {
            "en": "Notice how every commentator explained the Garden's fruit: by pointing at ours. Summer fruit gone in winter, a tree too tall, a thorny branch, an orchard wall, a keeper at the gate, a price. In doing so they also described this world's provision. Here fruit comes in its season, after waiting, behind a fence, for a price. None of that is blameworthy. It is simply the shape of a world in which nothing is kept for ever.",
            "bn": "খেয়াল করুন, প্রত্যেক তাফসীরকার জান্নাতের ফল বোঝাতে আঙুল তুলেছেন আমাদের ফলের দিকে। শীতে হারিয়ে যাওয়া গ্রীষ্মের ফল, অনেক উঁচু গাছ, কাঁটাওয়ালা ডাল, বাগানের দেয়াল, ফটকে পাহারাদার, আর দাম। এভাবে তাঁরা দুনিয়ার রিযিকেরও একটা ছবি এঁকে ফেলেছেন। এখানে ফল আসে তার মৌসুমে, অপেক্ষার পরে, বেড়ার ওপারে, দামের বিনিময়ে। এর কোনোটাই দোষের নয়। যে দুনিয়ায় কিছুই চিরকাল থাকে না, তার চেহারাই এমন।"
          },
          {
            "en": "Seen that way, each limit becomes a small reminder. The fruit that leaves with its season is a reason to thank Allah while it is here, not to grieve when it goes. The price paid at the market is a reason to remember those who cannot pay it, and to share what we can. The verse itself is a promise about the Garden; it is not a ruling on how anyone today prices, guards or sells what is lawfully theirs.",
            "bn": "এভাবে দেখলে প্রতিটি সীমাই হয়ে ওঠে ছোট্ট এক স্মরণ। যে ফল মৌসুমের সঙ্গে চলে যায়, তা যতদিন আছে ততদিন আল্লাহর শুকরিয়ার কারণ। চলে গেলে আফসোসের কারণ নয়। বাজারে যে দাম দিতে হয়, তা মনে করিয়ে দেয় তাদের কথা, যারা সে দাম দিতে পারে না। যতটা পারি, তাদের সঙ্গে ভাগ করে নিই। আয়াতটি নিজে জান্নাতের এক প্রতিশ্রুতি। কেউ নিজের হালাল জিনিসের দাম কীভাবে ঠিক করবে, কীভাবে পাহারা দেবে বা বিক্রি করবে, সে নিয়ে এটি কোনো বিধান নয়।"
          },
          {
            "en": "The list in which this verse stands answers a question asked about the people of the right, and it is offered while deeds can still be done. The fruit it promises is not cut off and not withheld. What can be cut off is the time we have to work for it. So the verse turns the reader's longing in a useful direction: eat today's fruit with gratitude, and spend today on what leads to a garden that never closes.",
            "bn": "এ আয়াত যে তালিকার অংশ, তা ডান দিকের দল সম্পর্কে করা এক প্রশ্নের উত্তর। আর সে উত্তর শোনানো হচ্ছে এমন সময়ে, যখন আমল করার সুযোগ এখনো আছে। যে ফলের প্রতিশ্রুতি দেওয়া হলো, তা ফুরায় না, তা থেকে কাউকে আটকানোও হয় না। ফুরিয়ে যেতে পারে শুধু আমাদের সময়, যে সময়ে তার জন্য আমল করা যায়। তাই আয়াতটি পাঠকের আকাঙ্ক্ষাকে কাজের দিকে ফিরিয়ে দেয়। আজকের ফল খান শুকরিয়ার সঙ্গে, আর আজকের দিনটা খরচ করুন সেই বাগানের পথে, যার দরজা কখনো বন্ধ হয় না।"
          }
        ]
      }
    ]
  },
  "56:35": {
    "sections": [
      {
        "h": {
          "en": "A Pronoun Without a Name",
          "bn": "নামহীন এক সর্বনাম"
        },
        "p": [
          {
            "en": "Inna ansha'nahunna insha'a: indeed, We have produced them, a producing. The Arabic has three words, and the third is the verbal noun of the second, so the verb is followed by its own noun. The verse sits inside al-Waqi'ah's account of the companions of the right. Before it come extended shade, poured water and abundant fruit that is neither cut off nor forbidden, and then, at 56:34, furush marfu'a, raised furnishings. After it, 56:36 to 56:38 carry the same \"them\" forward, describing them further and saying whom they are for.",
            "bn": "ইন্না আনশা'নাহুন্না ইনশা'আ: নিশ্চয়ই আমি তাদের সৃষ্টি করেছি, এক বিশেষ সৃষ্টি। আরবিতে শব্দ মাত্র তিনটি। তৃতীয় শব্দটি দ্বিতীয়টিরই ক্রিয়াবাচক বিশেষ্য, অর্থাৎ ক্রিয়ার পরে বসেছে তার নিজেরই মূল শব্দ। আয়াতটি সূরা ওয়াকিয়ার সেই অংশে, যেখানে ডান দিকের লোকদের কথা চলছে। এর আগে এসেছে বিস্তৃত ছায়া, বয়ে চলা পানি, আর এমন প্রচুর ফল যা ফুরায় না, নিষিদ্ধও হয় না। তারপর ৫৬:৩৪ আয়াতে ফুরুশ মারফূ'আ, উঁচু বিছানা। এর পরে ৫৬:৩৬ থেকে ৫৬:৩৮ আয়াত একই \"তাদের\" কথা টেনে নিয়ে যায়, তাদের আরও বর্ণনা দেয় এবং জানায় তারা কাদের জন্য।"
          },
          {
            "en": "The pronoun is the puzzle. The suffix -hunna is feminine plural, \"them\" for a group of women, yet no group of women has been named in the verses just before. Who are they? The commentators consulted for this verse give more than one answer, and they also differ over where the pronoun finds what it points back to. This article sets out each answer with the names that carry it. It does not pick one, because the sources consulted here do not agree on one, and the verse itself leaves its \"them\" unnamed.",
            "bn": "ধাঁধাটা সর্বনামে। হুন্না প্রত্যয়টি স্ত্রীলিঙ্গ বহুবচন, অর্থাৎ একদল নারীকে বোঝাতে \"তাদের\"। অথচ ঠিক আগের আয়াতগুলোতে কোনো নারীদলের নাম আসেনি। তাহলে এরা কারা? এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো একাধিক উত্তর দেয়। সর্বনামটি পেছনের কোন শব্দের দিকে ফিরছে, তা নিয়েও তাদের মত আলাদা। এ লেখায় প্রতিটি উত্তর তার প্রবক্তাদের নামসহ তুলে ধরা হবে। কোনো একটিকে বেছে নেওয়া হবে না। কারণ সংগৃহীত উৎসগুলো এক উত্তরে একমত নয়, আর আয়াত নিজেও তার \"তাদের\" নাম বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Glossing the Verb Insha'",
          "bn": "ইনশা ক্রিয়ার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse as: We created them a creation and brought them into being. He reports from Qatada the plain wording, We created them a creation, and adds that the people of interpretation said the same. Al-Qurtubi pairs two verbs: We created them a creation and originated them an origination, using ibda', the word for bringing something about without a prior model. Ma'arif al-Qur'an begins more simply, saying only that insha' means to create. The abridged English Ibn Kathir renders the phrase as a special creation.",
            "bn": "তাবারী আয়াতের অর্থ করেন এভাবে: আমি তাদের সৃষ্টি করেছি এবং অস্তিত্বে এনেছি। কাতাদা থেকে তিনি সরল কথাটি বর্ণনা করেন: আমি তাদের সৃষ্টি করেছি। সঙ্গে জানান, ব্যাখ্যাকারেরা এ কথাই বলেছেন। কুরতুবী পাশাপাশি দুটি ক্রিয়া আনেন: আমি তাদের সৃষ্টি করেছি এবং নতুনভাবে উদ্ভাবন করেছি। এখানে তিনি ইবদা শব্দ ব্যবহার করেন, যার মানে আগের কোনো নমুনা ছাড়াই কিছু বানানো। মাআরিফুল কুরআন শুরু করে আরও সহজে, শুধু বলে যে ইনশা মানে সৃষ্টি করা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শব্দগুচ্ছটির অনুবাদ করেছে এক বিশেষ সৃষ্টি।"
          },
          {
            "en": "Al-Baghawi calls it khalqan jadidan, a new creation. Al-Muyassar and as-Sa'di use almost the same sentence: Allah produced the women of the people of Paradise in a coming-into-being other than the one they had in this world, a complete one that does not admit of perishing. Al-Muyassar's note is grouped over 56:35 to 56:38, so its wording covers the following verses too. None of the commentators consulted here stops to explain why the verbal noun is added after the verb, so this article offers no reason on their behalf.",
            "bn": "বাগাভী একে বলেন খালকান জাদীদান, নতুন সৃষ্টি। মুয়াসসার আর সা'দী প্রায় একই বাক্য ব্যবহার করেন। তাঁদের ভাষায়, আল্লাহ জান্নাতবাসীদের নারীদের এমনভাবে গড়েছেন যা দুনিয়ায় তাদের প্রথম গড়ন থেকে ভিন্ন। সে গড়ন পূর্ণাঙ্গ, তাতে বিনাশের কোনো সুযোগ নেই। মুয়াসসারের টীকাটি ৫৬:৩৫ থেকে ৫৬:৩৮ আয়াত একসঙ্গে ধরে লেখা, তাই এর কথা পরের আয়াতগুলোকেও ছুঁয়ে যায়। ক্রিয়ার পরে তার মূল শব্দটি কেন আবার এল, সংগৃহীত কোনো তাফসীর তা ব্যাখ্যা করেনি। তাই এ লেখাও তাঁদের হয়ে কোনো কারণ দাঁড় করাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Pronoun Looks Back",
          "bn": "সর্বনাম ফেরে কোন দিকে"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both report two grammarians. Al-Akhfash said the pronoun stands for women who had not been mentioned before it. Abu 'Ubayda said they had been mentioned, in wa hurun 'in, ka-amthal al-lu'lu' al-maknun, the wide-eyed companions likened to hidden pearls at 56:22 and 56:23. Ibn Kathir then gives his own account: the pronoun runs to something unnamed, but the context, the mention of furush, points to the women who rest upon them, so naming them was unnecessary. He compares 38:31 and 38:32, where the sun is understood though never named.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই দুই ব্যাকরণবিদের মত উদ্ধৃত করেন। আখফাশ বলেছেন, সর্বনামটি এমন নারীদের বোঝায় যাদের কথা আগে আসেনি। আবু উবায়দা বলেছেন, তাদের কথা আগেই এসেছে: ওয়া হূরুন ঈন, কা-আমসালিল লু'লুইল মাকনূন। অর্থাৎ ৫৬:২২ ও ৫৬:২৩ আয়াতে বর্ণিত ডাগর চোখের সঙ্গিনীরা, যাদের তুলনা লুকানো মুক্তার সঙ্গে। এরপর ইবন কাসীর নিজের ব্যাখ্যা দেন। সর্বনামটি এমন কিছুর দিকে ফিরেছে যার নাম আসেনি। তবে প্রসঙ্গ, অর্থাৎ ফুরুশের উল্লেখ, সেই নারীদের দিকেই ইঙ্গিত করে যারা তাতে থাকবে। তাই নাম বলার দরকার পড়েনি। তুলনা হিসেবে তিনি আনেন ৩৮:৩১ ও ৩৮:৩২ আয়াত, যেখানে সূর্যের নাম না এলেও সূর্যই বোঝানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi goes a step further. The Arabs, he notes, call a woman firash, libas and izar, and Allah says hunna libasun lakum, they are a garment for you, at 2:187. On this reading the furush of 56:34 may themselves be a figure for women. He gives two reasons the pronoun can stand without an earlier noun: the women are already included among the companions of the right, and furush is a figure for them. Ma'arif al-Qur'an likewise says that if firash means the women of Paradise, the antecedent is obvious.",
            "bn": "কুরতুবী আরেক ধাপ এগিয়ে যান। তিনি জানান, আরবরা নারীকে ফিরাশ, লিবাস ও ইযার বলে ডাকে। আল্লাহও ২:১৮৭ আয়াতে বলেছেন, হুন্না লিবাসুল লাকুম: তারা তোমাদের পোশাক। এ পাঠে ৫৬:৩৪ আয়াতের ফুরুশ শব্দটি নিজেই নারীদের রূপক হতে পারে। আগের কোনো বিশেষ্য ছাড়াই সর্বনাম কেন বসতে পারে, তার দুটি কারণ তিনি দেখান। প্রথমত, নারীরা আগেই ডান দিকের লোকদের মধ্যে শামিল। দ্বিতীয়ত, ফুরুশ তাদেরই রূপক। মাআরিফুল কুরআনও বলে, ফিরাশ বলতে যদি জান্নাতের নারীদের বোঝানো হয়, তাহলে সর্বনামের উদ্দিষ্ট শব্দটি স্পষ্ট।"
          },
          {
            "en": "The two readings of furush differ in a small but real way. In the abridged English Ibn Kathir, the furush of 56:34 are couches, high, soft and comfortable, and the women are those upon them, implied by them. In al-Qurtubi's figure, the furush may be the women. Ma'arif al-Qur'an keeps both doors open: the women were mentioned at a distance, in 56:22 and 56:23, and even if firash means beds, the talk of couches and comforts gives the pronoun its setting. Which way 56:34 is read belongs to that verse; here it only frames the question.",
            "bn": "ফুরুশের এ দুই পাঠে পার্থক্য ছোট, কিন্তু সত্যিকারের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৫৬:৩৪ আয়াতের ফুরুশ হলো উঁচু, নরম ও আরামদায়ক বিছানা। নারীরা সেখানে বিছানার উপরের মানুষ, বিছানার উল্লেখ থেকেই যাদের বোঝা যায়। কুরতুবীর রূপকে ফুরুশ নিজেই নারী হতে পারে। মাআরিফুল কুরআন দুই পথই খোলা রাখে। নারীদের কথা এসেছে কিছুটা আগে, ৫৬:২২ ও ৫৬:২৩ আয়াতে। আর ফিরাশ মানে বিছানা হলেও বিছানা ও আরাম-আয়েশের কথা সর্বনামকে তার প্রেক্ষাপট দিয়ে দেয়। ৫৬:৩৪ কীভাবে পড়া হবে, সে আলোচনা সেই আয়াতের। এখানে তা শুধু প্রশ্নটির পটভূমি।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Without Being Born",
          "bn": "জন্ম ছাড়াই যাদের গড়া"
        },
        "p": [
          {
            "en": "The first answer reads \"them\" as al-hur al-'in. Al-Qurtubi states it directly: on this reading they are the hur 'in, meaning We created them without birth. Abu 'Ubayda's antecedent points the same way, back to the hur of 56:22. Ma'arif al-Qur'an includes this sense too: the houris are created without being born biologically. On this reading insha' is a making with no earlier life behind it, since those described were never born into this world. The two words of 56:22 and the readings of them are taken up in that verse's own article.",
            "bn": "প্রথম উত্তরে \"তাদের\" মানে আল-হূরুল ঈন। কুরতুবী তা সরাসরি বলেন: এ পাঠে তারা হূর ঈন, অর্থাৎ আমি তাদের জন্ম ছাড়াই সৃষ্টি করেছি। আবু উবায়দার দেখানো উদ্দিষ্ট শব্দও একই দিকে যায়, ৫৬:২২ আয়াতের হূরের দিকে। মাআরিফুল কুরআনেও এ অর্থ আছে: হূরদের সৃষ্টি জৈবিক জন্ম ছাড়াই। এ পাঠে ইনশা এমন এক সৃষ্টি, যার পেছনে আগের কোনো জীবন নেই। কারণ যাদের কথা বলা হচ্ছে, তারা কখনো এ দুনিয়ায় জন্ম নেয়নি। ৫৬:২২ আয়াতের দুটি শব্দ ও তার বিভিন্ন পাঠ নিয়ে আলোচনা আছে সেই আয়াতের নিজস্ব লেখায়।"
          },
          {
            "en": "Both translations on this site fill the gap with a bracket, and brackets belong to the translator, not to the Arabic. The Bengali reads \"that is, those hur\", which takes the side of this first answer. The English reads \"the women of Paradise\", a wider phrase that Ma'arif al-Qur'an also uses as its umbrella term, yet it still supplies a referent the verse itself leaves unspoken. The English \"[new] creation\" is a bracket as well, close to al-Baghawi's khalqan jadidan. A reader should know the brackets choose where the verse does not.",
            "bn": "এ সাইটের দুই অনুবাদই ফাঁকটা বন্ধনী দিয়ে পূরণ করেছে। বন্ধনীর কথা অনুবাদকের, আরবি পাঠের নয়। বাংলায় লেখা আছে \"অর্থাৎ ঐ হুরদেরকে\"। এটি প্রথম উত্তরের পক্ষ নেয়। ইংরেজিতে আছে \"জান্নাতের নারীরা\"। কথাটা আরও প্রশস্ত, মাআরিফুল কুরআনও সব অর্থ মিলিয়ে এ শব্দই ব্যবহার করে। তবু আয়াত যাদের নাম মুখে আনেনি, এ বন্ধনী তাদের একটা পরিচয় জুড়ে দেয়। ইংরেজির \"[নতুন] সৃষ্টি\" কথাটিও বন্ধনী, যা বাগাভীর খালকান জাদীদানের কাছাকাছি। পাঠকের জানা দরকার, আয়াত যেখানে বেছে নেয়নি, বন্ধনী সেখানে বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Back From Old Age",
          "bn": "বার্ধক্য থেকে ফিরিয়ে আনা"
        },
        "p": [
          {
            "en": "The second answer reads \"them\" as the believing women of this world. Al-Qurtubi gives it under another \"it is said\": the women of the children of Adam, created a new creation, and that new creation is a return; We brought them back to the state of youth and complete beauty. He adds that the old woman and the young girl are made in a single making. Al-Baghawi reports Ibn 'Abbas: these are the human women, the old and grey, whom Allah creates after decrepitude in another creation.",
            "bn": "দ্বিতীয় উত্তরে \"তাদের\" মানে এ দুনিয়ার ঈমানদার নারীরা। কুরতুবী এটিও আনেন \"বলা হয়েছে\" দিয়ে। তাঁর ভাষায়, এরা আদম সন্তানদের নারী। তাদের নতুন করে সৃষ্টি করা হবে, আর সে নতুন সৃষ্টি আসলে ফিরিয়ে আনা। আল্লাহ তাদের ফিরিয়ে দেবেন যৌবন আর পূর্ণ সৌন্দর্যের অবস্থায়। তিনি আরও বলেন, বৃদ্ধা আর কিশোরী, দুজনকেই গড়া হবে একই রকম করে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: এরা মানুষের ঘরের নারী, বয়সের ভারে নুয়ে পড়া, চুল পাকা। জরাগ্রস্ত হওয়ার পর আল্লাহ তাদের আরেক সৃষ্টিতে গড়বেন।"
          },
          {
            "en": "Ibn Kathir's own gloss follows the same line. After reporting al-Akhfash and Abu 'Ubayda, he explains inna ansha'nahunna as: We brought them back in the final coming-into-being, after they had been old women with tired, watering eyes. The abridged English puts it as: in the other life, after they became old in this life, they were brought back. Al-Muyassar and as-Sa'di speak of a coming-into-being other than the one these women had in this world, so their wording also assumes an earlier life here. What 56:36 and 56:37 then add belongs to those verses.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যাও এ পথেই চলে। আখফাশ ও আবু উবায়দার মত উল্লেখ করার পর তিনি ইন্না আনশা'নাহুন্নার অর্থ করেন এভাবে: দুনিয়ায় তারা ছিল বৃদ্ধা, চোখ ক্লান্ত আর পানি-ঝরা, তারপর পরকালের সৃষ্টিতে আমি তাদের ফিরিয়ে এনেছি। সংক্ষিপ্ত ইংরেজি সংস্করণের ভাষায়: এ জীবনে বুড়ো হয়ে যাওয়ার পর পরকালে তাদের ফিরিয়ে আনা হয়েছে। মুয়াসসার ও সা'দী বলেন এমন এক গড়নের কথা, যা দুনিয়ায় এই নারীদের গড়ন থেকে আলাদা। তাই তাঁদের কথাও ধরে নেয়, দুনিয়ায় এই নারীদের আগের একটা জীবন ছিল। ৫৬:৩৬ ও ৫৬:৩৭ আয়াত এরপর যা যোগ করে, তা সেই আয়াতগুলোর আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Leans Which Way",
          "bn": "কে কোন দিকে ঝোঁকেন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an does not choose between the two; it holds them together. Its paraphrase reads: Allah has created the women of Paradise in a special way, the houris created without being born, and the women of this world who enter Paradise reshaped, so that those who were old or unlovely here are made young, beautiful and graceful. That is a ranking of sorts, the ranking of one source, which takes both answers as true at once. Al-Qurtubi, by contrast, lists the two answers one after the other, each opened with \"it is said\", and does not weigh them.",
            "bn": "মাআরিফুল কুরআন দুটির মধ্যে একটিকে বেছে নেয় না, বরং দুটিকে একসঙ্গে রাখে। তার ব্যাখ্যা অনুযায়ী আল্লাহ জান্নাতের নারীদের গড়েছেন বিশেষভাবে। হূরদের সৃষ্টি জন্ম ছাড়াই। আর দুনিয়ার যে নারীরা জান্নাতে যাবেন, তাদের নতুন করে গড়া হবে। এখানে যারা বৃদ্ধা ছিলেন বা যাদের রূপ ছিল না, তারা সেখানে হবেন তরুণী, সুন্দরী ও লাবণ্যময়ী। এটাও এক রকম বিচার, তবে একটি উৎসের বিচার, যা দুই উত্তরকেই একসঙ্গে সত্য ধরে। অন্যদিকে কুরতুবী দুই উত্তর পরপর সাজান, প্রত্যেকটি \"বলা হয়েছে\" দিয়ে শুরু করেন, আর কোনোটিকে প্রাধান্য দেন না।"
          },
          {
            "en": "Ibn Kathir, as seen above, glosses the verse with the restoration of women who grew old, while still reporting Abu 'Ubayda's pointer back to the hur. At-Tabari, in the text consulted here, records both grammarians and the plain gloss, and does not set one answer above the other in words. So the disagreement stands as the sources leave it. On one reading the verse speaks of beings made for the Garden; on the other it speaks of women who lived, aged and believed in this world. Neither reading is weakened by the other's existence.",
            "bn": "ইবন কাসীর, ওপরে যেমন দেখা গেল, আয়াতের ব্যাখ্যা করেন বৃদ্ধ হয়ে যাওয়া নারীদের ফিরিয়ে আনার অর্থে। তবে হূরের দিকে আবু উবায়দার ইঙ্গিতটিও তিনি উদ্ধৃত করেন। এখানে সংগৃহীত লেখায় তাবারী দুই ব্যাকরণবিদের মত আর সরল ব্যাখ্যাটি লিখে রাখেন। কোনো উত্তরকে অন্যটির ওপরে তিনি স্পষ্ট কথায় স্থান দেন না। তাই মতভেদটি উৎসগুলো যেভাবে রেখেছে, সেভাবেই থাকছে। এক পাঠে আয়াত বলছে জান্নাতের জন্য গড়া সৃষ্টির কথা। অন্য পাঠে বলছে এমন নারীদের কথা, যারা এ দুনিয়ায় বেঁচেছেন, বুড়ো হয়েছেন, ঈমান এনেছেন। একটি পাঠ আছে বলে অন্যটি দুর্বল হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations and Their Weight",
          "bn": "বর্ণনা ও তার ওজন"
        },
        "p": [
          {
            "en": "The narration most cited for the second answer comes from Anas, and the commentators trace it to at-Tirmidhi. It is in his Jami' as number 3296, on the page consulted for this article. At-Tirmidhi himself calls it gharib, says it is known as the Prophet's word only through Musa ibn 'Ubayda, and states that Musa ibn 'Ubayda and Yazid ibn Aban ar-Raqashi are weakened in hadith. Ibn Kathir reports the same verdict. Since the collector himself weakens it, this article names it for its grading and does not build on its wording.",
            "bn": "দ্বিতীয় উত্তরের পক্ষে সবচেয়ে বেশি উদ্ধৃত বর্ণনাটি আনাস (রাঃ) থেকে, আর তাফসীরকারেরা একে তিরমিযীর বরাতে আনেন। এ লেখার জন্য যে পাতা সংগ্রহ করা হয়েছে, তাতে বর্ণনাটি তাঁর জামি গ্রন্থে ৩২৯৬ নম্বরে আছে। তিরমিযী নিজেই একে গরীব বলেছেন। তিনি জানান, নবী ﷺ-এর কথা হিসেবে এটি শুধু মূসা ইবন উবায়দার সূত্রেই জানা যায়। তিনি আরও বলেন, মূসা ইবন উবায়দা ও ইয়াযীদ ইবন আবান রাকাশী হাদিসে দুর্বল বলে গণ্য। ইবন কাসীরও একই রায় উদ্ধৃত করেন। সংকলক নিজেই যেহেতু একে দুর্বল বলেছেন, এ লেখা শুধু এর মান জানিয়ে নামটুকু উল্লেখ করছে, এর ভাষার ওপর কিছু দাঁড় করাচ্ছে না।"
          },
          {
            "en": "Another report, about an old woman, reaches al-Baghawi and Ibn Kathir through at-Tirmidhi. It is in his ash-Shama'il as number 239, in these words: al-Hasan al-Basri said, \"An old woman came to the Prophet and said: 'O Messenger of Allah, beseech Allah to let me enter the Garden!' He replied: 'O Mother of So-and-so, no old woman will enter the Garden!' She turned away weeping, so he said: 'Tell her that she will not enter it as an old woman, for Allah says: We have created them a new creation, and made them virgins, loving, equal in age.'\"",
            "bn": "দ্বিতীয় বর্ণনাটি এক বৃদ্ধার ঘটনা, যা বাগাভী ও ইবন কাসীর তিরমিযীর সূত্রে আনেন। তাঁর শামায়েল গ্রন্থে এটি ২৩৯ নম্বরে আছে, এই ভাষায়: হাসান বসরী বলেন, এক বৃদ্ধা নবী ﷺ-এর কাছে এসে বললেন, \"হে আল্লাহর রাসূল, আল্লাহর কাছে দোয়া করুন, তিনি যেন আমাকে জান্নাতে প্রবেশ করান।\" তিনি বললেন, \"হে অমুকের মা, কোনো বৃদ্ধা জান্নাতে প্রবেশ করবে না।\" বৃদ্ধা কাঁদতে কাঁদতে ফিরে চললেন। তখন তিনি বললেন, \"তাঁকে জানিয়ে দাও, তিনি বৃদ্ধা অবস্থায় সেখানে প্রবেশ করবেন না। কেননা আল্লাহ বলেন: আমি তাদের সৃষ্টি করেছি নতুন সৃষ্টিতে, আর তাদের করেছি কুমারী, প্রেমময়ী, সমবয়সী।\""
          },
          {
            "en": "The page shows no grading from at-Tirmidhi, and the chain ends with al-Hasan al-Basri, who does not say which Companion told him; al-Baghawi and Ibn Kathir carry it by the same route. It is given here as the collection gives it, and no stronger. Other reports could not be confirmed on a consulted page: Umm Salama's questions, which Ibn Kathir takes from at-Tabarani and al-Qurtubi gives without a chain; the report of Salama ibn Yazid in at-Tabari and Ibn Kathir; and al-Bayhaqi's report from 'A'isha cited by Ma'arif al-Qur'an. They are named, not quoted.",
            "bn": "পাতায় তিরমিযীর কোনো মান-নির্ণয় দেখা যায় না। আর সনদ থেমে গেছে হাসান বসরীতে, কোন সাহাবী তাঁকে বলেছেন তা তিনি জানাননি। বাগাভী ও ইবন কাসীরও একই পথে বর্ণনাটি এনেছেন। তাই সংকলনে যেভাবে আছে, এখানে ঠিক সেভাবেই দেওয়া হলো, তার চেয়ে মজবুত করে নয়। আরও কিছু বর্ণনা সংগৃহীত কোনো পাতায় যাচাই করা যায়নি। যেমন উম্মে সালামা (রাঃ)-এর প্রশ্নগুলো, যা ইবন কাসীর তাবারানী থেকে নিয়েছেন আর কুরতুবী সনদ ছাড়া এনেছেন। তাবারী ও ইবন কাসীরে সালামা ইবন ইয়াযীদের বর্ণনা। আর মাআরিফুল কুরআনে উদ্ধৃত আয়েশা (রাঃ) থেকে বায়হাকীর বর্ণনা। এগুলোর শুধু নাম বলা হলো, উদ্ধৃতি দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Age Cannot Keep",
          "bn": "বয়স যা আটকে রাখতে পারে না"
        },
        "p": [
          {
            "en": "Whichever answer a reader holds, the verb is Allah's, and the making it names is, in the words of al-Muyassar and as-Sa'di, complete and not open to perishing. That is the plain gift of the verse for anyone who has watched a mother or grandmother grow frail. Decline is real here; it is not final there. The verse says this in three words and moves on, and the commentators consulted for it speak of these women with the same brevity. A reader does well to keep that restraint, and to speak of them with dignity.",
            "bn": "পাঠক যে উত্তরই গ্রহণ করুন, সৃষ্টির কাজটা আল্লাহর। আর সে সৃষ্টি, মুয়াসসার ও সা'দীর ভাষায়, পূর্ণাঙ্গ, তাতে বিনাশ নেই। যিনি নিজের মা বা নানিকে দিনে দিনে দুর্বল হতে দেখেছেন, তাঁর জন্য আয়াতের সোজা উপহার এটাই। এখানে ক্ষয় সত্য, কিন্তু সেখানে তা শেষ কথা নয়। আয়াত কথাটি বলে মাত্র তিনটি শব্দে, তারপর এগিয়ে যায়। সংগৃহীত তাফসীরগুলোও এই নারীদের কথা বলে একই রকম সংযমে। পাঠকের জন্যও ভালো হলো এই সংযম ধরে রাখা, আর তাঁদের কথা মর্যাদার সঙ্গে বলা।"
          },
          {
            "en": "There is also a duty in it. If old age is not the last word in the Garden, it should not be treated as the last word here either. The old among us are not finished people, and the fear that age disqualifies a person, the fear the old woman of the Shama'il voiced through her tears, deserves a gentle answer. The next verses, 56:36 to 56:38, go on to say more about these women and whom they are for: the companions of the right. Being among them is the work of this life, while there is time.",
            "bn": "এর মধ্যে একটা দায়িত্বও আছে। জান্নাতে বার্ধক্য যদি শেষ কথা না হয়, এখানেও তাকে শেষ কথা ভাবা উচিত নয়। আমাদের মাঝের বয়স্ক মানুষেরা ফুরিয়ে যাওয়া মানুষ নন। বয়স হলে বুঝি সব শেষ, এই ভয় শামায়েলের সেই বৃদ্ধা কাঁদতে কাঁদতে প্রকাশ করেছিলেন। এমন ভয়ের জবাব হওয়া উচিত কোমল। পরের আয়াতগুলো, ৫৬:৩৬ থেকে ৫৬:৩৮, এই নারীদের সম্পর্কে আরও বলে, আর জানায় তারা কাদের জন্য: ডান দিকের লোকদের জন্য। তাদের দলে শামিল হওয়ার কাজ এ জীবনেই, যতক্ষণ সময় আছে।"
          }
        ]
      }
    ]
  },
  "56:37": {
    "sections": [
      {
        "h": {
          "en": "Two Words to Finish a Portrait",
          "bn": "দুই শব্দে ছবিটা পূর্ণ"
        },
        "p": [
          {
            "en": "'Uruban atraba: devoted, of equal age. The verse is two words, both descriptions, and both continue a sentence already under way. At 56:35 Allah says He produced \"them\" in a new making, and at 56:36 that He made them abkar, virgins. Here two more descriptions are added, and 56:38 then says for whom: li-ashab al-yamin, for the companions of the right. Al-Muyassar, whose note is grouped over 56:35 to 56:38, reads the four verses as one sentence about the women of the people of Paradise: loving towards their husbands, of one age, created for the companions of the right.",
            "bn": "উরুবান আতরাবা: স্বামীর প্রতি অনুরক্তা, সমবয়সী। আয়াতটি মাত্র দুই শব্দের, দুটিই গুণবাচক, আর দুটিই আগে থেকে চলে আসা একটি বাক্যকে এগিয়ে নেয়। ৫৬:৩৫ আয়াতে আল্লাহ বলেন, তিনি \"তাদের\" গড়েছেন নতুন গড়নে। ৫৬:৩৬ আয়াতে বলেন, তাদের করেছেন আবকার, কুমারী। এখানে আরও দুটি গুণ যোগ হয়। তারপর ৫৬:৩৮ আয়াত জানায় কাদের জন্য: লি-আসহাবিল ইয়ামীন, ডান দিকের লোকদের জন্য। মুয়াসসারের ব্যাখ্যা ৫৬:৩৫ থেকে ৫৬:৩৮ পর্যন্ত একসঙ্গে। চারটি আয়াতকে সেটি পড়ে জান্নাতবাসীদের নারীদের নিয়ে একটি বাক্য হিসেবে: স্বামীর প্রতি ভালোবাসাময়, একই বয়সের, ডান দিকের লোকদের জন্য সৃষ্ট।"
          },
          {
            "en": "Who \"them\" are is the question of 56:35, and that verse's article sets out the answers with their names; this one does not repeat them. One sentence from as-Sa'di belongs here, because he says it while explaining these words: the generality of the description includes both al-hur al-'in and the women of this world, and being 'urub and atrab stays with them in every state. The English bracket \"[to their husbands]\" is the translator's addition, though it matches what nearly every gloss below supplies. What follows takes the two words in turn.",
            "bn": "\"তাদের\" বলতে কারা, সে প্রশ্ন ৫৬:৩৫ আয়াতের। সে আয়াতের লেখায় উত্তরগুলো নামসহ সাজানো আছে, এখানে আর তা দোহরানো হবে না। তবে সা'দীর একটি বাক্য এখানেই আসে, কারণ এই দুই শব্দের ব্যাখ্যা করতে গিয়েই তিনি কথাটা বলেন। তাঁর মতে এ বর্ণনার ব্যাপকতায় হূরুল ঈন আর দুনিয়ার নারী, দুই দলই পড়ে। আর উরুব ও আতরাব হওয়ার গুণ সব অবস্থায় তাদের সঙ্গে থাকে। এ সাইটের ইংরেজি অনুবাদে \"to their husbands\" কথাটি বন্ধনীতে আছে, অর্থাৎ সেটি অনুবাদকের সংযোজন। তবে নিচের প্রায় সব ব্যাখ্যাই ঠিক এ কথাটাই যোগ করে। এবার শব্দ দুটি একে একে দেখা যাক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Love Made Plain",
          "bn": "যে ভালোবাসা প্রকাশ পায়"
        },
        "p": [
          {
            "en": "'Urub is a plural. At-Tabari, al-Qurtubi and al-Baghawi all give its singular as 'arub, and at-Tabari compares the pattern to rusul from rasul. His own gloss gathers several qualities into one line: virgins who are ghanijat, of a playful charm, mutahabbibat ila azwajihinna, showing love to their husbands, and who are good in their companionship as wives, yuhsinna at-taba''ul. He adds that the people of interpretation said the same, and then lists them one by one, each with a chain.",
            "bn": "উরুব বহুবচন। তাবারী, কুরতুবী ও বাগাভী তিনজনই এর একবচন বলেন আরূব। তাবারী গঠনটি মিলিয়ে দেখান রাসূল থেকে রুসুলের সঙ্গে। তাঁর নিজের ব্যাখ্যা একটি লাইনে কয়েকটি গুণ জড়ো করে। তারা কুমারী, গানিজাত, অর্থাৎ মিষ্টি চপলতায় ভরা। তারা মুতাহাব্বিবাত ইলা আযওয়াজিহিন্না, স্বামীর কাছে নিজের ভালোবাসা প্রকাশ করে। আর তারা ইউহসিন্নাত তাবাউল, স্ত্রী হিসেবে সঙ্গ দেয় সুন্দরভাবে। তিনি আরও বলেন, ব্যাখ্যাকারেরা এ কথাই বলেছেন। তারপর একে একে তাঁদের নাম আনেন, প্রত্যেকের সনদসহ।"
          },
          {
            "en": "Al-Qurtubi offers a derivation. The word comes, he says, from a'raba, to make plain, so the 'arub is one who makes her love for her husband plain, through her manner, her charm and the beauty of her speech. He and at-Tabari both cite a line of the poet Labid as evidence that 'arub was an Arabic word for such a woman, and the line pairs it with ghayru fahisha, not coarse, not indecent. Tamim ibn Hadhlam, in at-Tabari, adds that the Arabs used to say of a woman who was a good companion to her husband: she is truly 'ariba.",
            "bn": "কুরতুবী শব্দের উৎসও দেখান। তাঁর মতে এটি এসেছে আ'রাবা থেকে, যার অর্থ স্পষ্ট করা। তাই আরূব সেই নারী, যে স্বামীর প্রতি ভালোবাসা স্পষ্ট করে তোলে আচরণে, মাধুর্যে আর সুন্দর কথায়। আরূব যে আরবি ভাষায় এমন নারীরই নাম ছিল, তার প্রমাণে কুরতুবী ও তাবারী দুজনেই কবি লাবীদের একটি পঙক্তি উদ্ধৃত করেন। সে পঙক্তিতে শব্দটির পাশে বসেছে গাইরু ফাহিশা: রুচিহীন নয়, অশালীন নয়। তাবারীর বর্ণনায় তামীম ইবন হাযলাম আরও জানান, যে নারী স্বামীর সুন্দর সঙ্গী, আরবরা তার সম্পর্কে বলত: সে সত্যিই আরিবা।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses From the First Generations",
          "bn": "প্রথম প্রজন্মের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ibn 'Abbas is reported by several routes, and they do not all use the same word. In at-Tabari, one route has him say 'awashiq, women deeply in love; another, al-mutahabbibat al-mutawaddidat, those who show love and warmth to their husbands; another, through 'Ikrima, al-malaqa, one gentle and endearing in her manner; and another, through Sa'id ibn Jubayr, that al-'arab is longing. In Ibn Kathir, Sa'id ibn Jubayr's route gives women who make themselves beloved to their husbands. The words differ, but each describes affection turned towards the husband.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে কয়েকটি সূত্রে বর্ণনা এসেছে, আর সব সূত্রে শব্দ এক নয়। তাবারীতে একটি সূত্রে তিনি বলেন আওয়াশিক, গভীর ভালোবাসায় ডুবে থাকা নারী। আরেক সূত্রে আল-মুতাহাব্বিবাত আল-মুতাওয়াদ্দিদাত, যারা স্বামীর প্রতি ভালোবাসা আর উষ্ণতা প্রকাশ করে। ইকরিমার সূত্রে আল-মালাকা, যার আচরণ কোমল ও আদুরে। আর সাঈদ ইবন জুবায়রের সূত্রে: আল-আরাব মানে আকুলতা। ইবন কাসীরে সাঈদ ইবন জুবায়রের সূত্রে আছে, তারা নিজেদের স্বামীর প্রিয় করে তোলে। শব্দগুলো আলাদা, কিন্তু প্রতিটিই স্বামীর দিকে ফেরানো মমতার কথা বলে।"
          },
          {
            "en": "The Successors widen the range. 'Ikrima, by more than one route, says ghanija, playful in charm. Abu Burayda, in at-Tabari, adds a note on dialect: shakila is the Meccan word for it and ghanija the Medinan. Tamim ibn Hadhlam says husn at-taba''ul, good companionship in marriage. Zayd ibn Aslam, through his son, says hasanat al-kalam, fine in speech, and al-Qurtubi reports the same from Zayd. Qatada says they love their husbands with an intense love. Al-Baghawi credits 'awashiq mutahabbibat to al-Hasan, Mujahid, Qatada and Sa'id ibn Jubayr.",
            "bn": "তাবিঈদের হাতে পরিসর আরও বাড়ে। ইকরিমা একাধিক সূত্রে বলেন গানিজা, মিষ্টি চপলতায় ভরা। তাবারীতে আবু বুরায়দা ভাষার একটি তথ্য যোগ করেন: মক্কার ভাষায় একে বলে শাকিলা, মদীনার ভাষায় গানিজা। তামীম ইবন হাযলাম বলেন হুসনুত তাবাউল, দাম্পত্যে সুন্দর সঙ্গ। যায়দ ইবন আসলাম তাঁর ছেলের সূত্রে বলেন হাসানাতুল কালাম, যাদের কথা সুন্দর। কুরতুবীও যায়দ থেকে একই কথা আনেন। কাতাদা বলেন, তারা স্বামীকে ভালোবাসে গভীর ভালোবাসায়। বাগাভী আওয়াশিক মুতাহাব্বিবাত অর্থটির কৃতিত্ব দেন হাসান, মুজাহিদ, কাতাদা ও সাঈদ ইবন জুবায়রকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Love Returned in Kind",
          "bn": "ভালোবাসার জবাব ভালোবাসা"
        },
        "p": [
          {
            "en": "One phrase in Ibn Kathir deserves attention. Through ad-Dahhak, Ibn 'Abbas says the 'urub are women devoted to their husbands, wa azwajuhunna lahunna 'ashiqun: and their husbands are devoted to them. Ibn Kathir then lists those who said the like: 'Abd Allah ibn Sarjis, Mujahid, 'Ikrima, Abu al-'Aliya, Yahya ibn Abi Kathir, 'Atiyya, al-Hasan, Qatada, ad-Dahhak and others. Ma'arif al-Qur'an, in English, keeps both sides as well: a woman who loves her husband passionately and is his beloved. The love the word names is a love that is answered.",
            "bn": "ইবন কাসীরের একটি বাক্য আলাদা করে খেয়াল করার মতো। দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) বলেন, উরুব হলো স্বামীর প্রতি অনুরক্ত নারী, ওয়া আযওয়াজুহুন্না লাহুন্না আশিকূন: আর তাদের স্বামীরাও তাদের প্রতি অনুরক্ত। এরপর ইবন কাসীর জানান, আরও অনেকে এমন বলেছেন: আব্দুল্লাহ ইবন সারজিস, মুজাহিদ, ইকরিমা, আবুল আলিয়া, ইয়াহইয়া ইবন আবী কাসীর, আতিয়্যা, হাসান, কাতাদা, দাহহাক প্রমুখ। মাআরিফুল কুরআনের ইংরেজি পাঠেও দুই দিকই আছে: যে নারী স্বামীকে গভীরভাবে ভালোবাসে, আর নিজেও স্বামীর প্রিয়। শব্দটি যে ভালোবাসার নাম, সে ভালোবাসার জবাবও আসে।"
          },
          {
            "en": "That shapes how the verse is heard. The qualities the glosses gather are speech, warmth, good companionship and longing, things that belong to a person and to a marriage. Labid's line, as both commentators cite it, ties the word to a woman who is not coarse. As-Sa'di says that when such a woman speaks, the listener wishes her words would not end, and that her refinement and bearing fill her husband's heart with joy and gladness. Read this way, 'urub honours the women it describes. It does not reduce them, and a reader should not either.",
            "bn": "এতে আয়াতটি শোনার ভঙ্গিও বদলে যায়। ব্যাখ্যাগুলো যে গুণগুলো জড়ো করে, সেগুলো হলো কথা, উষ্ণতা, সুন্দর সঙ্গ আর আকুলতা। এগুলো একজন মানুষের গুণ, একটি দাম্পত্যের গুণ। লাবীদের পঙক্তি, দুই তাফসীরকার যেভাবে উদ্ধৃত করেন, শব্দটিকে জুড়ে দেয় রুচিশীল নারীর সঙ্গে। সা'দী বলেন, এমন নারী কথা বললে শ্রোতা চায় তার কথা যেন শেষ না হয়। আর তার শিষ্টতা ও চালচলন স্বামীর মন ভরিয়ে দেয় আনন্দে। এভাবে পড়লে উরুব শব্দটি যাদের বর্ণনা দেয়, তাদের সম্মানিত করে। তাদের ছোট করে না, পাঠকেরও ছোট করা উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "'Urub or 'Urb",
          "bn": "উরুব না উরব"
        },
        "p": [
          {
            "en": "The word is read two ways. At-Tabari reports that some readers of Medina and Kufa read 'urub, with a damma on both the 'ayn and the ra', and some of Kufa and Basra read 'urb, with the ra' lightened, which he calls the dialect of Tamim and Bakr. He prefers the fuller form, because the word is the plural of 'arub, and a singular on the pattern fa'ul, fa'il or fa'al takes the plural fu'ul, masculine or feminine alike. He still allows the lightened form as permissible.",
            "bn": "শব্দটি দুইভাবে পড়া হয়। তাবারী জানান, মদীনা ও কূফার কিছু কারী পড়েন উরুব, আইন আর রা দুই অক্ষরেই পেশ দিয়ে। আর কূফা ও বসরার কিছু কারী পড়েন উরব, রা হালকা করে। এটিকে তিনি বলেন তামীম ও বকর গোত্রের ভাষা। তিনি পূর্ণ রূপটিকেই অগ্রাধিকার দেন। কারণ শব্দটি আরূবের বহুবচন, আর ফাঊল, ফাঈল বা ফাআল ওজনের একবচনের বহুবচন হয় ফুউল, পুংলিঙ্গ হোক বা স্ত্রীলিঙ্গ। তবু হালকা রূপটিকেও তিনি বৈধ বলে মেনে নেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi name the readers. In al-Qurtubi, Hamza and Abu Bakr from 'Asim read 'urb, the rest read 'urub, and both are permissible in the plural of fa'ul. Al-Baghawi's list adds a third name, Isma'il from Nafi', beside Hamza and Abu Bakr. The meaning does not move with the vowel; it is the same plural either way, and the glosses above apply to both. The difference is one of pronunciation, carried by named readers, and all three commentators who discuss it record both forms without faulting either.",
            "bn": "কুরতুবী ও বাগাভী কারীদের নামও বলেন। কুরতুবীর বর্ণনায় হামযা এবং আসিম থেকে আবু বকর পড়েন উরব, বাকিরা উরুব। তাঁর মতে ফাঊলের বহুবচনে দুটিই বৈধ। বাগাভী হামযা ও আবু বকরের পাশে তৃতীয় একটি নাম যোগ করেন: নাফি' থেকে ইসমাঈল। স্বরচিহ্ন বদলালেও অর্থ বদলায় না। দুই রূপেই একই বহুবচন, আর ওপরের ব্যাখ্যাগুলো দুটির বেলায়ই খাটে। পার্থক্যটা উচ্চারণের, যা নির্দিষ্ট কারীদের নামে বর্ণিত। যে তিন তাফসীরকার বিষয়টি আলোচনা করেন, তাঁরা তিনজনই দুই রূপ লিখে রাখেন, কোনোটিকে ভুল বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Matched in Their Years",
          "bn": "বয়সে সমান সমান"
        },
        "p": [
          {
            "en": "Atrab is the plural of tirb, and at-Tabari explains the pair like shabah and ashbah: they are level, of a single age. He reports Ibn 'Abbas, through 'Atiyya, saying al-mustawiyat, the level ones; Mujahid, amthal, alike; Qatada, one age; and ad-Dahhak the same as Ibn 'Abbas. Ibn Kathir has 'Atiyya say aqran, peers. Al-Qurtubi notes the usage: of women one says atrab, of men aqran. Ma'arif al-Qur'an gives the picture held inside the word: a tirb is one of equal age who played in the dust with a companion.",
            "bn": "আতরাব হলো তিরবের বহুবচন। তাবারী জোড়াটিকে বোঝান শাবাহ ও আশবাহের মতো করে: তারা সমান, একই বয়সের। তিনি আতিয়্যার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল-মুস্তাওয়িয়াত, যারা সমান। মুজাহিদ বলেন আমসাল, একে অন্যের মতো। কাতাদা বলেন, একই বয়স। দাহহাকও ইবন আব্বাসের (রাঃ) মতোই বলেন। ইবন কাসীরে আতিয়্যা বলেন আকরান, সমকক্ষ। কুরতুবী শব্দের ব্যবহারটা দেখান: নারীদের বেলায় বলা হয় আতরাব, পুরুষদের বেলায় আকরান। মাআরিফুল কুরআন শব্দের ভেতরের ছবিটা দেখায়: তিরব সেই সমবয়সী, যে সঙ্গীর সঙ্গে ধুলোয় খেলে বড় হয়েছে।"
          },
          {
            "en": "Several sources name an age. Ibn Kathir reports from ad-Dahhak, from Ibn 'Abbas, one age, thirty-three years, and al-Qurtubi and as-Sa'di give the same number; as-Sa'di calls it the furthest a person hopes for and the last of youth. Al-Qurtubi adds that the Arabs inclined to a woman past girlhood and short of old age. Ma'arif al-Qur'an, citing Mazhari, applies the matching to both: men and women will be made of equal ages, about thirty-three by some narrations. Al-Baghawi brings narrations on the age of the people of Paradise through his own chains, which this article could not confirm in a collection.",
            "bn": "কয়েকটি উৎস বয়সটাও বলে দেয়। ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: একই বয়স, তেত্রিশ বছর। কুরতুবী ও সা'দীও একই সংখ্যা বলেন। সা'দীর ভাষায় এটাই মানুষের কামনার শেষ সীমা, যৌবনের শেষ প্রান্ত। কুরতুবী আরও বলেন, আরবরা পছন্দ করত সেই নারীকে, যে কৈশোর পেরিয়েছে কিন্তু বার্ধক্যে পৌঁছায়নি। মাআরিফুল কুরআন মাযহারীর বরাতে এ সমতা দুই দলের বেলায়ই খাটায়: নারী-পুরুষ সবাইকে করা হবে সমবয়সী, কিছু বর্ণনা মতে তেত্রিশের কাছাকাছি। জান্নাতবাসীদের বয়স নিয়ে বাগাভী নিজের সনদে কিছু বর্ণনা আনেন। এ লেখা কোনো সংকলনে সেগুলো যাচাই করতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sisters Without Rivalry",
          "bn": "রেষারেষিহীন বোনেরা"
        },
        "p": [
          {
            "en": "As-Suddi reads atrab another way, and Ibn Kathir and al-Qurtubi both report him: equal in character. In Ibn Kathir's wording, they are like sisters among themselves, with no hatred and no envy between them, not as co-wives were in this world, rivals at odds with one another. Al-Hasan and Muhammad, in a report Ibn Kathir takes from Ibn Abi Hatim, hold the two senses together: of level ages, they get on with one another and play together. Equal years and equal hearts sit side by side in these readings.",
            "bn": "সুদ্দী আতরাবের আরেকটি অর্থ করেন, আর ইবন কাসীর ও কুরতুবী দুজনেই তা উদ্ধৃত করেন: স্বভাবে সমান। ইবন কাসীরের ভাষায়, তারা নিজেদের মধ্যে বোনের মতো। তাদের মধ্যে বিদ্বেষ নেই, হিংসা নেই। দুনিয়ায় সতিনেরা যেমন একে অন্যের প্রতিদ্বন্দ্বী আর শত্রু হয়ে থাকত, তেমন নয়। ইবন কাসীর ইবন আবী হাতিম থেকে হাসান ও মুহাম্মাদের একটি কথা আনেন, যেখানে দুই অর্থ একসঙ্গে আছে: বয়সে তারা সমান, তারা মিলেমিশে থাকে, একসঙ্গে খেলে। এসব ব্যাখ্যায় সমান বয়স আর মিলে যাওয়া মন পাশাপাশি বসে।"
          },
          {
            "en": "As-Sa'di closes his comment in the same key. Their women, he says, are 'urub and atrab: in accord and at one with each other, content and pleasing, neither grieving nor bringing grief, the joy of souls and the delight of eyes. The contrast is drawn by the commentators themselves: the envy and rivalry that can wound a household here have no place there. Nothing here is a verdict on any wife or household living now; the sources speak of what the Garden removes, not of whom to blame.",
            "bn": "সা'দীও তাঁর আলোচনা শেষ করেন একই সুরে। তাঁর ভাষায়, তাদের নারীরা উরুব ও আতরাব। তারা পরস্পরের সঙ্গে একমত, একে অন্যের আপন। তারা নিজেরা সন্তুষ্ট, অন্যকেও সন্তুষ্ট রাখে। নিজেরা দুঃখ পায় না, কাউকে দুঃখও দেয় না। তারা প্রাণের আনন্দ, চোখের শীতলতা। তুলনাটা তাফসীরকারেরা নিজেরাই টেনেছেন: যে হিংসা আর রেষারেষি এখানে একটা সংসারকে ক্ষতবিক্ষত করতে পারে, সেখানে তার কোনো জায়গা নেই। এটা আজকের কোনো স্ত্রী বা কোনো সংসারের বিরুদ্ধে রায় নয়। উৎসগুলো বলছে জান্নাত কী সরিয়ে দেয় তার কথা, কাকে দোষ দিতে হবে তার কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Placed Beside the Words",
          "bn": "শব্দ দুটির পাশে রাখা বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentators consulted attaches to these two words a hadith that could be confirmed as sound. Ibn Kathir places here one report from at-Tirmidhi about al-hur al-'in, found in his Jami' as number 2564. 'Ali narrates that the Messenger of Allah ﷺ said: \"In the Garden there is a gathering of al-hur al-'in, who raise voices the like of which creation has never heard. They say: We are the everlasting, who do not perish; we are the ones at ease, who know no hardship; we are the content, who are never displeased. Blessed is the one who is ours and whose we are.\"",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই দুই শব্দের সঙ্গে এমন হাদিস জোড়ে না, যাকে সহীহ বলে নিশ্চিত করা গেছে। ইবন কাসীর এখানে তিরমিযী থেকে হূরুল ঈন সম্পর্কে একটি বর্ণনা রাখেন, যা তাঁর জামি গ্রন্থে ২৫৬৪ নম্বরে আছে। আলী (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"জান্নাতে হূরুল ঈনের একটি সমাবেশ আছে। সেখানে তারা এমন কণ্ঠে আওয়াজ তোলে, যার মতো কণ্ঠ সৃষ্টিজগৎ কখনো শোনেনি। তারা বলে: আমরা চিরস্থায়ী, আমাদের বিনাশ নেই। আমরা সুখে আছি, আমাদের কোনো কষ্ট নেই। আমরা সন্তুষ্ট, আমরা কখনো অসন্তুষ্ট হই না। সুসংবাদ তার জন্য, যে আমাদের আর আমরা যার।\""
          },
          {
            "en": "At-Tirmidhi calls the report gharib, and Ibn Kathir passes on that verdict; it is given here with that grading and no more. Other reports could not be confirmed in a collection: Umm Salama's question about this verse, which at-Tabari carries with his own chain; Ibn Kathir's report from Abu Ya'la, from Anas, of the hur singing; and the saying, carried by Ibn Kathir from Ibn Abi Hatim and by al-Qurtubi, that 'urub means their speech is Arabic. They are named, not quoted. The old woman's report in ash-Shama'il ends by reciting this verse; it is set out with 56:35.",
            "bn": "তিরমিযী বর্ণনাটিকে গরীব বলেছেন, ইবন কাসীরও সে রায় উদ্ধৃত করেন। এখানে বর্ণনাটি সেই মান নিয়েই দেওয়া হলো, তার বেশি নয়। আরও কিছু বর্ণনা কোনো সংকলনে যাচাই করা যায়নি। যেমন এ আয়াত নিয়ে উম্মে সালামা (রাঃ)-এর প্রশ্ন, যা তাবারী নিজের সনদে আনেন। আনাস (রাঃ) থেকে আবু ইয়া'লার সূত্রে হূরদের গানের বর্ণনা, যা ইবন কাসীর আনেন। আর ইবন কাসীর ইবন আবী হাতিম থেকে এবং কুরতুবী যে কথা আনেন: উরুব মানে তাদের ভাষা আরবি। এগুলোর শুধু নাম বলা হলো, উদ্ধৃতি দেওয়া হলো না। শামায়েলের বৃদ্ধার বর্ণনাটি শেষ হয় এ আয়াত তিলাওয়াত করে, তার আলোচনা ৫৬:৩৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Household Built on Warmth",
          "bn": "উষ্ণতায় গড়া সংসার"
        },
        "p": [
          {
            "en": "The verse describes the Garden, and it keeps the description brief: two words, and then the sentence moves on to the companions of the right. The commentators, for all their range, keep returning to a few ideas: love shown, love returned, good companionship, gentle speech, equals without envy. These are qualities of character. Each of them is something believers can practise in a household now, between spouses and among all who share a roof. The promise is not a reason to neglect them here; it is a picture of where they lead.",
            "bn": "আয়াতটি জান্নাতের বর্ণনা দেয়, আর বর্ণনাটা রাখে সংক্ষিপ্ত। মাত্র দুটি শব্দ, তারপরই বাক্য চলে যায় ডান দিকের লোকদের কথায়। তাফসীরকারদের ব্যাখ্যা যত বিস্তৃতই হোক, তাঁরা ঘুরেফিরে কয়েকটি কথায় ফেরেন। ভালোবাসা প্রকাশ করা, ভালোবাসার জবাব পাওয়া, সুন্দর সঙ্গ, কোমল কথা, হিংসাহীন সমতা। এগুলো চরিত্রের গুণ। প্রতিটিই ঈমানদারেরা আজ ঘরে চর্চা করতে পারেন, স্বামী-স্ত্রীর মধ্যে, আর এক ছাদের নিচে যারা থাকে তাদের সবার মধ্যে। প্রতিশ্রুতিটা এগুলো এখানে অবহেলা করার অজুহাত নয়। বরং এগুলো কোথায় নিয়ে যায়, তারই ছবি।"
          },
          {
            "en": "Speaking of the women of Paradise also calls for the restraint the Qur'an shows. The verse is for the companions of the right, at 56:38. Ma'arif al-Qur'an reads its matching of ages as including men and women alike, and as-Sa'di's reading takes in the believing women of this world. On those readings, believing women are not onlookers to this promise but among those to whom it is made. A reader honours the verse by speaking of it with dignity, and by working, while there is time, to be among those for whom it is prepared.",
            "bn": "জান্নাতের নারীদের কথা বলতে গেলে সেই সংযমও দরকার, যা কুরআন নিজে দেখায়। ৫৬:৩৮ আয়াত বলে, এ সবই ডান দিকের লোকদের জন্য। মাআরিফুল কুরআন বয়সের এ সমতায় নারী-পুরুষ দুজনকেই ধরে। আর সা'দীর ব্যাখ্যায় দুনিয়ার ঈমানদার নারীরাও এর মধ্যে আছেন। এই পাঠ অনুযায়ী ঈমানদার নারীরা এ প্রতিশ্রুতির দর্শক নন, বরং তাঁরাও তাদের মধ্যে, যাদের এ প্রতিশ্রুতি দেওয়া হয়েছে। পাঠক আয়াতটির সম্মান রাখেন মর্যাদার সঙ্গে এর কথা বলে। আর সময় থাকতেই চেষ্টা করেন, যেন তিনিও তাদের একজন হন, যাদের জন্য এসব প্রস্তুত।"
          }
        ]
      }
    ]
  },
  "56:40": {
    "sections": [
      {
        "h": {
          "en": "A Company From the Later",
          "bn": "পরবর্তীদের থেকেও এক দল"
        },
        "p": [
          {
            "en": "Wa-thullatun mina l-akhirin: and a company from the later peoples. Three Arabic words close a count that began in the verse before. The surah has described the people of the right, with their shade, water, fruit and companions, and 56:38 closes that description: for the companions of the right. Then 56:39 and this verse say who they are: a company from the earlier peoples, and a company from the later. Ibn Kathir glosses thulla simply as jama'a, a band of people.",
            "bn": "ওয়া সুল্লাতুম মিনাল আখিরীন: আর পরবর্তীদের মধ্য থেকেও এক দল। আগের আয়াতে যে গণনা শুরু হয়েছিল, আরবি তিনটি শব্দে এখানে তা শেষ হয়। ডান দিকের লোকদের ছায়া, পানি, ফল আর সঙ্গিনীদের বর্ণনা সূরা আগেই দিয়েছে, আর ৫৬:৩৮ সেই বর্ণনা শেষ করেছে এ কথায়: ডান দিকের লোকদের জন্য। এরপর ৫৬:৩৯ আর এই আয়াত বলে দেয় তারা কারা: পূর্ববর্তীদের মধ্য থেকে এক দল, পরবর্তীদের মধ্য থেকেও এক দল। ইবন কাসীর সুল্লা শব্দের অর্থ করেন সোজাসুজি জামাআ, মানে মানুষের একটি দল।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both explain why thulla carries the nominative ending. At-Tabari gives two ways: it begins a new sentence, or the sense is that the people of the right have two companies, a company from the earlier and a company from the later. Al-Qurtubi gives the same pair in his own terms: it stands as the subject of a fresh clause, or a predicate is understood, so that the people of the right have two companies, one from these and one from those.",
            "bn": "সুল্লা শব্দে পেশ কেন, তাবারী আর কুরতুবী দুজনেই তা ব্যাখ্যা করেন। তাবারী দুটি পথ দেখান। হয় এখান থেকে নতুন বাক্য শুরু, নয়তো অর্থ দাঁড়ায়: ডান দিকের লোকদের দুটি দল, একটি পূর্ববর্তীদের থেকে, অন্যটি পরবর্তীদের থেকে। কুরতুবীও নিজের ভাষায় একই দুটি সম্ভাবনা দেন। শব্দটি দিয়ে নতুন বাক্য শুরু হতে পারে, আবার বাক্যের একটা অংশ উহ্য ধরেও পড়া যায়। তখন অর্থ হয়, ডান দিকের লোকদের দুটি দল: একটি এদের থেকে, একটি ওদের থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Large on Either Side",
          "bn": "দুই দিকেই অনেক মানুষ"
        },
        "p": [
          {
            "en": "Al-Muyassar takes 56:39 and 56:40 together and reads them plainly: they are a large company from the earlier and a large company from the later. As-Sa'di says the same with a word for number: this division of the people of the right is a great number from the earlier and a great number from the later. Neither stops to say who the earlier and the later are. For both, size is the point.",
            "bn": "মুয়াসসার ৫৬:৩৯ ও ৫৬:৪০ একসঙ্গে ধরে সহজ কথায় বলে: তারা পূর্ববর্তীদের মধ্য থেকে বিরাট এক দল, আর পরবর্তীদের মধ্য থেকেও বিরাট এক দল। সা'দী একই কথা বলেন সংখ্যার শব্দে: ডান দিকের লোকদের এই ভাগটি পূর্ববর্তীদের মধ্য থেকে বহু সংখ্যক, পরবর্তীদের মধ্য থেকেও বহু সংখ্যক। পূর্ববর্তী আর পরবর্তী কারা, এ প্রশ্নে তাঁরা কেউই থামেন না। দুজনের কাছেই আসল কথা সংখ্যা।"
          },
          {
            "en": "The pair reads differently against the surah's opening. There, in 56:13 and 56:14, the foremost are a company from the earlier and a few from the later. Ma'arif al-Qur'an notes that among the people of the right the number is large in the earlier and the later alike. What each commentator makes of the contrast among the foremost belongs to 56:13. Here it is enough to see that the word few does not return: in this rank, the later are a company too.",
            "bn": "সূরার শুরুর অংশের পাশে রাখলে এই জোড়া আয়াত অন্যরকম শোনায়। সেখানে, ৫৬:১৩ ও ৫৬:১৪ আয়াতে, অগ্রগামীরা পূর্ববর্তীদের মধ্য থেকে এক দল, আর পরবর্তীদের মধ্য থেকে অল্প কয়েকজন। মাআরিফুল কুরআন লক্ষ করে, ডান দিকের লোকদের সংখ্যা পূর্ববর্তী ও পরবর্তী উভয়ের মধ্যেই বেশি। অগ্রগামীদের বেলায় এই পার্থক্য নিয়ে কে কী বলেন, সে আলোচনা ৫৬:১৩ আয়াতের। এখানে এটুকু দেখাই যথেষ্ট যে অল্প শব্দটি আর ফিরে আসেনি। এই স্তরে পরবর্তীরাও এক বড় দল।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Nations, Then This Umma",
          "bn": "আগের উম্মতগুলো, তারপর এই উম্মত"
        },
        "p": [
          {
            "en": "The first way of reading takes the earlier to be the nations that went before and the later to be this umma. Al-Qurtubi records it, saying that on the second view the earlier are the past nations and the later are this umma. He also reports al-Wahidi as saying that the people of the Garden are two halves, half from the past nations and half from this umma. On this reading the verse sets one umma beside all the nations before it, a company against a company.",
            "bn": "প্রথম ব্যাখ্যায় পূর্ববর্তী মানে আগে চলে যাওয়া উম্মতগুলো, আর পরবর্তী মানে এই উম্মত। কুরতুবী এ মত উল্লেখ করে বলেন, দ্বিতীয় মত অনুযায়ী পূর্ববর্তীরা হলো অতীতের উম্মতসমূহ, আর পরবর্তীরা এই উম্মত। তিনি ওয়াহিদীর একটি কথাও জানান: জান্নাতবাসীরা দুই ভাগ, অর্ধেক অতীতের উম্মতগুলো থেকে, অর্ধেক এই উম্মত থেকে। এ ব্যাখ্যায় আয়াতটি একটিমাত্র উম্মতকে আগের সব উম্মতের পাশে দাঁড় করায়, এক দলের মুখোমুখি আরেক দল।"
          },
          {
            "en": "Ma'arif al-Qur'an spells out what follows. If the earlier run from Adam (AS) to the time just before the Prophet ﷺ, and the later are his umma until the Day of Judgment, then the people of the right will be a large party from all the earlier communities combined and a large party from this umma alone. Ma'arif calls that a great honour, since this umma lived a short span and stands beside communities led by a great many prophets. It adds that many from the later leaves room for the later company to be the larger.",
            "bn": "এর ফল কী দাঁড়ায়, মাআরিফুল কুরআন তা খুলে বলে। পূর্ববর্তী যদি হয় আদম (আঃ) থেকে নবী ﷺ-এর আগমনের ঠিক আগ পর্যন্ত মানুষ, আর পরবর্তী যদি হয় কিয়ামত পর্যন্ত তাঁর উম্মত, তবে ডান দিকের লোকদের এক বড় দল আসবে আগের সব উম্মত মিলিয়ে, আর আরেক বড় দল আসবে শুধু এই উম্মত থেকে। মাআরিফ একে বড় সম্মান বলে। এই উম্মত দুনিয়ায় অল্প সময় পেয়েছে, অথচ তাকে রাখা হয়েছে অগণিত নবীর নেতৃত্বে চলা উম্মতগুলোর পাশে। মাআরিফ আরও বলে, পরবর্তীদের মধ্য থেকে বহু কথাটিতে পরবর্তী দলটি বড় হওয়ার অবকাশও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Umma, First and Last",
          "bn": "এক উম্মতের শুরু আর শেষ"
        },
        "p": [
          {
            "en": "The second way keeps both companies inside this umma. Al-Qurtubi opens his note on the verse with it: a company from the later, from this umma, from its last part. Al-Baghawi's first line names the later company as the believers of this umma, and gives that as the saying of 'Ata' and Muqatil. Further on he reports that a group held both companies to be from this umma, and names them: Abu l-'Aliya, Mujahid, 'Ata' ibn Abi Rabah and ad-Dahhak.",
            "bn": "দ্বিতীয় ব্যাখ্যা দুটি দলকেই এই উম্মতের ভেতরে রাখে। কুরতুবী এ আয়াতের আলোচনা শুরুই করেন এ কথা দিয়ে: পরবর্তীদের এক দল মানে এই উম্মতের, তার শেষ অংশের লোক। বাগাভীর প্রথম বাক্যে পরবর্তী দলটি হলো এই উম্মতের মুমিনরা, আর তিনি একে আতা ও মুকাতিলের মত বলে জানান। একটু পরে তিনি বলেন, একদল আলেম দুটি দলকেই এই উম্মতের মনে করতেন। তাঁদের নামও তিনি দেন: আবুল আলিয়া, মুজাহিদ, আতা ইবন আবি রাবাহ ও দাহহাক।"
          },
          {
            "en": "Al-Baghawi gives their gloss in full. A company from the earlier means from the foremost of this umma, and a company from the later means from the last of this umma, at the end of time. Ma'arif al-Qur'an draws the consequence for the surah as a whole. On this view the later generations of the umma are not left without any of the foremost, though there will be fewer of them, while the people of the right are many in its early generations and in its later ones alike.",
            "bn": "বাগাভী তাঁদের ব্যাখ্যা পুরোটাই দেন। পূর্ববর্তীদের এক দল মানে এই উম্মতের অগ্রগামীরা, আর পরবর্তীদের এক দল মানে শেষ যুগে এই উম্মতের শেষের দিকের লোকেরা। পুরো সূরার জন্য এর কী ফল, মাআরিফুল কুরআন তা দেখায়। এ মতে উম্মতের পরের প্রজন্মগুলো অগ্রগামীদের থেকে একেবারে বঞ্চিত হবে না, যদিও তাদের মধ্যে অগ্রগামীর সংখ্যা কম হবে। আর ডান দিকের লোক উম্মতের প্রথম দিকের প্রজন্মে যেমন অনেক, পরের প্রজন্মেও তেমনি অনেক।"
          },
          {
            "en": "Ma'arif supports this with a hadith it gives from al-Bukhari and Muslim through Mu'awiya, on a group of the umma that stays on the truth until the Hour. That wording is not confirmed on a collection page here, so it is not quoted. This article reports both readings as the commentators give them and settles neither. The two verses on the foremost, 56:13 and 56:14, raise the same question of who the earlier and the later are, and the discussion there runs alongside this one.",
            "bn": "মাআরিফ এ কথার সমর্থনে মুআবিয়া (রাঃ)-এর সূত্রে বুখারী ও মুসলিমের বরাতে একটি হাদীস আনে। বিষয়, উম্মতের একটি দল কিয়ামত পর্যন্ত সত্যের উপর টিকে থাকবে। সে শব্দাবলি এখানে কোনো হাদীস-সংকলনের পাতায় মিলিয়ে দেখা হয়নি, তাই উদ্ধৃত করা হলো না। দুটি ব্যাখ্যাই এ লেখা তাফসীরকারদের বর্ণনামতো জানায়, কোনোটির পক্ষে রায় দেয় না। অগ্রগামীদের দুই আয়াত, ৫৬:১৩ ও ৫৬:১৪, একই প্রশ্ন তোলে: পূর্ববর্তী কারা, পরবর্তী কারা। সেখানকার আলোচনা এর পাশাপাশি চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Short Report Held Back",
          "bn": "ছোট এক বর্ণনা, উদ্ধৃতি ছাড়া"
        },
        "p": [
          {
            "en": "One report sits under the second reading in four commentaries. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all relay from Ibn 'Abbas a short saying raised to the Prophet ﷺ about which umma the two companies belong to. The chains in at-Tabari, al-Baghawi and Ibn Kathir all run through Aban ibn Abi 'Ayyash, from Sa'id ibn Jubayr; al-Qurtubi gives no chain, and cites it as evidence for reading the later company as this umma's last part. It is not confirmed on a collection page here, so its words are not quoted and nothing is built on it.",
            "bn": "দ্বিতীয় ব্যাখ্যার নিচে চারটি তাফসীরে একটি বর্ণনা পাওয়া যায়। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই ইবন আব্বাস (রাঃ)-এর সূত্রে নবী ﷺ-এর নামে একটি ছোট উক্তি আনেন। বিষয়, দুটি দল কোন উম্মতের। তাবারী, বাগাভী ও ইবন কাসীরের দেওয়া সব সনদ আবান ইবন আবি আইয়াশ হয়ে সাঈদ ইবন জুবাইর পর্যন্ত যায়। কুরতুবী কোনো সনদ দেননি, তিনি একে প্রমাণ হিসেবে আনেন যে পরবর্তী দলটি এই উম্মতের শেষ অংশ। কোনো হাদীস-সংকলনের পাতায় এটি এখানে মিলিয়ে দেখা হয়নি, তাই এর শব্দাবলি উদ্ধৃত হলো না, আর এর উপর কিছু দাঁড় করানোও হলো না।"
          },
          {
            "en": "At-Tabari introduces it as a report from the Prophet ﷺ by a route he calls sound, sahih, and that is his own judgement of a chain he gives himself. Al-Qurtubi, Ibn Kathir and al-Baghawi give it no grading here. At-Tabari's word is recorded as his and taken no further. The second reading does not hang on this report: al-Baghawi gives it from early commentators by name.",
            "bn": "তাবারী একে নবী ﷺ থেকে এমন এক সূত্রে আসা বর্ণনা বলে পরিচয় দেন, যাকে তিনি সহীহ বলেন। এটা তাঁর নিজের দেওয়া সনদ সম্পর্কে তাঁর নিজেরই মূল্যায়ন। কুরতুবী, ইবন কাসীর বা বাগাভী এখানে এর কোনো মান বলেননি। তাবারীর কথাটি তাঁর নামেই জানিয়ে রাখা হলো, এর বেশি কিছু নয়। তবে দ্বিতীয় ব্যাখ্যা এই বর্ণনার উপর নির্ভরশীল নয়। বাগাভী তো প্রথম যুগের তাফসীরকারদের নাম ধরে ধরেই তা জানিয়েছেন।"
          },
          {
            "en": "Al-Baghawi also relays, through ath-Tha'labi, a report from 'Urwa ibn Ruwaym that links this verse to 'Umar's grief over 56:13 and 56:14, with this verse said to have come down after it. Al-Baghawi gives no grading, and the words the report raises to the Prophet ﷺ are not confirmed on a collection page, so they are not quoted. It is not treated here as the occasion of revelation. The article follows the verse's place in the text, completing the count begun in 56:39.",
            "bn": "বাগাভী সা'লাবীর মাধ্যমে উরওয়া ইবন রুওয়াইমের একটি বর্ণনাও আনেন। তাতে ৫৬:১৩ ও ৫৬:১৪ শুনে উমর (রাঃ)-এর দুঃখের কথা আছে, আর বলা হয়েছে এরপর এ আয়াত নাজিল হয়। বাগাভী এর কোনো মান বলেননি। বর্ণনাটি নবী ﷺ-এর নামে যে কথা আনে, তা কোনো হাদীস-সংকলনের পাতায় মিলিয়ে দেখা হয়নি, তাই উদ্ধৃত হলো না। এ লেখা একে আয়াতের শানে নুযূল হিসেবেও ধরছে না। লেখাটি আয়াতের অবস্থান ধরে চলে: ৫৬:৩৯ আয়াতে যে গণনা শুরু, এ আয়াত তা পূর্ণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoping for Half the Garden",
          "bn": "জান্নাতের অর্ধেকের আশা"
        },
        "p": [
          {
            "en": "Ibn Kathir relays from Ibn Abi Hatim, through Qatada, a longer account from 'Abdullah ibn Mas'ud about the prophets and their followers being shown to the Prophet ﷺ, which he sets under this pair of verses. He notes that Ibn Jarir has it from Qatada by two other routes, gives it no grading, and adds that the hadith has many routes in the Sahih collections and elsewhere. Its added wording is not quoted here. Al-Baghawi instead gives part of the story through al-Bukhari's own chain.",
            "bn": "ইবন কাসীর ইবন আবি হাতিম থেকে কাতাদার সূত্রে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি দীর্ঘ বর্ণনা আনেন। বিষয়, নবী ﷺ-এর সামনে নবীগণ ও তাঁদের অনুসারীদের পেশ করা। তিনি একে এই জোড়া আয়াতের নিচে রাখেন। তিনি জানান, ইবন জারীর কাতাদা থেকে আরও দুটি সূত্রে এটি এনেছেন। এর কোনো মান তিনি বলেননি, তবে যোগ করেন যে এ হাদীসের সহীহ গ্রন্থসমূহে ও অন্যত্র বহু সূত্র আছে। এর বাড়তি শব্দাবলি এখানে উদ্ধৃত হলো না। বাগাভী বরং কাহিনির একটি অংশ আনেন বুখারীর নিজের সনদে।"
          },
          {
            "en": "Sahih al-Bukhari (6528) has it in these words. Narrated 'Abdullah: While we were in the company of the Prophet (ﷺ) in a tent he said, \"Would it please you to be one fourth of the people of Paradise?\" We said, \"Yes.\" He said, \"Would It please you to be one-third of the people of Paradise?\" We said, \"Yes.\" He said, \"Would it please you to be half of the people of Paradise?\" We said, \"Yes.\"",
            "bn": "সহীহ বুখারী (6528)-এ বর্ণনাটি এভাবে আছে। আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেন: আমরা নবী ﷺ-এর সঙ্গে একটি তাঁবুতে ছিলাম। তিনি বললেন, \"তোমরা কি জান্নাতবাসীদের এক-চতুর্থাংশ হতে খুশি?\" আমরা বললাম, \"হ্যাঁ।\" তিনি বললেন, \"তোমরা কি জান্নাতবাসীদের এক-তৃতীয়াংশ হতে খুশি?\" আমরা বললাম, \"হ্যাঁ।\" তিনি বললেন, \"তোমরা কি জান্নাতবাসীদের অর্ধেক হতে খুশি?\" আমরা বললাম, \"হ্যাঁ।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Thereupon he said, \"I hope that you will be one half of the people of Paradise, for none will enter Paradise but a Muslim soul, and you people, in comparison to the people who associate others in worship with Allah, are like a white hair on the skin of a black ox, or a black hair on the skin of a red ox.\" The hope rises step by step, and the reason given is faith, not lineage: the Garden is entered by a Muslim soul.",
            "bn": "এরপর তিনি বললেন, \"আমি আশা করি তোমরা জান্নাতবাসীদের অর্ধেক হবে। কারণ মুসলিম প্রাণ ছাড়া কেউ জান্নাতে প্রবেশ করবে না। আর শিরককারীদের তুলনায় তোমরা কালো ষাঁড়ের চামড়ায় একটি সাদা লোমের মতো, কিংবা লাল ষাঁড়ের চামড়ায় একটি কালো লোমের মতো।\" (আমাদের অনুবাদ) আশাটা ধাপে ধাপে বাড়ে। আর কারণ হিসেবে আসে ঈমান, বংশ নয়: জান্নাতে প্রবেশ করে মুসলিম প্রাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Eighty Rows of the Garden",
          "bn": "জান্নাতের আশি সারি"
        },
        "p": [
          {
            "en": "Al-Qurtubi answers al-Wahidi's two halves with a hadith from Burayda, which he gives from Ibn Majah and at-Tirmidhi. Jami' at-Tirmidhi (2546) has it from Ibn Burayda, from his father, that the Messenger of Allah ﷺ said: \"The people of Paradise are a hundred and twenty rows, eighty of them are from this nation, and forty are from the rest of the nations.\" At-Tirmidhi grades it hasan, and adds that it was also related from Sulayman ibn Burayda straight from the Prophet ﷺ, without his father.",
            "bn": "ওয়াহিদীর দুই অর্ধেকের কথার জবাবে কুরতুবী বুরাইদা (রাঃ)-এর একটি হাদীস আনেন, ইবন মাজাহ ও তিরমিযীর বরাতে। জামি' তিরমিযী (2546)-এ ইবন বুরাইদা তাঁর পিতা থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"জান্নাতবাসীরা একশো বিশ সারি। তার আশিটি এই উম্মতের, আর চল্লিশটি বাকি সব উম্মতের।\" (আমাদের অনুবাদ) তিরমিযী একে হাসান বলেন। তিনি আরও জানান, হাদীসটি সুলাইমান ইবন বুরাইদা থেকে সরাসরি নবী ﷺ পর্যন্তও বর্ণিত হয়েছে, মাঝে তাঁর পিতার নাম ছাড়া।"
          },
          {
            "en": "Sunan Ibn Majah (4289) has the same report in the same Arabic words, from Sulayman ibn Burayda, from his father, and Ibn Majah gives no grading. On this hadith al-Qurtubi rests his rejection of al-Wahidi's halves. The hope of half in the tent and the count of eighty rows here stand side by side in the sources. No commentary fetched for this verse reconciles the two, so the article leaves them as they stand.",
            "bn": "সুনান ইবন মাজাহ (4289)-এ হুবহু একই আরবি শব্দে বর্ণনাটি আছে সুলাইমান ইবন বুরাইদা থেকে, তাঁর পিতার সূত্রে। ইবন মাজাহ এর কোনো মান বলেননি। কুরতুবী এই হাদীসের উপর ভর করেই ওয়াহিদীর দুই অর্ধেকের কথা নাকচ করেন। তাঁবুর হাদীসে অর্ধেকের আশা, আর এখানে আশি সারির হিসাব, দুটি উৎসে পাশাপাশি আছে। এ আয়াতের জন্য দেখা কোনো তাফসীর দুটির মধ্যে সমন্বয় করেনি, তাই এ লেখাও সেগুলো যেমন আছে তেমনই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy Thousand, No Reckoning",
          "bn": "হিসাবহীন সত্তর হাজার"
        },
        "p": [
          {
            "en": "Al-Baghawi also sets under this verse the hadith of the nations shown to the Prophet ﷺ, through al-Bukhari's chain from Ibn 'Abbas, and Sahih al-Bukhari (5752) carries it. Prophets passed with one man, with two, with a small group, or with no one. A great crowd covering the horizon was Musa (AS) and his people. Then the Prophet ﷺ was told to look this way and that, saw crowds covering the horizon, and was told these were his followers, with seventy thousand among them entering Paradise without reckoning.",
            "bn": "বাগাভী এ আয়াতের নিচে আরেকটি হাদীস রাখেন, বুখারীর সনদে ইবন আব্বাস (রাঃ) থেকে: নবী ﷺ-এর সামনে উম্মতগুলোকে পেশ করার হাদীস। সহীহ বুখারী (5752)-এ তা আছে। কোনো নবী যাচ্ছিলেন একজনকে সঙ্গে নিয়ে, কেউ দুজনকে নিয়ে, কেউ ছোট একটি দল নিয়ে, আর কারও সঙ্গে কেউ নেই। দিগন্ত ঢেকে দেওয়া এক বিশাল জনতা ছিল মূসা (আঃ) ও তাঁর কওম। তারপর নবী ﷺ-কে এদিক-ওদিক তাকাতে বলা হলো। তিনি দিগন্ত-ঢাকা জনতা দেখলেন। বলা হলো, এরা আপনার উম্মত, আর এদের সঙ্গে সত্তর হাজার বিনা হিসাবে জান্নাতে যাবে।"
          },
          {
            "en": "The Companions talked over who those seventy thousand might be, and some guessed their own children, since they themselves had been born in the days of shirk. The Prophet ﷺ described them instead: they do not draw evil omens, are not treated by branding, do not treat with ruqya, and put their trust in their Lord. 'Ukkasha ibn Mihsan asked whether he was one of them and was told yes; when another man asked, the reply was that 'Ukkasha had gone ahead of him. No ruling on ruqya or cautery is drawn from it here.",
            "bn": "সত্তর হাজার কারা, সাহাবীরা তা নিয়ে আলাপ করলেন। কেউ কেউ বললেন, তাঁরা নিজেরা তো শিরকের যুগে জন্মেছেন, তাই ওরা হয়তো তাঁদের সন্তানেরা। নবী ﷺ বরং তাদের পরিচয় দিলেন: তারা অশুভ লক্ষণ মানে না, দাগ দিয়ে চিকিৎসা নেয় না, ঝাড়ফুঁক করায় না, আর তাদের রবের উপর ভরসা রাখে। উক্কাশা ইবন মিহসান (রাঃ) জিজ্ঞেস করলেন, তিনি কি তাদের একজন। উত্তর এল, হ্যাঁ। আরেকজন একই প্রশ্ন করলে বলা হলো, উক্কাশা তোমার আগে চলে গেছে। ঝাড়ফুঁক বা দাগ দেওয়ার কোনো ফিকহি বিধান এ লেখা হাদীসটি থেকে টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope That Ranks No One",
          "bn": "যে আশা কাউকে ছোট করে না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse sorts the people of the right into the earlier and the later, and the hadiths speak of nations and their shares of the Garden. They describe what the text describes, the reward of faith in the next life. They license nothing against any living person or community, and they give no ground for ranking nations or peoples so as to belittle anyone. The tent hadith itself names the measure: none enters but a Muslim soul, so faith decides the place, not birth.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ডান দিকের লোকদের পূর্ববর্তী ও পরবর্তী দুই দলে ভাগ করে দেখায়, আর হাদীসগুলো বলে জান্নাতে বিভিন্ন উম্মতের অংশের কথা। এগুলো কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: আখিরাতে ঈমানের প্রতিদান। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। কোনো জাতি বা গোষ্ঠীকে ছোট করে দেখানোর মতো ক্রমতালিকা বানানোরও কোনো ভিত্তি দেয় না। তাঁবুর হাদীস নিজেই মাপকাঠি বলে দেয়: মুসলিম প্রাণ ছাড়া কেউ প্রবেশ করবে না। জায়গা ঠিক করে ঈমান, জন্ম নয়।"
          },
          {
            "en": "What the verse leaves the reader is hope with work attached. The later peoples are named, and on either reading those who hear the verse now are among them. The first generations did not use up the Garden's places, and the door stayed open after them. The fitting answer is what the Companions gave in the tent, a glad yes to a promised share, followed by the trust in their Lord by which the seventy thousand were described.",
            "bn": "পাঠকের হাতে আয়াতটি রেখে যায় আশা, আর সেই আশার সঙ্গে বাঁধা আমল। পরবর্তীদের নাম এসেছে, আর যেভাবেই পড়া হোক, আজ যারা আয়াতটি শুনছে তারা তাদের মধ্যেই পড়ে। প্রথম প্রজন্মগুলো জান্নাতের সব জায়গা নিয়ে যায়নি, তাদের পরেও দরজা খোলা রয়ে গেছে। মানানসই জবাব সেটাই, যা সাহাবীরা তাঁবুতে দিয়েছিলেন: প্রতিশ্রুত অংশের কথায় খুশি মনে হ্যাঁ বলা। তারপর রবের উপর সেই ভরসা, যা দিয়ে সত্তর হাজারের পরিচয় দেওয়া হয়েছে।"
          }
        ]
      }
    ]
  },
  "56:41": {
    "sections": [
      {
        "h": {
          "en": "The Account Turns Left",
          "bn": "বর্ণনা এবার বাম দিকে"
        },
        "p": [
          {
            "en": "Wa-ashabu sh-shimali ma ashabu sh-shimal: and the companions of the left, what are the companions of the left? The verse has five Arabic words, and the name is said twice. It comes straight after 56:39 and 56:40, which close the account of the companions of the right with a company from the earlier peoples and a company from the later. Ibn Kathir places it with a single connecting clause: having mentioned the state of the companions of the right, Allah followed them with mention of the companions of the left.",
            "bn": "ওয়া আসহাবুশ শিমালি মা আসহাবুশ শিমাল: আর বাম দিকের দল, কেমন সেই বাম দিকের দল? আরবিতে আয়াতটি পাঁচ শব্দের, আর তার মধ্যে নামটি এসেছে দুবার। এর ঠিক আগে ৫৬:৩৯ ও ৫৬:৪০ আয়াতে ডান দিকের দলের বর্ণনা শেষ হয়েছে এভাবে: তাদের একদল পূর্ববর্তীদের মধ্য থেকে, আরেকদল পরবর্তীদের মধ্য থেকে। ইবন কাসীর আয়াতটির জায়গা চিনিয়ে দেন একটিমাত্র যোগসূত্রে। তাঁর কথায়, ডান দিকের দলের অবস্থা বলার পর আল্লাহ তার সঙ্গে জুড়ে দিলেন বাম দিকের দলের কথা।"
          },
          {
            "en": "That clause sets the frame for this article. The right-hand group was introduced at 56:27, and the verses after it describe their shade, water and fruit. The present verse opens the matching account of the other side, and the description itself runs from 56:42 onward. The article stays with the five words: the name, the people it covers, and the question that follows the name. What these people suffer, and why, belongs to the verses that come next, and those verses are only pointed to here.",
            "bn": "এই যোগসূত্রই এ লেখার কাঠামো ঠিক করে দেয়। ডান দিকের দলের কথা শুরু হয়েছিল ৫৬:২৭ আয়াতে। তার পরের আয়াতগুলোতে এসেছে তাদের ছায়া, পানি আর ফলের বর্ণনা। এ আয়াত দিয়ে শুরু হয় অপর পক্ষের কথা, আর মূল বর্ণনা চলে ৫৬:৪২ থেকে সামনে। আমরা থাকব এই পাঁচ শব্দের ভেতরেই: নামটা কী, কাদের কথা বলছে, আর নামের পরে যে প্রশ্ন আসে তার মানে কী। তারা কী ভোগ করবে আর কেন, সে কথা পরের আয়াতগুলোর। এখানে শুধু সেদিকে ইশারা করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand or a Road",
          "bn": "হাত, নাকি পথ"
        },
        "p": [
          {
            "en": "Why are they called the companions of the left? The commentaries consulted for this verse give two explanations. Al-Qurtubi begins by saying that Allah here mentions the stations of the people of the Fire, and that He named them companions of the left because they take their books with their left hands. On his reading the name comes from the hand: the left is the side by which each of them receives his book, and the name stays with them because of it.",
            "bn": "তাদের বাম দিকের দল বলা হলো কেন? এ আয়াতের যে তাফসীরগুলো আনা হয়েছে, তাতে দুটি ব্যাখ্যা পাওয়া যায়। কুরতুবী শুরুতেই বলেন, আল্লাহ এখানে জাহান্নামবাসীদের ঠিকানার কথা তুলছেন। আর তাদের নাম রেখেছেন বাম দিকের দল, কারণ তারা নিজেদের কিতাব নেবে বাম হাতে। তাঁর ব্যাখ্যায় নামটা এসেছে হাত থেকে। প্রত্যেকে নিজের কিতাব হাতে পায় বাম দিক দিয়ে, আর সেই কারণেই নামটা তাদের সঙ্গে জুড়ে থাকে।"
          },
          {
            "en": "At-Tabari explains the name by a direction of travel. The companions of the left, he says, are those who are taken along the left-hand side, from the place where the reckoning is held to the Fire. In his wording the left is a road rather than a hand. People stand for the reckoning, and then one group is led away on the left-hand path, and the path ends in the Fire. The name describes the way they are taken.",
            "bn": "তাবারী নামটা বোঝান চলার দিক দিয়ে। তাঁর কথায়, বাম দিকের দল তারাই, যাদের হিসাবের জায়গা থেকে বাম পাশের পথ ধরে জাহান্নামের দিকে নিয়ে যাওয়া হবে। তাঁর ভাষায় বাম মানে হাত নয়, পথ। মানুষ দাঁড়াবে হিসাবের জন্য। তারপর একটি দলকে বাম দিকের রাস্তায় নিয়ে যাওয়া হবে, আর সে রাস্তা গিয়ে থামবে আগুনে। নামটা আসলে তাদের নিয়ে যাওয়ার পথের বর্ণনা।"
          },
          {
            "en": "The two explanations sit side by side, and neither commentator, in the note consulted here, argues against the other. One reads the left as the hand that receives the book; the other reads it as the direction in which the group is led. Both end in the same place, since al-Qurtubi speaks of the stations of the people of the Fire and at-Tabari of the road to it. This article keeps both and does not choose between them, and it adds no further explanation that these notes do not give.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি থাকে। এখানে আনা তাফসীরে দুজনের কেউ অন্যজনের কথা খণ্ডন করেননি। একজনের কাছে বাম মানে সেই হাত, যে হাতে কিতাব আসে। অন্যজনের কাছে বাম মানে সেই দিক, যেদিকে দলটিকে নিয়ে যাওয়া হয়। দুটো ব্যাখ্যাই থামে এক জায়গায়। কুরতুবী বলেন জাহান্নামবাসীদের ঠিকানার কথা, তাবারী বলেন সেখানে যাওয়ার পথের কথা। এ লেখা দুটোই রাখছে, কোনোটিকে বেছে নিচ্ছে না। আর এই তাফসীরগুলোতে নেই এমন কোনো ব্যাখ্যাও যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "People of Ill-Omened Deeds",
          "bn": "অশুভ আমলের মানুষ"
        },
        "p": [
          {
            "en": "As-Sa'di does not explain where the name comes from. He says who is meant: the companions of the left are the people of the Fire, and of ill-omened deeds. The first half agrees with the other two commentators, both of whom place this group in the Fire. The second half adds something of its own. In as-Sa'di's gloss the group is defined by what it did, not only by where it ends up, so that the name is tied to deeds as well as to a destination.",
            "bn": "নামটা কোথা থেকে এল, সা'দী তা ব্যাখ্যা করেন না। তিনি বলেন কাদের কথা হচ্ছে: বাম দিকের দল হলো জাহান্নামবাসী, অশুভ আমলের লোক। কথার প্রথম অংশ বাকি দুজনের সঙ্গে মেলে, তাঁরাও এই দলকে আগুনেই রাখেন। দ্বিতীয় অংশে সা'দী নিজের একটা কথা যোগ করেন। তাঁর ব্যাখ্যায় দলটির পরিচয় শুধু শেষ ঠিকানা দিয়ে নয়, তাদের করা কাজ দিয়েও। নামটা তাই বাঁধা থাকে গন্তব্যের সঙ্গে, আমলের সঙ্গেও।"
          },
          {
            "en": "Earlier in the surah, at 56:9, a group was named with a different Arabic word, al-mash'ama. The notes consulted for the present verse do not draw a line between that name and this one, and none of them refers back to 56:9. So this article does not join the two, and leaves that question to the commentary on the earlier verse. What the notes here do say is enough for the present verse: a group in the Fire, named by a hand or a road, and marked by its deeds.",
            "bn": "সূরার শুরুর দিকে ৫৬:৯ আয়াতে একটি দলের নাম এসেছে ভিন্ন এক আরবি শব্দে, আল-মাশআমা। এ আয়াতের জন্য আনা তাফসীরগুলো সেই নামের সঙ্গে এই নামের কোনো সম্পর্ক টানে না। তাদের কেউ ৫৬:৯ আয়াতের দিকে ফিরেও তাকায় না। তাই এ লেখা দুটি নামকে এক করছে না। সে প্রশ্ন আগের আয়াতের তাফসীরের জন্য থাকল। এ আয়াতের জন্য তাফসীরগুলো যা বলে, তা-ই যথেষ্ট: আগুনের একটি দল, যাদের নাম এসেছে হাত বা পথ থেকে, আর যাদের চিহ্ন তাদের আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Said Twice",
          "bn": "একই নাম দুবার"
        },
        "p": [
          {
            "en": "The second half of the verse is a question built on the name: ma ashabu sh-shimal, what are the companions of the left? The name is not replaced by a pronoun; it is said again in full. Ibn Kathir's Arabic note turns the question into plainer words: what is the thing that they are in, the companions of the left? On his reading the question is not about who they are, which the name has already said, but about the condition in which they find themselves.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক নামটার উপর দাঁড়ানো এক প্রশ্ন: মা আসহাবুশ শিমাল, কেমন সেই বাম দিকের দল? নামটার জায়গায় কোনো সর্বনাম বসেনি, পুরো নামটাই আবার এসেছে। ইবন কাসীরের আরবি তাফসীর প্রশ্নটাকে সহজ কথায় খুলে বলে: বাম দিকের দল কীসের মধ্যে আছে? তাঁর পাঠে প্রশ্নটা তারা কারা তা নিয়ে নয়। সেটা তো নামেই বলা হয়ে গেছে। প্রশ্নটা তাদের অবস্থা নিয়ে, তারা কোন হালে পড়েছে তা নিয়ে।"
          },
          {
            "en": "The abridged English Ibn Kathir puts it in nearly the same way: meaning, what is the condition of those on the left. It then adds that Allah explains His own question in the words that follow, beginning with the scorching wind of 56:42. On this reading the verse is the first half of a thought that the next verses complete. Al-Baghawi's note on this verse, as consulted, only repeats the verse's own words, so no reading is taken from him here.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও প্রায় একই কথা বলে: অর্থাৎ, বাম দিকের দলের অবস্থা কী। তারপর যোগ করে, আল্লাহ নিজেই পরের কথাগুলোতে নিজের প্রশ্নের ব্যাখ্যা দিয়েছেন, শুরু করেছেন ৫৬:৪২ আয়াতের জ্বলন্ত হাওয়া দিয়ে। এভাবে পড়লে আয়াতটি এক ভাবনার প্রথম অর্ধেক, আর বাকিটা পূর্ণ করে পরের আয়াতগুলো। বাগাভীর যে তাফসীর এ আয়াতের জন্য আনা হয়েছে, তাতে শুধু আয়াতের শব্দগুলোই আবার লেখা। তাই এখানে তাঁর নামে কোনো ব্যাখ্যা দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder, Weight and Ruin",
          "bn": "বিস্ময়, ভার আর সর্বনাশ"
        },
        "p": [
          {
            "en": "At-Tabari reads the question as wonder. Allah says it, in his words, making His Prophet Muhammad wonder at the people of the Fire. The question then asks what is theirs and what has been prepared for them. He supports this with a report through his own chain, Bishr from Yazid from Sa'id, reaching Qatada, who glossed the verse with the same words: what is theirs, and what has been prepared for them. On this reading the question looks ahead to what awaits them.",
            "bn": "তাবারী প্রশ্নটাকে পড়েন বিস্ময় হিসেবে। তাঁর ভাষায়, আল্লাহ কথাটা বলছেন তাঁর নবী মুহাম্মাদ ﷺ-কে জাহান্নামবাসীদের ব্যাপারে বিস্মিত করতে। প্রশ্নটার মানে তখন দাঁড়ায়: তাদের জন্য কী আছে, তাদের জন্য কী তৈরি রাখা হয়েছে? এর পক্ষে তিনি নিজের সনদে একটি বর্ণনা আনেন। বিশর থেকে ইয়াযীদ, ইয়াযীদ থেকে সাঈদ, আর সাঈদ থেকে কাতাদা। কাতাদা আয়াতের ব্যাখ্যায় হুবহু এ কথাই বলেছেন: তাদের জন্য কী আছে, আর কী তৈরি রাখা হয়েছে। এ পাঠে প্রশ্নটা তাকিয়ে আছে সামনে, তাদের জন্য যা অপেক্ষা করছে সেদিকে।"
          },
          {
            "en": "Al-Qurtubi gives the question a different weight. Having named them, he says, Allah made the mention of them grave in affliction and punishment, and then said: what are the companions of the left. For him the question magnifies what is about to fall on them. The Muyassar turns it into an exclamation: and the companions of the left, how evil is their state, their recompense! In its wording the question already carries its own verdict, before the details arrive.",
            "bn": "কুরতুবী প্রশ্নটাকে দেন অন্য রকম ভার। তাঁর কথায়, নাম নেওয়ার পর আল্লাহ বিপদ আর শাস্তির প্রসঙ্গে তাদের উল্লেখকে ভারী করে তুললেন, তারপর বললেন: কেমন সেই বাম দিকের দল? তাঁর কাছে প্রশ্নটা তাদের উপর যা আসছে তার ভয়াবহতা বড় করে দেখায়। মুয়াসসার প্রশ্নটাকে বিস্ময়ের বাক্যে বদলে দেয়: আর বাম দিকের দল, কত মন্দ তাদের অবস্থা, তাদের প্রতিফল! এ ভাষায় খুঁটিনাটি আসার আগেই প্রশ্নটার ভেতরে রায়টা বসে আছে।"
          },
          {
            "en": "Set together, the notes stress different things. At-Tabari and Qatada stress wonder and what has been prepared; al-Qurtubi stresses the gravity of the punishment; Ibn Kathir stresses their condition; the Muyassar exclaims at how evil that condition is. None of the notes ranks one sense above another, and they do not exclude each other. The two translations on this site show the same range: the English keeps the question, what are the companions of the left, while the Bengali renders it as an exclamation at how wretched they are.",
            "bn": "সব একসঙ্গে রাখলে দেখা যায়, প্রত্যেকে জোর দিয়েছেন আলাদা জায়গায়। তাবারী আর কাতাদা জোর দেন বিস্ময়ে আর তাদের জন্য যা তৈরি রাখা হয়েছে তাতে। কুরতুবী জোর দেন শাস্তির ভয়াবহতায়। ইবন কাসীর জোর দেন তাদের অবস্থায়, আর মুয়াসসার বিস্ময় প্রকাশ করে সে অবস্থা কত মন্দ তা নিয়ে। কোনো তাফসীর একটি অর্থকে অন্যটির উপরে রাখেনি, আর অর্থগুলো একে অন্যকে বাদও দেয় না। এই সাইটের দুই অনুবাদেও একই বিস্তার দেখা যায়। ইংরেজি অনুবাদ প্রশ্নটাকে প্রশ্নই রেখেছে, আর বাংলা অনুবাদ বলেছে বিস্ময়ের সুরে: কত হতভাগ্য বামদিকের দল!"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Comes Next",
          "bn": "উত্তর আসে পরের আয়াতে"
        },
        "p": [
          {
            "en": "Two of the notes show plainly that the verse is answered by what follows it. The Muyassar's gloss covers 56:41 to 56:44 in one sentence: after its exclamation it goes straight on to a hot wind from the heat of Hell that seizes their breath, water that boils, and shade from smoke of intense blackness. Ibn Kathir in English, as noted above, says that Allah explains His statement with the words in Samum. Neither treats 56:41 as a closed sentence; both let the question run into the verses that answer it.",
            "bn": "দুটি তাফসীর স্পষ্ট দেখায়, আয়াতটির উত্তর আসে তার পরের কথায়। মুয়াসসার ৫৬:৪১ থেকে ৫৬:৪৪ পর্যন্ত একটি বাক্যে ব্যাখ্যা করে। বিস্ময়ের কথাটা বলেই সোজা চলে যায় জাহান্নামের তাপ থেকে আসা গরম হাওয়ার কথায়, যা তাদের দম আটকে দেয়। তারপর ফুটন্ত পানি, আর ঘন কালো ধোঁয়ার ছায়া। ইবন কাসীরের ইংরেজি তাফসীর, যেমন আগে বলা হলো, জানায় যে আল্লাহ নিজের কথার ব্যাখ্যা দিয়েছেন ফী সামূম শব্দ দিয়ে। দুজনের কেউই ৫৬:৪১ আয়াতকে বন্ধ বাক্য ধরেননি। দুজনেই প্রশ্নটাকে বয়ে নিয়ে গেছেন উত্তরের আয়াতগুলো পর্যন্ত।"
          },
          {
            "en": "Those verses are ground for later articles in this series. 56:42 to 56:44 name the scorching wind, the scalding water and the shade of black smoke that is neither cool nor beneficial. 56:45 and 56:46 give reasons: their indulgence in affluence before that, and their persistence in the great violation. 56:47 reports their denial of being raised again once they have become dust and bones. Each will be read in its own place. Here it is enough to see that the question of 56:41 is not left hanging.",
            "bn": "ওই আয়াতগুলো এ ধারার পরের লেখাগুলোর বিষয়। ৫৬:৪২ থেকে ৫৬:৪৪ আয়াতে আছে জ্বলন্ত হাওয়া, ফুটন্ত পানি আর কালো ধোঁয়ার ছায়ার কথা, যা শীতলও নয়, উপকারীও নয়। ৫৬:৪৫ ও ৫৬:৪৬ আয়াত কারণ জানায়: এর আগে তারা ভোগবিলাসে ডুবে ছিল, আর বড় গুনাহে অটল ছিল। ৫৬:৪৭ আয়াতে আছে তাদের অস্বীকারের কথা: মাটি আর হাড় হয়ে যাওয়ার পর আবার ওঠানো হবে, এ কথা তারা মানত না। প্রতিটি আয়াত পড়া হবে তার নিজের জায়গায়। এখানে এটুকু দেখাই যথেষ্ট যে ৫৬:৪১ আয়াতের প্রশ্ন ঝুলে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on Anyone Alive",
          "bn": "জীবিত কারও বিচার নয়"
        },
        "p": [
          {
            "en": "Because this verse names a condemned group, one thing must be said plainly. The verse speaks only of what it names: a group on the Day of Reckoning, named by the left, whose end the following verses set out. It licenses nothing against any living person or community. It names no sect, nation, family or party, and no reader has warrant to place anyone alive today among the companions of the left. The commentators consulted here speak of the place of reckoning and the Fire, and none of them applies the name to a group in this world.",
            "bn": "আয়াতটি যেহেতু শাস্তিপ্রাপ্ত এক দলের নাম নেয়, একটা কথা সোজাসুজি বলা দরকার। আয়াত বর্ণনা করে কেবল তা-ই, যা আয়াতে আছে: হিসাবের দিনের এক দল, যাদের নাম বাম দিক দিয়ে, আর যাদের পরিণতি পরের আয়াতগুলো খুলে বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো মাযহাব, জাতি, পরিবার বা দলের নাম এতে নেই। আজ বেঁচে থাকা কাউকে বাম দিকের দলে বসানোর অধিকার কোনো পাঠকের নেই। এখানে আনা তাফসীরকারেরা কথা বলেন হিসাবের জায়গা আর জাহান্নাম নিয়ে। তাঁদের কেউ এ নাম দুনিয়ার কোনো দলের উপর চাপাননি।"
          },
          {
            "en": "As-Sa'di's gloss points the reader the other way, towards deeds. If the group is marked by ill-omened deeds, the fitting use of the verse is for each reader to examine their own deeds, not to sort other people into sides. Whoever reads the companions of the left and thinks first of an opponent has turned a warning addressed to every listener into a weapon aimed at someone else. That is a misuse of the verse, and nothing in the notes consulted for it supports such a reading.",
            "bn": "সা'দীর ব্যাখ্যা পাঠককে উল্টো দিকে ফেরায়, আমলের দিকে। দলটির চিহ্ন যদি অশুভ আমল হয়, তবে আয়াতের সঠিক ব্যবহার হলো নিজের আমল যাচাই করা। অন্য মানুষকে এ পক্ষে-ও পক্ষে ভাগ করা নয়। বাম দিকের দলের কথা পড়ে যার মনে প্রথমেই কোনো প্রতিপক্ষের মুখ ভাসে, সে প্রত্যেক শ্রোতার জন্য আসা সতর্কবাণীকে বানিয়ে ফেলেছে অন্যের দিকে তাক করা অস্ত্র। এটা আয়াতের অপব্যবহার। এ আয়াতের জন্য আনা তাফসীরের কোথাও এমন পাঠের পক্ষে কিছু নেই।"
          },
          {
            "en": "No hadith is attached to this verse in the notes consulted for it. At-Tabari's only report is the gloss of Qatada quoted above, which explains the meaning and is not a saying of the Prophet ﷺ. Ma'arif al-Qur'an's note for this group of verses discusses 56:39 and 56:40, and the narration it cites concerns those verses, not this one. Narrations sometimes linked with the right and the left could not be confirmed on a consulted page with their collector's grading, so they are left out.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোতে আয়াতটির সঙ্গে জোড়া কোনো হাদিস নেই। তাবারীর একমাত্র বর্ণনা কাতাদার সেই ব্যাখ্যা, যা উপরে এসেছে। সেটা অর্থের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। মাআরিফুল কুরআন এই আয়াতগুচ্ছের আলোচনায় কথা বলে ৫৬:৩৯ ও ৫৬:৪০ আয়াত নিয়ে, আর সেখানে উদ্ধৃত বর্ণনাটি ওই আয়াতগুলোর, এ আয়াতের নয়। ডান আর বাম নিয়ে কখনো কখনো যেসব বর্ণনা আনা হয়, সংকলকের দেওয়া মানসহ সেগুলো সংগৃহীত কোনো পাতায় যাচাই করা যায়নি। তাই সেগুলো বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked While Deeds Remain",
          "bn": "আমলের সময় থাকতেই প্রশ্ন"
        },
        "p": [
          {
            "en": "The question in this verse reaches its hearers before the Day it describes. At-Tabari reads it as wonder put to the Prophet ﷺ about the people of the Fire, and the wonder travels with the verse to everyone who recites it. A question that does not wait for an answer makes the reader pause, and the pause has its use: before the description begins, there is a moment to ask which way one's own deeds are leaning, and whether that can still be changed.",
            "bn": "এ আয়াতের প্রশ্ন শ্রোতার কাছে পৌঁছায় সেই দিনের আগেই, যে দিনের কথা সে বলছে। তাবারী একে পড়েন জাহান্নামবাসীদের ব্যাপারে নবী ﷺ-এর সামনে রাখা বিস্ময় হিসেবে। আর সেই বিস্ময় আয়াতের সঙ্গে চলে আসে প্রত্যেক তিলাওয়াতকারীর কাছে। যে প্রশ্ন উত্তরের অপেক্ষা করে না, তা পাঠককে থামিয়ে দেয়। এই থামারও একটা কাজ আছে। বর্ণনা শুরুর আগে এক মুহূর্ত পাওয়া যায় নিজেকে জিজ্ঞেস করার: আমার আমল কোন দিকে ঝুঁকে আছে, আর তা এখনো বদলানো যায় কি না।"
          },
          {
            "en": "Both readings of the name leave room for that question. If the left is the hand that receives the book, the book is still being written while life lasts. If the left is the road from the place of reckoning, the steps towards it are taken now. As-Sa'di's mention of deeds makes the same point from another side. The verses just before this one described the companions of the right; the way to their side is by deeds, and the time for deeds is the present one.",
            "bn": "নামটার দুই ব্যাখ্যাই এ প্রশ্নের জায়গা রাখে। বাম মানে যদি সেই হাত হয়, যে হাতে কিতাব আসে, তবে জীবন যতদিন আছে, কিতাবের লেখা ততদিন চলছে। বাম মানে যদি হিসাবের জায়গা থেকে শুরু হওয়া পথ হয়, তবে সে পথের দিকে পা ফেলা হচ্ছে এখনই। সা'দী আমলের কথা তুলে একই কথা বলেন অন্য দিক থেকে। ঠিক আগের আয়াতগুলোতে এসেছে ডান দিকের দলের বর্ণনা। তাদের দলে পৌঁছানোর পথ আমল, আর আমলের সময় এই বর্তমানটাই।"
          }
        ]
      }
    ]
  },
  "56:43": {
    "sections": [
      {
        "h": {
          "en": "A Third Thing Called Shade",
          "bn": "তৃতীয় জিনিসের নাম ছায়া"
        },
        "p": [
          {
            "en": "Wa-zillin min yahmum: and a shade of black smoke. The verse is three Arabic words, and it completes a list that 56:42 began. The companions of the left, named and asked about at 56:41, are in samum and hamim, a scorching wind and scalding water. This verse adds a third thing, a shade. The word zillin carries the same case ending as the two nouns before it, so it falls under the same fi, in. What kind of shade it is depends entirely on the last word, yahmum.",
            "bn": "ওয়া যিল্লিম মিন ইয়াহমুম: আর কালো ধোঁয়ার ছায়া। আয়াতটি আরবিতে তিনটি শব্দের। ৫৬:৪২ যে তালিকা শুরু করেছিল, এ আয়াত তা পূর্ণ করে। ৫৬:৪১-এ যে বাম দিকের দলের নাম নিয়ে প্রশ্ন তোলা হয়েছে, তারা আছে সামূম আর হামীমে, জ্বলন্ত হাওয়া আর ফুটন্ত পানিতে। এখানে যোগ হলো তৃতীয় জিনিস: ছায়া। যিল্লিন শব্দের শেষে আগের দুই শব্দের মতোই একই কারক-চিহ্ন, তাই এটিও সেই একই ফী, অর্থাৎ ‘মধ্যে’-র অধীনে পড়ে। ছায়াটা কেমন, তা পুরোপুরি নির্ভর করে শেষ শব্দ ইয়াহমুমের উপর।"
          },
          {
            "en": "The sentence does not end here. 56:44 follows at once with la baridin wa la karim, neither cool nor generous, which describes this same shade; it is named in this article only where the commentators touch it. The wind and the water belong to 56:42, and the reasons the surah gives for this end, from 56:45 to 56:47, have their own articles in this series. Behind the verse stands 56:40, which closed the account of the right; ahead stands 56:49, the reply to the deniers. Both are only pointed to here.",
            "bn": "বাক্যটা এখানেই শেষ নয়। সঙ্গে সঙ্গে আসে ৫৬:৪৪: লা বারিদিন ওয়া লা কারীম, শীতলও নয়, আরামেরও নয়। এটি এই ছায়ারই বর্ণনা। তাফসীরকারেরা যেখানে তা ছুঁয়ে গেছেন, শুধু সেখানেই এ লেখায় তার নাম আসবে। হাওয়া আর পানির আলোচনা ৫৬:৪২-এর। আর এই পরিণতির যে কারণ সূরা দেয়, ৫৬:৪৫ থেকে ৫৬:৪৭ পর্যন্ত, সেগুলোর আলাদা লেখা এই ধারাবাহিকে আছে। আয়াতটির পেছনে আছে ৫৬:৪০, যেখানে ডান দিকের দলের বিবরণ শেষ হয়েছে। সামনে আছে ৫৬:৪৯, অস্বীকারকারীদের প্রশ্নের জবাব। দুটোর দিকে এখানে শুধু ইশারা করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Fleeing the Wind for Shade",
          "bn": "হাওয়া থেকে ছায়ার দিকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with a picture. They flee in alarm from the samum to the shade, he writes, as the people of this world do, and they find it a shade of yahmum, that is, of the smoke of Hell, black and intensely black. He gives the gloss from Ibn 'Abbas, Mujahid and others. The force of the picture lies in what is expected. In heat, shade is where a person goes for relief. The verse names the shade first, and only its last word reveals what the shade is made of.",
            "bn": "কুরতুবী শুরু করেন একটি ছবি দিয়ে। তিনি লেখেন, দুনিয়ার মানুষ যেমন করে, তেমনি তারাও সামূম থেকে ভয়ে ছায়ার দিকে ছুটে যায়। গিয়ে দেখে, সে ছায়া ইয়াহমুমের, মানে জাহান্নামের ধোঁয়ার, যা কালো, ঘন কালো। এ ব্যাখ্যা তিনি আনেন ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যদের সূত্রে। ছবির জোরটা প্রত্যাশায়। গরমে মানুষ স্বস্তির জন্য ছায়াতেই যায়। আয়াতটি আগে ছায়ার নাম নেয়। ছায়াটা কী দিয়ে তৈরি, তা জানা যায় কেবল শেষ শব্দে এসে।"
          },
          {
            "en": "The Muyassar reads 56:41 to 56:44 as one sentence and sets the three things in order: a hot wind from the heat of Hell's fire that seizes their breath, hot water that boils, and shade from smoke of intense blackness. It then glosses 56:44 as not cool in its place of rest and not noble to look at. In both readings the shade belongs to the same scene as the wind and the water. It is listed alongside them, as one more part of a single condition, and not as a pause from it.",
            "bn": "মুয়াসসার ৫৬:৪১ থেকে ৫৬:৪৪ পর্যন্ত এক বাক্যে পড়ে, আর তিনটি জিনিস সাজায় পরপর। প্রথমে জাহান্নামের আগুনের তাপ থেকে আসা গরম হাওয়া, যা তাদের দম আটকে দেয়। তারপর টগবগে ফুটন্ত পানি। তারপর ঘন কালো ধোঁয়ার ছায়া। এরপর ৫৬:৪৪-এর ব্যাখ্যায় বলে: থাকার জায়গা হিসেবে শীতল নয়, দেখতেও সুন্দর নয়। দুই ব্যাখ্যাতেই ছায়াটা হাওয়া আর পানির সঙ্গে একই দৃশ্যের অংশ। তালিকায় তা ওদের পাশেই বসে, একই অবস্থার আরেকটি অংশ হয়ে, অবস্থা থেকে বিরতি হয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Made of Blackness",
          "bn": "কালো রং থেকে গড়া শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari defines the word through usage. The verse, he says, means a shade of smoke of intense blackness, and the Arabs say of anything they describe as intensely black: aswad yahmum. Al-Baghawi gives the same gloss and the same expression: smoke intensely black, since the Arabs say aswad yahmum when a thing is very black. On this reading yahmum is not first of all a name for smoke. It is a word of blackness, and smoke is what the commentators find it describing here.",
            "bn": "তাবারী শব্দটির অর্থ বের করেন আরবদের মুখের ব্যবহার থেকে। তাঁর মতে আয়াতের অর্থ ঘন কালো ধোঁয়ার ছায়া। আর আরবরা কোনো কিছুকে খুব কালো বোঝাতে বলে: আসওয়াদ ইয়াহমুম। বাগাভীও একই ব্যাখ্যা দেন, একই কথাটা তুলে: ঘন কালো ধোঁয়া, কারণ কোনো জিনিস খুব কালো হলে আরবরা বলে আসওয়াদ ইয়াহমুম। এ পাঠে ইয়াহমুম মূলত ধোঁয়ার নাম নয়। শব্দটা কালো রঙের, আর তাফসীরকারেরা দেখেন, এখানে সে রং ধোঁয়ার।"
          },
          {
            "en": "Al-Qurtubi adds the derivation. Yahmum in the language, he says, is what is intensely black, and it is on the pattern yaf'ul from al-hamm, fat that has turned black from being burnt by fire. Then, under qila, it is said, he records a second derivation: from al-humam, charcoal. Both roots lead back to something burnt. Before any report about Hell is brought in, the word itself already carries the colour of what fire leaves behind, and the smoke it names belongs to burning.",
            "bn": "কুরতুবী শব্দটির উৎস বলে দেন। তাঁর কথায়, ভাষায় ইয়াহমুম মানে ঘন কালো। শব্দটি ইয়াফঊল ওজনে, এসেছে আল-হাম্ম থেকে, অর্থাৎ আগুনে পুড়ে কালো হয়ে যাওয়া চর্বি। তারপর ‘বলা হয়’ বলে তিনি দ্বিতীয় একটি উৎস উল্লেখ করেন: আল-হুমাম, অর্থাৎ কয়লা। দুই উৎসই গিয়ে ঠেকে পোড়া জিনিসে। জাহান্নাম নিয়ে কোনো বর্ণনা আনার আগেই শব্দটার গায়ে লেগে আছে আগুনের ফেলে যাওয়া রং। যে ধোঁয়ার নাম সে নেয়, তা পোড়ারই ধোঁয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Smoke, Chain After Chain",
          "bn": "ধোঁয়া, সনদের পর সনদ"
        },
        "p": [
          {
            "en": "Most of the early explanation says one thing: smoke. At-Tabari, after his own gloss, says the people of interpretation spoke as he did, and then lines up the reports. Ibn 'Abbas is quoted through Yazid ibn al-Asamm along several chains: it is the shade of smoke, and in one version simply, it is the smoke. Through 'Ikrima from Ibn 'Abbas comes the single word, smoke. Through a chain running from Mu'awiya to 'Ali to Ibn 'Abbas, the wording shifts: from smoke that is hamim, hot.",
            "bn": "প্রথম যুগের ব্যাখ্যার বেশির ভাগ একটা কথাই বলে: ধোঁয়া। নিজের ব্যাখ্যার পর তাবারী বলেন, তাফসীরের আলেমরাও এমনই বলেছেন, তারপর বর্ণনাগুলো সারি দিয়ে সাজান। ইবন আব্বাস (রাঃ)-এর কথা আসে ইয়াযীদ ইবনুল আসাম্মের মাধ্যমে কয়েকটি সনদে: এটি ধোঁয়ার ছায়া। এক বর্ণনায় শুধু: এটি ধোঁয়া। ইকরিমার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে আসে এক শব্দ: ধোঁয়া। মুআবিয়া থেকে আলী, আলী থেকে ইবন আব্বাস (রাঃ), এই সনদে ভাষা একটু বদলায়: হামীম ধোঁয়া থেকে, মানে গরম ধোঁয়া।"
          },
          {
            "en": "The followers say the same. 'Ikrima, in his own words, says smoke. Abu Malik says hot smoke, dukhan hamim, by two chains. Mujahid says smoke by several chains, and in one, from smoke that is hot. Qatada says from smoke, and in another report gives the reading as something handed down: we used to be told that it is the shade of smoke. Ibn Kathir compresses the whole list into one line: the shade of smoke, according to Ibn 'Abbas, Mujahid, 'Ikrima, Abu Salih, Qatada, as-Suddi and others.",
            "bn": "তাবেয়ীরাও একই কথা বলেন। ইকরিমা নিজের ভাষায় বলেন: ধোঁয়া। আবু মালিক দুই সনদে বলেন: দুখান হামীম, গরম ধোঁয়া। মুজাহিদ কয়েক সনদে বলেন ধোঁয়া, আর এক সনদে: গরম ধোঁয়া থেকে। কাতাদা বলেন: ধোঁয়া থেকে। আরেক বর্ণনায় তিনি কথাটা বলেন পূর্বসূরিদের কাছ থেকে শোনা হিসেবে: আমাদের বলা হতো, এটি ধোঁয়ার ছায়া। ইবন কাসীর পুরো তালিকাকে এক লাইনে গুটিয়ে আনেন: ধোঁয়ার ছায়া, ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, আবু সালিহ, কাতাদা, সুদ্দী ও অন্যদের মতে।"
          },
          {
            "en": "Two details in these reports are worth holding. Several of them say dukhan hamim, smoke that is hot, so the word that 56:42 used for the scalding water returns in the narrators' mouths as the quality of the smoke. And Qatada's phrasing, we used to be told, presents the reading as received teaching rather than his own guess. None of the fetched commentaries attaches a hadith of the Prophet ﷺ to this verse, so this article cites none.",
            "bn": "এই বর্ণনাগুলোর দুটি খুঁটিনাটি মনে রাখার মতো। কয়েকটিতে আছে দুখান হামীম, গরম ধোঁয়া। ৫৬:৪২ যে শব্দে ফুটন্ত পানির কথা বলেছিল, বর্ণনাকারীদের মুখে সেই শব্দই ফিরে এসেছে ধোঁয়ার গুণ হয়ে। আর কাতাদার ‘আমাদের বলা হতো’ কথাটি দেখায়, এ ব্যাখ্যা তাঁর নিজের অনুমান নয়, আগের লোকদের কাছ থেকে পাওয়া শিক্ষা। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। তাই এ লেখায় কোনো হাদীস আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Zayd in Two Reports",
          "bn": "দুই বর্ণনায় ইবন যায়দ"
        },
        "p": [
          {
            "en": "One name is reported differently in two files. At-Tabari's last report, through Ibn Wahb, has Ibn Zayd say: the shade of smoke, the smoke of Hell; and then, some of the people of knowledge claimed that. In at-Tabari's report Ibn Zayd stands with the majority, and relays the reading from others with the verb za'ama, claimed. Al-Qurtubi gives a different saying under Ibn Zayd's name: al-yahmum is a mountain in Hell, and the people of the Fire call out for relief in its shade.",
            "bn": "একই নাম দুই তাফসীরে দুইভাবে এসেছে। তাবারীর শেষ বর্ণনায়, ইবন ওয়াহবের মাধ্যমে, ইবন যায়দ বলেন: ধোঁয়ার ছায়া, জাহান্নামের ধোঁয়া। সঙ্গে যোগ করেন: কিছু আলেম এমন দাবি করেছেন। তাবারীর বর্ণনায় ইবন যায়দ তাই অধিকাংশের দলেই আছেন, আর মতটা তিনি অন্যদের কাছ থেকে তুলে আনেন যাআমা, অর্থাৎ ‘দাবি করেছেন’ ক্রিয়া দিয়ে। কুরতুবী ইবন যায়দের নামে দেন সম্পূর্ণ ভিন্ন কথা: ইয়াহমুম জাহান্নামের একটি পাহাড়, যার ছায়ায় আশ্রয়ের জন্য জাহান্নামবাসীরা ফরিয়াদ করে।"
          },
          {
            "en": "The two files do not reconcile these reports, and this article does not choose between them. What can be said is what each commentator records: at-Tabari has Ibn Zayd on the side of smoke, al-Qurtubi has him naming a mountain. On the mountain reading, al-Qurtubi's opening picture takes a sharper form, a shade that those in the Fire cry out to reach and that is still part of the Fire. On the smoke reading and the mountain reading alike, the shade stays inside the punishment.",
            "bn": "দুই তাফসীরের কোনোটিই এই দুই বর্ণনা মিলিয়ে দেয়নি, আর এ লেখাও কোনো একটিকে বেছে নেয় না। শুধু এটুকু বলা যায়, কে কী লিখেছেন। তাবারীর কাছে ইবন যায়দ ধোঁয়ার পক্ষে, কুরতুবীর কাছে তিনি একটি পাহাড়ের নাম নেন। পাহাড়ের পাঠে কুরতুবীর শুরুর ছবিটা আরও তীক্ষ্ণ হয়। জাহান্নামবাসীরা যে ছায়ায় পৌঁছাতে ফরিয়াদ করে, সেটাও জাহান্নামেরই অংশ। ধোঁয়ার পাঠ হোক বা পাহাড়ের, ছায়াটা শাস্তির ভেতরেই থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire, Flame and a Name",
          "bn": "আগুন, শিখা আর একটি নাম"
        },
        "p": [
          {
            "en": "Al-Baghawi records a further reading from Ibn Kaysan: al-yahmum is one of the names of the Fire. On that reading the verse speaks of a shade from the Fire itself, called here by one of its names. Al-Qurtubi records a reading close to it under qila: a shade of yahmum means of the fire with which they are punished. He sets it beside 39:16, for them there will be canopies of fire above them, and canopies beneath them. The comparison is his, offered for an unnamed reading.",
            "bn": "বাগাভী ইবন কায়সান থেকে আরেকটি মত আনেন: ইয়াহমুম জাহান্নামের নামগুলোর একটি। এ পাঠে আয়াতটি বলছে খোদ আগুনেরই ছায়ার কথা, তার এক নামে ডেকে। কুরতুবী ‘বলা হয়’ বলে এর কাছাকাছি একটি মত উল্লেখ করেন: ইয়াহমুমের ছায়া মানে সেই আগুনের ছায়া, যা দিয়ে তাদের শাস্তি দেওয়া হয়। এর পাশে তিনি রাখেন ৩৯:১৬: তাদের জন্য থাকবে উপরে আগুনের আচ্ছাদন, নিচেও আচ্ছাদন। তুলনাটা কুরতুবীর নিজের, আর যে মতের জন্য তা আনা হয়েছে, তার বক্তার নাম নেই।"
          },
          {
            "en": "As-Sa'di gives the shortest gloss of all: the flame of a fire, mixed with smoke. His reading holds together what the others keep apart, the smoke of the majority and the fire named by Ibn Kaysan and by al-Qurtubi's unnamed group. Taken together, the files offer five ways into the word: black smoke, a mountain in Hell, a name of the Fire, the fire with which they are punished, and flame mixed with smoke. The commentators do not rank them, and neither does this article.",
            "bn": "সবচেয়ে ছোট ব্যাখ্যা সা'দীর: আগুনের শিখা, ধোঁয়ার সঙ্গে মেশানো। অন্যরা যা আলাদা রাখেন, তিনি তা এক করে ধরেন। অধিকাংশের বলা ধোঁয়াও এখানে আছে, ইবন কায়সান আর কুরতুবীর নামহীন দলের বলা আগুনও আছে। সব মিলিয়ে শব্দটায় ঢোকার পাঁচটি পথ পাওয়া যায়: কালো ধোঁয়া, জাহান্নামের একটি পাহাড়, জাহান্নামের একটি নাম, যে আগুনে শাস্তি হয় সেই আগুন, আর ধোঁয়া মেশানো শিখা। তাফসীরকারেরা এগুলোর মধ্যে কোনোটিকে এগিয়ে রাখেননি, এ লেখাও রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shade of Three Branches",
          "bn": "তিন শাখার এক ছায়া"
        },
        "p": [
          {
            "en": "Ibn Kathir places the verse beside al-Mursalat, 77:29 to 77:34. In his English text the deniers are told: \"Depart you to that which you used to deny! Depart you to a shadow in three columns, neither shady nor of any use against the fierce flame of the Fire.\" The passage goes on to sparks thrown like fortresses. For this reason, Ibn Kathir says in the Arabic, Allah says here, and a shade of yahmum, and he adds: it is the black smoke. In both passages a shade is named and then denied what a shade does.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন সূরা মুরসালাতের ৭৭:২৯ থেকে ৭৭:৩৪-এর পাশে। সেখানে অস্বীকারকারীদের বলা হয়: যা তোমরা অস্বীকার করতে, সেদিকে চলো। চলো তিনটি শাখাওয়ালা এক ছায়ার দিকে, যা ছায়া দেয় না, আগুনের লেলিহান শিখা থেকেও বাঁচায় না। তারপর আসে প্রাসাদের মতো বড় বড় স্ফুলিঙ্গের কথা। ইবন কাসীর আরবিতে বলেন, এ কারণেই আল্লাহ এখানে বলেছেন: আর ইয়াহমুমের ছায়া। সঙ্গে যোগ করেন: তা কালো ধোঁয়া। দুই জায়গাতেই ছায়ার নাম নেওয়া হয়, তারপর ছায়ার কাজটাই তার কাছ থেকে কেড়ে নেওয়া হয়।"
          },
          {
            "en": "The next verse makes the same denial in its own words: neither cool nor generous. Ibn Kathir's English reads it as a shade that brings no soft, cool breeze and does not appear clear, and reports al-Hasan and Qatada saying of the second word: \"Its sight is not pleasant.\" The Muyassar, as above, says not cool as a place to stay and not noble to look at. 56:44 is not a separate subject here. It is named because the sentence that begins with this verse ends there.",
            "bn": "পরের আয়াত নিজের ভাষায় একই কথা বলে: শীতলও নয়, আরামেরও নয়। ইবন কাসীরের ইংরেজি পাঠে এ এমন ছায়া, যা কোনো নরম শীতল বাতাস আনে না, দেখতেও পরিষ্কার নয়। দ্বিতীয় শব্দটি সম্পর্কে তিনি হাসান ও কাতাদার কথা আনেন: এর দৃশ্য মনোরম নয়। মুয়াসসার, আগেই যেমন বলা হয়েছে, বলে: থাকার জায়গা হিসেবে শীতল নয়, দেখতেও সুন্দর নয়। ৫৬:৪৪ এখানে আলাদা আলোচনার বিষয় নয়। তার নাম এসেছে, কারণ যে বাক্য এ আয়াতে শুরু হয়, তা সেখানে গিয়ে শেষ হয়।"
          },
          {
            "en": "The surah has already shown another shade. At 56:30 the companions of the right are in zillin mamdud, shade extended, and the article on 56:31 in this series sets the two scenes side by side. Here the same word zill returns, joined this time to yahmum. The listener who heard the first shade a few verses earlier hears the second against it: one stretched out and lasting, the other made of black smoke and, in the next breath, neither cool nor generous.",
            "bn": "এই সূরা এর আগেই আরেকটি ছায়া দেখিয়েছে। ৫৬:৩০-এ ডান দিকের দল আছে যিল্লিম মামদূদে, বিস্তৃত ছায়ায়। এই ধারাবাহিকে ৫৬:৩১-এর লেখা দুই দৃশ্যকে পাশাপাশি রেখেছে। এখানে সেই যিল্ল শব্দই ফিরে আসে, এবার জুড়ে যায় ইয়াহমুমের সঙ্গে। কয়েক আয়াত আগে যে শ্রোতা প্রথম ছায়ার কথা শুনেছে, সে দ্বিতীয়টা শোনে প্রথমটার বিপরীতে। একটা ছড়ানো, স্থায়ী। অন্যটা কালো ধোঁয়ায় গড়া, আর পরের নিঃশ্বাসেই জানা যায়, তা শীতলও নয়, আরামেরও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Any Shelter Is Made Of",
          "bn": "আশ্রয়টা কী দিয়ে গড়া"
        },
        "p": [
          {
            "en": "Like every scene of punishment in the Qur'an, this verse describes what the text describes: the condition of the companions of the left, whom the surah itself names at 56:41. It licenses nothing against any living person or community. It gives no reader the right to decide who is under that smoke. The address is to the reader, and it comes while there is still time.",
            "bn": "কুরআনের শাস্তির প্রতিটি দৃশ্যের মতো এ আয়াতও শুধু সেটুকুই বর্ণনা করে, যা আয়াতে আছে: বাম দিকের দলের অবস্থা, যাদের নাম সূরা নিজেই নিয়েছে ৫৬:৪১-এ। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কে সেই ধোঁয়ার নিচে থাকবে, তা ঠিক করার অধিকার কোনো পাঠককে দেয় না। আয়াতের সম্বোধন পাঠকের প্রতি, আর তা আসে এমন সময়ে, যখন এখনো সময় আছে।"
          },
          {
            "en": "The picture of people fleeing heat towards a shade, and finding smoke, carries a quiet lesson for the living. A person under pressure runs towards relief, and not every relief is what it first seems; some refuges darken and give nothing back. The verse itself describes the Hereafter, not our habits. But its order, the shade named first and its smoke revealed last, can teach a reader to ask what any shelter is made of before running into it, and to seek the shade promised on the right.",
            "bn": "গরম থেকে ছায়ার দিকে ছুটে গিয়ে ধোঁয়া পাওয়ার এই ছবিতে জীবিতদের জন্যও নীরব একটা শিক্ষা আছে। চাপে পড়া মানুষ স্বস্তির দিকে ছোটে। কিন্তু প্রতিটি স্বস্তি প্রথম দেখায় যেমন মনে হয়, তেমন নয়। কোনো কোনো আশ্রয় শুধু অন্ধকার বাড়ায়, বিনিময়ে কিছুই দেয় না। আয়াতটি নিজে আখিরাতের কথা বলে, আমাদের অভ্যাসের নয়। তবু তার ক্রম, আগে ছায়ার নাম আর শেষে ধোঁয়ার খবর, পাঠককে শেখাতে পারে: কোনো আশ্রয়ে ঢোকার আগে জেনে নিন তা কী দিয়ে গড়া। আর খুঁজুন সেই ছায়া, যার প্রতিশ্রুতি ডান দিকের দলের জন্য।"
          }
        ]
      }
    ]
  },
  "56:45": {
    "sections": [
      {
        "h": {
          "en": "From the Scene to Its Cause",
          "bn": "দৃশ্য থেকে কারণের দিকে"
        },
        "p": [
          {
            "en": "Innahum kanu qabla dhalika mutrafin: indeed they were, before that, living in ease. The verse has five Arabic words. It stands inside the passage on the companions of the left. Their name was asked about in 56:41, and 56:42, 56:43 and 56:44 described what meets them: scorching wind, scalding water, and a shade of black smoke that is neither cool nor beneficial. With this verse the passage stops describing what they meet and starts saying what they were, and it begins with their life before.",
            "bn": "ইন্নাহুম কানূ কাবলা যালিকা মুতরাফীন: নিশ্চয়ই এর আগে তারা আরাম-আয়েশে ছিল। আয়াতটিতে আরবি শব্দ মাত্র পাঁচটি। এর অবস্থান বাম দিকের দলের বর্ণনার ভেতরে। ৫৬:৪১ আয়াতে তাদের নাম ধরে প্রশ্ন তোলা হয়েছিল। এরপর ৫৬:৪২, ৫৬:৪৩ ও ৫৬:৪৪ আয়াতে এসেছে তাদের সামনে কী অপেক্ষা করছে: আগুনে হাওয়া, ফুটন্ত পানি, আর কালো ধোঁয়ার এমন ছায়া যা শীতলও নয়, উপকারীও নয়। এ আয়াতে এসে বর্ণনার মোড় ঘোরে। তারা কী পাবে, সে কথা থেমে যায়। শুরু হয় তারা কেমন ছিল, সে কথা, আর তার সূচনা তাদের আগের জীবন দিয়ে।"
          },
          {
            "en": "The commentators name this turn, each in his own word. Ibn Kathir opens his note: then Allah mentioned their deserving that, istihqaqahum li-dhalik. Al-Qurtubi begins: they only deserved this punishment because they were, in the world, living in ease. As-Sa'di writes that Allah then mentioned their deeds which brought them to this recompense. Deserving, punishment, recompense: three wordings, one reading. None of them treats the verse as a fresh scene. Each reads it as the ground of what the three verses before it described.",
            "bn": "তাফসীরকারেরা এই মোড়টাকে নাম দিয়েছেন, প্রত্যেকে নিজের ভাষায়। ইবন কাসীর তাঁর টীকা শুরু করেন এভাবে: এরপর আল্লাহ উল্লেখ করলেন যে তারা এর যোগ্য ছিল, ইসতিহকাকাহুম লি-যালিক। কুরতুবী বলেন, তারা এই শাস্তির যোগ্য হয়েছে কেবল এ কারণে যে দুনিয়ায় তারা আরাম-আয়েশে ছিল। সা'দী লেখেন, এরপর আল্লাহ তাদের সেই আমলের কথা বললেন, যা তাদের এই প্রতিফলে পৌঁছে দিয়েছে। যোগ্যতা, শাস্তি, প্রতিফল: শব্দ তিনটি আলাদা, পড়ার ধরন একই। কেউই আয়াতটিকে নতুন কোনো দৃশ্য হিসেবে পড়েননি। সবার কাছে এটি আগের তিন আয়াতে যা বলা হয়েছে, তারই কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Punishment Reached Them",
          "bn": "আযাব নেমে আসার আগে"
        },
        "p": [
          {
            "en": "Qabla dhalika, before that: before what, and when? At-Tabari answers the two questions together, in a single sentence. These whom Allah described among the companions of the left were, before the punishment of Allah reached them that did reach them, in the world, mutrafin. Al-Baghawi is shorter: before that means in the world. Ibn Kathir says in the abode of this world, and al-Muyassar and al-Qurtubi both say in the world. The pointer dhalika looks back at the torment just described, and the time before it is the life lived here.",
            "bn": "কাবলা যালিকা, এর আগে। কিসের আগে, আর কখন? তাবারী এক বাক্যেই দুটোর জবাব দেন। বাম দিকের দলের যাদের বর্ণনা আল্লাহ দিলেন, আল্লাহর যে আযাব তাদের উপর নেমেছে তা নামার আগে, দুনিয়ায়, তারা ছিল মুতরাফীন। বাগাভী আরও সংক্ষেপে বলেন: এর আগে মানে দুনিয়ায়। ইবন কাসীর বলেন দুনিয়ার আবাসে, আর মুয়াসসার ও কুরতুবী দুজনেই বলেন দুনিয়ায়। অর্থাৎ যালিকা শব্দটি ইঙ্গিত করছে সদ্য বর্ণিত আযাবের দিকে, আর তার আগের সময়টা হলো এখানকার এই জীবন।"
          },
          {
            "en": "The verb kanu, they were, sets that life in a finished past. The verse speaks from a point where the years of ease are over and only their account remains. The same verb measures the other side of the surah. Of the foremost, 56:24 says that what they receive comes as a reward for what they used to do, bima kanu ya'malun. Both groups are described at the end by what they were before it. Whatever the ease was, it was a stretch of time, and the verse looks at it only after it has closed.",
            "bn": "কানূ, তারা ছিল। এই ক্রিয়া সেই জীবনকে রেখে দেয় শেষ হয়ে যাওয়া অতীতে। আয়াতটি কথা বলছে এমন এক জায়গা থেকে, যেখানে আরামের বছরগুলো ফুরিয়ে গেছে, বাকি আছে শুধু তার হিসাব। সূরার অন্য পাশেও একই ক্রিয়া দিয়ে মাপা হয়েছে। অগ্রগামীদের সম্পর্কে ৫৬:২৪ আয়াত বলে, তারা যা পাবে তা তাদের আমলের প্রতিদান, বিমা কানূ ইয়া'মালূন। দুই দলকেই শেষে চেনানো হচ্ছে শেষের আগে তারা কী ছিল, তা দিয়ে। আরাম যেমনই হোক, সেটা ছিল একটা সময়ের পরিসর। আয়াতটি তার দিকে তাকায় সেটা বন্ধ হয়ে যাওয়ার পরে।"
          },
          {
            "en": "Set beside the verse just before it, the word gains an edge. 56:44 ended on a shade that is neither cool, barid, nor beneficial, karim. Ibn Kathir's English abridgement explains that it neither brings a soft, cool breeze nor appears clear, and reports al-Hasan and Qatadah saying that its sight is not pleasant. Those whose life before was ease now find a shade that offers none. The pairing is this article's observation from the order of the verses; the commentators on 56:45 do not draw it themselves.",
            "bn": "ঠিক আগের আয়াতের পাশে রাখলে শব্দটা আরও ধারালো হয়ে ওঠে। ৫৬:৪৪ আয়াত শেষ হয়েছিল এমন এক ছায়ার কথায়, যা বারিদ নয়, অর্থাৎ শীতল নয়, আর কারীমও নয়, অর্থাৎ উপকারী নয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, সেই ছায়া না আনে কোমল ঠান্ডা হাওয়া, না দেখতে পরিষ্কার। হাসান ও কাতাদা থেকে তিনি জানান, তা দেখতেও প্রীতিকর নয়। যাদের আগের জীবন ছিল আরামের, তারা এখন পায় এমন ছায়া, যাতে আরামের ছিটেফোঁটাও নেই। দুই আয়াতের এই জোড়া এ প্রবন্ধের নিজের পর্যবেক্ষণ, আয়াতের ক্রম থেকে। ৫৬:৪৫ আয়াতের তাফসীরকারেরা নিজেরা এ কথা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Ease Received",
          "bn": "পাওয়া আরামের শব্দ"
        },
        "p": [
          {
            "en": "What does mutrafin mean? At-Tabari's gloss is one word, munna'amin, people given a life of comfort. He supports it with a report through his chain of transmission back to Ibn 'Abbas, who said of this verse: munna'amin. Al-Baghawi gives the same single word. Al-Qurtubi defines the noun the same way, al-mutraf is al-munna'am, and credits it to Ibn 'Abbas and others. The earliest gloss on record here is plain. It names a condition, a life of ease, and says nothing yet about how that ease was used.",
            "bn": "মুতরাফীন মানে কী? তাবারীর ব্যাখ্যা এক শব্দের: মুনাআমীন, যাদের আরামের জীবন দেওয়া হয়েছিল। এর পক্ষে তিনি নিজের সনদে ইবন আব্বাস (রাঃ) পর্যন্ত একটি বর্ণনা আনেন। এ আয়াত সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন: মুনাআমীন। বাগাভীও ঠিক এই একটি শব্দই দেন। কুরতুবী শব্দটির সংজ্ঞা দেন একইভাবে, আল-মুতরাফ হলো আল-মুনাআম, আর কথাটি ইবন আব্বাস (রাঃ) ও অন্যদের বলে উল্লেখ করেন। এখানে পাওয়া সবচেয়ে পুরনো ব্যাখ্যাটি সাদামাটা। তা একটা অবস্থার নাম দেয়, আরামের জীবন। সেই আরাম কীভাবে কাজে লাগানো হয়েছিল, সে বিষয়ে এখনো কিছু বলে না।"
          },
          {
            "en": "Mutraf and munna'am share a shape: each names a person to whom something has been done. The Qur'an elsewhere names who does it. In 23:33 Allah says of a people's chiefs, wa-atrafnahum fi l-hayati d-dunya, We had given them luxury in the worldly life. 11:116 speaks of what luxury they were given, and 21:13 of the place where you were given luxury. On this wording, the ease in 56:45 was a gift before it became a charge. That is this article's reading of the words, not a claim made by the commentators.",
            "bn": "মুতরাফ আর মুনাআম, দুটো শব্দের গড়ন একই রকম। দুটোই এমন মানুষকে বোঝায়, যার প্রতি কিছু করা হয়েছে। কে করেছেন, কুরআন অন্য জায়গায় তা বলে দেয়। ২৩:৩৩ আয়াতে এক জাতির নেতাদের সম্পর্কে আল্লাহ বলেন, ওয়া আতরাফনাহুম ফিল হায়াতিদ দুনইয়া: আমি তাদের দুনিয়ার জীবনে সুখ-স্বাচ্ছন্দ্য দিয়েছিলাম। ১১:১১৬ আয়াতে আছে তাদের যে আরাম দেওয়া হয়েছিল তার কথা, আর ২১:১৩ আয়াতে আছে সেই জায়গার কথা, যেখানে তোমাদের ভোগ-বিলাস দেওয়া হয়েছিল। এই শব্দচয়ন অনুযায়ী ৫৬:৪৫ আয়াতের আরাম অভিযোগ হওয়ার আগে ছিল দান। এটা এই প্রবন্ধের নিজের পাঠ, তাফসীরকারদের দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Drawn From the Unlawful",
          "bn": "হারাম থেকে নেওয়া আরাম"
        },
        "p": [
          {
            "en": "Two notes add a qualifier the bare gloss lacks. Al-Muyassar says they were in the world mutana''imina bi-l-haram, taking their ease in what was unlawful, and mu'ridina 'amma ja'athum bihi r-rusul, turning away from what the messengers brought them. Al-Qurtubi uses the same phrase, enjoying the unlawful, inside his causal sentence: they deserved this punishment only because they were, in the world, taking their ease in the unlawful. In both notes the word is no longer only a condition. It names the source of the comfort.",
            "bn": "দুটি তাফসীরে সাদামাটা ব্যাখ্যার সঙ্গে একটা শর্ত যোগ হয়েছে। মুয়াসসার বলেন, দুনিয়ায় তারা ছিল মুতানাআমীনা বিল হারাম, হারাম জিনিসে আরাম খুঁজত। সঙ্গে তিনি বলেন মু'রিদীনা আম্মা জাআতহুম বিহির রুসুল: রাসূলগণ যা নিয়ে এসেছিলেন, তা থেকে তারা মুখ ফিরিয়ে রেখেছিল। কুরতুবীও একই কথা, হারামে আরাম খোঁজা, বসিয়েছেন তাঁর কারণ বোঝানো বাক্যের ভেতরে। তারা এই শাস্তির যোগ্য হয়েছে কেবল এ জন্য যে দুনিয়ায় তারা হারামে আরাম খুঁজত। দুই টীকাতেই শব্দটি আর শুধু একটা অবস্থা নয়। তা আরামের উৎসটাকেও চিহ্নিত করে।"
          },
          {
            "en": "Al-Qurtubi then gives the plainer gloss in the next breath: the mutraf is the one given ease, from Ibn 'Abbas and others. So one note holds both, side by side. The first tells what the life looked like; the second tells what made it blameworthy in his reading. Al-Qurtubi does not say that one gloss cancels the other, and al-Muyassar does not mention the plainer one at all. The article keeps them as two layers of explanation, as the sources leave them, without ranking either.",
            "bn": "এরপরই কুরতুবী সরল ব্যাখ্যাটিও দেন: মুতরাফ মানে যাকে আরাম দেওয়া হয়েছে, ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে। ফলে একই টীকায় দুটি কথা পাশাপাশি রয়ে গেছে। একটি বলে জীবনটা দেখতে কেমন ছিল। অন্যটি বলে, তাঁর পাঠে, কোন জিনিস সেই জীবনকে নিন্দার যোগ্য করেছিল। কুরতুবী বলেন না যে একটি ব্যাখ্যা অন্যটিকে বাতিল করে। মুয়াসসার সরল ব্যাখ্যাটির উল্লেখই করেন না। উৎসগুলো যেভাবে রেখেছে, এ প্রবন্ধও দুটিকে সেভাবেই ব্যাখ্যার দুটি স্তর হিসেবে রাখছে, কোনোটিকে অন্যটির উপরে স্থান না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Suddi Reads Mushrikin",
          "bn": "সুদ্দীর পাঠে মুশরিকীন"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his note with a third gloss. As-Suddi said: mutrafin, that is, mushrikin, people who associate partners with Allah. This reading moves the word from a manner of life to a belief. Among the notes consulted for this verse, al-Qurtubi is the only one to relay it; at-Tabari, al-Baghawi, Ibn Kathir, al-Muyassar and as-Sa'di all keep to the sense of ease. It stands in the record as as-Suddi's view, with no one in these notes arguing for or against it.",
            "bn": "কুরতুবী তাঁর টীকা শেষ করেন তৃতীয় একটি ব্যাখ্যা দিয়ে। সুদ্দী বলেছেন: মুতরাফীন মানে মুশরিকীন, যারা আল্লাহর সঙ্গে শরিক করে। এই পাঠে শব্দটি জীবনযাপনের ধরন থেকে সরে গিয়ে বিশ্বাসের দিকে চলে যায়। এ আয়াতের জন্য যে টীকাগুলো দেখা হয়েছে, তার মধ্যে কেবল কুরতুবীই এটি উল্লেখ করেছেন। তাবারী, বাগাভী, ইবন কাসীর, মুয়াসসার ও সা'দী সবাই আরামের অর্থেই থেকেছেন। এটি রেকর্ডে আছে সুদ্দীর মত হিসেবে। এসব টীকায় কেউ এর পক্ষে বা বিপক্ষে যুক্তি দেননি।"
          },
          {
            "en": "The next verse names a wrong of belief directly. 56:46 says they used to persist in the great violation, and Ibn Kathir's English abridgement reports from Ibn 'Abbas and others that it means idolatry. That gloss belongs to 56:46 and is left to its own article. Here the article keeps the difference as a difference: as-Suddi on one side, reading the word itself as idolatry; the gloss of ease from Ibn 'Abbas and others on the other. It takes no position between them.",
            "bn": "পরের আয়াতটি সরাসরি বিশ্বাসের একটি অপরাধের নাম নেয়। ৫৬:৪৬ আয়াত বলে, তারা বড় অন্যায়ের উপর অটল থাকত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে জানায়, এর অর্থ শিরক। সেই ব্যাখ্যা ৫৬:৪৬ আয়াতের, তার আলোচনা সেখানেই হবে। এখানে প্রবন্ধটি মতভেদকে মতভেদ হিসেবেই রাখছে। একদিকে সুদ্দী, যিনি শব্দটিকেই শিরক অর্থে পড়েন। অন্যদিকে ইবন আব্বাস (রাঃ) ও অন্যদের আরামের ব্যাখ্যা। দুইয়ের মধ্যে প্রবন্ধটি কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasure That Left No Room",
          "bn": "ভোগ যেখানে জায়গা রাখেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic note describes how the ease was lived. They were, in the abode of this world, munna'amin, muqbilina 'ala ladhdhati anfusihim, la yaluna 'ala ma ja'athum bihi r-rusul: given ease, turned towards the pleasures of their own selves, not stopping for what the messengers brought them. His English abridgement puts it as enjoying life's pleasures and satisfying their lusts, all the while ignoring what the Messengers brought. The weight of his sentence falls on two directions: faces turned towards the self, and away from the message.",
            "bn": "ইবন কাসীরের আরবি টীকা বলে সেই আরাম কীভাবে কাটানো হয়েছিল। দুনিয়ার আবাসে তারা ছিল মুনাআমীন, মুকবিলীনা আলা লাযযাতি আনফুসিহিম, লা ইয়ালূনা আলা মা জাআতহুম বিহির রুসুল। অর্থাৎ তাদের আরাম দেওয়া হয়েছিল, তারা মুখ করে ছিল নিজেদের মনের মজার দিকে, আর রাসূলগণ যা নিয়ে এসেছিলেন, সেদিকে ফিরেও দাঁড়াত না। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরে কথাটা এমন: তারা জীবনের মজা লুটত, কামনা মেটাত, আর রাসূলদের আনা বার্তাকে উপেক্ষা করে যেত। তাঁর বাক্যের ভার পড়ে দুটি দিকের উপর। মুখ নিজের দিকে ফেরানো, আর পিঠ বার্তার দিকে।"
          },
          {
            "en": "As-Sa'di explains the same word through what it did to them. Qad alhathum dunyahum: their world had distracted them. They worked for it, took their comfort in it and enjoyed it, and al-amal, hope, distracted them from ihsan al-'amal, doing their deeds well. Then he closes with a definition: fa-hadha huwa t-tarafu lladhi dhammahumu llahu 'alayh, this is the luxury for which Allah blamed them. The sentence does not stop at the comfort. It names the distraction, the labour spent wholly on the world, and the hope that pushed good work aside.",
            "bn": "সা'দী একই শব্দ ব্যাখ্যা করেন তা তাদের সঙ্গে কী করেছিল, তা দিয়ে। কাদ আলহাতহুম দুনইয়াহুম: তাদের দুনিয়া তাদের গাফেল করে রেখেছিল। তারা দুনিয়ার জন্যই খেটেছে, তাতেই আরাম খুঁজেছে, তা-ই ভোগ করেছে। আর আল-আমাল, অর্থাৎ লম্বা আশা, তাদের ভুলিয়ে রেখেছিল ইহসানুল আমল থেকে, মানে সুন্দরভাবে আমল করা থেকে। তারপর তিনি একটি সংজ্ঞা দিয়ে শেষ করেন: ফাহাযা হুয়াত তারাফুল্লাযী যাম্মাহুমুল্লাহু আলাইহি, এটাই সেই বিলাসিতা, যার জন্য আল্লাহ তাদের নিন্দা করেছেন। তাঁর বাক্য আরামে এসে থেমে যায় না। তা নাম নেয় গাফলতির, পুরো শ্রম দুনিয়ায় ঢেলে দেওয়ার, আর সেই আশার, যা নেক আমলকে ঠেলে সরিয়ে দিয়েছিল।"
          },
          {
            "en": "The shape of as-Sa'di's last sentence matters: this, he says, is the luxury Allah blamed. He is marking out which taraf the verse condemns, the kind that took the place of guidance. Al-Muyassar's pairing points the same way, ease joined to turning from the messengers. Neither note says that comfort in itself is the sin. Both describe a comfort that became the whole of a life, so that what the messengers brought found no room in it.",
            "bn": "সা'দীর শেষ বাক্যের গড়নটা খেয়াল করার মতো: তিনি বলছেন, এটাই সেই বিলাসিতা, যার নিন্দা আল্লাহ করেছেন। তিনি আলাদা করে দেখিয়ে দিচ্ছেন আয়াতটি কোন তারাফের নিন্দা করছে। সেটা এমন আরাম, যা হিদায়াতের জায়গা দখল করে নিয়েছিল। মুয়াসসারের জোড়াও একই দিকে ইশারা করে, আরামের সঙ্গে রাসূলদের থেকে মুখ ফেরানো। কোনো টীকাই বলে না যে আরাম নিজেই গুনাহ। দুটি টীকাই এমন আরামের কথা বলে, যা গোটা জীবনটাই হয়ে উঠেছিল, ফলে রাসূলগণ যা এনেছিলেন তার জন্য সেখানে আর কোনো জায়গা ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Affluent Who Answered First",
          "bn": "সবার আগে জবাব দিল বিত্তবানেরা"
        },
        "p": [
          {
            "en": "The word recurs in the Qur'an, and its company is worth noticing. 34:34 says: We did not send into a city any warner except that its affluent, mutrafuha, said, indeed we disbelieve in that with which you were sent. 43:23 opens the same way, and there the affluent answer: we found our fathers upon a way, and we are following in their footsteps. In both verses it is the people of ease who speak first when a warner arrives, and what they say is a refusal.",
            "bn": "শব্দটি কুরআনে আরও এসেছে, আর কোন প্রসঙ্গে আসে তা লক্ষ করার মতো। ৩৪:৩৪ আয়াত বলে: যখনই কোনো জনপদে আমি সতর্ককারী পাঠিয়েছি, সেখানকার বিত্তবানেরা, মুতরাফূহা, বলেছে, তোমাদের যা দিয়ে পাঠানো হয়েছে আমরা তা অস্বীকার করি। ৪৩:২৩ আয়াতের শুরুও একই রকম। সেখানে বিত্তবানেরা জবাব দেয়: আমরা আমাদের বাপদাদাদের একটা পথের উপর পেয়েছি, আর আমরা তাদেরই পদচিহ্ন ধরে চলছি। দুই আয়াতেই সতর্ককারী আসার পর সবার আগে মুখ খোলে আরামে থাকা মানুষেরা, আর তাদের কথাটা হয় প্রত্যাখ্যান।"
          },
          {
            "en": "23:64 speaks of the moment when We seize their affluent ones with punishment, and at once they cry out for help. In these passages ease and the refusal of a warning sit side by side, which is the pairing Ibn Kathir and al-Muyassar draw in their notes on 56:45: comfort, and a turning away from what the messengers brought. These cross-references are this article's own gathering from the Qur'an's text; none of the tafsir notes on this verse cites them.",
            "bn": "২৩:৬৪ আয়াতে আছে সেই মুহূর্তের কথা, যখন আমি তাদের বিত্তবানদের আযাব দিয়ে পাকড়াও করি, আর সঙ্গে সঙ্গে তারা আর্তনাদ করে সাহায্য চাইতে থাকে। এসব আয়াতে আরাম আর সতর্কবাণী প্রত্যাখ্যান পাশাপাশি থাকে। ৫৬:৪৫ আয়াতের টীকায় ইবন কাসীর ও মুয়াসসার ঠিক এই জোড়াটাই দেখান: আরাম, আর রাসূলগণ যা এনেছিলেন তা থেকে মুখ ফেরানো। এই আয়াতগুলো এক জায়গায় আনা এ প্রবন্ধের নিজের কাজ, কুরআনের পাঠ থেকে। এ আয়াতের কোনো তাফসীরে এগুলোর উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Ruling on Anyone's Wealth",
          "bn": "কারও সম্পদের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the companions of the left as the text describes them, and it licenses nothing against any living person or community. It does not declare the wealthy to be people of the left, and it gives no one a label to fix on a neighbour, a class or a nation. The commentators' own definition points elsewhere: as-Sa'di places the blame on what ease did to them, distraction and good work deferred, not on the mere having of it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। বাম দিকের দলকে আয়াতটি সেভাবেই বর্ণনা করে, যেভাবে পাঠে আছে। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ধনীদের এটি বাম দিকের লোক বলে ঘোষণা করে না। প্রতিবেশী, কোনো শ্রেণি বা কোনো জাতির গায়ে সেঁটে দেওয়ার মতো কোনো তকমাও কাউকে দেয় না। তাফসীরকারদের নিজেদের সংজ্ঞাও অন্য দিকে ইশারা করে। সা'দী দোষ দেন আরাম তাদের সঙ্গে কী করেছিল তার উপর, গাফলতি আর নেক আমল পিছিয়ে রাখার উপর, শুধু আরাম থাকার উপর নয়।"
          },
          {
            "en": "None of the tafsir notes on this verse attaches a hadith to it. Ma'arif al-Qur'an's grouped text for this stretch speaks only about 56:39 and 56:40, the earlier and later generations, and the narration it cites belongs there, not here. What 56:45 offers on its own is a question that can still be answered. Its before that is, for the reader, now. The verse looks back on a life of ease from the far side of its end, while the reader still stands inside the ease itself.",
            "bn": "এ আয়াতের কোনো তাফসীরে এর সঙ্গে কোনো হাদীস যুক্ত করা হয়নি। এই অংশে মাআরিফুল কুরআনের একত্র আলোচনা শুধু ৫৬:৩৯ ও ৫৬:৪০ আয়াত নিয়ে, পূর্ববর্তী ও পরবর্তী প্রজন্মের প্রসঙ্গে। সেখানে উদ্ধৃত বর্ণনাটি সে আয়াতগুলোরই, এ আয়াতের নয়। ৫৬:৪৫ নিজে যা দেয়, তা এমন একটি প্রশ্ন, যার জবাব এখনো দেওয়া যায়। আয়াতের এই এর আগে, পাঠকের জন্য সেটা এখনই। আয়াতটি আরামের এক জীবনের দিকে তাকায় তার শেষের ওপার থেকে। পাঠক কিন্তু এখনো সেই আরামের ভেতরেই দাঁড়িয়ে আছেন।"
          },
          {
            "en": "So the verse is best turned on oneself. What ease have I been given, and what is it doing to me? Is it making me thankful and quicker to what the messengers brought, or has it become, in as-Sa'di's words, a world that distracts, with a hope of more time that keeps good work waiting? The companions of the left are described so that the reader can still choose differently, while the before that is still running.",
            "bn": "তাই আয়াতটি নিজের দিকেই ফেরানো ভালো। আমাকে কী আরাম দেওয়া হয়েছে, আর সেটা আমার সঙ্গে কী করছে? তা কি আমাকে শোকরগুজার করছে, রাসূল যা এনেছেন তার দিকে আরও তৎপর করছে? নাকি সা'দীর ভাষায় তা হয়ে উঠেছে গাফেল করে রাখা এক দুনিয়া, যেখানে আরও সময় আছে এই আশায় নেক আমল অপেক্ষায় পড়ে থাকে? বাম দিকের দলের বর্ণনা দেওয়া হয়েছে যাতে পাঠক এখনো অন্য পথ বেছে নিতে পারেন, যতক্ষণ এই এর আগের সময়টা চলছে।"
          }
        ]
      }
    ]
  },
  "56:47": {
    "sections": [
      {
        "h": {
          "en": "A Third Thing They Were",
          "bn": "তাদের সম্পর্কে তৃতীয় কথা"
        },
        "p": [
          {
            "en": "Wa-kanu yaquluna a-idha mitna wa-kunna turaban wa-'izaman a-inna la-mab'uthun: and they used to say, when we die and become dust and bones, are we indeed to be resurrected? The verse has nine Arabic words, and most of them are a quotation. The speakers are the companions of the left, the group whose name the surah asked about in 56:41 and whose torment 56:42 to 56:44 describe: scorching wind, scalding water and a shade of black smoke. Then three verses turn back to their life before, and each begins with the verb kanu, they were.",
            "bn": "ওয়া কানূ ইয়াকূলূনা আইযা মিতনা ওয়া কুন্না তুরাবাও ওয়া ইযামান আইন্না লামাবঊসূন: আর তারা বলত, আমরা যখন মরে যাব আর মাটি ও হাড় হয়ে যাব, তখন কি সত্যিই আমাদের আবার ওঠানো হবে? আয়াতে আরবি শব্দ নয়টি, তার বেশির ভাগই কারও মুখের উদ্ধৃতি। বক্তারা বাম দিকের দল। ৫৬:৪১ আয়াতে সূরা তাদের নাম নিয়েই প্রশ্ন তুলেছিল, আর ৫৬:৪২ থেকে ৫৬:৪৪ আয়াতে এসেছে তাদের আযাব: আগুনে হাওয়া, ফুটন্ত পানি, কালো ধোঁয়ার ছায়া। এরপর তিনটি আয়াত ফিরে যায় তাদের আগের জীবনে। তিনটিরই শুরু একই ক্রিয়া দিয়ে: কানূ, তারা ছিল।"
          },
          {
            "en": "Ibn Kathir's English abridgement introduces 56:45 with the words that Allah then stated they deserve this end. They indulged in luxury, he writes, enjoying life's pleasures and satisfying their lusts in the life of the world, all the while ignoring what the Messengers brought to them. On 56:46 he reports that the great sin in which they persisted means idolatry, according to Ibn Abbas and others; that gloss belongs to 56:46 and is left there. Then 56:47 adds a third thing about them, and this time it is something they said.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৬:৪৫ আয়াতের আলোচনা শুরু করে এ কথায়: এরপর আল্লাহ জানালেন, তারা এ পরিণতিরই যোগ্য। তাঁর ভাষায়, দুনিয়ার জীবনে তারা ভোগবিলাসে মজে ছিল, মজা লুটত আর কামনা মেটাত, অথচ রাসূলরা যা নিয়ে এসেছিলেন তার দিকে ফিরেও তাকাত না। ৫৬:৪৬ আয়াতে যে বড় গুনাহে তারা অটল ছিল, ইবন আব্বাস ও অন্যদের সূত্রে তিনি তার অর্থ বলেন শিরক। সে ব্যাখ্যা ৫৬:৪৬ আয়াতের, সেখানেই থাক। ৫৬:৪৭ আয়াত তাদের সম্পর্কে তৃতীয় একটি কথা যোগ করে, আর এবার সেটা তাদের মুখের কথা।"
          },
          {
            "en": "The same abridgement quotes 56:47 and 56:48 as one sentence and comments in one line: they said this while denying and rejecting the idea that resurrection will ever occur. Ibn Kathir's Arabic note on 56:47 is shorter still. They say it, he writes, mukadhdhibina bihi mustab'idina li-wuqu'ih: denying it, and deeming its occurrence far-off. Those two ideas, denial and distance, run through nearly every note consulted for this verse, and the sections below follow them one commentator at a time.",
            "bn": "একই সংক্ষিপ্ত তাফসীর ৫৬:৪৭ ও ৫৬:৪৮ আয়াতকে একটি বাক্য হিসেবে উদ্ধৃত করে, আর মন্তব্য করে এক লাইনে: পুনরুত্থান কখনো ঘটবে, এ ধারণাকে অস্বীকার ও প্রত্যাখ্যান করেই তারা কথাটা বলত। ৫৬:৪৭ আয়াতে ইবন কাসীরের আরবি টীকা আরও ছোট। তিনি লেখেন, তারা কথাটা বলে মুকাযযিবীনা বিহী মুসতাবইদীনা লিউকূইহ: একে মিথ্যা বলে, আর এর ঘটাকে দূরের অসম্ভব ব্যাপার মনে করে। অস্বীকার আর দূরত্ব, এ দুটি ধারণা এ আয়াতের জন্য আনা প্রায় সব টীকাতেই আছে। নিচের অংশগুলো একে একে তাফসীরকারদের ধরে সেগুলো দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Graves, Dust and Crumbling Bones",
          "bn": "কবর, মাটি আর ঝুরঝুরে হাড়"
        },
        "p": [
          {
            "en": "The sentence sets out the stages it doubts. Idha mitna: when we have died. Wa-kunna turaban wa-'izaman: and have become dust and bones. Then the question: a-inna la-mab'uthun, shall we indeed be raised? At-Tabari opens his note by naming the attitude behind the words. They said it, he writes, kufran minhum bil-ba'th, out of disbelief in the raising, wa-inkaran li-ihya'i Allahi khalqahu min ba'di mamatihim: and in denial that Allah gives life to His creation after their death.",
            "bn": "বাক্যটি যে ধাপগুলো নিয়ে সন্দেহ করে, সেগুলো একে একে বলে দেয়। ইযা মিতনা: যখন আমরা মরে যাব। ওয়া কুন্না তুরাবাও ওয়া ইযামা: আর মাটি ও হাড় হয়ে যাব। তারপর প্রশ্ন: আইন্না লামাবঊসূন, সত্যিই কি আমাদের ওঠানো হবে? তাবারী টীকার শুরুতেই কথার পেছনের মনোভাবটা ধরিয়ে দেন। তাঁর ভাষায়, তারা এ কথা বলত কুফরান মিনহুম বিলবাস, পুনরুত্থানে অবিশ্বাস থেকে। আর ইনকারান লিইহইয়াইল্লাহি খালকাহূ মিম বাদি মামাতিহিম: মৃত্যুর পর আল্লাহ তাঁর সৃষ্টিকে আবার জীবন দেবেন, এ কথা অস্বীকার করে।"
          },
          {
            "en": "He then restates their question in fuller words: a-idha kunna turaban fi quburina min ba'di mamatina, wa-'izaman nakhira, a-inna la-mab'uthuna minha ahya'an kama kunna qabla l-mamat? When we are dust in our graves after our death, and crumbling bones, shall we be raised from them alive, as we were before death? Two details are his: the graves, and the word nakhira, crumbling. His last phrase names exactly what they denied. It was not some vague survival, but a return to life, alive as they had been.",
            "bn": "তারপর তিনি তাদের প্রশ্নটা আরও খুলে বলেন: আইযা কুন্না তুরাবান ফী কুবূরিনা মিম বাদি মামাতিনা, ওয়া ইযামান নাখিরাহ, আইন্না লামাবঊসূনা মিনহা আহইয়াআন কামা কুন্না কাবলাল মামাত? মৃত্যুর পর আমরা যখন কবরে মাটি হয়ে যাব, হাড়গুলো হবে ঝুরঝুরে, তখন কি সেখান থেকে আমাদের জীবিত ওঠানো হবে, মৃত্যুর আগে যেমন ছিলাম তেমন? কবর আর নাখিরাহ, মানে ঝুরঝুরে, এ দুটি তাঁর যোগ করা। শেষ অংশে তিনি ঠিক কোন জিনিসটা তারা অস্বীকার করত তা বলে দেন। কোনো ঝাপসা টিকে থাকা নয়, বরং আগের মতোই জীবিত হয়ে ফেরা।"
          },
          {
            "en": "The Muyassar puts the question first: a-nub'athu idha mitna wa-sirna turaban wa-'izaman baliya? Shall we be raised when we have died and become dust and worn-out bones? Its word for the bones, baliya, means worn out and decayed. As-Sa'di uses a verb from the same root for the speakers themselves: wa-qad balina, when we have decayed. At-Tabari, the Muyassar and as-Sa'di all describe a body that has come apart, and in each of them the doubt is voiced from that point.",
            "bn": "মুয়াসসার প্রশ্নটাকে সামনে নিয়ে আসে: আনুবআসু ইযা মিতনা ওয়া সিরনা তুরাবাও ওয়া ইযামান বালিয়াহ? আমরা মরে মাটি আর জীর্ণ হাড় হয়ে গেলে কি আমাদের ওঠানো হবে? হাড়ের জন্য তার শব্দ বালিয়াহ, যার অর্থ জীর্ণ, ক্ষয়ে যাওয়া। সা'দী একই ধাতুর ক্রিয়া ব্যবহার করেন বক্তাদের নিজেদের জন্যই: ওয়া কাদ বালীনা, যখন আমরা পচে-গলে গেছি। তাবারী, মুয়াসসার আর সা'দী, তিনজনের বর্ণনাতেই দেহটা ভেঙেচুরে শেষ। সন্দেহের কথাটা উচ্চারিত হয় ঠিক সেখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Once or Twice",
          "bn": "প্রশ্ন একবার, না দুবার"
        },
        "p": [
          {
            "en": "Al-Baghawi's note on this verse gives no gloss of its meaning. It records only how the verse is read. The sentence has two points where a question can fall: a-idha at the start, and a-inna before the word for being raised. He reports that Abu Ja'far, Nafi', al-Kisa'i and Ya'qub read a-idha as a question and inna without the question, while the others read the question in both places. The difference lies in that second word, and in nothing else he mentions.",
            "bn": "এ আয়াতে বাগাভীর টীকায় অর্থের কোনো ব্যাখ্যা নেই। আছে শুধু আয়াতটি কীভাবে পড়া হয়, তার বিবরণ। বাক্যে প্রশ্ন বসতে পারে দুই জায়গায়: শুরুতে আইযা, আর ওঠানোর শব্দের আগে আইন্না। তিনি জানান, আবু জাফর, নাফে', কিসাঈ ও ইয়াকুব আইযা পড়েন প্রশ্নবোধক রূপে, আর ইন্না পড়েন প্রশ্ন ছাড়া। বাকিরা দুই জায়গাতেই প্রশ্ন রেখে পড়েন। তিনি যতটুকু বলেন, পার্থক্য কেবল ওই দ্বিতীয় শব্দে, আর কিছুতে নয়।"
          },
          {
            "en": "The Arabic printed on this site, a-idha and then a-inna, carries the question in both places, which matches al-Baghawi's second group. He sets the two readings side by side and does not prefer either. He also says nothing about a difference of meaning between them, and none of the other notes consulted for this verse discusses the variant at all. So the article draws nothing further from it. What the commentators do discuss is the attitude behind the words, and that is the subject of the next section.",
            "bn": "এই সাইটে ছাপা আরবি পাঠে আছে আইযা, তারপর আইন্না, অর্থাৎ দুই জায়গাতেই প্রশ্ন। বাগাভীর দ্বিতীয় দলের পাঠের সঙ্গে এটাই মেলে। তিনি দুটি পাঠ পাশাপাশি রাখেন, কোনোটাকে অগ্রাধিকার দেন না। দুই পাঠে অর্থের কোনো তফাত হয় কি না, সে বিষয়েও তিনি কিছু বলেন না। এ আয়াতের জন্য আনা অন্য কোনো টীকাও এ পাঠভেদ নিয়ে আলোচনা করে না। তাই এ লেখা এখান থেকে আর কিছু টানে না। তাফসীরকারেরা যা নিয়ে কথা বলেন, তা হলো এ কথার পেছনের মনোভাব। পরের অংশ সেটা নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pushed Too Far to Happen",
          "bn": "এত দূরে যে ঘটবেই না"
        },
        "p": [
          {
            "en": "Al-Qurtubi's whole note on the verse is a single sentence: hadha istib'adun minhum li-amri l-ba'thi wa-takdhibun lahu. This is their deeming the matter of the raising far-off, and a denial of it. The Muyassar ends its note with the same sentence, word for word. Istib'ad comes from the root of distance, and here it means treating something as too remote ever to happen. The speakers do not argue against the raising. They hold it at arm's length until it looks impossible.",
            "bn": "আয়াতটির উপর কুরতুবীর পুরো টীকা একটিমাত্র বাক্য: হাযা ইসতিবআদুম মিনহুম লিআমরিল বাসি ওয়া তাকযীবুল লাহু। এটা পুনরুত্থানের ব্যাপারটাকে তাদের দূরের জিনিস ভাবা, আর একে মিথ্যা বলা। মুয়াসসারের টীকাও শেষ হয় হুবহু এই বাক্যে। ইসতিবআদ এসেছে দূরত্ব বোঝানো ধাতু থেকে। এখানে এর মানে কোনো কিছুকে এত দূরের ভাবা যে তা কোনোদিন ঘটবে বলেই মনে হয় না। বক্তারা পুনরুত্থানের বিরুদ্ধে যুক্তি সাজায় না। ব্যাপারটাকে দূরে সরিয়ে রাখে, যতক্ষণ না সেটা অসম্ভব দেখায়।"
          },
          {
            "en": "The pairing recurs across the notes. Ibn Kathir has mukadhdhibina and mustab'idina, denying and deeming far-off. As-Sa'di writes kanu yunkiruna l-ba'th, fa-yaquluna stib'adan li-wuqu'ih: they used to deny the raising, and so they would say this as deeming its occurrence far-off. At-Tabari has kufr and inkar, disbelief and denial. None of the notes consulted here reads the question as a sincere inquiry. Nor does any of them attach an occasion of revelation to the verse or name a particular speaker in history.",
            "bn": "টীকাগুলোতে এই জোড়া বারবার ফিরে আসে। ইবন কাসীরে আছে মুকাযযিবীনা আর মুসতাবইদীনা, মিথ্যা বলা আর দূরের ভাবা। সা'দী লেখেন কানূ ইউনকিরূনাল বাস, ফাইয়াকূলূনাসতিবআদান লিউকূইহ: তারা পুনরুত্থান অস্বীকার করত, তাই এর ঘটে যাওয়াকে বহু দূরের ব্যাপার ভেবে এ কথা বলত। তাবারীতে আছে কুফর আর ইনকার, অবিশ্বাস আর অস্বীকার। এখানে আনা কোনো টীকাই প্রশ্নটাকে সত্যিকারের জিজ্ঞাসা হিসেবে পড়ে না। কোনোটি আয়াতের সঙ্গে শানে নুযূলও জোড়ে না, ইতিহাসের নির্দিষ্ট কোনো বক্তার নামও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Whether to How",
          "bn": "হবে কি না থেকে কীভাবে"
        },
        "p": [
          {
            "en": "As-Sa'di restates the question with a different opening word: kayfa nub'athu ba'da mawtina wa-qad balina, fa-kunna turaban wa-'izaman? How shall we be raised after our death, when we have decayed and become dust and bones? His paraphrase turns their whether into a how, the question of someone who cannot picture the thing at all. In the text as consulted, a bracketed phrase follows: hadha mina l-muhal, this is among the impossible. The brackets stand in the printed text, and it does not say who added them, so the phrase is reported here exactly as it stands.",
            "bn": "সা'দী প্রশ্নটা নতুন করে বলেন ভিন্ন একটি শব্দ দিয়ে শুরু করে: কাইফা নুবআসু বাদা মাওতিনা ওয়া কাদ বালীনা, ফাকুন্না তুরাবাও ওয়া ইযামা? মৃত্যুর পর আমরা যখন পচে-গলে মাটি আর হাড় হয়ে গেছি, তখন কীভাবে আমাদের ওঠানো হবে? তাঁর ব্যাখ্যায় তাদের 'হবে কি না' হয়ে যায় 'কীভাবে'। এ প্রশ্ন এমন মানুষের, যে জিনিসটা কল্পনাই করতে পারে না। যে পাঠ আনা হয়েছে, তাতে এরপর বন্ধনীর ভেতর একটি বাক্যাংশ: হাযা মিনাল মুহাল, এটা অসম্ভব ব্যাপারগুলোর একটি। বন্ধনী ছাপা পাঠেই আছে, কে যোগ করেছেন তা বলা নেই। তাই কথাটা এখানে হুবহু যেমন আছে তেমনই রাখা হলো।"
          },
          {
            "en": "As-Sa'di also quotes 56:47 together with 56:48 and then repeats the closing words: a-inna la-mab'uthun, a-wa-aba'una l-awwalun, shall we indeed be raised, and our forefathers of old too? Ibn Kathir's English abridgement likewise quotes the two verses as one sentence. The forefathers belong to 56:48, and the study of that verse belongs there. For this verse it is enough to see that both commentators hear one continuous speech, and that the doubt reaches back beyond the speakers to the generations before them.",
            "bn": "সা'দী ৫৬:৪৭ আয়াতকে ৫৬:৪৮ আয়াতের সঙ্গে মিলিয়ে উদ্ধৃত করেন, তারপর শেষ কথাগুলো আবার বলেন: আইন্না লামাবঊসূন, আওয়া আবাউনাল আওয়ালূন? সত্যিই কি আমাদের ওঠানো হবে, আর আমাদের আগের বাপদাদাদেরও? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও দুটি আয়াতকে এক বাক্য হিসেবে উদ্ধৃত করে। বাপদাদাদের কথা ৫৬:৪৮ আয়াতের, তার আলোচনাও সেখানেই। এ আয়াতের জন্য এটুকু দেখাই যথেষ্ট যে দুজন তাফসীরকারই একে একটানা এক বক্তব্য হিসেবে শোনেন। আর সন্দেহটা বক্তাদের ছাড়িয়ে পৌঁছে যায় তাদের আগের প্রজন্ম পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered at Once",
          "bn": "জবাব আসে সঙ্গে সঙ্গে"
        },
        "p": [
          {
            "en": "The surah does not leave the question hanging. In 56:49 and 56:50 comes a command: say, the former and the later peoples are to be gathered for the appointment of a known Day. Ibn Kathir's English abridgement explains it as an instruction to the Prophet ﷺ to say that the earlier and later generations of the Children of Adam will be gathered for the Day of Resurrection, and that none of them will be left out. That time, he adds, is precisely set and will come neither late nor early.",
            "bn": "সূরা প্রশ্নটাকে ঝুলিয়ে রাখে না। ৫৬:৪৯ ও ৫৬:৫০ আয়াতে আসে আদেশ: বলুন, আগের ও পরের সবাইকে অবশ্যই একত্র করা হবে এক নির্দিষ্ট দিনের নির্ধারিত সময়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর ব্যাখ্যায় বলে, নবী ﷺ-কে বলতে বলা হচ্ছে যে আদম সন্তানদের আগের ও পরের সব প্রজন্মকে কিয়ামতের দিন একত্র করা হবে, একজনও বাদ পড়বে না। তিনি যোগ করেন, সে সময় একেবারে নির্ধারিত। তা দেরিতেও আসবে না, আগেও না।"
          },
          {
            "en": "Those verses have their own study, and here they serve only as the frame. The order is what matters for this verse: the doubters add their forefathers of old to the question, and the reply begins with the former and the later together. Further on, from 56:57 to 56:62, the surah sets out an argument from the first creation, which the article on 56:60 treats as a single argument running across six verses. That argument belongs to those verses and is not drawn into this one.",
            "bn": "ওই আয়াতগুলোর নিজস্ব আলোচনা আছে, এখানে সেগুলো কেবল কাঠামো হিসেবে আসে। এ আয়াতের জন্য জরুরি হলো ক্রমটা। সন্দেহকারীরা প্রশ্নের সঙ্গে তাদের পূর্বপুরুষদেরও জুড়ে দেয়, আর জবাব শুরুই হয় আগের ও পরের সবাইকে একসঙ্গে ধরে। আরও সামনে, ৫৬:৫৭ থেকে ৫৬:৬২ আয়াতে, সূরা প্রথম সৃষ্টি থেকে একটি যুক্তি দাঁড় করায়। ৫৬:৬০ আয়াতের লেখায় সেটাকে ছয়টি আয়াত জুড়ে চলা একটিই যুক্তি হিসেবে দেখা হয়েছে। সে যুক্তি ওই আয়াতগুলোর, এখানে টানা হচ্ছে না।"
          },
          {
            "en": "Two absences should be stated. Ma'arif al-Qur'an's note for the group from 56:39 to 56:48 speaks only to the earlier and later companies of 56:39 and 56:40, and says nothing about this verse, so nothing from it is used here. The hadith it cites in that note concerns a group of the Ummah remaining on the truth, which is not attached to 56:47. No note consulted for this verse attaches a hadith to it, so none is quoted. The verse is read here through its words and its commentators alone.",
            "bn": "দুটি জিনিস এখানে নেই, সেটা বলে রাখা দরকার। ৫৬:৩৯ থেকে ৫৬:৪৮ পর্যন্ত আয়াতগুচ্ছের টীকায় মাআরিফুল কুরআন কথা বলে শুধু ৫৬:৩৯ ও ৫৬:৪০ আয়াতের আগের ও পরের দল নিয়ে। এ আয়াত নিয়ে তাতে কিছু নেই, তাই সেখান থেকে কিছু নেওয়া হয়নি। ওই টীকায় যে হাদিস আছে, তা উম্মাহর একটি দলের সত্যের উপর টিকে থাকা নিয়ে। ৫৬:৪৭ আয়াতের সঙ্গে তার কোনো যোগ নেই। এ আয়াতের জন্য আনা কোনো টীকা এর সঙ্গে কোনো হাদিস জোড়েনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। আয়াতটি এখানে পড়া হলো শুধু এর শব্দ আর তাফসীরকারদের ব্যাখ্যা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Words, No One Else's",
          "bn": "তাদের কথা, অন্য কারও নয়"
        },
        "p": [
          {
            "en": "Because the verse quotes a condemned group, one thing must be said plainly. The verse speaks only of what it names: the companions of the left, quoted in their denial, whose end the surrounding verses set out. It licenses nothing against any living person or community. It names no nation, sect, family or party, and no reader has warrant to point at anyone alive today and call them these deniers. The commentators consulted here speak of the companions of the left and the Fire, and none applies the quotation to a group in this world.",
            "bn": "আয়াতটি যেহেতু শাস্তিপ্রাপ্ত এক দলের কথা উদ্ধৃত করে, একটা কথা সোজাসুজি বলা দরকার। আয়াত বর্ণনা করে কেবল তা-ই, যা আয়াতে আছে: বাম দিকের দল, তাদের অস্বীকারের কথাসহ, যাদের পরিণতি আশপাশের আয়াতগুলো খুলে বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এতে কোনো জাতি, মাযহাব, পরিবার বা দলের নাম নেই। আজ বেঁচে থাকা কারও দিকে আঙুল তুলে তাকে এই অস্বীকারকারীদের একজন বলার অধিকার কোনো পাঠকের নেই। এখানে আনা তাফসীরকারেরা কথা বলেন বাম দিকের দল আর জাহান্নাম নিয়ে। তাঁদের কেউ এ উদ্ধৃতি দুনিয়ার কোনো দলের উপর চাপাননি।"
          },
          {
            "en": "The surah itself models a different response. When the question is voiced, the reply in 56:49 is a command to say something, and further on comes an argument. Someone who hears a doubt about the return today, from a friend, a student or their own heart, is not looking at the companions of the left. The verse asks the reader to recognise the habit of pushing the raising far away, and to watch for it in themselves first, not to sort the people around them into the saved and the lost.",
            "bn": "সূরা নিজেই অন্য রকম জবাবের নমুনা দেখায়। প্রশ্নটা ওঠার পর ৫৬:৪৯ আয়াতে জবাব আসে কিছু বলার আদেশ হিসেবে, আর আরও সামনে আসে যুক্তি। আজ বন্ধু, ছাত্র কিংবা নিজের মন থেকে আখিরাত নিয়ে কোনো সন্দেহের কথা কানে এলে, মনে রাখতে হবে, সামনে বাম দিকের দলের কেউ দাঁড়িয়ে নেই। আয়াত পাঠককে বলে পুনরুত্থানকে দূরে ঠেলে দেওয়ার অভ্যাসটা চিনতে, আর সবার আগে নিজের ভেতরে সেটা খুঁজতে। চারপাশের মানুষকে নাজাত পাওয়া আর হতভাগা, এ দুই ভাগে ভাগ করা পাঠকের কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Return Feels Remote",
          "bn": "ফেরার দিন যখন দূরে মনে হয়"
        },
        "p": [
          {
            "en": "The word the commentators share, istib'ad, names something a person can do without ever speaking the words of this verse. A believer would not say that the raising is impossible. Yet the same distancing can live in a schedule that has no room for preparing, in a comfort that makes the meeting with Allah feel like someone else's concern, in the thought that there is always time later. The verse's frame shows how the three belong together: luxury, persistence in wrong, and a return kept far away.",
            "bn": "তাফসীরকারেরা সবাই যে শব্দটি ব্যবহার করেন, সেই ইসতিবআদ এমন একটা কাজের নাম, যা এ আয়াতের কথাগুলো মুখে না এনেও করা যায়। একজন মুমিন বলবে না যে পুনরুত্থান অসম্ভব। তবু দূরে সরিয়ে রাখার সেই একই ভাব লুকিয়ে থাকতে পারে এমন দৈনিক রুটিনে, যেখানে প্রস্তুতির কোনো জায়গা নেই। থাকতে পারে এমন আরামে, যা আল্লাহর সঙ্গে সাক্ষাৎকে অন্য কারও চিন্তা বানিয়ে দেয়। কিংবা এই ভাবনায় যে পরে তো সময় আছেই। আয়াতের আশপাশ দেখায় তিনটি কীভাবে একসঙ্গে চলে: ভোগবিলাস, অন্যায়ে অটল থাকা, আর ফেরার দিনকে দূরে রাখা।"
          },
          {
            "en": "At-Tabari's paraphrase ended on the words ahya'an kama kunna, alive as we were. That is the claim the speakers could not accept, and it is the claim the reader is invited to take seriously: to be raised whole, as yourself, and to answer for what you did. The surah asked about the companions of the left in 56:41 while there is still time to answer with deeds. Their own words in 56:47 show the habit that led them there. The fitting response is to bring that day near, in practice as well as in belief.",
            "bn": "তাবারীর ব্যাখ্যা শেষ হয়েছিল আহইয়াআন কামা কুন্না কথাটায়, আগের মতোই জীবিত। বক্তারা ঠিক এই কথাটাই মেনে নিতে পারেনি। আর পাঠককে ডাকা হচ্ছে এই কথাটাকেই গুরুত্ব দিতে: পুরোপুরি নিজের মতো করেই আবার ওঠানো হবে, আর নিজের কাজের হিসাব দিতে হবে। ৫৬:৪১ আয়াতে সূরা বাম দিকের দল নিয়ে প্রশ্ন তুলেছে এমন সময়ে, যখন আমল দিয়ে জবাব দেওয়ার সময় এখনো হাতে আছে। ৫৬:৪৭ আয়াতে তাদের নিজেদের কথাই দেখায়, কোন অভ্যাস তাদের সেখানে নিয়ে গেছে। সঠিক জবাব হলো সেই দিনটাকে কাছে টেনে আনা, বিশ্বাসে যেমন, তেমনি রোজকার আমলে।"
          }
        ]
      }
    ]
  },
  "56:49": {
    "sections": [
      {
        "h": {
          "en": "The Reply Opens With Qul",
          "bn": "জবাবের শুরু কুল দিয়ে"
        },
        "p": [
          {
            "en": "Qul inna l-awwalina wa-l-akhirin: say, indeed the former and the later peoples. The verse has four Arabic words: the command qul, the particle inna, and a pair of plurals joined by wa, and. It has no predicate of its own. What is said about the former and the later arrives in 56:50, which completes the sentence: they are to be gathered for the appointment of a known Day. The verse follows straight on from the deniers' words quoted in 56:47 and 56:48. Those verses have their own studies; this article stays with the four words and their completion.",
            "bn": "কুল ইন্নাল আওয়ালীনা ওয়াল আখিরীন: বলো, নিশ্চয় পূর্ববর্তী আর পরবর্তী লোকেরা। আয়াতে আরবি শব্দ মাত্র চারটি। আদেশসূচক কুল, অব্যয় ইন্না, আর ওয়া (এবং) দিয়ে জোড়া দুটি বহুবচন। আয়াতের নিজের কোনো বিধেয় নেই। পূর্ববর্তী আর পরবর্তীদের সম্পর্কে আসল কথাটা আসে ৫৬:৫০ আয়াতে, সেখানেই বাক্য শেষ হয়: তাদের একত্র করা হবে এক জানা দিনের নির্ধারিত সময়ে। ঠিক আগে ৫৬:৪৭ ও ৫৬:৪৮ আয়াতে অস্বীকারকারীদের কথা উদ্ধৃত হয়েছে, আর এ আয়াত সরাসরি তার পরেই আসে। সেই আয়াতগুলোর আলাদা আলোচনা আছে। এখানে আলোচনা থাকবে এই চারটি শব্দ আর তাদের পূর্ণতা নিয়ে।"
          },
          {
            "en": "The commentators agree on who speaks and to whom. At-Tabari opens: yaqulu Allahu li-nabiyyihi Muhammad ﷺ: qul ya Muhammad li-ha'ula', Allah says to His Prophet Muhammad ﷺ: say, O Muhammad, to these people. Al-Qurtubi writes qul lahum ya Muhammad, say to them, O Muhammad, and the Muyassar qul lahum, ayyuha r-rasul, say to them, O Messenger. As-Sa'di names the kind of speech that follows: jawaban lahum wa-raddan 'alayhim, an answer to them and a refutation of them. The command is given to the Prophet ﷺ, and its words are aimed at those just quoted.",
            "bn": "কে বলছেন আর কাকে বলছেন, এ নিয়ে তাফসীরকারেরা একমত। তাবারী শুরু করেন এভাবে: ইয়াকূলুল্লাহু লি নাবিয়্যিহী মুহাম্মাদ ﷺ: কুল ইয়া মুহাম্মাদু লি হাউলা। অর্থাৎ আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, এদের বলে দাও। কুরতুবী লেখেন কুল লাহুম ইয়া মুহাম্মাদ, হে মুহাম্মাদ, তাদের বলো। মুয়াসসারে আছে কুল লাহুম আইয়ুহার রাসূল, হে রাসূল, তাদের বলুন। সা'দী জানিয়ে দেন পরের কথাটা কোন ধরনের: জাওয়াবান লাহুম ওয়া রাদ্দান আলাইহিম, তাদের জবাব, আর তাদের কথার খণ্ডন। আদেশ পেলেন নবী ﷺ, আর কথাগুলোর লক্ষ্য ঠিক আগে যাদের কথা উদ্ধৃত হলো তারাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Last Word, Given Back",
          "bn": "তাদের শেষ শব্দটাই ফেরত এল"
        },
        "p": [
          {
            "en": "Read the two verses as one exchange and a detail of wording stands out. The deniers' words in 56:48 end a-wa-aba'una l-awwalun: and our forefathers, the former ones? Their last word is al-awwalun. The reply's first noun is the same word, al-awwalina. Only its ending has changed, from -una to -ina, because it now stands as the subject of inna, which takes that case. None of the commentaries fetched for this verse remarks on the echo. It is noted here from the wording alone, and anyone can check it against the two verses.",
            "bn": "দুটি আয়াতকে একটানা কথোপকথন হিসেবে পড়লে শব্দের একটা খুঁটিনাটি চোখে পড়ে। ৫৬:৪৮ আয়াতে অস্বীকারকারীদের কথা শেষ হয় আওয়া আবাউনাল আওয়ালূন দিয়ে: আর আমাদের আগের বাপদাদারাও? তাদের মুখের শেষ শব্দ আল-আওয়ালূন। জবাবের প্রথম বিশেষ্যও ঠিক সেই শব্দ, আল-আওয়ালীন। বদলেছে শুধু শেষাংশ, ঊন থেকে ঈন। কারণ শব্দটা এখন ইন্নার উদ্দেশ্য, আর ইন্না তার উদ্দেশ্যকে এই রূপেই চায়। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এই প্রতিধ্বনির কথা বলেনি। কথাটা এখানে বলা হলো শুধু শব্দ দেখে। যে কেউ দুই আয়াত মিলিয়ে নিজেই যাচাই করতে পারেন।"
          },
          {
            "en": "Then comes wa-l-akhirin, and the later ones, a word the deniers had not used. Their question named two parties: themselves, who expected to become dust and bones, and their fathers before them. The reply keeps their word for the fathers and sets its natural partner beside it. The first and the later together cover the whole line of people, so the reply is wider than the question. This too is a reading of the wording, not a claim any fetched mufassir makes, though their glosses, set out below, all point the same way.",
            "bn": "তারপর আসে ওয়াল আখিরীন, আর পরবর্তীরা। এ শব্দ অস্বীকারকারীরা বলেনি। তাদের প্রশ্নে ছিল দুই পক্ষ: তারা নিজেরা, যারা ভাবত মাটি আর হাড় হয়ে যাবে, আর তাদের আগের বাপদাদারা। জবাব বাপদাদাদের জন্য তাদেরই শব্দটা রেখে দেয়, তারপর পাশে বসায় তার স্বাভাবিক জুটি। আগের আর পরের মিলে মানুষের পুরো ধারাটাই ধরা পড়ে। ফলে জবাবটা প্রশ্নের চেয়ে বড়। এটাও শব্দের ওপর দাঁড়ানো একটা পাঠ, সংগৃহীত কোনো মুফাসসিরের দাবি নয়। তবে নিচে তাঁদের যে ব্যাখ্যাগুলো আসছে, সবই একই দিকে ইঙ্গিত করে।"
          },
          {
            "en": "A second echo sits in the frame of the sentence. In 56:47 the deniers asked a-inna la-mab'uthun, are we indeed to be raised: the question particle a-, then inna, then la- fixed to the predicate. The reply across 56:49 and 56:50 is built the same way, inna at the start and la- on la-majmu'un, without the question particle. Their sentence asked; the answer states, in the frame of their own question. This too is an observation from the text, offered as such, and not the view of any commentator.",
            "bn": "বাক্যের কাঠামোতেও আরেকটা প্রতিধ্বনি আছে। ৫৬:৪৭ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করেছিল আইন্না লা মাবঊসূন, আমাদের কি সত্যিই ওঠানো হবে? শুরুতে প্রশ্নবোধক আ, তারপর ইন্না, তারপর বিধেয়ের গায়ে লাগানো লা। ৫৬:৪৯ ও ৫৬:৫০ জুড়ে জবাবটাও গড়া একই ছাঁচে। শুরুতে ইন্না, আর লা মাজমূঊন শব্দে লা। শুধু প্রশ্নবোধক আ-টা নেই। তাদের বাক্য প্রশ্ন করেছিল। জবাব তাদেরই প্রশ্নের ছাঁচে সোজা ঘোষণা দেয়। এটাও পাঠ থেকে করা একটা পর্যবেক্ষণ, সেভাবেই বলা হলো। কোনো তাফসীরকারের মত হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Fathers First, Then You",
          "bn": "আগে বাপদাদা, তারপর তোমরা"
        },
        "p": [
          {
            "en": "At-Tabari and al-Qurtubi read the pair through the question it answers. At-Tabari writes: inna l-awwalina min aba'ikum wa-l-akhirina minkum wa-min ghayrikum, indeed the first of your forefathers, and the last, from you and from others. Al-Qurtubi's note is nearly the same sentence: inna l-awwalina min aba'ikum wa-l-akhirina minkum, the first of your forefathers and the last of you. In both, al-awwalin are the fathers the deniers named in 56:48, and al-akhirin begins with the speakers themselves.",
            "bn": "তাবারী আর কুরতুবী জোড়াটা পড়েন যে প্রশ্নের জবাবে তা এসেছে, সেই প্রশ্নের আলোয়। তাবারী লেখেন: ইন্নাল আওয়ালীনা মিন আবাইকুম, ওয়াল আখিরীনা মিনকুম ওয়া মিন গাইরিকুম। অর্থাৎ তোমাদের বাপদাদাদের মধ্যে যারা প্রথম, আর তোমাদের ও অন্যদের মধ্যে যারা শেষ। কুরতুবীর টীকাও প্রায় একই বাক্য: ইন্নাল আওয়ালীনা মিন আবাইকুম ওয়াল আখিরীনা মিনকুম, তোমাদের বাপদাদাদের প্রথম জন আর তোমাদের শেষ জন। দুজনের কাছেই আল-আওয়ালীন মানে ৫৬:৪৮ আয়াতে অস্বীকারকারীরা যে বাপদাদাদের কথা তুলেছিল, তারাই। আর আল-আখিরীনের শুরু বক্তারা নিজেরা।"
          },
          {
            "en": "The two glosses differ by a short phrase. At-Tabari adds wa-min ghayrikum, and from others, so his later ones reach past the circle of the questioners to people beyond them. Al-Qurtubi's sentence ends at minkum, from you. Neither writer argues the point, and nothing in the fetched text sets the two against each other. Read side by side, they show the reply meeting the deniers where they stood: the fathers they doubted would rise are counted first, and the doubters themselves are counted next.",
            "bn": "দুই ব্যাখ্যার পার্থক্য ছোট্ট একটা বাক্যাংশে। তাবারী যোগ করেন ওয়া মিন গাইরিকুম, আর অন্যদের মধ্য থেকেও। তাই তাঁর পরবর্তীরা প্রশ্নকারীদের গণ্ডি ছাড়িয়ে আরও মানুষ পর্যন্ত পৌঁছায়। কুরতুবীর বাক্য থামে মিনকুম-এ, তোমাদের মধ্য থেকে। কেউই এ নিয়ে তর্ক তোলেননি, আর সংগৃহীত লেখায় দুটিকে পরস্পরের বিপক্ষে দাঁড় করানোর কিছু নেই। পাশাপাশি পড়লে দেখা যায়, জবাব অস্বীকারকারীদের ধরেছে ঠিক যেখানে তারা দাঁড়িয়ে ছিল। যে বাপদাদাদের ওঠা নিয়ে তাদের সন্দেহ, গোনা শুরু তাদের দিয়েই। তারপর গোনা হয় সন্দেহকারীদের নিজেদের।"
          }
        ]
      },
      {
        "h": {
          "en": "No Child of Adam Missing",
          "bn": "কোনো আদমসন্তান বাদ পড়বে না"
        },
        "p": [
          {
            "en": "Ibn Kathir widens the frame from the first word. His Arabic note reads: akhbirhum ya Muhammad anna l-awwalina wa-l-akhirina min bani Adam sa-yujma'una ila 'arasat al-qiyama, la nughadiru minhum ahadan. Tell them, O Muhammad, that the former and the later of the children of Adam will be gathered to the open plains of the Resurrection; We shall leave none of them out. That last clause uses the wording of 18:47, fa-lam nughadir minhum ahada, though he does not cite the verse here. His English abridgement keeps the point: none of them will be left out.",
            "bn": "ইবন কাসীর প্রথম শব্দ থেকেই পরিসর বড় করে দেন। তাঁর আরবি টীকা: আখবিরহুম ইয়া মুহাম্মাদু আন্নাল আওয়ালীনা ওয়াল আখিরীনা মিন বানী আদামা সাইউজমাঊনা ইলা আরাসাতিল কিয়ামাহ, লা নুগাদিরু মিনহুম আহাদা। অর্থাৎ হে মুহাম্মাদ, তাদের জানিয়ে দাও, আদমসন্তানদের আগের আর পরের সবাইকে কিয়ামতের খোলা ময়দানে একত্র করা হবে। আমি তাদের কাউকেই বাদ দেব না। শেষ অংশটায় ১৮:৪৭ আয়াতের শব্দ, ফালাম নুগাদির মিনহুম আহাদা, যদিও তিনি এখানে আয়াতটির উল্লেখ করেননি। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও কথাটা আছে: তাদের কেউই বাদ পড়বে না।"
          },
          {
            "en": "The Muyassar, whose note covers 56:49 and 56:50 together, uses the same phrase: inna l-awwalina wa-l-akhirina min bani Adam, the former and the later of the children of Adam. As-Sa'di reaches furthest in wording: inna mutaqaddima l-khalqi wa-muta'akhkhirahum, al-jami'u sa-yab'athuhumu Allahu wa-yajma'uhum. Those who came early in creation and those who came late, all of them: Allah will raise them and gather them. His word al-jami', all, leaves nothing to qualify, and creation is the widest frame any of the notes uses.",
            "bn": "মুয়াসসারের টীকা ৫৬:৪৯ ও ৫৬:৫০ একসঙ্গে ধরে, আর সেখানেও একই শব্দ: ইন্নাল আওয়ালীনা ওয়াল আখিরীনা মিন বানী আদাম, আদমসন্তানদের আগের আর পরের লোকেরা। শব্দের দিক থেকে সবচেয়ে দূরে যান সা'দী: ইন্না মুতাকাদ্দিমাল খালকি ওয়া মুতাআখখিরাহুম, আল-জামীউ সাইয়াবআসুহুমুল্লাহু ওয়া ইয়াজমাউহুম। সৃষ্টির শুরুর দিকে যারা এসেছে আর শেষের দিকে যারা এসেছে, সবাইকে আল্লাহ ওঠাবেন এবং একত্র করবেন। তাঁর আল-জামী, অর্থাৎ সবাই, শব্দটার পর আর কোনো শর্ত জোড়ার জায়গা থাকে না। আর টীকাগুলোর মধ্যে সবচেয়ে বড় পরিসর এই সৃষ্টি শব্দটাই।"
          },
          {
            "en": "As-Sa'di's gloss also adds a step the verse leaves unspoken. The verse speaks of gathering; he speaks first of raising, yab'athuhum, and then of gathering. That verb shares its root with mab'uthun, the word of the deniers' question in 56:47, so the gloss answers them in their own vocabulary; the link is drawn here from the wording, not by him. Set together, the readings overlap rather than conflict. Your fathers and you, the children of Adam, all of creation: each wider frame holds the narrower one inside it.",
            "bn": "সা'দীর ব্যাখ্যায় এমন একটা ধাপও আছে, যা আয়াত মুখে বলেনি। আয়াত বলে একত্র করার কথা। তিনি আগে বলেন ওঠানোর কথা, ইয়াবআসুহুম, তারপর একত্র করার। এই ক্রিয়ার ধাতু আর ৫৬:৪৭ আয়াতে অস্বীকারকারীদের প্রশ্নের শব্দ মাবঊসূন একই। ফলে তাঁর ব্যাখ্যা তাদের জবাব দেয় তাদেরই শব্দে। এই যোগসূত্রটা এখানে টানা হলো শব্দ দেখে, তিনি নিজে টানেননি। সব পাঠ একসঙ্গে রাখলে দেখা যায়, এরা পরস্পরকে ঢেকে দেয়, কাটে না। তোমাদের বাপদাদা আর তোমরা, আদমসন্তান, গোটা সৃষ্টি। প্রতিটি বড় পরিসরের ভেতরে ছোটটা জায়গা পেয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Pair Without Min",
          "bn": "মিন ছাড়া সেই একই জোড়া"
        },
        "p": [
          {
            "en": "The pair is not new to the surah. In 56:13 and 56:14 the foremost are thullatun mina l-awwalin, a large company of the former, wa-qalilun mina l-akhirin, and a few of the later. In 56:39 and 56:40 the companions of the right are thullatun mina l-awwalin wa-thullatun mina l-akhirin, a company of the former and a company of the later. In those verses the commentators ask which generations are meant, and this site takes that question up under 56:13 and 56:40. It is not retold here.",
            "bn": "জোড়াটা এ সূরায় নতুন নয়। ৫৬:১৩ ও ৫৬:১৪ আয়াতে অগ্রগামীদের সম্পর্কে বলা হয়েছে সুল্লাতুম মিনাল আওয়ালীন, পূর্ববর্তীদের মধ্য থেকে বড় একটি দল, ওয়া কালীলুম মিনাল আখিরীন, আর পরবর্তীদের মধ্য থেকে অল্প কয়েকজন। ৫৬:৩৯ ও ৫৬:৪০ আয়াতে ডান দিকের লোকেরা সুল্লাতুম মিনাল আওয়ালীন ওয়া সুল্লাতুম মিনাল আখিরীন, পূর্ববর্তীদের একটি দল আর পরবর্তীদের একটি দল। ওই আয়াতগুলোতে তাফসীরকারেরা প্রশ্ন তোলেন, এখানে কোন প্রজন্মের কথা বলা হচ্ছে। এ সাইটে প্রশ্নটার আলোচনা আসবে ৫৬:১৩ ও ৫৬:৪০ আয়াতের অধীনে। এখানে তা আর বলা হচ্ছে না।"
          },
          {
            "en": "Here none of the notes fetched for this verse divides the pair. Each reads it as everyone: fathers and sons, the children of Adam, the whole of creation. The wording differs as well. In the earlier verses the pair follows min, of, which takes a portion out of a larger whole. In 56:49 there is no min. The former and the later stand complete, as the subject of inna. The same two words that sorted people into companies earlier in the surah here bring them together into one crowd.",
            "bn": "এখানে কিন্তু এ আয়াতের জন্য সংগৃহীত কোনো টীকা জোড়াটাকে ভাগ করে না। সবাই একে পড়ে সব মানুষ হিসেবে: বাপদাদা আর সন্তান, আদমসন্তান, গোটা সৃষ্টি। শব্দের গঠনেও তফাত আছে। আগের আয়াতগুলোতে জোড়ার আগে বসেছিল মিন, অর্থাৎ মধ্য থেকে। মিন বড় একটা সমষ্টি থেকে একটা অংশ আলাদা করে। ৫৬:৪৯ আয়াতে কোনো মিন নেই। পূর্ববর্তী আর পরবর্তীরা পুরোপুরি দাঁড়িয়ে আছে ইন্নার উদ্দেশ্য হয়ে। যে দুটি শব্দ সূরার আগের অংশে মানুষকে আলাদা আলাদা দলে ভাগ করেছিল, এখানে সেই শব্দ দুটিই সবাইকে এক ভিড়ে জড়ো করে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Appointment Already Fixed",
          "bn": "যে সময় আগেই ঠিক করা"
        },
        "p": [
          {
            "en": "The sentence is finished in 56:50: la-majmu'una ila miqati yawmin ma'lum, are to be gathered for the appointment of a known Day. The Muyassar glosses it plainly: sa-yujma'una fi yawmin mu'aqqatin bi-waqtin muhaddad, wa-huwa yawmu l-qiyama. They will be gathered on a day timed to a set time, and that is the Day of Resurrection. In its gloss the miqat is a time fixed in advance, and the known Day is named outright, with no room left for guessing which day is meant.",
            "bn": "বাক্যটা শেষ হয় ৫৬:৫০ আয়াতে: লা মাজমূঊনা ইলা মীকাতি ইয়াওমিম মালূম, এক জানা দিনের নির্ধারিত সময়ে অবশ্যই একত্র করা হবে। মুয়াসসার সহজ কথায় ব্যাখ্যা দেয়: সাইউজমাঊনা ফী ইয়াওমিম মুআক্কাতিম বি ওয়াকতিম মুহাদ্দাদ, ওয়া হুয়া ইয়াওমুল কিয়ামাহ। তাদের একত্র করা হবে এমন এক দিনে, যার সময় বাঁধা, আর সেটাই কিয়ামতের দিন। তার ব্যাখ্যায় মীকাত মানে আগে থেকে ঠিক করে রাখা সময়। আর জানা দিনটার নামও সরাসরি বলে দেওয়া হয়েছে, কোন দিনের কথা তা নিয়ে আন্দাজের সুযোগ রাখা হয়নি।"
          },
          {
            "en": "As-Sa'di says more about the Day and why it comes. It is a Day qaddarahu Allahu li-'ibadih, which Allah has decreed for His servants, hina tanqadi l-khaliqa, when creation comes to its end, wa-yuridu Allahu ta'ala jaza'ahum 'ala a'malihim allati 'amiluha fi dari t-taklif: and Allah wills to recompense them for the deeds they did in the abode of obligation. That abode is the present life, where commands are given and deeds are done. In his reading the gathering exists for the recompense.",
            "bn": "সা'দী দিনটা সম্পর্কে, আর তা কেন আসবে সে সম্পর্কে, আরও কিছু বলেন। এটা এমন দিন, কাদ্দারাহুল্লাহু লি ইবাদিহ, যা আল্লাহ তাঁর বান্দাদের জন্য নির্ধারণ করে রেখেছেন। হীনা তানকাদিল খালীকাহ, যখন সৃষ্টির পালা শেষ হবে। ওয়া ইউরীদুল্লাহু তাআলা জাযাআহুম আলা আমালিহিমুল্লাতী আমিলূহা ফী দারিত তাকলীফ, আর আল্লাহ চাইবেন দায়িত্বের ঘরে তারা যে আমল করেছে তার প্রতিদান দিতে। দায়িত্বের ঘর মানে এই দুনিয়ার জীবন, যেখানে আদেশ-নিষেধ আসে আর আমল করা হয়। তাঁর পাঠে সমাবেশের উদ্দেশ্যই হলো প্রতিদান।"
          },
          {
            "en": "Ibn Kathir's English abridgement explains the known Day by its timing: that time is precisely designated and will not come late, early, nor increase or decrease. Both his Arabic note and the abridgement cite 11:103 to 11:105 beside the verse, on a Day for which mankind will be gathered. None of these glosses gives a date. They speak of a time fixed and decreed, not of a time disclosed to people, and the verse itself says only that the Day is known and its appointment set.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানা দিনটাকে বোঝায় তার সময় দিয়ে: সেই সময় সুনির্দিষ্টভাবে ঠিক করা, তা দেরিতেও আসবে না, আগেও না, বাড়বেও না, কমবেও না। তাঁর আরবি টীকা আর ইংরেজি সংস্করণ দুটোই আয়াতের পাশে ১১:১০৩ থেকে ১১:১০৫ আয়াত উদ্ধৃত করে, যেখানে এমন এক দিনের কথা আছে, যেদিনের জন্য সব মানুষকে একত্র করা হবে। এসব ব্যাখ্যার কোনোটিই দিনটার তারিখ বলে না। তারা বলে এমন সময়ের কথা, যা স্থির ও নির্ধারিত। মানুষকে তা জানিয়ে দেওয়া হয়েছে, এমন কথা তারা বলে না। আয়াত নিজেও শুধু বলে, দিনটা জানা আর তার সময় ঠিক করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Fetched Notes Stop",
          "bn": "সংগৃহীত টীকা যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "Some sources say nothing more, and that is reported as it is. Al-Baghawi's entry for this verse repeats its words, qul inna l-awwalina wa-l-akhirin, and adds no comment. Ma'arif al-Qur'an's note saved under this verse covers 56:39 to 56:48 and stops before it, so nothing from it is used. No commentary fetched for this verse attaches a hadith to it, so no narration is quoted, and none gives a cause of revelation. The verse is read in its place, as the reply to the words quoted just before it.",
            "bn": "কিছু উৎস এর বেশি কিছু বলে না, আর সেটা যেমন আছে তেমনই জানানো হচ্ছে। এ আয়াতে বাগাভীর টীকায় শুধু আয়াতের শব্দগুলো আছে, কুল ইন্নাল আওয়ালীনা ওয়াল আখিরীন, কোনো ব্যাখ্যা নেই। এ আয়াতের ঘরে রাখা মাআরিফুল কুরআনের টীকা ৫৬:৩৯ থেকে ৫৬:৪৮ পর্যন্ত আয়াত নিয়ে, এ আয়াতের আগেই থেমে যায়। তাই সেখান থেকে কিছু নেওয়া হয়নি। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, তাই কোনো বর্ণনা উদ্ধৃত হয়নি। নাযিলের কোনো প্রেক্ষাপটও কেউ উল্লেখ করেনি। আয়াতটি পড়া হচ্ছে তার নিজের জায়গায়, ঠিক আগে উদ্ধৃত কথার জবাব হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply That Names No One",
          "bn": "যে জবাব কারও নাম নেয় না"
        },
        "p": [
          {
            "en": "Because the verse answers people the surah condemns, one thing must be said plainly. The deniers are the speakers quoted in 56:47 and 56:48, among the companions of the left. The verse answers what they said, and it licenses nothing against any living person or community. It names no nation, family or party, and gives no reader warrant to call anyone alive today one of those deniers. Its own reply to doubt is a sentence spoken on command: a plain statement of what will happen.",
            "bn": "আয়াতটি যেহেতু এমন লোকদের জবাব দেয়, যাদের সূরা নিন্দা করেছে, তাই একটা কথা সোজাসুজি বলা দরকার। অস্বীকারকারী বলতে ৫৬:৪৭ ও ৫৬:৪৮ আয়াতে যাদের কথা উদ্ধৃত হয়েছে, তারাই, বাম দিকের দলের লোক। আয়াত তাদের কথার জবাব দেয়। আজ জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো জাতি, পরিবার বা দলের নাম এতে নেই। আজকের কোনো মানুষকে ওই অস্বীকারকারীদের একজন বলে দাগিয়ে দেওয়ার অধিকারও কোনো পাঠককে এ আয়াত দেয় না। সন্দেহের জবাবে আয়াত নিজে যা দিয়েছে, তা আদেশ পেয়ে বলা একটি বাক্য: কী ঘটবে, তার সোজা ঘোষণা।"
          },
          {
            "en": "The content of the verse points the same way. What it announces is a gathering of everyone, the former and the later, with no group excepted. The reader who hears it is not standing apart from the deniers and looking at them. He is inside the pair, among the later ones. Whatever the verse says about the deniers' fathers, it says about his own fathers too, and about himself. A verse that leaves no one out makes a poor tool for shutting others out.",
            "bn": "আয়াতের বক্তব্যও একই দিকে নিয়ে যায়। সে ঘোষণা দেয় সবার সমাবেশের, আগের আর পরের, কোনো দলকে বাদ না রেখে। যে পাঠক এটা শোনেন, তিনি অস্বীকারকারীদের থেকে দূরে দাঁড়িয়ে তাদের দিকে তাকিয়ে নেই। তিনি নিজেও এই জোড়ার ভেতরে, পরবর্তীদের একজন। অস্বীকারকারীদের বাপদাদা সম্পর্কে আয়াত যা বলে, তাঁর নিজের বাপদাদা সম্পর্কেও তা-ই বলে, আর বলে তাঁর নিজের সম্পর্কেও। যে আয়াত কাউকে বাদ দেয় না, অন্যকে বাইরে ঠেলে দেওয়ার কাজে তা টেনে আনা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Among the Later Ones",
          "bn": "পরবর্তীদের দলে আমিও"
        },
        "p": [
          {
            "en": "At-Tabari's short addition, wa-min ghayrikum, and from others, reach every later listener. A reader today is one of al-akhirin, and his grandparents and their grandparents are among al-awwalin. The verse joins them in a single phrase and sends them to a single appointment. A grave visited, a name remembered in prayer, a family line traced back: each is a reminder that the line will be gathered whole, and that the reader will stand in it with everyone who came before him.",
            "bn": "তাবারীর ছোট্ট সংযোজন, ওয়া মিন গাইরিকুম, আর অন্যদের মধ্য থেকেও, পরের প্রতিটি শ্রোতার কাছে পৌঁছে যায়। আজকের পাঠক আল-আখিরীনের একজন। তাঁর দাদা-নানা আর তাঁদেরও দাদা-নানা আল-আওয়ালীনের দলে। আয়াত সবাইকে এক বাক্যে বেঁধে এক নির্ধারিত সময়ের দিকে পাঠিয়ে দেয়। কবর জিয়ারত, দোয়ায় কারও নাম নেওয়া, বংশের ধারা পেছনে খুঁজে দেখা, সবই মনে করিয়ে দেয় যে পুরো ধারাটাকে একসঙ্গে জড়ো করা হবে। আর পাঠকও সেখানে দাঁড়াবেন, তাঁর আগে আসা সবার সঙ্গে।"
          },
          {
            "en": "As-Sa'di's reading gives that thought its edge. The gathering is for the recompense of deeds done in dar al-taklif, and the reader is still in that abode, with deeds still possible. Ibn Kathir's abridgement says the appointed time will come neither late nor early. The question the deniers asked was whether. The verse settles that. What remains for anyone who hears it is how to arrive: with which deeds, carried out of this life and brought to the known Day.",
            "bn": "সা'দীর পাঠ এই ভাবনাকে আরও ধারালো করে। সমাবেশ হবে দারুত তাকলীফে করা আমলের প্রতিদানের জন্য, আর পাঠক এখনো সেই ঘরেই আছেন, আমলের সুযোগ এখনো খোলা। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ বলে, নির্ধারিত সময়টা দেরিতেও আসবে না, আগেও না। অস্বীকারকারীদের প্রশ্ন ছিল, আদৌ হবে কি না। আয়াত সে প্রশ্নের মীমাংসা করে দিয়েছে। যে শোনে, তার সামনে বাকি থাকে কেবল এটুকু: কীভাবে পৌঁছাবে। কোন আমল সঙ্গে নিয়ে এ জীবন থেকে বেরিয়ে সেই জানা দিনে হাজির হবে।"
          }
        ]
      }
    ]
  },
  "56:51": {
    "sections": [
      {
        "h": {
          "en": "The Voice Turns to You",
          "bn": "এবার কথা সরাসরি তাদের দিকে"
        },
        "p": [
          {
            "en": "Thumma innakum ayyuha d-dallun al-mukadhdhibun: then indeed you, O you who are astray, who deny. The verse has five Arabic words: a connective, inna with the pronoun you attached, the calling particle ayyuha, and two titles. It has no predicate of its own. What is said about those addressed arrives in 56:52, and the sentence runs on through the verses after it. Those verses have their own studies on this site. This article stays with the five words and with the turn they make in the surah's voice.",
            "bn": "ছুম্মা ইন্নাকুম আইয়ুহাদ দাল্লূনাল মুকাযযিবূন: তারপর তোমরা, হে পথভ্রষ্ট অস্বীকারকারীরা! আয়াতে আরবি শব্দ মোট পাঁচটি। একটি সংযোজক অব্যয়, 'তোমরা' সর্বনাম জোড়া লাগানো ইন্না, ডাকার অব্যয় আইয়ুহা, আর দুটি উপাধি। আয়াতের নিজের কোনো বিধেয় নেই। যাদের ডাকা হলো, তাদের সম্পর্কে আসল খবরটা আসে ৫৬:৫২ আয়াতে, আর বাক্যটা গড়িয়ে চলে পরের আয়াতগুলো পর্যন্ত। সেসব আয়াত নিয়ে এ সাইটে আলাদা আলোচনা আছে। এ লেখা থাকবে এই পাঁচটি শব্দের সঙ্গে, আর সূরার কণ্ঠে এরা যে মোড় আনে তার সঙ্গে।"
          },
          {
            "en": "The turn is easy to see once the neighbouring verses are set side by side. From 56:41 the surah describes the companions of the left in the third person. Innahum kanu, indeed they were, opens 56:45. Wa-kanu yaqulun, and they used to say, opens 56:47 and brings in their question about being raised from dust and bones. Then 56:49 begins with qul, say. In 56:51 the pronoun is no longer they but you, the kum attached to inna. The people spoken about since 56:41 are now spoken to.",
            "bn": "পাশের আয়াতগুলো পাশাপাশি রাখলেই মোড়টা চোখে পড়ে। ৫৬:৪১ থেকে সূরা বাম দিকের দলের বর্ণনা দিচ্ছিল দূর থেকে, 'তারা' বলে। ৫৬:৪৫ শুরু হয় ইন্নাহুম কানূ দিয়ে, নিশ্চয় তারা ছিল। ৫৬:৪৭ শুরু হয় ওয়া কানূ ইয়াকূলূন দিয়ে, আর তারা বলত। এখানেই আসে মাটি আর হাড় হয়ে যাওয়ার পর আবার ওঠা নিয়ে তাদের প্রশ্ন। তারপর ৫৬:৪৯ শুরু হয় কুল, বলো দিয়ে। আর ৫৬:৫১-এ এসে সর্বনাম আর 'তারা' থাকে না, হয়ে যায় 'তোমরা', ইন্নার সঙ্গে জোড়া কুম। ৫৬:৪১ থেকে যাদের কথা বলা হচ্ছিল, এবার কথা বলা হচ্ছে তাদের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply in Two Steps",
          "bn": "দুই ধাপের জবাব"
        },
        "p": [
          {
            "en": "The verse belongs to an answer. In 56:47 and 56:48 the deniers are quoted asking: when we have died and become dust and bones, are we indeed to be raised, and our forefathers of old as well? The reply opens in 56:49 with qul, say, which the English translation on this site glosses as addressed to Muhammad ﷺ: the former and the later peoples are to be gathered for the appointment of a known Day. Their question named two groups, themselves and their fathers. The reply takes in the former and the later together.",
            "bn": "আয়াতটি একটি জবাবের অংশ। ৫৬:৪৭ ও ৫৬:৪৮ আয়াতে অস্বীকারকারীদের প্রশ্ন উদ্ধৃত হয়েছে: আমরা মরে গিয়ে মাটি আর হাড় হয়ে গেলে সত্যিই কি আবার উঠব? আমাদের আগের বাপদাদারাও? জবাব শুরু হয় ৫৬:৪৯-এ, কুল দিয়ে। এ সাইটের ইংরেজি অনুবাদ বন্ধনীতে জানিয়ে দেয়, আদেশটি মুহাম্মাদ ﷺ-এর প্রতি। জবাব হলো: পূর্ববর্তী আর পরবর্তী সবাইকে এক নির্ধারিত দিনের নির্দিষ্ট সময়ে একত্র করা হবে। তাদের প্রশ্নে দুটি দল ছিল, তারা নিজেরা আর তাদের বাপদাদা। জবাব আগের আর পরের সবাইকে একসঙ্গে ধরে নেয়।"
          },
          {
            "en": "Thumma, then, ties 56:51 onto that reply. The first step answers the question as it was asked, and for everyone: all are gathered. The second step turns to the people who asked and addresses them by name, as the ones astray and denying. None of the commentaries fetched for this verse remarks on thumma or on this two-step shape. It is offered here as a reading of the passage's order, which anyone can check against the verses themselves, and not as the view of any mufassir.",
            "bn": "ছুম্মা, অর্থাৎ তারপর, শব্দটি ৫৬:৫১-কে সেই জবাবের সঙ্গে গেঁথে দেয়। প্রথম ধাপে প্রশ্নের উত্তর আসে ঠিক যেভাবে প্রশ্ন করা হয়েছিল, আর তা সবার জন্য: সবাইকে একত্র করা হবে। দ্বিতীয় ধাপে কথা ঘুরে যায় প্রশ্নকারীদের দিকে, আর তাদের ডাকা হয় নাম ধরে: পথভ্রষ্ট, অস্বীকারকারী। এ আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই ছুম্মা শব্দ বা এই দুই ধাপের গড়ন নিয়ে কিছু বলেনি। তাই এটি এখানে আয়াতগুলোর ক্রম থেকে করা একটি পাঠ, যা যে কেউ আয়াত মিলিয়ে যাচাই করতে পারেন। কোনো মুফাসসিরের মত হিসেবে এটি পেশ করা হচ্ছে না।"
          },
          {
            "en": "At-Tabari names the addressees in his first line: yaqulu ta'ala dhikruhu li-ashab al-shimal, Allah, exalted be His mention, says to the companions of the left. So he reads the address as directed to the group the surah named in 56:41. Read in sequence, the verse also continues the words that follow qul, so it would have reached its first hearers on the Prophet's tongue ﷺ. No source consulted here sets these two frames against each other, and both arrive at the same listeners.",
            "bn": "কাদের ডাকা হলো, তাবারী তা বলে দেন তাঁর প্রথম বাক্যেই: ইয়াকূলু তাআলা যিকরুহু লি আসহাবিশ শিমাল। অর্থাৎ আল্লাহ, যাঁর স্মরণ সুমহান, বাম দিকের দলকে বলছেন। তাঁর পাঠে সম্বোধনটা সেই দলের প্রতি, যাদের নাম সূরা নিয়েছে ৫৬:৪১ আয়াতে। আবার আয়াতগুলো পরপর পড়লে দেখা যায়, এটি কুল-এর পরের কথারই ধারাবাহিকতা। সে হিসেবে প্রথম শ্রোতাদের কাছে কথাটা পৌঁছানোর কথা নবী ﷺ-এর মুখ দিয়ে। এখানে ব্যবহৃত কোনো সূত্র এ দুই কাঠামোকে পরস্পরের বিপরীতে দাঁড় করায়নি। আর দুটিই শেষে পৌঁছায় একই শ্রোতাদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called by What They Do",
          "bn": "কাজের নামেই ডাক"
        },
        "p": [
          {
            "en": "Ayyuha is the particle of calling, and what follows it is the name by which those called are addressed. They are not called by a tribe, a town or a lineage. They are called by two descriptions, each carrying the definite article: al-dallun, the ones astray, and al-mukadhdhibun, the ones who deny. The corpus morphology used on this site tags both words as active participles in the masculine plural, the first from the root d-l-l in its simple form, the second from the root k-dh-b in its second, doubled form.",
            "bn": "আইয়ুহা ডাকার অব্যয়। এর পরে যা আসে, সেটাই হলো যে নামে ডাকা হচ্ছে। এখানে কাউকে গোত্র, শহর বা বংশের নামে ডাকা হয়নি। ডাকা হয়েছে দুটি বিশেষণে, দুটোতেই নির্দিষ্টবাচক আল যুক্ত: আদ দাল্লূন, যারা পথ হারিয়েছে, আর আল মুকাযযিবূন, যারা অস্বীকার করে। এ সাইটে ব্যবহৃত কুরআনিক করপাসের শব্দ-বিশ্লেষণ দুটো শব্দকেই চিহ্নিত করে পুংলিঙ্গ বহুবচনের ইসমে ফায়েল হিসেবে, অর্থাৎ যে কাজটি করে তার নাম। প্রথমটির মূল দ-ল-ল, সাধারণ রূপে। দ্বিতীয়টির মূল ক-য-ব, দ্বিতীয় রূপে, যেখানে মাঝের অক্ষরে তাশদীদ পড়ে।"
          },
          {
            "en": "A word of this kind names someone by what he does or the state he is in. So the titles describe a condition and a stance, not an origin. Nothing in the five words says how anyone came to be astray, or how long the denial lasted. The verses before them supply that. 56:45 says they were, before that, indulging in affluence; 56:46 that they persisted in the great violation; 56:47 that they used to say the raising could not happen. The two titles gather those verses into a name.",
            "bn": "এ ধরনের শব্দ মানুষকে চেনায় তার কাজ বা অবস্থা দিয়ে। তাই উপাধি দুটো কারও উৎস বলে না, বলে তার অবস্থা আর অবস্থান। কেউ কীভাবে পথ হারাল, কত দিন অস্বীকারে টিকে থাকল, এ পাঁচ শব্দে তার কিছুই নেই। সে কথা আছে আগের আয়াতগুলোতে। ৫৬:৪৫ বলে, এর আগে তারা ভোগবিলাসে মত্ত ছিল। ৫৬:৪৬ বলে, তারা বড় গুনাহে অবিরাম লেগে থাকত। ৫৬:৪৭ বলে, তারা বলত আবার ওঠা অসম্ভব। দুটি উপাধি যেন এ আয়াতগুলোকে এক নামে বেঁধে দেয়।"
          },
          {
            "en": "That is also why the address is narrow. It does not say O people, or O you of such a city. It reaches those it names, and it names them by what they were doing and by nothing else. Whoever stands outside the description stands outside the call. The verse does not tell its hearers who fits the description; it only says what the description is.",
            "bn": "এ কারণেই সম্বোধনের পরিসর সংকীর্ণ। আয়াত বলে না, হে মানুষ, বা হে অমুক শহরের লোকেরা। যাদের নাম নেয়, শুধু তাদের কাছেই পৌঁছায়। আর নাম নেয় শুধু তাদের কাজ দিয়ে, অন্য কিছু দিয়ে নয়। যে এ বর্ণনার বাইরে, সে এ ডাকেরও বাইরে। কে এ বর্ণনায় পড়ে, আয়াত তা শ্রোতাকে জানায় না। জানায় শুধু বর্ণনাটা কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Astray From Which Road",
          "bn": "কোন পথ থেকে সরে যাওয়া"
        },
        "p": [
          {
            "en": "The commentators gloss the first title with the picture of a road. At-Tabari writes al-dallun 'an tariq al-huda, those astray from the road of guidance, and the Muyassar uses the same words. Al-Qurtubi shortens it to al-dallun 'an al-huda, astray from guidance, without the word road. As-Sa'di keeps the road and adds a second one: 'an tariq al-huda, al-tabi'una li-tariq al-rada, astray from the road of guidance, following the road of ruin. In his gloss straying is not standing still. It is walking somewhere else.",
            "bn": "প্রথম উপাধির ব্যাখ্যায় তাফসীরকারেরা পথের ছবি আঁকেন। তাবারী লেখেন আদ দাল্লূনা আন তারীকিল হুদা, হিদায়াতের পথ থেকে যারা সরে গেছে। মুয়াসসারেও হুবহু একই শব্দ। কুরতুবী সংক্ষেপে বলেন আদ দাল্লূনা আনিল হুদা, হিদায়াত থেকে সরে যাওয়া লোক। তাঁর কথায় 'পথ' শব্দটা নেই। সা'দী পথের ছবিটা রাখেন, সঙ্গে জুড়ে দেন আরেকটা পথ: আন তারীকিল হুদা, আত তাবিঊনা লি তারীকির রাদা। অর্থাৎ হিদায়াতের পথ থেকে সরে গেছে, আর চলছে ধ্বংসের পথ ধরে। তাঁর ব্যাখ্যায় পথ হারানো মানে থেমে থাকা নয়, অন্য কোথাও হাঁটতে থাকা।"
          },
          {
            "en": "The difference is small but worth keeping apart. At-Tabari, the Muyassar and al-Qurtubi describe the title by what was lost, guidance. As-Sa'di describes it by what was lost and by what was taken up in its place. None of them says another is wrong, and nothing in the fetched text sets the glosses against each other. Read together, they show the title from two sides: a road left, and, in as-Sa'di's words, a road followed.",
            "bn": "পার্থক্যটা ছোট, তবু আলাদা করে রাখা দরকার। তাবারী, মুয়াসসার আর কুরতুবী উপাধিটা বোঝান যা হারানো গেছে তা দিয়ে, অর্থাৎ হিদায়াত। সা'দী বোঝান দুটো দিয়ে: কী হারানো গেল, আর তার জায়গায় কী ধরা হলো। তাঁদের কেউ অন্যজনকে ভুল বলেননি। সংগ্রহ করা লেখায় এমন কিছুও নেই যা এক ব্যাখ্যাকে আরেকটার বিপরীতে দাঁড় করায়। একসঙ্গে পড়লে উপাধিটা দুই দিক থেকে দেখা যায়: একটা পথ ছেড়ে আসা, আর সা'দীর ভাষায়, আরেকটা পথ ধরা।"
          },
          {
            "en": "The word has a close neighbour every reader of the Qur'an knows. Al-Fatiha ends in 1:7 with wa-la d-dallin, nor of those who are astray: the same root and the same plural, in another grammatical case. That verse asks to be kept from the condition; this one addresses people in it. The link is drawn here from the wording alone. None of the commentaries fetched for 56:51 makes it.",
            "bn": "কুরআনের প্রত্যেক পাঠকের চেনা এক আয়াতে এ শব্দের এক নিকট আত্মীয় আছে। সূরা ফাতিহা শেষ হয় ১:৭ আয়াতে ওয়ালাদ দাল্লীন দিয়ে, আর পথভ্রষ্টদের পথও নয়। একই মূল, একই বহুবচন, শুধু বাক্যে অবস্থান ভিন্ন। সেখানে বান্দা দোয়া করে যেন এ অবস্থা থেকে তাকে বাঁচানো হয়। আর এখানে সম্বোধন সেই অবস্থায় পড়ে যাওয়া লোকদের প্রতি। এ যোগসূত্র টানা হলো শুধু শব্দ দেখে। ৫৬:৫১-এর জন্য সংগ্রহ করা কোনো তাফসীর তা বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Objects of Denial",
          "bn": "অস্বীকার, কিন্তু কীসের"
        },
        "p": [
          {
            "en": "On the second title the commentators agree that it names a denial, but they name different things denied. At-Tabari and the Muyassar: al-mukadhdhibun bi-wa'id Allah wa-wa'dih, those who deny Allah's threat and His promise. Al-Qurtubi: al-mukadhdhibun bi-l-ba'th, those who deny the raising. As-Sa'di: al-mukadhdhibun bi-l-rasul ﷺ wa-ma ja'a bihi min al-haqq wa-l-wa'd wa-l-wa'id, those who deny the Messenger ﷺ and what he brought of the truth, the promise and the threat. Three objects are named: the promise and the threat, the raising, and the Messenger with his message.",
            "bn": "দ্বিতীয় উপাধি যে অস্বীকার বোঝায়, এ ব্যাপারে তাফসীরকারেরা একমত। কিন্তু কী অস্বীকার করা হলো, সেখানে তাঁরা ভিন্ন ভিন্ন জিনিসের নাম নেন। তাবারী ও মুয়াসসার বলেন, আল মুকাযযিবূনা বি ওয়াঈদিল্লাহি ওয়া ওয়া'দিহ: যারা আল্লাহর সতর্কবাণী আর তাঁর প্রতিশ্রুতিকে মিথ্যা বলে। কুরতুবী বলেন, আল মুকাযযিবূনা বিল বা'স: যারা পুনরুত্থান অস্বীকার করে। সা'দী বলেন, যারা রাসূল ﷺ-কে অস্বীকার করে, আর তিনি যা এনেছেন তা-ও: সত্য, প্রতিশ্রুতি আর সতর্কবাণী। তাহলে তিনটি জিনিসের নাম পাওয়া গেল। প্রতিশ্রুতি ও সতর্কবাণী, পুনরুত্থান, আর বার্তাসহ রাসূল।"
          },
          {
            "en": "This article does not choose between them. The fetched text gives each gloss without arguing against the others, and the verse itself names no object: al-mukadhdhibun stands alone, with no bi- after it. That open word leaves room for all three. Each object can also be found in the passage. The raising is the subject of the question in 56:47. The promise and the threat are what the surah sets out for the right and for the left. The Messenger ﷺ is told to say the reply in 56:49.",
            "bn": "এ লেখা তাঁদের মধ্যে কোনোটিকে বেছে নিচ্ছে না। সংগ্রহ করা লেখায় প্রত্যেকে নিজের ব্যাখ্যা দিয়েছেন, অন্যের বিরুদ্ধে যুক্তি দেননি। আয়াতও নিজে কোনো বিষয়ের নাম নেয়নি। আল মুকাযযিবূন একা দাঁড়িয়ে আছে, পরে কোনো বি নেই। শব্দটা খোলা থাকায় তিনটি ব্যাখ্যারই জায়গা হয়। তিনটি বিষয়ই আশপাশের আয়াতে খুঁজে পাওয়া যায়। পুনরুত্থান হলো ৫৬:৪৭-এর প্রশ্নের বিষয়। প্রতিশ্রুতি আর সতর্কবাণী হলো ডান ও বাম দুই দলের জন্য সূরা যা বর্ণনা করেছে। আর রাসূল ﷺ হলেন তিনি, যাঁকে ৫৬:৪৯-এ জবাবটা বলে দিতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pair Returns Reversed",
          "bn": "জোড়াটি ফেরে উল্টো ক্রমে"
        },
        "p": [
          {
            "en": "The two titles appear together once more in the surah. In 56:92, in the passage on the dying that opens at 56:83, the third case reads wa-amma in kana min al-mukadhdhibina d-dallin, but if he was of the deniers who were astray. There the order is reversed: denying is named first, straying second. In 56:51 the plural is called to directly; in 56:92 it follows min, as the group to which one person may belong. The study of 56:93 on this site takes up that closing case.",
            "bn": "সূরায় এ দুই উপাধি আরেকবার একসঙ্গে আসে। ৫৬:৮৩ থেকে শুরু হওয়া মৃত্যুকালের বর্ণনায় তৃতীয় অবস্থাটি ৫৬:৯২ আয়াতে এভাবে: ওয়া আম্মা ইন কানা মিনাল মুকাযযিবীনাদ দাল্লীন, আর সে যদি পথভ্রষ্ট অস্বীকারকারীদের একজন হয়। সেখানে ক্রম উল্টো, আগে অস্বীকার, পরে পথ হারানো। ৫৬:৫১-এ বহুবচনের দলটিকে সরাসরি ডাকা হয়েছে। ৫৬:৯২-এ শব্দ দুটো আসে মিন-এর পরে, এমন এক দল হিসেবে, যার মধ্যে একজন মানুষ পড়তে পারে। সেই শেষ অবস্থা নিয়ে এ সাইটে ৫৬:৯৩ আয়াতের আলোচনা আছে।"
          },
          {
            "en": "None of the commentaries fetched for 56:51 remarks on the reversal, and this article offers no reason for it. It is enough to see that the surah uses the same two words, in the same plural, for a crowd in its middle passage and for a single person at its close. A reader meets the description twice: once as a group addressed on the Day of gathering, and once as a possible end to one life, set beside the near ones and the companions of the right.",
            "bn": "৫৬:৫১-এর জন্য সংগ্রহ করা কোনো তাফসীর এই উল্টো ক্রম নিয়ে কিছু বলেনি, আর এ লেখাও এর কোনো কারণ দেখাচ্ছে না। এটুকু দেখাই যথেষ্ট যে একই দুটি শব্দ, একই বহুবচনে, সূরা ব্যবহার করেছে মাঝখানে একটি দলের জন্য, আর শেষে একজন মানুষের জন্য। পাঠক বর্ণনাটির সঙ্গে দেখা পান দুবার। একবার একত্র হওয়ার দিনে সম্বোধিত এক দল হিসেবে। আরেকবার একটি জীবনের সম্ভাব্য পরিণতি হিসেবে, যা রাখা হয়েছে নৈকট্যপ্রাপ্ত আর ডান দিকের লোকদের পাশাপাশি।"
          },
          {
            "en": "The root of the second title runs through the whole surah. Its second verse says there is, at the Event's occurrence, no denial: laysa li-waq'atiha kadhiba. Near the end, 56:82 asks whether they make their provision that they deny, annakum tukadhdhibun, again speaking to them directly. Then comes 56:92. The surah begins by saying that denial will find no footing when the Event arrives, and before that it calls the deniers by name. This thread is drawn from the wording alone, not from any commentary.",
            "bn": "দ্বিতীয় উপাধির মূল ক-য-ব গোটা সূরা জুড়ে ছড়িয়ে আছে। দ্বিতীয় আয়াতেই বলা হয়েছে, লাইসা লি ওয়াক'আতিহা কাযিবা: তা যখন ঘটবে, তখন তা অস্বীকার করার কেউ থাকবে না। শেষের দিকে ৫৬:৮২ জিজ্ঞেস করে, অস্বীকার করাকেই কি তোমরা নিজেদের রিযিক বানিয়ে নিয়েছ? সেখানেও আন্নাকুম তুকাযযিবূন, আবার সরাসরি তাদের সম্বোধন। তারপর ৫৬:৯২। সূরা শুরুতেই জানিয়ে দেয়, ঘটনাটি ঘটলে অস্বীকারের আর কোনো জায়গা থাকবে না। আর সে দিন আসার আগেই অস্বীকারকারীদের নাম ধরে ডাকে। এ সূত্রটি টানা হলো শুধু শব্দ দেখে, কোনো তাফসীর থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Notes Fall Silent",
          "bn": "যেখানে তাফসীর চুপ"
        },
        "p": [
          {
            "en": "Some commentaries say little on this verse, and that is reported as it is. Al-Baghawi's entry for 56:51 repeats the verse and adds nothing. Ibn Kathir's Arabic note quotes 56:51 to 56:53 together and paraphrases them as one scene: wa-dhalika annahum yuqbaduna wa-yusjaruna hatta ya'kulu min shajar al-zaqqum, that is, they are seized, and yusjarun, until they eat from the zaqqum trees and fill their bellies. His verbs belong to the scene that the studies of 56:52 and 56:53 follow.",
            "bn": "কিছু তাফসীর এ আয়াতে খুব কম কথা বলে, আর তা যেমন আছে তেমনই জানানো হচ্ছে। বাগাভী ৫৬:৫১-এ শুধু আয়াতটি উদ্ধৃত করেন, আর কিছু যোগ করেন না। ইবন কাসীর আরবিতে ৫৬:৫১ থেকে ৫৬:৫৩ একসঙ্গে উদ্ধৃত করে পুরোটাকে একটি দৃশ্য হিসেবে নিজের ভাষায় বলেন: তাদের পাকড়াও করা হবে, আর ইউসজারূন, যতক্ষণ না তারা জাক্কুম গাছ থেকে খায় আর তা দিয়ে নিজেদের পেট ভরে ফেলে। তাঁর ক্রিয়াগুলো সেই দৃশ্যের অংশ, যা ৫৬:৫২ ও ৫৬:৫৩ আয়াতের আলোচনায় দেখা হয়েছে।"
          },
          {
            "en": "Two of the files saved under this verse's slot belong to a different group of verses. Ma'arif al-Qur'an's note covers 56:39 to 56:48, and the abridged English Ibn Kathir covers 56:41 to 56:50. Neither discusses 56:51, so nothing from them is used here. No commentary fetched for this verse attaches a hadith to it, so no narration is quoted, and none gives a cause of revelation. The verse is read through its own words, its neighbours and the glosses set out above.",
            "bn": "এ আয়াতের নামে সংরক্ষিত দুটি ফাইল আসলে অন্য আয়াতগুচ্ছের। মাআরিফুল কুরআনের আলোচনা ৫৬:৩৯ থেকে ৫৬:৪৮ পর্যন্ত, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৬:৪১ থেকে ৫৬:৫০ পর্যন্ত। কোনোটিই ৫৬:৫১ নিয়ে কথা বলে না, তাই এখানে এগুলো থেকে কিছু নেওয়া হয়নি। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, তাই কোনো বর্ণনা উদ্ধৃত করা হলো না। নাযিলের কোনো প্রেক্ষাপটও কেউ উল্লেখ করেনি। আয়াতটি পড়া হলো তার নিজের শব্দ, পাশের আয়াত আর ওপরের ব্যাখ্যাগুলো দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A State Described, Not a Sentence",
          "bn": "অবস্থার বর্ণনা, কারও রায় নয়"
        },
        "p": [
          {
            "en": "Because the verse addresses a condemned group, this must be said plainly. The verse describes a state: those who are astray and deny, addressed in the Qur'an's own words before what awaits them is named. It licenses nothing against any living person or community. It names no nation, sect, family or neighbour, and it gives no reader the right to call anyone alive today al-dallun al-mukadhdhibun, or to decide where another person's road will end. The commentators fetched here gloss the titles by what is denied and what is strayed from, not by any group in this world.",
            "bn": "আয়াতটি এক দণ্ডপ্রাপ্ত দলকে সম্বোধন করে, তাই কথাটা সোজাসুজি বলা দরকার। আয়াত একটি অবস্থার বর্ণনা দেয়: যারা পথ হারিয়েছে আর অস্বীকার করে, কুরআন নিজের ভাষায় তাদের ডাকে, তারপর জানায় কী তাদের অপেক্ষায়। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো জাতি, দল, পরিবার বা প্রতিবেশীর নাম এতে নেই। আজ বেঁচে থাকা কাউকে আদ দাল্লূনাল মুকাযযিবূন বলার অধিকার কোনো পাঠকের নেই। অন্য কারও পথ কোথায় গিয়ে শেষ হবে, তা ঠিক করে দেওয়ার অধিকারও নেই। এখানে ব্যবহৃত তাফসীরকারেরা উপাধি দুটো বুঝিয়েছেন কী অস্বীকার করা হলো আর কোন পথ ছাড়া হলো তা দিয়ে, দুনিয়ার কোনো দলের নাম দিয়ে নয়।"
          },
          {
            "en": "What the glosses do describe is a course, and a course can be examined while it is still being walked. Astray from the road of guidance, following the road of ruin, denying the promise and the threat: each describes something done, not something one is born with. The address is heard now, in the recitation, before the Day it speaks of. A reader can ask where his own steps are drifting, which promise or warning he hears without heeding, and turn back while the road is still open to him.",
            "bn": "ব্যাখ্যাগুলো যা বর্ণনা করে, তা একটা চলার পথ। আর পথে হাঁটা শেষ হওয়ার আগে নিজের পথ যাচাই করে নেওয়া যায়। হিদায়াতের পথ থেকে সরে যাওয়া, ধ্বংসের পথ ধরা, প্রতিশ্রুতি আর সতর্কবাণীকে মিথ্যা বলা, এর প্রতিটিই মানুষের কাজ। কেউ এগুলো নিয়ে জন্মায় না। এ সম্বোধন এখন শোনা যায় তিলাওয়াতে, যে দিনের কথা বলে সেই দিন আসার আগেই। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: আমার পা কোন দিকে সরে যাচ্ছে? কোন প্রতিশ্রুতি বা সতর্কবাণী আমি শুনি, অথচ মানি না? আর পথ খোলা থাকতেই ফিরে আসতে পারেন।"
          },
          {
            "en": "That is the use the verse allows: an address each reader hears about himself. The deniers once said the raising was too remote to happen. The reply gathered everyone, former and later, and then turned to them by name. Heard today, the same reply turns a reader back towards the road of guidance, the very road the first title says was left. No one can walk it on another's behalf.",
            "bn": "আয়াতটি এভাবেই কাজে লাগানো যায়: প্রত্যেক পাঠক সম্বোধনটা শুনবেন নিজের ব্যাপারে। অস্বীকারকারীরা একসময় বলত, আবার ওঠা অনেক দূরের কথা, তা হবে না। জবাব প্রথমে আগের আর পরের সবাইকে একত্র করল, তারপর নাম ধরে তাদের দিকে ফিরল। আজ যে শোনে, সেই একই জবাব তাকে হিদায়াতের পথের দিকে ফেরায়। প্রথম উপাধি বলে, এ পথটাই ছেড়ে যাওয়া হয়েছিল। এ পথে কেউ অন্যের হয়ে হাঁটতে পারে না।"
          }
        ]
      }
    ]
  },
  "56:52": {
    "sections": [
      {
        "h": {
          "en": "Eaters, Spoken With Certainty",
          "bn": "নিশ্চিত সুরে বলা খাবারের কথা"
        },
        "p": [
          {
            "en": "La-akiluna min shajarin min zaqqum: you will surely be eaters from trees of zaqqum. The verse has five words and no subject of its own. Its subject stands in 56:51, thumma innakum ayyuha d-dallun al-mukadhdhibun, then indeed you, O you who are astray and deny. The two verses form one sentence. Inna and its noun open it in 56:51, and the predicate arrives only here, so the listener waits a full verse to hear what is said about those addressed. At-Tabari's comment on 56:51 quotes the words of 56:52 to complete it.",
            "bn": "লাআকিলূনা মিন শাজারিম মিন জাক্কূম: তোমরা অবশ্যই জাক্কুম গাছ থেকে খাবে। আয়াতে পাঁচটি শব্দ, অথচ এর নিজস্ব কোনো কর্তা নেই। কর্তা আছে ৫৬:৫১ আয়াতে: সুম্মা ইন্নাকুম আইয়ুহাদ দাল্লূনাল মুকাযযিবূন, তারপর হে পথভ্রষ্ট অস্বীকারকারীরা, তোমরা। দুটি আয়াত মিলে একটিই বাক্য। ৫৬:৫১-এ ইন্না আর তার পরের সম্বোধিত লোকদের দিয়ে বাক্য শুরু হয়, আর তাদের সম্পর্কে আসল কথাটা আসে এখানে এসে। শ্রোতাকে তাই পুরো একটি আয়াত অপেক্ষা করতে হয়। তাবারী ৫৬:৫১-এর ব্যাখ্যা শেষ করেন ৫৬:৫২-এর শব্দগুলো জুড়ে দিয়ে।"
          },
          {
            "en": "The word that carries the news is akiluna, eaters, a participle rather than a verb in the future tense. The English translation on this site renders it as will be eating, which is the sense, but the Arabic names the people by what they will be doing, as if the state were already theirs. Ibn Kathir's note on these verses gives the same picture in plain terms: they will be seized and made to eat from the zaqqum tree until their stomachs become full. The single letter in front of the participle is the next thing to look at.",
            "bn": "খবরটা বহন করছে আকিলূন শব্দটি, যার মানে খাদকেরা। শব্দটি ভবিষ্যৎ কালের ক্রিয়া নয়, কর্তাবাচক বিশেষ্য। এ সাইটের ইংরেজি অনুবাদ এটাকে লিখেছে will be eating, অর্থের দিক থেকে যা ঠিক। কিন্তু আরবি এখানে মানুষগুলোকে চিনিয়ে দেয় তাদের কাজ দিয়েই, যেন অবস্থাটা আগে থেকেই তাদের গায়ে লেগে আছে। ইবন কাসীর এই আয়াতগুলোর আলোচনায় ছবিটা সোজা কথায় বলেন: তাদের ধরে আনা হবে, আর জাক্কুম গাছ থেকে খেতে বাধ্য করা হবে, যতক্ষণ না পেট ভরে যায়। শব্দটির সামনে বসা ছোট্ট একটি হরফ এবার দেখার পালা।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Mould, Turned Around",
          "bn": "তাদের ছাঁচেই ফিরতি জবাব"
        },
        "p": [
          {
            "en": "That letter is the lam in la-akiluna, which adds weight to a sentence already opened with inna. The same pairing has appeared twice in the passage. In 56:47 the deniers ask a-inna la-mab'uthun, are we indeed to be raised, using inna and lam to voice their disbelief. In 56:49 and 56:50 the reply is built the same way: inna l-awwalina wa-l-akhirina la-majmu'una, indeed the former and the later peoples are surely to be gathered. Now the third: innakum la-akiluna, indeed you will surely be eaters.",
            "bn": "হরফটি লাআকিলূন শব্দের লাম, যা ইন্না দিয়ে শুরু হওয়া বাক্যে আরও জোর যোগ করে। এ অংশে এই জোড়া আগেও দুবার এসেছে। ৫৬:৪৭ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করে, আইন্না লামাবঊসূন, আমাদের কি সত্যিই ওঠানো হবে? অবিশ্বাস প্রকাশ করতে তারা ইন্না আর লাম দুটোই ব্যবহার করেছিল। ৫৬:৪৯ ও ৫৬:৫০ আয়াতে জবাবও একই গড়নে: ইন্নাল আউয়ালীনা ওয়াল আখিরীনা লামাজমূঊন, পূর্ববর্তী আর পরবর্তী সবাইকে অবশ্যই একত্র করা হবে। এবার তৃতীয়টি: ইন্নাকুম লাআকিলূন, তোমরা অবশ্যই খাবে।"
          },
          {
            "en": "The three words that receive the lam are all plural participles. Mab'uthun and majmu'un, raised and gathered, name what will be done to people; akilun, eaters, names what they will do. The question took a form of certainty and put it to doubt. The reply keeps that form and removes the doubt, first for everyone, then for those who asked. None of the commentaries consulted for this verse remarks on the lam or on this echo, so it is offered here as a reading of the passage's own wording, which anyone can check against the Arabic, and not as any mufassir's view.",
            "bn": "লাম যে তিনটি শব্দের সামনে বসেছে, তিনটিই বহুবচনের বিশেষ্য-রূপ। মাবঊসূন আর মাজমূঊন বলে মানুষের সঙ্গে কী করা হবে: ওঠানো হবে, একত্র করা হবে। আকিলূন বলে তারা নিজেরা কী করবে: খাবে। প্রশ্নকারীরা নিশ্চয়তার একটা গড়ন নিয়ে তাতে সন্দেহ ঢেলেছিল। জবাব গড়নটা রেখে সন্দেহটা সরিয়ে দিল, প্রথমে সবার বেলায়, তারপর প্রশ্নকারীদের বেলায়। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই লাম বা এই প্রতিধ্বনি নিয়ে কিছু বলেনি। তাই কথাটা এখানে রাখা হলো আয়াতগুলোর নিজের শব্দ থেকে করা পাঠ হিসেবে, যা আরবির সঙ্গে মিলিয়ে যে কেউ যাচাই করতে পারেন। কোনো মুফাসসিরের মত হিসেবে নয়।"
          },
          {
            "en": "The study of 56:47 looked at how the question pushed the raising far away. Here the point is only that its own grammar is handed back. A doubter who said shall we indeed be raised hears, in the reply, indeed you will. The thumma at the head of 56:51 marks a step forward after the gathering of 56:50: first all are brought together, then the people addressed are told what follows for them. The gathering and the eating are not two separate threats; they are two stages of one answer.",
            "bn": "৫৬:৪৭-এর আলোচনায় দেখা হয়েছিল প্রশ্নটা কীভাবে পুনরুত্থানকে দূরে ঠেলে দিত। এখানে কথা শুধু এটুকু যে, প্রশ্নের নিজের ব্যাকরণই তাদের হাতে ফিরিয়ে দেওয়া হয়েছে। যে সন্দেহ নিয়ে বলেছিল, আমাদের কি সত্যিই ওঠানো হবে, সে জবাবে শোনে, তোমরা অবশ্যই। ৫৬:৫১-এর শুরুর সুম্মা শব্দটি ৫৬:৫০-এর একত্র হওয়ার পরের ধাপ বোঝায়। আগে সবাইকে জড়ো করা হবে, তারপর সম্বোধিত লোকদের জানানো হবে তাদের জন্য কী অপেক্ষা করছে। একত্র হওয়া আর খাওয়া আলাদা দুটি হুমকি নয়, একই জবাবের দুটি ধাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Astray First, Then Denying",
          "bn": "আগে পথহারা, পরে অস্বীকার"
        },
        "p": [
          {
            "en": "Who are the you of innakum? At-Tabari answers directly: Allah is speaking to the companions of the left, ashab al-shimal, the group the surah has been describing since 56:41. He glosses the two titles as al-dallun 'an tariq al-huda, those astray from the road of guidance, and al-mukadhdhibun bi-wa'id Allah wa-wa'dih, those who deny Allah's threat and His promise. The Muyassar uses almost the same words. Ibn Kathir, on 56:49, reads the command say as addressed to Muhammad ﷺ, so the words reached their first hearers as a reply he was told to give.",
            "bn": "ইন্নাকুম, অর্থাৎ তোমরা বলতে কারা? তাবারী সরাসরি বলেন: আল্লাহ কথা বলছেন আসহাবুশ শিমাল, বাম দিকের দলের সঙ্গে। ৫৬:৪১ থেকে সূরা এদের কথাই বলে আসছে। দুটি উপাধির ব্যাখ্যা তিনি দেন এভাবে: আদ দাল্লূনা আন তারীকিল হুদা, হিদায়াতের পথ থেকে যারা সরে গেছে; আর আল মুকাযযিবূনা বি ওয়াঈদিল্লাহি ওয়া ওয়া'দিহ, যারা আল্লাহর সতর্কবাণী ও তাঁর প্রতিশ্রুতিকে মিথ্যা বলে। মুয়াসসার প্রায় হুবহু একই শব্দ ব্যবহার করে। ইবন কাসীর ৫৬:৪৯-এর 'বলো' আদেশটি বোঝেন মুহাম্মাদ ﷺ-এর প্রতি সম্বোধন হিসেবে। তাই প্রথম শ্রোতাদের কাছে কথাগুলো পৌঁছেছিল জবাব হিসেবে, যা তাঁকে দিতে বলা হয়েছিল।"
          },
          {
            "en": "The other notes name what was denied in different terms. Al-Qurtubi has al-mukadhdhibun bi-l-ba'th, those who deny the resurrection, which ties the verse to the question of 56:47. As-Sa'di writes that they deny the Messenger ﷺ and the truth, the promise and the threat he brought, and he adds a phrase to the first title: astray from the road of guidance, al-tabi'un li-tariq al-rada, following the road of ruin. The order of the two titles is worth noticing. Straying is named before denying, as if the denial were where the drift ended.",
            "bn": "কী অস্বীকার করা হয়েছিল, অন্য তাফসীরগুলো তা ভিন্ন ভাষায় বলে। কুরতুবী লেখেন আল মুকাযযিবূনা বিল বা'স, যারা পুনরুত্থানকে মিথ্যা বলে। এতে আয়াতটি ৫৬:৪৭-এর প্রশ্নের সঙ্গে জুড়ে যায়। সা'দী বলেন, তারা রাসূল ﷺ-কে এবং তিনি যে সত্য, প্রতিশ্রুতি ও সতর্কবাণী এনেছিলেন তা অস্বীকার করে। প্রথম উপাধির সঙ্গে তিনি একটা কথা যোগ করেন: হিদায়াতের পথ থেকে সরে যাওয়া, আত তাবিঊনা লি তারীকির রাদা, ধ্বংসের পথের অনুসারী। দুটি উপাধির ক্রমটাও লক্ষ করার মতো। পথ হারানোর কথা আগে, অস্বীকারের কথা পরে, যেন ধীরে ধীরে সরে যাওয়ার শেষ ঠিকানা অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Small Words Called Min",
          "bn": "দুটি 'মিন', দুই কাজ"
        },
        "p": [
          {
            "en": "The phrase min shajarin min zaqqum uses the same little word twice, and the two do different work. The first min ties the eating to its source: they eat from trees. At-Tabari, explaining the word shajar, offers a comparison from ordinary speech: akhadhtu min al-sha', I took from the sheep, where the speaker may intend one animal or more and either is acceptable. His example shows this first min doing what it does in daily Arabic, taking from a larger stock, without fixing how much is taken.",
            "bn": "মিন শাজারিম মিন জাক্কূম, এই অংশে একই ছোট্ট শব্দ দুবার এসেছে, আর দুটির কাজ আলাদা। প্রথম মিন খাওয়াকে তার উৎসের সঙ্গে বাঁধে: তারা খাবে গাছ থেকে। শাজার শব্দটি বোঝাতে গিয়ে তাবারী রোজকার কথা থেকে একটা তুলনা দেন: আখাযতু মিনাশ শা', আমি ভেড়ার পাল থেকে নিলাম। বক্তা একটা পশু বোঝাতে পারে, একাধিকও বোঝাতে পারে, দুটোই চলে। তাঁর উদাহরণে প্রথম মিন সেই কাজই করছে, যা সাধারণ আরবিতে করে। বড় কোনো ভাণ্ডার থেকে নেওয়া বোঝায়, কতটা নেওয়া হলো তা বেঁধে দেয় না।"
          },
          {
            "en": "The second min answers a different question: trees of what kind? Al-Jalalayn answers briefly: min zaqqum is the explication of shajar, that is, it names which trees are meant. The trees are not left vague; they are identified at once. This is the only grammatical comment on the phrase among the sources consulted for this verse. Al-Baghawi's entry on 56:52 repeats the verse and adds nothing, and the Tanwir al-Miqbas, the commentary carried under Ibn Abbas's name, renders the phrase as a tree called Zaqqum.",
            "bn": "দ্বিতীয় মিন অন্য প্রশ্নের উত্তর দেয়: কোন গাছ? জালালাইন অল্প কথায় বলে দেন, মিন জাক্কূম হলো শাজার শব্দের ব্যাখ্যা, মানে কোন গাছ বোঝানো হচ্ছে তা চিনিয়ে দেয়। গাছগুলোকে অস্পষ্ট রাখা হয়নি, সঙ্গে সঙ্গে নাম বলে দেওয়া হয়েছে। এ আয়াতের জন্য আনা উৎসগুলোর মধ্যে বাক্যাংশটির ব্যাকরণ নিয়ে এটুকুই একমাত্র মন্তব্য। বাগাভী ৫৬:৫২-এর জায়গায় শুধু আয়াতটি উদ্ধৃত করেন, আর কিছু যোগ করেন না। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বাক্যাংশটির অর্থ করে: জাক্কুম নামের একটি গাছ।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Trees or a Single One",
          "bn": "অনেক গাছ, নাকি একটি"
        },
        "p": [
          {
            "en": "At-Tabari records one difference in wording. In the reading of Abdullah (RA), as he names him, the phrase is la-akiluna min shajaratin min zaqqum, with the singular shajara, one tree, in place of the collective shajar. He does not treat this as a change of meaning. Shajar and shajara, he says, mean one thing, and his sheep comparison is the reason he gives: whether one intends a single tree or more, the wording allows it. The text printed on this site reads shajarin, and the reading of Abdullah is set beside it only as at-Tabari reports it.",
            "bn": "তাবারী শব্দে একটা ভিন্নতার কথা উল্লেখ করেন। আবদুল্লাহ (রাঃ)-এর কিরাআতে, তাবারী তাঁকে এই নামেই উল্লেখ করেন, বাক্যাংশটি লাআকিলূনা মিন শাজারাতিম মিন জাক্কূম। সমষ্টিবাচক শাজারের জায়গায় সেখানে একবচন শাজারা, একটি গাছ। তাবারী একে অর্থের পরিবর্তন মনে করেন না। তাঁর ভাষায়, শাজার আর শাজারার অর্থ এক। কারণ হিসেবে তিনি ভেড়ার পালের সেই তুলনাটাই দেন: একটি গাছ বোঝানো হোক বা একাধিক, শব্দে দুটোরই অবকাশ আছে। এ সাইটে ছাপা পাঠ শাজারিন। আবদুল্লাহ (রাঃ)-এর পাঠ এখানে পাশে রাখা হলো শুধু তাবারীর বর্ণনা অনুযায়ী।"
          },
          {
            "en": "The same question of number comes back a verse later, and at-Tabari takes it up in his entry on 56:51. The pronoun in fa-mali'una minha l-butun, filling the bellies from it, is feminine, while the one in fa-sharibuna 'alayhi, drinking on top of it, is masculine. He reports that the grammarians differed over this. The view he sets out first is that shajar is used as both genders, and the feminine comes from taking it as shajara, since that word can point to a whole kind. Arabs say a bitter tree grew near us, meaning many.",
            "bn": "সংখ্যার প্রশ্নটা এক আয়াত পরেই আবার ফিরে আসে, আর তাবারী ৫৬:৫১-এর আলোচনায় তা তোলেন। ফামালিঊনা মিনহাল বুতূন, তা দিয়ে পেট ভরবে, এখানে মিনহা সর্বনামটি স্ত্রীলিঙ্গ। অথচ ফাশারিবূনা আলাইহি, তার উপর পান করবে, এখানে সর্বনাম পুংলিঙ্গ। তিনি জানান, ভাষাবিদেরা এ নিয়ে ভিন্নমত পোষণ করেছেন। প্রথমে তিনি যে মত আনেন তা হলো, শাজার শব্দ দুই লিঙ্গেই চলে। আর স্ত্রীলিঙ্গ এসেছে একে শাজারা ধরে নেওয়ায়, কারণ ওই শব্দও গোটা একটা জাতকে বোঝাতে পারে। যেমন আরবরা বলে, আমাদের কাছে একটা তেতো গাছ গজিয়েছে, অথচ বোঝায় অনেকগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here, Described Elsewhere",
          "bn": "নাম এখানে, বিবরণ অন্যত্র"
        },
        "p": [
          {
            "en": "The notes on this verse say little about the tree itself, and they point away from here when they do. Al-Qurtubi gives two phrases, karih al-manzar, karih al-ta'm, hateful to look at, hateful to taste, and then adds that it is the tree mentioned in Surat al-Saffat. As-Sa'di calls it the ugliest of trees and the foulest in smell; the Muyassar, among the ugliest of trees. Maududi's note simply refers the reader to his comment in al-Saffat. The surah names the tree here and leaves the description to the passages that treat it at length.",
            "bn": "এ আয়াতের তাফসীরগুলো গাছটি সম্পর্কে অল্পই বলে, আর যখন বলে, তখন অন্য জায়গার দিকে ইশারা করে। কুরতুবী দুটি কথা বলেন: কারীহুল মানযার, কারীহুত তা'ম, দেখতে জঘন্য, খেতে জঘন্য। তারপর যোগ করেন, এটি সেই গাছ যার উল্লেখ আছে সূরা আস সাফফাতে। সা'দী একে বলেন সবচেয়ে কুৎসিত আর সবচেয়ে দুর্গন্ধময় গাছ। মুয়াসসারের ভাষায়, সবচেয়ে কুৎসিত গাছগুলোর একটি। মাওদূদী শুধু পাঠককে সূরা আস সাফফাতে তাঁর টীকার দিকে পাঠিয়ে দেন। সূরা এখানে গাছটির নাম বলে, বিস্তারিত বিবরণ রেখে দেয় সেই অংশগুলোর জন্য, যেখানে তা লম্বা করে আলোচিত।"
          },
          {
            "en": "This site has studied those passages. The article on 37:63 follows the tree in al-Saffat, where it is made a trial for the wrongdoers, and the article on 44:43 takes up where it grows and whose food it is. That second article also quotes the narration about a single drop of zaqqum falling into this world, with its collector's grading. None of the commentaries consulted for 56:52 attaches a hadith to this verse, so no narration is quoted here, and the reader is pointed to 44:43 for that narration.",
            "bn": "এ সাইটে সেই অংশগুলোর আলোচনা আগেই হয়েছে। ৩৭:৬৩-এর প্রবন্ধে গাছটিকে দেখা হয়েছে সূরা আস সাফফাতে, যেখানে একে জালিমদের জন্য পরীক্ষা বানানো হয়েছে। ৪৪:৪৩-এর প্রবন্ধে আলোচনা হয়েছে গাছটি কোথায় জন্মায় আর কাদের খাবার। দুনিয়ায় জাক্কুমের এক ফোঁটা পড়ার বর্ণনাটিও সেখানে উদ্ধৃত হয়েছে, সংকলকের দেওয়া মানসহ। ৫৬:৫২-এর জন্য আনা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো বর্ণনা উদ্ধৃত হলো না, সেটির জন্য পাঠককে ৪৪:৪৩ দেখতে বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger Against a Hateful Taste",
          "bn": "জঘন্য স্বাদের সামনে ক্ষুধা"
        },
        "p": [
          {
            "en": "Why would anyone eat from a tree the commentators call hateful to taste? The Muyassar, which glosses 56:52 to 56:55 as one passage, attaches a reason to the filling of bellies in the next verse: li-shiddat al-ju', from the severity of hunger. On that reading the eating is not a choice of appetite. Al-Qurtubi's karih al-ta'm and as-Sa'di's foulest of trees stand on one side, hunger stands on the other, and hunger prevails. The verse itself names only the eating; the reason is supplied by the commentary, not stated in these words.",
            "bn": "যে গাছকে তাফসীরকারেরা খেতে জঘন্য বলেন, তা থেকে কেউ খাবে কেন? মুয়াসসার ৫৬:৫২ থেকে ৫৬:৫৫ পর্যন্ত আয়াতগুলোর ব্যাখ্যা দেয় একসঙ্গে, আর পরের আয়াতে পেট ভরানোর সঙ্গে একটা কারণ জুড়ে দেয়: লিশিদ্দাতিল জূ', ক্ষুধার তীব্রতার কারণে। এই ব্যাখ্যা অনুযায়ী খাওয়াটা রুচির পছন্দ নয়। এক দিকে কুরতুবীর কারীহুত তা'ম আর সা'দীর সবচেয়ে দুর্গন্ধময় গাছ, অন্য দিকে ক্ষুধা, আর জিতে যায় ক্ষুধাই। আয়াত নিজে শুধু খাওয়ার কথা বলে। কারণটা এসেছে তাফসীর থেকে, আয়াতের শব্দে তা বলা নেই।"
          },
          {
            "en": "The verses that follow carry the scene forward, and they are left to their own study: bellies filled, scalding water drunk on top, drinking like thirsty camels, and then 56:56, hadha nuzuluhum yawm al-din, this is their hospitality on the Day of Recompense. Ibn Kathir sets that last word beside 18:107, where the Gardens of Firdaws are the nuzul of those who believe and do good. Read back from 56:56, the trees of zaqqum open a welcome that is no welcome at all. That is as far as this article goes into the neighbouring verses.",
            "bn": "পরের আয়াতগুলো দৃশ্যটাকে সামনে নিয়ে যায়, আর সেগুলোর আলোচনা তাদের নিজেদের জায়গার জন্য রাখা হলো: পেট ভরানো, তার উপর ফুটন্ত পানি পান, পিপাসার্ত উটের মতো পান করা, তারপর ৫৬:৫৬, হাযা নুযুলুহুম ইয়াওমাদ দীন, প্রতিফল দিবসে এই তাদের আপ্যায়ন। ইবন কাসীর এই শেষ শব্দটিকে রাখেন ১৮:১০৭ আয়াতের পাশে, যেখানে ফিরদাউসের বাগান হলো ঈমান এনে সৎকাজ করা লোকদের নুযুল। ৫৬:৫৬ থেকে পেছন ফিরে পড়লে জাক্কুম গাছ এমন এক আপ্যায়নের শুরু, যা আসলে কোনো আপ্যায়নই নয়। প্রতিবেশী আয়াতগুলো নিয়ে এ প্রবন্ধ এর বেশি এগোবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Address Stays Where It Points",
          "bn": "সম্বোধন যাদের, তাদেরই থাকে"
        },
        "p": [
          {
            "en": "The address in 56:51 is to the astray, the deniers, and at-Tabari places it among the companions of the left. The verse speaks only of what it names: the end of a group marked by its straying and its denial, told in the Qur'an's own words. It licenses nothing against any living person or community. It does not tell a reader who belongs among the astray, and it gives nobody the right to say of a neighbour, a relative or a people that zaqqum is waiting for them.",
            "bn": "৫৬:৫১ আয়াতের সম্বোধন পথভ্রষ্ট অস্বীকারকারীদের প্রতি, আর তাবারী তাদের গণ্য করেন বাম দিকের দলের মধ্যে। আয়াতটি সেটুকুই বর্ণনা করে, যা পাঠে আছে: পথ হারানো আর অস্বীকারে চিহ্নিত একটি দলের পরিণতি, কুরআনের নিজের ভাষায়। এটি কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কে পথভ্রষ্টদের মধ্যে পড়ে, আয়াত পাঠককে তা বলে দেয় না। প্রতিবেশী, আত্মীয় বা কোনো জাতির ব্যাপারে জাক্কুম তাদের অপেক্ষায় আছে, এ কথা বলার অধিকারও আয়াত কাউকে দেয় না।"
          },
          {
            "en": "What the verse does show is how a person comes to be addressed this way. At-Tabari's gloss, denying Allah's threat and His promise, and as-Sa'di's, following the road of ruin, both describe a course that is taken, not a mark someone is born with. The reader's share in the verse is to ask whether any part of that road runs through his own days, and to leave the naming of others to Allah, who alone knows how each life ends and where each heart stands.",
            "bn": "আয়াত যা দেখায় তা হলো, একজন মানুষ কীভাবে এমন সম্বোধনের পাত্র হয়ে ওঠে। তাবারীর ব্যাখ্যায় তারা আল্লাহর সতর্কবাণী ও প্রতিশ্রুতিকে মিথ্যা বলে, আর সা'দীর ব্যাখ্যায় তারা ধ্বংসের পথের অনুসারী। দুটি ব্যাখ্যাই বলে বেছে নেওয়া এক পথের কথা, জন্মগত কোনো দাগের কথা নয়। আয়াতে পাঠকের ভাগ হলো নিজেকে জিজ্ঞেস করা, সেই পথের কোনো অংশ তার নিজের দিনগুলোর ভেতর দিয়ে গেছে কি না। আর অন্যদের নাম ঠিক করার কাজটা ছেড়ে দেওয়া আল্লাহর হাতে, যিনি একাই জানেন কার জীবন কীভাবে শেষ হবে আর কার অন্তর কোথায় দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meal Announced Ahead",
          "bn": "আগেভাগে ঘোষিত খাবার"
        },
        "p": [
          {
            "en": "The predicate is a participle, the emphasis is doubled, and the trees are named at once. Everything in the wording closes the door on doubt about the outcome. Yet the sentence is spoken now, in the recitation of the surah, before the Day it describes. The Muyassar and at-Tabari both say that those addressed denied al-wa'id, Allah's threat. A threat announced before it falls is also a warning, and a warning means something only to someone who still has time to act on it.",
            "bn": "বিধেয় শব্দটি কর্তাবাচক বিশেষ্য, জোর দেওয়া হয়েছে দ্বিগুণ, আর গাছগুলোর নামও বলে দেওয়া হয়েছে সঙ্গে সঙ্গে। শব্দের প্রতিটি অংশ পরিণতি নিয়ে সন্দেহের দরজা বন্ধ করে দেয়। তবু বাক্যটি বলা হচ্ছে এখনই, সূরার তিলাওয়াতে, যে দিনের বর্ণনা দিচ্ছে তা আসার আগে। মুয়াসসার আর তাবারী দুজনেই বলেন, সম্বোধিত লোকেরা আল ওয়াঈদ, আল্লাহর সতর্কবাণীকে মিথ্যা বলেছিল। যে শাস্তির কথা আসার আগেই জানানো হয়, তা একটা সাবধানবাণীও। আর সাবধানবাণীর অর্থ আছে কেবল তার কাছে, যার হাতে এখনো কাজ করার সময় আছে।"
          },
          {
            "en": "So the verse has two kinds of hearers. For the deniers it describes, it completes a sentence they began with their own question about being raised. For anyone reciting it today, it is a sentence still being read, with the Day not yet come. Reading it well means letting the certainty of its wording sharpen the reader's own care, not using that certainty to measure the distance between oneself and others. A meal named this far in advance can be heard as a call never to come near that table.",
            "bn": "তাই আয়াতের শ্রোতা দুই ধরনের। যে অস্বীকারকারীদের কথা আয়াতে আছে, তাদের বেলায় এটি সেই বাক্যের শেষ অংশ, যার শুরু তারা নিজেরাই করেছিল পুনরুত্থান নিয়ে প্রশ্ন তুলে। আর আজ যে এটি তিলাওয়াত করে, তার কাছে বাক্যটি এখনো পড়া হচ্ছে, সেই দিন এখনো আসেনি। ভালোভাবে পড়ার মানে হলো শব্দের এই নিশ্চয়তা দিয়ে নিজের সাবধানতাকে আরও ধারালো করা, নিজের আর অন্যদের মধ্যে দূরত্ব মাপা নয়। এত আগে থেকে যে খাবারের কথা জানিয়ে দেওয়া হলো, তাকে শোনা যায় সেই দস্তরখানের ধারেকাছেও না যাওয়ার ডাক হিসেবে।"
          }
        ]
      }
    ]
  },
  "56:53": {
    "sections": [
      {
        "h": {
          "en": "From Eating to Filling",
          "bn": "খাওয়া থেকে পেট ভরানো"
        },
        "p": [
          {
            "en": "Fa-mali'una minha l-butun: and filling the bellies from it. The verse has three words and no subject of its own. It continues the sentence that opened in 56:51, then indeed you, O you who are astray and deny, and whose predicate came in 56:52, you will surely be eaters from trees of zaqqum. Here a second predicate is joined on with the letter fa. The eating named in the previous verse does not stop at a taste; it goes on until the bellies are full. The next two verses are joined on with the same letter.",
            "bn": "ফামালিউনা মিনহাল বুতুন: আর তা দিয়ে পেট ভর্তি করবে। আয়াতটি তিনটি শব্দের, এর নিজস্ব কোনো কর্তা নেই। বাক্যটা শুরু হয়েছিল ৫৬:৫১ আয়াতে: তারপর তোমরা, হে পথভ্রষ্ট মিথ্যারোপকারীরা। তাদের সম্পর্কে প্রথম খবরটা এসেছিল ৫৬:৫২ আয়াতে: তোমরা অবশ্যই জাক্কুম গাছ থেকে খাবে। এখানে ফা অক্ষর দিয়ে জুড়ে দেওয়া হলো দ্বিতীয় খবর। আগের আয়াতের খাওয়া এক কামড়ে থামে না, চলতে থাকে পেট ভরে যাওয়া পর্যন্ত। পরের দুটি আয়াতও জুড়েছে এই একই অক্ষর দিয়ে।"
          },
          {
            "en": "The Muyassar reads 56:52 to 56:55 as one passage and paraphrases them in a single run: eating from the zaqqum, filling the bellies, drinking scalding water on top of it, drinking like thirsty camels. Ibn Kathir quotes 56:51 to 56:53 together before his comment, and at-Tabari's entry on 56:51 already explains this verse. Read as a group, the four verses move in steps, and this verse is the step at which the eating reaches its full extent. The participle mali'una, like akiluna before it, names those addressed by what they will be doing.",
            "bn": "মুয়াসসার ৫৬:৫২ থেকে ৫৬:৫৫ পর্যন্ত আয়াতগুলোকে এক অংশ ধরে এক টানে ব্যাখ্যা করে: জাক্কুম থেকে খাওয়া, পেট ভরানো, তার উপর ফুটন্ত পানি পান করা, পিপাসার্ত উটের মতো পান করা। ইবন কাসীর মন্তব্যের আগে ৫৬:৫১ থেকে ৫৬:৫৩ একসঙ্গে উদ্ধৃত করেন। আর তাবারী ৫৬:৫১ আয়াতের আলোচনাতেই এ আয়াতের ব্যাখ্যা দিয়ে ফেলেন। চারটি আয়াত একসঙ্গে পড়লে দেখা যায়, দৃশ্যটা ধাপে ধাপে এগোয়। এ আয়াত সেই ধাপ, যেখানে খাওয়া তার শেষ সীমায় পৌঁছায়। আগের আয়াতের আকিলূনা, মানে যারা খাবে, আর এখানকার মালিউনা, মানে যারা ভরাবে, দুটো শব্দই একই ধাঁচের। যাদের সম্বোধন করা হচ্ছে, তাদের চেনানো হচ্ছে তারা যা করবে তা দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bellies Without a Pronoun",
          "bn": "সর্বনাম ছাড়া পেট"
        },
        "p": [
          {
            "en": "The verse says al-butun, the bellies, with the definite article and no possessive. Your bellies is the sense, since the address in 56:51 is to you, and the translation on this site supplies the word. The commentators make the same move in their paraphrases, each in his own grammatical person. The Muyassar writes butunakum, your bellies, keeping the second person of the address. At-Tabari writes fa-mali'una min al-shajar al-zaqqum butunahum, filling their bellies from the zaqqum trees, and Ibn Kathir writes hatta yamla'u minha butunahum, until they fill their bellies from it.",
            "bn": "আয়াতে আছে আল-বুতুন, পেটগুলো। শব্দটার সঙ্গে নির্দিষ্টবাচক আল আছে, কিন্তু কার পেট তা বলা নেই। অর্থ অবশ্য তোমাদের পেট, কারণ ৫৬:৫১ আয়াতে সম্বোধন তোমাদেরকেই। এ সাইটের অনুবাদেও শব্দটা জুড়ে দেওয়া হয়েছে। তাফসীরকারেরাও নিজের নিজের ভাষ্যে একই কাজ করেন, যার যার মতো করে। মুয়াসসার লেখে বুতুনাকুম, তোমাদের পেট, অর্থাৎ সম্বোধনের ধরনটা ধরে রাখে। তাবারী লেখেন, তারা জাক্কুম গাছ থেকে নিজেদের পেট ভরাবে। আর ইবন কাসীরের ভাষায়: যতক্ষণ না তারা তা দিয়ে নিজেদের পেট ভরিয়ে ফেলে।"
          },
          {
            "en": "These are paraphrases, and they explain the sense without changing the wording. The verse itself keeps the bellies in the general form, and none of the commentaries consulted for it remarks on the article, so nothing further is built on it here. What all of them repeat is the verb. Each paraphrase keeps the idea of filling: mali'una in the Muyassar and at-Tabari, yamla'u in Ibn Kathir. Not one of them softens it into eating a little or tasting. The verse speaks of full bellies, and the commentators leave them full.",
            "bn": "এগুলো ব্যাখ্যামূলক ভাষ্য। অর্থ খুলে বলে, শব্দ বদলায় না। আয়াত নিজে পেটের কথা বলেছে সাধারণভাবে। আর এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আল নিয়ে কিছু বলেনি। তাই এর উপর এখানে আর কিছু দাঁড় করানো হচ্ছে না। সবাই যা বারবার বলেছেন, তা হলো ক্রিয়াটা। প্রতিটি ভাষ্যে ভরানোর কথাটাই টিকে আছে: মুয়াসসার আর তাবারীতে মালিউনা, ইবন কাসীরে ইয়ামলাউ। একজনও একে নরম করে একটু খাওয়া বা চেখে দেখা বানাননি। আয়াত বলছে ভরা পেটের কথা, তাফসীরকারেরাও পেট ভরাই রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Feminine Points",
          "bn": "স্ত্রীলিঙ্গ সর্বনামের ঠিকানা"
        },
        "p": [
          {
            "en": "Minha, from it, is a feminine pronoun. What does it refer to? The word for the trees in 56:52 is shajar, a collective, and at-Tabari reports that the grammarians differed over why a feminine pronoun follows it. The first view he records was looked at in this site's study of 56:52: shajar can be treated as either gender, and the feminine comes from taking it as shajara, a single tree, since that word can stand for a whole kind. The text filed under this verse carries the rest of his report.",
            "bn": "মিনহা, তা থেকে। এখানে সর্বনামটা স্ত্রীলিঙ্গ। প্রশ্ন হলো, এটা কোন শব্দের দিকে ফিরছে? ৫৬:৫২ আয়াতে গাছের জন্য শব্দ এসেছে শাজার, যা সমষ্টিবাচক। তাবারী জানান, এর পরে স্ত্রীলিঙ্গ সর্বনাম কেন এল, তা নিয়ে আরবি ভাষাবিদদের মধ্যে মতভেদ হয়েছে। তাঁর উল্লেখ করা প্রথম মতটি এ সাইটের ৫৬:৫২ আয়াতের আলোচনায় দেখা হয়েছে। সে মতে শাজার শব্দটি দুই লিঙ্গেই চলে। আর স্ত্রীলিঙ্গ এসেছে শব্দটিকে শাজারা, মানে একটি গাছ ধরে নেওয়ায়, কারণ এ শব্দ গোটা জাতকেও বোঝাতে পারে। তাঁর বাকি আলোচনা এসেছে এ আয়াতের অংশে।"
          },
          {
            "en": "There he gives the view of a grammarian of Kufa. Minha means from the tree, shajara. Had the verse said minhu, with a masculine pronoun, that too would have been correct, the pronoun then going back to shajar. As it stands, the feminine is a reference to shajar as well, because shajar is treated as feminine and as masculine, just as tamr, dates, is. On this account nothing irregular has happened: the word for the trees allows either pronoun, and the verse has used one of the two.",
            "bn": "সেখানে তিনি কুফার এক ভাষাবিদের মত তুলে ধরেন। মিনহা মানে গাছটি থেকে, অর্থাৎ শাজারা থেকে। আয়াতে যদি পুংলিঙ্গ সর্বনাম দিয়ে মিনহু বলা হতো, সেটাও শুদ্ধ হতো, তখন সর্বনাম ফিরত শাজার শব্দের দিকে। আর এখন যে স্ত্রীলিঙ্গ এসেছে, তা-ও শাজারকেই বোঝায়। কারণ শাজার শব্দ স্ত্রীলিঙ্গেও চলে, পুংলিঙ্গেও চলে, ঠিক যেমন চলে তামর, মানে খেজুর। এ ব্যাখ্যায় অস্বাভাবিক কিছু ঘটেনি। গাছের শব্দটা দুই সর্বনামই নিতে পারে, আয়াত তার একটি বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Meaning One Way, Wording Another",
          "bn": "অর্থে এক লিঙ্গ, শব্দে আরেক"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own judgement: the correct view, in his words, is the second. In fa-mali'una minha, the pronoun means the shajar and is made feminine for the meaning. Then in the very next verse, fa-sharibuna 'alayhi, drinking on top of it, the pronoun is masculine, following the outward wording of shajar. One collective noun is referred to twice, once by what it means and once by how it is spoken, and at-Tabari sees no clash between the two pronouns. On his reading the verse and its neighbour are two sides of one usage.",
            "bn": "এরপর তাবারী নিজের রায় দেন। তাঁর ভাষায়, সঠিক মত দ্বিতীয়টি। ফামালিউনা মিনহা কথায় সর্বনামটি শাজারকেই বোঝায়, তবে অর্থের দিকে তাকিয়ে তাকে স্ত্রীলিঙ্গ করা হয়েছে। আবার ঠিক পরের আয়াতে, ফাশারিবূনা আলাইহি, তার উপর পান করবে, সেখানে সর্বনাম পুংলিঙ্গ, কারণ সেখানে খেয়াল রাখা হয়েছে শাজার শব্দের বাহ্যিক রূপের দিকে। একই সমষ্টিবাচক শব্দের দিকে দুবার ইঙ্গিত করা হলো। একবার তার অর্থ ধরে, আরেকবার তার উচ্চারিত রূপ ধরে। তাবারী দুই সর্বনামের মধ্যে কোনো বিরোধ দেখেন না। তাঁর পাঠে এ আয়াত আর পরের আয়াত একই ভাষারীতির দুই দিক।"
          },
          {
            "en": "Al-Qurtubi, on this verse, gives a shorter account with a different emphasis, close to the first words of the Kufan view. Minha, he says, means from the tree, li-anna al-maqsud min al-shajar shajara, because what is intended by shajar is a tree. Where at-Tabari has the feminine follow the meaning of the collective, al-Qurtubi has it follow the single tree that the collective stands for. Both agree that the pronoun refers to the zaqqum and to nothing else. They differ in how they get there, and each is left here as he states it.",
            "bn": "কুরতুবী এ আয়াতে ছোট একটি ব্যাখ্যা দেন, তবে জোরটা একটু অন্য জায়গায়। তাঁর কথা কুফার ভাষাবিদের মতের শুরুর অংশের কাছাকাছি। তিনি বলেন, মিনহা মানে গাছটি থেকে, কারণ শাজার বলে উদ্দেশ্য একটি গাছ। তাবারীর মতে স্ত্রীলিঙ্গ এসেছে সমষ্টিবাচক শব্দের অর্থ ধরে। কুরতুবীর মতে এসেছে সেই একক গাছ ধরে, যার প্রতিনিধি এই সমষ্টিবাচক শব্দ। দুজনেই একমত যে সর্বনামটি জাক্কুমকেই বোঝায়, অন্য কিছুকে নয়। পার্থক্য শুধু সেখানে পৌঁছানোর পথে। দুজনের কথাই এখানে রাখা হলো যেভাবে তাঁরা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi also comments on the phrase in 56:52 that this verse completes. The first min in min shajarin may be za'ida, an added particle, so that the verse would amount to eaters of trees of zaqqum. Or the object may be left unstated, as if it said eaters, from trees of zaqqum, of food. Either way, min zaqqum describes shajar, though he notes that its grammatical case works out differently under each reading. For this verse the result is simple: whether the trees or a food drawn from them, minha brings the filling back to the zaqqum.",
            "bn": "যে বাক্যাংশকে এ আয়াত পূর্ণ করে, ৫৬:৫২ আয়াতের সেই কথাটি নিয়েও কুরতুবী মন্তব্য করেন। মিন শাজারিন কথার প্রথম মিন হতে পারে অতিরিক্ত অব্যয়। তাহলে অর্থ দাঁড়ায়: জাক্কুম গাছই তারা খাবে। আবার হতে পারে খাওয়ার বস্তুটা উহ্য রাখা হয়েছে, যেন বলা হয়েছে: জাক্কুম গাছ থেকে খাবার খাবে। দুই অবস্থাতেই মিন জাক্কুম কথাটি শাজারের বিশেষণ। তবে তিনি জানান, কোন পাঠ ধরা হচ্ছে তার উপর নির্ভর করে শব্দটির বিভক্তি বদলায়। এ আয়াতের জন্য ফলাফল সহজ। গাছ নিজেই হোক বা তা থেকে নেওয়া খাবার, মিনহা পেট ভরানোকে ফিরিয়ে আনে জাক্কুমের কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Words Shared With al-Saffat",
          "bn": "সাফফাতের সঙ্গে মিলে যাওয়া তিন শব্দ"
        },
        "p": [
          {
            "en": "The verse has a near twin. In 37:66, in the passage on the tree in al-Saffat, the Qur'an says fa-innahum la-akiluna minha fa-mali'una minha l-butun: and indeed they will be eating from it and filling the bellies from it. The last three words there are the three words of this verse. The differences lie around them. Al-Saffat speaks of them rather than to you, and it names the tree with the singular shajara: shajaratu z-zaqqum in 37:62, innaha shajaratun in 37:64. There the feminine minha follows a feminine word, and it comes twice.",
            "bn": "এ আয়াতের প্রায় হুবহু একটি জোড়া আছে। সূরা সাফফাতে গাছটির আলোচনায় ৩৭:৬৬ আয়াতে কুরআন বলে: ফাইন্নাহুম লাআকিলূনা মিনহা ফামালিউনা মিনহাল বুতুন, তারা তা থেকে খাবে আর তা দিয়ে পেট ভরাবে। সেখানকার শেষ তিনটি শব্দ আর এ আয়াতের তিনটি শব্দ একই। পার্থক্য আশপাশে। সাফফাতে কথা বলা হয়েছে তাদের সম্পর্কে, সরাসরি সম্বোধনে নয়। আর সেখানে গাছের নাম এসেছে একবচন শাজারা দিয়ে: ৩৭:৬২ আয়াতে শাজারাতুয যাক্কুম, ৩৭:৬৪ আয়াতে ইন্নাহা শাজারাতুন। তাই সেখানে স্ত্রীলিঙ্গ মিনহা এসেছে স্ত্রীলিঙ্গ শব্দের পরেই, তাও দুবার।"
          },
          {
            "en": "The pronoun of the drink differs too. Al-Saffat goes on in 37:67: thumma inna lahum 'alayha la-shawban min hamim, then on top of it they will have a mixture of scalding water, with 'alayha, feminine. Al-Waqi'ah, which used the collective shajar, goes on with 'alayhi, masculine. The commentaries consulted for this verse do not set the two passages side by side, so this is an observation from the wording alone, which anyone can check. It sits easily with at-Tabari's account: in these two passages, the collective shajar takes both pronouns, the singular shajara only the feminine.",
            "bn": "পানীয়ের বেলায় সর্বনামও আলাদা। সাফফাত ৩৭:৬৭ আয়াতে এগিয়ে যায় এভাবে: সুম্মা ইন্না লাহুম আলাইহা লাশাওবাম মিন হামীম, তারপর তার উপর তাদের জন্য থাকবে ফুটন্ত পানির মিশ্রণ। এখানে আলাইহা, স্ত্রীলিঙ্গ। আর ওয়াকিআ, যেখানে এসেছে সমষ্টিবাচক শাজার, এগিয়ে যায় আলাইহি দিয়ে, পুংলিঙ্গ। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই দুই অংশকে পাশাপাশি রেখে দেখায়নি। তাই এটা শুধু শব্দ থেকে করা একটা পর্যবেক্ষণ, যে কেউ মিলিয়ে দেখতে পারেন। তাবারীর ব্যাখ্যার সঙ্গে এটা সহজেই মেলে। এই দুই জায়গায় সমষ্টিবাচক শাজার দুই সর্বনামই নিয়েছে, আর একবচন শাজারা নিয়েছে কেবল স্ত্রীলিঙ্গ।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized Before They Eat",
          "bn": "খাওয়ার আগে পাকড়াও"
        },
        "p": [
          {
            "en": "Ibn Kathir's note on this verse is a single sentence, and its verbs are passive: wa-dhalika annahum yuqbaduna wa-yusjaruna hatta ya'kulu min shajar al-zaqqum hatta yamla'u minha butunahum. That is, they are seized, and yusjarun, until they eat from the zaqqum trees, until they fill their bellies from it. The second verb is the one the Qur'an uses in 40:72 of those in the Fire: thumma fi n-nari yusjarun. Ibn Kathir does not gloss it, so it is left untranslated here rather than given a sense the fetched text does not state.",
            "bn": "এ আয়াতে ইবন কাসীরের মন্তব্য মাত্র একটি বাক্যের, আর তার ক্রিয়াগুলো কর্মবাচ্যে। তিনি লেখেন: তাদের পাকড়াও করা হবে, আর ইউসজারূন, যতক্ষণ না তারা জাক্কুম গাছ থেকে খায়, যতক্ষণ না তা দিয়ে নিজেদের পেট ভরিয়ে ফেলে। দ্বিতীয় ক্রিয়াটি কুরআন ব্যবহার করেছে ৪০:৭২ আয়াতে, জাহান্নামবাসীদের প্রসঙ্গে: সুম্মা ফিন নারি ইউসজারূন। ইবন কাসীর শব্দটির অর্থ খুলে বলেননি। তাই এখানেও এর অনুবাদ করা হলো না। সংগ্রহ করা লেখায় যে অর্থ নেই, তা চাপিয়ে দেওয়ার চেয়ে এটাই ভালো।"
          },
          {
            "en": "What the sentence does make plain is the shape of the scene. In his wording the eating is something that happens to them, not an appetite indulged, and two hatta clauses mark a limit reached in two stages: first the eating, then bellies full. Al-Baghawi, on this verse, does no more than repeat its words. None of the commentaries consulted for 56:53 attaches a hadith to it, so no narration is quoted here; the narration about zaqqum and its grading are discussed in the study of 44:43, and the reader is pointed there.",
            "bn": "বাক্যটি যা স্পষ্ট করে, তা হলো দৃশ্যের গড়ন। তাঁর ভাষায় খাওয়াটা তাদের সঙ্গে ঘটানো হচ্ছে, তারা রুচি মিটিয়ে খাচ্ছে না। আর দুবার আসা হাত্তা, মানে যতক্ষণ না, দুই ধাপে একটা সীমায় পৌঁছানো দেখায়: আগে খাওয়া, তারপর পেট ভরে যাওয়া। বাগাভী এ আয়াতে আয়াতের শব্দগুলো আবার উল্লেখ করা ছাড়া আর কিছু বলেননি। ৫৬:৫৩ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এখানে কোনো বর্ণনা উদ্ধৃত হলো না। জাক্কুম বিষয়ক বর্ণনাটি আর তার মান নিয়ে আলোচনা আছে ৪৪:৪৩ আয়াতের পাঠে, পাঠককে সেখানে দেখতে বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hunger That Burns Within",
          "bn": "ভেতরে জ্বলতে থাকা ক্ষুধা"
        },
        "p": [
          {
            "en": "Why would anyone fill himself with a food the commentators count among the ugliest of trees? The Muyassar's answer, noted in the study of 56:52, is li-shiddat al-ju', from the severity of hunger. As-Sa'di, on this verse, gives the fullest answer among the sources. What made them eat it, hideous as it is, was al-ju' al-mufrit, an excessive hunger, alladhi yaltahibu fi akbadihim, which blazes in their livers, wa-takadu tanqati'u minhu af'idatuhum, and from which their hearts are almost torn apart.",
            "bn": "যে গাছকে তাফসীরকারেরা সবচেয়ে কুৎসিত গাছগুলোর একটি বলেছেন, তা দিয়ে কেউ পেট ভরাবে কেন? মুয়াসসারের উত্তর, যা ৫৬:৫২ আয়াতের পাঠে এসেছে: ক্ষুধার তীব্রতার কারণে। এ আয়াতে সবচেয়ে বিস্তারিত উত্তর দেন সা'দী। তিনি বলেন, এত জঘন্য হওয়া সত্ত্বেও যা তাদের এটা খেতে বাধ্য করেছে, তা হলো সীমাছাড়া ক্ষুধা। সে ক্ষুধা তাদের কলিজায় দাউদাউ করে জ্বলে, আর তার জ্বালায় তাদের অন্তর যেন ছিঁড়ে যাওয়ার উপক্রম হয়।"
          },
          {
            "en": "He then turns the description back on itself. Hadha al-ta'am alladhi yadfa'una bihi al-ju': this is the food with which they try to push the hunger away, and it is the food that la yusminu wa-la yughni min ju', neither nourishes nor avails against hunger. Those last words are the Qur'an's own, from 88:7, where they describe dari', named in 88:6 as the only food of those that passage speaks of. As-Sa'di borrows them here. The food fills the belly and leaves the hunger it was eaten for unanswered.",
            "bn": "তারপর তিনি বর্ণনাটাকে তার নিজের দিকেই ঘুরিয়ে দেন। এই সেই খাবার, যা দিয়ে তারা ক্ষুধা ঠেকাতে চায়। অথচ এটাই সেই খাবার, যা পুষ্টি দেয় না, ক্ষুধাও মেটায় না। শেষ কথাটুকু কুরআনেরই, ৮৮:৭ আয়াত থেকে নেওয়া। সেখানে এ বর্ণনা দাড়ী' নামের খাবারের, ৮৮:৬ আয়াত যাকে বলেছে ওই আয়াতে উল্লিখিত লোকদের একমাত্র খাবার। সা'দী কথাটা এখানে ধার করে এনেছেন। খাবারে পেট ভরে, কিন্তু যে ক্ষুধার জন্য খাওয়া, সে ক্ষুধা থেকেই যায়।"
          },
          {
            "en": "So the verse holds two things together. The bellies are full, as every paraphrase insists, and the hunger is not met, as as-Sa'di's borrowed words say. The next verses add thirst: the Muyassar describes water at the extreme of heat that does not quench thirst, drunk in quantity like camels that are never quenched because of an illness that afflicts them. Those verses have their own study. Here it is enough to see that the filling answers nothing, and that what follows it is a thirst of the same kind.",
            "bn": "তাই আয়াতটি দুটি জিনিস একসঙ্গে ধরে রাখে। পেট ভরা, প্রতিটি ভাষ্য যেটা জোর দিয়ে বলে। আবার ক্ষুধা মেটে না, সা'দীর ধার করা কথাগুলো যেটা বলে। পরের আয়াতগুলো যোগ করে পিপাসা। মুয়াসসার বর্ণনা দেয় চরম গরম পানির, যা পিপাসা মেটায় না। তারা তা পান করবে প্রচুর পরিমাণে, সেই পিপাসার্ত উটের মতো, যারা কোনো রোগের কারণে কখনো তৃপ্ত হয় না। সে আয়াতগুলোর আলাদা পাঠ আছে। এখানে এটুকু দেখাই যথেষ্ট যে পেট ভরানো কিছুই মেটায় না, আর তার পরে আসে একই ধরনের পিপাসা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Picture That Names No One",
          "bn": "যে ছবি কারও নাম নেয় না"
        },
        "p": [
          {
            "en": "The verse describes the end of those named in 56:51, the astray who deny, whom at-Tabari places among the companions of the left. It describes what the text describes. It licenses nothing against any living person or community, and it gives no one the right to say of a neighbour, a relative or a people that this meal is waiting for them. How each life ends is known to Allah alone, and the passage marks a course of straying and denial, not a group a reader may fill with names.",
            "bn": "আয়াতটি বর্ণনা করছে ৫৬:৫১ আয়াতে যাদের কথা বলা হয়েছে তাদের পরিণতি: পথভ্রষ্ট মিথ্যারোপকারীরা, তাবারী যাদের বাম দিকের লোকদের মধ্যে গণ্য করেন। আয়াত যা বলে, শুধু তা-ই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা কোনো জাতি সম্পর্কে কেউ বলতে পারে না যে এই খাবার তাদের জন্য অপেক্ষা করছে। কার জীবন কীভাবে শেষ হবে, তা কেবল আল্লাহই জানেন। আয়াত দেখায় পথভ্রষ্টতা আর অস্বীকারের একটা পথ, এমন কোনো দল নয় যাতে পাঠক নাম বসাতে পারে।"
          },
          {
            "en": "What the verse may fairly do is turn the reader inward. Its scene is a hunger met by something that fills and does not nourish, and a reader may recognise that pattern in this life, where a person can keep reaching for what leaves him as empty as before. That is a reflection drawn from the picture, not a commentator's reading. The scene itself is told before the Day comes, while anyone who hears it can still turn, with whatever hunger he carries, towards Allah and the guidance He sent.",
            "bn": "আয়াত যা ন্যায্যভাবে করতে পারে, তা হলো পাঠককে নিজের দিকে ফেরানো। এর দৃশ্যে ক্ষুধার সামনে আসে এমন জিনিস, যা পেট ভরায় কিন্তু পুষ্টি দেয় না। এ দুনিয়াতেও পাঠক এই ধরনটা চিনতে পারেন। মানুষ বারবার এমন কিছুর দিকে হাত বাড়ায়, যা তাকে আগের মতোই ফাঁকা রেখে দেয়। এটা ছবি থেকে টানা একটা চিন্তা, কোনো তাফসীরকারের ব্যাখ্যা নয়। দৃশ্যটা শোনানো হচ্ছে সেই দিন আসার আগে। যে শোনে, সে এখনো ফিরতে পারে। যে ক্ষুধাই বয়ে বেড়াক, তা নিয়ে ফিরতে পারে আল্লাহর দিকে আর তাঁর পাঠানো হিদায়াতের দিকে।"
          }
        ]
      }
    ]
  },
  "56:55": {
    "sections": [
      {
        "h": {
          "en": "Drinking Named a Second Time",
          "bn": "পানের কথা দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "Fa-sharibuna shurba al-him: and drinking as al-him drink. These three Arabic words close a run of verses addressed to those astray who deny, the address that opens in 56:51. Two of those verses, on eating from the trees of zaqqum and filling bellies with it, have their own studies. The verse just before this one, 56:54, names the drink itself: and drinking on top of it from the hamim, the scalding water. Then the same participle comes again, fa-sharibuna, and this time the verse names not what is drunk but how it is drunk.",
            "bn": "ফাশারিবূনা শুরবাল হীম: আর তারা পান করবে হীম যেভাবে পান করে। আরবিতে মাত্র তিনটি শব্দ। এগুলো দিয়ে শেষ হচ্ছে সেই আয়াতগুলো, যার সম্বোধন শুরু হয়েছে ৫৬:৫১-এ, পথভ্রষ্ট অস্বীকারকারীদের উদ্দেশে। জাক্কুম গাছ থেকে খাওয়া আর তা দিয়ে পেট ভরানোর আয়াত দুটি নিয়ে আলাদা আলোচনা আছে। ঠিক আগের আয়াত, ৫৬:৫৪, পানীয়টার নাম বলে দেয়: তার উপর তারা পান করবে হামীম, অর্থাৎ ফুটন্ত পানি। এরপর একই শব্দ আবার আসে, ফাশারিবূনা। এবার আয়াত জানায় না কী পান করা হবে, জানায় কীভাবে পান করা হবে।"
          },
          {
            "en": "The commentators read the two verses together. The Muyassar, which glosses 56:52 to 56:55 as one passage, says they drink on top of the zaqqum water at the utmost of heat, water that does not quench thirst, and then drink of it in quantity, like thirsty camels that are not quenched because of a disease that strikes them. As-Sa'di calls it the worst of drinks: water of hamim that boils in the bellies, drunk on top of that food as al-him drink. Ibn Kathir quotes the two verses as a pair before he glosses the last word.",
            "bn": "তাফসীরকারেরা আয়াত দুটি একসঙ্গে পড়েন। মুয়াসসার ৫৬:৫২ থেকে ৫৬:৫৫ পর্যন্ত একটি অংশ হিসেবে ব্যাখ্যা করে। সেখানে বলা হয়েছে, জাক্কুমের উপর তারা পান করবে চরম উত্তপ্ত পানি, যা পিপাসা মেটায় না। তারপর তা পান করবে প্রচুর পরিমাণে, সেই তৃষ্ণার্ত উটের মতো, যার তৃষ্ণা কোনো রোগের কারণে মেটে না। সা'দী একে বলেন সবচেয়ে নিকৃষ্ট পানীয়। পেটের ভেতর টগবগ করে ফোটা হামীমের পানি, যা ওই খাবারের উপর হীমের মতো পান করা হবে। ইবন কাসীরও শেষ শব্দটির ব্যাখ্যায় যাওয়ার আগে দুই আয়াত জোড়া ধরে উদ্ধৃত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shurb With Either Vowel",
          "bn": "পেশ দিয়ে, না যবর দিয়ে"
        },
        "p": [
          {
            "en": "The second word has two readings. Al-Qurtubi reports that Nafi', 'Asim and Hamzah read shurb, with a dammah on the shin, and the rest read sharb, with a fathah. Al-Baghawi gives the dammah to the people of Madinah, 'Asim and Hamzah, and the fathah to the rest. Al-Qurtubi calls them two good usages: the Arabs, he says, say sharb, shurb and shirb, and shurub with two dammahs as well. The text printed on this site carries the dammah, shurb, and the fathah stands beside it as a recognised reading of equal standing.",
            "bn": "দ্বিতীয় শব্দটির দুই রকম কিরাআত আছে। কুরতুবী জানান, নাফি', আসিম ও হামযা পড়েছেন শুরব, শীন অক্ষরে পেশ দিয়ে। বাকিরা পড়েছেন শারব, যবর দিয়ে। বাগাভী পেশের কিরাআত দেন মদীনাবাসী, আসিম ও হামযাকে, আর যবরের কিরাআত বাকিদের। কুরতুবীর মতে দুটোই আরবদের উত্তম ব্যবহার। তিনি বলেন, আরবরা শারব, শুরব, শিরব বলে, দুই পেশ দিয়ে শুরুবও বলে। এই সাইটে ছাপা পাঠে আছে পেশ, অর্থাৎ শুরব। যবরের পাঠও স্বীকৃত কিরাআত, মর্যাদায় সমান।"
          },
          {
            "en": "Then comes the grammar. Al-Qurtubi quotes Abu Zayd: he heard the Arabs say the word with dammah, fathah and kasrah, and the fathah is the true verbal noun, because every verbal noun of a three-letter verb is at base fa'l, as the single instance shows: sharba, one drink. With the dammah it is the noun. Others, al-Qurtubi adds, treat both as verbal nouns, sharb like akl and shurb like dhikr, while shirb with a kasrah is the thing drunk. Al-Baghawi draws the same line briefly: the fathah is the verbal noun, the dammah a noun carrying its sense.",
            "bn": "এরপর ব্যাকরণের কথা। কুরতুবী আবু যায়দের কথা উদ্ধৃত করেন। তিনি আরবদের মুখে শব্দটি পেশ, যবর, যের তিনভাবেই শুনেছেন। তবে আসল মাসদার যবরওয়ালা রূপ। কারণ তিন অক্ষরের ক্রিয়ার প্রতিটি মাসদারের মূল রূপ ফা'ল, আর একবারের কাজ বোঝাতে গেলেই তা ধরা পড়ে: শারবা, একবার পান। পেশ দিলে শব্দটি হয় ইসম। কুরতুবী আরও জানান, কেউ কেউ দুটোকেই মাসদার ধরেন: শারব যেমন আকল, শুরব যেমন যিকর। আর যের দিয়ে শিরব মানে যা পান করা হয়। বাগাভীও সংক্ষেপে একই ভাগ করেন: যবরে মাসদার, পেশে মাসদারের অর্থবাহী ইসম।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Reader Mistaken",
          "bn": "কোনো কারীই ভুল পড়েননি"
        },
        "p": [
          {
            "en": "At-Tabari maps the difference by city. The generality of the readers of Madinah and Kufa read with the dammah, he says, and some readers of Makkah, Basra and Sham read it otherwise; al-Qurtubi and al-Baghawi identify that other reading as the fathah. The second group, at-Tabari reports, argued from the Prophet's ﷺ saying about the days of Mina, that they are days of eating and drinking. Muslim records a saying in this sense from Nubaysha al-Hudhali (RA): 'The days of Tashriq are the days of eating and drinking' (1141). At-Tabari cites it only as one side's argument over the vowel.",
            "bn": "তাবারী মতভেদটা সাজান শহর ধরে। তাঁর ভাষায়, মদীনা ও কূফার অধিকাংশ কারী পড়েছেন পেশ দিয়ে, আর মক্কা, বসরা ও শামের কিছু কারী পড়েছেন অন্যভাবে। কুরতুবী ও বাগাভীর বর্ণনা থেকে বোঝা যায়, সেই অন্য পাঠটি যবরের। তাবারী জানান, এই দ্বিতীয় দল দলিল নিয়েছিলেন মিনার দিনগুলো সম্পর্কে নবী ﷺ-এর একটি কথা থেকে: সেগুলো খাওয়া আর পান করার দিন। মুসলিম নুবাইশা আল-হুযালী (রাঃ) থেকে এই অর্থের একটি বাণী বর্ণনা করেছেন: \"আইয়ামে তাশরীক খাওয়া আর পান করার দিন\" (১১৪১)। তাবারী কথাটি এনেছেন শুধু হরকত নিয়ে এক পক্ষের যুক্তি হিসেবে।"
          },
          {
            "en": "His own verdict is even-handed. These are two readings, he says, each read by learned readers, and their meanings are close, so whichever one a reader recites, he is correct. He gives a parallel from ordinary Arabic: the fathah and dammah here are like da'f and du'f, weakness said with either vowel. Al-Baghawi uses the same pair. So the readings change a vowel and, on Abu Zayd's account, the grammatical label of the word, but none of the commentators read for this verse draws a different picture of the drinking from either one.",
            "bn": "তাবারীর নিজের রায় দুই দিকেই সমান। তিনি বলেন, এ দুটি আলাদা কিরাআত, প্রতিটিই বিজ্ঞ কারীরা পড়েছেন, আর দুটোর অর্থ কাছাকাছি। তাই যে কারী যেটাই পড়ুন, তিনি সঠিক পড়লেন। সাধারণ আরবি থেকে তিনি একটা তুলনাও দেন। এখানকার যবর আর পেশ হলো দা'ফ আর দু'ফের মতো, দুর্বলতা বোঝাতে যে শব্দ দুই হরকতেই বলা যায়। বাগাভীও এই জোড়াটাই আনেন। ফলে কিরাআতের ফারাকে বদলায় একটা হরকত, আর আবু যায়দের হিসাবে শব্দের ব্যাকরণগত পরিচয়। কিন্তু এ আয়াতের জন্য পড়া কোনো তাফসীরকারই কোনো পাঠ থেকে পানের ভিন্ন কোনো ছবি আঁকেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels Parched by Thirst",
          "bn": "পিপাসায় কাতর উট"
        },
        "p": [
          {
            "en": "What are al-him? Ibn Kathir begins with the plain answer: thirsty camels. The singular is ahyam, the feminine hayma', and one may also say ha'im and ha'ima. He then names Ibn 'Abbas (RA), Mujahid, Sa'id ibn Jubayr and 'Ikrimah for the gloss: al-him are thirsty, parched camels. At-Tabari gives the same grammar, adding that some Arabs gather ha'im into him just as they gather 'a'it into 'it and ha'il into hul, and he sets out his reports under the heading of those who said that thirsty camels were meant.",
            "bn": "হীম কারা? ইবন কাসীর শুরু করেন সহজ উত্তর দিয়ে: তৃষ্ণার্ত উট। একবচনে আহইয়াম, স্ত্রীলিঙ্গে হাইমা। হাইম ও হাইমাও বলা যায়। তারপর তিনি এ ব্যাখ্যার জন্য নাম নেন ইবন আব্বাস (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর ও ইকরিমার: হীম মানে তৃষ্ণার্ত, পিপাসায় শুকিয়ে যাওয়া উট। তাবারীও একই ব্যাকরণ দেন। সঙ্গে যোগ করেন, কিছু আরব হাইমের বহুবচন করে হীম, ঠিক যেমন আইতের বহুবচন ঈত আর হাইলের বহুবচন হূল। এরপর যাঁরা বলেছেন এখানে তৃষ্ণার্ত উট উদ্দেশ্য, তাঁদের বর্ণনাগুলো তিনি এক শিরোনামের নিচে সাজান।"
          },
          {
            "en": "His reports are short. From Ibn 'Abbas (RA), by two chains: the drinking of thirsty camels, and parched camels. From 'Ikrimah, through Khusayf: camels that thirst has seized. From Mujahid: the camels called al-him, which only repeats the word. As-Sa'di also starts here, glossing al-him as thirsty camels whose thirst has grown intense, before he offers the second meaning as an alternative. On this first reading the likeness lies in the thirst itself, pictured at its most intense, and the scalding water is drunk with the urgency of that thirst.",
            "bn": "বর্ণনাগুলো সংক্ষিপ্ত। ইবন আব্বাস (রাঃ) থেকে দুই সনদে: তৃষ্ণার্ত উটের পান, আর পিপাসায় শুকিয়ে যাওয়া উট। খুসাইফের সূত্রে ইকরিমা থেকে: যে উটকে তৃষ্ণা পেয়ে বসেছে। মুজাহিদ থেকে: হীম নামের উট, যা শব্দটারই পুনরাবৃত্তি। সা'দীও এখান থেকেই শুরু করেন। তাঁর ব্যাখ্যায় হীম সেই তৃষ্ণার্ত উট, যার তৃষ্ণা তীব্র হয়ে উঠেছে। এরপর তিনি দ্বিতীয় অর্থটি বিকল্প হিসেবে রাখেন। প্রথম ব্যাখ্যায় তুলনার জোর তৃষ্ণার উপরেই, তার চরম রূপে। ফুটন্ত পানি পান করা হবে সেই তৃষ্ণার তাড়নায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sickness Called Huyam",
          "bn": "হুয়াম নামের রোগ"
        },
        "p": [
          {
            "en": "A second group sees more than thirst. 'Ikrimah, in a report given by both Ibn Kathir and at-Tabari, said that al-him are sick camels that suck the water in and are not quenched. In another report at-Tabari gives from him, they are camels seized by thirst that keep drinking until they perish. Qatadah, in at-Tabari, says it is a disease in camels with which they are not quenched. Ad-Dahhak, in at-Tabari, joins the two glosses: thirsty camels that drink and are not quenched, seized by a disease called al-huyam.",
            "bn": "আরেক দল এখানে শুধু তৃষ্ণা দেখেন না। ইবন কাসীর ও তাবারী দুজনেই ইকরিমার একটি বর্ণনা আনেন: হীম হলো অসুস্থ উট, যা পানি চুষে চুষে খায়, তবু তৃপ্ত হয় না। তাবারীর আনা ইকরিমার আরেক বর্ণনায় আছে, এমন উট যাকে তৃষ্ণা পেয়ে বসে, আর সে পান করতেই থাকে যতক্ষণ না মারা যায়। তাবারীর বর্ণনায় কাতাদা বলেন, এ উটের এক রোগ, যা থাকলে তৃপ্তি আসে না। তাবারীর বর্ণনায় দাহহাক দুই ব্যাখ্যা মিলিয়ে দেন: তৃষ্ণার্ত উট, পান করে কিন্তু তৃপ্ত হয় না, কারণ তাকে হুয়াম নামের রোগে ধরেছে।"
          },
          {
            "en": "As-Suddi, in Ibn Kathir, takes the image to its end: a disease that takes the camels so that they are never quenched until they die, and in the same way the people of Hell are never quenched by the hamim. At-Tabari's own definition, before he lists anyone, is of this kind: camels struck by a disease so that they are not quenched by water. Al-Qurtubi gives thirsty camels not quenched because of a disease from Ibn 'Abbas (RA), 'Ikrimah, Qatadah, as-Suddi and others, and al-Baghawi gives the disease from 'Ikrimah and Qatadah.",
            "bn": "ইবন কাসীরের বর্ণনায় সুদ্দী ছবিটাকে শেষ পর্যন্ত নিয়ে যান। এক রোগ উটকে ধরে, ফলে মৃত্যু পর্যন্ত তার আর কখনো তৃপ্তি আসে না। জাহান্নামবাসীরাও তেমনি হামীম পান করে কখনো তৃপ্ত হবে না। কারও নাম আনার আগে তাবারী নিজে যে সংজ্ঞা দেন, তাও এই ধরনের: যে উটকে রোগে ধরেছে, ফলে পানিতে তার তৃপ্তি আসে না। কুরতুবী রোগের কারণে তৃপ্ত না হওয়া তৃষ্ণার্ত উটের ব্যাখ্যাটি আনেন ইবন আব্বাস (রাঃ), ইকরিমা, কাতাদা, সুদ্দী ও অন্যদের থেকে। বাগাভী রোগের কথাটি আনেন ইকরিমা ও কাতাদা থেকে।"
          },
          {
            "en": "On this reading the weight of the likeness moves. The drinker is not short of water; he drinks and keeps drinking, and the drinking does nothing for him. Al-Qurtubi shows the disease's name in use with a line from Qays ibn al-Mulawwah: 'It is said of him, the disease of huyam has struck him, though my own soul knew where its cure lay.' He later records from al-Sihah that al-huyam also names a madness-like state brought on by love. In the word itself, then, lies a craving that more of the same does not end.",
            "bn": "এ ব্যাখ্যায় তুলনার ভার সরে যায় অন্য জায়গায়। পানের লোকের পানির অভাব নেই। সে পান করে, আরও পান করে, কিন্তু তাতে তার কোনো লাভ হয় না। রোগের নামটা ভাষায় কীভাবে চলত, কুরতুবী তা দেখান কায়স ইবন মুলাওয়াহর একটি পঙক্তি দিয়ে: \"লোকে বলে, তাকে হুয়াম রোগে ধরেছে, অথচ আমার মন ঠিকই জানত তার আরোগ্য কোথায়।\" পরে তিনি সিহাহ থেকে আরও উল্লেখ করেন, প্রেমের তাড়নায় পাগলপ্রায় অবস্থাকেও হুয়াম বলা হয়। শব্দটার ভেতরেই তাই এমন এক আকাঙ্ক্ষা লুকিয়ে আছে, যা আরও পেলেও মেটে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sand That Never Fills",
          "bn": "যে বালু কখনো ভেজে না"
        },
        "p": [
          {
            "en": "A third answer leaves the camels behind. At-Tabari notes, under the words it is said, that al-him is sand, meaning that the people of the Fire drink the hamim as sand drinks water. He gives one report for it, from Sufyan: as-sahla, soft sandy ground. Al-Qurtubi names ad-Dahhak, al-Akhfash, Ibn 'Uyaynah and Ibn Kaysan for al-him as soft land of sand, and adds that a report is also related from Ibn 'Abbas (RA): they drink as the sands drink that are not quenched by water. Al-Baghawi names ad-Dahhak and Ibn 'Uyaynah for the same.",
            "bn": "তৃতীয় এক উত্তর উটকে পেছনে ফেলে যায়। তাবারী 'বলা হয়' কথাটি দিয়ে উল্লেখ করেন, হীম মানে বালু। অর্থাৎ বালু যেভাবে পানি টেনে নেয়, জাহান্নামবাসীরা সেভাবে হামীম পান করবে। এর পক্ষে তিনি একটি বর্ণনা আনেন, সুফিয়ান থেকে: আস-সাহলা, নরম বালুময় মাটি। কুরতুবী এই অর্থের জন্য নাম নেন দাহহাক, আখফাশ, ইবন উয়াইনা ও ইবন কাইসানের: হীম হলো বালুভরা নরম জমি। সঙ্গে জানান, ইবন আব্বাস (রাঃ) থেকেও একটি বর্ণনা আছে: তারা পান করবে সেই বালুর মতো, পানিতে যার তৃপ্তি আসে না। বাগাভীও একই অর্থের জন্য দাহহাক ও ইবন উয়াইনার নাম নেন।"
          },
          {
            "en": "Ad-Dahhak therefore stands on both sides: at-Tabari has him on diseased camels, al-Qurtubi and al-Baghawi have him on sand. The lexicon shows how one word could hold both. Al-Qurtubi cites al-Mahdawi: whatever is not quenched, whether camels or sand, is called ahyam and hayma'. From al-Sihah he adds that hayam, with a fathah, is sand too loose to hold together, running out of the hand, and that al-hayma' is a waterless desert. The commentators record these answers side by side, and the question of which one the verse intends is left where they leave it.",
            "bn": "দাহহাক তাই দুই দিকেই আছেন। তাবারীর বর্ণনায় তিনি রোগাক্রান্ত উটের পক্ষে, কুরতুবী ও বাগাভীর বর্ণনায় বালুর পক্ষে। একই শব্দে দুটো অর্থ কীভাবে ধরে, অভিধান তা দেখিয়ে দেয়। কুরতুবী মাহদাবীর কথা আনেন: উট হোক বা বালু, যার তৃপ্তি আসে না তাকেই আহইয়াম ও হাইমা বলা হয়। সিহাহ থেকে তিনি যোগ করেন, যবর দিয়ে হায়াম মানে এমন ঝুরঝুরে বালু, যা জমাট বাঁধে না, হাত গলে ঝরে পড়ে। আর হাইমা মানে পানিহীন মরুভূমি। তাফসীরকারেরা এ উত্তরগুলো পাশাপাশি রেখেছেন। আয়াতে কোনটি উদ্দেশ্য, সে প্রশ্নও এখানে তাঁরা যেখানে রেখেছেন সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "From Poetry to the Cup",
          "bn": "কবিতা থেকে পেয়ালায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi also brings Labid as a witness for the plural. Some Arabs, he says, call the camel ha'im and ha'ima and gather them as him, and he quotes: 'I crossed to its landmarks with dishevelled ones and worn-out camels of al-'Idi, him.' In the line, al-him describes the exhausted camels themselves. Al-Qurtubi also records from al-Sihah that al-huyam with a dammah is the most intense thirst, and that the camel disease of that name sends camels roaming the land without grazing. Thirst, illness and restlessness all sit inside one root.",
            "bn": "বহুবচনের সাক্ষী হিসেবে কুরতুবী লাবীদকেও আনেন। তিনি বলেন, কিছু আরব উটকে হাইম ও হাইমা বলে, আর বহুবচনে বলে হীম। তারপর উদ্ধৃত করেন: \"এলোমেলো চুলের সঙ্গীদের আর আল-ঈদী জাতের হীম, ক্লান্ত উটদের নিয়ে আমি তার চিহ্নগুলো পর্যন্ত পার হয়ে গেলাম।\" পঙক্তিটিতে হীম বলতে সেই ক্লান্ত উটগুলোকেই বোঝানো হয়েছে। কুরতুবী সিহাহ থেকে আরও জানান, পেশ দিয়ে হুয়াম মানে সবচেয়ে তীব্র তৃষ্ণা। আর ওই নামের উটের রোগটি উটকে চরতে না দিয়ে দিগ্বিদিক ঘুরিয়ে বেড়ায়। তৃষ্ণা, রোগ আর অস্থিরতা, তিনটিই একই ধাতুর ভেতরে।"
          },
          {
            "en": "Ibn Kathir closes his note with Khalid ibn Ma'dan, who disliked drinking in the manner of al-him, in a single gulp. It is Khalid's own preference, reported without a chain, and nothing in this article is built on it; it shows only how the image was heard. No tafsir read for this verse attaches a hadith to the meaning of al-him. The one narration that appears, on the days of Tashriq, belongs to the dispute over the vowel and says nothing about the meaning of al-him. The verse's meaning rests on the language and on the glosses of the early generations.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন খালিদ ইবন মা'দানের কথা দিয়ে। তিনি হীমের মতো এক চুমুকে পান করা অপছন্দ করতেন। এটা খালিদের নিজের পছন্দ-অপছন্দ, সনদ ছাড়াই বর্ণিত। এ লেখায় এর উপর কিছু দাঁড় করানো হয়নি। এতে শুধু বোঝা যায়, ছবিটা মানুষ কীভাবে শুনেছিল। এ আয়াতের জন্য পড়া কোনো তাফসীর হীমের অর্থের সঙ্গে কোনো হাদীস যুক্ত করেনি। যে একটি বর্ণনা এসেছে, আইয়ামে তাশরীক নিয়ে, তা হরকতের বিতর্কের অংশ। হীমের অর্থ নিয়ে তা কিছু বলে না। আয়াতের অর্থ দাঁড়িয়ে আছে ভাষার উপর আর প্রথম যুগের আলেমদের ব্যাখ্যার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Drink That Brings No Relief",
          "bn": "যে পানে তৃপ্তি নেই"
        },
        "p": [
          {
            "en": "The scene belongs to those whom 56:51 addresses as astray and denying. The verse describes what the text describes: a drink in the Fire and the manner of its drinking. It licenses nothing against any living person or community. No reader is given the right to place a neighbour, a relative or a rival among the drinkers of hamim, and the commentators read here speak of the people of the Fire, not of anyone still able to answer the call. The next verse, 56:56, names all of this their nuzul, their hospitality, on the Day of Recompense.",
            "bn": "দৃশ্যটি তাদের, ৫৬:৫১ যাদের সম্বোধন করেছে পথভ্রষ্ট অস্বীকারকারী বলে। পাঠ যা বর্ণনা করে, আয়াতও তা-ই বর্ণনা করে: জাহান্নামের এক পানীয় আর তা পান করার ধরন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা প্রতিদ্বন্দ্বী, কাউকেই হামীম পানকারীদের দলে বসানোর অধিকার কোনো পাঠককে দেওয়া হয়নি। এখানে পড়া তাফসীরকারেরা কথা বলেছেন জাহান্নামবাসীদের নিয়ে, তাদের নিয়ে নয় যারা এখনো ডাকে সাড়া দিতে পারে। পরের আয়াত, ৫৬:৫৬, এ সবকিছুকে বলে প্রতিদান দিবসে তাদের নুযুল, অর্থাৎ আপ্যায়ন।"
          },
          {
            "en": "What the reader keeps is the shape of the image, whichever gloss is taken. Camels whose thirst outlasts their drinking, or sand that swallows water and stays dry: in each, more of the same brings no relief. The verse names that as the end of denial, and it names it while there is still time to listen. Its warning is best heard as addressed to one's own heart, and the question it leaves is a personal one: where am I seeking relief in what cannot give it?",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, পাঠকের কাছে থেকে যায় ছবিটার গড়ন। পান করেও যে উটের তৃষ্ণা থেকে যায়, কিংবা পানি শুষে নিয়েও যে বালু শুকনো থাকে, দুটোতেই একই কথা: আরও পেলেও স্বস্তি আসে না। আয়াত একে অস্বীকারের পরিণতি বলে জানায়, আর জানায় এমন সময়ে, যখন শোনার সুযোগ আছে। তাই সতর্কবাণীটা শোনা ভালো নিজের অন্তরের উদ্দেশে বলা কথা হিসেবে। প্রশ্নটাও থাকে একান্ত নিজের: যা স্বস্তি দিতে পারে না, তার মধ্যে আমি কোথায় স্বস্তি খুঁজছি?"
          },
          {
            "en": "There is also a plainer lesson in the details. The care the commentators gave to a single vowel, recorded city by city and settled with the words whichever he reads is correct, is part of how this verse has been handed on to its readers. And thirst itself, met every day, can recall the verse. A cup of water that ends thirst is a mercy the people of this scene are denied; to drink it with thanks to Allah is to keep that mercy in mind, and to ask Him for refuge from a thirst that nothing ends.",
            "bn": "খুঁটিনাটির মধ্যে আরও সহজ একটা শিক্ষা আছে। একটিমাত্র হরকত নিয়ে তাফসীরকারেরা যে যত্ন নিয়েছেন, শহর ধরে ধরে লিখে রেখেছেন, আর শেষে বলেছেন যেটাই পড়ুন সঠিক, সেটাও এই আয়াত পাঠকের হাতে তুলে দেওয়ার কাজেরই অংশ। আর রোজকার তৃষ্ণাও আয়াতটি মনে করিয়ে দিতে পারে। যে এক পেয়ালা পানিতে তৃষ্ণা মেটে, সেটা এমন এক রহমত, যা থেকে এ দৃশ্যের লোকেরা বঞ্চিত। আল্লাহর শুকরিয়া জানিয়ে তা পান করা মানে সেই রহমতকে মনে রাখা, আর এমন তৃষ্ণা থেকে তাঁর কাছে আশ্রয় চাওয়া, যা কিছুতেই মেটে না।"
          }
        ]
      }
    ]
  },
  "56:57": {
    "sections": [
      {
        "h": {
          "en": "From the Feast to the Proof",
          "bn": "আপ্যায়নের বর্ণনা থেকে প্রমাণে"
        },
        "p": [
          {
            "en": "Nahnu khalaqnakum fa-lawla tusaddiqun: We created you, so why do you not affirm the truth? In Arabic it is four words. It comes straight after 56:56, which closes the description of the deniers with this is their hospitality on the Day of Recompense. The surah has shown where denial ends; now it turns to reason with the denial itself. Ibn Kathir opens his comment by saying that Allah speaks here establishing the return, muqarriran li-l-ma'ad, and answering those who deny it.",
            "bn": "নাহনু খালাকনাকুম ফা-লাওলা তুসাদ্দিকূন: আমিই তোমাদের সৃষ্টি করেছি, তবে কেন তোমরা সত্য বলে মানো না? আরবিতে মাত্র চারটি শব্দ। ঠিক আগের আয়াত ৫৬:৫৬ অস্বীকারকারীদের বর্ণনা শেষ করেছে এ কথায়: প্রতিদান দিবসে এই হবে তাদের আপ্যায়ন। অস্বীকারের পরিণতি কোথায় গিয়ে দাঁড়ায়, সূরা তা দেখিয়ে দিয়েছে। এবার সে সরাসরি অস্বীকারটার সঙ্গেই যুক্তিতে নামে। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন এভাবে: আল্লাহ এখানে কথা বলছেন পুনরুত্থানকে প্রতিষ্ঠিত করে, মুকাররিরান লিল-মাআদ, আর যারা তা অস্বীকার করে তাদের জবাব দিয়ে।"
          },
          {
            "en": "The other sources fetched for this verse place it the same way. As-Sa'di writes that Allah now mentions the rational proof, ad-dalil al-'aqli, for the raising. Ma'arif al-Qur'an notes that the surah has so far dealt with the three groups gathered on the Day and their reward and punishment, and says that with verse 57 begins a series of arguments for Allah's Oneness and His power to raise the dead. This verse is the opening claim of that series.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা অন্য উৎসগুলোও আয়াতটিকে একই জায়গায় বসায়। সা'দী লেখেন, আল্লাহ এবার পুনরুত্থানের বুদ্ধিভিত্তিক প্রমাণ, আদ-দালীল আল-আকলী, উল্লেখ করছেন। মাআরিফুল কুরআন বলে, এ পর্যন্ত সূরা হাশরের ময়দানে সমবেত তিনটি দলের কথা আর তাদের পুরস্কার ও শাস্তির কথা বলেছে। তারপর জানায়, ৫৭ নম্বর আয়াত থেকে শুরু হচ্ছে একগুচ্ছ যুক্তি, আল্লাহর একত্ব আর মৃতকে জীবিত করার ক্ষমতার পক্ষে। এ আয়াত সেই ধারার প্রথম দাবি।"
          }
        ]
      },
      {
        "h": {
          "en": "We, Before the Verb",
          "bn": "ক্রিয়ার আগে 'আমরা'"
        },
        "p": [
          {
            "en": "The verse opens with nahnu, We, before the verb khalaqnakum, We created you. Ibn Kathir: We began your creation after you were not a thing worth mentioning, shay'an madhkura. At-Tabari: We created you, O people, when you were nothing, and brought you into being as human beings, basharan. As-Sa'di: We are the ones who brought you into existence after you were not a thing worth mentioning.",
            "bn": "আয়াতের শুরু নাহনু দিয়ে, অর্থাৎ আমরা। তারপর ক্রিয়া খালাকনাকুম, আমরা তোমাদের সৃষ্টি করেছি। ইবন কাসীর: তোমরা যখন উল্লেখযোগ্য কিছুই ছিলে না, শাইআন মাযকূরা, তখন আমরা তোমাদের সৃষ্টির সূচনা করেছি। তাবারী: হে মানুষ, তোমরা কিছুই ছিলে না, আমরা তোমাদের সৃষ্টি করে মানুষ হিসেবে, বাশারান, অস্তিত্বে এনেছি। সা'দী: উল্লেখযোগ্য কিছু না থাকা অবস্থা থেকে আমরাই তোমাদের অস্তিত্বে এনেছি।"
          },
          {
            "en": "As-Sa'di adds a phrase: min ghayri 'ajzin wa la ta'ab, without inability and without weariness. The point is not only that the making happened, but that it cost its Maker nothing. Al-Baghawi brings a gloss from Muqatil that turns to the listener instead: We created you when you were nothing, wa antum ta'lamuna dhalik, and you know that. On this line the premise is not taken on trust; the deniers already hold it.",
            "bn": "সা'দী একটি কথা যোগ করেন: মিন গাইরি আজযিন ওয়া লা তাআব, কোনো অক্ষমতা ছাড়া, কোনো ক্লান্তি ছাড়া। শুধু সৃষ্টি হয়েছে, তা-ই নয়। সৃষ্টিকর্তার তাতে কোনো কষ্টই হয়নি। বাগাভী মুকাতিলের একটি ব্যাখ্যা আনেন, যা শ্রোতার দিকে ফেরে: তোমরা কিছুই ছিলে না, আমরা তোমাদের সৃষ্টি করেছি, ওয়া আনতুম তা'লামূনা যালিক, আর তোমরা তা জানো। এ ব্যাখ্যায় যুক্তির ভিত্তিটা কারও কথায় মেনে নেওয়ার জিনিস নয়। অস্বীকারকারীদের হাতে তা আগে থেকেই আছে।"
          },
          {
            "en": "The Arabic of the passage carries a pattern worth noticing. Nahnu opens this verse, opens 56:60 and opens 56:73, and it closes each of the four contrasts that answer the surah's questions: am nahnu al-khaliqun in 56:59, and the same shape in 56:64, 56:69 and 56:72. Each proof in the passage thus ends by naming who did it. This verse sets the pronoun down first, before any of the evidence has been laid out.",
            "bn": "এই অংশের আরবি গঠনে একটা নকশা চোখে পড়ার মতো। নাহনু দিয়ে শুরু হয়েছে এ আয়াত, ৫৬:৬০ আর ৫৬:৭৩ আয়াতও। আবার সূরার প্রশ্নগুলোর জবাবে যে চারটি তুলনা আসে, তার প্রতিটির শেষে আছে এই শব্দ: ৫৬:৫৯ আয়াতে আম নাহনুল খালিকূন, আর একই ছাঁচে ৫৬:৬৪, ৫৬:৬৯ ও ৫৬:৭২। ফলে প্রতিটি প্রমাণ শেষ হয় কাজটা কে করেছেন তাঁর নাম নিয়ে। আর এ আয়াত কোনো প্রমাণ সাজানোর আগেই সর্বনামটাকে সবার সামনে বসিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh, and Every Listener",
          "bn": "কুরাইশ, আর প্রত্যেক শ্রোতা"
        },
        "p": [
          {
            "en": "Whom does the verse address? At-Tabari names them: Allah says this to the disbelievers of Quraysh, kuffar Quraysh, and to those who deny the raising, al-mukadhdhibin bi-l-ba'th. Yet inside the same gloss he writes ayyuha an-nas, O people, and the Muyassar uses that vocative too. So the sources hold two things together. The argument was put to a group who rejected the return, and its premise, that every listener was made from nothing, holds for anyone who hears it.",
            "bn": "আয়াতটি কাদের উদ্দেশে? তাবারী নাম বলে দেন: আল্লাহ এ কথা বলছেন কুরাইশের কাফিরদের, কুফফারু কুরাইশ, আর যারা পুনরুত্থান অস্বীকার করত তাদের, আল-মুকাযযিবীনা বিল-বা'স। অথচ একই ব্যাখ্যার ভেতরে তিনি লেখেন আইয়ুহান নাস, হে মানুষ। মুয়াসসারও এই সম্বোধন ব্যবহার করে। ফলে উৎসগুলো দুটি কথা একসঙ্গে ধরে রাখে। যুক্তিটা তোলা হয়েছিল এমন এক দলের সামনে, যারা ফিরে আসা মানত না। কিন্তু যুক্তির ভিত্তি, প্রত্যেক শ্রোতাই শূন্য থেকে সৃষ্ট, যে-ই শুনুক তার বেলায় খাটে।"
          },
          {
            "en": "Ibn Kathir frames the verse against a stated position. He calls the deniers ahl az-zaygh wa-l-ilhad, people of deviation and of turning from the truth, and quotes their words: when we die and have become dust and bones, shall we indeed be raised? He tags the line to as-Saffat 16; the abridged English Ibn Kathir tags it to 56:47, and the words occur in both. He says they spoke in denial and in deeming the raising far-fetched, and this article does not map his terms onto any modern label.",
            "bn": "ইবন কাসীর আয়াতটিকে একটি ঘোষিত অবস্থানের বিপরীতে দাঁড় করান। অস্বীকারকারীদের তিনি বলেন আহলুয যাইগি ওয়াল-ইলহাদ, অর্থাৎ বিপথগামী আর সত্য থেকে সরে যাওয়া লোক। তারপর তাদের কথাটা উদ্ধৃত করেন: আমরা যখন মরে মাটি আর হাড় হয়ে যাব, তখনো কি আমাদের ওঠানো হবে? আরবি ইবন কাসীরে এর সূত্র সূরা সাফফাতের ১৬ নম্বর আয়াত। সংক্ষিপ্ত ইংরেজি ইবন কাসীর দেখায় ৫৬:৪৭, আর কথাটা দুই জায়গাতেই আছে। তিনি বলেন, তারা কথাটা বলেছিল মিথ্যা মনে করে আর পুনরুত্থানকে অসম্ভব রকম দূরের ভেবে। তাঁর এই শব্দগুলোকে এ লেখা আজকের কোনো পরিচয়ের সঙ্গে জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Particle That Presses",
          "bn": "যে অব্যয় তাগাদা দেয়"
        },
        "p": [
          {
            "en": "Fa-lawla tusaddiqun. At-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi and the Muyassar all gloss lawla with halla, why not. The particle does not ask whether the listeners believe; it asks why they have not, and presses for the thing left undone. As-Sa'di names the tone: for this reason, he says, Allah rebuked them, wabbakhahum, for not affirming the raising. The question is a reproach shaped as a question, and it leaves the listener to supply the answer himself.",
            "bn": "ফা-লাওলা তুসাদ্দিকূন। তাবারী, ইবন কাসীর, কুরতুবী, বাগাভী আর মুয়াসসার সবাই লাওলার ব্যাখ্যা দেন হাল্লা দিয়ে, মানে কেন নয়? শ্রোতারা বিশ্বাস করে কি না, অব্যয়টি তা জানতে চায় না। জানতে চায়, কেন করেনি। যে কাজটা বাকি পড়ে আছে, তার জন্য তাগাদা দেয়। সুরটা ধরিয়ে দেন সা'দী: এ কারণেই আল্লাহ তাদের ভর্ৎসনা করেছেন, ওয়াব্বাখাহুম, পুনরুত্থানকে সত্য বলে না মানার জন্য। প্রশ্নের চেহারায় এ আসলে তিরস্কার। আর জবাবটা খুঁজে বের করার ভার শ্রোতার নিজের ওপরই ছেড়ে দেয়।"
          },
          {
            "en": "The two verbs sit in different tenses. Khalaqnakum is past and complete: the creating is done and cannot be undone. Tusaddiqun is the present form, an affirmation still being withheld that could still be given. The verse sets a finished act beside an open refusal. The verb comes from the root s-d-q in its second, doubled form, and means to hold something or someone true. It means accepting a claim as true and its speaker as truthful.",
            "bn": "দুটি ক্রিয়ার কাল আলাদা। খালাকনাকুম অতীত ও সম্পূর্ণ। সৃষ্টি হয়ে গেছে, তা আর ফেরানো যায় না। তুসাদ্দিকূন বর্তমানের রূপ। সত্য বলে মেনে নেওয়াটা এখনো আটকে আছে, আবার এখনো দেওয়া যায়। আয়াত একটি শেষ হয়ে যাওয়া কাজের পাশে রাখে একটি খোলা অস্বীকার। ক্রিয়াটি স-দ-ক ধাতুর, দ্বিতীয় রূপে, তাশদীদসহ। এর মানে কোনো কিছুকে বা কাউকে সত্য বলে ধরা, অর্থাৎ দাবিটাকে সত্য আর দাবিদারকে সত্যবাদী বলে মেনে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Affirm What, and Whom",
          "bn": "কী মানতে হবে, কার কথা"
        },
        "p": [
          {
            "en": "What is the listener asked to affirm? Most of the sources answer in a word: bi-l-ba'th, the raising. Ibn Kathir, al-Qurtubi, al-Baghawi and the Muyassar all gloss the clause as why then do you not affirm the raising? As-Sa'di reaches the same object through his rebuke: they were reproached for not affirming the raising. On this reading the verse moves in one step from the first creation, which the listener cannot deny, to the second creation, which he does deny.",
            "bn": "শ্রোতাকে কী সত্য বলে মানতে বলা হচ্ছে? বেশির ভাগ উৎস এক কথায় জবাব দেয়: বিল-বা'স, পুনরুত্থানকে। ইবন কাসীর, কুরতুবী, বাগাভী আর মুয়াসসার সবার ব্যাখ্যায় বাক্যটির মানে দাঁড়ায়: তবে কেন তোমরা পুনরুত্থানকে সত্য বলে মানো না? সা'দীও তাঁর ভর্ৎসনার কথায় একই জায়গায় পৌঁছান। পুনরুত্থান না মানার জন্যই তাদের তিরস্কার করা হয়েছে। এই পাঠে আয়াত এক লাফে চলে যায় প্রথম সৃষ্টি থেকে দ্বিতীয় সৃষ্টিতে। প্রথমটা শ্রোতা অস্বীকার করতে পারে না, দ্বিতীয়টা সে অস্বীকার করে বসে আছে।"
          },
          {
            "en": "At-Tabari words the object differently. Why do you not affirm, he writes, the One who did that to you, in what He said to you: that He will raise you after your death and after your decay in your graves, as you were before you died, ka-hay'atikum. Here the affirmation is directed at a speaker. The listener is asked to take as truthful the One whose making he already lives inside, in a promise that One has made. The content is still the raising.",
            "bn": "তাবারী বিষয়টা অন্যভাবে বলেন। তিনি লেখেন: যিনি তোমাদের সঙ্গে এ কাজ করেছেন, তাঁকে কেন সত্য বলে মানো না, তাঁর সেই কথায় যে তিনি তোমাদের মৃত্যুর পর, কবরে ক্ষয়ে যাওয়ার পর আবার ওঠাবেন, মৃত্যুর আগে যেমন ছিলে তেমন করে, কাহাইআতিকুম? এখানে সত্য বলে মানার লক্ষ্য একজন বক্তা। শ্রোতা যাঁর সৃষ্টির ভেতরেই বেঁচে আছে, তাঁকে তাঁর দেওয়া প্রতিশ্রুতিতে সত্যবাদী বলে মানতে বলা হচ্ছে। বিষয় এখনো পুনরুত্থানই।"
          },
          {
            "en": "Al-Qurtubi adds a second reading, introduced with qila, it has been said: the meaning is We created your provision, so why do you not affirm that this is your food, if you do not believe? He gives it in one sentence and does not say what this points to. It stands in his text as a minority line beside his main gloss on the raising, and no other source fetched for this verse mentions it.",
            "bn": "কুরতুবী আরেকটি পাঠ যোগ করেন, কীলা দিয়ে, অর্থাৎ বলা হয়েছে: মানে হলো, আমরা তোমাদের রিযিক সৃষ্টি করেছি, তবে ঈমান না আনলেও কেন মানো না যে এটা তোমাদের খাদ্য? তিনি কথাটা একটিমাত্র বাক্যে বলেন। 'এটা' বলতে কী বোঝানো হয়েছে, তা বলেন না। তাঁর লেখায় এটি সংখ্যালঘু মত, পুনরুত্থান নিয়ে তাঁর মূল ব্যাখ্যার পাশে রাখা। এ আয়াতের জন্য সংগ্রহ করা আর কোনো উৎস এর উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the First, or Easier",
          "bn": "প্রথমটার মতো, নাকি আরও সহজ"
        },
        "p": [
          {
            "en": "Why should the first making bear on the second? The sources give the reason in three registers. Al-Qurtubi is the briefest: because the return is like the beginning, li-anna al-i'ada ka-l-ibtida'. The two acts are of one kind, so whoever concedes the first has no ground for refusing the second. Ibn Kathir turns the point into a question: is not the One who had power over the beginning able to bring about the return, bi-tariq al-awla wa-l-ahra, all the more so and with better reason?",
            "bn": "প্রথম সৃষ্টির সঙ্গে দ্বিতীয়টার সম্পর্ক কোথায়? উৎসগুলো কারণটা বলে তিনটি ভিন্ন সুরে। কুরতুবী সবচেয়ে সংক্ষেপে: কারণ ফিরিয়ে আনা শুরু করার মতোই, লি-আন্নাল ই'আদাতা কাল-ইবতিদা। দুটি কাজ একই জাতের। যে প্রথমটা মেনে নেয়, দ্বিতীয়টা অস্বীকার করার কোনো ভিত্তি তার থাকে না। ইবন কাসীর কথাটাকে প্রশ্নে পরিণত করেন: যিনি শুরু করতে পেরেছেন, তিনি কি ফিরিয়ে আনতে পারবেন না? বরং আরও বেশি করে, আরও জোরালো কারণে, বি-তারীকিল আওলা ওয়াল-আহরা।"
          },
          {
            "en": "The difference is of emphasis, not a dispute. For al-Qurtubi the return matches the beginning; for Ibn Kathir it follows from it with greater force. The article on 56:62 sets out Ibn Kathir's all-the-more reasoning there and the verses he brings for the passage, 30:27, 19:67 and 36:77 to 36:79, so they are only named here. Each sets a beginning that no one can deny beside a return that was denied.",
            "bn": "পার্থক্যটা জোরের, বিরোধের নয়। কুরতুবীর কাছে ফিরিয়ে আনা শুরুর সমান। ইবন কাসীরের কাছে তা শুরু থেকেই আরও জোরের সঙ্গে বেরিয়ে আসে। ৫৬:৬২ আয়াতের লেখায় ইবন কাসীরের এই 'আরও বেশি করে' যুক্তি আর পুরো অংশের জন্য তিনি যে আয়াতগুলো আনেন, সেগুলো বিস্তারিত আছে: ৩০:২৭, ১৯:৬৭, আর ৩৬:৭৭ থেকে ৩৬:৭৯। তাই এখানে শুধু নাম বলা হলো। প্রতিটিই এমন এক শুরুর পাশে রাখে, যা কেউ অস্বীকার করতে পারে না, এমন এক ফিরে আসা, যা অস্বীকার করা হয়েছিল।"
          },
          {
            "en": "As-Sa'di's angle is the scale of what is already seen. He asks: is not He who is able to do that able to give life to the dead? Yes, he answers, He has power over all things. Then he gives the ground of the rebuke: they deny the raising while they witness what is greater and more far-reaching than it, ma huwa a'zam minhu wa ablagh. They see daily something larger than what they reject, and the verse asks why that sight has not done its work.",
            "bn": "সা'দীর দৃষ্টি যা আগে থেকেই চোখের সামনে, তার মাপের দিকে। তিনি প্রশ্ন করেন: যিনি এটা পারেন, তিনি কি মৃতকে জীবিত করতে পারেন না? নিজেই জবাব দেন: অবশ্যই, তিনি সব কিছুর ওপর ক্ষমতাবান। তারপর বলেন ভর্ৎসনার কারণ: তারা পুনরুত্থান অস্বীকার করে, অথচ নিজের চোখে দেখে এর চেয়েও বড় আর গভীর জিনিস, মা হুয়া আ'যামু মিনহু ওয়া আবলাগ। যা তারা অস্বীকার করে, তার চেয়ে বড় কিছু তারা রোজ দেখে। আয়াতের প্রশ্ন হলো, সেই দেখা কেন কাজে লাগল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Claim, Then Its Evidence",
          "bn": "আগে দাবি, পরে সাক্ষ্য"
        },
        "p": [
          {
            "en": "Ibn Kathir marks the verse's place in the passage. After fa-lawla tusaddiqun, he writes, Allah then says, adducing proof against them, mustadillan 'alayhim, and he quotes 56:58 and 56:59: have you considered what you emit? Is it you who create it, or are We the Creator? This verse is the claim; the next two are its first and nearest evidence, drawn from the listener's own making. Ma'arif al-Qur'an, treating 56:57 to 56:59 together, likewise says the first argument is taken from a human being's birth.",
            "bn": "অংশটির ভেতরে এ আয়াতের জায়গা ইবন কাসীর চিহ্নিত করে দেন। ফা-লাওলা তুসাদ্দিকূনের পর, তিনি লেখেন, আল্লাহ তাদের বিরুদ্ধে প্রমাণ দাঁড় করিয়ে বলেন, মুসতাদিল্লান আলাইহিম। তারপর তিনি উদ্ধৃত করেন ৫৬:৫৮ ও ৫৬:৫৯: তোমরা যে বীর্য নিক্ষেপ কর, ভেবে দেখেছ কি? তা কি তোমরা সৃষ্টি কর, নাকি আমরাই স্রষ্টা? এ আয়াত দাবি। পরের দুটি তার প্রথম ও সবচেয়ে কাছের সাক্ষ্য, নেওয়া হয়েছে শ্রোতার নিজের সৃষ্টি থেকে। মাআরিফুল কুরআনও ৫৬:৫৭ থেকে ৫৬:৫৯ একসঙ্গে আলোচনা করে বলে, প্রথম যুক্তিটা নেওয়া হয়েছে মানুষের জন্ম থেকে।"
          },
          {
            "en": "The surah then asks four questions in one form, a-fa-ra'aytum, have you considered: the drop in 56:58, the seed sown in 56:63, the water drunk in 56:68 and the fire kindled in 56:71. They are not retold here. Ma'arif al-Qur'an reads the whole run as a call to look past apparent causes to the One behind them. This verse supplies the claim that each of those questions goes on to test.",
            "bn": "এরপর সূরা একই ছাঁচে চারটি প্রশ্ন করে, আফারাআইতুম, ভেবে দেখেছ কি: ৫৬:৫৮ আয়াতে বীর্যের কথা, ৫৬:৬৩ আয়াতে বপন করা বীজ, ৫৬:৬৮ আয়াতে পান করার পানি, আর ৫৬:৭১ আয়াতে জ্বালানো আগুন। এখানে সেগুলো আবার বলা হলো না। মাআরিফুল কুরআন পুরো ধারাটিকে পড়ে এক আহ্বান হিসেবে: বাহ্যিক কারণগুলো পেরিয়ে তাকাও তাঁর দিকে, যিনি সেগুলোর পেছনে আছেন। ওই প্রশ্নগুলোর প্রতিটি যে দাবি যাচাই করে, এ আয়াত সেই দাবিটাই সামনে আনে।"
          },
          {
            "en": "Fa-lawla returns twice more in the passage. Here it is tusaddiqun, why do you not affirm? In 56:62 it is tadhakkarun, why do you not remember? In 56:70, after the water that could have been made bitter, it is tashkurun, why do you not give thanks? Read in order, the three ask for belief in the return, memory of the beginning and gratitude for what sustains life between them. None of the tafsirs fetched for this verse attaches a hadith or a cause of revelation to it.",
            "bn": "ফা-লাওলা এই অংশে আরও দুবার ফিরে আসে। এখানে তুসাদ্দিকূন: কেন সত্য বলে মানো না? ৫৬:৬২ আয়াতে তাযাক্কারূন: কেন মনে রাখো না? আর ৫৬:৭০ আয়াতে, যে পানিকে লোনা করে দেওয়া যেত তার কথার পর, তাশকুরূন: কেন শোকর করো না? পরপর পড়লে তিনটি চায় ফিরে আসায় ঈমান, শুরুর কথা মনে রাখা, আর মাঝের জীবন যা দিয়ে চলে তার জন্য কৃতজ্ঞতা। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial Described, No One Named",
          "bn": "অস্বীকারের বর্ণনা, কারও নাম নয়"
        },
        "p": [
          {
            "en": "The verse answers a stated denial of the raising. It describes what the text describes: a group who said the return could not happen, and an argument put to them. It licenses nothing against any living person or community. It does not tell the reader which neighbour is a denier, and it gives no warrant for treating anyone as one. At-Tabari's ayyuha an-nas points the other way: the question is addressed to every listener, the reader included.",
            "bn": "আয়াতটি পুনরুত্থান নিয়ে একটি ঘোষিত অস্বীকারের জবাব দেয়। আয়াত শুধু তা-ই বলে, যা তাতে আছে: একদল বলেছিল ফিরে আসা সম্ভব নয়, আর তাদের সামনে একটি যুক্তি রাখা হয়েছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। পাঠককে বলে না কোন প্রতিবেশী অস্বীকারকারী, কাউকে তেমন গণ্য করারও কোনো সনদ দেয় না। তাবারীর আইয়ুহান নাস বরং উল্টো দিকে আঙুল তোলে: প্রশ্নটা প্রত্যেক শ্রোতার জন্য, পাঠকও তার বাইরে নন।"
          },
          {
            "en": "That is also where the question bites hardest. Few readers of this article deny the raising in words. Yet the gap the verse names, between a known beginning and an unaffirmed return, can open inside a believer too, wherever the return is professed but plays no part in how a day is spent. Muqatil's gloss, and you know that, fits here as well. What is missing is seldom knowledge. It is the step from what is known to what that knowledge requires.",
            "bn": "প্রশ্নটা সবচেয়ে গভীরে বেঁধে এখানেই। এ লেখার পাঠকদের খুব কম জনই মুখে পুনরুত্থান অস্বীকার করেন। তবু আয়াত যে ফাঁকের কথা বলে, জানা শুরু আর না-মানা ফিরে আসার মাঝখানের ফাঁক, তা একজন মুমিনের ভেতরেও তৈরি হতে পারে। মুখে ফিরে আসার কথা স্বীকার করা হয়, অথচ দিনটা কীভাবে কাটবে তাতে সে কথার কোনো ভূমিকা থাকে না। মুকাতিলের ব্যাখ্যা, আর তোমরা তা জানো, এখানেও খাটে। সাধারণত অভাবটা জ্ঞানের নয়। অভাব হলো জানা কথা থেকে সেই জ্ঞানের দাবির দিকে এক পা এগোনো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Each Person Carries",
          "bn": "যে প্রমাণ সবাই বয়ে বেড়ায়"
        },
        "p": [
          {
            "en": "The verse puts the evidence where no one can mislay it. A person who wonders whether he will be raised is doing the wondering with a self he did not make. As-Sa'di's phrase, without inability or weariness, removes the last refuge, the sense that bringing back the dead would be too much. He who made a person from nothing, at no cost to Himself, has said He will restore him. To affirm that is to let the first fact speak for the second.",
            "bn": "আয়াত প্রমাণটাকে এমন জায়গায় রাখে, যেখান থেকে তা হারানোর উপায় নেই। যে মানুষ ভাবে তাকে আবার ওঠানো হবে কি না, সে এই ভাবনাটা ভাবছে এমন এক সত্তা নিয়ে, যাকে সে নিজে বানায়নি। সা'দীর কথা, কোনো অক্ষমতা বা ক্লান্তি ছাড়া, শেষ আশ্রয়টুকুও সরিয়ে দেয়। মৃতকে ফিরিয়ে আনা খুব বেশি কঠিন, এমন ভাবনার আর জায়গা থাকে না। যিনি শূন্য থেকে মানুষকে বানিয়েছেন, তাতে তাঁর কোনো কষ্ট হয়নি, তিনিই বলেছেন তাকে আবার ফিরিয়ে আনবেন। এটা সত্য বলে মানা মানে প্রথম সত্যটাকে দ্বিতীয়টার পক্ষে সাক্ষ্য দিতে দেওয়া।"
          },
          {
            "en": "In practice the verse asks for a habit of reasoning. When the return feels remote, begin with what is certain: I was not, then I was, and none of it was my doing. Let that thought reach the places where choices are made, in how time is spent, what is put off and how others are treated. The question fa-lawla tusaddiqun is then answered not in argument but in the way a life is ordered.",
            "bn": "বাস্তবে আয়াত চায় ভাবনার একটা অভ্যাস। ফিরে আসাকে যখন দূরের মনে হয়, শুরু করুন যা নিশ্চিত তা দিয়ে: আমি ছিলাম না, তারপর হলাম, আর এর কিছুই আমার করা নয়। এই ভাবনাটা পৌঁছে দিন সেখানে, যেখানে সিদ্ধান্ত হয়: সময় কীভাবে কাটছে, কী পিছিয়ে রাখছি, মানুষের সঙ্গে কেমন আচরণ করছি। তখন ফা-লাওলা তুসাদ্দিকূন প্রশ্নের জবাব আসে তর্কে নয়, জীবনটা কীভাবে সাজানো হলো তাতে।"
          }
        ]
      }
    ]
  },
  "56:60": {
    "sections": [
      {
        "h": {
          "en": "Death Enters the Argument",
          "bn": "যুক্তিতে মৃত্যুর প্রবেশ"
        },
        "p": [
          {
            "en": "Nahnu qaddarna baynakumu al-mawta wa ma nahnu bi-masbuqin: We have decreed death among you, and We are not to be outrun. The verse arrives in the middle of a case. 56:57 opens it: We created you, so why do you not affirm the truth? 56:58 and 56:59 press it on the drop a man emits: is it you who create it, or are We the Creator? Ma'arif al-Qur'an calls 56:57 the start of a series of arguments for Allah's Oneness and His power to raise the dead, the first drawn from a human being's birth from a drop.",
            "bn": "নাহনু কাদ্দারনা বাইনাকুমুল মাউতা ওয়া মা নাহনু বিমাসবূকীন: তোমাদের মধ্যে মৃত্যু আমিই নির্ধারণ করেছি, আর আমাকে কেউ পেছনে ফেলতে পারে না। আয়াতটি এসেছে একটা চলমান যুক্তির মাঝখানে। ৫৬:৫৭ সেই যুক্তি শুরু করে: আমিই তোমাদের সৃষ্টি করেছি, তবে কেন তোমরা সত্য মেনে নাও না? ৫৬:৫৮ ও ৫৬:৫৯ কথাটা চেপে ধরে মানুষের নিক্ষিপ্ত বীর্যবিন্দু দিয়ে: তা কি তোমরা সৃষ্টি কর, নাকি আমিই স্রষ্টা? মাআরিফুল কুরআনের মতে ৫৬:৫৭ থেকেই শুরু হয় আল্লাহর একত্ব আর মৃতকে জীবিত করার ক্ষমতার পক্ষে একের পর এক প্রমাণ। প্রথম প্রমাণটা নেওয়া হয়েছে এক ফোঁটা থেকে মানুষের জন্ম থেকে।"
          },
          {
            "en": "Al-Qurtubi names what this verse adds. He calls it an argument as well, ihtijaj: the One who is able to cause death is able to create, and once He is able to create He is able to raise. Death is set here not as a bare fact about mortals but as a further piece of evidence in the same case. After 56:62 the passage turns to the seed that is sown, then to the water brought down from the clouds in 56:69, then to the fire. Ma'arif reads those three as the food, water and fire on which life on earth depends.",
            "bn": "এ আয়াত নতুন কী যোগ করে, কুরতুবী তা নাম ধরে বলেন। তাঁর ভাষায় এটিও এক ইহতিজাজ, অর্থাৎ যুক্তি-প্রমাণ। যিনি মৃত্যু ঘটাতে পারেন, তিনি সৃষ্টিও করতে পারেন। আর যিনি সৃষ্টি করতে পারেন, তিনি আবার ওঠাতেও পারেন। তাই মৃত্যুর কথা এখানে মানুষের নশ্বরতা নিয়ে নিছক একটি তথ্য নয়, একই মামলার আরেকটি প্রমাণ। ৫৬:৬২-এর পর আলোচনা চলে যায় বোনা বীজের দিকে, তারপর ৫৬:৬৯ আয়াতে মেঘ থেকে নামানো পানির দিকে, তারপর আগুনের দিকে। মাআরিফুল কুরআন এই তিনটিকে দেখে খাদ্য, পানি আর আগুন হিসেবে, যার উপর পৃথিবীতে মানুষের জীবন টিকে আছে।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary says the series answers those who denied the Resurrection, and quotes their words from 56:47: when we die and become dust and bones, shall we then be raised? The verses just before had described their meal from the tree of zaqqum (56:52), called their accommodation on the Day of Recompense (56:56). The verse describes what the text describes, a people condemned for that denial, and it licenses nothing against any living person or community. Its question is put to each reader's own heart.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, এই প্রমাণগুলো জবাব দেয় পুনরুত্থান অস্বীকারকারীদের। সেখানে ৫৬:৪৭ থেকে তাদের কথাও উদ্ধৃত হয়েছে: আমরা যখন মরে মাটি আর হাড় হয়ে যাব, তখনো কি আমাদের আবার ওঠানো হবে? এর ঠিক আগের আয়াতগুলো তাদের খাবারের বর্ণনা দিয়েছে। যাক্কুম গাছ থেকে খাওয়া (৫৬:৫২), আর প্রতিফল দিবসে সেটাই তাদের আপ্যায়ন (৫৬:৫৬)। আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: এক অস্বীকারের জন্য নিন্দিত একদল মানুষ। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এর প্রশ্নটা প্রত্যেক পাঠকের নিজের অন্তরের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastened for Some, Delayed for Others",
          "bn": "কারও আগে, কারও পরে"
        },
        "p": [
          {
            "en": "At-Tabari glosses qaddarna baynakumu al-mawt as: We decreed death among you, O people, hastening it for some and delaying it for others until a named term. He adds that the people of interpretation said the like, and gives Mujahid's gloss through two chains: al-musta'khir wa al-musta'jil, the one delayed and the one hastened. On this reading the decree is not one date shared by everybody. It is an allotment, a term set for each person, and the order in which those terms fall belongs to Him.",
            "bn": "তাবারী কাদ্দারনা বাইনাকুমুল মাউত-এর ব্যাখ্যা দেন এভাবে: হে মানুষ, তোমাদের মধ্যে মৃত্যু আমিই নির্ধারণ করেছি। কারও জন্য তা এগিয়ে এনেছি, কারও জন্য পিছিয়ে দিয়েছি এক নির্দিষ্ট মেয়াদ পর্যন্ত। তিনি জানান, তাফসীরের আলেমরাও এমনটাই বলেছেন। এরপর দুটি সনদে মুজাহিদের ব্যাখ্যা আনেন: আল-মুসতা'খির ওয়াল-মুসতা'জিল, যার মৃত্যু পিছিয়ে দেওয়া হয় আর যার মৃত্যু এগিয়ে আনা হয়। এই পাঠে ফয়সালাটা সবার জন্য একটি তারিখ নয়। প্রত্যেকের জন্য আলাদা মেয়াদ ঠিক করা আছে, আর কার মেয়াদ কখন ফুরাবে, সেই ক্রম কেবল তাঁরই হাতে।"
          },
          {
            "en": "Al-Baghawi gives Muqatil's version of the same thought in concrete terms: among you is one who reaches extreme old age, and among you is one who dies a child or a young man. Ibn Kathir, in his Arabic commentary, puts it in one verb: sarrafnahu baynakum, We dealt it out among you. Ma'arif al-Qur'an says Allah predetermines the time of each human death and has fixed a point up to which a person may live, and it warns against the fancy that power and free will can be enjoyed without end.",
            "bn": "একই কথা বাগাভী আনেন মুকাতিলের মুখে, একেবারে চোখে দেখা ভাষায়: তোমাদের কেউ পৌঁছে যায় চরম বার্ধক্যে, আবার কেউ মারা যায় শিশু বয়সে বা ভরা যৌবনে। ইবন কাসীর তাঁর আরবি তাফসীরে পুরো কথাটা বলেন একটি ক্রিয়ায়: সাররাফনাহু বাইনাকুম, অর্থাৎ আমি তা তোমাদের মধ্যে বণ্টন করে দিয়েছি। মাআরিফুল কুরআন বলে, প্রত্যেক মানুষের মৃত্যুর সময় আল্লাহ আগেই ঠিক করে রেখেছেন। কতদিন সে বাঁচবে, তার একটা সীমাও বেঁধে দেওয়া আছে। তাই ক্ষমতা আর নিজের ইচ্ছামতো চলার সুযোগ চিরকাল ভোগ করা যাবে, এমন ভ্রমে ডুবে থাকতে সেখানে নিষেধ করা হয়েছে।"
          },
          {
            "en": "Read this way, baynakum, among you, carries real weight. The deaths around a person come out of the order he would have chosen: the infant before the grandfather, the strong before the sick. The commentators do not explain that order; they place it inside the decree. What a reader may draw from it is modest and practical. Nobody's place in the sequence has been announced, so nobody may assume that his own turn is far off.",
            "bn": "এভাবে পড়লে বাইনাকুম, অর্থাৎ তোমাদের মধ্যে, শব্দটির ভার অনেক। মানুষের চারপাশে মৃত্যু আসে তার পছন্দের ক্রম মেনে নয়। দাদার আগে চলে যায় শিশু, রোগীর আগে সুস্থ-সবল মানুষ। তাফসীরকারেরা এই ক্রমের কারণ ব্যাখ্যা করেন না, তাঁরা একে রাখেন তাকদীরের ভেতরে। পাঠক এখান থেকে যা নিতে পারেন, তা ছোট কিন্তু কাজের কথা। এই সারিতে কার জায়গা কোথায়, তা কাউকে জানানো হয়নি। তাই নিজের পালা অনেক দূরে, এমন ধরে নেওয়ার সুযোগ কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Equal in Heaven and Earth",
          "bn": "আসমান-জমিনে সবাই সমান"
        },
        "p": [
          {
            "en": "A second gloss comes from ad-Dahhak, and four of the commentaries carry it. Ibn Kathir in Arabic and in the abridged English, al-Qurtubi and al-Baghawi all report him: Allah made the dwellers of the heavens and the dwellers of the earth equal in it. Here the stress falls on the evenness of the decree rather than on its timing. Death is not kept for the weak, the wicked or the poor. The dwellers of the heavens share it with the dwellers of the earth.",
            "bn": "দ্বিতীয় ব্যাখ্যাটি দাহহাকের, আর চারটি তাফসীর তা বহন করে। ইবন কাসীরের আরবি ও সংক্ষিপ্ত ইংরেজি তাফসীর, কুরতুবী আর বাগাভী সবাই তাঁর কথা উদ্ধৃত করেন: আল্লাহ মৃত্যুর ব্যাপারে আসমানবাসী আর জমিনবাসীকে সমান করে দিয়েছেন। এখানে জোর সময়ের উপর নয়, ফয়সালার সমতার উপর। মৃত্যু দুর্বল, পাপী বা গরিবের জন্য তোলা নেই। জমিনের বাসিন্দাদের মতো আসমানের বাসিন্দারাও এর ভাগীদার।"
          },
          {
            "en": "Al-Baghawi draws a consequence for the verb: on ad-Dahhak's reading, qaddarna means qadayna, We decreed. Al-Qurtubi lists further glosses: it is said, We decreed; it is said, We wrote. He calls the meanings close and states their shared upshot in a line: no one remains but He, Mighty and Majestic. Al-Baghawi and Ibn Kathir set ad-Dahhak beside the other gloss without ranking them. One stresses the timing of death across lives, the other its evenness across creation.",
            "bn": "বাগাভী এখান থেকে ক্রিয়াটির অর্থ টানেন: দাহহাকের পাঠে কাদ্দারনা মানে কাদাইনা, অর্থাৎ আমি ফয়সালা করে দিয়েছি। কুরতুবী আরও কয়েকটি ব্যাখ্যা উল্লেখ করেন। কেউ বলেছেন, আমি ফয়সালা করেছি। কেউ বলেছেন, আমি লিখে দিয়েছি। তাঁর মতে অর্থগুলো কাছাকাছি, আর সবগুলোর শেষ কথা এক লাইনে: মহান পরাক্রমশালী আল্লাহ ছাড়া কেউ টিকে থাকবে না। বাগাভী ও ইবন কাসীর দাহহাকের ব্যাখ্যা অন্য ব্যাখ্যাটির পাশেই রাখেন, কোনোটিকে এগিয়ে দেন না। একটি জোর দেয় জীবনে জীবনে মৃত্যুর সময়ের উপর, অন্যটি গোটা সৃষ্টিতে তার সমতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "With a Shadda or Without",
          "bn": "তাশদীদসহ, তাশদীদ ছাড়া"
        },
        "p": [
          {
            "en": "The verb itself comes in two readings. Al-Qurtubi reports that Mujahid, Humayd, Ibn Muhaysin and Ibn Kathir read qadarna, with the dal light, and that the rest read qaddarna, with the dal doubled. Al-Baghawi names only Ibn Kathir for the light form, and says of the pair that they are two dialect forms, lughatan. The Ibn Kathir named here is the Makkan reader rather than the commentator quoted elsewhere in this article. The received text shown with this verse carries the doubled form.",
            "bn": "ক্রিয়াটি নিজেই দুই রকম কিরাআতে পড়া হয়েছে। কুরতুবী জানান, মুজাহিদ, হুমাইদ, ইবন মুহাইসিন ও ইবন কাসীর পড়েছেন কাদারনা, দাল হরফে তাশদীদ ছাড়া। বাকিরা পড়েছেন কাদ্দারনা, তাশদীদসহ। বাগাভী হালকা পাঠের জন্য কেবল ইবন কাসীরের নাম নেন, আর দুটি পাঠ সম্পর্কে বলেন: এগুলো দুটি আঞ্চলিক রূপ, লুগাতান। এখানে যে ইবন কাসীরের কথা, তিনি মক্কার কারী। এই লেখার অন্যত্র যে তাফসীরকারের কথা আসছে, তিনি নন। এই আয়াতের সঙ্গে যে প্রচলিত পাঠ দেখানো হয়, তাতে আছে তাশদীদসহ রূপটি।"
          },
          {
            "en": "Neither commentator builds a separate meaning on the lighter form. Al-Baghawi's word for the pair, two dialects, tells the reader that nothing is lost either way: the decreeing, the apportioning and the writing all stay in view. The point is small, but it shows how these commentators treat such variants. They record them, name the readers, and say plainly when the meaning does not move, which leaves the weight of the verse where its sentence puts it.",
            "bn": "হালকা পাঠের উপর দুজনের কেউই আলাদা কোনো অর্থ দাঁড় করান না। বাগাভী দুটিকে বলেছেন দুই আঞ্চলিক রূপ। এ থেকে পাঠক বোঝেন, যেভাবেই পড়া হোক, কিছু হারায় না। ফয়সালা, বণ্টন আর লিখে রাখা, সব অর্থই চোখের সামনে থাকে। ব্যাপারটা ছোট, তবু এতে দেখা যায় এমন ভিন্ন পাঠ এই তাফসীরকারেরা কীভাবে সামলান। তাঁরা পাঠটা লিখে রাখেন, কারীদের নাম বলেন, আর অর্থ না বদলালে সে কথাও সোজাসুজি জানিয়ে দেন। ফলে আয়াতের ভার থেকে যায় সেখানেই, যেখানে বাক্যটি তা রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of Masbuqin",
          "bn": "মাসবূকীনের তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "Wa ma nahnu bi-masbuqin. Masbuq is he who is outstripped, got ahead of, as al-Qurtubi's paraphrase, no one would outstrip Us, makes plain. The commentaries fetched for this verse fill the clause in three ways. At-Tabari keeps it with the decree of death: We are not outstripped, O people, in your persons and your terms, so that something in them slips past Us in the life and death We decreed. Rather, he says, nothing moves ahead of Our appointed term, and nothing is held back from it.",
            "bn": "ওয়া মা নাহনু বিমাসবূকীন। মাসবূক হলো সে, যাকে কেউ পেছনে ফেলে এগিয়ে গেছে। কুরতুবীর ব্যাখ্যার ভাষা, কেউ আমাকে ছাড়িয়ে যেতে পারত না, কথাটা পরিষ্কার করে দেয়। এই আয়াতের জন্য সংগৃহীত তাফসীরগুলো বাক্যটির তিনটি ভিন্ন অর্থ করে। তাবারী একে রাখেন মৃত্যুর ফয়সালার সঙ্গেই। তাঁর ব্যাখ্যায়: হে মানুষ, তোমাদের প্রাণ আর মেয়াদের ব্যাপারে কেউ আমাকে ছাড়িয়ে যেতে পারে না যে জীবন-মৃত্যুর যে ফয়সালা আমি করেছি, তার কিছু আমার নাগাল এড়িয়ে যাবে। বরং আমার নির্ধারিত মেয়াদ থেকে কিছুই এগোয় না, কিছুই পিছায় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi read it as a matter of being overpowered. Al-Qurtubi: if We wished to replace your likes, no one would outstrip Us, that is, no one would overcome Us; bi-masbuqin means bi-maghlubin, overcome. Al-Baghawi joins two words: not overcome, and not unable to destroy you and put others like you in your place. Ma'arif al-Qur'an renders the clause in the same direction: We cannot be frustrated from replacing you with others like you.",
            "bn": "কুরতুবী ও বাগাভী একে পড়েন পরাজিত হওয়ার অর্থে। কুরতুবীর ভাষায়: আমি যদি তোমাদের বদলে তোমাদের মতো অন্যদের আনতে চাই, কেউ আমাকে ছাড়িয়ে যেতে পারবে না, মানে কেউ আমাকে হারাতে পারবে না। বিমাসবূকীন মানে বিমাগলূবীন, পরাভূত। বাগাভী দুটি শব্দ একসঙ্গে আনেন: আমি পরাভূত নই, আর তোমাদের ধ্বংস করে তোমাদের জায়গায় তোমাদের মতো অন্যদের আনতেও অক্ষম নই। মাআরিফুল কুরআনও বাক্যটির অনুবাদ করে একই দিকে: তোমাদের বদলে তোমাদের মতো অন্যদের আনা থেকে আমাকে কেউ ব্যর্থ করতে পারবে না।"
          },
          {
            "en": "Ibn Kathir in Arabic gives the third and plainest gloss: wa ma nahnu bi-'ajizin, and We are not unable; the abridged English says, We are never unable. The Muyassar says the same: We are not unable to change your creation on the Day of Resurrection. So the clause is read as no one escaping the term He set (at-Tabari), as no rival overtaking Him in replacing a people (al-Qurtubi, al-Baghawi), and as no incapacity in Him at all (Ibn Kathir, the Muyassar). The sources leave the three standing, and so does this article.",
            "bn": "ইবন কাসীর আরবিতে তৃতীয় এবং সবচেয়ে সরল ব্যাখ্যাটি দেন: ওয়া মা নাহনু বি'আজিযীন, আমি অক্ষম নই। সংক্ষিপ্ত ইংরেজি তাফসীরের ভাষায়, আমি কখনোই অক্ষম নই। মুয়াসসারও একই কথা বলে: কিয়ামতের দিন তোমাদের সৃষ্টি বদলে দিতে আমি অক্ষম নই। তাহলে বাক্যটির পাঠ দাঁড়ায় তিনটি। তাবারীর মতে, তাঁর বেঁধে দেওয়া মেয়াদ কেউ এড়াতে পারে না। কুরতুবী ও বাগাভীর মতে, এক জাতিকে বদলে দেওয়ার কাজে কোনো প্রতিপক্ষ তাঁকে ছাড়িয়ে যেতে পারে না। ইবন কাসীর ও মুয়াসসারের মতে, তাঁর মধ্যে কোনো অক্ষমতাই নেই। উৎসগুলো তিনটিকেই রেখে দিয়েছে, এই লেখাও তা-ই করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sentence Crosses the Break",
          "bn": "বাক্যটি আয়াতের সীমা পেরোয়"
        },
        "p": [
          {
            "en": "The verse ends, but its sentence does not. 56:61 continues: 'ala an nubaddila amthalakum wa nunshi'akum fi ma la ta'lamun, from changing your likenesses and producing you in what you do not know. At-Tabari quotes wa ma nahnu bi-masbuqin 'ala an nubaddila amthalakum as one phrase, and the Muyassar explains both verses in a single sentence. Whichever sense the reader gives masbuqin, the clause is completed only on the far side of the verse number.",
            "bn": "আয়াত শেষ হয়, কিন্তু বাক্য শেষ হয় না। ৫৬:৬১ কথাটা টেনে নিয়ে যায়: 'আলা আন নুবাদ্দিলা আমছালাকুম ওয়া নুনশিআকুম ফী মা লা তা'লামূন, অর্থাৎ তোমাদের মতো সত্তাগুলোকে বদলে দেওয়া আর তোমরা জানো না এমন অবস্থায় তোমাদের নতুন করে গড়া থেকে। তাবারী ওয়া মা নাহনু বিমাসবূকীন 'আলা আন নুবাদ্দিলা আমছালাকুম পুরোটা এক টানে উদ্ধৃত করেন। মুয়াসসারও দুই আয়াতের ব্যাখ্যা দেয় একটিমাত্র বাক্যে। মাসবূকীনের যে অর্থই ধরা হোক, বাক্যটা পূর্ণ হয় আয়াত-চিহ্নের ওপারে গিয়ে।"
          },
          {
            "en": "The commentators then divide over nubaddila amthalakum. Al-Baghawi reads it as replacement: We are not unable to destroy you and bring others like you in your place. Ma'arif al-Qur'an reads it the same way: Allah can remove a person at any time and create another people in his place. Ibn Kathir's abridged English reads it as a change in the same people: to change your current shapes, on the Day of Resurrection. The Muyassar agrees with him: to change your creation on the Day of Resurrection.",
            "bn": "এরপর নুবাদ্দিলা আমছালাকুম নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। বাগাভী একে পড়েন বদলি অর্থে: তোমাদের ধ্বংস করে তোমাদের জায়গায় তোমাদের মতো অন্যদের আনতে আমি অক্ষম নই। মাআরিফুল কুরআনও একই পথে চলে। তার ভাষায়, আল্লাহ যেকোনো সময় একজনকে সরিয়ে তার জায়গায় আরেক জাতি সৃষ্টি করতে পারেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর একে পড়ে একই মানুষের পরিবর্তন হিসেবে: কিয়ামতের দিন তোমাদের এখনকার আকৃতি বদলে দেওয়া। মুয়াসসারও তাঁর সঙ্গে একমত: কিয়ামতের দিন তোমাদের সৃষ্টি বদলে দেওয়া।"
          },
          {
            "en": "The two readings face different ways. One is a warning about this world: the generation that denies can be swept aside and another set in its place. The other is a statement about the next: the same people will be raised, but not in the shape they now wear. Both answer the denial quoted in 56:47, one through power over the living and one through power over the dead. The sources give no ruling between them, and none is given here.",
            "bn": "দুই পাঠ দুই দিকে মুখ করে আছে। একটি এই দুনিয়া নিয়ে সতর্কবাণী: যে প্রজন্ম অস্বীকার করে, তাদের সরিয়ে অন্যদের বসিয়ে দেওয়া যায়। অন্যটি পরকাল নিয়ে একটি ঘোষণা: সেই একই মানুষদের ওঠানো হবে, তবে এখনকার চেহারায় নয়। দুটিই ৫৬:৪৭-এ উদ্ধৃত অস্বীকারের জবাব। একটি জবাব দেয় জীবিতদের উপর তাঁর ক্ষমতা দিয়ে, অন্যটি মৃতদের উপর তাঁর ক্ষমতা দিয়ে। উৎসগুলো এর মধ্যে কোনো রায় দেয়নি, এখানেও দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forms Not Yet Known",
          "bn": "যে আকৃতি এখনো অজানা"
        },
        "p": [
          {
            "en": "Wa nunshi'akum fi ma la ta'lamun: and produce you in what you do not know. Ibn Kathir's abridged English glosses it as shapes and forms. The Muyassar says attributes and states that you do not know, and sets them on the Day of Resurrection. Ma'arif al-Qur'an widens it: Allah can reshape a person in a form now unknown to him, whether by his turning to dust after death or by being changed into an animal shape by way of punishment, as happened in past nations.",
            "bn": "ওয়া নুনশিআকুম ফী মা লা তা'লামূন: আর তোমাদের গড়ব এমন অবস্থায়, যা তোমরা জানো না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর অর্থ করে আকৃতি ও রূপ। মুয়াসসার বলে, এমন গুণ ও অবস্থা, যা তোমরা জানো না, আর একে রাখে কিয়ামতের দিনে। মাআরিফুল কুরআন অর্থটা আরও প্রশস্ত করে। আল্লাহ মানুষকে এমন রূপ দিতে পারেন, যা এখন তার অজানা। মৃত্যুর পর মাটি হয়ে যাওয়া হতে পারে সেই রূপ। আবার অতীতের কিছু জাতির বেলায় যেমন ঘটেছিল, শাস্তি হিসেবে পশুর আকৃতিতে বদলে যাওয়াও হতে পারে।"
          },
          {
            "en": "Ma'arif names those past nations as people turned into monkeys and swine. The verse describes what the text describes, a punishment that befell particular people in their own history, and it licenses nothing against any living person or community. Then 56:62 closes the unit: you have known the first creation, so why do you not remember? Ibn Kathir's abridged English sets beside it 36:78 and 36:79, where whoever asks who will revive rotten bones is told: He who produced them the first time.",
            "bn": "মাআরিফুল কুরআন সেই অতীত জাতিগুলোর কথা বলে এভাবে: কাউকে বানর, কাউকে শূকরে পরিণত করা হয়েছিল। আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: নির্দিষ্ট কিছু মানুষের উপর তাদের নিজেদের ইতিহাসে নেমে আসা এক শাস্তি। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এরপর ৫৬:৬২ অংশটির সমাপ্তি টানে: প্রথম সৃষ্টির কথা তো তোমরা জেনেছ, তবু কেন মনে আনো না? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর পাশে রাখে ৩৬:৭৮ ও ৩৬:৭৯। সেখানে যে প্রশ্ন তোলে, পচে যাওয়া হাড়ে কে প্রাণ দেবে, তাকে বলা হয়: যিনি প্রথমবার এগুলো সৃষ্টি করেছেন, তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Inside a Measured Term",
          "bn": "মাপা মেয়াদের ভেতরে জীবন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. Elsewhere the Qur'an states the certainty itself, every soul shall taste death (3:185, 21:35), and those verses have their own articles; no commentary fetched here cites them on 56:60. What this verse adds is the speaker. We decreed it, and We are not outrun: death is set out as His act, measured and dealt out, not as an accident that befalls bodies.",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হচ্ছে না। কুরআনের অন্যত্র নিশ্চয়তার কথাটা সরাসরিই আছে: প্রত্যেক প্রাণকে মৃত্যুর স্বাদ নিতে হবে (৩:১৮৫, ২১:৩৫)। সেই আয়াতগুলোর নিজস্ব আলোচনা আছে, আর এখানে সংগৃহীত কোনো তাফসীর ৫৬:৬০-এর ব্যাখ্যায় সেগুলো উল্লেখ করেনি। এ আয়াত যা যোগ করে, তা হলো বক্তার পরিচয়। আমিই তা নির্ধারণ করেছি, আর আমাকে কেউ পেছনে ফেলতে পারে না। মৃত্যু এখানে তাঁর কাজ, মেপে ঠিক করা আর ভাগ করে দেওয়া। শরীরের উপর হঠাৎ এসে পড়া কোনো দুর্ঘটনা নয়।"
          },
          {
            "en": "Its teaching for a reader comes straight from the glosses. If death is hastened for some and delayed for others, as at-Tabari and Mujahid say, then no one knows his place in the line, and the young cannot lean on their youth. If it is made equal for the dwellers of heaven and earth, as ad-Dahhak says, then no rank exempts anyone. And if He who decreed it cannot be outrun or overcome, then the end of a life is not the end of His reach over it.",
            "bn": "পাঠকের জন্য এর শিক্ষা সরাসরি এই ব্যাখ্যাগুলো থেকেই আসে। তাবারী ও মুজাহিদ যেমন বলেন, মৃত্যু যদি কারও জন্য এগিয়ে আনা হয় আর কারও জন্য পিছিয়ে দেওয়া হয়, তাহলে সারিতে নিজের জায়গা কেউ জানে না। তরুণেরাও তাদের যৌবনের উপর ভরসা করে বসে থাকতে পারে না। দাহহাক যেমন বলেন, আসমান-জমিনের সব বাসিন্দাকে যদি এতে সমান করা হয়, তাহলে কোনো মর্যাদাই কাউকে রেহাই দেয় না। আর যিনি এর ফয়সালা করেছেন, তাঁকে যদি কেউ ছাড়িয়ে যেতে বা হারাতে না পারে, তাহলে জীবনের শেষ মানে মানুষের উপর তাঁর নাগালের শেষ নয়।"
          },
          {
            "en": "The passage turns all of this into a question rather than a threat: so why do you not affirm, so why do you not remember? A reader answers it by spending the measured days on what is worth carrying to the appointment. The same surah soon swears that this is a noble Qur'an (56:77), the book in which the question is asked, and the answer begins with taking that book seriously while each person's set term is still running.",
            "bn": "এই অংশ পুরো কথাটাকে হুমকি হিসেবে নয়, প্রশ্ন হিসেবে সামনে রাখে: তবে কেন সত্য মেনে নাও না, তবে কেন মনে আনো না? পাঠক এর জবাব দেন মাপা দিনগুলো এমন কাজে খরচ করে, যা নির্ধারিত সেই সময়ে সঙ্গে নিয়ে যাওয়ার মতো। একটু পরেই একই সূরা শপথ করে বলে, এ এক সম্মানিত কুরআন (৫৬:৭৭)। প্রশ্নটা করা হয়েছে এই কিতাবেই। তাই জবাবের শুরু হলো, প্রত্যেকের বেঁধে দেওয়া মেয়াদ ফুরানোর আগেই এই কিতাবকে গুরুত্বের সঙ্গে নেওয়া।"
          }
        ]
      }
    ]
  },
  "56:62": {
    "sections": [
      {
        "h": {
          "en": "Where the Case Comes to Rest",
          "bn": "যুক্তি যেখানে এসে থামে"
        },
        "p": [
          {
            "en": "Wa-laqad 'alimtumu an-nash'ata al-ula fa-lawla tadhakkarun: and you have already known the first creation, so why do you not remember? Six words close the passage that 56:57 opened with We have created you, so why do you not believe? The two verses face each other. Each turns on the listener's own making, and each ends in fa-lawla, the particle that asks why something has not been done. What changes is the response demanded: there, to affirm the truth; here, to remember.",
            "bn": "ওয়া লাকাদ আলিমতুমুন নাশআতাল উলা ফালাওলা তাযাক্কারূন: তোমরা তো প্রথম সৃষ্টির কথা জেনেছ, তবু কেন মনে আনো না? মাত্র ছয়টি শব্দে শেষ হয় সেই আলোচনা, যা ৫৬:৫৭ শুরু করেছিল এই কথায়: আমিই তোমাদের সৃষ্টি করেছি, তবে কেন বিশ্বাস করো না? দুটি আয়াত যেন মুখোমুখি দাঁড়িয়ে। দুটোরই কেন্দ্রে শ্রোতার নিজের সৃষ্টি, দুটোই শেষ হয় ফালাওলা দিয়ে, যা জানতে চায় কাজটা কেন হলো না। বদলায় শুধু দাবিটা। সেখানে চাওয়া হয়েছিল সত্যকে মেনে নেওয়া, এখানে চাওয়া হচ্ছে মনে আনা।"
          },
          {
            "en": "Who is being asked? At-Tabari reads the address as general, glossing the verse with ayyuha an-nas, O people, both at its opening and at fa-lawla tadhakkarun. The abridged English Ibn Kathir opens the whole passage, 56:57 to 56:62, by tying it to the deniers quoted in 56:47, who asked whether, once dust and bones, they would be raised. Ma'arif al-Qur'an likewise says this set of verses warns those who deny the Day of Judgment and life after death. The two framings sit together: the argument answers a denial, and at-Tabari lets it reach every hearer.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারী সম্বোধনটাকে সবার জন্য ধরেন। আয়াতের শুরুতে এবং ফালাওলা তাযাক্কারূন অংশে, দুই জায়গাতেই তিনি ব্যাখ্যায় যোগ করেন আইয়ুহান নাস, হে মানুষ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৬:৫৭ থেকে ৫৬:৬২ পর্যন্ত গোটা অংশের আলোচনা শুরু করে ৫৬:৪৭ আয়াতে উদ্ধৃত অস্বীকারকারীদের কথা দিয়ে। তারা জানতে চেয়েছিল, মাটি আর হাড় হয়ে যাওয়ার পর কি আবার ওঠানো হবে? মাআরিফুল কুরআনও বলে, এই আয়াতগুলো সতর্ক করছে তাদের, যারা বিচারদিবস আর মৃত্যুর পরের জীবন অস্বীকার করে। দুই দৃষ্টিভঙ্গি পাশাপাশি চলে। যুক্তিটা এক অস্বীকারের জবাব, আর তাবারী তা পৌঁছে দেন প্রত্যেক শ্রোতার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Appealing to What Is Conceded",
          "bn": "যা মেনে নেওয়া, তার কাছেই আবেদন"
        },
        "p": [
          {
            "en": "The verb is 'alimtum, you have known, in the past tense: the knowledge is already in hand. The verse does not ask the listener to accept a claim on report. It points to something he holds without being told. At-Tabari spells out what that is: the first bringing-into-being, al-ihdatha al-ula, which We brought about for you, when before it you were nothing. Al-Baghawi says the same in fewer words: the first making, al-khilqa al-ula, when you were nothing.",
            "bn": "ক্রিয়াটি আলিমতুম, তোমরা জেনেছ। অতীত কালের ক্রিয়া, অর্থাৎ জ্ঞানটা আগে থেকেই হাতে আছে। আয়াতটি শ্রোতাকে শোনা কথার উপর কিছু মেনে নিতে বলছে না। সে এমন জিনিসের দিকে আঙুল তুলছে, যা কেউ বলে না দিলেও শ্রোতা জানে। সেটা কী, তাবারী খুলে বলেন: প্রথম অস্তিত্বদান, আল-ইহদাসাতুল উলা, যা আমি তোমাদের দিয়েছি, অথচ তার আগে তোমরা কিছুই ছিলে না। বাগাভী একই কথা বলেন আরও সংক্ষেপে: প্রথম গড়ন, আল-খিলকাতুল উলা, যখন তোমরা কিছুই ছিলে না।"
          },
          {
            "en": "Ibn Kathir widens the inventory. You have known, he paraphrases, that Allah brought you into being after you were not a thing worth mentioning, created you, and gave you hearing, sight and hearts. Set beside the verse, the list makes a quiet point: the evidence is not far away. It is the very faculty with which the listener hears the question. Whoever disputes a second making does so with ears, eyes and a heart that he did not make the first time.",
            "bn": "ইবন কাসীর তালিকাটা আরও বড় করেন। তাঁর ব্যাখ্যায় কথাটা এমন: তোমরা জানো, তোমরা উল্লেখ করার মতো কিছুই ছিলে না, তারপর আল্লাহ তোমাদের অস্তিত্বে এনেছেন, সৃষ্টি করেছেন, আর দিয়েছেন শোনার শক্তি, দেখার শক্তি ও হৃদয়। আয়াতের পাশে রাখলে তালিকাটা চুপচাপ একটা কথা বলে যায়। প্রমাণ দূরে কোথাও নেই। যে কান দিয়ে শ্রোতা প্রশ্নটা শুনছে, প্রমাণ সেই কানটাই। দ্বিতীয়বার সৃষ্টির কথা যে অস্বীকার করে, সে তা করে এমন কান, চোখ আর হৃদয় দিয়ে, যা প্রথমবার সে নিজে বানায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Glosses for the Beginning",
          "bn": "শুরুর তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What exactly is the first creation? The commentators consulted for this verse give three answers. The first is the plainest: your own coming into existence from nothing. At-Tabari reports it from Mujahid through two chains that meet at Ibn Abi Najih, in the words idh lam takunu shay'an, when you were nothing, and says the people of interpretation held the like of his own reading. Al-Baghawi and the Muyassar gloss the phrase in the same way.",
            "bn": "প্রথম সৃষ্টি বলতে ঠিক কী বোঝানো হয়েছে? এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাতে তিনটি উত্তর পাওয়া যায়। প্রথমটা সবচেয়ে সোজা: শূন্য থেকে তোমার নিজের অস্তিত্বে আসা। তাবারী এটি মুজাহিদ থেকে বর্ণনা করেন দুই সনদে, যা ইবন আবী নাজীহের কাছে গিয়ে মিলেছে। মুজাহিদের কথাটা ছিল ইয লাম তাকূনূ শাইআন, যখন তোমরা কিছুই ছিলে না। তাবারী আরও বলেন, তাফসীরকারেরা তাঁর ব্যাখ্যার কাছাকাছি কথাই বলেছেন। বাগাভী আর মুয়াসসারও শব্দটার ব্যাখ্যা দেন এভাবেই।"
          },
          {
            "en": "Al-Qurtubi fills that nothing in with stages. The first creation, he writes, is when you were created from a nutfah, then from an 'alaqah, then from a mudghah, when you were nothing, and he credits this to Mujahid and others. Here the beginning is not a single moment but a course a person passes through before birth. It also lets the verse look back to 56:58 and 56:59, which have just set before the listener the drop that is emitted.",
            "bn": "কুরতুবী সেই শূন্যতাকে কয়েকটি ধাপে ভাগ করে দেখান। তাঁর ভাষায় প্রথম সৃষ্টি হলো যখন তোমাদের বানানো হয়েছিল নুতফা থেকে, তারপর আলাকা থেকে, তারপর মুদগা থেকে, অথচ তোমরা কিছুই ছিলে না। এ ব্যাখ্যা তিনি মুজাহিদ ও অন্যদের নামে উল্লেখ করেন। এখানে শুরু মানে একটি মুহূর্ত নয়, জন্মের আগে মানুষ যে পথ পার হয়ে আসে সেই পুরো পথ। এতে আয়াতটি পেছনে ফিরে ৫৬:৫৮ ও ৫৬:৫৯ আয়াতের সঙ্গে মিলে যায়, যেখানে এইমাত্র শ্রোতার সামনে রাখা হয়েছে নিক্ষিপ্ত বীর্যের কথা।"
          },
          {
            "en": "The third answer looks further back. At-Tabari reports from Qatada, by two routes, that the first creation is the creation of Adam (AS), and in one of them Qatada adds: you will not ask anyone among creation but he will tell you that Allah created Adam from clay. That line explains why the verse can call it known. At-Tabari also reports Abu 'Imran al-Jawni, reciting the verse, saying it is the creation of Adam, and al-Qurtubi names Qatada and ad-Dahhak for this reading. The sources set the readings side by side, and so does this article.",
            "bn": "তৃতীয় উত্তর আরও পেছনে তাকায়। তাবারী কাতাদা থেকে দুই সূত্রে বর্ণনা করেন, প্রথম সৃষ্টি মানে আদম (আঃ)-এর সৃষ্টি। একটি সূত্রে কাতাদা আরও বলেন: সৃষ্টিজগতের যাকেই জিজ্ঞেস করবে, সে-ই জানাবে যে আল্লাহ আদমকে মাটি থেকে বানিয়েছেন। আয়াতটি কেন একে জানা বিষয় বলতে পারে, এ কথায় তা বোঝা যায়। তাবারী আবু ইমরান আল-জাওনীর কথাও আনেন। তিনি আয়াতটি তিলাওয়াত করে বলেছিলেন, এটা আদমের সৃষ্টি। কুরতুবী এ ব্যাখ্যার জন্য কাতাদা ও দাহহাকের নাম নেন। তাফসীরকারেরা ব্যাখ্যাগুলো পাশাপাশি রেখেছেন, এ লেখাও সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question in Fa-lawla",
          "bn": "ফালাওলার ভেতরের প্রশ্ন"
        },
        "p": [
          {
            "en": "Fa-lawla tadhakkarun. At-Tabari, al-Qurtubi and the Muyassar all render lawla here with halla, a word that asks why something has not been done, and Ibn Kathir does the same. The demand is tadhakkarun, to remember and take to heart. It is not a request to learn something new. A thing is known and lies unused, and the verse asks why it has not been carried into the very question the deniers were asking about dust and bones.",
            "bn": "ফালাওলা তাযাক্কারূন। তাবারী, কুরতুবী আর মুয়াসসার, তিনজনই এখানে লাওলার অর্থ করেন হাল্লা দিয়ে। শব্দটা জানতে চায়, কাজটা কেন করা হলো না। ইবন কাসীরও একই শব্দ ব্যবহার করেন। দাবিটা হলো তাযাক্কারূন, মনে আনা, অন্তরে গেঁথে নেওয়া। নতুন কিছু শেখার অনুরোধ এটা নয়। একটা জিনিস জানা আছে, কিন্তু পড়ে আছে অকেজো হয়ে। আয়াতটি জিজ্ঞেস করে, মাটি আর হাড় নিয়ে অস্বীকারকারীরা যে প্রশ্ন তুলছিল, সেই প্রশ্নের ভেতরে এই জানাটা কেন নিয়ে যাওয়া হলো না?"
          },
          {
            "en": "The sources agree on where the remembering should arrive, and each says it in his own words. At-Tabari: that He who produced you the first time, when you were nothing, is not prevented from restoring you alive after your death and passing away. Al-Baghawi puts it in Allah's own voice: that I am able to restore you as I was able to bring you into being. The Muyassar names it as Allah's power to bring you into being once more.",
            "bn": "মনে আনার পর কোন সিদ্ধান্তে পৌঁছানোর কথা, সে বিষয়ে সূত্রগুলো একমত, তবে প্রত্যেকে বলেন নিজের ভাষায়। তাবারীর কথা: যিনি প্রথমবার তোমাদের অস্তিত্বে এনেছেন, যখন তোমরা কিছুই ছিলে না, তোমাদের মৃত্যু আর বিলীন হয়ে যাওয়ার পর জীবিত অবস্থায় ফিরিয়ে আনা তাঁর জন্য অসম্ভব নয়। বাগাভী কথাটা রাখেন আল্লাহর নিজের জবানে: আমি যেমন তোমাদের প্রথমবার বানাতে পেরেছি, তেমনি ফিরিয়ে আনতেও পারি। মুয়াসসার বলে, তোমাদের আরেকবার অস্তিত্বে আনার যে ক্ষমতা আল্লাহর আছে, সেটাই মনে আনার বিষয়।"
          },
          {
            "en": "As-Sa'di names the method itself. Allah, he writes, referred them to reasoning from the first creation to the other creation, an-nash'a al-ukhra, and he states the conclusion as a rule: He who is able to begin your creation is able to restore you. On this reading the verse does not answer the deniers with a description of the Hour. It hands them the premise they already hold and leaves them to draw the inference themselves.",
            "bn": "সা'দী পদ্ধতিটার নামই বলে দেন। তাঁর ভাষায়, আল্লাহ তাদের পাঠিয়ে দিয়েছেন প্রথম সৃষ্টি থেকে পরের সৃষ্টি, আন-নাশআতুল উখরা, পর্যন্ত যুক্তি টানার দিকে। সিদ্ধান্তটা তিনি নিয়মের মতো করে বলেন: যিনি তোমাদের সৃষ্টির সূচনা করতে পারেন, তিনি তোমাদের ফিরিয়েও আনতে পারেন। এই পাঠে আয়াতটি কিয়ামতের বিবরণ দিয়ে অস্বীকারকারীদের জবাব দেয় না। যে ভিত্তি তারা আগেই মানে, সেটাই তাদের হাতে তুলে দেয়, আর ফলটা নিজেদের বের করে নিতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "All the More So",
          "bn": "তাহলে তো আরও সহজে"
        },
        "p": [
          {
            "en": "Ibn Kathir sharpens the inference. He who had power over this creation, he says, which is the beginning, al-bada'a, has power over the other creation, which is the return, al-i'ada, bi-tariq al-awla wa-l-ahra: all the more so, with greater reason still. The second making is not treated as an equal feat to be proved afresh, but as following from the first. He then cites 30:27: it is He who begins creation, then repeats it, and that is easier for Him.",
            "bn": "ইবন কাসীর যুক্তিটাকে আরও ধারালো করেন। তাঁর কথায়, যিনি এই সৃষ্টির উপর ক্ষমতা রাখেন, যা হলো সূচনা, আল-বাদাআ, তিনি পরের সৃষ্টির উপরও ক্ষমতা রাখেন, যা হলো ফিরিয়ে আনা, আল-ইআদা। আর তা বিতারীকিল আওলা ওয়াল আহরা, অর্থাৎ আরও বেশি যুক্তিসংগতভাবে। দ্বিতীয় সৃষ্টিকে এখানে আলাদা করে প্রমাণ করার মতো সমান কঠিন কাজ ধরা হয়নি। সেটা প্রথমটার ভেতর থেকেই বেরিয়ে আসে। তারপর তিনি ৩০:২৭ উদ্ধৃত করেন: তিনিই সৃষ্টির সূচনা করেন, তারপর আবার তা করবেন, আর সেটা তাঁর জন্য আরও সহজ।"
          },
          {
            "en": "His next citation, 19:67, uses the same root as this verse's last word: does man not remember, yadhkuru, that We created him before, when he was nothing? Then come 36:77 to 36:79, where man forgets his own creation and asks who will give life to bones that have crumbled, and is told: He will give them life who produced them, ansha'aha, the first time. That verb shares its root with an-nash'a here, so the answer in Ya-Sin speaks in this verse's vocabulary.",
            "bn": "তাঁর পরের উদ্ধৃতি ১৯:৬৭, যেখানে এ আয়াতের শেষ শব্দটির ধাতুই ফিরে আসে: মানুষ কি মনে করে না, ইয়াযকুরু, যে আমি তাকে আগে সৃষ্টি করেছি, অথচ সে কিছুই ছিল না? তারপর আসে ৩৬:৭৭ থেকে ৩৬:৭৯। সেখানে মানুষ নিজের সৃষ্টির কথা ভুলে গিয়ে জানতে চায়, পচে গলে যাওয়া হাড়ে কে প্রাণ দেবে? জবাব আসে: তিনিই প্রাণ দেবেন, যিনি প্রথমবার এগুলো বানিয়েছেন, আনশাআহা। এ ক্রিয়ার ধাতু আর এখানকার আন-নাশআর ধাতু একই। তাই সূরা ইয়াসীনের জবাব এ আয়াতের শব্দভান্ডারেই কথা বলে।"
          },
          {
            "en": "Last, he cites 75:36 to 75:40, which runs through the drop of semen emitted, the clinging clot, the fashioning and the pairing into male and female, and closes: is not that One able to give life to the dead? Read together, these passages show the argument of this verse recurring in one shape. Each sets the beginning a person cannot deny beside the return he denies, and leaves him to close the gap between them.",
            "bn": "সবশেষে তিনি আনেন ৭৫:৩৬ থেকে ৭৫:৪০। সেখানে একে একে আসে নিক্ষিপ্ত বীর্যের ফোঁটা, ঝুলে থাকা রক্তপিণ্ড, গড়ন আর সুঠাম করা, তারপর নর ও নারী জোড়া বানানো। শেষ প্রশ্নটা: তিনি কি মৃতকে জীবিত করতে সক্ষম নন? একসঙ্গে পড়লে বোঝা যায়, এ আয়াতের যুক্তিটা কুরআনে একই চেহারায় বারবার আসে। প্রতিবার মানুষের সামনে রাখা হয় এমন শুরু, যা সে অস্বীকার করতে পারে না, আর তার পাশে এমন ফেরা, যা সে অস্বীকার করে। মাঝের ফাঁকটুকু ভরাট করার ভার থাকে তারই উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Long Vowel and a Saying",
          "bn": "এক কিরাআত, এক উক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a difference in recitation. The general reading, he says, is an-nash'a, with the short form. Mujahid, al-Hasan, Ibn Kathir and Abu 'Amr read an-nasha'a, with the vowel drawn long, and he refers back to his explanation of the word under al-'Ankabut rather than repeating it. The Ibn Kathir in this list is named among readers of the text, not as the commentator cited elsewhere in this article. Al-Qurtubi does not stop on the difference here.",
            "bn": "কুরতুবী তিলাওয়াতের একটি পার্থক্য উল্লেখ করেন। তাঁর ভাষায় সাধারণ কিরাআত হলো আন-নাশআ, হ্রস্ব রূপে। মুজাহিদ, হাসান, ইবন কাসীর ও আবু আমর পড়েছেন আন-নাশাআ, স্বরটা টেনে দীর্ঘ করে। শব্দটির ব্যাখ্যা তিনি এখানে আবার দেন না, পাঠককে ফিরিয়ে দেন সূরা আনকাবূতে দেওয়া আলোচনার দিকে। এই তালিকার ইবন কাসীরের নাম এসেছে কিরাআতের ইমামদের মধ্যে। এ লেখার অন্য জায়গায় যে তাফসীরকারের কথা আনা হয়েছে, তিনি সেই ব্যক্তি নন। কুরতুবী এখানে পার্থক্যটা নিয়ে আর কিছু বলেন না।"
          },
          {
            "en": "He also quotes a saying introduced only as fi al-khabar, in the report, without naming a speaker, a chain or a collection: astonishing, utterly astonishing, is the one who denies the other creation while he sees the first; and astonishing is the one who affirms the latter creation yet does not strive for the abode that lasts. Because he names no collection for it, it is given here as al-Qurtubi's quotation and not as a hadith.",
            "bn": "কুরতুবী একটি উক্তিও উদ্ধৃত করেন, যার আগে শুধু বলেন ফিল খাবার, অর্থাৎ বর্ণনায় আছে। বক্তার নাম, সনদ বা কোনো হাদিসগ্রন্থের উল্লেখ তিনি করেননি। উক্তিটা এই: চরম বিস্ময় সেই লোককে নিয়ে, যে প্রথম সৃষ্টি চোখের সামনে দেখেও পরের সৃষ্টিকে মিথ্যা বলে। আর বিস্ময় সেই লোককে নিয়েও, যে পরের সৃষ্টিকে সত্য বলে মানে, অথচ চিরস্থায়ী আবাসের জন্য চেষ্টা করে না। উৎস হিসেবে তিনি কোনো হাদিসগ্রন্থের নাম দেননি, তাই এখানে একে হাদিস হিসেবে নয়, কুরতুবীর উদ্ধৃতি হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Denial, Not a Verdict",
          "bn": "তাদের অস্বীকার, কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "The verse is spoken against a stated position, the denial quoted in 56:47, and the abridged Ibn Kathir describes those it refutes as people who deny the Resurrection. The verse speaks only of what it names: a group in this passage who said the raising could not happen, and an argument put to them. It licenses nothing against any living person or community. It does not tell the reader which of his neighbours is a denier, and it gives no warrant for treating anyone as one.",
            "bn": "আয়াতটি একটি ঘোষিত অবস্থানের জবাব, ৫৬:৪৭ আয়াতে উদ্ধৃত সেই অস্বীকার। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ যাদের খণ্ডন করা হচ্ছে, তাদের বর্ণনা দেয় পুনরুত্থান অস্বীকারকারী হিসেবে। আয়াতটি শুধু তা-ই বলে, যা পাঠে আছে: এ অংশে এক দল লোক, যারা বলেছিল আবার ওঠানো সম্ভব নয়, আর তাদের সামনে রাখা একটি যুক্তি। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীদের মধ্যে কে অস্বীকারকারী, তা আয়াতটি পাঠককে বলে দেয় না। কাউকে সেভাবে গণ্য করার অধিকারও দেয় না।"
          },
          {
            "en": "None of the tafsirs consulted for this verse attaches a hadith from the collections to it, and none gives a cause of revelation, so neither is offered here. What the sources do give is enough: a premise everyone holds, a conclusion the deniers refused, and a single question asking why the one has not led to the other. That question is best put first to oneself, since the forgetting that 36:78 describes is not confined to those who argue.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই হাদিসগ্রন্থের কোনো হাদিস এর সঙ্গে যুক্ত করেনি। নাজিলের কোনো প্রেক্ষাপটও কেউ উল্লেখ করেনি। তাই এখানে দুটোর কোনোটাই আনা হলো না। সূত্রগুলো যা দেয়, তা-ই যথেষ্ট: এমন ভিত্তি যা সবাই মানে, এমন সিদ্ধান্ত যা অস্বীকারকারীরা মানেনি, আর একটিমাত্র প্রশ্ন, প্রথমটা দ্বিতীয়টায় পৌঁছাল না কেন? এ প্রশ্ন আগে নিজেকেই করা ভালো। কারণ ৩৬:৭৮ আয়াত যে ভুলে যাওয়ার কথা বলে, তা শুধু তর্ককারীদের মধ্যে সীমাবদ্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Between Two Makings",
          "bn": "দুই সৃষ্টির মাঝের জীবন"
        },
        "p": [
          {
            "en": "Remembering, in this verse, is not recollection of an experience. Nobody can recall his own fashioning. The sources speak of a knowledge held as fact, whether of a beginning from nothing, from a drop, or from Adam's clay, and the verse asks for it to be brought into view. A person can know all of this and still plan a life as if the record ends at the grave. The verse treats that as a lapse of memory rather than a lack of information.",
            "bn": "এ আয়াতে মনে আনা মানে কোনো অভিজ্ঞতার স্মৃতি ফিরিয়ে আনা নয়। নিজেকে গড়ার মুহূর্ত কারও মনে থাকে না। সূত্রগুলো যে জ্ঞানের কথা বলে, তা জানা তথ্য। শুরুটা শূন্য থেকে হোক, এক ফোঁটা থেকে হোক, কিংবা আদমের মাটি থেকে, আয়াতটি চায় সেই জানাটা চোখের সামনে আনা হোক। মানুষ এসব জেনেও জীবনের হিসাব এমনভাবে কষতে পারে, যেন কবরেই খাতা বন্ধ। আয়াতটি একে তথ্যের অভাব বলে না, বলে মনে না রাখার ভুল।"
          },
          {
            "en": "The second half of the saying al-Qurtubi quotes turns the question towards those who already believe. Affirming the latter creation is not the same as striving for the lasting abode. The verse's own logic exposes the same gap. If the first creation shows that the second will come, then the second is not a doctrine to be kept at arm's length. It is a destination, and knowing where a road ends changes the way it is walked.",
            "bn": "কুরতুবী যে উক্তিটি উদ্ধৃত করেন, তার দ্বিতীয় অংশ প্রশ্নটা ঘুরিয়ে দেয় বিশ্বাসীদের দিকে। পরের সৃষ্টিকে সত্য বলে মানা এক কথা, চিরস্থায়ী আবাসের জন্য খাটা আরেক কথা। আয়াতের নিজের যুক্তিও এই ফাঁকটা ধরিয়ে দেয়। প্রথম সৃষ্টি যদি দেখিয়ে দেয় যে দ্বিতীয়টা আসবেই, তবে দ্বিতীয়টা দূরে সরিয়ে রাখার মতো কোনো তত্ত্ব নয়। সেটা গন্তব্য। আর পথ কোথায় গিয়ে শেষ হবে তা জানা থাকলে, পথ চলার ধরনটাই বদলে যায়।"
          },
          {
            "en": "In practice the verse asks for a habit. When the return feels far off, go back to the beginning: you were not, and then you were, and none of it was your doing. The One who managed that has said He will do it again. Let that memory sit where decisions are made, in how time is spent, how others are treated and what is put off for later, and not only where beliefs are listed.",
            "bn": "কাজের ভাষায় আয়াতটি একটা অভ্যাস চায়। ফিরে যাওয়ার দিনটা যখন অনেক দূরের মনে হয়, তখন শুরুর দিকে ফিরে তাকান। আপনি ছিলেন না, তারপর হলেন, আর তার কিছুই আপনার হাতে ছিল না। যিনি সেটা করেছেন, তিনি বলেছেন আবারও করবেন। এই কথাটা শুধু বিশ্বাসের তালিকায় ফেলে রাখবেন না। রাখুন সেখানে, যেখানে সিদ্ধান্ত হয়: সময় কীভাবে খরচ হবে, মানুষের সঙ্গে কেমন আচরণ হবে, কোন কাজ পরের জন্য ফেলে রাখা হবে।"
          }
        ]
      }
    ]
  },
  "56:63": {
    "sections": [
      {
        "h": {
          "en": "From the Drop to the Field",
          "bn": "বীর্যবিন্দু থেকে ফসলের মাঠে"
        },
        "p": [
          {
            "en": "Afa-ra'aytum ma tahruthun: have you considered what you till? In Arabic it is three words. The passage has been building a case since 56:57, we created you, so why do you not affirm it? 56:58 and 56:59 asked about the drop a man emits and who creates from it; 56:60 and 56:61 spoke of death decreed and of forms not yet known; 56:62 appealed to the first creation. Now the argument leaves the body and walks out into the field, and it does so with a question that it does not answer itself.",
            "bn": "আফারাআইতুম মা তাহরুসূন: তোমরা যা চাষ কর, তা কি ভেবে দেখেছ? আরবিতে মাত্র তিনটি শব্দ। ৫৬:৫৭ থেকেই এ অংশে একটা যুক্তি দাঁড় করানো চলছে: আমিই তোমাদের সৃষ্টি করেছি, তবু কেন তোমরা মেনে নাও না? ৫৬:৫৮ ও ৫৬:৫৯ জিজ্ঞেস করেছে মানুষের নিক্ষিপ্ত বীর্যবিন্দু নিয়ে, তা থেকে সৃষ্টি করেন কে। ৫৬:৬০ ও ৫৬:৬১ বলেছে নির্ধারিত মৃত্যুর কথা, আর এমন আকৃতির কথা যা মানুষ জানে না। ৫৬:৬২ মনে করিয়ে দিয়েছে প্রথম সৃষ্টির কথা। এবার যুক্তি শরীর ছেড়ে বেরিয়ে আসে ফসলের মাঠে। আর আসে একটা প্রশ্ন হয়ে, যার উত্তর এ আয়াত নিজে দেয় না।"
          },
          {
            "en": "The answer waits in the next verse. 56:64 completes the question: a-antum tazra'unahu am nahnu az-zari'un, is it you who make it grow, or are We the Grower? The two verses are one question spread across a verse break: the first names what the listener does, the second asks about what he cannot do. The same pattern of have you considered, then is it you or is it We, recurs in this stretch of the surah, as the article on 56:69 sets out; here only the field concerns us.",
            "bn": "উত্তরটা অপেক্ষা করছে পরের আয়াতে। ৫৬:৬৪ প্রশ্নটা পুরো করে: আ-আনতুম তাযরাউনাহু আম নাহনুয যারিঊন, তোমরাই কি তা উৎপন্ন কর, না আমিই উৎপন্নকারী? দুই আয়াত মিলে আসলে একটাই প্রশ্ন, মাঝখানে শুধু আয়াতের বিরতি। প্রথম আয়াতে আছে শ্রোতা যা করে, দ্বিতীয়টিতে প্রশ্ন সেই কাজ নিয়ে যা তার সাধ্যের বাইরে। 'ভেবে দেখেছ কি', তারপর 'তোমরা, না আমি', এই ধাঁচ সূরার এ অংশে বারবার ফিরে আসে। ৫৬:৬৯ আয়াতের প্রবন্ধে তার বিবরণ আছে। এখানে আমাদের বিষয় শুধু ফসলের মাঠ।"
          },
          {
            "en": "Al-Muyassar makes the joining explicit. Its paraphrase runs from 56:63 through 56:67 as one sentence: have you considered the tilth that you till? Do you make it sprout in the earth? It then carries straight on into the warning and the farmers' words over their ruined crop, which belong to the article on 56:65. For this verse the point is that a careful paraphrase reads it as the opening of one movement.",
            "bn": "মুয়াসসার এই জোড়াটা স্পষ্ট করে দেখায়। তার ব্যাখ্যা ৫৬:৬৩ থেকে ৫৬:৬৭ পর্যন্ত চলে একটানা, যেন একটাই বাক্য: তোমরা যে ফসলের চাষ কর, তা কি ভেবে দেখেছ? মাটিতে তা কি তোমরাই গজাও? তারপর বিরতি ছাড়াই চলে যায় পরের সতর্কবাণীতে, নষ্ট ফসলের সামনে চাষিদের কথায়। সে অংশ ৫৬:৬৫ আয়াতের প্রবন্ধের বিষয়। এ আয়াতের জন্য কথা এটুকুই: যত্নশীল এক ব্যাখ্যা একে একটা গোটা ধারার সূচনা হিসেবে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Breaking and Turning the Ground",
          "bn": "মাটি ভাঙা, মাটি ওল্টানো"
        },
        "p": [
          {
            "en": "What does harth take in? Ibn Kathir, in his Arabic tafsir, answers in one line: wa huwa shaqq al-ard wa itharatuha wa al-badhr fiha, and it is splitting the earth, stirring it up, and putting the seed in it. Three acts are packed into the one verb. Al-Baghawi says nearly the same: ya'ni tuthiruna min al-ard wa tulquna fiha min al-badhr, meaning what you turn up of the earth and the seed you cast into it. The abridged English Ibn Kathir, on the group of verses, has tilling the earth and planting seeds inside it.",
            "bn": "হারস শব্দের ভেতরে কী কী আছে? ইবন কাসীর তাঁর আরবি তাফসীরে এক লাইনে জবাব দেন: ওয়া হুয়া শাক্কুল আরদি ওয়া ইসারাতুহা ওয়াল বাযরু ফীহা। মানে মাটি চেরা, মাটি খুঁড়ে আলগা করা, আর তাতে বীজ ফেলা। একটি ক্রিয়ার ভেতরে তিনটি কাজ। বাগাভীর কথাও প্রায় এক: ইয়া'নী তুসীরূনা মিনাল আরদি ওয়া তুলকূনা ফীহা মিনাল বাযর, অর্থাৎ মাটির যতটা তোমরা ওল্টাও, আর তাতে যে বীজ ছুড়ে দাও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই আয়াতগুচ্ছের আলোচনায় লেখে: মাটি চাষ করা আর তার ভেতরে বীজ রোপণ করা।"
          },
          {
            "en": "Al-Qurtubi's version sounds like a demand for testimony: akhbiruni 'amma tahruthun min ardikum fa-tatrahuna fiha al-badhr, tell me about what you till of your land and then throw the seed into. Two details stand out. He says min ardikum, of your land, so the ground is spoken of as theirs. And every one of these glosses stops at the same moment, when the seed is in the furrow. None of them carries harth further, into sprouting or ripening. The translation used on this page renders the verse that [seed] which you sow, and the bracket sits close to what these glosses include.",
            "bn": "কুরতুবীর ভাষায় ব্যাখ্যাটা শোনায় যেন সাক্ষ্য চাওয়া হচ্ছে: আখবিরূনী আম্মা তাহরুসূনা মিন আরদিকুম ফাতাতরাহূনা ফীহাল বাযর, তোমাদের জমির যতটা চাষ কর, তারপর তাতে বীজ ফেলো, সে সম্পর্কে আমাকে বলো। দুটি জিনিস চোখে পড়ে। তিনি বলেন মিন আরদিকুম, তোমাদের জমি থেকে, অর্থাৎ জমিকে তাদেরই জমি বলা হচ্ছে। আর এসব ব্যাখ্যার প্রতিটি থামে একই জায়গায়, বীজ যখন হালের দাগে পড়ে গেছে। কেউই হারসকে টেনে নেয় না অঙ্কুর গজানো বা ফসল পাকা পর্যন্ত। এই পাতায় ব্যবহৃত অনুবাদে আয়াতের অর্থ লেখা 'তোমরা যে বীজ বপন কর', আর বীজের কথাটা এসব ব্যাখ্যার সঙ্গে বেশ মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tilth That You Till",
          "bn": "যে খেত তোমরা চষো"
        },
        "p": [
          {
            "en": "At-Tabari is the briefest of all: yaqulu ta'ala dhikruhu: a-fa-ra'aytum ayyuha an-nas al-harth alladhi tahruthunahu, He says, exalted be His mention: have you considered, O people, the tilth that you till? Two choices in that line shape the verse. He names the addressees as an-nas, people at large, not one tribe or one trade. And he turns the open word ma, what, into a noun, al-harth, the tilled field or crop, and then repeats the verb over it. In his wording the object is the thing tilled.",
            "bn": "সবচেয়ে সংক্ষেপে বলেন তাবারী: ইয়াকূলু তাআলা যিকরুহু: আফারাআইতুম আইয়ুহান নাসু আল-হারসাল্লাযী তাহরুসূনাহু। মহিমান্বিত আল্লাহ বলছেন: হে মানুষ, যে খেত তোমরা চাষ কর, তা কি ভেবে দেখেছ? এই এক লাইনে দুটি সিদ্ধান্ত আয়াতের চেহারা ঠিক করে দেয়। প্রথমত, তিনি সম্বোধিতদের বলেন আন-নাস, সাধারণ মানুষ, কোনো এক গোত্র বা এক পেশার লোক নয়। দ্বিতীয়ত, খোলা শব্দ মা, অর্থাৎ 'যা', তাঁর হাতে হয়ে যায় একটি বিশেষ্য, আল-হারস, চষা খেত বা ফসল। তারপর তার উপর তিনি ক্রিয়াটা আবার বসান। তাঁর শব্দচয়নে প্রশ্নের বিষয় হলো যা চাষ করা হয়েছে, সেই জিনিসটা।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi describe the work, at-Tabari names its object. These are not rival readings. One gloss is being given in layers: the act of tilling, the ground that is tilled, the seed laid in it. Al-Muyassar keeps at-Tabari's wording, al-harth alladhi tahruthunahu, and then asks what the next verse asks: hal antum tunbitunahu fi al-ard? Do you make it sprout in the earth? Its own answer follows: bal nahnu nuqirru qararahu wa nunbituhu fi al-ard, rather, We settle it in its resting place and make it sprout in the earth.",
            "bn": "ইবন কাসীর ও বাগাভী বর্ণনা করেন কাজটার, তাবারী নাম দেন কাজের বিষয়ের। এগুলো পরস্পরবিরোধী মত নয়। একই ব্যাখ্যা দেওয়া হচ্ছে স্তরে স্তরে: চাষের কাজ, যে মাটি চষা হয়, আর তাতে রাখা বীজ। মুয়াসসার তাবারীর শব্দই রাখে, আল-হারসাল্লাযী তাহরুসূনাহু। তারপর সেই প্রশ্নটা তোলে, যা পরের আয়াতে আছে: হাল আনতুম তুনবিতূনাহু ফিল আরদ? মাটিতে তা কি তোমরাই গজাও? জবাবও সে নিজেই দেয়: বাল নাহনু নুকিররু কারারাহু ওয়া নুনবিতুহু ফিল আরদ। বরং আমিই তাকে তার ঠিকানায় স্থির রাখি, আর মাটিতে তাকে গজিয়ে তুলি।"
          },
          {
            "en": "That answer names two works, not one: holding the seed in place, and then bringing it up. The abridged English Ibn Kathir, on 56:64, has a close parallel: rather it is We Who cause the seeds to remain firmly and grow inside the earth. Between the moment the seed is covered and the moment a green point breaks the surface, the farmer can water and wait, but he cannot make the seed hold or split. The keeping and the growing happen in the dark, out of his reach, and these two paraphrases give both to Allah.",
            "bn": "এই জবাবে কাজ একটা নয়, দুটো। প্রথমে বীজকে জায়গামতো ধরে রাখা, তারপর তাকে উপরে তুলে আনা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৫৬:৬৪ আয়াতের আলোচনায় প্রায় একই কথা আছে: বরং আমিই বীজকে মাটির ভেতরে দৃঢ়ভাবে টিকিয়ে রাখি আর বাড়িয়ে তুলি। বীজ ঢাকা পড়ার মুহূর্ত থেকে মাটি ফুঁড়ে সবুজ ডগা বেরোনো পর্যন্ত চাষি পানি দিতে পারে, অপেক্ষা করতে পারে, কিন্তু বীজকে টিকিয়ে রাখা বা ফাটানো তার সাধ্যে নেই। ধরে রাখা আর গজানো, দুটোই ঘটে অন্ধকারে, তার নাগালের বাইরে। এই দুই ব্যাখ্যা দুটো কাজই আল্লাহর বলে জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Grain Conceded, Graves Denied",
          "bn": "শস্য মানল, কবর মানল না"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with a label: hadhihi hujja ukhra, this is another proof. The one before it was the drop of 56:58 and 56:59. He then lays the question out in full. Do you make it sprout and bring it to be a crop, fa-yakunu fihi as-sunbul wa al-habb, so that there are ears and grain in it, or do We do that? And he states the limit plainly: wa innama minkum al-badhr wa shaqq al-ard, all that comes from you is the seed and the splitting of the earth.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন একটা নাম দিয়ে: হাযিহী হুজ্জাতুন উখরা, এ আরেকটি প্রমাণ। আগের প্রমাণ ছিল ৫৬:৫৮ ও ৫৬:৫৯ আয়াতের বীর্যবিন্দু। তারপর তিনি প্রশ্নটা পুরো খুলে বলেন। তোমরাই কি একে গজাও, একে ফসলে পরিণত কর, ফাইয়াকূনু ফীহিস সুমবুলু ওয়াল হাব্ব, যাতে তাতে শিষ আসে, দানা আসে? নাকি সেটা আমিই করি? সীমাটাও তিনি সোজাসুজি টেনে দেন: ওয়া ইন্নামা মিনকুমুল বাযরু ওয়া শাক্কুল আরদ। তোমাদের কাছ থেকে আসে শুধু বীজ আর মাটি চেরা।"
          },
          {
            "en": "Then he draws the conclusion the passage has been moving towards. Fa-idha aqrartum bi-anna ikhraj as-sunbul min al-habb laysa ilaykum, fa-kayfa tunkiruna ikhraj al-amwat min al-ard wa i'adatahum? If you concede that bringing the ear out of the grain is not in your hands, how do you deny the bringing of the dead out of the earth and their restoration? The field is evidence in the case about the raising, the same case the passage has been arguing since 56:57. The farmer already admits the premise every season.",
            "bn": "তারপর তিনি সেই সিদ্ধান্তে পৌঁছান, যার দিকে গোটা অংশটা এগোচ্ছিল। ফাইযা আকরারতুম বিআন্না ইখরাজাস সুমবুলি মিনাল হাব্বি লাইসা ইলাইকুম, ফাকাইফা তুনকিরূনা ইখরাজাল আমওয়াতি মিনাল আরদি ওয়া ই'আদাতাহুম? দানা থেকে শিষ বের করা যে তোমাদের হাতে নেই, এ কথা যদি মেনে নাও, তাহলে মাটি থেকে মৃতদের বের করে আনা আর তাদের ফিরিয়ে আনাকে কীভাবে অস্বীকার কর? খেতটা তাহলে পুনরুত্থানের মামলায় একটা সাক্ষ্য। এই মামলাই ৫৬:৫৭ থেকে চলছে। আর এর মূল কথাটা চাষি প্রতি মৌসুমেই মেনে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Act, Whose Choice",
          "bn": "কাজ কার, ইচ্ছা কার"
        },
        "p": [
          {
            "en": "Al-Qurtubi then explains why the two verses use two different verbs. Wa adafa al-harth ilayhim wa az-zar' ilayhi ta'ala: He ascribed the tilling to them and the growing to Himself, exalted is He. The reason follows. Li-anna al-harth fi'luhum wa yajri 'ala ikhtiyarihim, because the tilling is their act and runs on their choice; wa az-zar' min fi'l Allah ta'ala wa yanbutu 'ala ikhtiyarihi la 'ala ikhtiyarihim, and the growing is Allah's act, and it sprouts on His choice, not on theirs. 56:64 supplies the second verb, tazra'unahu, and the noun az-zari'un.",
            "bn": "দুই আয়াতে দুটি আলাদা ক্রিয়া কেন, কুরতুবী তা-ও ব্যাখ্যা করেন। ওয়া আদাফাল হারসা ইলাইহিম ওয়ায যার'আ ইলাইহি তাআলা: চাষকে আল্লাহ তাদের সঙ্গে যুক্ত করেছেন, আর উৎপাদনকে নিজের সঙ্গে। কারণও তিনি বলেন। লিআন্নাল হারসা ফি'লুহুম ওয়া ইয়াজরী আলা ইখতিয়ারিহিম: চাষ তাদের কাজ, চলে তাদের ইচ্ছায়। ওয়ায যার'উ মিন ফি'লিল্লাহি তাআলা ওয়া ইয়ামবুতু আলা ইখতিয়ারিহি লা আলা ইখতিয়ারিহিম: আর উৎপাদন আল্লাহর কাজ, চারা গজায় তাঁর ইচ্ছায়, তাদের ইচ্ছায় নয়। দ্বিতীয় ক্রিয়াটি আসে ৫৬:৬৪ আয়াতে, তাযরাউনাহু, সঙ্গে বিশেষ্য আয-যারিঊন।"
          },
          {
            "en": "Notice what this distinction does not say. It does not call the tilling unreal or worthless. Al-Qurtubi calls it their act, done by their choice, and the verse itself addresses them as people who till. The human part is affirmed and then given its edge. The question is not whether they do anything, but which part is theirs. Ma'arif al-Qur'an, on the group of verses, puts the same edge in a phrase: the farmer has a very limited role to play.",
            "bn": "এই পার্থক্য কী বলে না, সেটাও খেয়াল করার মতো। চাষকে অবাস্তব বা মূল্যহীন বলা হচ্ছে না। কুরতুবী একে তাদেরই কাজ বলেন, তাদের ইচ্ছায় করা। আয়াতও তাদের সম্বোধন করে চাষি হিসেবেই। মানুষের ভাগটা স্বীকার করা হয়, তারপর তার সীমা টেনে দেওয়া হয়। প্রশ্ন এটা নয় যে তারা কিছু করে কি না। প্রশ্ন হলো, কোন অংশটা তাদের। মাআরিফুল কুরআন এই আয়াতগুচ্ছের আলোচনায় একই সীমা টানে এক কথায়: চাষির ভূমিকা খুবই সীমিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour That Calls Back",
          "bn": "যে অনুগ্রহ ফিরে ডাকে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse first as a reminder of kindness. Wa hadha imtinan minhu 'ala 'ibadihi, this is His recounting of His favour upon His servants, yad'uhum bihi ila tawhidihi wa 'ibadatihi wa al-inabati ilayh, by which He calls them to His oneness, to His worship and to turning back to Him. The favour he names is what Allah made easy for them of tilling for crops and fruit, from which come staple foods, provisions and fruits. Where al-Qurtubi hears an argument, as-Sa'di hears a gift that asks for a response.",
            "bn": "সা'দী আয়াতটিকে প্রথমে পড়েন দয়ার স্মরণ হিসেবে। ওয়া হাযা ইমতিনানুন মিনহু আলা ইবাদিহী: এ হলো বান্দাদের উপর তাঁর অনুগ্রহের কথা মনে করিয়ে দেওয়া। ইয়াদ'ঊহুম বিহী ইলা তাওহীদিহী ওয়া ইবাদাতিহী ওয়াল ইনাবাতি ইলাইহ: এর মাধ্যমে তিনি তাদের ডাকেন তাঁর তাওহীদের দিকে, তাঁর ইবাদতের দিকে, তাঁর কাছে ফিরে আসার দিকে। অনুগ্রহটা কী, তা-ও তিনি বলেন। আল্লাহ তাদের জন্য সহজ করে দিয়েছেন ফসল আর ফলের জন্য চাষ, যা থেকে আসে প্রধান খাদ্য, রিযিক আর ফলমূল। কুরতুবী যেখানে শোনেন যুক্তি, সা'দী সেখানে শোনেন এমন দান, যা সাড়া চায়।"
          },
          {
            "en": "He then gives the gift its size. These provisions are among their necessities, their needs and their interests, daruratihim wa hajatihim wa masalihihim, allati la yaqdiruna an yuhsuha, fadlan 'an shukriha wa ada'i haqqiha: which they are unable to count, let alone thank for and render their due. Then he adds, fa-qarrarahum bi-minnatih, so He made them acknowledge His favour, and the text consulted here breaks off at that point. The thanks owed for a single harvest is already more than anyone can pay; the count of all of them is beyond reach.",
            "bn": "তারপর তিনি দানটার পরিমাপ দেন। এসব রিযিক তাদের অপরিহার্য প্রয়োজন, চাহিদা আর কল্যাণের অংশ, দারূরাতিহিম ওয়া হাজাতিহিম ওয়া মাসালিহিহিম। আল্লাতী লা ইয়াকদিরূনা আন ইউহসূহা, ফাদলান আন শুকরিহা ওয়া আদাই হাক্কিহা: এগুলো গুনে শেষ করার ক্ষমতাই তাদের নেই, শুকরিয়া আদায় আর হক পূরণ তো দূরের কথা। এরপর তিনি বলেন, ফাকাররারাহুম বিমিন্নাতিহী, তিনি তাদের দিয়ে নিজের অনুগ্রহ স্বীকার করিয়ে নিলেন। এখানে দেখা পাঠটি এ জায়গাতেই থেমে গেছে। একটি ফসলের শুকরিয়াই মানুষের সাধ্যের বেশি, আর সব ফসলের হিসাব তো নাগালেরই বাইরে।"
          },
          {
            "en": "The readings sit together without strain. The abridged English Ibn Kathir heads the group: Allah's Oneness demonstrated by causing the plants to grow. One field is a proof that the dead can be raised, a favour to be thanked, and a call to worship the One who made it grow. Take only the proof and you may win the argument yet stay ungrateful; take only the favour and you may give thanks yet doubt the return.",
            "bn": "এই পাঠগুলো পাশাপাশি থাকতে কোনো টানাপোড়েন নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আয়াতগুচ্ছের শিরোনাম দেয়: গাছপালা গজিয়ে আল্লাহর একত্বের প্রমাণ। একই খেত পুনরুত্থানের প্রমাণ, শুকরিয়ার যোগ্য অনুগ্রহ, আর যিনি গজিয়েছেন তাঁরই ইবাদতের ডাক। শুধু প্রমাণটুকু নিলে তর্কে জিতেও অকৃতজ্ঞ থেকে যাওয়া যায়। শুধু অনুগ্রহটুকু নিলে শুকরিয়া জানিয়েও ফিরে যাওয়া নিয়ে সন্দেহ থেকে যেতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Mentioned, Not Built On",
          "bn": "উল্লেখ আছে, ভিত্তি নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English on this group, notes that Ibn Jarir, that is at-Tabari, recorded a report from Abu Hurayra (RA), raised to the Prophet ﷺ, about the word a person should use for his own sowing, after which Abu Hurayra recited 56:63 and 56:64. Al-Qurtubi gives the same report after his distinction between the two verbs, introducing it with kadhalika, likewise, and naming no collection. Neither of them grades it, and it was not confirmed on a canonical hadith page for this article, so its wording is not quoted here.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই আয়াতগুচ্ছে জানায়, ইবন জারীর, অর্থাৎ তাবারী, আবু হুরায়রা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা উল্লেখ করেছেন। বিষয়: নিজের চাষাবাদের বেলায় মানুষ কোন শব্দ ব্যবহার করবে। এরপর আবু হুরায়রা (রাঃ) ৫৬:৬৩ ও ৫৬:৬৪ তিলাওয়াত করেন। কুরতুবীও দুই ক্রিয়ার পার্থক্য বোঝানোর পর একই বর্ণনা আনেন, কাযালিকা, 'তেমনি' বলে, কোনো হাদীসগ্রন্থের নাম না নিয়ে। তাঁদের কেউই এর মান নির্ণয় করেননি। এ প্রবন্ধের জন্য কোনো প্রামাণ্য হাদীসগ্রন্থের পাতায়ও এটি নিশ্চিত করা যায়নি। তাই এর ভাষ্য এখানে উদ্ধৃত হচ্ছে না।"
          },
          {
            "en": "Two cautions follow from that. The copy of al-Qurtubi's commentary consulted here breaks off just as Abu Hurayra begins to quote the verse, and nothing is supplied to complete it. And no ruling on how a believer must word his speech is drawn from the report on this page. None of the commentaries consulted attaches a sound hadith to this verse. What the verse teaches stands on its own words and on al-Qurtubi's reasoning about act and choice, which he states in his own voice before the report appears.",
            "bn": "এ থেকে দুটি সতর্কতা আসে। কুরতুবীর তাফসীরের যে পাঠ এখানে দেখা হয়েছে, তা ঠিক সেখানে থেমে গেছে যেখানে আবু হুরায়রা (রাঃ) আয়াতটি উদ্ধৃত করতে শুরু করেন। বাকি অংশ আন্দাজে জুড়ে দেওয়া হয়নি। আর মুমিনকে কথায় কোন শব্দ বলতেই হবে, এমন কোনো বিধান এই বর্ণনা থেকে এ পাতায় টানা হচ্ছে না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আয়াতের শিক্ষা দাঁড়িয়ে আছে তার নিজের শব্দের উপর, আর কাজ ও ইচ্ছা নিয়ে কুরতুবীর যুক্তির উপর। সে যুক্তি তিনি বর্ণনাটি আনার আগেই নিজের ভাষায় বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Hands on Every Grain",
          "bn": "প্রতিটি দানায় দুই হাত"
        },
        "p": [
          {
            "en": "At-Tabari's ayyuha an-nas, O people, sets the reach of the question. It is not put to farmers as a class, and it carries no blame for those who work the land; their work is the very example of a human act done well. Nor is it confined to the first hearers. Anyone who eats stands inside it. The bread, the rice and the fruit on a table each began as someone's tilling and came up by Another's growing, and the verse asks the eater to see both hands on every grain.",
            "bn": "তাবারীর আইয়ুহান নাস, হে মানুষ, প্রশ্নের পরিধি ঠিক করে দেয়। প্রশ্নটা চাষিদের একটা শ্রেণিকে করা হয়নি, যারা জমিতে খাটে তাদের প্রতি কোনো দোষারোপও এতে নেই। বরং তাদের খাটুনিই মানুষের ভালোভাবে করা কাজের উদাহরণ। প্রশ্নটা প্রথম শ্রোতাদের মধ্যেও সীমাবদ্ধ নয়। যে-ই খায়, সে-ই এর ভেতরে। টেবিলে রাখা রুটি, ভাত, ফল, প্রতিটির শুরু কারও চাষে, আর বেড়ে ওঠা অন্য একজনের গজানোয়। আয়াত চায়, যে খাচ্ছে সে প্রতিটি দানায় দুই হাতই দেখুক।"
          },
          {
            "en": "Living with the verse means taking both parts seriously. The tilling is yours, so do it fully: al-Qurtubi's distinction leaves no room for neglecting the work and calling it trust. The growing is Allah's, so do not take its credit: speak of results as gifts received, not as products made. And thank Him, knowing with as-Sa'di that the count of His provisions is already beyond you. That thanks is the turning back he names, inaba, the response the favour was meant to draw.",
            "bn": "আয়াত নিয়ে বাঁচা মানে দুটো অংশকেই গুরুত্ব দেওয়া। চাষ আপনার, তাই পুরোপুরি করুন। কুরতুবীর পার্থক্যে কাজে অবহেলা করে তাকে তাওয়াক্কুল বলে চালানোর জায়গা নেই। গজানো আল্লাহর, তাই তার কৃতিত্ব নিজের ঘাড়ে নেবেন না। ফলাফলের কথা বলুন পাওয়া দান হিসেবে, নিজের বানানো জিনিস হিসেবে নয়। আর তাঁর শুকরিয়া আদায় করুন, সা'দীর কথামতো এটা জেনে যে তাঁর রিযিকের হিসাব আপনার সাধ্যের বাইরে। এই শুকরিয়াই সেই ফিরে আসা, যাকে তিনি বলেন ইনাবা, অনুগ্রহ যে সাড়া জাগানোর জন্য এসেছিল।"
          },
          {
            "en": "And let the field speak of the return. Every season, seed goes into the ground and is covered, and after a while something rises that the sower could not have made. Al-Qurtubi asked the deniers why they conceded the one and refused the other. The question still stands for anyone whose belief in the raising has grown faint. A green shoot breaking through the soil is a small, repeated reminder of the day when the earth will give back what was laid in it.",
            "bn": "আর খেতটাকে ফিরে যাওয়ার কথাও বলতে দিন। প্রতি মৌসুমে বীজ মাটিতে যায়, ঢাকা পড়ে, কিছুদিন পর এমন কিছু উঠে আসে যা বপনকারী নিজে বানাতে পারত না। কুরতুবী অস্বীকারকারীদের জিজ্ঞেস করেছিলেন, একটাকে মেনে নিয়ে অন্যটাকে কেন প্রত্যাখ্যান কর। পুনরুত্থানের বিশ্বাস যার মনে ফিকে হয়ে এসেছে, তার জন্য প্রশ্নটা আজও দাঁড়িয়ে আছে। মাটি ফুঁড়ে ওঠা একটা সবুজ চারা ছোট্ট, বারবার ফিরে আসা এক স্মারক, সেই দিনের, যেদিন মাটি ফিরিয়ে দেবে তার ভেতরে যা রাখা হয়েছিল।"
          }
        ]
      }
    ]
  },
  "56:65": {
    "sections": [
      {
        "h": {
          "en": "Sown, Then Held in Suspense",
          "bn": "বোনা হলো, তারপর ঝুলে রইল"
        },
        "p": [
          {
            "en": "56:63 asks the listeners to consider what they sow, and 56:64 asks who makes it grow: is it you, or are We the Grower? This verse does not wait for an answer. It moves straight to a condition: law nasha'u la-ja'alnahu hutaman, if We willed, We would make it debris. The pronoun in ja'alnahu, it, points back to the crop of the two verses before. The second sign of the passage, the field, therefore ends not on a harvest but on the picture of one that never comes in.",
            "bn": "৫৬:৬৩ শ্রোতাদের বলে, যা তোমরা বোনো তা ভেবে দেখো। ৫৬:৬৪ জানতে চায়, একে গজিয়ে তোলো কি তোমরা, নাকি উৎপাদনকারী আমি? এ আয়াত উত্তরের অপেক্ষা করে না। সোজা চলে যায় একটা শর্তে: লাও নাশাউ লাজাআলনাহু হুতামা, আমি চাইলে একে খড়কুটা বানিয়ে দিতাম। জাআলনাহু শব্দের শেষের সর্বনাম, এটি, আগের দুই আয়াতের সেই ফসলের দিকেই ইঙ্গিত করে। তাই এই অংশের দ্বিতীয় নিদর্শন, অর্থাৎ ক্ষেত, শেষ হয় ফসল কাটার ছবিতে নয়, বরং এমন এক ফসলের ছবিতে যা কখনো ঘরে ওঠে না।"
          },
          {
            "en": "Ibn Kathir reads the condition against what actually happened. We made it grow, he paraphrases, by Our gentleness and mercy, and kept it for you as a mercy to you; had We willed, We would have dried it out before it ripened and was ready to be reaped. The Muyassar gives the whole group in a single sweep: you plough, but it is We who settle the seed in its place and make it sprout, and had We willed We would have made that crop broken stalks with no use as food.",
            "bn": "ইবন কাসীর শর্তটাকে মিলিয়ে দেখেন বাস্তবে যা ঘটেছে তার সঙ্গে। তাঁর ভাষায়, আমিই একে গজিয়ে তুলেছি নিজের কোমলতা আর রহমতে, আর তোমাদের প্রতি দয়া করে টিকিয়ে রেখেছি। চাইলে পাকার আর কাটার উপযোগী হওয়ার আগেই একে শুকিয়ে দিতাম। মুয়াসসার পুরো আয়াতগুচ্ছ এক নিঃশ্বাসে বলে দেয়: তোমরা জমি চষো, কিন্তু বীজকে মাটিতে স্থির করি আর অঙ্কুরিত করি আমিই। আমি চাইলে সেই ফসলকে এমন ভাঙা খড় বানিয়ে দিতাম, যা খাবার হিসেবে কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Straw Without a Grain",
          "bn": "দানাহীন খড়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first gloss on hutam is mutakassiran, broken, and he names the crop as the thing broken. He then defines the noun: withered, perished stalks of no use for food or nourishment. At-Tabari uses almost the same words: hashim, dry fragments that give no benefit as food or sustenance. Al-Baghawi reports from 'Ata' a more concrete picture, straw with no wheat in it. As-Sa'di widens the object of the verb to the tilled crop and the fruit it carries, made crumbled fragments with neither use nor provision in them.",
            "bn": "হুতামের প্রথম ব্যাখ্যায় কুরতুবী বলেন মুতাকাসসিরা, ভাঙাচোরা। আর যা ভাঙছে, তা হলো ফসল। এরপর তাঁর সংজ্ঞায় হুতাম হলো শুকিয়ে নষ্ট হয়ে যাওয়া খড়, যা খাবার বা পুষ্টি কোনো কাজেই আসে না। তাবারীর শব্দও প্রায় একই: হাশীম, শুকনো টুকরো, খাদ্য বা জীবিকা হিসেবে যার কোনো উপকার নেই। বাগাভী আতা থেকে আরও স্পষ্ট এক ছবি আনেন: এমন খড়, যাতে গমের একটি দানাও নেই। সা'দী ক্রিয়ার কর্মকে আরও বড় করে দেখেন। চষা জমির ফসল আর তাতে ধরা ফল, সবই হয়ে যায় চূর্ণ টুকরো, যাতে না আছে উপকার, না রিজিক।"
          },
          {
            "en": "Notice what the verse does not threaten. It does not say the seed would fail to sprout. The crop is allowed to rise, to be seen, to be counted on, and only then is it imagined broken. Ibn Kathir's paraphrase places the loss at the last stage, before it ripens and is harvested. That is the hardest point at which to lose a field, when every expense has already been paid. As-Sa'di says as much on the next clause: the loss comes after you have toiled over it and spent heavily on it.",
            "bn": "আয়াতটি কোন ভয় দেখায় না, সেটাও লক্ষ করার মতো। বীজ অঙ্কুরিত হবে না, এমন কথা বলে না। ফসল মাথা তোলে, চোখে পড়ে, মানুষ তার উপর ভরসা করে বসে, আর তারপরই কল্পনায় তা ভেঙে পড়ে। ইবন কাসীরের ব্যাখ্যাও ক্ষতিটাকে রাখে শেষ ধাপে: পাকার আর কাটার আগেই। ক্ষেত হারানোর এর চেয়ে কঠিন সময় আর নেই, কারণ তখন সব খরচ মেটানো হয়ে গেছে। পরের অংশে সা'দীও একই কথা বলেন: এ ক্ষতি আসে তোমরা তাতে খাটার আর অনেক খরচ করার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Standing Over the Field",
          "bn": "ক্ষেতের পাশে থমকে থাকা"
        },
        "p": [
          {
            "en": "Fa-zaltum comes next, and you would remain. Al-Baghawi and al-Qurtubi both explain the form: its root shape is zalaltum, and one of the two lams was dropped to lighten it. Al-Qurtubi adds that the common reading opens the za', while 'Abdullah read it with a kasra, fa-ziltum, a reading Harun reported from Husayn from Abu Bakr. Either way the verb describes staying in a state. At-Tabari renders it fa-aqamtum, you would stay on, and as-Sa'di as fa-sirtum, you would become, because it was made debris.",
            "bn": "এরপর আসে ফাযালতুম, অর্থাৎ তোমরা থেকে যেতে। বাগাভী আর কুরতুবী দুজনেই শব্দের গড়নটা বুঝিয়ে দেন। মূল রূপ যালালতুম, উচ্চারণ হালকা করতে দুটি লামের একটি বাদ পড়েছে। কুরতুবী আরও জানান, সাধারণ কিরাআতে যা-তে যবর, কিন্তু আবদুল্লাহ পড়েছেন যের দিয়ে, ফাযিলতুম। এ কিরাআত হারূন বর্ণনা করেছেন হুসাইন থেকে, তিনি আবূ বকর থেকে। যেভাবেই পড়া হোক, ক্রিয়াটি কোনো অবস্থায় আটকে থাকার কথা বলে। তাবারী এর অর্থ করেন ফাআকামতুম, তোমরা পড়ে থাকতে। সা'দী করেন ফাসিরতুম, ফসল খড়কুটা হয়ে যাওয়ার কারণে তোমরা হয়ে যেতে।"
          },
          {
            "en": "The grammar paints a scene. The farmers are not pictured moving on to the next season or the next plan. They stay where the loss found them, and what they do there is named by one word, tafakkahun. Al-Qurtubi notes that the word has a second dialect form, tafakkanun, and quotes al-Farra' that the nun belongs to the speech of 'Ukl; he adds from the Sihah that tafakkun means regret over what has slipped away. What, then, are they doing as they stand there? The commentators do not agree.",
            "bn": "ব্যাকরণ এখানে একটা দৃশ্য আঁকে। কৃষকদের দেখানো হয় না যে তারা পরের মৌসুম বা নতুন পরিকল্পনার দিকে এগিয়ে যাচ্ছে। ক্ষতি তাদের যেখানে ধরেছে, তারা সেখানেই থমকে আছে। আর সেখানে তারা কী করছে, তা বলা হয়েছে একটিমাত্র শব্দে: তাফাক্কাহূন। কুরতুবী জানান, শব্দটির আরেকটি আঞ্চলিক রূপ আছে, তাফাক্কানূন। ফাররার উদ্ধৃতি দিয়ে বলেন, নূন দিয়ে বলাটা উকল গোত্রের ভাষা। সিহাহ থেকে যোগ করেন, তাফাক্কুন মানে হাতছাড়া হয়ে যাওয়া জিনিসের জন্য আফসোস। তাহলে সেখানে দাঁড়িয়ে তারা আসলে কী করছে? এ প্রশ্নে তাফসীরকারেরা একমত নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder, Blame, Regret and Grief",
          "bn": "বিস্ময়, দোষারোপ, আফসোস, দুঃখ"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the interpreters differed. The first group: you would marvel at the calamity that struck your crop when it burned and perished. He gives this with chains to Ibn 'Abbas, Mujahid and Qatada, each saying only ta'ajjabun, you would marvel. At the end of his list the same sense returns from Ibn Zayd: marvel when your tilth was dealt with as it was, after which he recites 56:66 and 56:67. Al-Baghawi attributes the same sense, marvelling at what befell your crop, to 'Ata', al-Kalbi and Muqatil.",
            "bn": "তাবারী শুরুতেই জানান, ব্যাখ্যাকারেরা এখানে ভিন্নমত পোষণ করেছেন। প্রথম দলের মতে অর্থ: ফসল পুড়ে নষ্ট হয়ে যাওয়ার যে বিপদ তোমাদের উপর এল, তাতে তোমরা হতবাক হয়ে থাকতে। ইবন আব্বাস (রাঃ), মুজাহিদ আর কাতাদা পর্যন্ত সনদসহ তিনি এ মত আনেন। তাঁদের প্রত্যেকের কথা একটিই: তাআজ্জাবূন, তোমরা বিস্মিত হতে। তালিকার শেষে একই অর্থ আবার আসে ইবন যায়দ থেকে: তোমাদের ক্ষেতের যে দশা হলো, তা দেখে বিস্মিত হতে। এরপর তিনি তিলাওয়াত করেন ৫৬:৬৬ ও ৫৬:৬৭। বাগাভী একই অর্থ, অর্থাৎ ফসলের দশা দেখে বিস্ময়, আতা, কালবী আর মুকাতিলের মত বলে উল্লেখ করেন।"
          },
          {
            "en": "A second group, in at-Tabari, reads it as blame. 'Ikrimah says talawamun, you would reproach each other, which at-Tabari explains as blaming each other for neglecting obedience to your Lord until the loss of the crop reached you. A third reads it as regret. Al-Hasan says tandamun, which at-Tabari explains as regret for past disobedience that made Allah's punishment due; he also reports tandamun from Qatada by a second chain, so Qatada stands in both lists. Yaman, in al-Qurtubi and al-Baghawi, makes it regret over what you spent, citing 18:42.",
            "bn": "তাবারীর বর্ণনায় দ্বিতীয় দল একে দোষারোপ অর্থে নেন। ইকরিমা বলেন তালাওয়ামূন, তোমরা একে অন্যকে দোষ দিতে। তাবারীর ব্যাখ্যায়, রবের আনুগত্যে গাফিলতির জন্য, যার ফলে ফসল হারানোর এ বিপদ তোমাদের ধরল। তৃতীয় দল একে আফসোস অর্থে নেন। হাসান বলেন তানদামূন, আর তাবারী বোঝান: অতীতের সেই নাফরমানির জন্য আফসোস, যা আল্লাহর শাস্তিকে অবধারিত করেছে। কাতাদা থেকেও তিনি আরেক সনদে তানদামূন আনেন, তাই কাতাদার নাম দুই তালিকাতেই আছে। কুরতুবী আর বাগাভীর বর্ণনায় ইয়ামান একে বলেন খরচের জন্য আফসোস। প্রমাণ হিসেবে আনেন ১৮:৪২।"
          },
          {
            "en": "Others name grief. Ibn Kaysan says tahzanun, you would grieve, and al-Qurtubi remarks that the meanings lie close together. Al-Kisa'i, in al-Baghawi, calls it longing for what has passed. Ibn Kathir reports from Mujahid that they would be stricken and grieve over the crop they had missed, then says this returns to the first meaning, marvelling at the cause for which they were struck in their wealth, and that this is the choice of Ibn Jarir. As-Sa'di, without naming anyone, glosses it as regret and sorrow over what has befallen you.",
            "bn": "কেউ কেউ বলেন দুঃখের কথা। ইবন কায়সান বলেন তাহযানূন, তোমরা দুঃখে ভেঙে পড়তে। কুরতুবীর মন্তব্য, অর্থগুলো কাছাকাছি। বাগাভীর বর্ণনায় কিসাঈ বলেন, যা চলে গেছে তার জন্য হা-হুতাশ। ইবন কাসীর মুজাহিদ থেকে আনেন, ফসল হাতছাড়া হওয়ায় তারা আঘাত পেয়ে দুঃখ করত। তারপর বলেন, এ অর্থ গিয়ে মেলে প্রথমটার সঙ্গে: যে কারণে তাদের সম্পদে আঘাত এল, তা নিয়ে বিস্ময়। তিনি জানান, এটাই ইবন জারীরের পছন্দ। সা'দী কারও নাম না নিয়ে ব্যাখ্যা করেন: যে বিপদ এল, তার জন্য আফসোস আর মনস্তাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Facing Two Ways",
          "bn": "দুই দিকে মুখ ফেরানো শব্দ"
        },
        "p": [
          {
            "en": "The word itself pulls in two directions. Al-Kisa'i, as both Ibn Kathir and al-Baghawi report him, counts tafakkaha among the addad, words that carry a meaning and its opposite: the Arabs say tafakkahtu for I enjoyed myself, and tafakkahtu for I grieved. Al-Qurtubi gives the cheerful sense too: tafakkahtu bi-sh-shay', I took pleasure in a thing. He adds, under it is said, that tafakkuh is talk about what does not concern you, hence fukaha for jesting, while fakaha is the quality of a man who is light-hearted and fond of jokes.",
            "bn": "শব্দটা নিজেই দুই দিকে টানে। ইবন কাসীর আর বাগাভী দুজনেই কিসাঈর কথা আনেন: তাফাক্কাহা শব্দটি আদদাদ শ্রেণির, অর্থাৎ যে শব্দ একটি অর্থ আর তার বিপরীত দুটোই বহন করে। আরবরা তাফাক্কাহতু বলে আনন্দ উপভোগ বোঝাতে, আবার দুঃখ পাওয়া বোঝাতেও। কুরতুবীও আনন্দের অর্থটি দেন: তাফাক্কাহতু বিশ-শাই, কোনো জিনিস উপভোগ করলাম। 'বলা হয়' কথাটি জুড়ে তিনি আরও আনেন, তাফাক্কুহ মানে অপ্রয়োজনীয় বিষয়ে কথা বলা। সে থেকেই রসিকতাকে বলা হয় ফুকাহা। আর ফাকাহা হলো সেই মানুষের গুণ, যার মন হালকা আর যে ঠাট্টা-মশকরা ভালোবাসে।"
          },
          {
            "en": "At-Tabari builds his choice on that talkative sense. The soundest view, he says, is that fa-zaltum means you would stay on marvelling at what struck your crop, and its root is tafakkuh bi-l-hadith: when one man tells another something that amazes him and keeps him occupied. So the picture is of people making each other marvel at what has befallen them. Ibn Kathir arrives at a similar scene: you would vary your talk, saying at one moment one thing and at another something else, and the next two verses give what is said.",
            "bn": "তাবারী তাঁর পছন্দের মত দাঁড় করান কথা বলার এই অর্থের উপর। তাঁর মতে সবচেয়ে সঠিক কথা: ফাযালতুম মানে ফসলের উপর যা নামল তা নিয়ে তোমরা বিস্মিত হয়েই থাকতে। মূলে আছে তাফাক্কুহ বিল-হাদীস, অর্থাৎ একজন আরেকজনকে এমন কথা শোনায় যাতে সে অবাক হয়, তাতেই মজে থাকে। তাই দৃশ্যটা এমন: যে বিপদ এসেছে, তা নিয়ে তারা একে অন্যকে অবাক করে চলেছে। ইবন কাসীরও প্রায় একই দৃশ্যে পৌঁছান। তোমরা নানা রকম কথা বলতে, একবার এক কথা, আরেকবার আরেক কথা। আর সেসব কথা কী, তা জানায় পরের দুই আয়াত।"
          },
          {
            "en": "As-Sa'di uses the cheerful sense differently. With the crop broken, he says, your joy, your delight and your tafakkuh would vanish, so the word that once named their pleasure in the field now names what they are left with. The difference stays open. At-Tabari judges marvelling the soundest reading; as-Sa'di gives regret and sorrow; 'Ikrimah gives mutual blame. This page leaves the choice where the commentators left it. Each reading pictures people standing over a ruined field and talking, and none of them pictures the field being restored.",
            "bn": "সা'দী আনন্দের অর্থটা কাজে লাগান অন্যভাবে। তাঁর কথায়, ফসল ভেঙে পড়লে তোমাদের খুশি, আনন্দ আর তাফাক্কুহ সবই মিলিয়ে যেত। মানে, যে শব্দে একসময় ক্ষেত নিয়ে তাদের আনন্দের কথা বলা হতো, সেই শব্দেই এখন বলা হচ্ছে তাদের হাতে কী রইল। মতভেদটা খোলাই থাকে। তাবারী বিস্ময়কে সবচেয়ে সঠিক মনে করেন, সা'দী বলেন আফসোস আর মনস্তাপ, ইকরিমা বলেন পরস্পরকে দোষারোপ। তাফসীরকারেরা যেখানে প্রশ্নটা রেখে গেছেন, এ লেখাও সেখানেই রাখল। প্রতিটি অর্থেই ছবিটা এক: নষ্ট ক্ষেতের পাশে দাঁড়িয়ে মানুষ কথা বলছে, আর কোনো অর্থেই ক্ষেত আর ফিরে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruined, Punished or Unlucky",
          "bn": "সর্বনাশ, শাস্তি, নাকি কপালের দোষ"
        },
        "p": [
          {
            "en": "The words the farmers speak in 56:66 arrive without a verb of saying. At-Tabari points to the omission: the sense is you would remain marvelling, saying: inna la-mughramun. The word saying was left out because the context makes it plain. Al-Qurtubi and al-Baghawi report that Abu Bakr, from 'Asim, read a-inna with two hamzas, as a question, and al-Qurtubi adds that 'Asim had it from Zirr ibn Hubaysh; the others read it as a statement. In that reading the farmers ask aloud: are we really ruined?",
            "bn": "৫৬:৬৬ আয়াতে কৃষকদের কথাগুলো আসে 'বলা' ক্রিয়া ছাড়াই। তাবারী এই বাদ পড়াটা দেখিয়ে দেন। অর্থ হলো, তোমরা বিস্মিত হয়ে থাকতে আর বলতে: ইন্না লামুগরামূন। 'বলতে' শব্দটা বাদ দেওয়া হয়েছে, কারণ প্রসঙ্গ থেকেই তা বোঝা যায়। কুরতুবী আর বাগাভী জানান, আবূ বকর আসিম থেকে পড়েছেন আ-ইন্না, দুই হামযা দিয়ে, প্রশ্ন হিসেবে। কুরতুবী যোগ করেন, আসিম এটা পেয়েছেন যির ইবন হুবাইশ থেকে। বাকিরা পড়েছেন সংবাদ হিসেবে। প্রশ্নের কিরাআতে কৃষকেরা যেন জোরে জিজ্ঞেস করছে: আমরা কি সত্যিই সর্বনাশে পড়লাম?"
          },
          {
            "en": "Mughramun gathers several glosses. Mujahid and 'Ikrimah say mula'un bina, something has fastened on us, and al-Qurtubi ties this to gharam as harm that clings. Qatada, with Ibn 'Abbas in al-Qurtubi, says mu'adhdhabun, punished, and at-Tabari prefers this because gharam among the Arabs means punishment, citing a line of al-A'sha. Mujahid is also reported as saying thrown into harm, and Muqatil ibn Hayyan as saying destroyed. Ad-Dahhak and Ibn Kaysan take it from ghurm: the mughram is one whose wealth went without return, so we have lost the seed we sowed.",
            "bn": "মুগরামূন শব্দের কয়েকটি ব্যাখ্যা আছে। মুজাহিদ আর ইকরিমা বলেন মূলাউন বিনা, কিছু একটা আমাদের পেছনে লেগে গেছে। কুরতুবী এর সূত্র মেলান গারামের সঙ্গে, যার অর্থ লেগে থাকা অনিষ্ট। কাতাদা বলেন মুআযযাবূন, শাস্তিপ্রাপ্ত। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ)-ও তাঁর সঙ্গে আছেন। তাবারী এ মতই পছন্দ করেন, কারণ আরবদের কাছে গারাম মানে শাস্তি। প্রমাণে তিনি আশার একটি পঙক্তি আনেন। মুজাহিদ থেকে আরেক বর্ণনায় আছে, অনিষ্টের মুখে নিক্ষিপ্ত। মুকাতিল ইবন হাইয়ান বলেন, ধ্বংসপ্রাপ্ত। দাহহাক আর ইবন কায়সান শব্দটা নেন গুরম থেকে। মুগরাম সেই লোক, যার সম্পদ চলে গেছে কোনো বিনিময় ছাড়া। অর্থাৎ যে বীজ বুনেছিলাম, তা পুরোটাই গচ্চা গেল।"
          },
          {
            "en": "As-Sa'di puts it simply: we have been diminished, and a calamity has swept over us. The English rendering in debt sits nearest to the reading of ad-Dahhak and Ibn Kaysan. Then 56:67 corrects the first complaint with bal, rather: nahnu mahrumun, we are deprived. The Muyassar says deprived of provision. Ibn Kathir reports Qatada as muharafun, people with whom no wealth stays and for whom no profit comes, and Mujahid as majdudun, people with no share of fortune. He presents the two sayings as alternating: now the first, now the second.",
            "bn": "সা'দী সহজ কথায় বলেন: আমাদের ক্ষতি হয়ে গেল, এক বিপদ এসে সব ভাসিয়ে নিল। ইংরেজি অনুবাদের 'ঋণগ্রস্ত' কথাটা দাহহাক আর ইবন কায়সানের ব্যাখ্যার সবচেয়ে কাছাকাছি। এরপর ৫৬:৬৭ প্রথম অভিযোগটা শুধরে নেয় বাল দিয়ে, অর্থাৎ বরং: নাহনু মাহরূমূন, আমরা বঞ্চিত। মুয়াসসার বলে, রিজিক থেকে বঞ্চিত। ইবন কাসীর কাতাদা থেকে আনেন মুহারাফূন, যাদের হাতে সম্পদ টেকে না, লাভও আসে না। আর মুজাহিদ থেকে মাজদূদূন, ভাগ্যে যাদের কোনো হিস্যা নেই। তাঁর উপস্থাপনায় দুটি কথা পালা করে আসে: একবার প্রথমটা, আরেকবার দ্বিতীয়টা।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for What Was Spared",
          "bn": "যা রক্ষা পেল, তার শোকর"
        },
        "p": [
          {
            "en": "Al-Qurtubi says the verse alerts its hearers to two things. The first is the favour He showed them in their crops by not making them debris, so that they would thank Him. The second is a lesson about themselves: just as He makes the crop debris when He wills, so He destroys them when He wills, that they might take heed and hold back. The verse, then, is about the field and about the farmer at once. Ibn Kathir's paraphrase points the same way: the harvest that stood was kept for you as a mercy.",
            "bn": "কুরতুবী বলেন, আয়াতটি শ্রোতাদের দুটি বিষয়ে সজাগ করে। প্রথমটি সেই নিয়ামত, যা তিনি তাদের ফসলে দিয়েছেন, ফসলকে খড়কুটা না বানিয়ে, যাতে তারা তাঁর শোকর করে। দ্বিতীয়টি তাদের নিজেদের ব্যাপারে শিক্ষা। তিনি যেমন চাইলে ফসলকে খড়কুটা বানান, তেমনি চাইলে তাদেরও ধ্বংস করেন, যাতে তারা উপদেশ নেয় আর বিরত থাকে। তাই আয়াতটি একসঙ্গে ক্ষেতের কথা, কৃষকের কথাও। ইবন কাসীরের ব্যাখ্যাও একই দিকে ইশারা করে: যে ফসল দাঁড়িয়ে আছে, তা তোমাদের জন্য রহমত হিসেবে টিকিয়ে রাখা হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an, on the group, describes the farmer's part as real but limited: he ploughs, enriches and softens the soil so that a shoot will not be held back by hard ground, and tends it once it sprouts. He is not, it says, the cause of the shoot pushing out of the seed, and a man absorbed in such secondary causes can lose sight of his Creator. None of the commentaries consulted attaches a hadith to this verse itself, so none is cited here, and none is borrowed from neighbouring verses.",
            "bn": "মাআরিফুল কুরআন আয়াতগুচ্ছের আলোচনায় কৃষকের ভূমিকাকে সত্য বলে, তবে সীমিত। সে জমি চষে, সার দেয়, মাটি নরম করে, যাতে শক্ত মাটিতে চারা আটকে না যায়। অঙ্কুর বের হলে তার যত্ন নেয়। কিন্তু বীজ ফুঁড়ে চারা বের করে আনার কারণ সে নয়। আর এসব বাহ্যিক উপায়ে যে মানুষ ডুবে থাকে, সে নিজের সৃষ্টিকর্তাকেই ভুলে যেতে পারে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি। তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি, পাশের আয়াত থেকেও ধার করে আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Harvest Fails",
          "bn": "ফসল যখন মার খায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks in a condition, if We willed, and it names no field, no season and no people. Some early readers, al-Hasan and 'Ikrimah among them, picture the farmers regretting or blaming each other for sins, but that is their reading of a hypothetical. The verse licenses no one to point at a farmer whose crop has failed, or a region struck by drought, and call it a punishment. That judgement is not handed to any reader. What the verse hands the reader is a question about his own field.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কথা বলে শর্তের ভাষায়, আমি চাইলে, আর এতে কোনো ক্ষেত, কোনো মৌসুম বা কোনো জনগোষ্ঠীর নাম নেই। হাসান আর ইকরিমার মতো কয়েকজন প্রাচীন ব্যাখ্যাকার কৃষকদের ছবি আঁকেন গুনাহের জন্য আফসোস বা পরস্পরকে দোষারোপ করা মানুষ হিসেবে। কিন্তু সেটা একটা কাল্পনিক অবস্থার ব্যাখ্যা। যার ফসল নষ্ট হয়েছে, বা যে এলাকায় খরা নেমেছে, তার দিকে আঙুল তুলে একে শাস্তি বলার অনুমতি এ আয়াত কাউকে দেয় না। এ রায় কোনো পাঠকের হাতে দেওয়া হয়নি। পাঠকের হাতে আয়াত দেয় তার নিজের ক্ষেত নিয়ে একটা প্রশ্ন।"
          },
          {
            "en": "Read that way, the verse is about dependence. The ploughing, the seed, the expense and the waiting are yours; the growing and the keeping never were. Every meal is a harvest that was allowed to stand. Notice too what the farmers in 56:66 and 56:67 talk about: ruin, punishment, bad luck, deprivation. Their words circle their own loss and never reach Him who made the field grow. When something you built is spoiled, the verse leaves you free to choose other first words, and to turn back to the Giver.",
            "bn": "এভাবে পড়লে আয়াতটির কথা নির্ভরতা নিয়ে। জমি চষা, বীজ, খরচ, অপেক্ষা, এসব আপনার। কিন্তু গজিয়ে তোলা আর টিকিয়ে রাখা কখনো আপনার হাতে ছিল না। প্রতিটি খাবার এমন এক ফসল, যাকে দাঁড়িয়ে থাকতে দেওয়া হয়েছে। ৫৬:৬৬ ও ৫৬:৬৭ আয়াতে কৃষকেরা কী নিয়ে কথা বলে, সেটাও খেয়াল করুন: সর্বনাশ, শাস্তি, কপালের দোষ, বঞ্চনা। তাদের কথা নিজেদের ক্ষতির চারপাশেই ঘোরে, ক্ষেত যিনি গজিয়েছেন, তাঁর কাছে পৌঁছায় না। নিজের গড়া কিছু নষ্ট হলে আপনার সামনে পথ খোলা: মুখের প্রথম কথাগুলো অন্য রকম হতে পারে, আর ফিরে যাওয়া যায় দাতার কাছে।"
          }
        ]
      }
    ]
  },
  "56:69": {
    "sections": [
      {
        "h": {
          "en": "Third in a Line of Signs",
          "bn": "নিদর্শনের সারিতে তৃতীয়"
        },
        "p": [
          {
            "en": "This verse finishes a question that the verse before it begins. 56:68 opens afa-ra'aytumu al-ma'a alladhi tashrabun: have you considered the water that you drink? 56:69 presses it: a-antum anzaltumuhu min al-muzni am nahnu al-munzilun, is it you who brought it down from the rain-clouds, or are We the ones who send it down? The pronoun at the end of anzaltumuhu, it, points back to that water. The two verses work as a single question in two steps: first look at the water, then ask where it came from.",
            "bn": "আগের আয়াতে যে প্রশ্নের শুরু, এ আয়াতে তার শেষ। ৫৬:৬৮ শুরু হয় আফারাআইতুমুল মা-আল্লাযী তাশরাবূন দিয়ে: যে পানি তোমরা পান কর, তা কি ভেবে দেখেছ? ৫৬:৬৯ প্রশ্নটা আরও চেপে ধরে: আ-আনতুম আনযালতুমূহু মিনাল মুযনি আম নাহনুল মুনযিলূন। মেঘ থেকে তা কি তোমরা নামিয়েছ, নাকি আমিই বর্ষণকারী? আনযালতুমূহু শব্দের শেষের 'হু' মানে 'তা', আর তা ফিরে যায় ওই পানির দিকেই। দুই আয়াত মিলে আসলে একটাই প্রশ্ন, দুই ধাপে। আগে পানির দিকে তাকানো, তারপর প্রশ্ন, এটা এল কোথা থেকে?"
          },
          {
            "en": "The same shape appears four times in this stretch of the surah. 56:58 and 56:59 ask about the drop a man emits, 56:63 and 56:64 about what you sow, 56:68 and 56:69 about the water, and 56:71 and 56:72 about the fire you kindle. Each pair opens with afa-ra'aytum, have you considered, and then sets a-antum, is it you, against am nahnu, or is it We. Ma'arif al-Qur'an, on the group from 56:63 to 56:72, explains the order: next to food, water is the most important thing on which human life depends.",
            "bn": "সূরার এ অংশে একই ছাঁচ এসেছে চারটি জোড়ায়। ৫৬:৫৮ ও ৫৬:৫৯ প্রশ্ন তোলে মানুষের নিক্ষিপ্ত বীর্যবিন্দু নিয়ে, ৫৬:৬৩ ও ৫৬:৬৪ যা তোমরা বপন কর তা নিয়ে, ৫৬:৬৮ ও ৫৬:৬৯ পানি নিয়ে, আর ৫৬:৭১ ও ৫৬:৭২ যে আগুন তোমরা জ্বালাও তা নিয়ে। প্রতিটি জোড়া শুরু হয় আফারাআইতুম দিয়ে, অর্থাৎ ভেবে দেখেছ কি? তারপর মুখোমুখি দাঁড় করায় আ-আনতুম আর আম নাহনু, তোমরা, নাকি আমি। ৫৬:৬৩ থেকে ৫৬:৭২ পর্যন্ত পুরো অংশের আলোচনায় মাআরিফুল কুরআন এই ক্রমের কারণ বলে দেয়: খাদ্যের পরে মানুষের জীবন সবচেয়ে বেশি নির্ভর করে পানির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Answers Itself",
          "bn": "যে প্রশ্নে উত্তর লুকানো"
        },
        "p": [
          {
            "en": "Ibn Kathir, in his Arabic tafsir, glosses the second half of the verse in a short line: yaqulu bal nahnu al-munzilun, He is saying: rather, We are the ones who send it down. The question carries its own answer. The abridged English of Ibn Kathir, on the same group of verses, turns it into a plain statement: Allah is stating that indeed He is the One Who causes the rain to fall. Neither version leaves the first option open; it is raised only so that the listener can set it aside.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে আয়াতের দ্বিতীয় অংশ ব্যাখ্যা করেন ছোট্ট এক বাক্যে: ইয়াকূলু বাল নাহনুল মুনযিলূন। অর্থাৎ তিনি বলছেন, বরং আমিই তা বর্ষণ করি। প্রশ্নের ভেতরেই উত্তর বসানো। একই আয়াতগুচ্ছে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটাকে সরাসরি ঘোষণায় রূপ দেয়: আল্লাহ জানিয়ে দিচ্ছেন, বৃষ্টি নামান একমাত্র তিনিই। কোনো সংস্করণেই প্রথম বিকল্পটা খোলা থাকে না। সেটা তোলা হয়েছে শুধু এজন্য, যাতে শ্রোতা নিজেই তা বাতিল করে দেয়।"
          },
          {
            "en": "Al-Muyassar, which treats 56:68 and 56:69 together, fills in what each step implies. Have you considered the water that you drink in order to live by it? Did you send it down from the clouds to its resting place in the earth, or are We the ones who sent it down as a mercy to you? Two additions stand out. The water is drunk to stay alive, and its sending is called rahma, mercy. Its journey also has an end point, qarar al-ard, the place in the ground where it settles.",
            "bn": "মুয়াসসার ৫৬:৬৮ ও ৫৬:৬৯ একসঙ্গে ব্যাখ্যা করে, আর প্রতিটি ধাপের ভেতরের কথা খুলে দেয়। যে পানি তোমরা বেঁচে থাকার জন্য পান কর, তা কি ভেবে দেখেছ? মেঘ থেকে মাটির বুকে তার ঠিকানা পর্যন্ত তা কি তোমরা নামিয়েছ, নাকি আমিই তোমাদের প্রতি রহমত হিসেবে তা নামিয়েছি? এখানে দুটি কথা যোগ হয়েছে। পানি পান করা হয় প্রাণ বাঁচাতে, আর তা পাঠানোকে বলা হয়েছে রহমত। পানির যাত্রারও একটা শেষ বিন্দু আছে: কারারুল আরদ, মাটির সেই জায়গা যেখানে তা গিয়ে থিতু হয়।"
          },
          {
            "en": "The wording also sets a verb against a noun. The first option, anzaltumuhu, credits the listeners with a past act; the reply, al-munzilun, names those who send down, the same shape as al-khaliqun in 56:59, az-zari'un in 56:64 and al-munshi'un in 56:72. None of the commentators consulted for this verse remarks on the shift, so it is offered only as what the wording shows: the question asks about a deed, and the answer replies with a description of the Doer, as though the sending were what He is known by.",
            "bn": "শব্দচয়নেও একটা বৈপরীত্য আছে: একদিকে ক্রিয়া, অন্যদিকে বিশেষ্য। প্রথম বিকল্প আনযালতুমূহু শ্রোতাদের নামে অতীতের একটা কাজ চাপায়। আর উত্তর আল-মুনযিলূন নাম দেয় তাঁদের, যাঁরা বর্ষণ করেন। ৫৬:৫৯-এর আল-খালিকূন, ৫৬:৬৪-এর আয-যারিঊন আর ৫৬:৭২-এর আল-মুনশিঊন একই গড়নের। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই পরিবর্তন নিয়ে কিছু বলেনি। তাই কথাটা রাখা হলো শুধু শব্দের চেহারা থেকে যা দেখা যায় সেটুকু হিসেবে। প্রশ্নটা জানতে চায় একটা কাজের কথা, আর উত্তর দেয় কর্তার পরিচয়, যেন বর্ষণ করাই তাঁর পরিচয়ের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Muzn Covers",
          "bn": "মুযন শব্দের পরিধি"
        },
        "p": [
          {
            "en": "Every commentator consulted for this verse gives al-muzn the same core gloss: al-sahab, the clouds. Ibn Kathir reports it from Ibn Abbas (RA), Mujahid and others. At-Tabari gives it with chains from Qatada, who says min al-muzn means from the clouds, and from Ibn Zayd, who says al-muzn is the name of the clouds. Al-Baghawi says the clouds and adds that the singular is muzna; al-Qurtubi gives the same singular and calls the gloss the view of Ibn Abbas, Mujahid and others.",
            "bn": "এ আয়াতের যত তাফসীর দেখা হয়েছে, সবগুলোতেই আল-মুযনের মূল অর্থ একই: আস-সাহাব, অর্থাৎ মেঘ। ইবন কাসীর এ অর্থ বর্ণনা করেন ইবন আব্বাস (রাঃ), মুজাহিদ ও আরও অনেকের সূত্রে। তাবারী সনদসহ আনেন কাতাদার কথা: মিনাল মুযন মানে মেঘ থেকে। আর ইবন যায়দের কথা: আল-মুযন হলো মেঘেরই নাম। বাগাভীও বলেন মেঘ, সঙ্গে জানান এর একবচন মুযনা। কুরতুবীও একই একবচন দেন, আর এই অর্থকে বলেন ইবন আব্বাস, মুজাহিদ ও অন্যদের মত।"
          },
          {
            "en": "Two further reports widen the word. At-Tabari carries a report from Ibn Abbas (RA), through the chain that begins with Muhammad ibn Sa'd, that al-muzn is the sky and the clouds, al-sama' wa al-sahab. Al-Qurtubi records the same pair from Ibn Abbas and from ath-Thawri, after giving the plain gloss first. So Ibn Abbas is reported with both glosses. The sources set them side by side without ranking them, and they are kept that way here: clouds alone in some reports, sky and clouds in others.",
            "bn": "আরও দুটি বর্ণনা শব্দটার পরিধি বাড়িয়ে দেয়। তাবারী মুহাম্মাদ ইবন সা'দ থেকে শুরু হওয়া সনদে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: আল-মুযন মানে আকাশ ও মেঘ, আস-সামা ওয়াস সাহাব। কুরতুবী সাধারণ অর্থটা আগে বলে নিয়ে তারপর ইবন আব্বাস ও সাওরী থেকে এই জোড়া অর্থই উল্লেখ করেন। ফলে ইবন আব্বাসের নামে দুই অর্থই বর্ণিত আছে। উৎসগুলো দুটিকে পাশাপাশি রেখেছে, কোনোটিকে অগ্রাধিকার দেয়নি। এখানেও তা-ই রাখা হলো: কিছু বর্ণনায় শুধু মেঘ, কিছুতে আকাশ ও মেঘ।"
          },
          {
            "en": "Al-Qurtubi then quotes the lexicon as-Sihah, where Abu Zayd says al-muzna is the white cloud, al-sahaba al-bayda', with the plural muzn, and that al-muzna is also a fall of rain, al-matra. As-Sa'di defines al-muzn as the clouds and the rain together, al-sahab wa al-matar. The range therefore runs from the cloud, to a white cloud, to the sky with its clouds, to the rain itself. None of these sources goes on to describe how the rain forms. Their interest, like the verse's, is in who sends it.",
            "bn": "এরপর কুরতুবী আস-সিহাহ অভিধান থেকে উদ্ধৃত করেন আবু যায়দের কথা: আল-মুযনা মানে সাদা মেঘ, আস-সাহাবাতুল বাইদা, বহুবচনে মুযন। আবার আল-মুযনা মানে এক পশলা বৃষ্টিও, আল-মাতরা। সা'দী আল-মুযনের সংজ্ঞা দেন মেঘ ও বৃষ্টি দুটো মিলিয়ে, আস-সাহাব ওয়াল মাতার। অর্থের পরিসর তাই মেঘ থেকে সাদা মেঘ, সেখান থেকে মেঘসহ আকাশ, আর শেষে খোদ বৃষ্টি পর্যন্ত। বৃষ্টি কীভাবে তৈরি হয়, এসব উৎসের কোনোটিই সে বর্ণনায় যায়নি। আয়াতের মতো তাদেরও আগ্রহ একটাই: বৃষ্টি পাঠান কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain-Cloud Water in Verse",
          "bn": "কবিতার পঙ্‌ক্তিতে মেঘের পানি"
        },
        "p": [
          {
            "en": "Al-Qurtubi supports the gloss with a line of Arabic poetry: fa-nahnu ka-ma'i al-muzni ma fi nisabina kahamun wa la fina yu'addu bakhilu. Rendered closely, it says: we are like the water of the muzn; in our stock there is none dull, and none among us is counted a miser. The poet sets rain-cloud water beside two boasts, that his people have no dullness in them and no meanness. For al-Qurtubi the line does lexical work: it shows that the Arabs used muzn for the clouds that give such water.",
            "bn": "এই অর্থের পক্ষে কুরতুবী একটি আরবি কবিতার পঙ্‌ক্তি আনেন: ফানাহনু কামা-ইল মুযনি মা ফী নিসাবিনা কাহামুন ওয়ালা ফীনা ইউআদ্দু বাখীলু। কাছাকাছি অনুবাদে: আমরা মুযনের পানির মতো। আমাদের বংশে কোনো ভোঁতা লোক নেই, আর আমাদের মধ্যে কাউকে কৃপণ বলে গণ্য করা হয় না। কবি মেঘের পানির পাশে দুটি গর্ব বসিয়েছেন: তাঁর লোকদের মধ্যে জড়তা নেই, কৃপণতাও নেই। কুরতুবীর কাছে পঙ্‌ক্তিটির কাজ শব্দের অর্থ প্রমাণ করা। আরবরা যে এমন পানি দেওয়া মেঘকেই মুযন বলত, পঙ্‌ক্তিটি তা দেখিয়ে দেয়।"
          },
          {
            "en": "A second line, quoted for the sense a fall of rain, begins a-lam tara anna Allaha anzala muzna: have you not seen that Allah sent down a muzna? Here too al-Qurtubi's purpose is to show the word in use. Yet the poet's own sentence already gives the sending to Allah, with anzala, the verb the verse itself uses in anzaltumuhu and al-munzilun. The question the Qur'an puts to its listeners is answered, in the very evidence for its vocabulary, the way the verse expects it to be answered.",
            "bn": "'এক পশলা বৃষ্টি' অর্থের প্রমাণে কুরতুবী আরেকটি পঙ্‌ক্তি আনেন। তার শুরু: আলাম তারা আন্নাল্লাহা আনযালা মুযনা, তুমি কি দেখোনি, আল্লাহ এক পশলা মুযনা নামিয়েছেন? এখানেও কুরতুবীর উদ্দেশ্য শব্দটার ব্যবহার দেখানো। তবু খেয়াল করার মতো বিষয়, কবি নিজেই বৃষ্টি নামানোর কাজটা আল্লাহর বলে ধরেছেন। ক্রিয়াটাও সেই আনযালা, যা আয়াতে এসেছে আনযালতুমূহু আর আল-মুনযিলূন শব্দে। কুরআন শ্রোতাকে যে প্রশ্ন করে, তার উত্তর মিলে যায় খোদ শব্দার্থের প্রমাণের ভেতরেই। আর উত্তরটা ঠিক তেমনই, যেমনটা আয়াত আশা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Cloud to River",
          "bn": "মেঘ থেকে নদীতে"
        },
        "p": [
          {
            "en": "As-Sa'di follows the water after it falls. Allah sends it down, he writes, and from it come the rivers running on the face of the earth and within it, al-anhar al-jariya 'ala wajh al-ard wa fi batniha, and the gushing pools, al-ghudran al-mutadaffiqa. The drink named in 56:68 is therefore not only rain caught as it falls. The commentator traces the river on the surface, the water hidden beneath the ground and the brimming pool back to the same sending from the muzn.",
            "bn": "পানি পড়ার পরে কোথায় যায়, সা'দী সেটাও অনুসরণ করেন। তিনি লেখেন, আল্লাহ তা নামিয়ে দেন, আর তা থেকেই হয় নদীগুলো, যা বয়ে চলে মাটির উপর দিয়ে আর মাটির ভেতরেও: আল-আনহারুল জারিয়া আলা ওয়াজহিল আরদি ওয়া ফী বাতনিহা। তা থেকেই হয় উপচে পড়া জলাশয়, আল-গুদরানুল মুতাদাফফিকা। কাজেই ৫৬:৬৮-এ যে পানীয়ের কথা, তা শুধু আকাশ থেকে পড়ার মুহূর্তে ধরা বৃষ্টি নয়। উপরের নদী, মাটির নিচে লুকানো পানি আর ভরা জলাশয়, সবকিছুর উৎস তিনি খুঁজে পান মুযন থেকে সেই একই বর্ষণে।"
          },
          {
            "en": "He then names a further favour: Allah made the water 'adhb furat, sweet and fresh, so that souls find it easy to swallow, tusighuhu al-nufus. Al-Muyassar's resting place in the earth sits beside this. Together the two describe a single course: down from the cloud, into the ground and the rivers, and back up into a glass that a person can drink without effort. The listener plays a part only at the last stage, in drawing and drinking, and the verse asks him to see everything before it.",
            "bn": "এরপর তিনি আরেকটি অনুগ্রহের কথা বলেন: আল্লাহ পানিকে করেছেন আযবুন ফুরাত, মিঠা ও সুপেয়, যাতে প্রাণ তা সহজে গিলতে পারে, তুসীগুহুন নুফূস। মুয়াসসারের 'মাটির বুকে ঠিকানা' কথাটা এর পাশেই বসে। দুটি ব্যাখ্যা মিলে একটাই পথের ছবি আঁকে। মেঘ থেকে নিচে নামা, মাটি আর নদীতে ঢোকা, তারপর আবার উঠে এসে এমন এক গ্লাসে পৌঁছানো, যা মানুষ অনায়াসে পান করতে পারে। শ্রোতার ভূমিকা কেবল শেষ ধাপে, পানি তোলা আর পান করায়। আয়াত চায় তার আগের সবটুকু সে দেখুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Once You Know, Then What",
          "bn": "জানার পরে কী করবেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws the consequence at the close of the verse. On am nahnu al-munzilun he writes: once you know that I sent it down, why do you not thank Me by devoting your worship sincerely to Me? And why do you deny My power to bring you back, al-i'ada? The question about water is made to carry two further questions. The first concerns gratitude, which the next verse names outright. The second concerns the raising of the dead, which runs through this whole stretch of the surah.",
            "bn": "আয়াতের শেষে কুরতুবী এর পরিণতির কথা টানেন। আম নাহনুল মুনযিলূন প্রসঙ্গে তিনি লেখেন: যখন জানলে যে আমিই তা নামিয়েছি, তখন কেন খাঁটিভাবে আমার ইবাদত করে আমার শোকর আদায় কর না? আর আবার ফিরিয়ে আনার ব্যাপারে আমার ক্ষমতা, আল-ই'আদা, কেন অস্বীকার কর? পানির প্রশ্নটা এভাবে আরও দুটি প্রশ্ন বহন করে। প্রথমটি শোকর নিয়ে, যার কথা পরের আয়াত সরাসরি বলে দেয়। দ্বিতীয়টি মৃতদের পুনরুত্থান নিয়ে, যা সূরার এই পুরো অংশ জুড়ে চলছে।"
          },
          {
            "en": "The second question ties the verse to the start of the passage. 56:57 says nahnu khalaqnakum fa-lawla tusaddiqun: We created you, so why do you not affirm the truth? 56:62 then reminds the listeners that they have known the first creation, and asks whether they will not take heed. Al-Qurtubi's reading places the water inside that same case. The listener already concedes that he does not send rain; al-Qurtubi's question asks him to let that admission lead on to the next, about the power to bring him back.",
            "bn": "দ্বিতীয় প্রশ্নটা আয়াতকে এই অংশের শুরুর সঙ্গে বেঁধে দেয়। ৫৬:৫৭ বলে: নাহনু খালাকনাকুম ফালাওলা তুসাদ্দিকূন, আমিই তোমাদের সৃষ্টি করেছি, তবে কেন তোমরা সত্য বলে মানছ না? এরপর ৫৬:৬২ মনে করিয়ে দেয়, প্রথম সৃষ্টির কথা তো তোমরা জেনেছ, তবু কি উপদেশ নেবে না? কুরতুবীর ব্যাখ্যা পানিকেও সেই যুক্তির ভেতরে বসিয়ে দেয়। শ্রোতা তো আগেই মেনে নেয় যে বৃষ্টি সে নামায় না। কুরতুবীর প্রশ্ন চায়, এই স্বীকারোক্তি তাকে পরের স্বীকারোক্তিতে নিয়ে যাক: তাকে আবার ফিরিয়ে আনার ক্ষমতাও তাঁরই।"
          },
          {
            "en": "Ma'arif al-Qur'an, introducing the whole group, frames the problem as unawareness. Man, it says, was lost in the secondary or extrinsic causes and lost sight of his real Creator and Master, the primary cause. No reader of the verse supposes that he himself fills the clouds. The danger is quieter: the familiarity of the glass hides its Sender. The question repairs that by naming both options aloud, so that the listener has to give the answer himself, and an answer spoken by the listener is harder to forget.",
            "bn": "পুরো আয়াতগুচ্ছের ভূমিকায় মাআরিফুল কুরআন সমস্যাটাকে দেখে উদাসীনতা হিসেবে। তার ভাষায়, মানুষ গৌণ ও বাহ্যিক কারণের মধ্যে হারিয়ে গিয়েছিল, আর ভুলে গিয়েছিল তার আসল স্রষ্টা ও মালিককে, যিনি মূল কারণ। আয়াতের কোনো পাঠকই ভাবে না যে মেঘ সে নিজে ভরে তোলে। বিপদটা আরও নিঃশব্দ। গ্লাসটা এত চেনা যে তার প্রেরণকারী আড়ালে পড়ে যান। প্রশ্নটা দুটি বিকল্পই জোরে উচ্চারণ করে এই আড়াল সরিয়ে দেয়। শ্রোতাকে উত্তরটা নিজের মুখে দিতে হয়, আর নিজের মুখের উত্তর ভোলা কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fresh Water and the Next Verse",
          "bn": "মিঠা পানি ও পরের আয়াত"
        },
        "p": [
          {
            "en": "The verse after this, 56:70, completes the sign: law nasha'u ja'alnahu ujajan fa-lawla tashkurun, if We willed, We could make it bitter, so why are you not grateful? The abridged English Ibn Kathir explains ujaj as salty, sour, undrinkable and unfit for growing plants, and paraphrases the closing question: why do you not appreciate the favour Allah does for you by sending down the rain fresh, ready to consume? The verse studied here settles who sends the water; the next asks what that knowledge should produce.",
            "bn": "এর পরের আয়াত, ৫৬:৭০, নিদর্শনটা সম্পূর্ণ করে: লাও নাশাউ জা'আলনাহু উজাজান ফালাওলা তাশকুরূন। আমি চাইলে তা তেতো করে দিতে পারতাম, তবে কেন তোমরা শোকর কর না? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ উজাজের ব্যাখ্যা দেয়: লোনা, টক, পানের অযোগ্য, ফসল ফলানোরও অনুপযোগী। শেষের প্রশ্নটাকে সে এভাবে বলে: আল্লাহ যে তোমাদের জন্য মিঠা, পানের উপযোগী বৃষ্টি নামিয়ে অনুগ্রহ করেন, তার কদর কেন কর না? এ আয়াত মীমাংসা করে পানি পাঠান কে। পরের আয়াত জানতে চায়, এই জানার ফল কী হওয়া উচিত।"
          },
          {
            "en": "Ibn Kathir supports the point with 16:10 and 16:11: it is He who sends down water from the sky; from it you drink, and from it grows the vegetation on which you pasture your cattle; with it He causes to grow for you crops, olives, date palms, grapes and every kind of fruit. Commenting later on 56:74, he names the contrast the passage holds: He created the fresh, tasty water, and had He willed, He would have created it salty like seawater.",
            "bn": "ইবন কাসীর কথাটার সমর্থনে আনেন ১৬:১০ ও ১৬:১১: তিনিই আকাশ থেকে পানি নামান। তা থেকে তোমরা পান কর, আর তা থেকেই জন্মায় গাছপালা, যেখানে তোমরা পশু চরাও। তা দিয়েই তিনি তোমাদের জন্য উৎপন্ন করেন ফসল, জয়তুন, খেজুর, আঙুর আর সব রকমের ফল। পরে ৫৬:৭৪-এর আলোচনায় তিনি এই অংশের ভেতরের বৈপরীত্যটা নাম ধরে বলেন: তিনি সৃষ্টি করেছেন মিঠা, সুস্বাদু পানি, আর চাইলে তা সমুদ্রের পানির মতো লোনা করে সৃষ্টি করতে পারতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Drinking With the Question",
          "bn": "প্রশ্নটা সঙ্গে নিয়ে পান করা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. Ibn Kathir's abridged commentary on the group carries narrations on the sowing and on the fire, but none on the water, so no narration is cited here, and none is borrowed from elsewhere to fill the space. The verse stands on its own question, and the commentators answer it with the meaning of a word, a line of poetry and the course the water takes after it falls.",
            "bn": "এ আয়াতের যত তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। আয়াতগুচ্ছের উপর ইবন কাসীরের সংক্ষিপ্ত ভাষ্যে বীজ বপন আর আগুন নিয়ে বর্ণনা আছে, কিন্তু পানি নিয়ে নেই। তাই এখানে কোনো বর্ণনা উদ্ধৃত হয়নি, আর ফাঁক ভরাতে অন্য জায়গা থেকে ধার করেও আনা হয়নি। আয়াতটি দাঁড়িয়ে আছে নিজের প্রশ্নের উপর। তাফসীরকারেরা তার উত্তর দেন একটি শব্দের অর্থ দিয়ে, কবিতার একটি পঙ্‌ক্তি দিয়ে, আর পড়ার পরে পানি কোন পথে যায় তার বিবরণ দিয়ে।"
          },
          {
            "en": "The question is put to whoever drinks, and that includes every reader in every age. Water drawn from a tap, a well or a bottle has passed through hands and pipes, and it is easy to let the credit stop there. The verse does not deny the pipes. It asks where the water was before them, and it allows only the answer it has already given: from the muzn, sent down by Allah. Each drink then becomes a small occasion for the thanks al-Qurtubi asks for.",
            "bn": "প্রশ্নটা করা হয়েছে যে পান করে তাকেই, আর তাতে সব যুগের প্রত্যেক পাঠক পড়ে যান। কল, কুয়া বা বোতল থেকে যে পানি আসে, তা অনেক হাত আর পাইপ পেরিয়ে আসে। কৃতিত্বটা সেখানেই থামিয়ে দেওয়া সহজ। আয়াত পাইপগুলোকে অস্বীকার করে না। সে জানতে চায়, এগুলোর আগে পানি কোথায় ছিল। আর উত্তর হিসেবে সে মানে শুধু সেটাই, যা সে আগেই দিয়ে রেখেছে: মুযন থেকে, আল্লাহর নামানো। তখন প্রতিটি চুমুক হয়ে ওঠে সেই শোকরের ছোট্ট উপলক্ষ, যা কুরতুবী চেয়েছেন।"
          },
          {
            "en": "There is a simple way to keep the question alive. Before drinking, recall that you did not make this water and could not have made it. After drinking, say al-hamdu lillah and mean it as your reply to am nahnu al-munzilun. Al-Qurtubi joins that thanks to sincere worship, so the gratitude is meant to reach beyond the tongue. It is a recognition, repeated many times a day, that the Sender of the rain is owed the whole of your worship, and not only your praise.",
            "bn": "প্রশ্নটা জাগিয়ে রাখার সহজ একটা উপায় আছে। পান করার আগে মনে করুন, এই পানি আপনি বানাননি, বানাতে পারতেনও না। পান করার পরে আলহামদু লিল্লাহ বলুন, আর মনে রাখুন এটাই আম নাহনুল মুনযিলূন প্রশ্নের জবাবে আপনার উত্তর। কুরতুবী এই শোকরকে খাঁটি ইবাদতের সঙ্গে জুড়ে দিয়েছেন। তাই কৃতজ্ঞতা শুধু মুখের কথায় থেমে থাকার জিনিস নয়। দিনে বহুবার ফিরে আসা এক স্বীকৃতি এটা: যিনি বৃষ্টি পাঠান, শুধু প্রশংসা নয়, আপনার পুরো ইবাদতই তাঁর পাওনা।"
          }
        ]
      }
    ]
  },
  "56:71": {
    "sections": [
      {
        "h": {
          "en": "A Fourth Question Opens",
          "bn": "চতুর্থ প্রশ্নের সূচনা"
        },
        "p": [
          {
            "en": "Afa-ra'aytumu n-nara llati turun: have you seen the fire that you kindle? In Arabic the verse is four words long, and it opens the last of four questions in this stretch of al-Waqi'ah. The same opening has already asked about the drop that is emitted in 56:58, what is sown in 56:63 and the water that is drunk in 56:68. Each time one verse names a familiar thing and the next asks who truly brings it about. Here the familiar thing is fire.",
            "bn": "আফারাআইতুমুন নারাল্লাতী তূরূন: যে আগুন তোমরা জ্বালাও, তা কি ভেবে দেখেছ? আরবিতে আয়াতটি মাত্র চার শব্দের। সূরা ওয়াকিয়ার এই অংশে পরপর চারটি প্রশ্ন এসেছে, এটি তার শেষটির সূচনা। একই শুরু দিয়ে আগে জিজ্ঞেস করা হয়েছে ৫৬:৫৮ আয়াতে নিক্ষিপ্ত বীর্যের কথা, ৫৬:৬৩ আয়াতে বোনা ফসলের কথা, আর ৫৬:৬৮ আয়াতে পান করা পানির কথা। প্রতিবার এক আয়াত চেনা একটা জিনিসের নাম নেয়, পরের আয়াত জানতে চায় আসলে কে তা ঘটায়। এখানে সেই চেনা জিনিসটি আগুন।"
          },
          {
            "en": "Ma'arif al-Qur'an, writing on the group from 56:63 to 56:72, reads the last three questions as a series of needs. Food comes first. Water follows, and next to food, it says, water is the most important thing on which human life depends. Then comes fire, which plays a most important part in the life of man. In each case, Ma'arif says, the Qur'an poses a question whose answer is obvious: Allah. Our verse, with 56:72, is the third question of that series.",
            "bn": "মাআরিফুল কুরআন ৫৬:৬৩ থেকে ৫৬:৭২ পর্যন্ত আয়াতগুলো একসঙ্গে আলোচনা করেছে। শেষ তিনটি প্রশ্নকে সে দেখে মানুষের প্রয়োজনের একটি ধারা হিসেবে। প্রথমে খাদ্য। তারপর পানি, যার সম্পর্কে সে বলে, খাদ্যের পরে মানুষের জীবন সবচেয়ে বেশি নির্ভর করে পানির ওপর। তারপর আগুন, মানুষের জীবনে যার ভূমিকা অত্যন্ত গুরুত্বপূর্ণ। মাআরিফের ভাষায়, প্রতিবার কুরআন এমন প্রশ্ন রাখে যার জবাব সুস্পষ্ট: আল্লাহ। আমাদের আয়াতটি ৫৬:৭২ আয়াতের সঙ্গে মিলে সেই ধারার তৃতীয় প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Tell Me About the Fire",
          "bn": "আগুন নিয়ে একটি জিজ্ঞাসা"
        },
        "p": [
          {
            "en": "The opening word does more than ask about sight. Al-Qurtubi glosses it as akhbiruni, tell me: inform Me about the fire that you bring into view. The abridged English Ibn Kathir renders it as do you not see, and the usual translation has have you seen. All three treat the question as an invitation to report what the listener already knows. Nobody is asked whether fire exists. They are asked to look at something they handle every day and to say what they find when they look carefully.",
            "bn": "প্রথম শব্দটি শুধু চোখে দেখার কথা জিজ্ঞেস করে না। কুরতুবী এর ব্যাখ্যা দেন আখবিরূনী দিয়ে, অর্থাৎ আমাকে বলো: যে আগুন তোমরা প্রকাশ করে আনো, তার খবর আমাকে দাও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ লেখে, তোমরা কি দেখো না? প্রচলিত অনুবাদ বলে, তোমরা কি দেখেছ? তিনটিতেই প্রশ্নটা এক আমন্ত্রণ: শ্রোতা যা আগে থেকেই জানে, সেটা মুখে বলুক। আগুন আছে কি না, সে প্রশ্ন কেউ করছে না। বলা হচ্ছে, রোজ যা হাতে নাড়াচাড়া করো, তার দিকে মন দিয়ে তাকাও, তারপর বলো কী দেখলে।"
          },
          {
            "en": "At-Tabari names the addressees in his paraphrase: have you seen, O people, the fire that you draw out of your fire-sticks? His ayyuha n-nas, O people, keeps the question open to everyone who strikes a flame rather than to any single group. The plural verb turun, you kindle, points the same way. The question is put to a whole crowd of fire-makers, and every reader who has ever cooked a meal or warmed a cold room stands somewhere among them.",
            "bn": "তাবারী তাঁর ব্যাখ্যায় সম্বোধিতদের নাম বলে দেন: হে মানুষ, যে আগুন তোমরা তোমাদের যান্দ থেকে বের করে আনো, তা কি ভেবে দেখেছ? যান্দ হলো আগুন জ্বালানোর কাঠি। তাঁর আইয়ুহান নাস, হে মানুষ, কথাটি প্রশ্নটাকে কোনো একটি দলের মধ্যে আটকে রাখে না। যে-ই শিখা জ্বালায়, প্রশ্ন তারই কাছে। বহুবচনের ক্রিয়া তূরূন, তোমরা জ্বালাও, একই দিকে ইঙ্গিত করে। প্রশ্নটা রাখা হয়েছে আগুন জ্বালানো মানুষের গোটা জমায়েতের সামনে। যে পাঠক কোনোদিন রান্না করেছেন বা ঠান্ডা ঘর গরম করেছেন, তিনিও সেই জমায়েতের একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Verbs for Turun",
          "bn": "তূরূনের চার রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The verb turun is the verse's only real puzzle, and the commentators settle it with very little argument. At-Tabari explains it as the fire that you draw out, tastakhrijun, of your zand, the fire-sticks. Al-Baghawi joins two verbs: taqdahun wa tastakhrijun min zandikum, you strike it and draw it out from your fire-sticks. Ibn Kathir in his Arabic tafsir has nearly the same: taqdahun min az-zinad, you strike it from the fire-sticks, and tastakhrijunaha min asliha, you bring it out from its source.",
            "bn": "আয়াতে আসল জটিলতা বলতে ক্রিয়াপদ তূরূন, আর তাফসীরকারেরা প্রায় বিনা বিতর্কে এর মীমাংসা করেছেন। তাবারীর ব্যাখ্যা: যে আগুন তোমরা যান্দ থেকে বের করে আনো, তাসতাখরিজূন। বাগাভী দুটি ক্রিয়া পাশাপাশি রাখেন: তাকদাহূনা ওয়া তাসতাখরিজূনা মিন যান্দিকুম, তোমরা যান্দে ঘষা দিয়ে আগুন বের করে আনো। আরবি তাফসীরে ইবন কাসীরের কথাও প্রায় একই। তাকদাহূনা মিনায যিনাদ, অর্থাৎ কাঠি ঘষে আগুন তোলো। আর তাসতাখরিজূনাহা মিন আসলিহা, অর্থাৎ তার উৎস থেকে তাকে বের করে আনো।"
          },
          {
            "en": "Al-Qurtubi chooses a third verb, izhar, making something appear: the fire that you bring into view by striking, from moist wood, min ash-shajar ar-ratb. Al-Muyassar, which explains 56:71 and 56:72 in a single sentence, uses the plainest word of all, tuqidun, you kindle. So the glosses gather around striking, drawing out, bringing into view and kindling. They describe one act from different sides, and none of the commentators fetched for this verse sets one gloss against another.",
            "bn": "কুরতুবী বেছে নেন তৃতীয় একটি ক্রিয়া, ইযহার, অর্থাৎ প্রকাশ করা। তাঁর ব্যাখ্যায় এটি সেই আগুন, যা তোমরা ঘষা দিয়ে প্রকাশ করে আনো ভেজা কাঠ থেকে, মিনাশ শাজারির রাতব। মুয়াসসার ৫৬:৭১ ও ৫৬:৭২ আয়াত এক বাক্যে ব্যাখ্যা করেছে, আর সেখানে সবচেয়ে সরল শব্দটাই এসেছে: তূকিদূন, তোমরা জ্বালাও। ব্যাখ্যাগুলো তাহলে ঘুরছে চারটি কাজ ঘিরে: ঘষা দেওয়া, বের করে আনা, প্রকাশ করা আর জ্বালানো। একই কাজকে তারা দেখছে ভিন্ন ভিন্ন দিক থেকে। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরই এক ব্যাখ্যাকে অন্যটির বিপরীতে দাঁড় করায়নি।"
          },
          {
            "en": "What the glosses share matters more than how they differ. None of them says that people make fire. They strike, they extract, they reveal, they set alight. Each verb assumes that the fire was already somewhere, waiting in the wood, and that the human part is to bring it out. Read through its commentators, the verse credits the listeners with a real act while leaving the question of origin open, and 56:72 is where that question is put.",
            "bn": "ব্যাখ্যাগুলোর অমিলের চেয়ে মিলটাই বেশি গুরুত্বপূর্ণ। কোনো ব্যাখ্যাই বলে না যে মানুষ আগুন বানায়। মানুষ ঘষা দেয়, বের করে আনে, প্রকাশ করে, জ্বালিয়ে তোলে। প্রতিটি ক্রিয়ার ভেতরে এ কথা ধরে নেওয়া আছে যে আগুন আগে থেকেই কোথাও ছিল, কাঠের ভেতরে অপেক্ষা করছিল। মানুষের কাজ কেবল তাকে বাইরে আনা। তাফসীরকারদের চোখে পড়লে আয়াতটি শ্রোতার কাজকে সত্যিকারের কাজ বলেই মানে, তবে আগুনের উৎসের প্রশ্নটা খোলা রেখে দেয়। সেই প্রশ্ন তোলা হয়েছে ৫৬:৭২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn Out From Its Source",
          "bn": "উৎস থেকে টেনে আনা আগুন"
        },
        "p": [
          {
            "en": "Ibn Kathir's phrase min asliha, from its source, points beyond the fire-stick to where the fire comes from. The abridged English of his commentary puts this in a clause: the fire you start with the use of trees. It then describes what the Arabs used. They had two trees, al-markh and al-'afar, and when they rubbed a green branch of one against a green branch of the other, sparks of fire came out. This is his report of how fire was made, not words of the verse.",
            "bn": "ইবন কাসীরের মিন আসলিহা, তার উৎস থেকে, কথাটি কাঠির ওপারে ইঙ্গিত করে, আগুনটা আসে কোথা থেকে সেদিকে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এক বাক্যাংশে কথাটা বলে: যে আগুন তোমরা গাছের সাহায্যে জ্বালাও। তারপর বলে আরবরা কী ব্যবহার করত। তাদের ছিল দুই রকম গাছ, মারখ আর আফার। একটির সবুজ ডাল অন্যটির সবুজ ডালের সঙ্গে ঘষলে আগুনের ফুলকি ছিটকে বেরোত। এটা আগুন জ্বালানোর পদ্ধতি নিয়ে ইবন কাসীরের বিবরণ, আয়াতের শব্দ নয়।"
          },
          {
            "en": "Al-Qurtubi's moist wood and Ibn Kathir's green branch say the same surprising thing: the fire comes out of wood that is still full of sap. Al-Muyassar's sentence on the next verse names the tree as the one from which the fire is struck. The Qur'an speaks elsewhere of fire produced from the green tree, at 36:80, and as-Sa'di's wording on this verse echoes that phrase. The fuller account of the trees belongs to 56:72 and has been given at 56:73.",
            "bn": "কুরতুবীর ভেজা কাঠ আর ইবন কাসীরের সবুজ ডাল একই বিস্ময়ের কথা বলে। আগুন বেরিয়ে আসে এমন কাঠ থেকে, যার ভেতরে এখনো রস টলমল করছে। মুয়াসসার পরের আয়াতের ব্যাখ্যায় গাছটিকে চেনায় এভাবে: যে গাছ থেকে আগুন ঘষে তোলা হয়। কুরআন অন্য জায়গায়, ৩৬:৮০ আয়াতে, সবুজ গাছ থেকে আগুন বের করার কথা বলেছে। এ আয়াতে সা'দীর ভাষাও সেই কথার প্রতিধ্বনি। গাছ নিয়ে বিস্তারিত আলোচনা ৫৬:৭২ আয়াতের বিষয়, আর তা ৫৬:৭৩ আয়াতের আলোচনায় দেওয়া হয়েছে।"
          },
          {
            "en": "The wording of the verse supports this reading by its order. Fire is named first by what people do: allati turun, the fire that you kindle. Only in the following verse does the question turn to its tree: a-antum ansha'tum shajarataha, was it you who produced its tree? The listener is met first on familiar ground, in an act performed with his own hands, and only then led back to a source he did not and could not make.",
            "bn": "আয়াতের শব্দের ক্রমও এই পাঠকে সমর্থন করে। প্রথমে আগুনের পরিচয় দেওয়া হয় মানুষের কাজ দিয়ে: আল্লাতী তূরূন, যে আগুন তোমরা জ্বালাও। পরের আয়াতে গিয়ে প্রশ্নটা ফেরে গাছের দিকে: আ-আনতুম আনশা'তুম শাজারাতাহা, এর গাছ কি তোমরাই সৃষ্টি করেছ? শ্রোতাকে প্রথমে ধরা হয় চেনা জমিতে, নিজের হাতে করা একটা কাজের ভেতরে। তারপর তাকে নিয়ে যাওয়া হয় সেই উৎসের দিকে, যা সে বানায়নি এবং বানাতে পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Necessity Measured Out",
          "bn": "প্রয়োজন মেপে জ্বলা আগুন"
        },
        "p": [
          {
            "en": "As-Sa'di places the verse among the blessings without which life cannot go on. This, he writes, is a favour that enters into the necessities, ad-daruriyyat, which creation cannot do without, since people need fire in many of their affairs and wants. Allah, he continues, made them acknowledge the fire He brought into being within trees, and made them acknowledge too that people are unable to produce its tree. It is Allah alone who produced it, from the green tree.",
            "bn": "সা'দী আয়াতটিকে রাখেন সেই নিয়ামতগুলোর মধ্যে, যা ছাড়া জীবন চলে না। তাঁর ভাষায়, এ এমন অনুগ্রহ যা দারূরিয়্যাতের অন্তর্ভুক্ত, অর্থাৎ যে অপরিহার্য জিনিস ছাড়া সৃষ্টিজগতের চলে না। কারণ মানুষ বহু কাজে আর বহু প্রয়োজনে আগুনের মুখাপেক্ষী। তিনি আরও বলেন, আল্লাহ মানুষের কাছ থেকে স্বীকার করিয়ে নিয়েছেন যে আগুন তিনিই গাছের ভেতরে রেখেছেন। স্বীকার করিয়ে নিয়েছেন এটাও যে সেই গাছ উৎপন্ন করার সাধ্য মানুষের নেই। সবুজ গাছ থেকে তা উৎপন্ন করেছেন একমাত্র আল্লাহ।"
          },
          {
            "en": "Then he adds a detail that no other commentator fetched here mentions. The fire, he says, is kindled to the measure of the servants' need, bi-qadri hajat al-'ibad, and when they have finished with what they needed, they put it out and smother it. The fire serves, and then it is put away. On his reading the blessing lies both in fire's existence and in its being held within reach: lit when it is called for, and quenched once the work is done.",
            "bn": "তারপর তিনি এমন একটি কথা যোগ করেন, যা এখানে সংগৃহীত আর কোনো তাফসীরে নেই। আগুন জ্বলে বান্দাদের প্রয়োজন মাফিক, বিকাদরি হাজাতিল ইবাদ। প্রয়োজন মিটে গেলে তারা তা নিভিয়ে দেয়, ছাই চাপা দিয়ে ঠান্ডা করে। আগুন কাজ করে দেয়, তারপর সরিয়ে রাখা হয়। সা'দীর পাঠে নিয়ামত শুধু আগুনের অস্তিত্বে নয়। নিয়ামত এতেও যে আগুন মানুষের নাগালে বাঁধা থাকে। ডাকলে জ্বলে ওঠে, কাজ শেষে নিভে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort and the First Cause",
          "bn": "আরামের আগুন, আসল কারণ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an approaches the same verse through human comfort. Fire, it says, plays a most important part in the life of man, and much of his physical comfort depends upon it. A bracket in the English adds that it is a thing of great utility, and that in a mechanistic age life is inconceivable without it, since no industry, trade or travel is possible without fire. Then it returns to the verse's question, did you make its timber grow or did We, and gives the obvious answer: Allah.",
            "bn": "মাআরিফুল কুরআন একই আয়াতে ঢোকে মানুষের আরামের পথ ধরে। তার কথায়, মানুষের জীবনে আগুনের ভূমিকা অত্যন্ত গুরুত্বপূর্ণ, তার শারীরিক আরামের অনেকটাই আগুনের ওপর নির্ভর করে। ইংরেজি পাঠের একটি বন্ধনীতে যোগ করা হয়েছে, আগুন বড়ই উপকারী জিনিস। যন্ত্রের এই যুগে আগুন ছাড়া জীবন কল্পনাও করা যায় না, কারণ শিল্প, ব্যবসা বা যাতায়াত কোনোটাই আগুন ছাড়া সম্ভব নয়। তারপর মাআরিফ আয়াতের প্রশ্নে ফিরে আসে: এর কাঠ কি তোমরা জন্মিয়েছ, নাকি আমি? আর সুস্পষ্ট জবাবটি দেয়: আল্লাহ।"
          },
          {
            "en": "Why ask a question whose answer is obvious? Ma'arif's opening to the group suggests a reason. Man, it says, was lost in the secondary or extrinsic causes and lost sight of his real Creator and Master, the primary cause of his creation. The fire-stick, the spark and the dry kindling are causes of that kind. They are real, and the verse does not deny them. It only refuses to let them stand in the place of the One who put fire in the wood.",
            "bn": "যে প্রশ্নের জবাব সবার জানা, সে প্রশ্ন করা কেন? আয়াতগুলোর আলোচনার শুরুতে মাআরিফ একটা কারণের দিকে ইঙ্গিত দেয়। মানুষ মাধ্যমিক বা বাহ্যিক কারণের মধ্যে হারিয়ে গিয়েছিল। তার আসল স্রষ্টা ও মালিক, তার সৃষ্টির মূল কারণ, তার চোখের আড়াল হয়ে গিয়েছিলেন। যান্দের কাঠি, ফুলকি আর শুকনো খড়কুটো এমনই মাধ্যম। এগুলো সত্যি, আয়াত এগুলো অস্বীকার করে না। আয়াত কেবল এটুকু মানে না যে এগুলো সেই সত্তার জায়গা নিয়ে নেবে, যিনি কাঠের ভেতরে আগুন রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Left for the Verses After",
          "bn": "পরের আয়াতের জন্য রাখা কথা"
        },
        "p": [
          {
            "en": "The verse is the first half of a pair, and it leaves much to the verses after it. 56:72 asks about the tree. Al-Muyassar reads the two as one question: have you seen the fire you kindle; did you bring into being its tree from which the fire is struck, or are We the ones who bring it into being? 56:73 then answers in Allah's own voice, calling fire a reminder and a provision. Those readings, and the narrations attached to them, belong to 56:73 and are not repeated here.",
            "bn": "আয়াতটি একজোড়া আয়াতের প্রথম অর্ধেক, তাই অনেক কথা সে পরের আয়াতগুলোর জন্য রেখে দেয়। ৫৬:৭২ আয়াত জিজ্ঞেস করে গাছের কথা। মুয়াসসার দুটি আয়াতকে পড়ে একটি প্রশ্ন হিসেবে: যে আগুন তোমরা জ্বালাও, তা কি ভেবে দেখেছ? যে গাছ থেকে আগুন ঘষে তোলা হয়, সেই গাছ কি তোমরা অস্তিত্বে এনেছ, নাকি আমিই তার অস্তিত্বদাতা? তারপর ৫৬:৭৩ আয়াতে জবাব আসে আল্লাহর নিজের ভাষায়। সেখানে আগুনকে বলা হয়েছে স্মারক আর উপকারের সামগ্রী। সেসব ব্যাখ্যা আর তার সঙ্গে যুক্ত বর্ণনাগুলো ৫৬:৭৩ আয়াতের বিষয়, এখানে আবার বলা হলো না।"
          },
          {
            "en": "No commentary fetched for this verse attaches a hadith to it. Ibn Kathir's abridged commentary on the passage carries a narration about the fire of this world as one part of seventy of the fire of Jahannam, but he brings it under 56:73, and it is treated there. Looking back over the passage at 56:74, Ibn Kathir sees things created as opposites: the fresh water that could have been made salty, and the fire that burns, in which Allah placed a benefit for His servants in this life.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে এই অংশে একটি বর্ণনা আছে, দুনিয়ার আগুন জাহান্নামের আগুনের সত্তর ভাগের এক ভাগ। কিন্তু তিনি সেটা এনেছেন ৫৬:৭৩ আয়াতের অধীনে, আর সেখানেই তার আলোচনা হয়েছে। ৫৬:৭৪ আয়াতে পুরো অংশের দিকে ফিরে তাকিয়ে ইবন কাসীর দেখেন পরস্পরবিরোধী জিনিসের সৃষ্টি। একদিকে মিঠা পানি, যা চাইলে লোনা করে দেওয়া যেত। অন্যদিকে দাহক আগুন, যার মধ্যে আল্লাহ বান্দাদের জন্য দুনিয়ার জীবনে উপকার রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Time a Flame Catches",
          "bn": "যতবার শিখা জ্বলে ওঠে"
        },
        "p": [
          {
            "en": "The verse asks nothing difficult. It asks the listener to look at a familiar act and to see it whole. Whatever means a household uses to light its fire, the shape of the act stays the same: a small motion of the hand, and a flame appears. The commentators' verbs, striking, drawing out, bringing into view, still describe it. And the question they leave behind, where the fire was before the hand moved, still has only one answer.",
            "bn": "আয়াতটি কঠিন কিছু চায় না। চায় শ্রোতা একটা চেনা কাজের দিকে তাকাক, আর পুরোটা দেখুক। সংসারে আগুন জ্বালানোর উপায় যা-ই হোক, কাজের ধরন একই থাকে। হাতের ছোট্ট একটা নড়াচড়া, আর শিখা জ্বলে ওঠে। তাফসীরকারদের ক্রিয়াগুলো, ঘষা দেওয়া, বের করে আনা, প্রকাশ করা, আজও এ কাজের বর্ণনা দেয়। আর তাঁরা যে প্রশ্নটা রেখে যান, হাত নড়ার আগে আগুনটা ছিল কোথায়, তার জবাব আজও একটাই।"
          },
          {
            "en": "As-Sa'di's measure offers a habit worth keeping. Fire is lit to the extent of need and put out when the need is met. A reader who dwells on that may find in it a wider way of using what Allah gives: taking what is needed, using it well, and not letting it burn on for nothing. This is a reflection drawn from his words, not a ruling he states, but it follows from the picture he gives of a blessing held within reach.",
            "bn": "সা'দীর মাপের কথাটা থেকে একটা ভালো অভ্যাস পাওয়া যায়। আগুন জ্বলে যতটুকু দরকার ততটুকু, দরকার মিটলে নিভিয়ে দেওয়া হয়। কথাটা নিয়ে যে পাঠক ভাবেন, তিনি এখানে আল্লাহর দেওয়া জিনিস ব্যবহারের একটা বড় রীতি খুঁজে পেতে পারেন। যতটুকু দরকার ততটুকু নেওয়া, ভালোভাবে কাজে লাগানো, আর অকারণে জ্বলতে না দেওয়া। এটা সা'দীর কথা থেকে নেওয়া একটি চিন্তা, তাঁর দেওয়া কোনো বিধান নয়। তবে নাগালে বাঁধা নিয়ামতের যে ছবি তিনি আঁকেন, তা থেকে চিন্তাটা সহজেই আসে।"
          },
          {
            "en": "Above all, the verse turns an everyday moment into a moment of recognition. The hand that strikes the flame did not grow the wood, did not place the fire within it, and cannot keep it burning without fuel it did not create. To see that is the first answer the verse asks for. To thank the One who placed the fire there, and to glorify His name as the passage soon commands in 56:74, is the answer the whole passage is built to draw out.",
            "bn": "সবচেয়ে বড় কথা, আয়াতটি রোজকার একটা মুহূর্তকে চিনে নেওয়ার মুহূর্তে বদলে দেয়। যে হাত শিখা জ্বালায়, সে কাঠ জন্মায়নি, কাঠের ভেতরে আগুনও রাখেনি। নিজের বানানো নয় এমন জ্বালানি ছাড়া সে আগুন জ্বালিয়ে রাখতেও পারে না। এটুকু দেখতে পাওয়াই আয়াতের চাওয়া প্রথম জবাব। আর যিনি আগুন সেখানে রেখেছেন তাঁর শোকর আদায় করা, ৫৬:৭৪ আয়াতের হুকুম মেনে তাঁর নামের তাসবীহ পাঠ করা, এটাই সেই জবাব, যা বের করে আনার জন্য পুরো অংশটি সাজানো।"
          }
        ]
      }
    ]
  },
  "56:73": {
    "sections": [
      {
        "h": {
          "en": "Last of Four Questions",
          "bn": "চার প্রশ্নের শেষটি"
        },
        "p": [
          {
            "en": "Four times in this passage the same opening returns: afa-ra'aytum, have you seen, tell me about. It asks about the drop that is emitted in 56:58, the seed that is sown in 56:63, the water that is drunk in 56:68, and the fire that is kindled in 56:71. Each time a second question follows, is it you who do this or is it We, and each time the listener is left to answer. Our verse closes the last of the four, and it closes it by speaking the answer aloud.",
            "bn": "এই অংশে একই সূচনা চারবার ফিরে আসে: আফারাআইতুম, তোমরা কি দেখেছ, আমাকে বলো তো। প্রশ্ন আসে ৫৬:৫৮ আয়াতে নির্গত ফোঁটা নিয়ে, ৫৬:৬৩ আয়াতে বোনা বীজ নিয়ে, ৫৬:৬৮ আয়াতে পান করা পানি নিয়ে, আর ৫৬:৭১ আয়াতে জ্বালানো আগুন নিয়ে। প্রতিবার পেছনে আসে আরেকটি প্রশ্ন: কাজটা কি তোমরা কর, নাকি আমি? আর প্রতিবার উত্তরটা শ্রোতার উপর ছেড়ে দেওয়া হয়। আমাদের আয়াত চারটির শেষটির ইতি টানে, আর টানে উত্তরটা নিজেই উচ্চারণ করে।"
          },
          {
            "en": "The fire is first named by what people do with it: allati turun, the fire you kindle. At-Tabari explains it as the fire you draw out of your zand, the fire-sticks, and al-Baghawi and Ibn Kathir use the same image of striking it out. Al-Qurtubi has it brought out by striking from moist wood. Then 56:72 turns from the act to the origin: a-antum ansha'tum shajarataha, was it you who brought its tree into being? At-Tabari glosses this as producing the tree and inventing its root.",
            "bn": "আগুনের পরিচয় প্রথমে আসে মানুষ তা দিয়ে কী করে সেই কাজ দিয়ে: আল্লাতী তূরূন, যে আগুন তোমরা জ্বালাও। তাবারী বলেন, এ সেই আগুন যা তোমরা নিজেদের যান্দ, অর্থাৎ আগুন জ্বালানোর কাঠি থেকে বের করে আন। বাগাভী আর ইবন কাসীরও ঘষে বা ঠুকে বের করার একই ছবি ব্যবহার করেন। কুরতুবীর ভাষায়, ভেজা কাঠে ঠুকে আগুন বের করা হয়। তারপর ৫৬:৭২ আয়াত কাজ থেকে উৎসের দিকে ফেরে: আআনতুম আনশা'তুম শাজারাতাহা, এর গাছ কি তোমরা সৃষ্টি করেছ? তাবারীর ব্যাখ্যায়, গাছটা অস্তিত্বে আনা আর তার মূল উদ্ভাবন করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Markh, 'Afar and Green Wood",
          "bn": "মারখ, আফার আর সবুজ কাঠ"
        },
        "p": [
          {
            "en": "Which tree is meant? Al-Qurtubi and al-Baghawi both name the trees from which fire-sticks were struck: al-markh and al-'afar. Ibn Kathir describes how they were used: when two green branches were taken from these trees and one was rubbed against the other, sparks of fire scattered from between them. Al-Qurtubi also records a saying of the Arabs, that in every tree there is fire and the markh and the 'afar have taken the most of it. These are the commentators' reports of how fire was made, not words of the verse.",
            "bn": "কোন গাছের কথা বলা হচ্ছে? কুরতুবী আর বাগাভী দুজনেই সেই গাছ দুটোর নাম বলেন, যা থেকে আগুন জ্বালানোর কাঠি নেওয়া হতো: মারখ আর আফার। ইবন কাসীর বর্ণনা দেন কীভাবে এগুলো কাজে লাগানো হতো। এ দুই গাছ থেকে দুটো সবুজ ডাল নিয়ে একটা আরেকটার সঙ্গে ঘষলে মাঝখান থেকে আগুনের ফুলকি ছিটকে পড়ত। কুরতুবী আরবদের একটি প্রবাদও উল্লেখ করেন: সব গাছেই আগুন আছে, তবে মারখ আর আফার তার সবচেয়ে বেশি ভাগ নিয়ে নিয়েছে। এগুলো আগুন জ্বালানোর পদ্ধতি নিয়ে তাফসীরকারদের বর্ণনা, আয়াতের নিজের শব্দ নয়।"
          },
          {
            "en": "As-Sa'di, writing on 56:71 and 56:72 together, makes the point without naming any tree. Fire, he says, is among the necessities creation cannot do without. Allah questions people about the fire He placed in trees, trees they could never have made grow; He produced it from the green tree, so that it is kindled to the measure of their need and put out when they are done. His phrase matches the wording of 36:80. Al-Qurtubi closes 56:72 with its purpose: once you know My power, thank Me, and do not deny My power to raise the dead.",
            "bn": "সা'দী ৫৬:৭১ ও ৫৬:৭২ আয়াত একসঙ্গে ব্যাখ্যা করেছেন, কোনো গাছের নাম না নিয়েই। তাঁর কথায়, আগুন সেই প্রয়োজনীয় জিনিসগুলোর একটি, যা ছাড়া সৃষ্টির চলে না। আল্লাহ মানুষকে জিজ্ঞেস করছেন গাছের ভেতরে রাখা আগুন নিয়ে, অথচ সেই গাছ তারা কখনো গজাতে পারত না। তিনিই সবুজ গাছ থেকে আগুন বের করেছেন। তাই প্রয়োজন মতো তা জ্বালানো যায়, আর কাজ শেষ হলে নিভিয়ে ফেলা যায়। সবুজ গাছের এই কথাটি ৩৬:৮০ আয়াতের শব্দের সঙ্গে মিলে যায়। কুরতুবী ৫৬:৭২ আয়াতের আলোচনা শেষ করেন প্রশ্নের উদ্দেশ্য দিয়ে: আমার কুদরত যখন জেনেছ, তখন আমার শোকর কর, আর মৃতকে আবার জীবিত করার ব্যাপারে আমার কুদরত অস্বীকার কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering the Greater Fire",
          "bn": "বড় আগুনকে মনে রাখা"
        },
        "p": [
          {
            "en": "Then the answer: nahnu ja'alnaha tadhkiratan, We made it a reminder. The question in 56:72 ended on the word nahnu, We, and our verse begins with it. At-Tabari explains: We made the fire a reminder for you, by which you remember the fire of Jahannam, so that you take a lesson and are admonished. He says the people of interpretation held the same, and his reports give Mujahid's gloss, a reminder of the greater Fire, and Qatadah's, for the greater Fire. Ibn Kathir opens with the same two names and the same meaning.",
            "bn": "এরপর আসে উত্তর: নাহনু জাআলনাহা তাযকিরাতান, আমি একে বানিয়েছি স্মারক। ৫৬:৭২ আয়াতের প্রশ্ন শেষ হয়েছিল নাহনু, অর্থাৎ আমি শব্দে, আর আমাদের আয়াত শুরুই হচ্ছে সেই শব্দ দিয়ে। তাবারী বলেন, আমি আগুনকে তোমাদের জন্য স্মারক বানিয়েছি। এ দেখে তোমরা জাহান্নামের আগুন স্মরণ করবে, শিক্ষা নেবে, উপদেশ গ্রহণ করবে। তাঁর মতে ব্যাখ্যাকারেরা এ কথাই বলেছেন। তাঁর বর্ণনায় মুজাহিদের ব্যাখ্যা: বড় আগুনের স্মারক। আর কাতাদার ব্যাখ্যা: বড় আগুনের জন্য। ইবন কাসীরও শুরু করেন এই দুই নাম আর একই অর্থ দিয়ে।"
          },
          {
            "en": "Al-Baghawi puts it as something that happens to the one who looks: whoever sees this fire remembers Jahannam, a reading he gives from 'Ikrimah, Mujahid and Muqatil. He adds a second from 'Ata': an admonition by which the believer takes heed. The Muyassar keeps to one line, that Allah made the fire you kindle a reminder to you of the fire of Jahannam. Ma'arif al-Qur'an widens the reminder in a bracket of its own, making it a reminder of Allah's infinite power as well as of the fire of hell.",
            "bn": "বাগাভী বিষয়টা বলেন দর্শকের অভিজ্ঞতা হিসেবে: যে এই আগুন দেখে, তার জাহান্নামের কথা মনে পড়ে। এ ব্যাখ্যা তিনি আনেন ইকরিমা, মুজাহিদ আর মুকাতিল থেকে। আতা থেকে তিনি দ্বিতীয় একটি কথাও যোগ করেন: এমন উপদেশ, যা থেকে মুমিন শিক্ষা নেয়। মুয়াসসার এক লাইনেই থামে: তোমরা যে আগুন জ্বালাও, আল্লাহ তাকে তোমাদের জন্য জাহান্নামের আগুনের স্মারক বানিয়েছেন। মাআরিফুল কুরআন নিজের বন্ধনীতে স্মারকের পরিধি আরও বাড়ায়। তাতে আগুন জাহান্নামের কথা যেমন মনে করায়, তেমনি আল্লাহর অসীম কুদরতের কথাও।"
          },
          {
            "en": "Al-Qurtubi carries the same reading from Qatadah, that worldly fire is an admonition pointing to the greater Fire. Under Mujahid's name, however, he records something else: tabsiratan li-n-nas min az-zalam, a means of sight for people out of the darkness. The reminder there is light in the dark, not punishment. At-Tabari's chains from Mujahid give the greater Fire, so two readings reach us under one name, and the texts fetched for this verse do not reconcile them. Both are set down here as they were found.",
            "bn": "কুরতুবীও কাতাদা থেকে একই ব্যাখ্যা আনেন: দুনিয়ার আগুন বড় আগুনের দিকে ইশারা করা এক উপদেশ। কিন্তু মুজাহিদের নামে তিনি ভিন্ন একটি কথা উল্লেখ করেন: তাবসিরাতান লিন্নাসি মিনায যালাম, মানুষের জন্য অন্ধকার থেকে বেরিয়ে দেখার উপায়। সেখানে স্মারক মানে অন্ধকারে আলো, শাস্তির কথা নয়। অথচ তাবারীর সনদগুলোতে মুজাহিদ থেকে এসেছে বড় আগুনের কথা। ফলে এক নামে দুটি ব্যাখ্যা আমাদের কাছে পৌঁছেছে। এ আয়াতের জন্য সংগৃহীত লেখাগুলো এ দুটির মধ্যে মিল ঘটায় না। তাই যেমন পাওয়া গেছে, দুটিই তেমন রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Part of Seventy",
          "bn": "সত্তর ভাগের এক ভাগ"
        },
        "p": [
          {
            "en": "Several commentators bring a hadith here. In al-Bukhari's Sahih (3265), from Abu Hurayrah: Allah's Messenger ﷺ said, \"Your (ordinary) fire is one of 70 parts of the (Hell) Fire.\" Someone asked, \"O Allah's Messenger (ﷺ) This (ordinary) fire would have been sufficient (to torture the unbelievers),\" Allah's Apostle said, \"The (Hell) Fire has 69 parts more than the ordinary (worldly) fire, each part is as hot as this (worldly) fire.\" Muslim records it too in his Sahih (2843), from Abu Hurayrah, in close wording.",
            "bn": "কয়েকজন তাফসীরকার এখানে একটি হাদীস আনেন। সহীহ বুখারীতে (৩২৬৫) আবু হুরায়রা (রাঃ) থেকে বর্ণিত: রাসূলুল্লাহ ﷺ বলেছেন, তোমাদের (দুনিয়ার) আগুন জাহান্নামের আগুনের ৭০ ভাগের একটি ভাগ মাত্র। কেউ বলল, হে আল্লাহর রাসূল ﷺ, (কাফিরদের শাস্তির জন্য) এই (দুনিয়ার) আগুনই তো যথেষ্ট হতো। তিনি বললেন, (জাহান্নামের) আগুনকে দুনিয়ার আগুনের চেয়ে আরও ৬৯ ভাগ বাড়িয়ে দেওয়া হয়েছে, আর তার প্রতিটি ভাগ এই (দুনিয়ার) আগুনের সমান উত্তপ্ত। সহীহ মুসলিমেও (২৮৪৩) আবু হুরায়রা (রাঃ) থেকে কাছাকাছি শব্দে হাদীসটি এসেছে।"
          },
          {
            "en": "The Prophet ﷺ did not say this as a comment on our verse. It is a general narration, placed here by the commentators because the verse calls this fire a reminder. Qatadah's version, carried by at-Tabari and Ibn Kathir, begins \"we were told\" and adds that this fire was struck with water twice so that the children of Adam could benefit from it and come near it. Ibn Kathir notes that Qatadah sent it on without naming his source. That addition is not in al-Bukhari's wording above.",
            "bn": "নবী ﷺ কথাটি আমাদের আয়াতের ব্যাখ্যা হিসেবে বলেননি। এটি সাধারণ একটি বর্ণনা। আয়াত এই আগুনকে স্মারক বলেছে বলেই তাফসীরকারেরা হাদীসটি এখানে এনেছেন। তাবারী আর ইবন কাসীর কাতাদার যে বর্ণনা আনেন, তা শুরু হয় 'আমাদের বলা হয়েছে' কথাটি দিয়ে। তাতে বাড়তি আছে যে, এই আগুনকে দুবার পানি দিয়ে আঘাত করা হয়েছে, যাতে আদম সন্তানেরা তা থেকে উপকার নিতে আর তার কাছে যেতে পারে। ইবন কাসীর জানান, কাতাদা উৎসের নাম না বলেই কথাটি বর্ণনা করেছেন। ওপরে উদ্ধৃত বুখারীর শব্দে এই বাড়তি অংশ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reminders, One Flame",
          "bn": "এক শিখায় দুই স্মরণ"
        },
        "p": [
          {
            "en": "As-Sa'di reads tadhkirah as doubled. The fire is a reminder to the servants of their Lord's blessing, and a reminder of the fire of Jahannam that Allah has prepared for those who disobey. Then he adds an image of his own: Allah made it a whip, sawt, by which He drives His servants towards the abode of bliss. In his telling the warning serves the destination. The whip does not drive people away from mercy; it drives them towards the Garden.",
            "bn": "সা'দী তাযকিরা শব্দটিকে দুই অর্থে পড়েন। আগুন বান্দাদের মনে করিয়ে দেয় তাদের রবের নিয়ামতের কথা। আবার মনে করিয়ে দেয় জাহান্নামের আগুনের কথা, যা আল্লাহ নাফরমানদের জন্য তৈরি করে রেখেছেন। এরপর তিনি নিজের একটি উপমা যোগ করেন: আল্লাহ একে বানিয়েছেন চাবুক, যা দিয়ে তিনি বান্দাদের হাঁকিয়ে নিয়ে যান নিয়ামতের ঘরের দিকে। তাঁর কথায় সতর্কবাণী কাজ করে গন্তব্যের জন্য। এই চাবুক মানুষকে রহমত থেকে দূরে তাড়ায় না, জান্নাতের দিকেই এগিয়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi, under Mujahid's gloss on the next phrase, joins the two halves of the verse in one sentence. People enjoy fire in cooking, baking bread, warming themselves and lighting the dark, and by it the fire of Jahannam is remembered, so that refuge is sought with Allah from it. The verse names the reminder before the provision, yet the two come from the same heat. Whoever uses fire every day is handed the reminder every day.",
            "bn": "কুরতুবী পরের অংশে মুজাহিদের ব্যাখ্যার আলোচনায় আয়াতের দুই অংশকে এক বাক্যে জুড়ে দেন। রান্না, রুটি সেঁকা, শরীর গরম করা আর অন্ধকারে আলো জ্বালাতে মানুষ আগুন থেকে উপকার নেয়। আবার এই আগুন দেখে জাহান্নামের আগুনের কথা মনে পড়ে, ফলে মানুষ তা থেকে আল্লাহর আশ্রয় চায়। আয়াত স্মারকের কথা বলেছে উপকারের আগে, তবু দুটোই আসে একই তাপ থেকে। যে প্রতিদিন আগুন ব্যবহার করে, প্রতিদিনই সে স্মারকটা হাতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are the Muqwin?",
          "bn": "মুকবীন কারা?"
        },
        "p": [
          {
            "en": "Wa-mata'an li-l-muqwin: and a provision for the muqwin. At-Tabari says the people of interpretation differed over the word. The first group says they are travellers: he gives this from Ibn 'Abbas by two chains, from Qatadah, who glosses it as al-murmil, the traveller, and from ad-Dahhak. Ibn Kathir lists Ibn 'Abbas, Mujahid, Qatadah, ad-Dahhak and an-Nadr ibn 'Arabi for this meaning. Al-Baghawi calls it the view of most commentators, and al-Qurtubi relays the same from ath-Tha'labi.",
            "bn": "ওয়া মাতাআন লিলমুকবীন: আর মুকবীনদের জন্য উপকারের সামগ্রী। তাবারী বলেন, শব্দটির অর্থ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। প্রথম দলের মতে এরা মুসাফির। এ মত তিনি আনেন ইবন আব্বাস (রাঃ) থেকে দুটি সনদে, কাতাদা থেকে, যিনি শব্দটির ব্যাখ্যা করেন আল-মুরমিল, অর্থাৎ মুসাফির বলে, আর যাহহাক থেকে। ইবন কাসীর এ অর্থের পক্ষে নাম নেন ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, যাহহাক আর নাদর ইবন আরাবীর। বাগাভী বলেন, অধিকাংশ তাফসীরকারের মত এটিই, আর কুরতুবী সা'লাবী থেকে একই কথা উদ্ধৃত করেন।"
          },
          {
            "en": "The second group: those who enjoy the fire, all people. Ibn Abi Najih reports this from Mujahid, al-Baghawi gives it from Mujahid and 'Ikrimah, and at-Tabari has Khusayf say simply: for creation. The third: the hungry. Ibn Zayd says that in Arab speech al-muqwi is the hungry man, as in the phrase aqwaytu, I have eaten nothing. Al-Qurtubi adds that ar-Rabi' and as-Suddi took the muqwin to be people who halt with no fire-sticks among them, and that al-'Awfi relayed this from Ibn 'Abbas.",
            "bn": "দ্বিতীয় দলের মতে এরা আগুন থেকে উপকার নেওয়া সব মানুষ। ইবন আবী নাজীহ এ মত বর্ণনা করেন মুজাহিদ থেকে, বাগাভী আনেন মুজাহিদ ও ইকরিমা থেকে, আর তাবারীর বর্ণনায় খুসাইফ সংক্ষেপে বলেন: সৃষ্টিজগতের জন্য। তৃতীয় দলের মতে এরা ক্ষুধার্ত। ইবন যায়দ বলেন, আরবদের কথায় আল-মুকবী মানে ক্ষুধার্ত মানুষ, যেমন বলা হয় আকওয়াইতু, অর্থাৎ আমি কিছুই খাইনি। কুরতুবী আরও জানান, রাবী আর সুদ্দী মুকবীন বলতে বুঝেছেন এমন যাত্রীদের, যারা থেমেছে অথচ সঙ্গে আগুন জ্বালানোর কাঠি নেই। আওফী এ মত ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন।"
          },
          {
            "en": "The word itself gathers these senses. At-Tabari roots it in aqwat ad-dar, the dwelling emptied of its people, and cites a line of verse. Al-Qurtubi gives al-Farra': travellers are called muqwin when they alight in al-qiyy, barren land with nothing in it, and he quotes an-Nabigha and 'Antara using the verb. Qutrub, in al-Qurtubi and al-Baghawi, calls it a word of opposites: the poor man, empty of wealth, and the rich man, strong in what he owns.",
            "bn": "শব্দটির ভেতরেই এসব অর্থ জমা আছে। তাবারী এর মূল খুঁজে পান আকওয়াতিদ দার কথাটিতে, অর্থাৎ ঘর তার বাসিন্দাদের থেকে খালি হয়ে গেছে, আর এর পক্ষে একটি কবিতার চরণ উদ্ধৃত করেন। কুরতুবী ফাররা থেকে আনেন: মুসাফিররা যখন আল-কিয়্যে, অর্থাৎ কিছুই নেই এমন বিরান ভূমিতে নামে, তখন তাদের মুকবীন বলা হয়। ক্রিয়াটির ব্যবহার দেখাতে তিনি নাবিগা আর আনতারার কবিতাও উদ্ধৃত করেন। কুরতুবী ও বাগাভী দুজনেই কুতরুব থেকে আনেন যে শব্দটি বিপরীত অর্থ বহন করে। এর মানে হতে পারে সম্পদশূন্য গরিব, আবার নিজের সম্পদে শক্তিমান ধনীও।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Traveller Is Named",
          "bn": "মুসাফিরের কথা আলাদা কেন"
        },
        "p": [
          {
            "en": "At-Tabari states his own preference: the traveller who has no provisions with him and nothing of his own. Ibn Kathir weighs the readings differently. He calls Mujahid's meaning, all who benefit, more general than the others, since the settled and the desert dweller, rich and poor, all need fire for cooking, warmth and light; travellers are singled out, he says, though the benefit belongs to everyone. Al-Mahdawi, quoted by al-Qurtubi, holds that the verse suits every meaning, since everyone needs fire.",
            "bn": "তাবারী নিজের পছন্দের মত জানিয়ে দেন: এমন মুসাফির, যার সঙ্গে পাথেয় নেই, নিজের বলতেও কিছু নেই। ইবন কাসীর মতগুলোকে মাপেন অন্যভাবে। তাঁর মতে মুজাহিদের ব্যাখ্যা, অর্থাৎ উপকারভোগী সব মানুষ, অন্যগুলোর চেয়ে ব্যাপক। কারণ শহরের বাসিন্দা আর মরুবাসী, ধনী আর গরিব, সবারই রান্না, উষ্ণতা আর আলোর জন্য আগুন লাগে। তিনি বলেন, উপকার সবার হলেও মুসাফিরদের কথা আলাদা করে বলা হয়েছে। কুরতুবীর উদ্ধৃতিতে মাহদাবী বলেন, আয়াতটি সব অর্থের জন্যই খাটে, কারণ আগুনের প্রয়োজন সবার।"
          },
          {
            "en": "Why single out the traveller, then? Al-Baghawi, and al-Qushayri through al-Qurtubi, give one reason: people of the desert and of journeys gain more from fire than the resident does. They light it at night so that wild beasts flee from them, and, al-Baghawi adds, so that the lost find their way by it. Al-Hasan, in al-Baghawi, says travellers carried it in rags and sacks. Ibn Kathir sees a kindness in fire being lodged in stones and iron, so a traveller can pack it among his belongings and strike it at his halt.",
            "bn": "তাহলে মুসাফিরের কথা আলাদা করে কেন? বাগাভী, আর কুরতুবীর উদ্ধৃতিতে কুশাইরী, একই কারণ বলেন: মরুবাসী আর সফরের মানুষ ঘরে থাকা লোকের চেয়ে আগুন থেকে বেশি উপকার পায়। তারা রাতে আগুন জ্বালায়, যাতে হিংস্র জন্তু দূরে পালায়। বাগাভী যোগ করেন, পথহারা মানুষও সেই আগুন দেখে পথ খুঁজে পায়। বাগাভীর বর্ণনায় হাসান বলেন, মুসাফিররা কাপড়ের টুকরো আর থলেতে করে আগুন সঙ্গে নিয়ে যেত। ইবন কাসীর এতে আল্লাহর অনুগ্রহ দেখেন যে, আগুনকে পাথর আর লোহার ভেতরে রাখা হয়েছে, ফলে মুসাফির তা মালপত্রের সঙ্গে বয়ে নিতে আর যাত্রাবিরতিতে ঠুকে জ্বালাতে পারে।"
          },
          {
            "en": "As-Sa'di gives the same reason, that the traveller benefits most, then offers a further thought introduced with la'alla, perhaps. The whole world is an abode of travel, and the servant, from the hour he is born, is a traveller to his Lord. This fire, then, is provision for travellers in this abode and a reminder to them of the abode that lasts. On his reading every listener is among the muqwin, carrying a small fire through a passing world.",
            "bn": "সা'দীও একই কারণ বলেন যে, মুসাফিরের উপকারই সবচেয়ে বেশি। তারপর লাআল্লা, অর্থাৎ হয়তো শব্দ দিয়ে তিনি আরেকটি ভাবনা যোগ করেন। পুরো দুনিয়াটাই সফরের জায়গা, আর বান্দা জন্মের মুহূর্ত থেকেই তার রবের দিকে চলা এক মুসাফির। তাই এই আগুন এ জগতের মুসাফিরদের জন্য উপকারের সামগ্রী, আর চিরস্থায়ী ঘরের কথা মনে করিয়ে দেওয়া এক স্মারক। তাঁর এই পাঠে প্রত্যেক শ্রোতাই মুকবীনদের একজন, যে ক্ষণস্থায়ী এক দুনিয়ার ভেতর দিয়ে ছোট্ট একটা আগুন বয়ে নিয়ে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire Held in Common",
          "bn": "সবার ভাগের আগুন"
        },
        "p": [
          {
            "en": "Ibn Kathir adds that a hadith may be cited in support. Abu Dawud recorded it (3477), from a man of the Muhajirun among the Prophet's Companions: \"I participated in battle three times along with the Prophet (ﷺ). I heard him say: Muslims have common share in three (things). grass, water and fire.\" The page consulted gives no grading, so none is stated here. It is a general narration about what people share, not an explanation of this verse, and Ibn Kathir offers it only as possible support.",
            "bn": "ইবন কাসীর যোগ করেন, এর সমর্থনে একটি হাদীস আনা যেতে পারে। আবু দাউদ (৩৪৭৭) হাদীসটি বর্ণনা করেছেন নবী ﷺ-এর সাহাবিদের মধ্যে মুহাজিরদের একজন থেকে: আমি নবী ﷺ-এর সঙ্গে তিনবার যুদ্ধে অংশ নিয়েছি। তাঁকে বলতে শুনেছি, মুসলমানরা তিনটি জিনিসে অংশীদার: ঘাস, পানি আর আগুন। যে পৃষ্ঠা দেখা হয়েছে তাতে হাদীসটির কোনো মান উল্লেখ নেই, তাই এখানেও কোনো মান বলা হলো না। এটি মানুষের যৌথ অধিকার নিয়ে সাধারণ একটি বর্ণনা, এ আয়াতের ব্যাখ্যা নয়। ইবন কাসীরও একে শুধু সম্ভাব্য সমর্থন হিসেবেই আনেন।"
          },
          {
            "en": "The next verse draws the passage to its close: fa-sabbih bi-smi rabbika l-'azim, so exalt the name of your Lord, the Most Great. As-Sa'di's note runs straight into it, opening with the words: when He had made clear among His blessings what calls for praise, thanks and worship from His servants. The water passage ended with a question, fa-lawla tashkurun, in 56:70. The fire passage ends instead with a reminder and a provision, and then a command to glorify.",
            "bn": "পরের আয়াত এই অংশের ইতি টানে: ফাসাব্বিহ বিসমি রব্বিকাল আযীম, কাজেই তোমার মহান রবের নামের তাসবীহ পাঠ কর। সা'দীর আলোচনা সোজা সেদিকেই এগিয়ে যায়। তাঁর পরের বাক্য শুরু হয় এভাবে: আল্লাহ যখন তাঁর নিয়ামতের মধ্যে সেগুলো স্পষ্ট করলেন, যা বান্দাদের কাছ থেকে প্রশংসা, শোকর আর ইবাদত দাবি করে। পানির অংশ শেষ হয়েছিল ৫৬:৭০ আয়াতে একটি প্রশ্ন দিয়ে: ফালাওলা তাশকুরূন, তবু কেন তোমরা শোকর কর না? আগুনের অংশ শেষ হয় স্মারক আর উপকারের কথা দিয়ে, তারপর আসে তাসবীহের নির্দেশ।"
          },
          {
            "en": "So the small fire of the kitchen and the campsite carries a double message, and the verse lets neither crowd out the other. It is provision: food cooked, cold kept off, the dark lit, the lost guided, from a tree no one but Allah made grow. It is a reminder of a Fire far greater, given now while a warning can still change a life. To take this verse in is to use fire with thanks, to share warmth wherever possible, and to let each flame turn the heart to its Lord.",
            "bn": "রান্নাঘর আর তাঁবুর পাশের ছোট্ট আগুন তাই দুটো বার্তা বয়ে আনে, আর আয়াত কোনোটিকে অন্যটির আড়ালে যেতে দেয় না। আগুন উপকারের সামগ্রী: খাবার রান্না হয়, শীত দূরে থাকে, অন্ধকারে আলো আসে, পথহারা পথ পায়। আর এর উৎস এমন গাছ, যা আল্লাহ ছাড়া কেউ গজাতে পারেনি। আগুন স্মারকও: অনেক বড় এক আগুনের সতর্কবাণী, যা আসছে এখনই, যখন সতর্ক হয়ে জীবন বদলানোর সুযোগ আছে। এ আয়াত গ্রহণ করার মানে শোকরের সঙ্গে আগুন ব্যবহার করা, যতটা পারা যায় উষ্ণতা ভাগ করে নেওয়া, আর প্রতিটি শিখা দেখে মনকে রবের দিকে ফেরানো।"
          }
        ]
      }
    ]
  },
  "56:75": {
    "sections": [
      {
        "h": {
          "en": "From Glorifying to Swearing",
          "bn": "তাসবীহর হুকুম থেকে শপথে"
        },
        "p": [
          {
            "en": "Fa-la uqsimu bi-mawaqi'i an-nujum: then I swear by the places where the stars set. Four Arabic words open a new movement in the surah. The verse just before closed the run of questions about the drop of fluid, the crops, the water and the fire with a command: so exalt the name of your Lord, the Most Great. Ma'arif al-Qur'an marks the turn. The preceding verses argued for life after death by pointing to Allah's power; these verses make the same case by an authoritative reference, the Qur'an itself.",
            "bn": "ফালা উকসিমু বিমাওয়াকিইন নুজুম: অতএব আমি শপথ করছি তারাদের অস্ত যাওয়ার জায়গাগুলোর। আরবিতে চারটি শব্দ, আর এখান থেকেই সূরার নতুন পর্ব শুরু। ঠিক আগের আয়াতে শুক্রবিন্দু, ফসল, পানি আর আগুন নিয়ে প্রশ্নের সারি শেষ হয়েছে একটি হুকুমে: কাজেই তোমার মহান রবের নামের তাসবীহ পড়ো। মাআরিফুল কুরআন এই মোড়টা চিহ্নিত করে। আগের আয়াতগুলো আল্লাহর কুদরতের দিকে দৃষ্টি ফিরিয়ে আখিরাতের পক্ষে যুক্তি দিয়েছে। এই আয়াতগুলো একই কথা প্রমাণ করছে এক নির্ভরযোগ্য সূত্র দিয়ে, আর সেই সূত্র কুরআন নিজেই।"
          },
          {
            "en": "The oath does not end in this verse. 56:76 carries it on: and indeed it is a mighty oath, if only you knew. Al-Muyassar reads the two verses as a single statement: Allah swore by the falling places of the stars where they set in the sky, and it is a mighty oath, if you knew its worth. What the oath is sworn to establish comes in 56:77, that this is a noble Qur'an, and the verses after it describe the guarded Book. Those have their own pages; this article stays with the oath's opening words.",
            "bn": "শপথ এই আয়াতে শেষ হয় না। ৫৬:৭৬ আয়াত তাকে টেনে নিয়ে যায়: আর নিশ্চয়ই এ এক মহা শপথ, যদি তোমরা জানতে। মুয়াসসার দুই আয়াতকে এক বক্তব্য হিসেবে পড়ে। আল্লাহ শপথ করেছেন আকাশে তারারা যেখানে অস্ত যায়, সেই পতনের জায়গাগুলোর। আর তোমরা যদি এর মর্যাদা জানতে, তবে বুঝতে এ এক মহা শপথ। শপথ যে কথা প্রতিষ্ঠা করতে চায়, তা আসে ৫৬:৭৭ আয়াতে: এ সম্মানিত কুরআন। তার পরের আয়াতগুলো সুরক্ষিত কিতাবের বর্ণনা দেয়। সেগুলোর আলোচনা নিজ নিজ জায়গায়। এ লেখা থাকবে শপথের শুরুর শব্দগুলো নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Particle That Looks Negative",
          "bn": "দেখতে না-বাচক এক অব্যয়"
        },
        "p": [
          {
            "en": "The first difficulty is the small word la. Read literally, fa-la uqsimu would say, then I do not swear, and yet 56:76 calls what was said a mighty oath. The commentators answer in several ways, and this article sets the answers side by side without choosing among them. Al-Qurtubi gives the first as the view of most commentators: the la is sila, a connective with no negating force, so the sense is simply, I swear. His proof is the next verse, wa-innahu la-qasam: and it is an oath.",
            "bn": "প্রথম জটিলতা ছোট্ট শব্দ লা নিয়ে। আক্ষরিক অর্থে ফালা উকসিমু মানে দাঁড়ায়: অতএব আমি শপথ করছি না। অথচ ৫৬:৭৬ আয়াত এই কথাকেই বলছে মহা শপথ। তাফসীরকারেরা এর জবাব দিয়েছেন নানাভাবে। এ লেখা সেই জবাবগুলো পাশাপাশি রাখবে, কোনোটিকে বেছে নেবে না। কুরতুবী প্রথম জবাবটিকে বলেন অধিকাংশ মুফাসসিরের মত: এখানে লা হলো সিলা, সংযোগের শব্দ, তাতে না-বোধক কোনো জোর নেই। অর্থ তাই সরল: আমি শপথ করছি। তাঁর দলিল পরের আয়াত, ওয়া ইন্নাহু লা-কাসাম: আর এ তো শপথ।"
          },
          {
            "en": "Al-Baghawi says the same in nearly the same words: most commentators hold that the meaning is I swear, and that the la is sila. At-Tabari records it as the first side of a dispute among the interpreters, and gives it with a chain to Sa'id ibn Jubayr, who said of fa-la uqsimu: aqsimu, I swear. Ibn Kathir lists it as well, in the words of some commentators who call the la za'ida, an added word, and he too traces it to Sa'id ibn Jubayr through at-Tabari.",
            "bn": "বাগাভী প্রায় একই ভাষায় একই কথা বলেন: অধিকাংশ মুফাসসিরের মতে অর্থ হলো আমি শপথ করছি, আর লা এখানে সিলা। তাবারী একে ব্যাখ্যাকারদের মতভেদের প্রথম পক্ষ হিসেবে উল্লেখ করেন। সনদসহ তিনি এনেছেন সাঈদ ইবন জুবাইরের কথা, যিনি ফালা উকসিমু সম্পর্কে বলেছেন: আকসিমু, আমি শপথ করছি। ইবন কাসীরও এই মত উল্লেখ করেন কিছু মুফাসসিরের ভাষায়, যাঁরা লা-কে বলেন যায়িদা, অর্থাৎ বাড়তি শব্দ। তিনিও তাবারীর সূত্রে এটিকে সাঈদ ইবন জুবাইর পর্যন্ত পৌঁছান।"
          },
          {
            "en": "The second answer keeps the la as a real denial, but of something said before the oath. Al-Qurtubi gives it from al-Farra': the la negates, meaning it is not as you say, and then I swear begins afresh. He adds an example from ordinary speech: a man says la wallahi, it was not so, and does not mean to deny his own oath but a statement made before it. At-Tabari gives the same reading from some of the scholars of Arabic, and al-Baghawi as a qila: fa-la answers what the disbelievers said of the Qur'an, that it was magic, poetry and soothsaying.",
            "bn": "দ্বিতীয় জবাবে লা সত্যিকারের অস্বীকারই, তবে শপথের আগে বলা কোনো কথার অস্বীকার। কুরতুবী এটি এনেছেন ফাররা থেকে: লা এখানে নাকচ করছে, অর্থাৎ তোমরা যা বলছ ব্যাপারটা তেমন নয়। তারপর নতুন করে শুরু হয়, আমি শপথ করছি। তিনি সাধারণ কথাবার্তা থেকে একটি উদাহরণও দেন। কেউ বলে, লা ওয়াল্লাহি, এমন হয়নি। এতে সে নিজের শপথ অস্বীকার করছে না, আগে বলা কোনো কথাকে নাকচ করছে। তাবারী একই ব্যাখ্যা এনেছেন কিছু আরবি ভাষাবিদের বরাতে। বাগাভী এনেছেন 'বলা হয়' দিয়ে: ফালা হলো কাফিরদের কথার জবাব, যারা কুরআনকে বলত জাদু, কবিতা আর গণকের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not an Idle Letter",
          "bn": "লা অর্থহীন নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir sets out the second answer more fully. His Arabic gives it as what others said; the abridged English puts it in his own voice. The la is not za'ida, an extra letter without meaning. It comes at the start of an oath when what is sworn to is a denial, and a Companion's oath that opens the same way is cited, quoted in the article on 56:77. Here the sense becomes: No, I swear by the positions of the stars, the matter is not as you claimed about the Qur'an, that it is magic or soothsaying; rather it is a noble Qur'an.",
            "bn": "ইবন কাসীর দ্বিতীয় জবাবটি আরও বিস্তারে বলেন। তাঁর আরবি মূল পাঠে এটি অন্যদের কথা হিসেবে এসেছে, আর সংক্ষিপ্ত ইংরেজি সংস্করণে এসেছে তাঁর নিজের কণ্ঠে। কথাটা এই: লা যায়িদা নয়, অর্থাৎ অর্থহীন বাড়তি অক্ষর নয়। যখন শপথ করা হয় কোনো কিছু অস্বীকার করার জন্য, তখন শপথের শুরুতে লা আসে। প্রমাণ হিসেবে একজন সাহাবীর শপথ আনা হয়েছে, যা একইভাবে শুরু হয়েছে। সেটি ৫৬:৭৭ আয়াতের লেখায় উদ্ধৃত আছে। এখানে অর্থ দাঁড়ায়: না, আমি শপথ করছি তারাদের অবস্থানের, কুরআন সম্পর্কে তোমরা যা দাবি করো, যে তা জাদু বা গণকের কথা, ব্যাপারটা তেমন নয়। বরং তা সম্মানিত কুরআন।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the idiom for readers who meet it in translation. The particle la, it says, is prefixed to an oath as a matter of usage, as in la wallah, no, by Allah, and in the pre-Islamic oath la wa-abik, no, by your father. It then reports both positions without deciding. Some lexicologists say the la is added only as an idiom and carries no sense; others say it is used when the speaker means to refute what the listener supposes, so that the supposition is wrong and the truth is what follows.",
            "bn": "অনুবাদে যাঁরা এ বাগধারার মুখোমুখি হন, তাঁদের জন্য মাআরিফুল কুরআন বিষয়টা খুলে বলে। তার ভাষ্যে, শপথের আগে লা বসানো আরবি ভাষার রীতি। যেমন লা ওয়াল্লাহ, না, আল্লাহর কসম। জাহিলি যুগের শপথেও পাওয়া যায় লা ওয়া আবীক, না, তোমার বাবার কসম। এরপর সে দুই মতই উল্লেখ করে, কোনোটির পক্ষে রায় দেয় না। কিছু ভাষাবিদ বলেন, লা শুধু বাগধারা হিসেবে যুক্ত, এর আলাদা কোনো অর্থ নেই। অন্যরা বলেন, শ্রোতার ধারণা খণ্ডন করতে চাইলে লা আনা হয়। তখন বোঝায়, তোমার ধারণা ঠিক নয়, সঠিক কথা হলো যা পরে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Summons to Pay Attention",
          "bn": "কান পেতে শোনার ডাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third answer under qila, it is said: la here stands for ala, the particle that calls a listener to attention. He supports it with a line of old Arabic poetry that opens with ala, a greeting to a worn-out campsite. Then he adds that by this Allah draws attention to the excellence of the Qur'an, li-yatadabbaruhu, so that they would reflect on it, and would know that it is not poetry, magic or soothsaying as they claimed. His verb for that reflecting comes from the same root as tadabbur.",
            "bn": "কুরতুবী তৃতীয় একটি জবাব এনেছেন 'বলা হয়' দিয়ে: লা এখানে আলা-র অর্থে, যে অব্যয় দিয়ে শ্রোতার মনোযোগ ডাকা হয়। এর সমর্থনে তিনি প্রাচীন আরবি কবিতার একটি পঙক্তি আনেন। পঙক্তিটি আলা দিয়ে শুরু, আর তাতে জীর্ণ এক পরিত্যক্ত বসতিকে সম্ভাষণ জানানো হয়েছে। এরপর তিনি যোগ করেন, এর মাধ্যমে আল্লাহ কুরআনের মর্যাদার দিকে দৃষ্টি আকর্ষণ করছেন, লিয়াতাদাব্বারূহু, যাতে তারা এ নিয়ে চিন্তা করে। আর যাতে জানে, তাদের দাবিমতো এ কবিতা, জাদু বা গণকের কথা নয়। চিন্তা করার যে ক্রিয়া তিনি ব্যবহার করেছেন, তা তাদাব্বুর শব্দের ধাতু থেকেই।"
          },
          {
            "en": "Two remarks complete al-Qurtubi's list. Al-Mawardi, whom he quotes, allows that fa-la uqsimu may be used in its literal sense, an actual denial of swearing. And al-Qurtubi reports a reading from al-Hasan, Humayd and 'Isa ibn 'Umar, fa-la-uqsimu with no alif after the lam, an emphatic I do swear in the present tense; al-Baghawi gives it from 'Isa ibn 'Umar alone. It is reported as their reading, not the text of the mushaf, which keeps the alif. The sources leave these answers side by side, and so does this article.",
            "bn": "কুরতুবীর তালিকা শেষ হয় আরও দুটি কথায়। তিনি মাওয়ার্দীর বক্তব্য উদ্ধৃত করেন: ফালা উকসিমু তার আক্ষরিক অর্থেও ব্যবহৃত হতে পারে, অর্থাৎ সত্যিই শপথ না করার কথা। আর কুরতুবী হাসান, হুমাইদ ও ঈসা ইবন উমার থেকে একটি কিরাআত বর্ণনা করেন: ফালা-উকসিমু, লামের পরে আলিফ ছাড়া। তখন অর্থ হয় বর্তমান কালে জোর দিয়ে, আমি অবশ্যই শপথ করছি। বাগাভী এটি এনেছেন শুধু ঈসা ইবন উমার থেকে। এটি তাঁদের কিরাআত হিসেবে বর্ণিত, মুসহাফের পাঠ নয়। মুসহাফে আলিফ আছে। উৎসগুলো এই জবাবগুলো পাশাপাশি রেখে দিয়েছে, এ লেখাও তাই করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Swearing by What He Made",
          "bn": "সৃষ্টির নামে আল্লাহর শপথ"
        },
        "p": [
          {
            "en": "Beneath the question of la lies another: whether Allah swears by created things at all. Ibn Kathir reports from Juwaybir, from ad-Dahhak, that Allah does not swear by anything of His creation, and that this is only an opening with which He begins His speech. Ibn Kathir calls that view weak. The view of the majority, he says, is that it is an oath from Allah, Mighty and Majestic, who swears by whatever He wills of His creation, and that the oath is a sign of His greatness.",
            "bn": "লা-এর প্রশ্নের নিচে আরেকটি প্রশ্ন আছে: আল্লাহ কি আদৌ সৃষ্ট বস্তুর নামে শপথ করেন? ইবন কাসীর জুওয়াইবিরের সূত্রে দাহহাক থেকে বর্ণনা করেন, আল্লাহ তাঁর কোনো সৃষ্টির নামে শপথ করেন না। এটি কেবল এক সূচনা, যা দিয়ে তিনি কথা শুরু করেন। ইবন কাসীর এই মতকে দুর্বল বলেছেন। তাঁর ভাষায়, অধিকাংশ আলিমের মত হলো, এটি মহান আল্লাহর শপথ। তিনি তাঁর সৃষ্টির মধ্যে যার নামে ইচ্ছা শপথ করেন, আর এই শপথ তাঁর মহত্ত্বেরই প্রমাণ।"
          },
          {
            "en": "Al-Qurtubi turns the matter toward the reader through al-Qushayri: it is an oath, and Allah may swear by whatever He wishes, but we may not swear by anything other than Allah and His eternal attributes. Al-Qurtubi then adds his own word. What shows it to be an oath, he says, is al-Hasan's reading fa-la-uqsimu, and the many places in His Book where He swears by things He created. The ruling stops where al-Qushayri states it, and this article adds nothing to it.",
            "bn": "কুরতুবী কুশাইরীর বরাতে বিষয়টাকে পাঠকের দিকে ফেরান। এটি শপথ, আর আল্লাহ যার নামে চান শপথ করতে পারেন। কিন্তু আল্লাহ ও তাঁর চিরন্তন সিফাত ছাড়া অন্য কিছুর নামে শপথ করার অধিকার আমাদের নেই। এরপর কুরতুবী নিজের কথা যোগ করেন। তাঁর মতে, এটি যে শপথ তার প্রমাণ হাসানের কিরাআত ফালা-উকসিমু। আরও প্রমাণ তাঁর কিতাবের বহু জায়গা, যেখানে তিনি নিজের সৃষ্টির নামে শপথ করেছেন। বিধানটা কুশাইরী যেখানে থেমেছেন সেখানেই থামে। এ লেখা তার সঙ্গে কিছু যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars of a Book Sent Down",
          "bn": "কিস্তিতে নামা কিতাবের তারা"
        },
        "p": [
          {
            "en": "The second half of the verse, bi-mawaqi'i an-nujum, divided the commentators as much as the first. At-Tabari lists the sides. The first takes the nujum as the portions of the Qur'an, which came down to the Messenger of Allah ﷺ nujuman, in separate instalments. Among those he cites is Ibn 'Abbas, through Hakim ibn Jubayr from Sa'id ibn Jubayr: the Qur'an came down whole on the Night of Decree from the highest heaven to the lowest, then was divided across the years, and he recited this verse.",
            "bn": "আয়াতের দ্বিতীয় অংশ, বিমাওয়াকিইন নুজুম, নিয়েও প্রথম অংশের মতোই মতভেদ হয়েছে। তাবারী পক্ষগুলো একে একে উল্লেখ করেন। প্রথম পক্ষ নুজুম বলতে বোঝে কুরআনের অংশগুলো, কারণ কুরআন রাসূলুল্লাহ ﷺ-এর উপর নেমেছে নুজুমান, অর্থাৎ আলাদা আলাদা কিস্তিতে। তিনি যাঁদের কথা আনেন, তাঁদের একজন ইবন আব্বাস (রাঃ)। বর্ণনাটি হাকীম ইবন জুবাইরের মাধ্যমে সাঈদ ইবন জুবাইর থেকে। তাতে আছে, কুরআন কদরের রাতে সর্বোচ্চ আসমান থেকে দুনিয়ার আসমানে একসঙ্গে নেমেছে, তারপর বছরের পর বছর ভাগে ভাগে এসেছে। এরপর তিনি এই আয়াত তিলাওয়াত করেন।"
          },
          {
            "en": "Other reports in this line vary the detail. 'Ikrima, in at-Tabari, says Allah sent the Qur'an down in nujum of three, four and five verses; Mujahid, through another chain, says the phrase means the muhkam of the Qur'an. Ibn Kathir relays from ad-Dahhak, from Ibn 'Abbas, that the scribe-angels passed it to Jibril over twenty nights and Jibril brought it to Muhammad ﷺ over twenty years. Al-Qurtubi gives a chain of Abu Bakr al-Anbari through al-Kalbi: five verses at a time, fewer and more. These are reports with their chains, recorded as reports, and nothing here is built on their details.",
            "bn": "এই ধারার অন্য বর্ণনাগুলোতে খুঁটিনাটি আলাদা। তাবারীর বর্ণনায় ইকরিমা বলেন, আল্লাহ কুরআন নাযিল করেছেন তিনটি, চারটি বা পাঁচটি আয়াতের কিস্তিতে। অন্য এক সনদে মুজাহিদ বলেন, এর অর্থ কুরআনের মুহকাম অংশ। ইবন কাসীর দাহহাকের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, লেখক ফেরেশতারা বিশ রাতে তা জিবরীল (আঃ)-কে পৌঁছে দেন, আর জিবরীল (আঃ) বিশ বছরে তা মুহাম্মাদ ﷺ-এর কাছে নিয়ে আসেন। কুরতুবী আবু বকর আনবারীর একটি সনদ আনেন কালবীর মাধ্যমে: পাঁচ আয়াত করে, কখনো কম, কখনো বেশি। এগুলো সনদসহ বর্ণনা, বর্ণনা হিসেবেই উল্লেখ করা হলো। এদের খুঁটিনাটির উপর এখানে কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Stars Drop From Sight",
          "bn": "যেখানে তারা চোখের আড়ালে যায়"
        },
        "p": [
          {
            "en": "The next side reads the words as the stars of the sky. Mujahid, in at-Tabari, says: in the sky, and it is said, their rising and falling places; Qatada says, their masaqit, the places where they fall. At-Tabari judges this the soundest view, from the word itself: mawaqi' is the plural of mawqi', a form from waqa'a, to fall, so its most evident sense is the places where the stars drop and vanish. Ibn Kathir notes that al-Hasan and Qatada said the same, and that at-Tabari chose it.",
            "bn": "পরের পক্ষ শব্দগুলোকে পড়ে আকাশের তারা হিসেবে। তাবারীর বর্ণনায় মুজাহিদ বলেন: আকাশে, আর বলা হয়, তাদের উদয় ও পতনের জায়গা। কাতাদা বলেন, মাসাকিত, অর্থাৎ যেখানে তারা পড়ে যায়। তাবারী এই মতকেই সবচেয়ে সঠিক মনে করেন, আর যুক্তি নেন শব্দ থেকেই। মাওয়াকি হলো মাওকি-এর বহুবচন, যা এসেছে ওয়াকাআ থেকে, যার অর্থ পড়া। তাই এর সবচেয়ে স্পষ্ট অর্থ, যেখানে তারারা নেমে গিয়ে অদৃশ্য হয়। ইবন কাসীর জানান, হাসান ও কাতাদাও তা-ই বলেছেন, আর তাবারী এটিই বেছে নিয়েছেন।"
          },
          {
            "en": "As-Sa'di takes this line: Allah swore by the stars and their falling places where they set, and by the events He brings about at those times that point to His greatness, His grandeur and His oneness. Ma'arif al-Qur'an sets the verse beside 53:1, by the star when it goes down, where the oath is also tied to a star's descent. When the stars set, it says, their work seems cut off from the horizon and we watch them vanish; that is a proof of their perishability and their dependence on divine power.",
            "bn": "সা'দী এই ধারাই নেন। আল্লাহ শপথ করেছেন তারাদের আর তাদের অস্ত যাওয়ার জায়গাগুলোর। সেই সঙ্গে সেই সময়গুলোতে তিনি যেসব ঘটনা ঘটান, যা তাঁর মহত্ত্ব, গৌরব আর একত্বের প্রমাণ দেয়, সেগুলোরও। মাআরিফুল কুরআন আয়াতটিকে রাখে ৫৩:১ আয়াতের পাশে: শপথ তারার, যখন তা অস্ত যায়। সেখানেও শপথ বাঁধা তারার নেমে যাওয়ার সঙ্গে। তার ব্যাখ্যায়, তারা যখন অস্ত যায়, দিগন্ত থেকে তাদের কাজ যেন বন্ধ হয়ে যায়, আর আমরা তাদের হারিয়ে যেতে দেখি। এটিই প্রমাণ যে তারা নশ্বর, আর আল্লাহর কুদরতের মুখাপেক্ষী।"
          }
        ]
      },
      {
        "h": {
          "en": "Stations, Scattering and Rain",
          "bn": "মনযিল, বিক্ষিপ্ত হওয়া আর বৃষ্টি"
        },
        "p": [
          {
            "en": "At-Tabari's list goes on. A further side, from Qatada through Ma'mar, reads the words as manazil an-nujum, the stations of the stars; al-Qurtubi and al-Baghawi give the same from 'Ata' ibn Abi Rabah. Another, from al-Hasan through Qatada, takes them as the stars' inkidar and intithar on the Day of Resurrection, their dimming and scattering when the Hour comes. Al-Qurtubi and al-Baghawi report al-Hasan's view in the same two words.",
            "bn": "তাবারীর তালিকা এখানেই শেষ নয়। আরেক পক্ষ, মা'মারের মাধ্যমে কাতাদা থেকে, শব্দগুলোকে পড়ে মানাযিলুন নুজুম হিসেবে, অর্থাৎ তারাদের মনযিল। কুরতুবী ও বাগাভী একই কথা এনেছেন আতা ইবন আবী রাবাহ থেকে। আরেক পক্ষ, কাতাদার মাধ্যমে হাসান থেকে, এর অর্থ নেয় কিয়ামতের দিন তারাদের ইনকিদার ও ইনতিসার, অর্থাৎ নিষ্প্রভ হয়ে যাওয়া আর ছড়িয়ে পড়া। কুরতুবী ও বাগাভীও হাসানের মত একই দুই শব্দে উল্লেখ করেন।"
          },
          {
            "en": "Ad-Dahhak, in Ibn Kathir and al-Qurtubi, reads the words as the anwa', the star-settings to which people before Islam credited the rain, saying when it fell: we were rained on by the naw' of such and such. Ibn Kathir returns to that habit of speech when he reaches 56:82, which has its own place. And 56:81, which asks whether it is this discourse that people take lightly, is likewise left for its own article.",
            "bn": "ইবন কাসীর ও কুরতুবীর বর্ণনায় দাহহাক শব্দগুলোকে পড়েন আনওয়া হিসেবে। ইসলামের আগে মানুষ তারাদের অস্ত যাওয়াকে বৃষ্টির কারণ মনে করত। বৃষ্টি হলে বলত: অমুক নাওয়ের কারণে আমাদের উপর বৃষ্টি হয়েছে। ৫৬:৮২ আয়াতে পৌঁছে ইবন কাসীর এই কথার ধরনে আবার ফেরেন, আর সে আয়াতের আলোচনা তার নিজের জায়গায়। ৫৬:৮১ আয়াত প্রশ্ন করে, তোমরা কি এই বাণীকেই তুচ্ছ জ্ঞান করছ? সেটির জন্যও আলাদা লেখা থাকবে।"
          },
          {
            "en": "The word itself was read in two ways. Al-Baghawi reports that Hamza and al-Kisa'i read bi-mawqi'i, in the singular, and the others bi-mawaqi'i, in the plural. At-Tabari gives the singular to most of the readers of Kufa and the plural to most of Medina and Basra and some Kufans. He then rules that both are well-known readings with the same meaning, so that whoever recites either is correct. The dispute over the sense does not hang on the reading.",
            "bn": "শব্দটি নিজেও দুইভাবে পড়া হয়েছে। বাগাভী জানান, হামযা ও কিসাঈ পড়েছেন বিমাওকিই, একবচনে, আর বাকিরা বিমাওয়াকিই, বহুবচনে। তাবারী একবচনের পাঠ দেন কুফার অধিকাংশ কারীকে, আর বহুবচনের পাঠ মদীনা, বসরা ও কুফার কিছু কারীকে। এরপর তিনি রায় দেন, দুটোই পরিচিত কিরাআত, অর্থ একই। যিনি যেটাই পড়ুন, ঠিক পড়েছেন। অর্থ নিয়ে যে মতভেদ, তা এই পাঠভেদের উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up, Then Reading",
          "bn": "আকাশ দেখে, তারপর তিলাওয়াত"
        },
        "p": [
          {
            "en": "No hadith in the fetched commentaries is attached to this verse, and the sources give no occasion of revelation for it. What they hand the reader is a set of readings, held by named scholars, that differ on what la does and on which stars are meant; most read the verse as opening an oath whose answer is the Qur'an. The charges they mention, magic, poetry and soothsaying, were made by those who rejected the Book when it came down; the verse licenses nothing against any living person or community.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তাতে এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত নেই, আর নাযিলের কোনো উপলক্ষও উৎসগুলো উল্লেখ করেনি। উৎসগুলো পাঠকের হাতে দেয় কিছু ব্যাখ্যা, যার প্রতিটি নির্দিষ্ট আলিমের নামে। লা কী কাজ করছে আর কোন তারার কথা বলা হচ্ছে, তা নিয়ে তাঁরা ভিন্নমত। তবে অধিকাংশের মতে আয়াতটি এমন শপথ শুরু করছে, যার জবাব কুরআন। জাদু, কবিতা আর গণকের কথা, এই অভিযোগগুলো তুলেছিল তারা, যারা নাযিলের সময় কিতাবকে প্রত্যাখ্যান করেছিল। আয়াতটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "What remains is a practice within reach. The command just before, glorify the name of your Lord, is followed by an oath by what goes down, and as most read it, the oath is sworn for a Book. Al-Qurtubi's phrase gives its purpose: so that they would reflect on it. A reader can keep that order. Look at a sky in which each light sets in its time, glorify the One who keeps it, then open the Qur'an expecting a word its Speaker thought worthy of an oath.",
            "bn": "যা থাকে, তা হাতের নাগালের একটি অভ্যাস। ঠিক আগের হুকুম, তোমার রবের নামের তাসবীহ পড়ো, তার পরেই আসে যা নেমে যায় তার নামে শপথ। আর অধিকাংশের ব্যাখ্যায় শপথটা করা হয়েছে এক কিতাবের জন্য। কুরতুবীর কথায় তার উদ্দেশ্য স্পষ্ট: যাতে তারা এ নিয়ে চিন্তা করে। পাঠক এই ক্রমটা ধরে রাখতে পারেন। এমন আকাশের দিকে তাকান, যেখানে প্রতিটি আলো নিজের সময়ে অস্ত যায়। যিনি তা ধরে রেখেছেন তাঁর তাসবীহ পড়ুন। তারপর কুরআন খুলুন এই প্রত্যাশা নিয়ে যে, এ এমন বাণী যার জন্য তার বক্তা শপথ করেছেন।"
          }
        ]
      }
    ]
  },
  "56:77": {
    "sections": [
      {
        "h": {
          "en": "Where the Oath Lands",
          "bn": "শপথ যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Innahu la-qur'anun karim: indeed, it is a noble Qur'an. Three Arabic words, and they arrive at the end of a build-up. In 56:75 Allah swears by the places where the stars set, and in 56:76 He says that this is a mighty oath, if only you knew. Ma'arif al-Qur'an sets out the structure plainly: verses 75 and 76 are the oath, and the set of verses beginning here is its subject, the jawab al-qasam, the thing the oath is sworn to establish. This verse is where the whole oath comes to rest.",
            "bn": "ইন্নাহু লা-কুরআনুন কারীম: নিশ্চয়ই এ সম্মানিত কুরআন। আরবিতে মাত্র তিনটি শব্দ, কিন্তু আসে লম্বা এক প্রস্তুতির শেষে। ৫৬:৭৫ আয়াতে আল্লাহ তারকারাজির অস্ত যাওয়ার জায়গাগুলোর শপথ করেন। ৫৬:৭৬ আয়াতে বলেন, তোমরা যদি জানতে, এ এক বড় শপথ। মাআরিফুল কুরআন গঠনটা সোজা করে বুঝিয়ে দেয়। ৭৫ ও ৭৬ নম্বর আয়াত হলো শপথ, আর এখান থেকে শুরু হওয়া আয়াতগুলো তার বিষয়বস্তু, যাকে বলে জাওয়াবুল কাসাম। অর্থাৎ যে কথা প্রতিষ্ঠা করতে শপথটা করা হয়েছে। পুরো শপথ এসে থামে এই আয়াতে।"
          },
          {
            "en": "At-Tabari restates the whole in a single sentence: Allah, exalted be His mention, says, I swear by the positions of the stars that this Qur'an is a noble Qur'an. He adds a note on the first word: the ha in innahu, the it, refers to the Qur'an. Al-Baghawi says the same in his own terms. Innahu, he writes, means this Book, and it is mawdi' al-qasam, the point the oath is aimed at. As-Sa'di names what is sworn to as the affirming of the Qur'an: that it is true, with no doubt in it and no uncertainty touching it.",
            "bn": "তাবারী পুরো কথাটা এক বাক্যে বলে দেন। আল্লাহ বলছেন, আমি নক্ষত্রের অবস্থানস্থলের শপথ করছি যে এই কুরআন সম্মানিত কুরআন। প্রথম শব্দটি নিয়ে তিনি একটি টীকাও দেন: ইন্নাহু শব্দের 'হু' সর্বনামটি কুরআনকে বোঝায়। বাগাভীও একই কথা বলেন নিজের ভাষায়। তাঁর মতে ইন্নাহু মানে এই কিতাব, আর এটাই মাওদিউল কাসাম, শপথের লক্ষ্য। সা'দী শপথের বিষয়কে বলেন কুরআনের সত্যতা প্রতিষ্ঠা। কুরআন সত্য, তাতে কোনো সন্দেহ নেই, কোনো দ্বিধাও তাকে ছুঁতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verses Cut Alike",
          "bn": "একই ছাঁচে দুই আয়াত"
        },
        "p": [
          {
            "en": "Set 56:76 beside 56:77 and the two are built on one frame. Wa-innahu la-qasamun ... 'azim: and it is a mighty oath. Innahu la-qur'anun karim: it is a noble Qur'an. Each opens with innahu, each carries the stressing la- on its noun, and each closes on an adjective of worth. Ibn Kathir draws the line between them in a sentence: this is a great vow that Allah is making, and if you knew the greatness of the vow, you would know the greatness of what the vow is about. The weight of the oath is meant to be felt in its answer.",
            "bn": "৫৬:৭৬ আর ৫৬:৭৭ পাশাপাশি রাখলে দেখা যায়, দুটি একই ছাঁচে গড়া। ওয়া ইন্নাহু লা-কাসামুন ... আযীম: আর নিশ্চয়ই এ বড় শপথ। ইন্নাহু লা-কুরআনুন কারীম: নিশ্চয়ই এ সম্মানিত কুরআন। দুটোই শুরু হয় ইন্নাহু দিয়ে, দুটোরই বিশেষ্যের আগে জোর দেওয়ার 'লা', আর দুটোই শেষ হয় মর্যাদা বোঝানো এক বিশেষণে। ইবন কাসীর এক বাক্যে দুটোকে জুড়ে দেন। আল্লাহ এখানে এক মহা শপথ করছেন। শপথটা কত বড় তা জানলে তোমরা বুঝতে, যে বিষয়ে শপথ, সেটা কত বড়। শপথের ভারটা আসলে টের পাওয়া যায় তার জবাবে।"
          },
          {
            "en": "The link shows in the Arabic of Ibn Kathir too. He glosses the verse as: this Qur'an revealed to Muhammad ﷺ is kitabun 'azim, a mighty Book, using for the Book the very adjective 56:76 gave the oath. Al-Qurtubi's entry opens with two remarks on that mighty oath. One, which he attributes to Ibn 'Abbas and others, takes the pronoun to mean the Qur'an, so that it is the Qur'an that is the mighty oath; the other says that what Allah swears by is mighty. He then calls innahu la-qur'anun karim the naming of what is sworn to.",
            "bn": "ইবন কাসীরের আরবি ভাষ্যেও যোগসূত্রটা চোখে পড়ে। তিনি আয়াতের ব্যাখ্যা করেন এভাবে: মুহাম্মাদ ﷺ-এর উপর নাজিল হওয়া এই কুরআন কিতাবুন আযীম, এক মহান কিতাব। ৫৬:৭৬ আয়াত শপথকে যে বিশেষণ দিয়েছিল, কিতাবের জন্য তিনি ঠিক সেটাই ব্যবহার করেন। কুরতুবীর আলোচনা শুরু হয় সেই বড় শপথ নিয়ে দুটি মন্তব্য দিয়ে। একটি মত তিনি ইবন আব্বাস ও অন্যদের নামে আনেন: সর্বনামটি কুরআনকে বোঝায়, অর্থাৎ কুরআনই সেই বড় শপথ। অন্য মত হলো, আল্লাহ যার শপথ করেন তা-ই বড়। এরপর তিনি ইন্নাহু লা-কুরআনুন কারীমকে বলেন শপথের বিষয়ের উল্লেখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering the Charges Made",
          "bn": "অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the oath as a rebuttal before it is a statement. The la in fala uqsimu, he says, is not an extra letter without meaning, as some commentators hold; it opens an oath whose point is a denial. The sense becomes: No, I swear by the positions of the stars, the matter is not as you claim about the Qur'an, that it comes of magic or sorcery; rather it is an honourable Qur'an. He cites Ibn Jarir reporting some scholars of Arabic: fala means the matter is not as you have claimed, and then the oath is renewed.",
            "bn": "ইবন কাসীরের পাঠে শপথটা আগে প্রতিবাদ, তারপর ঘোষণা। ফালা উকসিমু-র 'লা' তাঁর মতে অর্থহীন বাড়তি অক্ষর নয়, যদিও কিছু তাফসীরকার তা-ই বলেন। এখানে 'লা' দিয়ে এমন শপথ শুরু হয়েছে, যার মূল কথাই অস্বীকার। তখন অর্থ দাঁড়ায়: না, নক্ষত্রের অবস্থানস্থলের শপথ করে বলছি, তোমরা কুরআনকে জাদু বা জাদুবিদ্যার ফল বলে যে দাবি করো, ব্যাপারটা তেমন নয়। বরং এ সম্মানিত কুরআন। তিনি ইবন জারীরের সূত্রে কিছু আরবি ভাষাবিদের মতও আনেন: ফালা মানে, তোমরা যা দাবি করেছ, ব্যাপারটা তেমন নয়। তারপর নতুন করে শপথ শুরু হয়।"
          },
          {
            "en": "Al-Qurtubi lists what karim is set against: the Qur'an is not sihr, magic; not kahana, soothsaying; and not muftara, something fabricated. Ma'arif al-Qur'an says the verse refutes the pagans' assumption that a human being forged the Book, or that it is speech inspired by the devil. Ibn Kathir, reaching 56:80 in the same passage, adds poetry: a revelation from the Lord of all that exists, not magic, sorcery or poetry as they say. Each commentator names the charge in his own words, and the verse answers every one of them with a single adjective.",
            "bn": "কারীম শব্দটি কীসের বিপরীতে দাঁড়িয়ে, কুরতুবী তার তালিকা দেন। কুরআন সিহর বা জাদু নয়, কাহানা বা গণকের কথা নয়, মুফতারা বা বানানো কথাও নয়। মাআরিফুল কুরআন বলে, মুশরিকদের ধারণা ছিল কোনো মানুষ এ কিতাব বানিয়েছে, কিংবা এটা শয়তানের প্ররোচিত কথা। আয়াতটি সেই ধারণা খণ্ডন করে। একই আলোচনায় ৫৬:৮০ আয়াতে পৌঁছে ইবন কাসীর কবিতার কথাও যোগ করেন। এটা জগৎসমূহের রবের পক্ষ থেকে নাজিল হওয়া বাণী, তারা যেমন বলে তেমন জাদু, জাদুবিদ্যা বা কবিতা নয়। প্রত্যেক তাফসীরকার অভিযোগটা বলেন নিজের ভাষায়। আয়াত সবগুলোর জবাব দেয় একটি বিশেষণে।"
          },
          {
            "en": "These were the charges made against the Qur'an by those who rejected it when it came down, and the commentators name them to show what the oath answers. The verse speaks only of what it names. It licenses nothing against any living person or community, and gives no one a warrant to treat a questioner or a doubter today as the target of these lines. What it hands the reader is a claim about the Book, made with the weight of an oath, and not a verdict on people. The rest of this article stays with that claim.",
            "bn": "নাজিলের সময় যারা কুরআনকে প্রত্যাখ্যান করেছিল, এগুলো ছিল তাদের তোলা অভিযোগ। শপথটা কীসের জবাব, তা দেখাতেই তাফসীরকারেরা অভিযোগগুলোর নাম নেন। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কেউ প্রশ্ন তুললে বা সন্দেহ করলে তাকে এই আয়াতের নিশানা বানানোর অধিকারও কাউকে দেয় না। পাঠকের হাতে আয়াতটি তুলে দেয় কিতাব সম্পর্কে একটি দাবি, শপথের ভার দিয়ে বলা। মানুষের উপর কোনো রায় নয়। এই লেখার বাকিটা সেই দাবি নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Karim as Rank and Honour",
          "bn": "কারীম মানে মর্যাদা"
        },
        "p": [
          {
            "en": "What does karim mean here? The commentators give more than one answer, and they are best heard one at a time. A first group of glosses speaks of rank. Ibn Kathir, as already seen, says kitabun 'azim, a mighty Book, and the English abridgement renders it a Glorious Book. Al-Baghawi says 'azizun mukram, mighty and held in honour, and gives the reason in a clause: because it is the speech of Allah. Ma'arif al-Qur'an calls it a noble and glorious Book. In each of these, karim names the Qur'an's standing, what it is worth and how high it sits.",
            "bn": "এখানে কারীম মানে কী? তাফসীরকারেরা একাধিক উত্তর দেন, আর সেগুলো একটা একটা করে শোনাই ভালো। প্রথম দলের ব্যাখ্যা মর্যাদা নিয়ে। ইবন কাসীর বলেন কিতাবুন আযীম, মহান কিতাব, যা আগেই দেখা গেছে। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে আছে গৌরবময় কিতাব। বাগাভী বলেন আযীযুন মুকরাম, প্রবল এবং সম্মানিত। কারণটাও তিনি এক কথায় দেন: কারণ এটা আল্লাহর কালাম। মাআরিফুল কুরআন একে বলে সম্মানিত ও গৌরবময় কিতাব। এই প্রতিটি ব্যাখ্যায় কারীম শব্দ কুরআনের অবস্থান বোঝায়, তার মূল্য কত আর তার আসন কত উঁচু।"
          },
          {
            "en": "Al-Qurtubi gathers several of these into one line. After setting karim against magic, soothsaying and fabrication, he goes on: rather it is a Qur'an karim, mahmud, noble and praised, which Allah made a miracle for His Prophet ﷺ. Here the honour is tied to the Qur'an's function as a sign, the proof given to the Messenger. Read together, these glosses describe a Book that deserves esteem because of whose speech it is and what it was sent to prove. None of them is a statement about what the Qur'an gives; that comes in the next set.",
            "bn": "কুরতুবী এগুলোর কয়েকটাকে একটি বাক্যে জড়ো করেন। কারীমকে জাদু, গণকের কথা আর বানানো কথার বিপরীতে দাঁড় করিয়ে তিনি বলেন, বরং এ কুরআন কারীম ও মাহমূদ, সম্মানিত ও প্রশংসিত। আল্লাহ একে তাঁর নবী ﷺ-এর মুজিযা বানিয়েছেন। এখানে সম্মান জুড়ে আছে নিদর্শন হিসেবে কুরআনের ভূমিকার সঙ্গে, রাসূলকে দেওয়া প্রমাণ হিসেবে। একসঙ্গে পড়লে এই ব্যাখ্যাগুলো এমন এক কিতাবের ছবি আঁকে, যা সম্মান পাওয়ার যোগ্য। কারণ এটা কার কালাম, আর কী প্রমাণ করতে পাঠানো। কুরআন কী দেয়, সে কথা এদের কোনোটাতেই নেই। সেটা আসে পরের দলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Karim as Abundant Giving",
          "bn": "কারীম মানে অঢেল দান"
        },
        "p": [
          {
            "en": "A second group of glosses reads karim as generosity. As-Sa'di says it means kathir al-khayr, abundant in good, and ghazir al-'ilm, copious in knowledge, and then widens the claim: every good and every knowledge is drawn from the Book of Allah and derived from it. The Muyassar uses nearly the same words. This Qur'an revealed to Muhammad ﷺ, it says, is 'azim al-manafi', great in its benefits, kathir al-khayr, abundant in good, and ghazir al-'ilm, copious in knowledge. In this reading the noble Book is the one that gives, and gives much.",
            "bn": "দ্বিতীয় দলের ব্যাখ্যায় কারীম মানে দানশীলতা। সা'দী বলেন, এর অর্থ কাসীরুল খাইর, অনেক কল্যাণের অধিকারী, আর গাযীরুল ইলম, অগাধ জ্ঞানের ভাণ্ডার। তারপর দাবিটা তিনি আরও বড় করেন: সব কল্যাণ আর সব জ্ঞান আল্লাহর কিতাব থেকেই নেওয়া হয়, তা থেকেই বের করে আনা হয়। মুয়াসসারও প্রায় একই শব্দ ব্যবহার করে। মুহাম্মাদ ﷺ-এর উপর নাজিল হওয়া এই কুরআন আযীমুল মানাফি, উপকারে মহান। কাসীরুল খাইর, কল্যাণে ভরপুর। গাযীরুল ইলম, জ্ঞানে অগাধ। এই পাঠে সম্মানিত কিতাব সেটাই, যে দেয়, আর অনেক দেয়।"
          },
          {
            "en": "Al-Baghawi, after his gloss of honour, reports a second view from some of ahl al-ma'ani, the scholars of meanings: al-karim is that whose nature is to give much good. So in his short entry both families stand together, honour first and giving second, with the second carried by a named group of scholars. Al-Qurtubi has a gloss of the same kind among his reports: karim because of the noble qualities of character and the meanings of things it contains. Here the generosity is in its content, in what a reader finds when the Book is opened.",
            "bn": "বাগাভী সম্মানের ব্যাখ্যা দেওয়ার পর আহলুল মাআনী, অর্থাৎ অর্থবিশারদ কিছু আলেমের আরেকটি মত আনেন। আল-কারীম সেই, যার স্বভাবই অনেক কল্যাণ দেওয়া। তাই তাঁর ছোট্ট আলোচনাতেই দুই দল পাশাপাশি দাঁড়িয়ে। আগে সম্মান, পরে দান, আর দ্বিতীয়টা এসেছে একদল আলেমের নামে। কুরতুবীর বর্ণিত মতগুলোর মধ্যেও এই ধরনের একটি ব্যাখ্যা আছে। কারীম, কারণ এতে আছে উত্তম চরিত্রের কথা আর নানা বিষয়ের গভীর অর্থ। এখানে দানশীলতা তার বিষয়বস্তুতে। কিতাব খুললে পাঠক যা পায়, তাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured in Whose Eyes",
          "bn": "সম্মান কার কাছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a dimension the others do not: karim to whom. The Qur'an, he writes, is karim 'ala al-mu'minin, honoured among the believers, because it is the speech of their Lord and the healing of their breasts. And it is karim 'ala ahl al-sama', honoured among the people of heaven, because it is the revelation of their Lord and His wahy. So the honour is not only a quality the Book holds in itself. It is also the regard in which two communities hold it, one on earth and one above, each for its own reason.",
            "bn": "কুরতুবী এমন একটা দিক যোগ করেন, যা অন্যদের লেখায় নেই: কারীম, কিন্তু কার কাছে? তিনি বলেন, কুরআন মুমিনদের কাছে সম্মানিত। কারণ এটা তাদের রবের কালাম, তাদের অন্তরের শিফা। আবার আসমানবাসীদের কাছেও সম্মানিত। কারণ এটা তাদের রবের নাজিল করা বাণী, তাঁর ওহি। তাই সম্মান শুধু কিতাবের নিজের ভেতরের কোনো গুণ নয়। দুটি দল একে যে চোখে দেখে, সেটাও এই সম্মানের অংশ। একটি দল জমিনে, অন্যটি উপরে, আর প্রত্যেকের কারণ আলাদা।"
          },
          {
            "en": "He then lists further views, each introduced with qila, it is said. One: karim because it honours the one who memorises it and magnifies the one who recites it. Another: karim meaning not created. He reports the second without developing it, and this article does the same. The first turns the word around. Elsewhere the reader honours the Book; in this gloss the Book honours its reader. Al-Qurtubi gives no ranking among these views, and his qila marks each as a report he is passing on, not a conclusion he is drawing.",
            "bn": "এরপর তিনি আরও কয়েকটি মত আনেন, প্রতিটির শুরুতে 'কীলা', অর্থাৎ বলা হয়েছে। একটি মত: কারীম, কারণ যে একে মুখস্থ রাখে, এ তাকে সম্মানিত করে, আর যে তিলাওয়াত করে, তাকে মর্যাদা দেয়। আরেকটি মত: কারীম মানে যা সৃষ্ট নয়। দ্বিতীয় মতটি তিনি বিস্তারিত না করে শুধু উল্লেখ করেন, এই লেখাও তাই করছে। প্রথম মতটি শব্দের দিক উল্টে দেয়। অন্য জায়গায় পাঠক কিতাবকে সম্মান করে। এই ব্যাখ্যায় কিতাব সম্মান দেয় পাঠককে। মতগুলোর মধ্যে কুরতুবী কোনো ক্রম ঠিক করেন না। 'কীলা' দিয়ে বোঝান, এগুলো তাঁর বর্ণনা করা মত, তাঁর টানা সিদ্ধান্ত নয়।"
          },
          {
            "en": "So the word stands with its glosses around it: mighty and glorious in Ibn Kathir; mighty, honoured and generous in al-Baghawi; abundant in good and copious in knowledge in as-Sa'di and the Muyassar; noble and glorious in Ma'arif al-Qur'an; and in al-Qurtubi praised, a miracle, honoured among believers and the people of heaven, rich in noble character, ennobling its bearer. The commentators do not set these against one another, and this article does not choose among them. Each is a door into the one word, and the word is wide enough to hold them all.",
            "bn": "তাহলে শব্দটি দাঁড়িয়ে আছে তার ব্যাখ্যাগুলো চারপাশে নিয়ে। ইবন কাসীরের কাছে মহান ও গৌরবময়। বাগাভীর কাছে প্রবল, সম্মানিত, দানশীল। সা'দী আর মুয়াসসারের কাছে কল্যাণে ভরপুর, জ্ঞানে অগাধ। মাআরিফুল কুরআনের কাছে সম্মানিত ও গৌরবময়। আর কুরতুবীর কাছে প্রশংসিত, মুজিযা, মুমিন ও আসমানবাসীদের কাছে সম্মানিত, উত্তম চরিত্রের কথায় সমৃদ্ধ, ধারককে মর্যাদা দানকারী। তাফসীরকারেরা এগুলোকে পরস্পরের বিরুদ্ধে দাঁড় করান না। এই লেখাও এদের মধ্যে কোনোটাকে বেছে নেয় না। প্রতিটি ব্যাখ্যা একই শব্দে ঢোকার একেকটি দরজা, আর শব্দটি এত প্রশস্ত যে সবগুলোই তাতে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept, Then Sent Down",
          "bn": "সংরক্ষিত, তারপর নাজিল"
        },
        "p": [
          {
            "en": "The sentence does not stop at karim. The next verses go on to say where this Qur'an is kept: fi kitabin maknun, in a protected Book, of which 56:79 then speaks further, and in 56:80 that it is a revelation from the Lord of the worlds. Ma'arif al-Qur'an reads the protected Book as the Preserved Tablet. The Muyassar describes it as a book guarded and hidden from the eyes of creatures, the book that is in the hands of the angels. The commentators' discussion of 56:79 and its words belongs to that verse, and this article does not take it up.",
            "bn": "বাক্যটি কারীম শব্দে এসে থেমে যায় না। পরের আয়াতগুলো বলে এই কুরআন কোথায় রাখা আছে: ফী কিতাবিম মাকনূন, সুরক্ষিত এক কিতাবে। ৫৬:৭৯ আয়াত সে বিষয়ে আরও কথা বলে। আর ৫৬:৮০ আয়াত বলে, এটা জগৎসমূহের রবের পক্ষ থেকে নাজিল হওয়া। মাআরিফুল কুরআন সুরক্ষিত কিতাব বলতে লাওহে মাহফূজ বোঝে। মুয়াসসারের বর্ণনায় সেটি এমন কিতাব, যা সংরক্ষিত, সৃষ্টির চোখের আড়ালে লুকানো, ফেরেশতাদের হাতে থাকা কিতাব। ৫৬:৭৯ আয়াত আর তার শব্দগুলো নিয়ে তাফসীরকারদের আলোচনা সেই আয়াতেরই বিষয়। এই লেখা সেখানে যাচ্ছে না।"
          },
          {
            "en": "No hadith in the tafsir texts consulted for this verse is attached to it. The one Prophetic report in Ibn Kathir's passage, the narration of Zayd ibn Khalid about the morning after rain at al-Hudaybiyah, belongs to his explanation of 56:82, and the words of 'A'ishah he quotes are given only to illustrate an Arabic usage of la. Neither is cited here as bearing on 56:77. No occasion of revelation is given for the verse in these sources either. Its setting is its place in the passage: the answer to an oath, between the stars and the protected Book.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতেই এর সঙ্গে কোনো হাদিস জোড়া হয়নি। ইবন কাসীরের আলোচনায় হাদিস একটিই: হুদাইবিয়ায় বৃষ্টির রাতের পরের সকাল নিয়ে যায়েদ ইবন খালিদ (রাঃ)-এর বর্ণনা। তবে সেটা তাঁর ৫৬:৮২ আয়াতের ব্যাখ্যার অংশ। আর আয়িশা (রাঃ)-এর যে কথা তিনি উদ্ধৃত করেন, তা শুধু আরবিতে 'লা' শব্দের এক ব্যবহার বোঝাতে। ৫৬:৭৭ আয়াতের প্রসঙ্গে এর কোনোটাই এখানে আনা হচ্ছে না। এসব সূত্রে আয়াতটির কোনো শানে নুযূলও দেওয়া নেই। এর প্রেক্ষাপট হলো এই অংশে এর জায়গা: একটি শপথের জবাব, তারকারাজি আর সুরক্ষিত কিতাবের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Esteem That Opens the Book",
          "bn": "যে সম্মান কিতাব খোলায়"
        },
        "p": [
          {
            "en": "The two families of glosses ask different things of a reader, and the verse's one word asks both. If karim is rank, the Qur'an is to be approached as one approaches something high: with care, with attention, with the sense that these are the words of the Lord of the worlds. If karim is generosity, the Qur'an is to be approached as one approaches a generous giver: expecting to be given, coming back again, asking for more. A reader who keeps only the first may honour a Book he rarely opens. A reader who keeps only the second may take from it without regard.",
            "bn": "ব্যাখ্যার দুই দল পাঠকের কাছে দুই রকম জিনিস চায়, আর আয়াতের একটি শব্দ চায় দুটোই। কারীম যদি মর্যাদা হয়, তবে কুরআনের কাছে যেতে হবে উঁচু কোনো কিছুর কাছে যাওয়ার মতো করে। যত্ন নিয়ে, মনোযোগ দিয়ে, এই বোধ নিয়ে যে এগুলো জগৎসমূহের রবের কথা। কারীম যদি দানশীলতা হয়, তবে যেতে হবে দাতার কাছে যাওয়ার মতো করে। কিছু পাওয়ার আশা নিয়ে, বারবার ফিরে এসে, আরও চেয়ে। যে শুধু প্রথমটা রাখে, সে এমন কিতাবকে সম্মান করতে পারে, যা সে কমই খোলে। যে শুধু দ্বিতীয়টা রাখে, সে সম্মান ছাড়াই তা থেকে নিতে পারে।"
          },
          {
            "en": "As-Sa'di's line is worth carrying away: every good and every knowledge is drawn from the Book of Allah. That is a claim about where to look. And al-Qurtubi's gloss turns the relation round once more: the Book honours the one who memorises it and magnifies the one who recites it. A mighty oath was sworn to say this Qur'an is karim. The passage then asks, at 56:81, whether it is to this discourse that people are indifferent. The question can be put to oneself before any other: is my own regard for the Book, and my own use of it, worthy of what was sworn?",
            "bn": "সা'দীর একটি কথা মনে রেখে দেওয়ার মতো: সব কল্যাণ আর সব জ্ঞান আল্লাহর কিতাব থেকেই নেওয়া। কোথায় খুঁজতে হবে, এ তারই দাবি। আর কুরতুবীর বর্ণিত ব্যাখ্যা সম্পর্কটা আরেকবার উল্টে দেয়: যে কুরআন মুখস্থ রাখে, কুরআন তাকে সম্মানিত করে। যে তিলাওয়াত করে, তাকে মর্যাদা দেয়। এই কুরআন কারীম, এ কথা বলতে বড় এক শপথ করা হয়েছে। এরপর ৫৬:৮১ আয়াতে প্রশ্ন আসে, তবুও কি তোমরা এ বাণীকে তুচ্ছ মনে করছ? প্রশ্নটা অন্য কারও আগে নিজেকেই করা যায়। কিতাবের প্রতি আমার সম্মান আর তার সঙ্গে আমার ব্যবহার কি সেই শপথের যোগ্য?"
          }
        ]
      }
    ]
  },
  "56:79": {
    "sections": [
      {
        "h": {
          "en": "From the Oath to the Touch",
          "bn": "শপথ থেকে স্পর্শের প্রশ্নে"
        },
        "p": [
          {
            "en": "The verse belongs to the answer of an oath. In 56:75 and 56:76 Allah swears by the setting places of the stars, an oath He calls great, if you only knew. 56:77 gives what is sworn to: this is a noble Qur'an. 56:78 places it in a kitab maknun, a guarded Book. Then come four Arabic words, la yamassuhu illa al-mutahharun: none touches it except the purified. 56:80 completes the description: a revelation from the Lord of the worlds. The word karim has its own article; here the subject is the touch.",
            "bn": "আয়াতটি এক শপথের জবাবের অংশ। ৫৬:৭৫ ও ৫৬:৭৬ আয়াতে আল্লাহ তারকারাজির অস্ত যাওয়ার স্থানের শপথ করেন, আর বলেন, তোমরা যদি জানতে, এ এক মহা শপথ। কীসের উপর শপথ, তা আসে ৫৬:৭৭ আয়াতে: এ এক সম্মানিত কুরআন। ৫৬:৭৮ বলে, তা আছে কিতাবিম মাকনূনে, এক সুরক্ষিত কিতাবে। তারপর চারটি আরবি শব্দ: লা ইয়ামাসসুহু ইল্লাল মুতাহহারূন, পবিত্ররা ছাড়া কেউ তা স্পর্শ করে না। ৫৬:৮০ বর্ণনাটি পূর্ণ করে: জগতসমূহের রবের পক্ষ থেকে অবতীর্ণ। কারীম শব্দ নিয়ে আলাদা প্রবন্ধ আছে। এখানে আলোচনা শুধু স্পর্শ নিয়ে।"
          },
          {
            "en": "Al-Qurtubi opens by naming two disputes. Is the touch real, a touch by the hand, or a touch in meaning? And who are al-mutahharun? Ma'arif al-Qur'an traces the first to the grammar of 56:78 and 56:79: the clause can describe the guarded Book just named, or the Qur'an named before it. Ibn Kathir glosses kitab maknun as a Book glorified, guarded and revered. Al-Muyassar calls it shielded and hidden from the eyes of creation, the Book that is in the hands of the angels.",
            "bn": "কুরতুবী শুরুতেই দুটি মতভেদের কথা বলেন। স্পর্শটা কি আক্ষরিক, হাত দিয়ে ছোঁয়া, নাকি অর্থগত? আর মুতাহহারূন কারা? মাআরিফুল কুরআন প্রথম প্রশ্নের উৎস খুঁজে পায় ৫৬:৭৮ ও ৫৬:৭৯ আয়াতের বাক্যগঠনে। বাক্যাংশটি সদ্য উল্লেখিত সুরক্ষিত কিতাবের বিশেষণ হতে পারে, আবার তার আগে উল্লেখিত কুরআনেরও হতে পারে। ইবন কাসীর কিতাবিম মাকনূনের অর্থ করেন মহিমান্বিত, সুরক্ষিত ও সম্মানিত কিতাব। মুয়াসসারের ভাষায় তা সৃষ্টির চোখ থেকে আড়াল করে রাখা সুরক্ষিত কিতাব, যা আছে ফেরেশতাদের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Scribes Who Hold the Scrolls",
          "bn": "লিপি যাঁদের হাতে"
        },
        "p": [
          {
            "en": "Most names stand behind this reading: the purified are the angels. At-Tabari relays, through al-'Awfi's chain from Ibn 'Abbas, that when Allah wills to send down a Book the safara copy it, and none touches it but the purified, meaning the angels. Ibn Kathir, quoting a chain he credits to at-Tabari, carries a second line from Ibn 'Abbas through Sa'id ibn Jubayr: it is the Book in heaven. Sa'id ibn Jubayr's own words reach at-Tabari by three chains: the angels, and in one of them, the angels who are in heaven.",
            "bn": "সবচেয়ে বেশি নাম যে ব্যাখ্যার পেছনে, তা হলো: পবিত্ররা মানে ফেরেশতারা। তাবারী আওফীর সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন, আল্লাহ যখন কোনো কিতাব নাযিল করতে চান, সাফারা তা লিখে নেন। পবিত্ররা ছাড়া কেউ তা ছোঁয় না, অর্থাৎ ফেরেশতারা। ইবন কাসীর তাবারীর নামে একটি সনদ উদ্ধৃত করে ইবন আব্বাস থেকে আরেকটি বর্ণনা আনেন, সাঈদ ইবন জুবাইরের সূত্রে: এ হলো আসমানে থাকা কিতাব। সাঈদ ইবন জুবাইরের নিজের কথা তাবারীর কাছে পৌঁছেছে তিনটি সূত্রে। তিনি বলেন, ফেরেশতারা। একটি বর্ণনায় আছে, আসমানে যে ফেরেশতারা আছেন।"
          },
          {
            "en": "Ibn Kathir lists others who said the same: Anas, Mujahid, 'Ikrimah, Sa'id ibn Jubayr, ad-Dahhak, Abu ash-Sha'tha' Jabir ibn Zayd, Abu Nahik, as-Suddi and 'Abd ar-Rahman ibn Zayd ibn Aslam. At-Tabari's chains add Abu al-'Aliyah. Al-Baghawi describes the angels as those characterised by purity, relates it from Anas, and names Qatadah among those who held it. Al-Kalbi, in al-Baghawi and al-Qurtubi, calls them the safara, noble and dutiful. As-Sa'di and al-Muyassar both open with the noble angels, whom Allah purified from defects and sins.",
            "bn": "একই কথা যাঁরা বলেছেন, ইবন কাসীর তাঁদের নাম গোনেন: আনাস, মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, দাহহাক, আবুশ শা'সা জাবির ইবন যায়দ, আবু নাহীক, সুদ্দী এবং আবদুর রহমান ইবন যায়দ ইবন আসলাম। তাবারীর সূত্রগুলোতে এ তালিকায় আবুল আলিয়াও আছেন। বাগাভী বলেন, এঁরা পবিত্রতার গুণে বিশিষ্ট ফেরেশতা। মতটি তিনি আনাস থেকে বর্ণনা করেন, আর এর ধারকদের মধ্যে কাতাদার নামও নেন। বাগাভী ও কুরতুবী দুজনেই কালবীর কথা আনেন: এঁরা সাফারা, সম্মানিত ও পুণ্যবান লেখক। সা'দী ও মুয়াসসার দুজনেই শুরু করেন সম্মানিত ফেরেশতাদের দিয়ে, যাঁদের আল্লাহ দোষত্রুটি ও গুনাহ থেকে পবিত্র রেখেছেন।"
          },
          {
            "en": "Malik joined this verse to another. Al-Qurtubi reports him saying that the best he had heard on it is that it stands like the verse in 'Abasa, 80:13 to 80:16: in honoured sheets, exalted and purified, in the hands of scribes, noble and dutiful. Al-Qurtubi explains that Malik meant the purified are the angels whom that surah describes with purity. He calls all these angel readings a single view, close to Malik's choice, and relays Ibn al-'Arabi that the scrolls in the angels' hands is a possible reading and the one Malik chose.",
            "bn": "মালিক এ আয়াতকে আরেকটি আয়াতের সঙ্গে জুড়ে দেন। কুরতুবীর বর্ণনায় তিনি বলেন, এ আয়াত নিয়ে তিনি যা শুনেছেন তার মধ্যে সবচেয়ে ভালো কথা হলো, এটি সূরা আবাসার ৮০:১৩ থেকে ৮০:১৬ আয়াতের মতো: সম্মানিত সহীফায়, যা উচ্চ ও পবিত্র, এমন লেখকদের হাতে যাঁরা সম্মানিত ও পুণ্যবান। কুরতুবী ব্যাখ্যা দেন, মালিকের উদ্দেশ্য হলো পবিত্ররা সেই ফেরেশতা, সূরা আবাসা যাঁদের পবিত্রতার গুণে বর্ণনা করেছে। ফেরেশতা-কেন্দ্রিক সব ব্যাখ্যাকে তিনি একটিই মত বলেন, মালিকের পছন্দের কাছাকাছি। ইবনুল আরাবীর কথাও তিনি আনেন: ফেরেশতাদের হাতের সহীফা অর্থ নেওয়া সম্ভব, আর মালিক এটাই বেছে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Widening the Circle of Purity",
          "bn": "পবিত্রদের পরিধি বাড়ে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave it there. He records 'Ikrimah twice: once saying the angels, and once, by another chain, saying the bearers of the Torah and the Injil, which at-Tabari files as a separate view. A third view takes the purified to be all who have been cleansed of sins, such as the angels and the messengers. For it he gives Abu al-'Aliyah, who said, not you, you people of sins. Ibn Kathir carries the same words from him. So Abu al-'Aliyah, too, stands under two headings.",
            "bn": "তাবারী এখানেই থামেন না। ইকরিমার দুটি বর্ণনা তিনি আনেন। একটিতে ইকরিমা বলেন ফেরেশতারা, আরেক সূত্রে বলেন তাওরাত ও ইঞ্জিলের বাহকেরা। শেষেরটিকে তাবারী আলাদা মত হিসেবে রাখেন। তৃতীয় মত হলো, পবিত্র মানে যাঁরা গুনাহ থেকে পবিত্র হয়েছেন, যেমন ফেরেশতা ও রাসূলগণ। এর পক্ষে তিনি আনেন আবুল আলিয়ার কথা: তোমরা নও, তোমরা তো গুনাহগার। ইবন কাসীরও তাঁর এই কথা উদ্ধৃত করেন। ফলে আবুল আলিয়ার নামও দুই মতের তালিকায় পাওয়া যায়।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, spells the view out. The angels, prophets and messengers who bring it from Allah are purified: Jibril who descends with it, and the messengers to whom he brings it. Some bring it down, others recite it to people, and all are pure. He then recited 80:15 and 80:16 on the scribes. Ibn Kathir gives Ibn Zayd's reason: Quraysh claimed devils brought the Qur'an down, and Allah answered as in 26:210 to 26:212. Ibn Kathir calls this a good view that does not depart from those before it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ মতটি খুলে বলেন। যে ফেরেশতা, নবী ও রাসূলগণ আল্লাহর কাছ থেকে তা নিয়ে আসেন, তাঁরা সবাই পবিত্র। জিবরীল যিনি তা নিয়ে নামেন, তিনি পবিত্র। যে রাসূলদের কাছে তিনি তা পৌঁছান, তাঁরাও পবিত্র। একদল নিয়ে নামেন, আরেক দল মানুষের সামনে তিলাওয়াত করেন, আর উভয় দলই পবিত্র। এরপর তিনি লেখকদের নিয়ে ৮০:১৫ ও ৮০:১৬ আয়াত পড়েন। ইবন কাসীর ইবন যায়দের কারণটিও জানান। কুরাইশের কাফিররা দাবি করত, শয়তানরা এ কুরআন নিয়ে নেমেছে। আল্লাহ তার জবাব দিয়েছেন, যেমন দিয়েছেন ২৬:২১০ থেকে ২৬:২১২ আয়াতে। ইবন কাসীরের মতে কথাটি ভালো, আর আগের মতগুলোর বাইরেও যায় না।"
          },
          {
            "en": "Qatadah draws a line between two places. At-Tabari has him by two chains: with Allah none touches it but the purified, while in this world it is touched by the unclean idolater, or in the other chain the unclean Magian, and the foul hypocrite. Ibn Kathir carries the second wording. Both at-Tabari and Ibn Kathir add that Ibn Mas'ud read ma yamassuhu, with ma in place of la. Al-Qurtubi, however, reports Qatadah among those who said purified from ritual impurity and filth, so his name is attached to differing views.",
            "bn": "কাতাদা দুই জায়গার মধ্যে পার্থক্য টানেন। তাবারী দুই সূত্রে তাঁর কথা আনেন: আল্লাহর কাছে পবিত্ররা ছাড়া কেউ একে ছোঁয় না। কিন্তু দুনিয়ায় একে ছোঁয় অপবিত্র মুশরিক, অন্য সূত্রে অপবিত্র অগ্নিপূজক, আর নোংরা মুনাফিক। ইবন কাসীর দ্বিতীয় শব্দরূপটি উদ্ধৃত করেন। তাবারী ও ইবন কাসীর দুজনেই যোগ করেন, ইবন মাসউদের কিরাআতে আছে মা ইয়ামাসসুহু, লা-এর জায়গায় মা। তবে কুরতুবী কাতাদাকে রাখেন তাঁদের দলে, যাঁরা বলেছেন অপবিত্রতা ও নাপাকি থেকে পবিত্র। ফলে তাঁর নাম ভিন্ন ভিন্ন মতের সঙ্গে জড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Purified Group Singled Out",
          "bn": "তাবারী অর্থটি সাধারণ রাখেন"
        },
        "p": [
          {
            "en": "At-Tabari opens his comment with his own paraphrase: none touches that guarded Book except those whom Allah has purified from sins. After the reports he states his preference. Allah gave His report about the purified in general terms and did not single out some of them over others. The angels are among the purified, the messengers and prophets are among them, and everyone purified from sins is among those excepted.",
            "bn": "তাবারী নিজের ভাষায় ব্যাখ্যা দিয়ে আলোচনা শুরু করেন: সেই সুরক্ষিত কিতাব কেউ ছোঁয় না, কেবল তাঁরা ছাড়া, যাঁদের আল্লাহ গুনাহ থেকে পবিত্র করেছেন। বর্ণনাগুলো আনার পর তিনি নিজের পছন্দ জানান। আল্লাহ পবিত্রদের সম্পর্কে খবরটি দিয়েছেন সাধারণভাবে, কাউকে বাদ দিয়ে কাউকে আলাদা করেননি। ফেরেশতারা পবিত্রদের মধ্যে আছেন, রাসূল ও নবীগণও আছেন। আর গুনাহ থেকে পবিত্র যে কেউ, সে-ও ব্যতিক্রমের আওতায় পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Copy in Our Hands",
          "bn": "আমাদের হাতের মুসহাফ"
        },
        "p": [
          {
            "en": "Al-Qurtubi runs through further readings. Some take the touch to mean the bringing down, by angel messengers to prophet messengers. Some say only the purified angels touch the Preserved Tablet. Then: it is said that the Book meant is the mushaf in our hands, and in his text this is called the more apparent. On this sense, he says, Qatadah and others said purified from ritual impurities and filth. Al-Kalbi said purified from shirk, and ar-Rabi' ibn Anas said purified from sins and wrongdoing.",
            "bn": "কুরতুবী আরও কয়েকটি ব্যাখ্যা গুনে যান। কারও মতে স্পর্শ মানে নিয়ে নামা: ফেরেশতা রাসূলরা তা নিয়ে আসেন নবী রাসূলদের কাছে। কারও মতে লাওহে মাহফূয কেবল পবিত্র ফেরেশতারাই ছোঁন। তারপর আসে এ মত: কিতাব বলতে আমাদের হাতের মুসহাফ বোঝানো হয়েছে। তাঁর লেখায় একেই বলা হয়েছে সবচেয়ে স্পষ্ট অর্থ। এ অর্থ ধরেই, তিনি বলেন, কাতাদা ও অন্যরা বলেছেন অপবিত্রতা ও নাপাকি থেকে পবিত্র। কালবী বলেছেন শিরক থেকে পবিত্র, আর রাবী ইবন আনাস বলেছেন গুনাহ ও ভুলত্রুটি থেকে পবিত্র।"
          },
          {
            "en": "Ibn Kathir reports others who said purified from janabah and hadath, and who took the Qur'an here to mean the written copy. As support they cite what Muslim relates from 'Abdullah ibn 'Umar: \"The Messenger of Allah (ﷺ) used to forbid that one should travel to the land of the enemy taking the Qur'an (with him) lest it should fall into the hands of the enemy.\" It is in Sahih Muslim but is not about this verse; it is cited only to show that the word Qur'an can name the written pages, a point al-Baghawi also makes.",
            "bn": "ইবন কাসীর আরেক দলের কথা জানান, যাঁরা বলেছেন জানাবাত ও হাদাস থেকে পবিত্র, আর এখানে কুরআন বলতে লিখিত মুসহাফ বুঝেছেন। তাঁদের দলিল সহীহ মুসলিমে আবদুল্লাহ ইবন উমর (রাঃ)-এর বর্ণনা: \"রাসূলুল্লাহ ﷺ কুরআন সঙ্গে নিয়ে শত্রুর দেশে সফর করতে নিষেধ করতেন, এই আশঙ্কায় যে তা শত্রুর হাতে পড়তে পারে।\" বর্ণনাটি সহীহ মুসলিমের, তবে এ আয়াত নিয়ে নয়। একে আনা হয়েছে শুধু এটুকু দেখাতে যে কুরআন শব্দটি লিখিত পাতাকেও বোঝাতে পারে। বাগাভীও একই কথা বলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an names 'Ata', Tawus, Salim and Muhammad al-Baqir as holding this reading; al-Baghawi lists the first three, with al-Qasim, for the ruling drawn from it. Al-Muyassar holds the two readings side by side: none touches it but the noble angels, and none touches it but those purified from shirk, janabah and hadath. Al-Qurtubi and Ma'arif al-Qur'an also recall the account of 'Umar's sister at the time of his acceptance of Islam, in which this verse is cited over a written sheet; neither gives it a chain here.",
            "bn": "মাআরিফুল কুরআনের মতে এ ব্যাখ্যা আতা, তাউস, সালিম ও মুহাম্মাদ বাকিরের। বাগাভী প্রথম তিনজনের সঙ্গে কাসিমের নাম নেন, তবে এ ব্যাখ্যা থেকে আসা বিধানের প্রসঙ্গে। মুয়াসসার দুই অর্থকে পাশাপাশি রাখে। সম্মানিত ফেরেশতারা ছাড়া কেউ একে ছোঁয় না, আর শিরক, জানাবাত ও হাদাস থেকে পবিত্র মানুষ ছাড়াও কেউ একে ছোঁয় না। কুরতুবী ও মাআরিফুল কুরআন উমর (রাঃ)-এর ইসলাম গ্রহণের সময়কার তাঁর বোনের ঘটনাটিও স্মরণ করে, যেখানে লিখিত পাতার প্রসঙ্গে এ আয়াত পড়া হয়েছিল। তবে এখানে কেউই এর সনদ উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Statement or Prohibition",
          "bn": "সংবাদ, নাকি নিষেধ"
        },
        "p": [
          {
            "en": "Read of the copy in our hands, the verse raises a question of grammar, since its form is a statement. Al-Baghawi reports those who said the outward form is a negation and the meaning a prohibition. As-Sa'di reasons from the angel reading: if only the purified touch it, and the impure and the devils have no power to reach it, then the verse alerts us that only a pure person may touch the Qur'an, as the hadith has come. For this reason, he says, it was said to be a statement meaning a prohibition.",
            "bn": "আয়াতটি যদি আমাদের হাতের মুসহাফের কথা বলে, তবে বাক্যগঠনের একটি প্রশ্ন ওঠে, কারণ বাক্যটির রূপ সংবাদের। বাগাভী তাঁদের কথা জানান, যাঁরা বলেছেন বাহ্যিক রূপ না-বাচক বিবৃতি, কিন্তু অর্থ নিষেধ। সা'দী যুক্তি দেন ফেরেশতা-অর্থ থেকে। পবিত্ররা ছাড়া কেউ যদি একে না ছোঁয়, আর নাপাক লোক ও শয়তানদের যদি একে ছোঁয়ার কোনো ক্ষমতা না থাকে, তবে আয়াতটি ইঙ্গিতে জানিয়ে দেয় যে পবিত্র ব্যক্তি ছাড়া কারও কুরআন ছোঁয়া বৈধ নয়, যেমনটা হাদীসে এসেছে। তিনি বলেন, এ কারণেই বলা হয়েছে, আয়াতটি নিষেধের অর্থে সংবাদ।"
          },
          {
            "en": "Ibn al-'Arabi, in al-Qurtubi, rejects that last step. For him the verse is a statement about the Law: none touches it, lawfully, except the purified, and anything found to the contrary lies outside the Law. He denies that a statement here carries the force of a command. Al-Mahdawi, also in al-Qurtubi, allows both parsings: the verb read as an ordinary statement, or read as a prohibition in the jussive. Ma'arif al-Qur'an adds that if the clause describes the Preserved Tablet, touch is not literal and means being aware of its contents.",
            "bn": "কুরতুবীর বর্ণনায় ইবনুল আরাবী শেষ ধাপটি মানেন না। তাঁর কাছে আয়াতটি শরীআত সম্পর্কে একটি সংবাদ: শরীআতের দৃষ্টিতে পবিত্ররা ছাড়া কেউ একে ছোঁয় না। এর বিপরীত কিছু পাওয়া গেলে তা শরীআতের বাইরে। সংবাদের রূপে আদেশের অর্থ, এ ব্যাখ্যা তিনি বাতিল করেন। কুরতুবী মাহদাভীর মতও আনেন। তিনি দুটো বিশ্লেষণই সম্ভব মনে করেন: ক্রিয়াটি সাধারণ বিবৃতি হতে পারে, আবার জাযমযুক্ত নিষেধও হতে পারে। মাআরিফুল কুরআন যোগ করে, বাক্যাংশটি যদি লাওহে মাহফূযের বিশেষণ হয়, তবে স্পর্শ আক্ষরিক নয়। তখন এর অর্থ তার বিষয়বস্তু সম্পর্কে অবগত হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Touching the Mushaf Without Wudu'",
          "bn": "ওজু ছাড়া মুসহাফ ছোঁয়া"
        },
        "p": [
          {
            "en": "The jurists' question follows: may a person touch the mushaf without wudu'? This article reports the positions as the fetched commentaries give them and gives no ruling of its own. Al-Qurtubi says the majority forbid it, on the strength of the hadith of 'Amr ibn Hazm, and names 'Ali, Ibn Mas'ud, Sa'd ibn Abi Waqqas, Sa'id ibn Zayd, 'Ata', az-Zuhri, an-Nakha'i, al-Hakam and Hammad, and among the jurists Malik and ash-Shafi'i. Al-Baghawi credits the prohibition to most scholars, naming Malik and ash-Shafi'i, and calls it the view of most jurists.",
            "bn": "এবার ফকীহদের প্রশ্ন: ওজু ছাড়া মুসহাফ ছোঁয়া যায় কি? এ প্রবন্ধ সংগৃহীত তাফসীরগুলোতে যেভাবে মতগুলো এসেছে, সেভাবেই জানাচ্ছে। নিজে থেকে কোনো ফতোয়া দিচ্ছে না। কুরতুবী বলেন, অধিকাংশ আলিম আমর ইবন হাযমের হাদীসের ভিত্তিতে তা নিষেধ করেন। তিনি নাম নেন আলী, ইবন মাসউদ, সা'দ ইবন আবী ওয়াক্কাস, সাঈদ ইবন যায়দ, আতা, যুহরী, নাখাঈ, হাকাম ও হাম্মাদের, আর ফকীহদের মধ্যে মালিক ও শাফেয়ীর। বাগাভী নিষেধকে বেশিরভাগ আলিমের মত বলেন, মালিক ও শাফেয়ীর নাম নেন, আর বলেন, অধিকাংশ ফকীহর মত এটাই।"
          },
          {
            "en": "The hadith of 'Amr ibn Hazm is a letter the Prophet ﷺ had written for him, said to contain a line on purity for touching the Qur'an. Ibn Kathir gives it from Malik's Muwatta', and from Abu Dawud's Marasil through az-Zuhri, who read it on a sheet kept by Abu Bakr ibn Muhammad ibn 'Amr ibn Hazm. Ibn Kathir calls this a good wijada, a written find that az-Zuhri and others read, and says such a thing should be acted upon. He adds that ad-Daraqutni gave it chains from three Companions, and that each of those chains has a weakness.",
            "bn": "আমর ইবন হাযমের হাদীস হলো নবী ﷺ-এর পক্ষ থেকে তাঁর জন্য লেখা একটি চিঠি। বলা হয়, তাতে কুরআন ছোঁয়ার জন্য পবিত্রতা নিয়ে একটি লাইন আছে। ইবন কাসীর এটি আনেন মালিকের মুওয়াত্তা থেকে, আর আবু দাউদের মারাসীল থেকে। মারাসীলের সূত্র যুহরী, যিনি তা পড়েছিলেন আবু বকর ইবন মুহাম্মাদ ইবন আমর ইবন হাযমের কাছে রাখা একটি পাতায়। ইবন কাসীর একে বলেন উত্তম ওয়িজাদা, অর্থাৎ লিখিত অবস্থায় পাওয়া বর্ণনা, যা যুহরী ও অন্যরা পড়েছেন। তাঁর মতে এমন বর্ণনা গ্রহণ করা উচিত। তিনি আরও বলেন, দারাকুতনী তিনজন সাহাবী থেকে এর সনদ এনেছেন, আর প্রতিটি সনদেই দুর্বলতা আছে।"
          },
          {
            "en": "The other side is reported too. Al-Qurtubi says the reports from Abu Hanifa differ: by the first, a person without wudu' may touch it, a view also related from some of the early generations, among them Ibn 'Abbas and ash-Sha'bi; by a second, he may touch its outside and margins but not the writing. Al-Qurtubi also relays from al-Hakam, Hammad and Dawud ibn 'Ali that carrying and touching it is no harm, so al-Hakam and Hammad appear on both sides in his text. Al-Baghawi plainly lists al-Hakam, Hammad and Abu Hanifa as permitting it.",
            "bn": "বিপরীত মতও উল্লেখ আছে। কুরতুবী বলেন, আবু হানীফা থেকে বর্ণনা ভিন্ন ভিন্ন। এক বর্ণনায় ওজুহীন ব্যক্তি তা ছুঁতে পারে, আর এ মত পূর্বসূরিদের একদল থেকেও বর্ণিত, তাঁদের মধ্যে ইবন আব্বাস ও শা'বী। আরেক বর্ণনায় মলাট ও কিনারা ছোঁয়া যায়, লেখা অংশ নয়। কুরতুবী হাকাম, হাম্মাদ ও দাউদ ইবন আলী থেকেও বর্ণনা করেন যে তা বহন করা ও ছোঁয়ায় দোষ নেই। ফলে তাঁর লেখায় হাকাম ও হাম্মাদের নাম দুই দিকেই পাওয়া যায়। বাগাভী সরাসরি হাকাম, হাম্মাদ ও আবু হানীফাকে অনুমতির পক্ষে রাখেন।"
          },
          {
            "en": "Ma'arif al-Qur'an locates the disagreement elsewhere. It says the great majority and the four schools agree that purity is a condition for touching the Qur'an, and that the difference is only over whether this verse is the proof. Because the Companions differed on what the verse means, some jurists rested the ruling on the hadith reports instead. Those who need a ruling for their own practice should take it from a qualified scholar; the commentaries above are reported, not weighed.",
            "bn": "মাআরিফুল কুরআন মতভেদের জায়গাটা দেখায় অন্যখানে। তার ভাষ্যে উম্মাহর বিপুল অংশ ও চারটি মাযহাবই একমত যে কুরআন ছোঁয়ার জন্য পবিত্রতা শর্ত। মতভেদ শুধু এ নিয়ে যে এ আয়াত সেই বিধানের দলিল কি না। আয়াতের অর্থ নিয়ে সাহাবীদের মধ্যে মতভেদ ছিল, তাই কিছু ফকীহ বিধানটিকে দাঁড় করিয়েছেন হাদীসের বর্ণনাগুলোর উপর। নিজের আমলের জন্য যাঁর ফতোয়া দরকার, তিনি যোগ্য আলিমের কাছ থেকে নেবেন। উপরের তাফসীরগুলো এখানে শুধু উদ্ধৃত হয়েছে, বিচার করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Taste Only Belief Finds",
          "bn": "যে স্বাদ ঈমানই পায়"
        },
        "p": [
          {
            "en": "Some glosses move from the hand to the heart. Al-Farra', in Ibn Kathir and al-Baghawi, says none finds its taste and benefit except whoever believes in it; al-Qurtubi's wording adds its blessing, and he relays Ibn al-'Arabi that this was al-Bukhari's choice. Muhammad ibn al-Fudayl relays from al-Kalbi that only those who affirm Allah's oneness read it. Al-Husayn ibn al-Fadl said only those whom Allah purified from shirk and hypocrisy know its meaning, and Abu Bakr al-Warraq that only the fortunate are enabled to act on it.",
            "bn": "কিছু ব্যাখ্যা হাত থেকে সরে যায় অন্তরের দিকে। ইবন কাসীর ও বাগাভীর বর্ণনায় ফাররা বলেন, যে এতে ঈমান এনেছে, সে ছাড়া কেউ এর স্বাদ ও উপকার পায় না। কুরতুবীর শব্দে বরকতের কথাও আছে, আর তিনি ইবনুল আরাবী থেকে জানান যে বুখারী এ অর্থই বেছে নিয়েছিলেন। মুহাম্মাদ ইবনুল ফুদাইল কালবী থেকে বর্ণনা করেন, তাওহীদে বিশ্বাসীরাই কেবল তা পড়ে। হুসাইন ইবনুল ফাদল বলেন, আল্লাহ যাকে শিরক ও নিফাক থেকে পবিত্র করেছেন, সে-ই কেবল এর অর্থ জানে। আবু বকর ওয়াররাকের মতে, ভাগ্যবানরাই কেবল এর উপর আমল করার তাওফীক পায়।"
          },
          {
            "en": "None of these glosses is a verdict on any person, and Qatadah's contrast with the idolater and the hypocrite concerns who can handle pages in this world; it licenses nothing against anyone living. What every reading shares is that the Qur'an is guarded before it reaches us, and 56:80 gives the reason: a revelation from the Lord of the worlds. Washed hands are one preparation for meeting it. A heart cleared enough to taste it is the other.",
            "bn": "এ ব্যাখ্যাগুলোর কোনোটিই কোনো মানুষের ব্যাপারে রায় নয়। মুশরিক ও মুনাফিকের কথা তুলে কাতাদা যে তুলনা করেছেন, তা শুধু এটুকু বলে যে দুনিয়ায় পাতাগুলো কার হাতে যেতে পারে। জীবিত কারও বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না। সব ব্যাখ্যায় যা অভিন্ন, তা হলো, কুরআন আমাদের কাছে পৌঁছানোর আগেই সুরক্ষিত। কারণটা বলে ৫৬:৮০ আয়াত: জগতসমূহের রবের পক্ষ থেকে অবতীর্ণ। ধোয়া হাত এর সঙ্গে সাক্ষাতের একটি প্রস্তুতি। আরেকটি প্রস্তুতি এমন অন্তর, যা এর স্বাদ পাওয়ার মতো পরিষ্কার।"
          }
        ]
      }
    ]
  },
  "56:81": {
    "sections": [
      {
        "h": {
          "en": "After the Oath, a Question",
          "bn": "শপথের পরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "A-fa-bi-hadha al-hadithi antum mudhinun: is it then this discourse that you treat with idhan? The verse arrives at the end of a long build-up. Allah swears by the setting of the stars in 56:75, calls the oath great, and states what it is sworn upon: a noble Qur'an, in a guarded Book, touched only by the purified, a revelation from the Lord of the worlds. Having said what the Qur'an is, the passage now turns to the people who hear it and asks what they are doing with it.",
            "bn": "আফাবিহাযাল হাদীসি আনতুম মুদহিনূন: তবে কি এই বাণীর ব্যাপারেই তোমরা ইদহান করছ? আয়াতটি আসে দীর্ঘ এক প্রস্তুতির শেষে। ৫৬:৭৫ আয়াতে আল্লাহ তারকার অস্তাচলের শপথ করেন, বলেন এ শপথ বড় শপথ, তারপর জানান কিসের উপর শপথ: সম্মানিত কুরআন, সুরক্ষিত কিতাবে রাখা, পবিত্ররা ছাড়া কেউ তা স্পর্শ করে না, জগৎসমূহের রবের কাছ থেকে নাযিল। কুরআন কী, সেটা বলা শেষ। এবার কথা ঘুরে যায় শ্রোতাদের দিকে। প্রশ্ন ওঠে, এই কুরআন নিয়ে তোমরা করছটা কী?"
          },
          {
            "en": "Al-hadith, the discourse, is the Qur'an itself. Al-Qurtubi and al-Baghawi both gloss it that way in so many words, and the Muyassar simply writes 'this Qur'an' in its place. At-Tabari fills out the pointing word hadha: this Qur'an whose news I have given you, and whose matter I have related to you, O people. In the Arabic, bi-hadha al-hadith comes before antum, you, so the question opens on the thing being treated before it names those who are treating it.",
            "bn": "আল-হাদীস, অর্থাৎ বাণী, এখানে খোদ কুরআন। কুরতুবী ও বাগাভী দুজনেই সরাসরি এ অর্থ লিখেছেন, আর মুয়াসসার শব্দটির জায়গায় বসিয়ে দিয়েছে 'এই কুরআন'। তাবারী ইঙ্গিতবাচক হাযা শব্দটি খুলে বলেন: হে মানুষ, এই কুরআন, যার খবর আমি তোমাদের দিয়েছি, যার বিষয় তোমাদের কাছে বর্ণনা করেছি। আরবিতে বিহাযাল হাদীস এসেছে আনতুম, অর্থাৎ তোমরা, শব্দের আগে। তাই প্রশ্নটা শুরু হয় কোন জিনিস নিয়ে কথা, সেখান থেকে, কারা করছে সেটা আসে পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Oil on a Smooth Surface",
          "bn": "পিছল তেলের ছবি"
        },
        "p": [
          {
            "en": "Mudhinun is the plural of mudhin, the active participle of idhan. Ma'arif al-Qur'an explains that idhan literally means to apply or rub oil on the body. Oil relaxes the muscles and makes the limbs soft and supple, and by extension the word came to mean showing flexibility and softness on occasions where they do not belong. From there, Ma'arif says, it is used in the sense of hypocrisy. The picture underneath is a surface made easy to slide across, so that nothing catches on it.",
            "bn": "মুদহিনূন শব্দটি মুদহিনের বহুবচন, আর মুদহিন হলো ইদহান ক্রিয়ার কর্তাবাচক রূপ। মাআরিফুল কুরআন বলে, ইদহানের আক্ষরিক অর্থ শরীরে তেল মাখা বা ঘষা। তেল মাখলে পেশি ঢিলে হয়, অঙ্গপ্রত্যঙ্গ নরম ও নমনীয় হয়ে যায়। সেখান থেকে শব্দটির অর্থ বিস্তৃত হয়েছে এমন জায়গায় নমনীয়তা আর কোমলতা দেখানোয়, যেখানে তা মানায় না। মাআরিফের ভাষায়, এভাবেই শব্দটি মুনাফিকির অর্থে ব্যবহৃত হয়। ভেতরের ছবিটা হলো এমন এক তল, যার উপর দিয়ে সব পিছলে যায়, কিছুই আটকায় না।"
          },
          {
            "en": "Al-Qurtubi defines the mudhin as a man whose outward is contrary to his inward, as though he were likened to oil in the smoothness of his outside. Al-Baghawi puts mudhin and mudahin together and says both mean the liar and the hypocrite. The word, he explains, comes from idhan, which is to run inwardly on a course contrary to the outward. That is its origin, he says; then the denier came to be called mudhin as well, even when he declares his denial and his disbelief openly.",
            "bn": "কুরতুবীর সংজ্ঞায় মুদহিন সেই ব্যক্তি, যার বাইরেরটা ভেতরের উল্টো। বাইরের মসৃণতার কারণে তাকে যেন তেলের সঙ্গে তুলনা করা হয়েছে। বাগাভী মুদহিন আর মুদাহিন শব্দ দুটি একসঙ্গে এনে বলেন, দুটোরই অর্থ মিথ্যাবাদী ও মুনাফিক। তাঁর ব্যাখ্যায় শব্দটি এসেছে ইদহান থেকে, যার মানে ভেতরে ভেতরে বাইরের উল্টো পথে চলা। এটাই মূল অর্থ, তিনি বলেন। পরে অস্বীকারকারীকেও মুদহিন বলা হতে লাগল, এমনকি সে যদি খোলাখুলি অস্বীকার আর কুফর ঘোষণা করে, তবুও।"
          },
          {
            "en": "Al-Qurtubi adds a note on the verb itself. Adhana, the form behind mudhin, and dahana, the form behind mudahana, are one in meaning, he says. He then reports a group who separate them: dahantu, they said, means I covered something over, while adhantu means I cheated. Either way the word lives near concealment. What is shown is softer and smoother than what is held, and the gap between them is the heart of the image.",
            "bn": "কুরতুবী ক্রিয়াপদটি নিয়েও একটি কথা যোগ করেন। মুদহিনের মূলে যে আদহানা, আর মুদাহানার মূলে যে দাহানা, দুটোর অর্থ এক, তিনি বলেন। তারপর এক দলের মত আনেন, যারা দুটোকে আলাদা করেছেন। তাদের মতে দাহানতু মানে আমি কোনো কিছু ঢেকে রাখলাম, আর আদহানতু মানে আমি প্রতারণা করলাম। যেভাবেই ধরি, শব্দটির বাস লুকানোর কাছাকাছি। যা দেখানো হয় তা নরম ও মসৃণ, যা ধরে রাখা হয় তা অন্য কিছু। এই দুইয়ের ফাঁকটাই ছবিটির প্রাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Deniers Who Withhold Assent",
          "bn": "মিথ্যা বলা, সত্য না মানা"
        },
        "p": [
          {
            "en": "The first reading takes mudhinun as plain denial. At-Tabari reports it from Ibn 'Abbas (RA) through a family chain of narrators: mukadhdhibuna ghayru musaddiqin, deniers, not affirming it as true. Ibn Kathir gives the same words as reported by al-'Awfi from Ibn 'Abbas, and adds that ad-Dahhak, Abu Hazra and as-Suddi said the same. At-Tabari also gives ad-Dahhak's own gloss, through a chain to 'Ubayd who heard him, and it is a single word: mukadhdhibun, deniers.",
            "bn": "প্রথম ব্যাখ্যায় মুদহিনূন মানে সোজাসুজি অস্বীকারকারী। তাবারী এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন একটি পারিবারিক সনদে: মুকাযযিবূনা গাইরু মুসাদ্দিকীন, অর্থাৎ মিথ্যা বলছে, সত্য বলে মানছে না। ইবন কাসীর একই কথা আনেন আউফীর সূত্রে ইবন আব্বাস থেকে, আর যোগ করেন যে দাহহাক, আবু হাযরা ও সুদ্দীও এমনটাই বলেছেন। তাবারী দাহহাকের নিজের ব্যাখ্যাও দেন, উবাইদের সূত্রে, যিনি তাঁর মুখ থেকে শুনেছেন। সেটি একটিমাত্র শব্দ: মুকাযযিবূন, মিথ্যারোপকারী।"
          },
          {
            "en": "Al-Qurtubi gives the same gloss, mukadhdhibun, from Ibn 'Abbas, 'Ata' and others, and al-Baghawi gives it from Ibn 'Abbas. The Muyassar folds this reading into its paraphrase and names the addressees: is it this Qur'an, O mushrikun, that you deny? Heard this way, the question is a reproach to people who have just heard the Qur'an described as noble, guarded and sent down from the Lord of the worlds, and who still call it false.",
            "bn": "কুরতুবীও একই ব্যাখ্যা দেন, মুকাযযিবূন, ইবন আব্বাস, আতা ও অন্যদের সূত্রে। বাগাভীও এটি আনেন ইবন আব্বাস থেকে। মুয়াসসার এই অর্থটি নিজের ভাষ্যে মিশিয়ে নিয়েছে, সঙ্গে সম্বোধিতদের নামও বলেছে: হে মুশরিকরা, এই কুরআনকেই কি তোমরা মিথ্যা বলছ? এভাবে শুনলে প্রশ্নটা এক তিরস্কার। কুরআন সম্মানিত, সুরক্ষিত, জগৎসমূহের রবের কাছ থেকে নাযিল, এ কথা এইমাত্র শোনার পরও যারা একে মিথ্যা বলে, তিরস্কার তাদের প্রতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Siding With Those Who Deny",
          "bn": "অস্বীকারকারীদের দলে ভেড়া"
        },
        "p": [
          {
            "en": "A second reading comes from Mujahid, reported by at-Tabari through two chains that meet at Ibn Abi Najih: turiduna an tumali'uhum fihi wa-tarkanu ilayhim, you want to make common cause with them over it, and to lean on them. Ibn Kathir's Arabic quotes the same words. The abridged English Ibn Kathir renders this line in a way the Arabic does not support, so the Arabic is followed here. Al-Qurtubi gives Mujahid's sense in a shorter form: mumali'una al-kuffar 'ala al-kufri bihi, siding with the disbelievers in disbelieving in it.",
            "bn": "দ্বিতীয় ব্যাখ্যা মুজাহিদের। তাবারী এটি আনেন দুটি সনদে, যা গিয়ে মিলেছে ইবন আবী নাজীহের কাছে: তুরীদূনা আন তুমালিঊহুম ফীহি ওয়া তারকানূ ইলাইহিম, অর্থাৎ তোমরা চাও এ ব্যাপারে তাদের সঙ্গে হাত মেলাতে আর তাদের উপর ভরসা করে ঝুঁকে পড়তে। ইবন কাসীরের আরবি পাঠেও হুবহু একই কথা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বাক্যটির যে অনুবাদ করেছে, আরবি তা সমর্থন করে না, তাই এখানে আরবিটাই অনুসরণ করা হলো। কুরতুবী মুজাহিদের কথাটা আরও ছোট করে বলেন: কাফিরদের সঙ্গে মিলে কুরআনের প্রতি কুফরে সায় দেওয়া।"
          },
          {
            "en": "At-Tabari makes this sense his own. Before citing anyone, he paraphrases the verse in his own voice: is it this Qur'an, O people, that you soften your speech towards those who deny it, siding with them in denying it and disbelieving in it? Only then does he note that the people of interpretation differed. Some, he says, said as he has said, and he gives Mujahid. Others said the meaning is: is it this discourse that you deny? He lays out the second view with its chains and does not dismiss it; he simply opens with the first.",
            "bn": "তাবারী এই অর্থটিকেই নিজের করে নেন। কারও উদ্ধৃতি দেওয়ার আগেই তিনি নিজের ভাষায় আয়াতটির ভাষ্য দেন: হে মানুষ, এই কুরআনকে যারা মিথ্যা বলে, তোমরা কি তাদের সঙ্গে কথা নরম করছ, তাদের সঙ্গে মিলে এর প্রতি মিথ্যারোপ আর কুফরে সায় দিচ্ছ? এরপর তিনি জানান যে তাফসীরকারদের মধ্যে মতভেদ আছে। কেউ কেউ তাঁর মতোই বলেছেন, আর সেখানে তিনি মুজাহিদকে আনেন। অন্যরা বলেছেন, অর্থ হলো: এই বাণীকেই কি তোমরা মিথ্যা বলছ? দ্বিতীয় মতটিও তিনি সনদসহ পেশ করেন, বাতিল করেন না। শুধু শুরুটা করেন প্রথমটি দিয়ে।"
          },
          {
            "en": "The two readings place the fault in different people. On the first, the mudhin is the man who calls the Qur'an false. On the second, he may never call it false at all. He softens it, keeps quiet about it, and stays on good terms with those who reject it, leaning on them rather than on what he has heard. At-Tabari's phrase talinuna al-qawl, you make your speech soft, keeps the image of oil close to the surface: the speech is smoothed so that it gives no offence to the people he wishes to please.",
            "bn": "দুই ব্যাখ্যায় দোষটা পড়ে দুই ধরনের মানুষের উপর। প্রথমটিতে মুদহিন সে, যে কুরআনকে মিথ্যা বলে। দ্বিতীয়টিতে সে হয়তো কখনো মিথ্যা বলেই না। সে কুরআনকে নরম করে আনে, এ নিয়ে চুপ থাকে, আর যারা একে প্রত্যাখ্যান করে তাদের সঙ্গে সম্পর্ক ঠিক রাখে। যা শুনেছে তার উপর নয়, ভরসা রাখে তাদের উপর। তাবারীর বাক্যাংশ তুলীনূনাল কাওল, অর্থাৎ তোমরা কথা নরম করছ, তেলের ছবিটা চোখের সামনেই রাখে। কথা মসৃণ করা হয়, যাতে যাদের সে খুশি রাখতে চায় তাদের গায়ে না লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disbelief, Evasion and Excuses",
          "bn": "কুফর, মুখ ফেরানো, অজুহাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third gloss from Muqatil ibn Sulayman and Qatada: mudhinun means kafirun, disbelievers. Al-Baghawi gives the same word from Muqatil ibn Hayyan. Two different men named Muqatil appear here, one in each book, and each is reported as his book has him. Both commentators also set beside the verse the nearest parallel in wording, 68:9, where the same root appears twice: wadduw law tudhinu fa-yudhinun, they wish that you would compromise, so that they would compromise. They cite it and leave it there.",
            "bn": "কুরতুবী তৃতীয় একটি ব্যাখ্যা আনেন মুকাতিল ইবন সুলাইমান ও কাতাদা থেকে: মুদহিনূন মানে কাফিরূন, কাফির। বাগাভী একই শব্দ আনেন মুকাতিল ইবন হাইয়ান থেকে। এখানে মুকাতিল নামের দুজন আলাদা মানুষ, দুই কিতাবে দুজন, আর প্রত্যেককে তাঁর কিতাব যেভাবে নাম দিয়েছে সেভাবেই উল্লেখ করা হলো। দুই মুফাসসিরই আয়াতটির পাশে রাখেন শব্দের দিক থেকে সবচেয়ে কাছের নজির, ৬৮:৯, যেখানে একই ধাতু দুবার এসেছে: ওয়াদ্দূ লাও তুদহিনু ফায়ুদহিনূন, তারা চায় আপনি নমনীয় হলে তারাও নমনীয় হবে। তাঁরা আয়াতটি উল্লেখ করেই থেমে যান।"
          },
          {
            "en": "Al-Qurtubi then widens the range. From ad-Dahhak he gives mu'ridun, those who turn away, while at-Tabari and Ibn Kathir carry ad-Dahhak's gloss as deniers; both reports stand, each in its book. Ibn Kaysan defines the mudhin as a man who does not grasp what Allah's right over him is, and pushes it away with excuses. And some linguists, al-Qurtubi says, took mudhinun to mean those who abandon firm resolve in accepting the Qur'an: people who hold back from a decided acceptance, keeping the matter loose.",
            "bn": "এরপর কুরতুবী পরিসর আরও বাড়ান। দাহহাক থেকে তিনি আনেন মুরিদূন, অর্থাৎ যারা মুখ ফিরিয়ে নেয়। অথচ তাবারী ও ইবন কাসীরে দাহহাকের ব্যাখ্যা এসেছে মিথ্যারোপকারী হিসেবে। দুটো বর্ণনাই যার যার কিতাবে টিকে আছে। ইবন কাইসানের সংজ্ঞায় মুদহিন সে, যে বোঝে না তার উপর আল্লাহর হক কী, আর নানা অজুহাতে তা ঠেলে সরিয়ে দেয়। আর কুরতুবী বলেন, কিছু ভাষাবিদ মুদহিনূনের অর্থ করেছেন কুরআন গ্রহণের ব্যাপারে দৃঢ় সিদ্ধান্ত ছেড়ে দেওয়া লোক। তারা পাকাপাকি মেনে নেওয়া থেকে পিছিয়ে থাকে, ব্যাপারটা ঝুলিয়ে রাখে।"
          },
          {
            "en": "Al-Mu'arrij, also quoted by al-Qurtubi, describes the mudhin as the hypocrite or the disbeliever who softens his side to hide his disbelief. Idhan and mudahana, he says, mean denial, disbelief and hypocrisy; their root is softness, and keeping hidden the opposite of what one shows. He cites the poet Abu Qays ibn al-Aslat: 'Resolve and strength are better than idhan, than faltering and fretful alarm' (our translation).",
            "bn": "কুরতুবী মুআররিজের কথাও আনেন। তাঁর বর্ণনায় মুদহিন হলো সেই মুনাফিক বা কাফির, যে নিজের কুফর লুকাতে আচরণে নরম ভাব দেখায়। ইদহান ও মুদাহানার অর্থ, তিনি বলেন, মিথ্যারোপ, কুফর আর মুনাফিকি। এর মূল কোমলতা, আর যা দেখানো হয় তার উল্টোটা গোপনে রাখা। তিনি কবি আবু কায়স ইবনুল আসলাতের একটি পঙ্‌ক্তি উদ্ধৃত করেন: 'দৃঢ়তা আর শক্তি ইদহানের চেয়ে উত্তম, তোতলানো আর অস্থির ভয়ের চেয়েও' (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "One Image, Several Edges",
          "bn": "এক ছবি, কয়েকটি ধার"
        },
        "p": [
          {
            "en": "These glosses do not sit far apart, and al-Baghawi has already given the reason. The word began with a gap between inside and outside, and was then carried over to the open denier as well. Al-Qurtubi's definition and al-Mu'arrij's description both keep the gap in view: a smooth surface laid over something else. Read together, denial, disbelief, turning away, siding with deniers and failing to decide each take hold of a different edge of the same image, the person who will not let the Qur'an grip him.",
            "bn": "এই ব্যাখ্যাগুলো একটা থেকে আরেকটা খুব দূরে নয়, আর কারণটা বাগাভী আগেই বলে দিয়েছেন। শব্দটির শুরু ভেতর আর বাইরের ফাঁক থেকে। পরে তা খোলাখুলি অস্বীকারকারীর বেলাতেও চলে এসেছে। কুরতুবীর সংজ্ঞা আর মুআররিজের বর্ণনা, দুটোতেই ফাঁকটা চোখে থাকে: মসৃণ এক আবরণ, যার নিচে অন্য কিছু। পাশাপাশি পড়লে দেখা যায়, অস্বীকার, কুফর, মুখ ফেরানো, অস্বীকারকারীদের দলে ভেড়া, সিদ্ধান্ত নিতে না পারা, প্রত্যেকটি একই ছবির আলাদা আলাদা ধার ধরে আছে। ছবিটা এমন মানুষের, যে কুরআনকে নিজের উপর পেয়ে বসতে দেয় না।"
          },
          {
            "en": "Yet a real difference remains, and the books that report it keep it. Ibn 'Abbas (RA), ad-Dahhak, Abu Hazra and as-Suddi, as Ibn Kathir relays them, read the verse as about denial, and so does the Muyassar. Mujahid reads it as about siding with the deniers and leaning on them, and at-Tabari opens with that sense in his own paraphrase. Neither side is set aside by the commentators who report it, and this article does not choose between them. A reader can hear the verse both ways and ask which describes his own case.",
            "bn": "তবু একটা সত্যিকারের মতভেদ থেকে যায়, আর যেসব কিতাব তা বর্ণনা করে সেগুলো মতভেদটা রেখে দেয়। ইবন কাসীরের বর্ণনা অনুযায়ী ইবন আব্বাস (রাঃ), দাহহাক, আবু হাযরা ও সুদ্দী আয়াতটিকে অস্বীকারের কথা হিসেবে পড়েছেন, মুয়াসসারও তাই। মুজাহিদ পড়েছেন অস্বীকারকারীদের সঙ্গে হাত মেলানো আর তাদের উপর ঝুঁকে পড়ার কথা হিসেবে, আর তাবারী নিজের ভাষ্য শুরুই করেছেন এই অর্থ দিয়ে। যে তাফসীরকারেরা এসব বর্ণনা করেন, তাঁরা কোনো পক্ষকে বাদ দেননি। এ লেখাও কোনো একটিকে বেছে নিচ্ছে না। পাঠক দুই অর্থেই আয়াতটি শুনতে পারেন, তারপর নিজেকে জিজ্ঞেস করতে পারেন, কোনটা আমার অবস্থার সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proclaimed, Never Smuggled",
          "bn": "ঘোষণা করার জিনিস, লুকানোর নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse from the side of a duty. Among the things required of people, he writes, is that they stand up for the Qur'an, announce it, call to it and proclaim it openly, and this is why Allah says: is it this discourse you treat with idhan? He glosses: is it with this mighty Book and wise Reminder that you dissemble, that you hide and obscure, out of fear of people, of their shame and of their tongues? That, he says, is not fitting and does not befit it.",
            "bn": "সা'দী আয়াতটি পড়েন একটি দায়িত্বের দিক থেকে। তিনি লেখেন, মানুষের উপর যা করা আবশ্যক তার একটি হলো কুরআনের পক্ষে দাঁড়ানো, তা প্রকাশ করা, তার দিকে ডাকা, খোলাখুলি তা ঘোষণা করা। এ কারণেই আল্লাহ বলেন: এই বাণীর ব্যাপারেই কি তোমরা ইদহান করছ? তাঁর ব্যাখ্যায় প্রশ্নটা দাঁড়ায় এমন: এই মহান কিতাব আর প্রজ্ঞাময় উপদেশের ব্যাপারেই কি তোমরা লুকোচুরি করছ, আড়াল করছ, ঘোলাটে করে রাখছ? মানুষের ভয়ে, তাদের দেওয়া লজ্জার ভয়ে, তাদের জিভের ভয়ে? এটা উচিত নয়, তিনি বলেন, কুরআনের সঙ্গে এটা মানায়ও না।"
          },
          {
            "en": "He then draws a line. Dissembling, he says, may suit a report whose owner is not sure of it. The noble Qur'an is the truth: no one contends by it against an opponent without prevailing, and no one presses forward with it without rising above the rest. It is not something to dissemble with or to hide; it is to be proclaimed and announced. His argument turns on certainty. A person hedges over what he doubts, and has no reason to hedge over what he knows to be true.",
            "bn": "এরপর তিনি একটা সীমারেখা টানেন। লুকোচুরি হয়তো চলে এমন খবরের বেলায়, যার বাহক নিজেই সেটার উপর আস্থা রাখে না। কিন্তু সম্মানিত কুরআন সত্য। এ দিয়ে কেউ কোনো প্রতিপক্ষের মোকাবিলা করলে জিতেই যায়, এ নিয়ে কেউ এগিয়ে গেলে সবার উপরেই থাকে। তাই এ নিয়ে লুকোচুরি চলে না, একে আড়ালও করা যায় না। একে ঘোষণা করতে হয়, প্রকাশ্যে বলতে হয়। তাঁর যুক্তির ভিত্তি নিশ্চয়তা। যে কথায় মানুষের সন্দেহ আছে, সেখানে সে রেখে-ঢেকে বলে। যা সে সত্য বলে জানে, তা রেখে-ঢেকে বলার কোনো কারণ তার নেই।"
          },
          {
            "en": "Read this way, the verse becomes a question about courage. As-Sa'di names three pressures: fear of people, fear of their shame, fear of their tongues. Each is ordinary, and each can make a believer quiet about the Qur'an where speaking of it would be natural. His answer is to remember what the Qur'an is, which is exactly what the oath before this verse has just set out. The courage he asks for is drawn from knowing what one holds, not from a wish to quarrel.",
            "bn": "এভাবে পড়লে আয়াতটি হয়ে ওঠে সাহসের প্রশ্ন। সা'দী তিনটি চাপের কথা বলেন: মানুষের ভয়, তাদের দেওয়া লজ্জার ভয়, তাদের জিভের ভয়। প্রত্যেকটিই খুব সাধারণ। আর প্রত্যেকটিই একজন মুমিনকে এমন জায়গায় কুরআন নিয়ে চুপ করিয়ে দিতে পারে, যেখানে এর কথা বলাটাই স্বাভাবিক ছিল। তাঁর জবাব হলো মনে রাখা, কুরআন কী। আয়াতের আগের শপথ ঠিক সেটাই এইমাত্র তুলে ধরেছে। যে সাহস তিনি চান, তা আসে নিজের হাতে কী আছে সেটা জানা থেকে। ঝগড়া বাধানোর ইচ্ছার সঙ্গে এর কোনো সম্পর্ক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stance Named, No One Labelled",
          "bn": "অবস্থানের কথা, কারও গায়ে তকমা নয়"
        },
        "p": [
          {
            "en": "Who is being asked? Al-Baghawi names the people of Makka; the Muyassar says the mushrikun; at-Tabari says simply, O people. The verse describes a stance towards the Qur'an taken by those it first addressed. It gives no one a licence to label any living person or community mudhin, to read hypocrisy into another's heart, or to treat someone's silence as proof of denial. The commentaries fetched for this verse attach no sound hadith to it, and none is used here.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? বাগাভী বলেন মক্কার লোকদের, মুয়াসসার বলে মুশরিকদের, আর তাবারী বলেন শুধু, হে মানুষ। আয়াতটি বর্ণনা করে কুরআনের প্রতি এক অবস্থান, যা নিয়েছিল এর প্রথম শ্রোতারা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়কে মুদহিন বলে দাগিয়ে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। অন্যের অন্তরে মুনাফিকি খুঁজে বের করার, বা কারও নীরবতাকে অস্বীকারের প্রমাণ ধরে নেওয়ারও অনুমতি দেয় না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস আনা হয়নি।"
          },
          {
            "en": "The question does not end at the verse's close. The next verse, 56:82, carries it on, speaking of those who make their denial their provision; the narrations the commentators bring there belong to that verse and are left for it. After that the passage returns to the hour of death, from 56:83 to 56:87, asking whether those who deny can bring back a soul that has reached the throat.",
            "bn": "আয়াত শেষ হলেও প্রশ্নটা শেষ হয় না। পরের আয়াত ৫৬:৮২ একে এগিয়ে নেয়, সেখানে কথা তাদের নিয়ে, যারা মিথ্যারোপকেই নিজেদের রিজিক বানিয়ে নিয়েছে। সেখানে তাফসীরকারেরা যেসব বর্ণনা আনেন, সেগুলো সেই আয়াতের, তাই তা সেখানকার জন্যই রেখে দেওয়া হলো। তারপর ৫৬:৮৩ থেকে ৫৬:৮৭ আয়াতে কথা ফিরে যায় মৃত্যুর মুহূর্তে। জিজ্ঞেস করা হয়, প্রাণ যখন কণ্ঠনালীতে পৌঁছায়, অস্বীকারকারীরা কি তা ফিরিয়ে আনতে পারে?"
          },
          {
            "en": "For a reader today the question turns inward. Where do I make the Qur'an smooth so that it catches on nobody: trimming a verse in conversation, nodding along when it is mocked, keeping my agreement private where it might cost me something? As-Sa'di's remedy is not harshness. It is to hold the Qur'an as the truth it is, and to speak of it plainly, with the same calm with which the verses before it describe the Qur'an as noble, guarded and sent down from the Lord of the worlds.",
            "bn": "আজকের পাঠকের কাছে প্রশ্নটা ঘুরে আসে নিজের দিকে। কোথায় আমি কুরআনকে এমন মসৃণ করে ফেলি যে তা কারও গায়ে লাগে না? আলাপের মাঝে কোনো আয়াত ছেঁটে ফেলে? কেউ ঠাট্টা করলে মাথা নেড়ে সায় দিয়ে? যেখানে দাম দিতে হতে পারে, সেখানে নিজের বিশ্বাসটা নিজের মধ্যেই রেখে দিয়ে? সা'দীর দেওয়া উপশম রূঢ়তা নয়। উপশম হলো কুরআনকে সত্য বলেই ধরে রাখা, আর সহজ ভাষায় এর কথা বলা। সেই শান্ত ভঙ্গিতে, যে ভঙ্গিতে এর আগের আয়াতগুলো কুরআনকে বলেছে সম্মানিত, সুরক্ষিত, জগৎসমূহের রবের কাছ থেকে নাযিল।"
          }
        ]
      }
    ]
  },
  "56:84-85": {
    "sections": [
      {
        "h": {
          "en": "A Room at the Final Breath",
          "bn": "শেষ নিঃশ্বাসের ঘর"
        },
        "p": [
          {
            "en": "The scene opens in 56:83 with falawla idha balaghati al-hulqum: then why, when it reaches the throat. The verb has no named subject. Ibn Kathir, in the abridged English, supplies it as the soul, and explains al-hulqum as the throat at the time of death. These two verses then fill the room. Wa antum hina'idhin tanzurun: and you, at that hour, are looking on. Wa nahnu aqrabu ilayhi minkum wa lakin la tubsirun: and We are nearer to him than you, but you do not see.",
            "bn": "দৃশ্যটা শুরু হয় ৫৬:৮৩ আয়াতে: ফালাওলা ইযা বালাগাতিল হুলকূম, তাহলে কেন, যখন তা কণ্ঠনালীতে পৌঁছে যায়। ক্রিয়ার কর্তা এখানে নাম ধরে বলা হয়নি। সংক্ষিপ্ত ইংরেজি ইবন কাসীরে কর্তা হিসেবে প্রাণের কথা আছে, আর হুলকূমের ব্যাখ্যা মৃত্যুর সময়ের কণ্ঠনালী। এরপর এই দুই আয়াত ঘরটা ভরে তোলে। ওয়া আনতুম হীনাইযিন তানযুরূন: আর তোমরা তখন তাকিয়ে থাকো। ওয়া নাহনু আকরাবু ইলাইহি মিনকুম ওয়া লাকিল লা তুবসিরূন: আর আমি তোমাদের চেয়ে তার বেশি নিকটে, কিন্তু তোমরা দেখতে পাও না।"
          },
          {
            "en": "Ibn Kathir sets the passage beside a parallel scene from Surat al-Qiyamah, which he quotes in full: when the soul reaches the collarbones, and it is said, who will cure him, and he is certain that it is the parting, and leg is wound about leg, to your Lord on that Day is the procession, 75:26 to 75:30. The abridged English moves from those verses straight to the words Allah said here. In both scenes people stand around the dying, and in both the question of who can help him hangs in the air.",
            "bn": "ইবন কাসীর এই অংশের পাশে রাখেন সূরা কিয়ামাহর অনুরূপ এক দৃশ্য, পুরোটা উদ্ধৃত করে: প্রাণ যখন কণ্ঠার হাড়ে এসে পৌঁছায়, আর বলা হয়, কে আছে তাকে বাঁচানোর, আর সে নিশ্চিত হয় যে এ বিদায়ের ক্ষণ, আর এক পায়ের নলা জড়িয়ে যায় অন্য নলার সাথে, সেদিন যাত্রা তোমার রবের দিকে। আয়াতগুলো ৭৫:২৬ থেকে ৭৫:৩০। সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াতগুলো থেকে সরাসরি চলে যায় এখানে আল্লাহর বলা কথায়। দুই দৃশ্যেই মুমূর্ষুকে ঘিরে মানুষ দাঁড়িয়ে আছে। দুই দৃশ্যেই প্রশ্নটা ঝুলে থাকে, তাকে কে বাঁচাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Fixed, Hands Empty",
          "bn": "চোখ স্থির, হাত খালি"
        },
        "p": [
          {
            "en": "What are the watchers looking at? Ibn Kathir answers plainly: at al-muhtadar, the dying person, and at what he endures of sakarat al-mawt, the stupors of death. As-Sa'di says the same in fewer words: you look at the dying person in this state. Al-Muyassar places the look at an-naz', the drawing out of the soul, when you are present and looking at him. In these notes the looking is literal, eyes on a body and on the struggle that can be seen in it.",
            "bn": "যারা তাকিয়ে আছে, তারা দেখছে কী? ইবন কাসীরের জবাব সোজা: মুহতাদার, অর্থাৎ মুমূর্ষু মানুষটিকে, আর সাকারাতুল মাওত, মৃত্যুযন্ত্রণার যে ঘোর সে সইছে তা। সা'দী কম কথায় একই কথা বলেন: এ অবস্থায় তোমরা মুমূর্ষুকে দেখছ। মুয়াসসার তাকানোটাকে রাখে নায'-এর সময়ে, যখন প্রাণ টেনে বের করা হচ্ছে, আর তোমরা উপস্থিত থেকে তার দিকে চেয়ে আছ। এসব ব্যাখ্যায় তাকানোটা আক্ষরিক। চোখ একটা দেহের উপর, আর সেই দেহে যে কষ্ট দেখা যায় তার উপর।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi add a time to the look. Al-Baghawi: you, O family of the dead man, look at him, for when his soul will come out. Al-Qurtubi gives the same reading through Ibn Abbas (RA): those of the dying man's family who are present, yantazirun, waiting for when his soul will leave. The verse says tanzurun; the gloss reaches for yantazirun, the verb of waiting from the same root. The look becomes a vigil, and the vigil has only a single ending.",
            "bn": "বাগাভী আর কুরতুবী তাকানোর সাথে সময় জুড়ে দেন। বাগাভী বলেন: হে মৃতের পরিবার, তোমরা তার দিকে তাকিয়ে আছ, কখন তার প্রাণ বের হবে। কুরতুবী একই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ)-এর সূত্রে: মুমূর্ষুর পরিবারের যারা উপস্থিত, তারা ইয়ানতাযিরূন, অপেক্ষা করছে কখন তার প্রাণ বেরিয়ে যাবে। আয়াতে আছে তানযুরূন, আর ব্যাখ্যায় এসেছে ইয়ানতাযিরূন, একই ধাতুর অপেক্ষা করা অর্থের ক্রিয়া। তাকানোটা তখন হয়ে যায় রাত জেগে পাহারা দেওয়ার মতো। আর সেই পাহারার শেষ একটাই।"
          },
          {
            "en": "Both also record a second reading, introduced with qila, it is said: tanzurun amri wa sultani, you are looking at My command and My authority. Al-Baghawi completes the thought: you cannot push it away, and you own nothing. Al-Qurtubi sets another qila beside the first: you look at the dead man and are able to do nothing for him. On every reading the eyes of the watchers rest on something their hands cannot reach, whether a body in distress or a command already in motion.",
            "bn": "দুজনেই 'কীলা' (বলা হয়) দিয়ে আরেকটি ব্যাখ্যাও আনেন: তানযুরূন আমরী ওয়া সুলতানী, তোমরা আমার হুকুম আর আমার কর্তৃত্ব দেখছ। বাগাভী কথাটা শেষ করেন এভাবে: তোমরা তা ঠেকাতে পারো না, কোনো কিছুরই মালিক তোমরা নও। কুরতুবী তার পাশে আরেকটি কীলা রাখেন: তোমরা মৃতের দিকে তাকিয়ে আছ, অথচ তার জন্য কিছুই করতে পারো না। যে ব্যাখ্যাই ধরা হোক, পাহারাদারদের চোখ পড়ে থাকে এমন কিছুর উপর, যা তাদের হাতের নাগালের বাইরে। হয় যন্ত্রণায় কাতর একটি দেহ, নয়তো চলতে শুরু করা এক হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to All, Meant for Some",
          "bn": "সবাইকে বলা, উদ্দেশ্য কয়েকজন"
        },
        "p": [
          {
            "en": "At-Tabari reads the you of the verse with care. Those of their families who attend them at that time look at them, he says, and the address comes out general, to everyone, while what is meant is whoever attends the dying man from his family and others. That, he explains, is known in the speech of the Arabs: a group is addressed with an act as though all were his kin, while some are meant, absent or present, as in you killed so-and-so, when the killer was a single person among them.",
            "bn": "আয়াতের তোমরা শব্দটা তাবারী সাবধানে পড়েন। তিনি বলেন, সে সময় তাদের পরিবারের যারা পাশে থাকে, তারাই তাদের দিকে তাকায়। সম্বোধন বেরিয়েছে সাধারণভাবে, সবার উদ্দেশে, কিন্তু উদ্দেশ্য তারা, যারা মুমূর্ষুর পাশে উপস্থিত থাকে, পরিবারের হোক বা বাইরের। তাঁর ব্যাখ্যায় আরবদের কথায় এটা পরিচিত রীতি। একটা দলকে এমনভাবে কাজের কথা বলা হয় যেন সবাই তার আপনজন, অথচ বোঝানো হয় তাদের কাউকে, সে অনুপস্থিত হোক বা উপস্থিত। যেমন বলা হয়, তোমরা অমুককে হত্যা করেছ, অথচ হত্যাকারী তাদের মধ্যে একজন মাত্র।"
          },
          {
            "en": "On at-Tabari's reading the verse does not speak only to the crowd at a single bedside. It speaks to a whole community, some of whom will be in that room on any given night. Al-Qurtubi records, last and with qila, a reading that turns the address around entirely: it is spoken to the person who is himself in the throes. If what has come upon you is not from Allah, why did you not keep the soul in yourself? The watcher and the watched are, in the end, the same people at different hours.",
            "bn": "তাবারীর এ ব্যাখ্যা অনুযায়ী আয়াতটি কোনো এক শয্যার পাশে দাঁড়ানো ভিড়ের সাথেই শুধু কথা বলছে না। কথা বলছে গোটা এক সমাজের সাথে, যার কেউ না কেউ যেকোনো রাতে সেই ঘরে থাকবে। কুরতুবী সবশেষে, কীলা দিয়ে, এমন এক ব্যাখ্যা আনেন যা সম্বোধনটাই উল্টে দেয়। এ কথা বলা হচ্ছে তাকে, যে নিজেই মৃত্যুযন্ত্রণায় আছে। তোমার উপর যা এসেছে তা যদি আল্লাহর পক্ষ থেকে না হয়, তবে নিজের প্রাণটা নিজের ভেতরে ধরে রাখলে না কেন? শেষ পর্যন্ত যে তাকিয়ে থাকে আর যার দিকে তাকানো হয়, তারা একই মানুষ, শুধু সময় আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearer in What Sense",
          "bn": "কোন অর্থে নিকটতর"
        },
        "p": [
          {
            "en": "Wa nahnu aqrabu ilayhi minkum. Who is meant by We here, and nearer in what way, is where the commentators divide. Al-Qurtubi's first gloss is bil-qudrati wal-'ilmi war-ru'yah: by power, knowledge and sight. Al-Baghawi gives the same three, in the order knowledge, power and sight. Ma'arif al-Qur'an takes this line alone: Allah is nearer to the dying person than the people around him in terms of knowledge and power, fully aware of his inner and outer state and in complete control of him.",
            "bn": "ওয়া নাহনু আকরাবু ইলাইহি মিনকুম। এখানে আমি বলতে কাকে বোঝানো হয়েছে, আর নৈকট্যটা কোন অর্থে, এখানেই তাফসীরকারদের পথ আলাদা হয়ে যায়। কুরতুবীর প্রথম ব্যাখ্যা বিল কুদরাতি ওয়াল ইলমি ওয়ার রু'ইয়াহ: ক্ষমতায়, জ্ঞানে আর দেখায়। বাগাভীও এই তিনটিই আনেন, তবে ক্রমটা জ্ঞান, ক্ষমতা, দেখা। মাআরিফুল কুরআন কেবল এই পথটাই নেয়। তার কথায়, জ্ঞান আর ক্ষমতার দিক থেকে আল্লাহ মুমূর্ষুর চারপাশের লোকদের চেয়ে তার বেশি নিকটে। তার ভেতর-বাইরের সব অবস্থা তিনি পুরোপুরি জানেন, আর তার উপর তাঁর কর্তৃত্ব পূর্ণ।"
          },
          {
            "en": "The second reading takes the nearness as that of the angels who take the soul. At-Tabari gives it as his only gloss: Our messengers who seize his soul are nearer to him than you. Ibn Kathir's Arabic note is a single word, bi-mala'ikatina, with Our angels, and al-Muyassar says the same. Al-Qurtubi and al-Baghawi each record this reading as well, under qila: Our messengers who take charge of seizing it, in al-Qurtubi's wording, and who seize his soul, in al-Baghawi's.",
            "bn": "দ্বিতীয় ব্যাখ্যায় নৈকট্যটা সেই ফেরেশতাদের, যারা প্রাণ কবজ করেন। তাবারী এটাকেই একমাত্র ব্যাখ্যা হিসেবে দেন: আমার দূতেরা, যারা তার রূহ কবজ করে, তারা তোমাদের চেয়ে তার বেশি নিকটে। ইবন কাসীরের আরবি টীকা মাত্র একটি শব্দ, বিমালাইকাতিনা, আমার ফেরেশতাদের মাধ্যমে। মুয়াসসারও একই কথা বলে। কুরতুবী আর বাগাভী দুজনেই কীলা দিয়ে এই ব্যাখ্যাটাও উল্লেখ করেন। কুরতুবীর ভাষায়, আমার দূতেরা, যারা তা কবজ করার দায়িত্বে আছে। বাগাভীর ভাষায়, যারা তার রূহ কবজ করে।"
          },
          {
            "en": "As-Sa'di does not choose. His gloss joins both: We are nearer to him than you, bi-'ilmina wa mala'ikatina, by Our knowledge and by Our angels. This article leaves the readings where the commentators leave them. The English rendering on this page carries a bracket, [i.e., Our angels], and that bracket is the translator's choice, not a source; the Bengali rendering instead brackets the pronoun ilayhi as the soul. Neither bracket settles a question that the tafsirs themselves keep open.",
            "bn": "সা'দী কোনোটা বেছে নেন না। তাঁর ব্যাখ্যায় দুটোই একসাথে: আমি তোমাদের চেয়ে তার বেশি নিকটে, বিইলমিনা ওয়া মালাইকাতিনা, আমার জ্ঞানে আর আমার ফেরেশতাদের মাধ্যমে। এ লেখাও ব্যাখ্যাগুলোকে সেখানেই রাখছে, যেখানে তাফসীরকারেরা রেখেছেন। এ পাতার ইংরেজি অনুবাদে বন্ধনীতে আছে, অর্থাৎ আমার ফেরেশতারা। সেটা অনুবাদকের বেছে নেওয়া, কোনো সূত্র নয়। আর বাংলা অনুবাদ ইলাইহি সর্বনামটাকে বন্ধনীতে প্রাণ বলে ধরেছে। তাফসীরগুলো নিজেরাই যে প্রশ্ন খোলা রেখেছে, কোনো বন্ধনী তার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers Who Do Not Fail",
          "bn": "দায়িত্বে অবহেলা নেই যাঁদের"
        },
        "p": [
          {
            "en": "For the reading of the angels, Ibn Kathir cites 6:61 and 6:62, in his Arabic and in the abridged English alike: He is the subjugator over His servants, and He sends guardians over you, until, when death comes to any of you, Our messengers take him, and they do not fail in their duty; then they are returned to Allah, their true Lord. The plural, rusuluna, Our messengers, puts a company at the moment of death. On this reading the room is fuller than the watchers know.",
            "bn": "ফেরেশতাদের ব্যাখ্যার পক্ষে ইবন কাসীর ৬:৬১ ও ৬:৬২ আয়াত উদ্ধৃত করেন, আরবিতেও, সংক্ষিপ্ত ইংরেজিতেও: তিনি তাঁর বান্দাদের উপর পরাক্রমশালী, তিনি তোমাদের উপর রক্ষক পাঠান। অবশেষে তোমাদের কারও মৃত্যু এলে আমার দূতেরা তাকে তুলে নেয়, আর তারা দায়িত্বে কোনো ত্রুটি করে না। তারপর তাদের ফিরিয়ে নেওয়া হয় আল্লাহর কাছে, যিনি তাদের প্রকৃত অভিভাবক। রুসুলুনা, আমার দূতেরা, শব্দটা বহুবচন। মৃত্যুর মুহূর্তে তাই একদল দূতের উপস্থিতি। এ ব্যাখ্যায় ঘরটা পাহারাদারদের জানার চেয়েও বেশি ভরা।"
          },
          {
            "en": "For the reading of knowledge, al-Qurtubi quotes, right after his first gloss, a saying he attributes to 'Amir ibn 'Abd Qays: I have not looked at anything without seeing Allah nearer to me than it. These are a man's own words, not the Prophet's ﷺ, and al-Qurtubi does not present them as a hadith. No commentary consulted here attaches a hadith to these two verses, so none is quoted here. What the commentators bring to the verses instead is other verses and, here, the words of a man who tried to live by them.",
            "bn": "জ্ঞানের ব্যাখ্যার পক্ষে কুরতুবী তাঁর প্রথম ব্যাখ্যার ঠিক পরেই একটি উক্তি আনেন, যা তিনি আমির ইবন আবদ কায়স-এর বলে উল্লেখ করেন: আমি যে জিনিসের দিকেই তাকিয়েছি, আল্লাহকে আমার কাছে সেটার চেয়ে বেশি নিকটে দেখেছি। এটা একজন মানুষের নিজের কথা, নবী ﷺ-এর কথা নয়, আর কুরতুবী একে হাদিস হিসেবে উপস্থাপন করেন না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটাই এই দুই আয়াতের সাথে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না। তাফসীরকারেরা এর বদলে এনেছেন অন্য আয়াত, আর এখানে এমন একজনের কথা, যিনি এসব আয়াত মেনে জীবন কাটাতে চেয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "They Look Yet Do Not See",
          "bn": "চোখ খোলা, তবু অদেখা"
        },
        "p": [
          {
            "en": "Two verbs of sight face each other across the pair. Tanzurun in 56:84 is from nazar, turning the eyes towards something. La tubsirun in 56:85 negates absara, to see, to perceive what is there. The watchers do the first completely and fail at the second. That pairing is this article's own observation from the wording; no commentator consulted here draws it out. What the commentators do say, each in his own way, is what it is that goes unseen.",
            "bn": "এই দুই আয়াতে দেখার দুটি ক্রিয়া মুখোমুখি দাঁড়িয়ে। ৫৬:৮৪ আয়াতের তানযুরূন এসেছে নাযার থেকে, কোনো কিছুর দিকে চোখ ফেরানো। ৫৬:৮৫ আয়াতের লা তুবসিরূন হলো আবসারা-র নেতিবাচক রূপ। আবসারা মানে দেখা, যা আছে তা চোখে ধরা। পাহারাদারেরা প্রথম কাজটা পুরোপুরি করে, দ্বিতীয়টায় ব্যর্থ হয়। এই জোড়টা এ লেখার নিজস্ব পর্যবেক্ষণ, শব্দ থেকে টানা। যেসব তাফসীর দেখা হয়েছে, তার কোনোটাই একে আলাদা করে তুলে ধরেনি। তাফসীরকারেরা যা বলেন, তা হলো অদেখা জিনিসটা আসলে কী।"
          },
          {
            "en": "Ibn Kathir: la tarawnahum, you do not see them, meaning the angels, and al-Muyassar and al-Qurtubi say the same. Ma'arif al-Qur'an, keeping to its reading of knowledge and power, says the people around are unable to see Him. Al-Baghawi's note on la tubsirun is two words, alladhina hadaruhu, those who were present at him. His wording leaves open whether it names who fails to see, the family in the room, or what goes unseen, those who came to the dying man. This article does not settle it.",
            "bn": "ইবন কাসীর বলেন: লা তারাওনাহুম, তোমরা তাদের দেখো না, অর্থাৎ ফেরেশতাদের। মুয়াসসার আর কুরতুবীও একই কথা বলেন। মাআরিফুল কুরআন জ্ঞান আর ক্ষমতার ব্যাখ্যাতেই থাকে। তার কথায়, চারপাশের লোকেরা তাঁকে দেখতে পায় না। লা তুবসিরূন নিয়ে বাগাভীর টীকা মাত্র দুই শব্দের: আল্লাযীনা হাদারূহু, যারা তার কাছে উপস্থিত হয়েছে। তাঁর ভাষা থেকে বোঝা যায় না, এ দুই শব্দ কাদের কথা বলছে। যারা দেখতে পায় না তাদের, অর্থাৎ ঘরের পরিবারকে? নাকি যাদের দেখা যায় না তাদের, অর্থাৎ মুমূর্ষুর কাছে যারা এসেছে? এ লেখা বিষয়টির মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim of Control Answered",
          "bn": "নিয়ন্ত্রণের দাবির জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two readings, each with qila, that hear the scene as a reply. In the first it answers those who said of their brothers, had they been with us they would not have died or been killed, words found at 3:156: did they bring back the soul of any of them when it reached the throat? In the second: why did you not hold his soul in his body, with all your eagerness for his life to be prolonged and your love for him to stay? That reading, in his text, answers the saying we die and live, and nothing destroys us but time, found at 45:24.",
            "bn": "কুরতুবী কীলা দিয়ে আরও দুটি ব্যাখ্যা উল্লেখ করেন, যেখানে দৃশ্যটা একটা জবাব। প্রথমটায় জবাব তাদের প্রতি, যারা নিজেদের ভাইদের সম্পর্কে বলেছিল, তারা আমাদের কাছে থাকলে মরত না, নিহতও হতো না। কথাগুলো আছে ৩:১৫৬ আয়াতে। প্রশ্ন হলো, তাদের কারও প্রাণ কণ্ঠে পৌঁছালে তারা কি তা ফিরিয়ে দিতে পেরেছিল? দ্বিতীয়টায়: তার আয়ু দীর্ঘ হোক, এ নিয়ে তোমাদের এত আগ্রহ, তাকে ধরে রাখার এত ভালোবাসা, তবু তার প্রাণ দেহে আটকে রাখলে না কেন? কুরতুবীর বর্ণনায় এ ব্যাখ্যা তাদের কথার জবাব, আমরা মরি আর বাঁচি, কাল ছাড়া কিছুই আমাদের ধ্বংস করে না। কথাটা আছে ৪৫:২৪ আয়াতে।"
          },
          {
            "en": "Ma'arif al-Qur'an frames the passage the same way. Denial of the Resurrection, it says, amounts in a way to a claim that people's lives and souls are under their own control, and the dying person is the example that refutes it: his near and dear ones want him to live longer, and none of them can intervene. At-Tabari, on 56:85, also records a grammarian of Basra who hears the passage as answering those who claimed they could avoid death. Where that challenge lands belongs to 56:86 and 56:87.",
            "bn": "মাআরিফুল কুরআন অংশটাকে একইভাবে দেখে। তার কথায়, পুনরুত্থান অস্বীকার করা এক অর্থে এই দাবি করা যে মানুষের জীবন আর প্রাণ তার নিজের নিয়ন্ত্রণে। মুমূর্ষু মানুষটি সেই দাবি খণ্ডনের উদাহরণ। তার আপনজনেরা চায় সে আরও বাঁচুক, অথচ তাদের কেউ বাধা দিতে পারে না। তাবারীও ৫৬:৮৫ আয়াতের আলোচনায় বসরার এক ভাষাবিদের মত উল্লেখ করেন। তাঁর মতে অংশটা তাদের জবাব, যারা দাবি করত তারা মৃত্যু এড়াতে পারে। সেই চ্যালেঞ্জ কোথায় গিয়ে দাঁড়ায়, তা ৫৬:৮৬ ও ৫৬:৮৭ আয়াতের বিষয়।"
          },
          {
            "en": "Where this article speaks of deniers, it means those whom the verses and their commentators describe: people who denied the return and claimed a hold on life they did not have. The verses speak only of what they name and license nothing against any living person or community. Nor do they license a reading of anyone's death. What watchers see at a bedside, ease or struggle, is not offered here as evidence of the dying person's standing with Allah. The verses say only that the watchers cannot see what is nearest.",
            "bn": "এ লেখায় যেখানে অস্বীকারকারীদের কথা এসেছে, সেখানে বোঝানো হয়েছে তাদের, যাদের কথা আয়াতগুলো আর তাফসীরকারেরা বলেছেন: যারা ফিরে যাওয়াকে অস্বীকার করত আর জীবনের উপর এমন দখল দাবি করত যা তাদের ছিল না। আয়াতগুলো যা বর্ণনা করে তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এগুলো দেয় না। কারও মৃত্যুকে ব্যাখ্যা করার অনুমতিও দেয় না। শয্যার পাশে দাঁড়িয়ে মানুষ যা দেখে, স্বস্তি হোক বা কষ্ট, তা এখানে আল্লাহর কাছে মুমূর্ষুর অবস্থানের প্রমাণ হিসেবে আনা হয়নি। আয়াত শুধু বলে, যা সবচেয়ে কাছে, পাহারাদারেরা তা দেখতে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning From the Bedside Chair",
          "bn": "শয্যার পাশের চেয়ার থেকে শেখা"
        },
        "p": [
          {
            "en": "The pair seats the reader in the chair of the onlooker before it puts him in the bed. Most people sit beside a dying relative before they die themselves, and the verses use that experience rather than an abstraction. The love in the room is real and the closeness is real, and neither reaches. Whichever gloss of nearness is taken, power and knowledge or the messengers who take the soul, the people in the room are neither the nearest presence nor the ones deciding.",
            "bn": "এই দুই আয়াত পাঠককে বিছানায় শোয়ানোর আগে বসায় পাশের চেয়ারে, যে তাকিয়ে থাকে তার জায়গায়। বেশির ভাগ মানুষ নিজে মারা যাওয়ার আগে কোনো মুমূর্ষু আপনজনের পাশে বসে। আয়াত কোনো তত্ত্ব দিয়ে নয়, সেই অভিজ্ঞতা দিয়েই কথা বলে। ঘরের ভালোবাসা সত্যি, কাছে থাকাটাও সত্যি, অথচ কোনোটাই পৌঁছায় না। নৈকট্যের যে ব্যাখ্যাই নেওয়া হোক, ক্ষমতা আর জ্ঞান, কিংবা প্রাণ কবজকারী দূতেরা, ঘরের মানুষগুলো সবচেয়ে নিকটের উপস্থিতিও নয়, সিদ্ধান্তদাতাও নয়।"
          },
          {
            "en": "What follows from that is practical. The limit of human control is best learned in the chair, while there is still time to act on the lesson, not in the bed. Visiting the sick, sitting with the dying, washing and burying a relative: each sets that limit in front of the eyes, and the verses ask whether we see it or only look at it. The sentence that opened at 56:83 still waits for its closing clause, and that clause belongs to the verses that follow.",
            "bn": "এ থেকে যা আসে, তা একেবারে বাস্তব। মানুষের নিয়ন্ত্রণের সীমা শেখার ভালো জায়গা ওই চেয়ার, বিছানা নয়, কারণ তখনো শিক্ষাটা কাজে লাগানোর সময় থাকে। অসুস্থকে দেখতে যাওয়া, মুমূর্ষুর পাশে বসা, আপনজনকে গোসল দিয়ে দাফন করা, এর প্রতিটিই সেই সীমাকে চোখের সামনে এনে রাখে। আয়াত জানতে চায়, আমরা কি সেটা দেখি, নাকি শুধু তাকিয়েই থাকি। ৫৬:৮৩ আয়াতে যে বাক্য শুরু হয়েছিল, তার শেষ অংশ এখনো বাকি। সেটা পরের আয়াতগুলোর বিষয়।"
          }
        ]
      }
    ]
  },
  "56:89": {
    "sections": [
      {
        "h": {
          "en": "Answer to the Nearest Rank",
          "bn": "সবচেয়ে নিকটজনের জবাব"
        },
        "p": [
          {
            "en": "Fa-rawhun wa-rayhanun wa-jannatu na'im: then rawh and rayhan and a garden of bliss. These four Arabic words answer the condition set in 56:88, if he was of those brought near. Ma'arif al-Qur'an reads the passage as a summary of the surah's opening: the three groups sorted there, the foremost, the companions of the right and the deniers, are now named by what meets each of them at death. Our verse gives the first of the three answers.",
            "bn": "ফারাওহুন ওয়া রায়হানুন ওয়া জান্নাতু না'ঈম: তাহলে রাওহ, রায়হান আর নি'মাতে ভরা জান্নাত। আরবিতে চারটি শব্দ, আর এগুলো ৫৬:৮৮ আয়াতের শর্তের জবাব: সে যদি নৈকট্যপ্রাপ্তদের একজন হয়। মাআরিফুল কুরআন এ অংশকে সূরার শুরুর সারসংক্ষেপ হিসেবে পড়ে। সেখানে মানুষকে যে তিন দলে ভাগ করা হয়েছিল, অগ্রগামী, ডান দিকের লোক আর অস্বীকারকারী, এখন প্রত্যেক দলকে চেনানো হচ্ছে মৃত্যুর সময় তার সামনে যা আসে তা দিয়ে। আমাদের আয়াতে আছে তিনটি জবাবের প্রথমটি।"
          },
          {
            "en": "All three nouns are indefinite, and the words for him are left unsaid; the Muyassar and as-Sa'di both supply them. The Muyassar, glossing 56:88 and 56:89 together, says that the one who was among the foremost, the near, has at his death vast mercy, joy and what gladdens his soul, and a garden of bliss in the hereafter. That short gloss already holds the question this article follows: which gift belongs to the deathbed, and which to the life after it. The commentators do not all answer it alike.",
            "bn": "তিনটি বিশেষ্যই অনির্দিষ্ট, আর 'তার জন্য' কথাটি উহ্য। মুয়াসসার ও সা'দী দুজনেই সেটি জুড়ে দিয়ে পড়েন। মুয়াসসার ৫৬:৮৮ ও ৫৬:৮৯ একসঙ্গে ব্যাখ্যা করে বলে, যে অগ্রগামী নৈকট্যপ্রাপ্তদের একজন ছিল, মৃত্যুর সময় তার জন্য আছে প্রশস্ত রহমত, আনন্দ আর মন ভালো করে দেওয়ার মতো সবকিছু, আর পরকালে নি'মাতের জান্নাত। ছোট্ট এ ব্যাখ্যার ভেতরেই সেই প্রশ্নটা লুকিয়ে আছে, যার পেছনে এ লেখা চলবে: কোন দান মৃত্যুশয্যার, আর কোনটা তার পরের জীবনের? তাফসীরকারেরা সবাই এর একই জবাব দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rawh as Rest or Gladness",
          "bn": "রাওহ: আরাম, না আনন্দ"
        },
        "p": [
          {
            "en": "Rawh, with the r open, is the reading al-Qurtubi calls that of the generality, and its meaning divides the early authorities. Ibn Kathir and at-Tabari both relay from Ibn 'Abbas, through 'Ali b. Abi Talha, that rawh and rayhan mean rest and a place of rest. Mujahid, in both books, says rawh is rest. Abu Hazra, in Ibn Kathir, narrows it to rest from the world, and al-Qurtubi gives rest from the world as the meaning held by Ibn 'Abbas and others.",
            "bn": "রা-তে যবর দিয়ে 'রাওহ' পড়াকে কুরতুবী বলেন সাধারণ কারীদের কিরাআত। এর অর্থ নিয়ে পূর্বসূরিদের মত ভিন্ন। ইবন কাসীর ও তাবারী দুজনেই আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: রাওহ আর রায়হান মানে আরাম আর আরামের জায়গা। মুজাহিদ দুই কিতাবেই বলেন, রাওহ মানে আরাম। ইবন কাসীরে আবু হাযরা অর্থটা আরও নির্দিষ্ট করেন: দুনিয়া থেকে মুক্তির আরাম। কুরতুবীও ইবন আব্বাস (রাঃ) ও অন্যদের মত হিসেবে এ অর্থই দেন।"
          },
          {
            "en": "A second group hears gladness: Sa'id b. Jubayr gives al-farah, joy, in at-Tabari, Ibn Kathir and al-Baghawi, and Ibn Kathir adds as-Suddi. A third hears mercy: Qatada in at-Tabari and Ibn Kathir, al-Hasan in al-Qurtubi. Ad-Dahhak gives forgiveness and mercy in at-Tabari and al-Baghawi, while al-Qurtubi records him as saying rest; the difference is kept as the books give it. Ibn Kathir also relays from Mujahid a broader phrase: a garden and ease.",
            "bn": "আরেক দল শুনেছেন আনন্দের কথা। তাবারী, ইবন কাসীর ও বাগাভীতে সাঈদ ইবন জুবায়র বলেন, রাওহ মানে খুশি, আর ইবন কাসীর তাঁর পাশে সুদ্দীর নামও রাখেন। তৃতীয় দল শুনেছেন রহমতের কথা: তাবারী ও ইবন কাসীরে কাতাদা, আর কুরতুবীতে হাসান। তাবারী ও বাগাভীতে দাহহাক বলেন মাগফিরাত ও রহমত, অথচ কুরতুবী তাঁর মুখে বসান আরামের কথা। কিতাবে যেমন আছে, পার্থক্যটা এখানে তেমনই রাখা হলো। ইবন কাসীর মুজাহিদ থেকে আরও প্রশস্ত একটি কথাও আনেন: জান্নাত আর স্বচ্ছন্দ জীবন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi add rarer glosses. Al-Qutabi, in al-Qurtubi, reads the phrase as a pleasant breeze for the near one in the grave. Abu Bakr al-Warraq, in al-Baghawi, takes rawh as rescue from the Fire and rayhan as entry into the abode that lasts. Al-Qurtubi also records Abu l-'Abbas b. 'Ata' reading the three gifts as kinds of nearness to Allah in the hereafter; that reading is his alone, and nothing here rests on it.",
            "bn": "কুরতুবী ও বাগাভী আরও কিছু বিরল ব্যাখ্যা যোগ করেন। কুরতুবীতে কুতাবী বলেন, অর্থ হলো কবরে নৈকট্যপ্রাপ্ত ব্যক্তি পাবেন মধুর হাওয়া। বাগাভীতে আবু বকর ওয়াররাক বলেন, রাওহ মানে জাহান্নাম থেকে মুক্তি, আর রায়হান মানে চিরস্থায়ী ঘরে প্রবেশ। কুরতুবী আবুল আব্বাস ইবন আতার একটি কথাও লিখে রাখেন, যেখানে তিনটি দানকে পরকালে আল্লাহর নৈকট্যের বিভিন্ন রূপ হিসেবে পড়া হয়েছে। কথাটি শুধু তাঁর নিজের, আর এ লেখার কিছুই এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Relief Like a Cool Breeze",
          "bn": "গুমোট গরমে শীতল হাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari, after setting out these views, states his own preference: rawh means joy, mercy and forgiveness. He traces the word to an Arab expression, wajadtu rawhan, I found rawh, said of someone who meets a breeze that relieves the distress of heat. On his reading the first gift is named after a familiar feeling, the moment stifling air moves and a person can breathe again. The image is the commentator's, drawn from how the Arabs spoke.",
            "bn": "এসব মত সাজিয়ে দেখানোর পর তাবারী নিজের পছন্দ জানান: রাওহ মানে আনন্দ, রহমত ও মাগফিরাত। শব্দটির মূল তিনি খুঁজে পান আরবদের এক কথায়: ওয়াজাদতু রাওহান, আমি রাওহ পেলাম। গরমের কষ্টের মধ্যে কেউ স্বস্তির হাওয়া পেলে এ কথা বলা হয়। তাঁর পাঠে প্রথম দানটির নাম এসেছে এক চেনা অনুভূতি থেকে: গুমোট বাতাস হঠাৎ নড়ে ওঠে, আর মানুষ আবার শ্বাস নিতে পারে। ছবিটা তাফসীরকারের, আরবদের মুখের ভাষা থেকে নেওয়া।"
          },
          {
            "en": "Ibn Kathir declines to choose. All of these sayings, he writes, are close to one another and correct, because whoever dies among the near receives all of it: mercy, rest, relief, joy, happiness, good provision and a garden of bliss. As-Sa'di gives rawh the same breadth: rest and tranquillity, gladness and delight, the bliss of heart and soul. In his reading rawh names what the inner self receives, set beside a word for what the body receives.",
            "bn": "ইবন কাসীর কোনো একটিকে বেছে নেন না। তিনি লেখেন, এসব কথা একটি আরেকটির কাছাকাছি, আর সবগুলোই সঠিক। কারণ নৈকট্যপ্রাপ্ত অবস্থায় যে মারা যায়, সে এর সবই পায়: রহমত, আরাম, স্বস্তি, আনন্দ, খুশি, উত্তম রিযক আর নি'মাতের জান্নাত। সা'দীও রাওহকে একই রকম প্রশস্ত করে পড়েন: আরাম ও প্রশান্তি, খুশি ও উৎফুল্লতা, হৃদয় ও রূহের নি'মাত। তাঁর ব্যাখ্যায় রাওহ হলো ভেতরের মানুষটির প্রাপ্তির নাম, আর এর পাশে আসে শরীরের প্রাপ্তির জন্য আরেকটি শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rayhan Between Bread and Basil",
          "bn": "রায়হান: রিযিক, না সুবাস"
        },
        "p": [
          {
            "en": "Rayhan is read in three main ways. The first is provision. Ibn Kathir names Ibn 'Abbas, Mujahid and Sa'id b. Jubayr for it, and at-Tabari, al-Qurtubi and al-Baghawi each give it from Mujahid and Sa'id. Al-Qurtubi and al-Baghawi add Muqatil's note that rayhan means provision in the dialect of Himyar, where one says, I went out seeking Allah's rayhan, meaning His provision. Al-Qurtubi supports this with a line of an-Namir b. Tawlab that sets Allah's rayhan beside His peace and His mercy.",
            "bn": "রায়হান শব্দটি মূলত তিনটি অর্থে পড়া হয়েছে। প্রথম অর্থ রিযিক। ইবন কাসীর এ মতের জন্য ইবন আব্বাস (রাঃ), মুজাহিদ ও সাঈদ ইবন জুবায়রের নাম নেন। তাবারী, কুরতুবী ও বাগাভী প্রত্যেকে মুজাহিদ ও সাঈদ থেকে একই কথা আনেন। কুরতুবী ও বাগাভী এর সঙ্গে মুকাতিলের ব্যাখ্যা জুড়ে দেন: হিময়ারের ভাষায় রায়হান মানে রিযিক। সেখানে লোকে বলে, আমি আল্লাহর রায়হান খুঁজতে বের হলাম, মানে তাঁর রিযিক। কুরতুবী এর পক্ষে নামির ইবন তাওলাবের একটি কবিতার চরণ আনেন, যেখানে আল্লাহর সালাম আর রহমতের পাশে তাঁর রায়হানের কথা আছে।"
          },
          {
            "en": "The second is rest. At-Tabari gives it from ad-Dahhak, for whom rawh was forgiveness and mercy and rayhan was rest, and al-Baghawi lists rest as well; Ibn 'Abbas's place of rest, cited above, belongs here too. The third is the plant itself, the sweet-smelling rayhan everyone knows. Al-Qurtubi names al-Hasan and Qatada for it, and Qatada, in at-Tabari, says it is what the dying person is met with at death. Al-Qurtubi adds Abu l-Jawza': when his soul is taken, he is met with bundles of rayhan.",
            "bn": "দ্বিতীয় অর্থ আরাম। তাবারী এটি আনেন দাহহাক থেকে, যাঁর মতে রাওহ মানে মাগফিরাত ও রহমত, আর রায়হান মানে আরাম। বাগাভীর তালিকাতেও আরাম আছে। আগে বলা ইবন আব্বাসের (রাঃ) 'আরামের জায়গা' কথাটিও এ দলেই পড়ে। তৃতীয় অর্থ গাছটি নিজেই, সেই সুগন্ধি রায়হান যা সবাই চেনে। কুরতুবী এর জন্য হাসান ও কাতাদার নাম নেন। তাবারীতে কাতাদা বলেন, মৃত্যুর সময় মৃত্যুপথযাত্রীকে এ দিয়েই স্বাগত জানানো হয়। কুরতুবী আবুল জাওযার কথাও আনেন: রূহ কবজের সময় তাকে রায়হানের গুচ্ছ দিয়ে স্বাগত জানানো হয়।"
          },
          {
            "en": "Abu l-'Aliya, in four of the books, says none of the near leaves this world until a branch of Paradise's rayhan is brought to him; in at-Tabari he smells it and is then taken, in Ibn Kathir his soul is taken in it, and al-Qurtubi has two branches. At-Tabari chooses this third reading as the commonest and most evident sense of the word. As-Sa'di leans the other way: rayhan gathers every bodily pleasure, food, drink and more, or, if it is the known fragrance, one kind names the whole. The garden, he says, combines both gifts.",
            "bn": "চারটি কিতাবে আবুল আলিয়ার কথা আছে: নৈকট্যপ্রাপ্তদের কেউ দুনিয়া ছেড়ে যান না, যতক্ষণ না জান্নাতের রায়হানের একটি ডাল তাঁর কাছে আনা হয়। তাবারীতে তিনি তা শোঁকেন, তারপর রূহ কবজ হয়। ইবন কাসীরে রূহ কবজ হয় সেই ডালের ভেতরেই, আর কুরতুবীতে ডাল দুটি। তাবারী এ তৃতীয় অর্থই বেছে নেন, কারণ শব্দটির সবচেয়ে প্রচলিত ও স্পষ্ট অর্থ এটাই। সা'দী ঝোঁকেন অন্য দিকে। তাঁর মতে রায়হান খাবার, পানীয় ও এমন সব শারীরিক স্বাদের নাম। আর এটি পরিচিত সুগন্ধি হলে এক প্রকারের নাম দিয়ে পুরো জাতকে বোঝানো হয়েছে। তিনি বলেন, জান্নাত এ দুটিকেই একসঙ্গে ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With a Damma",
          "bn": "পেশ দিয়ে আরেক পাঠ"
        },
        "p": [
          {
            "en": "A second reading gives the first word a damma: fa-ruhun, a word that also means soul. Ibn Kathir relays from Imam Ahmad that 'A'isha heard the Messenger of Allah ﷺ recite it so, and adds that Abu Dawud, at-Tirmidhi and an-Nasa'i record it through Harun b. Musa al-A'war. Abu Dawud's wording (3991): Narrated Aisha, Ummul Mu'minin: I heard the Messenger of Allah (ﷺ) read: \"(There is for him) Rest and satisfaction\" (faruhun wa rayhan). Abu Dawud gives no grading.",
            "bn": "আরেকটি কিরাআতে প্রথম শব্দের রা-তে পেশ: ফারূহুন। এ শব্দের আরেক অর্থ রূহ বা প্রাণ। ইবন কাসীর ইমাম আহমাদ থেকে আনেন, আয়েশা (রাঃ) রাসূলুল্লাহ ﷺ-কে এভাবে পড়তে শুনেছেন। তিনি আরও বলেন, আবু দাউদ, তিরমিযী ও নাসাঈ হারুন ইবন মূসা আল-আওয়ারের সূত্রে এটি বর্ণনা করেছেন। আবু দাউদের ভাষ্য (৩৯৯১): আয়েশা (রাঃ) বলেন, আমি নবী ﷺ-কে আয়াতটি এভাবে পড়তে শুনেছি: ফারূহুন ওয়া রায়হান। আবু দাউদ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "At-Tirmidhi records the same report (2938) and grades it himself: hasan gharib, known to him only through Harun al-A'war. Ibn Kathir and al-Baghawi say this was the reading of Ya'qub alone, the others reading rawh. Al-Qurtubi adds al-Hasan, Qatada, Nasr b. 'Asim, al-Jahdari, and Ruways and Zayd from Ya'qub, and says it is also narrated from Ibn 'Abbas. The difference is one vowel, carried by transmitted recitation.",
            "bn": "তিরমিযীও একই বর্ণনা এনেছেন (২৯৩৮), আর নিজেই এর মান বলে দিয়েছেন: হাসান গারীব। তাঁর জানামতে হারুন আল-আওয়ার ছাড়া আর কারও সূত্রে এটি আসেনি। ইবন কাসীর ও বাগাভী বলেন, এ পাঠ শুধু ইয়াকুবের, বাকিরা পড়েছেন রাওহ। কুরতুবী এ পাঠে আরও যোগ করেন হাসান, কাতাদা, নাসর ইবন আসিম, জাহদারী, আর ইয়াকুব থেকে রুওয়াইস ও যায়দকে। তিনি বলেন, ইবন আব্বাস (রাঃ) থেকেও এটি বর্ণিত। পার্থক্য একটিমাত্র হরকতের, যা এসেছে বর্ণনাসূত্রে পাওয়া তিলাওয়াত থেকে।"
          },
          {
            "en": "What does ruh mean on this reading? At-Tabari reports that its readers took ruh as the person's own soul and rayhan as the known plant: the souls of the near leave their bodies at death with rayhan they smell. Al-Hasan, in at-Tabari, says his soul goes out in a rayhan. Al-Qurtubi gives al-Hasan another line, that ruh is mercy, since mercy is like life to its receiver, and explains 'A'isha's reading as lasting and life in Paradise. Al-Baghawi gives al-Hasan's view, Qatada's mercy, and an unnamed one: life and lasting.",
            "bn": "এ পাঠে রূহের অর্থ কী? তাবারী জানান, যাঁরা এভাবে পড়েছেন তাঁরা রূহ বলতে মানুষের নিজের প্রাণ বুঝেছেন, আর রায়হান বলতে চেনা গাছটি। অর্থাৎ মৃত্যুর সময় নৈকট্যপ্রাপ্তদের রূহ শরীর থেকে বের হয় রায়হানের ঘ্রাণ নিতে নিতে। তাবারীতে হাসান বলেন, তাঁর রূহ বের হয় একটি রায়হানের ভেতরে। কুরতুবী হাসানের আরেকটি কথা আনেন: রূহ মানে রহমত, কারণ রহমতপ্রাপ্তের কাছে রহমত জীবনের মতো। আয়েশার (রাঃ) পাঠের অর্থ তিনি করেন জান্নাতে স্থায়িত্ব ও জীবন। বাগাভী আনেন হাসানের মত, কাতাদার রহমতের কথা, আর নামহীন এক মত: জীবন ও স্থায়িত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Deathbed or Beyond",
          "bn": "মৃত্যুশয্যায়, না পরকালে"
        },
        "p": [
          {
            "en": "When are these gifts given? The early authorities differed. Ar-Rabi' b. Khuthaym, in at-Tabari, says of the near: this is at death, and of rawh and rayhan: it is brought to him from Paradise. In al-Qurtubi he adds that the garden is kept hidden for him until he is raised. Al-Hasan, in at-Tabari, says the reverse: that is in the hereafter. The report then has someone in the gathering answer him: by Allah, they see it at death.",
            "bn": "এ দানগুলো কখন দেওয়া হয়? পূর্বসূরিদের মত এখানে ভিন্ন। তাবারীতে রাবী ইবন খুসাইম নৈকট্যপ্রাপ্তদের সম্পর্কে বলেন, এটা মৃত্যুর সময়ের কথা। আর রাওহ ও রায়হান সম্পর্কে বলেন, এগুলো জান্নাত থেকে তার কাছে আনা হয়। কুরতুবীতে তিনি যোগ করেন, জান্নাত তার জন্য লুকিয়ে রাখা থাকে পুনরুত্থান পর্যন্ত। তাবারীতে হাসান বলেন উল্টো কথা: এটা পরকালে। বর্ণনায় এরপর আছে, মজলিসের একজন তাঁকে জবাব দিলেন: আল্লাহর কসম, তাঁরা মৃত্যুর সময়ই তা দেখতে পান।"
          },
          {
            "en": "Others place the glad news at death without denying what follows. Ibn Kathir says the angels give the near these tidings at death, and Ibn Zayd, in at-Tabari, says of the garden: it has been shown to him. As-Sa'di says the news given at the point of death almost makes souls fly with joy. He reads it beside 41:30 to 41:32, where angels descend on those who said our Lord is Allah and stood firm, and notes that 10:64, glad tidings in this world's life, has been explained as this very news.",
            "bn": "অন্যরা সুসংবাদটাকে মৃত্যুর মুহূর্তে রাখেন, তবে পরের কিছুকে অস্বীকার করেন না। ইবন কাসীর বলেন, মৃত্যুর সময় ফেরেশতারা নৈকট্যপ্রাপ্তদের এ সুসংবাদ দেন। তাবারীতে ইবন যায়দ জান্নাত সম্পর্কে বলেন: তা তার সামনে পেশ করা হয়েছে। সা'দী বলেন, মৃত্যুর মুহূর্তে দেওয়া এ সুসংবাদের খুশিতে রূহ যেন উড়ে যেতে চায়। তিনি একে পড়েন ৪১:৩০ থেকে ৪১:৩২ আয়াতের পাশে, যেখানে যারা বলেছে আমাদের রব আল্লাহ, তারপর অবিচল থেকেছে, তাদের উপর ফেরেশতা নামে। তিনি আরও বলেন, ১০:৬৪ আয়াতে দুনিয়ার জীবনের যে সুসংবাদ, তার ব্যাখ্যা করা হয়েছে এই সুসংবাদ দিয়েই।"
          },
          {
            "en": "Ibn Kathir's remark that the near receive all of it lets a reader hold both moments, and the Muyassar divides it the same way: mercy and joy at death, the garden in the hereafter. Ibn Kathir also relays Muhammad b. Ka'b: no one dies until he knows whether he is of the people of Paradise or of the Fire. Still, ar-Rabi' and al-Hasan stand on two sides in at-Tabari's report, and this article leaves them there.",
            "bn": "নৈকট্যপ্রাপ্তরা এর সবই পান, ইবন কাসীরের এ কথা পাঠককে দুটি মুহূর্তই একসঙ্গে ধরে রাখতে দেয়। মুয়াসসারও একইভাবে ভাগ করে: মৃত্যুর সময় রহমত ও আনন্দ, আর পরকালে জান্নাত। ইবন কাসীর মুহাম্মাদ ইবন কা'বের কথাও আনেন: কেউ মারা যায় না, যতক্ষণ না সে জানতে পারে সে জান্নাতবাসী না জাহান্নামবাসী। তবু তাবারীর বর্ণনায় রাবী ও হাসান দুই দিকে দাঁড়িয়ে আছেন, আর এ লেখা তাঁদের সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Glad News Before the Meeting",
          "bn": "সাক্ষাতের আগে সুসংবাদ"
        },
        "p": [
          {
            "en": "Ibn Kathir ties the verse to narrations about the dying. He recalls al-Bara''s long report on the soul's departure but names no collection for it here, and he points to a long report from Tamim ad-Dari without grading it; both are only mentioned. Imam Ahmad's report through 'Abd ar-Rahman b. Abi Layla, from an unnamed Companion, recites this verse; it was discussed at 56:93, and its wording is not quoted here.",
            "bn": "ইবন কাসীর আয়াতটিকে মৃত্যুপথযাত্রীদের নিয়ে কয়েকটি বর্ণনার সঙ্গে যুক্ত করেন। রূহ বের হওয়া নিয়ে বারা (রাঃ)-এর দীর্ঘ বর্ণনার কথা তিনি মনে করিয়ে দেন, তবে এখানে কোনো হাদীসগ্রন্থের নাম দেন না। তামীম দারী (রাঃ)-এর একটি দীর্ঘ বর্ণনার দিকেও ইঙ্গিত করেন, কোনো মান না বলে। দুটিরই এখানে শুধু উল্লেখ। আবদুর রহমান ইবন আবী লায়লার সূত্রে ইমাম আহমাদের বর্ণনায় নামহীন এক সাহাবী থেকে এ আয়াত পড়ার কথা আছে। ৫৬:৯৩ আয়াতের আলোচনায় এটি এসেছে, তাই এর ভাষ্য এখানে উদ্ধৃত করা হলো না।"
          },
          {
            "en": "For a sound narration, Ibn Kathir points to the Sahih, saying it holds a hadith from 'A'isha with the same meaning. Muslim records it (2684a): A'isha reported that Allah's Messenger (ﷺ) said: He who loves to meet Allah, Allah loves to meet him, and he who dislikes to meet Allah, Allah abhors to meet him. I ('A'isha) said: Allah's Apostle, so far as the feeling of aversion against death is concerned, we all have this feeling.",
            "bn": "সহীহ বর্ণনার জন্য ইবন কাসীর সহীহ গ্রন্থের দিকে ইশারা করেন। তিনি বলেন, সেখানে আয়েশা (রাঃ) থেকে একই অর্থের একটি হাদীস আছে। মুসলিম এটি বর্ণনা করেছেন (২৬৮৪ক)। আয়েশা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: যে আল্লাহর সাক্ষাৎ ভালোবাসে, আল্লাহও তার সাক্ষাৎ ভালোবাসেন। আর যে আল্লাহর সাক্ষাৎ অপছন্দ করে, আল্লাহও তার সাক্ষাৎ অপছন্দ করেন। আমি বললাম, হে আল্লাহর নবী, এর মানে কি মৃত্যুকে অপছন্দ করা? আমরা তো সবাই মৃত্যুকে অপছন্দ করি।"
          },
          {
            "en": "Thereupon he (the Holy Prophet) said: It is not that (which you construe), but (this) that when a believer (at the time of death) is given the glad tidings of the mercy of Allah, His Pleasure, and of Paradise, he loves to meet Allah, and Allah also loves to meet him, and when an unbeliever is given the news of the torment at the Hand of Allah, and Hardship to be imposed by Him, he dislikes to meet Allah and Allah also abhors to meet him. Muslim's wording does not mention 56:89; it is a general narration that Ibn Kathir sets beside the verse for its meaning.",
            "bn": "তিনি বললেন: ব্যাপারটা তেমন নয়। বরং মুমিনকে যখন আল্লাহর রহমত, তাঁর সন্তুষ্টি আর তাঁর জান্নাতের সুসংবাদ দেওয়া হয়, তখন সে আল্লাহর সাক্ষাৎ ভালোবাসে, আর আল্লাহও তার সাক্ষাৎ ভালোবাসেন। আর কাফিরকে যখন আল্লাহর আযাব ও তাঁর অসন্তুষ্টির সংবাদ দেওয়া হয়, তখন সে আল্লাহর সাক্ষাৎ অপছন্দ করে, আর আল্লাহও তার সাক্ষাৎ অপছন্দ করেন। মুসলিমের ভাষ্যে ৫৬:৮৯ আয়াতের উল্লেখ নেই। এটি একটি সাধারণ হাদীস, যা ইবন কাসীর অর্থের মিল দেখাতে আয়াতের পাশে রেখেছেন।"
          },
          {
            "en": "Ibn Kathir then turns to where believers' souls go. He relays from Ahmad a report of Umm Hani' whose chain includes Ibn Lahi'a, and a report of Ka'b b. Malik, which an-Nasa'i also records (2073) without a grading of his own; both are mentioned, not quoted. Muslim records Ibn Mas'ud's report on the martyrs' souls (1887) under 3:169. None of these is attached to 56:89, and nothing here rests on them.",
            "bn": "এরপর ইবন কাসীর আলোচনা করেন মুমিনদের রূহ কোথায় যায় তা নিয়ে। তিনি আহমাদ থেকে উম্মে হানী (রাঃ)-এর একটি বর্ণনা আনেন, যার সনদে ইবন লাহীআ আছেন। কা'ব ইবন মালিক (রাঃ)-এর একটি বর্ণনাও আনেন, যা নাসাঈও এনেছেন (২০৭৩), তবে নিজে কোনো মান বলেননি। দুটিরই শুধু উল্লেখ, উদ্ধৃতি নয়। শহীদদের রূহ নিয়ে ইবন মাসউদ (রাঃ)-এর বর্ণনা মুসলিম এনেছেন (১৮৮৭), ৩:১৬৯ আয়াতের ব্যাখ্যায়। এগুলোর কোনোটিই ৫৬:৮৯ আয়াতের সঙ্গে যুক্ত নয়, আর এখানে কিছুই এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rank Earned Before Dying",
          "bn": "মৃত্যুর আগেই গড়া মর্যাদা"
        },
        "p": [
          {
            "en": "The verse answers a condition, in kana, if he was, and that condition is settled by a life, not by a deathbed. Ibn Kathir describes the near of 56:88 by their conduct: they kept the obligations and the recommended acts, and avoided the forbidden, the disliked and even some of the allowed. The gifts come as the answer to that life. No one standing by can bring a soul back, and no one standing by can hand it these gifts.",
            "bn": "আয়াতটি একটি শর্তের জবাব: ইন কানা, সে যদি হয়। আর সে শর্ত পূরণ হয় গোটা জীবন দিয়ে, মৃত্যুশয্যায় নয়। ইবন কাসীর ৫৬:৮৮ আয়াতের নৈকট্যপ্রাপ্তদের চেনান তাঁদের আমল দিয়ে। তাঁরা ফরজ ও মুস্তাহাব পালন করতেন, আর হারাম, মাকরূহ, এমনকি কিছু হালাল থেকেও দূরে থাকতেন। দানগুলো আসে সেই জীবনের জবাব হিসেবে। পাশে দাঁড়ানো কেউ রূহ ফিরিয়ে আনতে পারে না, আর পাশে দাঁড়ানো কেউ তার হাতে এ দানগুলো তুলেও দিতে পারে না।"
          },
          {
            "en": "Nor can anyone say who received them. The verse describes a rank, not a list of names, and licenses no claim about the state of any person, past or present, at death. A reader can instead ask which of his days move toward that rest and which only move away from effort. At-Tabari's breeze after heat is a picture worth carrying: the relief comes after the heat, and a believer may hope for it while still bearing the heat of obedience.",
            "bn": "কে এ দান পেয়েছে, তা-ও কেউ বলতে পারে না। আয়াতটি একটি মর্যাদার বর্ণনা দেয়, কোনো নামের তালিকা নয়। অতীতের বা বর্তমানের কোনো মানুষের মৃত্যুকালীন অবস্থা নিয়ে দাবি করার অনুমতি এ আয়াত দেয় না। পাঠক বরং নিজেকে জিজ্ঞেস করতে পারেন, তাঁর কোন দিনগুলো সেই আরামের দিকে এগোচ্ছে, আর কোনগুলো শুধু পরিশ্রম থেকে পালাচ্ছে। তাবারীর গরমের পর শীতল হাওয়ার ছবিটা সঙ্গে রাখার মতো। স্বস্তি আসে গরমের পরে, আর আনুগত্যের তাপ সইতে সইতেই একজন মুমিন সে হাওয়ার আশা করতে পারেন।"
          }
        ]
      }
    ]
  },
  "56:91": {
    "sections": [
      {
        "h": {
          "en": "The Second Branch Answered",
          "bn": "দ্বিতীয় শর্তের জবাব"
        },
        "p": [
          {
            "en": "Surah al-Waqi'ah returns near its close to the division it began with. At the opening, 56:7 sorts people into three kinds; near the end the same three are named again, this time at the bedside of a dying person. Ma'arif al-Qur'an reads 56:88 to 56:94 as that summary: the foremost, the companions of the right, and the deniers who went astray. Our verse answers the second branch. 56:90 sets the condition, wa-amma in kana min ashab al-yamin, and if he was of the companions of the right, and 56:91 gives the answer in five words.",
            "bn": "সূরা ওয়াকিআ শেষের কাছে এসে আবার ফিরে যায় সেই ভাগে, যা দিয়ে সে শুরু করেছিল। শুরুতে ৫৬:৭ আয়াত মানুষকে তিনটি ভাগে ভাগ করে। শেষের দিকে সেই তিন দলের নাম আবার আসে, এবার মৃত্যুপথযাত্রী এক মানুষের শিয়রে। মাআরিফুল কুরআন ৫৬:৮৮ থেকে ৫৬:৯৪ পর্যন্ত আয়াতগুলোকে সেই সারকথা হিসেবেই পড়ে: অগ্রগামীরা, ডান দিকের দল, আর পথভ্রষ্ট অস্বীকারকারীরা। আমাদের আয়াত দ্বিতীয় শাখার জবাব। ৫৬:৯০ আয়াত শর্তটা রাখে, ওয়া আম্মা ইন কানা মিন আসহাবিল ইয়ামীন, আর সে যদি ডান দিকের দলের হয়। ৫৬:৯১ আয়াত জবাব দেয় পাঁচ শব্দে।"
          },
          {
            "en": "Fa-salamun laka min ashab al-yamin. Word by word: then peace, for you, from the companions of the right. The Muyassar gives the plainest sense in a single line: if the one who died was of the companions of the right, it is said to him, safety for you and security, because you are of the companions of the right. Nearly every part of that line is read in several ways by the other commentators: who the you is, who speaks the peace, what kind of peace it is, and how the small word min fits the sentence. This article keeps their answers side by side.",
            "bn": "ফাসালামুল লাকা মিন আসহাবিল ইয়ামীন। শব্দে শব্দে: তবে শান্তি, তোমার জন্য, ডান দিকের দল থেকে। মুয়াসসার সবচেয়ে সরল অর্থটা দেয় একটি লাইনেই: মৃত ব্যক্তি যদি ডান দিকের দলের হয়, তাকে বলা হবে, তোমার জন্য নিরাপত্তা ও নিশ্চিন্তি, কারণ তুমি ডান দিকের দলের লোক। অন্য তাফসীরকারেরা এই লাইনের প্রায় প্রতিটি অংশ একাধিকভাবে পড়েন। এই তুমি কে, শান্তির কথাটা কে বলে, শান্তিটা কোন ধরনের, আর ছোট্ট শব্দ মিন বাক্যে কীভাবে বসে। এ প্রবন্ধ তাঁদের উত্তরগুলো পাশাপাশি রাখবে, কোনোটিকে বেছে নেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom Laka Is Said",
          "bn": "লাকা বলা হচ্ছে কাকে"
        },
        "p": [
          {
            "en": "On the first reading, laka is the dying believer himself. Ibn Kathir says the angels give them this good news, saying to one of them: salam laka, that is, no harm is on you, you are going to safety, you are of the companions of the right. As-Sa'di likewise has it said to one of them. At-Tabari's preferred reading speaks to the same person: you are safe from Allah's punishment and from what you dislike, because you are of the companions of the right. On these readings the peace is spoken to the one whose life is ending.",
            "bn": "প্রথম ব্যাখ্যায় লাকা মানে মৃত্যুপথযাত্রী মুমিন নিজে। ইবন কাসীর বলেন, ফেরেশতারা তাদের এই সুসংবাদ দেয়। তাদের একজনকে বলে: সালামুল লাকা, অর্থাৎ তোমার কোনো ক্ষতি নেই, তুমি নিরাপত্তার দিকে চলেছ, তুমি ডান দিকের দলের লোক। সা'দীও বলেন, তাদের একজনকে এ কথা বলা হবে। তাবারী যে ব্যাখ্যাকে সবচেয়ে সঠিক মনে করেন, সেটিও একই মানুষকে সম্বোধন করে: আল্লাহর শাস্তি থেকে আর যা তুমি অপছন্দ করো তা থেকে তুমি নিরাপদ, কারণ তুমি ডান দিকের দলের। এসব ব্যাখ্যায় শান্তির কথা বলা হচ্ছে তাকেই, যার জীবন শেষ হয়ে আসছে।"
          },
          {
            "en": "Al-Qurtubi opens with a different addressee. His first gloss reads: you will see from them nothing but the safety you love, so do not be anxious about them, for they are safe from Allah's punishment. A variant he records, you are spared grief over them, he says has the same meaning. Two further views name the Prophet ﷺ outright: that the companions of the right pray for you, O Muhammad, that Allah send blessing and peace upon you; and that they greet you, O Muhammad. Al-Baghawi begins the same way: safety for you, O Muhammad, from them, so do not be anxious about them.",
            "bn": "কুরতুবীর শুরুতে সম্বোধন অন্য একজনের প্রতি। তাঁর প্রথম ব্যাখ্যা: তুমি তাদের কাছ থেকে তোমার প্রিয় নিরাপত্তা ছাড়া আর কিছু দেখবে না, তাই তাদের নিয়ে দুশ্চিন্তা কোরো না, কারণ তারা আল্লাহর শাস্তি থেকে নিরাপদ। আরেকটি রূপ তিনি উল্লেখ করেন: তাদের নিয়ে দুঃখ থেকে তুমি মুক্ত। তাঁর মতে দুটির অর্থ এক। আরও দুটি মতে সরাসরি নবী ﷺ-এর নাম আসে। একটি হলো, ডান দিকের দল তোমার জন্য দোয়া করে, হে মুহাম্মাদ, যেন আল্লাহ তোমার উপর রহমত ও শান্তি বর্ষণ করেন। অন্যটি, তারা তোমাকে সালাম দেয়, হে মুহাম্মাদ। বাগাভীও শুরু করেন এভাবে: তাদের পক্ষ থেকে তোমার জন্য নিরাপত্তা, হে মুহাম্মাদ, তাই তাদের নিয়ে দুশ্চিন্তা কোরো না।"
          },
          {
            "en": "Neither of them stops there. Al-Qurtubi's list goes on to a reading addressed to the believer: salimta ayyuha al-'abd, you are safe, O servant, from what you dislike, for you are of the companions of the right. Al-Baghawi brings al-Farra' and others with both sides in one sentence: it is granted to you that they are of the companions of the right, or it is said to the companion of the right, it is granted to you that you are of them. So laka may be the one dying, or the Prophet ﷺ hearing about him. The commentators consulted here carry both, and neither is chosen here.",
            "bn": "দুজনের কেউই সেখানে থামেন না। কুরতুবীর তালিকায় পরে আসে মুমিনকে সম্বোধন করা একটি ব্যাখ্যা: সালিমতা আইয়ুহাল আবদ, হে বান্দা, যা তুমি অপছন্দ করো তা থেকে তুমি নিরাপদ, কারণ তুমি ডান দিকের দলের। বাগাভী ফাররা ও অন্যদের মত আনেন, যেখানে এক বাক্যেই দুই দিক আছে। হয় নবীকে বলা হচ্ছে, তোমার কাছে স্বীকৃত যে তারা ডান দিকের দলের। নয়তো ডান দিকের লোকটিকে বলা হচ্ছে, তোমার কাছে স্বীকৃত যে তুমি তাদেরই একজন। তাহলে লাকা হতে পারে মৃত্যুপথযাত্রী নিজে, আবার হতে পারেন নবী ﷺ, যাঁকে তার খবর দেওয়া হচ্ছে। সংগৃহীত তাফসীরগুলোতে দুটিই আছে, এখানে কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Greeting Reaches Him",
          "bn": "কার সালাম তার কাছে পৌঁছায়"
        },
        "p": [
          {
            "en": "If the peace is a greeting, someone must be giving it. Ibn Kathir names the angels, and cites 'Ikrimah: the angels greet him with salam and tell him that he is of the companions of the right. Ibn Kathir calls this a good meaning and sets it beside 41:30 to 41:32, where the angels descend on those who said our Lord is Allah and then stood firm, telling them not to fear and not to grieve, and to receive good news of the Garden they were promised. On this reading the five words are the angels' message at the moment of passing.",
            "bn": "শান্তির কথাটা যদি সালাম হয়, তবে কেউ না কেউ তা দিচ্ছে। ইবন কাসীর বলেন ফেরেশতাদের কথা, আর উদ্ধৃত করেন ইকরিমাকে: ফেরেশতারা তাকে সালাম দেয় আর জানিয়ে দেয় যে সে ডান দিকের দলের। ইবন কাসীর একে সুন্দর অর্থ বলেন। তিনি একে রাখেন ৪১:৩০ থেকে ৪১:৩২ আয়াতের পাশে। সেখানে যারা বলেছে আমাদের রব আল্লাহ, তারপর অবিচল থেকেছে, তাদের উপর ফেরেশতারা নেমে আসে। তারা বলে, ভয় কোরো না, দুঃখ কোরো না, আর যে জান্নাতের ওয়াদা তোমাদের দেওয়া হয়েছিল তার সুসংবাদ নাও। এই ব্যাখ্যায় পাঁচ শব্দের আয়াতটি বিদায়ের মুহূর্তে ফেরেশতাদের বার্তা।"
          },
          {
            "en": "At-Tabari's chain from Qatadah gives two speakers at once: salam min 'ind Allah, peace from Allah, and the angels of Allah greeted him. Ibn Kathir reports Qatadah and Ibn Zayd together: he was kept safe from Allah's punishment, and Allah's angels greeted him. In at-Tabari's own chain, though, Ibn Zayd says only that he was safe from what he dislikes. As-Sa'di adds a speaker of a different kind: peace that reaches you from your brothers, the companions of the right, who greet him and welcome him when he arrives among them. On that reading, min ashab al-yamin names those who say the salam.",
            "bn": "কাতাদা থেকে তাবারীর সনদে একসঙ্গে দুজন বক্তা আসে: সালামুম মিন ইনদিল্লাহ, আল্লাহর পক্ষ থেকে শান্তি, আর আল্লাহর ফেরেশতারা তাকে সালাম দিয়েছে। ইবন কাসীর কাতাদা আর ইবন যায়দকে একসঙ্গে উদ্ধৃত করেন: সে আল্লাহর শাস্তি থেকে নিরাপদ থেকেছে, আর আল্লাহর ফেরেশতারা তাকে সালাম দিয়েছে। কিন্তু তাবারীর নিজের সনদে ইবন যায়দের কথা শুধু এটুকু: যা সে অপছন্দ করে, তা থেকে সে নিরাপদ। সা'দী আনেন ভিন্ন ধরনের বক্তা। তাঁর ভাষায়, তোমার ভাইদের, অর্থাৎ ডান দিকের দলের পক্ষ থেকে তোমার কাছে শান্তি পৌঁছায়। সে যখন তাদের মাঝে গিয়ে পৌঁছায়, তারা তাকে সালাম দেয়, স্বাগত জানায়। এই অর্থে মিন আসহাবিল ইয়ামীন বলে দেয়, সালামটা কারা দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deathbed, Grave and Rising",
          "bn": "মৃত্যুশয্যা, কবর আর পুনরুত্থান"
        },
        "p": [
          {
            "en": "Al-Qurtubi's last view is that he is greeted with salam as an honour, and on this view he records three opinions about where the greeting happens. The first is at the taking of his soul in this world, when the angel of death greets him; al-Qurtubi attributes this to ad-Dahhak. He adds Ibn Mas'ud's words: when the angel of death comes to take the soul of the believer, he says, your Lord sends you salam. Al-Qurtubi notes that he has already discussed this under 16:32, the verse on those whom the angels take in death while they are good.",
            "bn": "কুরতুবীর শেষ মতটি হলো, সম্মান জানাতে তাকে সালাম দেওয়া হয়। এই মতের ভিত্তিতে সালাম কোথায় দেওয়া হয়, সে বিষয়ে তিনি তিনটি অভিমত উল্লেখ করেন। প্রথমটি দুনিয়াতে তার রূহ কবজের সময়, যখন মালাকুল মাউত তাকে সালাম দেন। কুরতুবী এ মত দাহহাকের বলে উল্লেখ করেন। সঙ্গে আনেন ইবন মাসঊদ (রাঃ)-এর কথা: মালাকুল মাউত যখন মুমিনের রূহ কবজ করতে আসেন, তখন বলেন, তোমার রব তোমাকে সালাম পাঠিয়েছেন। কুরতুবী জানান, এ বিষয়ে তিনি আগেই আলোচনা করেছেন ১৬:৩২ আয়াতে, যেখানে আছে পবিত্র অবস্থায় ফেরেশতারা যাদের মৃত্যু ঘটায় তাদের কথা।"
          },
          {
            "en": "The second opinion places the greeting at the questioning in the grave, where Munkar and Nakir greet him. The third places it at his raising on the Day of Resurrection, when the angels greet him before he has arrived. Then al-Qurtubi gives his own view, introduced with qultu, I say: he may be greeted at all three places, an honour after an honour, and Allah knows best. Ibn Mas'ud's words reach this article only as al-Qurtubi quotes them, without a chain, and they are a Companion's saying, not a hadith of the Prophet ﷺ; they are reported here as his citation and no more.",
            "bn": "দ্বিতীয় অভিমত অনুযায়ী সালাম আসে কবরে প্রশ্নের সময়, যখন মুনকার ও নাকীর তাকে সালাম দেন। তৃতীয় অভিমতে তা আসে কিয়ামতের দিন পুনরুত্থানের সময়, তার পৌঁছানোর আগেই ফেরেশতারা তাকে সালাম দেন। এরপর কুরতুবী 'কুলতু' (আমি বলি) বলে নিজের মত জানান: হতে পারে তিনটি জায়গাতেই তাকে সালাম দেওয়া হয়, সম্মানের পর সম্মান, আর আল্লাহই ভালো জানেন। ইবন মাসঊদ (রাঃ)-এর কথা এ প্রবন্ধে এসেছে কেবল কুরতুবীর উদ্ধৃতির মাধ্যমে, কোনো সনদ ছাড়া। এটি একজন সাহাবীর কথা, নবী ﷺ-এর হাদিস নয়। তাই একে এখানে শুধু তাঁর উদ্ধৃতি হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From What He Feared",
          "bn": "যে ভয় ছিল, তা থেকে নিরাপদ"
        },
        "p": [
          {
            "en": "In these commentaries salam carries a second sense beside the greeting, the state of being safe, and several of them lean on it. The Muyassar's gloss pairs salamah with amn, safety with security. Ibn Kathir's words for the angels' message are la ba'sa 'alayk, no harm is on you, and anta ila salamah, you are headed to safety. As-Sa'di offers as his second reading: peace for you from afflictions, trials and punishment, because you are of the companions of the right, those who were kept safe from al-dhunub al-mubiqat, the sins that destroy. Here salam is less a word said than a condition granted.",
            "bn": "এই তাফসীরগুলোতে সালামের সম্ভাষণ ছাড়াও আরেকটি অর্থ আছে: নিরাপদ থাকার অবস্থা। কয়েকজন তাফসীরকার এই অর্থটির উপরই ভর দেন। মুয়াসসারের ব্যাখ্যায় সালামাহর পাশে আসে আমন, নিরাপত্তার সঙ্গে নিশ্চিন্তি। ইবন কাসীর ফেরেশতাদের বার্তাকে বলেন লা বা'সা আলাইক, তোমার কোনো ক্ষতি নেই, আর আনতা ইলা সালামাহ, তুমি নিরাপত্তার পথে। সা'দীর দ্বিতীয় ব্যাখ্যা: বিপদ, পরীক্ষা আর শাস্তি থেকে তোমার জন্য নিরাপত্তা, কারণ তুমি ডান দিকের দলের। তারা আয-যুনূবুল মূবিকাত, ধ্বংস ডেকে আনা গুনাহগুলো থেকে বেঁচে ছিল। এখানে সালাম মুখে বলা কোনো কথার চেয়ে বেশি, এ হলো দান করা এক অবস্থা।"
          },
          {
            "en": "At-Tabari, after laying out the views, states which he holds soundest: salam laka innaka min ashab al-yamin, peace for you, for you are of the companions of the right. He closes with what that means: you are safe from Allah's punishment and from what you dislike, because you are of the companions of the right. Al-Baghawi cites Muqatil with a gloss of a different kind: that Allah passes over their bad deeds and accepts their good ones. The two senses are not set against each other in the sources; Ibn Kathir holds both together, the angels bringing good news and the news being that no harm is on you.",
            "bn": "সবগুলো মত সাজিয়ে দেওয়ার পর তাবারী জানান কোনটিকে তিনি সবচেয়ে সঠিক মনে করেন: সালামুল লাকা ইন্নাকা মিন আসহাবিল ইয়ামীন, তোমার জন্য শান্তি, কারণ তুমি ডান দিকের দলের। এর অর্থও তিনি বলে দেন: আল্লাহর শাস্তি থেকে আর যা তুমি অপছন্দ করো তা থেকে তুমি নিরাপদ, কারণ তুমি ডান দিকের দলের। বাগাভী মুকাতিলের এক ভিন্ন ধরনের ব্যাখ্যা আনেন: আল্লাহ তাদের মন্দ কাজগুলো ক্ষমা করে দেন আর ভালো কাজগুলো কবুল করেন। উৎসগুলোতে এ দুই অর্থকে পরস্পরের বিপরীতে দাঁড় করানো হয়নি। ইবন কাসীর দুটিকে একসঙ্গে রাখেন: ফেরেশতারা সুসংবাদ আনে, আর সুসংবাদটা হলো, তোমার কোনো ক্ষতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dropped Word, Understood",
          "bn": "উহ্য শব্দ, বোঝা অর্থ"
        },
        "p": [
          {
            "en": "At-Tabari reports that the grammarians differed. Some Basrans read it with a verb understood: fa-yuqalu, then it is said, peace to you. A Kufan read musallam laka annaka min ashab al-yamin, it is granted to you that you are of the companions of the right, with the word anna dropped and its meaning intended. The comparison is a man who says, I am travelling shortly, and hears, you are believed: travelling shortly. Ibn Kathir gives this in al-Bukhari's name, adding that at-Tabari related it from some Arabic scholars and leaned towards it, a note placed after the prayer reading below, so which reading it points to is left open.",
            "bn": "তাবারী জানান, বাক্যের গঠন নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ ছিল। বসরার কিছু ব্যাকরণবিদ এখানে একটি উহ্য ক্রিয়া ধরেন: ফাইউকালু, তখন বলা হবে, তোমার জন্য শান্তি। কুফার একজন পড়েন মুসাল্লামুল লাকা আন্নাকা মিন আসহাবিল ইয়ামীন, তোমার কাছে স্বীকৃত যে তুমি ডান দিকের দলের। তাঁর মতে আন্না শব্দটি উহ্য, তবে অর্থে সেটি আছে। তিনি তুলনা দেন এমন লোকের সঙ্গে, যে বলে, আমি শিগগিরই সফরে যাচ্ছি। জবাবে তাকে বলা হয়, তোমার কথা মেনে নিলাম, তুমি শিগগিরই সফরে যাচ্ছ। ইবন কাসীর একই ব্যাখ্যা ও একই তুলনা আনেন বুখারীর নামে। তিনি আরও জানান, ইবন জারীর, অর্থাৎ তাবারী, কিছু আরবি ভাষাবিদ থেকে এটি বর্ণনা করেছেন এবং এর দিকেই ঝুঁকেছেন। তবে এ কথাটি এসেছে দোয়া হিসেবে পড়ার পাঠটির পরে, যা নিচে আসছে। তাই এটি কোন পাঠের দিকে ইঙ্গিত করছে, তা খোলাই রাখা হলো।"
          },
          {
            "en": "The same Kufan adds a second possibility: the phrase may work like a prayer for him, as in suqyan laka min al-rijal, may you be given water among men, and he says that if salam is read in the nominative it is a prayer. Another grammarian in at-Tabari's list treats it as one utterance, salam laka min al-qawm, peace to you from among the people. Al-Baghawi records a further gloss: laka means 'alayka, peace upon you from the companions of the right.",
            "bn": "কুফার সেই একই ব্যাকরণবিদ আরেকটি সম্ভাবনার কথা বলেন। বাক্যটি তার জন্য দোয়ার মতোও কাজ করতে পারে, যেমন বলা হয় সুকইয়ান লাকা মিনার রিজাল, লোকদের মাঝে তুমি পানি পাও। তিনি বলেন, সালাম শব্দকে পেশ দিয়ে পড়লে তা দোয়া। তাবারীর তালিকায় আরেকজন ব্যাকরণবিদ একে একটিমাত্র বাক্য ধরেন: সালামুল লাকা মিনাল কাওম, লোকদের মধ্য থেকে তোমার প্রতি শান্তি। বাগাভী আরও একটি ব্যাখ্যা উল্লেখ করেন: লাকা মানে আলাইকা, ডান দিকের দলের পক্ষ থেকে তোমার উপর শান্তি।"
          },
          {
            "en": "A last question is the particle fa, which seems to answer two conditions at once, amma and in. Al-Qurtubi reports that for al-Mubarrad the answer to in is left out and understood from what precedes it, as when one says, you are a wrongdoer if you did it. For al-Akhfash the fa answers amma and stands in for the answer to in as well. Az-Zajjaj explains amma as moving from one thing to another. At-Tabari's own preference is that min carries the sense of the dropped innaka, so the sentence reads: peace for you, for you are of the companions of the right.",
            "bn": "শেষ প্রশ্নটি ফা অব্যয় নিয়ে। মনে হয় এটি একসঙ্গে দুটি শর্তের জবাব দিচ্ছে, আম্মা আর ইন। কুরতুবী জানান, মুবাররাদের মতে ইন-এর জবাব উহ্য, আগের কথা থেকেই তা বোঝা যায়। যেমন কেউ বলে, তুমি জালিম, যদি কাজটা করে থাকো। আখফাশের মতে ফা আম্মার জবাব, আর সেটিই ইন-এর জবাবের জায়গাও পূরণ করে। যাজ্জাজ আম্মার অর্থ বলেন একটি বিষয় ছেড়ে আরেকটি বিষয়ে যাওয়া। তাবারীর নিজের পছন্দ হলো, উহ্য ইন্নাকা শব্দের অর্থ মিন শব্দটিই বহন করে। তখন বাক্যটি দাঁড়ায়: তোমার জন্য শান্তি, কারণ তুমি ডান দিকের দলের।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration, No Verdict",
          "bn": "হাদিসও নেই, রায়ও নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith of the Prophet ﷺ to this verse, and none gives a cause of revelation for it. The narrations Ibn Kathir brings in this passage are tied to the neighbouring verses on the foremost and on the deniers, not to these five words, so none is quoted here. The nearest thing to a report on 56:91 itself is Ibn Mas'ud's saying in al-Qurtubi, given above as a Companion's word cited without a chain.",
            "bn": "সংগৃহীত তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি, শানে নুযূলও বলেনি। এ অংশে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো পাশের আয়াতগুলোর, অর্থাৎ অগ্রগামী আর অস্বীকারকারীদের প্রসঙ্গের। এই পাঁচ শব্দের সঙ্গে সেগুলোর যোগ নেই, তাই এখানে কোনোটিই উদ্ধৃত হলো না। খোদ ৫৬:৯১ আয়াত নিয়ে সবচেয়ে কাছের বর্ণনা হলো কুরতুবীর উদ্ধৃত ইবন মাসঊদ (রাঃ)-এর কথা, যা ওপরে এসেছে সনদ ছাড়া একজন সাহাবীর উক্তি হিসেবে।"
          },
          {
            "en": "The verse names a rank, not a person. It speaks only of what it names: the passing of someone who was of the companions of the right, and the peace said to him. It licenses nothing about any living person or community. It lets no one declare anyone alive to be among the companions of the right, and the branch that follows in 56:92 lets no one place anyone among the deniers. Ma'arif al-Qur'an calls the companions of the right the general body of believers; who is among them at the end is known to Allah alone.",
            "bn": "আয়াতটি একটি স্তরের নাম বলে, কোনো মানুষের নাম নয়। পাঠে যা আছে, আয়াত সেটুকুই বর্ণনা করে: ডান দিকের দলের এক মানুষের বিদায়, আর তাকে বলা শান্তির কথা। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের ব্যাপারে এটি কোনো কিছুর অনুমতি দেয় না। কোনো জীবিত মানুষকে ডান দিকের দলের বলে ঘোষণা করার অধিকার এটি কাউকে দেয় না। আর ৫৬:৯২ আয়াতে পরের যে শাখা আসে, তা-ও কাউকে অস্বীকারকারীদের মধ্যে ফেলার অধিকার দেয় না। মাআরিফুল কুরআন ডান দিকের দলকে বলে সাধারণ মুমিনদের দল। শেষ পর্যন্ত কে তাদের মধ্যে থাকবে, তা একমাত্র আল্লাহই জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace Below the Highest Rank",
          "bn": "সর্বোচ্চ স্তরের নিচেও শান্তি"
        },
        "p": [
          {
            "en": "The companions of the right are not the foremost. Ibn Kathir describes the near ones of 56:88 as those who kept the obligations and the recommended acts and avoided the forbidden, the disliked and even some of the permitted, and he places the companions of the right below their rank. Yet the first word that rank receives is peace. As-Sa'di describes them as kept safe from the sins that destroy. Muqatil, in al-Baghawi, speaks of bad deeds passed over and good deeds accepted, a gloss that assumes there were bad deeds to pass over.",
            "bn": "ডান দিকের দল অগ্রগামীদের স্তরে নয়। ইবন কাসীর ৫৬:৮৮ আয়াতের নৈকট্যপ্রাপ্তদের বর্ণনা দেন এভাবে: তারা ফরজ ও মুস্তাহাব আমল পালন করেছে, আর হারাম, মাকরূহ, এমনকি কিছু হালাল জিনিস থেকেও দূরে থেকেছে। ডান দিকের দলকে তিনি রাখেন তাদের নিচের স্তরে। তবু এই স্তরের প্রথম পাওনা শান্তি। সা'দী তাদের বর্ণনা করেন ধ্বংস ডেকে আনা গুনাহ থেকে বেঁচে থাকা মানুষ হিসেবে। বাগাভীর উদ্ধৃত মুকাতিল বলেন, তাদের মন্দ কাজ ক্ষমা করা হয় আর ভালো কাজ কবুল করা হয়। এ ব্যাখ্যা ধরেই নেয় যে ক্ষমা করার মতো মন্দ কাজও তাদের ছিল।"
          },
          {
            "en": "Still, the verse is conditional: in kana, if he was. That condition is settled by a life before it reaches a deathbed, and the people standing round the dying in 56:86 and 56:87 cannot bring the soul back. The reader hears the verse while the condition is still open. The salam believers give each other in this world is the same word. Saying it with meaning, and living so that others are safe from us, may be a way of preparing for the greeting this verse describes.",
            "bn": "তবু আয়াতটি শর্তযুক্ত: ইন কানা, যদি সে হয়ে থাকে। মৃত্যুশয্যায় পৌঁছানোর আগেই গোটা জীবন দিয়ে এই শর্তের মীমাংসা হয়ে যায়। ৫৬:৮৬ ও ৫৬:৮৭ আয়াতে মৃত্যুপথযাত্রীর চারপাশে যারা দাঁড়িয়ে, তারা প্রাণটাকে ফিরিয়ে আনতে পারে না। পাঠক কিন্তু আয়াতটি শুনছেন এমন সময়ে, যখন শর্তটি এখনো খোলা। দুনিয়াতে মুমিনেরা একে অন্যকে যে সালাম দেয়, সেটিও একই শব্দ। অর্থ বুঝে তা বলা, আর এমনভাবে বাঁচা যাতে অন্যেরা আমাদের থেকে নিরাপদ থাকে, হয়তো এ আয়াতের সেই সালামের জন্য প্রস্তুতিরই একটা পথ।"
          }
        ]
      }
    ]
  },
  "56:93": {
    "sections": [
      {
        "h": {
          "en": "Three Words for the Third",
          "bn": "তৃতীয় দলের তিন শব্দ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads 56:88 to 56:94 as the three conditions people meet at death: the near ones, those of the right below them, and those who denied the truth and were led astray from guidance. Ma'arif al-Qur'an calls the passage a summary of the three groups named at the surah's opening. The first two branches have been answered. 56:92 opens the third, wa-amma in kana min al-mukadhdhibin al-dallin, and if he was of the deniers who went astray, and 56:93 answers it in three Arabic words.",
            "bn": "ইবন কাসীর ৫৬:৮৮ থেকে ৫৬:৯৪ পর্যন্ত আয়াতগুলোকে পড়েন মৃত্যুর সময় মানুষের তিন অবস্থা হিসেবে। প্রথমে নৈকট্যপ্রাপ্তরা, তারপর তাদের নিচের স্তরে ডান দিকের দল, আর শেষে তারা, যারা সত্যকে মিথ্যা বলেছে এবং হেদায়াত থেকে বিপথে গেছে। মাআরিফুল কুরআন অংশটিকে বলে সূরার শুরুতে উল্লিখিত তিন দলের সারসংক্ষেপ। প্রথম দুই শাখার জবাব আগেই এসে গেছে। ৫৬:৯২ তৃতীয় শাখা খোলে: ওয়া আম্মা ইন কানা মিনাল মুকাযযিবীনাদ দাল্লীন, আর সে যদি পথভ্রষ্ট অস্বীকারকারীদের একজন হয়। ৫৬:৯৩ তার জবাব দেয় মাত্র তিনটি আরবি শব্দে।"
          },
          {
            "en": "Fa-nuzulun min hamim: then a nuzul of scalding water. The sentence has a subject and no stated predicate, and the commentators supply the missing words. At-Tabari writes fa-lahu nuzulun min hamim, then for him is a nuzul of hamim. Al-Qurtubi writes fa-lahum rizqun min hamim, then for them is provision of hamim, turning to the plural and to a different noun. The next verse adds wa-tasliyatu jahim, and a burning in Hellfire, and several commentators gloss the two verses together.",
            "bn": "ফানুযুলুম মিন হামীম: তবে ফুটন্ত পানির নুযুল। বাক্যে উদ্দেশ্য আছে, বিধেয় উহ্য। তাফসীরকারেরা উহ্য অংশটুকু নিজেরা পূরণ করে দেন। তাবারী লেখেন ফালাহু নুযুলুম মিন হামীম, অর্থাৎ তার জন্য রয়েছে হামীমের নুযুল। কুরতুবী লেখেন ফালাহুম রিযকুম মিন হামীম, অর্থাৎ তাদের জন্য রয়েছে হামীমের রিযক। তিনি বহুবচনে চলে যান, শব্দও বদলে নেন। পরের আয়াত যোগ করে ওয়া তাসলিয়াতু জাহীম, আর জাহান্নামের আগুনে দহন। কয়েকজন তাফসীরকার দুটি আয়াতের ব্যাখ্যা একসঙ্গেই করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nuzul, the Meal for Arrivals",
          "bn": "নুযুল, আগন্তুকের খাবার"
        },
        "p": [
          {
            "en": "Most of the commentaries consulted gloss nuzul with one word, diyafa, hospitality: what is offered to a guest. Ibn Kathir writes fa-nuzul, ay fa-diyafa, and the abridged English edition renders it as a guest's entertainment. The Muyassar says fa-lahu diyafa, for him is hospitality, made of the drink of Jahannam. As-Sa'di uses the same noun in the plural possessive, diyafatuhum, their hospitality, and ties it to a moment: yawm qudumihim 'ala rabbihim, the day they come before their Lord.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার বেশিরভাগ নুযুলের ব্যাখ্যা দেয় একটি শব্দে: দিয়াফা, আতিথেয়তা, মেহমানকে যা পরিবেশন করা হয়। ইবন কাসীর লেখেন ফানুযুল, আই ফাদিয়াফা, অর্থাৎ আপ্যায়ন। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণও একে মেহমানদারি হিসেবেই অনুবাদ করে। মুয়াসসার বলে, তার জন্য রয়েছে আপ্যায়ন, আর সেটা জাহান্নামের পানীয় দিয়ে। সা'দী একই শব্দ আনেন বহুবচনে, দিয়াফাতুহুম, তাদের আপ্যায়ন। সঙ্গে একটা সময়ও বেঁধে দেন: ইয়াওমা কুদূমিহিম আলা রাব্বিহিম, যেদিন তারা তাদের রবের সামনে হাজির হবে।"
          },
          {
            "en": "Two commentators choose other words. Al-Baghawi does not say hospitality; he says fa-lladhi yu'addu lahum hamim jahannam, what is made ready for them is the scalding water of Jahannam. His gloss keeps the sense of preparation, something set aside before the arrival. Al-Qurtubi, as noted, says rizq, provision, the ordinary word for what a person is given to live on. The glosses lean differently, toward the guest, toward what is prepared, toward what is given, but none of them contradicts the others.",
            "bn": "দুজন তাফসীরকার অন্য শব্দ বেছে নেন। বাগাভী আতিথেয়তা বলেন না। তিনি বলেন, ফাল্লাযী ইউ'আদ্দু লাহুম হামীমু জাহান্নাম, তাদের জন্য যা প্রস্তুত রাখা হয় তা জাহান্নামের ফুটন্ত পানি। তাঁর ব্যাখ্যায় প্রস্তুতির ভাবটা থাকে, আগমনের আগেই যা আলাদা করে রাখা হয়েছে। কুরতুবী, আগেই বলা হয়েছে, বলেন রিযক। মানুষ বেঁচে থাকার জন্য যা পায়, তার সাধারণ নাম এটি। ব্যাখ্যাগুলোর ঝোঁক তিন দিকে: কেউ মেহমানের দিকে, কেউ প্রস্তুতির দিকে, কেউ দেওয়ার দিকে। কিন্তু একটি অন্যটিকে খণ্ডন করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Beside Rest and Fragrance",
          "bn": "আরাম ও সুবাসের পাশে রেখে"
        },
        "p": [
          {
            "en": "Read 56:89 and 56:93 side by side and the shape repeats. Fa-rawhun wa-rayhanun wa-jannatu na'im: then rest and fragrance and a garden of bliss. Fa-nuzulun min hamim: then a welcome of scalding water. Each begins with fa, each puts an indefinite noun first, and each leaves the words for him understood. The near ones are met as one is met who arrives somewhere good. The denier is also met, and the word for his meeting is a host's word, but what is set before him is hamim.",
            "bn": "৫৬:৮৯ আর ৫৬:৯৩ পাশাপাশি পড়লে একই গড়ন ফিরে আসে। ফারাওহুঁ ওয়া রাইহানুঁ ওয়া জান্নাতু না'ঈম: তবে আরাম, সুবাস আর নিয়ামতে ভরা জান্নাত। ফানুযুলুম মিন হামীম: তবে ফুটন্ত পানির আপ্যায়ন। দুটিই শুরু হয় ফা দিয়ে, দুটিতেই প্রথমে আসে অনির্দিষ্ট বিশেষ্য, আর দুটিতেই 'তার জন্য' কথাটা উহ্য থাকে। নৈকট্যপ্রাপ্তকে বরণ করা হয় ভালো কোনো ঠিকানায় পৌঁছানো মানুষের মতো। অস্বীকারকারীকেও বরণ করা হয়। তার বরণের শব্দটাও মেজবানের শব্দ, কিন্তু সামনে রাখা হয় হামীম।"
          },
          {
            "en": "Ibn Kathir shows the word in its plain sense two verses earlier. On 56:91 he cites 41:30 to 41:32, where the angels tell those who stood firm not to fear or grieve, and the passage ends nuzulan min ghafurin rahim, a welcome from One Forgiving and Merciful. That is nuzul as a host's honour. The commentaries consulted here do not name the effect of using it for scalding water; they gloss the word as hospitality and move on. The gap between the word and what it holds is left for the reader to hear.",
            "bn": "শব্দটির সাধারণ অর্থ ইবন কাসীর দেখিয়ে দেন দুই আয়াত আগেই। ৫৬:৯১-এর আলোচনায় তিনি ৪১:৩০ থেকে ৪১:৩২ আয়াত উদ্ধৃত করেন। সেখানে ফেরেশতারা দৃঢ় থাকা মানুষদের বলেন, ভয় পেয়ো না, দুঃখ কোরো না। অংশটি শেষ হয় নুযুলাম মিন গাফূরির রাহীম দিয়ে, ক্ষমাশীল দয়াময়ের পক্ষ থেকে আপ্যায়ন। সেখানে নুযুল মেজবানের সম্মান। ফুটন্ত পানির বেলায় একই শব্দ ব্যবহারের তাৎপর্য নিয়ে এখানে দেখা তাফসীরগুলো আলাদা কিছু বলে না। তারা শব্দটিকে আপ্যায়ন বলে ব্যাখ্যা করে সামনে এগিয়ে যায়। শব্দ আর তার ভেতরের জিনিসের ফারাকটা পাঠক নিজেই শুনে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heated to Its Utmost Limit",
          "bn": "যে তাপের পরে আর তাপ নেই"
        },
        "p": [
          {
            "en": "Hamim is water at its hottest, and the commentators describe it by its heat and by what it does. At-Tabari: qad ughliya hatta intaha harruhu, fa-huwa sharabuhu, it has been boiled until its heat has reached its end, and it is his drink. The Muyassar uses nearly the same terms, sharab jahannam al-mughli al-mutanahi al-harara, the boiled drink of Jahannam, extreme in heat. Ma'arif al-Qur'an says he will be served boiling water to drink. For all three, the hamim is something he drinks.",
            "bn": "হামীম মানে চরম গরম পানি। তাফসীরকারেরা এর বর্ণনা দেন তাপ দিয়ে, আর তা কী করে সেটা দিয়ে। তাবারী বলেন, কাদ উগলিয়া হাত্তান্তাহা হাররুহু, ফাহুয়া শারাবুহু: এমনভাবে ফোটানো হয়েছে যে তাপ তার শেষ সীমায় পৌঁছে গেছে, আর এটাই তার পানীয়। মুয়াসসারের শব্দও প্রায় একই: জাহান্নামের ফোটানো পানীয়, যার তাপ চূড়ান্ত। মাআরিফুল কুরআন বলে, তাকে পান করার জন্য ফুটন্ত পানি দেওয়া হবে। তিনটি ব্যাখ্যাতেই হামীম এমন জিনিস, যা সে পান করে।"
          },
          {
            "en": "Ibn Kathir describes it by its effect: wa-huwa al-mudhab alladhi yusharu bihi ma fi butunihim wa-l-julud, it is the molten liquid by which what is in their bellies is melted, and the skins. The clause carries the wording of 22:20, yusharu bihi ma fi butunihim wa-l-juludu, where the same is said of the hamim poured over the heads of those who disbelieved. Al-Baghawi names it simply hamim jahannam, the scalding water of Jahannam. None of them adds detail beyond this, and this article adds none.",
            "bn": "ইবন কাসীর এর বর্ণনা দেন প্রভাব দিয়ে: এটা সেই গলিত তরল, যা দিয়ে তাদের পেটের ভেতরের সবকিছু আর চামড়া গলিয়ে দেওয়া হয়। তাঁর এ বাক্যে আছে ২২:২০ আয়াতের ভাষা, ইউসহারু বিহী মা ফী বুতূনিহিম ওয়াল জুলূদ। সেখানে কাফিরদের মাথার উপর ঢালা হামীমের বেলায় একই কথা বলা হয়েছে। বাগাভী শুধু বলেন হামীমু জাহান্নাম, জাহান্নামের ফুটন্ত পানি। এর বাইরে তাঁরা কেউ আর বিবরণ যোগ করেননি। এ প্রবন্ধও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Echoes the Commentators Hear",
          "bn": "তাফসীরকারদের কানে প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the verse beside two others. The first is 56:51 and 56:52 in this same surah: then you, O you who went astray and denied, will eat from a tree of zaqqum. The second is 37:67: then on top of it they will have a mixture of hamim. By choosing these he ties the drink of 56:93 to the food already described for the same people. The surah has named the hamim before, too: in 56:42 the companions of the left are in scorching wind and hamim, and in 56:54 they drink it on top of the zaqqum.",
            "bn": "কুরতুবী আয়াতটি পড়েন আরও দুটি আয়াতের পাশে রেখে। প্রথমটি এই সূরারই ৫৬:৫১ ও ৫৬:৫২: তারপর হে পথভ্রষ্ট অস্বীকারকারীরা, তোমরা অবশ্যই যাক্কুম গাছ থেকে খাবে। দ্বিতীয়টি ৩৭:৬৭: তারপর তার উপর তাদের জন্য থাকবে হামীমের মিশ্রণ। এ দুটি বেছে নিয়ে তিনি ৫৬:৯৩-এর পানীয়কে জুড়ে দেন একই লোকদের জন্য আগে বর্ণিত খাবারের সঙ্গে। সূরাটি হামীমের নাম আগেও নিয়েছে। ৫৬:৪২ আয়াতে বাম দিকের দল থাকে উত্তপ্ত হাওয়া আর হামীমের মধ্যে, আর ৫৬:৫৪ আয়াতে তারা যাক্কুমের উপর তা পান করে।"
          },
          {
            "en": "One small difference is visible in the text itself. In 56:51 the order is al-dallun al-mukadhdhibun, those astray and denying; in 56:92 it is al-mukadhdhibin al-dallin, the deniers who went astray. The commentaries consulted on this verse do not remark on the reversal, so no reason is offered here. As-Sa'di reaches outside the surah instead, to 18:29: when they cry for relief from thirst they are relieved with water like molten metal that scalds the faces; wretched is the drink, and evil the resting place.",
            "bn": "একটি ছোট পার্থক্য আয়াতের শব্দেই চোখে পড়ে। ৫৬:৫১ আয়াতে ক্রম হলো আদ দাল্লূনাল মুকাযযিবূন, পথভ্রষ্ট ও অস্বীকারকারী। ৫৬:৯২ আয়াতে ক্রম উল্টো: আল মুকাযযিবীনাদ দাল্লীন, অস্বীকারকারী, যারা পথ হারিয়েছে। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তারা এ উল্টে যাওয়া নিয়ে কিছু বলে না। তাই এখানে কোনো কারণও দেখানো হচ্ছে না। সা'দী বরং সূরার বাইরে যান, ১৮:২৯ আয়াতে। সেখানে পিপাসায় তারা সাহায্য চাইলে তাদের দেওয়া হয় গলিত ধাতুর মতো পানি, যা মুখমণ্ডল ঝলসে দেয়। কত নিকৃষ্ট সে পানীয়, কত মন্দ সে আশ্রয়!"
          }
        ]
      },
      {
        "h": {
          "en": "Denying What, Welcomed When",
          "bn": "কী অস্বীকার, কখন বরণ"
        },
        "p": [
          {
            "en": "The commentaries name the denial in slightly different terms. Ibn Kathir: al-mukadhdhibin bi-l-haqq, al-dallin 'an al-huda, those who denied the truth and strayed from guidance. The Muyassar: al-mukadhdhibin bi-l-ba'th, those who denied the Resurrection, and astray from guidance. The abridged English Ibn Kathir adds that they were ignorant about Allah. Ma'arif al-Qur'an identifies them with the people of the left hand from the surah's opening. The readings sit together without conflict, since denying the Resurrection is one way of denying the truth.",
            "bn": "অস্বীকারটা কীসের, তাফসীরগুলো তা বলে সামান্য ভিন্ন ভাষায়। ইবন কাসীর বলেন, আল মুকাযযিবীনা বিল হাক্ক, আদ দাল্লীনা আনিল হুদা: যারা সত্যকে মিথ্যা বলেছে আর হেদায়াত থেকে বিপথে গেছে। মুয়াসসার বলে, আল মুকাযযিবীনা বিল বা'স: যারা পুনরুত্থানকে মিথ্যা বলেছে, আর হেদায়াত থেকে বিপথে গেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, তারা আল্লাহ সম্পর্কে অজ্ঞ ছিল। মাআরিফুল কুরআন তাদের মিলিয়ে দেয় সূরার শুরুর বাম দিকের দলের সঙ্গে। ব্যাখ্যাগুলো পাশাপাশি থাকতে পারে, কারণ পুনরুত্থান অস্বীকার করাও সত্য অস্বীকারেরই একটা রূপ।"
          },
          {
            "en": "The commentaries also place the welcome at different points. For Ibn Kathir the subject is al-muhtadar, the person at the point of death; the Muyassar speaks of al-mayyit, the person who has died. As-Sa'di dates the hospitality to the day they come before their Lord. Ibn Kathir's gloss of the next verse looks further on: taqrir lahu fi al-nar allati taghmuruhu min jami' jihatihi, his being settled in the Fire that covers him from every side. Whether the verse speaks of the deathbed, the arrival before the Lord or the abode, each reading is kept here.",
            "bn": "আপ্যায়নটা কখন, সে বিষয়েও তাফসীরগুলো ভিন্ন ভিন্ন মুহূর্তের কথা বলে। ইবন কাসীরের আলোচনার বিষয় আল মুহতাদার, যার মৃত্যু উপস্থিত। মুয়াসসার বলে আল মাইয়িত, যে মারা গেছে। সা'দী আপ্যায়নটাকে বসান সেই দিনে, যেদিন তারা তাদের রবের সামনে হাজির হবে। পরের আয়াতের ব্যাখ্যায় ইবন কাসীরের দৃষ্টি আরও সামনে যায়: আগুনে তাকে স্থায়ী করে রাখা, যে আগুন তাকে চারদিক থেকে ঢেকে ফেলে। আয়াতটি মৃত্যুশয্যার কথা বলছে, রবের সামনে হাজির হওয়ার কথা, নাকি শেষ ঠিকানার, এখানে প্রতিটি ব্যাখ্যাই রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Dreading the Meeting",
          "bn": "সাক্ষাৎকে অপছন্দ করা"
        },
        "p": [
          {
            "en": "One narration in the sources consulted recites this verse itself. Ibn Kathir, in the abridged English edition, relays it from Imam Ahmad: a report in which the Prophet's ﷺ saying about loving and hating to meet Allah is explained by reciting 56:88 and 56:89 and then 56:92 to 56:94, our verse among them. Ibn Kathir gives no grading in the passage consulted, the Companion is not named, and it could not be checked against its collection here, so its wording is not quoted and nothing rests on it. The saying itself, without the recitation, is in Sahih Muslim, given below.",
            "bn": "যেসব উৎস দেখা হয়েছে, তার একটি বর্ণনায় এ আয়াতটিই তিলাওয়াত করা হয়েছে। ইবন কাসীর সংক্ষিপ্ত ইংরেজি সংস্করণে ইমাম আহমাদ থেকে তা আনেন: এমন একটি বর্ণনা, যেখানে আল্লাহর সাক্ষাৎ পছন্দ ও অপছন্দ করা নিয়ে নবী ﷺ-এর বাণীর ব্যাখ্যায় ৫৬:৮৮ ও ৫৬:৮৯, তারপর ৫৬:৯২ থেকে ৫৬:৯৪ পর্যন্ত তিলাওয়াত করা হয়, যার মধ্যে আমাদের আয়াতটিও আছে। যে অংশটি দেখা হয়েছে, সেখানে ইবন কাসীর এর কোনো মান উল্লেখ করেননি, সাহাবীর নামও নেই, আর এখানে মূল সংকলনে তা মিলিয়ে দেখা যায়নি। তাই এর শব্দ উদ্ধৃত করা হলো না, কোনো কিছুর ভিত্তিও এর উপর রাখা হলো না। তিলাওয়াত ছাড়া মূল বাণীটি সহীহ মুসলিমে আছে, নিচে তা দেওয়া হলো।"
          },
          {
            "en": "Ibn Kathir adds that the Sahih has a hadith with this meaning from 'A'isha. Muslim records it in his Sahih (2684a): 'A'isha reported that Allah's Messenger ﷺ said: He who loves to meet Allah, Allah loves to meet him, and he who dislikes to meet Allah, Allah abhors to meet him. She said: Allah's Apostle, so far as the feeling of aversion against death is concerned, we all have this feeling. He said it is not that, and explained what the dying are told.",
            "bn": "ইবন কাসীর যোগ করেন, সহীহ গ্রন্থে এই অর্থের একটি হাদীস আছে আয়েশা (রাঃ) থেকে। মুসলিম তা তাঁর সহীহ গ্রন্থে লিপিবদ্ধ করেছেন (২৬৮৪ক)। আয়েশা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: যে আল্লাহর সাক্ষাৎ ভালোবাসে, আল্লাহও তার সাক্ষাৎ ভালোবাসেন। আর যে আল্লাহর সাক্ষাৎ অপছন্দ করে, আল্লাহও তার সাক্ষাৎ অপছন্দ করেন। আমি বললাম, হে আল্লাহর নবী, মৃত্যুকে অপছন্দ করার কথা যদি বলেন, তা তো আমরা সবাই করি। তিনি বললেন, ব্যাপারটা তা নয়। তারপর তিনি খুলে বললেন, মৃত্যুর সময় মানুষকে কী জানানো হয়।"
          },
          {
            "en": "His words, in the same translation: when a believer is given the glad tidings of the mercy of Allah, His Pleasure, and of Paradise, he loves to meet Allah, and Allah also loves to meet him, and when an unbeliever is given the news of the torment at the Hand of Allah, and Hardship to be imposed by Him, he dislikes to meet Allah and Allah also abhors to meet him. Muslim's wording does not mention 56:93; it is a general narration that Ibn Kathir sets beside the verse for its meaning.",
            "bn": "তাঁর কথা ছিল এই: মুমিনকে যখন আল্লাহর রহমত, তাঁর সন্তুষ্টি আর তাঁর জান্নাতের সুসংবাদ দেওয়া হয়, তখন সে আল্লাহর সাক্ষাৎ ভালোবাসে, আর আল্লাহও তার সাক্ষাৎ ভালোবাসেন। আর কাফিরকে যখন আল্লাহর আযাব ও তাঁর অসন্তুষ্টির সংবাদ দেওয়া হয়, তখন সে আল্লাহর সাক্ষাৎ অপছন্দ করে, আর আল্লাহও তার সাক্ষাৎ অপছন্দ করেন। মুসলিমের এ ভাষ্যে ৫৬:৯৩ আয়াতের উল্লেখ নেই। এটি একটি সাধারণ বর্ণনা, যা ইবন কাসীর অর্থের মিলের কারণে আয়াতের পাশে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition, Not a Name",
          "bn": "শর্ত আছে, নাম নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted gives a cause of revelation for this verse. The verse names a description, not a person: whoever was of the deniers who went astray. It speaks only of what it describes, the end of such a one as the text presents it, and it licenses nothing against any living person or community. No reader may place anyone alive among the deniers, or decide whose deathbed this verse will reach. In kana, if he was, is settled by a whole life, and Allah alone knows how a life closes.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতেই এ আয়াতের শানে নুযুল নেই। আয়াতটি একটি বৈশিষ্ট্যের কথা বলে, কোনো মানুষের নাম নেয় না: যে-ই পথভ্রষ্ট অস্বীকারকারীদের একজন ছিল। আয়াতটি কেবল তা-ই বলে, যা তার ভাষায় আছে, অর্থাৎ এমন মানুষের পরিণতির কথা। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কোনো পাঠক জীবিত কাউকে অস্বীকারকারীদের দলে বসাতে পারেন না। কার মৃত্যুশয্যায় এ আয়াত পৌঁছাবে, তা ঠিক করার অধিকারও কারও নেই। ইন কানা, যদি সে হয়ে থাকে, এ শর্তের মীমাংসা হয় গোটা জীবন দিয়ে। জীবন কীভাবে শেষ হবে, তা কেবল আল্লাহই জানেন।"
          },
          {
            "en": "The narrations above point the same way. When the people around 'Abd ar-Rahman ibn Abi Layla wept and said they all hated death, the answer was that ordinary dread of dying is not what is meant. In Muslim's wording 'A'isha says the same and receives the same reply. The verse is not a measure for anyone's fear of death. What turns the meeting into something hated, on these reports, is the news given at the end, and the verses tie that news to denial and straying.",
            "bn": "ওপরের বর্ণনাগুলোও একই দিকে ইঙ্গিত করে। আবদুর রহমান ইবন আবী লাইলার চারপাশের লোকেরা যখন কেঁদে বলল, আমরা সবাই মৃত্যুকে অপছন্দ করি, তখন জবাব এল, মৃত্যুর স্বাভাবিক ভয়ের কথা এখানে বলা হচ্ছে না। মুসলিমের ভাষ্যে আয়েশা (রাঃ)-ও একই কথা বলেন, আর একই জবাব পান। কাজেই কারও মৃত্যুভয় মাপার মানদণ্ড এ আয়াত নয়। এ বর্ণনাগুলো অনুযায়ী সাক্ষাৎটাকে অপছন্দের করে তোলে শেষ মুহূর্তে দেওয়া সংবাদ। আর আয়াতগুলো সেই সংবাদকে বেঁধে দেয় অস্বীকার আর পথভ্রষ্টতার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Scalding Water, Glorify",
          "bn": "ফুটন্ত পানির পর তাসবীহ"
        },
        "p": [
          {
            "en": "The passage does not end on hamim. Two verses later comes inna hadha la-huwa haqq al-yaqin, this is the very truth of certainty, and Ibn Kathir's abridged English glosses it: this news is the truth; there is no doubt about it, nor escape from it for anyone. Then 56:96, fa-sabbih bi-smi rabbika al-'azim, so glorify the name of your Lord, the Most Great. The surah sets out three ways of being met at death and then turns the listener to glorifying Allah.",
            "bn": "অংশটি হামীমে এসে থামে না। দুই আয়াত পরে আসে ইন্না হাযা লাহুওয়া হাক্কুল ইয়াকীন, নিশ্চয়ই এটাই সুনিশ্চিত সত্য। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর ব্যাখ্যা দেয়: এ সংবাদ সত্য, এতে কোনো সন্দেহ নেই, আর কারও এ থেকে পালানোর পথও নেই। তারপর ৫৬:৯৬, ফাসাব্বিহ বিসমি রাব্বিকাল আযীম, কাজেই তোমার মহান রবের নামের পবিত্রতা ঘোষণা করো। মৃত্যুর সময় বরণের তিনটি ধরন দেখিয়ে সূরাটি শ্রোতাকে ফিরিয়ে দেয় আল্লাহর তাসবীহর দিকে।"
          },
          {
            "en": "For whoever reads it while still alive, the verse is a warning addressed to the self. The word nuzul assumes an arrival, and an arrival assumes a journey still under way. The reader cannot choose how others will be met, and is not asked to. What the reader can still choose is whether to accept the truth, and whether to keep to the guidance whose loss this verse describes. The verse names this welcome while the reader is still on the way to it, and there is still time to turn.",
            "bn": "যে এখনো বেঁচে থেকে আয়াতটি পড়ছে, তার জন্য এটি নিজের প্রতি সতর্কবার্তা। নুযুল শব্দে ধরে নেওয়া হয় যে কেউ এসে পৌঁছাবে। আর পৌঁছানো মানে যাত্রা এখনো চলছে। অন্যদের কীভাবে বরণ করা হবে, তা বেছে নেওয়ার ক্ষমতা পাঠকের নেই, আর তাঁকে সে দায়িত্বও দেওয়া হয়নি। পাঠক এখনো যা বেছে নিতে পারেন, তা হলো সত্যকে মেনে নেওয়া, আর যে হেদায়াত হারানোর কথা এ আয়াত বলছে, সেটাকে আঁকড়ে থাকা। পাঠক যখন এখনো সেই পথে, তখনই আয়াতটি এ আপ্যায়নের নাম শুনিয়ে দেয়। ফিরে আসার সময় এখনো আছে।"
          }
        ]
      }
    ]
  },
  "56:94": {
    "sections": [
      {
        "h": {
          "en": "Two Words to Close a Branch",
          "bn": "দুই শব্দে শাখার সমাপ্তি"
        },
        "p": [
          {
            "en": "Wa-tasliyatu jahim: and a burning in Hellfire. These two Arabic words make the shortest verse in the surah's closing passage, 56:88 to 56:96, and they finish the third of its three branches. 56:92 set the condition, wa-amma in kana min al-mukadhdhibin al-dallin, and if he was of the deniers who went astray. 56:93 began the answer, fa-nuzulun min hamim, a welcome of scalding water, and the article on that verse deals with the drink. This verse adds a second thing for him, joined to the first by a single wa.",
            "bn": "ওয়া তাসলিয়াতু জাহীম: আর জাহান্নামের আগুনে দহন। দুটি মাত্র আরবি শব্দ। সূরার শেষ অংশে, ৫৬:৮৮ থেকে ৫৬:৯৬ পর্যন্ত, এর চেয়ে ছোট আয়াত আর নেই। এ দুই শব্দেই অংশটির তিনটি শাখার তৃতীয়টি শেষ হয়। ৫৬:৯২ শর্তটা রেখেছিল: ওয়া আম্মা ইন কানা মিনাল মুকাযযিবীনাদ দাল্লীন, আর সে যদি পথভ্রষ্ট অস্বীকারকারীদের একজন হয়। ৫৬:৯৩ জবাব শুরু করেছিল ফানুযুলুম মিন হামীম দিয়ে, ফুটন্ত পানির আপ্যায়ন। সে পানীয়ের আলোচনা ওই আয়াতের প্রবন্ধে আছে। এ আয়াত একটিমাত্র ওয়া দিয়ে প্রথমটির সঙ্গে তার জন্য দ্বিতীয় আরেকটি জিনিস জুড়ে দেয়।"
          },
          {
            "en": "The three branches are not the same length. The near ones are answered in 56:89 and the companions of the right in 56:91, each in a single verse after its condition. The deniers' branch alone takes two verses to answer, 56:93 and 56:94, so that the welcome and the burning stand apart, each in its own verse. The commentaries consulted give no reason for the extra verse, and no reason is offered here; the shape is simply there in the text to be noticed.",
            "bn": "তিনটি শাখা সমান দৈর্ঘ্যের নয়। নৈকট্যপ্রাপ্তদের জবাব আসে ৫৬:৮৯ আয়াতে, ডান দিকের দলের জবাব ৫৬:৯১ আয়াতে, দুটিই শর্তের পর একটি করে আয়াতে। কেবল অস্বীকারকারীদের শাখার জবাব লাগে দুই আয়াত, ৫৬:৯৩ ও ৫৬:৯৪। ফলে আপ্যায়ন আর দহন আলাদা আলাদা আয়াতে দাঁড়ায়। বাড়তি আয়াতটির কোনো কারণ দেখা তাফসীরগুলোতে নেই, এখানেও কোনো কারণ দেখানো হলো না। গড়নটা শুধু পাঠে আছে, চোখে পড়ার মতো করে।"
          },
          {
            "en": "Several commentators read the two verses as one sentence. Ibn Kathir quotes 56:92 to 56:94 together before explaining any part of them, and as-Sa'di heads his comment with fa-nuzulun min hamim wa-tasliyatu jahim as a single phrase. The Muyassar runs the three verses into one account of the dead denier: a welcome of the boiled drink of Jahannam, and the Fire with which he is burned, whose severe punishment he endures. Ma'arif al-Qur'an, summing up 56:88 to 56:94, says such a one will be in the blazing fire of Hell, served boiling water to drink.",
            "bn": "কয়েকজন তাফসীরকার দুটি আয়াতকে এক বাক্য হিসেবে পড়েন। ইবন কাসীর কোনো অংশের ব্যাখ্যায় যাওয়ার আগে ৫৬:৯২ থেকে ৫৬:৯৪ একসঙ্গে উদ্ধৃত করেন। সা'দী তাঁর আলোচনার শিরোনামে ফানুযুলুম মিন হামীম ওয়া তাসলিয়াতু জাহীমকে রাখেন একটিই বাক্যাংশ হিসেবে। মুয়াসসার তিনটি আয়াত মিলিয়ে মৃত অস্বীকারকারীর একটাই বিবরণ দেয়। তার আপ্যায়ন হবে জাহান্নামের ফোটানো পানীয় দিয়ে, আর থাকবে সেই আগুন, যাতে তাকে পোড়ানো হবে, যার কঠিন শাস্তি সে ভোগ করবে। মাআরিফুল কুরআন ৫৬:৮৮ থেকে ৫৬:৯৪ পর্যন্ত অংশের সারকথা বলতে গিয়ে জানায়, এমন মানুষ থাকবে জাহান্নামের জ্বলন্ত আগুনে, আর তাকে পান করতে দেওয়া হবে ফুটন্ত পানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasliya, a Burning Done to Him",
          "bn": "তাসলিয়া: তাকে পোড়ানো"
        },
        "p": [
          {
            "en": "At-Tabari glosses the phrase as hariq al-nar yuhraqu biha, the burning of the Fire with which he is burned. Then he explains the form. Tasliya, he says, is the taf'ila pattern from the verb used when Allah makes someone roast in the Fire, fa-huwa yusallihi tasliyatan, and he adds: that is when He burns him with it. The word is a verbal noun from the doubled form of the root s-l-y. A search of the Qur'an's text finds this noun in this verse alone, though the verbs behind it recur.",
            "bn": "তাবারী বাক্যাংশটির ব্যাখ্যা দেন এভাবে: হারীকুন নার, ইউহরাকু বিহা, আগুনের দহন, যা দিয়ে তাকে পোড়ানো হয়। তারপর শব্দের গড়ন বুঝিয়ে দেন। তাঁর মতে তাসলিয়া তাফইলা ছাঁচের শব্দ। এর মূলে সেই ক্রিয়া, যা বলা হয় যখন আল্লাহ কাউকে আগুনে ঝলসান: ফাহুয়া ইউসাল্লীহি তাসলিয়াতান। সঙ্গে তিনি যোগ করেন, এটা তখনই, যখন তিনি তাকে আগুন দিয়ে পোড়ান। অর্থাৎ শব্দটি সাদ-লাম-ইয়া ধাতুর দ্বিত্ব-রূপ থেকে আসা ক্রিয়াবাচক বিশেষ্য। কুরআনের পাঠ খুঁজলে এ বিশেষ্যটি কেবল এই আয়াতেই পাওয়া যায়, যদিও এর পেছনের ক্রিয়াগুলো বহুবার এসেছে।"
          },
          {
            "en": "Al-Qurtubi adds the grammar. One says aslahu al-nar and sallahu, he writes, both meaning ja'alahu yaslaha, he made him burn in it. In tasliyatu jahim the verbal noun is annexed to its object, as when one says li-fulan i'ta'u mal, so-and-so has a giving of wealth, meaning that he is given the wealth. Read this way, the phrase does not name something Jahim does on its own. It names what is done to the man with Jahim: he is made to burn in it, as the other man is made to receive the wealth.",
            "bn": "কুরতুবী এর ব্যাকরণ খুলে বলেন। তিনি লেখেন, আরবিতে বলা হয় আসলাহুন নার, আবার সাল্লাহু। দুটোরই অর্থ জাআলাহু ইয়াসলাহা, তাকে আগুনে জ্বলতে দিল। তাসলিয়াতু জাহীম কথাটিতে ক্রিয়াবাচক বিশেষ্যটি যুক্ত হয়েছে তার কর্মের সঙ্গে। যেমন বলা হয় লিফুলানিন ই'তাউ মাল, অমুকের জন্য সম্পদ প্রদান, মানে তাকে সম্পদ দেওয়া হয়। এভাবে পড়লে কথাটা জাহীমের নিজের কোনো কাজের নাম নয়। জাহীম দিয়ে লোকটির সঙ্গে যা করা হয়, এ তারই নাম। তাকে তাতে জ্বলতে দেওয়া হয়, যেমন ওই উদাহরণে একজনকে সম্পদ দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought In, or Kept There",
          "bn": "প্রবেশ, নাকি সেখানে থাকা"
        },
        "p": [
          {
            "en": "The commentators part over what the burning covers. Al-Qurtubi's first gloss is idkhal fi al-nar, an entering into the Fire. Al-Baghawi says nearly the same and adds a measure of size: wa-idkhalu narin 'azima, and the entering of a mighty fire. On this reading the verse marks a moment. After the welcome of hamim in 56:93, the denier is brought in. The word looks at the threshold he crosses rather than at what follows it, and neither commentator says more about the fire itself.",
            "bn": "দহনটা কতটুকু জুড়ে, এ নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। কুরতুবীর প্রথম ব্যাখ্যা ইদখালুন ফিন নার, আগুনে প্রবেশ করানো। বাগাভীও প্রায় একই কথা বলেন, সঙ্গে আগুনের বিশালতার কথাও আনেন: ওয়া ইদখালু নারিন আযীমা, বিশাল এক আগুনে প্রবেশ করানো। এ পাঠে আয়াতটি একটি মুহূর্ত চিহ্নিত করে। ৫৬:৯৩-এর হামীমের আপ্যায়নের পর অস্বীকারকারীকে ভেতরে নেওয়া হয়। শব্দটির নজর তখন সেই চৌকাঠে, যা সে পার হয়, তার পরের অবস্থায় নয়। আগুনের ব্যাপারে এ দুজন এর বেশি কিছু বলেন না।"
          },
          {
            "en": "Al-Qurtubi then gives a second view, introduced with qila, it is said: iqama fi al-jahim wa-muqasat li-anwa' 'adhabiha, residence in Jahim and the enduring of its kinds of punishment. Here the word names a condition that lasts rather than a threshold crossed. The Muyassar leans the same way: the Fire with which he is burned, wa-yuqasi 'adhabaha al-shadid, and he endures its severe punishment. Its verb yuqasi comes from the same root as al-Qurtubi's muqasat, so the two glosses meet in one word for suffering that is borne over time.",
            "bn": "এরপর কুরতুবী দ্বিতীয় একটি মত আনেন, কীলা, বলা হয়, এ কথাটি দিয়ে শুরু করে: ইকামাতুন ফিল জাহীম ওয়া মুকাসাতুন লিআনওয়াই আযাবিহা, জাহীমে থেকে যাওয়া আর তার নানা রকম শাস্তি ভোগ করা। এখানে শব্দটি পার হওয়া কোনো চৌকাঠের নাম নয়, টিকে থাকা এক অবস্থার নাম। মুয়াসসারও এদিকেই ঝোঁকে: সেই আগুন, যাতে তাকে পোড়ানো হয়, ওয়া ইউকাসী আযাবাহাশ শাদীদ, আর সে তার কঠিন শাস্তি ভোগ করে। মুয়াসসারের ক্রিয়া ইউকাসী আর কুরতুবীর মুকাসাত একই ধাতু থেকে এসেছে। ফলে দুই ব্যাখ্যা মিলে যায় এমন এক শব্দে, যার মানে দীর্ঘ সময় ধরে কষ্ট বয়ে চলা।"
          },
          {
            "en": "Ibn Kathir's gloss belongs with this second group: wa-taqrirun lahu fi al-nar allati taghmuruhu min jami' jihatihi, his being settled in the Fire that covers him from all his sides. The abridged English edition renders it as residing in Hellfire, which engulfs him from every direction. Al-Qurtubi records both views without arguing between them, and this article does not choose either. The word is read as the entry and as the stay, and each reading has its commentators.",
            "bn": "ইবন কাসীরের ব্যাখ্যা এই দ্বিতীয় দলের সঙ্গে যায়: ওয়া তাকরীরুন লাহু ফিন নারিল্লাতী তাগমুরুহু মিন জামীই জিহাতিহি, তাকে এমন আগুনে স্থির করে রাখা, যা চারদিক থেকে তাকে ঢেকে ফেলে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, সে জাহান্নামে বাস করবে, আর আগুন সব দিক থেকে তাকে গ্রাস করবে। কুরতুবী দুটি মতই উল্লেখ করেন, কোনোটির পক্ষে যুক্তি দেন না। এ প্রবন্ধও বেছে নেয় না। শব্দটিকে প্রবেশ হিসেবেও পড়া হয়েছে, সেখানে থেকে যাওয়া হিসেবেও। দুই পাঠেরই তাফসীরকার আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire That Reaches the Heart",
          "bn": "যে আগুন হৃদয় পর্যন্ত পৌঁছায়"
        },
        "p": [
          {
            "en": "As-Sa'di adds a detail the others do not give. Their hospitality, he writes, on the day they come before their Lord, is tasliyat al-jahim allati tuhitu bihim wa-tasilu ila af'idatihim, the burning of Jahim that surrounds them and reaches their hearts. Af'ida is the plural of fu'ad, the heart. His picture works from the outside in: the fire is around them, and then it is within. Ibn Kathir speaks of a fire covering from every side. As-Sa'di carries it one step further, and stops there.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা অন্যরা বলেন না। তিনি লেখেন, যেদিন তারা তাদের রবের সামনে হাজির হবে, সেদিন তাদের আপ্যায়ন হবে তাসলিয়াতুল জাহীমিল্লাতী তুহীতু বিহিম ওয়া তাসিলু ইলা আফইদাতিহিম: জাহীমের সেই দহন, যা তাদের ঘিরে ধরবে আর তাদের হৃদয় পর্যন্ত পৌঁছে যাবে। আফইদা হলো ফুআদের বহুবচন, ফুআদ মানে হৃদয়। তাঁর ছবিটা বাইরে থেকে ভেতরের দিকে এগোয়। আগুন প্রথমে চারপাশে, তারপর ভেতরে। ইবন কাসীর বলেন সব দিক থেকে ঢেকে ফেলা আগুনের কথা। সা'দী তাকে আরও এক ধাপ এগিয়ে নেন, আর সেখানেই থামেন।"
          },
          {
            "en": "His order also differs from the verses' own. For as-Sa'di the burning is itself the welcome, and the drink comes in when they cry for relief from the intensity of thirst and are answered with the water described in 18:29. Ibn Kathir follows the order of the verses, the hamim first and then the Fire. Ma'arif al-Qur'an places the man in the blazing fire and has him served boiling water there. The commentaries consulted do not agree on a sequence, and none of them argues for one.",
            "bn": "ঘটনার ক্রমও সা'দীর কাছে আয়াতের ক্রমের মতো নয়। তাঁর মতে দহনটাই আপ্যায়ন। পানীয়ের কথা আসে তখন, যখন তারা তীব্র তৃষ্ণায় সাহায্যের জন্য চিৎকার করে, আর জবাবে পায় ১৮:২৯ আয়াতে বর্ণিত সেই পানি। ইবন কাসীর আয়াতের ক্রমই মেনে চলেন: আগে হামীম, তারপর আগুন। মাআরিফুল কুরআন লোকটিকে রাখে জ্বলন্ত আগুনের ভেতরে, আর সেখানেই তাকে ফুটন্ত পানি দেওয়া হয়। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো কোনো একক ক্রমে একমত নয়, আর কেউই কোনো একটি ক্রমের পক্ষে যুক্তি দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Verb Elsewhere",
          "bn": "অন্য আয়াতে একই ক্রিয়া"
        },
        "p": [
          {
            "en": "The noun is found only here, but both verbs al-Qurtubi names appear elsewhere in the Qur'an. The doubled verb, sallahu, stands in 69:31, thumma al-jahima salluhu, then into Hellfire drive him, with Jahim as its object exactly as here; the passage concerns the man given his record in his left hand (69:25). The other, aslahu, is in 74:26, sa-uslihi saqar, I will drive him into Saqar, and in 4:56, where those who disbelieve in Allah's verses are driven into a fire, and their skins, each time roasted through, are replaced.",
            "bn": "বিশেষ্যটি কেবল এখানেই আছে, কিন্তু কুরতুবী যে দুটি ক্রিয়ার কথা বলেন, দুটিই কুরআনের অন্য জায়গায় এসেছে। দ্বিত্ব-রূপটি, সাল্লাহু, আছে ৬৯:৩১ আয়াতে: সুম্মাল জাহীমা সাল্লূহু, তারপর তাকে জাহীমে নিক্ষেপ করো। সেখানেও কর্ম জাহীম, ঠিক এই আয়াতের মতো। প্রসঙ্গটা সেই ব্যক্তির, যার আমলনামা দেওয়া হবে বাম হাতে (৬৯:২৫)। অন্যটি, আসলাহু, আছে ৭৪:২৬ আয়াতে: সাউসলীহি সাকার, আমি অচিরেই তাকে সাকারে ফেলব। আছে ৪:৫৬ আয়াতেও। সেখানে যারা আল্লাহর আয়াত অস্বীকার করে, তাদের আগুনে ফেলা হবে, আর যতবার তাদের চামড়া পুড়ে যাবে, ততবার নতুন চামড়া দেওয়া হবে।"
          },
          {
            "en": "The plain verb, sala, is commoner still. In 83:16 the deniers will surely burn in al-jahim, and 37:163 speaks of the one who is to burn in it. In 14:29 the verb sits beside a word for settling: jahannama yaslawnaha wa-bi'sa al-qarar, Hell, which they will burn in, and wretched is the place of settlement. The English translation used in this app often renders these verbs as [enter and] burn or [enter to] burn. That rendering keeps together the two senses that the commentators on this verse take apart, the entering and the burning that goes on.",
            "bn": "সাধারণ ক্রিয়া সালা আরও বেশি এসেছে। ৮৩:১৬ আয়াতে বলা হয়েছে, অস্বীকারকারীরা অবশ্যই জাহীমে জ্বলবে। ৩৭:১৬৩ আয়াত বলে তার কথা, যে জাহীমে জ্বলবে। ১৪:২৯ আয়াতে ক্রিয়াটির পাশে বসেছে স্থির হয়ে থাকার একটি শব্দ: জাহান্নামা ইয়াসলাওনাহা ওয়া বি'সাল কারার, জাহান্নাম, যাতে তারা জ্বলবে, আর থাকার জায়গা হিসেবে তা কত নিকৃষ্ট! এই অ্যাপে ব্যবহৃত ইংরেজি অনুবাদ এসব ক্রিয়াকে প্রায়ই অনুবাদ করে [enter and] burn বা [enter to] burn, অর্থাৎ প্রবেশ করে জ্বলা। এ অনুবাদ দুটি অর্থকে একসঙ্গে ধরে রাখে, যা এ আয়াতের তাফসীরকারেরা আলাদা করে দেখান: প্রবেশ, আর তারপর চলতে থাকা দহন।"
          },
          {
            "en": "The surah itself has drawn this end before. In 56:41 to 56:44 the companions of the left are in samum and hamim, scorching heat and scalding water, under a shade of black smoke, neither cool nor beneficial. There the picture takes four verses. At the deathbed, in the closing passage, it returns in five words across two verses, and the burning gets two of them. What the opening described at length, the ending only names, and the reader already knows what the name holds.",
            "bn": "সূরাটি এই পরিণতির ছবি আগেও এঁকেছে। ৫৬:৪১ থেকে ৫৬:৪৪ আয়াতে বাম দিকের দল থাকে উত্তপ্ত হাওয়া আর ফুটন্ত পানির মধ্যে, কালো ধোঁয়ার এমন ছায়ায়, যা শীতলও নয়, উপকারীও নয়। সেখানে ছবিটা চারটি আয়াত জুড়ে। আর শেষ অংশে, মৃত্যুশয্যার প্রসঙ্গে, তা ফিরে আসে দুই আয়াতের পাঁচটি শব্দে, যার দুটি শব্দ দহনের। শুরুতে যা বিস্তারিত বলা হয়েছে, শেষে শুধু তার নাম নেওয়া হয়। নামটার ভেতরে কী আছে, পাঠক তা আগেই জেনে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With a Kasra",
          "bn": "যের দিয়ে পড়া"
        },
        "p": [
          {
            "en": "Among the commentaries consulted, only al-Qurtubi records other readings, and he does so briefly. Wa-qurri'a wa-tasliyatin bi-kasr al-ta', he writes: it has also been read with a kasra on the ta', meaning wa-nuzulun min tasliyati jahim, and a welcome of the burning of Jahim. On that reading the burning is no longer a second thing set beside the welcome; it becomes part of what the welcome is made of. He then notes that Abu 'Amr assimilated the ta' into the jim, and he calls this ba'id, far-fetched. He names no reader for the kasra, and this article names none.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে কেবল কুরতুবী ভিন্ন কিরাআতের কথা বলেন, তাও সংক্ষেপে। তিনি লেখেন, ওয়া কুরিআ ওয়া তাসলিয়াতিন বিকাসরিত তা: তা হরফে যের দিয়েও পড়া হয়েছে। তখন অর্থ দাঁড়ায় ওয়া নুযুলুম মিন তাসলিয়াতি জাহীম, আর জাহীমের দহন দিয়ে আপ্যায়ন। এ পাঠে দহন আর আপ্যায়নের পাশে রাখা আলাদা কিছু থাকে না, আপ্যায়নটাই তখন দহন দিয়ে তৈরি। এরপর তিনি জানান, আবু আমর তা হরফকে জীম হরফে মিলিয়ে (ইদগাম করে) পড়েছেন, আর তিনি একে বলেন বাঈদ, দূরবর্তী ও অসংগত। যের দিয়ে কে পড়েছেন, কুরতুবী তা বলেন না, এ প্রবন্ধও কারও নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Any Soul",
          "bn": "কারও ব্যাপারে রায় নয়"
        },
        "p": [
          {
            "en": "No commentary consulted attaches a sound hadith to this verse, and none gives a cause of revelation for it. One report does recite it: Ibn Kathir relays from Imam Ahmad a narration through 'Abd ar-Rahman ibn Abi Layla from an unnamed Companion, on loving and hating the meeting with Allah, in which verses of this passage, this one among them, are recited. He gives it there without a grading, so it is only mentioned here and nothing rests on it. The article on 56:93 discusses that report and the narration on the same theme in Sahih Muslim.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না, কোনোটিতে শানে নুযুলও নেই। একটি বর্ণনায় অবশ্য আয়াতটি তিলাওয়াত করা হয়েছে। ইবন কাসীর ইমাম আহমাদ থেকে তা আনেন, আবদুর রহমান ইবন আবী লাইলার সূত্রে, এমন এক সাহাবী থেকে যাঁর নাম বলা হয়নি। বিষয় আল্লাহর সাক্ষাৎ পছন্দ ও অপছন্দ করা, আর তাতে এ অংশের কয়েকটি আয়াত তিলাওয়াত করা হয়েছে, এ আয়াতটিও তার মধ্যে। ইবন কাসীর সেখানে এর কোনো মান উল্লেখ করেননি। তাই এখানে শুধু এর উল্লেখ রইল, কোনো কথা এর উপর দাঁড় করানো হলো না। ওই বর্ণনা আর একই বিষয়ে সহীহ মুসলিমের হাদীসের আলোচনা আছে ৫৬:৯৩-এর প্রবন্ধে।"
          },
          {
            "en": "The branch opens with in kana, if he was. The verse describes a state that a whole life settles, being of the deniers who went astray, and the end the text gives to such a one. It describes only that, and it licenses nothing against any living person or community. No reader may name anyone as its subject, or tell anyone that this burning is his. Ibn Kathir reads the subject as al-muhtadar, the one at the point of death, and the Muyassar as al-mayyit, the one who has died. Before that point, no one has reached the end this verse names.",
            "bn": "শাখাটির শুরু ইন কানা দিয়ে, যদি সে হয়ে থাকে। আয়াতটি এমন এক অবস্থার কথা বলে, যার মীমাংসা হয় গোটা জীবন দিয়ে: পথভ্রষ্ট অস্বীকারকারীদের একজন হওয়া। আর বলে এমন মানুষের জন্য কুরআনে বর্ণিত পরিণতির কথা। আয়াতটি শুধু এটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কোনো পাঠক কাউকে এর লক্ষ্য বলে চিহ্নিত করতে পারেন না, কাউকে বলতে পারেন না যে এই দহন তার। ইবন কাসীর এখানে আলোচ্য ব্যক্তিকে বলেন আল মুহতাদার, মৃত্যুর মুখে থাকা মানুষ। মুয়াসসার বলে আল মাইয়িত, যে মারা গেছে। সে সময় আসার আগে কেউই এ আয়াতে বর্ণিত পরিণতিতে পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "While Every Side Is Open",
          "bn": "সব দিক যখন খোলা"
        },
        "p": [
          {
            "en": "The passage does not stop here. 56:95 calls what has been described the very truth of certainty, and 56:96 turns the listener to glorify the name of his Lord; each verse has its own reading. What this verse adds to the sequence is the place where the third branch ends. The near ones of 56:88 end in a garden, the companions of the right in a greeting of peace, and the deniers who went astray in a fire that, on Ibn Kathir's reading, covers them from every side.",
            "bn": "অংশটি এখানে থামে না। ৫৬:৯৫ আয়াত এতক্ষণ যা বলা হলো তাকে বলে নিশ্চিত সত্য, আর ৫৬:৯৬ শ্রোতাকে তার রবের নামের তাসবীহর দিকে ফেরায়। দুটি আয়াতেরই আলাদা আলোচনা আছে। এ আয়াত ধারাবাহিকতায় যোগ করে তৃতীয় শাখার শেষ ঠিকানা। ৫৬:৮৮-এর নৈকট্যপ্রাপ্তদের শেষ জান্নাতে, ডান দিকের দলের শেষ শান্তির সালামে। আর পথভ্রষ্ট অস্বীকারকারীদের শেষ এমন আগুনে, যা ইবন কাসীরের ব্যাখ্যায় সব দিক থেকে তাদের ঢেকে ফেলে।"
          },
          {
            "en": "That reading gives the reader something to hold. A fire that covers from every side leaves no way out, and a fire that reaches the heart leaves nothing untouched. Neither is yet true of anyone reading these words. Every side of a living life is still open, and the heart can still be reached by something else: a reminder, a verse, a turning back. Two words are easy to carry. They can be carried as a warning to oneself, and never as a label for someone else.",
            "bn": "এই ব্যাখ্যা পাঠকের হাতে কিছু ধরিয়ে দেয়। যে আগুন সব দিক থেকে ঢেকে ফেলে, তাতে বের হওয়ার পথ থাকে না। যে আগুন হৃদয় পর্যন্ত পৌঁছায়, তা কিছুই অক্ষত রাখে না। এ কথা পড়ছেন এমন কারও বেলায় এর কোনোটিই এখনো ঘটেনি। জীবিত মানুষের জীবনের সব দিক এখনো খোলা। হৃদয়ে এখনো অন্য কিছু পৌঁছাতে পারে: একটি উপদেশ, একটি আয়াত, ফিরে আসার একটি সিদ্ধান্ত। দুটি শব্দ মনে রাখা সহজ। এ দুই শব্দ বয়ে বেড়ানো যায় নিজের জন্য সতর্কবাণী হিসেবে, অন্য কারও গায়ে লাগানোর তকমা হিসেবে কখনো নয়।"
          }
        ]
      }
    ]
  }
});
