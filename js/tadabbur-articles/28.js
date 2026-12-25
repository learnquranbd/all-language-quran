/**
 * Tadabbur long-form articles — surah 28.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "28:3": {
    "sections": [
      {
        "h": {
          "en": "The Clear Book Turns to Story",
          "bn": "সুস্পষ্ট কিতাব গল্পে ফেরে"
        },
        "p": [
          {
            "en": "Surat al-Qasas opens with three letters, then a sentence about the Book itself: these are verses of the clear Book (28:2). The abridged Ibn Kathir explains that clear Book as one that makes plain the true reality of things and tells of what happened and what will happen. The very next sentence shows the claim at work. Natlu 'alayka min naba'i Musa wa-Fir'awna bil-haqqi li-qawmin yu'minun: We recite to you some of the news of Musa (AS) and Pharaoh, in truth, for a people who believe.",
            "bn": "সূরা কাসাস শুরু হয় তিনটি হরফ দিয়ে, তারপর আসে কিতাব নিয়ে একটি বাক্য: এগুলো সুস্পষ্ট কিতাবের আয়াত (২৮:২)। সংক্ষিপ্ত ইবন কাসীর এই সুস্পষ্ট কিতাবের ব্যাখ্যা দেন এভাবে: যে কিতাব জিনিসের আসল রূপ খুলে দেখায়, যা ঘটে গেছে আর যা ঘটবে তার খবর দেয়। ঠিক পরের বাক্যেই দাবিটা কাজে নামে। নাতলূ আলাইকা মিন নাবাই মূসা ওয়া ফিরআউনা বিলহাক্কি লিকাওমিন ইউমিনূন: আমি তোমাকে মূসা (আঃ) ও ফেরাউনের খবরের কিছু অংশ সত্য সহকারে পড়ে শোনাচ্ছি, ঈমানদার সম্প্রদায়ের জন্য।"
          },
          {
            "en": "As-Sa'di links the two verses directly. Among the things the clear Book makes plain, he says, is the story of Musa and Pharaoh, which Allah showed and then repeated in several places and set out at length here. So the verse is a hinge. It closes the short preface and opens that fuller telling, and in nine Arabic words it names the teller, the material, the standard of truth and the audience, all before the first event is narrated.",
            "bn": "সাদী দুই আয়াতকে সরাসরি জুড়ে দেন। তিনি বলেন, সুস্পষ্ট কিতাব যা কিছু খুলে বলেছে, তার একটি হলো মূসা ও ফেরাউনের কাহিনি। আল্লাহ তা দেখিয়েছেন, তারপর একাধিক জায়গায় ফিরিয়ে এনেছেন, আর এখানে বিস্তারিত মেলে ধরেছেন। তাই আয়াতটি যেন দরজার কব্জা। ছোট্ট ভূমিকাটা এখানে শেষ, আর এখান থেকেই সেই বিস্তারিত বর্ণনার শুরু। মাত্র নয়টি আরবি শব্দে আয়াতটি বলে দেয় কে শোনাচ্ছেন, কী শোনাচ্ছেন, কোন সত্যের মাপে শোনাচ্ছেন আর কাদের শোনাচ্ছেন। প্রথম ঘটনাটি আসার আগেই এই সব কথা শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited by Our Command",
          "bn": "আমার আদেশে পাঠ"
        },
        "p": [
          {
            "en": "Natlu is from tilawa, reciting. At-Tabari glosses it with two verbs: We read to you, and We relate in this Qur'an, from the report of Musa and Pharaoh. He then brings Qatada's short comment on the same words: in this Qur'an is their news. Both readings place the story inside the Book. The teller is named in the first-person verb, We recite, and the place where the account is kept is the Qur'an, read aloud to the Prophet ﷺ and then by him to others.",
            "bn": "নাতলূ এসেছে তিলাওয়াত থেকে, যার অর্থ পাঠ করা। তাবারী শব্দটির অর্থ দেন দুটি ক্রিয়া দিয়ে: আমি তোমাকে পড়ে শোনাই, আর এই কুরআনে মূসা ও ফেরাউনের খবর থেকে বর্ণনা করি। তারপর একই শব্দের উপর কাতাদার ছোট্ট মন্তব্য আনেন: এই কুরআনেই তাদের খবর। দুজনের ব্যাখ্যাই কাহিনিটিকে রাখে কিতাবের ভেতরে। বর্ণনাকারী কে, তা বলে দেয় 'আমি পড়ে শোনাই' ক্রিয়াটিই। আর বর্ণনাটি রাখা আছে কুরআনে, যা নবী ﷺ-কে পড়ে শোনানো হয়েছে, তারপর তিনি শুনিয়েছেন অন্যদের।"
          },
          {
            "en": "Al-Qurtubi adds how the reciting reached him: Jibril recites to you by Our command. The speaker of the verse is Allah, and the angel voices it to the Prophet ﷺ. The pronoun in 'alayka, to you, is singular, and the hearer first addressed is the Prophet himself. Every later reader comes to the story by listening in on that address, which is a reason to read it slowly and with some awe, as words that were first spoken to someone else.",
            "bn": "পাঠটা তাঁর কাছে কীভাবে পৌঁছাল, কুরতুবী তা যোগ করেন: আমার আদেশে জিবরীল তোমাকে পড়ে শোনান। আয়াতের বক্তা আল্লাহ, আর ফেরেশতা নবী ﷺ-কে তা উচ্চারণ করে শোনান। আলাইকা, তোমাকে: সর্বনামটি একবচন। প্রথম শ্রোতা নবী ﷺ নিজে। পরের প্রত্যেক পাঠক কাহিনিটির কাছে আসেন সেই সম্বোধন কান পেতে শুনে। কাজেই এ কাহিনি পড়া উচিত ধীরে, কিছুটা ভয়মিশ্রিত সম্মান নিয়ে। কারণ কথাগুলো প্রথমে বলা হয়েছিল আরেকজনকে, আর আমরা সেখানে পরে এসে বসেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Part of the News",
          "bn": "খবরের একটি অংশমাত্র"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the small word min. He reads it as partitive, min lil-tab'id, so the phrase min naba'i Musa wa-Fir'awn is itself the thing recited: We recite to you some of their report. For the construction he points to a parallel in 23:20. He glosses naba' simply as khabar, report or news, so that the verse promises a portion of the account of the two men, not the whole of it. What follows in the surah is chosen, and the choice is part of the message.",
            "bn": "কুরতুবী থামেন ছোট্ট শব্দ 'মিন'-এর উপর। তাঁর মতে এটি অংশবোধক, যাকে বলা হয় মিন লিততাবঈদ। ফলে 'মিন নাবাই মূসা ওয়া ফিরআউন' কথাটিই পাঠের বিষয়: আমি তোমাকে তাদের খবরের কিছু অংশ শোনাচ্ছি। এই গঠনের জন্য তিনি ২৩:২০ আয়াতের একটি দৃষ্টান্ত দেখান। নাবা শব্দের অর্থ তিনি দেন সোজা খবর। অর্থাৎ আয়াতটি দুজনের পুরো বৃত্তান্ত নয়, তার একটি অংশ শোনানোর কথা দিচ্ছে। সূরায় এরপর যা আসছে, তা বাছাই করা। আর বাছাইটাও বার্তারই অংশ।"
          },
          {
            "en": "Ma'arif al-Qur'an shows how the parts are spread across the Book. The story of Musa (AS) is told at length in the Qur'an, it says, sometimes briefly and sometimes in detail. Surat al-Kahf carries the part in which he met al-Khidr, Surat Ta-Ha relates other parts in some detail, more details come in Surat an-Naml, and here in al-Qasas they are told again. Within this surah, it adds, the first half holds his dealings with Pharaoh and the closing part his episode with Qarun.",
            "bn": "অংশগুলো গোটা কিতাবে কীভাবে ছড়িয়ে আছে, মাআরিফুল কুরআন তা দেখায়। তার ভাষ্যে, মূসা (আঃ)-এর কাহিনি কুরআনে বহু জায়গায় এসেছে, কোথাও সংক্ষেপে, কোথাও বিস্তারিত। সূরা কাহফে আছে খিজিরের সঙ্গে তাঁর সাক্ষাতের অংশ। সূরা তাহায় আরও কিছু অংশ বেশ বিস্তারিত, সূরা নামলে আরও কিছু খুঁটিনাটি, আর এখানে সূরা কাসাসে সেগুলো আবার বলা হচ্ছে। মাআরিফুল কুরআন আরও জানায়, এই সূরার প্রথম অর্ধেকে আছে ফেরাউনের সঙ্গে তাঁর ঘটনাবলি, আর শেষ দিকে কারূনের সঙ্গে তাঁর ঘটনা।"
          },
          {
            "en": "Set beside as-Sa'di's remark that the story is repeated and spread out at length here, that list explains the word some. Repetition in the Qur'an is not a loss of material. Each telling picks a different slice and sets it in a different frame, so the reader meets the same prophet from a new side. Here the slice begins before his birth, with the tyrant's decree and a mother's fear, and the verse prepares the ear for it by saying that what comes is a portion, and a deliberate one.",
            "bn": "সাদী বলেছিলেন, কাহিনিটি বারবার এসেছে আর এখানে বিস্তারিত মেলে ধরা হয়েছে। তাঁর সেই কথার পাশে রাখলে এই তালিকাই 'কিছু অংশ' কথাটির মানে খুলে দেয়। কুরআনে একই কাহিনি বারবার আসা মানে কথার অভাব নয়। প্রতিবার বেছে নেওয়া হয় আলাদা একটি টুকরো, বসানো হয় আলাদা প্রেক্ষাপটে। ফলে পাঠক একই নবীকে দেখেন নতুন দিক থেকে। এখানে টুকরোটা শুরু হয় তাঁর জন্মেরও আগে, জালিমের ফরমান আর এক মায়ের ভয় দিয়ে। আয়াতটি কানকে আগেই তৈরি করে রাখে: যা আসছে তা একটি অংশ, আর ভেবেচিন্তেই বেছে নেওয়া অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "As Though You Were Present",
          "bn": "যেন আপনি সেখানে হাজির"
        },
        "p": [
          {
            "en": "Bil-haqq, in truth, is glossed the same way by three of the commentators. Al-Baghawi writes one word, bil-sidq, with truthfulness. Al-Muyassar renders the verse as We relate to you of the report of Musa and Pharaoh with truthfulness. Al-Qurtubi fills the word out: with the truthfulness in which there is no doubt and no lie. The phrase does not describe the moral of the story alone. It vouches for the events themselves: what follows happened, and happened as it will be told.",
            "bn": "বিলহাক্ক, সত্য সহকারে: তিনজন তাফসীরকার শব্দটির একই অর্থ করেন। বাগাভী লেখেন একটি শব্দ, বিসসিদক, সত্যতার সঙ্গে। মুয়াসসার আয়াতটির অর্থ করে এভাবে: আমি তোমাকে মূসা ও ফেরাউনের খবর থেকে সত্যতার সঙ্গে বর্ণনা করছি। কুরতুবী শব্দটিকে আরও ভরাট করেন: এমন সত্যতা, যাতে কোনো সন্দেহ নেই, কোনো মিথ্যাও নেই। কথাটা শুধু কাহিনির শিক্ষার সত্যতা বোঝায় না। ঘটনাগুলোর জামিনও দেয়: সামনে যা আসছে তা সত্যিই ঘটেছিল, আর যেভাবে বলা হবে ঠিক সেভাবেই ঘটেছিল।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 12:3, We relate to you the best of stories, and glosses the words with one image: We mention the matter to you as it actually was, as though you were watching it and as though you were present. The abridged edition carries the same line in English: as if you are there and are seeing them yourself. A report told by an eyewitness carries a weight no rumour can, and here the teller is not a witness but the One who brought the events about.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ১২:৩ আয়াতের পাশে, যেখানে আল্লাহ বলেন, আমি তোমাকে সবচেয়ে সুন্দর কাহিনি শোনাচ্ছি। ব্যাখ্যাটা তিনি দেন একটি ছবিতে: ঘটনা যেমন ছিল ঠিক তেমনভাবে আমি তোমাকে বলছি, যেন তুমি তা দেখছ, যেন তুমি সেখানে হাজির। সংক্ষিপ্ত ইবন কাসীরেও একই কথা: যেন তুমি সেখানেই আছ আর নিজের চোখে দেখছ। চাক্ষুষ সাক্ষীর বিবরণের যে ওজন, গুজবের তা থাকে না। আর এখানে বর্ণনাকারী কোনো সাক্ষী নন। তিনি সেই সত্তা, যিনি নিজেই ঘটনাগুলো ঘটিয়েছেন।"
          },
          {
            "en": "As-Sa'di adds why such truth is worth the telling: their report is gharib, strange, and their news 'ajib, astonishing. A boy is cast into a river by his own mother's hand and raised in the house of the man who wanted him dead. Stories like that are usually told as fables. The verse heads off that reading in advance. The more astonishing the events, the more the listener needs to hear, before they start, that none of it is invented.",
            "bn": "এমন সত্য কেন শোনানোর মতো, সাদী তা যোগ করেন: তাদের খবর গারীব, অদ্ভুত, আর তাদের বৃত্তান্ত আজীব, বিস্ময়কর। নিজের মায়ের হাতে এক শিশু নদীতে ভাসানো হয়, তারপর সে বড় হয় সেই লোকের ঘরেই, যে তার মৃত্যু চেয়েছিল। এমন কাহিনি সাধারণত রূপকথা হিসেবে বলা হয়। আয়াতটি আগেভাগেই সেই পড়ার পথ বন্ধ করে দেয়। ঘটনা যত বিস্ময়কর, শুরুর আগেই শ্রোতার তত বেশি জানা দরকার যে এর কিছুই বানানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Those Who Believe",
          "bn": "শোনানো হয় ঈমানদারদের"
        },
        "p": [
          {
            "en": "Li-qawmin yu'minun, for a people who believe. At-Tabari reads it as a people who affirm this Book; al-Baghawi as those who affirm the Qur'an. Al-Qurtubi joins the two halves of belief: they affirm the Qur'an and know that it is from Allah. Then he states the converse plainly: whoever does not believe does not hold it to be true. The same words reach both groups, but only one of them receives the story as truth, and so only one can take anything from it.",
            "bn": "লিকাওমিন ইউমিনূন, ঈমানদার সম্প্রদায়ের জন্য। তাবারীর ব্যাখ্যায়, এমন সম্প্রদায় যারা এই কিতাবকে সত্য বলে মানে। বাগাভীর ব্যাখ্যায়, যারা কুরআনকে সত্য বলে মানে। কুরতুবী ঈমানের দুটি দিক এক করেন: তারা কুরআনকে সত্য মানে, আর জানে যে তা আল্লাহর কাছ থেকে এসেছে। তারপর উল্টো দিকটাও সোজাসুজি বলেন: যে ঈমান আনে না, সে একে সত্য বলে বিশ্বাস করে না। একই কথা দুই দলের কাছেই পৌঁছায়। কিন্তু কাহিনিটিকে সত্য হিসেবে গ্রহণ করে একটি দলই, আর তাই তা থেকে কিছু পায়ও সেই দলই।"
          },
          {
            "en": "Al-Muyassar widens the description by one clause. The people meant are those who believe in this Qur'an, affirm that it is from Allah, and act by its guidance. Belief here is not only assent to a fact about the Book. It includes a way of living that follows from it. On this reading the story is addressed to people who will do something with it, and a reader who only collects its details has not yet become the listener the verse describes.",
            "bn": "মুয়াসসার বর্ণনাটিকে আরও একটি অংশ দিয়ে বাড়ায়। এখানে যাদের কথা বলা হচ্ছে, তারা এই কুরআনে ঈমান আনে, মানে যে তা আল্লাহর কাছ থেকে এসেছে, আর তার হেদায়াত অনুযায়ী আমল করে। তাহলে ঈমান মানে কেবল কিতাব সম্পর্কে একটি তথ্য মেনে নেওয়া নয়। তার সঙ্গে আসে সেই মতো জীবনযাপনও। এই ব্যাখ্যায় কাহিনিটির শ্রোতা তারা, যারা শুনে কিছু করবে। যে পাঠক শুধু খুঁটিনাটি জমায়, আয়াত যে শ্রোতার কথা বলছে, তিনি এখনো সে শ্রোতা হয়ে ওঠেননি।"
          },
          {
            "en": "As-Sa'di explains why the address goes to them. Their faith lets them turn to the story to ponder it, receive it with acceptance, and be guided at the places where its lessons lie, and through it they grow in faith, certainty and good. Those besides them, he says, gain from it nothing but the establishment of proof against them; Allah guarded it from them and set a veil between them and understanding it. The same story is light for one listener and evidence against another.",
            "bn": "কেন সম্বোধনটা তাদের দিকেই, সাদী তা ব্যাখ্যা করেন। তাদের ঈমান আছে বলেই তারা কাহিনিটির দিকে মন দিয়ে চিন্তা করতে পারে, কবুলের মন নিয়ে তা গ্রহণ করতে পারে, আর যেখানে যেখানে শিক্ষা আছে সেখান থেকে পথ পায়। এর মধ্য দিয়ে তাদের ঈমান, ইয়াকীন আর কল্যাণ বাড়তে থাকে। অন্যদের সম্পর্কে তিনি বলেন, তাদের বিরুদ্ধে প্রমাণ দাঁড় করানো ছাড়া এ থেকে তারা আর কিছুই পায় না। আল্লাহ কাহিনিটিকে তাদের থেকে আগলে রেখেছেন, আর তাদের ও তা বোঝার মাঝে পর্দা টেনে দিয়েছেন। একই কাহিনি এক শ্রোতার জন্য আলো, আরেকজনের বিরুদ্ধে দলিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Inside the Story",
          "bn": "কাহিনির ভেতরেই সান্ত্বনা"
        },
        "p": [
          {
            "en": "At-Tabari gives the purpose of the telling in one long sentence. It is so that the believers know that what We recite to you of the news of Musa and Pharaoh holds their own news, and so that their souls are at rest. Allah's way with the idolaters who opposed the Prophet ﷺ and showed him enmity is His way with those who opposed Musa: He destroys them as He destroyed Pharaoh and his people, and rescues the believers as He rescued those of the Children of Israel who believed in Musa.",
            "bn": "কাহিনিটি শোনানোর উদ্দেশ্য তাবারী বলেন একটি দীর্ঘ বাক্যে। উদ্দেশ্য, ঈমানদাররা যেন জানে, মূসা ও ফেরাউনের যে খবর আমি তোমাকে শোনাচ্ছি তার মধ্যেই আছে তাদের নিজেদের খবর। আর যেন তাদের মন শান্ত হয়। যে মুশরিকরা নবী ﷺ-এর বিরোধিতা করেছে আর শত্রুতা দেখিয়েছে, তাদের বেলায় আল্লাহর নিয়ম সেটাই, যা ছিল মূসার বিরোধীদের বেলায়। ফেরাউন ও তার লোকদের যেমন তিনি ধ্বংস করেছিলেন, এদেরও তেমনি ধ্বংস করবেন। আর বনী ইসরাঈলের যারা মূসার উপর ঈমান এনেছিল, তাদের যেমন বাঁচিয়েছিলেন, ঈমানদারদেরও তেমনি বাঁচাবেন।"
          },
          {
            "en": "Al-Qurtubi reads the surah as an argument aimed at the idolaters of Quraysh. The surah tells of Musa, Pharaoh and Qarun, he says, and shows that Qarun's kinship with Musa did not benefit him while he disbelieved, just as Quraysh's kinship with Muhammad ﷺ would not benefit them. It shows that Pharaoh exalted himself in the land and played the tyrant, and that this was part of his disbelief. So one should avoid exalting oneself in the land, and also taking pride in great wealth: both, he says, belong to the conduct of Pharaoh and Qarun.",
            "bn": "কুরতুবী সূরাটিকে দেখেন কুরাইশের মুশরিকদের বিরুদ্ধে একটি যুক্তি হিসেবে। তিনি বলেন, সূরাটি মূসা, ফেরাউন ও কারূনের কাহিনি শোনায়। দেখায় যে কুফরির সঙ্গে মূসার আত্মীয়তা কারূনের কোনো কাজে আসেনি। মুহাম্মদ ﷺ-এর সঙ্গে আত্মীয়তাও তেমনি কুরাইশের কাজে আসবে না। সূরাটি আরও দেখায়, ফেরাউন দেশে উদ্ধত হয়েছিল আর জুলুমবাজ হয়ে উঠেছিল, আর এটা ছিল তার কুফরিরই অংশ। তাই দেশে নিজেকে বড় করে তোলা থেকে দূরে থাকা চাই, ধনসম্পদের প্রাচুর্য নিয়ে গর্ব করা থেকেও। কুরতুবীর ভাষায়, দুটোই ফেরাউন আর কারূনের স্বভাব।"
          },
          {
            "en": "Neither commentator retells the story here; both name what it is for. The promise that follows in 28:5 and 28:6, that Allah willed to favour those held weak in the land, is the comfort at-Tabari describes, set inside the story itself. The surah's later verses return to the warning al-Qurtubi draws out, and in 28:83 the home of the Hereafter is given to those who seek no exaltation in the land and no corruption. Hud makes a similar point about why the stories of the messengers are told, in 11:120.",
            "bn": "দুজনের কেউই এখানে কাহিনিটি নতুন করে বলেন না। দুজনেই বলেন কাহিনিটি কেন বলা হচ্ছে। এরপর ২৮:৫ ও ২৮:৬ আয়াতে প্রতিশ্রুতি আসে যে দেশে যাদের দুর্বল করে রাখা হয়েছিল, আল্লাহ তাদের প্রতি অনুগ্রহ করতে চাইলেন। তাবারী যে সান্ত্বনার কথা বলেন, তা এভাবে কাহিনির ভেতরেই বসানো। কুরতুবী যে সতর্কবার্তা বের করে আনেন, সূরার পরের আয়াতগুলোও সেদিকে ফেরে। ২৮:৮৩ আয়াতে আখিরাতের আবাস দেওয়া হয় তাদের, যারা দেশে বড়ত্ব আর ফাসাদ চায় না। নবীদের কাহিনি কেন শোনানো হয়, সে প্রসঙ্গে সূরা হুদেও কাছাকাছি কথা আছে, ১১:১২০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Setting Without a Chain",
          "bn": "সনদহীন এক প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an calls al-Qasas the very last of the Makkan surahs and places its revelation on the road of the migration, between Makkah and al-Juhfa. It relays, from narrations it does not name, an account of an exchange there between Jibril and the Prophet ﷺ, and links it to the promise of 28:85: He who ordained the Qur'an for you will bring you back to a place of return. Ma'arif gives no chain or grading for that account, so its wording is not repeated here and nothing below rests on it.",
            "bn": "মাআরিফুল কুরআনের মতে সূরা কাসাস মক্কী সূরাগুলোর একেবারে শেষটি। এর অবতরণের জায়গা হিসেবে সে উল্লেখ করে হিজরতের পথ, মক্কা আর জুহফার মাঝামাঝি। সেখানে জিবরীল ও নবী ﷺ-এর মধ্যে একটি কথোপকথনের বিবরণও সে আনে, এমন বর্ণনা থেকে যার নাম বলে না। বিবরণটিকে সে জুড়ে দেয় ২৮:৮৫ আয়াতের প্রতিশ্রুতির সঙ্গে: যিনি তোমার উপর কুরআন ফরজ করেছেন, তিনি তোমাকে অবশ্যই ফিরিয়ে আনবেন ফেরার জায়গায়। ওই বিবরণের কোনো সনদ বা মান মাআরিফুল কুরআন দেয় না। তাই তার ভাষ্য এখানে আনা হলো না, আর নিচের কোনো কথাই তার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The abridged Ibn Kathir opens the surah with a report that Imam Ahmad recorded about learning the recitation of Ta Sin Mim from Khabbab ibn al-Aratt (RA); it gives no grading, and the report concerns the surah's recitation, not this verse. None of the commentaries consulted for 28:3 attaches a sound hadith to it, and none reports an occasion of revelation for the verse itself. Its meaning is carried by its place: a statement of method set at the door of the story.",
            "bn": "সংক্ষিপ্ত ইবন কাসীর সূরাটি শুরু করে ইমাম আহমাদের সংকলিত একটি বর্ণনা দিয়ে। তার বিষয়, খাব্বাব ইবনুল আরাত (রাঃ)-এর কাছ থেকে তা-সীন-মীমের তিলাওয়াত শেখা। বর্ণনাটির কোনো মান সেখানে দেওয়া নেই, আর সেটি সূরার তিলাওয়াত নিয়ে, এই আয়াত নিয়ে নয়। ২৮:৩ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না। আয়াতটির নিজস্ব কোনো শানে নুযূলও কেউ উল্লেখ করেন না। আয়াতটির অর্থ বহন করে তার অবস্থান: কাহিনির দরজায় বসানো, কীভাবে শুনতে হবে তার ঘোষণা।"
          }
        ]
      },
      {
        "h": {
          "en": "Egypt Then, Not Egypt Now",
          "bn": "সেকালের মিসর, একালের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse introduces the account of a ruler of Egypt, his court and his soldiers, and of the Children of Israel whom he oppressed in that age. It describes what the text describes and licenses nothing against any living person or community: not against Egyptians today, not against Jewish people today, and not against any present-day ruler, none of whom the Qur'an names here. Its warning is addressed to the reader's own heart, which can learn Pharaoh's pride in a small house as easily as in a palace.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ভূমিকা টানে মিসরের এক শাসক, তার দরবার ও সৈন্যদের কাহিনির, আর সেই যুগে তার হাতে নিপীড়িত বনী ইসরাঈলের কাহিনির। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। আজকের মিসরীয়দের বিরুদ্ধে নয়, আজকের ইহুদিদের বিরুদ্ধে নয়, বর্তমান কোনো শাসকের বিরুদ্ধেও নয়। এদের কারও নাম কুরআন এখানে নেয়নি। এর সতর্কবার্তা পাঠকের নিজের হৃদয়ের প্রতি। ফেরাউনের অহংকার প্রাসাদে যেমন শেখা যায়, ছোট্ট ঘরেও তেমনি।"
          },
          {
            "en": "So the verse leaves a question for the one who reads it. The story is true, it is chosen, it comes from Allah, and it is told for a people who believe. As-Sa'di's line marks the stakes: the same account adds faith and certainty to one listener and stands only as proof against another. Before turning to 28:4 and the tyrant's crimes, it is worth asking which of the two one means to be, and then reading on as someone who intends to act.",
            "bn": "তাই আয়াতটি পাঠকের সামনে একটি প্রশ্ন রেখে যায়। কাহিনিটি সত্য, বাছাই করা, আল্লাহর কাছ থেকে আসা, আর শোনানো হচ্ছে ঈমানদার সম্প্রদায়ের জন্য। কী নিয়ে লড়াই, সাদীর কথাতেই তা স্পষ্ট: একই বিবরণ এক শ্রোতার ঈমান আর ইয়াকীন বাড়ায়, আরেকজনের বিরুদ্ধে শুধু প্রমাণ হয়ে দাঁড়ায়। ২৮:৪ আয়াতে জালিমের অপরাধের তালিকায় যাওয়ার আগে নিজেকে জিজ্ঞেস করা ভালো, আমি এই দুইয়ের কোনটি হতে চাই। তারপর পড়া চালিয়ে যাওয়া যায় এমন একজন হয়ে, যে শুনে আমল করার নিয়ত রাখে।"
          }
        ]
      }
    ]
  },
  "28:4": {
    "sections": [
      {
        "h": {
          "en": "Before the Story Begins",
          "bn": "গল্পের আগে জালিমের ছবি"
        },
        "p": [
          {
            "en": "The sura has just promised the news of Musa (AS) and Pharaoh told in truth, and the first thing it shows is not the prophet, nor his birth, but the ruler, drawn in a few strokes that add up to an indictment. Indeed, Pharaoh exalted himself in the land. Ibn Kathir reads the verb ala as takabbara wa-tajabbara wa-tagha: he was arrogant, he played the tyrant, and he transgressed every bound. The abridged Ibn Kathir renders the same word as an arrogant oppressor and tyrant. Before a single crime is named, the verb has already set him above the people and above every limit.",
            "bn": "সূরাটি এইমাত্র কথা দিয়েছে, মূসা (আঃ) ও ফেরাউনের খবর সত্য সত্য শোনাবে। অথচ প্রথম ছবিটা নবীর নয়, তাঁর জন্মেরও নয়, শাসকের। কয়েকটা আঁচড়েই ছবিটা আঁকা, আর সব মিলিয়ে তা দাঁড়ায় একটা অভিযোগনামায়। নিশ্চয়ই ফেরাউন দেশে উদ্ধত হয়ে উঠেছিল। ইবন কাসীর 'আলা' ক্রিয়াটির অর্থ করেন তাকাব্বারা, তাজাব্বারা ও তাগা: সে অহংকার করল, জুলুমবাজ হয়ে উঠল, সব সীমা ছাড়িয়ে গেল। সংক্ষিপ্ত ইবন কাসীর একই শব্দের অর্থ করেছে অহংকারী জালিম ও স্বৈরাচারী। একটা অপরাধের নাম আসার আগেই ক্রিয়াটা তাকে বসিয়ে দিয়েছে মানুষের উপরে, সব সীমার উপরে।"
          },
          {
            "en": "At-Tabari gathers the early readings and they agree. He glosses the phrase as Pharaoh tyrannised in the land of Egypt and exalted himself, and he overpowered its people and subdued them until they acknowledged servitude to him. He cites as-Suddi for tajabbara, he played the tyrant, and Qatada for bagha, he wronged and overstepped. Al-Baghawi adds istakbara wa-tajabbara wa-taazzama: arrogance, tyranny, and self-magnifying. The land in question is Egypt, and the man has made himself its ceiling, the measure above which nothing and nobody is allowed to rise.",
            "bn": "তাবারী পূর্বসূরিদের ব্যাখ্যাগুলো জড়ো করেন, আর দেখা যায় সবাই একই কথা বলছেন। তাঁর ব্যাখ্যায় বাক্যটির অর্থ: ফেরাউন মিসরের মাটিতে জুলুম চালাল, উদ্ধত হয়ে উঠল, সে দেশের মানুষকে দাবিয়ে রাখল আর এমনভাবে কাবু করল যে তারা তার গোলামি মেনে নিল। তাজাব্বারা শব্দের জন্য তিনি সুদ্দীর কথা আনেন: সে জুলুমবাজ হয়ে উঠল। বাগা শব্দের জন্য আনেন কাতাদার কথা: সে অন্যায় করল, সীমা ছাড়াল। বাগভী যোগ করেন ইস্তাকবারা, তাজাব্বারা ও তাআজ্জামা, অর্থাৎ অহংকার, জুলুম আর নিজেকে বড় করে দেখানো। দেশটা মিসর। আর এই লোক নিজেকেই বানিয়ে নিয়েছে সে দেশের ছাদ, যার উপরে কোনো কিছু, কোনো মানুষ মাথা তুলতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Higher Than His Lord",
          "bn": "রবের চেয়ে উঁচুতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two layers inside the exalting. Ibn Abbas (RA) and as-Suddi take ala as plain arrogance and tyranny. Qatada deepens it: he exalted himself above the worship of his Lord through his disbelief, and laid claim to lordship itself. A third reading ties the word to his crown, that by kingship and power he towered over everyone beneath him in the land. Put together, the arrogance is not merely social climbing over other men. It reaches upward and refuses God, which is why the same ruler will later tell his court that he knows of no god for them besides himself (28:38).",
            "bn": "কুরতুবী এই উদ্ধত হওয়ার ভেতরে দুটি স্তর দেখান। ইবন আব্বাস (রাঃ) ও সুদ্দী 'আলা'-কে নেন সোজা অহংকার ও জুলুম অর্থে। কাতাদা আরও গভীরে যান: কুফরি করে সে নিজেকে রবের ইবাদতের ঊর্ধ্বে তুলে নিল, এমনকি রব হওয়ার দাবিই করে বসল। তৃতীয় এক মত শব্দটিকে জুড়ে দেয় তার মুকুটের সঙ্গে: রাজত্ব আর ক্ষমতার জোরে সে দেশে নিচের সবার মাথার উপরে উঠে গিয়েছিল। সব মিলিয়ে দেখা যায়, এই অহংকার কেবল মানুষের ঘাড়ে চড়ে বসা নয়। তা উপরের দিকেও হাত বাড়ায়, আল্লাহকে অস্বীকার করে। তাই তো এই শাসকই পরে দরবারের লোকদের বলবে, সে নিজে ছাড়া তাদের আর কোনো ইলাহ আছে বলে সে জানে না (২৮:৩৮)।"
          },
          {
            "en": "As-Sa'di draws the sharpest line of all. Pharaoh's height, he says, lay in his kingdom, his authority, his armies, and his tyranny, so that he became one of the people of highness in the earth, not one of the truly high. It is a distinction worth holding onto. There is an elevation that is only a man climbing over other men and calling the view the top. And there is the true highness that belongs to God alone, which no throne can borrow. Pharaoh seized the first kind and mistook it for the second, and the whole tragedy of the sura follows from that single error.",
            "bn": "সবচেয়ে ধারালো রেখাটা টানেন সাদী। তিনি বলেন, ফেরাউনের উচ্চতা ছিল তার রাজত্বে, কর্তৃত্বে, সৈন্যবাহিনীতে আর জুলুমে। তাই সে হয়ে উঠল দুনিয়ায় উঁচু হয়ে বসা লোকদের একজন, সত্যিকারের উঁচুদের একজন নয়। পার্থক্যটা মনে রাখার মতো। এক রকম উচ্চতা আছে, যা আসলে মানুষের ঘাড়ে চড়ে বসা, তারপর সেখান থেকে যা দেখা যায় তাকেই চূড়া ভেবে নেওয়া। আর আছে আসল উচ্চতা, যা কেবল আল্লাহর; কোনো সিংহাসন তা ধার নিতে পারে না। ফেরাউন প্রথমটা কেড়ে নিল আর সেটাকেই দ্বিতীয়টা ভেবে বসল। গোটা সূরার বিপর্যয় নেমে আসে এই একটি ভুল থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Split Apart",
          "bn": "বিভক্ত এক জাতি"
        },
        "p": [
          {
            "en": "The second stroke follows at once: and he made its people into factions. The word is shiya. At-Tabari and Mujahid read it as firaq, sects and groups, a population broken into separated parts. Ibn Kathir explains them as asnaf, classes, each of which he turned to whatever part of his state's business he wanted done. Al-Baghawi and al-Qurtubi add that the sorting ran along ranks of service and forced labour, each group pressed into its own task. A people divided into managed classes cannot easily combine against the man who did the sorting.",
            "bn": "দ্বিতীয় আঁচড়টা আসে সঙ্গে সঙ্গে: আর সে দেশের মানুষকে নানা দলে ভাগ করে দিল। শব্দটা 'শিয়া'। তাবারী ও মুজাহিদ এর অর্থ করেন 'ফিরাক', মানে নানা দল-উপদল; একটা জনগোষ্ঠীকে ভেঙে আলাদা আলাদা টুকরো করা। ইবন কাসীর এদের বলেন 'আসনাফ', মানে শ্রেণি। রাষ্ট্রের যে কাজে তার খুশি, এক এক শ্রেণিকে সে সেই কাজে লাগাত। বাগভী ও কুরতুবী যোগ করেন, এই ভাগ চলত খেদমত আর বেগার খাটুনির স্তর ধরে; প্রতিটি দলকে তার নিজের কাজে জুতে দেওয়া হতো। যে জাতিকে ভাগ ভাগ করে শ্রেণিতে বেঁধে রাখা হয়, সে সহজে একজোট হতে পারে না সেই লোকের বিরুদ্ধে, যে তাদের ভাগ করেছে।"
          },
          {
            "en": "Qatada, in at-Tabari's collection, spells the factions out by their fates: a group he slaughtered, a group he kept alive, a group he tortured, and a group he enslaved. The division was not neutral administration; it was the very method of control. As-Sa'di reads the same clause as a free hand, scattered groups among whom he did as his whim pleased and carried out whatever he willed of his coercion and force. Divide a people first, and every cruelty that comes after meets a population already too broken, and too busy surviving, to stand against him together.",
            "bn": "তাবারীর সংকলনে কাতাদা দলগুলোকে চিনিয়ে দেন তাদের পরিণতি দিয়ে: একটা দলকে সে জবাই করল, একটাকে বাঁচিয়ে রাখল, একটাকে নির্যাতন করল, আর একটাকে গোলাম বানাল। এই ভাগাভাগি নিরীহ কোনো প্রশাসনিক ব্যাপার ছিল না, এটাই ছিল নিয়ন্ত্রণের আসল কৌশল। সাদী একই বাক্যে দেখেন তার অবাধ ক্ষমতা: ছড়িয়ে-ছিটিয়ে থাকা দল, যাদের নিয়ে সে খেয়ালখুশিমতো যা ইচ্ছা করত, আর জোর-জবরদস্তির যা মনে চাইত তা-ই চালাত। একটা জাতিকে আগে ভাগ করে ফেললে, পরে যে নিষ্ঠুরতাই আসুক, তা গিয়ে পড়ে এমন মানুষের উপর, যারা আগে থেকেই ভাঙা, আর বেঁচে থাকার লড়াইয়ে এতই ব্যস্ত যে একসঙ্গে রুখে দাঁড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The People Singled Out",
          "bn": "যে দলকে বেছে নিল"
        },
        "p": [
          {
            "en": "Oppressing a sector among them. Every commentator names the sector without hesitation: it is Bani Israil. The verb yastadif means to treat a people as weak, to grind them down and keep them low. At-Tabari reports, on Qatada's authority, that this weakening was in plain fact enslavement, that he enslaved a group of them. Al-Baghawi explains why the Qur'an calls the whole thing istidaf, a making-weak: because they had become unable to push the harm away from themselves. The one verb describes at once what was done to them and what it reduced them to.",
            "bn": "তাদের মধ্যকার একটি দলকে সে দুর্বল করে রাখত। দলটি কারা, তা সব তাফসীরকার নির্দ্বিধায় বলে দেন: বনী ইসরাইল। 'ইয়াসতাদইফ' ক্রিয়ার অর্থ কোনো জাতিকে দুর্বল ভাবা, তাদের পিষে ফেলা আর নিচু করে রাখা। কাতাদার সূত্রে তাবারী জানান, এই দুর্বল করে রাখা আসলে ছিল গোলাম বানানো: তাদের একটা দলকে সে দাস বানিয়ে রেখেছিল। কুরআন গোটা ব্যাপারটাকে কেন 'ইসতিদআফ' বা দুর্বল বানানো বলছে, বাগভী তার কারণ বলেন: নিজেদের উপর থেকে এই ক্ষতি ঠেকানোর ক্ষমতাই তাদের আর ছিল না। একটিমাত্র ক্রিয়াই বলে দেয়, তাদের সঙ্গে কী করা হলো, আর তাতে তারা কী হয়ে গেল।"
          },
          {
            "en": "As-Sa'di presses on the bitter irony. This sector, he writes, was Bani Israil, whom God had favoured over the worlds, whom Pharaoh ought to have honoured and held in esteem; but instead he treated them as weak, seeing that they had no strength to prevent what he intended for them, so he gave them no weight and no thought. Ibn Kathir agrees that at that time they were the best of the people of their age, and yet this stubborn tyrant king overpowered them, setting them to the most degrading work and driving them at hard labour night and day.",
            "bn": "সাদী তুলে ধরেন তেতো এক পরিহাস। তিনি লেখেন, এই দলটি ছিল বনী ইসরাইল, যাদের আল্লাহ জগতের সবার উপরে মর্যাদা দিয়েছিলেন, ফেরাউনের উচিত ছিল তাদের সম্মান করা আর মর্যাদায় রাখা, অথচ সে উল্টো তাদের দুর্বল গণ্য করল। সে দেখল, তার মতলব ঠেকানোর মতো কোনো শক্তি তাদের নেই, তাই তাদের কোনো দামই দিল না, তাদের অবস্থা নিয়ে ভাবলও না। ইবন কাসীর একমত, সে সময় তারাই ছিল যুগের সেরা মানুষ, তবু এই একগুঁয়ে জালিম বাদশাহ তাদের দাবিয়ে রাখল, সবচেয়ে হীন কাজে লাগাল আর দিনরাত কঠিন খাটুনিতে খাটাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sons Killed, Daughters Kept",
          "bn": "ছেলেদের হত্যা, মেয়েদের বন্দি"
        },
        "p": [
          {
            "en": "Now the verse turns specific and terrible: slaughtering their sons and keeping their women alive. The second half can sound almost like a mercy, as though the girls at least were spared. The tafsir forbids that reading outright. Ibn Kathir states the purpose plainly: he killed the sons and kept the women alive to humiliate them and to debase them, and out of fear that the boy foretold to end his reign might be born among them. The sparing was never compassion. It was the other face of the very same contempt that drove the knife.",
            "bn": "এবার আয়াতটা হয়ে ওঠে নির্দিষ্ট আর ভয়ংকর: তাদের ছেলেদের জবাই করা আর নারীদের বাঁচিয়ে রাখা। শেষ অংশটা শুনতে প্রায় দয়ার মতো লাগতে পারে, যেন অন্তত মেয়েদের তো রেহাই দেওয়া হলো। তাফসীর এই পাঠ সরাসরি নাকচ করে দেয়। ইবন কাসীর উদ্দেশ্যটা খোলাখুলি বলে দেন: সে ছেলেদের হত্যা করত আর নারীদের বাঁচিয়ে রাখত তাদের অপমান করতে, হেয় করতে। আর ভয় ছিল, পাছে তাদের ঘরে সেই ছেলেটা জন্মায়, যার হাতে তার রাজত্ব শেষ হবে বলে আগেই বলা হয়েছিল। এই বাঁচিয়ে রাখা কখনোই দয়া ছিল না। এ ছিল সেই একই ঘৃণার অন্য পিঠ, যে ঘৃণা ছুরি চালিয়েছিল।"
          },
          {
            "en": "Al-Muyassar removes all doubt by glossing the very word: yastahyi nisaahum, it says, means and he enslaved their women. To keep them alive was to keep them for servitude. Al-Baghawi folds the whole clause under the single heading of istidaf, the making-weak: killing the boys and holding the women was itself the crushing, because a people stripped of its sons and of its daughters' freedom can no longer stand upright. Nowhere in these commentators is the surviving woman a figure of rescue. She is a captive, and her survival is counted among the harms done to her people, not among the reliefs.",
            "bn": "মুয়াসসার শব্দটিরই অর্থ করে সব সন্দেহ মিটিয়ে দেয়: 'ইয়াসতাহয়ী নিসাআহুম' মানে সে তাদের নারীদের দাসী বানাত। বাঁচিয়ে রাখা মানে ছিল দাসত্বের জন্য রেখে দেওয়া। বাগভী গোটা বাক্যটাকে একটি শিরোনামেই আনেন: 'ইসতিদআফ' বা দুর্বল বানানো। ছেলেদের হত্যা আর নারীদের আটকে রাখা, এটাই ছিল পিষে ফেলা। কারণ যে জাতির ছেলেদের কেড়ে নেওয়া হয়, মেয়েদের স্বাধীনতা কেড়ে নেওয়া হয়, সে জাতি আর সোজা হয়ে দাঁড়াতে পারে না। এই তাফসীরকারদের কারও লেখায় বেঁচে যাওয়া নারীকে উদ্ধার পাওয়া কেউ হিসেবে দেখানো হয়নি। সে বন্দি। তার বেঁচে থাকা গোনা হয় তার জাতির উপর নেমে আসা ক্ষতির মধ্যে, রেহাইয়ের মধ্যে নয়।"
          },
          {
            "en": "Why the boys in particular? As-Sa'di gives the tyrant's fear: that they would multiply and overwhelm him in his land until the kingdom became theirs. At-Tabari, through as-Suddi, tells of a dream, a fire advancing from Jerusalem that burned the Egyptians and spared the Israelites, which his soothsayers read as a coming man who would undo Egypt, so he ordered the newborn boys killed. Al-Qurtubi records the same warning and then quotes az-Zajjaj's wonder at the folly of it: if the seer spoke true, killing could not avert the decree; and if he lied, the killing had no point at all.",
            "bn": "বিশেষ করে ছেলেদেরই কেন? সাদী জানান জালিমের ভয়টা: তারা সংখ্যায় বেড়ে তার দেশে তাকে ছাপিয়ে যাবে, আর রাজত্ব চলে যাবে তাদের হাতে। সুদ্দীর সূত্রে তাবারী এক স্বপ্নের কথা বলেন। বায়তুল মুকাদ্দাসের দিক থেকে এক আগুন এগিয়ে এল, মিসরীয়দের পুড়িয়ে দিল আর বনী ইসরাইলকে রেহাই দিল। তার গণকেরা এর ব্যাখ্যা দিল: এমন এক পুরুষ আসছে, যে মিসরকে ধ্বংস করবে। তাই সে নবজাতক ছেলেদের হত্যার হুকুম দিল। কুরতুবীও একই সতর্কবাণীর কথা লেখেন, তারপর এই বোকামি দেখে যাজ্জাজের বিস্ময় তুলে ধরেন: গণক যদি সত্য বলে থাকে, হত্যা করে তাকদির ঠেকানো যাবে না; আর যদি মিথ্যা বলে থাকে, তবে হত্যার কোনো মানেই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Among the Corrupters",
          "bn": "ফাসাদকারীদের দলে গণ্য"
        },
        "p": [
          {
            "en": "The verse ends by sentencing him in its own words: indeed, he was of the corrupters. At-Tabari unpacks the charge into its parts. Pharaoh corrupted the earth, he says, by killing those it was not his to kill, by enslaving those it was not his to enslave, by lording it over the people of the land, and by setting himself in arrogance above the worship of his Lord. The single word mufsid gathers the murder, the slavery, the tyranny, and the denial of God, and binds them into a name the verse itself pronounces over him.",
            "bn": "আয়াতটা শেষ হয় নিজের ভাষাতেই তাকে রায় শুনিয়ে, নিশ্চয়ই সে ছিল ফাসাদ সৃষ্টিকারীদের একজন। তাবারী এই অভিযোগকে ভেঙে তার অংশগুলো দেখান। তিনি বলেন, ফেরাউন জমিনে ফাসাদ ছড়াল, যাদের হত্যা করার অধিকার তার ছিল না তাদের হত্যা করে, যাদের গোলাম বানানোর অধিকার তার ছিল না তাদের গোলাম বানিয়ে, দেশের মানুষের উপর কর্তৃত্ব ফলিয়ে, আর অহংকারে রবের ইবাদতের ঊর্ধ্বে নিজেকে বসিয়ে। একটিমাত্র শব্দ 'মুফসিদ' জড়ো করে খুন, দাসত্ব, জুলুম আর আল্লাহকে অস্বীকার, আর সব বেঁধে ফেলে এমন এক নামে, যে নাম আয়াতটা নিজেই তার উপর উচ্চারণ করে।"
          },
          {
            "en": "As-Sa'di reads the corrupters as those who have no intent toward setting right the religion or setting right the world, and he counts the whole of Pharaoh's conduct among his corruption in the land. Al-Qurtubi is terse: he was of the corrupters in the earth, by his deeds, his sins, and his tyranny. Notice what the verdict does. It does not merely report the things Pharaoh did; it files the man himself under a category, and the category is God's own judgement passed upon him, long before the sea closes over his head at the end of the account.",
            "bn": "সাদীর ব্যাখ্যায় ফাসাদকারী তারা, যাদের দ্বীন ঠিক করার বা দুনিয়া ঠিক করার কোনো ইচ্ছাই নেই; আর ফেরাউনের গোটা আচরণকেই তিনি গোনেন জমিনে তার ফাসাদের মধ্যে। কুরতুবী সংক্ষেপে বলেন, সে ছিল জমিনে ফাসাদকারীদের একজন, তার কাজে, তার গুনাহে আর তার জুলুমে। খেয়াল করুন রায়টা কী করছে। ফেরাউন কী কী করেছে, শুধু তার খবর দিচ্ছে না; লোকটাকেই একটা শ্রেণিতে ফেলে দিচ্ছে। আর সেই শ্রেণি তার উপর আল্লাহর নিজের রায়, কাহিনির শেষে সমুদ্র তার মাথার উপর বন্ধ হয়ে আসার অনেক আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence Against the Living",
          "bn": "জীবিতদের বিরুদ্ধে কোনো অনুমতি নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse condemns a tyrant and the regime he built; it condemns arrogance, division, and the slaughter of the innocent. It does not condemn Egyptians, nor any nation, nor any people living now. The Copts of the story are not on trial in this ayah; a single ruler and his instruments of oppression are. The Qur'an is naming a kind of wrongdoing, not a race, a country, or a flag: the verse speaks only of what it names, and licenses nothing against any living person or community.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটা নিন্দা করে এক জালিমকে আর তার গড়া শাসনব্যবস্থাকে; নিন্দা করে অহংকার, বিভেদ আর নিরপরাধের হত্যাকে। মিসরীয়দের নিন্দা এতে নেই, কোনো জাতির নেই, আজ বেঁচে থাকা কোনো মানুষেরও নেই। কাহিনির কিবতীরা এই আয়াতে বিচারের কাঠগড়ায় নেই; কাঠগড়ায় আছে একজন শাসক আর তার জুলুমের যন্ত্রগুলো। কুরআন এখানে এক ধরনের অন্যায়ের নাম নিচ্ছে, কোনো বর্ণ, দেশ বা পতাকার নয়। আয়াতটা যা বর্ণনা করার তা-ই বর্ণনা করে, আর জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কাউকে কোনো অনুমতি দেয় না।"
          },
          {
            "en": "And it arms nobody. That Pharaoh has become the Qur'an's byword for tyranny does not license anybody to pin the name Pharaoh onto a living community, a neighbour, or an opponent, and then treat them as fair game. The verse hands its reader a mirror, not a brand to burn into someone else. Its first and nearest use is to examine the tyranny I might be running, or quietly excusing, before it is ever turned outward toward anyone at all. A reader who uses it only to accuse others has read past its warning.",
            "bn": "আর এ আয়াত কারও হাতে অস্ত্র তুলে দেয় না। ফেরাউন কুরআনে জুলুমের প্রতীক হয়ে গেছে বলেই কেউ 'ফেরাউন' নামটা কোনো জীবিত জনগোষ্ঠী, প্রতিবেশী বা প্রতিপক্ষের গায়ে সেঁটে দিয়ে তাদের উপর যা খুশি করার ছাড়পত্র পায় না। আয়াতটা পাঠকের হাতে আয়না তুলে দেয়, অন্যের গায়ে দাগ দেওয়ার লোহা নয়। এর প্রথম আর সবচেয়ে কাছের কাজ হলো নিজের দিকে তাকানো: কোন জুলুম আমি নিজেই চালাচ্ছি, বা চুপচাপ মেনে নিচ্ছি। অন্য কারও দিকে তা ঘোরানোর কথা আসে তার পরে। যে পাঠক একে শুধু অন্যকে দোষ দিতে কাজে লাগায়, সে আয়াতের সতর্কবাণীটাই এড়িয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plan Beneath His Power",
          "bn": "ক্ষমতার নিচে এক পরিকল্পনা"
        },
        "p": [
          {
            "en": "Read as that mirror, the verse is a diagnosis of oppression that does not age. The shape is always the same: a self that climbs above every limit, a people broken into manageable parts, a chosen group ground down, violence aimed at its weakest, and a cruelty that learns to call itself by a kinder name. Wherever that pattern appears, in an empire or in a single household, the Qur'an has already seen it and has already given it the name it deserves, so that the believer is never left without the words to call it what it is.",
            "bn": "সেই আয়না হিসেবে পড়লে আয়াতটা জুলুমকে চিনিয়ে দেওয়ার এমন এক বর্ণনা, যা কখনো পুরনো হয় না। ছকটা সব সময় একই: এক অহং, যে সব সীমা ছাড়িয়ে উপরে উঠে বসে; এক জাতি, যাকে সামলানোর সুবিধায় টুকরো টুকরো করা হয়; বেছে নেওয়া এক দল, যাকে পিষে ফেলা হয়; সহিংসতা, যা তাক করা হয় তাদের সবচেয়ে দুর্বলদের দিকে; আর এমন নিষ্ঠুরতা, যা নিজেকে নরম নামে ডাকতে শেখে। এই ছক যেখানেই দেখা দিক, কোনো সাম্রাজ্যে হোক বা একটা ঘরে, কুরআন তা আগেই দেখেছে, আর তার প্রাপ্য নামটাও আগেই দিয়ে রেখেছে। তাই জিনিসটাকে তার আসল নামে ডাকার ভাষা মুমিনের কাছে সব সময় থাকে।"
          },
          {
            "en": "But the portrait is not the last word, for the verse is only the opening of a reversal. Even as Pharaoh towers at the full height of his power, the account at once turns to those he has crushed and to a plan already set in motion over his head, a counter-current the Qur'an will unfold in 28:5 and 28:6. Ibn Kathir notes that for all his precautions the tyrant could not touch the decree of God, for when the term of God arrives it cannot be delayed. The man took his power for the ceiling. It was only the floor beneath a plan he could not see.",
            "bn": "কিন্তু এই ছবিই শেষ কথা নয়, কারণ আয়াতটা তো কেবল এক উল্টে যাওয়ার সূচনা। ফেরাউন যখন তার ক্ষমতার চূড়ায়, ঠিক তখনই কাহিনি মুখ ফেরায় তাদের দিকে, যাদের সে পিষে ফেলেছে। আর তার মাথার উপরে ততক্ষণে চালু হয়ে গেছে এক পরিকল্পনা। এই উল্টো স্রোত কুরআন খুলে দেখাবে ২৮:৫ ও ২৮:৬ আয়াতে। ইবন কাসীর বলেন, এত সাবধানতা সত্ত্বেও জালিম আল্লাহর ফয়সালা ছুঁতে পারল না, কারণ আল্লাহর নির্ধারিত সময় এসে গেলে তা আর পেছানো যায় না। লোকটা তার ক্ষমতাকে ভেবেছিল ছাদ। আসলে তা ছিল এমন এক পরিকল্পনার নিচের মেঝে, যা সে দেখতেই পায়নি।"
          },
          {
            "en": "The Prophet's own words sharpen the warning to every tyrant. Abu Musa (RA) reported that the Messenger of God ﷺ said, Indeed, God gives respite to the wrongdoer, but when He seizes him He does not let him escape. Then he recited: Such is the seizure of your Lord when He seizes the towns while they are doing wrong; indeed, His seizure is painful and severe (11:102). Al-Bukhari records it in his Sahih. Pharaoh's long and unhurried reign was never God overlooking him; it was the respite before the grip that, once it closes, never loosens again.",
            "bn": "প্রতিটি জালিমের জন্য সতর্কবাণীটা আরও ধারালো হয় নবী ﷺ-এর নিজের কথায়। আবূ মূসা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন, নিশ্চয়ই আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন তখন আর ছাড়েন না। এরপর তিনি তিলাওয়াত করলেন: আর এভাবেই তোমার রব পাকড়াও করেন যখন তিনি জনপদগুলোকে পাকড়াও করেন তাদের জুলুম অবস্থায়, নিশ্চয়ই তাঁর পাকড়াও বড় যন্ত্রণাদায়ক, বড় কঠিন (১১:১০২)। বুখারী এটি তাঁর সহীহ-তে বর্ণনা করেছেন। ফেরাউনের দীর্ঘ, নিশ্চিন্ত রাজত্বের মানে কখনোই এই ছিল না যে আল্লাহ তাকে দেখেও দেখছেন না। ওটা ছিল অবকাশ, পাকড়াওয়ের আগের সময়। আর সেই মুঠি একবার বন্ধ হলে আর কখনো আলগা হয় না।"
          }
        ]
      }
    ]
  },
  "28:6": {
    "sections": [
      {
        "h": {
          "en": "A Verse Joined to the Last",
          "bn": "আগের আয়াতের সঙ্গে গাঁথা"
        },
        "p": [
          {
            "en": "Wa-numakkina lahum fi l-ard: and to establish them in the land. Read alone, the verse seems to start mid-thought, and that is because it is not alone. In 28:4 the surah drew Pharaoh at the height of his power, splitting the land's people into factions and crushing one of them. In 28:5 the direction turned: We wanted to confer favour on those made weak in the land, and make them leaders and inheritors. This verse carries that wanting forward with two more things, one given to the weak and one shown to the strong.",
            "bn": "ওয়া নুমাক্কিনা লাহুম ফিল আরদ: আর তাদেরকে দেশে প্রতিষ্ঠিত করতে। আলাদা করে পড়লে মনে হয় আয়াতটি কথার মাঝখান থেকে শুরু হয়েছে। হওয়ারই কথা, কারণ এটি একা দাঁড়িয়ে নেই। ২৮:৪ আয়াতে সূরাটি ফেরাউনকে দেখিয়েছে তার ক্ষমতার চূড়ায়। দেশের মানুষকে সে দলে দলে ভাগ করেছে, আর তাদের একটি দলকে পিষে মারছে। ২৮:৫ আয়াতে এসে মোড় ঘুরল: দেশে যাদের দুর্বল করে রাখা হয়েছিল, আমি চাইলাম তাদের প্রতি অনুগ্রহ করতে, তাদের নেতা ও উত্তরাধিকারী বানাতে। এ আয়াত সেই চাওয়াকে সামনে এগিয়ে নেয়, যোগ করে আরও দুটি বিষয়। একটি দুর্বলদের দেওয়া হবে, অন্যটি দেখানো হবে ক্ষমতাধরদের।"
          },
          {
            "en": "The grammar ties the verses together. At-Tabari explains the reading with the letter nun, wa-nuriya, as joined to wa-numakkina lahum, the verb just before it. Al-Qurtubi makes the link explicit: wa-nuriya Fir'awna means 'and We want to show Pharaoh', read back under the 'We want' of 28:5. As-Sa'di, reaching the words establish them in the land, pauses to say that all these matters were bound to Allah's will and that His will ran with them. Then he goes on: likewise We want to show Pharaoh.",
            "bn": "ব্যাকরণই আয়াতগুলোকে এক সুতোয় বেঁধে রাখে। নূন অক্ষর দিয়ে যে পাঠ, ওয়া নুরিয়া, তাবারী তাকে জুড়ে দেন ঠিক আগের ক্রিয়া ওয়া নুমাক্কিনা লাহুম-এর সঙ্গে। কুরতুবী যোগসূত্রটা খোলাখুলি বলে দেন: ওয়া নুরিয়া ফিরআউনা মানে 'আর আমি ফেরাউনকে দেখাতে চাই'। অর্থাৎ ২৮:৫ আয়াতের 'আমি চাই' কথাটাই এখানেও কাজ করছে। সা'দী 'তাদেরকে দেশে প্রতিষ্ঠিত করতে' অংশে এসে একটু থামেন। তাঁর কথা, এ সব বিষয়ের সঙ্গেই আল্লাহর ইরাদা জুড়ে ছিল, আর তাঁর ইচ্ছা সে পথেই বয়ে গেছে। তারপর তিনি এগিয়ে যান: একইভাবে আমি ফেরাউনকে দেখাতে চাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Footing, Home and Power",
          "bn": "মাটি, ঘর আর ক্ষমতা"
        },
        "p": [
          {
            "en": "What does it mean to establish a people in the land? The commentators fetched for this verse give three glosses that shade into one another. At-Tabari reads numakkin as nuwatti', We smooth and prepare the ground for them, and names the land as Sham and Egypt. Al-Baghawi says We settle them in the land of Egypt and Sham and make it a place for them in which they stay. Al-Qurtubi says We make them able over the land and its people until they hold it, and he too names Sham and Egypt.",
            "bn": "কোনো জাতিকে দেশে প্রতিষ্ঠিত করার মানে কী? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তাতে তিনটি ব্যাখ্যা মেলে, আর সেগুলো একটা আরেকটার গায়ে মিশে যায়। তাবারী নুমাক্কিন-এর অর্থ করেন নুওয়াত্তি: আমি তাদের জন্য জমিন সমান ও তৈরি করে দেব। দেশটির নামও তিনি বলেন, শাম ও মিসর। বাগাভী বলেন, আমি তাদের মিসর ও শামের ভূমিতে বসত গড়ে দেব, তাকে বানাব তাদের থিতু হওয়ার জায়গা। কুরতুবীর ব্যাখ্যা, আমি তাদের দেশ ও দেশের মানুষের উপর ক্ষমতাবান করব, যতক্ষণ না দেশটা তাদের হাতে আসে। তিনিও শাম ও মিসরের নাম নেন।"
          },
          {
            "en": "Read together, the glosses move from footing to home to power: ground made level for people who had none, a place to stay rather than pass through, then capacity over the land and those in it. Did it come to pass? Ibn Kathir answers with two other verses rather than a story. Allah did that for them, he says, citing 7:137, where the people once counted weak are made to inherit the east and west of the land, and 26:59: thus, and We made the Children of Israel inherit them. Both verses are read in their own places.",
            "bn": "তিনটি ব্যাখ্যা পাশাপাশি রাখলে একটা ধাপ চোখে পড়ে। প্রথমে যাদের পায়ের নিচে মাটি ছিল না, তাদের জন্য মাটি সমান করা হয়। তারপর সে মাটি হয় থাকার জায়গা, শুধু পার হয়ে যাওয়ার পথ নয়। শেষে আসে দেশ আর দেশের মানুষের উপর ক্ষমতা। সত্যিই কি তা ঘটেছিল? ইবন কাসীর কোনো কাহিনি না শুনিয়ে উত্তর দেন অন্য দুটি আয়াত দিয়ে। আল্লাহ তাদের জন্য তা করেছেন, তিনি বলেন, আর উদ্ধৃত করেন ৭:১৩৭, যেখানে দুর্বল গণ্য হওয়া জাতিকে দেশের পূর্ব ও পশ্চিমের উত্তরাধিকারী বানানো হয়। আর ২৬:৫৯: এভাবেই, আর আমি বনী ইসরাইলকে সেগুলোর উত্তরাধিকারী করলাম। দুটি আয়াতের আলোচনা তাদের নিজ নিজ জায়গায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Harm They Guarded Against",
          "bn": "যে ক্ষতি ঠেকাতে চেয়েছিল"
        },
        "p": [
          {
            "en": "The verse ends on a word of watchfulness: ma kanu yahdharun, what they used to be wary of. Al-Baghawi defines the root precisely. Hadhar, he says, is guarding oneself against harm. It is fear acted on, caution turned into measures. And the commentators tie the measures to the fear. At-Tabari says Pharaoh, Haman and their soldiers had been told that their destruction would come at the hands of a man from the Children of Israel, so they lived in dread of them; that, he says, is why Pharaoh slaughtered their sons and kept their women alive.",
            "bn": "আয়াতটি শেষ হয় সতর্কতার এক শব্দে: মা কানূ ইয়াহযারূন, যা থেকে তারা সাবধান থাকত। বাগাভী শব্দমূলটির সংজ্ঞা দেন নিখুঁতভাবে। তাঁর ভাষায় হাযার মানে ক্ষতি থেকে নিজেকে বাঁচিয়ে চলা। শুধু মনের ভয় নয়, এ এমন ভয় যা কাজে নামে, সাবধানতা যা ব্যবস্থায় রূপ নেয়। তাফসীরকারেরা সে ব্যবস্থাকে সরাসরি ভয়ের সঙ্গে জুড়ে দেন। তাবারী বলেন, ফেরাউন, হামান ও তাদের সৈন্যদের জানানো হয়েছিল যে বনী ইসরাইলের এক পুরুষের হাতে তাদের ধ্বংস আসবে। তাই ওই জাতিকে নিয়ে তারা আতঙ্কে থাকত। তাবারীর মতে এ কারণেই ফেরাউন তাদের ছেলেদের জবাই করত আর মেয়েদের বাঁচিয়ে রাখত।"
          },
          {
            "en": "What exactly did they dread? The commentators name it in overlapping ways. At-Tabari: their own destruction and the ruin of their dwellings and homes. Al-Muyassar: their destruction, the loss of their kingdom and their expulsion from their homes, at the hands of a child born among the Children of Israel. As-Sa'di narrows it to being driven from their homes, and says this is why they worked to suppress the Israelites, break their strength and kill their sons, the sons being the very place from which that threat would come.",
            "bn": "ঠিক কিসের ভয় ছিল তাদের? তাফসীরকারেরা উত্তর দেন কাছাকাছি কিন্তু একটু আলাদা ভাষায়। তাবারীর মতে নিজেদের ধ্বংস, আর তাদের বাসস্থান ও ঘরবাড়ি উজাড় হয়ে যাওয়া। মুয়াসসারের মতে তাদের ধ্বংস, রাজত্ব হাতছাড়া হওয়া, আর ঘরবাড়ি থেকে বিতাড়িত হওয়া, বনী ইসরাইলের ঘরে জন্মানো এক শিশুর হাতে। সা'দী ভয়টাকে এক জায়গায় এনে দাঁড় করান: নিজেদের ঘরবাড়ি থেকে উৎখাত হওয়া। তিনি বলেন, এ জন্যই তারা বনী ইসরাইলকে দমিয়ে রাখতে, তাদের শক্তি ভেঙে দিতে আর তাদের ছেলেদের হত্যা করতে উঠেপড়ে লেগেছিল। কারণ বিপদটা আসার জায়গাই ছিল ওই ছেলেরা।"
          },
          {
            "en": "Then there is the small word minhum, from them. Al-Muyassar and as-Sa'di both gloss it as from this weakened group. The danger was not going to come from a rival empire or a foreign army. It would rise from the very people Pharaoh had pressed down, the people he had broken so that nothing could rise from them. His fear had pointed at the right people, and he had acted on it with everything he held. What his fear could not reach was the decree that stood behind them.",
            "bn": "এরপর ছোট্ট শব্দ মিনহুম, তাদের থেকে। মুয়াসসার ও সা'দী দুজনেই এর অর্থ করেন: এই দুর্বল করে রাখা দলটির থেকে। বিপদটা কোনো প্রতিদ্বন্দ্বী সাম্রাজ্য বা বিদেশি বাহিনী থেকে আসার কথা ছিল না। আসবে ঠিক সেই মানুষদের ভেতর থেকে, যাদের ফেরাউন পায়ের নিচে চেপে রেখেছিল। যাদের সে এমনভাবে ভেঙে দিয়েছিল, যেন তাদের ভেতর থেকে আর কিছু মাথা তুলতে না পারে। তার ভয় ঠিক মানুষদের দিকেই আঙুল তুলেছিল, আর সে ভয় মেটাতে নিজের সবটুকু শক্তি সে খাটিয়েছিল। কিন্তু তাদের পেছনে দাঁড়িয়ে থাকা আল্লাহর ফয়সালা পর্যন্ত সে ভয়ের হাত পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Qatada Was Told",
          "bn": "কাতাদা যা শুনেছিলেন"
        },
        "p": [
          {
            "en": "How had they come to be told? At-Tabari relays a report from Qatada, the Successor, by two chains, and al-Qurtubi relays it too. Its topic is a forecast made to Pharaoh about a boy to be born that year, and it links the killing of the sons in that year to the forecast. The words used for the forecaster are worth a note. In at-Tabari's first chain he is a hazi; the second chain glosses the man as a kahin, a soothsayer; al-Qurtubi says the hazi is the astrologer.",
            "bn": "এ খবর তাদের কাছে পৌঁছাল কীভাবে? তাবারী দুটি সনদে তাবেঈ কাতাদার একটি বর্ণনা আনেন, কুরতুবীও সেটি উল্লেখ করেন। বর্ণনার বিষয় হলো, সে বছর জন্মাবে এমন এক ছেলেকে নিয়ে ফেরাউনকে দেওয়া একটি ভবিষ্যদ্বাণী। সে বছর ছেলেদের হত্যা করার পেছনে ওই ভবিষ্যদ্বাণীকেই কারণ বলা হয়েছে। যে লোক কথাটা বলেছিল, তাকে বোঝাতে কোন শব্দ ব্যবহার হয়েছে, তা লক্ষ করার মতো। তাবারীর প্রথম সনদে সে হাযী। দ্বিতীয় সনদে তাকে ব্যাখ্যা করা হয়েছে কাহিন বলে, অর্থাৎ গণক। আর কুরতুবী বলেন, হাযী মানে জ্যোতিষী।"
          },
          {
            "en": "Qatada opens the first chain with 'it was mentioned to us', and the report goes no further back than him; it has no chain to the Prophet ﷺ. It is mentioned here only as what these two commentators relay, and nothing in this reading rests on it. The verse's own words already say that Pharaoh's side were wary, and at-Tabari, al-Qurtubi and al-Baghawi each say in their own voice that they had been told their ruin would come through a man of the Children of Israel. None of the commentators fetched here attaches a hadith of the Prophet ﷺ to this verse.",
            "bn": "প্রথম সনদে কাতাদা কথাটা শুরু করেন 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। বর্ণনাটা তাঁর চেয়ে পেছনে যায় না, নবী ﷺ পর্যন্ত এর কোনো সনদ নেই। তাই এখানে তা শুধু এই দুই তাফসীরকারের উদ্ধৃতি হিসেবে উল্লেখ করা হলো, এ আলোচনার কোনো কথা এর উপর দাঁড়িয়ে নেই। আয়াতের নিজের শব্দেই আছে যে ফেরাউনের পক্ষ সাবধান হয়ে ছিল। আর তাবারী, কুরতুবী ও বাগাভী তিনজনই নিজেদের ভাষায় বলেন, তাদের জানানো হয়েছিল যে বনী ইসরাইলের এক পুরুষের হাতে তাদের ধ্বংস আসবে। এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "We Show, or Pharaoh Sees",
          "bn": "আমি দেখাই, নাকি ফেরাউন দেখে"
        },
        "p": [
          {
            "en": "The second verb is recited in two ways, and the commentators fetched here record both. Wa-nuriya Fir'awna wa-Hamana wa-junudahuma, 'and We show Pharaoh, Haman and their soldiers', puts the showing with Allah. At-Tabari gives it as the reading of most reciters of the Hijaz and Basra and some of Kufa. Wa-yara Fir'awnu wa-Hamanu wa-junuduhuma, 'and Pharaoh, Haman and their soldiers see', makes them the ones who see. At-Tabari calls it the reading of the generality of Kufa's reciters; al-Qurtubi names al-A'mash, Yahya, Hamza, al-Kisa'i and Khalaf.",
            "bn": "আয়াতের দ্বিতীয় ক্রিয়াটি দুইভাবে পড়া হয়, আর এখানে দেখা তাফসীরগুলো দুটো পাঠই লিখে রেখেছে। প্রথম পাঠ ওয়া নুরিয়া ফিরআউনা ওয়া হামানা ওয়া জুনূদাহুমা: 'আর আমি ফেরাউন, হামান ও তাদের সৈন্যদের দেখাই'। এ পাঠে যিনি দেখান, তিনি আল্লাহ। তাবারী বলেন, হিজায ও বসরার অধিকাংশ কারী আর কুফার কয়েকজন এভাবে পড়েছেন। দ্বিতীয় পাঠ ওয়া ইয়ারা ফিরআউনু ওয়া হামানু ওয়া জুনূদুহুমা: 'আর ফেরাউন, হামান ও তাদের সৈন্যরা দেখে'। এ পাঠে দেখছে তারা নিজেরাই। তাবারীর ভাষায় এটি কুফার সাধারণ কারীদের পাঠ। কুরতুবী নাম ধরে বলেন: আ'মাশ, ইয়াহইয়া, হামযা, কিসাঈ ও খালাফ।"
          },
          {
            "en": "In the first reading, al-Qurtubi explains, the verb comes from ara, to make someone see, and the three names are its objects; it keeps the flow of the passage, in line with wa-nuridu and wa-numakkina. In the second the verb comes from ra'a, to see, and the three names become its subject. Al-Baghawi names three of its reciters: al-A'mash, Hamza and al-Kisa'i. Al-Qurtubi adds that al-Farra' allowed a further form, wa-yuriya, Allah makes Pharaoh see, which he reports as a grammarian's allowance, apart from the readings he lists.",
            "bn": "কুরতুবী বুঝিয়ে বলেন, প্রথম পাঠে ক্রিয়াটি এসেছে আরা থেকে, যার মানে কাউকে দেখানো। তখন দেখান আল্লাহ, আর নাম তিনটি হলো যাদের দেখানো হয়। এ পাঠ আয়াতের ধারার সঙ্গে মেলে, ঠিক ওয়া নুরীদু আর ওয়া নুমাক্কিনা-র মতো। দ্বিতীয় পাঠে ক্রিয়াটি এসেছে রাআ থেকে, মানে নিজে দেখা। তখন দেখার কাজটা করে ওই তিনজন নিজেরাই। বাগাভী এ পাঠের তিনজন কারীর নাম বলেন: আ'মাশ, হামযা ও কিসাঈ। কুরতুবী আরও জানান, ফাররা আরেকটি রূপ জায়েয বলেছেন: ওয়া ইউরিয়া, অর্থাৎ আল্লাহ ফেরাউনকে দেখান। তবে কুরতুবী এটিকে কারীদের পাঠের তালিকায় রাখেননি, একজন ব্যাকরণবিদের দেওয়া অনুমতি হিসেবেই উল্লেখ করেছেন।"
          },
          {
            "en": "Which is right? At-Tabari declines to choose. Both, he says, are known readings among the reciters of the cities, close in meaning, and learned reciters have read each, so whoever reads either is correct. His reason deserves a slow reading: it is known that Pharaoh would not see from Musa (AS) what he saw unless Allah showed it to him, and Allah would not show it to him without his seeing it. Al-Muyassar's plain paraphrase holds both at once: We make Pharaoh, Haman and their soldiers see. One reading names the Giver of the sight; the other, those made to look.",
            "bn": "তাহলে কোনটি ঠিক? তাবারী একটিকে বেছে নিতে রাজি নন। তাঁর মতে দুটোই বিভিন্ন শহরের কারীদের মধ্যে পরিচিত পাঠ, অর্থে একটি আরেকটির খুব কাছাকাছি, আর দুটো পাঠেই বিজ্ঞ কারীরা পড়েছেন। তাই যেটিই পড়া হোক, পাঠক ঠিক পড়েছেন। তাঁর যুক্তিটা ধীরে পড়ার মতো: এ কথা জানা যে আল্লাহ না দেখালে মূসা (আঃ)-এর দিক থেকে যা দেখার ছিল, ফেরাউন তা দেখত না। আর আল্লাহ তাকে তা দেখালে সে না দেখে পারত না। মুয়াসসারের সহজ ব্যাখ্যায় দুটো পাঠ যেন একসঙ্গে ধরা আছে: আমি এমন করব যে ফেরাউন, হামান ও তাদের সৈন্যরা দেখবে। এক পাঠে নাম আসে তাঁর, যিনি দেখান। অন্য পাঠে তাদের, যাদের চোখের সামনে তা ঘটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Soldiers, in the Dual",
          "bn": "হামান আর দুজনের বাহিনী"
        },
        "p": [
          {
            "en": "The verse names three who will be shown. Pharaoh comes first; then Haman, whom as-Sa'di identifies simply as his minister; then junudahuma, their soldiers. The pronoun on that last word is dual: the soldiers of the two of them, as though the army stood behind the pair together, the king and the man at his side. As-Sa'di describes these soldiers as the ones by which the two assaulted and roamed, rose high and transgressed. In his reading the army is the reach of their pride.",
            "bn": "যাদের দেখানো হবে, আয়াত তাদের তিনজনের নাম নেয়। প্রথমে ফেরাউন। তারপর হামান, সা'দী যাকে সোজাসুজি বলেন তার মন্ত্রী। তারপর জুনূদাহুমা, তাদের সৈন্যরা। এ শব্দের শেষে যে সর্বনাম, তা দ্বিবচন, মানে ওই দুজনের সৈন্য। যেন বাহিনীটা দাঁড়িয়ে আছে দুজনেরই পেছনে, রাজা আর তার পাশের লোকটির। সা'দী এ সৈন্যদের বর্ণনা দেন এভাবে: এদের দিয়েই ওই দুজন হামলা চালাত, দাপিয়ে বেড়াত, মাথা উঁচু করত আর সীমা ছাড়াত। তাঁর ব্যাখ্যায় এ বাহিনীই তাদের অহংকারকে দূর পর্যন্ত পৌঁছে দিত।"
          },
          {
            "en": "The same three names return in 28:8, where the verse calls them khati'in, sinners, once Pharaoh's household has picked up the child; that verdict is read in its own place. Here nothing has happened yet. The three stand at the height of their power, the child of 28:7 has not yet appeared in the telling, and the verse already lists them as the ones who will be made to see. The reader is handed the ending before the first scene, so that every step of fear in the story is read in its light.",
            "bn": "এই তিনটি নাম আবার আসে ২৮:৮ আয়াতে। ফেরাউনের পরিবার শিশুটিকে তুলে নেওয়ার পর সেখানে তাদের বলা হয় খাতিঈন, অপরাধী। সে রায়ের আলোচনা সেই আয়াতের জায়গাতেই আছে। এখানে তখনো কিছুই ঘটেনি। তিনজনই দাঁড়িয়ে আছে ক্ষমতার চূড়ায়। ২৮:৭ আয়াতের শিশুটি তখনো কাহিনিতে আসেনি। অথচ আয়াত আগেভাগেই তাদের নাম লিখে রেখেছে তাদের তালিকায়, যাদের দেখতে হবে। প্রথম দৃশ্যের আগেই পাঠকের হাতে শেষটা তুলে দেওয়া হয়, যাতে কাহিনির প্রতিটি ভয়ের ধাপ সেই আলোয় পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Causes No One Perceived",
          "bn": "যে কারণ কেউ টের পায়নি"
        },
        "p": [
          {
            "en": "As-Sa'di draws a rule from the passage. All of this, he says, Allah willed, and when He wills a thing He eases its causes and paves its roads. So it was here: He decreed and set running causes that neither His friends nor His enemies perceived, each one leading on to the end He meant. The first of them, as-Sa'di says, was that Allah brought into being His messenger Musa (AS), at whose hands and through whom He set the rescue of this people of Israel. The next verse, 28:7, begins that chain with a mother told to nurse her child.",
            "bn": "এ অংশ থেকে সা'দী একটা নিয়ম বের করে আনেন। তাঁর কথা, এর সবই আল্লাহ চেয়েছিলেন। আর তিনি যখন কিছু চান, তার উপায়গুলো সহজ করে দেন, পথগুলো খুলে দেন। এখানেও তাই হয়েছে। তিনি এমন সব উপায় ঠিক করে চালু করে দিলেন, যা তাঁর ওলিরাও টের পায়নি, শত্রুরাও না। আর প্রতিটি উপায় এগিয়ে নিয়েছে তাঁর উদ্দেশ্যের দিকে। সা'দী বলেন, এর প্রথমটি হলো আল্লাহ তাঁর রসূল মূসা (আঃ)-কে অস্তিত্বে আনলেন, যাঁর হাতে ও যাঁর মাধ্যমে তিনি এই ইসরাইলি জাতির উদ্ধার ঠিক করে রেখেছিলেন। পরের আয়াত ২৮:৭ সেই ধারার শুরু, যেখানে এক মাকে বলা হয় সন্তানকে দুধ পান করাতে।"
          },
          {
            "en": "Ibn Kathir states the same point about Pharaoh. Pharaoh wanted, by his own might and strength, to escape Musa (AS), and it availed him nothing against the decree of the Great King, whose decreed command is not opposed: His ruling went through, and His pen had run in pre-eternity that Pharaoh's ruin would come at Musa's hands. He closes: what Allah wills is, and what He does not will is not. The irony he draws in between, the child raised in the house that hunted him, belongs to 28:8 and the verses after it.",
            "bn": "ইবন কাসীর ফেরাউনের ব্যাপারে একই কথা বলেন। ফেরাউন নিজের জোর আর ক্ষমতা খাটিয়ে মূসা (আঃ)-এর হাত থেকে বাঁচতে চেয়েছিল। কিন্তু মহান বাদশাহর তাকদীরের সামনে তা কোনো কাজে আসেনি, যাঁর নির্ধারিত হুকুম কেউ উল্টাতে পারে না। তাঁর ফয়সালাই কার্যকর হলো। অনাদিকালেই তাঁর কলম লিখে দিয়েছিল যে ফেরাউনের ধ্বংস আসবে মূসার হাতে। শেষে ইবন কাসীর বলেন, আল্লাহ যা চান তা হয়, আর যা চান না তা হয় না। মাঝখানে তিনি যে বিস্ময়কর মোড়ের কথা বলেন, যাকে খোঁজা হচ্ছিল সেই শিশুই বড় হলো খোঁজকারীর ঘরে, তার আলোচনা ২৮:৮ ও তার পরের আয়াতগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah's Act in That History",
          "bn": "সেই ইতিহাসে আল্লাহর কাজ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names its actors: Pharaoh, Haman, their soldiers, and the Children of Israel, kept weak in Pharaoh's land. The land the commentators name belongs to that history. Nothing here describes a present-day state, people or political cause, and nothing in it supports any modern claim to land. That the weakened were made inheritors and established in the land is read here only as what Allah did in that history, told as His act, not as a programme for anyone to carry out.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। আয়াত তার চরিত্রদের নাম ধরেই বলে: ফেরাউন, হামান, তাদের সৈন্যরা, আর ফেরাউনের দেশে দুর্বল করে রাখা বনী ইসরাইল। তাফসীরকারেরা যে ভূমির নাম নেন, তা সেই ইতিহাসেরই অংশ। আজকের কোনো রাষ্ট্র, জাতি বা রাজনৈতিক আন্দোলনের কথা এখানে নেই। আজকের কোনো ভূমি-দাবির পক্ষেও এ আয়াত কোনো দলিল নয়। দুর্বলদের উত্তরাধিকারী বানানো আর দেশে প্রতিষ্ঠিত করার কথা এখানে পড়া হয় শুধু সেই ইতিহাসে আল্লাহর করা কাজ হিসেবে। এ তাঁর কাজের বর্ণনা, কারও হাতে তুলে দেওয়া কর্মসূচি নয়।"
          },
          {
            "en": "Nor does the verse let anyone cast a living group as Pharaoh's household. It describes what it describes, the fall of a named ruler, his named minister and their soldiers, and it licenses nothing against any living person or community, of any faith or nation. What it does carry to every reader is narrower and harder: a ruler can build a whole order around a fear and still meet the very thing he feared, and the people he pressed down were never outside Allah's sight or His will.",
            "bn": "কোনো জীবিত গোষ্ঠীকে ফেরাউনের দলের জায়গায় বসানোর সুযোগও আয়াতটি কাউকে দেয় না। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: নাম ধরে উল্লেখ করা এক শাসক, তার নাম ধরে উল্লেখ করা মন্ত্রী আর তাদের সৈন্যদের পতন। কোনো ধর্মের বা কোনো জাতির কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রত্যেক পাঠক এখান থেকে যা নিয়ে যান, তা আরও নির্দিষ্ট, আর মানা আরও কঠিন। একজন শাসক গোটা রাষ্ট্রকে একটা ভয়ের চারপাশে সাজিয়েও ঠিক সেই জিনিসেরই মুখোমুখি হতে পারে, যাকে সে ভয় করত। আর যাদের সে পায়ের নিচে চেপে রেখেছিল, তারা কখনো আল্লাহর দৃষ্টি ও ইচ্ছার বাইরে ছিল না।"
          },
          {
            "en": "So the verse speaks to its reader from two sides. To anyone who holds power, over a household, a workplace or a community, it puts a question: what fear am I guarding with harm to others, and does that caution keep me safe at all? To anyone pressed down, it gives something to hold: Allah's wanting came before any rescue was visible. In the telling, these words stand before a rescuer has even appeared; the next verse opens with a newborn and a mother told what to do.",
            "bn": "তাই আয়াতটি পাঠকের সঙ্গে দুই দিক থেকে কথা বলে। যার হাতে ক্ষমতা আছে, সংসারে, কর্মস্থলে বা সমাজে, তাকে সে প্রশ্ন করে: কোন ভয় আগলাতে আমি অন্যের ক্ষতি করছি? আর সে সাবধানতা কি আসলেই আমাকে নিরাপদ রাখে? যে মানুষ চাপা পড়ে আছে, তার হাতে আয়াত তুলে দেয় আঁকড়ে ধরার মতো একটা কথা: উদ্ধারের কোনো চিহ্ন দেখা দেওয়ার আগেই আল্লাহর চাওয়া এসে গিয়েছিল। কাহিনিতে এ কথাগুলো আসে কোনো উদ্ধারকারী দেখা দেওয়ারও আগে। পরের আয়াতই শুরু হয় এক নবজাতক আর তার মাকে দেওয়া নির্দেশ দিয়ে।"
          }
        ]
      }
    ]
  },
  "28:8": {
    "sections": [
      {
        "h": {
          "en": "Lifted From the Nile",
          "bn": "নীল থেকে তুলে নেওয়া"
        },
        "p": [
          {
            "en": "The sūrah has just told the mother to float her baby on the river and promised to return him. Now a single verb opens the next scene: fa-ltaqaṭahu, \"and they picked him up.\" At-Tabari and al-Qurtubi both pause on the root. Iltiqāṭ, they say, is to find a thing without seeking it and without intending it, what you come upon by chance. The Arabs would say \"I met so-and-so iltiqāṭan,\" meaning suddenly, unlooked-for. The child was not searched for. He arrived.",
            "bn": "সূরাটি এইমাত্র মাকে বলেছে শিশুকে নদীতে ভাসিয়ে দিতে, আর ফিরিয়ে দেওয়ার ওয়াদা করেছে। এবার পরের দৃশ্য খোলে একটিমাত্র ক্রিয়া দিয়ে: ফালতাকাতাহু, 'তারা তাকে তুলে নিল।' তাবারী ও কুরতুবী দুজনেই ধাতুটির উপর থামেন। ইলতিকাত মানে কোনো জিনিস খোঁজ ছাড়া, ইচ্ছা ছাড়া পেয়ে যাওয়া, যা হঠাৎ সামনে এসে পড়ে। আরবরা বলত 'ওমুককে ইলতিকাতান পেলাম,' অর্থাৎ হুট করে, না খুঁজেই। শিশুটিকে কেউ খোঁজেনি। সে নিজেই এসে পৌঁছাল।"
          },
          {
            "en": "Al-Muyassar sets the plain sequence in order: the mother placed him in a chest and cast it into the Nile, and Pharaoh's men came upon him and took him. The water did the carrying. No tracker, no informer, no midwife's report brought the boy to that bank. The same river the regime trusted to hide its cruelty became the road that delivered its own undoing to its own gate, and nobody at the gate suspected a thing.",
            "bn": "মুয়াসসার ঘটনাটা সাজিয়ে দেয় সরল ধারায়: মা তাকে এক সিন্দুকে রেখে নীল নদে ভাসিয়ে দিলেন, আর ফেরাউনের লোকেরা তাকে পেয়ে তুলে নিল। শিশুটিকে বয়ে আনল পানি। কোনো খোঁজারু, কোনো চর, কোনো ধাত্রীর খবর তাকে ওই পাড়ে আনেনি। নিজেদের নিষ্ঠুরতা লুকাতে শাসকেরা যে নদীর উপর ভরসা করত, সেই নদীই হয়ে উঠল পথ। সেই পথ বেয়ে তাদের পতন এসে পৌঁছাল তাদেরই দরজায়, আর দরজায় কেউ কিছু টেরও পেল না।"
          },
          {
            "en": "It matters that the verse keeps the finding accidental. Ibn Kathir, drawing the scene, has the chest drift past Pharaoh's house until servants lift it, not knowing what is inside and afraid to open it without their mistress. Everything about the discovery is small, domestic, unplanned. The grandeur is hidden under reeds and river water. A household reaches for a curiosity floating among the rushes, and reaches, without knowing it, for the hinge on which its own history will turn.",
            "bn": "আয়াতে শিশুটিকে পাওয়াটা যে নিছক হঠাৎ ঘটে যাওয়া, তার একটা অর্থ আছে। ইবন কাসীর দৃশ্যটি আঁকেন এভাবে: সিন্দুকটি ভাসতে ভাসতে ফেরাউনের বাড়ির পাশ দিয়ে যায়, আর দাসীরা সেটা তুলে নেয়। ভেতরে কী আছে তারা জানে না, মালকিনকে ছাড়া খুলতেও ভয় পায়। পাওয়ার পুরো ঘটনাটাই ছোট, ঘরোয়া, অপরিকল্পিত। মহিমাটা ঢাকা পড়ে আছে নলখাগড়া আর নদীর পানির নিচে। একটা পরিবার নলবনে ভেসে আসা এক কৌতূহলের দিকে হাত বাড়ায়, আর না জেনেই হাত বাড়ায় সেই মোড়ের দিকে, যেখানে তাদের নিজেদের ইতিহাস ঘুরে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Letter of Outcome",
          "bn": "পরিণতির লাম"
        },
        "p": [
          {
            "en": "Then comes the verse's hinge, the clause the grammarians built a whole category around: li-yakūna lahum ʿaduwwan wa-ḥazanan, \"so that he would become for them an enemy and a grief.\" Al-Qurtubi and al-Baghawi both name the particle. The lām here, they say, is lām al-ʿāqiba and lām al-ṣayrūra, the letter of outcome and of becoming. It does not report a purpose that someone held. It reports a result that someone reached.",
            "bn": "এরপর আসে আয়াতের মোড়, সেই বাক্যাংশ, যাকে ঘিরে ব্যাকরণবিদরা গোটা একটা শ্রেণি দাঁড় করিয়েছেন: লিইয়াকূনা লাহুম আদুওওয়ান ওয়া হাযানা, 'যাতে সে তাদের জন্য শত্রু ও দুঃখের কারণ হয়।' কুরতুবী ও বাগাভী দুজনেই অব্যয়টির নাম বলে দেন। তাঁরা বলেন, এখানকার লাম হলো লামুল আকিবা ও লামুস সাইরূরা, অর্থাৎ পরিণতি ও হয়ে ওঠার লাম। এই লাম কারও মনের উদ্দেশ্যের খবর দেয় না। খবর দেয় শেষমেশ ব্যাপারটা কোথায় গিয়ে ঠেকল, সেই ফলের।"
          },
          {
            "en": "The distinction is the whole point. Al-Baghawi states it flatly: they did not pick him up in order that he become their enemy and their grief; rather the outcome of their affair came round to that. Al-Qurtubi says the same and adds why the Qur'an speaks this way. He names the present state by its eventual end, so the verse labels the act of lifting not by the comfort they wanted from it, but by what it would finally yield.",
            "bn": "পার্থক্যটাই আসল কথা। বাগাভী সোজা বলেন: তারা তাকে এই উদ্দেশ্যে তুলে নেয়নি যে সে তাদের শত্রু ও দুঃখ হবে; বরং তাদের ব্যাপারটা শেষ পর্যন্ত গিয়ে দাঁড়াল এখানেই। কুরতুবীও একই কথা বলেন, আর জানান কুরআন কেন এভাবে বলে: বর্তমান অবস্থার নাম দেওয়া হয় তার শেষ পরিণতি দিয়ে। তাই শিশুটিকে তুলে নেওয়ার কাজটার নাম আয়াত দেয় তারা এতে যে সুখ খুঁজেছিল তা দিয়ে নয়, বরং শেষে এ থেকে যা দাঁড়াবে তা দিয়ে।"
          },
          {
            "en": "Al-Qurtubi presses the idea with a line of poetry: mothers nurse their children, yet it is for death that they nurse them; we build our houses, yet it is for time's ruin that we build. The nursing is joyful, the building is proud, and neither names its true end. So with Pharaoh's household. They reached for a delight to set before their eyes, and the verse, seeing further than they could, calls that delight an enemy and a sorrow.",
            "bn": "কুরতুবী কথাটা জোরালো করেন এক কবিতার পঙক্তি দিয়ে: মায়েরা সন্তানদের দুধ পান করায়, অথচ তারা দুধ পান করায় মৃত্যুর জন্যই; আমরা ঘর বানাই, অথচ বানাই কালের ধ্বংসের জন্যই। দুধ পান করানো আনন্দের, ঘর বানানো গর্বের, অথচ কোনোটাই তার আসল শেষটা মুখে আনে না। ফেরাউনের পরিবারের বেলাতেও তাই। তারা হাত বাড়াল চোখের সামনে রাখার মতো এক আনন্দের দিকে, আর আয়াত তাদের চেয়ে দূর পর্যন্ত দেখে সেই আনন্দকেই বলে শত্রু আর দুঃখ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lam Read Twice",
          "bn": "দুভাবে পড়া লাম"
        },
        "p": [
          {
            "en": "Ibn Kathir records a second layer under the same letter. He cites Muḥammad ibn Isḥāq and others: the lām here is the lām of outcome, not the lām of purpose, because the household intended nothing of the kind when they picked the child up. The apparent wording, Ibn Kathir grants, requires exactly that reading. Taken at its surface, the sentence describes a consequence that no one at the river aimed at or wanted.",
            "bn": "ইবন কাসীর একই অক্ষরের নিচে আরেকটি স্তর তুলে ধরেন। তিনি মুহাম্মাদ ইবন ইসহাক ও অন্যদের উদ্ধৃত করেন: এখানকার লাম পরিণতির লাম, উদ্দেশ্যের লাম নয়, কারণ শিশুটিকে তুলে নেওয়ার সময় পরিবারের মনে এমন কিছুই ছিল না। ইবন কাসীর মানেন, বাক্যের বাহ্যিক শব্দ ঠিক এই পাঠই দাবি করে। বাইরের অর্থে ধরলে বাক্যটি এমন এক পরিণামের কথা বলে, নদীর পাড়ে যা কেউ চায়নি, যা কারও উদ্দেশ্যও ছিল না।"
          },
          {
            "en": "But Ibn Kathir then turns the lām back toward purpose on a deeper view. Look to the meaning of the context, he says, and the letter can stand for causation after all, not the household's causation but God's. He appointed them to pick the child up precisely so that He would make him their enemy and their grief, the more completely to defeat the very wariness they believed they were exercising. Two readings sit on one letter: no human purpose at all, and a purpose set above every purpose of theirs.",
            "bn": "কিন্তু এরপর ইবন কাসীর আরও গভীরে তাকিয়ে লামটিকে আবার উদ্দেশ্যের দিকে ফেরান। তিনি বলেন, প্রসঙ্গের অর্থের দিকে তাকালে দেখা যায়, অক্ষরটি কারণও বোঝাতে পারে। তবে সে কারণ পরিবারের নয়, আল্লাহর। আল্লাহই তাদের দিয়ে শিশুটিকে তোলালেন, ঠিক এই জন্য যে তিনি তাকে তাদের শত্রু ও দুঃখ বানাবেন, আর এভাবে তাদের সেই সতর্কতাকেই আরও পুরোপুরি ব্যর্থ করে দেবেন, যা তারা খাটাচ্ছে বলে ভাবছিল। এক অক্ষরে তাই দুই পাঠ: এক পাঠে কোনো মানুষের উদ্দেশ্যই নেই, আরেক পাঠে আছে এমন এক উদ্দেশ্য, যা তাদের সব উদ্দেশ্যের ঊর্ধ্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hands Found Him",
          "bn": "কাদের হাতে উঠল"
        },
        "p": [
          {
            "en": "Who exactly are \"the family of Pharaoh\" who did the lifting? At-Tabari lays three answers side by side without choosing. One group, on the authority of as-Suddī, says it was the maidservants of Pharaoh's wife, who were washing at the river and carried the chest in to her. Another, from Muḥammad ibn Qays, says it was Pharaoh's daughter, who came down to the Nile and drew it out. A third, from Ibn Isḥāq, says it was Pharaoh's own retainers, sent to fetch the thing floating on the water.",
            "bn": "যে 'ফেরাউনের পরিবার' তাকে তুলে নিল, তারা ঠিক কারা? তাবারী তিনটি জবাব পাশাপাশি রাখেন, কোনোটিকে বেছে না নিয়ে। সুদ্দীর সূত্রে একটি দল বলে, তারা ছিল ফেরাউনের স্ত্রীর দাসীরা, যারা নদীতে কাপড় ধুচ্ছিল আর সিন্দুকটি তাঁর কাছে বয়ে নিয়ে গেল। মুহাম্মাদ ইবন কায়সের সূত্রে আরেক দল বলে, সে ছিল ফেরাউনের মেয়ে, যে নীল নদে নেমে সেটি তুলে আনে। ইবন ইসহাকের সূত্রে তৃতীয় দল বলে, তারা ছিল ফেরাউনের নিজের অনুচরেরা, যাদের পাঠানো হয়েছিল পানিতে ভাসমান জিনিসটি আনতে।"
          },
          {
            "en": "At-Tabari refuses to rank them. The soundest word on the matter, he says, is simply the word God used, āl Firʿawn, the household of Pharaoh, and he leaves the identity at that. It is a careful habit worth noticing. Where the reports differ and nothing in the text decides between them, the commentator holds to the Qur'an's own wording and declines to manufacture a certainty the verse itself withheld. The detail is left open because God left it open.",
            "bn": "তাবারী এদের কোনোটিকে অন্যটির উপর প্রাধান্য দিতে রাজি নন। তিনি বলেন, এ বিষয়ে সবচেয়ে সঠিক কথা হলো আল্লাহ যে শব্দ ব্যবহার করেছেন সেটাই: আলু ফেরাউন, অর্থাৎ ফেরাউনের পরিবার। পরিচয়ের প্রশ্ন তিনি সেখানেই থামিয়ে দেন। তাঁর এই সাবধানী অভ্যাসটা খেয়াল করার মতো। যেখানে বর্ণনাগুলো আলাদা আর আয়াতের ভেতরে কিছুই তাদের মীমাংসা করে না, সেখানে তাফসীরকার কুরআনের নিজের শব্দটাই আঁকড়ে ধরেন। আয়াত নিজেই যে নিশ্চয়তা দেয়নি, তা তিনি বানিয়ে নেন না। খুঁটিনাটিটা খোলা থাকে, কারণ আল্লাহ সেটা খোলা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Caution Against the Decree",
          "bn": "সতর্কতা বনাম তাকদীর"
        },
        "p": [
          {
            "en": "As-Saʿdī draws out the lesson the lām was pointing at. The end and upshot of this picking-up, he writes, was that the child became an enemy to them and a grief that would grieve them. And the reason he gives is one piercing principle: al-ḥadhar lā yanfaʿu min al-qadar, caution is of no avail against the decree. Every precaution Pharaoh took was aimed at a danger that God then walked calmly past every guard he had set.",
            "bn": "লাম যেদিকে ইশারা করছিল, আস-সা'দী সেই শিক্ষাটি টেনে বের করেন। তিনি লেখেন, এই তুলে নেওয়ার শেষ পরিণতি দাঁড়াল এই যে শিশুটি তাদের শত্রু হলো, আর হলো এমন দুঃখ, যা তাদের দুঃখে ডোবাবে। আর কারণ হিসেবে তিনি বলেন একটি মর্মভেদী নীতি: আল-হাযারু লা ইয়ানফাউ মিনাল কাদার, সতর্কতা তাকদীরের বিরুদ্ধে কোনো কাজে আসে না। ফেরাউন যত সাবধানতা নিয়েছিল, সবই ছিল একটা বিপদ ঠেকানোর জন্য। আর সেই বিপদকেই আল্লাহ তার বসানো প্রতিটি পাহারার পাশ দিয়ে শান্তভাবে পার করিয়ে আনলেন।"
          },
          {
            "en": "See the shape of it. The regime feared a deliverer would rise from the Children of Israel, so it killed their sons by the thousand. And the one child it feared above all others, as-Saʿdī says, God destined to be raised under their own hands, under their own watch, and in their own care. The sword that was drawn to prevent him became the very household that would feed and shelter him until he grew.",
            "bn": "ছকটা খেয়াল করুন। শাসকগোষ্ঠী ভয় পেত, বনী ইসরাইল থেকে এক উদ্ধারকর্তা উঠে আসবে, তাই তারা হাজারে হাজারে তাদের ছেলেদের হত্যা করত। আর যে একটি শিশুকে তারা সবার চেয়ে বেশি ভয় পেত, আস-সা'দী বলেন, আল্লাহ তাকেই তাকদীরে লিখলেন তাদেরই হাতের নিচে, তাদেরই চোখের সামনে, তাদেরই যত্নে বড় হতে। যে তরবারি তাকে ঠেকাতে বের করা হয়েছিল, সেটাই হয়ে উঠল সেই ঘর, যে ঘর তাকে খাওয়াবে আর আশ্রয় দেবে যত দিন না সে বড় হয়।"
          },
          {
            "en": "This is why Ibn Kathir recalls that ʿUmar ibn ʿAbd al-ʿAzīz once wrote to a group who denied God's decree, quoting this very verse against them. If Pharaoh could have chosen, the deniers argued, he would have made Moses a friend and a helper, never an enemy. But God had already said li-yakūna lahum ʿaduwwan wa-ḥazanan, to be for them an enemy and a grief. The outcome was fixed in words before the chest ever touched the water.",
            "bn": "এ কারণেই ইবন কাসীর মনে করিয়ে দেন, উমর ইবন আবদুল আযীয একবার এমন এক দলকে চিঠি লিখেছিলেন যারা আল্লাহর তাকদীর অস্বীকার করত, আর এই আয়াতটিই তাদের বিরুদ্ধে উদ্ধৃত করেছিলেন। অস্বীকারকারীরা যুক্তি দিত, ফেরাউন চাইলে তো মূসাকে বন্ধু ও সাহায্যকারী বানাতে পারত, শত্রু কখনো নয়। অথচ আল্লাহ আগেই বলে দিয়েছেন লিইয়াকূনা লাহুম আদুওওয়ান ওয়া হাযানা, যাতে সে তাদের জন্য শত্রু ও দুঃখ হয়। সিন্দুক পানি ছোঁয়ার আগেই পরিণতিটা কথায় স্থির হয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything by Measure",
          "bn": "সবকিছু পরিমাণমতো"
        },
        "p": [
          {
            "en": "None of the commentators attaches a saying of the Prophet ﷺ to this verse; what follows is a general narration on the decree, not a report tied to Moses' story. In Ṣaḥīḥ Muslim, Ṭāwūs relates that he met Companions who said, \"Everything is by measure,\" and heard ʿAbdullāh ibn ʿUmar report the Prophet ﷺ saying: \"Everything is by measure, even incapacity and capability.\" Muslim places the words in his Book of the Decree.",
            "bn": "তাফসীরকারদের কেউ এই আয়াতের সঙ্গে নবী ﷺ-এর কোনো বাণী জোড়েননি; নিচের বর্ণনাটি তাকদীর নিয়ে একটি সাধারণ হাদিস, মূসার কাহিনির সঙ্গে আটকানো কোনো বর্ণনা নয়। সহীহ মুসলিমে তাউস বর্ণনা করেন, তিনি এমন সাহাবীদের পেয়েছেন যাঁরা বলতেন, 'সবকিছু পরিমাণমতো,' আর তিনি আবদুল্লাহ ইবন উমর (রাঃ)-কে নবী ﷺ থেকে বর্ণনা করতে শুনেছেন: 'সবকিছু পরিমাণমতো, এমনকি অক্ষমতা ও সামর্থ্যও।' মুসলিম কথাগুলো তাঁর কিতাবুল কাদারে রেখেছেন।"
          },
          {
            "en": "The verse and the narration say one thing from two directions. Pharaoh's cleverness, his census of newborns and his killing of the boys one year while sparing them the next, and the household's chance act of lifting a chest, both ran inside a measure already set. The hadith does not cancel effort or planning. It cancels only the illusion that any precaution is the final word over an outcome God has already weighed. You take your care, and then you hand the result back to Him.",
            "bn": "আয়াত আর হাদিস একই কথা বলে দুই দিক থেকে। ফেরাউনের চতুরতা, অর্থাৎ নবজাতক গুনে রাখা আর এক বছর ছেলেদের হত্যা করে পরের বছর ছেড়ে দেওয়া, আর পরিবারের দৈবাৎ সিন্দুক তুলে নেওয়া, দুটোই চলেছে আগে থেকে স্থির করা এক পরিমাণের ভেতরে। হাদিস চেষ্টা বা পরিকল্পনা বাতিল করে না। বাতিল করে শুধু সেই ভ্রমটা, যেন কোনো সতর্কতাই আল্লাহর ওজন করা পরিণতির উপর শেষ কথা। আপনি আপনার সাবধানতা নিন, তারপর ফলটা তাঁর হাতেই ছেড়ে দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised in the Tyrant's House",
          "bn": "অত্যাচারীর ঘরে লালিত"
        },
        "p": [
          {
            "en": "As-Saʿdī asks the reader to sit with the irony and reflect on it. Folded inside this single act, he writes, are great benefits for the Children of Israel: much crushing harm turned aside, many abuses stopped before Moses was ever sent, because the boy would grow up to stand among the great ones of the kingdom. The deliverer was being raised inside the very power he would one day be sent to confront.",
            "bn": "আস-সা'দী পাঠককে বলেন এই পরিহাসের সামনে একটু থেমে ভাবতে। তিনি লেখেন, এই একটিমাত্র ঘটনার ভাঁজে বনী ইসরাইলের জন্য বড় বড় কল্যাণ লুকিয়ে ছিল: অনেক কঠিন নির্যাতন তাদের উপর থেকে সরে গেল, মূসাকে পাঠানোর অনেক আগেই অনেক জুলুম থেমে গেল, কারণ ছেলেটি বড় হয়ে রাজ্যের বড়দের একজন হয়ে উঠবে। যে ক্ষমতার মুখোমুখি একদিন তাঁকে পাঠানো হবে, উদ্ধারকর্তা বড় হচ্ছিলেন সেই ক্ষমতার ভেতরেই।"
          },
          {
            "en": "And it would come by degrees. As-Saʿdī notes that this is God's way with events: He lets matters move gradually, step after step, rather than arriving all at once. The rescue of a whole people did not drop from the sky in a single day; it began with a chest in the reeds and a household that could not help but take the child in. The first move of a great deliverance looked, from the outside, like almost nothing at all.",
            "bn": "আর তা আসবে ধাপে ধাপে। আস-সা'দী বলেন, ঘটনার বেলায় এটাই আল্লাহর রীতি: তিনি বিষয়গুলোকে ধীরে ধীরে, এক ধাপের পর আরেক ধাপে চলতে দেন, একবারে সব নয়। একটা গোটা জাতির মুক্তি একদিনে আকাশ থেকে পড়েনি; শুরু হয়েছিল নলখাগড়ার ভেতর এক সিন্দুক দিয়ে আর এমন এক পরিবার দিয়ে যারা শিশুটিকে তুলে না নিয়ে পারল না। এক বিরাট মুক্তির প্রথম পদক্ষেপটা বাইরে থেকে দেখতে ছিল প্রায় কিছুই না।"
          },
          {
            "en": "Ibn Kathir names the double edge plainly: God turned a heart within that house toward the child because He willed to honour some through him and to bring the tyrant to his doom by the very boy he had sheltered. What the sūrah unfolds after this, how the house responds, how the mother of 28:7 is answered, how the promise made to her is kept, the verse here leaves ahead of itself. For now it is enough that the enemy has been carried indoors, and the house does not yet know what it holds.",
            "bn": "ইবন কাসীর দুই ধারের কথাটা সোজা বলেন: আল্লাহ ওই ঘরের একটি অন্তরকে শিশুটির দিকে ঝুঁকিয়ে দিলেন, কারণ তিনি চেয়েছিলেন তার মাধ্যমে কাউকে সম্মানিত করতে, আর যে ছেলেকে অত্যাচারী আশ্রয় দিয়েছিল তার হাতেই অত্যাচারীকে ধ্বংসে নিতে। এরপর সূরা দেখাবে ঘরটি কীভাবে সাড়া দেয়, ২৮:৭ আয়াতের সেই মা কীভাবে জবাব পান, তাঁকে দেওয়া ওয়াদা কীভাবে পূরণ হয়। এই আয়াত সেসব সামনের জন্য রেখে দেয়। আপাতত এটুকুই যথেষ্ট যে শত্রুকে ঘরে তুলে আনা হয়েছে, আর ঘর এখনো জানে না, তার ভেতরে কী এসে ঢুকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Deliberate Sinners",
          "bn": "ইচ্ছাকৃত অপরাধী বলা হলো"
        },
        "p": [
          {
            "en": "The verse closes with a verdict: inna Firʿawna wa-Hāmāna wa-junūdahumā kānū khāṭiʾīn, Pharaoh, Hāmān and their soldiers were khāṭiʾīn, deliberate sinners. The commentators gloss the word in one direction. At-Tabari reads it as sinning against their Lord; al-Qurtubi as disobedient, idolaters, guilty of sin; al-Baghawi as disobedient and sinful; al-Muyassar as sinful idolaters. This is not the language of an honest mistake. It is the language of a knowing, chosen wrong, and the verse names the men by name: the ruler, his minister, and the army that carried out the orders.",
            "bn": "আয়াতটি শেষ হয় এক রায় দিয়ে: ইন্না ফিরআওনা ওয়া হামানা ওয়া জুনূদাহুমা কানূ খাতিঈন, ফেরাউন, হামান ও তাদের সৈন্যরা ছিল খাতিঈন, ইচ্ছাকৃত অপরাধী। তাফসীরকারেরা শব্দটির ব্যাখ্যা দেন একই দিকে। তাবারীর অর্থ: যারা তাদের রবের বিরুদ্ধে গুনাহ করেছে; কুরতুবী বলেন নাফরমান, মুশরিক, গুনাহগার; বাগাভী বলেন নাফরমান ও পাপী; মুয়াসসার বলেন পাপী মুশরিক। এ কোনো সরল ভুলের ভাষা নয়। এ জেনেবুঝে বেছে নেওয়া অন্যায়ের ভাষা। আর আয়াত লোকগুলোকে নাম ধরে ডাকে: শাসক, তার মন্ত্রী, আর যে বাহিনী হুকুম তামিল করেছিল।"
          },
          {
            "en": "One thing must be said as plainly as the verse says its verdict. This āyah speaks only of what it names: a specific regime, its named ruler, its named minister, and its soldiers, condemned by God for the slaughter and the oppression already set out earlier in this very sūrah. It licenses nothing against any living person or community, no people and no faith reasoned at from Pharaoh's crimes. The verse convicts only the guilty it names. The reader's business with it is the warning it carries, and the trust it teaches: that no throne, however high it is raised, outruns the decree.",
            "bn": "একটা কথা আয়াতের রায়ের মতোই সোজা করে বলা দরকার। এই আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: একটি নির্দিষ্ট শাসকগোষ্ঠী, তার নাম-ধরা শাসক, নাম-ধরা মন্ত্রী আর তাদের সৈন্যরা। এই সূরাতেই আগে যে হত্যা আর জুলুমের কথা এসেছে, তার জন্য আল্লাহ তাদের দোষী সাব্যস্ত করেছেন। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না; ফেরাউনের অপরাধ থেকে যুক্তি টেনে কোনো জাতি বা কোনো ধর্মের বিরুদ্ধেও নয়। আয়াত শুধু তাদেরই দোষী করে, যাদের নাম সে নেয়। পাঠকের কাজ হলো এর সতর্কবাণী গ্রহণ করা, আর এর শেখানো ভরসাটা ধরে রাখা: যত উঁচুতেই তোলা হোক, কোনো সিংহাসন তাকদীরকে ছাড়িয়ে যেতে পারে না।"
          }
        ]
      }
    ]
  },
  "28:9": {
    "sections": [
      {
        "h": {
          "en": "A Voice Against the Knife",
          "bn": "ছুরির বিরুদ্ধে একটি কণ্ঠ"
        },
        "p": [
          {
            "en": "The previous verse left the infant inside Pharaoh's house, lifted from the water by his household. This verse gives the first words spoken over him there. Ibn Kathir sets the scene: when Pharaoh saw the child he meant to kill him, fearing he was one of the Children of Israel, and his wife Asiya bint Muzahim began to argue for the boy, to shield him, and to make him dear to Pharaoh. Al-Qurtubi opens with a report that when Asiya had the chest opened and found a small boy inside, she pitied him and loved him.",
            "bn": "আগের আয়াতে শিশুটি ফিরআউনের ঘরে পৌঁছে গেছে, তার লোকজন তাকে পানি থেকে তুলে এনেছে। এ আয়াতে শোনা যায় সেখানে শিশুটিকে ঘিরে বলা প্রথম কথা। ইবন কাসীর দৃশ্যটা এভাবে সাজান: শিশুটিকে দেখে ফিরআউন তাকে মেরে ফেলতে চাইল, কারণ তার ভয় ছিল এ বনী ইসরাঈলেরই ছেলে। তখন তার স্ত্রী আসিয়া বিনতে মুযাহিম শিশুটির পক্ষে যুক্তি দিতে লাগলেন, তাকে আগলে দাঁড়ালেন, আর ফিরআউনের মনে তার জন্য মায়া জাগাতে চাইলেন। কুরতুবী শুরু করেন একটি বর্ণনা দিয়ে: আসিয়া সিন্দুকটি খুলিয়ে ভেতরে ছোট্ট এক শিশু দেখলেন, তাঁর দয়া হলো, মনে ভালোবাসা জাগল।"
          },
          {
            "en": "Several commentators say that something reached her heart before she spoke. As-Sa'di says Allah made Pharaoh's wife tender towards the child, and he calls her the virtuous, noble, believing Asiya. Al-Muyassar says that when she saw him, Allah cast love of him into her heart. At-Tabari carries Qatada's short line on the same moment: her mercy was cast upon him when she saw him. Ibn Kathir's English abridgement cites 20:39 for these verses: and I endued you with love from Me. The plea that follows is a heart's first movement, put into words.",
            "bn": "কথা বলার আগেই তাঁর মনে কিছু একটা পৌঁছেছিল, কয়েকজন তাফসীরকার তা বলেন। সা'দী বলেন, আল্লাহ ফিরআউনের স্ত্রীর মন শিশুটির প্রতি কোমল করে দিলেন। তিনি আসিয়াকে বলেন গুণবতী, মর্যাদাবান, মুমিন নারী। মুয়াসসারের ভাষায়, শিশুটিকে দেখামাত্র আল্লাহ তাঁর অন্তরে তার ভালোবাসা ঢেলে দিলেন। তাবারী একই মুহূর্ত নিয়ে কাতাদার ছোট্ট একটি কথা এনেছেন: তাকে দেখামাত্র তার উপর আসিয়ার মমতা ঢেলে দেওয়া হলো। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াতগুলোর আলোচনায় ২০:৩৯ উল্লেখ করে: আর আমি তোমার উপর আমার পক্ষ থেকে ভালোবাসা ঢেলে দিয়েছিলাম। এরপর যে আরজি আসে, তা আসলে অন্তরের প্রথম সাড়া, যা মুখের কথায় রূপ পেয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Parsing a Comfort of the Eye",
          "bn": "চোখ জুড়ানো কথার ব্যাকরণ"
        },
        "p": [
          {
            "en": "Qurratu 'aynin li wa-lak: a comfort of the eye for me and for you. As-Sa'di unpacks the phrase as her request, keep him for us, so that our eyes may be cooled by him. Al-Muyassar renders it, this child will be a source of joy for me and for you. The grammarians then ask why qurratu stands in the nominative. At-Tabari answers that an unspoken subject carries it, this or he: this is a comfort of the eye. Al-Qurtubi gives the same analysis from al-Kisa'i, a predicate whose subject is left implied.",
            "bn": "কুররাতু আইনিল লী ওয়া লাক: আমার আর তোমার চোখের শীতলতা। সা'দী কথাটাকে আসিয়ার আবদার হিসেবে খুলে বলেন: তাকে আমাদের জন্য রেখে দাও, যাতে তাকে দেখে আমাদের চোখ জুড়ায়। মুয়াসসারের ভাষায়, এ শিশু হবে আমার আর তোমার আনন্দের উৎস। এরপর ব্যাকরণবিদদের প্রশ্ন: কুররাতু শব্দে পেশ কেন? তাবারীর জবাব, এর আগে একটি শব্দ উহ্য আছে, 'এ' কিংবা 'সে'। পুরো কথাটা তাই দাঁড়ায়: এ আমার আর তোমার চোখের শীতলতা। কুরতুবী কিসাঈ থেকে একই বিশ্লেষণ আনেন: শব্দটি বিধেয়, আর যার সম্পর্কে বলা হচ্ছে সেই অংশটি উহ্য।"
          },
          {
            "en": "An-Nahhas, quoted by al-Qurtubi, records a second analysis from Abu Ishaq and calls it far-fetched: qurratu is itself the subject, and its predicate is la taqtuluhu, do not kill him. It is far, an-Nahhas explains, because the meaning would then be that the child was already known as a comfort of the eye. What makes it possible at all is to take the sense as a condition: if he is a comfort of the eye for me and for you, then do not kill him.",
            "bn": "কুরতুবী নাহহাসের উদ্ধৃতিতে আবু ইসহাকের আরেকটি বিশ্লেষণ আনেন, আর নাহহাস নিজেই সেটাকে দূরবর্তী বলেন। এ মতে কুররাতু শব্দটিই বাক্যের শুরু, আর তার বিধেয় হলো লা তাকতুলূহু, তাকে মেরো না। নাহহাস কারণ দেখান: তাহলে অর্থ দাঁড়ায়, শিশুটি যেন আগে থেকেই চোখের শীতলতা বলে পরিচিত। তবু একভাবে এটা চলতে পারে, যদি কথাটাকে শর্ত হিসেবে ধরা হয়: সে যদি আমার আর তোমার চোখের শীতলতা হয়, তবে তাকে মেরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Her First Sentence Stops",
          "bn": "আসিয়ার প্রথম বাক্যের সীমা"
        },
        "p": [
          {
            "en": "A third view, which al-Qurtubi gives without a name, holds that her first sentence is complete at wa-lak, and for you, and that do not kill him begins a new one. An-Nahhas supports it with the reading reported from 'Abd Allah ibn Mas'ud, in which her words run: do not kill him, a comfort of the eye for me and for you. That wording is a non-canonical reading, transmitted as commentary. It is not recited as the Qur'an, and it is cited here only to show where her sentence ends.",
            "bn": "তৃতীয় একটি মত কুরতুবী আনেন কারও নাম ছাড়াই। এ মতে আসিয়ার প্রথম বাক্য শেষ হয়েছে ওয়া লাক, অর্থাৎ 'আর তোমার' কথায় গিয়ে। 'তাকে মেরো না' থেকে শুরু নতুন বাক্য। নাহহাস এর পক্ষে দলিল দেন আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণিত একটি পাঠ দিয়ে, যেখানে কথার ক্রম এমন: তাকে মেরো না, সে আমার আর তোমার চোখের শীতলতা। এ পাঠ প্রচলিত কিরাআতের বাইরের, তাফসীর হিসেবে বর্ণিত। কুরআন হিসেবে তা তিলাওয়াত করা হয় না। এখানে তা আনা হলো কেবল এটুকু দেখাতে যে আসিয়ার বাক্য কোথায় থেমেছে।"
          },
          {
            "en": "Al-Farra' reports a different split. He heard Muhammad ibn Marwan, known as as-Suddi, relate from al-Kalbi, from Abu Salih, from Ibn 'Abbas, that she said only qurratu 'aynin li wa-laka la, a comfort of the eye for me and for you, no, and then, separately, taqtuluhu. Al-Farra' himself judges this a grammatical error, lahn. Ibn al-Anbari gives the reason: if la closed the earlier phrase, the verb left standing would have to be taqtulunahu, with the nun that marks it as indicative.",
            "bn": "ফাররা ভিন্ন রকম এক বিভাজনের বর্ণনা দেন। তিনি শুনেছেন সুদ্দী নামে পরিচিত মুহাম্মাদ ইবন মারওয়ানকে, যিনি কালবী থেকে, তিনি আবু সালিহ থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে আসিয়া শুধু বলেছিলেন: কুররাতু আইনিল লী ওয়া লাকা লা, আমার আর তোমার চোখের শীতলতা, না। তারপর আলাদা করে বলেছিলেন তাকতুলূহু। ফাররা নিজেই এটাকে ভাষার ভুল, লাহন, বলে রায় দেন। ইবনুল আনবারী কারণ ব্যাখ্যা করেন: 'লা' যদি আগের কথার শেষে বসত, তাহলে বাকি ক্রিয়াটিকে হতে হতো তাকতুলূনাহু, শেষে সেই নূন নিয়ে যা সাধারণ বর্তমান-ভবিষ্যৎ রূপের চিহ্ন।"
          },
          {
            "en": "One more detail of form. She says la taqtuluhu, do not kill him, in the plural, not la taqtulhu in the singular, though it is Pharaoh she is speaking to. Al-Qurtubi explains that she addressed him as tyrants are addressed, and as they speak of themselves. The plural is the speech of a court. A woman pleading for a foundling before a king speaks to him in the form his throne expects, and inside that form she asks for one thing only: that the child be allowed to live.",
            "bn": "রূপের আরেকটি খুঁটিনাটি। আসিয়া বলেছেন লা তাকতুলূহু, বহুবচনে, একবচনের লা তাকতুলহু নয়, অথচ তিনি কথা বলছেন ফিরআউনের সঙ্গে। কুরতুবী ব্যাখ্যা দেন: জালিম শাসকদের যেভাবে সম্বোধন করা হয়, তিনি ফিরআউনকে সেভাবেই সম্বোধন করেছেন। তারা নিজেদের কথাও বলে এভাবে বহুবচনে। বহুবচনটা তাই রাজদরবারের ভাষা। কুড়িয়ে পাওয়া এক শিশুর জন্য রাজার সামনে আরজি জানাতে গিয়ে এক নারী কথা বলেন সেই ভঙ্গিতেই, যা রাজার সিংহাসন আশা করে। আর সেই ভঙ্গির ভেতরে তিনি চান কেবল একটি জিনিস: শিশুটি যেন বেঁচে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes for Her, No for Him",
          "bn": "তাঁর জন্য হ্যাঁ, নিজের জন্য না"
        },
        "p": [
          {
            "en": "The verse records her words and stops; it does not quote his answer. The commentators supply one. In Ibn Kathir, Pharaoh replies: as for you, yes; as for me, no. And so it was, Ibn Kathir adds: Allah guided her through the child and destroyed Pharaoh at his hands. At-Tabari introduces the same reply with dhukira, it is mentioned, and gives it through Muhammad ibn Qays and through as-Suddi. Al-Baghawi's account has Pharaoh spare the boy and tell his wife: perhaps he will benefit you; as for me, I want no benefit from him.",
            "bn": "আয়াতটি আসিয়ার কথা তুলে ধরে থেমে যায়, ফিরআউনের জবাব উদ্ধৃত করে না। জবাবটা জানান তাফসীরকারেরা। ইবন কাসীরের বর্ণনায় ফিরআউন বলল: তোমার জন্য, হ্যাঁ; আমার জন্য, না। ইবন কাসীর যোগ করেন, হয়েছেও ঠিক তাই। আল্লাহ শিশুটির মাধ্যমে আসিয়াকে হিদায়াত দিলেন, আর তারই হাতে ফিরআউনকে ধ্বংস করলেন। তাবারী একই জবাব আনেন 'উল্লেখ আছে' বলে, মুহাম্মাদ ইবন কায়স ও সুদ্দীর সূত্রে। বাগাভীর বর্ণনায় ফিরআউন শিশুটিকে বাঁচিয়ে রাখল আর স্ত্রীকে বলল: হয়তো সে তোমার উপকারে আসবে; আমি তার কাছ থেকে কোনো উপকার চাই না।"
          },
          {
            "en": "Several reports gather around this reply and what turned on it. At-Tabari carries two that raise a saying to the Prophet ﷺ: one from Muhammad ibn Qays, with no Companion named between him and the Prophet ﷺ, and one through Sa'id ibn Jubayr from Ibn 'Abbas. Al-Qurtubi gives a version with no chain at all. Ibn 'Abbas is also reported on the same point in his own words, through as-Suddi in at-Tabari and through Wahb in al-Baghawi. None is graded by a collector in what was fetched; they are mentioned, not quoted, and no tafsir here attaches a sound hadith to this verse.",
            "bn": "এ জবাবকে ঘিরে আরও কয়েকটি বর্ণনা আছে, ফিরআউনের উত্তর আর তার উপর কী নির্ভর করছিল সে বিষয়ে। তাবারী এমন দুটি বর্ণনা আনেন, যেখানে একটি কথা নবী ﷺ-এর দিকে সম্পৃক্ত করা হয়েছে। একটি মুহাম্মাদ ইবন কায়স থেকে, যেখানে তাঁর আর নবী ﷺ-এর মাঝে কোনো সাহাবীর নাম নেই। অন্যটি সাঈদ ইবন জুবায়রের সূত্রে ইবন আব্বাস (রাঃ) থেকে। কুরতুবী একটি রূপ আনেন কোনো সনদ ছাড়াই। একই বিষয়ে ইবন আব্বাস (রাঃ)-এর নিজের কথাও বর্ণিত আছে, তাবারীতে সুদ্দীর সূত্রে আর বাগাভীতে ওয়াহবের সূত্রে। যা সংগ্রহ করা হয়েছে তাতে কোনো সংকলক এগুলোর মান নির্ণয় করেননি। তাই এখানে এগুলোর কেবল উল্লেখ, উদ্ধৃতি নয়। এ আয়াতের সঙ্গে কোনো সহীহ হাদীস এখানকার কোনো তাফসীর জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Day She Spoke",
          "bn": "কোন দিন তিনি বলেছিলেন"
        },
        "p": [
          {
            "en": "When did she say it? At-Tabari reports that she spoke when Pharaoh was set on killing the child, and that the commentators differ over which day that was. Some said it was the day he was brought in, picked from the water. Al-Qurtubi gives this view to a group: when she told Pharaoh of the find, he took the child at once for an Israelite, set adrift to escape the slaughter, and called for the slaughterers; then she said what the verse records. Al-Baghawi's account from Wahb is also set on the day the chest was opened before Pharaoh.",
            "bn": "কথাটা তিনি বলেছিলেন কবে? তাবারী জানান, ফিরআউন যখন শিশুটিকে মারতে উদ্যত, তখনই আসিয়া এ কথা বলেন। তবে সেটা কোন দিন, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কেউ বলেছেন, যেদিন তাকে পানি থেকে তুলে আনা হলো সেদিনই। কুরতুবী এ মত একদল আলিমের বলে উল্লেখ করেন। তাঁদের বর্ণনায়, আসিয়া ফিরআউনকে খবরটা জানাতেই সে বুঝে নিল শিশুটি বনী ইসরাঈলের, জবাই থেকে বাঁচাতে তাকে ভাসিয়ে দেওয়া হয়েছে। সে জবাইকারীদের ডেকে পাঠাল, আর তখন আসিয়া আয়াতে বর্ণিত কথাটি বললেন। বাগাভী ওয়াহব থেকে যে বর্ণনা আনেন, তার ঘটনাও সেদিনের, যেদিন ফিরআউনের সামনে সিন্দুকটি খোলা হয়।"
          },
          {
            "en": "Others tie it to a later scene. As-Suddi, in at-Tabari and in al-Qurtubi, links it to the day the small child seized Pharaoh's beard and Pharaoh called for the slaughterers; in al-Qurtubi's wording she had raised him until he could walk, and at-Tabari's summary of this view adds, or struck him with a stick. In at-Tabari's version Asiya pleaded that he was only a child who did not understand what he did. The article on 20:40 has already weighed the beard and the tests told after it as Israelite lore, so that thread is not retold here.",
            "bn": "অন্যরা কথাটিকে পরের এক দৃশ্যের সঙ্গে জোড়েন। তাবারী ও কুরতুবীতে সুদ্দী একে সেই দিনের সঙ্গে মেলান, যেদিন ছোট্ট শিশুটি ফিরআউনের দাড়ি টেনে ধরে আর ফিরআউন জবাইকারীদের ডেকে পাঠায়। কুরতুবীর ভাষায়, আসিয়া ততদিনে তাকে লালন করে বড় করেছেন, সে হাঁটতে শিখেছে। তাবারী এ মতের সারকথায় আরও বলেন, কিংবা লাঠি দিয়ে আঘাত করেছিল। তাবারীর বর্ণনায় আসিয়া তখন আরজি জানান: সে তো নিছক শিশু, কী করছে তা বোঝে না। দাড়ির ঘটনা আর তার পরের পরীক্ষার কাহিনিকে ২০:৪০ আয়াতের আলোচনা আগেই ইসরাঈলী বর্ণনা হিসেবে যাচাই করেছে। তাই সে সুতো এখানে আবার খোলা হলো না।"
          },
          {
            "en": "Al-Baghawi's account from Wahb also says things about Asiya herself: that she was an Israelite woman Pharaoh had married, of the best of women and of the daughters of the prophets, a mother to the poor; and that she argued the child was older than a year. Another report, in al-Baghawi and under 'it is said' in al-Qurtubi, has her tell Pharaoh the child came from another land. These remain reports, attributed to those who carry them; nothing in this article rests on them.",
            "bn": "বাগাভী ওয়াহব থেকে আসিয়া সম্পর্কেও কিছু কথা আনেন। তাঁর বর্ণনায় আসিয়া ছিলেন বনী ইসরাঈলের এক নারী, যাঁকে ফিরআউন বিয়ে করেছিল। তিনি ছিলেন শ্রেষ্ঠ নারীদের একজন, নবীদের বংশের কন্যা, গরিবদের মায়ের মতো। আর তিনি নাকি যুক্তি দিয়েছিলেন, শিশুটির বয়স এক বছরের বেশি। আরেকটি বর্ণনা বাগাভীতে আছে, আর কুরতুবীতে আছে 'বলা হয়' কথাটির সঙ্গে: আসিয়া ফিরআউনকে বলেছিলেন, শিশুটি এসেছে অন্য দেশ থেকে। এগুলো বর্ণনাই থাকে, যাঁরা বহন করেছেন তাঁদের নামে। এ আলোচনার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Servant or Son",
          "bn": "খাদেম, নাকি ছেলে"
        },
        "p": [
          {
            "en": "'Asa an yanfa'ana aw nattakhidhahu waladan: perhaps he will benefit us, or we will take him as a son. As-Sa'di reads two possibilities in her words. Either the child will stand among the servants who work for the household's good, or they will raise him above that, make him their son, and honour and esteem him. Ibn Kathir explains the second hope: she wanted to adopt him because she had no child by Pharaoh. Al-Qurtubi says she bore no children, and that she asked Pharaoh for the boy and he gave him to her.",
            "bn": "আসা আঁই ইয়ানফাআনা আও নাত্তাখিযাহু ওয়ালাদা: হয়তো সে আমাদের উপকারে আসবে, অথবা আমরা তাকে ছেলে করে নেব। সা'দী আসিয়ার কথায় দুটি সম্ভাবনা দেখেন। হয় শিশুটি খাদেমদের মতো থাকবে, যারা পরিবারের ভালোর জন্য খাটে। নয়তো তাকে তার চেয়েও উঁচু মর্যাদা দেওয়া হবে, ছেলে বানিয়ে সম্মান ও কদর করা হবে। দ্বিতীয় আশাটির কারণ ইবন কাসীর বলে দেন: ফিরআউনের ঘরে আসিয়ার কোনো সন্তান ছিল না, তাই তিনি তাকে পালক ছেলে করে নিতে চেয়েছিলেন। কুরতুবী বলেন, আসিয়ার সন্তান হতো না। তিনি ফিরআউনের কাছে শিশুটিকে চেয়ে নিলেন, আর ফিরআউন তাকে দিয়ে দিল।"
          },
          {
            "en": "Her perhaps came true, and the commentators trace how. As-Sa'di says Allah decreed that the child did benefit the woman who spoke these words. He became the comfort of her eye, she loved him intensely, and he remained to her like a tender son until he grew and Allah made him a prophet and sent him; then she hastened to Islam and to faith in him, may Allah be pleased with her. Ibn Kathir says the same of her hope: Allah guided her through him and made her dwell in Paradise because of him.",
            "bn": "আসিয়ার 'হয়তো' সত্যি হয়েছিল, আর কীভাবে হয়েছিল তাফসীরকারেরা তা দেখান। সা'দী বলেন, আল্লাহ ফয়সালা করে রেখেছিলেন যে যিনি এ কথা বলেছেন, শিশুটি তাঁর উপকারেই আসবে। সে তাঁর চোখের শীতলতা হলো, তিনি তাকে গভীরভাবে ভালোবাসলেন। বড় হওয়া পর্যন্ত সে তাঁর কাছে স্নেহের ছেলের মতোই রইল। তারপর আল্লাহ তাঁকে নবুওয়াত দিয়ে পাঠালেন, আর আসিয়া দেরি না করে ইসলাম গ্রহণ করলেন, তাঁর উপর ঈমান আনলেন। সা'দী তাঁর জন্য দোয়া করেন, আল্লাহ তাঁর উপর সন্তুষ্ট হোন। ইবন কাসীরও তাঁর আশার কথা বলেন: আল্লাহ মূসা (আঃ)-এর মাধ্যমে তাঁকে হিদায়াত দিলেন, তাঁর কারণে তাঁকে জান্নাতে ঠাঁই দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Words, Four Readings",
          "bn": "তিন শব্দ, চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Wa-hum la yash'urun: and they did not perceive. At-Tabari sets out a disagreement over what they missed, and who they were. Qatada, through two chains, says they did not perceive that their ruin would come at his hands, one wording adding, and in his time. Al-Muyassar says the same of Pharaoh and his people, and al-Baghawi joins the clause to that sense. Al-Qurtubi takes it as the start of Allah's own speech: they did not perceive that their destruction would be because of him.",
            "bn": "ওয়া হুম লা ইয়াশউরূন: আর তারা টের পায়নি। কী তারা টের পায়নি, আর তারা কারা, তা নিয়ে তাবারী মতভেদ তুলে ধরেন। কাতাদা দুটি সনদে বলেন, তারা বুঝতে পারেনি যে তাদের ধ্বংস আসবে এ শিশুর হাতে। একটি বর্ণনায় এর সঙ্গে আছে, আর তারই যুগে। মুয়াসসার ফিরআউন ও তার লোকজন সম্পর্কে একই কথা বলে, আর বাগাভীও বাক্যাংশটিকে এ অর্থের সঙ্গেই জোড়েন। কুরতুবীর মতে এখান থেকে শুরু আল্লাহর নিজের কথা: তারা টের পায়নি যে তাদের ধ্বংস হবে তারই কারণে।"
          },
          {
            "en": "Mujahid narrows the point: the family of Pharaoh did not perceive that he was an enemy to them. Ibn Ishaq widens it: they did not perceive what would come to be, by what Allah willed through him. Muhammad ibn Qays reads it of a different people altogether: the Children of Israel did not know that we picked him up. Al-Qurtubi records the same line under 'it is said': the clause is still the woman's speech, and the Israelites do not know the household took him in, and think only that he is our son.",
            "bn": "মুজাহিদ কথাটিকে সরু করে আনেন: ফিরআউনের পরিবার টের পায়নি যে সে তাদের শত্রু। ইবন ইসহাক তা প্রশস্ত করেন: আল্লাহ তাকে দিয়ে যা চেয়েছেন, তাতে কী ঘটতে যাচ্ছে, তারা তা টের পায়নি। মুহাম্মাদ ইবন কায়স এটিকে পড়েন সম্পূর্ণ আরেক দলের কথা হিসেবে: বনী ইসরাঈল জানত না যে আমরা তাকে কুড়িয়ে এনেছি। কুরতুবী 'বলা হয়' কথাটির সঙ্গে একই ধারার মত আনেন: বাক্যাংশটি তখনো আসিয়ারই কথা। বনী ইসরাঈল জানে না যে এ ঘর তাকে তুলে এনেছে, তারা ভাবে সে আমাদেরই ছেলে।"
          },
          {
            "en": "At-Tabari prefers the first reading: Pharaoh and his household did not perceive their coming ruin at his hands. He reasons from placement: the clause follows her words directly, so it better explains what it follows than anything else. As-Sa'di adds a note of grace: they did not perceive what the Pen had written and the decree had settled, and this was of Allah's subtle kindness, for had they perceived it, there would have been another matter for them and for him. The same three words close 28:11, where they are read of the sister.",
            "bn": "তাবারী প্রথম ব্যাখ্যাটিকে অগ্রাধিকার দেন: ফিরআউন ও তার লোকজন টের পায়নি যে তাদের সামনে ধ্বংস, আর তা এ শিশুর হাতে। তাঁর যুক্তি বাক্যের অবস্থান। কথাটি এসেছে আসিয়ার কথার ঠিক পরে, তাই অন্য কিছুর চেয়ে আগের কথারই ব্যাখ্যা হওয়া তার বেশি মানানসই। সা'দী যোগ করেন অনুগ্রহের একটি দিক। কলম যা লিখে ফেলেছে আর তাকদীর যা স্থির করে রেখেছে, তারা তা টের পায়নি। এটা আল্লাহর সূক্ষ্ম দয়া, কেননা টের পেলে তাদের জন্য আর শিশুটির জন্য ব্যাপারটা দাঁড়াত অন্য রকম। একই তিনটি শব্দে ২৮:১১ আয়াতও শেষ হয়েছে, সেখানে কথাটা মূসা (আঃ)-এর বোনকে ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honouring Her Without a Verdict",
          "bn": "রায় নয়, শুধু সম্মান"
        },
        "p": [
          {
            "en": "A word of care belongs here. The verse speaks of Pharaoh's household and, in some readings, of the Children of Israel in Musa's day: a ruling house and an oppressed people in a story the Qur'an tells. It describes what the text describes and licenses nothing against any living person or community. Asiya is honoured here as the commentators honour her, as-Sa'di calling her virtuous and believing and Ibn Kathir saying Allah guided her through the child. She is not made a type for women or for any group, and no present-day application is drawn.",
            "bn": "এখানে একটি সতর্ক কথা বলা দরকার। আয়াতটি ফিরআউনের পরিবারের কথা বলে, আর কোনো কোনো ব্যাখ্যায় মূসা (আঃ)-এর যুগের বনী ইসরাঈলের কথাও। এরা কুরআনে বর্ণিত এক কাহিনির এক শাসক পরিবার আর এক নিপীড়িত জাতি। আয়াতটি কেবল ততটুকুই বর্ণনা করে যতটুকু তার ভাষায় আছে। বর্তমানের কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে সে কোনো অনুমতি দেয় না। আসিয়াকে এখানে সম্মান করা হয়েছে তাফসীরকারেরা যেভাবে করেছেন। সা'দী তাঁকে গুণবতী ও মুমিন বলেন, আর ইবন কাসীর বলেন, আল্লাহ শিশুটির মাধ্যমে তাঁকে হিদায়াত দিয়েছেন। তাঁকে নারীদের বা কোনো দলের প্রতীক বানানো হয়নি, আজকের কোনো প্রেক্ষাপটে প্রয়োগও টানা হয়নি।"
          },
          {
            "en": "What remains for the reader is narrower and nearer. In a hostile court a woman said one sentence for a life she could not read, and on the commentators' account she was guided through the child she spoke for. The root of her phrase returns in 28:13, when Allah returns the boy to his mother so that her eye might be cooled; 28:14 then carries him to his full strength. The verse shows a word of mercy, spoken without sight of the end, carried by Allah further than its speaker knew.",
            "bn": "পাঠকের জন্য যা থাকে, তা আরও ছোট, আরও কাছের। এক বৈরী দরবারে এক নারী এমন এক জীবনের পক্ষে একটি বাক্য বললেন, যে জীবনের ভবিষ্যৎ তিনি পড়তে পারেননি। আর তাফসীরকারদের বর্ণনায়, যে শিশুর পক্ষে তিনি কথা বলেছিলেন, তারই মাধ্যমে তিনি হিদায়াত পেলেন। তাঁর কথার শব্দমূল আবার ফিরে আসে ২৮:১৩ আয়াতে, যখন আল্লাহ শিশুটিকে তার মায়ের কাছে ফিরিয়ে দেন, যাতে তাঁর চোখ জুড়ায়। এরপর ২৮:১৪ আয়াত তাকে পৌঁছে দেয় পূর্ণ যৌবনে। আয়াতটি দেখায়, শেষটা না দেখে বলা দয়ার একটি কথা আল্লাহ বক্তার জানার চেয়েও অনেক দূর পর্যন্ত বয়ে নিয়ে যান।"
          }
        ]
      }
    ]
  },
  "28:11": {
    "sections": [
      {
        "h": {
          "en": "One Word to a Sister",
          "bn": "বোনকে একটি মাত্র কথা"
        },
        "p": [
          {
            "en": "Wa-qalat li-ukhtihi qussihi, fa-basurat bihi 'an junubin wa-hum la yash'urun: and she said to his sister, follow him; so she watched him from a distance while they did not perceive. Ten Arabic words, and the sister's whole errand sits inside them. The speaker is the mother of Musa (AS). The verse before, 28:10, has just said that her heart became empty, that she nearly disclosed him, and that Allah bound her heart firm. Her first act after that steadying is this instruction.",
            "bn": "ওয়া কালাত লি-উখতিহী কুসসীহি, ফাবাসুরাত বিহী আন জুনুবিন ওয়াহুম লা ইয়াশউরূন: সে তার বোনকে বলল, ওর পিছু নাও; তখন সে দূর থেকে তাকে দেখতে থাকল, আর তারা টেরই পেল না। আরবিতে মাত্র দশটি শব্দ, অথচ বোনের পুরো কাজটাই এর ভেতরে ধরা আছে। কথাটা বলছেন মূসা (আঃ)-এর মা। ঠিক আগের আয়াত, ২৮:১০, জানিয়েছে, তাঁর অন্তর শূন্য হয়ে গিয়েছিল, তিনি প্রায় সব ফাঁস করে দিচ্ছিলেন, আর আল্লাহ তাঁর মন শক্ত করে বেঁধে দিয়েছিলেন। মন স্থির হওয়ার পর তাঁর প্রথম কাজ এই নির্দেশ।"
          },
          {
            "en": "At-Tabari fixes the moment: the mother said this to Musa's sister when she had cast him into the river. He explains qussihi from ordinary speech. One says qasastu athar al-qawm, I traced the people's tracks, when one follows along behind their traces. So the command is to follow a trail that is moving away from her. Al-Muyassar gives the sense in one line: follow Musa's trace, to see how he will be dealt with. A single imperative carries the whole of it.",
            "bn": "মুহূর্তটা তাবারী স্পষ্ট করে দেন: মা তাকে নদীতে ফেলে দেওয়ার পর মূসার বোনকে এ কথা বলেছিলেন। কুসসীহি শব্দটা তিনি বোঝান রোজকার আরবি কথা দিয়ে। কেউ কারও পায়ের ছাপ ধরে পেছন পেছন গেলে বলা হয়, কাসাসতু আসারাল কাওম, আমি লোকগুলোর পদচিহ্ন অনুসরণ করলাম। তাই হুকুমটা হলো এমন এক চিহ্ন ধরে এগোনো, যা মায়ের কাছ থেকে ক্রমেই দূরে সরে যাচ্ছে। মুয়াসসার এক বাক্যে অর্থটা বলে দেয়: মূসার পিছু নাও, দেখো তার সঙ্গে কী করা হয়। একটি মাত্র আদেশেই সবটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Is My Son Alive?",
          "bn": "আমার ছেলে কি বেঁচে আছে?"
        },
        "p": [
          {
            "en": "At-Tabari then lists the early authorities, and they agree on the core. Mujahid: follow his trace, how he is dealt with. Ibn Ishaq and as-Suddi: follow his trace. Qatadah: look at what they do with him. Al-Qurtubi and al-Baghawi both write: follow his trace until you know his news. Ibn Kathir widens the search: follow his trace, take his news, and look into his affair from the parts of the town. As-Sa'di adds the condition: search for him without anyone sensing you or perceiving what you are after.",
            "bn": "এরপর তাবারী প্রথম যুগের বর্ণনাকারীদের কথা সাজান, আর মূল কথায় সবাই একমত। মুজাহিদ বলেন: তার পিছু নাও, দেখো তার সঙ্গে কী আচরণ করা হয়। ইবন ইসহাক ও সুদ্দী বলেন: তার পদচিহ্ন ধরে চলো। কাতাদা বলেন: দেখো ওরা তাকে নিয়ে কী করে। কুরতুবী ও বাগাভী দুজনেই লেখেন: তার পিছু নাও, যতক্ষণ না তার খবর জানতে পারো। ইবন কাসীর খোঁজের পরিধি বাড়িয়ে দেন: তার পিছু নাও, খবর নাও, শহরের নানা দিকে তার হাল খুঁজে দেখো। সা'দী শর্ত জুড়ে দেন: এমনভাবে খোঁজো, যেন কেউ তোমাকে টের না পায়, তোমার উদ্দেশ্যও কেউ না বোঝে।"
          },
          {
            "en": "One report in at-Tabari, from Ibn 'Abbas through Sa'id ibn Jubayr, gives the mother's words in full: follow his trace and seek him; do you hear any mention of him? Is my son alive, or have the beasts and fish of the sea eaten him? The same report adds that she had forgotten what Allah had promised her. That is Ibn 'Abbas's description of a frightened mother, not the verse's. Three verses on, in 28:13, Allah returns the child to her so that she would know His promise is true.",
            "bn": "তাবারীতে ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের সূত্রে একটি বর্ণনা মায়ের কথাগুলো পুরো তুলে ধরে: তার পিছু নাও, তাকে খোঁজো; তার কোনো খবর কি কানে আসে? আমার ছেলে কি বেঁচে আছে, নাকি সাগরের প্রাণী আর মাছ তাকে খেয়ে ফেলেছে? একই বর্ণনায় আছে, আল্লাহ তাঁকে যে ওয়াদা দিয়েছিলেন, তা তিনি তখন ভুলে গিয়েছিলেন। এটি ভয়ে কাতর এক মায়ের অবস্থা নিয়ে ইবন আব্বাসের বর্ণনা, আয়াতের নিজের কথা নয়। তিনটি আয়াত পরে, ২৮:১৩ আয়াতে, আল্লাহ শিশুটিকে তাঁর কাছে ফিরিয়ে দেন, যাতে তিনি জানেন যে আল্লাহর ওয়াদা সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Daughter Sent Out",
          "bn": "যে মেয়েটিকে পাঠানো হলো"
        },
        "p": [
          {
            "en": "Who was sent? The Qur'an says only ukhtihi, his sister, and gives no name and no age. Ibn Kathir supplies what he has: the mother commanded her daughter, who was older and understood what was said to her, and the girl went out for that purpose. Al-Muyassar keeps to the verse's own frame, saying that the mother spoke to his sister when she had cast him into the river. The mission is given to a child of the house, and it is given in a single word.",
            "bn": "কাকে পাঠানো হলো? কুরআন শুধু বলে উখতিহী, তার বোন। কোনো নাম দেয় না, বয়সও বলে না। ইবন কাসীর যা জানান তা হলো: মা তাঁর মেয়েকে হুকুম দিলেন। মেয়েটি ছিল বড়, যা বলা হতো তা বুঝতে পারত। আর সে এ কাজেই বেরিয়ে পড়ল। মুয়াসসার আয়াতের নিজের কাঠামোর মধ্যেই থাকে: শিশুকে নদীতে ফেলে দেওয়ার পর মা তার বোনকে এ কথা বলেছিলেন। দায়িত্বটা পেল ঘরেরই এক সন্তান, আর পেল একটি মাত্র শব্দে।"
          },
          {
            "en": "On her name the sources part ways. Al-Baghawi calls her Maryam. Al-Qurtubi gives Maryam bint 'Imran, sharing the name of the mother of 'Isa (AS), on the authority of as-Suhayli and ath-Tha'labi; he adds that al-Mawardi reported from ad-Dahhak the name Kalthama, and that as-Suhayli gave Kulthum, citing a report narrated by az-Zubayr ibn Bakkar, which al-Qurtubi relays without a chain or a grading. The names belong to those who gave them. None of the tafsirs fetched for this verse attaches a sound hadith to it.",
            "bn": "নাম নিয়ে সূত্রগুলো একমত নয়। বাগাভী তাকে বলেন মারইয়াম। কুরতুবী বলেন মারইয়াম বিনতে ইমরান, ঈসা (আঃ)-এর মায়ের নামের সঙ্গে মিলে যায়; এর সূত্র হিসেবে তিনি সুহাইলী ও সা'লাবীর নাম নেন। তিনি আরও জানান, মাওয়ার্দী দাহহাক থেকে নাম বর্ণনা করেছেন কালসামা, আর সুহাইলী বলেছেন কুলসূম। সুহাইলী এর পক্ষে যুবাইর ইবন বাক্কারের বর্ণিত একটি রিওয়ায়াত আনেন, যা কুরতুবী সনদ বা মান ছাড়াই উল্লেখ করেছেন। নামগুলো যাঁরা বলেছেন, তাঁদের দায়িত্বেই থাক। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Watching From Afar",
          "bn": "দূরে দাঁড়িয়ে চোখ রাখা"
        },
        "p": [
          {
            "en": "Fa-basurat bihi 'an junub. At-Tabari reads it first as distance: she saw Musa from afar, not coming near him or approaching, so that it would not be known that she had any tie to him. He notes that basurtu bihi and absartuhu, I saw him, are two well-known forms, and that one says 'an junub and 'an janaba alike. He cites a line of poetry in which 'an janabatin means from far off. Mujahid, in his chains, gives the same sense: from a distance.",
            "bn": "ফাবাসুরাত বিহী আন জুনুব। তাবারী প্রথমে এটিকে দূরত্ব অর্থে পড়েন: সে মূসাকে দূর থেকে দেখল, কাছে গেল না, এগিয়েও এল না, যাতে কেউ বুঝতে না পারে তার সঙ্গে এ শিশুর কোনো সম্পর্ক আছে। তিনি জানান, বাসুরতু বিহী আর আবসারতুহু, অর্থাৎ আমি তাকে দেখলাম, দুটিই সুপরিচিত রূপ। আন জুনুব আর আন জানাবা, দুভাবেই বলা হয়। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন, যেখানে আন জানাবাতিন মানে দূর থেকে। মুজাহিদও তাঁর সূত্রগুলোতে একই অর্থ দেন: দূর থেকে।"
          },
          {
            "en": "Ibn 'Abbas, in Ibn Kathir and al-Qurtubi, reads it as 'an janib: from one side. Al-Qurtubi adds that an-Nu'man ibn Salim recited the word as janib, a side or quarter, and that Qatadah recited it janb. Through Sa'id ibn Jubayr, at-Tabari keeps a fuller line from Ibn 'Abbas: al-janab is when a person's gaze rises to the thing far away while it is at his side, and he is not aware of it. Al-Qurtubi links Mujahid's sense to the word ajnabi, the stranger, one who stands apart.",
            "bn": "ইবন কাসীর ও কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) এটিকে পড়েন আন জানিব অর্থে: এক পাশ থেকে। কুরতুবী আরও বলেন, নু'মান ইবন সালিম শব্দটা পড়েছেন জানিব, অর্থাৎ পাশ বা এক দিক; আর কাতাদা পড়েছেন জানব। সাঈদ ইবন জুবাইরের সূত্রে তাবারী ইবন আব্বাসের আরও বিস্তারিত একটি কথা রেখেছেন: জানাব হলো, মানুষের দৃষ্টি দূরের জিনিসের দিকে উঠে যায়, অথচ জিনিসটি তার পাশেই, আর সে তা টের পায় না। কুরতুবী মুজাহিদের অর্থটিকে আজনাবী শব্দের সঙ্গে মেলান, অর্থাৎ অপরিচিত, যে আলাদা হয়ে দাঁড়িয়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi records two further views without naming who held them. One takes 'an junub as out of longing: Abu 'Amr ibn al-'Ala' reported that in the speech of the tribe of Judham, janabtu ilayka means I longed for you. The other takes it as keeping apart from him, so that they did not know she had any connection with him. Distance, a sideways angle, a yearning held in check: the readings differ, yet each leaves the same picture of a girl who sees without being seen.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন, কারা বলেছেন তা না জানিয়ে। একটি মতে আন জুনুব মানে আকুল টান থেকে। আবু আমর ইবনুল আলা জানিয়েছেন, জুযাম গোত্রের ভাষায় জানাবতু ইলাইকা মানে আমি তোমার জন্য ব্যাকুল হয়েছি। অন্য মতে এর অর্থ তার কাছ থেকে দূরত্ব বজায় রাখা, যাতে ওরা বুঝতে না পারে শিশুটির সঙ্গে তার কোনো যোগ আছে। কেউ বলেন দূরত্ব, কেউ পাশ থেকে দেখা, কেউ চেপে রাখা ব্যাকুলতা। পাঠ ভিন্ন, কিন্তু ছবিটা একই থাকে: একটি মেয়ে, যে দেখে অথচ তাকে কেউ দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Without Seeming To",
          "bn": "দেখেও না দেখার ভান"
        },
        "p": [
          {
            "en": "Qatadah draws the posture, and three of the commentators keep his words. In Ibn Kathir and at-Tabari she began to look at him as though she did not want him; al-Qurtubi adds that she looked from the side. Another chain in at-Tabari, through Ma'mar, has Qatadah say that she saw him while level with him, and did not go to him. Al-Baghawi, citing the story, says she walked off to the side and looked in stolen glances, so that it would seem she was not watching him.",
            "bn": "ভঙ্গিটা এঁকে দেন কাতাদা, আর তিনজন তাফসীরকার তাঁর কথা রেখেছেন। ইবন কাসীর ও তাবারীর বর্ণনায় সে তার দিকে এমনভাবে তাকাতে লাগল, যেন তাকে তার কোনো দরকারই নেই। কুরতুবী যোগ করেন, সে তাকাচ্ছিল এক পাশ থেকে। তাবারীতে মা'মারের সূত্রে কাতাদার আরেকটি কথা আছে: সে তাকে দেখছিল তার সমান্তরালে থেকে, কাছে যায়নি। বাগাভী কাহিনির বরাতে বলেন, সে এক পাশ দিয়ে হাঁটছিল আর চুরি করে এক ঝলক করে তাকাচ্ছিল, যাতে মনে হয় সে তাকে দেখছেই না।"
          },
          {
            "en": "As-Sa'di explains why this mattered. She saw him, he says, in the manner of someone passing by with no purpose in him. This, he writes, was the fullness of resolve and caution. Had she seen him and come up to them openly, they would have suspected that she herself had cast him into the water, and they might then have resolved to slaughter him as a punishment for his family. Her apparent indifference was a shield over the child's life.",
            "bn": "এর গুরুত্ব কোথায়, সা'দী তা বুঝিয়ে দেন। তাঁর ভাষায়, সে তাকে দেখল এমনভাবে, যেন পথচারী, শিশুটির প্রতি তার কোনো আগ্রহ নেই। তিনি লেখেন, এ ছিল পূর্ণ দৃঢ়তা আর সতর্কতা। সে যদি তাকে দেখে সোজা ওদের কাছে চলে যেত, ওরা সন্দেহ করত যে সে-ই শিশুটিকে পানিতে ফেলেছে। তখন হয়তো তার পরিবারকে শাস্তি দিতে ওরা শিশুটিকে জবাই করার সিদ্ধান্ত নিত। তার উদাসীন ভাবটাই ছিল শিশুর প্রাণের ঢাল।"
          },
          {
            "en": "The care here is not a lapse in trust. The mother had been told in 28:7 not to fear and not to grieve, and that the child would be returned to her. The sister still walked to one side and looked only in stolen glances. As-Sa'di's phrase, tamam al-hazm wa-l-hadhar, names caution as a virtue in its own right. Planning well and trusting fully were not rivals in this household; the girl did both at once, step after step, along a road she could not see the end of.",
            "bn": "এই সাবধানতা ভরসার ঘাটতি নয়। ২৮:৭ আয়াতে মাকে বলা হয়েছিল ভয় না পেতে, দুঃখ না করতে, শিশুকে তাঁর কাছে ফিরিয়ে দেওয়া হবে। তবু বোনটি এক পাশ দিয়ে হেঁটেছে, তাকিয়েছে শুধু চুরি করে। সা'দীর কথা, তামামুল হাযমি ওয়াল হাযার, সতর্কতাকে নিজেই একটি গুণ বলে চিনিয়ে দেয়। এ পরিবারে ভালো পরিকল্পনা আর পূর্ণ ভরসা পরস্পরের প্রতিদ্বন্দ্বী ছিল না। মেয়েটি দুটোই করেছে একসঙ্গে, কদমে কদমে, এমন এক পথে যার শেষ সে দেখতে পাচ্ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Riverbank or Marketplace",
          "bn": "নদীর পাড়, নাকি বাজার"
        },
        "p": [
          {
            "en": "Where did she watch him? The commentators place the scene differently, and the verse itself names no place. Ibn Jurayj, in at-Tabari, sets it on the river: she walked on the edge of the land while the Nile carried him, the two of them level with each other, and she would cast a glance at him, then a glance at the people. He had been laid in a box pitched on its back and its belly, which had been locked over him. Al-Qurtubi likewise has her walking along the shore until she saw them take him.",
            "bn": "সে তাকে কোথায় দেখছিল? তাফসীরকারেরা দৃশ্যটা রাখেন ভিন্ন ভিন্ন জায়গায়, আর আয়াত নিজে কোনো জায়গার নাম বলে না। তাবারীতে ইবন জুরাইজ দৃশ্যটা রাখেন নদীতে। নীল নদ তাকে ভাসিয়ে নিয়ে যাচ্ছিল, আর বোনটি হাঁটছিল ডাঙার কিনারা ধরে, দুজন পাশাপাশি সমান তালে। একবার সে তাকাত শিশুর দিকে, আবার লোকজনের দিকে। শিশুটিকে রাখা হয়েছিল এমন এক সিন্দুকে, যার ওপর-নিচ আলকাতরা দিয়ে লেপা, আর ওপর থেকে তালা দেওয়া। কুরতুবীও বলেন, সে সাগরের তীর ধরে হাঁটছিল, যতক্ষণ না দেখল ওরা তাকে তুলে নিয়েছে।"
          },
          {
            "en": "Ibn Kathir places the watching later. Once Musa had settled in Pharaoh's house and the king's wife had come to love him, they offered him the wet-nurses of their household, and he refused them all. So they took him out to the market, hoping to find a woman fit to nurse him. When his sister saw him in their hands she knew him, yet she showed nothing, and they did not perceive her. The two settings are kept here as the sources give them; the refused nurses belong to 28:12, and the return to 28:13.",
            "bn": "ইবন কাসীর দেখার মুহূর্তটা রাখেন আরও পরে। মূসা যখন ফেরাউনের ঘরে থিতু হলেন আর রাজার স্ত্রী তাঁকে ভালোবেসে ফেললেন, তখন ওরা ঘরের ধাত্রীদের তার সামনে আনল। সে কারও দুধ মুখে নিল না। তাই ওরা তাকে বাজারে নিয়ে গেল, যদি দুধ খাওয়ানোর মতো কোনো নারী পাওয়া যায়। বোন যখন তাকে ওদের হাতে দেখল, চিনে ফেলল, কিন্তু কিছুই প্রকাশ করল না, আর ওরাও তাকে টের পেল না। দুটি দৃশ্যই এখানে রাখা হলো, সূত্রে যেমন আছে। ধাত্রী ফিরিয়ে দেওয়ার কথা ২৮:১২ আয়াতের, মায়ের কাছে ফেরার কথা ২৮:১৩ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Unnoticed in Plain Sight",
          "bn": "চোখের সামনে, তবু অদেখা"
        },
        "p": [
          {
            "en": "Wa-hum la yash'urun: while they did not perceive. At-Tabari names who they were: the people of Pharaoh did not perceive, about Musa's sister, that she was his sister. Mujahid says simply, the family of Pharaoh; as-Suddi, that she was his sister; Ibn Ishaq, they did not know she had any tie to him. Al-Baghawi adds, and that she was watching over him; al-Muyassar, and that she was tracking his news. The same three Arabic words close 28:9, where Pharaoh's wife pleads for the child's life.",
            "bn": "ওয়াহুম লা ইয়াশউরূন: আর তারা টের পাচ্ছিল না। তারা কারা, তাবারী তা বলে দেন: ফেরাউনের লোকেরা মূসার বোনকে দেখে বুঝতে পারেনি যে সে তার বোন। মুজাহিদ শুধু বলেন, ফেরাউনের পরিবার। সুদ্দী বলেন, ওরা জানত না যে সে তার বোন। ইবন ইসহাক বলেন, ওরা জানত না শিশুর সঙ্গে তার কোনো সম্পর্ক আছে। বাগাভী যোগ করেন, এটাও জানত না যে সে তার ওপর নজর রাখছে; মুয়াসসার বলে, সে যে তার খবর ধরে এগোচ্ছে তা-ও না। ঠিক এই তিনটি আরবি শব্দ দিয়েই শেষ হয় ২৮:৯ আয়াত, যেখানে ফেরাউনের স্ত্রী শিশুর প্রাণ ভিক্ষা চান।"
          },
          {
            "en": "A word of care belongs here. The household of Pharaoh in this verse is a ruling house in a story the Qur'an tells, and the verse describes only what the text describes: a girl it did not notice. It licenses nothing against any living person or community. Nor are the oppressed Israelites of Musa's day to be identified with any present-day state or its politics; they are a people of that history, and the verse speaks of them within it. What it holds out to the reader is a mirror, not a verdict on anyone.",
            "bn": "এখানে একটা সতর্কতার কথা বলা দরকার। এ আয়াতে ফেরাউনের পরিবার হলো কুরআনে বর্ণিত এক কাহিনির শাসকগোষ্ঠী। আয়াত শুধু তা-ই বলে যা লেখা আছে: ওরা একটি মেয়েকে খেয়াল করেনি। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। মূসা (আঃ)-এর যুগের নির্যাতিত বনী ইসরাঈলকেও আজকের কোনো রাষ্ট্র বা তার রাজনীতির সঙ্গে এক করে দেখা যাবে না। তারা সেই ইতিহাসেরই এক জাতি, আর আয়াত তাদের কথা বলে সেই ইতিহাসের ভেতরেই। পাঠকের সামনে আয়াত ধরে এক আয়না, কারও বিরুদ্ধে রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Quiet Courage Within the Plan",
          "bn": "পরিকল্পনার ভেতরে নীরব সাহস"
        },
        "p": [
          {
            "en": "Set the verse beside its frame. In 28:7 Allah had already said to the mother, We will return him to you and make him one of the messengers. The outcome was settled before the girl took a step. Yet the promise did not make the family idle. The mother sent her daughter, and the daughter went, alone, toward the most dangerous household in the land, with nothing but a careful gait and a straight face. Allah's plan moved forward through her obedience, not around it.",
            "bn": "আয়াতটিকে তার পটভূমির পাশে রেখে দেখুন। ২৮:৭ আয়াতে আল্লাহ মাকে আগেই বলে দিয়েছিলেন: আমি তাকে তোমার কাছে ফিরিয়ে দেব, আর তাকে রসূলদের একজন করব। মেয়েটি এক কদম ফেলার আগেই ফলাফল ঠিক হয়ে ছিল। তবু এ ওয়াদা পরিবারটিকে অলস করেনি। মা মেয়েকে পাঠালেন, আর মেয়ে একাই রওনা দিল দেশের সবচেয়ে বিপজ্জনক ঘরের দিকে। সঙ্গে শুধু সাবধানী চলন আর নির্বিকার মুখ। আল্লাহর পরিকল্পনা এগিয়েছে তার আনুগত্যের ভেতর দিয়েই, তাকে পাশ কাটিয়ে নয়।"
          },
          {
            "en": "Ibn Kathir, closing his account of this passage, observes that only a short time lay between the distress and the way out, a day and a night or thereabouts, and he adds, Allah knows best. Glory be to the One in whose hands are all things, he writes; what He wills happens and what He does not will does not happen. In that short space a young girl kept a secret in front of Pharaoh's people. Her courage made no noise, and the verse records it in ten words.",
            "bn": "এ অংশের আলোচনা শেষে ইবন কাসীর বলেন, বিপদ আর মুক্তির মাঝে সময় ছিল খুবই অল্প, এক দিন এক রাত বা এর কাছাকাছি, আর আল্লাহই ভালো জানেন। তিনি লেখেন, পবিত্র সেই সত্তা যাঁর হাতে সবকিছু; তিনি যা চান তা-ই হয়, যা চান না তা হয় না। এই অল্প সময়ের মধ্যে একটি কিশোরী ফেরাউনের লোকদের সামনে একটা গোপন কথা আগলে রেখেছিল। তার সাহসে কোনো শব্দ ছিল না, আর আয়াত তা লিখে রেখেছে দশটি শব্দে।"
          },
          {
            "en": "The reader's share is close at hand. Most of us are not given the central part in the events that shape a family's future. We are given one word, follow him, look after her, stay near, and the rest is out of sight. The sister did not know what the market or the riverbank held. She did her part with patience and good sense, and left the outcome to the One who had promised it. That is a kind of courage any of us can practise today.",
            "bn": "পাঠকের ভাগের শিক্ষাটা খুব কাছেই। একটা পরিবারের ভবিষ্যৎ যে ঘটনাগুলো গড়ে দেয়, তাতে আমাদের বেশিরভাগের ভাগে মূল চরিত্র পড়ে না। আমরা পাই একটি মাত্র কথা: ওর পিছু নাও, ওকে দেখে রাখো, কাছাকাছি থাকো। বাকিটা চোখের আড়ালে থাকে। বাজারে বা নদীর পাড়ে কী অপেক্ষা করছে, বোনটি জানত না। সে ধৈর্য আর বুদ্ধি দিয়ে নিজের কাজটুকু করেছে, আর ফলাফল ছেড়ে দিয়েছে তাঁর হাতে, যিনি তার ওয়াদা দিয়েছিলেন। এমন সাহস আজ আমরা যে কেউ চর্চা করতে পারি।"
          }
        ]
      }
    ]
  },
  "28:14": {
    "sections": [
      {
        "h": {
          "en": "Ten Words for the Years",
          "bn": "দশ শব্দে পেরোনো বছর"
        },
        "p": [
          {
            "en": "Wa-lamma balagha ashuddahu wa-stawa, ataynahu hukman wa-'ilman, wa-kadhalika najzi al-muhsinin: and when he reached his full strength and stood complete, We gave him judgement and knowledge, and thus do We reward those who do good. The verses before it are all childhood. Pharaoh's household picks the infant up (28:8), every wet nurse is withheld from him (28:12), and he is returned to his mother so that her eye may be cooled and she may know that Allah's promise is true (28:13). The verse after it has him entering the city as a grown man (28:15).",
            "bn": "ওয়া লাম্মা বালাগা আশুদ্দাহু ওয়াসতাওয়া, আতাইনাহু হুকমান ওয়া ইলমা, ওয়া কাযালিকা নাজযিল মুহসিনীন: যখন সে পূর্ণ শক্তিতে পৌঁছল ও পরিণত হলো, আমি তাকে দিলাম বিচারবোধ ও জ্ঞান, আর সৎকর্মশীলদের আমি এভাবেই প্রতিদান দিই। এর আগের আয়াতগুলো জুড়ে কেবল শৈশব। ফেরাউনের লোকেরা শিশুটিকে তুলে নেয় (২৮:৮)। সব ধাত্রীর দুধ তার জন্য আগে থেকেই বন্ধ রাখা হয় (২৮:১২)। তারপর তাকে ফিরিয়ে দেওয়া হয় মায়ের কোলে, যাতে মায়ের চোখ জুড়ায় আর তিনি জানতে পারেন, আল্লাহর ওয়াদা সত্য (২৮:১৩)। পরের আয়াতেই তিনি পূর্ণবয়স্ক মানুষ, শহরে ঢুকছেন (২৮:১৫)।"
          },
          {
            "en": "Ibn Kathir reads the verse as exactly this hinge. Having told the beginning of Musa's affair, he says, Allah tells that when he reached his full strength and stood complete, He gave him judgement and knowledge. Then He tells the cause by which Musa (AS) came to what Allah had decreed for him of prophethood and being spoken to: the killing of the Copt, which was the reason he left Egypt for the land of Madyan. Ten Arabic words close one stretch of the story and open a road that runs through Madyan to the call.",
            "bn": "ইবন কাসীর আয়াতটিকে ঠিক এই সন্ধিক্ষণ হিসেবেই পড়েন। তাঁর ভাষায়, মূসা (আঃ)-এর জীবনের শুরুর কথা বলার পর আল্লাহ জানাচ্ছেন, তিনি যখন পূর্ণ শক্তিতে পৌঁছলেন ও পরিণত হলেন, আল্লাহ তাঁকে হুকম ও ইলম দিলেন। এরপর আল্লাহ বলছেন সেই কারণের কথা, যার পথ ধরে মূসা (আঃ) পৌঁছলেন তাঁর জন্য নির্ধারিত নবুওয়াত আর আল্লাহর সঙ্গে কথা বলার মর্যাদায়। কারণটা সেই কিবতীকে হত্যার ঘটনা, যা ছিল তাঁর মিসর ছেড়ে মাদইয়ানে চলে যাওয়ার কারণ। দশটি আরবি শব্দ এভাবে কাহিনির একটি পর্ব শেষ করে, আর খুলে দেয় সেই পথ, যা মাদইয়ান হয়ে গিয়ে মিলেছে নবুওয়াতের ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Two Young Men",
          "bn": "এক বাক্য, দুই তরুণ"
        },
        "p": [
          {
            "en": "The sentence is not new in the Qur'an. In Surah Yusuf, once Yusuf (AS) has been bought and taken into an Egyptian household, 12:22 reads: wa-lamma balagha ashuddahu ataynahu hukman wa-'ilman, wa-kadhalika najzi al-muhsinin. It is word for word the verse here, with one word fewer: wa-stawa is absent. Even the household scene runs in parallel. The buyer in Egypt tells his wife in 12:21, perhaps he will benefit us, or we will adopt him as a son, and Pharaoh's wife says the same words over the infant Musa (AS) in 28:9.",
            "bn": "বাক্যটি কুরআনে নতুন নয়। সূরা ইউসুফে ইউসুফ (আঃ)-কে কিনে নিয়ে মিসরের এক ঘরে তোলা হয়েছে। তারপর ১২:২২ আয়াত বলে: ওয়া লাম্মা বালাগা আশুদ্দাহু আতাইনাহু হুকমান ওয়া ইলমা, ওয়া কাযালিকা নাজযিল মুহসিনীন। হুবহু এই আয়াত, কেবল একটা শব্দ কম: সেখানে ওয়াসতাওয়া নেই। ঘরের দৃশ্যটাও মিলে যায়। ১২:২১ আয়াতে মিসরের সেই ক্রেতা স্ত্রীকে বলে, হয়তো সে আমাদের উপকারে আসবে, কিংবা তাকে আমরা ছেলে করে নেব। ২৮:৯ আয়াতে শিশু মূসা (আঃ)-কে দেখে ফেরাউনের স্ত্রীর মুখেও ঠিক এই কথা।"
          },
          {
            "en": "None of the commentaries we read on this verse remarks on the added word or on the parallel, and we will not invent a reason for either. What a reader can see unaided is enough. Two boys are taken into Egyptian households that think of adopting them. Both reach full strength, both are given judgement and knowledge, and both verses close on the same rule. In each story the Qur'an names the gift, and the reason for it, before the hard turn that follows: 12:23 in the one, 28:15 in the other.",
            "bn": "এ আয়াতের যে তাফসীরগুলো আমরা পড়েছি, তার কোনোটিই বাড়তি শব্দটি বা এই মিল নিয়ে কিছু বলেনি। আমরাও এর কোনো কারণ বানিয়ে বলব না। পাঠক নিজের চোখে যা দেখেন, সেটুকুই যথেষ্ট। দুই বালক, দুজনকেই নেওয়া হয় মিসরের এমন ঘরে, যারা তাকে ছেলে করে নেওয়ার কথা ভাবে। দুজনেই পূর্ণ শক্তিতে পৌঁছান, দুজনকেই দেওয়া হয় বিচারবোধ ও জ্ঞান, আর দুটি আয়াতই শেষ হয় একই নিয়মে। দুই কাহিনিতেই কুরআন আগে দানটির কথা আর তার কারণ জানিয়ে দেয়, তারপর আসে কঠিন মোড়: একটিতে ১২:২৩, অন্যটিতে ২৮:১৫।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength of Body, Frame Complete",
          "bn": "দেহের জোর, পূর্ণ গড়ন"
        },
        "p": [
          {
            "en": "At-Tabari explains balagha ashuddahu as the time when the full strength of Musa's body and powers had come and reached its limit. He reads wa-stawa as his youth reaching its end, his frame complete and firmly set. On this reading both words describe the body, the first strength arriving and the second growth finishing. At-Tabari also preserves a one-word gloss from Ibn Zayd, who reports his father saying that ashudd is jalad: hardiness, the toughness to endure. Here too the stress falls on what the body can bear.",
            "bn": "তাবারী বালাগা আশুদ্দাহু-র ব্যাখ্যা দেন এভাবে: মূসা (আঃ)-এর দেহ ও সামর্থ্যের পূর্ণ শক্তির সময় এসে গেল, আর তা শেষ সীমায় পৌঁছল। ওয়াসতাওয়া তাঁর কাছে যৌবনের চূড়ান্ত পর্যায়, দেহের গড়ন পূর্ণ ও মজবুত হয়ে ওঠা। এ পাঠে দুটি শব্দই শরীরের কথা বলে। প্রথমটি শক্তি আসার, দ্বিতীয়টি বেড়ে ওঠা শেষ হওয়ার। তাবারী ইবন যায়দের সূত্রে এক শব্দের একটি ব্যাখ্যাও রেখেছেন। ইবন যায়দ তাঁর পিতার কথা বলেন: আশুদ্দ মানে জালাদ, অর্থাৎ সহ্য করার কাঠিন্য, টিকে থাকার শক্তি। এখানেও জোরটা পড়ে শরীর কতটা বইতে পারে, তার ওপর।"
          },
          {
            "en": "Others bring the mind into the pair. The Muyassar reads it as Musa reaching the height of his strength and the completion of his reason. As-Sa'di places reason inside ashudd itself, a maturity of strength, reason and lubb, the kernel of understanding, and makes wa-stawa the point at which those things became complete in him. Ma'arif al-Qur'an gives the literal sense of ashudd as reaching the peak of strength after a gradual climb out of a child's weakness, and adds that the point comes earlier for some and later for others, varying with climate, land and people.",
            "bn": "অন্যরা এই জোড়ার মধ্যে মনকেও টেনে আনেন। মুয়াসসারের পাঠে মূসা (আঃ) পৌঁছলেন শক্তির চূড়ায়, আর তাঁর আকল পূর্ণ হলো। সা'দী আকলকে আশুদ্দের ভেতরেই রাখেন: শক্তি, আকল আর লুব্ব, অর্থাৎ বোধের শাঁস, এই তিনের পরিপক্বতা। আর ওয়াসতাওয়া তাঁর কাছে সেই মুহূর্ত, যখন এগুলো তাঁর মধ্যে পূর্ণতা পেল। মাআরিফুল কুরআন আশুদ্দের আক্ষরিক অর্থ বলে শক্তির চূড়ায় পৌঁছানো। শিশুকালের দুর্বলতা থেকে মানুষ ধীরে ধীরে ওপরে ওঠে, তারপর একসময় পূর্ণ শক্তি পায়। মাআরিফ যোগ করে, সময়টা কারও আগে আসে, কারও পরে। আবহাওয়া, দেশের প্রকৃতি আর মানুষভেদে তা আলাদা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Years of Ashudd",
          "bn": "আশুদ্দের বছর গোনা"
        },
        "p": [
          {
            "en": "How many years? The most repeated figures, thirty-three for ashudd and forty for wa-stawa, have already been weighed under 46:15 and need no retelling. At-Tabari frames the disagreement here around istiwa' itself: some said it comes at forty, others at thirty. Al-Baghawi relays al-Kalbi placing ashudd anywhere between eighteen and thirty, and gives a second view of wa-stawa as simply the end of youth. As-Sa'di puts the whole maturity at about forty in most cases. The verse itself names no year.",
            "bn": "বয়স কত? সবচেয়ে বেশি উদ্ধৃত হিসাব, আশুদ্দ তেত্রিশে আর ওয়াসতাওয়া চল্লিশে, ৪৬:১৫ আয়াতের আলোচনায় আগেই এসেছে, তাই আবার বলছি না। এখানে তাবারী মতভেদটা সাজান ইসতিওয়াকে ঘিরে: কেউ বলেছেন তা আসে চল্লিশে, কেউ ত্রিশে। বাগাভী কালবীর মত আনেন, আশুদ্দ আঠারো থেকে ত্রিশের মাঝে যেকোনো সময়। ওয়াসতাওয়া-র আরেকটি ব্যাখ্যায় তিনি শুধু বলেন, যৌবন শেষ হলো। সা'দীর মতে পুরো পরিপক্বতা আসে সাধারণত চল্লিশের কাছাকাছি। আয়াত নিজে কোনো বছরের নাম বলে না।"
          },
          {
            "en": "Al-Qurtubi starts from a different place. Referring back to his discussion of ashudd under Surah al-An'am, he says the view of Rabi'a and Malik, that ashudd is the age of puberty, is the most fitting thing said about it, because of 4:6: until they reach the age of marriage. That, he says, is the first of ashudd, and its furthest is thirty-four, the view of Sufyan ath-Thawri. On his account ashudd is a span that opens at puberty, and he gives wa-stawa to Ibn 'Abbas as reaching forty.",
            "bn": "কুরতুবী শুরু করেন অন্য জায়গা থেকে। সূরা আনআমে আশুদ্দ নিয়ে নিজের আলোচনার কথা মনে করিয়ে দিয়ে তিনি বলেন, রাবীআ ও মালিকের মতটিই এ বিষয়ে বলা কথাগুলোর মধ্যে সবচেয়ে উপযুক্ত: আশুদ্দ মানে বালেগ হওয়ার বয়স। দলিল ৪:৬ আয়াত: যতক্ষণ না তারা বিবাহযোগ্য বয়সে পৌঁছে। তাঁর ভাষায়, এটাই আশুদ্দের শুরু, আর এর শেষ সীমা চৌত্রিশ বছর, যা সুফিয়ান সাওরীর মত। তাঁর হিসাবে আশুদ্দ তাই একটা সময়কাল, যা খোলে বালেগ হওয়ার সঙ্গে। আর ওয়াসতাওয়া-কে তিনি ইবন আব্বাসের সূত্রে বলেন চল্লিশে পৌঁছানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as Prophethood Itself",
          "bn": "নবুওয়াত অর্থে পাঠ"
        },
        "p": [
          {
            "en": "Then the gift: hukman wa-'ilman, judgement and knowledge. One line of reading hears prophethood in it. Ibn Kathir, in both the Arabic and the abridged English, cites Mujahid: this means prophethood. Ma'arif al-Qur'an says the same in two parts: hukm is used here for prophethood, and 'ilm means knowledge of the divine injunctions. Al-Qurtubi, among the views he lists on 'ilm, records this one too, introduced with qila, it has been said: prophethood. On this reading, what Musa (AS) is given at full strength is prophethood itself.",
            "bn": "এরপর দান: হুকমান ওয়া ইলমা, বিচারবোধ ও জ্ঞান। একদল ব্যাখ্যাকার এর মধ্যে নবুওয়াত দেখেন। ইবন কাসীর, আরবি মূল আর সংক্ষিপ্ত ইংরেজি দুটোতেই, মুজাহিদের কথা আনেন: এর মানে নবুওয়াত। মাআরিফুল কুরআন একই কথা বলে দুই ভাগে: হুকম শব্দটি এখানে এসেছে নবুওয়াত অর্থে, আর ইলম মানে আল্লাহর বিধিবিধানের জ্ঞান। কুরতুবী ইলম নিয়ে যে মতগুলো তুলে ধরেন, তার মধ্যে এটিও আছে, 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে শুরু করে: নবুওয়াত। এ পাঠে পূর্ণ শক্তিতে পৌঁছে মূসা (আঃ) যা পেলেন, তা স্বয়ং নবুওয়াত।"
          },
          {
            "en": "Ibn Kathir's next sentence, given above, makes the killing in the city the cause by which Musa came to the prophethood decreed for him. He sets Mujahid's gloss and that sentence side by side without comment, and we do the same. Notice too how much the one word hukm is asked to carry across the commentaries gathered here: prophethood, wisdom, understanding of the religion, and the capacity to judge between people. Each of these meanings appears below with the name of the scholar who gives it.",
            "bn": "ইবন কাসীরের পরের বাক্যটি, যা ওপরে এসেছে, শহরের সেই হত্যাকাণ্ডকেই দেখায় মূসা (আঃ)-এর নির্ধারিত নবুওয়াতে পৌঁছানোর কারণ হিসেবে। মুজাহিদের ব্যাখ্যা আর নিজের সেই বাক্য তিনি পাশাপাশি রেখে দেন, কোনো মন্তব্য ছাড়া। আমরাও তা-ই করছি। এটাও লক্ষ করার মতো, এখানে জড়ো করা তাফসীরগুলোতে হুকম একটি শব্দকে কত অর্থ বইতে হয়: নবুওয়াত, হিকমত, দ্বীনের বুঝ, আর মানুষের মাঝে বিচার করার যোগ্যতা। প্রতিটি অর্থ নিচে আসছে, যিনি বলেছেন তাঁর নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Understanding Before the Mission",
          "bn": "রিসালাতের আগের বুঝ"
        },
        "p": [
          {
            "en": "The other line reads the gift as understanding given before prophethood. At-Tabari says that by hukm Allah means understanding of the religion and knowledge of it. He then cites Mujahid through two chains. Through Ibn Abi Najih: fiqh, 'aql and 'amal before prophethood, that is, understanding, reason and practice. Through Ibn Jurayj: fiqh and 'amal before prophethood. He also cites Ibn Ishaq: Allah gave him understanding of his religion and the religion of his fathers, and knowledge of what his religion held, its laws and its limits.",
            "bn": "অন্য দলটি দানটিকে পড়েন নবুওয়াতের আগে দেওয়া বুঝ হিসেবে। তাবারী বলেন, হুকম দিয়ে আল্লাহ বোঝাচ্ছেন দ্বীনের বুঝ ও তার জ্ঞান। তারপর তিনি দুই সূত্রে মুজাহিদের কথা আনেন। ইবন আবী নাজীহের সূত্রে: নবুওয়াতের আগে ফিকহ, আকল ও আমল, অর্থাৎ বুঝ, বুদ্ধি আর সে অনুযায়ী কাজ। ইবন জুরাইজের সূত্রে: নবুওয়াতের আগে ফিকহ ও আমল। আর আনেন ইবন ইসহাকের কথা: আল্লাহ তাঁকে দিলেন নিজের দ্বীন ও পূর্বপুরুষদের দ্বীনের বুঝ, আর সেই দ্বীনে যা আছে, তার শরীয়ত ও সীমারেখার জ্ঞান।"
          },
          {
            "en": "Al-Qurtubi gives hukm as wisdom before prophethood, and records a second view, introduced with qila, that it is understanding in the religion. 'Ilm he gives as understanding, in the words of as-Suddi, and he cites Mujahid for fiqh. Al-Baghawi glosses the pair as understanding, reason and knowledge in the religion, and states the consequence outright: Musa (AS) knew and judged before he was sent as a prophet. The Muyassar makes judgement and knowledge the means by which he knew the rulings of the Shari'a. As-Sa'di says the same of hukm, adds that he judged between people by it, and calls the knowledge abundant. Neither of them speaks to the timing.",
            "bn": "কুরতুবীর কাছে হুকম মানে নবুওয়াতের আগের হিকমত। 'কীলা' দিয়ে তিনি আরেকটি মতও আনেন: দ্বীনের ফিকহ। ইলমকে তিনি সুদ্দীর বক্তব্য অনুযায়ী বলেন বুঝ, আর মুজাহিদের সূত্রে বলেন ফিকহ। বাগাভী জোড়াটির ব্যাখ্যা দেন দ্বীনের ফিকহ, আকল ও ইলম বলে, আর ফলটা সরাসরি বলে দেন: নবী হিসেবে প্রেরিত হওয়ার আগেই মূসা (আঃ) জানতেন এবং বিচার করতেন। মুয়াসসারের মতে হুকম ও ইলম দিয়েই তিনি শরীয়তের বিধান জানতেন। সা'দীও হুকম সম্পর্কে একই কথা বলেন, যোগ করেন যে তা দিয়ে তিনি মানুষের মাঝে বিচারও করতেন, আর ইলমকে বলেন প্রচুর। নবুওয়াতের আগে না পরে, এ প্রশ্নে এ দুজন কিছু বলেন না।"
          },
          {
            "en": "So one name, Mujahid, stands on both sides. In Ibn Kathir he says prophethood. In at-Tabari, with the chains given, he says understanding and practice before prophethood. In al-Qurtubi he says fiqh. We report each as its commentator gives it and do not choose between them. The difference is real, and it should stay a difference. Yet both readings agree on what the verse states outright: the gift came when he had reached his full strength, and it came as a reward.",
            "bn": "ফলে একই নাম, মুজাহিদ, দাঁড়িয়ে আছেন দুই দিকেই। ইবন কাসীরের বর্ণনায় তিনি বলেন নবুওয়াত। তাবারীর সনদসহ বর্ণনায় তিনি বলেন নবুওয়াতের আগের বুঝ ও আমল। কুরতুবীর বর্ণনায় তিনি বলেন ফিকহ। প্রত্যেক তাফসীরকার যেভাবে এনেছেন, আমরা সেভাবেই রাখছি, কোনোটিকে বেছে নিচ্ছি না। মতভেদটা বাস্তব, আর মতভেদ হিসেবেই তা থাকা উচিত। তবে আয়াত সরাসরি যা বলে, তাতে দুই পাঠই একমত: দানটি এসেছিল পূর্ণ শক্তিতে পৌঁছানোর পর, আর এসেছিল প্রতিদান হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Men Who Listened",
          "bn": "যে নয়জন কান পেতে শুনত"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches a detail to the reading of understanding before prophethood. Quoting Muhammad ibn Ishaq, he says the knowledge meant was of what lay in Musa's religion and the religion of his fathers, and that Musa (AS) had nine men of the Banu Isra'il who listened to him, followed his lead and gathered around him. And this, the report adds, was before prophethood. Ibn Ishaq's picture is of a young man whose understanding was already drawing people to him before he was sent.",
            "bn": "নবুওয়াতের আগের বুঝ, এই পাঠের সঙ্গে কুরতুবী একটি তথ্য জুড়ে দেন। মুহাম্মাদ ইবন ইসহাকের কথা উদ্ধৃত করে তিনি বলেন, এখানে জ্ঞান মানে মূসা (আঃ)-এর নিজের দ্বীন ও পূর্বপুরুষদের দ্বীনে যা ছিল, তার জ্ঞান। আর বনী ইসরাঈলের নয়জন মানুষ ছিল, যারা তাঁর কথা শুনত, তাঁকে অনুসরণ করত, তাঁর কাছে এসে জড়ো হতো। বর্ণনাটি যোগ করে, এসব নবুওয়াতের আগের কথা। ইবন ইসহাকের ছবিটা তাই এক তরুণের, যাঁর বুঝ নবী হিসেবে প্রেরিত হওয়ার আগেই মানুষকে তাঁর দিকে টানছিল।"
          },
          {
            "en": "Whether the killing in the next verse came before or after Musa's call is a separate difference, already set out under 28:15, and it is not retold here. What this report adds is quieter: on Ibn Ishaq's account, whatever the gift was, people could see it in him. No commentary we read attaches a hadith to this verse. One thing needs saying plainly. These verses describe the Banu Isra'il and Pharaoh's people in the Egypt of that time, and they license nothing against any people or community living today.",
            "bn": "পরের আয়াতের হত্যাকাণ্ড নবুওয়াতের আগে ঘটেছিল নাকি পরে, সেটা আলাদা এক মতভেদ, যা ২৮:১৫ আয়াতের আলোচনায় আগেই এসেছে। এখানে আর তা বলা হচ্ছে না। এ বর্ণনা যা যোগ করে, তা আরও নিঃশব্দ: ইবন ইসহাকের ভাষ্যে, দানটি যা-ই হোক, মানুষ তা তাঁর মধ্যে দেখতে পাচ্ছিল। আমাদের পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। একটা কথা সোজাসুজি বলা দরকার। এ আয়াতগুলো সেকালের মিসরে বনী ইসরাঈল আর ফেরাউনের লোকদের কথা বলে। আজকের কোনো জাতি বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Repaid for Whose Good?",
          "bn": "কার ইহসানের প্রতিদান?"
        },
        "p": [
          {
            "en": "Wa-kadhalika najzi al-muhsinin: and thus do We reward those who do good. Whose good is meant? At-Tabari reads it as Musa's own. As We rewarded Musa for his obedience to Us, and for his ihsan in being patient with Our command, so We reward each of Our messengers and servants who does good, is patient with Our command, obeys Us and refrains from what We have forbidden. The Muyassar stays close to him: as We rewarded Musa for his obedience and his ihsan, so We reward whoever does good among Our servants.",
            "bn": "ওয়া কাযালিকা নাজযিল মুহসিনীন: আর সৎকর্মশীলদের আমি এভাবেই প্রতিদান দিই। কার সৎকর্মের কথা? তাবারী বলেন, মূসা (আঃ)-এর নিজের। তাঁর ব্যাখ্যায় আল্লাহ যেন বলছেন: মূসাকে যেমন আমি প্রতিদান দিয়েছি আমার আনুগত্যের জন্য, আর আমার হুকুমে সবর করে যে ইহসান সে দেখিয়েছে তার জন্য, তেমনি প্রতিদান দিই আমার প্রত্যেক রাসূল ও বান্দাকে, যে ইহসান করে, আমার হুকুমে সবর করে, আমার আনুগত্য করে, আর যা নিষেধ করেছি তা থেকে বিরত থাকে। মুয়াসসার তাঁর কাছাকাছিই থাকে: মূসাকে যেমন তার আনুগত্য ও ইহসানের প্রতিদান দিয়েছি, তেমনি দিই আমার বান্দাদের মধ্যে যে-ই ইহসান করে, তাকে।"
          },
          {
            "en": "Al-Qurtubi points the phrase somewhere else, to Musa's mother. As We rewarded the mother of Musa, he says, when she surrendered to Allah's command, cast her child into the water and believed Allah's promise, so that We returned her child to her with gifts and rarities while she was safe, and then granted him reason, wisdom and prophethood, so do We reward every doer of good. His reading reaches back to 28:13, where the child is restored to her so that she would know that Allah's promise is true.",
            "bn": "কুরতুবী বাক্যটিকে নিয়ে যান অন্য দিকে, মূসা (আঃ)-এর মায়ের দিকে। তাঁর ব্যাখ্যায়: মূসার মা যখন আল্লাহর হুকুমের কাছে নিজেকে সঁপে দিলেন, সন্তানকে পানিতে ছেড়ে দিলেন, আর আল্লাহর ওয়াদায় বিশ্বাস রাখলেন, তখন আমি তাঁকে যেমন প্রতিদান দিয়েছি, তেমনি প্রতিদান দিই প্রত্যেক সৎকর্মশীলকে। সেই প্রতিদান হলো, সন্তানকে উপহার আর দুর্লভ জিনিসসহ তাঁর কাছে ফিরিয়ে দিয়েছি, আর তিনি ছিলেন নিরাপদ। তারপর সন্তানকে দিয়েছি আকল, হিকমত ও নবুওয়াত। তাঁর এ পাঠ ফিরে যায় ২৮:১৩ আয়াতে, যেখানে শিশুকে মায়ের কাছে ফেরানো হয়, যাতে তিনি জানেন আল্লাহর ওয়াদা সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "In Proportion to Their Ihsan",
          "bn": "ইহসানের মাপে দান"
        },
        "p": [
          {
            "en": "As-Sa'di widens the circle and adds a measure. The muhsinin are those who do good in the worship of Allah and do good to Allah's creation, and to them, he says, We give knowledge and judgement in proportion to their ihsan. He then draws the conclusion for Musa (AS): this shows the completeness of his ihsan. So the commentators divide over whose good the phrase first points to, Musa's or his mother's, and the difference is left as it stands. The four who explain the phrase agree that the rule does not stop with either of them.",
            "bn": "সা'দী বৃত্তটা বড় করেন, সঙ্গে একটা মাপও যোগ করেন। তাঁর মতে মুহসিন তাঁরা, যাঁরা আল্লাহর ইবাদতে ইহসান করেন, আর আল্লাহর সৃষ্টির প্রতিও ইহসান করেন। তাঁদের আমি জ্ঞান ও বিচারবোধ দিই তাঁদের ইহসানের মাপ অনুযায়ী। তারপর মূসা (আঃ)-এর বেলায় তিনি সিদ্ধান্ত টানেন: এ থেকে বোঝা যায়, তাঁর ইহসান ছিল পূর্ণাঙ্গ। ফলে বাক্যটি প্রথমে কার সৎকর্মের দিকে ইঙ্গিত করে, মূসা (আঃ)-এর নাকি তাঁর মায়ের, এ নিয়ে তাফসীরকারেরা ভিন্ন। মতভেদটা যেমন আছে তেমনই থাকুক। যে চারজন বাক্যটির ব্যাখ্যা দিয়েছেন, তাঁরা একমত যে নিয়মটা এ দুজনের কারও কাছে এসে থেমে যায় না।"
          },
          {
            "en": "That agreement is the verse's offer to the reader. Strength arrives with the years, as it did for Musa (AS) and for Yusuf (AS), whatever a person goes on to do with it. Judgement and knowledge, in this verse, arrive as a reward, and as-Sa'di's word for their measure is bi-hasab, according to the good done. On this reading, asking Allah for understanding goes hand in hand with doing good, in worship and to the people around us. The story moves on to the city, to Madyan and to the call, but here it pauses to name what was given and why.",
            "bn": "এই ঐকমত্যই পাঠকের জন্য আয়াতের উপহার। বয়সের সঙ্গে শক্তি আসে, যেমন এসেছিল মূসা (আঃ) ও ইউসুফ (আঃ)-এর জীবনে, মানুষ পরে তা দিয়ে যা-ই করুক। কিন্তু এ আয়াতে বিচারবোধ আর জ্ঞান আসে প্রতিদান হয়ে, আর তার মাপ বোঝাতে সা'দী যে শব্দ ব্যবহার করেন তা হলো বিহাসাব, অর্থাৎ নেক কাজের হিসাব অনুযায়ী। এ পাঠ মানলে, আল্লাহর কাছে বুঝ চাওয়া আর ভালো কাজ করা চলে একসঙ্গে, ইবাদতেও, আশপাশের মানুষের প্রতিও। কাহিনি এরপর এগিয়ে যায় শহরে, মাদইয়ানে, নবুওয়াতের ডাকে। কিন্তু এখানে এক মুহূর্ত থেমে জানিয়ে দেয়, কী দেওয়া হলো আর কেন।"
          }
        ]
      }
    ]
  },
  "28:15": {
    "sections": [
      {
        "h": {
          "en": "A City Caught Off Guard",
          "bn": "যখন শহর অন্যমনস্ক"
        },
        "p": [
          {
            "en": "The story turns on a single moment, and the verse sets its scene with care: Moses entered the city at a time when its people were heedless. At-Tabari names the place as Memphis, Manf, one of the cities of Egypt. The hour he reads as midday, the time of the noon rest, when the markets have shut and the streets stand empty. Ibn Abbas is reported with this reading, and with another as well, that it was the dim hour between the sunset prayer and the night. Qatada and Said ibn Jubayr settle on the midday siesta.",
            "bn": "গোটা কাহিনি ঘুরে দাঁড়ায় একটি মুহূর্তের ওপর, আর আয়াতটি সেই দৃশ্যটা যত্ন করে এঁকে দেয়: মূসা (আঃ) শহরে ঢুকলেন এমন সময়ে যখন সেখানকার লোকেরা অন্যমনস্ক। তাবারী জায়গাটির নাম বলেন মানফ, মিসরের একটি নগর। সময়টা তিনি পড়েন দুপুর বলে, দিনের মাঝামাঝি বিশ্রামের বেলা, যখন বাজার বন্ধ আর পথঘাট ফাঁকা। ইবন আব্বাস থেকে এই বর্ণনা এসেছে, আবার আরেকটিও এসেছে, মাগরিব আর এশার মাঝের আবছা সময়টা। কাতাদা আর সাঈদ ইবন জুবায়ের দুপুরের বিশ্রামের বেলাটাকেই স্থির করেন।"
          },
          {
            "en": "Why come at such an hour? The commentators give three answers, and the verse holds them all. As-Suddi relates that Moses had been raised in Pharaoh's house, dressed as its people dressed and even called the son of Pharaoh; he followed Pharaoh's procession and reached Manf at the hour of rest. Ibn Ishaq has him moving in secret and afraid, having already broken with Pharaoh's religion. Ibn Zayd reads the heedlessness as forgetting: Pharaoh had driven him out, and the years had wiped his name from their minds. The Muyassar adds the plain fact the story rests upon: all of this was before his prophethood.",
            "bn": "এমন সময়ে আসা কেন? তাফসীরকারেরা তিনটি জবাব দেন, আর আয়াতটি তিনটিকেই ধরে রাখে। সুদ্দী বর্ণনা করেন, মূসা (আঃ) বড় হয়েছিলেন ফেরাউনের ঘরে, তাদের মতোই পোশাক পরতেন, এমনকি তাঁকে ফেরাউনের ছেলে বলেও ডাকা হতো; একদিন তিনি ফেরাউনের শোভাযাত্রার পিছু নিলেন আর বিশ্রামের বেলায় মানফে গিয়ে পৌঁছলেন। ইবন ইসহাকের বর্ণনায় তিনি চলছিলেন গোপনে আর ভয়ে ভয়ে, কারণ ফেরাউনের দ্বীন তিনি আগেই ছেড়ে দিয়েছিলেন। ইবন যায়েদ এই অন্যমনস্কতাকে পড়েন ভুলে যাওয়া অর্থে: ফেরাউন তাঁকে বের করে দিয়েছিল, আর বছরের পর বছরে লোকেরা তাঁর নামটাই মন থেকে মুছে ফেলেছিল। মুয়াসসার জুড়ে দেন সেই সোজা কথাটা, যার ওপর পরের আয়াতগুলো দাঁড়িয়ে আছে: এ সবকিছুই নবুয়তের আগের ঘটনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men, Two Sides",
          "bn": "দুই মানুষ, দুই পক্ষ"
        },
        "p": [
          {
            "en": "Inside the quiet city he came upon a scene: and he found there two men fighting. At-Tabari and as-Sa'di gloss the verb as quarrelling and trading blows. One of them, the verse says, was of his faction and the other of his enemy. On who these were the commentators agree. Ibn Abbas, Qatada, as-Suddi and Muhammad ibn Ishaq all read the man of his faction as an Israelite, one of Moses' own people, and the man of his enemy as a Copt, from the people of Pharaoh.",
            "bn": "নিস্তব্ধ শহরের ভেতরে তিনি এক দৃশ্যের মুখোমুখি হলেন: সেখানে দুজন লোককে তিনি মারামারিতে লিপ্ত পেলেন। তাবারী আর সা'দী ক্রিয়াটির অর্থ করেন ঝগড়া আর হাতাহাতি। এদের একজন, আয়াত বলছে, তাঁর দলের আর অন্যজন তাঁর শত্রুপক্ষের। এরা কারা ছিল, তা নিয়ে তাফসীরকারেরা একমত। ইবন আব্বাস, কাতাদা, সুদ্দী আর মুহাম্মদ ইবন ইসহাক সকলেই তাঁর দলের লোকটিকে পড়েন ইসরাইলি বলে, মূসা (আঃ)-এর নিজের সম্প্রদায়ের একজন, আর শত্রুপক্ষের লোকটিকে পড়েন কিবতি বলে, ফেরাউনের লোকদের একজন।"
          },
          {
            "en": "What were they fighting over? Qatada, quoted by al-Qurtubi, says the Copt was trying to press the Israelite into carrying firewood to Pharaoh's kitchen, and the man refused and called out for Moses. Said ibn Jubayr adds that the Copt was a baker for Pharaoh. Al-Baghawi sets the quarrel in its larger frame: by this time no one of Pharaoh's house could wrong an Israelite with impunity, for the children of Israel had gained standing through Moses, whom they knew to be one of their own.",
            "bn": "তারা লড়ছিল কী নিয়ে? কুরতুবীর উদ্ধৃত কাতাদা বলেন, কিবতি লোকটি ইসরাইলিকে জোর করে ফেরাউনের রান্নাঘরে জ্বালানি কাঠ বইতে বাধ্য করতে চাইছিল, আর লোকটি অস্বীকার করে মূসা (আঃ)-কে ডাক দিল। সাঈদ ইবন জুবায়ের যোগ করেন, কিবতি লোকটি ফেরাউনের রুটি বানাত। বাগাভী ঝগড়াটাকে বসান আরও বড় ছবির ভেতরে: ততদিনে ফেরাউনের ঘরের কেউ কোনো ইসরাইলির ওপর জুলুম করে আর পার পেত না, কারণ মূসা (আঃ)-এর সুবাদে বনী ইসরাইল একটা মর্যাদা পেয়ে গিয়েছিল, আর সবাই জানত তিনি তাদেরই একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry for Rescue",
          "bn": "সাহায্যের আর্তি"
        },
        "p": [
          {
            "en": "Then the man from his faction called to him for help against the man from his enemy. The word the Qur'an uses is istighatha, and al-Qurtubi defines it simply as the seeking of rescue and aid. He then states the principle that makes Moses' response more than a brawl: coming to the aid of the wronged, he writes, is a duty binding in every religion and a charge laid upon all peoples, obligatory in all the revealed laws. Moses did not wade into a random fight. He answered a cry raised by the oppressed against his oppressor.",
            "bn": "তখন তাঁর দলের লোকটি শত্রুপক্ষের লোকটির বিরুদ্ধে তাঁর কাছে সাহায্য চাইল। কুরআনের শব্দটি হলো ইসতিগাসা, আর কুরতুবী এর সোজা অর্থ করেন উদ্ধার ও সাহায্য চাওয়া। তারপর তিনি সেই নীতিটি বলে দেন, যার কারণে মূসা (আঃ)-এর সাড়া নিছক হাতাহাতির চেয়ে বড় কিছু হয়ে ওঠে। তিনি লেখেন, মজলুমের পাশে দাঁড়ানো প্রতিটি দ্বীনে অবশ্যকর্তব্য, সব জাতির উপর অর্পিত দায়িত্ব, সব শরীয়তেই ফরজ। মূসা (আঃ) কোনো এলোমেলো মারামারিতে ঝাঁপিয়ে পড়েননি। তিনি সাড়া দিয়েছিলেন জালিমের বিরুদ্ধে মজলুমের আর্তনাদে।"
          },
          {
            "en": "As-Sa'di reads the Israelite's appeal as a sign of something more. That the man turned to Moses at all, he says, shows that Moses had reached a station people feared and from which, as someone close to the royal house, rescue could be hoped for. Al-Baghawi describes Moses' anger rising as the Copt laid hands on the weaker man, for the Copt knew Moses' place among the children of Israel. Moses first told him plainly to let the man go; the Copt answered with a threat, and the quarrel sharpened.",
            "bn": "সা'দী ইসরাইলির এই আবেদনের ভেতরে আরও কিছুর ইশারা দেখেন। তিনি বলেন, লোকটি যে মূসা (আঃ)-এর কাছেই ছুটে গেল, তাতেই বোঝা যায় তিনি তখন এমন অবস্থানে, যাকে লোকে ভয় পেত, আর রাজপরিবারের ঘনিষ্ঠ মানুষ হিসেবে যাঁর কাছে উদ্ধারের আশা করা যেত। বাগাভী বর্ণনা করেন, কিবতি দুর্বল লোকটির গায়ে হাত তুলতেই মূসা (আঃ)-এর রাগ চড়ে গেল; কিবতি জানত বনী ইসরাইলের কাছে মূসা (আঃ)-এর স্থান কোথায়। মূসা (আঃ) প্রথমে তাকে সাফ বললেন লোকটিকে ছেড়ে দিতে; কিবতি জবাব দিল হুমকি দিয়ে, আর ঝগড়াটা তীব্র হয়ে উঠল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Single Blow",
          "bn": "একটিমাত্র আঘাত"
        },
        "p": [
          {
            "en": "So Moses struck him. The verb is wakaza, and Mujahid explains it as a punch with the clenched fist. Qatada preserves a second report, that it was with a staff Moses had in his hand, though most of the chains settle on the fist. Al-Qurtubi gathers a whole cluster of near-synonyms around the word — wakz, lakz, lahz, lahd — and binds them to one meaning: a blow struck with the gathered fist to the chest. Ibn Mas'ud is reported to have read the word as falakazahu, which carries the same sense.",
            "bn": "তখন মূসা (আঃ) তাকে আঘাত করলেন। ক্রিয়াটি হলো ওয়াকাজা, আর মুজাহিদ এর ব্যাখ্যা করেন মুঠো করা হাতের ঘুসি বলে। কাতাদা থেকে আরেকটি বর্ণনা আছে যে আঘাতটা ছিল মূসা (আঃ)-এর হাতের লাঠি দিয়ে, তবে বেশির ভাগ সনদ ঘুসির কথাই বলে। কুরতুবী শব্দটির চারপাশে কাছাকাছি অর্থের একগুচ্ছ শব্দ জড়ো করেন, ওয়াকজ, লাকজ, লাহজ, লাহদ, আর সবগুলোকে এক অর্থে বাঁধেন: মুঠো হাতে বুকে মারা ঘা। ইবন মাসউদ থেকে বর্ণিত আছে, তিনি শব্দটি পড়তেন ফালাকাজাহু, অর্থ একই।"
          },
          {
            "en": "Then he finished him, fa-qada ʿalayhi. As-Sa'di explains that the one blow killed the man, so forceful was it and so great was Moses' strength. But here the commentators grow careful, and their care is the whole weight of the verse. Qatada says it outright: Moses, the prophet of God, did not intend to kill him. Ibn Ishaq says he killed him without meaning to kill him. Al-Qurtubi gives the same: Moses did this not wanting the man dead, intending only to push him off, and the man's life was in the blow.",
            "bn": "তারপর তিনি তাকে শেষ করে ফেললেন, ফাকাদা আলাইহি। সা'দী ব্যাখ্যা করেন, ওই একটি আঘাতেই লোকটি মারা গেল, এতই জোরালো ছিল সেটা আর এতই প্রবল ছিল মূসা (আঃ)-এর শক্তি। কিন্তু এখানে তাফসীরকারেরা সাবধান হয়ে ওঠেন, আর তাঁদের সেই সাবধানতাই আয়াতটির গোটা ভার। কাতাদা সোজাসুজি বলেন: মূসা (আঃ), আল্লাহর নবী, তাকে হত্যা করার ইচ্ছা করেননি। ইবন ইসহাক বলেন, তিনি হত্যা করার ইচ্ছা ছাড়াই তাকে মেরে ফেললেন। কুরতুবীও একই কথা বলেন: মূসা (আঃ) লোকটির মৃত্যু চাননি, কেবল তাকে ঠেলে সরাতে চেয়েছিলেন, আর ওই আঘাতেই প্রাণটা গেল।"
          },
          {
            "en": "Not one of the commentators consulted for this verse reads the death as a killing Moses set out to commit. Al-Baghawi says plainly that Moses regretted it, that killing was never his aim, and relates that he buried the man in the sand. The distinction matters: this was not a deliberate slaying but a single blow, struck in the defense of a man being wronged, that ended in a death he did not will. That is how the mufassirun frame it, with one voice, and it is the frame the rest of the passage keeps.",
            "bn": "তাফসীরকারদের মধ্যে যাঁদের লেখা এই আয়াতের জন্য দেখা হয়েছে, তাঁদের কেউই এই মৃত্যুকে এমন হত্যা বলে পড়েন না, যা মূসা (আঃ) জেনেবুঝে করতে গিয়েছিলেন। বাগাভী সাফ বলেন, মূসা (আঃ) অনুতপ্ত হলেন, হত্যা কখনো তাঁর উদ্দেশ্য ছিল না; আর তিনি জানান, মূসা লোকটিকে বালিতে পুঁতে দিলেন। পার্থক্যটা গুরুত্বপূর্ণ। এটা ইচ্ছাকৃত হত্যা ছিল না। এটা ছিল জুলুমের শিকার এক মানুষকে বাঁচাতে মারা একটিমাত্র ঘা, যা গিয়ে ঠেকল এমন এক মৃত্যুতে, যা তিনি চাননি। মুফাসসিরগণ একসুরে ব্যাপারটা এভাবেই দেখান, আর গোটা অনুচ্ছেদ এই কাঠামোই ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming It Satan's Work",
          "bn": "একে শয়তানের কাজ বলা"
        },
        "p": [
          {
            "en": "Moses looked at what had happened and said, this is from the work of Satan. At-Tabari unfolds the sense: Moses meant that this killing had come about through Satan's prompting, in that he stirred up his anger until he struck the man and the man died of the blow. The Muyassar uses almost the same words, that Satan inflamed his anger until he struck and the man perished. As-Sa'di hears in the phrase Satan's adorning and whispering, the quiet work by which a wrong is made to look like a thing worth doing.",
            "bn": "মূসা (আঃ) যা ঘটে গেল তার দিকে তাকিয়ে বললেন, এ শয়তানের কাজ। তাবারী অর্থটা খুলে দেন: মূসা (আঃ) বোঝাতে চাইলেন, এই হত্যা ঘটেছে শয়তানের প্ররোচনায়; সে তাঁর রাগ এমনভাবে উসকে দিল যে তিনি লোকটিকে মারলেন, আর সেই আঘাতেই লোকটি মারা গেল। মুয়াসসার প্রায় একই কথা বলে: শয়তান তাঁর রাগ এমনভাবে জ্বালিয়ে দিল যে তিনি আঘাত করলেন আর লোকটি প্রাণ হারাল। সা'দী এই কথার ভেতরে শোনেন শয়তানের সাজিয়ে দেখানো আর কুমন্ত্রণার কথা, সেই নীরব কারসাজি, যা দিয়ে একটা অন্যায়কে করার মতো কাজ বলে মনে করানো হয়।"
          },
          {
            "en": "Indeed he is a plain, misleading enemy. At-Tabari reads this as Moses naming Satan for what he is: an open enemy to the children of Adam, leading them from the path of right guidance by dressing ugly deeds in fair colours, and whose enmity has been plain from of old. As-Sa'di notes that Moses felt remorse for what had issued from him. These are the words of a God-fearing man naming the snare he was caught in, not a boast and not a cold confession, but grief reaching at once for its true cause.",
            "bn": "নিশ্চয় সে প্রকাশ্য শত্রু, পথভ্রষ্টকারী। তাবারীর ব্যাখ্যায় মূসা (আঃ) এখানে শয়তানের আসল পরিচয় চিনিয়ে দিচ্ছেন: সে আদম-সন্তানের প্রকাশ্য শত্রু, মন্দ কাজকে সুন্দর রঙে সাজিয়ে তাদের হিদায়াতের পথ থেকে সরিয়ে নেয়, আর তার শত্রুতা বহু আগে থেকেই স্পষ্ট। সা'দী উল্লেখ করেন, যা ঘটে গেল তার জন্য মূসা (আঃ) অনুতপ্ত হলেন। এ এক আল্লাহভীরু মানুষের কথা, যিনি যে ফাঁদে পড়েছিলেন তার নাম ধরে বলছেন। এ কোনো বড়াই নয়, নিছক ঠান্ডা স্বীকারোক্তিও নয়; এ এমন বেদনা, যা সঙ্গে সঙ্গে তার আসল কারণটা খুঁজে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Call Came",
          "bn": "নবুয়তের আগের ঘটনা"
        },
        "p": [
          {
            "en": "The scholars place this whole episode before Moses received prophethood, and the Muyassar says so in as many words. Here a real difference opens among the commentators, and it is worth keeping as a difference. The author of Ma'arif al-Qur'an, following Ibn Ishaq and Ibn Zaid, reads his faction to mean followers who had begun to listen to his call, which would set the killing after he had started to preach. The Muyassar, by contrast, places the entire event before the call came. The commentators consulted here do not resolve this against one another, and neither will we.",
            "bn": "আলেমগণ গোটা ঘটনাটিকে রাখেন মূসা (আঃ)-এর নবুয়ত পাওয়ার আগে, আর মুয়াসসার সে কথা স্পষ্ট ভাষায় বলে দেয়। তবে এখানে তাফসীরকারদের মধ্যে একটা সত্যিকারের মতভেদ আছে, আর সেটাকে মতভেদ হিসেবেই রেখে দেওয়া উচিত। মাআরিফুল কুরআনের লেখক ইবন ইসহাক আর ইবন যায়েদের অনুসরণে 'তাঁর দল' কথাটির অর্থ করেন সেই অনুসারীরা, যারা তাঁর দাওয়াত শুনতে শুরু করেছিল। সে হিসেবে হত্যার ঘটনাটি ঘটে তাঁর দাওয়াত শুরুর পরে। অন্যদিকে মুয়াসসার গোটা ঘটনাটিকে রাখে দাওয়াত আসার আগে। যেসব তাফসীর দেখা হয়েছে, সেগুলো এ প্রশ্নের মীমাংসা করে না, আমরাও করব না।"
          },
          {
            "en": "How then do they weigh the act itself? Al-Hasan, quoted by al-Qurtubi, holds that killing the disbelieving man was not permitted in that moment, for it was a time of restraint from fighting. Ad-Dahhak, also in al-Qurtubi, frames it as a thing done before Moses had been commanded to it. Each of these is a scholar's careful wording, given with his name, and we take none of them as a charge against the prophet's integrity. The Qur'an itself records Moses' own verdict on the deed in the verse that follows, and that is where it belongs.",
            "bn": "তাহলে কাজটিকে তাঁরা কীভাবে বিচার করেন? কুরতুবীর উদ্ধৃত হাসান বসরীর মত: ওই মুহূর্তে কাফির লোকটিকে হত্যা করা জায়েজ ছিল না, কারণ তখন ছিল লড়াই থেকে বিরত থাকার সময়। কুরতুবীতেই দাহহাকের মত আছে: এটা এমন কাজ, যা মূসা (আঃ) আদেশ পাওয়ার আগেই করে ফেলেছিলেন। প্রতিটি কথাই একেকজন আলেমের মেপে বলা কথা, তাঁর নাম ধরেই আনা হয়েছে, আর এর কোনোটিকেই আমরা নবীর চরিত্রের বিরুদ্ধে অভিযোগ হিসেবে নিই না। কাজটির ব্যাপারে মূসা (আঃ)-এর নিজের রায় কুরআন নিজেই লিখে রেখেছে পরের আয়াতে, আর সে রায়ের জায়গা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Chief on That Day",
          "bn": "সেই দিনের নেতা"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari preserves a long hadith, narrated by Abu Hurayra, that reaches back to this very moment. On the Day of Resurrection, the Prophet (ﷺ) said, the crowds will go from prophet to prophet seeking someone to intercede for them before their Lord. They come to Adam, then Noah, then Abraham, and each draws back, naming some matter of his own before the majesty of that Day. When they come to Moses, he says, I killed a soul I was not commanded to kill, and sends them onward. This is in Bukhari, hadith 4712.",
            "bn": "সহীহ বুখারীতে আবু হুরায়রা (রাঃ) থেকে একটি দীর্ঘ হাদিস আছে, যা ঠিক এই মুহূর্তটির কথায় ফিরে আসে। নবী ﷺ বলেছেন, কিয়ামতের দিন মানুষ এক নবীর কাছ থেকে আরেক নবীর কাছে যাবে, খুঁজবে এমন কাউকে, যিনি তাদের রবের কাছে তাদের জন্য সুপারিশ করবেন। তারা আসবে আদম (আঃ)-এর কাছে, তারপর নূহ (আঃ), তারপর ইবরাহীম (আঃ)-এর কাছে। প্রত্যেকেই পিছিয়ে যাবেন, সেই দিনের মহিমার সামনে নিজের কোনো একটি বিষয়ের কথা বলে। তারা যখন মূসা (আঃ)-এর কাছে আসবে, তিনি বলবেন, আমি এমন এক প্রাণ হত্যা করেছি, যাকে হত্যার আদেশ আমাকে দেওয়া হয়নি; আর তাদের অন্যজনের কাছে পাঠিয়ে দেবেন। হাদিসটি বুখারীতে আছে, নম্বর ৪৭১২।"
          },
          {
            "en": "The hadith is not weighing the prophets against one another, and neither should we. Its subject is the terror of a Day when, as the narration says, the Lord's anger is as it has never been and never will be. Before that, even the greatest of God's messengers draw back. Moses' own words name the Memphis killing exactly as the Qur'an does, a soul he was not commanded to take, and he carries it, still, with the humility of a servant who has never set it down. Its authenticity rests on Bukhari's own collection, and needs no raising from us.",
            "bn": "হাদিসটি নবীদের একজনকে আরেকজনের সঙ্গে তুলনা করে ওজন করছে না, আমাদেরও তা করা উচিত নয়। এর বিষয় সেই দিনের ভয়াবহতা, যেদিন, বর্ণনার ভাষায়, রবের ক্রোধ এমন হবে, যেমন আগে কখনো হয়নি, পরেও কখনো হবে না। সেই দিনের সামনে আল্লাহর শ্রেষ্ঠ রাসূলগণও পিছিয়ে যান। মূসা (আঃ) নিজের মুখে মানফের সেই হত্যাকে ঠিক কুরআনের মতোই নাম দেন: এমন এক প্রাণ, যাকে নেওয়ার আদেশ তাঁকে দেওয়া হয়নি। আর এই বোঝা তিনি তখনো বয়ে চলেন এমন এক বান্দার বিনয় নিয়ে, যিনি তা কখনো নামিয়ে রাখেননি। হাদিসটির নির্ভরযোগ্যতার ভিত্তি বুখারীর নিজের সংকলন; আমাদের দিক থেকে তার মান বাড়িয়ে বলার কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Death Permits",
          "bn": "এই মৃত্যু যার অনুমতি দেয়"
        },
        "p": [
          {
            "en": "This verse must not be made to say what it does not say. It reports what happened: a strong man struck once in the defense of someone being wronged, and a man died whom he never meant to kill. It grants no licence to anyone to take a life, to answer a wrong with the fist, or to set himself up as judge and executioner over any living person or community. The verse speaks only of what it names, and it permits nothing against anyone alive. The grief that follows the blow is written into the passage itself.",
            "bn": "এই আয়াতের মুখে এমন কথা বসানো যাবে না, যা সে বলে না। আয়াত শুধু জানায় কী ঘটেছিল: এক শক্তিশালী মানুষ জুলুমের শিকার একজনকে বাঁচাতে একবার আঘাত করলেন, আর এমন একজন মারা গেল, যাকে তিনি কখনো হত্যা করতে চাননি। এ আয়াত কাউকে প্রাণ নেওয়ার অনুমতি দেয় না, ঘুসি দিয়ে অন্যায়ের জবাব দেওয়ার অনুমতি দেয় না, কোনো জীবিত মানুষ বা জনগোষ্ঠীর উপর নিজেকে বিচারক আর জল্লাদ বানিয়ে বসার অনুমতিও দেয় না। আয়াতটি যা বর্ণনা করে কেবল তা-ই বর্ণনা করে, আর জীবিত কারও বিরুদ্ধে কোনো অনুমতি দেয় না। আঘাতের পরের বেদনাটুকু অনুচ্ছেদটির ভেতরেই লেখা আছে।"
          },
          {
            "en": "What it teaches is nearly the opposite of zeal let loose. It shows how close ruin stands to righteous anger, how a single blow can end a single irreplaceable life, and how the enemy's craft is to take a true cause and a strong arm and carry them one strike too far. The response it holds up is Moses' own: not to excuse the wrong, not to lay it on another, but to name it honestly for what it was and to turn, in that very breath, toward the One who forgives.",
            "bn": "আয়াতটি যা শেখায়, তা লাগামছাড়া জোশের প্রায় উল্টো। দেখায়, ন্যায্য রাগের কত কাছে ধ্বংস দাঁড়িয়ে থাকে; একটিমাত্র আঘাতে কীভাবে একটি অপূরণীয় প্রাণ শেষ হয়ে যেতে পারে; আর শত্রুর কারসাজি কীভাবে সত্যিকারের ন্যায্য দাবি আর শক্ত বাহুকে কাজে লাগিয়ে এক ঘা বেশি দূর টেনে নেয়। আয়াত যে জবাবটা সামনে রাখে, তা মূসা (আঃ)-এরই: অন্যায়ের পক্ষে অজুহাত না খোঁজা, দায়টা অন্যের ঘাড়ে না চাপানো, বরং যা ঘটেছে তাকে সোজাসুজি তার আসল নামে ডাকা, আর সেই নিঃশ্বাসেই ফিরে যাওয়া তাঁর দিকে, যিনি ক্ষমা করেন।"
          }
        ]
      }
    ]
  },
  "28:18": {
    "sections": [
      {
        "h": {
          "en": "Morning After the Deed",
          "bn": "ঘটনার পরদিন সকালে"
        },
        "p": [
          {
            "en": "The verse opens the morning after the killing, and its first word sets the mood. Fa-asbaha fi al-madinati kha'ifan: so he became, in the city, afraid. Ibn Kathir reads the fear as fear of the consequence of what he had done. At-Tabari spells it out: Moses (AS) was afraid of his deed, of the soul he had killed, that he would be seized and killed in return for it. He cites Ibn Abbas and as-Suddi to the same effect, that the dread was of being taken. The death itself, the sura has already told us in 28:15, was never intended.",
            "bn": "আয়াতটা শুরু হয় হত্যার পরদিন সকাল দিয়ে, আর প্রথম শব্দটাই মেজাজটা বেঁধে দেয়। ফা-আসবাহা ফিল মাদীনাতি খায়িফা: শহরে তাঁর সকাল হলো ভয়ে ভয়ে। ইবন কাসীর এই ভয়কে পড়েন নিজের কাজের পরিণতির ভয় হিসেবে। তাবারী কথাটা খুলে বলেন: মূসা (আঃ) ভয় পাচ্ছিলেন নিজের কাজের জন্য, যে প্রাণটা তাঁর হাতে গেছে তার জন্য; ভয় ছিল, তাঁকে ধরে এর বদলায় হত্যা করা হবে। একই অর্থে তিনি ইবন আব্বাস ও সুদ্দীর কথা আনেন: ভয়টা ছিল ধরা পড়ার। আর মৃত্যুটা যে কখনো তাঁর উদ্দেশ্য ছিল না, সূরা তা আগেই ২৮:১৫ আয়াতে বলে দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi gathers more than one answer to the question of what, exactly, Moses (AS) feared. On one reading he feared being taken to account for the killed soul and made to pay for it. On a second, he feared that his own people would give him up to save themselves. On a third, the fear named here is fear of God Himself. The verse does not choose among them, and al-Qurtubi lets all three stand side by side, each true to a different layer of the moment.",
            "bn": "মূসা (আঃ) ঠিক কীসের ভয় পাচ্ছিলেন, এই প্রশ্নের একাধিক জবাব কুরতুবী জড়ো করেন। এক পাঠে, তাঁর ভয় ছিল নিহত মানুষটির জন্য তাঁকে পাকড়াও করে এর মাশুল দিতে বাধ্য করা হবে। আরেক পাঠে, তাঁর ভয় ছিল তাঁর নিজের লোকেরাই নিজেদের বাঁচাতে তাঁকে ধরিয়ে দেবে। তৃতীয় পাঠে, এখানে যে ভয়ের কথা, তা খোদ আল্লাহর ভয়। আয়াত এদের কোনোটিকেই বেছে নেয় না, আর কুরতুবী তিনটিকেই পাশাপাশি থাকতে দেন। প্রতিটিই সেই মুহূর্তের আলাদা এক স্তরের সত্য।"
          },
          {
            "en": "As-Sa'di draws the inner logic tighter. Moses (AS) spent the morning afraid and watching, he says, wondering whether Pharaoh's people would come to know of it or not. And the reason he was so exposed, as-Sa'di adds, is that he knew no one among the Israelites would dare a thing like this except him. The very boldness that had come to the aid of the weak now made him the one obvious suspect. Fear here is not the fear of a guilty conscience inventing a crime; it is the ordinary human reckoning with a danger that is genuinely closing in.",
            "bn": "সাদী ভেতরের যুক্তিটা আরও আঁটসাঁট করে দেন। তিনি বলেন, মূসা (আঃ) সকালটা কাটালেন ভয়ে আর সতর্ক চোখে, এই ভেবে যে ফেরাউনের লোকেরা বিষয়টা টের পাবে কিনা। আর তিনি যে এতটা অরক্ষিত ছিলেন তার কারণ, সাদী যোগ করেন, তিনি জানতেন বনী ইসরাঈলের ভেতরে তাঁকে ছাড়া আর একজনও এমন কাজে সাহস করত না। যে সাহসটা দুর্বলের পাশে দাঁড়িয়েছিল, সেটাই এখন তাঁকে বানিয়ে দিল একমাত্র স্পষ্ট সন্দেহভাজন। এখানকার ভয় কোনো অপরাধী বিবেকের বানানো অপরাধের ভয় নয়। এ হল সত্যি সত্যি ঘনিয়ে আসা এক বিপদের মুখে স্বাভাবিক মানবিক হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Was Watching For",
          "bn": "কীসের অপেক্ষায় মূসা"
        },
        "p": [
          {
            "en": "If the first word named his state, the second names his posture. Yataraqqab: on the watch. Al-Baghawi reads it as awaiting something bad, and defines taraqqub itself as the expectation of the disliked, the braced waiting of someone who knows a blow may land. He cites al-Kalbi that Moses (AS) was waiting to see when he would be seized for the deed. This is not idle looking around; it is the vigilance of a man who expects the worst and is counting the hours until it arrives.",
            "bn": "প্রথম শব্দটা যদি তাঁর অবস্থার কথা বলে, দ্বিতীয়টা বলে তাঁর ভঙ্গির কথা। ইয়াতারাক্কাব, মানে সজাগ চোখে নজর রাখা। বাগভী এর অর্থ করেন মন্দ কিছুর অপেক্ষা, আর তারাক্কুব শব্দের অর্থ বলেন অপছন্দের কিছুর প্রতীক্ষা: এমন কারও টানটান অপেক্ষা, যে জানে যেকোনো মুহূর্তে আঘাত নেমে আসতে পারে। তিনি কালবীর কথা আনেন: মূসা (আঃ) অপেক্ষায় ছিলেন, কখন এই কাজের জন্য তাঁকে ধরা হয়। এটা অলসভাবে এদিক-ওদিক তাকানো নয়। এ এমন মানুষের সজাগ থাকা, যে সবচেয়ে খারাপটাই আশা করছে, আর তা আসা পর্যন্ত ঘণ্টা গুনছে।"
          },
          {
            "en": "The commentators fill in exactly what that watching looked for. Al-Qurtubi reports Sa'id ibn Jubayr that yataraqqab means he kept glancing about out of fear, and others that he was awaiting the search, listening for whatever people were saying. Qatadah reads it as awaiting the pursuit, the hunt he knew would come. At-Tabari and the Muyassar settle on the news: Moses (AS) was waiting to hear what the city would make of his affair and of the man who had died. One image is of darting eyes; the other, of a straining ear.",
            "bn": "সেই নজর ঠিক কী খুঁজছিল, তাফসীরকারেরা তা খুলে বলেন। কুরতুবী সাঈদ ইবন জুবায়েরের কথা আনেন: ইয়াতারাক্কাব মানে তিনি ভয়ে বারবার এদিক-ওদিক তাকাচ্ছিলেন। অন্যদের মতে তিনি তল্লাশির অপেক্ষায় ছিলেন, লোকে কী বলছে কান পেতে শুনছিলেন। কাতাদার অর্থ: ধাওয়ার অপেক্ষা, যে ধাওয়া আসবেই বলে তিনি জানতেন। তাবারী আর মুয়াসসার থিতু হন খবরের উপর: মূসা (আঃ) শুনতে চাইছিলেন, তাঁর ঘটনা আর মারা যাওয়া লোকটিকে নিয়ে শহর কী বলে। একটি ছবি অস্থির চোখের, আরেকটি খাড়া কানের।"
          },
          {
            "en": "Al-Qurtubi notes a smaller ambiguity that colours the whole scene. The verb asbaha can simply mean became, so that the sense is: once he had killed, he became afraid. Or it can keep its root meaning, to enter the morning, so that the verse places us at dawn of the day after. Either way, the night between has done its work. A man who struck in a sudden rush of help now sits in the cold light of what followed, no longer acting but waiting.",
            "bn": "কুরতুবী একটা ছোট্ট দ্ব্যর্থতার দিকে নজর দেন, যা গোটা দৃশ্যটাকে রঙ দিয়ে দেয়। 'আসবাহা' ক্রিয়াটা স্রেফ 'হয়ে গেল' বোঝাতে পারে, তখন অর্থ দাঁড়ায়, খুন করার পর তিনি ভীত হয়ে পড়লেন। আবার এটা মূল অর্থ ধরে রাখতে পারে, মানে সকালে পৌঁছানো, তখন আয়াত আমাদের বসায় পরদিনের ভোরে। যেভাবেই হোক, মাঝের রাতটা তার কাজ সেরে ফেলেছে। যে মানুষটা হঠাৎ সাহায্যের ঝোঁকে হাত চালিয়েছিল, সে এখন বসে আছে তার পরিণামের ঠান্ডা আলোয়, আর কিছু করছে না, শুধু অপেক্ষা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Is Not a Fault",
          "bn": "ভয় মানেই দোষ নয়"
        },
        "p": [
          {
            "en": "This is the place to be careful. Al-Qurtubi's opening point was precisely that the prophets of God feel fear, said against those who imagined fear beneath them, and that such fear takes nothing away from a prophet's knowledge of his Lord or his trust in Him. Fear is a human weather, not a verdict on faith. Moses (AS) is not shown here as a man eaten by guilt over a crime; the death, the sura has said, was unintended, and his turning to God was already answered in 28:16.",
            "bn": "এখানেই সাবধান থাকা দরকার। কুরতুবীর প্রথম কথাটাই ছিল এই যে আল্লাহর নবীরাও ভয় পান। কথাটা তিনি বলেছিলেন তাদের জবাবে, যারা ভাবত ভয় নবীদের মর্যাদার সঙ্গে যায় না। আর এই ভয় নবীর রবকে চেনা বা তাঁর উপর ভরসা থেকে কিছুই কমায় না। ভয় মানুষের স্বভাবের একটা অবস্থা মাত্র, ঈমানের উপর রায় নয়। মূসা (আঃ)-কে এখানে এমন মানুষ হিসেবে দেখানো হয়নি, যাকে অপরাধের গ্লানি কুরে খাচ্ছে। সূরা বলেছে, মৃত্যুটা ইচ্ছাকৃত ছিল না, আর আল্লাহর দিকে তাঁর ফিরে যাওয়ার জবাব ২৮:১৬ আয়াতেই এসে গেছে।"
          },
          {
            "en": "There is a quiet teaching in that. A believer can be genuinely afraid and genuinely reliant on God at the same time; the two do not cancel. Moses (AS) had already said, my Lord, I have wronged myself, so forgive me, and had been forgiven, and had vowed in 28:17 never again to back a wrongdoer. Yet the morning still comes heavy. Being right with God does not always lift the earthly weight of what has happened; it changes who you carry it with. The fear is real, and so is the One he had just turned to.",
            "bn": "এর ভেতরে চুপচাপ একটা শিক্ষা আছে। একজন মুমিন সত্যিই ভয় পেতে পারেন, আবার একই সঙ্গে সত্যিই আল্লাহর উপর ভরসা রাখতে পারেন। একটি আরেকটিকে বাতিল করে না। মূসা (আঃ) আগেই বলেছেন, হে আমার রব, আমি নিজের উপর জুলুম করেছি, আমাকে ক্ষমা করুন; তিনি ক্ষমাও পেয়েছেন, আর ২৮:১৭ আয়াতে প্রতিজ্ঞা করেছেন, আর কখনো কোনো অপরাধীর সহায় হবেন না। তবু সকালটা ভারী হয়েই আসে। আল্লাহর সঙ্গে হিসাব ঠিক হয়ে গেলেও ঘটে যাওয়া ঘটনার দুনিয়াবি বোঝা সবসময় নেমে যায় না। বদলায় কেবল এটুকু: বোঝাটা আপনি কাকে সঙ্গে নিয়ে বইছেন। ভয় সত্যি, আর যাঁর দিকে তিনি এইমাত্র ফিরেছেন, তিনিও সত্যি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Voice Again",
          "bn": "আবার সেই একই ডাক"
        },
        "p": [
          {
            "en": "Into this braced morning the story springs its surprise. Fa-idha, and all at once, the one who had sought his aid the day before is crying out to him again. At-Tabari, citing Qatadah, notes that istinsar, seeking victory, and istisrakh, crying for rescue, are one and the same act here; and on the authority of Ikrimah, that the man calling out today is the very man Moses (AS) had helped yesterday. Al-Qurtubi explains istisrakh from the root of a loud cry: the one begging rescue shouts and raises his voice for help.",
            "bn": "এই টানটান সকালেই কাহিনি তার চমকটা ছুঁড়ে দেয়। ফা-ইযা, মানে ঠিক তখনই, গতকাল যে লোকটি তাঁর সাহায্য চেয়েছিল সে আবার তাঁকে ডেকে চীৎকার করছে। তাবারী কাতাদার সূত্রে বলেন, এখানে ইসতিনসার, মানে জয় চাওয়া, আর ইসতিসরাখ, মানে উদ্ধারের জন্য চীৎকার, একই কাজ। আর ইকরিমার সূত্রে বলেন, আজ যে লোকটি ডাক দিচ্ছে, সে ঠিক সেই লোক যাকে মূসা (আঃ) গতকাল সাহায্য করেছিলেন। কুরতুবী ইসতিসরাখ শব্দটির অর্থ বের করেন জোর চীৎকারের ধাতু থেকে, উদ্ধার-প্রার্থী লোকটি সাহায্যের জন্য চ্যাঁচায় আর গলা চড়ায়।"
          },
          {
            "en": "Al-Qurtubi adds a detail about the fight itself: the Israelite was now grappling with a second Coptic whom he meant to overpower and press into his service. Whatever the rights of the first quarrel, this was a man who went looking for trouble and expected Moses (AS) to come bail him out of it. At-Tabari pictures Moses passing through the streets, still watching for news of his deed, when he comes upon the same companion locked in combat once more. The pattern, not the single incident, is what the next word will name.",
            "bn": "কুরতুবী ঝগড়াটা নিয়ে একটা খুঁটিনাটি যোগ করেন: সেই ইসরাঈলি লোকটি এবার আরেক কিবতির সঙ্গে হাতাহাতি করছিল, যাকে সে কাবু করে নিজের কাজে খাটাতে চাইছিল। আগের ঝগড়ায় তার হক যা-ই থাকুক, এ ছিল এমন একজন, যে ঝামেলা খুঁজে বেড়ায় আর আশা করে মূসা (আঃ) এসে তাকে তা থেকে ছাড়িয়ে নেবেন। তাবারী ছবিটা আঁকেন এভাবে: মূসা (আঃ) গলি দিয়ে যাচ্ছেন, তখনো নিজের কাজের খবরের জন্য সতর্ক, এমন সময় সেই একই সঙ্গীকে আবার লড়াইয়ে জড়িয়ে থাকতে দেখলেন। পরের শব্দটা নাম দেবে একটিমাত্র ঘটনার নয়, এই বারবার ঘটে চলা ধারাটার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Manifest Ghawiyy",
          "bn": "গাবী মুবীন কথাটির অর্থ"
        },
        "p": [
          {
            "en": "Innaka la-ghawiyyun mubin: indeed you are a manifest ghawi. The commentators turn the word over. At-Tabari reads it as a man of plain error, one whose misguidance has shown itself by his fighting a man yesterday and another today. Ibn Kathir has manifest in misguidance and full of mischief. As-Sa'di reads evident in misguidance, open in his recklessness. The Muyassar keeps it blunt: abundant in error, plain in his straying. Across all of them the charge is not against a single act but against a settled, visible habit of stirring up harm.",
            "bn": "ইন্নাকা লাগাবিয়্যুন মুবীন, মানে তুমি তো স্পষ্ট এক গাবী। তাফসীরকারেরা শব্দটাকে নানা দিক থেকে উল্টেপাল্টে দেখেন। তাবারীর অর্থে, সে স্পষ্ট গোমরাহ এক মানুষ, যার গোমরাহি নিজেই ধরা পড়ে গেছে: কাল একজনের সঙ্গে লড়েছে, আজ আরেকজনের সঙ্গে। ইবন কাসীরের কাছে এর অর্থ গোমরাহিতে স্পষ্ট, ফ্যাসাদে ভরা। সাদীর অর্থ গোমরাহিতে স্পষ্ট, বেপরোয়াপনায় খোলামেলা। মুয়াসসার কথাটা রাখে সোজাসাপ্টা: গোমরাহিতে ভরপুর, পথভ্রষ্টতায় স্পষ্ট। সবার কাছেই অভিযোগটা কোনো একটি কাজের বিরুদ্ধে নয়, বরং ঝামেলা বাধানোর এক পাকা, চোখে-পড়া অভ্যাসের বিরুদ্ধে।"
          },
          {
            "en": "Al-Qurtubi widens the range further. Ghawi can mean the loser who comes away empty-handed, since the man keeps picking fights with an opponent he cannot overpower. It can mean a plain misleader, a mughwi, one who drags others into ruin; grammatically ghawi is built like wajeea and aleem, where the form carries an active sense. On this reading Moses (AS) is telling him: I killed a man yesterday on your account, and today you call me to another. The word lands as both a diagnosis and a refusal.",
            "bn": "কুরতুবী অর্থের পরিসর আরও বাড়িয়ে দেন। 'গাবী' মানে হতে পারে সেই ব্যর্থ লোক, যে খালি হাতে ফেরে, কারণ সে বারবার এমন লোকের সঙ্গে ঝগড়া বাধায়, যাকে সে কাবু করতে পারে না। আবার মানে হতে পারে স্পষ্ট পথভ্রষ্টকারী, মুগবী, যে অন্যদের টেনে ধ্বংসে নামায়। ব্যাকরণে 'গাবী' শব্দের গড়ন 'ওয়াজী' আর 'আলীম'-এর মতো, যেখানে এই রূপটা কর্তার অর্থ দেয়। এই পাঠে মূসা (আঃ) তাকে বলছেন, তোমার কারণে কাল একটা লোককে মেরে ফেললাম, আর আজ তুমি আমাকে আরেকজনের দিকে ডাকছ। শব্দটা একসঙ্গে দোষ ধরিয়ে দেয়, আবার সাফ না-ও বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was He Addressing",
          "bn": "কাকে বললেন মূসা"
        },
        "p": [
          {
            "en": "To whom is this said? Most of the commentators hear it addressed to the Israelite himself, the man of Moses's own faction. At-Tabari, Ibn Kathir, as-Sa'di and the Muyassar all take the rebuke as spoken to the one who kept crying for help: you fought a man yesterday and you are fighting another today, and your troublemaking is now plain. Al-Baghawi reports this as the reading of the majority and calls it the sounder one. On this view Moses (AS) turns and names the fault of the very person he is being asked to defend.",
            "bn": "কথাটা কাকে বলা হলো? বেশিরভাগ তাফসীরকারের মতে কথাটা বলা হয়েছিল ওই ইসরাঈলি লোকটিকেই, মূসার নিজের দলের মানুষকে। তাবারী, ইবন কাসীর, সাদী আর মুয়াসসার সবাই ধরেন, এই ভর্ৎসনা সেই লোকের উদ্দেশে, যে বারবার সাহায্যের জন্য চীৎকার করছিল: কাল একজনের সঙ্গে লড়েছ, আজ আরেকজনের সঙ্গে লড়ছ, তোমার ফ্যাসাদ এখন স্পষ্ট। বাগভী জানান, এটাই বেশিরভাগ আলিমের মত, আর একেই তিনি বেশি সঠিক বলেন। এই পাঠে মূসা (আঃ) ঘুরে দাঁড়িয়ে ঠিক সেই লোকটিরই দোষ ধরিয়ে দেন, যাকে রক্ষা করার জন্য তাঁকে ডাকা হচ্ছে।"
          },
          {
            "en": "A second reading keeps the words for the Coptic. Al-Qurtubi cites al-Hasan that Moses (AS) said it to the Copt, for his trying to force the Israelite into his service; al-Baghawi too records a view that the rebuke fell on the Copt, you are a manifest ghawi by your wrongdoing, though he judges the first reading sounder and held by more. The Qur'an leaves the pronoun open. Either way the sentence refuses to simply pick a side, which is the point the verse is quietly pressing.",
            "bn": "আরেকটি পাঠে কথাগুলো কিবতির উদ্দেশে। কুরতুবী হাসান বসরীর সূত্রে আনেন, মূসা (আঃ) কথাটা বলেছিলেন কিবতিকে, কারণ সে ইসরাঈলি লোকটিকে জোর করে নিজের কাজে খাটাতে চাইছিল। বাগভীও একটি মত লিখে রাখেন যে ভর্ৎসনাটা ছিল কিবতির উপর: তোমার জুলুমের কারণে তুমি তো স্পষ্ট এক গাবী। তবে তিনি প্রথম পাঠকেই বেশি সঠিক আর বেশি আলিমের মত বলে রায় দেন। কুরআন সর্বনামটা খোলা রেখে দেয়। যেভাবেই পড়ি, বাক্যটা চোখ বুজে একটা পক্ষ নিতে রাজি নয়, আর আয়াত চুপচাপ ঠিক এই কথাটাই বোঝাতে চাইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice Without a Side",
          "bn": "পক্ষপাতহীন ন্যায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the rebuke against the vow just made. Having said in 28:17 that he would never again be a helper to wrongdoers, Moses (AS) now sees the second quarrel prove that the man he had defended was himself a troublemaker, and so he refuses to be dragged in again. Ma'arif draws two rulings from the sequence: that an oppressed person should be helped even if he is a sinner, and that it is never right to back an oppressor in his wrong. The first duty does not cancel the second.",
            "bn": "মাআরিফুল কুরআন এই ভর্ৎসনাকে মিলিয়ে পড়ে ঠিক আগের প্রতিজ্ঞার সঙ্গে। ২৮:১৭ আয়াতে মূসা (আঃ) বলেছিলেন, তিনি আর কখনো অন্যায়কারীদের সাহায্যকারী হবেন না। এখন দ্বিতীয় ঝগড়াটাই দেখিয়ে দিল, যাকে তিনি আগে রক্ষা করেছিলেন সে নিজেই একজন ঝামেলাবাজ। তাই তিনি আর এতে জড়াতে রাজি নন। এই ঘটনাক্রম থেকে মাআরিফ দুটি হুকুম বের করে: মজলুমকে সাহায্য করতে হবে, সে গুনাহগার হলেও; আর জালিমের অন্যায়ে তার পক্ষ নেওয়া কখনো ঠিক নয়। প্রথম দায়িত্ব দ্বিতীয়টাকে বাতিল করে না।"
          },
          {
            "en": "This is the heart of the verse's lesson. A believer's sense of right is not tribal. Loyalty to your own people, your family, your group, does not mean defending whatever they do; it means being the first to tell them when they are wrong. Moses (AS) does not disown the Israelite as an enemy, nor does he lend him his hand a second time. He names the fault plainly and withholds the help that would feed it. To rebuke someone on your own side is harder than to condemn an outsider, and far more just.",
            "bn": "এখানেই আয়াতের শিক্ষার আসল কথা। মুমিনের ন্যায়বোধ গোত্র দেখে চলে না। নিজের লোক, নিজের পরিবার, নিজের দলের প্রতি টান মানে এই নয় যে তারা যা-ই করুক, তা আগলে রাখতে হবে। বরং এর মানে, তারা ভুল করলে সবার আগে আপনিই সেটা তাদের মুখের উপর বলবেন। মূসা (আঃ) ইসরাঈলি লোকটিকে শত্রু বলে ত্যাগও করেন না, আবার দ্বিতীয়বার তার দিকে হাতও বাড়ান না। তিনি সাফ সাফ দোষটা ধরিয়ে দেন, আর যে সাহায্য পেলে দোষটা আরও বাড়ত, তা আটকে দেন। নিজের পক্ষের কাউকে ভর্ৎসনা করা বাইরের কাউকে দোষ দেওয়ার চেয়ে কঠিন, আর ঢের বেশি ন্যায্য।"
          },
          {
            "en": "A hadith in Sahih al-Bukhari, number 2444, puts the same principle in the Prophet's own words. Narrated Anas, that Allah's Messenger (peace be upon him) said, Help your brother, whether he is an oppressor or he is an oppressed one. The people asked, O Messenger of Allah, it is right to help him if he is oppressed, but how should we help him if he is an oppressor? He said, By preventing him from oppressing others. To restrain a brother's wrong is itself a way of helping him, and it is exactly what Moses (AS) did.",
            "bn": "সহিহ বুখারীর ২৪৪৪ নম্বর হাদিসে একই নীতি এসেছে নবী ﷺ-এর নিজের মুখে। আনাস (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন, তোমার ভাইকে সাহায্য করো, সে জালিম হোক বা মজলুম। সাহাবিরা জিজ্ঞেস করলেন, হে আল্লাহর রাসূল, মজলুম হলে তো তাকে সাহায্য করা ঠিক, কিন্তু জালিম হলে তাকে কীভাবে সাহায্য করব? তিনি বললেন, তাকে জুলুম করা থেকে ঠেকিয়ে। ভাইয়ের অন্যায় আটকে দেওয়াও তাকে সাহায্য করারই একটা পথ, আর মূসা (আঃ) ঠিক এটাই করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant Against Anyone",
          "bn": "কারও বিরুদ্ধে ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This passage speaks of a specific people in a specific history, the ruling Egyptians of Pharaoh's order who held the Israelites down, and of one man who died in a single fight. The verse records what the account records, and it licenses nothing against any living person, family or community today. No one may read the word enemy here as a verdict on a nation, a people or a neighbour of ours. The story is a mirror held up to the believer's own conduct, not a weapon handed to him against anyone else.",
            "bn": "একটা কথা সাফ বলে রাখা দরকার। এই অংশটি এক নির্দিষ্ট ইতিহাসের এক নির্দিষ্ট জাতির কথা বলছে: ফেরাউনের শাসনের সেই মিসরীয় শাসকশ্রেণি, যারা বনী ইসরাঈলকে দাবিয়ে রেখেছিল। আর বলছে একটিমাত্র মারামারিতে মারা যাওয়া এক ব্যক্তির কথা। ঘটনায় যা ঘটেছিল, আয়াত শুধু সেটুকুই জানায়। আজকের কোনো জীবিত মানুষ, পরিবার বা জনগোষ্ঠীর বিরুদ্ধে এটা কোনো কিছুরই অনুমতি দেয় না। এখানকার 'শত্রু' শব্দটাকে কেউ কোনো জাতি, কোনো সম্প্রদায় বা আমাদের কোনো প্রতিবেশীর উপর রায় বানিয়ে পড়তে পারে না। এই কাহিনি মুমিনের সামনে ধরা এক আয়না, যাতে সে নিজের আচরণ দেখে। অন্য কারও বিরুদ্ধে তার হাতে তুলে দেওয়া অস্ত্র নয়।"
          },
          {
            "en": "Read on its own, the verse is all tension and no resolution. Moses (AS) is exposed, his nerves raw, and now a quarrel pulls at him again; the scene is deliberately left taut. What the city will do with its suspicion, and where this second confrontation leads, the verses that follow will tell. For the reader the lesson is already complete: in the worst of mornings, with fear pressing and loyalties tugging, keep your justice clear-eyed, refuse to feed a wrong even when it wears a familiar face, and carry the dread you cannot shake to the God who had already heard you.",
            "bn": "শুধু এই আয়াতটুকু পড়লে পুরোটাই উত্তেজনা, কোনো সমাধান নেই। মূসা (আঃ) ধরা পড়ার মুখে, স্নায়ু ছিঁড়ে যাওয়ার দশা, আর এর মধ্যেই আরেকটা ঝগড়া তাঁকে টেনে নিতে চাইছে। দৃশ্যটা ইচ্ছে করেই টানটান রেখে দেওয়া হয়েছে। শহরের লোকেরা তাদের সন্দেহ নিয়ে কী করবে, এই দ্বিতীয় সংঘর্ষ কোথায় গিয়ে দাঁড়াবে, তা জানাবে পরের আয়াতগুলো। কিন্তু পাঠকের জন্য শিক্ষাটা এখানেই পূর্ণ। সবচেয়ে খারাপ সকালেও, ভয় যখন চেপে ধরে আর আপনজনের টান যখন এদিক-ওদিক টানে, নিজের ন্যায়বোধকে পরিষ্কার রাখুন। অন্যায় চেনা মুখ নিয়ে এলেও তাকে প্রশ্রয় দেবেন না। আর যে ভয় কিছুতেই কাটছে না, তা নিয়ে যান সেই আল্লাহর কাছে, যিনি আগেই আপনার ডাক শুনেছেন।"
          }
        ]
      }
    ]
  },
  "28:20": {
    "sections": [
      {
        "h": {
          "en": "From the Farthest End",
          "bn": "শহরের শেষ মাথা থেকে"
        },
        "p": [
          {
            "en": "Wa-ja'a rajulun min aqsa al-madinati yas'a: and a man came from the farthest end of the city, hurrying. The verse follows straight on from the second quarrel of 28:19, where a shouted question let slip who had been behind the death of the day before. From here the story turns on speed. The city's leaders are deciding what to do with Musa (AS), and he does not yet know it. Between their decision and its execution, the Qur'an sets one person on the move.",
            "bn": "ওয়া জাআ রাজুলুম মিন আকসাল মাদীনাতি ইয়াসআ: আর শহরের শেষ প্রান্ত থেকে এক লোক ছুটে এল। আয়াতটি আসে ঠিক ২৮:১৯-এর দ্বিতীয় ঝগড়ার পরপরই। সেখানে চিৎকার করে বলা এক প্রশ্নে ফাঁস হয়ে যায়, আগের দিনের মৃত্যুর পেছনে কে ছিলেন। এখান থেকে কাহিনির সবকিছু নির্ভর করে গতির উপর। শহরের নেতারা মূসা (আঃ)-কে নিয়ে কী করবে তা ঠিক করছে, আর তিনি তখনো কিছুই জানেন না। তাদের সিদ্ধান্ত আর তা কার্যকর হওয়ার মাঝখানে কুরআন একজন মানুষকে পথে নামিয়ে দেয়।"
          },
          {
            "en": "At-Tabari glosses aqsa al-madina as the far end of Pharaoh's city, and al-Baghawi as its last part. The man comes, that is, from the edge, a long way from where the quarrel took place. The Qur'an calls him simply rajulun, a man, with no name, no family and no office. His whole presence in the verse is an errand: he arrives, speaks three short sentences, and leaves the text.",
            "bn": "তাবারী আকসাল মাদীনার ব্যাখ্যা দেন ফেরাউনের শহরের শেষ প্রান্ত, আর বাগাভী বলেন শহরের একেবারে শেষ অংশ। অর্থাৎ লোকটি এসেছে কিনারা থেকে, ঝগড়ার জায়গা থেকে অনেক দূর থেকে। কুরআন তাকে শুধু রাজুল বলেছে, একজন লোক। তার নাম নেই, বংশ নেই, পদও নেই। আয়াতে তার পুরো উপস্থিতি একটা কাজকে ঘিরে। সে আসে, ছোট তিনটি বাক্য বলে, তারপর আয়াত থেকে সরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Secret Got Out",
          "bn": "গোপন কথা যেভাবে ছড়াল"
        },
        "p": [
          {
            "en": "At-Tabari opens his comment by explaining how the city came to know. It is reported, he says, that someone overheard the Israelite's words, spread them and told the dead man's people. Then Pharaoh sought Musa (AS) and ordered him killed, and once he had ordered it, a man came to Musa with the news and advised him to leave Egypt, the land of Pharaoh and his people.",
            "bn": "তাবারী তাঁর আলোচনা শুরু করেন শহর কীভাবে জানল তা দিয়ে। বর্ণিত আছে, তিনি বলেন, কেউ ইসরাইলি লোকটির কথা শুনে ফেলে, তা ছড়িয়ে দেয় আর নিহত ব্যক্তির লোকদের জানিয়ে দেয়। তখন ফেরাউন মূসা (আঃ)-কে খুঁজতে থাকে এবং তাঁকে হত্যার হুকুম দেয়। হুকুম জারি হওয়ার পর এক লোক মূসা (আঃ)-এর কাছে খবর নিয়ে আসে, আর তাঁকে মিসর ছেড়ে যাওয়ার পরামর্শ দেয়, যে মিসর ফেরাউন ও তার কওমের দেশ।"
          },
          {
            "en": "Their reports differ only in detail. In a report from Ibn Abbas, the Pharaonic man who had been fighting the Israelite went back to his people and told them what he had heard, and Pharaoh sent out the slaughterers to kill Musa (AS). Qatadah says the Copt, the enemy of both men, informed them, and so the chiefs conferred to kill him. As-Suddi has the Copt disclose that Musa was the killer, and Pharaoh command: seize him.",
            "bn": "তাঁদের বর্ণনায় পার্থক্য শুধু খুঁটিনাটিতে। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় আছে, যে ফেরাউনি লোকটি ইসরাইলির সঙ্গে লড়ছিল, সে নিজের লোকদের কাছে ফিরে গিয়ে যা শুনেছিল তা বলে দেয়। তখন ফেরাউন মূসা (আঃ)-কে হত্যা করতে জল্লাদদের পাঠায়। কাতাদা বলেন, দুজনেরই শত্রু সেই কিবতি তাদের জানায়, ফলে নেতারা তাঁকে হত্যার পরামর্শে বসে। সুদ্দীর বর্ণনায় কিবতি ফাঁস করে দেয় যে খুনটা মূসাই করেছেন, আর ফেরাউন হুকুম দেয়: ওকে ধরো।"
          },
          {
            "en": "A report through Abu Bakr ibn Abdullah from his companions sharpens the point: had the Copt not heard it from the Israelite, no one would have known. Ma'mar and Ibn Jurayj say only that an enemy standing nearby overheard and spread it. The commentators, in other words, trace the danger to one unguarded sentence. The verse itself says nothing of how the news travelled. It begins at the moment someone who cared heard it too.",
            "bn": "আবু বকর ইবন আব্দুল্লাহ তাঁর সঙ্গীদের থেকে যে বর্ণনা দেন, তাতে কথাটা আরও স্পষ্ট: কিবতি যদি ইসরাইলির মুখ থেকে না শুনত, কেউই জানতে পারত না। মা'মার আর ইবন জুরাইজ শুধু এটুকু বলেন যে কাছে দাঁড়ানো এক শত্রু শুনে ফেলে কথাটা ছড়িয়ে দেয়। অর্থাৎ তাফসীরকারেরা পুরো বিপদের উৎস খুঁজে পান একটি বেখেয়াল বাক্যে। খবর কীভাবে ছড়াল, আয়াত নিজে তা বলে না। আয়াত শুরু হয় ঠিক সেই মুহূর্তে, যখন মূসা (আঃ)-এর জন্য দরদ রাখে এমন একজনও খবরটা শুনে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nearer Way Through Town",
          "bn": "শহরের ভেতর দিয়ে কাছের পথ"
        },
        "p": [
          {
            "en": "Ibn Abbas's report, as at-Tabari gives it, also explains how one man could get ahead of an armed party. The slaughterers took the main road, not worried that Musa (AS) might slip away from them. The man of Musa's party was at the far end of the city, and he cut across by a nearer way until he was ahead of them, reached Musa and told him the news. Al-Baghawi tells it the same way: he took a near road and got there first.",
            "bn": "তাবারীর উদ্ধৃত ইবন আব্বাস (রাঃ)-এর বর্ণনা এটাও বুঝিয়ে দেয়, একজন মানুষ কীভাবে একটা সশস্ত্র দলকে পেছনে ফেলল। জল্লাদেরা বড় রাস্তা ধরেছিল। মূসা (আঃ) তাদের হাত ফসকে যেতে পারেন, এমন কোনো দুশ্চিন্তা তাদের ছিল না। মূসা (আঃ)-এর দলের সেই লোকটি ছিল শহরের শেষ প্রান্তে। সে কাছের এক পথ ধরে রাস্তা সংক্ষেপ করে, তাদের আগে পৌঁছে যায় আর মূসা (আঃ)-কে খবরটা দেয়। বাগাভীও একইভাবে বলেন: সে কাছের পথ ধরে আগে পৌঁছে গিয়েছিল।"
          },
          {
            "en": "Ibn Kathir finds in this the reason for the word rajul. The man is described by his manliness, he says, because he left the usual route and took a nearer route than the men sent after Musa (AS), and so reached him first. As-Suddi's report adds Pharaoh's own calculation: look for him in the narrow side lanes, for Musa is a young man who does not know the way. In that report Musa did take the side lanes, and the man had already reached him.",
            "bn": "ইবন কাসীর এখানেই রাজুল শব্দটির কারণ খুঁজে পান। তাঁর মতে লোকটিকে পুরুষোচিত গুণে বর্ণনা করা হয়েছে, কারণ সে চেনা পথ ছেড়ে, মূসা (আঃ)-এর পেছনে পাঠানো লোকদের পথের চেয়ে কাছের পথ ধরেছিল, আর এভাবে আগে পৌঁছে গিয়েছিল। সুদ্দীর বর্ণনায় ফেরাউনের নিজের হিসাবটাও আছে। সে বলে, ওকে সরু গলিপথে খোঁজো, মূসা কম বয়সী, পথঘাট চেনে না। সেই বর্ণনায় মূসা (আঃ) সত্যিই গলিপথ ধরেছিলেন, আর লোকটি ততক্ষণে তাঁর কাছে পৌঁছে গিয়েছিল।"
          },
          {
            "en": "Al-Baghawi ends his sentence with a detail that is easy to miss: the man told and warned him, until he took another road, which reads most naturally as Musa (AS) setting off a different way. A warning that only says danger is coming can leave a person frozen or panicked. This one came with a way out. The man knew the city's paths, and he put what he knew at the service of someone who was being hunted.",
            "bn": "বাগাভী তাঁর বাক্যটি শেষ করেন এমন এক খুঁটিনাটি দিয়ে, যা সহজেই চোখ এড়িয়ে যায়: লোকটি তাঁকে খবর দিল, সতর্ক করল, শেষে সে অন্য পথ ধরল। স্বাভাবিক পাঠে এর মানে, মূসা (আঃ) ভিন্ন পথে রওনা হলেন। যে সতর্কবার্তা শুধু বলে বিপদ আসছে, তা মানুষকে হয় জমিয়ে দেয়, নয়তো দিশেহারা করে। এই সতর্কবার্তার সঙ্গে বেরোনোর পথও ছিল। লোকটি শহরের পথঘাট চিনত, আর তার সেই জানাশোনা সে কাজে লাগাল এমন একজনের জন্য, যাকে তখন খোঁজা হচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "How Fast Did He Come",
          "bn": "কত জোরে এসেছিল সে"
        },
        "p": [
          {
            "en": "Yas'a is the verb that gives the man his urgency, and the commentators weigh how much it carries. At-Tabari glosses it as hastening, and gives Ibn Jurayj's narrower line: he was hurrying, not running flat out. Al-Baghawi reads it much the same way, as quickening his walk. On this reading the sa'y in the verse is haste of purpose, a man moving quickly on an errand, rather than a sprint through the streets.",
            "bn": "ইয়াসআ, এই ক্রিয়াটিই লোকটির তাড়াহুড়োর ছবি দেয়, আর তাফসীরকারেরা মেপে দেখেন এর ভেতরে কতটা আছে। তাবারী এর অর্থ করেন তাড়াতাড়ি করা, আর ইবন জুরাইজের আরও সীমিত একটি কথা আনেন: সে তাড়াতাড়ি আসছিল, তবে প্রাণপণ দৌড়ে নয়। বাগাভীও প্রায় একইভাবে পড়েন: হাঁটার গতি বাড়িয়ে দেওয়া। এ পাঠে আয়াতের সা'ঈ হলো উদ্দেশ্য নিয়ে দ্রুত চলা। একটা জরুরি কাজে লোকটি জোর পায়ে চলছিল, রাস্তা দিয়ে ঊর্ধ্বশ্বাসে দৌড়াচ্ছিল না।"
          },
          {
            "en": "As-Sa'di reads more into the word. Yas'a means running on his feet, he says, and he gives the reason: the man's sincere care for Musa (AS), and his fear that they would fall on him before he knew. As-Sa'di opens his comment by saying that Allah provided this sincere adviser, who hurried to tell Musa what the chiefs had agreed. The two readings differ over the pace. Both agree that the man did not delay.",
            "bn": "সা'দী শব্দটির মধ্যে আরও বেশি দেখেন। তাঁর মতে ইয়াসআ মানে পায়ে দৌড়ে আসা, আর কারণটাও তিনি বলে দেন: মূসা (আঃ)-এর প্রতি লোকটির আন্তরিক কল্যাণকামিতা, আর ভয় যে তিনি টের পাওয়ার আগেই ওরা তাঁর উপর হামলা করে বসবে। সা'দী তাঁর আলোচনা শুরুই করেন এ কথা দিয়ে যে আল্লাহ এই হিতাকাঙ্ক্ষী লোকটিকে জুটিয়ে দিয়েছিলেন। নেতারা যা ঠিক করেছিল, সে তা মূসা (আঃ)-কে জানাতে তাড়াতাড়ি ছুটে যায়। গতি নিয়ে দুই পাঠে মতভেদ আছে। তবে দেরি যে সে করেনি, এ ব্যাপারে দুই পাঠই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Council Weighing a Killing",
          "bn": "হত্যা নিয়ে সভাসদদের পরামর্শ"
        },
        "p": [
          {
            "en": "Inna al-mala'a ya'tamiruna bika li-yaqtuluk: the chiefs are taking counsel about you, to kill you. At-Tabari identifies al-mala' as the nobles and heads of Pharaoh's people, and the Muyassar and al-Baghawi likewise speak of the notables of Pharaoh's people. This is a state's council at work, not a street crowd, and the man's report tells Musa (AS) that his case has reached the top.",
            "bn": "ইন্নাল মালাআ ইয়া'তামিরূনা বিকা লিইয়াকতুলূক: নেতারা তোমাকে নিয়ে পরামর্শ করছে, তোমাকে হত্যা করার জন্য। তাবারী বলেন, আল-মালা মানে ফেরাউনের কওমের অভিজাত ও প্রধান ব্যক্তিরা। মুয়াসসার আর বাগাভীও ফেরাউনের কওমের গণ্যমান্যদের কথাই বলেন। এরা রাস্তার উত্তেজিত জনতা নয়, রাষ্ট্রের সভা, যেখানে ভেবেচিন্তে সিদ্ধান্ত হচ্ছে। লোকটির খবর মূসা (আঃ)-কে জানিয়ে দেয়, তাঁর বিষয়টা একেবারে উপরমহল পর্যন্ত পৌঁছে গেছে।"
          },
          {
            "en": "The verb ya'tamirun is read two ways. At-Tabari, Ibn Kathir and as-Sa'di take it as consulting one another, and at-Tabari supports this with a line of the poet an-Namir ibn Tawlab, in which yu'tamar means that opinions are traded and weighed. Al-Qurtubi gives that sense and a second: that they are ordering one another. He cites al-Azhari that i'tamara and ta'amara mean that some commanded others, and sets beside it wa-'tamiru baynakum bi-ma'ruf in 65:6. Al-Baghawi cites az-Zajjaj to the same effect: some of them order others to kill you.",
            "bn": "ইয়া'তামিরূন ক্রিয়াটির দুই রকম পাঠ আছে। তাবারী, ইবন কাসীর ও সা'দী এর অর্থ করেন পরস্পর পরামর্শ করা। তাবারী এর সমর্থনে কবি নামির ইবন তাওলাবের একটি চরণ আনেন, যেখানে ইউ'তামার মানে লোকেরা মত বিনিময় করে, যাচাই করে। কুরতুবী এ অর্থ দেন, সঙ্গে আরেকটিও: তারা একে অপরকে হুকুম দিচ্ছে। তিনি আযহারীর কথা উদ্ধৃত করেন যে ই'তামারা ও তাআমারা মানে তাদের কেউ কেউ অন্যদের আদেশ দিল। এর পাশে তিনি রাখেন ৬৫:৬ আয়াতের ওয়া'তামিরূ বাইনাকুম বিমা'রূফ। বাগাভীও যাজ্জাজের সূত্রে একই কথা বলেন: তোমাকে হত্যা করতে তাদের কেউ কেউ অন্যদের আদেশ দিচ্ছে।"
          },
          {
            "en": "The Muyassar holds both senses together: they are conspiring to kill you, and consulting. Al-Qurtubi adds that the killing in view was for the Copt whom Musa (AS) had killed the day before, and reports, under the words it is narrated, that Pharaoh ordered his death and the man got ahead with the news. In Ibn Ishaq's report, as at-Tabari relates it, the chiefs had risen that morning already agreed on killing Musa for what had reached them.",
            "bn": "মুয়াসসার এক বাক্যেই দুই অর্থ ধরে রাখে: তারা তোমাকে হত্যার ষড়যন্ত্র করছে, পরামর্শও করছে। কুরতুবী যোগ করেন, হত্যার এই পরিকল্পনা ছিল আগের দিন মূসা (আঃ)-এর হাতে নিহত সেই কিবতির বদলায়। 'বর্ণিত আছে' বলে তিনি এটাও আনেন যে ফেরাউন তাঁকে হত্যার হুকুম দিয়েছিল, আর লোকটি খবর নিয়ে আগেভাগে পৌঁছে যায়। তাবারীর উদ্ধৃত ইবন ইসহাকের বর্ণনায় আছে, নেতারা সেদিন সকালেই উঠেছিল মূসা (আঃ)-কে হত্যার ব্যাপারে একমত হয়ে, তাঁর সম্পর্কে তাদের কানে যে খবর এসেছিল তার কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Runner Was",
          "bn": "ছুটে আসা লোকটি কে"
        },
        "p": [
          {
            "en": "Who was he? The Qur'an does not say, and the commentators report rather than settle it. In Ibn Abbas's report he is a man of Musa's party, one of his shi'a, and al-Baghawi calls him the same. Qatadah, in at-Tabari, says: we used to be told that he was the believer of Pharaoh's family, the title the Qur'an gives a man in 40:28. Al-Qurtubi says most commentators take him to be that believer, and al-Baghawi says the same of most interpreters.",
            "bn": "সে কে ছিল? কুরআন তা বলেনি, আর তাফসীরকারেরা বিষয়টির মীমাংসা না করে বর্ণনাগুলো তুলে ধরেন। ইবন আব্বাস (রাঃ)-এর বর্ণনায় সে মূসা (আঃ)-এর দলের লোক, তাঁর শীআ বা অনুসারীদের একজন। বাগাভীও তাকে তা-ই বলেন। তাবারীর উদ্ধৃতিতে কাতাদা বলেন: আমাদের বলা হতো, সে ছিল ফেরাউন-পরিবারের সেই মুমিন। ৪০:২৮ আয়াতে কুরআন এক ব্যক্তিকে এ পরিচয়েই উল্লেখ করেছে। কুরতুবী বলেন, অধিকাংশ তাফসীরকার তাকে সেই মুমিন বলেই ধরেন, আর বাগাভীও অধিকাংশ ব্যাখ্যাকারের একই মত উল্লেখ করেন।"
          },
          {
            "en": "Names are attached to him in the reports, and they are given here only as reports. Al-Qurtubi, citing ath-Tha'labi, names him Hizqil ibn Sabura and calls him a cousin of Pharaoh; al-Baghawi spells the name Hizbil. At-Tabari records Sam'an from Ibn Ishaq, and Sham'un through Ibn Jurayj from Shu'ayb al-Jaba'i. Al-Qurtubi gives Sham'un from Qatadah, by way of al-Mahdawi, and Sham'an as another form. None of these names is in the verse, and nothing in its meaning depends on them.",
            "bn": "বর্ণনাগুলোতে তার কিছু নামও এসেছে, এখানে সেগুলো শুধু বর্ণনা হিসেবেই উল্লেখ করা হলো। কুরতুবী সা'লাবীর সূত্রে তার নাম বলেন হিযকীল ইবন সাবূরা, আর তাকে ফেরাউনের চাচাতো ভাই বলেন। বাগাভী নামটি লেখেন হিযবীল। তাবারী ইবন ইসহাক থেকে সাম'আন নামটি আনেন, আর ইবন জুরাইজের মাধ্যমে শুআইব আল-জাবাঈ থেকে শাম'ঊন। কুরতুবী মাহদাভীর মাধ্যমে কাতাদা থেকে শাম'ঊন নামটি দেন, আর শাম'আনকে আরেকটি রূপ হিসেবে উল্লেখ করেন। এসব নামের কোনোটিই আয়াতে নেই, আর আয়াতের অর্থও এগুলোর উপর নির্ভর করে না।"
          },
          {
            "en": "The verse's silence has its own weight. Almost the same words return in 36:20, where a man comes hurrying from the farthest end of a city to tell his people to follow the messengers. In both places what is kept is the deed and the words. Whoever this man was, he is remembered for one errand and three sentences.",
            "bn": "আয়াতের এই নীরবতারও ওজন আছে। প্রায় একই শব্দ আবার আসে ৩৬:২০ আয়াতে, যেখানে শহরের শেষ প্রান্ত থেকে এক লোক ছুটে এসে নিজের কওমকে রাসূলদের অনুসরণ করতে বলে। দুই জায়গাতেই কুরআন রেখে দিয়েছে কাজটা আর কথাগুলো। এই লোকটি যে-ই হোক, তাকে মনে রাখা হয়েছে একটি কাজ আর তিনটি বাক্যের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave, Says a Well-Wisher",
          "bn": "বেরিয়ে যাও, আমি তোমার শুভাকাঙ্ক্ষী"
        },
        "p": [
          {
            "en": "Fa-khruj: so leave. At-Tabari, as-Sa'di, the Muyassar and al-Baghawi all read it as leave the city, and at-Tabari's opening summary speaks of leaving Egypt, the land of Pharaoh and his people. Ibn Kathir has leave the land. The difference is small; the instruction is not. The man does not suggest hiding, or waiting for the anger to cool. He tells Musa (AS), plainly, to be gone.",
            "bn": "ফাখরুজ: তাই বেরিয়ে যাও। তাবারী, সা'দী, মুয়াসসার আর বাগাভী সবাই এর অর্থ করেন শহর ছেড়ে যাও। তাবারী তাঁর শুরুর সারকথায় বলেন মিসর ছাড়ার কথা, যা ফেরাউন ও তার কওমের দেশ। ইবন কাসীর বলেন দেশ ছেড়ে যাও। পার্থক্যটা ছোট, কিন্তু নির্দেশটা ছোট নয়। লোকটি লুকিয়ে থাকতে বলেনি, রাগ ঠান্ডা হওয়া পর্যন্ত অপেক্ষা করতেও বলেনি। সে মূসা (আঃ)-কে সোজাসুজি চলে যেতে বলে।"
          },
          {
            "en": "Inni laka min an-nasihin: I am one of those who advise you sincerely. At-Tabari ties it to the advice at hand: I am sincere to you in pointing you towards leaving. Al-Baghawi reads it the same way, sincere in telling you to go. The Muyassar adds a word of feeling, among those who advise you and feel for you. A warning from a stranger can sound like a trap. The man answers that doubt before it is spoken, by naming his motive.",
            "bn": "ইন্নী লাকা মিনান নাসিহীন: আমি তোমার আন্তরিক হিতাকাঙ্ক্ষীদের একজন। তাবারী একে বেঁধে দেন হাতের কাছের পরামর্শটির সঙ্গে: তোমাকে বেরিয়ে যেতে বলার মধ্যে আমি তোমার প্রতি আন্তরিক। বাগাভীও একইভাবে পড়েন: চলে যাওয়ার কথা বলায় আমি তোমার কল্যাণকামী। মুয়াসসার এর সঙ্গে দরদের একটি শব্দ জুড়ে দেয়: যারা তোমার ভালো চায় আর তোমার জন্য মমতা রাখে। অচেনা কারও সতর্কবার্তা ফাঁদের মতো শোনাতে পারে। সন্দেহটা মুখে আসার আগেই লোকটি নিজের উদ্দেশ্য জানিয়ে তার জবাব দিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di closes his comment with three words: fa-mtathala nushahu, and he acted on his advice. The next verse, 28:21, shows it: Musa (AS) left the city fearful and watchful, praying, my Lord, save me from the wrongdoing people. He heard counsel from a man the Qur'an does not even name, and the text moves straight from that counsel to his leaving, with nothing in between.",
            "bn": "সা'দী তাঁর আলোচনা শেষ করেন তিনটি শব্দে: ফামতাসালা নুসহাহু, তিনি তার পরামর্শ মেনে নিলেন। পরের আয়াত ২৮:২১ সেটাই দেখায়। মূসা (আঃ) ভীত ও সতর্ক অবস্থায় শহর ছেড়ে বেরিয়ে পড়লেন আর দোয়া করলেন: হে আমার রব, আমাকে যালিম কওম থেকে রক্ষা করো। যে লোকের নাম পর্যন্ত কুরআন বলেনি, তিনি তার পরামর্শ শুনলেন। আর আয়াতের বর্ণনা সেই পরামর্শ থেকে সোজা চলে যায় তাঁর বেরিয়ে পড়ায়, মাঝখানে আর কিছু নেই।"
          },
          {
            "en": "No commentator here attaches a hadith to this verse. A general narration, not tied to it, names the quality the man claims for himself. In Sahih Muslim, number 55, it is narrated on the authority of Tamim ad-Dari that the Prophet (ﷺ) said: \"The Religion is sincerity.\" We said, \"To whom?\" He said \"To Allah, to His Book, To His Messenger, and to the leaders of the Muslims and their masses.\" Muslim includes it in his Sahih. The Arabic word there, nasiha, shares its root with the man's nasihin.",
            "bn": "এখানে কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। তবে একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে সম্পৃক্ত নয়, লোকটির দাবি করা গুণটির নাম বলে দেয়। সহীহ মুসলিমের ৫৫ নম্বর হাদীসে তামীম আদ-দারী (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"দ্বীন হলো নাসীহাহ, আন্তরিক কল্যাণকামিতা।\" আমরা বললাম, \"কার জন্য?\" তিনি বললেন, \"আল্লাহর জন্য, তাঁর কিতাবের জন্য, তাঁর রাসূলের জন্য, মুসলিমদের নেতাদের জন্য এবং তাদের সাধারণ মানুষের জন্য।\" মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন। হাদীসের নাসীহাহ আর লোকটির নাসিহীন একই ধাতু থেকে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Halves of Good Counsel",
          "bn": "সদুপদেশের দুই দিক"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The verse describes what the account describes: the ruling council of Pharaoh, in one particular history, taking counsel to kill one man. It licenses nothing against any living person or community, Egyptian or any other, and gives no one grounds to cast a present-day government, people or rival as Pharaoh's chiefs. What it holds up is a pattern of conduct for the reader, not a label for anyone else.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। বর্ণনা যা বলে, আয়াতও শুধু তা-ই বলে: নির্দিষ্ট এক ইতিহাসে ফেরাউনের শাসকসভা একজন মানুষকে হত্যার পরামর্শ করছিল। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে, মিসরীয় হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো সরকার, জাতি বা প্রতিপক্ষকে ফেরাউনের সভাসদ বানিয়ে দেওয়ার ভিত্তিও এখানে কেউ পায় না। আয়াত পাঠকের সামনে রাখে নিজের আচরণের একটি আদর্শ, অন্য কারও গায়ে লাগানোর তকমা নয়।"
          },
          {
            "en": "What it asks is simpler and harder. Most people will never be the target of a council. Many will, at some point, be the person who hears: a plan against a colleague, a rumour about to break over a neighbour, harm being arranged for someone who does not yet know. The man from the far end of the city shows what to do with that knowledge. He did not stay safe in his distance or wait to see how things turned out.",
            "bn": "আয়াতের দাবি সহজ, আবার কঠিনও। বেশিরভাগ মানুষ কখনো কোনো সভার নিশানা হবে না। কিন্তু অনেকেই কোনো না কোনো সময় খবরটা শুনে ফেলবে। হয়তো কোনো সহকর্মীর বিরুদ্ধে পরিকল্পনা, প্রতিবেশীর নামে ছড়াতে যাওয়া কোনো গুজব, কিংবা এমন কারও ক্ষতির আয়োজন, যে এখনো কিছুই জানে না। শহরের শেষ মাথা থেকে আসা লোকটি দেখিয়ে দেয়, এমন খবর জানলে কী করতে হয়। সে নিজের দূরত্বে নিরাপদে বসে থাকেনি, কী হয় দেখার অপেক্ষাও করেনি।"
          },
          {
            "en": "He went quickly, by the nearest way he knew, said only what was needed, named his motive and stepped out of the story. Facing him stands Musa (AS), who heard a sincere word from a stranger and followed it. Between the two of them the verse holds both halves of good counsel: the courage to give it when it costs something, and the readiness to take it when it comes from someone you did not expect.",
            "bn": "সে দ্রুত গেল, জানা সবচেয়ে কাছের পথ ধরে। যতটুকু দরকার ততটুকুই বলল, নিজের উদ্দেশ্য জানাল, তারপর কাহিনি থেকে সরে গেল। তার সামনে মূসা (আঃ), যিনি এক অচেনা লোকের আন্তরিক কথা শুনে তা মেনে নিলেন। দুজনকে মিলিয়ে আয়াতটি সদুপদেশের দুই দিকই ধরে রাখে। দাম দিতে হলেও পরামর্শ দেওয়ার সাহস, আর অপ্রত্যাশিত কারও কাছ থেকে এলেও তা গ্রহণ করার মন।"
          }
        ]
      }
    ]
  },
  "28:21": {
    "sections": [
      {
        "h": {
          "en": "Out of Pharaoh's City",
          "bn": "ফেরাউনের শহর ছেড়ে"
        },
        "p": [
          {
            "en": "Fa-kharaja minha kha'ifan yataraqqab: so he went out of it, afraid, on the watch. The verse is ten words long in Arabic, and its first word answers the verse before it. In 28:20 a man had come with one command, fa-khruj, so leave; here the same verb returns as the deed, fa-kharaja, so he left. The story puts nothing between the advice and the going: no reply, no delay, no second opinion sought. The runner and his warning have their own page; this verse begins where his words ended.",
            "bn": "ফাখারাজা মিনহা খায়িফান ইয়াতারাক্কাব: তখন তিনি সেখান থেকে বেরিয়ে পড়লেন, ভীত অবস্থায়, সজাগ চোখে। আরবিতে আয়াতটি মাত্র ১০টি শব্দের, আর এর প্রথম শব্দটিই আগের আয়াতের জবাব। ২৮:২০ আয়াতে এক লোক এসে একটাই নির্দেশ দিয়েছিল: ফাখরুজ, অতএব বেরিয়ে যাও। এখানে সেই ক্রিয়াই ফিরে আসে কাজ হয়ে: ফাখারাজা, অতএব তিনি বেরিয়ে গেলেন। উপদেশ আর রওনা হওয়ার মাঝে কাহিনি কিছুই রাখেনি। কোনো জবাব নেই, দেরি নেই, অন্য কারও মত নেওয়াও নেই। ছুটে আসা লোকটি আর তার সতর্কবাণী নিয়ে আলাদা আলোচনা আছে। এই আয়াত শুরু হয় ঠিক সেখান থেকে, যেখানে তার কথা শেষ হয়েছিল।"
          },
          {
            "en": "Minha, out of it, points back to the city of 28:18 and 28:20. At-Tabari names it: Musa went out min madinati Fir'awn, from Pharaoh's city, and the Muyassar uses the same words. Ibn Kathir draws the frame wider and says he went out min Misr, from Egypt. The difference is one of scale more than substance, a city left for the road or a land left for another. The verses ahead show where the road led: toward Madyan in 28:22, and to its water in 28:23.",
            "bn": "মিনহা, অর্থাৎ সেখান থেকে। শব্দটি ফিরে ইঙ্গিত করে ২৮:১৮ ও ২৮:২০ আয়াতের সেই শহরের দিকে। তাবারী শহরটির নাম বলে দেন: মূসা বেরিয়ে গেলেন মিন মাদীনাতি ফিরআউন, ফেরাউনের শহর থেকে। মুয়াসসারও একই শব্দ ব্যবহার করে। ইবন কাসীর ছবিটা আরও বড় করে আঁকেন: তিনি বেরিয়ে গেলেন মিন মিসর, মিসর থেকে। পার্থক্যটা মূলত পরিসরের, মর্মের নয়। হয় একটি শহর ছেড়ে পথে নামা, নয়তো একটি দেশ ছেড়ে অন্য দেশের দিকে যাত্রা। পথ কোথায় গিয়ে পৌঁছাল, সামনের আয়াতগুলো তা দেখায়: ২৮:২২ আয়াতে মাদইয়ানের দিকে, আর ২৮:২৩ আয়াতে সেখানকার পানির ধারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words, a Second Time",
          "bn": "একই দুই শব্দ, দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "Kha'ifan yataraqqab, afraid and on the watch, is not new in this passage. The same two words described Musa (AS) in 28:18, on the morning after the death of 28:15, while he was still inside the city: fa-asbaha fi l-madinati kha'ifan yataraqqab. That verse has its own page, with what the commentators say there about the fear and the watching, and it is not repeated here. What this verse adds is placement. The pair that described a man staying in the city now describes a man leaving it.",
            "bn": "খায়িফান ইয়াতারাক্কাব, ভীত ও সজাগ: এই জোড়া শব্দ এ অংশে নতুন নয়। ২৮:১৮ আয়াতেও মূসা (আঃ)-এর বর্ণনায় হুবহু এ দুটি শব্দ এসেছিল। সেটা ২৮:১৫ আয়াতের মৃত্যুর পরদিন সকালের কথা, তিনি তখনো শহরের ভেতরে: ফাআসবাহা ফিল মাদীনাতি খায়িফান ইয়াতারাক্কাব। সে আয়াতের আলাদা আলোচনা আছে, ভয় আর সজাগ থাকা নিয়ে তাফসীরকারদের কথাও সেখানে আছে, তাই এখানে আর বলা হচ্ছে না। এই আয়াত যোগ করে জায়গার বদল। যে দুটি শব্দ আগে বর্ণনা করেছিল শহরে থেকে যাওয়া এক মানুষকে, এখন সেগুলোই বর্ণনা করছে শহর ছেড়ে চলে যাওয়া মানুষটিকে।"
          },
          {
            "en": "Between the two verses the danger changed shape. In 28:18 nothing was out yet, and the watching was for whatever might come. In 28:19 it came out in a single sentence, spoken aloud: do you intend to kill me as you killed a soul yesterday? In 28:20 a man arrived to say the chiefs were conferring to kill him. So the same words now carry a fear with a plan behind it. The Qur'an repeats the phrase without comment, and the repetition is the comment: leaving the city did not leave the fear behind.",
            "bn": "দুই আয়াতের মাঝখানে বিপদের চেহারা বদলে গেছে। ২৮:১৮ আয়াতে তখনো কিছুই ফাঁস হয়নি, সজাগ থাকাটা ছিল অজানা কোনো কিছুর অপেক্ষা। ২৮:১৯ আয়াতে মুখ ফুটে বলা এক বাক্যেই সব বেরিয়ে এল: তুমি কি আমাকে হত্যা করতে চাও, যেভাবে গতকাল একজনকে হত্যা করেছ? ২৮:২০ আয়াতে এক লোক এসে জানাল, সভাসদেরা তাঁকে হত্যার পরামর্শ করছে। ফলে সেই একই শব্দ এখন এমন এক ভয় বহন করছে, যার পেছনে আছে একটা পরিকল্পনা। কুরআন কোনো মন্তব্য ছাড়াই শব্দ দুটি আবার বলে। পুনরাবৃত্তিটাই এখানে মন্তব্য: শহর ছেড়ে এলেও ভয় পেছনে পড়ে থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Afraid of a Known Danger",
          "bn": "জানা বিপদের ভয়"
        },
        "p": [
          {
            "en": "At-Tabari gives the fear its object at once. Musa went out of Pharaoh's city, he says, kha'ifan min qatlihi n-nafsa an yuqtala bihi: afraid, because of the soul he had killed, that he would be killed for it. He then cites Qatada through two separate chains. In the first, through Sa'id, Qatada says: afraid on account of his killing the soul, watching for the pursuit. In the second, through Ma'mar, he says: afraid on account of killing the soul, watching lest the pursuit seize him. The wordings differ by a phrase and agree on the point.",
            "bn": "তাবারী শুরুতেই ভয়ের কারণটা বলে দেন। তাঁর ভাষায়, মূসা ফেরাউনের শহর থেকে বেরিয়ে গেলেন খায়িফান মিন কাতলিহিন নাফসা আন ইউকতালা বিহী: যে প্রাণটি তাঁর হাতে গেছে, তার বদলায় নিজেই নিহত হওয়ার ভয়ে। এরপর তিনি দুটি আলাদা সনদে কাতাদার কথা আনেন। প্রথমটিতে, সাঈদের সূত্রে, কাতাদা বলেন: একটি প্রাণ হাতে যাওয়ার কারণে ভীত, ধাওয়াকারীদের অপেক্ষায় সজাগ। দ্বিতীয়টিতে, মা'মারের সূত্রে, তিনি বলেন: প্রাণ যাওয়ার কারণে ভীত, সজাগ, কখন ধাওয়াকারীরা এসে তাঁকে ধরে ফেলে। দুই ভাষ্যে পার্থক্য এক-আধটা শব্দের, বক্তব্য একই।"
          },
          {
            "en": "As-Sa'di completes the phrase with what was feared: he went out watchful an yuqa'a bihi l-qatl, lest killing be dealt to him. None of them softens what was at stake. This was not the general unease of a man who has lost his place in the world. It was the fear of a man who knew that a council had met about his life and, as 28:20 reports, was conferring to kill him. The commentators read the word plainly, and the plain reading is the heavy one.",
            "bn": "সা'দী বাক্যটি শেষ করেন ভয়ের বিষয় দিয়ে: তিনি সজাগ অবস্থায় বেরোলেন, আন ইউকাআ বিহিল কাতল, পাছে তাঁকে হত্যা করা হয়। কেউই ঝুঁকিটাকে হালকা করে দেখান না। জীবনের চেনা জায়গা হারানো মানুষের সাধারণ অস্বস্তি এটা নয়। এ ভয় এমন মানুষের, যিনি জানেন তাঁর জীবন নিয়ে একটি সভা বসেছে, আর ২৮:২০ আয়াত যেমন জানায়, সেখানে পরামর্শ চলছে তাঁকে হত্যার। তাফসীরকারেরা শব্দটি সরাসরি অর্থে পড়েন, আর সেই সরাসরি অর্থটাই সবচেয়ে ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting, or Looking Back",
          "bn": "অপেক্ষা, নাকি পেছন ফিরে দেখা"
        },
        "p": [
          {
            "en": "Yataraqqab is the word the commentators spend most of their few lines on. At-Tabari reads it as waiting: yantaziru t-talaba an yudrikahu fa-ya'khudhahu, he was waiting for the pursuit to catch up with him and take him. At-talab is the search, the men who would come looking. Ibn Zayd, in at-Tabari, says: he watched out of fear of the pursuit. The Muyassar repeats at-Tabari's sentence almost word for word, and al-Qurtubi and al-Baghawi both reduce it to two words, yantaziru t-talab, awaiting the pursuit.",
            "bn": "ইয়াতারাক্কাব শব্দটি নিয়েই তাফসীরকারেরা তাঁদের অল্প কয়েক লাইনের বেশিটা খরচ করেন। তাবারী একে পড়েন অপেক্ষা হিসেবে: ইয়ানতাযিরুত তালাবা আন ইউদরিকাহু ফাইয়া'খুযাহু, তিনি অপেক্ষায় ছিলেন, কখন ধাওয়াকারীরা তাঁর নাগাল পেয়ে তাঁকে ধরে ফেলে। আত-তালাব মানে খোঁজ, অর্থাৎ যারা তাঁকে খুঁজতে আসবে। তাবারীর বর্ণনায় ইবন যায়দ বলেন: ধাওয়ার ভয়ে তিনি সজাগ ছিলেন। মুয়াসসার তাবারীর বাক্যটি প্রায় হুবহু তুলে দেয়। কুরতুবী আর বাগাভী দুজনেই একে নামিয়ে আনেন দুই শব্দে: ইয়ানতাযিরুত তালাব, ধাওয়ার অপেক্ষায়।"
          },
          {
            "en": "Ibn Kathir gives a different kind of gloss: yataraqqab, ay yaltafit, that is, he kept turning to look. The abridged English Ibn Kathir has turning around and watching. The others describe what was in his mind, an expectation; Ibn Kathir describes what his body did, a head turning back over the shoulder. Neither excludes the other, and a man on a road with pursuers somewhere behind him would do both. Together the glosses show two sides of one state: the fear that waits, and the fear that keeps checking.",
            "bn": "ইবন কাসীরের ব্যাখ্যা অন্য ধরনের: ইয়াতারাক্কাব, আই ইয়ালতাফিত, অর্থাৎ তিনি বারবার ঘাড় ফিরিয়ে দেখছিলেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও আছে পেছন ফিরে তাকানো আর নজর রাখার কথা। অন্যরা বলেন মনের ভেতরের কথা, একটা প্রতীক্ষা। ইবন কাসীর বলেন শরীরের কথা, কাঁধের ওপর দিয়ে বারবার পেছনে তাকানো। একটি অন্যটিকে বাদ দেয় না। পেছনে কোথাও ধাওয়াকারী আছে জেনে যে মানুষ পথ চলছে, সে দুটোই করবে। দুই ব্যাখ্যা মিলে একই অবস্থার দুটি দিক দেখায়: যে ভয় অপেক্ষা করে, আর যে ভয় বারবার যাচাই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing Which Way",
          "bn": "কোন পথে, জানা নেই"
        },
        "p": [
          {
            "en": "At-Tabari adds one report that reaches the road itself. Ibn Ishaq says: dhukira li, it was mentioned to me, that he went out 'ala wajhihi, afraid and watching, ma yadri ayya wajhin yasluk, not knowing which way to take, and saying: my Lord, save me from the wrongdoing people. 'Ala wajhihi, literally on his face, is a phrase Ibn Ishaq explains himself in the next breath: he did not know which way to go. He does not name who mentioned it to him, so it stays a report, given here as he gives it.",
            "bn": "তাবারী একটি বর্ণনা যোগ করেন, যা পৌঁছে যায় খোদ পথের কথায়। ইবন ইসহাক বলেন: যুকিরা লী, আমাকে বলা হয়েছে যে তিনি বেরিয়েছিলেন আলা ওয়াজহিহী, ভীত ও সজাগ অবস্থায়। মা ইয়াদরী আইয়া ওয়াজহিন ইয়াসলুক: কোন দিকে যাবেন, জানতেন না। আর মুখে বলছিলেন: হে আমার রব, আমাকে জালিম সম্প্রদায়ের হাত থেকে বাঁচাও। আলা ওয়াজহিহী কথাটির আক্ষরিক অর্থ মুখের ওপর, আর ইবন ইসহাক পরের কথাতেই এর ব্যাখ্যা দিয়ে দেন: কোন পথ ধরবেন, তা তাঁর জানা ছিল না। কে তাঁকে এ কথা বলেছিল, ইবন ইসহাক তার নাম বলেন না। তাই এটি বর্ণনাই থাকে, আর এখানে তা আনা হলো ঠিক যেভাবে তিনি এনেছেন।"
          },
          {
            "en": "The verse itself names no direction, and none of the commentators fetched for it supplies any at this point. The next verse does: when he directed himself toward Madyan, he said, Perhaps my Lord will guide me to the sound way. Read in order, the two verses move from a prayer about people to a hope about a road. First he asks to be saved from what is behind him. Then, once he has a direction, he asks to be led well along what lies ahead. Rescue comes first, guidance second.",
            "bn": "আয়াত নিজে কোনো দিকের নাম বলে না, আর এ আয়াতের জন্য দেখা তাফসীরগুলোও এখানে কোনো দিক জানায় না। দিকের কথা আসে পরের আয়াতে: যখন তিনি মাদইয়ানের দিকে মুখ ফেরালেন, বললেন, আশা করি আমার রব আমাকে সঠিক পথ দেখাবেন। ক্রম ধরে পড়লে দেখা যায়, দুই আয়াত এগোয় মানুষ নিয়ে এক দোয়া থেকে পথ নিয়ে এক আশার দিকে। প্রথমে তিনি চান পেছনে যা আছে, তা থেকে রক্ষা। তারপর দিক খুঁজে পেলে চান সামনের পথে ঠিকঠাক চলার দিশা। আগে উদ্ধার, পরে পথনির্দেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayed With the City Behind",
          "bn": "শহর পেছনে রেখে দোয়া"
        },
        "p": [
          {
            "en": "Qala rabbi najjini mina l-qawmi z-zalimin: he said, my Lord, save me from the wrongdoing people. At-Tabari places the words in time. Musa said them, he writes, wa-huwa shakhisun 'an madinati Fir'awna kha'ifan, while he was setting out from Pharaoh's city, afraid. Ibn Ishaq's report has the same timing, the prayer on his lips as he went. The Muyassar and as-Sa'di both describe it with one verb, da'a, he called on Allah, and the Muyassar adds the request: an yunqidhahu, that He rescue him. Nothing in the prayer is said from a place of safety.",
            "bn": "কালা রাব্বি নাজ্জিনী মিনাল কাওমিয যালিমীন: তিনি বললেন, হে আমার রব, আমাকে জালিম সম্প্রদায়ের হাত থেকে বাঁচাও। কথাগুলো কখন বলা, তাবারী তা জানিয়ে দেন। মূসা এ কথা বলেছিলেন ওয়া হুয়া শাখিসুন আন মাদীনাতি ফিরআউনা খায়িফা, অর্থাৎ ভয় বুকে নিয়ে ফেরাউনের শহর ছেড়ে যখন রওনা হচ্ছেন। ইবন ইসহাকের বর্ণনাতেও সময়টা একই: পথ চলতে চলতে মুখে এই দোয়া। মুয়াসসার আর সা'দী দুজনেই একে বর্ণনা করেন একটি ক্রিয়া দিয়ে, দাআ, তিনি আল্লাহকে ডাকলেন। মুয়াসসার চাওয়াটাও বলে দেয়: আন ইউনকিযাহু, যেন তিনি তাঁকে উদ্ধার করেন। দোয়াটার কোনো অংশই নিরাপদ জায়গায় বসে বলা নয়।"
          },
          {
            "en": "Read with its neighbours, the prayer is one of a series, each opening with the same address. In 28:16 he says, My Lord, indeed I have wronged myself, so forgive me. In 28:17, My Lord, for the favour You bestowed upon me. Here, My Lord, save me. In 28:24, My Lord, indeed I am in need. At each turn of the story, the plea for forgiveness, the vow, the flight and the need, his first word is rabbi. The passage shows a man whose first move in each new trouble is to speak to his Lord.",
            "bn": "পাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে দেখা যায়, এ দোয়া একটা ধারার অংশ, আর প্রতিটির শুরু একই সম্বোধনে। ২৮:১৬ আয়াতে তিনি বলেন: হে আমার রব, আমি নিজের ওপর জুলুম করেছি, আমাকে ক্ষমা করো। ২৮:১৭ আয়াতে: হে আমার রব, তুমি যেহেতু আমার ওপর অনুগ্রহ করেছ। এখানে: হে আমার রব, আমাকে বাঁচাও। ২৮:২৪ আয়াতে: হে আমার রব, আমি মুখাপেক্ষী। কাহিনির প্রতিটি মোড়ে, ক্ষমা চাওয়া, অঙ্গীকার, পালিয়ে যাওয়া আর অভাব, তাঁর প্রথম শব্দ রাব্বি। নতুন প্রতিটি সংকটে এ মানুষটির প্রথম কাজ রবের সঙ্গে কথা বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong Against Whom",
          "bn": "জুলুম কার বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Al-qawm az-zalimun, the wrongdoing people: the commentators name them in different ways. Ibn Kathir is the most concrete: min Fir'awna wa mala'ihi, from Pharaoh and his chiefs, the same mala' whom 28:20 showed conferring to kill him. At-Tabari reads the prayer as: save me from these disbelieving people, alladhina zalamu anfusahum bi-kufrihim bik, who have wronged themselves by their disbelief in You. Al-Baghawi glosses az-zalimin with a single word, al-kafirin, the disbelievers.",
            "bn": "আল-কাওমুয যালিমূন, জালিম সম্প্রদায়: তাফসীরকারেরা এদের পরিচয় দেন ভিন্ন ভিন্নভাবে। ইবন কাসীর সবচেয়ে নির্দিষ্ট: মিন ফিরআউনা ওয়া মালাইহী, ফেরাউন ও তার সভাসদদের থেকে। এরাই সেই মালা, ২৮:২০ আয়াতে যাদের দেখা গেছে তাঁকে হত্যার পরামর্শ করতে। তাবারী দোয়াটিকে পড়েন এভাবে: আমাকে এই কাফির সম্প্রদায় থেকে বাঁচাও, আল্লাযীনা যালামূ আনফুসাহুম বিকুফরিহিম বিক, যারা তোমাকে অস্বীকার করে নিজেদের ওপরই জুলুম করেছে। বাগাভী যালিমীন শব্দের অর্থ দেন একটি শব্দে: আল-কাফিরীন, কাফিররা।"
          },
          {
            "en": "As-Sa'di reads the word from the other side: the wrong in view is the wrong being done to Musa. He had repented of his sin, as-Sa'di writes, and had acted in anger, with no intention of killing; so their threat against him, tawa''uduhum lahu, was zulmun minhum wa-jur'a, wrongdoing on their part and audacity. At-Tabari's wrongdoers wrong themselves, by their disbelief; as-Sa'di's wrong the man they mean to kill. The two readings sit side by side, and none of the commentaries fetched here weighs one against the other.",
            "bn": "সা'দী শব্দটি পড়েন উল্টো দিক থেকে: এখানে যে জুলুমের কথা, তা মূসার ওপর করা জুলুম। সা'দীর ভাষায়, তিনি তাঁর গুনাহ থেকে তওবা করেছিলেন, আর কাজটি করেছিলেন রাগের মাথায়, হত্যার কোনো ইচ্ছা ছাড়াই। কাজেই তাঁকে দেওয়া তাদের হুমকি, তাওয়াউদুহুম লাহু, ছিল যুলমুন মিনহুম ওয়া জুরআ: তাদের দিক থেকে জুলুম আর ঔদ্ধত্য। তাবারীর জালিমেরা জুলুম করে নিজেদের ওপর, কুফরির মাধ্যমে। সা'দীর জালিমেরা জুলুম করে সেই মানুষটির ওপর, যাকে তারা হত্যা করতে চায়। দুই ব্যাখ্যা পাশাপাশি থাকে। এখানে দেখা কোনো তাফসীরই একটিকে অন্যটির ওপর প্রাধান্য দেয় না।"
          },
          {
            "en": "The words 'repented of his sin' are as-Sa'di's own, and they look back to 28:15, which the surah has already settled: in 28:16 Musa (AS) asked forgiveness, and the verse says, fa-ghafara lahu, so He forgave him. What as-Sa'di draws from it for this verse is a judgement on the pursuers. A man who had turned to his Lord, and who by as-Sa'di's account had not meant the death, was being hunted to be killed for it. The prayer names that hunt for what it was.",
            "bn": "তওবার কথাটি সা'দীর নিজের ভাষা। তা ফিরে তাকায় ২৮:১৫ আয়াতের দিকে, যার মীমাংসা সূরা আগেই করে দিয়েছে: ২৮:১৬ আয়াতে মূসা (আঃ) ক্ষমা চেয়েছেন, আর আয়াত বলছে, ফাগাফারা লাহু, অতঃপর তিনি তাঁকে ক্ষমা করলেন। সা'দী এ থেকে এই আয়াতের জন্য যা টানেন, তা ধাওয়াকারীদের সম্পর্কে একটি রায়। যে মানুষ তাঁর রবের দিকে ফিরে এসেছেন, আর সা'দীর বিবরণ অনুযায়ী যিনি মৃত্যু ঘটাতে চাননি, তাঁকেই খোঁজা হচ্ছিল হত্যার জন্য। দোয়াটি সেই ধাওয়াকে তার আসল নামেই ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Scenes the Reports Add",
          "bn": "বর্ণনায় যোগ হওয়া দৃশ্য"
        },
        "p": [
          {
            "en": "Two commentators add scenes from the road, and each marks them as reports. Ibn Kathir writes fa-dhakaru, they mentioned, that Allah sent him an angel on a horse who showed him the way, and he closes the sentence with fa-llahu a'lam, and Allah knows best. Al-Baghawi opens his with wa fi l-qissa, and in the story: when Pharaoh was told of the flight, he sent men after him and said, take the by-roads, for he does not know the way. Neither names a source or gives a chain.",
            "bn": "দুজন তাফসীরকার পথের কিছু দৃশ্য যোগ করেন, আর দুজনেই সেগুলোকে বর্ণনা বলে চিহ্নিত করে দেন। ইবন কাসীর লেখেন ফাযাকারূ, তাঁরা উল্লেখ করেছেন যে আল্লাহ তাঁর কাছে ঘোড়সওয়ার এক ফেরেশতা পাঠিয়েছিলেন, যিনি তাঁকে পথ দেখিয়ে দেন। বাক্যটি তিনি শেষ করেন ফাল্লাহু আ'লাম বলে, আল্লাহই ভালো জানেন। বাগাভী তাঁর বর্ণনা শুরু করেন ওয়া ফিল কিসসা বলে, অর্থাৎ কাহিনিতে আছে: পালানোর খবর পেয়ে ফেরাউন তাঁর পেছনে লোক পাঠায় আর বলে, পথের শাখাপথগুলো ধরে যাও, কারণ সে পথ চেনে না। কেউই কোনো সূত্রের নাম বা সনদ দেন না।"
          },
          {
            "en": "They are given here as they are given there, with their caveats, and nothing in this article is built on them. None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it. The verse itself keeps to what happened inside the man: he went out, afraid and watchful, and he prayed. The riders on the by-roads and the guide on the horse belong to the reports; the fear and the prayer belong to the Qur'an, and those are what it chose to tell.",
            "bn": "এখানে বর্ণনাগুলো আনা হলো ঠিক যেভাবে সেখানে আছে, তাদের সতর্কবাণীসহ, আর এ আলোচনার কোনো কথাই এগুলোর ওপর দাঁড় করানো হয়নি। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। আয়াত নিজে থাকে মানুষটির ভেতরের ঘটনায়: তিনি বেরোলেন, ভীত ও সজাগ, আর দোয়া করলেন। শাখাপথে ধাওয়াকারী আর ঘোড়ার পিঠে পথপ্রদর্শক, এসব বর্ণনার অংশ। ভয় আর দোয়া কুরআনের অংশ, আর কুরআন বলার জন্য এ দুটিকেই বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer, Not a Label",
          "bn": "দোয়া, কারও গায়ের তকমা নয়"
        },
        "p": [
          {
            "en": "One thing should be said plainly. The wrongdoing people of this verse are named by the commentators: Pharaoh and his chiefs, in one history, plotting against one man. The verse describes what the account describes, and it licenses nothing against any living person or community. It gives no ground for casting Egypt, any government or any people today as Pharaoh's council. The prayer asks to be rescued from wrong; it hands no one a label to pin on others, and its first claim is on the one who prays it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াতের জালিম সম্প্রদায় কারা, তাফসীরকারেরা তা বলে দিয়েছেন: ফেরাউন ও তার সভাসদেরা, একটি নির্দিষ্ট ইতিহাসে, একজন মানুষের বিরুদ্ধে ষড়যন্ত্রে লিপ্ত। বর্ণনা যা বলে, আয়াতও কেবল তা-ই বলে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের মিসর, কোনো সরকার বা কোনো জাতিকে ফেরাউনের সভা বানিয়ে দেওয়ার ভিত্তিও এখানে নেই। দোয়াটি অন্যায় থেকে উদ্ধার চায়। কারও গায়ে লাগানোর তকমা এটি কাউকে দেয় না, আর এর প্রথম দাবি যে দোয়া করছে, তার নিজের ওপর।"
          },
          {
            "en": "What the verse holds out is a shape a frightened believer can follow. He took the way out that was open to him, at once, on a sincere warning. He did not pretend to be unafraid; the Qur'an records his fear twice, in the same two words. And he spoke to his Lord while still on the road, with no sign yet of how it would end. How the prayer was met the story tells a few verses on, in 28:25, which returns to these same people. Until then the reader is left where Musa (AS) was: walking, watching and asking.",
            "bn": "আয়াতটি সামনে রাখে এমন একটি ধরন, যা ভয় পাওয়া যেকোনো মুমিন অনুসরণ করতে পারেন। বেরোনোর যে পথ খোলা ছিল, আন্তরিক এক সতর্কবাণী শুনে তিনি সঙ্গে সঙ্গে সে পথ ধরলেন। ভয় নেই, এমন ভানও করেননি। কুরআন তাঁর ভয়ের কথা লিখে রেখেছে দুবার, একই দুই শব্দে। আর পথে থাকতেই, শেষটা কী হবে তার কোনো আভাস না পেয়েই, তিনি রবের সঙ্গে কথা বলেছেন। দোয়ার জবাব কীভাবে এল, কাহিনি তা বলে কয়েক আয়াত পরে, ২৮:২৫ আয়াতে, যেখানে এই একই সম্প্রদায়ের কথা আবার আসে। ততক্ষণ পাঠক থাকেন সেখানেই, যেখানে ছিলেন মূসা (আঃ): পথ চলছেন, সজাগ আছেন, আর চেয়ে যাচ্ছেন।"
          }
        ]
      }
    ]
  },
  "28:23": {
    "sections": [
      {
        "h": {
          "en": "He Reached the Water",
          "bn": "পানির ধারে এসে পৌঁছানো"
        },
        "p": [
          {
            "en": "Wa-lamma warada ma'a Madyan: and when he reached the water of Madyan. Musa (AS) had left Pharaoh's city afraid in 28:21, and in 28:22 he hoped his Lord would guide him to the sound way. This verse is the first scene at the other end of that road, and it opens at a well. Al-Baghawi says the water was a well from which the people used to water their livestock, and Ibn Kathir that shepherds used to come to it.",
            "bn": "ওয়া লাম্মা ওয়ারাদা মাআ মাদইয়ান: তিনি যখন মাদইয়ানের পানির কাছে পৌঁছলেন। ২৮:২১ আয়াতে মূসা (আঃ) ভয় নিয়ে ফেরাউনের শহর ছেড়েছিলেন। ২৮:২২ আয়াতে আশা করেছিলেন, তাঁর রব তাঁকে সঠিক পথ দেখাবেন। সেই পথের অন্য প্রান্তের প্রথম দৃশ্য এই আয়াত, আর তার শুরু এক কূপের ধারে। বাগাভী বলেন, এই পানি আসলে এক কূপ, যেখান থেকে লোকেরা পশুকে পানি খাওয়াত। ইবন কাসীর বলেন, রাখালেরা সেখানে আসত।"
          },
          {
            "en": "Al-Qurtubi stops at the first verb. Warada can mean entering the thing one comes to, he says, and it can mean reaching it without going in. Here it is the second: Musa (AS) arrived at the water, he did not step into it. Al-Qurtubi supports this with a line of Zuhayr, in which travellers come to blue water and lay down their staffs to camp. The same word carries a much weightier dispute in 19:71, which the reflection on 19:72 sets out. Madyan, he adds, is a known town, though it has also been said to be a tribe descended from Madyan, son of Ibrahim (AS).",
            "bn": "কুরতুবী থামেন প্রথম ক্রিয়াটিতেই। তাঁর কথায়, ওয়ারাদা মানে কখনো কোনো কিছুর ভেতরে ঢোকা, কখনো ভেতরে না ঢুকে শুধু তার কাছে পৌঁছানো। এখানে দ্বিতীয় অর্থটিই খাটে: মূসা (আঃ) পানির ধারে এসেছিলেন, পানিতে নামেননি। এর সমর্থনে তিনি যুহাইরের একটি কবিতার লাইন আনেন। সেখানে মুসাফিরেরা নীল পানির কাছে এসে লাঠি নামিয়ে রেখে তাঁবু ফেলে। একই শব্দ নিয়ে অনেক গুরুতর এক মতভেদ আছে ১৯:৭১ আয়াতে, ১৯:৭২ আয়াতের আলোচনায় তা এসেছে। কুরতুবী আরও বলেন, মাদইয়ান পরিচিত এক শহর। তবে এমনও বলা হয়েছে যে এটি ইবরাহীম (আঃ)-এর ছেলে মাদইয়ানের বংশের এক গোত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "A Crowd, and Two Apart",
          "bn": "একদিকে ভিড়, একপাশে দুজন"
        },
        "p": [
          {
            "en": "Wajada 'alayhi ummatan mina n-nasi yasqun: he found at it a crowd of people watering. At-Tabari explains umma here as a group, as-Suddi as a great number of people, and al-Qurtubi as a large gathering. What they were watering the verse leaves unsaid; at-Tabari supplies it, their herds and livestock, and Ibn Ishaq calls them owners of camels and sheep. As-Sa'di adds that they were a people with many animals. The picture is of a busy well.",
            "bn": "ওয়াজাদা আলাইহি উম্মাতাম মিনান নাসি ইয়াসকূন: সেখানে তিনি একদল মানুষকে পেলেন, তারা পানি খাওয়াচ্ছে। তাবারী এখানে উম্মাহর অর্থ করেন একটি দল, সুদ্দী বলেন অনেক মানুষ, আর কুরতুবী বলেন বড় এক জমায়েত। কাকে পানি খাওয়াচ্ছে, আয়াত তা বলে না। তাবারী সেটা পূরণ করে দেন: তাদের গবাদি পশুকে। ইবন ইসহাকের বর্ণনায় তারা ছিল উট আর ভেড়া-ছাগলের মালিক। সা'দী যোগ করেন, তাদের পশু ছিল প্রচুর। সব মিলিয়ে ব্যস্ত এক কূপের ছবি।"
          },
          {
            "en": "Then the same verb comes a second time: wa wajada min dunihimu mra'atayni tadhudan, and he found, apart from them, two women holding back. The crowd gets one finding and the two women another of their own. Al-Baghawi takes min dunihim simply as other than that group, and the Muyassar says the two stood alone, away from the people. Al-Qurtubi reads it as a direction: on the side from which Musa (AS) was coming, so that he reached the two women before he reached the crowd. On that reading, the first people he came to at the well were the ones who were waiting.",
            "bn": "এরপর একই ক্রিয়া দ্বিতীয়বার আসে: ওয়া ওয়াজাদা মিন দূনিহিমুমরাআতাইনি তাযূদান, আর তাদের থেকে আলাদা তিনি পেলেন দুজন নারীকে, যাঁরা আগলে রাখছেন। ভিড়ের জন্য একবার বলা হলো 'পেলেন', দুই নারীর জন্য আলাদা করে আরেকবার। বাগাভীর কাছে মিন দূনিহিম মানে শুধু সেই দলটি ছাড়া অন্য কেউ। মুয়াসসার বলে, তাঁরা দুজন লোকজন থেকে দূরে একা ছিলেন। কুরতুবী কথাটিকে দিক হিসেবে বোঝেন: মূসা (আঃ) যেদিক থেকে আসছিলেন, সেই দিকে। তাই ভিড়ের কাছে যাওয়ার আগে তিনি পৌঁছান এই দুজনের কাছে। এ অর্থ ধরলে কূপের ধারে তিনি প্রথম যাঁদের পেলেন, তাঁরা অপেক্ষায় থাকা মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Back, but From What?",
          "bn": "আগলে রাখা, কিন্তু কী থেকে?"
        },
        "p": [
          {
            "en": "Tadhudan comes from dhada, a word at-Tabari explains from the life of herders: a man does this to his sheep when any of them is about to stray and go off, and he turns it back and holds it. He glosses it here as the two holding their flock, and relays the meaning of holding from Ibn 'Abbas, Sa'id ibn Jubayr and as-Suddi. The verse gives the verb no object, though. It does not say what they held, or from what. Al-Qurtubi's commentary offers two reasons for the silence: to leave the matter open for the listener, or because the listener already knows it.",
            "bn": "তাযূদান এসেছে যাদা থেকে। তাবারী শব্দটি বোঝান রাখালের জীবন দিয়ে: পালের কোনো পশু যখন ছুটে চলে যেতে চায়, রাখাল তাকে ফিরিয়ে আনে, আটকে রাখে। এই কাজটাই শব্দটির অর্থ। এখানে তিনি মানে করেন, দুজন নিজেদের পাল আটকে রাখছিলেন। আটকে রাখার এই অর্থ তিনি ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর ও সুদ্দী থেকেও আনেন। কিন্তু তাঁরা কাকে আটকাচ্ছিলেন, আর কী থেকে, আয়াত তা খুলে বলে না। কুরতুবীর তাফসীরে এই নীরবতার দুটি কারণ আছে। হয় শ্রোতার জন্য কথাটা অস্পষ্ট রাখা হয়েছে, নয়তো শ্রোতা এমনিতেই তা জানে।"
          },
          {
            "en": "The commentators fill the gap in four ways. The first is that they kept their flock back until the people had finished and the well was clear. Abu Malik says this, Ibn Ishaq says they held it from the water, and Ibn 'Abbas, in al-Qurtubi, adds that they feared the strong men watering there. The second, from Qatada, is that they were keeping the people off their flock. The third is that they kept their animals from mixing with other people's; al-Baghawi has it from al-Hasan and al-Qurtubi from Ibn Sallam. The fourth, which al-Baghawi gives without a name, is that they kept them from straying.",
            "bn": "ফাঁকটা পূরণ করতে তাফসীরকারদের চারটি মত পাওয়া যায়। প্রথম মত: লোকেরা শেষ করে কূপ খালি না করা পর্যন্ত তাঁরা নিজেদের পাল আটকে রাখছিলেন। আবু মালিক এ কথা বলেন। ইবন ইসহাক বলেন, তাঁরা পাল আটকাচ্ছিলেন পানি থেকে। কুরতুবীতে ইবন আব্বাস (রাঃ) যোগ করেন, শক্তিশালী পানি-তোলা লোকদের তাঁরা ভয় পাচ্ছিলেন। দ্বিতীয় মত কাতাদার: তাঁরা লোকজনকে নিজেদের পাল থেকে দূরে রাখছিলেন। তৃতীয় মত: তাঁদের পশু যেন অন্যদের পশুর সঙ্গে মিশে না যায়। বাগাভী এটি আনেন হাসান থেকে, কুরতুবী আনেন ইবন সাল্লাম থেকে। চতুর্থ মতটি বাগাভী কারও নাম ছাড়াই দেন: পশুগুলো যেন ছুটে হারিয়ে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Answer Settles the Verb",
          "bn": "শব্দের অর্থ মেলে তাঁদের জবাবে"
        },
        "p": [
          {
            "en": "At-Tabari decides between the first two views by listening to the conversation that follows. Musa (AS) asks the women about their holding back, and they reply that they do not water until the shepherds have driven off. That, he argues, explains why their watering comes late. Had they been keeping people away from the flock, they would surely have explained why they kept people away. Al-Qurtubi relays the same argument from an-Nahhas, and al-Baghawi too calls the first view the soundest because of what comes after it. For these three, the women's own answer settles the disputed word.",
            "bn": "প্রথম দুই মতের মধ্যে তাবারী ফয়সালা করেন পরের কথোপকথন শুনে। মূসা (আঃ) তাঁদের আটকে রাখার কারণ জানতে চান। তাঁরা বলেন, রাখালেরা না সরা পর্যন্ত আমরা পানি খাওয়াই না। তাবারীর যুক্তি, এ জবাব জানায় তাঁদের পানি খাওয়াতে দেরি হয় কেন। তাঁরা যদি লোকজনকে পাল থেকে দূরে রাখতেন, তাহলে নিশ্চয়ই বলতেন লোকজনকে দূরে রাখছেন কেন। কুরতুবী একই যুক্তি আনেন নাহহাসের কাছ থেকে। বাগাভীও পরের কথার কারণেই প্রথম মতটিকে সবচেয়ে সঠিক বলেন। তাই এই তিনজনের কাছে বিতর্কিত শব্দটির অর্থ ঠিক করে দেয় দুই নারীর নিজেদের জবাব।"
          },
          {
            "en": "At-Tabari also takes up a point of language. Some Kufan scholars of Arabic held that this verb is used only of sheep and camels, never of holding back a person. He answers that the Prophet ﷺ used it of people, in a saying about his Cistern; a report of that saying, close to at-Tabari's wording, is in Sahih Muslim (2301), from Thawban. Al-Qurtubi points to another narration with the same verb, also about the Cistern. It is in Sahih Muslim (249), and the reflections on 9:100 and 59:10 quote its opening. Neither report is about this verse. They are brought only to show how the word is used.",
            "bn": "তাবারী ভাষার একটি প্রশ্নও তোলেন। কুফার কোনো কোনো আরবি ভাষাবিদ বলতেন, শব্দটি শুধু ভেড়া-ছাগল আর উটের বেলায় চলে, মানুষকে আটকে রাখার বেলায় নয়। তাবারীর জবাব, নবী ﷺ নিজেই শব্দটি মানুষের বেলায় বলেছেন, তাঁর হাওয নিয়ে এক কথায়। তাবারীর শব্দের কাছাকাছি একটি বর্ণনা আছে সহীহ মুসলিমে (২৩০১), সাওবান (রাঃ) থেকে। কুরতুবী একই শব্দের আরেকটি বর্ণনার দিকে ইশারা করেন, সেটিও হাওয নিয়ে। তা আছে সহীহ মুসলিমে (২৪৯), যার শুরুর অংশ ৯:১০০ ও ৫৯:১০ আয়াতের আলোচনায় উদ্ধৃত হয়েছে। কোনোটিই এ আয়াত নিয়ে নয়। শব্দটির ব্যবহার দেখাতেই এগুলো আনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question for the Burdened",
          "bn": "কষ্টে থাকা মানুষকে করা প্রশ্ন"
        },
        "p": [
          {
            "en": "Qala ma khatbukuma: he said, what is the matter with you two? At-Tabari glosses khatb as affair and concern, and says the Arabs ask a man ma khatbuk when they mean, what is your business and your state? Ibn 'Atiyya, quoted by al-Qurtubi, hears more in it. A question with khatb, he says, is put to someone afflicted or oppressed, or to someone pitied, or to one who does something objectionable; in short, it is as though something is wrong. On his account, the very word Musa (AS) chose shows that he had seen that all was not well with them.",
            "bn": "কালা মা খাতবুকুমা: তিনি বললেন, আপনাদের দুজনের কী হয়েছে? তাবারী খাতব শব্দের অর্থ করেন ব্যাপার, অবস্থা। তিনি বলেন, আরবরা কাউকে মা খাতবুক বললে জানতে চায়, তোমার ব্যাপার কী, তোমার কী অবস্থা? কুরতুবীর উদ্ধৃতিতে ইবন আতিয়্যা এর ভেতরে আরও কিছু শোনেন। তাঁর মতে, খাতব দিয়ে প্রশ্ন করা হয় বিপদে পড়া বা নির্যাতিত মানুষকে, অথবা যার জন্য মায়া লাগে তাকে, কিংবা যে আপত্তিকর কিছু করে বসেছে তাকে। মোট কথা, কোথাও যেন একটা গোলমাল আছে। এ হিসেবে মূসা (আঃ)-এর বেছে নেওয়া শব্দটিই বলে দেয়, তাঁদের যে কোনো অসুবিধা হচ্ছে তা তিনি দেখতে পেয়েছিলেন।"
          },
          {
            "en": "The commentators describe what moved him to ask. Ibn Ishaq says that he felt mercy for them, and concern came over him, when he saw their weakness and saw the people prevailing over the water to their exclusion. Ibn Kathir says his heart softened and he pitied them, as does the Muyassar. The question itself is practical. Ibn 'Abbas has him ask why they stood apart and did not water with the people, and at-Tabari and Ibn Kathir fill it out in the same way. He did not guess at the reason. He asked, and let them tell it.",
            "bn": "কী তাঁকে প্রশ্ন করতে টেনে নিল, তাফসীরকারেরা তা বলেন। ইবন ইসহাকের বর্ণনায়, তিনি তাঁদের দুর্বল অবস্থা দেখলেন, আর দেখলেন লোকেরা পানি দখল করে আছে, তাঁরা সুযোগ পাচ্ছেন না। তখন তাঁর মনে দয়া জাগল, তাঁদের নিয়ে একটা দুশ্চিন্তাও ঢুকল। ইবন কাসীর বলেন, তাঁর মন নরম হলো, তাঁদের জন্য মায়া হলো। মুয়াসসারও একই কথা বলে। প্রশ্নটা কিন্তু একেবারে কাজের। ইবন আব্বাস (রাঃ)-এর বর্ণনায় তিনি জানতে চান, তাঁরা আলাদা দাঁড়িয়ে কেন, সবার সঙ্গে পানি খাওয়াচ্ছেন না কেন। তাবারী আর ইবন কাসীরও প্রশ্নটা এভাবেই খুলে দেন। কারণটা তিনি আন্দাজ করে নেননি। জিজ্ঞেস করেছেন, তাঁদেরই বলতে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Shepherds Turn Away",
          "bn": "রাখালেরা ফিরে গেলে তবেই"
        },
        "p": [
          {
            "en": "Qalata la nasqi hatta yusdira r-ri'a': they said, we do not water until the shepherds drive off. The last verb is recited in two ways. Most read yusdira, until the shepherds take their animals away from the water. Abu Ja'far, Abu 'Amr and Ibn 'Amir read yasdura, until the shepherds themselves go back from it. At-Tabari finds the two close in meaning, each recited by learned reciters, and says whoever reads either is right. Al-Qurtubi notes that sadara is the opposite of warada. So a verse that began with one man's arrival at the water now waits for others to leave it.",
            "bn": "কালাতা লা নাসকী হাত্তা ইউসদিরার রিআ: তাঁরা বললেন, রাখালেরা না সরা পর্যন্ত আমরা পানি খাওয়াই না। শেষের ক্রিয়াটি দুইভাবে পড়া হয়। বেশির ভাগ কারী পড়েন ইউসদিরা, অর্থাৎ রাখালেরা যতক্ষণ না পশুগুলোকে পানি থেকে সরিয়ে নেয়। আবু জাফর, আবু আমর ও ইবন আমির পড়েন ইয়াসদুরা, অর্থাৎ রাখালেরা নিজেরা যতক্ষণ না ফিরে যায়। তাবারীর কাছে দুটির অর্থ কাছাকাছি, দুটিই আলেম কারীদের পড়া, যেটিই কেউ পড়ুক সে ঠিক পড়েছে। কুরতুবী জানান, সাদারা হলো ওয়ারাদার উল্টো। তাই যে আয়াত শুরু হয়েছিল একজনের পানির কাছে আসা দিয়ে, এখানে এসে তা অপেক্ষা করে অন্যদের চলে যাওয়ার।"
          },
          {
            "en": "Several commentators hear a settled habit in this. As-Sa'di words it so: the custom has been that we get no watering until the shepherds take their animals off. Al-Qurtubi says it was the women's way to take their time until the people had left the water and it was clear. What they then had was what others left. Ibn 'Abbas, Ibn Jurayj and al-Baghawi all describe them watering from what remained after the shepherds' herds. Al-Qurtubi relays from a group that when nothing remained in the trough, the women's flock went thirsty.",
            "bn": "কয়েকজন তাফসীরকার এ কথায় শোনেন রোজকার নিয়ম। সা'দী কথাটা এভাবে সাজান: নিয়মই দাঁড়িয়ে গেছে, রাখালেরা পশু সরিয়ে না নেওয়া পর্যন্ত আমাদের পানি জোটে না। কুরতুবী বলেন, ধীরেসুস্থে অপেক্ষা করাই ছিল তাঁদের অভ্যাস, যতক্ষণ না লোকেরা চলে গিয়ে পানির ধারটা ফাঁকা হয়। তখন তাঁরা পেতেন অন্যদের রেখে যাওয়া পানি। ইবন আব্বাস (রাঃ), ইবন জুরাইজ ও বাগাভী তিনজনই বলেন, রাখালদের পশুর পানি খাওয়া হয়ে গেলে যা বাঁচত, তা থেকেই তাঁরা নিজেদের পশুকে খাওয়াতেন। কুরতুবী একদলের বরাতে জানান, চৌবাচ্চায় কিছু না বাঁচলে তাঁদের পাল পিপাসার্তই থেকে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence About Their Father",
          "bn": "বাবাকে নিয়ে একটি বাক্য"
        },
        "p": [
          {
            "en": "Wa abuna shaykhun kabir: and our father is a very old man. Musa (AS) had not asked about their father, yet the sentence belongs to the answer. Ma'arif al-Qur'an explains why: anyone would wonder whether the family had no man to do this work, and they replied to that before anyone raised it. At-Tabari says that age and weakness left him unable to water his animals, and Ibn Ishaq that he could not lay his own hand to it. Ibn Kathir paraphrases what the two women meant: this is the condition that has driven us to what you see.",
            "bn": "ওয়া আবূনা শাইখুন কাবীর: আর আমাদের বাবা খুবই বৃদ্ধ মানুষ। মূসা (আঃ) তাঁদের বাবার কথা জিজ্ঞেস করেননি, তবু বাক্যটি জবাবেরই অংশ। কেন, তা মাআরিফুল কুরআন বোঝায়: শুনলে যে কারও মনে হবে, এ কাজের জন্য পরিবারে কি কোনো পুরুষ নেই? কেউ প্রশ্নটা তোলার আগেই তাঁরা উত্তর দিয়ে দেন। তাবারী বলেন, বয়স আর দুর্বলতায় তিনি নিজের পশুকে পানি খাওয়াতে পারতেন না। ইবন ইসহাক বলেন, নিজের হাতে এ কাজ ধরার শক্তিও তাঁর ছিল না। ইবন কাসীর দুই নারীর মনের কথাটা খুলে দেন: এই অবস্থাই আমাদের বাধ্য করেছে সেই কাজে, যা আপনি দেখছেন।"
          },
          {
            "en": "As-Sa'di draws out what lies under the few words: their father has no strength for the watering, they have no strength of their own to manage it, and there are no men of theirs to push in among the shepherds. The reply is honest and complete. It names the obstacle and the reason, and the verse records in it no request for help. Who the father was, the verse does not say. The commentators disagree, the question is unsettled, and the reflection on 28:27 sets out their views. Here he is what his daughters call him: an old man, with a flock that still had to drink.",
            "bn": "অল্প কথার নিচে কী আছে, সা'দী তা তুলে আনেন: পানি খাওয়ানোর শক্তি তাঁদের বাবার নেই, তাঁদের নিজেদেরও সেই জোর নেই, আর রাখালদের ভিড় ঠেলে ঢোকার মতো কোনো পুরুষও তাঁদের নেই। জবাবটা সৎ, আর তাতে কিছু বাদ পড়ে না। বাধা কোথায় আর কারণ কী, দুটোই তাঁরা বলেন। তাঁরা সাহায্য চেয়েছেন, এমন কথা আয়াতে নেই। বাবা কে ছিলেন, আয়াতে তা নেই। তাফসীরকারেরা এ নিয়ে একমত নন, প্রশ্নটির মীমাংসাও হয়নি। ২৮:২৭ আয়াতের আলোচনায় মতগুলো আছে। এখানে তাঁর পরিচয় সেটুকুই, যা মেয়েরা দেন: একজন বৃদ্ধ মানুষ, যাঁর পালের তখনো পানি খাওয়া বাকি।"
          }
        ]
      },
      {
        "h": {
          "en": "Daughters at Work, Customs Apart",
          "bn": "মেয়েদের কাজ, নানা সমাজের রীতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a question that readers still ask: how could a father be content for his two daughters to water livestock? His answer has two parts. It is not forbidden, he says, and religion does not refuse it. As for muru'a, a person's sense of honour, people differ over it and customs vary: the ways of the Arabs are not those of other peoples, and the way of the desert is not the way of the town. This holds all the more, he adds, where there is need. He rests the matter on custom and circumstance.",
            "bn": "কুরতুবী এমন এক প্রশ্ন তোলেন, যা পাঠক আজও করেন: দুই মেয়ে পশুকে পানি খাওয়াবেন, বাবা তা মেনে নিলেন কীভাবে? তাঁর জবাব দুই ভাগে। প্রথমত, এটি নিষিদ্ধ নয়, দ্বীনও এতে আপত্তি করে না। দ্বিতীয়ত, মুরুআত বা আত্মমর্যাদাবোধের প্রশ্নে মানুষ একমত নয়, রীতিও নানা রকম। আরবদের চালচলন অন্য জাতির মতো নয়, মরুভূমির মানুষের ধারা শহরের মানুষের মতো নয়। তিনি যোগ করেন, অবস্থাটা যখন প্রয়োজনের, তখন কথাটা আরও বেশি খাটে। বিষয়টি তিনি ছেড়ে দেন রীতি আর পরিস্থিতির উপর।"
          },
          {
            "en": "Al-Baghawi hears the circumstance in the reply itself: their father could not water his animals, and that is why the two of them had to water the flock. Ibn Ishaq words the rest of it: we wait for the people, and when they have finished we water and then go. This reflection adds no ruling of its own on women's work, then or now. What the verse shows is narrower and plain. Two daughters carried a duty their father could no longer carry. They waited with patience and dignity, and when a stranger asked, they told him the truth in a few words.",
            "bn": "সেই পরিস্থিতির কথা বাগাভী শোনেন তাঁদের জবাবেই: বাবা নিজের পশুকে পানি খাওয়াতে পারতেন না, তাই পালকে পানি খাওয়ানোর কাজটা তাঁদের দুজনকেই করতে হয়েছে। জবাবের বাকিটা ইবন ইসহাক সাজান এভাবে: আমরা লোকজনের জন্য অপেক্ষা করি, তারা শেষ করলে পানি খাইয়ে ফিরে যাই। নারীদের কাজ নিয়ে, সেকালের হোক বা একালের, এ আলোচনা নিজে থেকে কোনো বিধান দেয় না। আয়াত যা দেখায় তা আরও ছোট, আর স্পষ্ট। বাবা যে দায়িত্ব আর বইতে পারছিলেন না, দুই মেয়ে তা কাঁধে নিয়েছিলেন। তাঁরা ধৈর্য আর মর্যাদা নিয়ে অপেক্ষা করেছেন। অচেনা একজন জানতে চাইলে অল্প কথায় সত্যটা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Crowd Left Undone",
          "bn": "ভিড়ের মানুষ যা করেনি"
        },
        "p": [
          {
            "en": "As-Sa'di does find a fault at this well, and he places it on the men. The two women held their flock back, he writes, because they could not push in among the men, and because of the men's miserliness and lack of muru'a in not watering for them. The verse itself says only that people were watering and two were waiting; it does not mention anyone making room. Ma'arif al-Qur'an sets the other conduct beside this. Helping the weak, it says, was the practice of the prophets, and Musa (AS), a newcomer there himself, was the one who asked.",
            "bn": "সা'দী এ কূপের ধারে একটা দোষ দেখতে পান, আর সেই দোষ তিনি দেন পুরুষদের। তিনি লেখেন, দুই নারী পাল আটকে রেখেছিলেন কারণ পুরুষদের ভিড় ঠেলে তাঁরা এগোতে পারছিলেন না। আরেক কারণ ওই পুরুষদের কৃপণতা আর মুরুআতের অভাব, তারা তাঁদের পশুকে পানি খাইয়ে দেয়নি। আয়াত নিজে শুধু বলে, একদল পানি খাওয়াচ্ছিল আর দুজন অপেক্ষায় ছিলেন। কেউ জায়গা ছেড়ে দিয়েছে, এমন কথা তাতে নেই। মাআরিফুল কুরআন এর পাশে রাখে অন্য আচরণটি: দুর্বলকে সাহায্য করা ছিল নবীদের রীতি। মূসা (আঃ) নিজেও সেখানে নবাগত, তবু তিনিই এগিয়ে জিজ্ঞেস করেছিলেন।"
          },
          {
            "en": "This describes one crowd at one well. It licenses nothing against any living person or community, nor against the people of that land today, and the women's difficulty in a press of men is no verdict on women. None of the commentaries read here attaches a hadith of the Prophet ﷺ to the scene. Some carry reports of how he watered the flock; those belong to the next verse, and the reflection on 28:24 follows them. What 28:23 leaves with us comes before the help itself: noticing who has been left at the edge, and asking them what is wrong.",
            "bn": "এখানে বর্ণনা আছে একটি কূপের ধারের একটি ভিড়ের। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, সেই ভূখণ্ডের আজকের মানুষের বিরুদ্ধেও নয়। পুরুষদের ভিড়ে দুই নারীর অসুবিধা হয়েছিল, তা নারীদের সম্পর্কে কোনো রায়ও নয়। এ আলোচনার জন্য পড়া কোনো তাফসীরই এ দৃশ্যের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। তিনি কীভাবে পানি খাইয়েছিলেন, তা নিয়ে কিছু বর্ণনা আছে। সেগুলো পরের আয়াতের কথা, ২৮:২৪ আয়াতের আলোচনায় এসেছে। ২৮:২৩ আমাদের হাতে দিয়ে যায় সাহায্যেরও আগের কাজটুকু: কে কিনারায় পড়ে আছে তা খেয়াল করা, আর তাকে জিজ্ঞেস করা, কী হয়েছে।"
          }
        ]
      }
    ]
  },
  "28:24": {
    "sections": [
      {
        "h": {
          "en": "At the End of a Flight",
          "bn": "পালিয়ে আসা পথের শেষে"
        },
        "p": [
          {
            "en": "The verse stands at the end of a flight. At 28:20 a man came running from the far end of the city to warn Musa (AS) that the notables were conferring to kill him, and at 28:21 he left fearful and watchful, praying to be saved from the wrongdoing people. Ibn Kathir's abridged commentary notes that he went out alone, unused to solitude, having lived until then in ease and in a position of leadership. At 28:22, facing toward Madyan, he hoped his Lord would guide him to the sound way.",
            "bn": "আয়াতটি এসেছে এক পলায়নের শেষ প্রান্তে। ২৮:২০ আয়াতে শহরের দূর প্রান্ত থেকে এক লোক ছুটে এসে মূসা (আঃ)-কে সতর্ক করে যে নেতারা তাঁকে হত্যার পরামর্শ করছে। ২৮:২১ আয়াতে তিনি ভীত ও সতর্ক অবস্থায় বেরিয়ে পড়েন, আর দোয়া করেন যেন যালিম সম্প্রদায় থেকে রক্ষা পান। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর জানায়, তিনি একা বেরিয়েছিলেন। একাকীত্বে তিনি অভ্যস্ত ছিলেন না, কারণ এর আগে তাঁর জীবন কেটেছে স্বাচ্ছন্দ্যে, নেতৃত্বের আসনে। ২৮:২২ আয়াতে মাদইয়ানের দিকে মুখ করে তিনি আশা করেন, তাঁর রব তাঁকে সঠিক পথ দেখাবেন।"
          },
          {
            "en": "The events behind this flight have their own pages in this collection: the single blow of 28:15, which Musa (AS) himself named the work of Satan, and the anxious morning of 28:18. At 28:23 he reaches the water of Madyan and finds a crowd of people watering and, apart from them, two women holding their flock back. Asked what is wrong, they answer that they do not water until the shepherds have driven off, and that their father is a very old man.",
            "bn": "এই পলায়নের পেছনের ঘটনাগুলো এ সংকলনে আলাদা করে আলোচিত হয়েছে: ২৮:১৫ আয়াতের সেই একটিমাত্র আঘাত, যাকে মূসা (আঃ) নিজেই শয়তানের কাজ বলেছিলেন, আর ২৮:১৮ আয়াতের উৎকণ্ঠার সকাল। ২৮:২৩ আয়াতে তিনি মাদইয়ানের পানির কাছে পৌঁছান। দেখেন একদল লোক পশুকে পানি খাওয়াচ্ছে, আর তাদের থেকে একটু দূরে দুজন নারী নিজেদের পাল আগলে রেখেছে। কী হয়েছে জিজ্ঞেস করলে তারা বলে, রাখালেরা সরে না যাওয়া পর্যন্ত আমরা পানি খাওয়াই না, আর আমাদের পিতা খুবই বৃদ্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Drawn for Strangers",
          "bn": "অচেনাদের জন্য পানি তোলা"
        },
        "p": [
          {
            "en": "Fa-saqa lahuma: so he watered for them. At-Tabari reads it plainly: Musa watered the two women's livestock for them. As-Sa'di dwells on the motive behind the act. Musa (AS) was moved with tenderness and mercy for them, he says, and watered for them without seeking any wage from them, having no aim other than the face of Allah. The verse records no bargaining at the well. When a reward does come, in 28:25, it comes afterwards as an invitation from their father.",
            "bn": "ফাসাকা লাহুমা: তখন তিনি তাদের হয়ে পানি খাওয়ালেন। তাবারী সোজা অর্থ করেন: মূসা দুই নারীর পশুগুলোকে তাদের হয়ে পানি পান করালেন। সা'দী কাজটির পেছনের উদ্দেশ্যের দিকে নজর দেন। তাঁর ভাষায়, তাদের জন্য মূসা (আঃ)-এর মন কোমল হলো, দয়া জাগল। তিনি তাদের কাছে কোনো পারিশ্রমিক চাননি, আল্লাহর সন্তুষ্টি ছাড়া আর কোনো লক্ষ্যও তাঁর ছিল না। কূপের ধারে কোনো দর-কষাকষির কথা আয়াতে নেই। প্রতিদানের প্রসঙ্গ আসে পরে, ২৮:২৫ আয়াতে, তাদের পিতার দাওয়াত হয়ে।"
          },
          {
            "en": "How he watered is told in reports, not in the verse. Ibn Kathir quotes, through Abu Bakr ibn Abi Shayba, a report from 'Umar ibn al-Khattab: when the shepherds had finished, they put a rock back over the well that only ten men could lift. Musa (AS) heard the two women out, went to the stone and lifted it, then drew no more than a single bucket before the flock had drunk its fill. Ibn Kathir closes the report with his own verdict on it, isnad sahih, a sound chain. It is a Companion's report, not a saying of the Prophet.",
            "bn": "কীভাবে তিনি পানি তুলেছিলেন, তা আয়াতে নেই, আছে বর্ণনায়। ইবন কাসীর আবু বকর ইবন আবী শাইবার সূত্রে উমর ইবনুল খাত্তাবের একটি বর্ণনা আনেন। রাখালেরা কাজ শেষ করে কূপের মুখে আবার একটি পাথর চাপা দিত, যা ১০ জন পুরুষ ছাড়া তোলা যেত না। দুই নারীর কাছে তাদের কথা শুনে মূসা (আঃ) পাথরটির কাছে গিয়ে তা তুলে ফেললেন, তারপর মাত্র এক বালতি পানি তুলতেই পালের পিপাসা মিটে গেল। বর্ণনার শেষে ইবন কাসীর নিজের মূল্যায়ন দেন: ইসনাদ সহীহ, অর্থাৎ সূত্রটি বিশুদ্ধ। এটি একজন সাহাবীর বর্ণনা, নবী (ﷺ)-এর বাণী নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi, gives the same picture from some narrations. After watering, the shepherds used to set a very heavy stone over the mouth of the well, so the two girls were left with only what water remained. Ten men together could move it, but Musa (AS) removed it by himself. Ma'arif suggests that this is perhaps why one of the girls later called him strong, the word of 28:26, where she urges her father to hire him because the best one hired is the strong and the trustworthy.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর বরাতে একই চিত্র দেয়, কিছু বর্ণনায় পাওয়া কথা হিসেবে। পানি খাওয়ানো শেষে রাখালেরা কূপের মুখে খুব ভারী একটি পাথর বসিয়ে দিত, ফলে মেয়ে দুটির ভাগে জুটত শুধু অবশিষ্ট পানি। ১০ জন মানুষ মিলে পাথরটা সরাতে পারত, অথচ মূসা (আঃ) একাই তা সরালেন। মাআরিফের ধারণা, হয়তো এ কারণেই একটি মেয়ে পরে তাঁকে শক্তিশালী বলেছিল। শব্দটি ২৮:২৬ আয়াতের, যেখানে সে পিতাকে বলে তাঁকে কাজে নিতে, কারণ মজুর হিসেবে সেরা সে-ই, যে শক্তিশালী ও বিশ্বস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Under a Samura Tree",
          "bn": "সামুরা গাছের ছায়ায়"
        },
        "p": [
          {
            "en": "Thumma tawalla ila az-zill: then he turned away to the shade. The verse says only the shade; the commentators give it a tree. Ibn Kathir reports from Ibn 'Abbas, Ibn Mas'ud and as-Suddi that he sat beneath a tree. At-Tabari quotes as-Suddi naming it a samura, a thorny acacia, and al-Qurtubi gives the same from Ibn Mas'ud. As-Sa'di reads the turn to the shade as a clue to the hour: it was a time of fierce heat, the middle of the day, and he rested in that shade after his toil.",
            "bn": "সুম্মা তাওয়াল্লা ইলায যিল্ল: তারপর তিনি ফিরে গেলেন ছায়ার দিকে। আয়াতে শুধু ছায়ার কথা, তাফসীরকারেরা সেখানে একটি গাছের কথা বলেন। ইবন কাসীর ইবন আব্বাস, ইবন মাসউদ ও সুদ্দী থেকে বর্ণনা করেন যে তিনি একটি গাছের নিচে বসেছিলেন। তাবারী সুদ্দীর কথা উদ্ধৃত করেন, গাছটি ছিল সামুরা, এক ধরনের কাঁটাওয়ালা বাবলা। কুরতুবী একই কথা আনেন ইবন মাসউদ থেকে। সা'দী ছায়ার দিকে যাওয়াকে সময়ের ইঙ্গিত হিসেবে পড়েন: তখন ছিল প্রচণ্ড গরমের সময়, ভরদুপুর, আর পরিশ্রমের পর তিনি সেই ছায়ায় বিশ্রাম নিলেন।"
          },
          {
            "en": "Al-Baghawi adds that he sat in its shade because of the intensity of the heat, and that he was hungry. At-Tabari and Ibn Kathir both carry a report from 'Abdullah ibn Mas'ud: he urged a camel on for two nights until he reached Madyan at dawn, and asked about the tree where Musa (AS) had taken shelter. He found a green tree, fresh and glistening. His camel, which was hungry, reached for it, worked at it for a while, then spat it out. He prayed to Allah for Musa (AS) and turned back.",
            "bn": "বাগাভী যোগ করেন, প্রচণ্ড গরমের কারণে তিনি গাছের ছায়ায় বসেছিলেন, আর তখন তিনি ক্ষুধার্ত। তাবারী ও ইবন কাসীর দুজনেই আবদুল্লাহ ইবন মাসউদের একটি বর্ণনা আনেন। তিনি দুই রাত একটানা উট হাঁকিয়ে ভোরে মাদইয়ান পৌঁছান, আর জিজ্ঞেস করেন সেই গাছটি কোথায়, যার তলায় মূসা (আঃ) আশ্রয় নিয়েছিলেন। দেখেন সবুজ, সতেজ, ঝলমলে একটি গাছ। তাঁর উটটি ছিল ক্ষুধার্ত, সে গাছটির দিকে মুখ বাড়াল, কিছুক্ষণ চিবাল, তারপর ফেলে দিল। তিনি মূসা (আঃ)-এর জন্য আল্লাহর কাছে দোয়া করে ফিরে এলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger in the Reports",
          "bn": "বর্ণনায় ক্ষুধার ছবি"
        },
        "p": [
          {
            "en": "The verse does not describe his body; the reports do. Ibn Kathir cites Ibn 'Abbas: Musa (AS) travelled from Egypt to Madyan with no food but herbs and the leaves of trees. He went barefoot, and before he reached Madyan the soles of his feet had come away. He sat in the shade, the same report goes on, while he was the chosen one of Allah among His creation, his stomach pressed to his back from hunger, the green of the herbs visible within him, and he in need of half a date.",
            "bn": "আয়াত তাঁর শরীরের বর্ণনা দেয় না, দেয় বর্ণনাগুলো। ইবন কাসীর ইবন আব্বাসের কথা উদ্ধৃত করেন: মিসর থেকে মাদইয়ান পর্যন্ত পথে মূসা (আঃ)-এর খাবার বলতে ছিল শুধু শাক আর গাছের পাতা। তিনি খালি পায়ে চলছিলেন, মাদইয়ান পৌঁছানোর আগেই তাঁর পায়ের তলা খসে গিয়েছিল। একই বর্ণনা বলে, তিনি ছায়ায় বসলেন, অথচ তিনি সৃষ্টির মধ্যে আল্লাহর বাছাই করা বান্দা। ক্ষুধায় তাঁর পেট পিঠের সঙ্গে লেগে গিয়েছিল, পেটের ভেতরের শাকের সবুজ রং বাইরে থেকে দেখা যাচ্ছিল, আর আধখানা খেজুরেরও তাঁর প্রয়োজন ছিল।"
          },
          {
            "en": "At-Tabari gathers similar wordings with their chains. From Ibn 'Abbas through Sa'id ibn Jubayr: when Musa fled from Pharaoh a severe hunger struck him, so that his insides could be seen through the skin of his belly. In another chain: he came to the water, and the green of the herbs could be seen in his stomach from his thinness. From Ibrahim: he said these words with neither a dirham nor a dinar on him. Qatada says only that the Prophet of Allah was in hardship.",
            "bn": "তাবারী সনদসহ একই ধরনের কয়েকটি বর্ণনা একত্র করেন। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস বলেন, ফেরাউনের কাছ থেকে পালানোর পর মূসা প্রচণ্ড ক্ষুধায় পড়েছিলেন, এমনকি পেটের চামড়ার ওপর দিয়ে ভেতরের নাড়িভুঁড়ি দেখা যাচ্ছিল। আরেক সনদে আছে, তিনি পানির কাছে এলেন, আর রোগা হয়ে যাওয়ায় তাঁর পেটে শাকের সবুজ রং দেখা যাচ্ছিল। ইবরাহীম বলেন: এ কথা যখন তিনি বলেন, তখন তাঁর কাছে একটি দিরহাম বা দীনারও ছিল না। কাতাদা শুধু এটুকু বলেন যে আল্লাহর নবী তখন কষ্টের মধ্যে ছিলেন।"
          },
          {
            "en": "Al-Qurtubi says he had not tasted food for seven days, and Ma'arif al-Qur'an repeats the seven days. Al-Baghawi and al-Qurtubi both keep the line from Ibn 'Abbas that, in that very state, he was the most honoured of creation before Allah. Al-Qurtubi draws the lesson himself. In this, he writes, is something to take heed of, and a sign of how slight this world is in the sight of Allah. The contrast carries the point: one of the most honoured before Allah sat in the shade with nothing to eat.",
            "bn": "কুরতুবী বলেন, সাতটি দিন তিনি কোনো খাবার মুখে দেননি। মাআরিফুল কুরআনও সাতটি দিনের কথা বলে। বাগাভী ও কুরতুবী দুজনেই ইবন আব্বাসের এ কথাটি রাখেন যে, ঠিক সেই অবস্থাতেও আল্লাহর কাছে তিনি ছিলেন সৃষ্টির মধ্যে সবচেয়ে সম্মানিত। শিক্ষাটা কুরতুবী নিজেই টানেন। তিনি লেখেন, এতে আছে শিক্ষা নেওয়ার উপাদান, আর আল্লাহর কাছে দুনিয়া যে কত তুচ্ছ তার ইঙ্গিত। বৈপরীত্যটাই মূল কথা: আল্লাহর কাছে সবচেয়ে সম্মানিতদের একজন ছায়ায় বসে আছেন, অথচ খাওয়ার মতো কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Khayr Read as Food",
          "bn": "খাইর মানে খাবার"
        },
        "p": [
          {
            "en": "Rabbi inni lima anzalta ilayya min khayrin faqir: my Lord, indeed I am, for whatever good You would send down to me, in need. At-Tabari glosses faqir with a single word, muhtaj, in need, and says the people of interpretation read the khayr here as food. From Mujahid, through several chains: food; and in another wording, he asked his Lord for nothing but food. From Ibn 'Abbas through Sa'id ibn Jubayr: a fill of food. Ibn Zayd: he was asking to be fed, for he had no food with him.",
            "bn": "রাব্বি ইন্নী লিমা আনযালতা ইলাইয়্যা মিন খাইরিন ফাকীর: হে আমার রব, তুমি আমার প্রতি যে কল্যাণই নাযিল করবে, আমি তার মুখাপেক্ষী। তাবারী ফাকীর শব্দের অর্থ দেন একটি শব্দে, মুহতাজ, অর্থাৎ অভাবী। তিনি জানান, তাফসীরকারেরা এখানে খাইর বলতে খাবার বুঝেছেন। কয়েকটি সনদে মুজাহিদ বলেন: খাবার। আরেক ভাষ্যে: তিনি রবের কাছে খাবার ছাড়া আর কিছু চাননি। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস বলেন: পেট ভরার মতো খাবার। ইবন যাইদ বলেন: তিনি খাবার চাইছিলেন, কারণ তাঁর কাছে কোনো খাবার ছিল না।"
          },
          {
            "en": "Al-Baghawi gives the same reading with two more wordings. From Ibn 'Abbas: he asked Allah for a piece of bread to keep his back upright. From Mujahid: he asked Him for nothing but bread. Al-Qurtubi goes further and says that all the commentators narrated it this way, that in these words he was asking for something to eat. The Muyassar, the briefest of the commentaries, keeps food as its single example and adds that hunger had grown severe upon him.",
            "bn": "বাগাভীও একই অর্থ দেন, সঙ্গে আরও দুটি ভাষ্য। ইবন আব্বাস বলেন: পিঠ সোজা রাখার মতো এক টুকরো রুটি তিনি আল্লাহর কাছে চেয়েছিলেন। মুজাহিদ বলেন: তিনি রুটি ছাড়া আর কিছু চাননি। কুরতুবী আরও এক ধাপ এগিয়ে বলেন, সব তাফসীরকারই এভাবে বর্ণনা করেছেন যে, এ কথায় তিনি খাওয়ার মতো কিছু চাইছিলেন। তাফসীরগুলোর মধ্যে সবচেয়ে সংক্ষিপ্ত মুয়াসসার খাবারকেই একমাত্র উদাহরণ হিসেবে রাখে, আর যোগ করে যে ক্ষুধা তখন তাঁকে কাবু করে ফেলেছিল।"
          },
          {
            "en": "Al-Qurtubi then shows the range of the word. Khayr can mean food, as here; wealth, as in 2:180, if he leaves khayr behind, and 100:8, and he is intense in his love of khayr; strength, as in 44:37, are they better, khayr, or the people of Tubba'; and worship, as in 21:73, where the prophets were inspired to fi'l al-khayrat, the doing of good deeds. The word is broad, and for these commentators it is the setting, a hungry traveller in the shade, that narrows it here.",
            "bn": "এরপর কুরতুবী শব্দটির পরিসর দেখান। খাইর মানে হতে পারে খাবার, যেমন এখানে। সম্পদ, যেমন ২:১৮০ আয়াতে, যদি সে খাইর রেখে যায়, আর ১০০:৮ আয়াতে, নিশ্চয়ই সে খাইরের ভালোবাসায় প্রবল। শক্তি, যেমন ৪৪:৩৭ আয়াতে, তারা কি বেশি খাইর, নাকি তুব্বার সম্প্রদায়। আর ইবাদত, যেমন ২১:৭৩ আয়াতে, যেখানে নবীদের প্রতি ওহি পাঠানো হয়েছিল ফি'লাল খাইরাত, অর্থাৎ সৎকাজ করার। শব্দটি প্রশস্ত। এই তাফসীরকারদের কাছে প্রেক্ষাপটই এখানে তাকে সংকীর্ণ করে দেয়: ছায়ায় বসা এক ক্ষুধার্ত মুসাফির।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lam Meaning Ila",
          "bn": "ইলার অর্থে লাম"
        },
        "p": [
          {
            "en": "The verse links faqir to what is needed with lam, in lima, rather than with ila. Al-Baghawi reports the people of language on this: the lam here carries the meaning of ila, since both faqir lahu and faqir ilayhi are said for being needy of something. He then lays the sentence out on that basis: for whatever good You have sent down to me, meaning food, I am needy, in want. Musa (AS) was asking for food because of his hunger, al-Baghawi concludes.",
            "bn": "আয়াতে ফাকীর শব্দকে প্রয়োজনের বস্তুর সঙ্গে জোড়া হয়েছে লাম দিয়ে, লিমা শব্দে, ইলা দিয়ে নয়। বাগাভী এ বিষয়ে ভাষাবিদদের মত জানান: এখানে লাম ইলার অর্থ বহন করে, কারণ আরবিতে ফাকীরুন লাহু আর ফাকীরুন ইলাইহি, দুটোই বলা হয়, অর্থাৎ কোনো কিছুর অভাবী। সেই ভিত্তিতে তিনি বাক্যটি সাজান: তুমি আমার প্রতি যে কল্যাণ নাযিল করেছ, অর্থাৎ খাবার, আমি তার অভাবী, মুখাপেক্ষী। বাগাভীর উপসংহার, মূসা (আঃ) ক্ষুধার কারণে খাবার চাইছিলেন।"
          },
          {
            "en": "Not every commentator stops at food. The Muyassar paraphrases: my Lord, I am in want of whatever You drive to me of any good at all, such as food. As-Sa'di reads it as a plea for provision, made in that very state: I am in need of the good that You drive to me and make easy for me. For both, food is one instance of the good rather than its whole extent. The open words min khayrin, of any good, leave the choice of what comes to the One who is asked.",
            "bn": "সব তাফসীরকার খাবারে থেমে যাননি। মুয়াসসারের ব্যাখ্যা: হে রব, তুমি আমার দিকে যে কল্যাণই পাঠাও, যেমন খাবার, আমি তার মুখাপেক্ষী। সা'দী একে পড়েন রিযিকের প্রার্থনা হিসেবে, যা তিনি করেছিলেন ঠিক সেই অবস্থায়: তুমি যে কল্যাণ আমার দিকে পাঠাও আর আমার জন্য সহজ করে দাও, আমি তার মুখাপেক্ষী। দুজনের কাছেই খাবার কল্যাণের একটি দৃষ্টান্ত মাত্র, তার পুরো পরিসর নয়। মিন খাইরিন, যেকোনো কল্যাণ, এই খোলা শব্দ কী আসবে তা ছেড়ে দেয় যাঁর কাছে চাওয়া হচ্ছে তাঁরই হাতে।"
          },
          {
            "en": "Al-Qurtubi records a third, inward reading from Abu Bakr ibn Tahir: I am in need, for what You have sent down of Your bounty and Your sufficiency, that You make me independent through You of all besides You. Al-Qurtubi himself does not adopt it. What the people of tafsir said is more fitting, he writes, since Allah in fact made Musa independent through the agency of Shu'ayb. Each view is left here in its holder's name.",
            "bn": "কুরতুবী আবু বকর ইবন তাহির থেকে তৃতীয় একটি, অন্তর্মুখী পাঠ উল্লেখ করেন: তোমার অনুগ্রহ ও প্রাচুর্য থেকে তুমি যা নাযিল করেছ, তার কারণে আমি মুখাপেক্ষী এ জন্য যে, তুমি আমাকে তোমার মাধ্যমে তুমি ছাড়া সবার থেকে অমুখাপেক্ষী করে দেবে। কুরতুবী নিজে এ মত গ্রহণ করেন না। তিনি লেখেন, তাফসীরকারেরা যা বলেছেন সেটাই বেশি সংগত, কারণ বাস্তবে আল্লাহ মূসাকে অভাবমুক্ত করেছিলেন শুআইবের মাধ্যমে। প্রতিটি মত এখানে তার প্রবক্তার নামেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking by One's State",
          "bn": "অবস্থার ভাষায় চাওয়া"
        },
        "p": [
          {
            "en": "Several commentators notice the shape of the request. Al-Qurtubi says Musa (AS) put forward his need for food through these words: he alluded by way of du'a and did not ask outright. As-Sa'di calls it a request made by his state, and adds a principle: asking by one's state is more eloquent than asking with the tongue of speech. He remained in that condition, as-Sa'di says, calling on his Lord and humbly entreating Him. Ma'arif al-Qur'an likewise says he described his condition and need to Allah in an exquisite manner.",
            "bn": "অনুরোধটির গড়ন কয়েকজন তাফসীরকারের চোখে পড়েছে। কুরতুবী বলেন, এ কথার ভেতর দিয়ে মূসা (আঃ) খাবারের প্রয়োজন তুলে ধরেছিলেন: দোয়ার আকারে ইঙ্গিত করেছিলেন, সরাসরি চাননি। সা'দী একে বলেন অবস্থার ভাষায় চাওয়া, আর যোগ করেন একটি মূলনীতি: মুখের কথায় চাওয়ার চেয়ে অবস্থা দিয়ে চাওয়া বেশি অর্থবহ। সা'দীর ভাষায়, তিনি সেই অবস্থাতেই থাকলেন, রবকে ডাকতে থাকলেন, বিনয়ের সঙ্গে মিনতি করতে থাকলেন। মাআরিফুল কুরআনও বলে, তিনি অপূর্ব ভঙ্গিতে নিজের অবস্থা ও প্রয়োজন আল্লাহর কাছে তুলে ধরেছিলেন।"
          },
          {
            "en": "At-Tabari adds a report, introduced with the words it was mentioned: the Prophet of Allah said this while in great hardship, and let the two women catch the hint, in the hope that they might feed him. At-Tabari and Ibn Kathir both carry the word of 'Ata' ibn as-Sa'ib, who says it reached him that Musa (AS) said it and let the woman hear. Whoever overheard, the words themselves were addressed to his Lord. They open with Rabbi, my Lord.",
            "bn": "তাবারী 'উল্লেখ করা হয়' কথাটি দিয়ে একটি বর্ণনা আনেন: আল্লাহর নবী প্রচণ্ড কষ্টের মধ্যে এ কথা বলেছিলেন, আর দুই নারীকে ইঙ্গিতটা বুঝতে দিয়েছিলেন, এ আশায় যে তারা হয়তো তাঁকে কিছু খেতে দেবে। তাবারী ও ইবন কাসীর দুজনেই আতা ইবনুস সাইবের কথা আনেন। তিনি বলেন, তাঁর কাছে খবর পৌঁছেছে যে মূসা (আঃ) কথাটি বলেছিলেন আর নারীটিকে শুনিয়েছিলেন। যে-ই শুনে থাকুক, কথাগুলো ছিল তাঁর রবের উদ্দেশে। শুরু হয়েছে রাব্বি, হে আমার রব দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Followed the Shade",
          "bn": "ছায়ার পরে যা এল"
        },
        "p": [
          {
            "en": "Al-Baghawi carries the story on as the commentators report it. The two women went back to their father quickly, ahead of the people, their flock well fed and full of milk. He asked what had hurried them, and they said they had found a righteous man who had mercy on them and watered their flock for them. He told one of them to go and call him. That is where 28:25 opens: one of the two came to him walking with shyness, bringing her father's invitation to reward him for the watering.",
            "bn": "তাফসীরকারদের বর্ণনা অনুযায়ী বাগাভী কাহিনিটি আরও এগিয়ে নেন। দুই নারী তাড়াতাড়ি পিতার কাছে ফিরে গেল, অন্য লোকদের আগেই, তাদের পাল তখন তৃপ্ত, ওলান দুধে ভরা। পিতা জানতে চাইলেন, এত তাড়াতাড়ি কীভাবে এলে? তারা বলল, আমরা একজন সৎ মানুষকে পেয়েছি, তিনি আমাদের প্রতি দয়া করে আমাদের পশুগুলোকে পানি খাইয়ে দিয়েছেন। পিতা তাদের একজনকে বললেন, যাও, তাঁকে ডেকে আনো। এখান থেকেই ২৮:২৫ আয়াত শুরু: দুজনের একজন লজ্জাভরে হেঁটে তাঁর কাছে এল, পানি খাওয়ানোর প্রতিদান দিতে পিতার দাওয়াত নিয়ে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet to it; the reports above come from Companions and Successors and are given as theirs. What the verse itself lays out is a sequence: service done for two strangers without a wage, a withdrawal to the shade, and one sentence to his Lord that names the need and leaves the remedy to Him. That order can be carried into any day of want: help first where help is needed, then bring the need to Allah plainly, and wait on what He sends.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী (ﷺ)-এর কোনো হাদীস যুক্ত করেনি। ওপরের বর্ণনাগুলো সাহাবী ও তাবিঈদের, আর সেগুলো তাঁদের নামেই আনা হয়েছে। আয়াতটি নিজে একটি ধারাবাহিকতা দেখায়: পারিশ্রমিক ছাড়া দুই অচেনা মানুষের সেবা, তারপর ছায়ায় সরে যাওয়া, তারপর রবের কাছে একটিমাত্র বাক্য, যা প্রয়োজনের কথা বলে আর সমাধান ছেড়ে দেয় তাঁরই হাতে। অভাবের যেকোনো দিনে এই ক্রম মেনে চলা যায়: যেখানে সাহায্য দরকার, আগে সেখানে সাহায্য করা, তারপর নিজের প্রয়োজন সরল কথায় আল্লাহর কাছে তুলে ধরা, আর তিনি যা পাঠান তার অপেক্ষায় থাকা।"
          }
        ]
      }
    ]
  },
  "28:25": {
    "sections": [
      {
        "h": {
          "en": "Called Out of the Shade",
          "bn": "ছায়া থেকে ডাক এল"
        },
        "p": [
          {
            "en": "Fa-ja'athu ihdahuma tamshi 'ala stihya': then one of the two came to him, walking with shyness. In twenty-six Arabic words it carries the story from a well to a house. At its start Musa (AS) is where 28:24 left him, in the shade, having told his Lord that he is in need of whatever good He sends down. By its end he has a host who has heard him out and a word of safety. Much in between is left unsaid.",
            "bn": "ফাজাআতহু ইহদাহুমা তামশী আলাস্তিহইয়া: তখন সেই দুজনের একজন তাঁর কাছে এল, লাজুক পায়ে হেঁটে। আরবিতে আয়াতটি ছাব্বিশ শব্দের। এটুকু পরিসরেই কাহিনি কূপের ধার থেকে পৌঁছে যায় এক ঘরে। শুরুতে মূসা (আঃ) আছেন সেখানেই, যেখানে ২৮:২৪ তাঁকে রেখে গেছে। ছায়ায় বসে রবকে জানিয়েছেন, তিনি যে কল্যাণই পাঠান, তিনি তার মুখাপেক্ষী। আয়াত শেষ হতে হতে তিনি পেয়ে যান এমন এক আশ্রয়দাতা, যিনি তাঁর সব কথা শুনেছেন, আর পান নিরাপত্তার আশ্বাস। মাঝখানের অনেক কথাই আয়াত বলে না।"
          },
          {
            "en": "Al-Qurtubi names the gap: in this speech there is ikhtisar, a compression the plain wording itself points to. He fills it from Ibn Ishaq: the two went back to their father quickly, though their habit was to be slow at the watering; they told him about the man who had watered for them; he told the elder of his daughters, and it is also said the younger, to call him; and she came as this verse describes. Ma'arif al-Qur'an makes the same observation: in accordance with Qur'anic practice the story has been summarized here.",
            "bn": "ফাঁকটার নাম দেন কুরতুবী। তাঁর ভাষায়, এই কথার ভেতরে আছে ইখতিসার, এমন এক সংক্ষেপ, যার দিকে আয়াতের বাহ্যিক শব্দই ইঙ্গিত করে। সংক্ষেপে বাদ পড়া কথাগুলো তিনি সাজান ইবন ইসহাকের বর্ণনা থেকে। পানি পান করাতে সাধারণত দেরি হত, অথচ সেদিন দুই বোন তাড়াতাড়ি বাবার কাছে ফিরল। যে লোকটি তাদের হয়ে পানি তুলে দিয়েছে, তার কথা বাবাকে জানাল। বাবা বড় মেয়েকে বললেন তাঁকে ডেকে আনতে। কারও মতে ছোট মেয়েকে। তারপর সে এল, যেভাবে এ আয়াত বলছে। মাআরিফুল কুরআনও একই কথা বলে: কুরআনের রীতি অনুযায়ী কাহিনিটি এখানে সংক্ষেপে বলা হয়েছে।"
          },
          {
            "en": "At-Tabari supplies the missing step through two chains. From Ibn 'Abbas, through Sa'id ibn Jubayr: the father of the two girls found it strange how quickly they had come back with their flock, udders full and bellies full, and said that the two of them had some matter today. From Ibn Ishaq: they returned at an hour when they did not usually return, he asked, they told him, and he said to one of them, hurry him to me. The page on 28:24 has already followed al-Baghawi's telling of that return.",
            "bn": "বাদ পড়া ধাপটা তাবারী পূরণ করেন দুটি সূত্রে। সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস থেকে: মেয়ে দুটির বাবা অবাক হলেন, এত তাড়াতাড়ি তারা পশু নিয়ে ফিরেছে, পশুর ওলান ভরা, পেটও ভরা। তিনি বললেন, আজ তোমাদের দুজনের নিশ্চয়ই কোনো ব্যাপার আছে। ইবন ইসহাক থেকে: তারা এমন সময়ে ফিরল, যে সময়ে সাধারণত ফেরে না। বাবা জিজ্ঞেস করলেন, তারা ঘটনা খুলে বলল, আর তিনি তাদের একজনকে বললেন, তাকে জলদি আমার কাছে নিয়ে এসো। সেই ফেরার কথা বাগাভীর বর্ণনায় ২৮:২৪-এর পাতায় আগেই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Walk Wrapped in Shyness",
          "bn": "লজ্জায় মোড়া পথচলা"
        },
        "p": [
          {
            "en": "At-Tabari's own reading is that she came walking with shyness of Musa, having covered her face with her garment, and says the people of interpretation agree. The first name on his list is 'Umar ibn al-Khattab. Through Ibn Abi l-Hudhayl, 'Umar said she came covered by the sleeve of her shift, or the sleeve of her shirt; through another chain from the same man, with her hand over her face. Ibn Kathir and al-Baghawi carry the sleeve too, and Ibn Kathir's gloss on the phrase is: the walk of free women.",
            "bn": "তাবারীর নিজের ব্যাখ্যা হল, সে মূসার সামনে লজ্জা নিয়ে হেঁটে এসেছিল, কাপড় দিয়ে মুখ ঢেকে। তিনি বলেন, ব্যাখ্যাকারেরাও এমনই বলেছেন। তাঁর তালিকায় প্রথম নাম উমর ইবনুল খাত্তাব (রাঃ)। ইবন আবিল হুযাইলের মাধ্যমে উমর (রাঃ) বলেন, সে এসেছিল জামার হাতা দিয়ে নিজেকে আড়াল করে। একই বর্ণনাকারী থেকে আরেক সূত্রে আছে: মুখের উপর হাত রেখে। হাতার কথা ইবন কাসীর আর বাগাভীও আনেন। আর শব্দটির ব্যাখ্যায় ইবন কাসীর বলেন, এ হল সম্ভ্রান্ত স্বাধীন নারীদের চলন।"
          },
          {
            "en": "The fullest wording comes through 'Amr ibn Maymun. Ibn Kathir quotes it from Ibn Abi Hatim: 'Umar said, she came walking with shyness, holding her garment over her face, not a sal'fa', one who goes out and comes in as she pleases. Ibn Kathir adds: this isnad is sahih. That is his grading of the chain of a Companion's report, not of a saying of the Prophet ﷺ. He then gives al-Jawhari's definition: among men a sal'fa' is the bold one, among women the bold woman sharp of tongue.",
            "bn": "সবচেয়ে পূর্ণ বর্ণনা এসেছে আমর ইবন মাইমূনের সূত্রে। ইবন কাসীর তা উদ্ধৃত করেন ইবন আবী হাতিম থেকে। উমর (রাঃ) বলেন, সে লাজুক পায়ে হেঁটে এল, কাপড় দিয়ে মুখ ঢেকে। সে সালফা ছিল না, যে যখন খুশি ঘর থেকে বের হয় আর ঢোকে। ইবন কাসীর যোগ করেন, এই সনদ সহীহ। এ রায় একজন সাহাবীর বক্তব্যের সনদ নিয়ে, নবী ﷺ-এর কোনো বাণী নিয়ে নয়। এরপর তিনি জাওহারীর সংজ্ঞা দেন: পুরুষের বেলায় সালফা মানে দুঃসাহসী, আর নারীর বেলায় দুঃসাহসী ও কড়া জিভের নারী।"
          },
          {
            "en": "Others in at-Tabari's list picture it a little differently. Nawf says she had covered her face with her hands, and in one chain a narrator, passing the words on, put his own hand over his face to show how. Al-Hasan says: far from coarseness. As-Suddi says she came shy of him. Ibn Ishaq says: with her hand on her forehead. Sleeve, hand, garment, forehead: the details differ, but they agree on what the verse itself states. Her shyness showed in the way she walked, before she had said a word.",
            "bn": "তাবারীর তালিকায় আরও কয়েকজন দৃশ্যটা আঁকেন একটু ভিন্নভাবে। নাওফ বলেন, সে দুই হাতে মুখ ঢেকে রেখেছিল। এক সূত্রে একজন বর্ণনাকারী কথাটা বলতে বলতে নিজের হাত নিজের মুখের উপর রেখে দেখিয়ে দেন। হাসান বলেন, অশালীনতা থেকে বহু দূরে। সুদ্দী বলেন, সে তাঁর সামনে লজ্জা নিয়ে এসেছিল। ইবন ইসহাক বলেন, কপালে হাত রেখে। কারও বর্ণনায় হাতা, কারও হাত, কারও কাপড়, কারও কপাল। খুঁটিনাটি আলাদা, তবে আয়াত নিজে যা বলে, তাতে সবাই একমত। মুখে কোনো কথা বলার আগেই তার চলনে লজ্জা ফুটে উঠেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Her Shyness Says of Him",
          "bn": "তার লজ্জা তাঁর পরিচয় দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the phrase in two directions. First, it points to the nobility of her stock and her good character, because shyness, haya', is among the virtuous traits, especially in women. Then he turns it toward Musa (AS). Her shyness shows that in watering the flock he had not stood in the place of a hired hand or a servant, before whom people are not usually shy. He was a man of noble self, and she had seen in his fine character and generous conduct what made her shy of him.",
            "bn": "সা'দী শব্দটিকে পড়েন দুই দিক থেকে। প্রথমত, এতে মেয়েটির বংশের আভিজাত্য আর সুন্দর চরিত্র ফুটে ওঠে, কারণ হায়া বা লজ্জাশীলতা উত্তম চরিত্রগুণের অন্যতম, বিশেষ করে নারীদের বেলায়। তারপর তিনি দৃষ্টি ফেরান মূসা (আঃ)-এর দিকে। মেয়েটির লজ্জা জানিয়ে দেয়, পশুকে পানি পান করানোর সময় তিনি ভাড়াটে মজুর বা চাকরের জায়গায় ছিলেন না, যাদের সামনে সাধারণত কেউ লজ্জা পায় না। তিনি ছিলেন আত্মমর্যাদাসম্পন্ন মানুষ। তাঁর সুন্দর আচরণ আর মহৎ চরিত্রে সে এমন কিছু দেখেছিল, যা তাকে তাঁর সামনে লাজুক করে তুলেছিল।"
          },
          {
            "en": "A hungry stranger who, by the reports, had nothing with him had just done a shepherd's work at a public well, yet he was met with the shyness people show to someone they respect. What he was, rather than what he owned, set the tone of the meeting. The verse 28:24 records no word of bargaining at the well, and here the first mention of a wage comes from the other side.",
            "bn": "এক ক্ষুধার্ত আগন্তুক, বর্ণনা অনুযায়ী যাঁর কাছে কিছুই ছিল না, এইমাত্র খোলা কূপে রাখালের কাজ সেরেছেন। তবু মেয়েটি তাঁর সামনে সেই লজ্জা নিয়ে এল, যা মানুষ শ্রদ্ধার পাত্রের সামনে অনুভব করে। সাক্ষাতের সুর বেঁধে দিল তাঁর চরিত্র, তাঁর সম্বল নয়। ২৮:২৪ আয়াতে কূপের ধারে দর কষাকষির কোনো কথা নেই। আর এখানে মজুরির প্রথম কথাটা আসে অপর পক্ষ থেকে।"
          },
          {
            "en": "No tafsir read for this verse attaches a hadith of the Prophet ﷺ to it. A general narration on shyness, not tied to this verse, is in Sahih al-Bukhari, 6117 in the Dar-us-Salam numbering: \"Narrated Abu As-Sawar Al-Adawi: `Imran bin Husain said: The Prophet (ﷺ) said, \"Haya' (pious shyness from committing religeous indiscretions) does not bring anything except good.\" Thereupon Bashir bin Ka`b said, 'It is written in the wisdom paper: Haya' leads to solemnity; Haya' leads to tranquility (peace of mind).\" `Imran said to him, \"I am narrating to you the saying of Allah's Messenger (ﷺ) and you are speaking about your paper (wisdom book)?\"\"",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। লজ্জা নিয়ে একটি সাধারণ বর্ণনা আছে সহীহ বুখারীতে, দারুস সালাম ক্রমিকে ৬১১৭ নম্বরে। তবে এটি এ আয়াতের সঙ্গে যুক্ত নয়: আবুস সাওয়ার আদাওয়ী বলেন, আমি ইমরান ইবন হুসাইন (রাঃ)-কে বলতে শুনেছি, নবী ﷺ বলেছেন, লজ্জা কল্যাণ ছাড়া আর কিছুই বয়ে আনে না। তখন বুশাইর ইবন কা'ব বললেন, হিকমতের গ্রন্থে লেখা আছে, লজ্জার মধ্যে আছে গাম্ভীর্য, লজ্জার মধ্যে আছে প্রশান্তি। ইমরান (রাঃ) তাঁকে বললেন, আমি তোমাকে আল্লাহর রাসূল ﷺ-এর কথা শোনাচ্ছি, আর তুমি আমাকে শোনাচ্ছ তোমার পুস্তিকার কথা? (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation in Her Father's Name",
          "bn": "বাবার নামে দাওয়াত"
        },
        "p": [
          {
            "en": "Qalat inna abi yad'uka li-yajziyaka ajra ma saqayta lana: she said, my father invites you, so that he may reward you for watering for us. Ibn Kathir calls this courtesy of phrasing. She did not ask him to come outright, lest it suggest anything doubtful; she named her father and his purpose. Ma'arif al-Qur'an makes a similar point: she could have invited him herself, but she conveyed her father's message, because inviting a stranger home herself would have been against modesty.",
            "bn": "কালাত ইন্না আবী ইয়াদঊকা লিইয়াজযিয়াকা আজরা মা সাকাইতা লানা: সে বলল, আমার বাবা আপনাকে ডাকছেন, আমাদের পশুকে পানি পান করানোর প্রতিদান দিতে। ইবন কাসীর একে বলেন কথার আদব। সে তাঁকে সরাসরি আসতে বলেনি, পাছে কোনো সন্দেহের অবকাশ তৈরি হয়। সে নাম নিয়েছে বাবার, আর জানিয়েছে ডাকার কারণ। মাআরিফুল কুরআনও প্রায় একই কথা বলে। মেয়েটি নিজেও দাওয়াত দিতে পারত, কিন্তু সে পৌঁছে দিয়েছে বাবার বার্তা, কারণ অচেনা পুরুষকে নিজে ঘরে ডাকা লজ্জাশীলতার পরিপন্থী।"
          },
          {
            "en": "As-Sa'di hears another care in the same words: not to put you under obligation, since it was you who began us with kindness, and his aim is only to repay it. At-Tabari glosses yajziyaka as to reward you, and al-Muyassar as to give you the wage of what you watered. The noun ajr, a wage, brings in a root the next verses build on: ista'jirhu, hire him, in 28:26, and ta'jurani, that you work for me, in 28:27. A meeting that begins as repayment ends in a contract and a marriage.",
            "bn": "একই কথার ভেতরে সা'দী আরেকটি সৌজন্য শুনতে পান। আপনাকে ঋণী করার জন্য ডাকা নয়। আপনিই তো আগে আমাদের উপকার করেছেন, বাবা কেবল তার প্রতিদান দিতে চান। তাবারী লিইয়াজযিয়াকা-র অর্থ করেন, আপনাকে পুরস্কৃত করতে। মুয়াসসার বলে, আপনি যে পানি পান করিয়েছেন তার মজুরি দিতে। আজর বা মজুরি শব্দের ধাতুটি এখান থেকেই কাহিনিতে ঢোকে, আর পরের আয়াতগুলো এর উপর দাঁড়ায়। ২৮:২৬ আয়াতে আছে ইসতা'জিরহু, তাঁকে কাজে রাখুন, আর ২৮:২৭ আয়াতে তা'জুরানী, তুমি আমার কাজ করবে। প্রতিদান দিয়ে যে সাক্ষাৎ শুরু, তা শেষ হয় চুক্তি আর বিয়েতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hungry, Yet Wary of Wages",
          "bn": "ক্ষুধার্ত, তবু মজুরিতে দ্বিধা"
        },
        "p": [
          {
            "en": "The offer creates a quiet tension, and the reports dwell on it. At-Tabari, through Qatada, carries Mutarrif's word: by Allah, had the Prophet of Allah had anything with him, he would not have followed after their two servings of watered milk; it was hardship alone that brought him to it. Al-Baghawi relays from Abu Hazim Salama ibn Dinar that when Musa heard the invitation he wanted not to go, but he was hungry and found no way except to go. The verse itself mentions no meal; the reports do.",
            "bn": "প্রতিদানের এই প্রস্তাব এক নীরব টানাপোড়েন তৈরি করে, আর বর্ণনাগুলো সেখানে একটু থামে। তাবারী কাতাদার সূত্রে মুতাররিফের কথা আনেন: আল্লাহর কসম, আল্লাহর নবীর কাছে যদি কিছু থাকত, তবে তিনি ওদের দুই পেয়ালা পানিমেশানো দুধের পেছনে যেতেন না। কষ্টই তাঁকে সেদিকে নিয়ে গিয়েছিল। বাগাভী আবু হাযিম সালামা ইবন দীনার থেকে বর্ণনা করেন, দাওয়াতের কথা শুনে মূসা (আঃ) যেতে চাননি। কিন্তু তিনি ক্ষুধার্ত ছিলেন, যাওয়া ছাড়া উপায় পেলেন না। আয়াতে খাবারের কোনো উল্লেখ নেই, আছে বর্ণনায়।"
          },
          {
            "en": "In al-Baghawi's telling, supper was ready when he arrived, and the old man said, sit, young man, and eat. Musa said: I seek refuge in Allah. Hungry as he was, he feared this was a recompense for his watering, and we are of a household, he said, that seeks no worldly recompense for a deed of the Hereafter. The old man answered that hosting the guest and feeding people was his custom and his fathers'. So he sat and ate. Al-Qurtubi words the refusal as: we do not sell our religion for the earth's fill of gold.",
            "bn": "বাগাভীর বর্ণনায়, তিনি পৌঁছে দেখেন রাতের খাবার তৈরি। বৃদ্ধ বললেন, বসো যুবক, খেয়ে নাও। মূসা (আঃ) বললেন, আল্লাহর কাছে আশ্রয় চাই। ক্ষুধা যে আছে তা স্বীকার করলেন, তবে আশঙ্কা করলেন, এ খাবার হয়তো পানি পান করানোর বিনিময়। বললেন, আমরা এমন পরিবারের লোক, যারা আখিরাতের কোনো আমলের বদলে দুনিয়ার কিছু চাই না। বৃদ্ধ জানালেন, অতিথির আপ্যায়ন আর মানুষকে খাওয়ানো তাঁর ও তাঁর বাপদাদার রীতি। তখন তিনি বসে খেলেন। কুরতুবীর বর্ণনায় অস্বীকারের ভাষা এমন: পৃথিবী-ভরা সোনার বিনিময়েও আমরা আমাদের দীন বিক্রি করি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walk Behind Me and Guide",
          "bn": "পেছনে থেকে পথ দেখাও"
        },
        "p": [
          {
            "en": "In the reports, Musa (AS) ends up walking ahead on the way to the house. At-Tabari gives Ibn Ishaq's version: he rose with her, as it was told to me, and said, walk behind me and describe the road to me, and I will walk ahead of you, for we do not look at the backs of women; and she later told her father of that word. Al-Qurtubi relays, with the words it is said, that Musa said this from the start, asking her to guide him right or left.",
            "bn": "বর্ণনাগুলো অনুযায়ী, ঘরের পথে শেষ পর্যন্ত মূসা (আঃ) হেঁটেছিলেন সামনে। তাবারী আনেন ইবন ইসহাকের ভাষ্য: আমাকে যেমন বলা হয়েছে, তিনি মেয়েটির সঙ্গে উঠে দাঁড়ালেন আর বললেন, তুমি আমার পেছনে হাঁটো, আমাকে পথ বলে দাও, আমি তোমার সামনে হাঁটব, কারণ আমরা নারীদের পেছন দিকে তাকাই না। পরে মেয়েটি এ কথা তার বাবাকে জানিয়েছিল। কুরতুবী 'বলা হয়' কথাটি জুড়ে বর্ণনা করেন, মূসা (আঃ) শুরুতেই এ কথা বলেছিলেন, আর বলেছিলেন, ডানে না বাঁয়ে, সে যেন তাঁকে বলে দেয়।"
          },
          {
            "en": "Al-Baghawi's report from Abu Hazim gives the reason as the wind: it blew against her garment and showed her shape, and Musa disliked to see that, so he asked her to walk behind him and guide him if he went wrong. Ma'arif al-Qur'an sums up the narrations: he asked her to walk behind him so that his eye would not fall on her, and perhaps for this reason she told her father he was trustworthy. That word belongs to 28:26, where she says it.",
            "bn": "বাগাভী আবু হাযিমের বর্ণনায় কারণ হিসেবে আনেন বাতাসকে। বাতাস মেয়েটির কাপড়ে লেগে তার দেহের গড়ন ফুটিয়ে তুলছিল, আর মূসা (আঃ) তা দেখা অপছন্দ করলেন। তাই তিনি তাকে পেছনে হাঁটতে বললেন, ভুল পথে গেলে যেন সে দেখিয়ে দেয়। মাআরিফুল কুরআন বর্ণনাগুলোর সারকথা দেয় এভাবে: তিনি তাকে পেছনে হাঁটতে বলেছিলেন, যাতে তাঁর চোখ তার উপর না পড়ে। হয়তো এ কারণেই মেয়েটি বাবাকে বলেছিল, তিনি বিশ্বস্ত। সেই শব্দের জায়গা ২৮:২৬ আয়াতে, যেখানে সে কথাটা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe Beyond Pharaoh's Rule",
          "bn": "ফেরাউনের শাসনের বাইরে"
        },
        "p": [
          {
            "en": "Fa-lamma ja'ahu wa qassa 'alayhi l-qasas: so when he came to him and related to him the story. Al-Baghawi says it was his whole affair, his killing of the Copt and Pharaoh's intent to kill him. As-Sa'di: from the first cause that made him flee until he reached the old man. Ibn Kathir: the cause for which he had left his land. Al-Qurtubi relays from Ibn 'Abbas: his affair from its beginning to its end. A fugitive told his host everything, the killing included, before he heard a word of shelter.",
            "bn": "ফালাম্মা জাআহু ওয়া কাসসা আলাইহিল কাসাস: যখন তিনি তাঁর কাছে এলেন আর তাঁকে সব ঘটনা শোনালেন। বাগাভী বলেন, তা ছিল তাঁর পুরো বৃত্তান্ত: কিবতীকে হত্যা, আর তাঁকে হত্যা করতে ফেরাউনের সংকল্প। সা'দী বলেন, পালানোর প্রথম কারণ থেকে বৃদ্ধের কাছে পৌঁছানো পর্যন্ত। ইবন কাসীর বলেন, যে কারণে তিনি দেশ ছেড়েছিলেন। কুরতুবী ইবন আব্বাস থেকে আনেন: শুরু থেকে শেষ পর্যন্ত তাঁর সব কথা। আশ্রয়ের কোনো আশ্বাস শোনার আগেই পলাতক মানুষটি আশ্রয়দাতাকে সব খুলে বললেন, হত্যার ঘটনাসহ।"
          },
          {
            "en": "Then the old man's answer: la takhaf, najawta mina l-qawmi z-zalimin, do not fear; you have escaped the wrongdoing people. Ibn Kathir paraphrases: be at ease and let your eye be cool, for you have left their kingdom and they have no rule in our land. At-Tabari, Ibn 'Abbas through Sa'id ibn Jubayr, al-Muyassar, al-Baghawi and al-Qurtubi give the same ground: Madyan lay outside Pharaoh's rule. As-Sa'di names who did the saving. The old man spoke to calm his fright and mend his heart: let your fear go, for Allah has saved you from them.",
            "bn": "তারপর বৃদ্ধের জবাব: লা তাখাফ, নাজাওতা মিনাল কাওমিয যালিমীন, ভয় পেয়ো না, যালিম সম্প্রদায়ের হাত থেকে তুমি বেঁচে গেছ। ইবন কাসীর এর ব্যাখ্যা দেন: মন শান্ত করো, চোখ জুড়াও, তুমি তাদের রাজ্য ছেড়ে এসেছ, আমাদের দেশে তাদের হুকুম চলে না। তাবারী, সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস, মুয়াসসার, বাগাভী আর কুরতুবী একই কারণ দেখান: মাদইয়ান ছিল ফেরাউনের শাসনের বাইরে। সা'দী বলে দেন, বাঁচালেন কে। বৃদ্ধ কথাটা বলেছিলেন তাঁর আতঙ্ক থামাতে আর ভাঙা মন জোড়া দিতে: তোমার ভয় দূর হোক, আল্লাহ তোমাকে ওদের হাত থেকে বাঁচিয়েছেন।"
          },
          {
            "en": "The words also answer a prayer. As Musa (AS) left the city in 28:21, fearful and watchful, he said: rabbi najjini mina l-qawmi z-zalimin, my Lord, save me from the wrongdoing people. Here the same root and the same three closing words come back from the old man's mouth: najawta mina l-qawmi z-zalimin, you have escaped the wrongdoing people. The prayer was spoken on the road out; the answer came in a stranger's house, once the whole story had been told.",
            "bn": "কথাটা একটি দোয়ারও জবাব। ২৮:২১ আয়াতে মূসা (আঃ) ভয়ে ভয়ে, সতর্ক চোখে শহর ছেড়ে বেরোনোর সময় বলেছিলেন: রাব্বি নাজ্জিনী মিনাল কাওমিয যালিমীন, হে আমার রব, যালিম সম্প্রদায় থেকে আমাকে বাঁচাও। এখানে বৃদ্ধের মুখে ফিরে আসে একই ধাতু, আর শেষের সেই তিনটি শব্দ: নাজাওতা মিনাল কাওমিয যালিমীন, যালিম সম্প্রদায় থেকে তুমি বেঁচে গেছ। দোয়াটি ছিল বেরিয়ে আসার পথে। জবাব এল এক অচেনা মানুষের ঘরে, পুরো কাহিনি শোনানোর পর।"
          }
        ]
      },
      {
        "h": {
          "en": "One Woman in One Story",
          "bn": "এক কাহিনির একজন নারী"
        },
        "p": [
          {
            "en": "Who the old man was, whom many held to be Shu'ayb (AS), is taken up on the page for 28:27. Something else needs saying plainly here. 'Umar's report and the others describe one woman in one story, and the tafsirs carry them to honour her. This page draws from them no rule on how women today must dress, walk or speak. The reports admire her; they do not legislate for anyone else.",
            "bn": "বৃদ্ধ লোকটি কে ছিলেন, অনেকের মতে শুআইব (আঃ), সে আলোচনা আছে ২৮:২৭ আয়াতের পাতায়। এখানে সোজাসুজি বলা দরকার অন্য একটি কথা। উমর (রাঃ) ও অন্যদের বর্ণনা একটি কাহিনির একজন নারীকে নিয়ে, আর তাফসীরগুলো সেগুলো এনেছে তাঁর সম্মানে। আজকের নারী কীভাবে পোশাক পরবেন, কীভাবে হাঁটবেন বা কথা বলবেন, এ লেখা ওই বর্ণনাগুলো থেকে তার কোনো বিধান বের করে না। বর্ণনাগুলো তাঁর প্রশংসা করে, অন্য কারও জন্য আইন বানায় না।"
          },
          {
            "en": "The same care applies to the other side of the verse. The wrongdoing people are, in at-Tabari's words, Pharaoh and his people, and the safety meant is safety from their rule in one land, in one age. The verse describes what it describes. It licenses nothing against any living person or community, and it says nothing about Egypt or the lands of Madyan today. What it hands the reader is a host's first word to a frightened guest.",
            "bn": "আয়াতের অন্য দিকটার বেলায়ও একই সতর্কতা দরকার। তাবারীর ভাষায় এখানে যালিম সম্প্রদায় মানে ফেরাউন ও তার লোকজন। আর নিরাপত্তা মানে একটি দেশে, একটি যুগে তাদের শাসন থেকে মুক্তি। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, আজকের মিসর বা মাদইয়ানের ভূখণ্ড নিয়েও কিছু বলে না। পাঠকের হাতে এটি তুলে দেয় ভীত অতিথির প্রতি আশ্রয়দাতার প্রথম কথাটি।"
          }
        ]
      }
    ]
  },
  "28:26": {
    "sections": [
      {
        "h": {
          "en": "A Daughter's Proposal",
          "bn": "এক মেয়ের প্রস্তাব"
        },
        "p": [
          {
            "en": "Qalat ihdahuma ya abati sta'jirhu: one of the two said, O my father, hire him. At the end of 28:25 the old man had heard Musa's (AS) story and told him he was safe. The next to speak is a daughter. At-Tabari sets her words at the time when Musa came to her father, and identifies her only as one of the two women for whom he had watered. As-Suddi, in at-Tabari, says she was the girl who had called him. Ibn Kathir passes on, with the words it was said, that she was the one who had walked behind him.",
            "bn": "কালাত ইহদাহুমা ইয়া আবাতিসতা'জিরহু: দুজনের একজন বললেন, বাবা, তাঁকে কাজে রাখুন। ২৮:২৫ আয়াতের শেষে বৃদ্ধ মূসা (আঃ)-এর কাহিনি শুনে তাঁকে জানিয়েছেন, এখন তিনি নিরাপদ। এর পরেই কথা বলছেন তাঁর এক মেয়ে। তাবারীর মতে, মূসা (আঃ) যখন মেয়েটির বাবার কাছে এলেন, কথাটা তখনকার। মেয়েটির পরিচয় তাবারী দেন শুধু এটুকু: মূসা (আঃ) যে দুই নারীর পশুকে পানি পান করিয়েছিলেন, ইনি তাঁদেরই একজন। তাবারীতে সুদ্দীর কথা আছে, যে মেয়ে তাঁকে ডাকতে গিয়েছিলেন, ইনিই তিনি। ইবন কাসীর 'বলা হয়' কথাটি দিয়ে জানান, পথে যিনি তাঁর পেছনে হেঁটেছিলেন, তিনিই এ কথা বলেছেন।"
          },
          {
            "en": "Hire him for what? The verse does not say, and the commentators fill it in from the scene. At-Tabari, al-Muyassar and al-Baghawi say: to graze the flock. As-Sa'di adds the watering: take him on as a hired man with you, to tend the sheep and water them. Ma'arif al-Qur'an speaks more broadly of a man to help her father with his daily work at home. At the well, in 28:23, the sisters had said that their father was very old. Her proposal meets a need of the household.",
            "bn": "কোন কাজে রাখবেন? আয়াত তা বলে না, তাফসীরকারেরা দৃশ্য থেকে বুঝে নেন। তাবারী, মুয়াসসার ও বাগাভী বলেন, পশু চরানোর কাজে। সা'দী সঙ্গে পানি পান করানোর কথাও বলেন: তাঁকে আপনার কাছে মজুর হিসেবে রাখুন, তিনি ছাগল-ভেড়া চরাবেন, পানিও খাওয়াবেন। মাআরিফুল কুরআন আরও খোলা ভাষায় বলে, ঘরের রোজকার কাজে বাবার একজন সাহায্যকারী দরকার ছিল। ২৮:২৩ আয়াতে কূপের ধারে দুই বোন বলেছিলেন, তাঁদের বাবা খুব বৃদ্ধ। সংসারে যে অভাবটা ছিল, মেয়েটির প্রস্তাব তা মেটায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rule, Not a Compliment",
          "bn": "প্রশংসা নয়, একটা মাপকাঠি"
        },
        "p": [
          {
            "en": "Her speech is eight Arabic words. The first two make the request, and the other six give the reason: inna khayra man ista'jarta l-qawiyyu l-amin, the best you can hire is the strong and the trustworthy. She does not say that he is strong and that he is trustworthy. She says what makes anyone worth hiring, and leaves her father to see that it fits. As-Sa'di draws out the step she leaves unspoken: Musa (AS) is the most deserving of being hired, because he brought strength and trustworthiness together.",
            "bn": "আরবিতে মেয়েটির কথায় মোটে আটটি শব্দ। প্রথম দুই শব্দে অনুরোধ, বাকি ছয়টি শব্দে তার কারণ: ইন্না খাইরা মানিসতা'জারতাল কাওয়িয়্যুল আমীন, আপনি যাদের কাজে রাখবেন তাদের মধ্যে সেরা সেই, যে শক্তিশালী ও বিশ্বস্ত। তিনি বলছেন না, এই মানুষটি শক্তিশালী আর এই মানুষটি বিশ্বস্ত। কাজে রাখার যোগ্য কে, তিনি কেবল তা-ই বলছেন। এ মাপকাঠিতে কে টেকে, তা দেখার ভার তিনি ছেড়ে দিয়েছেন বাবার উপর। যে কথাটা মেয়েটি মুখে আনেননি, সা'দী তা খুলে বলেন: কাজে রাখার সবচেয়ে বেশি যোগ্য মূসা (আঃ), কারণ শক্তি আর বিশ্বস্ততা দুটিই তাঁর মধ্যে এক হয়েছে।"
          },
          {
            "en": "None of the commentaries read here remarks on this way of putting it, so the thought that follows is ours. A compliment asks the listener to share a feeling; a standard can be checked. It names two qualities, so her father can ask about each of them, and in the reports he does exactly that. It also keeps the matter on the work: who should look after the flock, and what she has seen of how this man works and behaves.",
            "bn": "কথা বলার এই ধরনটা নিয়ে এখানে পড়া কোনো তাফসীর আলাদা করে কিছু বলেনি, তাই এরপরের ভাবনাটুকু আমাদের। প্রশংসা শুনলে মানুষ বক্তার ভালো লাগার ভাগ নেয়। মাপকাঠি হলে তা যাচাই করা যায়। মেয়েটি দুটি গুণের নাম নিয়েছেন, তাই বাবা দুটি নিয়েই প্রশ্ন করতে পারেন। বর্ণনাগুলোতে বাবা ঠিক তা-ই করেন। কথাটা কাজের ভেতরেও থাকে। পশুপালের ভার কার হাতে দেওয়া উচিত, আর মানুষটির কাজ ও আচরণ মেয়েটি নিজের চোখে কেমন দেখেছেন, কথা এটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Strong for Which Work?",
          "bn": "কোন কাজের জন্য শক্তিশালী?"
        },
        "p": [
          {
            "en": "Strong in what? The commentators tie the word to the task. At-Tabari explains it as strong in guarding the livestock and in seeing to whatever keeps it sound, and al-Muyassar is close to him: strong in guarding your flock. Qatada's gloss is wider, al-qawiyy fi s-san'a, strong in the craft. Al-Baghawi has a man strong for the work, and as-Sa'di says strength and ability for whatever he was hired to do. The glosses differ in scope, yet all of them measure the strength by the work and not by the size of the man.",
            "bn": "কিসে শক্তিশালী? তাফসীরকারেরা শব্দটিকে কাজের সঙ্গে বেঁধে দেন। তাবারীর ব্যাখ্যা: যে পশুপাল আগলে রাখতে পারে, আর যাতে পশু ভালো থাকে তার দেখভাল করতে পারে। মুয়াসসারও কাছাকাছি কথা বলে: আপনার পশু হেফাজত করতে যে শক্তিশালী। কাতাদার ব্যাখ্যা আরও খোলা, আল-কাওয়িয়্যু ফিস সানআহ, কাজের কারিগরিতে যে শক্তিশালী। বাগাভীর ভাষায়, যে কাজের উপযুক্ত শক্তি রাখে। সা'দী বলেন, যে কাজে তাকে রাখা হয়েছে, তা করার শক্তি ও সামর্থ্য। কারও ব্যাখ্যা সরু, কারও চওড়া। তবে সবাই শক্তি মাপেন কাজ দিয়ে, শরীরের আকার দিয়ে নয়।"
          },
          {
            "en": "So the word asks about the fit between a person and a task. On at-Tabari's reading, a shepherd's strength shows in a flock that is guarded and kept sound. As-Sa'di's wording names no trade: strength is whatever the work in hand calls for, so when the work changes, the measure changes with it. In this story there was a flock, a crowded well and a very old father at home, and she had already seen the stranger do that very work. Joining as-Sa'di's wording to that scene is our own step.",
            "bn": "শব্দটি তাহলে জানতে চায়, মানুষটির সঙ্গে কাজটি মেলে কি না। তাবারীর ব্যাখ্যা ধরলে রাখালের শক্তি দেখা যায় তার পশুপালে, পাল যখন আগলে রাখা হয় আর ভালো থাকে। সা'দীর কথায় কোনো পেশার নাম নেই। হাতের কাজ যে শক্তি চায়, শক্তি বলতে সেটাই, তাই কাজ বদলালে মাপও বদলায়। এ কাহিনিতে ছিল এক পশুপাল, ভিড়ে ভরা এক কূপ, আর ঘরে খুব বৃদ্ধ এক বাবা। অচেনা মানুষটিকে মেয়েটি ঠিক সেই কাজই করতে দেখেছিলেন। সা'দীর কথাকে এ দৃশ্যের সঙ্গে মেলানোটুকু আমাদের নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Trust Seen Before the Job",
          "bn": "কাজ পাওয়ার আগেই বিশ্বস্ততার প্রমাণ"
        },
        "p": [
          {
            "en": "Al-amin, the trustworthy, is explained from two sides. The first is what is handed over. At-Tabari: a man whose betrayal you do not fear in what you entrust to him. Ibn 'Abbas (RA), through a chain in at-Tabari: trustworthy in what he takes charge of, trustworthy over what is left in his keeping. Qatada also says trustworthy in what he takes charge of. Al-Baghawi says he delivers the trust, and as-Sa'di explains it as the absence of betrayal in the work he was hired for.",
            "bn": "আল-আমীন, অর্থাৎ বিশ্বস্ত। শব্দটির ব্যাখ্যা আসে দুই দিক থেকে। প্রথম দিক, হাতে যা তুলে দেওয়া হয়। তাবারী বলেন, যার কাছে কিছু আমানত রাখলে খিয়ানতের ভয় থাকে না। তাবারীর এক সূত্রে ইবন আব্বাস (রাঃ) বলেন, যে কাজের ভার সে নেয় তাতে বিশ্বস্ত, তার কাছে যা গচ্ছিত রাখা হয় তাতেও বিশ্বস্ত। কাতাদাও বলেন, যে কাজের ভার সে নেয় তাতে বিশ্বস্ত। বাগাভীর ভাষায়, যে আমানত আদায় করে। আর সা'দীর ব্যাখ্যা, যে কাজে তাকে রাখা হয়েছে তাতে সে খিয়ানত করে না।"
          },
          {
            "en": "The second side is conduct. Mujahid explains the words by saying that he lowered his gaze from the two sisters while he watered for them. Al-A'mash asked Tamim ibn Ibrahim how his trustworthiness had been known, and the answer was the same: by his lowered gaze. Other reports point to his asking her to walk behind him, which the reflection on 28:25 has already told. All of this came before he was hired. What showed that he could be trusted was not goods kept safe but his respect for two people he did not know.",
            "bn": "দ্বিতীয় দিক হলো আচরণ। মুজাহিদ শব্দ দুটির ব্যাখ্যায় বলেন, দুই বোনের পশুকে পানি পান করানোর সময় তিনি তাঁদের দিক থেকে দৃষ্টি নামিয়ে রেখেছিলেন। আ'মাশ তামীম ইবন ইবরাহীমকে জিজ্ঞেস করেছিলেন, তাঁর বিশ্বস্ততা জানা গেল কীভাবে? উত্তর একই: তাঁর নামানো দৃষ্টি থেকে। অন্য কিছু বর্ণনায় আছে, তিনি মেয়েটিকে পেছনে হাঁটতে বলেছিলেন। ২৮:২৫-এর আলোচনায় সে কথা এসে গেছে। এ সবই তাঁকে কাজে রাখার আগের কথা। তাঁকে যে বিশ্বাস করা যায়, তা বোঝা গেছে মালামাল আগলে রাখা দেখে নয়, দুজন অচেনা মানুষের প্রতি তাঁর সম্মানবোধ দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "And How Do You Know?",
          "bn": "তুমি তা জানলে কীভাবে?"
        },
        "p": [
          {
            "en": "The verse goes straight from her advice to her father's offer in 28:27. The reports put a conversation in between. At-Tabari gives the gist, with the words it is said: her father found it strange that she should describe the man this way, and asked her, and how do you know that? In Sa'id ibn Jubayr's report from Ibn 'Abbas (RA), a father's protectiveness prompts the question: what tells you of his strength and his trustworthiness? Ibn Kathir gives the same question from 'Umar and Ibn 'Abbas (RA), the judge Shurayh, Abu Malik, Qatada, Ibn Ishaq and others.",
            "bn": "আয়াত মেয়ের পরামর্শ থেকে সোজা চলে যায় ২৮:২৭ আয়াতে, বাবার প্রস্তাবে। মাঝখানে একটা কথোপকথন শোনায় বর্ণনাগুলো। তাবারী 'বলা হয়' কথাটি দিয়ে তার সারকথা আনেন: মেয়ে লোকটির এমন পরিচয় দিচ্ছেন দেখে বাবা অবাক হলেন, জিজ্ঞেস করলেন, তুমি তা জানলে কীভাবে? ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের বর্ণনায় প্রশ্নটা আসে মেয়েকে আগলে রাখা এক বাবার মন থেকে: তাঁর শক্তি আর বিশ্বস্ততা কেমন, তা তুমি কী করে বুঝলে? একই প্রশ্ন ইবন কাসীর আনেন উমর (রাঃ), ইবন আব্বাস (রাঃ), কাযী শুরাইহ, আবু মালিক, কাতাদা, ইবন ইসহাক ও আরও অনেকের কাছ থেকে।"
          },
          {
            "en": "She answers with what she saw. In as-Suddi's version the old man takes her two words apart: this strength you saw when he moved the rock, but his trustworthiness, what tells you of that? She has an answer there too: he did not wish to betray me, and so he had me walk behind him. Ibn 'Abbas's report ends with the father's unease lifted. He believed her, and thought of Musa (AS) as she had said. Ibn Ishaq says it made him want the man more. In these reports, then, a daughter's judgement is questioned, explained and accepted.",
            "bn": "মেয়েটি উত্তর দেন নিজের চোখে দেখা কথা দিয়ে। সুদ্দীর বর্ণনায় বৃদ্ধ শব্দ দুটি আলাদা করে ধরেন: পাথর সরানোর সময় তাঁর শক্তি তো তুমি দেখেছ, কিন্তু তাঁর বিশ্বস্ততা? সেটা কীভাবে বুঝলে? এর উত্তরও মেয়েটির কাছে আছে: তিনি আমার সঙ্গে খিয়ানত করতে চাননি, তাই আমাকে তাঁর পেছনে হাঁটতে বলেছেন। ইবন আব্বাস (রাঃ)-এর বর্ণনা শেষ হয় বাবার অস্বস্তি কেটে যাওয়ার কথায়। তিনি মেয়ের কথা বিশ্বাস করলেন, মূসা (আঃ) সম্পর্কে তাঁর ধারণাও হলো মেয়ের কথামতো। ইবন ইসহাক বলেন, এতে তাঁকে রাখার আগ্রহ বাবার আরও বেড়ে গেল। এসব বর্ণনায় তাহলে এক মেয়ের বিচারবুদ্ধিকে প্রশ্ন করা হয়, তিনি বুঝিয়ে বলেন, আর তা মেনেও নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven, Ten, Thirty or Forty",
          "bn": "সাত, দশ, ত্রিশ, না চল্লিশ"
        },
        "p": [
          {
            "en": "What had shown her his strength? Some reports point to the watering itself. In Sa'id ibn Jubayr's report from Ibn 'Abbas (RA), she says she had never seen a man stronger at that watering than he was. Qatada says it was mentioned to them that her animals did not wait long before he had given them their fill. In another chain he says it had reached them that his strength was the speed with which he watered the flock, and that he filled the basin with a single bucket.",
            "bn": "তাঁর শক্তি মেয়েটি বুঝলেন কী দেখে? কিছু বর্ণনা বলে, পানি পান করানো দেখেই। ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের বর্ণনায় মেয়েটি বলেন, পানি তোলার ওই কাজে তাঁর চেয়ে শক্তিশালী কোনো পুরুষ তিনি কখনো দেখেননি। কাতাদা বলেন, তাঁদের কাছে উল্লেখ করা হয়েছে, মেয়েটির পশুগুলোকে বেশিক্ষণ অপেক্ষা করতে হয়নি, তার আগেই তিনি সেগুলোকে তৃপ্তি ভরে পানি খাইয়ে দিয়েছেন। আরেক সূত্রে তিনি বলেন, তাঁদের কাছে পৌঁছেছে যে তাঁর শক্তি ছিল পশুকে তাড়াতাড়ি পানি খাওয়ানোতে, আর তিনি এক বালতিতেই হাউজ ভরে ফেলেছিলেন।"
          },
          {
            "en": "Others say it was the stone over the well, and here the numbers part. Ibn Zayd says that no fewer than seven people could uncover it. 'Amr ibn Maymun and Shurayh say ten, the number Ibn Kathir also gives. Another chain from Ibn 'Abbas (RA) says thirty men had not been able to move it. Al-Baghawi has ten, then adds, it is said, forty. Mujahid gives no figure, only companies of people. The reflection on 28:24 tells of the stone itself. The sources leave the count open, and the verse, which mentions no stone, says only: the strong.",
            "bn": "অন্যরা বলেন, কূপের মুখের পাথর সরাতে দেখে। সংখ্যা এখানেই আলাদা হয়ে যায়। ইবন যায়দ বলেন, সাতজনের কমে সেটা সরাতে পারত না। আমর ইবন মাইমূন ও শুরাইহ বলেন দশজন, ইবন কাসীরও এই সংখ্যাই দেন। ইবন আব্বাস (রাঃ) থেকে আরেক সূত্রে আছে, ত্রিশজন পুরুষও তা সরাতে পারেনি। বাগাভী বলেন দশ, তারপর 'বলা হয়' বলে যোগ করেন চল্লিশ। মুজাহিদ কোনো সংখ্যা দেন না, শুধু বলেন কয়েক দল মানুষ। পাথরটির কথা ২৮:২৪-এর আলোচনায় আছে। সূত্রগুলো সংখ্যার মীমাংসা করে না। আর আয়াতে পাথরের কোনো উল্লেখই নেই, আছে শুধু একটি শব্দ: শক্তিশালী।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness With Nothing to Gain",
          "bn": "পাওয়ার আশা ছাড়াই দয়া"
        },
        "p": [
          {
            "en": "As-Sa'di looks for her evidence in another place. He agrees that she had seen Musa's (AS) strength and energy at the watering. When he turns to his trustworthiness and his religion, though, he mentions neither the walk nor the lowered gaze. What he sets beside them is mercy: Musa had taken pity on the two of them in a situation where no benefit could be hoped for from them, and in doing so he sought only the face of Allah. The deed itself is told at 28:24.",
            "bn": "মেয়েটি কী দেখে বুঝেছিলেন, সা'দী তা খোঁজেন অন্য জায়গায়। পানি পান করানোর সময় মেয়েটি মূসা (আঃ)-এর শক্তি আর উদ্যম দেখেছিলেন, এটুকু সা'দীও বলেন। কিন্তু তাঁর বিশ্বস্ততা আর দ্বীনদারির কথায় এসে তিনি পথে হাঁটা বা দৃষ্টি নামানোর কথা তোলেন না। তিনি পাশে রাখেন দয়ার কথা। মূসা (আঃ) দুই বোনের প্রতি দয়া করেছিলেন এমন অবস্থায়, যখন তাঁদের কাছ থেকে কোনো উপকার পাওয়ার আশা ছিল না। এতে তিনি চেয়েছিলেন শুধু আল্লাহর সন্তুষ্টি। কাজটির কথা আছে ২৮:২৪-এর আলোচনায়।"
          },
          {
            "en": "Why should pity count as a sign of trustworthiness? As-Sa'di does not spell it out, so what follows is our own reading. Kindness to someone who can repay it is hard to judge, because it may be a kind of investment. Two strangers waiting at the edge of a crowd offered him no prospect of return. Someone who deals well with people from whom he expects nothing is acting from something inside himself, and that is still there when he is left alone with another person's property.",
            "bn": "দয়া কেন বিশ্বস্ততার চিহ্ন হবে? সা'দী তা খুলে বলেননি, তাই এরপরের কথাটুকু আমাদের নিজের বোঝা। যে প্রতিদান দিতে পারে, তার প্রতি দয়া দেখে মানুষ চেনা কঠিন, কারণ সেটা লাভের হিসাবও হতে পারে। ভিড়ের এক পাশে দাঁড়িয়ে থাকা দুই অচেনা মেয়ের কাছ থেকে তাঁর কিছু ফেরত পাওয়ার আশা ছিল না। যার কাছে পাওয়ার কিছু নেই, তার সঙ্গেও যে ভালো ব্যবহার করে, সে তা করে ভেতরের টানে। অন্যের সম্পদ নিয়ে একা থাকলেও সেই টান তার সঙ্গে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "If Either One Is Missing",
          "bn": "দুটির একটি যদি না থাকে"
        },
        "p": [
          {
            "en": "As-Sa'di then lifts the two words out of the story. These two qualities, he writes, ought to be considered in everyone who takes charge of a task for a person, by hire or otherwise. His reason is short: things go wrong only when both are missing, or one of them, and when they come together the work is finished and complete. The words by hire or otherwise carry the rule far beyond wages. A guardian, a treasurer, a volunteer who holds the key: each is doing something on another's behalf. The examples are ours; the rule is his.",
            "bn": "এরপর সা'দী শব্দ দুটিকে কাহিনির বাইরে নিয়ে আসেন। তিনি লেখেন, মানুষের কোনো কাজের ভার যে-ই নিক, মজুরিতে হোক বা অন্যভাবে, তার মধ্যে এ দুটি গুণ দেখা উচিত। কারণটা তিনি বলেন অল্প কথায়: কাজে গোলমাল হয় কেবল তখনই, যখন দুটি গুণই থাকে না, কিংবা একটি থাকে না। দুটি একসঙ্গে থাকলে কাজ পুরোপুরি শেষ হয়। 'মজুরিতে হোক বা অন্যভাবে', এ কথায় নিয়মটা বেতনের গণ্ডি ছাড়িয়ে অনেক দূর যায়। অভিভাবক, কোষাধ্যক্ষ, চাবি যার কাছে থাকে সেই স্বেচ্ছাসেবক: সবাই অন্যের হয়ে কিছু করছে। উদাহরণগুলো আমাদের, নিয়মটা তাঁর।"
          },
          {
            "en": "The same pair appears elsewhere. In 27:39 an 'ifrit calls himself strong and trustworthy, and the reflection there weighs a claim made by the speaker about himself. Here the words come from someone else, about a man who, as far as the verse tells, had asked for no post, and they come after he had been seen at work. At 53:5 as-Sa'di finds the two qualities together in Jibril (AS). An able man who betrays and an honest man who cannot do the job can bring a flock to the same harm; that last thought is ours.",
            "bn": "এই জোড়া অন্য জায়গাতেও আসে। ২৭:৩৯ আয়াতে এক ইফরীত নিজেকেই শক্তিশালী ও বিশ্বস্ত বলে। নিজের সম্পর্কে বক্তার সেই দাবি নিয়ে কথা আছে ওই আয়াতের আলোচনায়। এখানে কথাটা বলছেন অন্য একজন, এমন এক মানুষ সম্পর্কে, আয়াত যতটুকু জানায় তাতে যিনি কোনো কাজ চাননি। আর বলছেন তাঁকে কাজ করতে দেখার পরে। ৫৩:৫ আয়াতে সা'দী এ দুই গুণ একসঙ্গে পান জিবরীল (আঃ)-এর মধ্যে। দক্ষ লোক খিয়ানত করলে আর সৎ লোক কাজ না পারলে, দুই অবস্থাতেই পশুপালের একই রকম ক্ষতি হতে পারে। শেষের এই কথাটুকু আমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Leaves Unnamed",
          "bn": "আয়াত যা নাম ধরে বলেনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi takes a ruling from her request. It is evidence, he says, that hiring was lawful and known among them, as it was in every religious community, and he counts it among the necessities of human life and the benefits of people living together. He notes that al-Asamm held otherwise. The terms offered to Musa (AS) come in 28:27, and how hire differs from a reward promised for a task is told at 12:72. One remark of our own: paid work carries no shame in this story, for the man being recommended for it is Musa (AS).",
            "bn": "মেয়েটির অনুরোধ থেকে কুরতুবী একটি বিধান বের করেন। তিনি বলেন, এতে প্রমাণ হয় যে মজুরির বিনিময়ে লোক রাখা তাদের কাছে বৈধ ও পরিচিত ছিল, আর প্রতিটি ধর্মীয় সমাজেই তা-ই ছিল। একে তিনি গোনেন মানুষের জীবনের প্রয়োজন আর মিলেমিশে থাকার কল্যাণের মধ্যে। আল-আসাম্ম ভিন্ন মত রাখতেন, সেটাও তিনি জানান। মূসা (আঃ)-কে কী শর্ত দেওয়া হয়েছিল, তা আছে ২৮:২৭ আয়াতে। আর কাজের জন্য ঘোষিত পুরস্কার থেকে মজুরি কীভাবে আলাদা, সে কথা আছে ১২:৭২-এর আলোচনায়। আমাদের নিজের একটি কথা: এ কাহিনিতে মজুরির কাজে কোনো লজ্জা নেই, কারণ যাঁকে এ কাজে রাখতে বলা হচ্ছে, তিনি মূসা (আঃ)।"
          },
          {
            "en": "Her father has no name here. At-Tabari lists Yathrun, from Abu 'Ubayda, Yathra, from Ibn 'Abbas (RA), and Shu'ayb, from others, and beside the last he sets al-Hasan's words: they say Shu'ayb, but he was the chief of the people of the water that day. Only a report could settle it, at-Tabari concludes, and none exists whose proof is binding; 28:27 has the wider discussion. None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse. The saying of 'Abdullah ibn Mas'ud (RA) that counts this daughter among three people of keen discernment is told at 12:21.",
            "bn": "মেয়েটির বাবার নাম এখানে নেই। তাবারী আবু উবাইদা থেকে আনেন ইয়াসরূন, ইবন আব্বাস (রাঃ) থেকে ইয়াসরা, আর অন্যদের থেকে শুআইব। শেষ নামটির পাশে তিনি হাসানের কথাও রাখেন: লোকে বলে শুআইব, তবে তিনি ছিলেন সেদিন ওই পানির লোকদের সরদার। তাবারীর সিদ্ধান্ত, এটা জানা যায় কেবল খবর থেকে, আর এমন কোনো খবর নেই যার দলীল মানতেই হবে। বিস্তারিত আলোচনা আছে ২৮:২৭ আয়াতে। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। আবদুল্লাহ ইবন মাসউদ (রাঃ) তীক্ষ্ণ অন্তর্দৃষ্টির তিনজন মানুষের মধ্যে এই মেয়েকেও গুনেছেন। সে কথা আছে ১২:২১-এর আলোচনায়।"
          },
          {
            "en": "The verse records one daughter's advice about one man. It licenses nothing against any living person or community, and it is no ground for judging women by how they walk or workers by where they come from. What we take from it is a pair of questions, and they can be turned on oneself first. Am I able to do what I have taken on? Is it safe with me when no one is checking? Her father had to ask how she knew. The people who depend on us may never ask, which is a reason to answer honestly in private.",
            "bn": "আয়াতে আছে একজন মানুষ সম্পর্কে এক মেয়ের পরামর্শ। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। হাঁটাচলা দেখে নারীর বিচার করা, কিংবা কোথা থেকে এসেছে তা দেখে শ্রমিকের বিচার করা, এর কোনোটির ভিত্তি এখানে নেই। আমরা এখান থেকে নিই দুটি প্রশ্ন, আর তা আগে নিজেকেই করা যায়। যে কাজের ভার নিয়েছি, আমি কি তা করতে পারি? কেউ খোঁজ না নিলেও কি তা আমার কাছে নিরাপদ? মেয়েটির বাবাকে জিজ্ঞেস করতে হয়েছিল, মেয়ে তা জানলেন কীভাবে। যাঁরা আমাদের উপর ভরসা করে আছেন, তাঁরা হয়তো কোনোদিন জিজ্ঞেসই করবেন না। তাই একান্তে নিজের কাছে সৎ উত্তর দেওয়া আরও জরুরি।"
          }
        ]
      }
    ]
  },
  "28:27": {
    "sections": [
      {
        "h": {
          "en": "A Proposal After the Well",
          "bn": "কূপের পরে বিয়ের প্রস্তাব"
        },
        "p": [
          {
            "en": "The verse opens with qala, he said, and at-Tabari names the speaker: the father of the two women whose flock Musa (AS) had watered. In 28:25 a daughter brings her father's invitation, and Musa tells him his story. In 28:26 a daughter advises her father to hire him, because the best one to hire is the strong and the trustworthy. The father's answer goes further than hiring.",
            "bn": "আয়াত শুরু হয় কালা দিয়ে: সে বলল। বক্তা কে, তাবারী তা বলে দেন: সেই দুই নারীর পিতা, যাদের পশুকে মূসা (আঃ) পানি পান করিয়েছিলেন। ২৮:২৫ আয়াতে একজন মেয়ে পিতার দাওয়াত নিয়ে আসে, আর মূসা (আঃ) তাঁকে নিজের কাহিনি শোনান। ২৮:২৬ আয়াতে এক মেয়ে পিতাকে বলে তাঁকে কাজে রাখতে, কারণ কাজে রাখার জন্য সেরা সেই, যে শক্তিশালী ও বিশ্বস্ত। পিতার জবাব কিন্তু শুধু কাজে রাখায় থামেনি।"
          },
          {
            "en": "Inni uridu an unkihaka ihda ibnatayya hatayn: I wish to wed you to one of these two daughters of mine. The terms follow, 'ala an ta'jurani thamaniya hijaj, that you work for me for eight years, softened at once: if you complete ten, that is from you. Two assurances close the verse: I do not want to put you to hardship, and you will find me, if Allah wills, among the righteous. Ibn Kathir reads it as the old man asking Musa to tend his flock and to marry one of the two daughters.",
            "bn": "ইন্নী উরীদু আন উনকিহাকা ইহদাবনাতাইয়া হাতাইন: আমি চাই আমার এই দুই মেয়ের একজনকে তোমার সঙ্গে বিয়ে দিতে। তারপর শর্ত, আলা আন তা'জুরানী সামানিয়া হিজাজ: তুমি ৮ বছর আমার কাজ করবে। সঙ্গে সঙ্গেই নরম একটি কথা: ১০ বছর পূর্ণ করলে সেটা তোমার পক্ষ থেকে। আয়াতের শেষে দুটি আশ্বাস। আমি তোমাকে কষ্টে ফেলতে চাই না, আর আল্লাহ চাইলে তুমি আমাকে সৎকর্মশীলদের একজন পাবে। ইবন কাসীর কথাটা এভাবে বোঝেন: বৃদ্ধ লোকটি মূসা (আঃ)-কে অনুরোধ করলেন তাঁর পশু চরাতে, আর বললেন দুই মেয়ের একজনকে তাঁর সঙ্গে বিয়ে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Old Man Left Unnamed",
          "bn": "যে নাম আয়াতে আসেনি"
        },
        "p": [
          {
            "en": "The verse never names the father, and the commentators differ over who he was. Al-Baghawi, at 28:23, where the daughters first mention him, sets out the views. Mujahid, ad-Dahhak, as-Suddi and al-Hasan said he was Shu'ayb (AS), the prophet. Wahb ibn Munabbih and Sa'id ibn Jubayr said he was Yathrun, the son of Shu'ayb's brother, and that Shu'ayb had died before this, after losing his sight. A third view makes him one of those who believed in Shu'ayb.",
            "bn": "আয়াতে পিতার নাম নেই, আর তিনি কে ছিলেন তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। বাগাভী ২৮:২৩ আয়াতের আলোচনায়, যেখানে মেয়েরা প্রথম তাঁর কথা বলে, মতগুলো সাজিয়ে দেন। মুজাহিদ, দাহহাক, সুদ্দী ও হাসান বলেছেন, তিনি নবী শুআইব (আঃ)। ওয়াহব ইবন মুনাব্বিহ ও সাঈদ ইবন জুবাইর বলেছেন, তিনি ইয়াসরূন, শুআইব (আঃ)-এর ভাইয়ের ছেলে। তাঁদের মতে শুআইব (আঃ) দৃষ্টিশক্তি হারানোর পর এর আগেই ইন্তেকাল করেছিলেন। তৃতীয় এক মতে তিনি শুআইব (আঃ)-এর উপর ঈমান আনা লোকদের একজন।"
          },
          {
            "en": "Ibn Kathir, at 28:25, lists the same positions. That he was Shu'ayb, the prophet sent to Madyan, is in his words the well-known view among many, held by al-Hasan al-Basri and others. Others said he was Shu'ayb's nephew, or a believing man of Shu'ayb's people. Others again argued that Shu'ayb lived long before Musa: he told his people in 11:89 that the people of Lut were not far from them, and Lut's people perished in the time of Ibrahim (AS).",
            "bn": "ইবন কাসীর ২৮:২৫ আয়াতে একই মতগুলো তুলে ধরেন। তাঁর ভাষায় অনেকের কাছে প্রসিদ্ধ মত হলো, তিনি মাদইয়ানে প্রেরিত নবী শুআইব (আঃ)। হাসান বসরী ও আরও অনেকে এ কথা বলেছেন। অন্যরা বলেছেন, তিনি শুআইব (আঃ)-এর ভাতিজা, কিংবা তাঁর কওমের এক মুমিন ব্যক্তি। আরেক দলের যুক্তি, শুআইব (আঃ) ছিলেন মূসা (আঃ)-এর বহু আগের মানুষ। কারণ ১১:৮৯ আয়াতে তিনি কওমকে বলেছিলেন, লূতের কওম তোমাদের থেকে দূরে নয়। আর লূতের কওম ধ্বংস হয়েছিল ইবরাহীম (আঃ)-এর যুগে।"
          },
          {
            "en": "Ibn Kathir adds two points on that side: had it been Shu'ayb, the Qur'an would likely have named him here, and the reports that name him in this story have no sound chain. On the other side, al-Qurtubi, at 28:25, says most people hold that the two were daughters of Shu'ayb (AS), and that this is the apparent sense of the Qur'an. Ibn Kathir ends by relaying at-Tabari's judgement: the matter can only be known through a report, and there is no report that settles it.",
            "bn": "ইবন কাসীর ওই পক্ষে আরও দুটি কথা যোগ করেন। তিনি শুআইব (আঃ) হলে কুরআন হয়তো এখানে তাঁর নাম বলে দিত। আর যেসব বর্ণনায় এ কাহিনিতে তাঁর নাম স্পষ্ট এসেছে, সেগুলোর সনদ সহীহ নয়। অন্য পক্ষে কুরতুবী ২৮:২৫ আয়াতে বলেন, বেশির ভাগ মানুষের মত হলো মেয়ে দুজন শুআইব (আঃ)-এর কন্যা, আর কুরআনের বাহ্যিক অর্থও তা-ই। ইবন কাসীর শেষে তাবারীর সিদ্ধান্ত উদ্ধৃত করেন: খবর ছাড়া এটা জানার উপায় নেই, আর এমন কোনো খবর নেই যা দিয়ে বিষয়টির মীমাংসা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bride's Father Speaks First",
          "bn": "প্রথম কথা কনের পিতার"
        },
        "p": [
          {
            "en": "The offer comes from the bride's side. Al-Qurtubi opens here: a guardian offering his daughter to a man is an established sunnah. The righteous man of Madyan offered his daughter to the righteous man of the Children of Israel; 'Umar ibn al-Khattab offered his daughter Hafsa to Abu Bakr and to 'Uthman; a woman offered herself to the Prophet ﷺ. So it is good, al-Qurtubi concludes, for a guardian to offer a woman in his care, or a woman herself, to a righteous man.",
            "bn": "প্রস্তাব এসেছে কনের পক্ষ থেকে। কুরতুবী এখানে শুরুতেই বলেন, অভিভাবকের নিজের মেয়েকে কোনো পুরুষের কাছে বিয়ের জন্য পেশ করা প্রতিষ্ঠিত সুন্নাত। মাদইয়ানের নেককার লোকটি নিজের মেয়েকে পেশ করেছিলেন বনী ইসরাঈলের নেককার মানুষের কাছে। উমর ইবনুল খাত্তাব (রাঃ) তাঁর মেয়ে হাফসাকে পেশ করেছিলেন আবু বকর (রাঃ) ও উসমান (রাঃ)-এর কাছে। এক নারী নিজেকে পেশ করেছিলেন নবী ﷺ-এর কাছে। কুরতুবীর সিদ্ধান্ত: অভিভাবক তাঁর অধীন নারীকে, কিংবা নারী নিজেকে, কোনো নেককার পুরুষের কাছে পেশ করা উত্তম কাজ।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same lesson: a girl's guardian need not wait for a proposal from the man's side, and where a suitable, good match is found he may take the lead, as the prophets did. Al-Qurtubi gives the deeper ground in his remarks on suitability in marriage. Musa (AS) came to the righteous man of Madyan a stranger, driven out, afraid, alone, hungry and bare, and the man married his daughter to him once he was sure of his religion and had seen his conduct, turning away from everything else. The measure was faith, not means.",
            "bn": "মাআরিফুল কুরআনও একই শিক্ষা টানে। মেয়ের অভিভাবককে ছেলের পক্ষ থেকে প্রস্তাব আসার অপেক্ষায় বসে থাকতে হবে না। উপযুক্ত ভালো পাত্র পাওয়া গেলে তিনি নিজেই এগিয়ে যেতে পারেন, নবীগণও তা-ই করেছেন। কুরতুবী এর গভীরতর ভিত্তি দেখান বিয়েতে সমতা বা কুফুর আলোচনায়। মূসা (আঃ) মাদইয়ানের নেককার লোকটির কাছে এসেছিলেন অচেনা, বিতাড়িত, ভীত, একা, ক্ষুধার্ত আর বস্ত্রহীন অবস্থায়। তাঁর দ্বীনদারির ব্যাপারে নিশ্চিত হয়ে আর তাঁর আচরণ দেখে লোকটি তাঁর সঙ্গে মেয়ের বিয়ে দিলেন, বাকি সব বিবেচনা থেকে মুখ ফিরিয়ে। মাপকাঠি ছিল ঈমান, সম্পদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One of These Two",
          "bn": "এই দুজনের একজন"
        },
        "p": [
          {
            "en": "Ihda ibnatayya hatayn, one of these two daughters of mine, names no bride. Al-Qurtubi takes this as a sign that the verse records an offer and not the contract itself, since a contract would have fixed the woman. Ma'arif al-Qur'an says likewise that this was not yet the formal nikah, with offer, acceptance and witnesses, and that the Qur'an does not narrate every detail the context makes obvious.",
            "bn": "ইহদাবনাতাইয়া হাতাইন, আমার এই দুই মেয়ের একজন। কনের নাম এখানে নেই। কুরতুবী এ থেকে বোঝেন, আয়াতে এসেছে প্রস্তাব, বিয়ের চুক্তি নয়। চুক্তি হলে কনে কে, তা নির্দিষ্ট করা হতো। মাআরিফুল কুরআনও বলে, এটি তখনো ইজাব, কবুল আর সাক্ষীসহ আনুষ্ঠানিক নিকাহ ছিল না। প্রসঙ্গ থেকে যা স্পষ্ট, কুরআন তার প্রতিটি খুঁটিনাটি বর্ণনা করে না।"
          },
          {
            "en": "The commentators also report names. Ibn Kathir gives Shu'ayb al-Jubba'i for Safura and Liya, and Muhammad ibn Ishaq for Safura and Sharqa, with Liya also said. Al-Baghawi adds a third pair from others, Safra' for the elder and Sufayra' for the younger. As for the bride, he records that some said the elder, while most held it was the younger, Safura, who went to call him. Al-Qurtubi gives the younger with 'it has been said', and notes that al-Qushayri relays reports naming the elder.",
            "bn": "তাফসীরকারেরা নামও উল্লেখ করেছেন। ইবন কাসীর শুআইব আল-জুব্বাঈর বরাতে বলেন সাফূরা ও লিয়া, আর মুহাম্মাদ ইবন ইসহাকের বরাতে সাফূরা ও শারকা, সঙ্গে লিয়া নামটিও বলা হয়। বাগাভী অন্যদের থেকে তৃতীয় এক জোড়া নাম আনেন: বড়জন সাফরা, ছোটজন সুফাইরা। কনে কে ছিলেন, সে বিষয়ে তিনি লেখেন, কেউ বলেছেন বড়জন। তবে বেশির ভাগের মত, ছোটজন, যাঁর নাম সাফূরা এবং যিনি মূসা (আঃ)-কে ডাকতে গিয়েছিলেন। কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে ছোটজনের কথা আনেন, আর জানান যে কুশাইরী বড়জনের পক্ষে বর্ণনা উল্লেখ করেছেন।"
          },
          {
            "en": "Whether the daughter's own word was required is a point the jurists dispute. Al-Qurtubi records that Malik took the verse as evidence that a father may marry his adult virgin daughter without consulting her, with ash-Shafi'i and many scholars agreeing, while Abu Hanifa held that once she is of age no one may marry her off without her consent. Ma'arif al-Qur'an, for its part, says it is quite obvious that the whole arrangement was made with the girl's consent. The verse does not narrate that exchange; it does show a daughter whose judgement in 28:26 shaped her father's choice.",
            "bn": "মেয়ের নিজের সম্মতি জরুরি ছিল কি না, তা নিয়ে ফকীহদের মতভেদ আছে। কুরতুবী জানান, ইমাম মালিক এ আয়াতকে দলীল হিসেবে নিয়েছেন যে পিতা তাঁর প্রাপ্তবয়স্ক কুমারী মেয়ের মত না নিয়েও তাকে বিয়ে দিতে পারেন, আর শাফেঈ ও বহু আলেম তাঁর সঙ্গে একমত। অন্যদিকে আবু হানীফার মত, মেয়ে প্রাপ্তবয়স্ক হলে তার সম্মতি ছাড়া কেউ তাকে বিয়ে দিতে পারে না। মাআরিফুল কুরআন বলে, স্পষ্টতই পুরো ব্যবস্থাটি মেয়ের সম্মতিতেই হয়েছিল। আয়াত সেই কথোপকথন বর্ণনা করে না। তবে এটুকু দেখায় যে ২৮:২৬ আয়াতে এক মেয়ের বিচারবুদ্ধিই পিতার সিদ্ধান্তকে পথ দেখিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Shepherding Counted as Dower",
          "bn": "রাখালির কাজই যখন মোহর"
        },
        "p": [
          {
            "en": "'Ala an ta'jurani: at-Tabari explains it as that you give me, as my return for marrying her to you, the tending of my livestock for eight years, from the Arab usage ajaraka Allah, may Allah reward you. Al-Baghawi gives the same through al-Farra'; hijaj means years. At-Tabari then states his own understanding: it seems to him that her father made the shepherding the dower, the sadaq, of the daughter he married to Musa. Al-Qurtubi likewise says that marriage in return for hired service is apparent from the verse.",
            "bn": "আলা আন তা'জুরানী। তাবারী এর ব্যাখ্যা দেন এভাবে: তাকে তোমার সঙ্গে বিয়ে দেওয়ার বিনিময়ে তুমি আমাকে ৮ বছর আমার পশু চরানোর সেবা দেবে। শব্দটি এসেছে আরবদের প্রচলিত কথা আজারাকাল্লাহ থেকে, অর্থাৎ আল্লাহ তোমাকে প্রতিদান দিন। বাগাভী ফাররার বরাতে একই কথা বলেন। হিজাজ মানে বছর। এরপর তাবারী নিজের বোঝাপড়া জানান: তাঁর মনে হয়, যে মেয়েকে পিতা মূসা (আঃ)-এর সঙ্গে বিয়ে দিলেন, তার মোহর বা সাদাক তিনি ঠিক করেছিলেন এই রাখালির কাজকে। কুরতুবীও বলেন, সেবার বিনিময়ে বিয়ের বিষয়টি আয়াত থেকে স্পষ্ট।"
          },
          {
            "en": "Whether such a dower is valid in Islamic law is where the views divide, and al-Qurtubi sets them side by side. Malik disliked it, Ibn al-Qasim forbade it, and Ibn Habib allowed it, which is also the view of ash-Shafi'i and his followers, who let a free man's service, such as teaching the Qur'an, stand as a dower. Abu Hanifa held that it is not valid, because a man's own service is not property. Ibn Kathir adds that followers of Imam Ahmad took the verse as evidence for hiring a worker for his food and clothing.",
            "bn": "এমন মোহর ইসলামী শরীয়তে বৈধ কি না, সেখানেই মত ভাগ হয়ে যায়, আর কুরতুবী মতগুলো পাশাপাশি রাখেন। ইমাম মালিক একে অপছন্দ করেছেন, ইবনুল কাসিম নিষেধ করেছেন, আর ইবন হাবীব অনুমতি দিয়েছেন। শাফেঈ ও তাঁর অনুসারীদের মতও তা-ই। তাঁদের মতে কুরআন শেখানোর মতো স্বাধীন মানুষের সেবাও মোহর হতে পারে। আবু হানীফার মতে এটি বৈধ নয়, কারণ মানুষের নিজের সেবা সম্পদ নয়। ইবন কাসীর যোগ করেন, ইমাম আহমাদের অনুসারীরা এ আয়াতকে দলীল হিসেবে নিয়েছেন যে খাবার ও পোশাকের বিনিময়ে শ্রমিক রাখা যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an records that Abu Hanifa's ruling in the Zahir ar-Riwaya rejects a husband's service as dower, while later scholars allowed work outside the home, such as grazing or trade, for a period fixed beforehand. It then raises a sharper question. The dower is the wife's right, and if it goes to her father without her consent it does not count as paid; so how could service to her father be her dower? It answers that the flock may have belonged to the daughters, or that the wage owed by the father belonged to her.",
            "bn": "মাআরিফুল কুরআন জানায়, যাহিরুর রিওয়ায়াতে আবু হানীফার ফতোয়া অনুযায়ী স্বামীর সেবা মোহর হতে পারে না। তবে পরবর্তী আলেমরা ঘরের বাইরের কাজ, যেমন পশু চরানো বা ব্যবসা, মোহর হিসেবে অনুমোদন করেছেন, যদি মেয়াদ আগে থেকে ঠিক থাকে। এরপর আরও সূক্ষ্ম এক প্রশ্ন তোলে। মোহর স্ত্রীর হক। তার সম্মতি ছাড়া পিতার হাতে গেলে মোহর আদায় হয়েছে বলে ধরা হয় না। তাহলে পিতার সেবা কীভাবে মেয়ের মোহর হলো? জবাবে বলে, হয়তো পশুপাল মেয়েদেরই ছিল। নয়তো পিতার কাছে পাওনা মজুরিটুকু মেয়ের প্রাপ্য মোহর হিসেবে গণ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Required, Ten Offered",
          "bn": "আট বছর শর্ত, দশ সদিচ্ছা"
        },
        "p": [
          {
            "en": "Fa-in atmamta 'ashran fa-min 'indik: if you complete ten, it is from you. At-Tabari explains it: if you make the eight years I stipulated into ten, that is a kindness, ihsan, from you, and not part of what I required as the condition of the marriage. As-Sa'di calls it a voluntary gift from Musa, with nothing binding on him, and al-Baghawi a favour and a voluntary act, not an obligation.",
            "bn": "ফাইন আতমামতা আশরান ফামিন ইনদিক: ১০ বছর পূর্ণ করলে সেটা তোমার পক্ষ থেকে। তাবারী ব্যাখ্যা করেন: আমার শর্ত করা ৮ বছরকে তুমি যদি ১০ বছর করো, তবে সেটা তোমার পক্ষ থেকে ইহসান, আমার দেওয়া বিয়ের শর্তের অংশ নয়। সা'দী একে বলেন মূসা (আঃ)-এর স্বেচ্ছায় দেওয়া উপহার, তাঁর উপর বাধ্যতামূলক কিছু নয়। বাগাভীর ভাষায় এটি অনুগ্রহ ও নফল কাজ, ওয়াজিব নয়।"
          },
          {
            "en": "Al-Qurtubi draws a rule of contract from the order of the sentence. The father stated the condition and then followed it with the voluntary part, so each kept its own ruling: the obligation did not absorb the gift, and the gift did not become an obligation. That, he says, is why written contracts record the agreed conditions and then add that a party volunteered something further. In his closing words, Shu'ayb made the eight years a condition and left the tenth to muru'a, a person's sense of honour.",
            "bn": "বাক্যের বিন্যাস থেকে কুরতুবী চুক্তির একটি নীতি বের করেন। পিতা আগে শর্ত বলেছেন, তারপর স্বেচ্ছার অংশটি জুড়েছেন। ফলে প্রতিটি নিজ নিজ বিধানে থেকেছে। শর্ত উপহারকে গিলে ফেলেনি, আর উপহারও শর্ত হয়ে যায়নি। তাঁর মতে এ কারণেই লিখিত চুক্তিতে আগে সম্মত শর্তগুলো লেখা হয়, তারপর যোগ করা হয় যে অমুক পক্ষ স্বেচ্ছায় আরও কিছু দিল। আলোচনার শেষে কুরতুবী বলেন, শুআইব (আঃ) ৮ বছরকে শর্ত বানিয়েছেন আর দশম বছরকে ছেড়ে দিয়েছেন মুরুওয়াতের উপর, অর্থাৎ মানুষের আত্মসম্মানবোধের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hardship, Good Company",
          "bn": "কষ্ট নয়, সুন্দর সাহচর্য"
        },
        "p": [
          {
            "en": "Wa ma uridu an ashuqqa 'alayk: I do not want to put you to hardship. At-Tabari ties it to the terms: by making the eight years ten. Al-Baghawi reads it the same way, as binding you to complete ten unless you volunteer them. As-Sa'di gives two readings: either the father would not insist on the ten, or he did not hire Musa to load him with heavy tasks, only with light and easy work. Ibn Kathir's paraphrase is wider still: I will not press you, harm you or quarrel with you.",
            "bn": "ওয়ামা উরীদু আন আশুক্কা আলাইক: আমি তোমাকে কষ্টে ফেলতে চাই না। তাবারী একে শর্তের সঙ্গে যুক্ত করেন: ৮ বছরকে ১০ বছর বানিয়ে। বাগাভীও একইভাবে পড়েন: তুমি স্বেচ্ছায় না দিলে ১০ বছর পূর্ণ করতে তোমাকে বাধ্য করে। সা'দী দুটি ব্যাখ্যা দেন। হয় পিতা ১০ বছরের উপর জোর দেবেন না, নয়তো তিনি মূসা (আঃ)-কে ভারী কাজের বোঝা চাপাতে নিয়োগ দেননি, দিয়েছেন হালকা ও সহজ কাজের জন্য। ইবন কাসীরের ব্যাখ্যা আরও বিস্তৃত: আমি তোমাকে চাপ দেব না, কষ্ট দেব না, তোমার সঙ্গে বিবাদেও জড়াব না।"
          },
          {
            "en": "Then satajiduni in sha' Allah min as-salihin. At-Tabari, through Ibn Ishaq, explains it as righteous in good companionship and in keeping what I have said, as does the Muyassar. As-Sa'di notes that the father encouraged Musa with the ease of the work and the fairness of the dealing, and draws a lesson: a righteous person should make his character as good as he can, and more is expected of him than of others. The father places his righteousness under Allah's will, then offers it as the measure he will be judged by.",
            "bn": "তারপর সাতাজিদুনী ইনশাআল্লাহু মিনাস সালিহীন। তাবারী ইবন ইসহাকের বরাতে এর ব্যাখ্যা দেন: সুন্দর সাহচর্যে আর আমার দেওয়া কথা রক্ষায় তুমি আমাকে নেককার পাবে। মুয়াসসারও একই কথা বলে। সা'দী লক্ষ করেন, কাজের সহজতা আর লেনদেনের সৌজন্য দেখিয়ে পিতা মূসা (আঃ)-কে উৎসাহ দিয়েছেন। এ থেকে তিনি একটি শিক্ষা টানেন: নেককার মানুষের উচিত যতটা সম্ভব নিজের চরিত্র সুন্দর করা, আর তার কাছে অন্যদের চেয়ে বেশিই প্রত্যাশা করা হয়। পিতা নিজের নেককারিকে রাখেন আল্লাহর ইচ্ছার অধীনে, তারপর সেটাকেই পেশ করেন নিজের বিচারের মাপকাঠি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Longer and Better Term",
          "bn": "দীর্ঘতর ও উত্তম মেয়াদ"
        },
        "p": [
          {
            "en": "Musa (AS) accepts in 28:28, and 28:29 opens once he has completed the term. Which term? Sahih al-Bukhari, number 2684, which Ibn Kathir cites, gives the answer in this English rendering: \"Narrated Sa`id bin Jubair: A Jew from Hira asked me which one of the two periods Musa (i.e. Prophet Moses) completed. I said, 'I don't know, (but wait) till I see the most learned 'Arab and inquire him about it.' So, I went to Ibn `Abbas and asked him. He replied, 'Moses completed the longer and better period.' Ibn `Abbas added, 'No doubt, an apostle of Allah always does what he says.'\"",
            "bn": "মূসা (আঃ) ২৮:২৮ আয়াতে প্রস্তাব মেনে নেন, আর ২৮:২৯ আয়াত শুরু হয় মেয়াদ পূর্ণ হওয়ার পর। কোন মেয়াদ? ইবন কাসীর যে বর্ণনা আনেন, সহীহ বুখারীর ২৬৮৪ নম্বরে তার জবাব আছে। কুরানএক্সের ইংরেজি পাঠের অনুবাদ: \"সাঈদ ইবন জুবাইর বলেন, হীরার এক ইহুদি আমাকে জিজ্ঞেস করল, মূসা (অর্থাৎ নবী মূসা) দুই মেয়াদের কোনটি পূর্ণ করেছিলেন। আমি বললাম, 'জানি না, (তবে অপেক্ষা করো) আরবের সবচেয়ে জ্ঞানী মানুষটির সঙ্গে দেখা করে তাঁকে জিজ্ঞেস করি।' তাই আমি ইবন আব্বাস (রাঃ)-এর কাছে গিয়ে জিজ্ঞেস করলাম। তিনি বললেন, 'মূসা দীর্ঘতর ও উত্তম মেয়াদটি পূর্ণ করেছিলেন।' ইবন আব্বাস আরও বললেন, 'নিঃসন্দেহে আল্লাহর একজন রাসূল যা বলেন, সবসময় তা করেন।'\""
          },
          {
            "en": "This is Ibn 'Abbas's own answer, not a saying of the Prophet ﷺ, and al-Bukhari placed it in his Sahih. He grounds it in the character of a messenger: when he says he will do a thing, he does it. Ibn Kathir also cites, from Sunan Ibn Majah, a report through 'Utbah ibn an-Nuddar that Musa hired himself out for eight years or ten, for the chastity of his body and the food of his stomach. Ibn Kathir himself calls that route weak, because of its narrator Maslamah ibn 'Ali, and says another route is also open to question.",
            "bn": "এটি ইবন আব্বাস (রাঃ)-এর নিজের জবাব, নবী ﷺ-এর বাণী নয়, আর বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। জবাবের ভিত্তি তিনি রাখেন একজন রাসূলের চরিত্রে: তিনি কোনো কাজ করবেন বললে তা করেই থাকেন। ইবন কাসীর সুনান ইবন মাজাহ থেকে উতবা ইবনুন নুদ্দার সূত্রে আরেকটি বর্ণনাও আনেন: মূসা (আঃ) নিজের চারিত্রিক পবিত্রতা রক্ষা আর পেটের খাবারের বিনিময়ে ৮ বা ১০ বছরের জন্য নিজেকে মজুরিতে দিয়েছিলেন। ইবন কাসীর নিজেই এ সূত্রকে দুর্বল বলেন, কারণ এর বর্ণনাকারী মাসলামা ইবন আলী দুর্বল। আরেকটি সূত্রের ব্যাপারেও তিনি আপত্তি রাখেন।"
          },
          {
            "en": "Read whole, the passage is an agreement among people of honour. Two women did their old father's work at a well, work that al-Qurtubi, at 28:23, says religion does not forbid, though custom differs from one people to another. One of them judged a stranger rightly. Their father placed his word under Allah's will and left room for generosity, and the man who had arrived with nothing gave more than was asked. Nothing here makes a daughter a price: Ma'arif al-Qur'an insists that the dower is the wife's own right, and asks first whether it truly reached her.",
            "bn": "পুরো অংশটা একসঙ্গে পড়লে দেখা যায়, এ হলো সম্মানিত মানুষদের মধ্যে এক চুক্তি। বৃদ্ধ পিতার কাজ দুই মেয়ে কূপের ধারে নিজেরাই করছিলেন। কুরতুবী ২৮:২৩ আয়াতে বলেন, দ্বীন এ কাজ নিষেধ করে না, যদিও এক এক জাতির রীতি এক এক রকম। তাঁদের একজন এক অচেনা মানুষকে সঠিকভাবে চিনেছিলেন। পিতা নিজের কথাকে রেখেছিলেন আল্লাহর ইচ্ছার অধীনে, সদিচ্ছার জন্য জায়গা ছেড়েছিলেন। আর খালি হাতে আসা মানুষটি যা চাওয়া হয়েছিল তার চেয়ে বেশি দিয়েছিলেন। এখানে মেয়েকে দাম বানানো হয়নি। মাআরিফুল কুরআন জোর দিয়ে বলে, মোহর স্ত্রীর নিজের হক, আর আগে প্রশ্ন তোলে তা আসলে তাঁর কাছে পৌঁছেছিল কি না।"
          }
        ]
      }
    ]
  },
  "28:29": {
    "sections": [
      {
        "h": {
          "en": "When the Term Was Done",
          "bn": "মেয়াদ যখন ফুরোল"
        },
        "p": [
          {
            "en": "Fa-lamma qada Musa al-ajal: and when Musa (AS) had completed the term. The verse picks up the agreement struck in 28:27 and 28:28, where the old man of Madyan offered one of his daughters in marriage in return for eight years of service, with ten left to Musa's own generosity. Al-Baghawi glosses qada as having fulfilled the term and finished with it. At-Tabari states the sense in full: Musa paid his companion the term they had settled on when the old man married his daughter to him.",
            "bn": "ফালাম্মা কাদা মূসাল আজাল: অতঃপর মূসা (আঃ) যখন মেয়াদ পূর্ণ করলেন। ২৮:২৭ ও ২৮:২৮ আয়াতে যে চুক্তি হয়েছিল, আয়াতটি সেখান থেকেই কথা তোলে। মাদইয়ানের বৃদ্ধ মানুষটি ৮ বছর কাজের বিনিময়ে নিজের দুই মেয়ের একজনকে বিয়ে দেওয়ার প্রস্তাব দিয়েছিলেন, আর ১০ বছর পূর্ণ করার ব্যাপারটা ছেড়ে দিয়েছিলেন মূসার নিজের উদারতার উপর। বাগাভী কাদা শব্দের ব্যাখ্যায় বলেন: মেয়াদ পূর্ণ করলেন, তার কাজ শেষ করলেন। তাবারী পুরো অর্থটা খুলে বলেন। মেয়ের সঙ্গে বিয়ে দেওয়ার সময় সঙ্গীর সঙ্গে যে মেয়াদ ঠিক হয়েছিল, মূসা তা পুরোপুরি আদায় করে দিলেন।"
          },
          {
            "en": "Between the agreement and this verse the Qur'an says nothing about the years themselves. Eight or ten years of work fold into a single clause, and the story moves at once to a road, a household and a night. It records only that Musa (AS) finished what he had undertaken, then turns to what followed the kept promise: a journey, and a fire seen at a distance.",
            "bn": "চুক্তি আর এই আয়াতের মাঝখানের বছরগুলো নিয়ে কুরআন কিছুই বলে না। ৮ বা ১০ বছরের খাটুনি গুটিয়ে আছে একটিমাত্র বাক্যাংশে। তারপরই কাহিনি সোজা চলে যায় পথে, পরিবারে, এক রাতে। আয়াত শুধু জানায়, মূসা (আঃ) যে দায়িত্ব নিয়েছিলেন তা শেষ করলেন। এরপর নজর ফেরায় কথা রাখার পরের ঘটনায়: এক যাত্রা, আর দূরে দেখা এক আগুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking the Scholar of the Arabs",
          "bn": "আরবের সেরা আলেমের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "Which of the two terms? The verse does not say, and the question was asked early. Sahih al-Bukhari, number 2684, records it in this English rendering: \"Narrated Sa`id bin Jubair: A Jew from Hira asked me which one of the two periods Musa (i.e. Prophet Moses) completed. I said, 'I don't know, (but wait) till I see the most learned 'Arab and inquire him about it.' So, I went to Ibn `Abbas and asked him. He replied, 'Moses completed the longer and better period.' Ibn `Abbas added, 'No doubt, an apostle of Allah always does what he says.'\"",
            "bn": "দুই মেয়াদের কোনটি? আয়াত তা বলে না, আর প্রশ্নটা উঠেছিল অনেক আগেই। সহীহ বুখারীর ২৬৮৪ নম্বরে তা এসেছে। ইংরেজি পাঠের অনুবাদ: \"সাঈদ ইবন জুবাইর বলেন, হীরার এক ইহুদি আমাকে জিজ্ঞেস করল, মূসা (অর্থাৎ নবী মূসা) দুই মেয়াদের কোন একটি পূর্ণ করেছিলেন। আমি বললাম, 'জানি না, (তবে অপেক্ষা করো) আরবের সবচেয়ে জ্ঞানী মানুষটির সঙ্গে দেখা করে তাঁকে জিজ্ঞেস করি।' তাই আমি ইবন আব্বাসের কাছে গিয়ে জিজ্ঞেস করলাম। তিনি বললেন, 'মূসা দীর্ঘতর ও উত্তম মেয়াদটি পূর্ণ করেছিলেন।' ইবন আব্বাস আরও বললেন, 'নিঃসন্দেহে আল্লাহর রাসূল যা বলেন, সবসময় তা করেন।'\""
          },
          {
            "en": "This is Ibn 'Abbas's own answer, not a saying of the Prophet ﷺ, and al-Bukhari placed it in his Sahih. It is also quoted at 28:27, where the two terms are offered; it belongs here too, since this is the verse that says the term was completed. Ibn 'Abbas gives a reason, not a bare figure: a messenger of Allah does what he says. Ma'arif al-Qur'an adds that prophets fulfil their commitments and do more than they agreed to.",
            "bn": "এটি ইবন আব্বাস (রাঃ)-এর নিজের জবাব, নবী ﷺ-এর বাণী নয়। বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। দুই মেয়াদের প্রস্তাব যেখানে আসে, সেই ২৮:২৭ আয়াতের আলোচনাতেও বর্ণনাটি উদ্ধৃত হয়েছে। তবে এখানেও এর জায়গা আছে, কারণ মেয়াদ পূর্ণ হওয়ার কথা বলছে এই আয়াতই। ইবন আব্বাস শুধু সংখ্যা বলে থামেননি, কারণও দেখিয়েছেন: আল্লাহর রাসূল যা বলেন, তা করেন। মাআরিফুল কুরআন যোগ করে, নবীরা অঙ্গীকার পূরণ করেন, বরং যতটুকু কথা দেন তার চেয়ে বেশিই করেন।"
          },
          {
            "en": "At-Tabari gathers the same answer through several routes from Sa'id ibn Jubayr, its wording shifting a little each time: the better and more faithful of them; the more complete and the better; the later of the two. In one route the questioner is a Jew at Kufa, and Ibn 'Abbas adds that a prophet who promises does not break his word. In another a Christian asks, and Ibn 'Abbas reasons it out: the eight were binding and Musa (AS) would not cut them short, and Allah would see his promise fulfilled, so he completed ten.",
            "bn": "সাঈদ ইবন জুবাইর থেকে একই জবাব তাবারী কয়েকটি সূত্রে একত্র করেছেন, আর প্রতিবার শব্দ খানিকটা বদলায়। কোথাও দুটির মধ্যে উত্তম ও বেশি পূর্ণাঙ্গটি, কোথাও বেশি সম্পূর্ণ ও উত্তমটি, কোথাও দুটির শেষেরটি। এক সূত্রে প্রশ্নকারী কুফার এক ইহুদি, আর ইবন আব্বাস সেখানে যোগ করেন, নবী কথা দিলে তা ভাঙেন না। আরেক সূত্রে প্রশ্ন করেন এক খ্রিষ্টান, আর ইবন আব্বাস যুক্তি দিয়ে বোঝান। ৮ বছর তো মূসা (আঃ)-এর উপর বাধ্যতামূলক ছিল, তা থেকে তিনি কিছুই কমাতেন না। আর আল্লাহ তাঁর দেওয়া কথা পূরণ করিয়ে দেবেন। তাই তিনি ১০ বছরই পূর্ণ করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten More in One Report",
          "bn": "এক বর্ণনায় আরও দশ বছর"
        },
        "p": [
          {
            "en": "A second view runs longer. At-Tabari records from Mujahid, through two routes, that Musa (AS) completed ten years and then stayed another ten. Al-Baghawi gives it in fuller form: he remained with his father-in-law twenty years in all, then asked leave to return to Egypt. At-Tabari lists the view without adopting it. His own summary is that Musa fulfilled the more complete of the two terms, the ten years, though some of the learned are reported to have added ten more.",
            "bn": "দ্বিতীয় একটি মত আরও লম্বা সময়ের কথা বলে। তাবারী দুটি সূত্রে মুজাহিদ থেকে বর্ণনা করেন: মূসা (আঃ) ১০ বছর পূর্ণ করেন, তারপর আরও ১০ বছর থেকে যান। বাগাভী কথাটা আরও বিস্তারে আনেন: শ্বশুরের কাছে তিনি সব মিলিয়ে ২০ বছর থাকেন, তারপর মিসরে ফেরার অনুমতি চান। তাবারী মতটি উল্লেখ করেন, তবে গ্রহণ করেন না। তাঁর নিজের সারকথা হলো, মূসা দুই মেয়াদের মধ্যে বেশি সম্পূর্ণটিই আদায় করেছিলেন, অর্থাৎ ১০ বছর। অবশ্য কোনো কোনো আলেম থেকে আরও ১০ বছর যোগ করার কথাও বর্ণিত আছে।"
          },
          {
            "en": "Others weigh it more sharply. Ibn Kathir writes that he has not seen this view from anyone but Mujahid, though Ibn Jarir and Ibn Abi Hatim relate it from him. In al-Qurtubi's passage the twenty-year report is followed directly by Ibn 'Atiyya's remark: this is weak. Al-Muyassar states the main view plainly: ten years, the more complete of the two periods. As-Sa'di keeps the matter open with the word yahtamil, it is possible: Musa may have completed the required term or the extra years, the extra being what is to be expected of his faithfulness.",
            "bn": "অন্যরা মতটিকে আরও কড়া চোখে দেখেন। ইবন কাসীর লেখেন, মুজাহিদ ছাড়া আর কারও কাছ থেকে এ মত তিনি পাননি, যদিও ইবন জারীর ও ইবন আবী হাতিম তাঁর থেকে এটি বর্ণনা করেছেন। কুরতুবীর আলোচনায় বিশ বছরের বর্ণনার ঠিক পরেই ইবন আতিয়্যার মন্তব্য আসে: এটি দুর্বল। মুয়াসসার মূল মতটি সোজা ভাষায় বলে: ১০ বছর, দুই মেয়াদের মধ্যে বেশি সম্পূর্ণটি। সা'দী ইয়াহতামিল, অর্থাৎ সম্ভাবনা আছে, শব্দটি দিয়ে প্রশ্নটা খোলা রাখেন। মূসা বাধ্যতামূলক মেয়াদটিও পূর্ণ করে থাকতে পারেন, অতিরিক্তটিও। তবে মূসা আর তাঁর অঙ্গীকার রক্ষার স্বভাব থেকে অতিরিক্তটিই আশা করা যায়।"
          },
          {
            "en": "At-Tabari also lists three reports that carry the question past Ibn 'Abbas to the Prophet ﷺ: from Muhammad ibn Ka'b al-Qurazi, through 'Ikrima from Ibn 'Abbas, and from Mujahid. Al-Qurtubi relays one of them. Neither grades them, and none is confirmed here on a collection's own page, so this article only notes them and builds nothing on them. Firm ground is Ibn 'Abbas's answer in al-Bukhari, and the view most of these commentators take, that the fuller term was the one completed.",
            "bn": "তাবারী আরও তিনটি বর্ণনা উল্লেখ করেন, যেগুলো প্রশ্নটিকে ইবন আব্বাস ছাড়িয়ে নবী ﷺ পর্যন্ত নিয়ে যায়: মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে, ইকরিমার সূত্রে ইবন আব্বাস থেকে, আর মুজাহিদ থেকে। কুরতুবীও এর একটি উল্লেখ করেন। দুজনের কেউই এগুলোর মান নির্ধারণ করেননি, আর কোনো হাদীসগ্রন্থের নিজস্ব পাতায় এখানে এগুলো যাচাই করা যায়নি। তাই এ লেখা শুধু এগুলোর কথা জানিয়ে রাখে, এগুলোর উপর কিছুই দাঁড় করায় না। মজবুত ভিত্তি আছে বুখারীতে ইবন আব্বাসের জবাবের, আর এখানকার অধিকাংশ তাফসীরকারের এই মতের যে পূর্ণতর মেয়াদটিই পূর্ণ হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Setting Out for Egypt",
          "bn": "মিসরের পথে রওনা"
        },
        "p": [
          {
            "en": "Wa-sara bi-ahlihi: and he set out with his family. Where to? At-Tabari says he was heading with them for his home in Egypt, and al-Muyassar and as-Sa'di also name Egypt as the destination. As-Sa'di gives a reason in a sentence: Musa (AS) longed to reach his people, his mother, his kin and his homeland, and he knew that after so long a time what had happened through him, the death in 28:15, would have faded from memory. At least ten years had passed since he fled.",
            "bn": "ওয়া সারা বিআহলিহী: আর তিনি পরিবার নিয়ে যাত্রা করলেন। কোথায়? তাবারী বলেন, তিনি পরিবারকে নিয়ে মিসরে নিজের বাড়ির দিকে যাচ্ছিলেন। মুয়াসসার আর সা'দীও গন্তব্য হিসেবে মিসরের নাম নেন। কারণটা সা'দী এক বাক্যে বলে দেন। মূসা (আঃ)-এর মন টানছিল আপনজনের দিকে: মা, আত্মীয়স্বজন, জন্মভূমি। তিনি এটাও বুঝেছিলেন, এত দীর্ঘ সময় পেরিয়ে যাওয়ায় তাঁর হাতে যা ঘটেছিল, ২৮:১৫ আয়াতের সেই মৃত্যু, তা মানুষের মন থেকে মুছে গেছে। পালিয়ে আসার পর অন্তত দশটি বছর কেটে গিয়েছিল।"
          },
          {
            "en": "Ibn Kathir introduces his own account with qalu, they said, and in it adds details about why Musa (AS) travelled, what he took with him, the weather of that night and his attempts to strike a light. At-Tabari relays from Anas a story about the flock Musa received at the end of the term, and al-Baghawi adds a detail about his wife's condition on the journey. None of them is graded in the text fetched here. They are named as reports the commentators carry, and nothing in this article rests on them.",
            "bn": "ইবন কাসীর নিজের বর্ণনা শুরু করেন কালূ, অর্থাৎ 'তারা বলেছেন', কথাটি দিয়ে। সেখানে তিনি মূসা (আঃ)-এর যাত্রার কারণ, সঙ্গে কী নিয়েছিলেন, সে রাতের আবহাওয়া আর আগুন জ্বালানোর চেষ্টা নিয়ে কিছু খুঁটিনাটি যোগ করেন। তাবারী আনাস থেকে একটি গল্প আনেন, মেয়াদ শেষে মূসা যে পশুপাল পেয়েছিলেন তা নিয়ে। বাগাভী যাত্রাপথে তাঁর স্ত্রীর অবস্থা নিয়ে একটি খুঁটিনাটি যোগ করেন। এখানে যে লেখাগুলো পড়া হয়েছে, তার কোথাও এগুলোর মান নির্ধারণ করা হয়নি। এগুলোকে শুধু তাফসীরকারদের বয়ে আনা বর্ণনা বলে উল্লেখ করা হলো। এ লেখার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where a Husband May Travel",
          "bn": "স্বামী কোথায় নিয়ে যেতে পারেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the same two words, and he introduces it with qila, it has been said. On that view the phrase shows that a man may take his wife with him where he wishes, because of the charge of qiwama he carries and the degree he holds, unless he has bound himself to some condition in her favour. In that case, al-Qurtubi says, the believers are held to their conditions, and he closes with a sentence that al-Bukhari records from the Prophet ﷺ.",
            "bn": "একই দুটি শব্দ থেকে কুরতুবী একটি বিধান বের করেন, আর শুরু করেন কীলা, অর্থাৎ 'বলা হয়েছে', কথাটি দিয়ে। এ মত অনুযায়ী বাক্যাংশটি দেখায়, পুরুষ নিজের স্ত্রীকে যেখানে চান সঙ্গে নিয়ে যেতে পারেন। কারণ কাওয়ামার দায়িত্ব তাঁর কাঁধে, আর তাঁর একটি মর্যাদাগত স্তর আছে। তবে স্ত্রীর পক্ষে কোনো শর্ত মেনে নিয়ে থাকলে ভিন্ন কথা। কুরতুবী বলেন, তখন মুমিনরা নিজেদের শর্তে বাঁধা। আর তিনি শেষ করেন এমন একটি বাক্য দিয়ে, যা বুখারী নবী ﷺ থেকে বর্ণনা করেছেন।"
          },
          {
            "en": "Sahih al-Bukhari, number 2721, gives it in this English rendering: \"Narrated `Uqba bin Amir: Allah's Messenger (ﷺ) said, 'From among all the conditions which you have to fulfill, the conditions which make it legal for you to have sexual relations (i.e. the marriage contract) have the greatest right to be fulfilled.'\" It is a general saying about the terms of marriage, not attached to this verse. Al-Qurtubi brings it in to limit the husband's say, not to widen it.",
            "bn": "সহীহ বুখারীর ২৭২১ নম্বরে তা এসেছে। ইংরেজি পাঠের অনুবাদ: \"উকবা ইবন আমির বলেন, আল্লাহর রাসূল ﷺ বলেছেন, 'যত শর্ত তোমাদের পূরণ করতে হয়, তার মধ্যে যে শর্তের মাধ্যমে তোমাদের জন্য দাম্পত্য সম্পর্ক বৈধ হয়েছে (অর্থাৎ বিয়ের চুক্তি), সেটিই পূরণ করার সবচেয়ে বেশি হকদার।'\" এটি বিয়ের শর্ত নিয়ে একটি সাধারণ হাদীস, এই আয়াতের সঙ্গে যুক্ত নয়। কুরতুবী এটি এনেছেন স্বামীর এখতিয়ারকে সীমিত করতে, বাড়াতে নয়।"
          },
          {
            "en": "The verse itself narrates one household's journey and states no rule; the ruling is al-Qurtubi's inference, given as one view. It licenses no one to uproot a wife against the terms agreed with her, or to use qiwama as cover for harm. Al-Qurtubi's own statement carries its exception within it, and the hadith he ends with puts the terms of a marriage at the head of every promise that must be kept.",
            "bn": "আয়াতটি শুধু একটি পরিবারের যাত্রার বর্ণনা দেয়, কোনো বিধান ঘোষণা করে না। বিধানটি কুরতুবীর টানা একটি সিদ্ধান্ত, তাও একটি মত হিসেবে। স্ত্রীর সঙ্গে ঠিক করা শর্তের বিরুদ্ধে তাঁকে ভিটেছাড়া করার, কিংবা কাওয়ামাকে ক্ষতি করার আড়াল বানানোর কোনো অনুমতি এ আয়াত কাউকে দেয় না। কুরতুবীর নিজের কথার ভেতরেই ব্যতিক্রমটা বাঁধা আছে। আর যে হাদীস দিয়ে তিনি শেষ করেন, তা রক্ষা করার মতো সব অঙ্গীকারের শীর্ষে রাখে বিয়ের শর্তকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire Glimpsed by the Mount",
          "bn": "তূরের পাশে আগুনের দেখা"
        },
        "p": [
          {
            "en": "Anasa min janibi at-turi naran: he perceived a fire from the side of the Mount. At-Tabari explains anasa as he saw and he sensed, and supports it with a line of the poet al-'Ajjaj; Qatada, in his report, glosses Musa's words as I have sensed a fire. Al-Muyassar and as-Sa'di give it simply as he saw. The verb comes twice, once in the narration and once in Musa's own mouth: inni anastu naran, I have perceived a fire.",
            "bn": "আনাসা মিন জানিবিত তূরি নারা: তিনি তূর পাহাড়ের দিক থেকে একটি আগুন দেখতে পেলেন। তাবারী আনাসার অর্থ করেন দেখলেন ও অনুভব করলেন, আর কবি আজ্জাজের একটি পঙক্তি দিয়ে তা প্রমাণ করেন। কাতাদার বর্ণনায় মূসার কথার ব্যাখ্যা: আমি একটি আগুন টের পেয়েছি। মুয়াসসার ও সা'দী সোজাসুজি বলেন, দেখলেন। ক্রিয়াটি আয়াতে দুবার আসে। একবার বর্ণনায়, আরেকবার মূসার নিজের মুখে: ইন্নী আনাসতু নারা, আমি একটি আগুন দেখেছি।"
          },
          {
            "en": "Why go toward it at all? The commentators read the need from the verse's own last words. At-Tabari says it was winter, and that tastalun means warming yourselves against the cold. Al-Baghawi describes open country on a dark night of severe cold. As-Sa'di says the cold had struck them and they had lost their way. Ibn Kathir and al-Baghawi tie the khabar, the news, to that same problem: he hoped for word of the road, al-Baghawi says, because he had strayed from it.",
            "bn": "আগুনের দিকে যাওয়ার দরকারটা কী ছিল? তাফসীরকারেরা তা পড়েন আয়াতের শেষ শব্দগুলো থেকেই। তাবারী বলেন, তখন শীতকাল, আর তাসতালূন মানে ঠান্ডা থেকে বাঁচতে গা গরম করা। বাগাভী ছবি আঁকেন খোলা প্রান্তরের, ঘন অন্ধকার আর প্রচণ্ড শীতের এক রাতের। সা'দী বলেন, শীত তাঁদের কাবু করে ফেলেছিল, আর তাঁরা পথ হারিয়েছিলেন। ইবন কাসীর ও বাগাভী খবর শব্দটিকে এই সমস্যার সঙ্গেই জোড়েন। বাগাভীর ভাষায়, তিনি পথের খবর পাওয়ার আশা করছিলেন, কারণ পথ ভুল করে ফেলেছিলেন।"
          },
          {
            "en": "Imkuthu: stay here. At-Tabari glosses it as be patient and wait, and Ibn Kathir as wait until I go to it. Musa (AS) does not lead his family toward an unknown fire; he leaves them where they are and goes alone. His words to them are hedged twice, la'alli, perhaps I will bring you, and la'allakum, so that perhaps you may warm yourselves. The same scene is told at 20:10 and at 27:7, each time in its own wording; here he promises only what he hopes to find.",
            "bn": "ইমকুসূ: তোমরা এখানে থাকো। তাবারীর ব্যাখ্যা: একটু সবুর করো, অপেক্ষা করো। ইবন কাসীরের ব্যাখ্যা: আমি সেখানে যাওয়া পর্যন্ত অপেক্ষা করো। অচেনা আগুনের দিকে মূসা (আঃ) পরিবারকে টেনে নিয়ে যান না। তাঁদের যেখানে আছেন সেখানে রেখে একাই এগিয়ে যান। পরিবারকে বলা তাঁর কথায় দুবার সাবধানী 'হয়তো' আছে: লা'আল্লী, হয়তো আমি এনে দেব, আর লা'আল্লাকুম, যাতে হয়তো তোমরা আগুন পোহাতে পারো। একই দৃশ্য ২০:১০ ও ২৭:৭ আয়াতেও এসেছে, প্রতিবার নিজস্ব শব্দে। এখানে তিনি কথা দেন শুধু ততটুকুরই, যা পাওয়ার আশা রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Vowels for a Firebrand",
          "bn": "এক জ্বলন্ত কাঠের তিন উচ্চারণ"
        },
        "p": [
          {
            "en": "Aw jadhwatin mina an-nar: or a jadhwa from the fire. The word is read with three vowels. Al-Qurtubi gives jidhwa, with kasra, as the reading of the generality of reciters, judhwa, with damma, as that of Hamza and Yahya, and jadhwa, with fatha, as that of 'Asim, as-Sulami and Zirr ibn Hubaysh. Al-Baghawi assigns the same three to 'Asim, Hamza and the rest. At-Tabari calls all three well known in Arabic and prefers jidhwa, the most common, though he does not reject the others.",
            "bn": "আও জাযওয়াতিম মিনান নার: অথবা আগুনের একটি জাযওয়া। শব্দটি তিন রকম স্বরে পড়া হয়। কুরতুবী জানান, যের দিয়ে জিযওয়া সাধারণ কারীদের কিরাআত। পেশ দিয়ে জুযওয়া হামযা ও ইয়াহইয়ার, আর যবর দিয়ে জাযওয়া আসিম, সুলামী ও যির ইবন হুবাইশের। বাগাভীও একই তিনটি উচ্চারণ আসিম, হামযা ও বাকিদের নামে উল্লেখ করেন। তাবারী বলেন, তিনটিই আরবি ভাষায় সুপরিচিত। তিনি সবচেয়ে প্রচলিত জিযওয়াকে পছন্দ করেন, তবে বাকি দুটিকে প্রত্যাখ্যান করেন না।"
          },
          {
            "en": "What a jadhwa is, the authorities describe differently. In at-Tabari, Ibn 'Abbas calls it a shihab, a flame. Mujahid calls it the root of a tree; Qatada, a tree's root with fire at its end, or a palm frond alight, or a shu'la, a flame; Ibn Zayd, a stick of firewood with fire in it. Al-Qurtubi quotes al-Jawhari: a blazing ember. He also quotes Abu 'Ubayda, for whom it is a thick piece of wood like a stump, whether or not there was fire at its end.",
            "bn": "জাযওয়া আসলে কী, আলেমরা তা ভিন্ন ভিন্নভাবে বলেন। তাবারীর বর্ণনায় ইবন আব্বাস বলেন শিহাব, অর্থাৎ অগ্নিশিখা। মুজাহিদের মতে গাছের গোড়া। কাতাদার মতে এমন গাছের গোড়া যার মাথায় আগুন, কিংবা জ্বলন্ত খেজুরপাতা, কিংবা শু'লা, অর্থাৎ আগুনের শিখা। ইবন যায়দের মতে লাকড়ির এমন টুকরো, যাতে আগুন ধরে আছে। কুরতুবী জাওহারী থেকে উদ্ধৃত করেন: দাউদাউ জ্বলা অঙ্গার। আবূ উবাইদার কথাও তিনি আনেন। তাঁর মতে জাযওয়া হলো গুঁড়ির মতো মোটা কাঠের টুকরো, তার মাথায় আগুন থাকুক বা না থাকুক।"
          },
          {
            "en": "Al-Baghawi, through Qatada and Muqatil, calls it a stick of which part has burned, and Ibn Kathir simply a piece of the fire. The difference is real but small: whether the word names the flame itself or the wood that carries it, and whether a jadhwa must be alight. On its purpose there is no difference. Tastalun, at-Tabari says, is to warm yourselves from the cold, and al-Muyassar and al-Baghawi say the same. A family on a winter night needed heat, and Musa (AS) went to bring back whatever he could carry.",
            "bn": "বাগাভী কাতাদা ও মুকাতিলের সূত্রে বলেন, এমন কাঠ যার একাংশ পুড়ে গেছে। ইবন কাসীর সংক্ষেপে বলেন, আগুনের একটি টুকরো। মতভেদটা সত্যিকারের, তবে ছোট। শব্দটি কি শিখাকেই বোঝায়, নাকি শিখা বহন করা কাঠকে? আর জাযওয়া হতে হলে কি তাতে আগুন থাকতেই হবে? উদ্দেশ্য নিয়ে অবশ্য কোনো মতভেদ নেই। তাবারী বলেন, তাসতালূন মানে ঠান্ডা থেকে গা গরম করা। মুয়াসসার ও বাগাভীও একই কথা বলেন। শীতের রাতে একটি পরিবারের উষ্ণতা দরকার ছিল, আর মূসা (আঃ) গেলেন যা বয়ে আনা যায় তা আনতে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Waited at the Fire",
          "bn": "আগুনের কাছে যা অপেক্ষা করছিল"
        },
        "p": [
          {
            "en": "He went for news and a brand. In the next verse, 28:30, when he reached the fire he was called from the side of the valley, in the blessed spot, from the tree: O Musa, I am Allah, Lord of the worlds. The abridged English of Ibn Kathir reads 28:29 to 28:32 together under one heading, Musa's return to Egypt and how he was honoured with the mission and the miracles on the way. A man walking toward a fire for his family was walking toward his prophethood.",
            "bn": "তিনি গিয়েছিলেন খবর আর একখণ্ড জ্বলন্ত কাঠ আনতে। পরের আয়াত ২৮:৩০-এ দেখা যায়, আগুনের কাছে পৌঁছতেই উপত্যকার এক পাশ থেকে, বরকতময় স্থানে, গাছের দিক থেকে তাঁকে ডাকা হলো: হে মূসা, আমিই আল্লাহ, জগতসমূহের রব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৮:২৯ থেকে ২৮:৩২ পর্যন্ত আয়াতগুলো একসঙ্গে পড়ে, একটি শিরোনামে: মূসার মিসরে ফেরা, আর পথেই রিসালাত ও মুজিযা দিয়ে তাঁকে সম্মানিত করা। পরিবারের জন্য আগুনের দিকে হাঁটা মানুষটি আসলে হাঁটছিলেন নবুওয়াতের দিকে।"
          },
          {
            "en": "Read whole, the verse moves from a kept promise to a road home. Musa (AS) finished the term in full; he went out himself for those in his care; he promised them only what he could say with a perhaps. Ma'arif al-Qur'an draws a lesson for dealings: the Prophet ﷺ, it says, used to give more than was due, and urged generosity in employment, wages and trade. Pharaoh belongs to this story; the verse describes what it describes and licenses nothing against any living person or community.",
            "bn": "পুরো আয়াতটা পড়লে দেখা যায়, তা এগোয় রক্ষা করা অঙ্গীকার থেকে ঘরে ফেরার পথে। মূসা (আঃ) মেয়াদ পুরোপুরি পূর্ণ করলেন। দায়িত্বে থাকা মানুষদের জন্য নিজেই বেরিয়ে গেলেন। আর তাঁদের শুধু ততটুকু কথাই দিলেন, যা 'হয়তো' দিয়ে বলা যায়। মাআরিফুল কুরআন লেনদেনের জন্য শিক্ষাটা টানে। সেখানে বলা হয়েছে, নবী ﷺ প্রাপ্যের চেয়ে বেশি দিতেন, আর চাকরি, মজুরি ও ব্যবসায় উদার হতে বলেছেন। ফেরাউন এই কাহিনিরই অংশ। আয়াতটি যা বর্ণনা করে শুধু তা-ই বর্ণনা করে, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      }
    ]
  },
  "28:32": {
    "sections": [
      {
        "h": {
          "en": "The Hand in the Collar",
          "bn": "জামার বুকে হাত"
        },
        "p": [
          {
            "en": "The scene is a dark valley beside Mount Tur, where Musa (AS) has turned aside to a fire and heard his Lord speak to him. Now comes the first of two commands about his own body: usluk yadaka fi jaybika, insert your hand into your collar. At-Tabari glosses usluk as adkhil, put in, and reads the jayb as the opening of the shirt. Al-Muyassar makes it the slit of the garment that runs down toward the chest. The first proof will come not from a staff on the ground, but from Musa's own hand.",
            "bn": "দৃশ্যটা তূর পাহাড়ের পাশে এক অন্ধকার উপত্যকার। মূসা (আঃ) আগুনের দিকে সরে এসেছেন, আর শুনেছেন তাঁর রব তাঁর সঙ্গে কথা বলছেন। এবার নিজের শরীর নিয়ে দুটি নির্দেশের প্রথমটি আসে: উসলুক ইয়াদাকা ফী জাইবিকা, তোমার হাত জামার বুকের ফাঁকে ঢোকাও। তাবারী উসলুক শব্দের অর্থ করেন আদখিল, অর্থাৎ ভেতরে ঢোকানো, আর জাইব বলতে বোঝেন জামার খোলা অংশ। মুয়াসসারের কাছে এটা জামার সেই চেরা, যা বুকের দিকে নেমে আসে। প্রথম প্রমাণটা আসবে মাটিতে পড়ে থাকা লাঠি থেকে নয়, আসবে মূসার নিজের হাত থেকে।"
          },
          {
            "en": "Al-Qurtubi notices a small thing the wording carries. Because the collar sits toward the left, the hand slipped inside it is the right hand, a point he credits to al-Qushayri; and because the commentators picture the hand pressed against the chest, the jayb is understood to open at the breast. So the gesture is intimate and plain. A man reaches into his own shirt, against his heart, and what he draws back out is light. Nothing at all is consulted from outside him.",
            "bn": "কুরতুবী শব্দের ভেতরের ছোট একটা ইঙ্গিত ধরিয়ে দেন। জামার বুকের ফাঁক যেহেতু বাঁ দিকে থাকে, তাই ভেতরে ঢোকানো হাতটা ডান হাত; এ কথা তিনি কুশাইরীর বরাতে বলেন। আবার তাফসীরকারেরা হাতটাকে বুকের সঙ্গে চেপে রাখা অবস্থায় কল্পনা করেন, তাই ধরা হয় যে জাইব খোলে বুকের কাছে। ফলে ভঙ্গিটা একেবারে আপন আর সরল। একজন মানুষ নিজের জামার ভেতরে, বুকের কাছে হাত ঢোকায়, আর বের করে আনে আলো। বাইরে থেকে কিছুই আনা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Radiant, Not Diseased",
          "bn": "রোগ নয়, জ্যোতি"
        },
        "p": [
          {
            "en": "Takhruj baydaa min ghayri suu: it comes out white, without suu, without harm. Every commentator consulted here reads suu in the same sense, and it matters. At-Tabari says min ghayri suu means without baras, the whitening skin disease; Ibn Kathir repeats the identical gloss, with no trace of leukoderma left on it. The phrase exists precisely to kill the wrong picture. This whiteness is not a sickly pallor and not a mark of disease. It is radiance, and the Qur'an denies the illness so that no reader can mistake the sign for an affliction.",
            "bn": "তাখরুজ বাইদা মিন গাইরি সূ: হাত বেরিয়ে আসবে সাদা হয়ে, কোনো সূ ছাড়া, কোনো ক্ষতি ছাড়া। এখানে যাঁদের তাফসীর আনা হয়েছে, তাঁরা সবাই সূ শব্দকে একই অর্থে পড়েন, আর এটা গুরুত্বপূর্ণ। তাবারী বলেন, মিন গাইরি সূ মানে বারাস ছাড়া, অর্থাৎ যে রোগে চামড়া সাদা হয়ে যায় তা ছাড়া। ইবন কাসীরও হুবহু একই ব্যাখ্যা দেন: হাতে শ্বেতির কোনো চিহ্নই ছিল না। কথাটা আছেই ভুল ছবিটা গোড়াতেই মুছে দেওয়ার জন্য। এই সাদা রং রোগীর ফ্যাকাশে ভাব নয়, রোগের দাগও নয়। এটা জ্যোতি। কুরআন রোগের কথা আগেই নাকচ করে দেয়, যেন কোনো পাঠক নিদর্শনটাকে ব্যাধি বলে ভুল না করে।"
          },
          {
            "en": "What kind of light, then? Al-Hasan, quoted by at-Tabari, says the hand emerged as though it were a lamp, so that Musa (AS) grew certain he had met his Lord. Ibn Kathir likens it to a piece of the moon gleaming in a flash of lightning. Al-Baghawi says it shone with rays like the light of the sun; al-Muyassar, white as snow. The hand that terror had made him clutch to himself becomes a torch. Defect and sickness are ruled out, and sheer brilliance is all that remains.",
            "bn": "তাহলে কেমন আলো? তাবারী হাসানের কথা উদ্ধৃত করেন: হাত বেরিয়ে এল যেন একটা প্রদীপ, আর তাতেই মূসা (আঃ) নিশ্চিত হলেন যে তিনি তাঁর রবের সাক্ষাৎ পেয়েছেন। ইবন কাসীর এর তুলনা করেন বিদ্যুতের ঝলকে চমকে ওঠা চাঁদের এক টুকরোর সঙ্গে। বাগভী বলেন, হাতটা সূর্যের আলোর মতো রশ্মি ছড়াচ্ছিল; মুয়াসসারের ভাষায়, বরফের মতো সাদা। ভয়ে যে হাত তিনি নিজের গায়ে চেপে ধরেছিলেন, সেটাই হয়ে ওঠে মশাল। খুঁত আর রোগের কথা বাদ, রইল শুধু ঝলমলে দ্যুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Terror of the Serpent",
          "bn": "সাপ দেখে ভয়"
        },
        "p": [
          {
            "en": "To feel the second command, go back to the verse before. In 28:31 Musa (AS) threw down his staff, saw it writhing like a snake, and turned to flee without looking back; then he was told, approach, do not fear, you are among the secure. The rahb in our verse is that very fright, not some abstract unease. At-Tabari explains mina r-rahb as from the fear and alarm that reached you from witnessing the horror of the serpent. The man God is equipping is, at this exact moment, shaking.",
            "bn": "দ্বিতীয় নির্দেশটা অনুভব করতে হলে আগের আয়াতে ফিরে যেতে হবে। ২৮:৩১ আয়াতে মূসা (আঃ) লাঠি ছুড়ে ফেলেন, দেখেন সেটা সাপের মতো কিলবিল করছে, আর পেছন ফিরে না তাকিয়েই দৌড় দেন। তখন তাঁকে বলা হয়, সামনে এসো, ভয় পেয়ো না, তুমি নিরাপদদের একজন। আমাদের আয়াতের রাহব ঠিক সেই ভয়টাই, কোনো অস্পষ্ট অস্বস্তি নয়। তাবারী মিনার রাহব-এর ব্যাখ্যায় বলেন, সাপের ভয়ংকর রূপ দেখে তোমার ভেতরে যে ভয় আর আতঙ্ক ঢুকেছে, তা থেকে। আল্লাহ যাঁকে প্রস্তুত করছেন, ঠিক এই মুহূর্তে তিনি কাঁপছেন।"
          },
          {
            "en": "The early authorities gather around the same meaning. Mujahid glosses the word as al-faraq, dread; Qatada as ar-ruab, terror; Ibn Zayd as whatever alarm at the serpent had entered him. At-Tabari also notes that the reciters differ over the vowels, rahab or ruhb, and says both are well-known dialects carrying one meaning, so either recitation is correct. The disagreement is only in the sound, never in the sense. Whatever the vowel, the thing being named is plain fear in a prophet's chest, and the Qur'an does not hide it.",
            "bn": "প্রথম যুগের আলেমরা প্রায় একই অর্থ বলেছেন। মুজাহিদ শব্দটির অর্থ করেন আল-ফারাক, মানে ত্রাস; কাতাদা বলেন আর-রুব, মানে আতঙ্ক; ইবন যায়দ বলেন, সাপ দেখে যে ভয় তাঁর ভেতরে ঢুকেছিল, সেটাই। তাবারী আরও জানান, শব্দটির স্বরধ্বনি নিয়ে কারীদের মধ্যে ভিন্নতা আছে, রাহাব না রুহব। তাঁর মতে দুটোই আরবদের সুপরিচিত উচ্চারণ, অর্থ একটাই, তাই যেভাবেই পড়া হোক, শুদ্ধ। মতভেদ শুধু উচ্চারণে, অর্থে কখনোই নয়। উচ্চারণ যা-ই হোক, যে জিনিসের নাম নেওয়া হচ্ছে তা এক নবীর বুকের নিখাদ ভয়, আর কুরআন তা লুকায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gesture Against Panic",
          "bn": "আতঙ্ক সামলানোর ভঙ্গি"
        },
        "p": [
          {
            "en": "Now the command itself: wadmum ilayka janahaka, draw your janah in to yourself. The word janah is literally a wing, so what is a man's wing? At-Tabari answers through Ibn Abbas: it is your hand. Mujahid is more precise, mapping the limb: the forearm and the upper arm are the janah, while the palm is the hand. As-Sadi reads it as draw in your janah, meaning your upper arm, against your side. The picture is of a bird folding a wing back snugly against its body.",
            "bn": "এবার মূল নির্দেশ: ওয়াদমুম ইলাইকা জানাহাকা, তোমার জানাহ নিজের দিকে গুটিয়ে নাও। জানাহ শব্দের আক্ষরিক অর্থ ডানা। তাহলে মানুষের ডানা কোনটা? তাবারী ইবন আব্বাসের সূত্রে জবাব দেন: তোমার হাত। মুজাহিদ আরও খুঁটিয়ে অঙ্গটা চিনিয়ে দেন: কনুইয়ের নিচের অংশ আর কনুইয়ের উপরের বাহু মিলে জানাহ, আর তালুটা হলো হাত। সা'দীর পাঠে: তোমার জানাহ, মানে বাহু, পাঁজরের সঙ্গে চেপে ধরো। ছবিটা এমন, যেন একটা পাখি ডানা গুটিয়ে শরীরের সঙ্গে আঁটসাঁট করে রাখছে।"
          },
          {
            "en": "What the gesture is for divides the commentators, and the split is worth keeping. One reading, from Mujahid and others and carried by al-Qurtubi and al-Baghawi, is that God told him to press his hand to his chest so the terror of the serpent would leave him. Al-Qurtubi also records a second: that damm al-janah is stillness itself, calm your alarm and lower your side, as in 17:24 and 26:215, where lowering the wing means gentleness. Al-Farra reads janah as the staff, so draw your staff in.",
            "bn": "ভঙ্গিটা কিসের জন্য, এ নিয়ে তাফসীরকারদের মত ভিন্ন, আর এই ভিন্নতা রেখে দেওয়াই ভালো। এক মত মুজাহিদ ও অন্যদের, কুরতুবী আর বাগভীও তা এনেছেন: আল্লাহ তাঁকে হাত বুকে চেপে ধরতে বলেছেন, যাতে সাপ দেখার আতঙ্ক কেটে যায়। কুরতুবী আরেকটি মতও উল্লেখ করেন: দাম্মুল জানাহ মানে স্থির হওয়া, অর্থাৎ ভয় শান্ত করো, পাঁজর নামিয়ে নাও। যেমন ১৭:২৪ ও ২৬:২১৫ আয়াতে ডানা নামানো মানে কোমলতা। আর ফার্রা জানাহ বলতে বোঝেন লাঠি, অর্থাৎ তোমার লাঠি নিজের কাছে টেনে নাও।"
          },
          {
            "en": "A third voice, al-Qushayri, hears in the same words a call to get ready: draw your wing in means gird yourself and shoulder the burden of the message. These are not rival errors waiting to be settled; they are layers the single phrase holds at once. Press the fear down, grow calm, and brace for what is coming, all inside one motion of the arm. The Qur'an gives Musa (AS) a bodily act that is comfort, composure, and commissioning folded together into a thing the hand can do.",
            "bn": "তৃতীয় মতটি কুশাইরীর। তিনি একই কথায় শোনেন তৈরি হওয়ার ডাক: ডানা গুটিয়ে নাও মানে কোমর বাঁধো, রিসালাতের ভার কাঁধে তুলে নাও। এগুলো পরস্পরবিরোধী ভুল নয় যে মীমাংসা করতে হবে; একই বাক্য একসঙ্গে এই সব স্তর ধারণ করে। ভয় দমিয়ে রাখো, শান্ত হও, যা আসছে তার জন্য তৈরি হও, সবই বাহুর একটিমাত্র নড়াচড়ায়। কুরআন মূসা (আঃ)-কে শরীর দিয়ে করার মতো একটা কাজ দেয়, যার ভেতরে সান্ত্বনা, স্থিরতা আর দায়িত্ব বুঝিয়ে দেওয়া, তিনটিই একসঙ্গে গুটিয়ে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Steadied by His Lord",
          "bn": "রবের দেওয়া আশ্বাস"
        },
        "p": [
          {
            "en": "Read together, the verse is tender. God has a frightened servant, and rather than rebuke the fear, He hands him a way through it. Ibn Kathir says the plain sense is general: whenever Musa (AS) felt afraid of anything, he was to draw his arm in, and the fear would go; and perhaps anyone who follows his example and lays a hand over his heart will find his fear lift or lighten, if God wills. The prophet's private gesture quietly becomes a practice for anyone afraid.",
            "bn": "পুরো আয়াতটা একসঙ্গে পড়লে বোঝা যায়, এতে কত মমতা। আল্লাহর এক বান্দা ভয় পেয়েছেন, আর আল্লাহ সেই ভয়ের জন্য তাঁকে ধমক দেন না, বরং ভয় পেরিয়ে যাওয়ার একটা পথ হাতে তুলে দেন। ইবন কাসীর বলেন, আয়াতের সোজা অর্থ ব্যাপক: মূসা (আঃ) যখনই কোনো কিছুতে ভয় পেতেন, বাহু গায়ের সঙ্গে চেপে ধরলেই ভয় চলে যেত। আর যে কেউ তাঁর অনুসরণে বুকের উপর হাত রাখে, আল্লাহ চাইলে হয়তো তারও ভয় কেটে যাবে বা হালকা হবে। এভাবে নবীর একান্ত নিজের ভঙ্গিটা নিঃশব্দে হয়ে ওঠে যেকোনো ভীত মানুষের আমল।"
          },
          {
            "en": "Al-Qurtubi preserves a saying of Ibn Abbas: after Musa (AS), nobody is gripped by terror, then puts a hand to the chest, without the terror leaving him. He also tells of Umar ibn Abd al-Aziz, before whom a scribe, mortified by an accident of the body, flung down his pen in shame. Umar told him gently: take your pen, draw your wing in, and let your fright settle; I have heard the like from nobody more than from my own self. The verse had become a kindness passed between people.",
            "bn": "কুরতুবী ইবন আব্বাসের একটি কথা সংরক্ষণ করেছেন: মূসা (আঃ)-এর পর এমন কেউ নেই, যে আতঙ্কে পড়ে বুকে হাত রাখে আর তার আতঙ্ক কাটে না। তিনি উমর ইবন আব্দুল আযীযের একটি ঘটনাও বলেন। তাঁর সামনে এক কাতিব শরীরের এক অঘটনে লজ্জায় কুঁকড়ে গিয়ে কলম ছুড়ে ফেলেছিলেন। উমর নরম সুরে তাঁকে বললেন: কলমটা তুলে নাও, ডানা গুটিয়ে নাও, ভয়টা থিতিয়ে আসুক; এমন জিনিস আমি নিজের কাছ থেকে যত শুনেছি, আর কারও কাছ থেকে তত শুনিনি। আয়াতটা ততদিনে মানুষে মানুষে দয়ার এক আদান-প্রদান হয়ে উঠেছিল।"
          },
          {
            "en": "No sound Prophetic report is narrated specifically on this verse in the commentaries consulted; the material above is the speech of the early teachers, not a marfu hadith. But the principle it names, that God commands fear and casts it where He wills, the Sunnah states plainly elsewhere. In Sahih al-Bukhari, Jabir ibn Abdullah reports that the Prophet ﷺ said he was given five things not granted to anyone before him, the first being: I was aided by terror cast into my enemies. Ibn Kathir even relates that the dread once filling Musa's heart was emptied into Pharaoh's.",
            "bn": "এখানে আনা তাফসীরগুলোতে বিশেষভাবে এই আয়াত নিয়ে নবী ﷺ থেকে কোনো সহিহ বর্ণনা নেই; উপরের কথাগুলো প্রথম যুগের আলেমদের, কোনো মারফু হাদিস নয়। তবে এর পেছনের নীতিটি, অর্থাৎ ভয় আল্লাহরই হুকুমে চলে আর তিনি যেখানে চান সেখানে তা ঢেলে দেন, সুন্নাহ অন্য জায়গায় স্পষ্ট বলে দিয়েছে। সহিহ বুখারীতে জাবির ইবন আব্দুল্লাহ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন, তাঁকে এমন পাঁচটি জিনিস দেওয়া হয়েছে যা তাঁর আগে আর কাউকে দেওয়া হয়নি। প্রথমটি: শত্রুদের মনে ভীতি ঢেলে দিয়ে আমাকে সাহায্য করা হয়েছে। ইবন কাসীর এমনও বলেন, এক সময় যে আতঙ্ক মূসা (আঃ)-এর বুক ভরে রেখেছিল, তা ঢেলে দেওয়া হয়েছিল ফেরাউনের বুকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was It a Sleeve?",
          "bn": "এটা কি আস্তিন?"
        },
        "p": [
          {
            "en": "One further reading deserves airing, because of how firmly it was answered. Some linguists, al-Qurtubi and al-Baghawi report, held that rahb means the sleeve in the dialect of Himyar, so the command would run: draw in your hand and take it out of your sleeve. Al-Asmai claims he heard a Bedouin use rahb for a sleeve. On this reading the instruction is merely practical, since Musa (AS) had grasped the staff with his hand still inside his garment, and now simply frees it.",
            "bn": "আরও একটি পাঠের কথা বলা দরকার, কারণ এর জবাব এসেছিল খুব জোরালোভাবে। কুরতুবী আর বাগভী জানান, কিছু ভাষাবিদের মতে হিমইয়ার গোত্রের ভাষায় রাহব মানে আস্তিন। তাহলে নির্দেশটা দাঁড়ায়: তোমার হাত গুটিয়ে আস্তিন থেকে বের করে আনো। আসমাঈর দাবি, তিনি এক বেদুইনকে আস্তিন অর্থে রাহব বলতে শুনেছেন। এই পাঠে নির্দেশটা নিছক কাজের কথা: মূসা (আঃ) হাত জামার ভেতরে রেখেই লাঠিটা ধরেছিলেন, এখন শুধু হাতটা বের করে নিচ্ছেন।"
          },
          {
            "en": "Az-Zamakhshari, cited by al-Qurtubi, rejects this flatly as one of the oddities of commentary. He doubts the word is even sound in the language, asks who among the trusted and reliable Arab authorities ever transmitted it, and questions how it would fit the verse at all; he adds that on the night he was called, Musa (AS) wore only a rough woolen cloak with no sleeves to speak of. Keeping the dispute in plain view is itself the point: the commentators argue in the open, and the reader watches a weak reading tested and set aside.",
            "bn": "কুরতুবী যামাখশারীর মত উদ্ধৃত করেন, আর যামাখশারী এটাকে তাফসীরের এক উদ্ভট কথা বলে সরাসরি নাকচ করে দেন। তাঁর সন্দেহ, শব্দটা আরবি ভাষায় আদৌ শুদ্ধ কি না। তিনি প্রশ্ন তোলেন, নির্ভরযোগ্য আরব ভাষাবিদদের মধ্যে কে কবে এটা বর্ণনা করেছেন, আর আয়াতের সঙ্গে এটা খাপই বা খায় কীভাবে। তিনি আরও বলেন, যে রাতে মূসা (আঃ)-কে ডাকা হয়েছিল, তাঁর গায়ে ছিল শুধু মোটা পশমের একটা চাদর, বলার মতো আস্তিনই তাতে ছিল না। বিতর্কটা খোলা রেখে দেওয়ার মধ্যেই আসল শিক্ষা: তাফসীরকারেরা প্রকাশ্যে তর্ক করেন, আর পাঠক চোখের সামনে দেখেন, একটা দুর্বল পাঠ যাচাই হয়ে বাদ পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Proofs, One Court",
          "bn": "দুই প্রমাণ, এক দরবার"
        },
        "p": [
          {
            "en": "Fa-dhanika burhanan min rabbik: these are two proofs from your Lord. At-Tabari names them, the staff that turned into a serpent and the hand drawn out white, and says burhan means a sign and an argument, its root being bayan, clear demonstration. Ibn Kathir calls them two decisive, lucid proofs of the power of Him who does as He wills, and of the truth of the prophethood of the man at whose hands they appear. As-Sadi too names them two cutting arguments brought from God.",
            "bn": "ফাযানিকা বুরহানান মিন রাব্বিক: এ দুটি তোমার রবের পক্ষ থেকে দুই প্রমাণ। তাবারী দুটির নাম বলেন: সাপ হয়ে যাওয়া লাঠি আর সাদা হয়ে বেরিয়ে আসা হাত। তিনি বলেন, বুরহান মানে নিদর্শন ও দলিল, আর এর মূলে আছে বায়ান, অর্থাৎ স্পষ্ট করে দেখিয়ে দেওয়া। ইবন কাসীরের ভাষায়, এ দুটি অকাট্য, উজ্জ্বল প্রমাণ: একদিকে সেই সত্তার কুদরতের, যিনি যা চান তা-ই করেন; অন্যদিকে যাঁর হাতে এগুলো প্রকাশ পেল, তাঁর নবুয়তের সত্যতার। সা'দীও এ দুটিকে বলেন আল্লাহর পক্ষ থেকে আসা দুটি মোক্ষম দলিল।"
          },
          {
            "en": "They are aimed at a named address: ila firawna wa-malaih, to Pharaoh and his chiefs. At-Tabari reads the malaa as the nobles of his people; Ibn Kathir as his leaders, grandees, and followers. As-Sadi draws out the lesson of the pairing: a bare warning and a messenger's word would not move such men; it had to be dazzling signs, and then, he adds pointedly, only if they would benefit at all. The proofs are a mercy, and they are also an argument that will stand against the court on the day it is weighed.",
            "bn": "প্রমাণ দুটির ঠিকানাও নির্দিষ্ট: ইলা ফিরআউনা ওয়া মালাইহ, ফেরাউন ও তার পারিষদের কাছে। তাবারী মালা বলতে বোঝেন তার জাতির গণ্যমান্য লোকদের; ইবন কাসীর বোঝেন তার নেতা, আমির-ওমরাহ আর অনুসারীদের। সা'দী এই জোড়া প্রমাণ থেকে শিক্ষাটা বের করে আনেন: শুধু সতর্কবাণী আর রাসূলের মুখের কথায় এমন লোকেরা টলবে না, দরকার ছিল চোখধাঁধানো নিদর্শন। তারপর তিনি খোঁচা দিয়ে যোগ করেন: তাও যদি আদৌ তাদের কোনো কাজে আসে। প্রমাণ দুটি একদিকে রহমত, অন্যদিকে এমন দলিল, যা হিসাবের দিনে ওই দরবারের বিরুদ্ধেই দাঁড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Court Called Corrupt",
          "bn": "এক নাফরমান দরবার"
        },
        "p": [
          {
            "en": "The verse ends on a verdict: innahum kanu qawman fasiqin, they were a people defiantly disobedient. At-Tabari glosses fasiqin here as disbelievers; Ibn Kathir as those who had stepped outside the obedience of God and set themselves against His religion. The word falls on Pharaoh and the establishment around him, named for exactly what they did with the clear signs brought before them. It is a description of a particular court that saw two proofs and chose defiance, and not a label to be hung on anyone else.",
            "bn": "আয়াতটা শেষ হয় একটা রায় দিয়ে: ইন্নাহুম কানূ কাওমান ফাসিকীন, তারা ছিল নাফরমান সম্প্রদায়। তাবারী এখানে ফাসিকীন-এর অর্থ করেন কাফের; ইবন কাসীরের মতে তারা আল্লাহর আনুগত্যের গণ্ডি থেকে বেরিয়ে গিয়েছিল আর তাঁর দ্বীনের বিরুদ্ধে দাঁড়িয়েছিল। শব্দটা পড়ে ফেরাউন আর তার চারপাশের শাসকগোষ্ঠীর উপর, ঠিক তাদের কাজের জন্য: সামনে আনা স্পষ্ট নিদর্শনগুলোর সঙ্গে তারা যা করেছিল। এটা এক নির্দিষ্ট দরবারের বর্ণনা, যারা দুটি প্রমাণ দেখেও অবাধ্যতাকেই বেছে নিয়েছিল। অন্য কারও গায়ে সেঁটে দেওয়ার তকমা এটা নয়।"
          },
          {
            "en": "This needs saying plainly. The verse records what that regime was, and licenses nothing against any living person or community today. Its weight for the reader is turned the other way entirely: Musa (AS) was handed light and a reasoned proof while his heart still pounded, and then sent to carry them to power. The lesson here is not contempt for a people long gone. It is that God steadies the fearful, equips them with the truth, and sends them forward before the fear has fully drained away.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটা শুধু জানায় সেই শাসনব্যবস্থা কেমন ছিল; আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটা কোনো কিছুরই অনুমতি দেয় না। পাঠকের জন্য এর শিক্ষা একেবারে উল্টো দিকে: মূসা (আঃ)-এর বুক তখনো ধড়ফড় করছে, এমন অবস্থাতেই তাঁর হাতে তুলে দেওয়া হলো আলো আর যুক্তিপূর্ণ প্রমাণ, তারপর তাঁকে পাঠানো হলো ক্ষমতাধরদের কাছে তা পৌঁছে দিতে। এখানকার শিক্ষা বহু আগে বিদায় নেওয়া কোনো জাতির প্রতি ঘৃণা নয়। শিক্ষা হলো, আল্লাহ ভীত বান্দাকে স্থির করেন, সত্য দিয়ে তাকে প্রস্তুত করেন, আর ভয় পুরোপুরি কেটে যাওয়ার আগেই তাকে সামনে এগিয়ে দেন।"
          }
        ]
      }
    ]
  },
  "28:34": {
    "sections": [
      {
        "h": {
          "en": "A Brother Named at the Valley",
          "bn": "উপত্যকায় ভাইয়ের নাম"
        },
        "p": [
          {
            "en": "Wa akhi Harunu huwa afsahu minni lisanan: and my brother Harun, he is more eloquent than me in tongue. The words come at the sacred valley, after the staff and the hand of 28:31 and 28:32 and the command to take both proofs to Pharaoh and his chiefs. In the verse before, Musa (AS) named one fear: he had killed a man among them and feared they would kill him. Here he names a second fear, and before it, a request. The verse is fourteen Arabic words, and it holds a description, a petition and a reason.",
            "bn": "ওয়া আখী হারূনু হুয়া আফসাহু মিন্নী লিসানা: আর আমার ভাই হারূন, কথায় সে আমার চেয়ে বেশি প্রাঞ্জল। কথাটা আসে পবিত্র উপত্যকায়। ২৮:৩১ ও ২৮:৩২ আয়াতে লাঠি আর হাতের নিদর্শন দেখানো হয়েছে, আদেশ হয়েছে দুটো প্রমাণ নিয়ে ফিরআউন ও তার সভাসদদের কাছে যেতে। আগের আয়াতে মূসা (আঃ) এক ভয়ের কথা বলেছেন: তিনি ওদের একজনকে হত্যা করেছেন, তাই ভয় পান ওরা তাঁকে মেরে ফেলবে। এখানে তিনি বলেন দ্বিতীয় ভয়ের কথা, আর তার আগে রাখেন একটি আবেদন। আরবিতে আয়াতটি চৌদ্দ শব্দের। তার ভেতরে আছে একটি পরিচয়, একটি প্রার্থনা আর একটি কারণ।"
          },
          {
            "en": "The Muyassar reads the two verses as a single speech and paraphrases plainly: my brother Harun is more fluent than me in speaking, so send him with me as a help who confirms me and makes clear to them, on my behalf, what I address to them; I fear they will call me a liar when I tell them I was sent to them. The answer comes in 28:35, where Allah promises to strengthen his arm through his brother. This article stays with the asking itself.",
            "bn": "মুয়াসসার দুটি আয়াতকে এক টানা কথা হিসেবে পড়ে আর সহজ ভাষায় অর্থ বলে দেয়: আমার ভাই হারূন কথা বলায় আমার চেয়ে প্রাঞ্জল। তাই তাঁকে আমার সাথে সাহায্যকারী করে পাঠান, যিনি আমাকে সত্য বলে সমর্থন করবেন। আমি ওদের যা বলব, তিনি আমার হয়ে তা ওদের কাছে পরিষ্কার করে দেবেন। আমি যখন বলব যে আমাকে ওদের কাছে পাঠানো হয়েছে, তখন ওরা আমাকে মিথ্যাবাদী বলবে, এ ভয় আমার আছে। জবাব আসে ২৮:৩৫ আয়াতে, যেখানে আল্লাহ ভাইকে দিয়ে তাঁর বাহু শক্ত করার কথা দেন। এ লেখা থাকবে চাওয়াটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Clearer in Saying What He Means",
          "bn": "মনের কথা খুলে বলায় পারদর্শী"
        },
        "p": [
          {
            "en": "Afsah is a comparative from fasaha, clarity and fluency of speech, and lisanan narrows it to the tongue. At-Tabari glosses the phrase as ahsanu bayanan 'amma yuridu an yubayyinahu: better at making plain what he wants to make plain. The Muyassar puts it as more eloquent in nutq, in the act of speaking. Neither turns the sentence into a judgement on Musa (AS). The comparison is his own, and it measures one skill against one task: making a message understood by a hostile court.",
            "bn": "আফসাহ শব্দটি তুলনাবাচক, এসেছে ফাসাহা থেকে, যার মানে কথার স্পষ্টতা ও সাবলীলতা। লিসানা শব্দটা সেই গুণকে জিহ্বা বা মুখের কথায় বেঁধে দেয়। তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: আহসানু বায়ানান আম্মা ইউরীদু আন ইউবায়্যিনাহু, অর্থাৎ যা বোঝাতে চান তা বোঝানোয় তিনি বেশি দক্ষ। মুয়াসসার বলে, কথা বলায় তিনি বেশি প্রাঞ্জল। কেউই একে মূসা (আঃ)-এর উপর রায় বানান না। তুলনাটা তাঁর নিজের মুখের। আর সেটা একটিমাত্র কাজের সামনে একটিমাত্র দক্ষতার মাপ: বৈরী দরবারে বার্তাটা বোধগম্য করে তোলা।"
          },
          {
            "en": "What stands out is the honesty of it. A man about to be sent to the most powerful ruler he knew does not inflate himself, and he does not shrink from the errand either. He states plainly what his brother does well, in his brother's favour, and asks that the gift be put to work. There is no rivalry in the words. Musa (AS) speaks of Harun's tongue the way one speaks of a tool the job needs, and he asks the One who sent him to supply it.",
            "bn": "চোখে পড়ে এর সততা। দুনিয়ার সবচেয়ে ক্ষমতাধর শাসকের কাছে যাঁকে পাঠানো হচ্ছে, তিনি নিজেকে বড় করে দেখান না, আবার দায়িত্ব থেকে পিছিয়েও যান না। ভাই কোন কাজটা ভালো পারেন, ভাইয়ের পক্ষেই তা সোজাসুজি বলে দেন। তারপর চান, সেই গুণ কাজে লাগানো হোক। কথাগুলোয় কোনো রেষারেষি নেই। হারূন (আঃ)-এর বাকশক্তির কথা মূসা (আঃ) এমনভাবে বলেন, যেন কাজের জন্য দরকারি একটি হাতিয়ারের কথা বলছেন। আর যিনি তাঁকে পাঠাচ্ছেন, তাঁর কাছেই সেটা চেয়ে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ember in the Reports",
          "bn": "বর্ণনায় এক টুকরো অঙ্গার"
        },
        "p": [
          {
            "en": "The verse gives no reason why Harun was the clearer speaker. Two of the fetched commentators supply one from a report. Ibn Kathir writes that there was a lathgha, a lisp, in the tongue of Musa (AS), because of the ember he took when he was given a choice between it and a date or a pearl; he took the ember and put it on his tongue, and a difficulty of expression came of it. Al-Baghawi says only that he spoke so because of the 'uqda, the knot, in his tongue from the ember placed in his mouth.",
            "bn": "হারূন (আঃ) কেন বেশি স্পষ্টভাষী ছিলেন, আয়াত তার কোনো কারণ বলে না। যে তাফসীরগুলো দেখা হয়েছে, তার দুটিতে একটি বর্ণনা থেকে কারণ আনা হয়েছে। ইবন কাসীর লেখেন, মূসা (আঃ)-এর জিহ্বায় লাসগা ছিল, অর্থাৎ উচ্চারণে জড়তা। কারণ, তাঁকে একটি অঙ্গার আর একটি খেজুর বা মুক্তার মধ্যে বেছে নিতে দেওয়া হয়েছিল। তিনি অঙ্গারটি তুলে জিহ্বায় রাখেন, তাতে কথা প্রকাশে কাঠিন্য দেখা দেয়। বাগাভী শুধু এটুকু বলেন: মুখে অঙ্গার রাখার কারণে তাঁর জিহ্বায় যে উকদা বা গিঁট ছিল, সেজন্যই তিনি এ কথা বলেছিলেন।"
          },
          {
            "en": "Neither gives a chain for it in this place, and neither grades it. It is a story the commentators carry, not something the Qur'an states, and it is reported here only as their report. Ibn Kathir ties it to the prayer in 20:27 to 20:32, where Musa (AS) asks that a knot be untied from his tongue so that people understand his speech, and that his brother Harun be made a helper from his family. The abridged English of Ibn Kathir words the scene differently from his Arabic, which sets the ember itself among the choices; this article follows the Arabic.",
            "bn": "এখানে কেউই এর সনদ দেননি, মানও যাচাই করেননি। এটি তাফসীরকারদের বয়ে আনা একটি কাহিনি, কুরআনের নিজের কথা নয়। এ লেখায় তা কেবল তাঁদের বর্ণনা হিসেবেই আনা হলো। ইবন কাসীর এর সাথে জুড়ে দেন ২০:২৭ থেকে ২০:৩২ আয়াতের দোয়া। সেখানে মূসা (আঃ) চান তাঁর জিহ্বার গিঁট খুলে দেওয়া হোক, যাতে লোকে তাঁর কথা বোঝে, আর তাঁর পরিবার থেকে ভাই হারূনকে সাহায্যকারী বানানো হোক। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দৃশ্যটা তাঁর আরবি মূল থেকে একটু ভিন্নভাবে বলে। আরবিতে অঙ্গারটাই বাছাইয়ের একটি বিকল্প, আর এ লেখা আরবিকেই অনুসরণ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rid', the Helper at One's Back",
          "bn": "রিদ্‌: পেছনে দাঁড়ানো সহায়"
        },
        "p": [
          {
            "en": "Fa-arsilhu ma'iya rid'an: so send him with me as a rid'. At-Tabari glosses it with one word, 'awnan, a help, and gives the same gloss from Mujahid by two routes and from Qatada. He then explains the word from the language: in the speech of the Arabs the rid' is the helper, and one says ard'atu fulanan 'ala amrihi, meaning I sufficed him and helped him in his affair. As-Sa'di gives a pair, mu'awinan wa musa'idan, one who assists and supports.",
            "bn": "ফা আরসিলহু মাইয়া রিদ্‌আ: তাই তাঁকে আমার সাথে রিদ্‌ হিসেবে পাঠান। তাবারী এক শব্দে অর্থ বলেন: আওনান, সাহায্যকারী। একই অর্থ তিনি মুজাহিদ থেকে দুই সূত্রে আর কাতাদা থেকে বর্ণনা করেন। তারপর ভাষা থেকে শব্দটা বুঝিয়ে দেন। আরবদের কথায় রিদ্‌ মানে সহায়। বলা হয়, আরদা'তু ফুলানান আলা আমরিহী, অর্থাৎ অমুকের কাজে আমি তার পাশে দাঁড়িয়েছি, তার ভার লাঘব করেছি। সা'দী দুটি শব্দ পাশাপাশি রাখেন: মুআবিন ও মুসাইদ, যে সহযোগিতা করে আর পাশে থেকে সাহায্য করে।"
          },
          {
            "en": "Ibn Kathir widens the gloss into three roles: a wazir, a helper, and someone who strengthens my cause. He reads the request through the prayer of Ta Ha and explains it there as asking for company in a great station, the burdens of prophethood and of a mission to an arrogant, tyrannical king. That description is of Pharaoh in the story the Qur'an tells. It names a ruler in the text and licenses nothing against any living person, people or state.",
            "bn": "ইবন কাসীর অর্থটাকে তিনটি ভূমিকায় ছড়িয়ে দেন: উযীর, সাহায্যকারী, আর যিনি আমার কাজকে শক্তি দেন। সূরা তাহার দোয়ার আলোয় তিনি আবেদনটা পড়েন। সেখানে বলেন, এ ছিল এক বিরাট দায়িত্বে সঙ্গী চাওয়া: নবুওয়াতের বোঝা, আর এক অহংকারী, অত্যাচারী, একগুঁয়ে রাজার কাছে রিসালাত পৌঁছানোর ভার। এ বর্ণনা কুরআনে বলা কাহিনির ফিরআউনের। পাঠ্যের ভেতরের এক শাসকের কথা এটি। এতে আজকের কোনো জীবিত মানুষ, জাতি বা রাষ্ট্রের বিরুদ্ধে কিছুরই অনুমতি মেলে না।"
          },
          {
            "en": "Al-Baghawi records a difference in how the word itself is read. Nafi' reads ridan, with the dal vowelled and no hamza, seeking lightness, while the others read rid'an, with the dal unvowelled and the hamza kept. The meaning does not change: both name a helper who stands behind and supports. The picture in the word is of someone at one's back, which is why a request for a rid' is a request for support rather than for a substitute.",
            "bn": "শব্দটা কীভাবে পড়া হয়, তাতে একটি পার্থক্যের কথা বাগাভী লেখেন। নাফি পড়েন রিদান, দালে যবর দিয়ে, হামযা বাদ দিয়ে, উচ্চারণ হালকা করার জন্য। বাকিরা পড়েন রিদ্‌আন, দালে সাকিন আর হামযা রেখে। অর্থ বদলায় না। দুটো পাঠেই বোঝায় এমন সহায়, যে পেছনে দাঁড়িয়ে ভরসা দেয়। শব্দের ভেতরের ছবিটা পিঠের দিকে দাঁড়ানো একজন মানুষের। তাই রিদ্‌ চাওয়া মানে পাশে একজন সহায় চাওয়া, নিজের জায়গায় অন্য কাউকে বসানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Confirm, or to Explain",
          "bn": "সত্যায়ন, নাকি বুঝিয়ে বলা"
        },
        "p": [
          {
            "en": "Yusaddiquni: he will confirm me. At-Tabari's own gloss is that he will make clear to them, on my behalf, what I address to them, and he gives it from Ibn Ishaq, who adds: for he understands what they do not. On that reading Harun (AS) carries Musa's words across to the hearers. Then at-Tabari lists others who read it as kay yusaddiqani, so that he confirms me: Ibn 'Abbas by two routes, and as-Suddi. Here Harun is a second voice saying the first is true.",
            "bn": "ইউসাদ্দিকুনী: সে আমাকে সত্যায়ন করবে। তাবারীর নিজের ব্যাখ্যা হলো: আমি ওদের যা বলব, তিনি আমার হয়ে তা ওদের কাছে পরিষ্কার করে দেবেন। এ ব্যাখ্যা তিনি ইবন ইসহাক থেকে আনেন, যিনি যোগ করেন: কারণ ওরা যা বোঝে না, তিনি তা বোঝেন। এ পাঠে হারূন (আঃ) মূসা (আঃ)-এর কথা শ্রোতার কাছে পৌঁছে দেন। এরপর তাবারী অন্যদের মত আনেন, যাঁরা পড়েন কাই ইউসাদ্দিকানী, যাতে তিনি আমাকে সত্য বলে সমর্থন করেন: ইবন আব্বাস (রাঃ) দুই সূত্রে, আর সুদ্দী। এখানে হারূন (আঃ) দ্বিতীয় এক কণ্ঠ, যে বলে প্রথম কণ্ঠ সত্য।"
          },
          {
            "en": "Why would a second voice matter? At-Tabari records, under qila, it is said, that Musa (AS) asked to be backed by his brother because when two agree on something good, the soul rests more easily in believing them than in believing the report of one. He gives it from Ibn Zayd: two are more likely to be believed than one. Ibn Kathir says the same in his own words, that the report of two is more effective in souls than the report of one, and as-Sa'di that truth grows stronger when reports agree.",
            "bn": "দ্বিতীয় কণ্ঠের দরকার কেন? তাবারী 'কীলা', অর্থাৎ 'বলা হয়' শব্দে একটি মত আনেন: মূসা (আঃ) ভাইকে দিয়ে সমর্থন চেয়েছিলেন, কারণ ভালো কোনো কথায় দুজন একমত হলে একজনের খবরের চেয়ে তাঁদের কথা বিশ্বাস করতে মন বেশি স্বস্তি পায়। এ মত তিনি ইবন যায়দ থেকে আনেন: একজনের চেয়ে দুজনকে বিশ্বাস করার সম্ভাবনা বেশি। ইবন কাসীরও নিজের ভাষায় একই কথা বলেন: একজনের খবরের চেয়ে দুজনের খবর মনে বেশি দাগ কাটে। সা'দী বলেন, খবরগুলো মিলে গেলে সত্য আরও শক্ত হয়।"
          },
          {
            "en": "Ibn Kathir keeps both lines together. He gives the confirming reading in his own gloss, a helper who confirms me in what I say and report from Allah, and then quotes Ibn Ishaq's explaining reading after it. Al-Baghawi adds that the confirming is Harun's by the saying of all, and then cites Muqatil for a different subject: so that Pharaoh may believe me. At-Tabari keeps the explaining and the confirming as two views; Ibn Kathir sets them side by side. On either, the help asked for serves the message, that it reach the hearer as it was sent.",
            "bn": "ইবন কাসীর দুটো ধারাই একসাথে রাখেন। নিজের ব্যাখ্যায় তিনি সত্যায়নের অর্থ দেন: এমন সাহায্যকারী, যিনি আমি যা বলি আর আল্লাহর পক্ষ থেকে যা জানাই, তাতে আমাকে সত্য বলে সমর্থন করবেন। তার পরেই তিনি ইবন ইসহাকের বুঝিয়ে বলার অর্থটা উদ্ধৃত করেন। বাগাভী যোগ করেন, সত্যায়নটা যে হারূন (আঃ)-এর, এ ব্যাপারে সবাই একমত। তারপর মুকাতিলের এক ভিন্ন কর্তার কথা আনেন: যাতে ফিরআউন আমাকে বিশ্বাস করে। তাবারী বুঝিয়ে বলা আর সত্যায়নকে দুটি আলাদা মত হিসেবে রাখেন, ইবন কাসীর রাখেন পাশাপাশি। যে মতেই পড়া হোক, চাওয়া সাহায্যটা বার্তারই সেবা করে, যাতে বার্তা যেমন পাঠানো হয়েছে, তেমনি শ্রোতার কাছে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Jussive or Indicative",
          "bn": "শর্তের জবাব, নাকি বিশেষণ"
        },
        "p": [
          {
            "en": "The readers differ over the ending of yusaddiquni, and at-Tabari sets out both. The general body of readers of the Hijaz and of Basra read yusaddiqni, in the jussive. 'Asim and Hamza read it in the indicative, yusaddiquni. Whoever reads the indicative, at-Tabari says, makes the verb a description of the rid': send him with me as a helper whose quality is that he confirms me. Whoever reads the jussive makes it the answer to send him: if You send him, he will confirm me.",
            "bn": "ইউসাদ্দিকুনী শব্দের শেষাংশ নিয়ে কারীদের মধ্যে পার্থক্য আছে, তাবারী দুটোই তুলে ধরেন। হিজায ও বসরার অধিকাংশ কারী পড়েন ইউসাদ্দিকনী, জযম দিয়ে। আসিম ও হামযা পড়েন পেশ দিয়ে, ইউসাদ্দিকুনী। তাবারী বলেন, যিনি পেশ দিয়ে পড়েন, তিনি ক্রিয়াটিকে রিদ্‌-এর বিশেষণ বানান: তাঁকে আমার সাথে এমন সহায় করে পাঠান, যাঁর গুণ হলো তিনি আমাকে সত্যায়ন করেন। আর যিনি জযম দিয়ে পড়েন, তিনি একে 'তাঁকে পাঠান' কথাটির জবাব বানান: আপনি তাঁকে পাঠালে তিনি আমাকে সত্যায়ন করবেন।"
          },
          {
            "en": "At-Tabari states a preference: the indicative is the dearer of the two readings to him, because the verse is Musa's request to his Lord to send his brother as a help with this quality. Al-Baghawi reports the same two readings with a different account of the indicative. For him 'Asim and Hamza read it as a hal, a circumstance, meaning a helper confirming me, while the others read the jussive as the answer to the prayer. At-Tabari calls the indicative a description; al-Baghawi calls it a circumstance.",
            "bn": "তাবারী নিজের পছন্দও জানান: দুই পাঠের মধ্যে পেশের পাঠই তাঁর কাছে বেশি প্রিয়। কারণ আয়াতটি রবের কাছে মূসা (আঃ)-এর আবেদন, যেন এই গুণসম্পন্ন সহায় হিসেবে তাঁর ভাইকে পাঠানো হয়। বাগাভীও একই দুটি পাঠ উল্লেখ করেন, তবে পেশের পাঠের ব্যাখ্যা দেন ভিন্নভাবে। তাঁর মতে আসিম ও হামযা একে হাল, অর্থাৎ অবস্থা হিসেবে পড়েন: আমাকে সত্যায়নকারী এক সহায়। আর বাকিরা জযম দিয়ে পড়েন দোয়ার জবাব হিসেবে। তাবারী পেশের পাঠকে বলেন বিশেষণ, বাগাভী বলেন অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Second Fear He Voiced",
          "bn": "মুখে আনা দ্বিতীয় ভয়"
        },
        "p": [
          {
            "en": "Inni akhafu an yukadhdhibun: I fear that they will deny me. At-Tabari spells out what the denial would be: I fear they will not believe me when I tell them, I have been sent to you. The Muyassar says the same. Al-Baghawi names who they are: Pharaoh and his people. Ibn Kathir links the fear to the request with a single word, wa-li-hadha, and for this he said it: the brother is asked for because the message might be refused.",
            "bn": "ইন্নী আখাফু আন ইউকাযযিবূন: আমার ভয় হয়, ওরা আমাকে মিথ্যাবাদী বলবে। প্রত্যাখ্যানটা কী হতো, তাবারী তা খুলে বলেন: আমি যখন ওদের বলব, আমাকে তোমাদের কাছে পাঠানো হয়েছে, তখন ওরা আমার কথা বিশ্বাস করবে না, এ ভয় আমার। মুয়াসসারও একই কথা বলে। বাগাভী জানিয়ে দেন 'ওরা' কারা: ফিরআউন ও তার সম্প্রদায়। ইবন কাসীর এক শব্দে ভয়ের সাথে আবেদনটাকে জুড়ে দেন: ওয়া লিহাযা, এ কারণেই তিনি বললেন। অর্থাৎ ভাইকে চাওয়া হয়েছে, কারণ বার্তাটা প্রত্যাখ্যাত হতে পারে।"
          },
          {
            "en": "Set beside 28:33, the two fears differ. The first is for his life; the second is for the message, that it might be called a lie. He voices both to Him who is sending him, and in neither does he decline the errand. The fear and the request travel together: he names what he is afraid of and asks for what would meet it. None of the fetched commentaries attaches a hadith to this verse, and this article cites none.",
            "bn": "২৮:৩৩ আয়াতের পাশে রাখলে দুই ভয়ের পার্থক্য চোখে পড়ে। প্রথমটা প্রাণের ভয়। দ্বিতীয়টা বার্তার জন্য, পাছে তাকে মিথ্যা বলে উড়িয়ে দেওয়া হয়। দুটো ভয়ই তিনি খুলে বলেন যিনি পাঠাচ্ছেন তাঁর কাছে, আর কোনোটিতেই দায়িত্ব ফিরিয়ে দেন না। ভয় আর আবেদন হাত ধরাধরি করে চলে। কীসের ভয়, তা তিনি বলেন, আর সেই ভয়ের মোকাবিলায় যা দরকার, তা চেয়ে নেন। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সাথে কোনো হাদীস যুক্ত করেনি। এ লেখাও কোনো হাদীস আনছে না।"
          },
          {
            "en": "The request was granted. Ibn Kathir's abridged English, reading 28:33 to 28:35 together, points to 20:36, you have been granted your request, O Musa, and to 19:53, We granted him out of Our mercy his brother Harun, a prophet. He then quotes one of the early generations: no one has ever done his brother a greater favour than Musa did for Harun, for he interceded for him until Allah made him a prophet and a messenger with him to Pharaoh and his chiefs.",
            "bn": "আবেদন কবুল হয়েছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৮:৩৩ থেকে ২৮:৩৫ একসাথে পড়ে দুটি আয়াতের দিকে ইঙ্গিত করে: ২০:৩৬, হে মূসা, তোমার চাওয়া তোমাকে দেওয়া হলো; আর ১৯:৫৩, আমি নিজ রহমতে তাকে দান করলাম তার ভাই হারূনকে, নবী হিসেবে। তারপর তিনি প্রথম যুগের একজনের কথা উদ্ধৃত করেন: ভাইয়ের প্রতি মূসা (আঃ) হারূন (আঃ)-এর জন্য যে উপকার করেছেন, এর চেয়ে বড় উপকার কেউ কখনো করেনি। তিনি তাঁর জন্য সুপারিশ করেছিলেন, শেষে আল্লাহ তাঁকে নবী ও রাসূল বানিয়ে তাঁর সাথে ফিরআউন ও তার সভাসদদের কাছে পাঠালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing the Gift in Another",
          "bn": "অন্যের গুণ চিনে নেওয়া"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws one practical point from the phrase more eloquent than me in tongue: it shows that a high degree of eloquence and good speaking is desirable in sermons and preaching, and that there is no harm in training for it. The point is modest and useful. Clarity is not vanity. A message from Allah deserves to be put well, and the effort to speak clearly is part of carrying it, not a distraction from it.",
            "bn": "আফসাহু মিন্নী লিসানা কথাটি থেকে মাআরিফুল কুরআন একটি ব্যবহারিক শিক্ষা বের করে: ওয়াজ ও দাওয়াতে উঁচু মানের বাগ্মিতা ও সুন্দর বাচনভঙ্গি কাম্য, আর এর জন্য প্রশিক্ষণ নিতেও দোষ নেই। কথাটা ছোট, কিন্তু কাজের। স্পষ্ট করে বলা অহংকার নয়। আল্লাহর বার্তা সুন্দর করে পৌঁছানোরই যোগ্য। স্পষ্ট কথা বলার চেষ্টা সেই বার্তা বহনেরই অংশ, তা থেকে মনোযোগ সরিয়ে নেওয়া নয়।"
          },
          {
            "en": "The larger lesson is in how Musa (AS) asked. He looked honestly at a task and at himself, saw in his brother a gift suited to it, and said so without envy. He did not treat asking for help as a failure of faith; he brought the request to Allah, the One who had given him the task. Recognising another's gift is a form of honesty, and asking for that gift to stand beside you is a form of humility.",
            "bn": "বড় শিক্ষাটা মূসা (আঃ)-এর চাওয়ার ধরনে। তিনি কাজটার দিকে আর নিজের দিকে সৎ চোখে তাকিয়েছেন। ভাইয়ের মধ্যে সেই কাজের উপযোগী একটি গুণ দেখেছেন, আর কোনো হিংসা ছাড়াই তা মুখে বলেছেন। সাহায্য চাওয়াকে তিনি ঈমানের দুর্বলতা মনে করেননি। চাওয়াটা নিয়ে গেছেন আল্লাহর কাছে, যিনি তাঁকে দায়িত্ব দিয়েছেন। অন্যের গুণ স্বীকার করা এক রকম সততা। আর সেই গুণকে পাশে চেয়ে নেওয়া এক রকম বিনয়।"
          },
          {
            "en": "For a reader today the verse asks two quiet questions. Is there work I am carrying alone, out of pride or habit, that would go better with someone beside me? And can I name, plainly and gladly, what the people near me do better than I do? A colleague, a sibling, a friend may be the rid' a task needs. Asking for that help, and thanking Allah when it comes, follows the pattern this verse records.",
            "bn": "আজকের পাঠকের সামনে আয়াতটি নীরবে দুটি প্রশ্ন রাখে। এমন কোনো কাজ কি আমি অহংকারে বা অভ্যাসে একা বয়ে চলেছি, যা পাশে কেউ থাকলে ভালো হতো? আর আমার আশপাশের মানুষেরা কোন কাজ আমার চেয়ে ভালো পারে, তা কি সোজাসুজি, খুশি মনে বলতে পারি? একজন সহকর্মী, ভাই বা বোন, কিংবা বন্ধু হতে পারে সেই রিদ্‌, যা কোনো কাজের দরকার। সেই সাহায্য চাওয়া আর তা এলে আল্লাহর শুকরিয়া আদায় করা, এ আয়াতে বর্ণিত পথেরই অনুসরণ।"
          }
        ]
      }
    ]
  },
  "28:35": {
    "sections": [
      {
        "h": {
          "en": "Two Fears, Then the Reply",
          "bn": "দুই ভয়ের পরে জবাব"
        },
        "p": [
          {
            "en": "Qala sa-nashuddu 'adudaka bi-akhika: He said, We will strengthen your arm through your brother. The reply comes straight after two fears. In 28:33 Musa (AS) said, my Lord, I killed one of them, and I fear they will kill me; in 28:34 he asked for Harun (AS) as a helper, fearing that they would deny him. Fifteen Arabic words answer him. The first clause speaks to Musa alone: your arm. From the second clause on, every 'you' is dual: lakuma, ilaykuma, antuma, ittaba'akuma.",
            "bn": "কালা সানাশুদ্দু আদুদাকা বিআখীকা: তিনি বললেন, তোমার ভাইকে দিয়ে আমি তোমার বাহু শক্ত করব। জবাবটা আসে দুটি ভয়ের ঠিক পরেই। ২৮:৩৩ আয়াতে মূসা (আঃ) বলেছিলেন, হে আমার রব, আমি তাদের একজনকে হত্যা করেছি, তাই ভয় হয় তারা আমাকে মেরে ফেলবে। ২৮:৩৪ আয়াতে তিনি হারূন (আঃ)-কে সাহায্যকারী হিসেবে চেয়েছিলেন, কারণ আশঙ্কা ছিল তারা তাঁকে মিথ্যাবাদী বলবে। উত্তর এল আরবিতে ১৫টি শব্দে। প্রথম বাক্যাংশ শুধু মূসাকে উদ্দেশ করে: তোমার বাহু। দ্বিতীয় বাক্যাংশ থেকে সম্বোধন দুজনকে: লাকুমা, ইলাইকুমা, আনতুমা, ইত্তাবাআকুমা।"
          },
          {
            "en": "As-Sa'di reads the verse as an answer given point by point. Of the first clause he says, fa-ajabahu Allahu ila su'alihi, Allah granted him his request, and glosses it nu'awinuka bihi wa nuqawwika: We will help you by him and make you strong. Then, thumma azala 'anhu mahdhur al-qatl, He removed from him the dreaded killing, with the words and We will give you both a sultan. So the request of 28:34 is granted first, and the fear of 28:33 is met next.",
            "bn": "সা'দী আয়াতটিকে পড়েন ধাপে ধাপে দেওয়া জবাব হিসেবে। প্রথম বাক্যাংশ সম্পর্কে তিনি বলেন, ফাআজাবাহুল্লাহু ইলা সুআলিহি: আল্লাহ তাঁর আবেদন মঞ্জুর করলেন। অর্থ করেন, নুআবিনুকা বিহি ওয়া নুকাওয়্যিকা: তাকে দিয়ে তোমাকে সাহায্য করব, শক্তি দেব। তারপর, ছুম্মা আযালা আনহু মাহযূরাল কাতল: এরপর তিনি তাঁর উপর থেকে হত্যার আশঙ্কা দূর করলেন, এই বলে যে তোমাদের দুজনকে সুলতান দেব। এভাবে ২৮:৩৪ আয়াতের আবেদন আগে মঞ্জুর হয়, তারপর আসে ২৮:৩৩ আয়াতের ভয়ের জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Upper Arm Behind the Hand",
          "bn": "হাতের পেছনে বাহুর জোর"
        },
        "p": [
          {
            "en": "'Adud is the upper arm. Al-Qurtubi glosses the clause as nuqawwika bihi, We will make you strong by him, and then explains the image: wa hadha tamthil, this is a figure of speech, li-anna quwwata al-yadi bil-'adud, because the strength of the hand comes from the upper arm. The hand does the visible work, but its force comes from behind it. He quotes a line of Tarafa built on the same picture: sons of Lubayna, you are no hand at all, unless a hand that has no upper arm (our translation).",
            "bn": "আদুদ মানে বাহু, হাতের উপরের অংশ। কুরতুবী বাক্যাংশটির অর্থ করেন নুকাওয়্যিকা বিহি: তাকে দিয়ে তোমাকে শক্তিশালী করব। তারপর ছবিটা খুলে বলেন: ওয়া হাযা তামছীল, এটি একটি উপমা, লিআন্না কুওয়্যাতাল ইয়াদি বিলআদুদ, কারণ হাতের শক্তি আসে বাহু থেকে। কাজটা চোখে পড়ে হাতে, কিন্তু জোরটা আসে পেছন থেকে। একই ছবির উপর গড়া তারাফার একটি পঙক্তি তিনি উদ্ধৃত করেন: হে লুবাইনার সন্তানেরা, তোমরা কোনো হাতই নও, যদি না এমন হাত হও যার কোনো বাহু নেই (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Qurtubi then gives the phrase as it lived in Arab speech. In a prayer for good, people say, shadda Allahu 'adudak, may Allah strengthen your arm, and for the opposite, fatta Allahu fi 'adudik, may Allah crumble your arm. Ibn Kathir carries the image from the body to a person's standing: sa-nuqawwi amraka wa nu'izzu janibaka bi-akhika, We will strengthen your cause and make your side mighty through your brother. Al-Muyassar keeps it plain: sa-nuqawwika bi-akhika, We will make you strong through your brother.",
            "bn": "এরপর কুরতুবী দেখান, আরবদের মুখে কথাটা কীভাবে চলত। কারও কল্যাণ চেয়ে দোয়া করলে বলা হয়, শাদ্দাল্লাহু আদুদাক: আল্লাহ তোমার বাহু শক্ত করুন। আর উল্টোটা চাইলে, ফাত্তাল্লাহু ফী আদুদিক: আল্লাহ তোমার বাহু চূর্ণ করুন। ইবন কাসীর ছবিটাকে শরীর থেকে মানুষের অবস্থানে নিয়ে যান: সানুকাওয়্যী আমরাকা ওয়া নুইয্যু জানিবাকা বিআখীকা, তোমার ভাইকে দিয়ে তোমার কাজকে শক্ত করব, তোমার পক্ষকে মর্যাদাবান করব। মুয়াসসার সোজা কথায় থামে: সানুকাওয়্যীকা বিআখীকা, তোমার ভাইকে দিয়ে তোমাকে শক্তিশালী করব।"
          }
        ]
      },
      {
        "h": {
          "en": "An Idiom of Honour and Shelter",
          "bn": "সম্মান আর আশ্রয়ের বাগধারা"
        },
        "p": [
          {
            "en": "At-Tabari glosses the clause as nuqawwika wa nu'inuka bi-akhika, We will strengthen you and aid you through your brother, and then shows where the idiom comes from. The Arabs say, he writes, when a man honours another, helps him and shields him from someone who means him wrong: qad shadda fulan 'ala 'adudi fulan, so-and-so has braced so-and-so's arm. From the same root comes 'adadahu 'ala amrihi, he backed him in his affair, said when one man has helped another.",
            "bn": "তাবারী বাক্যাংশটির অর্থ করেন নুকাওয়্যীকা ওয়া নুঈনুকা বিআখীকা: তোমার ভাইকে দিয়ে তোমাকে শক্তি দেব, সাহায্য করব। তারপর দেখান বাগধারাটা কোথা থেকে এসেছে। তিনি লেখেন, কেউ যখন আরেকজনকে সম্মান দেয়, সাহায্য করে, আর যে তার উপর জুলুম করতে চায় তার হাত থেকে তাকে আগলে রাখে, তখন আরবরা বলে: কাদ শাদ্দা ফুলানুন আলা আদুদি ফুলান, অমুক অমুকের বাহু শক্ত করে ধরেছে। একই ধাতু থেকে আসে আদাদাহু আলা আমরিহি: সে তার কাজে তার পাশে দাঁড়িয়েছে। একজন আরেকজনকে সাহায্য করলে এ কথা বলা হয়।"
          },
          {
            "en": "He then cites a line of Ibn Muqbil about a bow and explains it: the poet means a bow 'adadaha bi-sahm, which he backed with an arrow. He also lists the ways the noun is voweled, four in all, and ranks them: al-'adud is the best, then al-'add, then al-'udud and al-'udd, each with the plural a'dad. Al-Baghawi adds a detail none of the others gives: wa kana Harunu yawma'idhin bi-Misr, Harun was in Egypt on that day. The arm was promised a support who was still far away.",
            "bn": "এরপর তিনি ধনুক নিয়ে ইবন মুকবিলের একটি পঙক্তি উদ্ধৃত করে তার ব্যাখ্যা দেন: কবি বোঝাতে চেয়েছেন এমন ধনুক, আদাদাহা বিসাহম, যার পাশে তিনি তীর জুড়ে দিয়েছেন। শব্দটির উচ্চারণের চারটি রূপও তিনি তালিকা করেন, আর মান অনুযায়ী সাজান: সবচেয়ে ভালো আল-আদুদ, তারপর আল-আদ্দ, তারপর আল-উদুদ ও আল-উদ্দ। সবগুলোর বহুবচন আ'দাদ। বাগাভী এমন একটি তথ্য যোগ করেন যা আর কেউ দেননি: ওয়া কানা হারূনু ইয়াওমাইযিন বিমিসর, হারূন সেদিন মিসরে ছিলেন। অর্থাৎ বাহুকে যে সহায়ের প্রতিশ্রুতি দেওয়া হলো, তিনি তখনো বহু দূরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof That Overpowers",
          "bn": "যে প্রমাণ পরাভূত করে"
        },
        "p": [
          {
            "en": "Wa naj'alu lakuma sultanan: and We will give you both a sultan. The word is often rendered as power or supremacy, and the commentators read it first as proof. At-Tabari glosses it with a single word, hujja, and gives the same gloss from Mujahid by two routes, through Ibn Abi Najih and through Ibn Jurayj, and from as-Suddi, who says: as-sultan al-hujja, the sultan is the proof. Al-Muyassar names whom it is aimed at: a proof against Pharaoh and his people.",
            "bn": "ওয়া নাজআলু লাকুমা সুলতানান: আর তোমাদের দুজনকে দেব সুলতান। শব্দটির অনুবাদ প্রায়ই হয় ক্ষমতা বা আধিপত্য, কিন্তু তাফসীরকারেরা প্রথমে একে প্রমাণ অর্থে পড়েন। তাবারী একটিমাত্র শব্দে অর্থ দেন: হুজ্জাহ, প্রমাণ। একই অর্থ তিনি মুজাহিদ থেকে আনেন দুটি সূত্রে, ইবন আবী নাজীহের মাধ্যমে আর ইবন জুরাইজের মাধ্যমে। আনেন সুদ্দী থেকেও, যিনি বলেন: আসসুলতানু আলহুজ্জাহ, সুলতান মানে প্রমাণ। মুয়াসসার বলে দেয় প্রমাণটা কার বিরুদ্ধে: ফেরাউন ও তার জাতির বিরুদ্ধে।"
          },
          {
            "en": "The others sharpen the word. Ibn Kathir calls it hujja qahira, a proof that overpowers. Al-Qurtubi and al-Baghawi pair two words: hujja wa-burhan, an argument and a demonstration. As-Sa'di widens it beyond debate. Sultan for him is tasallut wa tamakkun min ad-da'wa, command of the call and a firm footing in it, bil-hujja, through the proof, wa-l-hayba al-ilahiyya, and through a God-given awe that their enemy would feel towards the two of them. Put simply, the proof answers what the enemy says, and the awe holds back what he would do.",
            "bn": "অন্যরা শব্দটাকে আরও ধারালো করেন। ইবন কাসীর বলেন হুজ্জাহ কাহিরাহ: এমন প্রমাণ যা পরাভূত করে। কুরতুবী আর বাগাভী দুটি শব্দ পাশাপাশি রাখেন: হুজ্জাহ ওয়া বুরহান, যুক্তি ও সুস্পষ্ট প্রমাণ। সা'দী অর্থটাকে তর্কের বাইরে নিয়ে যান। তাঁর কাছে সুলতান মানে তাসাল্লুত ওয়া তামাক্কুন মিনাদ দাওয়াহ: দাওয়াতের কাজে কর্তৃত্ব আর পায়ের নিচে শক্ত মাটি। সেটা আসে প্রমাণ দিয়ে, আর আল-হাইবাতুল ইলাহিয়্যাহ দিয়ে, অর্থাৎ আল্লাহপ্রদত্ত এমন ভীতি যা শত্রুর মনে তাঁদের দুজনের জন্য জাগবে। সোজা কথায়, প্রমাণ জবাব দেয় শত্রুর কথার, আর ভীতি আটকে রাখে তার হাত।"
          },
          {
            "en": "The grant is dual: lakuma, to you two. Musa (AS) had asked for a helper at his back; he is given a partner in the authority itself. It belongs to both. The next verse shows the proof in use and its reception: when Musa came to them with Our signs as clear evidences, they said, this is nothing but invented magic (28:36). The sultan did not compel belief. What the verse goes on to promise is that they would not reach the two.",
            "bn": "দানটাও দুজনের জন্য: লাকুমা, তোমাদের দুজনকে। মূসা (আঃ) চেয়েছিলেন পেছনে দাঁড়ানো একজন সাহায্যকারী। পেলেন কর্তৃত্বেরই একজন অংশীদার। প্রমাণটা দুজনেরই। পরের আয়াতে দেখা যায় প্রমাণ কাজে লাগানো হলো, আর তার কী জবাব এল: মূসা যখন আমার সুস্পষ্ট নিদর্শনগুলো নিয়ে তাদের কাছে এলেন, তারা বলল, এ তো বানানো জাদু ছাড়া কিছু নয় (২৮:৩৬)। সুলতান কাউকে ঈমান আনতে বাধ্য করেনি। আয়াতটি এরপর যে প্রতিশ্রুতি দেয় তা হলো, ওরা তাঁদের দুজনের কাছে পৌঁছাতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond Their Reach",
          "bn": "ওদের নাগালের বাইরে"
        },
        "p": [
          {
            "en": "Fa-la yasiluna ilaykuma: so they will not reach you two. The commentators supply what would have reached. At-Tabari and al-Muyassar say bi-su', with harm; al-Qurtubi says bil-adha, with injury; al-Baghawi says bi-qatlin wa la su', with neither killing nor harm. The promise is not that Pharaoh would agree; the verses that follow bring denial and boasting (28:36 to 28:38). It is that their hands would not reach the two.",
            "bn": "ফালা ইয়াসিলূনা ইলাইকুমা: ফলে ওরা তোমাদের দুজনের কাছে পৌঁছাতে পারবে না। কী পৌঁছাত, তাফসীরকারেরা তা খুলে বলেন। তাবারী ও মুয়াসসার বলেন বিসূ', মন্দ নিয়ে। কুরতুবী বলেন বিলআযা, কষ্ট নিয়ে। বাগাভী বলেন বিকাতলিন ওয়ালা সূ', না হত্যা নিয়ে, না কোনো মন্দ নিয়ে। প্রতিশ্রুতিটা এই নয় যে ফেরাউন মেনে নেবে। পরের আয়াতগুলোতে আসে অস্বীকার আর দম্ভ (২৮:৩৬ থেকে ২৮:৩৮)। প্রতিশ্রুতিটা হলো, ওদের হাত তাঁদের দুজনের নাগাল পাবে না।"
          },
          {
            "en": "Ibn Kathir ties the safety to the work. La sabila lahum ila al-wusuli ila adhakuma bi-sababi iblaghikuma ayati Allah: they will have no way to harm you, because you are conveying the signs of Allah. He sets beside it two verses about messengers. O Messenger, convey what has been sent down to you from your Lord, with its promise, and Allah will protect you from the people (5:67). Those who convey the messages of Allah and fear Him and fear none but Allah, and sufficient is Allah as reckoner (33:39). Sufficient, he adds, as helper, supporter and backer.",
            "bn": "ইবন কাসীর নিরাপত্তাকে জুড়ে দেন দায়িত্বের সঙ্গে। লা সাবীলা লাহুম ইলাল উসূলি ইলা আযাকুমা বিসাবাবি ইবলাগিকুমা আয়াতিল্লাহ: তোমাদের কষ্ট দেওয়ার কোনো পথ ওদের থাকবে না, কারণ তোমরা আল্লাহর আয়াত পৌঁছে দিচ্ছ। পাশে তিনি রাখেন রাসূলদের নিয়ে দুটি আয়াত। হে রাসূল, আপনার রবের কাছ থেকে যা নাযিল হয়েছে তা পৌঁছে দিন, আর তার প্রতিশ্রুতি: আল্লাহ আপনাকে মানুষ থেকে রক্ষা করবেন (৫:৬৭)। যারা আল্লাহর বার্তা পৌঁছায়, তাঁকে ভয় করে, আর আল্লাহ ছাড়া কাউকে ভয় করে না, হিসাব নেওয়ার জন্য আল্লাহই যথেষ্ট (৩৩:৩৯)। তিনি যোগ করেন, যথেষ্ট সাহায্যকারী, সহায় ও শক্তিদাতা হিসেবেও।"
          },
          {
            "en": "As-Sa'di places the protection in the signs themselves: bi-sababi ayatina, because of Our signs, wa ma dallat 'alayhi min al-haqq, and the truth they point to, wa ma az'ajat bihi man basharaha wa nazara ilayha, and the alarm they stirred in whoever met them and looked on them. Through them, he says, the sultan came to the two, and their enemy's plot was turned back from them. The signs became for them ablagh min al-junud uli al-'adad wa-l-'udad, more effective than armies of great number and equipment.",
            "bn": "সা'দী নিরাপত্তার উৎস দেখেন নিদর্শনগুলোর ভেতরেই: বিসাবাবি আয়াতিনা, আমার নিদর্শনের কারণে; ওয়া মা দাল্লাত আলাইহি মিনাল হাক্ক, আর সেগুলো যে সত্যের দিকে ইশারা করে তার কারণে; ওয়া মা আয‘আজাত বিহি মান বাশারাহা ওয়া নাযারা ইলাইহা, আর যে সেগুলোর মুখোমুখি হয়েছে ও তাকিয়ে দেখেছে, তার মনে সেগুলো যে অস্থিরতা জাগিয়েছে তার কারণে। তিনি বলেন, এগুলো দিয়েই দুজনের হাতে সুলতান এসেছে, শত্রুর চক্রান্ত তাঁদের উপর থেকে সরে গেছে। নিদর্শনগুলো তাঁদের জন্য হয়ে উঠেছে আবলাগা মিনাল জুনূদি উলিল আদাদি ওয়াল উদাদ: বিপুল সংখ্যা আর সরঞ্জামের বাহিনীর চেয়েও বেশি কার্যকর।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Clause Holds Bi-Ayatina",
          "bn": "বিআয়াতিনা কোন বাক্যের সঙ্গী"
        },
        "p": [
          {
            "en": "One short phrase carries the verse's real dispute: bi-ayatina, by Our signs. The commentators differ over whether it belongs with the clause before it or the one after. Ibn Kathir's own reading ties it backward: they will not reach you, because you are conveying Our signs. Al-Baghawi agrees in sense: li-makani ayatina, on account of Our signs. Al-Qurtubi glosses it as tamtani'ani minhum bi-ayatina, you are shielded from them by Our signs, and adds that one may pause at ilaykuma, with something in the wording brought forward and something held back.",
            "bn": "আয়াতের আসল মতভেদ জমা হয়েছে ছোট্ট একটি শব্দগুচ্ছে: বিআয়াতিনা, আমার নিদর্শন দিয়ে। এটি আগের বাক্যের অংশ, নাকি পরের, তা নিয়ে তাফসীরকারদের মত আলাদা। ইবন কাসীরের নিজের ব্যাখ্যা একে পেছনের দিকে জোড়ে: ওরা তোমাদের কাছে পৌঁছাতে পারবে না, কারণ তোমরা আমার আয়াত পৌঁছে দিচ্ছ। বাগাভীর অর্থও একই: লিমাকানি আয়াতিনা, আমার নিদর্শনের কারণে। কুরতুবী অর্থ করেন তামতানিআনি মিনহুম বিআয়াতিনা: আমার নিদর্শনের জোরে তোমরা ওদের থেকে সুরক্ষিত। তিনি যোগ করেন, ইলাইকুমা শব্দে থামা যায়, তবে তখন ধরে নিতে হয় বাক্যের কিছু অংশ আগে এসেছে আর কিছু পরে।"
          },
          {
            "en": "At-Tabari ties it forward: fa-l-ba' fi qawlihi bi-ayatina min silat ghalibun, the ba' of bi-ayatina belongs with victors. The sense becomes: you two and those who follow you will overcome Pharaoh and his chiefs by Our signs, that is, by Our proof and the authority We give you. Ibn Kathir reports this as the construction of Ibn Jarir, at-Tabari, with a pause after ilaykuma. Al-Qurtubi gives the same order from al-Akhfash and at-Tabari, then al-Mahdawi's objection: it puts the sila before its mawsul, unless one supplies antuma ghaliban bi-ayatina, you two are victors by Our signs.",
            "bn": "তাবারী একে জোড়েন সামনের দিকে: ফালবা-উ ফী কাওলিহি বিআয়াতিনা মিন সিলাতি গালিবূন, বিআয়াতিনার 'বা' অক্ষরটি গালিবূন অর্থাৎ বিজয়ী শব্দের সঙ্গে যুক্ত। তখন অর্থ দাঁড়ায়: তোমরা দুজন ও তোমাদের অনুসারীরা আমার নিদর্শন দিয়ে ফেরাউন ও তার পারিষদদের উপর বিজয়ী হবে, অর্থাৎ আমার প্রমাণ আর তোমাদের যে সুলতান দেব তা দিয়ে। ইবন কাসীর একে ইবন জারীর, অর্থাৎ তাবারীর বাক্যগঠন বলে উল্লেখ করেন, যেখানে থামতে হয় ইলাইকুমা শব্দে। কুরতুবী একই ক্রম আনেন আখফাশ ও তাবারী থেকে। তারপর মাহদাভীর আপত্তি: এতে সিলাহ তার মাওসূলের আগে চলে আসে, যদি না মাঝে ধরে নেওয়া হয় আনতুমা গালিবানি বিআয়াতিনা, তোমরা দুজন আমার নিদর্শন দিয়ে বিজয়ী।"
          },
          {
            "en": "Al-Baghawi adds a third arrangement under wa-qila: We give you both a sultan by Our signs, meaning the miracles We grant you, so they will not reach you. Ibn Kathir weighs at-Tabari's reading without rejecting it. La shakka anna hadha al-ma'na sahih, he says, the meaning is no doubt sound, but it already follows from the first reading, fa-la hajata ila hadha, so there is no need for it. Whichever way the phrase is tied, al-Qurtubi says the signs meant are all of his miracles. The commentators keep the readings side by side, and so does this article.",
            "bn": "বাগাভী 'ওয়া কীলা', বলা হয়েছে, দিয়ে তৃতীয় একটি বিন্যাস আনেন: আমার নিদর্শন দিয়ে তোমাদের দুজনকে সুলতান দেব, অর্থাৎ তোমাদের যে মুজিযা দেব তা দিয়ে, ফলে ওরা তোমাদের কাছে পৌঁছাতে পারবে না। ইবন কাসীর তাবারীর ব্যাখ্যা ওজন করেন, তবে বাতিল করেন না। তিনি বলেন, লা শাক্কা আন্না হাযাল মা'না সহীহ: এ অর্থ যে সঠিক তাতে সন্দেহ নেই। কিন্তু প্রথম ব্যাখ্যা থেকেই তা পাওয়া যায়, ফালা হাজাতা ইলা হাযা: তাই এর দরকার নেই। শব্দগুচ্ছটি যেদিকেই জোড়া হোক, কুরতুবী বলেন নিদর্শন বলতে বোঝানো হয়েছে মূসা (আঃ)-এর সব মুজিযা। তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, এ লেখাও তা-ই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Alone When the Promise Came",
          "bn": "প্রতিশ্রুতির দিনে তিনি একা"
        },
        "p": [
          {
            "en": "Antuma wa man ittaba'akuma al-ghalibun: you two and those who follow you are the victors. Al-Muyassar names the parties: you two, O Musa and Harun, and whoever believed in you, are the ones victorious over Pharaoh and his people, because of Our signs and the truth they point to. Al-Baghawi says it in a line: the upper hand over Pharaoh and his people is yours and your followers'. Ibn Kathir widens the horizon. Al-'aqiba, the outcome, is theirs and their followers', fi ad-dunya wa-l-akhira, in this world and the next.",
            "bn": "আনতুমা ওয়া মানিত্তাবাআকুমাল গালিবূন: তোমরা দুজন আর তোমাদের অনুসারীরাই বিজয়ী। মুয়াসসার পক্ষগুলোর নাম বলে দেয়: হে মূসা ও হারূন, তোমরা দুজন আর যারা তোমাদের উপর ঈমান এনেছে, তারাই ফেরাউন ও তার জাতির উপর বিজয়ী, আমার নিদর্শন আর সেগুলো যে সত্যের দিকে ইশারা করে তার কারণে। বাগাভী এক বাক্যে বলেন: ফেরাউন ও তার জাতির উপর প্রাধান্য তোমাদের আর তোমাদের অনুসারীদের। ইবন কাসীর দিগন্তটা আরও বড় করেন। আল-আকিবাহ, শেষ পরিণাম, তাঁদের ও তাঁদের অনুসারীদের, ফিদ্দুনইয়া ওয়াল আখিরাহ, দুনিয়াতে আর আখিরাতে।"
          },
          {
            "en": "He sets two promises beside it. Allah has written: I will surely prevail, I and My messengers (58:21). And: We will surely help Our messengers and those who believe, in the life of this world and on the day the witnesses stand (40:51), with the verse after it (40:52). The second names messengers together with those who believe, the same circle as man ittaba'akuma here. The victory in this verse is not promised to the two brothers alone; it is promised to everyone who followed them.",
            "bn": "পাশে তিনি রাখেন আরও দুটি প্রতিশ্রুতি। আল্লাহ লিখে দিয়েছেন: আমি ও আমার রাসূলরাই অবশ্যই বিজয়ী হব (৫৮:২১)। আরেকটি: আমি অবশ্যই আমার রাসূলদের ও মুমিনদের সাহায্য করব দুনিয়ার জীবনে, আর যেদিন সাক্ষীরা দাঁড়াবে সেদিনও (৪০:৫১), সঙ্গে তার পরের আয়াত (৪০:৫২)। দ্বিতীয় আয়াতে রাসূলদের সঙ্গে আছেন মুমিনরাও, ঠিক যেমন এখানে মানিত্তাবাআকুমা। এ আয়াতের বিজয় তাই শুধু দুই ভাইয়ের জন্য নয়, যারা তাঁদের অনুসরণ করেছে তাদের সবার জন্য।"
          },
          {
            "en": "As-Sa'di notices when the promise was given. Hadha wa'dun li-Musa fi dhalika al-waqt, he writes, this was a promise to Musa at that time, wa huwa wahdahu farid, when he was alone and by himself, having come back to his land after he had been a fugitive. Fa-lam tazal al-ahwal tatatawwar: conditions kept developing and matters kept moving, until Allah fulfilled His promise to him, and the upper hand and the ascendancy became his and his followers'. The verdict was spoken long before anything around him looked like it.",
            "bn": "প্রতিশ্রুতিটা কখন দেওয়া হলো, সা'দী সেদিকে নজর দেন। তিনি লেখেন, হাযা ওয়া'দুন লিমূসা ফী যালিকাল ওয়াকত: এ ছিল সেই সময়ে মূসার প্রতি এক প্রতিশ্রুতি। ওয়া হুয়া ওয়াহদাহু ফারীদ: তখন তিনি একা, নিঃসঙ্গ। পলাতক জীবন কাটিয়ে সবে নিজের দেশে ফিরেছেন। ফালাম তাযালিল আহওয়ালু তাতাতাওয়ার: অবস্থা বদলাতেই থাকল, ঘটনা এগোতেই থাকল, যতক্ষণ না আল্লাহ তাঁর প্রতিশ্রুতি পূরণ করলেন, আর প্রাধান্য ও বিজয় এল তাঁর ও তাঁর অনুসারীদের হাতে। চারপাশের কোনো কিছু এর সঙ্গে মেলার অনেক আগেই ঘোষণাটা এসে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Kept Within Its Story",
          "bn": "নিজের কাহিনিতেই পূরণ হওয়া প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Al-ghalibun is a promise made to Musa and Harun (AS) and to those who followed them, inside their story, and the story records it kept. It is not a banner for any present-day group, cause or army, and no political or military claim can be drawn from it. Pharaoh and his people appear here as the Qur'an describes them in this account; the verse describes what the text describes and licenses nothing against any living person or community. None of the fetched commentaries attaches a hadith to this verse.",
            "bn": "আল-গালিবূন একটি প্রতিশ্রুতি, যা দেওয়া হয়েছিল মূসা ও হারূন (আঃ) এবং তাঁদের অনুসারীদের, তাঁদের নিজেদের কাহিনির ভেতরে। কাহিনিটাই জানায় তা পূরণ হয়েছিল। আজকের কোনো দল, আন্দোলন বা বাহিনীর পতাকা এটা নয়, এ থেকে কোনো রাজনৈতিক বা সামরিক দাবি টানা যায় না। ফেরাউন ও তার জাতি এখানে এসেছে কুরআনের এই বিবরণে যেভাবে আছে সেভাবেই। আয়াতটি কেবল সেটুকুই বলে যা পাঠে আছে, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "What the verse leaves for a reader is the shape of the help, and its timing. Musa (AS) voiced two fears, and the answer came in forms he could use: a brother at his side, and signs and proof in place of soldiers. It came, in as-Sa'di's words, to a man still alone, with the brother he had asked for still in Egypt, as al-Baghawi has it, and the arrogance of 28:39 still ahead. Whoever has asked Allah for help and seen only the first word of an answer stands where he stood: promised, and still walking.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় সাহায্যের চেহারা আর তার সময়। মূসা (আঃ) দুটি ভয়ের কথা বলেছিলেন, আর জবাব এল এমন রূপে যা তাঁর কাজে লাগে: পাশে একজন ভাই, আর সৈন্যের জায়গায় নিদর্শন ও প্রমাণ। সা'দীর ভাষায়, জবাবটা এল এমন এক মানুষের কাছে যিনি তখনো একা। বাগাভীর বর্ণনা অনুযায়ী, যে ভাইকে চেয়েছিলেন তিনি তখনো মিসরে, আর ২৮:৩৯ আয়াতের অহংকার তখনো সামনে। আল্লাহর কাছে সাহায্য চেয়ে যিনি জবাবের কেবল প্রথম কথাটুকু দেখেছেন, তিনি দাঁড়িয়ে আছেন মূসা (আঃ)-এর সেই জায়গায়: প্রতিশ্রুতি পেয়েছেন, পথ এখনো চলছেন।"
          }
        ]
      }
    ]
  },
  "28:38": {
    "sections": [
      {
        "h": {
          "en": "Turning to the Assembled Chiefs",
          "bn": "সভাসদদের দিকে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Wa-qala Fir'awnu ya ayyuha l-mala'u: and Pharaoh said, O chiefs. The scene follows 28:36 and 28:37. Musa (AS) has brought clear signs, the court has called them invented magic unheard of among their forefathers, and Musa has answered that his Lord knows best who brings guidance from Him, and that wrongdoers do not succeed. Pharaoh does not reply to Musa. He turns to the room. At-Tabari names that audience: the nobles of his people and their chiefs.",
            "bn": "ওয়া কালা ফিরআউনু ইয়া আইয়ুহাল মালাউ: আর ফেরাউন বলল, হে সভাসদগণ। দৃশ্যটি আসে ২৮:৩৬ ও ২৮:৩৭ আয়াতের পরে। মূসা (আঃ) স্পষ্ট নিদর্শন নিয়ে এসেছেন। দরবার সেগুলোকে বলেছে বানানো যাদু, বাপ-দাদার আমলে এমন কথা কেউ শোনেনি। মূসা জবাব দিয়েছেন, কে তাঁর কাছ থেকে হেদায়েত নিয়ে এসেছে, তা তাঁর রবই ভালো জানেন, আর জালিমরা সফল হয় না। ফেরাউন মূসাকে জবাব দেয় না। সে মুখ ফেরায় সভার দিকে। তাবারী এই শ্রোতাদের পরিচয় দেন: তার কওমের অভিজাত আর নেতৃস্থানীয় লোকেরা।"
          },
          {
            "en": "His first sentence is a claim about worship. At-Tabari paraphrases it: I know of no god for you other than me, that you should worship him and believe Musa's word that you and he have a Lord besides me. The Muyassar makes it explicit: no god other than me who deserves worship. Ibn Kathir sets the sentence beside 79:24, where Pharaoh gathered his people and cried aloud, I am your lord most high,; and beside 26:29, where he threatened Musa with prison if he took a god other than him.",
            "bn": "তার প্রথম বাক্যটিই ইবাদতের দাবি। তাবারী এর অর্থ খুলে বলেন এভাবে: আমি ছাড়া তোমাদের আর কোনো ইলাহ আছে বলে আমি জানি না, যার তোমরা ইবাদত করবে, আর মূসার এ কথা মেনে নেবে যে তোমাদের ও তার আমি ছাড়া অন্য এক রব আছেন। মুয়াসসার কথাটা স্পষ্ট করে: আমি ছাড়া ইবাদতের যোগ্য আর কোনো ইলাহ নেই। ইবন কাসীর বাক্যটিকে রাখেন ৭৯:২৪ আয়াতের পাশে। সেখানে ফেরাউন লোকদের জড়ো করে উঁচু গলায় ঘোষণা দিয়েছিল, আমিই তোমাদের সর্বোচ্চ রব। তিনি আরও আনেন ২৬:২৯ আয়াত, যেখানে সে মূসাকে হুমকি দেয়: আমাকে ছাড়া অন্য কাউকে ইলাহ মানলে তোমাকে কারাগারে পুরব।"
          }
        ]
      },
      {
        "h": {
          "en": "A Denial Dressed as Knowledge",
          "bn": "জ্ঞানের পোশাকে অস্বীকার"
        },
        "p": [
          {
            "en": "As-Sa'di hears irony in the wording. Pharaoh did not say, you have no god but me; he said, I have not known any for you. As-Sa'di calls this, with open sarcasm, Pharaoh's perfect scrupulousness, and explains why it worked. Among his people Pharaoh was the learned and excellent man: whatever he said was taken as the truth, and whatever he ordered, they obeyed. If there were a god other than me, runs as-Sa'di's paraphrase, I would have known of him.",
            "bn": "সা'দী শব্দচয়নে এক ধরনের বিদ্রূপ শুনতে পান। ফেরাউন বলেনি, আমি ছাড়া তোমাদের কোনো ইলাহ নেই। সে বলেছে, তোমাদের আর কোনো ইলাহ আছে বলে আমি জানি না। সা'দী খোলাখুলি ব্যঙ্গ করে একে বলেন ফেরাউনের পূর্ণ সাবধানতা। কৌশলটা কেন কাজ করল, তাও তিনি বলেন। কওমের চোখে ফেরাউনই ছিল জ্ঞানী ও শ্রেষ্ঠ মানুষ। সে যা বলত, তা-ই সত্য বলে ধরা হতো, আর যা হুকুম করত, লোকেরা তা মেনে চলত। সা'দীর ভাষায় তার কথার মর্ম: আমি ছাড়া আর কোনো ইলাহ থাকলে আমি অবশ্যই তা জানতাম।"
          },
          {
            "en": "The same reading explains the rest of the verse. A denial framed as I have not known leaves room for a god he simply has not met, and as-Sa'di says Pharaoh wanted to make the denial certain. The tower was to be that inquiry: we will put this suspicion to the test and show you that Musa lies. In as-Sa'di's summary, Pharaoh called Musa a liar, claimed to be a god, denied knowing the true God, and set about means to reach Musa's God. All of it, he says, was tarwij, passing off a falsehood as sound.",
            "bn": "আয়াতের বাকি অংশও এই পাঠে বোঝা যায়। আমি জানি না বলে অস্বীকার করলে একটা ফাঁক থেকে যায়: হয়তো এমন কোনো ইলাহ আছেন, যাঁর খবর সে পায়নি। সা'দী বলেন, ফেরাউন সেই অস্বীকারকে পাকা করতে চেয়েছিল। প্রাসাদটাই হবে সেই তদন্ত: এই ধারণা আমরা যাচাই করব, আর তোমাদের দেখিয়ে দেব মূসা মিথ্যা বলছে। সা'দীর সারকথায়, ফেরাউন মূসাকে মিথ্যাবাদী বলেছে, নিজেকে ইলাহ দাবি করেছে, সত্য ইলাহকে জানার কথা অস্বীকার করেছে, আর মূসার ইলাহের কাছে পৌঁছানোর উপায় খুঁজেছে। তাঁর মতে এর সবই ছিল তারবীজ, অর্থাৎ মিথ্যাকে খাঁটি বলে চালিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire Kindled on the Clay",
          "bn": "কাদামাটির উপর আগুন"
        },
        "p": [
          {
            "en": "Fa-awqid li ya Hamanu 'ala t-tin: so kindle for me, O Haman, upon the clay. The command names a fire and clay, not bricks; the commentators supply the product. At-Tabari glosses it as make me baked bricks, ajurr. He records Mujahid: upon the clods, so that it becomes fired brick; and Ibn Zayd: the fired clay is what they build with. Al-Qurtubi gives the same gloss, bake bricks for me, from Ibn Abbas, and al-Baghawi has it too.",
            "bn": "ফাআওকিদ লী ইয়া হামানু আলাত তীন: হে হামান, আমার জন্য কাদামাটির উপর আগুন জ্বালাও। হুকুমে আছে আগুন আর মাটি, ইটের নাম নেই। কী তৈরি হবে, তা তাফসীরকারেরা বলে দেন। তাবারীর ব্যাখ্যা: আমার জন্য পোড়ানো ইট বানাও, আরবিতে আজুর। তিনি মুজাহিদের কথা আনেন: মাটির ঢেলার উপর, যাতে তা পোড়া ইট হয়ে যায়। ইবন যায়দ বলেন, পোড়ানো মাটি দিয়েই তারা দালান তোলে। কুরতুবী ইবন আব্বাসের সূত্রে একই ব্যাখ্যা দেন: আমার জন্য ইট পোড়াও। বাগাভীতেও তা-ই।"
          },
          {
            "en": "The Muyassar reads the fire as hardening: light a fire upon the clay until it becomes firm. As-Sa'di says the clay was to be fired so that Pharaoh would have bricks of earthenware. For Ibn Kathir they are bricks for building the sarh. Ma'arif al-Qur'an gives a builder's reason. When Pharaoh planned a very tall palace, it says, he told Haman to have the bricks properly baked first, because half-baked bricks could not take the load of a tall building.",
            "bn": "মুয়াসসার আগুনের কাজ বলে মাটিকে শক্ত করা: কাদামাটির উপর আগুন জ্বালাও, যতক্ষণ না তা শক্ত হয়। সা'দী বলেন, মাটি পোড়ানো হবে, যাতে ফেরাউনের জন্য পোড়ামাটির ইট তৈরি হয়। ইবন কাসীরের মতে এ ইট সারহ বানানোর জন্য। মাআরিফুল কুরআন এর পেছনে নির্মাতার যুক্তি দেখায়। ফেরাউন যখন খুব উঁচু এক প্রাসাদ বানানোর পরিকল্পনা করল, তখন হামানকে বলল আগে ইট ভালো করে পুড়িয়ে নিতে। আধপোড়া ইট উঁচু দালানের ভার সইতে পারে না।"
          },
          {
            "en": "Several sources add a report about who did this first, and each marks it as a report. At-Tabari writes that it is mentioned, dhukira, that Pharaoh was the first to bake bricks and build with them. He supports it from Qatada, and from Ibn Jurayj, who says Pharaoh was the first to order brickmaking. Al-Qurtubi names Qatada for the same. Al-Baghawi introduces it with qila, it is said. Ma'arif al-Qur'an says some people have observed it. It is kept here as exactly that, a report, not a finding of history.",
            "bn": "কয়েকটি উৎস আরও একটি বর্ণনা যোগ করে: এ কাজ প্রথম কে করেছিল। প্রত্যেকেই তাকে বর্ণনা হিসেবেই চিহ্নিত করে। তাবারী লেখেন, যুকিরা, অর্থাৎ উল্লেখ করা হয়, যে ফেরাউনই প্রথম ইট পুড়িয়ে তা দিয়ে দালান বানিয়েছিল। এর পক্ষে তিনি কাতাদার কথা আনেন। আরও আনেন ইবন জুরাইজের কথা, যিনি বলেন ইট বানানোর হুকুম প্রথম দিয়েছিল ফেরাউন। কুরতুবীও কাতাদার নামে একই কথা বলেন। বাগাভী তা শুরু করেন কীলা দিয়ে, মানে বলা হয়। মাআরিফুল কুরআন বলে, কিছু লোক এমনটা লক্ষ করেছেন। এখানেও তা বর্ণনা হিসেবেই থাকল, ইতিহাসের প্রতিষ্ঠিত তথ্য হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Minister and the Sarh",
          "bn": "মন্ত্রী আর সুউচ্চ প্রাসাদ"
        },
        "p": [
          {
            "en": "The verse names Haman and gives him a task, and the commentaries fetched for it say little more about him. Ibn Kathir calls him Pharaoh's minister, the manager of his subjects and the adviser of his state. Al-Qurtubi and al-Baghawi both call him his wazir. None of them pauses on his history or his origins, and neither does this article. Haman's place beside Pharaoh and Qarun belongs to 40:24. The order to build returns at 40:36 and 40:37, which Ibn Kathir quotes here as the parallel passage.",
            "bn": "আয়াতটি হামানের নাম নেয় আর তাকে একটি কাজ দেয়। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো তার সম্পর্কে এর বেশি কিছু বলে না। ইবন কাসীর তাকে বলেন ফেরাউনের মন্ত্রী, প্রজাদের দেখভালকারী আর রাষ্ট্রের পরামর্শদাতা। কুরতুবী ও বাগাভী দুজনেই তাকে বলেন তার উজির। কেউই তার ইতিহাস বা উৎস নিয়ে থামেননি। এ লেখাও তা করছে না। ফেরাউন ও কারূনের পাশে হামানের অবস্থানের আলোচনা ৪০:২৪ আয়াতের। নির্মাণের হুকুম আবার আসে ৪০:৩৬ ও ৪০:৩৭ আয়াতে, যা ইবন কাসীর এখানে সমান্তরাল অংশ হিসেবে উদ্ধৃত করেন।"
          },
          {
            "en": "Fa-j'al li sarhan: and make for me a sarh. At-Tabari explains: build for me with the bricks a structure, and every building with a flat top is a sarh, like a palace. Al-Baghawi gives a high palace, and adds, under qila, a minaret. Ibn Kathir calls it the lofty, towering palace. The Muyassar says simply a high building. Its purpose is in the next words: la'alli atta'li'u ila ilahi Musa, so that I may look upon the God of Musa.",
            "bn": "ফাজআল লী সারহান: আর আমার জন্য একটি সারহ বানাও। তাবারীর ব্যাখ্যা: ইট দিয়ে আমার জন্য একটি ইমারত তোলো। যে দালানের মাথা সমতল, তাকেই সারহ বলে, যেমন প্রাসাদ। বাগাভী বলেন উঁচু প্রাসাদ, আর কীলা বলে যোগ করেন মিনারের কথা। ইবন কাসীর একে বলেন সুউচ্চ, আকাশছোঁয়া প্রাসাদ। মুয়াসসার শুধু বলে উঁচু ইমারত। কেন বানানো হবে, তা পরের শব্দগুলোতে: লাআল্লী আত্তালিউ ইলা ইলাহি মূসা, যাতে আমি মূসার ইলাহের দিকে উঁকি দিয়ে দেখতে পারি।"
          }
        ]
      },
      {
        "h": {
          "en": "Earnest Doubt, or a Known Lie?",
          "bn": "সত্যিকার সংশয়, নাকি জেনেশুনে মিথ্যা?"
        },
        "p": [
          {
            "en": "Did Pharaoh mean it? The readings differ. For Ibn Kathir the tower was built for the people: Pharaoh wanted to show his subjects that Musa was lying in claiming a god other than Pharaoh. For as-Sa'di, as above, the whole project was tarwij, staged for a court that would believe him. At-Tabari's paraphrase takes the words at face value: let me look at the God Musa worships and calls others to worship. The verse itself ends on wa-inni la-azunnuhu mina l-kadhibin: and I do think he is among the liars.",
            "bn": "ফেরাউন কি কথাটা সত্যিই বিশ্বাস করে বলেছিল? এ নিয়ে পাঠ ভিন্ন ভিন্ন। ইবন কাসীরের মতে প্রাসাদটা ছিল জনগণকে দেখানোর জন্য। ফেরাউন প্রজাদের দেখাতে চেয়েছিল, ফেরাউন ছাড়া অন্য ইলাহের দাবি করে মূসা মিথ্যা বলছে। সা'দীর কাছে, আগেই যেমন বলা হয়েছে, পুরো আয়োজনটাই তারবীজ, এমন এক দরবারের সামনে সাজানো নাটক, যারা তাকে বিশ্বাস করবেই। তাবারী কথাগুলোকে বাহ্যিক অর্থেই নেন: মূসা যাঁর ইবাদত করে আর অন্যদের যাঁর ইবাদতে ডাকে, আমি তাঁকে দেখতে চাই। আয়াত নিজে শেষ হয় এ কথায়: ওয়া ইন্নী লাআযুন্নুহু মিনাল কাযিবীন, আর আমার তো ধারণা সে মিথ্যাবাদীদের একজন।"
          },
          {
            "en": "Two readings of that ending stand apart. Al-Qurtubi says the zann here is doubt: Pharaoh disbelieved while doubting, though he had seen proofs that would not confuse anyone of sound nature. Earlier in the passage, after Ibn Abbas's report that forty years separated this saying from I am your lord most high (treated at 79:25), his text says the enemy of God lied: he knew he had a Lord who created him and his people, as 43:87 says, if you asked them who created them, they would say Allah. Ibn Kathir reads the other way: Pharaoh did not acknowledge that a Maker existed at all.",
            "bn": "আয়াতের এই শেষ কথাটির দুটি পাঠ আলাদা পথে যায়। কুরতুবী বলেন, এখানে যন্ন মানে সংশয়। ফেরাউন সন্দেহের মধ্যে থেকেই কুফরি করেছে, অথচ সে এমন প্রমাণ দেখেছিল, যা সুস্থ স্বভাবের কাউকে বিভ্রান্ত করে না। এর আগে একই আলোচনায় ইবন আব্বাসের বর্ণনা আসে যে এ কথা আর আমিই তোমাদের সর্বোচ্চ রব, এ দুয়ের মাঝে চল্লিশ বছরের ব্যবধান। সেই ব্যবধানের আলোচনা ৭৯:২৫ আয়াতে। তারপর তাঁর লেখায় আছে, আল্লাহর এই দুশমন মিথ্যা বলেছে। সে জানত, তার এক রব আছেন, যিনি তাকে আর তার কওমকে সৃষ্টি করেছেন। যেমন ৪৩:৮৭ আয়াত বলে: তাদের জিজ্ঞেস করলে কে তাদের সৃষ্টি করেছে, তারা অবশ্যই বলবে আল্লাহ। ইবন কাসীর পড়েন উল্টো দিকে: ফেরাউন কোনো স্রষ্টার অস্তিত্বই স্বীকার করত না।"
          },
          {
            "en": "On one reading Pharaoh knew better and performed a doubt for the crowd; on another the doubt was real but without excuse, since the signs were enough; on Ibn Kathir's he denied any Maker outright. The article takes no side between them. They meet on one point the verse states in its own order. The command to fire the clay and the verdict on Musa come in a single breath: I think he is among the liars is spoken before one brick has been baked.",
            "bn": "এক পাঠে ফেরাউন সত্যটা জানত, আর লোক দেখানোর জন্য সন্দেহের ভান করেছে। আরেক পাঠে সন্দেহটা সত্যিই ছিল, কিন্তু তার কোনো অজুহাত ছিল না, কারণ নিদর্শনই যথেষ্ট ছিল। ইবন কাসীরের পাঠে সে কোনো স্রষ্টাকেই মানত না। এ লেখা এগুলোর কোনো একটির পক্ষ নিচ্ছে না। তবে একটি জায়গায় সবাই মেলে, আর আয়াত তা নিজের বিন্যাসেই দেখিয়ে দেয়। মাটি পোড়ানোর হুকুম আর মূসা সম্পর্কে রায় এসেছে এক নিঃশ্বাসে। আমার ধারণা সে মিথ্যাবাদী, এ কথা বলা হয়ে গেছে একটা ইট পোড়ানোর আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Called a Lie",
          "bn": "কোন দাবিকে সে মিথ্যা বলল"
        },
        "p": [
          {
            "en": "What exactly was the lie? Ibn Kathir is precise. Pharaoh meant that Musa lied in saying there is a lord other than Pharaoh, not that he lied in saying God had sent him, because Pharaoh did not acknowledge the Maker to begin with. He cites 26:23, what is the Lord of the worlds, and 26:29, and closes: this is the view of Ibn Jarir, that is, at-Tabari. The English abridgement carries the same sentence: the issue was not whether Allah had sent Musa.",
            "bn": "মিথ্যাটা ঠিক কোন কথায়? ইবন কাসীর এ ব্যাপারে নিখুঁত। ফেরাউনের কথার অর্থ ছিল, ফেরাউন ছাড়া অন্য রব আছেন, এই দাবিতে মূসা মিথ্যা বলছে। আল্লাহ তাকে পাঠিয়েছেন, সে দাবিতে মিথ্যা বলছে, এমন অর্থ নয়। কারণ ফেরাউন গোড়াতেই স্রষ্টাকে স্বীকার করত না। তিনি উদ্ধৃত করেন ২৬:২৩, জগতসমূহের রব আবার কী, আর ২৬:২৯ আয়াত। শেষে বলেন, এটি ইবন জারীর অর্থাৎ তাবারীর মত। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: প্রশ্নটা এ নয় যে আল্লাহ মূসাকে পাঠিয়েছেন কি না।"
          },
          {
            "en": "At-Tabari's own gloss on this verse, draws the circle a little wider. He has Pharaoh suspect Musa of lying in saying that he has someone he worships in the heaven, that He supports him and gives him victory, and that it is He who sent him to us. Al-Baghawi likewise names both: Musa's claim that the earth and the creation have a god other than Pharaoh, and that Musa is His messenger. The sources overlap but do not match exactly, and the difference is left here as it stands.",
            "bn": "এ আয়াতে তাবারীর নিজের ব্যাখ্যা পরিধিটা একটু বড় করে। তাঁর ব্যাখ্যায় ফেরাউন মূসাকে মিথ্যাবাদী মনে করে তিনটি দাবিতে: আকাশে তার এক মাবুদ আছেন, যাঁর সে ইবাদত করে। সেই মাবুদ তাকে শক্তি দেন ও সাহায্য করেন। আর তিনিই তাকে আমাদের কাছে পাঠিয়েছেন। বাগাভীও দুটোরই উল্লেখ করেন: মূসার এ দাবি যে পৃথিবী আর সৃষ্টিকুলের ফেরাউন ছাড়া অন্য এক ইলাহ আছেন, আর মূসা তাঁর রাসূল। উৎসগুলো অনেকখানি মেলে, তবে হুবহু নয়। পার্থক্যটা এখানে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports of the Tower's End",
          "bn": "প্রাসাদের পরিণতির বর্ণনা"
        },
        "p": [
          {
            "en": "Behind the verse the commentators record a story, and they record it with care about its standing. At-Tabari writes that it was mentioned to us that Haman built the tower and Pharaoh climbed it. He then gives as-Suddi's account: when it was built, Pharaoh went up, ordered an arrow and shot it toward the sky, and it came back to him smeared with blood; he said, I have killed the God of Musa. At-Tabari closes the report with a glorification: exalted is Allah above what they say.",
            "bn": "আয়াতের পেছনে তাফসীরকারেরা একটি কাহিনি লিখে রেখেছেন, আর তার মান সম্পর্কে সতর্ক থেকেই লিখেছেন। তাবারী লেখেন, আমাদের কাছে উল্লেখ করা হয়েছে যে হামান প্রাসাদটা বানিয়েছিল আর ফেরাউন তার উপর উঠেছিল। তারপর তিনি সুদ্দীর বর্ণনা আনেন। প্রাসাদ তৈরি হলে ফেরাউন উপরে উঠল, একটা তীর আনতে বলল, আর আকাশের দিকে তা ছুড়ে মারল। তীরটা রক্তমাখা অবস্থায় তার কাছে ফিরে এল। সে বলল, আমি মূসার ইলাহকে মেরে ফেলেছি। তাবারী বর্ণনাটি শেষ করেন আল্লাহর পবিত্রতা ঘোষণা দিয়ে: তারা যা বলে, আল্লাহ তা থেকে বহু ঊর্ধ্বে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi carry a fuller account. Haman gathered workers, fifty thousand builders besides helpers in al-Qurtubi's qila, who baked bricks and plaster, sawed timber and struck nails, until the building rose higher than any since the heavens and earth were made. Then, in a report al-Qurtubi gives as ruwiya, it was narrated, Jibril struck it with his wing and broke it into three pieces, one falling on Pharaoh's army. Al-Qurtubi ends: Allah knows best whether that is sound. Al-Baghawi credits the account to the people of tafsir, and Ma'arif al-Qur'an relays it from al-Qurtubi.",
            "bn": "কুরতুবী ও বাগাভী আরও বিস্তারিত বর্ণনা দেন। হামান কারিগর জড়ো করল। কুরতুবী কীলা বলে সংখ্যা দেন, সাহায্যকারীদের বাদ দিয়েই পঞ্চাশ হাজার রাজমিস্ত্রি। তারা ইট আর চুন পোড়াল, কাঠ চেরাই করল, পেরেক ঠুকল। শেষে ইমারত এত উঁচু হলো যে আসমান-জমিন সৃষ্টির পর থেকে কোনো দালান অত উঁচুতে ওঠেনি। তারপর রুবিয়া, অর্থাৎ বর্ণিত আছে বলে কুরতুবী আনেন, জিবরাঈল ডানা দিয়ে আঘাত করে সেটাকে তিনটি টুকরো করে দিলেন। একটি টুকরো পড়ল ফেরাউনের সেনাদলের উপর। কুরতুবী শেষ করেন এ কথায়: এর বিশুদ্ধতা আল্লাহই ভালো জানেন। বাগাভী বর্ণনাটি তাফসীরবিদদের নামে দেন, আর মাআরিফুল কুরআন তা কুরতুবী থেকে উদ্ধৃত করে।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it, and the tower stories rest on the early commentators, not on any word of the Prophet ﷺ. What the Qur'an itself says comes in the next two verses. Pharaoh and his soldiers grew arrogant in the land without right and thought they would not be returned to Allah, so He seized him and his soldiers and cast them into the sea (28:39 and 28:40). Those verses say nothing of a tower. The account closes in the sea.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। প্রাসাদের কাহিনিগুলোর ভিত্তি প্রথম যুগের তাফসীরকারদের বর্ণনা, নবী ﷺ-এর কোনো বাণী নয়। কুরআন নিজে যা বলে, তা আসে পরের দুই আয়াতে। ফেরাউন ও তার সৈন্যরা দেশে অন্যায়ভাবে অহংকার করেছিল, আর ভেবেছিল তাদের আল্লাহর কাছে ফিরিয়ে নেওয়া হবে না। তাই আল্লাহ তাকে ও তার সৈন্যদের পাকড়াও করে সাগরে নিক্ষেপ করলেন (২৮:৩৯ ও ২৮:৪০)। সে দুই আয়াতে প্রাসাদের কোনো উল্লেখ নেই। কাহিনি শেষ হয় সাগরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds Made Light",
          "bn": "হালকা হয়ে যাওয়া বুদ্ধি"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment not on Pharaoh but on his audience. The wonder, he says, is these chiefs who claimed to be the great men of the kingdom and the managers of its affairs: how did this man play with their minds and make light of their judgement? His answer is their fisq, disobedience that had settled into a trait. Their religion was corrupted first, and the corruption of their minds followed. Ibn Kathir makes a related point through 43:54: he made his people light-minded, and they obeyed him.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন ফেরাউনকে দিয়ে নয়, তার শ্রোতাদের দিয়ে। তিনি বলেন, আশ্চর্যের ব্যাপার এই সভাসদরা। তারা নিজেদের রাজ্যের বড় মানুষ আর রাষ্ট্র পরিচালনার কর্তা বলে দাবি করত। অথচ এই লোকটা কীভাবে তাদের বুদ্ধি নিয়ে খেলল, তাদের বিবেচনাকে হালকা করে দিল? তাঁর উত্তর: তাদের ফিসক, এমন নাফরমানি যা তাদের স্থায়ী স্বভাবে পরিণত হয়েছিল। আগে তাদের দ্বীন নষ্ট হয়েছে, তারপর তার পিছু পিছু নষ্ট হয়েছে বুদ্ধি। ইবন কাসীর কাছাকাছি একটি কথা বলেন ৪৩:৫৪ আয়াত দিয়ে: সে তার কওমকে বোকা বানাল, আর তারা তার আনুগত্য করল।"
          },
          {
            "en": "This needs saying plainly. The verse describes one ruler and his court in the time of Musa (AS): what they said, and, in the verses after it, what the Qur'an says became of them. It licenses nothing against any present-day ruler, government, nation or living person, and it gives no one a warrant to brand anyone today a Pharaoh. Its lesson turns inward. As-Sa'di's remark is a warning about what happens to any mind once disobedience has settled in, and he answers it with a prayer, not with a verdict on others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মূসা (আঃ)-এর যুগের একজন শাসক আর তার দরবারের বর্ণনা দেয়: তারা কী বলেছিল, আর পরের আয়াতগুলোতে, কুরআনের ভাষায় তাদের কী পরিণতি হয়েছিল। বর্তমান কালের কোনো শাসক, সরকার, জাতি বা জীবিত কোনো মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কাউকে ফেরাউন বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এর শিক্ষা ভেতরের দিকে। সা'দীর কথা এক সতর্কবার্তা: নাফরমানি একবার স্থায়ী হয়ে বসলে যেকোনো মনের কী দশা হয়। আর তিনি এর জবাব দেন দোয়া দিয়ে, অন্যদের উপর রায় দিয়ে নয়।"
          },
          {
            "en": "His prayer echoes 3:8. We ask You, O Allah, for firmness in faith, that You not let our hearts swerve after You have guided us, and that You grant us mercy from Yourself; You are the Bestower. A court accepted a claim no sound mind should have accepted, because it came from the man at the top, and a tower was ordered to make a refusal look like a search. The reader's question is smaller and closer: whose word do I let decide what I believe, and what am I building to avoid a truth I have already been shown?",
            "bn": "তাঁর দোয়ায় ৩:৮ আয়াতের প্রতিধ্বনি: হে আল্লাহ, আমরা আপনার কাছে ঈমানের উপর অবিচল থাকার তাওফীক চাই। হেদায়েত দেওয়ার পর আমাদের অন্তরকে বাঁকা করবেন না, আর নিজের পক্ষ থেকে আমাদের রহমত দান করুন। নিশ্চয়ই আপনি মহাদাতা। একটা দরবার এমন দাবি মেনে নিয়েছিল, যা কোনো সুস্থ বুদ্ধি মানতে পারে না, শুধু এ কারণে যে কথাটা এসেছিল সবার উপরের মানুষটির মুখ থেকে। আর অস্বীকারকে অনুসন্ধানের চেহারা দিতে হুকুম হয়েছিল এক প্রাসাদের। পাঠকের প্রশ্নটা ছোট, কিন্তু কাছের। কার কথাকে আমি আমার বিশ্বাস ঠিক করতে দিই? আর যে সত্য আমাকে আগেই দেখানো হয়েছে, তা এড়াতে আমি কী গড়ে তুলছি?"
          }
        ]
      }
    ]
  },
  "28:39": {
    "sections": [
      {
        "h": {
          "en": "Two Clauses Before the Sea",
          "bn": "সমুদ্রের আগে দুটি কথা"
        },
        "p": [
          {
            "en": "The preceding verse ends with Pharaoh ordering Haman to fire clay for a tower and calling Musa (AS) a liar (28:38). The next opens with the seizure: 'So We took him and his soldiers and threw them into the sea. So see how was the end of the wrongdoers' (28:40). Between them stand twelve Arabic words that narrate no event. Wa-stakbara huwa wa-junuduhu fi l-ardi bi-ghayri l-haqqi wa-zannu annahum ilayna la yurja'un: and he was arrogant, he and his soldiers, in the land, without right, and they thought that they would not be returned to Us.",
            "bn": "আগের আয়াত শেষ হয়েছে ফেরাউনের হুকুমে। হামান যেন মাটি পুড়িয়ে তার জন্য মিনার গড়ে দেয়, আর মূসা (আঃ) নাকি মিথ্যাবাদী (২৮:৩৮)। পরের আয়াত শুরু হয় পাকড়াও দিয়ে: ‘কাজেই আমি তাকে ও তার বাহিনীকে পাকড়াও করলাম, অতঃপর তাদেরকে সমুদ্রে নিক্ষেপ করলাম। এখন দেখ, যালিমদের পরিণতি কী হয়েছিল’ (২৮:৪০)। হুকুম আর সমুদ্রের মাঝখানে বারোটি আরবি শব্দ, যাতে কোনো ঘটনার বিবরণ নেই। ওয়াসতাকবারা হুয়া ওয়া জুনূদুহু ফিল আরদি বিগাইরিল হাক্কি ওয়া যান্নূ আন্নাহুম ইলাইনা লা ইউরজাঊন: সে ও তার বাহিনী দেশে অন্যায়ভাবে অহংকার করেছিল, আর তারা ভেবেছিল যে, আমার কাছে তাদের ফিরিয়ে আনা হবে না।"
          },
          {
            "en": "The verse has two clauses: how they stood in the land, and what they thought about the end. The first is conduct and the second a belief, joined by a plain wa, and. Musa's words in 28:37 end on 'Indeed, wrongdoers do not succeed', and 28:40 closes on 'the end of the wrongdoers'. This verse fills the space between warning and outcome, and this article stays there: the tower belongs to 28:38, the sea to 28:40, and the leaders inviting to the Fire to 28:41 and 28:42.",
            "bn": "আয়াতের দুটি অংশ। প্রথম অংশ জানায়, দেশে তারা কীভাবে চলত। দ্বিতীয় অংশ জানায়, শেষ পরিণাম নিয়ে তারা কী ভাবত। প্রথমটা আচরণ, দ্বিতীয়টা বিশ্বাস, আর আয়াত দুটোকে জুড়েছে সাদামাটা ‘ওয়া’ (এবং) দিয়ে। ২৮:৩৭ আয়াতে মূসা (আঃ)-এর কথা শেষ হয়েছিল এভাবে: ‘যালিমরা কক্ষনো সাফল্য লাভ করবে না।’ আর ২৮:৪০ শেষ হয় ‘যালিমদের পরিণতি’ দিয়ে। সেই সতর্কবাণী আর তার ফলের মাঝের ফাঁকটুকু এই আয়াত ভরে দেয়। এ লেখাও সেই ফাঁকেই থাকবে। মিনারের আলোচনা ২৮:৩৮-এর, সমুদ্রের আলোচনা ২৮:৪০-এর, আর জাহান্নামের দিকে ডাকা নেতাদের আলোচনা ২৮:৪১ ও ২৮:৪২-এর।"
          }
        ]
      },
      {
        "h": {
          "en": "He First, Then His Soldiers",
          "bn": "আগে সে, তারপর তার বাহিনী"
        },
        "p": [
          {
            "en": "The first verb, istakbara, is singular, and its subject is Pharaoh. Then comes huwa, he, and after it wa-junuduhu, and his soldiers. The second verb, zannu, they thought, is plural. Al-Qurtubi's gloss follows the same shape. He explains istakbara as ta'azzama, he held himself great, then explains 'he and his soldiers' with the plural ta'azzamu: they held themselves too great for faith in Musa. At-Tabari and al-Muyassar name Pharaoh and his soldiers together from their first words, and as-Sa'di writes his whole comment in the plural: istakbaru, they were arrogant.",
            "bn": "প্রথম ক্রিয়া ‘ইসতাকবারা’ একবচন, তার কর্তা ফেরাউন। তারপর আসে ‘হুয়া’, সে। তার পরে ‘ওয়া জুনূদুহু’, আর তার বাহিনী। দ্বিতীয় ক্রিয়া ‘যান্নূ’, তারা ভেবেছিল, বহুবচন। কুরতুবীর ব্যাখ্যাও এই গড়ন মেনে চলে। ইসতাকবারার অর্থ তিনি করেন ‘তাআযযামা’, সে নিজেকে বড় ভাবল। তারপর ‘সে ও তার বাহিনী’ বোঝাতে আনেন বহুবচন ‘তাআযযামূ’: মূসা (আঃ)-এর প্রতি ঈমান আনার চেয়ে তারা নিজেদের বড় ভাবল। তাবারী আর মুয়াসসার প্রথম কথাতেই ফেরাউন ও তার বাহিনীকে একসঙ্গে ধরেন। আর সা'দী পুরো ব্যাখ্যাই লেখেন বহুবচনে: ‘ইসতাকবারূ’, তারা অহংকার করল।"
          },
          {
            "en": "The soldiers are not new to the surah. In 28:6 Allah would show 'Pharaoh and Haman and their soldiers' what they had feared; 28:8 says that 'Pharaoh and Haman and their soldiers were deliberate sinners'; and 28:40 takes 'him and his soldiers' into the sea together. Each time the Qur'an counts them with him. Whatever their share in the orders, the arrogance and the false belief about the return are ascribed to them as much as to him; the verse does not pause to separate the man who commanded from those who obeyed.",
            "bn": "সূরায় এই বাহিনী নতুন নয়। ২৮:৬ আয়াতে আল্লাহ ‘ফেরাউন, হামান ও তাদের সৈন্য বাহিনীকে’ সেই জিনিস দেখিয়ে দিতে চেয়েছেন, যার আশঙ্কা তারা করত। ২৮:৮ বলে, ‘ফেরাউন, হামান ও তাদের বাহিনীর লোকেরা তো ছিল অপরাধী।’ আর ২৮:৪০ ‘তাকে ও তার বাহিনীকে’ একসঙ্গে সমুদ্রে নিয়ে যায়। প্রতিবারই কুরআন তাদের গুনেছে তার সঙ্গে। হুকুম দেওয়ায় তাদের ভাগ যতটুকুই থাকুক, এ আয়াতে অহংকার আর ফেরা নিয়ে ভুল ধারণা, দুটোই যতটা তার, ততটা তাদেরও। কে হুকুম দিল আর কে তা মানল, সেই ভাগাভাগি করতে আয়াত এখানে থামে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Great to Believe",
          "bn": "ঈমানের চেয়ে নিজেকে বড় ভাবা"
        },
        "p": [
          {
            "en": "Arrogant against what? At-Tabari answers first with a place, then with an object. Pharaoh and his soldiers held themselves too great, in the land of Egypt, to believe Musa and follow him in what he called them to: the tawhid of Allah and the acknowledgement of servanthood to Him. Al-Muyassar keeps nearly the same words but renders istakbara as ista'la, rose high. That verb shares its root, '-l-w, with 'ala in 28:4, 'Indeed, Pharaoh exalted himself in the land', the line that opens the whole story and ends, 'Indeed, he was of the corrupters.'",
            "bn": "অহংকার কীসের বিরুদ্ধে? তাবারী আগে জায়গার কথা বলেন, তারপর বিষয়ের। ফেরাউন ও তার বাহিনী মিসর দেশে নিজেদের এত বড় ভাবল যে, মূসা (আঃ)-কে সত্য বলে মানতে আর তাঁর ডাকে সাড়া দিতে রাজি হল না। সেই ডাক ছিল আল্লাহর তাওহীদের দিকে, তাঁর বান্দা হওয়ার স্বীকৃতির দিকে। মুয়াসসারের কথাও প্রায় একই, তবে ইসতাকবারার জায়গায় সেখানে আছে ‘ইসতা'লা’, উঁচুতে চড়ে বসল। এ ক্রিয়ার ধাতু আইন-লাম-ওয়াও, আর ২৮:৪ আয়াতের ‘আলা’ শব্দের ধাতুও তা-ই: ‘ফেরাউন দেশে উদ্ধত হয়ে গিয়েছিল।’ এই আয়াত দিয়েই পুরো কাহিনির শুরু, আর তার শেষ কথা: ‘সে ছিল ফাসাদ সৃষ্টিকারী।’"
          },
          {
            "en": "Ibn Kathir names conduct rather than an object: taghaw wa-tajabbaru, they transgressed and acted as tyrants, and they multiplied corruption in the land. As-Sa'di names two objects. They were arrogant over Allah's servants, whom they made taste the worst of punishment, samuhum su'a l-'adhab, the Qur'an's own phrase in 2:49 for what Pharaoh's people did to the Children of Israel. And they were arrogant over Allah's messengers and the signs they brought, which they denied, claiming that what they themselves were on was higher and better.",
            "bn": "ইবন কাসীর বিষয়ের বদলে আচরণের নাম বলেন: ‘তাগাও ওয়া তাজাব্বারূ’, তারা সীমা ছাড়াল, জবরদস্তি চালাল, আর দেশে ফাসাদ বাড়িয়ে তুলল। সা'দী দুটি বিষয়ের নাম করেন। তারা অহংকার করেছিল আল্লাহর বান্দাদের উপর, যাদের তারা নিকৃষ্ট শাস্তির স্বাদ দিত: ‘সামূহুম সূআল আযাব’। বনী ইসরাঈলের উপর ফেরাউন গোষ্ঠীর জুলুম বোঝাতে কুরআন ২:৪৯ আয়াতে নিজেই এই কথা বলেছে। আবার তারা অহংকার করেছিল আল্লাহর রাসূলদের আর তাঁদের আনা নিদর্শনের উপর। সেগুলোকে মিথ্যা বলল, আর দাবি করল, তারা নিজেরা যার উপর আছে, সেটাই বেশি উঁচু, বেশি উত্তম।"
          },
          {
            "en": "Set side by side, the answers widen the verse rather than compete over it. For at-Tabari, al-Muyassar and al-Qurtubi the arrogance is the refusal of a message; for Ibn Kathir it is a way of ruling, heavy-handed and corrupting; as-Sa'di holds both, arrogance over Allah's servants and over His messengers and their signs. None of the five contradicts another, and the verse's wording leaves room for all of it: arrogance in the land takes in what was done to its people as well as what was said to Musa.",
            "bn": "পাশাপাশি রাখলে বোঝা যায়, এই উত্তরগুলো একে অপরের সঙ্গে লড়ে না, বরং আয়াতের পরিধি বাড়ায়। তাবারী, মুয়াসসার ও কুরতুবীর কাছে এই অহংকার এক বার্তাকে প্রত্যাখ্যান। ইবন কাসীরের কাছে তা শাসনের এক ধরন, যা জোর খাটায় আর ফাসাদ ছড়ায়। সা'দী একই ব্যাখ্যায় দুটোকেই ধরেন: আল্লাহর বান্দাদের উপর অহংকার, আর তাঁর রাসূল ও তাঁদের নিদর্শনের উপর অহংকার। পাঁচজনের কেউ অন্যজনকে খণ্ডন করেন না। আয়াতের শব্দে সবটারই জায়গা আছে। দেশে অহংকারের মধ্যে পড়ে দেশের মানুষের সঙ্গে যা করা হয়েছে তা-ও, আর মূসা (আঃ)-কে যা বলা হয়েছে তা-ও।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stand With No Proof",
          "bn": "দলিল ছাড়া দাঁড়িয়ে থাকা"
        },
        "p": [
          {
            "en": "Bi-ghayri l-haqq, without right, gets two glosses. At-Tabari reads it as conduct: ta'addiyan wa-'utuwwan 'ala rabbihim, transgressing and acting insolently against their Lord. Al-Qurtubi gives bi-l-'udwan, by aggression, and then a sharper gloss: he had no proof to push back what Musa had brought. Al-Qurtubi does not cite 28:36 here, but the surah's own account fits his words. What they set against clear signs was a label and an appeal to their fathers: 'This is not except invented magic, and we have not heard of this among our forefathers' (28:36).",
            "bn": "‘বিগাইরিল হাক্ক’, অন্যায়ভাবে, অধিকার ছাড়া। এর দুটি ব্যাখ্যা পাওয়া যায়। তাবারী একে আচরণ হিসেবে পড়েন: ‘তাআদ্দিয়ান ওয়া উতুওয়ান আলা রব্বিহিম’, নিজেদের রবের বিরুদ্ধে সীমালঙ্ঘন আর ঔদ্ধত্য। কুরতুবী প্রথমে বলেন ‘বিল-উদওয়ান’, আগ্রাসন দিয়ে। তারপর দেন আরও ধারালো ব্যাখ্যা: মূসা (আঃ) যা নিয়ে এসেছিলেন, তা ঠেকানোর মতো কোনো দলিল ফেরাউনের হাতে ছিল না। কুরতুবী এখানে ২৮:৩৬ আয়াতের কথা তোলেননি, তবে সূরার নিজের বর্ণনা তাঁর কথার সঙ্গে মেলে। সুস্পষ্ট নিদর্শনের জবাবে তারা দিয়েছিল একটা তকমা আর বাপদাদার দোহাই: ‘এতো অলীক যাদু মাত্র, আমাদের পূর্বপুরুষদের যামানায় এ সবের কথা তো শুনিনি’ (২৮:৩৬)।"
          },
          {
            "en": "The words recur elsewhere in the Qur'an. Of 'Ad it says, 'they were arrogant upon the earth without right and said, \"Who is greater than us in strength?\"' (41:15). On the Day, those exposed to the Fire are told they are repaid 'because you were arrogant upon the earth without right' (46:20). Each time, arrogance in the land and 'without right' come as a single phrase. In the case of 'Ad a boast of strength follows it; in Pharaoh's, the soldiers are named inside it.",
            "bn": "কুরআনের অন্য জায়গাতেও এই কথাগুলো ফিরে আসে। আদ জাতি সম্পর্কে: ‘দুনিয়াতে তারা না-হক অহংকার করেছিল, আর বলেছিল- আমাদের চেয়ে বেশি শক্তিশালী আর কে আছে?’ (৪১:১৫)। আর সেই দিন জাহান্নামের সামনে হাজির করা লোকদের বলা হবে, তাদের এই প্রতিফল ‘কেননা তোমরা দুনিয়াতে অন্যায়ভাবে অহঙ্কার করেছিলে’ (৪৬:২০)। প্রতিবারই দেশে বা দুনিয়াতে অহংকার আর ‘অন্যায়ভাবে’ আসে একসঙ্গে, একটিমাত্র বাক্যাংশে। আদের বেলায় এর পরেই আসে শক্তির বড়াই। ফেরাউনের বেলায় এর ভেতরেই আছে তার বাহিনীর নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoned, Fancied, or Believed",
          "bn": "হিসাব, কল্পনা, না বিশ্বাস"
        },
        "p": [
          {
            "en": "Then the second clause, wa-zannu annahum ilayna la yurja'un. The commentators gloss zann with three different verbs. At-Tabari and al-Muyassar use hasibu, they reckoned: that after their deaths they would not be raised. Al-Qurtubi uses tawahhamu, they fancied: that there was no ma'ad, no return, and no ba'th, no raising. Ibn Kathir uses i'taqadu, they held it as belief: that there was no ma'ad and no qiyama, no Resurrection. The verbs differ in weight, from a reckoning to a fancy to a settled conviction, but none of them argues over the choice.",
            "bn": "এরপর দ্বিতীয় অংশ: ‘ওয়া যান্নূ আন্নাহুম ইলাইনা লা ইউরজাঊন’। ‘যান্ন’ বোঝাতে তাফসীরকারেরা তিনটি আলাদা ক্রিয়া ব্যবহার করেন। তাবারী আর মুয়াসসার বলেন ‘হাসিবূ’, তারা হিসাব কষে ধরে নিল যে মৃত্যুর পর তাদের আর ওঠানো হবে না। কুরতুবী বলেন ‘তাওয়াহহামূ’, তারা কল্পনা করল যে মাআদ, মানে ফিরে যাওয়া, নেই, আর বা'স, মানে পুনরুত্থান, নেই। ইবন কাসীর বলেন ‘ই'তাকাদূ’, তারা বিশ্বাস করে বসল যে মাআদ নেই, কিয়ামত নেই। তিন ক্রিয়ার ওজন তিন রকম: কোথাও হিসাব, কোথাও কল্পনা, কোথাও পাকা বিশ্বাস। তবু শব্দ বাছাই নিয়ে তাঁদের কেউ তর্ক করেন না।"
          },
          {
            "en": "At-Tabari spells out what that belief took away: no raising after death, no reward, no punishment. 'Fa-rakibu ahwa'ahum', he says, so they rode their desires, not knowing that Allah was watching for them, lahum bi-l-mirsad, and would repay them for their foul deeds. Ibn Kathir, on the same verse, cites 89:13 and 89:14: 'So your Lord poured upon them a scourge of punishment. Indeed, your Lord is in observation.' At-Tabari's word, mirsad, is the word on which 89:14 closes. One commentator paraphrases and the other cites, and both reach for the same image.",
            "bn": "এই বিশ্বাস তাদের কাছ থেকে কী কেড়ে নিয়েছিল, তাবারী তা খুলে বলেন। মৃত্যুর পর ওঠা নেই, পুরস্কার নেই, শাস্তি নেই। তাঁর ভাষায়: ‘ফা-রাকিবূ আহওয়াআহুম’, তাই তারা খেয়ালখুশির পিঠে চড়ে বসল। তারা জানত না যে আল্লাহ তাদের উপর সতর্ক দৃষ্টি রেখে আছেন (লাহুম বিল-মিরসাদ), আর তাদের জঘন্য কাজের প্রতিফল তিনি দেবেনই। ইবন কাসীর এই আয়াতেই উদ্ধৃত করেন ৮৯:১৩ ও ৮৯:১৪: ‘অতঃপর তোমার প্রতিপালক তাদের উপর শাস্তির চাবুক হানলেন। তোমার প্রতিপালক অবশ্যই সতর্ক দৃষ্টি রাখছেন।’ তাবারীর শব্দ ‘মিরসাদ’ দিয়েই ৮৯:১৪ শেষ হয়। একজন নিজের ভাষায় বলেন, অন্যজন আয়াত তুলে আনেন, আর দুজনেই পৌঁছান একই ছবিতে।"
          },
          {
            "en": "The Qur'an puts the same thought as a question in 23:115: 'Then did you think that We created you uselessly and that to Us you would not be returned?' The verb there is hasibtum, the very verb at-Tabari and al-Muyassar use to explain zann in this verse, and ilayna la turja'un differs from this verse's ending only in speaking to 'you'. In 23:115 the denial of return comes paired with a second error: the thought that life was created 'abathan, for nothing.",
            "bn": "এই একই ভাবনাকে কুরআন ২৩:১১৫ আয়াতে প্রশ্নের আকারে রেখেছে: ‘তোমরা কি ভেবেছিলে যে, আমি তোমাদেরকে তামাশার বস্তু হিসেবে সৃষ্টি করেছি আর তোমাদেরকে আমার কাছে ফিরিয়ে আনা হবে না?’ সেখানে ক্রিয়াটি ‘হাসিবতুম’, ঠিক সেই ক্রিয়া, যা দিয়ে তাবারী আর মুয়াসসার এ আয়াতের ‘যান্ন’ বুঝিয়েছেন। আর ‘ইলাইনা লা তুরজাঊন’ এ আয়াতের শেষাংশ থেকে আলাদা কেবল এক জায়গায়: সেখানে কথা বলা হচ্ছে সরাসরি ‘তোমাদের’ সঙ্গে। ২৩:১১৫ আয়াতে ফেরা অস্বীকারের পাশে আরেকটি ভুলও জোড়া আছে: জীবন নাকি সৃষ্টি হয়েছে ‘আবাসান’, অনর্থক।"
          }
        ]
      },
      {
        "h": {
          "en": "Return, or Be Brought Back",
          "bn": "ফিরে আসা, না ফিরিয়ে আনা"
        },
        "p": [
          {
            "en": "The last word has two readings. Al-Baghawi reports that Nafi', Hamza, al-Kisa'i and Ya'qub read la yarji'un, with fatha on the ya and kasra on the jim: they would not return. The rest read la yurja'un, with damma on the ya and fatha on the jim: they would not be returned. Al-Qurtubi gives the same division, adds Ibn Muhaysin, Shayba and Humayd to the first group, and describes the first reading as active and the second as passive. He also records that Abu 'Ubayd chose the passive and Abu Hatim the active.",
            "bn": "শেষ শব্দটির দুটি কিরাআত আছে। বাগাভী জানান, নাফি', হামযা, কিসাঈ ও ইয়াকূব পড়েছেন ‘লা ইয়ারজিঊন’, ইয়া-তে যবর আর জীমে যের দিয়ে: তারা ফিরে আসবে না। বাকিরা পড়েছেন ‘লা ইউরজাঊন’, ইয়া-তে পেশ আর জীমে যবর দিয়ে: তাদের ফিরিয়ে আনা হবে না। কুরতুবীও একই ভাগ দেখান, আর প্রথম দলে যোগ করেন ইবন মুহাইসিন, শাইবা ও হুমাইদকে। তিনি বলেন, প্রথম পাঠে কাজটা তাদের নিজেদের, দ্বিতীয় পাঠে কাজটা তাদের উপর ঘটে, কর্তার নাম ছাড়া। তিনি এটাও জানান যে আবূ উবাইদ বেছে নিয়েছেন দ্বিতীয় পাঠ, আর আবূ হাতিম প্রথমটি।"
          },
          {
            "en": "The two readings state one denial from two sides: in the first they deny that they would go back to Allah, in the second that anyone would bring them back. Neither al-Baghawi nor al-Qurtubi states a preference of his own, and this article keeps both. In either reading the verse speaks of Pharaoh as 'he', then ends in Allah's own voice, ilayna, to Us, and 28:40 stays in that voice: 'So We took him.' The return they denied is named by the One they would return to.",
            "bn": "দুই কিরাআত একই অস্বীকারকে দুই দিক থেকে বলে। প্রথমটিতে তারা অস্বীকার করে যে নিজেরা আল্লাহর কাছে ফিরে যাবে, দ্বিতীয়টিতে অস্বীকার করে যে কেউ তাদের ফিরিয়ে নেবে। বাগাভী বা কুরতুবী কেউই নিজের পছন্দ জানাননি, এ লেখাও দুটোকেই রাখছে। যে পাঠই ধরুন, আয়াত ফেরাউনকে ‘সে’ বলে শুরু হয়, আর শেষ হয় আল্লাহর নিজের কণ্ঠে: ‘ইলাইনা’, আমার কাছে। ২৮:৪০ আয়াতও সেই কণ্ঠেই চলে: ‘কাজেই আমি তাকে... পাকড়াও করলাম।’ যে ফেরাকে তারা অস্বীকার করেছিল, তার কথা বলছেন তিনিই, যাঁর কাছে তাদের ফিরতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Their Daring Came From",
          "bn": "দুঃসাহস এল কোথা থেকে"
        },
        "p": [
          {
            "en": "As-Sa'di ties the two clauses together. On 'they thought that they would not be returned to Us' he writes: fa-li-dhalika tajarra'u, that is why they dared; had they known, or even supposed, that they would return to Allah, what came from them would not have come. On his reading the second clause is the ground of the first. The arrogance in the land stands on the belief that there is no return, and a mere supposition of return would have been enough to stop it. At-Tabari's 'so they rode their desires' draws the same line from the other end.",
            "bn": "সা'দী আয়াতের দুই অংশকে এক সুতোয় বাঁধেন। ‘তারা ভেবেছিল, আমার কাছে তাদের ফিরিয়ে আনা হবে না’, এর ব্যাখ্যায় তিনি লেখেন: ‘ফা-লিযালিকা তাজাররাঊ’, এ কারণেই তারা এত দুঃসাহস দেখিয়েছিল। তারা যদি জানত, এমনকি শুধু ধারণাও করত যে আল্লাহর কাছে ফিরতে হবে, তবে তাদের হাতে যা ঘটেছে তা ঘটত না। তাঁর পাঠে দ্বিতীয় অংশটাই প্রথম অংশের ভিত। দেশে অহংকার দাঁড়িয়ে আছে এই বিশ্বাসের উপর যে, ফেরা নেই। ফেরার নিছক একটা ধারণাও তা থামিয়ে দিতে যথেষ্ট ছিল। তাবারীর ‘তাই তারা খেয়ালখুশির পিঠে চড়ে বসল’ একই রেখা টানে উল্টো প্রান্ত থেকে।"
          },
          {
            "en": "Musa (AS) named the same pair himself, in answer to Pharaoh. When Pharaoh said, 'Let me kill Moses and let him call upon his Lord' (40:26), Musa replied: 'Indeed, I have sought refuge in my Lord and your Lord from every arrogant one who does not believe in the Day of Account' (40:27). In that sentence the arrogant man and the denier of the Day are a single person. What as-Sa'di draws out of this verse, a prophet said to Pharaoh's face, and the Qur'an kept both.",
            "bn": "মূসা (আঃ) নিজেই এই জোড়ার কথা বলেছিলেন, ফেরাউনের জবাবে। ফেরাউন যখন বলল, ‘ছেড়ে দাও আমাকে, আমি মূসাকে হত্যা করব, ডাকুক সে তার রব্বকে’ (৪০:২৬), মূসা (আঃ) বললেন: ‘আমি আমার ও তোমাদের প্রতিপালকের আশ্রয় গ্রহণ করছি সকল দাম্ভিক অহংকারীদের হতে, যারা বিচার দিবসে বিশ্বাস করে না’ (৪০:২৭)। সেই বাক্যে অহংকারী আর বিচার দিবস অস্বীকারকারী একই মানুষ। সা'দী এ আয়াত থেকে যা বের করে আনেন, একজন নবী তা ফেরাউনের মুখের উপরই বলে দিয়েছিলেন। আর কুরআন দুটো কথাই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride Weighed in a Heart",
          "bn": "অন্তরে মাপা অহংকার"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. A general narration, which none of them connects to this verse, defines pride itself. Muslim records it in his Sahih (91) from 'Abdullah ibn Mas'ud (RA), that the Messenger of Allah ﷺ said: 'He who has in his heart the weight of a mustard seed of pride shall not enter Paradise. A person (amongst his hearers) said: Verily a person loves that his dress should be fine, and his shoes should be fine. He (the Holy Prophet) remarked: Verily, Allah is Graceful and He loves Grace. Pride is disdaining the truth (out of self-conceit) and contempt for the people.'",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা অহংকারের সংজ্ঞা দেয়, যাকে তাঁদের কেউই এ আয়াতের সঙ্গে জোড়েননি। মুসলিম তাঁর সহীহ গ্রন্থে (৯১) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেছেন, রাসূলুল্লাহ ﷺ বলেছেন: ‘যার অন্তরে অণু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না।’ এক ব্যক্তি বলল, ‘মানুষ তো চায় তার পোশাক সুন্দর হোক, তার জুতা সুন্দর হোক।’ তিনি বললেন, ‘আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হল সত্যকে দম্ভভরে প্রত্যাখ্যান করা আর মানুষকে তুচ্ছ জ্ঞান করা।’ (আমাদের অনুবাদ)"
          },
          {
            "en": "Set beside as-Sa'di's comment, the definition falls into the same two parts. Disdaining the truth answers to the arrogance he names over Allah's messengers and their signs, and contempt for the people to the arrogance over Allah's servants. The pairing is ours, not his. It needs saying plainly that this verse describes Pharaoh and his soldiers in the time of Musa (AS). The soldiers are named with him, but the verse licenses no verdict on any army, state or people today, and gives no one a warrant to call anyone living Pharaoh or his soldiers.",
            "bn": "সা'দীর ব্যাখ্যার পাশে রাখলে সংজ্ঞাটি একই দুই ভাগে ভাগ হয়ে যায়। সত্যকে প্রত্যাখ্যান মেলে আল্লাহর রাসূল আর তাঁদের নিদর্শনের উপর অহংকারের সঙ্গে, যার কথা তিনি বলেছেন। মানুষকে তুচ্ছ করা মেলে আল্লাহর বান্দাদের উপর অহংকারের সঙ্গে। এই জোড়া আমাদের মেলানো, সা'দীর নয়। আরেকটি কথা সোজাসুজি বলা দরকার। এ আয়াত মূসা (আঃ)-এর যুগের ফেরাউন ও তার বাহিনীর বর্ণনা। বাহিনীর নাম তার সঙ্গেই এসেছে, কিন্তু আজকের কোনো সেনাবাহিনী, রাষ্ট্র বা জাতির উপর আয়াতটি কোনো রায় দেয় না। আজ বেঁচে থাকা কাউকে ফেরাউন বা তার সৈন্য বলে দাগিয়ে দেওয়ার অনুমতিও কাউকে দেয় না।"
          },
          {
            "en": "What remains is a question for the reader, and as-Sa'di's line frames it. If even a supposition of return would have held them back, then the words believers say when disaster strikes, 'Indeed we belong to Allah, and indeed to Him we will return' (2:156), are more than words for a loss. They affirm the very thing this verse says Pharaoh and his soldiers denied. Near the surah's end, 28:83 gives the home of the Hereafter 'to those who do not desire exaltedness upon the earth or corruption'. Where am I living as though I will not be returned?",
            "bn": "বাকি থাকে পাঠকের জন্য একটা প্রশ্ন, আর সা'দীর কথাই তার কাঠামো দেয়। ফেরার নিছক ধারণাও যদি তাদের থামিয়ে দিতে পারত, তবে বিপদে পড়ে মুমিনরা যে কথা বলেন, ‘আমরা আল্লাহরই আর আমরা তাঁরই দিকে প্রত্যাবর্তনকারী’ (২:১৫৬), তা শুধু শোকের বুলি নয়। এ আয়াত বলছে ফেরাউন ও তার বাহিনী ঠিক যে জিনিস অস্বীকার করেছিল, এই কথা সেটাকেই স্বীকার করে। সূরার শেষ দিকে ২৮:৮৩ আখিরাতের ঘর রেখেছে ‘তাদের জন্য যারা পৃথিবীর বুকে ঔদ্ধত্য প্রকাশ ও বিপর্যয় সৃষ্টি করতে চায় না’। আমি কোথায় এমনভাবে চলছি, যেন আমাকে ফিরিয়ে আনা হবে না?"
          }
        ]
      }
    ]
  },
  "28:41-42": {
    "sections": [
      {
        "h": {
          "en": "The Verdict After the Sea",
          "bn": "সমুদ্রের পরের রায়"
        },
        "p": [
          {
            "en": "In the previous verse the sea has just closed over Pharaoh and his armies, and a reader might expect the account to rest there: the tyrant is dead and the lesson is drawn. Instead these two verses press on past the drowning and hand down a verdict that outlasts it. In life these men were leaders whom a nation obeyed. Now they are renamed leaders of another sort, pursued by a curse in this world and left disgraced in the next. Drowning ended their power. It did not end their story.",
            "bn": "আগের আয়াতে সমুদ্র সবেমাত্র ফেরাউন আর তার বাহিনীকে ঢেকে ফেলেছে। পাঠক ভাবতে পারেন গল্প এখানেই থামবে, অত্যাচারী মরেছে, শিক্ষাও নেওয়া হয়ে গেছে। কিন্তু এই দুটি আয়াত ডুবে যাওয়ার পরেও এগিয়ে যায়, আর এমন এক রায় শোনায় যা মৃত্যুকেও ছাড়িয়ে যায়। জীবনে এরা ছিল নেতা, গোটা জাতি যাদের হুকুম মানত। এখন এদের আরেক ধরনের নেতা বলা হচ্ছে। দুনিয়ায় অভিসম্পাত এদের পিছু নেয়, আর পরকালে এরা থাকে লাঞ্ছিত। ডুবে যাওয়া এদের ক্ষমতা শেষ করেছে, কিন্তু এদের গল্প শেষ করেনি।"
          },
          {
            "en": "The two verses move as one. In 28:41 the gaze is on what these men were to others: imams calling toward the Fire, unhelped when the Day arrives. In 28:42 it turns to what pursues them through both worlds, a curse here and disgrace there. Read together they trace a single line, from a role these men chose in life to its settlement in eternity. This reflection keeps to what the commentators actually said about these words, because the subject is heavy and has been misused before.",
            "bn": "আয়াত দুটি একসঙ্গে চলে। ২৮:৪১ আয়াতের নজর অন্যদের কাছে এরা কী ছিল তার দিকে: এমন নেতা যারা আগুনের দিকে ডাকত, আর কিয়ামতের দিন যারা কোনো সাহায্য পাবে না। ২৮:৪২ আয়াতে নজর ঘোরে সেই জিনিসের দিকে, যা দুই জগতেই এদের পিছু ছাড়ে না: এখানে অভিসম্পাত, সেখানে লাঞ্ছনা। একসঙ্গে পড়লে একটা পুরো রেখা ফুটে ওঠে, জীবনে নিজেদের বেছে নেওয়া ভূমিকা থেকে অনন্তকালে তার চূড়ান্ত ফয়সালা পর্যন্ত। তাফসীরকারেরা এই শব্দগুলো নিয়ে যা বলেছেন, এই আলোচনা তার বাইরে যাবে না, কারণ বিষয়টা গুরুতর, আর আগেও এর অপব্যবহার হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaders Who Call Downward",
          "bn": "নিচের দিকে ডাকা নেতা"
        },
        "p": [
          {
            "en": "The word the verse uses is a'imma, imams, the same honoured word used for those who lead a prayer or guide a people. At-Tabari reads it here as leaders whom the arrogant and the disbelieving take as their models, and who in turn call people to the deeds of the people of the Fire. Al-Baghawi glosses it simply as chiefs and heads. Al-Qurtubi has them as spokesmen followed in disbelief, and al-Muyassar as leaders toward the Fire whom the people of unbelief and corruption imitate. Leadership, in other words, pointed downward.",
            "bn": "আয়াতে শব্দটি 'আইম্মা', অর্থাৎ ইমাম। নামাজে বা কোনো জাতিকে পথ দেখাতে যিনি নেতৃত্ব দেন, তাঁর জন্য এটাই সেই সম্মানিত শব্দ। তাবারী এখানে এর অর্থ করেন এমন নেতা, উদ্ধত ও কাফেররা যাদের আদর্শ মানে, আর যারা মানুষকে জাহান্নামীদের আমলের দিকে ডাকে। বাগভী সোজাসুজি অর্থ করেন সর্দার ও মাথা। কুরতুবীর কাছে এরা কুফরিতে অনুসৃত মুখপাত্র, আর মুয়াসসারের কাছে আগুনের দিকের নেতা, কুফরি ও ফাসাদের লোকেরা যাদের অনুকরণ করে। অর্থাৎ নেতৃত্ব ঠিকই, কিন্তু মুখ নিচের দিকে।"
          },
          {
            "en": "What does it mean to call toward the Fire? Ibn Kathir explains it as summoning those who walk behind them into rejecting the messengers and denying the Creator. Ma'arif al-Qur'an notes that most commentators read the call to fire as a figure of speech: the invitation is to evil deeds that end in burning. It then relays a striking view from its author's teacher, that the deed itself becomes its reward in the next life, so to invite someone to evil is already, in reality, to bid him into fire, as verses like 18:49 and 99:7 suggest. The gentle voice and the downward summons can be the very same act.",
            "bn": "আগুনের দিকে ডাকার মানে কী? ইবন কাসীর বলেন, যারা এদের পেছনে চলে, তাদের রাসূলদের অস্বীকার আর স্রষ্টাকে অস্বীকার করার দিকে টেনে নেওয়া। মাআরিফুল কুরআন জানায়, বেশির ভাগ তাফসীরকার আগুনের দিকে ডাকাকে রূপক অর্থে নেন: ডাকটা আসলে মন্দ আমলের দিকে, যার শেষ আগুনে পোড়া। তারপর সেখানে লেখকের উস্তাদের একটি চমকপ্রদ মত আনা হয়েছে: আখিরাতে আমলটাই নিজের প্রতিদান হয়ে দেখা দেবে। তাই কাউকে মন্দের দিকে ডাকা মানে বাস্তবে এখনই তাকে আগুনের দিকে ডাকা, যেমন ইঙ্গিত দেয় ১৮:৪৯ ও ৯৯:৭ আয়াত। নরম গলার ডাক আর নিচের দিকে টেনে নেওয়া একই কাজ হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Reversed",
          "bn": "একই শব্দ, উল্টো পথে"
        },
        "p": [
          {
            "en": "There is a chill in the choice of word, and it is the Qur'an's own. The same noun, imams, and the same verb, We made, are used elsewhere for leadership of the opposite kind. In 32:24 God says, We made from among them imams who guide by Our command. Earlier in this very surah, in 28:5, He speaks of willing to make the oppressed of the earth imams and heirs. Pharaoh's circle and the guides of 32:24 are described with the same vocabulary and sent in opposite directions: one calls upward to God, the other downward to the Fire.",
            "bn": "শব্দ বাছাইয়ে একটা গা-শিউরে ওঠা ব্যাপার আছে, আর সেটা কুরআনের নিজেরই। একই বিশেষ্য 'ইমাম' আর একই ক্রিয়া 'আমি বানিয়েছি' অন্য জায়গায় এসেছে ঠিক উল্টো ধরনের নেতৃত্বের জন্য। ৩২:২৪ আয়াতে আল্লাহ বলেন, আমি তাদের মধ্য থেকে এমন ইমাম বানিয়েছি, যারা আমার হুকুমে পথ দেখায়। এই সূরারই শুরুর দিকে, ২৮:৫ আয়াতে, তিনি বলেন, দুনিয়ায় যাদের দুর্বল করে রাখা হয়েছিল, তিনি তাদের ইমাম ও উত্তরাধিকারী বানাতে চান। ফেরাউনের দল আর ৩২:২৪-এর পথপ্রদর্শকদের বর্ণনা একই শব্দে, অথচ তাদের যাত্রা উল্টো দিকে: একদল ডাকে উপরে, আল্লাহর দিকে; অন্যদল নিচে, আগুনের দিকে।"
          },
          {
            "en": "The point is not decorative. The title leader, the verse insists, is empty by itself; what fills it is direction. A person may be obeyed, admired and copied, and still the only question these verses press is where the obedience leads. So the distance between the guides who point to God and the imams who point to the Fire is not a difference of rank or birth. It is a difference of direction, and every influential life must answer it.",
            "bn": "কথাটা নিছক অলংকার নয়। আয়াত জোর দিয়ে বলছে, 'নেতা' উপাধিটা নিজে নিজে ফাঁকা; একে অর্থ দেয় তার দিক। একজন মানুষকে লোকে মানতে পারে, তার প্রশংসা আর অনুকরণ করতে পারে, তবু এই আয়াতগুলো একটাই প্রশ্ন সামনে আনে: এই আনুগত্য কোথায় নিয়ে যাচ্ছে? তাই যাঁরা আল্লাহর দিকে পথ দেখান আর যারা আগুনের দিকে, তাঁদের মধ্যে ফারাকটা পদমর্যাদা বা বংশের নয়। ফারাকটা দিকের, আর যার জীবন অন্যদের প্রভাবিত করে, তাকেই এই প্রশ্নের জবাব দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why We Made Them",
          "bn": "'আমি তাদের বানিয়েছি' কেন"
        },
        "p": [
          {
            "en": "The phrase We made them has to be read with care, or it can sound as though God arbitrarily assigned decent men to ruin. The commentators do not read it so. Al-Muyassar ties a reason to the sentence itself: this was because of their disbelief, their denial of their Lord's messenger, and their clinging to it. The making is a just recompense for a road these men chose and refused to leave, not a fate dropped on the innocent. They first made themselves callers to misguidance; the verse then names them by what they had become.",
            "bn": "'আমি তাদের বানিয়েছি' কথাটা সাবধানে পড়তে হয়, নইলে মনে হতে পারে আল্লাহ খেয়ালখুশিমতো ভালো মানুষদের ধ্বংসের পথে ঠেলে দিয়েছেন। তাফসীরকারেরা এভাবে পড়েন না। মুয়াসসার বাক্যের সঙ্গেই কারণটা জুড়ে দেন: এর কারণ তাদের কুফরি, রবের রাসূলকে অস্বীকার করা আর সেই অস্বীকারে অটল থাকা। তাই এই 'বানানো' সেই পথের ন্যায্য প্রতিফল, যা তারা নিজেরা বেছে নিয়েছিল আর কিছুতেই ছাড়েনি; নিরপরাধের ঘাড়ে চাপানো কোনো নিয়তি নয়। আগে তারা নিজেরাই গোমরাহির দিকে ডাকার লোক হয়ে উঠেছিল; তারপর আয়াত তাদের সেই নামেই ডাকে, যা তারা হয়ে উঠেছিল।"
          },
          {
            "en": "Al-Qurtubi presses the justice further. Because these men are followed into disbelief, upon them falls their own burden and the burden of everyone who followed them, so their punishment is the heavier. Leadership, on this reading, multiplies a person's account rather than easing it. That is the sober weight the title imam of the Fire carries. It does not mean the court suffers for a single man's sin. It means each one carries his own refusal, and a share in every refusal he taught another to make.",
            "bn": "কুরতুবী ন্যায়ের দিকটা আরও খুলে বলেন। কুফরিতে যেহেতু এদের অনুসরণ করা হয়েছে, তাই এদের ঘাড়ে চাপবে নিজেদের বোঝা, সঙ্গে অনুসারী সবার বোঝাও; ফলে এদের শাস্তি আরও ভারী। এই ব্যাখ্যায় নেতৃত্ব মানুষের হিসাব হালকা করে না, বরং কয়েক গুণ বাড়িয়ে দেয়। 'আগুনের ইমাম' উপাধির গুরুভার এটাই। এর মানে এই নয় যে একজনের গুনাহের সাজা গোটা দরবার ভোগ করবে। মানে হলো, প্রত্যেকে বইবে নিজের অস্বীকারের বোঝা, আর অন্যকে যে অস্বীকার সে শিখিয়েছে, তারও ভাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Followers",
          "bn": "অনুসারীদের বোঝা"
        },
        "p": [
          {
            "en": "The principle al-Qurtubi draws has a clear voice in the Sunnah, though no commentator I read attaches this narration to the verse; it states the same law in general terms. Muslim records that the Prophet ﷺ said that whoever calls to guidance has a reward like the rewards of all who follow him, with nothing taken from theirs, and whoever calls to misguidance carries a sin like the sins of all who follow him, with nothing taken from theirs. The caller's account stays open for as long as the call keeps working in other people.",
            "bn": "কুরতুবী যে নীতি টানেন, সুন্নাহতেও তা স্পষ্ট ভাষায় এসেছে। তবে আমার পড়া কোনো তাফসীরকার এই হাদিসটিকে এই আয়াতের সঙ্গে জোড়েননি; হাদিসটি একই বিধান সাধারণভাবে বলে। সহিহ মুসলিমে আছে, নবী ﷺ বলেছেন: যে হেদায়েতের দিকে ডাকে, সে তার সব অনুসারীর সওয়াবের সমান সওয়াব পায়, অথচ তাদের সওয়াব একটুও কমে না। আর যে গোমরাহির দিকে ডাকে, সে তার সব অনুসারীর গুনাহের সমান গুনাহ বহন করে, অথচ তাদের গুনাহও একটুও কমে না। ডাকটা যত দিন অন্যদের মধ্যে কাজ করতে থাকে, ডাকদাতার হিসাবের খাতা তত দিন খোলা থাকে।"
          },
          {
            "en": "This should frighten and encourage at once. It means Pharaoh, in a sense, still gathers the debt of every later tyrant his example inspires. But it also means that a quiet believer who nudges someone toward prayer, honesty or patience holds an account that keeps growing while he sleeps and after he dies. The verse shows the dreadful end of the downward call. The narration shows the law beneath it, and that law runs in both directions.",
            "bn": "এ কথায় ভয়ও আছে, ভরসাও আছে। এর মানে, এক অর্থে ফেরাউনের খাতায় আজও জমা হচ্ছে পরের প্রত্যেক অত্যাচারীর দায়, যারা তার দেখানো পথে হেঁটেছে। আবার এর মানে, একজন সাধারণ মুমিন যদি চুপচাপ কাউকে নামাজ, সততা বা সবরের দিকে একটু এগিয়ে দেন, তাঁর হিসাবও বাড়তে থাকে; তিনি ঘুমিয়ে থাকলেও, মারা যাওয়ার পরেও। আয়াত দেখায় নিচের দিকে ডাকার ভয়ংকর পরিণতি। হাদিস দেখায় এর পেছনের বিধান, আর সেই বিধান দুই দিকেই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Rescue That Day",
          "bn": "সেদিন কোনো সাহায্য নেই"
        },
        "p": [
          {
            "en": "The first verse ends on a stark clause: on the Day of Resurrection they will not be helped. At-Tabari catches the reversal in it. In this world these men shielded each other, pooled their power and stood as a bloc; on that Day the mutual aid simply dissolves, and no helper is left when God's punishment falls. Al-Baghawi reads not helped plainly, as not defended from the punishment. The web of power that made them untouchable in Egypt is exactly what is absent when it is at last needed.",
            "bn": "প্রথম আয়াত শেষ হয় একটা কঠিন কথায়: কিয়ামতের দিন তাদের সাহায্য করা হবে না। তাবারী এর ভেতরের উল্টো চিত্রটা ধরিয়ে দেন। দুনিয়ায় এরা একে অন্যকে আড়াল করত, ক্ষমতা এক জায়গায় জড়ো করত, দল বেঁধে দাঁড়াত। সেদিন সেই পারস্পরিক সাহায্য স্রেফ মিলিয়ে যাবে; আল্লাহর শাস্তি যখন নামবে, কোনো সাহায্যকারী থাকবে না। বাগভী 'সাহায্য করা হবে না' কথাটার সোজা অর্থ করেন: শাস্তি থেকে তাদের রক্ষা করা হবে না। মিসরে ক্ষমতার যে জাল এদের ধরাছোঁয়ার বাইরে রেখেছিল, শেষে যখন সবচেয়ে দরকার, ঠিক তখনই সেটা নেই।"
          },
          {
            "en": "As-Sa'di turns the clause inward: on that Day they are the feeblest of things, unable to push the punishment off themselves, with no protector and no helper apart from God, and apart from God there is none. Ibn Kathir reads it against the whole surah, so that their disgrace here runs straight into their humiliation there and the two join without a seam, as in the verse We destroyed them, and they had no helper (47:13). This helplessness is not one bad moment. It is the shape of the entire outcome.",
            "bn": "সাদী বাক্যটাকে ভেতরের দিকে ঘুরিয়ে দেখেন: সেদিন এরা হবে সবচেয়ে দুর্বল, নিজেদের উপর থেকে শাস্তি সরাতে অক্ষম; আল্লাহ ছাড়া তাদের কোনো অভিভাবক নেই, কোনো সাহায্যকারী নেই, আর আল্লাহ ছাড়া তো কেউই নেই। ইবন কাসীর আয়াতটাকে পুরো সূরার আলোয় পড়েন: দুনিয়ার লাঞ্ছনা সোজা গিয়ে মেশে আখিরাতের অপমানে, দুটোর মাঝে কোনো জোড়ার দাগও নেই। যেমন আরেক আয়াতে আছে, 'আমি তাদের ধ্বংস করেছি, আর তাদের কোনো সাহায্যকারী ছিল না' (৪৭:১৩)। এই অসহায়তা কোনো একটা খারাপ মুহূর্ত নয়। গোটা পরিণতিটাই এমন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse in This World",
          "bn": "দুনিয়ায় এক অভিসম্পাত"
        },
        "p": [
          {
            "en": "The second verse opens the two-world sentence: We made a curse pursue them in this world. Ibn Kathir reads the curse concretely. God decreed that Pharaoh and his men be cursed on the tongues of the believers who follow His messengers, just as in their own age they were cursed by the prophets and those who believed with them. Al-Qurtubi says God commanded His servants to curse them, so that whoever so much as mentions them curses them. The verb pursue is exact. The curse walks behind them down the centuries and is never quite spent.",
            "bn": "দ্বিতীয় আয়াত দুই জগতের কথাটা শুরু করে: এ দুনিয়ায় আমি অভিসম্পাতকে তাদের পিছু লাগিয়ে দিয়েছি। ইবন কাসীর অভিসম্পাতের অর্থ করেন একেবারে বাস্তবভাবে। আল্লাহ ফয়সালা করে দিয়েছেন, ফেরাউন ও তার লোকেরা অভিশপ্ত হবে রাসূলদের অনুসারী মুমিনদের মুখে, যেমন তাদের নিজেদের যুগে নবীরা আর তাঁদের সঙ্গে ঈমান আনা লোকেরা তাদের অভিশাপ দিয়েছিলেন। কুরতুবী বলেন, আল্লাহ তাঁর বান্দাদের হুকুম দিয়েছেন তাদের অভিশাপ দিতে, তাই যে-ই তাদের নাম মুখে আনে, অভিশাপ দেয়। 'পিছু লাগিয়ে দেওয়া' কথাটা একদম যথার্থ। অভিসম্পাত শতাব্দীর পর শতাব্দী তাদের পেছন পেছন হাঁটে, কখনো পুরোপুরি ফুরোয় না।"
          },
          {
            "en": "At-Tabari gathers the whole of it: God fixed upon Pharaoh and his people, in this world, disgrace and His wrath, decreeing for them destruction, ruin and an evil name that would last. Qatadah, cited by both at-Tabari and Ibn Kathir, reads the verse as the twin of another: they were pursued by a curse in this life and on the Day of Resurrection, and evil is the gift they are given (11:99). What looked in Egypt like untouchable glory is now the most cursed memory the believing world keeps.",
            "bn": "তাবারী পুরো কথাটা একসঙ্গে বলেন: আল্লাহ এ দুনিয়ায় ফেরাউন ও তার জাতির উপর লাঞ্ছনা আর নিজের ক্রোধ চাপিয়ে দিয়েছেন, তাদের ভাগ্যে লিখে দিয়েছেন ধ্বংস, সর্বনাশ আর এমন বদনাম যা টিকে থাকবে। কাতাদার ব্যাখ্যা তাবারী ও ইবন কাসীর দুজনেই এনেছেন। তিনি আয়াতটিকে আরেকটি আয়াতের যমজ হিসেবে পড়েন: দুনিয়ায় আর কিয়ামতের দিন অভিসম্পাত তাদের পিছু নিয়েছে, আর কত নিকৃষ্ট সেই উপহার, যা তাদের দেওয়া হয় (১১:৯৯)। মিসরে যা মনে হতো ধরাছোঁয়ার বাইরের গৌরব, মুমিনদের দুনিয়ায় আজ তা সবচেয়ে অভিশপ্ত স্মৃতি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Maqbuhin Carries",
          "bn": "'মাকবূহীন' শব্দের ভার"
        },
        "p": [
          {
            "en": "The verse's last word for them is maqbuhin, from a root meaning ugliness and being driven far from every good; to say God qabbaha a man is to say He cast him out of all good and made him hideous. The commentators spread the sense across readings. Abu Ubayda, cited by both al-Qurtubi and al-Baghawi, takes it as the ruined and destroyed. Al-Qurtubi adds the detested and loathed. Ibn Abbas, cited by both, reads it physically: disfigured in form, their faces blackened and their eyes turned blue on that Day.",
            "bn": "আয়াতে এদের সম্পর্কে শেষ শব্দ 'মাকবূহীন'। এর ধাতুর অর্থ কুৎসিত হওয়া আর সব কল্যাণ থেকে দূরে ঠেলে দেওয়া। আল্লাহ কাউকে 'কাব্বাহা' করলেন মানে, তাকে সব ভালো থেকে বের করে দিলেন আর কদাকার করে দিলেন। তাফসীরকারেরা অর্থটাকে কয়েক রকম ব্যাখ্যায় ছড়িয়ে দেন। আবু উবায়দার মত কুরতুবী ও বাগভী দুজনেই এনেছেন: বিনষ্ট আর ধ্বংসপ্রাপ্ত। কুরতুবী যোগ করেন: ঘৃণিত, ধিক্কৃত। ইবন আব্বাসের মতও দুজনে এনেছেন, আর তিনি এর অর্থ নেন দৈহিক: চেহারায় বিকৃত, সেদিন তাদের মুখ হবে কালো আর চোখ নীল।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di gather the strands: those whose deeds are found filthy and who are driven far from God's mercy. As-Sa'di ends with a line that catches the whole torment better than any picture of a blackened face. These are people upon whom detestation gathers at once from every side: the detestation of God, the detestation of His creation, and the detestation of their own selves. The leader once cheered in the streets of Egypt ends hated by heaven, by earth, and in his own mirror.",
            "bn": "মুয়াসসার আর সাদী সব অর্থ এক জায়গায় আনেন: যাদের আমল জঘন্য প্রমাণিত হয়েছে, আর যাদের আল্লাহর রহমত থেকে দূরে ঠেলে দেওয়া হয়েছে। সাদী শেষ করেন এমন এক কথায়, যা কালো মুখের যেকোনো ছবির চেয়ে ভালোভাবে পুরো শাস্তিটা ধরে। এরা এমন লোক, যাদের উপর চারদিক থেকে একসঙ্গে ঘৃণা এসে জমে: আল্লাহর ঘৃণা, তাঁর সৃষ্টির ঘৃণা, আর নিজেদের প্রতি নিজেদের ঘৃণা। মিসরের রাস্তায় একদিন যে নেতার নামে জয়ধ্বনি উঠত, শেষে সে ঘৃণিত হয় আসমানে, জমিনে, এমনকি নিজের আয়নার সামনেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Never a Weapon for Today",
          "bn": "আজকের জন্য কোনো অস্ত্র নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. These two verses describe a specific, named party, Pharaoh and the clique who ruled and misled beside him, and the curse and disgrace they speak of belong to what the Qur'an and its commentators say of those men, and to them alone. The passage licenses nothing against any living person, leader or community. To lift Pharaoh's sentence and lay it on a present rival, a faction or a disliked people is to abuse the verse, not to follow it. God named the dead; He did not hand us their verdict to reuse.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এই দুটি আয়াত একটি নির্দিষ্ট, নাম-উল্লেখ করা দলের কথা বলে: ফেরাউন আর তার পাশে থেকে যে চক্র শাসন করেছে ও মানুষকে বিপথে নিয়েছে। আয়াতে যে অভিসম্পাত আর লাঞ্ছনার কথা, তা কুরআন ও তাফসীরকারেরা কেবল ওই লোকদের সম্পর্কেই বলেছেন, আর কারও সম্পর্কে নয়। আজকের কোনো জীবিত মানুষ, নেতা বা সম্প্রদায়ের বিরুদ্ধে এই আয়াত কোনো কিছুরই অনুমতি দেয় না। ফেরাউনের রায় তুলে এনে আজকের কোনো প্রতিপক্ষ, কোনো দল বা অপছন্দের কোনো জাতির ঘাড়ে চাপানো মানে আয়াতের অপব্যবহার, অনুসরণ নয়। আল্লাহ মৃতদের নাম বলেছেন; তাদের রায় আমাদের হাতে তুলে দেননি যে আমরা অন্যের উপর তা আবার খাটাব।"
          },
          {
            "en": "Turn the verse, finally, toward the reader. Its sharpest edge is not aimed at a tyrant safely drowned long ago but at the quiet matter of influence. Everyone leads someone: a child who watches, a colleague who copies, a friend who takes the cue. Of all that following the verse asks a single thing, which fire or which light is it walking toward? Being a leader is not the danger. Being a leader who dresses a fire up as success, and calls the trusting toward it, is to court the oldest and heaviest sentence in the Book.",
            "bn": "শেষে আয়াতটাকে পাঠকের দিকে ফেরানো যাক। এর সবচেয়ে ধারালো দিকটা বহু আগে ডুবে মরা কোনো অত্যাচারীর দিকে তাক করা নয়, তাক করা প্রভাবের নিঃশব্দ প্রশ্নটার দিকে। প্রত্যেকেই কাউকে না কাউকে নেতৃত্ব দেন: যে সন্তান আপনাকে দেখে শেখে, যে সহকর্মী আপনাকে অনুকরণ করে, যে বন্ধু আপনার ইশারা ধরে চলে। এই সব অনুসরণের কাছে আয়াত একটাই কথা জানতে চায়: এ কোন আগুন বা কোন আলোর দিকে হাঁটছে? নেতা হওয়াটা বিপদ নয়। বিপদ হলো এমন নেতা হওয়া, যে আগুনকে সাফল্যের সাজে সাজিয়ে সরল বিশ্বাসী মানুষদের সেদিকে ডাকে। তাতে কুরআনের সবচেয়ে পুরোনো আর সবচেয়ে ভারী রায়কেই ডেকে আনা হয়।"
          }
        ]
      }
    ]
  },
  "28:44": {
    "sections": [
      {
        "h": {
          "en": "After the Whole Story",
          "bn": "পুরো কাহিনি শেষ হওয়ার পর"
        },
        "p": [
          {
            "en": "Wa ma kunta bi-janibi al-gharbiyyi idh qadayna ila Musa al-amra, wa ma kunta mina ash-shahidin: and you were not on the western side when We decreed the matter to Musa, and you were not among the witnesses. The verse comes at a hinge. Since 28:3 the surah has told Musa's (AS) life in order: the infant cast into the river, the palace, the killing, the flight to Madyan, the fire on the mountain, the confrontation with Pharaoh and his drowning, and then, in 28:43, the Book given to Musa.",
            "bn": "ওয়া মা কুনতা বিজানিবিল গারবিয়্যি ইয কাদাইনা ইলা মূসাল আমরা, ওয়া মা কুনতা মিনাশ শাহিদীন: মূসাকে যখন আমি বিষয়টির ফয়সালা দিয়েছিলাম, তখন তুমি পশ্চিম প্রান্তে ছিলে না, আর তুমি প্রত্যক্ষদর্শীদের মধ্যেও ছিলে না। আয়াতটি এসেছে এক মোড়ে। ২৮:৩ থেকে সূরাটি মূসা (আঃ)-এর জীবন ধারাবাহিকভাবে বলে এসেছে। নদীতে ভাসানো শিশু, রাজপ্রাসাদ, হত্যার ঘটনা, মাদইয়ানে পালিয়ে যাওয়া, পাহাড়ের আগুন, ফিরআউনের মুখোমুখি হওয়া আর তার ডুবে মরা। তারপর ২৮:৪৩ আয়াতে মূসাকে কিতাব দেওয়ার কথা।"
          },
          {
            "en": "Now the address turns. The narrator stops narrating and speaks to the man through whom the story came. Ibn Kathir marks the turn exactly: Allah says this here after telling the story of Musa from its beginning to its end, and how Allah's revelation to him began and how He spoke to him. The verse is no longer about Musa. It is about the man reciting Musa's story in Makkah, and about the question every listener there had a right to ask: how does he know?",
            "bn": "এবার সম্বোধনের দিক বদলে যায়। যিনি কাহিনি বলছিলেন, তিনি কাহিনি থামিয়ে কথা বলেন তাঁর সঙ্গে, যাঁর মুখ দিয়ে কাহিনিটা মানুষের কাছে পৌঁছেছে। ইবন কাসীর মোড়টা ঠিক ধরিয়ে দেন। তিনি বলেন, মূসার কাহিনি শুরু থেকে শেষ পর্যন্ত বলার পর, তাঁর কাছে আল্লাহর ওহি কীভাবে শুরু হলো আর আল্লাহ কীভাবে তাঁর সঙ্গে কথা বললেন তা জানানোর পর, এখানে এসে আল্লাহ এ কথা বলছেন। আয়াতটি তাই আর মূসাকে নিয়ে নয়। এটি মক্কায় সেই মানুষটিকে নিয়ে, যিনি মূসার কাহিনি তিলাওয়াত করছেন। আর সেখানকার প্রত্যেক শ্রোতার যে প্রশ্ন করার অধিকার ছিল, তা নিয়ে: তিনি এসব জানলেন কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Western Side of What?",
          "bn": "কিসের পশ্চিম প্রান্ত?"
        },
        "p": [
          {
            "en": "The Arabic says only bi-janibi al-gharbi, on the side of the western, and leaves the listener to supply what was western. Most of the commentators supply the mountain. At-Tabari glosses it as the western side of the mountain, and relays the same wording from Qatada and from Ibn Jurayj. Al-Qurtubi has the side of the western mountain, and cites a line of poetry that uses al-gharbi in the same way. The Muyassar says the western side of the mountain from Musa, and as-Sa'di names it: the western side of at-Tur.",
            "bn": "আরবিতে আছে শুধু বিজানিবিল গারবি, পশ্চিমটির পাশে। কোন জিনিসটা পশ্চিমে, তা শ্রোতাকেই বুঝে নিতে হয়। বেশির ভাগ তাফসীরকার এখানে পাহাড় ধরে নেন। তাবারী এর ব্যাখ্যা দেন পাহাড়ের পশ্চিম দিক বলে, আর একই কথা বর্ণনা করেন কাতাদা ও ইবন জুরাইজ থেকে। কুরতুবীর ভাষায়, পশ্চিমের পাহাড়টির পাশে। তিনি একটি কবিতার চরণও আনেন, যেখানে আল-গারবি শব্দটি এভাবেই ব্যবহৃত হয়েছে। মুয়াসসার বলে, মূসার কাছ থেকে পাহাড়ের পশ্চিম দিকে। আর সা'দী জায়গাটির নাম বলে দেন: তূর পাহাড়ের পশ্চিম দিক।"
          },
          {
            "en": "Al-Baghawi records that the early authorities did not all agree. The western mountain, he reports, is the reading of Qatada and as-Suddi; al-Kalbi said instead the western side of the valley. Al-Baghawi then gives Ibn Abbas (RA) on the purpose of the phrase rather than its geography: he means the place where Musa conversed privately with his Lord. For the verse's argument the difference between mountain and valley matters little, but al-Baghawi keeps both names and does not choose between them.",
            "bn": "বাগাভী জানান, প্রথম যুগের আলেমরা সবাই একমত ছিলেন না। পশ্চিমের পাহাড়, এ ব্যাখ্যা কাতাদা ও সুদ্দীর। কালবী বলেছেন উপত্যকার পশ্চিম দিক। এরপর বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন, যিনি জায়গার ভূগোল নয়, শব্দগুলোর উদ্দেশ্য বলেছেন: এর দ্বারা সেই জায়গা বোঝানো হয়েছে, যেখানে মূসা একান্তে তাঁর রবের সঙ্গে কথা বলেছিলেন। আয়াতের যুক্তির জন্য পাহাড় না উপত্যকা, তাতে তেমন কিছু আসে যায় না। তবু বাগাভী দুটো নামই রেখে দেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Ibn Kathir adds a detail of placement. You were not, he writes, on the western side of the mountain at which Allah spoke to Musa from the tree, which was eastern, on the bank of the valley. The Qur'an itself has already set that scene in 28:30, where Musa is called from the right bank of the valley, in the blessed spot, from the tree. Whatever the exact orientation, every reading points at one place: the ground where Musa (AS) heard his Lord, and where no one from Makkah stood.",
            "bn": "ইবন কাসীর জায়গাটির অবস্থান নিয়ে একটু বেশি বলেন। তাঁর ভাষায়, তুমি পাহাড়ের সেই পশ্চিম দিকে ছিলে না, যেখানে আল্লাহ মূসার সঙ্গে কথা বলেছিলেন গাছের দিক থেকে। আর সে গাছটি ছিল পূর্ব দিকে, উপত্যকার কিনারে। দৃশ্যটি কুরআন নিজেই আগে এঁকে দিয়েছে ২৮:৩০ আয়াতে, যেখানে মূসাকে ডাকা হয় উপত্যকার ডান কিনারা থেকে, বরকতময় স্থানে, গাছের দিক থেকে। দিক নিয়ে খুঁটিনাটি যা-ই হোক, প্রতিটি ব্যাখ্যা একই জায়গার দিকে ইশারা করে। সেই মাটি, যেখানে মূসা (আঃ) তাঁর রবের কথা শুনেছিলেন, আর যেখানে মক্কার কেউ দাঁড়িয়ে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Law Laid Down, or a Mission",
          "bn": "শরীয়ত, নাকি দাওয়াতের দায়িত্ব"
        },
        "p": [
          {
            "en": "Idh qadayna ila Musa al-amr: when We decreed the matter to Musa. The commentators gloss the verb qadayna in more than one way. At-Tabari reads it as obligation: when We laid upon Musa the command, in what We made binding on him and his people, and the covenant We entrusted to him. The Muyassar is close: when We charged him with Our command and Our prohibition. Al-Qurtubi gives the same first reading in nearly the same words, that We charged him and bound him to Our covenant.",
            "bn": "ইয কাদাইনা ইলা মূসাল আমর: যখন আমি মূসার কাছে বিষয়টির ফয়সালা দিয়েছিলাম। কাদাইনা ক্রিয়াটির ব্যাখ্যা তাফসীরকারেরা একভাবে করেননি। তাবারী একে দায়িত্ব অর্থে পড়েন। তাঁর ব্যাখ্যায়, যখন আমি মূসার উপর আদেশ ফরজ করেছিলাম, যা তাঁর ও তাঁর কওমের জন্য বাধ্যতামূলক করেছিলাম, আর তাঁর কাছ থেকে যে অঙ্গীকার নিয়েছিলাম। মুয়াসসারও কাছাকাছি কথা বলে: যখন আমি তাঁকে আমার আদেশ ও নিষেধের দায়িত্ব দিয়েছিলাম। কুরতুবীর প্রথম ব্যাখ্যাও প্রায় একই ভাষায়: আমি তাঁকে দায়িত্ব দিয়েছিলাম আর আমার অঙ্গীকারে বেঁধে দিয়েছিলাম।"
          },
          {
            "en": "Al-Baghawi reads the same words toward a different moment. For him, qadayna ila Musa al-amr means that We made a covenant with him and settled the matter with him by the mission to Pharaoh and his people. On that reading the scene is the commissioning, the night of the fire, when Musa was sent to the court of Egypt. On at-Tabari's reading it is the laying down of what Musa and his people were bound to keep, which sits naturally beside the Book of 28:43.",
            "bn": "বাগাভী একই শব্দগুলো পড়েন আরেকটি মুহূর্তের দিকে। তাঁর মতে কাদাইনা ইলা মূসাল আমর মানে, আমি তাঁর কাছ থেকে অঙ্গীকার নিয়েছিলাম এবং ফিরআউন ও তার লোকদের কাছে রিসালাত দিয়ে পাঠানোর বিষয়টি তাঁর সঙ্গে পাকা করেছিলাম। এ পড়ায় দৃশ্যটি হলো দায়িত্ব অর্পণের, আগুন দেখার সেই রাতের, যখন মূসাকে মিসরের রাজদরবারে পাঠানো হয়। তাবারীর পড়ায় দৃশ্যটি হলো মূসা ও তাঁর কওমকে যা মেনে চলতে হবে তা নির্ধারণ করে দেওয়ার। এ পড়া ২৮:৪৩ আয়াতের কিতাবের পাশে স্বাভাবিকভাবেই বসে যায়।"
          },
          {
            "en": "The commentators fetched here do not argue the point against each other; each simply gives his reading. The two can be held side by side, and the verse loses nothing either way. Whether the moment was the first commission or the binding covenant, it was a moment between Allah and Musa (AS) alone at the mountain, and the verse's claim is the same: the Prophet ﷺ, now reciting it, was not present for it.",
            "bn": "এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁরা এ নিয়ে একে অন্যের সঙ্গে তর্কে যান না। প্রত্যেকে কেবল নিজের ব্যাখ্যাটি দেন। দুটি ব্যাখ্যা পাশাপাশি রাখা যায়, আর কোনোটিতেই আয়াতের অর্থ কমে না। মুহূর্তটি প্রথম দায়িত্ব অর্পণের হোক বা অঙ্গীকারে বাঁধার, তা ছিল পাহাড়ে আল্লাহ ও মূসা (আঃ)-এর মধ্যকার একান্ত মুহূর্ত। আর আয়াতের দাবিও একই থাকে: আজ যিনি এটি তিলাওয়াত করছেন, সেই নবী ﷺ সেখানে উপস্থিত ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Matter, Told to Musa",
          "bn": "মূসাকে জানানো তোমার কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a further reading, introduced with it is said: that al-amr here is your matter, the Prophet's ﷺ, so that the verse means when We decreed your matter to Musa and mentioned you with the finest mention. He then gives Ibn Abbas (RA) as saying that idh qadayna means when We informed him that the community of Muhammad is the best of communities. Al-Qurtubi relays both without a chain and without weighing them against the first reading, which he placed first.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা উল্লেখ করেন 'বলা হয়' কথাটি দিয়ে। এ মতে আল-আমর এখানে নবী ﷺ-এর নিজের বিষয়। তখন আয়াতের অর্থ দাঁড়ায়: যখন আমি মূসার কাছে তোমার বিষয়টি জানিয়েছিলাম আর তোমাকে সবচেয়ে সুন্দরভাবে স্মরণ করেছিলাম। এরপর তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: ইয কাদাইনা মানে, যখন আমি তাঁকে জানিয়েছিলাম যে মুহাম্মাদের উম্মত সব উম্মতের মধ্যে শ্রেষ্ঠ। কুরতুবী দুটোই বর্ণনা করেন কোনো সনদ ছাড়া। প্রথম ব্যাখ্যাটি তিনি আগে রেখেছেন, আর এ দুটোকে তার সঙ্গে তুলনা করে কোনো রায় দেননি।"
          },
          {
            "en": "At-Tabari, among the reports he lists after his own gloss, also relays a saying of Abu Zur'a ibn 'Amr about the community of Muhammad ﷺ, which Abu Zur'a connected to this verse. Its chain stops at Abu Zur'a and is not raised to the Prophet ﷺ, at-Tabari gives it no grading, and it is not quoted or relied on here. Al-Qurtubi's second reading comes under it is said, and every gloss the commentators put first keeps al-amr as Musa's own charge.",
            "bn": "নিজের ব্যাখ্যার পর তাবারী যে বর্ণনাগুলো আনেন, তার মধ্যে আবূ যুরআ ইবন আমরের একটি কথাও আছে। কথাটি মুহাম্মাদ ﷺ-এর উম্মত সম্পর্কে, আর আবূ যুরআ তা এ আয়াতের সঙ্গে যুক্ত করেছিলেন। এর সনদ আবূ যুরআ পর্যন্ত গিয়ে থেমে গেছে, নবী ﷺ পর্যন্ত পৌঁছায়নি। তাবারী এর কোনো মান নির্ণয় করেননি। তাই এখানে এর ভাষা উদ্ধৃত করা হয়নি, এর উপর কিছু দাঁড় করানোও হয়নি। কুরতুবীর দ্বিতীয় ব্যাখ্যাটি এসেছে 'বলা হয়' দিয়ে। আর তাফসীরকারেরা যে ব্যাখ্যা প্রথমে রেখেছেন, তার প্রতিটিতে আল-আমর মূসার নিজের দায়িত্বই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One of Those Present",
          "bn": "উপস্থিতদের কেউ নন"
        },
        "p": [
          {
            "en": "The second clause, wa ma kunta mina ash-shahidin, closes the sentence. Al-Qurtubi glosses ash-shahidin simply as al-hadirin, those who were present. At-Tabari reads it as: you were not among the witnesses to that. Al-Baghawi spells out what presence would have meant: you were not among those present at that station, so that you could relate it from yourself. The first clause said where he was not; the second says what he was not. He was not in the place, and he was not among the people who saw it.",
            "bn": "দ্বিতীয় অংশ, ওয়া মা কুনতা মিনাশ শাহিদীন, বাক্যটি শেষ করে। কুরতুবী আশ-শাহিদীনের অর্থ করেন সহজভাবে, আল-হাদিরীন, যারা উপস্থিত ছিল। তাবারীর পড়ায়: তুমি সে ঘটনার সাক্ষীদের মধ্যে ছিলে না। উপস্থিত থাকলে কী হতো, বাগাভী তা খুলে বলেন: সেই জায়গায় যারা হাজির ছিল, তুমি তাদের একজন ছিলে না যে নিজের থেকে তা বর্ণনা করবে। প্রথম অংশ বলেছে তিনি কোথায় ছিলেন না। দ্বিতীয় অংশ বলে তিনি কী ছিলেন না। জায়গাটিতে তিনি ছিলেন না, যারা ঘটনাটি দেখেছে তাদের দলেও ছিলেন না।"
          },
          {
            "en": "The Muyassar and as-Sa'di end their glosses with the same pointed clause: such that anyone could say it reached you by that route. The verse shuts one door through which knowledge of Musa's story could have come, the door of having been there. The other doors are shut by what the listeners already knew of the man. None of the commentaries fetched for this verse attaches a hadith to it, and the argument does not need one; it rests on facts the first listeners could check for themselves.",
            "bn": "মুয়াসসার আর সা'দী দুজনেই তাঁদের ব্যাখ্যা শেষ করেন একই তীক্ষ্ণ কথায়: তুমি এমনভাবে উপস্থিত ছিলে না যে কেউ বলতে পারবে, খবরটা ওই পথেই তোমার কাছে পৌঁছেছে। মূসার কাহিনি জানার একটি দরজা ছিল, নিজে সেখানে থাকা। আয়াতটি সে দরজা বন্ধ করে দেয়। বাকি দরজাগুলো বন্ধ করে দেয় এ মানুষটি সম্পর্কে শ্রোতারা আগে থেকে যা জানত। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। যুক্তিটির হাদীসের প্রয়োজনও নেই। এর ভিত্তি এমন সব তথ্য, যা প্রথম শ্রোতারা নিজেরাই যাচাই করে নিতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Who Read No Books",
          "bn": "যিনি কোনো বই পড়েননি"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment on this verse by naming its purpose: Allah is drawing attention to a proof of the prophethood of Muhammad ﷺ. The proof is that he told of hidden things from the past, in a report given as though its hearer had been a witness and seen what went before. And he was, Ibn Kathir continues, an unlettered man who read nothing from books, raised among a people who knew nothing of such things.",
            "bn": "এ আয়াতের আলোচনার শুরুতেই ইবন কাসীর এর উদ্দেশ্য বলে দেন। আল্লাহ এখানে মুহাম্মাদ ﷺ-এর নবুওয়াতের একটি প্রমাণের দিকে দৃষ্টি আকর্ষণ করছেন। প্রমাণটি হলো, তিনি অতীতের গায়েবি বিষয়ের খবর দিয়েছেন এমনভাবে, যেন খবরটির শ্রোতা নিজেই সাক্ষী ছিল আর আগের ঘটনা চোখে দেখেছে। ইবন কাসীর আরও বলেন, অথচ তিনি ছিলেন উম্মী মানুষ। কোনো বই থেকে তিনি কিছুই পড়েননি। আর তিনি বড় হয়েছেন এমন এক কওমের মধ্যে, যারা এসবের কিছুই জানত না।"
          },
          {
            "en": "As-Sa'di frames the same point from the listener's side. Once Allah had related these reports of the unseen to His Messenger, He alerted His servants that this is purely divine news, and that the Messenger had no route to knowing it except by way of revelation. Put together, the commentators leave three routes closed: he was not there, he read no books, and no one around him knew the story to tell it. What remains is the route the verse names in its sequel.",
            "bn": "সা'দী একই কথা বলেন শ্রোতার দিক থেকে। আল্লাহ যখন তাঁর রাসূলকে গায়েবের এ খবরগুলো শোনালেন, তখন বান্দাদের সতর্ক করে দিলেন যে এটি নিছক আল্লাহর দেওয়া খবর। ওহি ছাড়া রাসূলের এটি জানার আর কোনো পথ ছিল না। তাফসীরকারদের কথা একসঙ্গে রাখলে তিনটি পথ বন্ধ হয়ে যায়। তিনি সেখানে ছিলেন না, কোনো বই পড়েননি, আর তাঁর আশপাশের কেউ কাহিনিটা জানত না যে তাঁকে বলে দেবে। বাকি থাকে সেই পথ, যার নাম পরের আয়াতেই আছে।"
          },
          {
            "en": "Ibn Kathir places the verse in a family. The Qur'an makes the same move after Maryam's story in 3:44, after Nuh's in 11:49, near the close of Hud at 11:100, after Yusuf's in 12:102, and in Ta-Ha at 20:99. Each time, a narrative ends by pointing to where the knowledge came from: it was related to the Prophet ﷺ, not seen by him. In 3:44 and 12:102 the wording is close to this verse: you were not with them. Here the same reminder closes Musa's story, which this surah has told from his birth onward.",
            "bn": "ইবন কাসীর আয়াতটিকে একই ধরনের আরও কয়েকটি আয়াতের পাশে রাখেন। মারইয়ামের কাহিনির পর ৩:৪৪ আয়াতে, নূহের কাহিনির পর ১১:৪৯ আয়াতে, সূরা হূদের শেষ দিকে ১১:১০০ আয়াতে, ইউসুফের কাহিনির পর ১২:১০২ আয়াতে, আর সূরা ত্বা-হার ২০:৯৯ আয়াতে কুরআন একই কাজ করে। প্রতিবার কাহিনি শেষ হয় এ জ্ঞান কোথা থেকে এল সেদিকে ইশারা করে। নবী ﷺ-কে তা শোনানো হয়েছে, তিনি নিজে দেখেননি। ৩:৪৪ আর ১২:১০২ আয়াতের ভাষা এ আয়াতের খুব কাছাকাছি: তুমি তাদের কাছে ছিলে না। এখানে একই কথা এসে শেষ করে দেয় মূসার কাহিনি, যা এ সূরা বলে এসেছে তাঁর জন্ম থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Absences, One Sender",
          "bn": "তিন অনুপস্থিতি, এক প্রেরক"
        },
        "p": [
          {
            "en": "The argument does not stop at this verse. The next two verses repeat its form. In 28:45 the Prophet ﷺ was not living among the people of Madyan, reciting Our verses to them; Ibn Kathir, in the abridged English that treats 28:44 to 28:47 together, explains that he was not there when he came to tell of Shu'ayb and what passed between him and his people. In 28:46 he was not at the side of the Mount when We called. Ibn Kathir relays Qatada that the call there was to Musa, and calls it a more specific way of saying what 28:44 said.",
            "bn": "যুক্তিটা এ আয়াতে এসেই থামে না। পরের দুটি আয়াত একই ধাঁচে কথাটা ফিরিয়ে আনে। ২৮:৪৫ আয়াতে নবী ﷺ মাদইয়ানবাসীদের মধ্যে বসবাস করে তাদের কাছে আমার আয়াত তিলাওয়াত করছিলেন না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ২৮:৪৪ থেকে ২৮:৪৭ একসঙ্গে আলোচনা করে। সেখানে তিনি ব্যাখ্যা করেন, শুআইব আর তাঁর কওমের মধ্যে যা ঘটেছিল, সে কথা যখন তিনি শোনাচ্ছেন, তখন তিনি সেখানে ছিলেন না। ২৮:৪৬ আয়াতে, আমি যখন ডেকেছিলাম, তুমি তখন তূর পাহাড়ের পাশে ছিলে না। ইবন কাসীর কাতাদা থেকে বর্ণনা করেন যে সে ডাক ছিল মূসাকে। তাঁর মতে এটি ২৮:৪৪ আয়াতেরই কথা, আরও নির্দিষ্ট করে, ডাক হিসেবে বলা।"
          },
          {
            "en": "Each absence is followed by its answer. After Madyan comes wa lakinna kunna mursilin, but it was We who were sending, which Ibn Kathir reads as: We revealed it to you and sent you as a Messenger. After the Mount comes rahmatan min rabbika, a mercy from your Lord, sent to warn a people to whom no warner had come. The verse that follows, 28:47, gives the reason for sending him: so that, when punishment struck, no one could plead that no messenger had come to them.",
            "bn": "প্রতিটি অনুপস্থিতির পরেই আসে তার জবাব। মাদইয়ানের কথার পর আসে ওয়া লাকিন্না কুন্না মুরসিলীন, কিন্তু পাঠাচ্ছিলাম তো আমিই। ইবন কাসীর এর অর্থ করেন: আমিই তোমার কাছে তা ওহি করেছি আর তোমাকে রাসূল করে পাঠিয়েছি। তূর পাহাড়ের কথার পর আসে রাহমাতাম মির রাব্বিকা, তোমার রবের পক্ষ থেকে রহমত, এমন এক কওমকে সতর্ক করার জন্য যাদের কাছে আগে কোনো সতর্ককারী আসেনি। এর পরের আয়াত, ২৮:৪৭, তাঁকে পাঠানোর কারণ বলে দেয়: শাস্তি যখন আসবে, কেউ যেন এ অজুহাত দিতে না পারে যে তাদের কাছে কোনো রাসূল আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing What I Never Saw",
          "bn": "যা কখনো দেখিনি, তা জানা"
        },
        "p": [
          {
            "en": "The verse argues with the people who first heard it, in Makkah, about one claim: where this knowledge came from. It describes what it describes. It licenses nothing against any living person or community, and gives no one a weapon against those who read Musa's story in other books today. The next verses, 28:48 to 28:50, record what that first audience said in reply, and the Qur'an answers them there with a challenge: bring a book from Allah that guides better, and I will follow it.",
            "bn": "আয়াতটি তর্ক করছে মক্কায় যারা প্রথম এটি শুনেছিল তাদের সঙ্গে, আর তা একটি দাবি নিয়েই: এ জ্ঞান এল কোথা থেকে। আয়াত যা বর্ণনা করে, ঠিক ততটুকুই বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজ যারা অন্য কিতাবে মূসার কাহিনি পড়ে, তাদের বিরুদ্ধেও কাউকে কোনো অস্ত্র তুলে দেয় না। পরের আয়াতগুলো, ২৮:৪৮ থেকে ২৮:৫০, জানায় সেই প্রথম শ্রোতারা কী জবাব দিয়েছিল। কুরআন সেখানে তাদের জবাব দেয় একটি চ্যালেঞ্জ দিয়ে: আল্লাহর কাছ থেকে এর চেয়ে বেশি পথ দেখায় এমন কিতাব নিয়ে এসো, আমি তা মেনে চলব।"
          },
          {
            "en": "For the reader, the verse sets a quieter question. I was not on the western side either, nor at Madyan, nor at the sea. Almost everything I hold about the prophets, and everything I hold about what waits after death, reaches me as news from the Lord who witnessed all of it. The Prophet ﷺ received it the same way, and the verse asks that it be received as news, not as legend. That means reading it, trusting it, and letting it shape the day, the way a true report from a reliable witness should.",
            "bn": "পাঠকের সামনে আয়াতটি রাখে আরও নিভৃত এক প্রশ্ন। আমিও তো পশ্চিম প্রান্তে ছিলাম না, মাদইয়ানে ছিলাম না, সমুদ্রের তীরেও না। নবীদের সম্পর্কে আমার বিশ্বাসের প্রায় সবটুকু, আর মৃত্যুর পরে কী অপেক্ষা করছে সে বিশ্বাসের পুরোটা, আমার কাছে আসে খবর হিসেবে, তাঁর কাছ থেকে, যিনি সবকিছুর সাক্ষী। নবী ﷺ-ও তা পেয়েছিলেন এভাবেই। আয়াতটি চায়, এ খবরকে খবর হিসেবেই নেওয়া হোক, কিংবদন্তি হিসেবে নয়। তার মানে তা পড়া, তার উপর ভরসা রাখা, আর দিনের চলাফেরা তা দিয়ে গড়ে নেওয়া, নির্ভরযোগ্য সাক্ষীর সত্য খবর যেভাবে গ্রহণ করা উচিত।"
          }
        ]
      }
    ]
  },
  "28:46": {
    "sections": [
      {
        "h": {
          "en": "Not There When the Call Came",
          "bn": "ডাক আসার মুহূর্তে অনুপস্থিত"
        },
        "p": [
          {
            "en": "Wa ma kunta bi-janibi at-Turi idh nadayna: and you were not at the side of the Mount when We called. It is the third such sentence in a row. In 28:44 the Prophet ﷺ was not on the western side, and in 28:45 he was not living among the people of Madyan. Now it is the Mount itself. At-Tabari glosses it: you were not, O Muhammad, at the side of the mountain. Al-Baghawi names the place: the mountain on which Allah spoke to Musa (AS).",
            "bn": "ওয়ামা কুনতা বিজানিবিত তূরি ইয নাদাইনা: আর যখন আমি ডেকেছিলাম, তখন তুমি তূরের পাশে ছিলে না। পরপর এটি এ ধরনের তৃতীয় বাক্য। ২৮:৪৪ আয়াতে নবী ﷺ পশ্চিম প্রান্তে ছিলেন না, ২৮:৪৫ আয়াতে মাদইয়ানবাসীদের মাঝে বসবাস করছিলেন না। এবার স্বয়ং পাহাড়। তাবারীর ব্যাখ্যা: হে মুহাম্মাদ, তুমি পাহাড়ের পাশে ছিলে না। বাগাভী জায়গাটা চিনিয়ে দেন: সেই পাহাড়, যার উপর আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন।"
          },
          {
            "en": "As-Sa'di sets out the argument. The Prophet ﷺ told what happened to Musa in these places as it was, adding nothing and leaving nothing out. Such knowledge comes by two routes only: being there to see it, or going there to learn it from those who knew. Even then, as-Sa'di notes, it would not by itself prove him a messenger, since witnessing and study are open to anyone. But friend and foe knew that neither had happened. What remains is revelation.",
            "bn": "এই বাক্যগুলোর যুক্তি সা'দী গুছিয়ে বলেন। এসব জায়গায় মূসা (আঃ)-এর সঙ্গে যা ঘটেছিল, নবী ﷺ তা বলেছেন ঠিক যেমন ঘটেছিল, কিছু বাড়াননি, কিছু বাদও দেননি। এমন জ্ঞান আসার পথ মাত্র দুটি। হয় তিনি সেখানে হাজির থেকে নিজে দেখেছেন, নয়তো সেসব জায়গায় গিয়ে সেখানকার লোকদের কাছ থেকে শিখেছেন। সা'দী বলেন, তেমন হলে শুধু এ বর্ণনা দিয়ে তাঁর রসূল হওয়া প্রমাণ হতো না, কারণ দেখে বা পড়ে জানা যে কারও পক্ষেই সম্ভব, নবীদের বিশেষত্ব নয়। কিন্তু দুটোর কোনোটাই ঘটেনি, আর বন্ধু-শত্রু সবাই তা জানত। বাকি থাকে কেবল ওহী।"
          }
        ]
      },
      {
        "h": {
          "en": "If Musa Was the One Called",
          "bn": "ডাক যদি মূসার প্রতি হয়"
        },
        "p": [
          {
            "en": "The verse says only nadayna, We called, and not whom. That is its real question, and the commentators divide over it. The first answer is Musa (AS). Ibn Kathir relays it from Qatada in a single word, Musa, and remarks, with an Allah knows best, that this is closer to 28:44: the same point, made here in a more specific form, the call. He then lists verses that speak of that call: 26:10, 79:16 and 19:52.",
            "bn": "আয়াত শুধু বলে নাদাইনা, আমি ডেকেছিলাম। কাকে ডেকেছিলাম, তা বলে না। এখানেই তাফসীরকারদের মতভেদ, আর আয়াতের আসল প্রশ্নও এটিই। প্রথম উত্তর: মূসা (আঃ)। ইবন কাসীর কাতাদা থেকে তা আনেন এক শব্দে, মূসা। তারপর 'আল্লাহই ভালো জানেন' বলে মন্তব্য করেন, এ ব্যাখ্যা ২৮:৪৪ আয়াতের সঙ্গে বেশি মেলে। তাঁর মতে এখানে একই কথা এসেছে ভিন্ন আর আরও নির্দিষ্ট এক রূপে, ডাকের রূপে। কুরআন যেসব আয়াতে এই ডাকের কথা বলে, তিনি সেগুলো গুনিয়ে দেন: ২৬:১০, ৭৯:১৬ ও ১৯:৫২।"
          },
          {
            "en": "Those who say Musa still differ over which call it was. As-Sa'di makes it the commissioning: We called Musa and commanded him to go to the wrongdoing people, convey Our message to them, and show them Our signs and wonders that We have told you of. Al-Muyassar keeps to the verse's bare words: when We called Musa. Al-Baghawi, under it is said, gives the call's words as take the Book with strength, which places it at the giving of the Book.",
            "bn": "যাঁরা মূসা (আঃ)-কে ডাকের লক্ষ্য ধরেন, কোন ডাক, তা নিয়ে তাঁদের মধ্যেও ভিন্নতা আছে। সা'দীর কাছে এটি দায়িত্ব অর্পণের মুহূর্ত। আমি মূসাকে ডেকে আদেশ দিলাম, জালিম জাতির কাছে যাও, তাদের কাছে আমার বার্তা পৌঁছাও, আর আমার নিদর্শন ও বিস্ময়কর ঘটনাবলি তাদের দেখাও, যার কাহিনি আমি তোমাকে শুনিয়েছি। মুয়াসসার আয়াতের শব্দের বাইরে যায় না: যখন আমি মূসাকে ডেকেছিলাম। বাগাভী 'বলা হয়' বলে ডাকের কথাটা আনেন: কিতাব শক্ত করে ধরো। সেই বর্ণনামতে ডাকটি কিতাব দেওয়ার মুহূর্তের।"
          },
          {
            "en": "Al-Qurtubi places it at a third moment: just as you were not at the western side when Allah sent Musa to Pharaoh, so you were not at the side of the Mount when We called Musa, as he came to the appointed meeting with the seventy. For him the two verses mark two scenes, and this appointment is what the Qur'an recounts in 7:155. None of the fetched texts weighs these moments against each other. At any of them, he was not there.",
            "bn": "কুরতুবী ডাকটাকে রাখেন তৃতীয় এক মুহূর্তে। তিনি লেখেন, আল্লাহ যখন মূসাকে ফিরআউনের কাছে পাঠালেন, তখন তুমি যেমন পশ্চিম প্রান্তে হাজির ছিলে না, তেমনি তূরের পাশেও ছিলে না, যখন সত্তরজনকে নিয়ে মূসা নির্ধারিত সাক্ষাতে এলেন আর আমি তাঁকে ডাকলাম। তাঁর হিসেবে দুই আয়াত দুটি আলাদা দৃশ্যের, আর এই সাক্ষাতের কথা কুরআন বলেছে ৭:১৫৫ আয়াতে। এখানে সংগৃহীত তাফসীরগুলো এ মুহূর্তগুলোর কোনোটিকে অন্যটির চেয়ে ভারী করে না। যে মুহূর্তই হোক, তিনি সেখানে ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Named in the Call Itself",
          "bn": "ডাকের ভেতরেই তাঁর পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari also says Musa, and then gives the words he was called with: you were not, O Muhammad, at the side of the mountain when We called Musa with fa-sa-aktubuha lilladhina yattaqun, through to alladhina yattabi'una ar-rasula an-nabiyya al-ummiyya. These are 7:156 and 7:157: I will write it, My mercy, for those who are mindful of Me, give zakat and believe in Our signs, who follow the Messenger, the unlettered Prophet. In the Qur'an they answer Musa's own prayer at the appointment of the seventy.",
            "bn": "তাবারীও মূসা (আঃ)-কেই ডাকের লক্ষ্য ধরেন, তবে ডাকে কী বলা হয়েছিল, তা-ও জানিয়ে দেন। তাঁর ব্যাখ্যা: হে মুহাম্মাদ, তুমি পাহাড়ের পাশে ছিলে না, যখন আমি মূসাকে ডেকেছিলাম এই কথা বলে, ফাসাআকতুবুহা লিল্লাযীনা ইয়াত্তাকূন, আর তার পর থেকে আল্লাযীনা ইয়াত্তাবিঊনার রাসূলান নাবিয়্যাল উম্মিয়্যা পর্যন্ত। এ দুটি ৭:১৫৬ ও ৭:১৫৭ আয়াতের কথা। আমার রহমত আমি লিখে দেব তাদের জন্য, যারা তাকওয়া অবলম্বন করে, যাকাত দেয় ও আমার আয়াতে ঈমান আনে, যারা অনুসরণ করে সেই রসূলের, যিনি উম্মী নবী। কুরআনে এ কথা এসেছে সত্তরজনের সাক্ষাতে মূসার নিজের দোয়ার জবাবে।"
          },
          {
            "en": "On this reading the verse turns back on itself. The call at the Mount, as at-Tabari gives it, already described the unlettered Messenger whom the mindful would follow, so the man reciting the verse in Makkah was absent from a call that spoke of him. At-Tabari then brings the reports about the community of Muhammad ﷺ with kama, as, treating them as the same event, and a narrator in a chain he lists ties it to Musa's prayer in 7:156.",
            "bn": "এ ব্যাখ্যায় আয়াতটি যেন নিজের দিকেই ফিরে তাকায়। তাবারীর বর্ণনামতে তূরের সেই ডাকেই ছিল সেই উম্মী রসূলের পরিচয়, তাকওয়াবানেরা যাঁর অনুসরণ করবে। মক্কায় যিনি এ আয়াত তিলাওয়াত করছেন, যে ডাকের সময় তিনি অনুপস্থিত ছিলেন, সে ডাকেই তাঁর কথা বলা হয়েছিল। নিজের ব্যাখ্যার পর তাবারী মুহাম্মাদ ﷺ-এর উম্মত নিয়ে বর্ণনাগুলো আনেন 'কামা', অর্থাৎ 'যেমন' শব্দ দিয়ে, দুটিকে একই ঘটনা ধরে। তাঁর আনা এক সনদের এক বর্ণনাকারী একে জুড়ে দেন ৭:১৫৬ আয়াতে মূসার দোয়ার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Was His Community Called?",
          "bn": "নাকি ডাক ছিল তাঁর উম্মতের প্রতি?"
        },
        "p": [
          {
            "en": "The second answer is that the call reached the community of Muhammad ﷺ. Ibn Kathir relays it from Muqatil ibn Hayyan: your community, in the loins of their fathers, that they should believe in you when you were sent. At-Tabari relays this side from Qatada too, in a report that the community was called. So the two tafsirs carry Qatada on opposite sides, Musa in Ibn Kathir and the community in at-Tabari; each is given here as its tafsir gives it.",
            "bn": "দ্বিতীয় উত্তর: ডাক পৌঁছেছিল মুহাম্মাদ ﷺ-এর উম্মতের কাছে। ইবন কাসীর এটি আনেন মুকাতিল ইবন হাইয়ান থেকে: তোমার উম্মতকে, যখন তারা বাপ-দাদাদের ঔরসে, যেন তুমি প্রেরিত হলে তারা তোমার উপর ঈমান আনে। তাবারী এ পক্ষেই কাতাদার একটি বর্ণনা আনেন, যাতে উম্মতকে ডাকার কথা আছে। ফলে দুই তাফসীরে কাতাদা দুই দিকে। ইবন কাসীরে তিনি বলেন মূসা, তাবারীতে তিনি আনেন উম্মতের কথা। এখানে প্রতিটি বর্ণনা সেই তাফসীরের নামেই রাখা হলো, যেখানে তা আছে। দুটিকে মেলানোর চেষ্টা করা হয়নি।"
          },
          {
            "en": "Al-Qurtubi spells out what the verse would mean on this side: you were not at the side of the Mount when We spoke to Musa and called your community, and told him of the mercy We had written for you and your community until the end of the world; but We did that as a mercy from Us to you all. On this reading the mercy in the verse's second half becomes the reason for the call itself.",
            "bn": "এই পক্ষে আয়াতের অর্থ কী দাঁড়ায়, কুরতুবী তা খুলে বলেন। তুমি তূরের পাশে ছিলে না, যখন আমি মূসার সঙ্গে কথা বলেছিলাম আর তোমার উম্মতকে ডেকেছিলাম, আর তাঁকে জানিয়েছিলাম, দুনিয়ার শেষ পর্যন্ত তোমার ও তোমার উম্মতের জন্য কী রহমত লিখে রেখেছি। কিন্তু তা আমি করেছি তোমাদের প্রতি আমার রহমত হিসেবে। এ পাঠে আয়াতের দ্বিতীয় অর্ধের রহমতই হয়ে যায় ডাকটির কারণ।"
          },
          {
            "en": "The two answers are kept here as two. Ibn Kathir calls Qatada's Musa the closer to 28:44. Al-Qurtubi and al-Baghawi give Musa first and then the reports, at-Tabari joins the two, and as-Sa'di and al-Muyassar mention only Musa. None of them calls the other answer wrong, and this article does not choose between them. The argument from absence holds on either reading.",
            "bn": "দুটি উত্তর এখানে দুটিই রাখা হলো। ইবন কাসীর কাতাদার 'মূসা'-কে ২৮:৪৪ আয়াতের বেশি কাছের বলেন। কুরতুবী ও বাগাভী আগে মূসার কথা বলে তারপর বর্ণনাগুলো আনেন, তাবারী দুটিকে মিলিয়ে দেন, আর সা'দী ও মুয়াসসার কেবল মূসার কথাই বলেন। কেউই অন্য উত্তরকে ভুল বলেননি, আর এ লেখাও কোনোটি বেছে নেয় না। অনুপস্থিতির যুক্তি দুই পাঠেই সমান টেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Hurayra's Words, or Abu Zur'a's?",
          "bn": "আবু হুরায়রার কথা, নাকি আবু যুরআর?"
        },
        "p": [
          {
            "en": "The report behind the second answer comes by several routes, and the sources differ over whose words it is. Ibn Kathir cites an-Nasa'i's Sunan, in its tafsir section, through Hamza az-Zayyat, al-A'mash, 'Ali ibn Mudrik and Abu Zur'a, from Abu Hurayra (RA), as Abu Hurayra's own statement, adding that Ibn Jarir and Ibn Abi Hatim have it so through Hamza. But Ibn Jarir, he notes, also has it through Waki' and Yahya ibn 'Isa from al-A'mash as Abu Zur'a's own words. Allah knows best, he ends.",
            "bn": "দ্বিতীয় উত্তরের পেছনের বর্ণনাটি এসেছে কয়েকটি সূত্রে, আর কথাটা কার, তা নিয়ে উৎসগুলোই একমত নয়। ইবন কাসীর নাসাঈর উদ্ধৃতি দেন তাঁর সুনানের তাফসীর অংশ থেকে। সূত্র: হামযা আয-যাইয়াত, আ'মাশ, আলী ইবন মুদরিক ও আবু যুরআ হয়ে আবু হুরায়রা (রাঃ), কথাটি আবু হুরায়রার নিজের। তিনি যোগ করেন, ইবন জারীর ও ইবন আবী হাতিমও হামযার সূত্রে একইভাবে এনেছেন। এরপর জানান, ইবন জারীর ওয়াকী ও ইয়াহইয়া ইবন ঈসার সূত্রে আ'মাশ থেকে একে আবু যুরআর নিজের কথা হিসেবেও এনেছেন। শেষে বলেন, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi relays 'Amr ibn Dinar raising it to the Prophet ﷺ, a longer wording from Abu Hurayra, also given in a report from Ibn 'Abbas (RA), and a story from Wahb in which Musa (AS) asks to be shown this community. Al-Baghawi gives Wahb, Abu Zur'a, and a longer version from Ibn 'Abbas that some narrators raised. None of the fetched texts grades any route, and whether the words reach the Prophet ﷺ at all is disputed within them.",
            "bn": "কুরতুবী আনেন আমর ইবন দীনারের বর্ণনা, যিনি একে নবী ﷺ পর্যন্ত পৌঁছান। সঙ্গে আনেন আবু হুরায়রা (রাঃ)-এর এক দীর্ঘতর ভাষ্য, এক বর্ণনায় যা ইবন আব্বাস (রাঃ)-এর নামে। আরও আনেন ওয়াহবের এক কাহিনি, যাতে মূসা (আঃ) এই উম্মতকে দেখতে চান। বাগাভী আনেন ওয়াহব, আবু যুরআ, আর ইবন আব্বাসের এক দীর্ঘ ভাষ্য, যা তাঁর ভাষায় কেউ কেউ নবী ﷺ পর্যন্ত পৌঁছে দিয়েছেন। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এসব সূত্রের মান নির্ণয় করেনি। কথাগুলো আদৌ নবী ﷺ পর্যন্ত পৌঁছায় কি না, তা নিয়ে তাদের ভেতরেই মতভেদ।"
          },
          {
            "en": "So the report is mentioned here, not quoted, and nothing in this article rests on it; the article on 28:44 set the same saying of Abu Zur'a aside for the same reason. None of the tafsirs fetched for this verse attaches a graded, sound hadith to it. The argument needs none. Its first hearers could check for themselves that the man reciting it had never stood at the Mount.",
            "bn": "তাই বর্ণনাটির কেবল উল্লেখ রইল, উদ্ধৃতি নয়, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। ২৮:৪৪ আয়াতের লেখাতেও আবু যুরআর এ কথা একই কারণে পাশে সরিয়ে রাখা হয়েছিল। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে মান-নির্ণীত সহীহ কোনো হাদীস জুড়ে দেয়নি। আয়াতের যুক্তির তা দরকারও নেই। প্রথম শ্রোতারা নিজেরাই যাচাই করতে পারত, যিনি এ আয়াত পড়ছেন, তিনি কখনো তূরে দাঁড়াননি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Mercy Was",
          "bn": "রহমতটা আসলে কী"
        },
        "p": [
          {
            "en": "Wa-lakin rahmatan min rabbik: but a mercy from your Lord. Ibn Kathir supplies the unsaid verb: you witnessed none of this, but Allah revealed it to you and told you of it, a mercy from Him to you, and to His servants by sending you to them. At-Tabari is close: We made it known to you, sent it down to you, told it all in Our Book, and sent you with it as a messenger, a mercy from Us to you and to them.",
            "bn": "ওয়ালাকির রাহমাতাম মির রাব্বিক: কিন্তু তোমার রবের পক্ষ থেকে রহমত। বাক্যাংশটি ছোট, এর ক্রিয়াপদ উহ্য। ইবন কাসীর ভাবটা পূর্ণ করে দেন। এর কিছুই তুমি দেখোনি, কিন্তু আল্লাহ তা তোমার কাছে ওহী করেছেন, তোমাকে জানিয়েছেন। এ তোমার প্রতি তাঁর রহমত, আর তোমাকে বান্দাদের কাছে পাঠিয়ে তাদের প্রতিও রহমত। তাবারীর কথাও প্রায় এক। আমি তোমাকে তা চিনিয়েছি, তোমার কাছে নাযিল করেছি, আমার কিতাবে সবটা তোমাকে শুনিয়েছি, আর তা দিয়ে তোমাকে রসূল করে পাঠিয়েছি, তোমার ও তাদের প্রতি আমার রহমত হিসেবে।"
          },
          {
            "en": "Al-Baghawi finds three gifts in the word: We had mercy on you by sending you, by revealing to you, and by showing you reports that had been hidden from you. At-Tabari also records how the early authorities named the mercy. Mujahid said it was prophethood. Qatada said it was what We have narrated to you. Ibn Zayd said it was the Qur'an We sent down to you. Prophethood, the narrated stories and the Qur'an are three answers that sit easily together.",
            "bn": "বাগাভী এক শব্দের ভেতরে তিনটি দান খুঁজে পান: তোমাকে পাঠিয়ে, তোমার কাছে ওহী করে, আর তোমার কাছ থেকে আড়ালে থাকা খবর তোমাকে জানিয়ে আমি তোমার প্রতি রহমত করেছি। রহমতটা কী, প্রথম যুগের আলিমরা তার কী নাম দিয়েছেন, তাবারী তা-ও লিখে রাখেন। মুজাহিদ বলেন, তোমার রবের রহমত ছিল নবুওয়াত। কাতাদা বলেন, যা আমি তোমাকে শুনিয়েছি। ইবন যায়দ বলেন, যে কুরআন আমি তোমার উপর নাযিল করেছি। নবুওয়াত, শোনানো কাহিনি আর কুরআন, এই তিন উত্তর একসঙ্গে সহজেই থাকতে পারে।"
          },
          {
            "en": "Al-Qurtubi records how the grammarians read the accusative rahmatan. Al-Akhfash: a verbal noun, but We had mercy on you, a mercy. Az-Zajjaj: a purpose, He did that for you for the sake of mercy. Al-Kisa'i: the predicate of an unstated kana, but it was a mercy, and he allows the nominative, it is a mercy; az-Zajjaj reads the nominative as but that was done as a mercy. An-Nahhas gives the sense: you did not witness the prophets' stories, nor were they recited to you, but We sent you and revealed them to you for mercy.",
            "bn": "যবরযুক্ত রাহমাতান শব্দটি ব্যাকরণবিদেরা কীভাবে পড়েছেন, কুরতুবী তা লিখে রাখেন। আখফাশের মতে এটি মাসদার: কিন্তু আমি তোমার প্রতি রহমত করেছি। যাজ্জাজের মতে এটি উদ্দেশ্য বোঝায়: রহমতের জন্যই তিনি তোমার সঙ্গে এমনটি করেছেন। কিসাঈর মতে এটি উহ্য কানা-র খবর: কিন্তু তা ছিল রহমত। কিসাঈ পেশযুক্ত পাঠও বৈধ বলেন, অর্থ: তা রহমত। যাজ্জাজ পেশের অর্থ করেন, কিন্তু তা করা হয়েছে রহমত হিসেবে। নাহহাস অর্থটা সহজ করে দেন। নবীদের কাহিনি তুমি দেখোনি, কেউ তোমাকে পড়েও শোনায়নি, কিন্তু আমি তোমাকে পাঠিয়েছি আর রহমতের জন্য তা তোমার কাছে ওহী করেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Long Without a Warner",
          "bn": "দীর্ঘকাল সতর্ককারীহীন এক জাতি"
        },
        "p": [
          {
            "en": "Li-tundhira qawman ma atahum min nadhirin min qablik: to warn a people to whom no warner came before you. At-Tabari names them as the Arabs, to whom Allah sent His Messenger ﷺ as a mercy, to warn them of His punishment for worshipping idols and setting up rivals beside Him. Al-Qurtubi also says the Arabs, and al-Baghawi the people of Makka. As-Sa'di says the Arabs and Quraysh, among whom a divine message was unknown when he was sent, and for long ages before.",
            "bn": "লিতুনযিরা কাওমাম মা আতাহুম মিন নাযীরিম মিন কাবলিক: যাতে তুমি এমন এক জাতিকে সতর্ক কর, তোমার আগে যাদের কাছে কোনো সতর্ককারী আসেনি। তাবারী বলেন, এরা আরব, যাদের কাছে আল্লাহর রসূল ﷺ প্রেরিত হয়েছিলেন। আল্লাহ তাঁকে রহমত হিসেবে পাঠান, যাতে মূর্তিপূজা আর আল্লাহর সঙ্গে প্রতিমা ও সমকক্ষ দাঁড় করানোর জন্য তিনি তাদের আল্লাহর শাস্তির ভয় দেখান। কুরতুবীও বলেন আরব। বাগাভী আরও নির্দিষ্ট করে বলেন মক্কাবাসী। সা'দী বলেন আরব ও কুরাইশ। রসূল প্রেরণের সময়ে, আর তার আগের দীর্ঘ যুগ ধরে, রিসালাত তাদের কাছে ছিল অচেনা।"
          },
          {
            "en": "Ma'arif al-Qur'an identifies them as the Arabs, the descendants of Isma'il (AS), to whom no prophet was sent after him until the Prophet ﷺ. It meets an obvious objection: 35:24 says there is no community but a warner has passed among them. There is no conflict, Ma'arif explains. This verse means that among this people there had been no prophet for a long time after Isma'il, and the coming of the Prophet ﷺ filled that gap.",
            "bn": "মাআরিফুল কুরআনের মতে এই জাতি আরব, ইসমাঈল (আঃ)-এর বংশধর। তাঁর পর থেকে নবী ﷺ আসা পর্যন্ত তাদের মধ্যে কোনো নবী পাঠানো হয়নি। একটা স্বাভাবিক আপত্তির জবাবও সেখানে আছে। ৩৫:২৪ আয়াত বলে, এমন কোনো উম্মত নেই, যাদের মধ্যে কোনো সতর্ককারী আসেনি। মাআরিফুল কুরআন বলে, দুই আয়াতে কোনো বিরোধ নেই। এ আয়াতের অর্থ, ইসমাঈলের পর দীর্ঘকাল এই জাতির মধ্যে কোনো নবী ছিলেন না, আর নবী ﷺ-এর আগমনে সেই শূন্যতা পূরণ হয়।"
          },
          {
            "en": "As-Sa'di heads off a different misreading. That he warned the Arabs does not mean he was not sent to others. He was an Arab, the Qur'an sent down to him was Arabic, and the Arabs were the first he called directly; so his message was to them as a root, and to others as a branch. He cites 10:2, where revelation comes to a man from among them to warn mankind, and 7:158: say, O people, I am the Messenger of Allah to you all.",
            "bn": "আরেকটি ভুল বোঝার পথ সা'দী আগেই বন্ধ করে দেন। তিনি আরবদের সতর্ক করেছেন, এর মানে এই নয় যে অন্যদের কাছে তিনি প্রেরিত নন। তিনি নিজে আরব, তাঁর উপর নাযিল হওয়া কুরআন আরবি, আর তাঁর দাওয়াত সরাসরি প্রথম পেয়েছিল আরবরাই। তাই তাঁর রিসালাত আরবদের জন্য মূল, আর অন্যদের জন্য তার শাখা। সা'দী দলিল হিসেবে আনেন ১০:২ আয়াত, যেখানে তাদেরই একজনের কাছে ওহী আসে মানুষকে সতর্ক করার জন্য। আর আনেন ৭:১৫৮ আয়াত: বলো, হে মানুষ, আমি তোমাদের সবার প্রতি আল্লাহর রসূল।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Were to Remember",
          "bn": "যা তাদের মনে পড়ার কথা"
        },
        "p": [
          {
            "en": "La'allahum yatadhakkarun: that they might remember. Al-Muyassar and as-Sa'di give it a content: the good he brought, to do it, and the evil he forbade, to leave it. At-Tabari makes it a return: to recall the wrong of the disbelief they persist in, and turn to affirming Allah's oneness and worshipping Him alone. Ibn Kathir: that they be guided by what he brought from Allah. As-Sa'di adds the duty that follows, to hasten to believe and to thank a blessing beyond measure.",
            "bn": "লাআল্লাহুম ইয়াতাযাক্কারূন: যাতে তারা উপদেশ গ্রহণ করে। মুয়াসসার ও সা'দী এই স্মরণের একটা বিষয়বস্তু দেন। তিনি যে ভালো নিয়ে এসেছেন, তা মনে করে করা, আর যে মন্দ নিষেধ করেছেন, তা মনে করে ছাড়া। তাবারীর কাছে এটি ফিরে আসা। যে কুফরে তারা অটল, তার ভুলটা মনে পড়া, তারপর আল্লাহর একত্ব মেনে একমাত্র তাঁরই ইবাদতে ফেরা। ইবন কাসীর সংক্ষেপে বলেন, তিনি আল্লাহর কাছ থেকে যা এনেছেন, তা দিয়ে যেন তারা হিদায়াত পায়। সা'দী পরের দায়িত্বটাও বলে দেন: দ্রুত ঈমান আনা, আর এমন নিয়ামতের শোকর করা, যার মূল্য মাপা যায় না।"
          },
          {
            "en": "The verse describes what it describes: the Arabs and Quraysh of the Prophet's ﷺ time, the first people the warning reached after a long silence. It passes no verdict on any people today, Arab or otherwise, and licenses nothing against any living person or community. Nor does it let anyone brand a people today as the unwarned. The commentators speak of a single people at a single time, before the message reached them.",
            "bn": "আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: নবী ﷺ-এর যুগের আরব ও কুরাইশ, দীর্ঘ নীরবতার পর সতর্কবাণী যাদের কাছে প্রথম পৌঁছেছিল। আজকের কোনো জাতির ব্যাপারে, আরব হোক বা অন্য কেউ, আয়াত কোনো রায় দেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। আজ কোনো জাতিকে সতর্কবাণী-না-পাওয়া বলে দাগিয়ে দেওয়ার সুযোগও এতে নেই। তাফসীরকারেরা কথা বলেছেন নির্দিষ্ট এক সময়ের নির্দিষ্ট এক জাতি নিয়ে, বার্তা পৌঁছানোর আগের অবস্থায়।"
          },
          {
            "en": "For the reader, the verse closes its argument from absence with a word about presence. The Prophet ﷺ was not at the Mount, and neither was I. Yet the call nobody in Makkah heard has been told to me in words I can read, and the verse names that telling a mercy. The warning has come; I cannot say no warner reached me. What is left is its last word, yatadhakkarun: to let what I know become what I remember, and then act on it.",
            "bn": "পাঠকের জন্য আয়াতটি অনুপস্থিতির যুক্তি শেষ করে উপস্থিতির এক কথায়। নবী ﷺ তূরে ছিলেন না, আমিও ছিলাম না। তবু যে ডাক মক্কার কেউ শোনেনি, তার খবর আজ এমন ভাষায় আমার কাছে এসেছে, যা আমি পড়তে পারি। আর আয়াত এই জানানোকেই রহমত বলছে। সতর্কবাণী এসে গেছে। কোনো সতর্ককারী আসেনি, এ কথা আমি আর বলতে পারি না। বাকি থাকে আয়াতের শেষ শব্দ, ইয়াতাযাক্কারূন: যা জানি তাকে মনে রাখা, তারপর সে অনুযায়ী আমল করা।"
          }
        ]
      }
    ]
  },
  "28:47": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Left Hanging",
          "bn": "যে বাক্য শেষ হয় না"
        },
        "p": [
          {
            "en": "The verse opens with wa-lawlā, \"and were it not that,\" and then never finishes its own sentence. It describes a disaster striking people for what their hands sent ahead, then quotes their cry — \"Our Lord, why did You not send us a messenger, so we could follow Your signs and be among the believers?\" — and there it stops. The reply the grammar is waiting for simply does not arrive. A reader expects a \"then We would have...\" and meets instead a silence the eye keeps reaching across.",
            "bn": "আয়াতটি শুরু হয় ‘ওয়ালাওলা’ দিয়ে, মানে ‘আর যদি এমন না হতো যে’, অথচ বাক্যটা আর শেষই করে না। এতে বলা হয়, মানুষের নিজ হাতের কামাইয়ের কারণে তাদের উপর বিপদ নেমে আসে। তারপর তাদের আকুতি তুলে ধরা হয়: হে আমাদের রব, আপনি আমাদের কাছে একজন রাসূল পাঠালেন না কেন? পাঠালে তো আমরা আপনার আয়াত মেনে চলতাম, মুমিনদের দলে থাকতাম। এটুকু বলেই বাক্য থেমে যায়। ব্যাকরণ যে জবাবের অপেক্ষায় থাকে, তা আর আসে না। পাঠক আশা করেন ‘তাহলে আমি...’ ধরনের কিছু, কিন্তু পান কেবল নীরবতা, আর চোখ বারবার সেই ফাঁক পেরিয়ে জবাব খোঁজে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both name this plainly: the answer to lawlā is maḥdhūf, deleted. The sentence trails off on purpose. Both supply the missing clause the same way — laʿājalnāhum bi-l-ʿuqūba, \"We would have hastened the punishment upon them.\" Read in full, the thought runs: were it not that a blow would fall on them for their sins, and that they would then be able to plead a missing messenger, We would have punished them at once. The gap in the sentence is exactly where that mercy is held.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই কথাটা সোজাসুজি বলেন: ‘লাওলা’র জবাবটি মাহযুফ, অর্থাৎ উহ্য। বাক্যটা ইচ্ছে করেই অসমাপ্ত রাখা হয়েছে। দুজনেই উহ্য অংশটি একইভাবে পূরণ করেন: ‘লাআজালনাহুম বিল-উকুবা’, অর্থাৎ আমি তাদের তাড়াতাড়ি শাস্তি দিয়ে দিতাম। পুরোটা মিলিয়ে ভাবটা দাঁড়ায়: যদি এমন না হতো যে গুনাহের কারণে তাদের উপর আঘাত নেমে এলে তারা রাসূল না পাঠানোর অজুহাত তুলতে পারত, তবে আমি তখনই তাদের শাস্তি দিতাম। বাক্যের এই ফাঁকটুকুর ভেতরেই সেই রহমত ধরা আছে।"
          },
          {
            "en": "Al-Qurtubi adds a second grammatical note. Fanattabiʿa, \"so we could follow,\" stands in the subjunctive as the answer to a taḥḍīḍ, a sentence of urging; the imagined complaint urges God, after the fact, to have done what He did not do. The whole construction is a complaint God quotes only in order to refuse it. By leaving His own reply unspoken, the verse lets the reader feel the weight of a punishment held back, rather than announcing the holding-back out loud.",
            "bn": "কুরতুবী ব্যাকরণের আরেকটি দিক দেখান। ‘ফানাত্তাবিআ’, অর্থাৎ ‘তাহলে আমরা অনুসরণ করতাম’, এখানে মানসুব হয়েছে তাহযীযের জবাব হিসেবে; তাহযীয মানে তাগিদ দেওয়ার বাক্য। কল্পিত এই নালিশ যেন সময় পেরিয়ে যাওয়ার পর আল্লাহকে তাগিদ দিচ্ছে: যা তিনি করেননি, তা কেন করলেন না। গোটা গঠনটাই এমন এক অভিযোগ, যা আল্লাহ উদ্ধৃত করেন কেবল নাকচ করার জন্য। নিজের জবাবটা অনুচ্চারিত রেখে আয়াত মুখে কিছু ঘোষণা করে না; বরং পাঠককে অনুভব করায়, একটা শাস্তি ঠেকিয়ে রাখা হয়েছে, আর তার ভার কতখানি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blow and the Hands",
          "bn": "আঘাত আর নিজ হাতের কামাই"
        },
        "p": [
          {
            "en": "What is the muṣība, the thing that would strike them? At-Tabari, al-Qurtubi and al-Baghawi agree that it is not ordinary misfortune here but ʿadhāb wa-niqma — punishment and retribution for disbelief. At-Tabari glosses the whole clause as God's statement that, had His wrath come down on these people for rejecting their Lord and piling up sins before any messenger reached them, they would have had a grievance. The disaster in view is divine, deserved, and tied to what they themselves had done.",
            "bn": "যে জিনিসটা তাদের উপর আঘাত হানত, সেই ‘মুসিবা’ কী? তাবারী, কুরতুবী ও বাগাভী একমত, এখানে তা সাধারণ দুর্ভাগ্য নয়, বরং ‘আযাব ওয়া নিকমা’: কুফরির শাস্তি ও প্রতিফল। তাবারী পুরো বাক্যটির ব্যাখ্যায় বলেন, আল্লাহ জানাচ্ছেন, কোনো রাসূল পৌঁছানোর আগেই রবকে অস্বীকার আর গুনাহের পর গুনাহ জমানোর কারণে যদি এদের উপর তাঁর গজব নেমে আসত, তবে তাদের হাতে একটা নালিশ থেকে যেত। এখানে যে বিপদের কথা, তা আল্লাহর পক্ষ থেকে, তাদের প্রাপ্য, আর তাদের নিজেদের কাজের সঙ্গেই বাঁধা।"
          },
          {
            "en": "And what their hands sent ahead? At-Tabari reads bimā qaddamat aydīhim simply as bimā iktasabū, \"for what they earned.\" Al-Qurtubi asks why the Qur'an names the hands in particular, and answers that most of what a person acquires is acquired through them, so the hand stands for the whole record of deeds. He specifies the content as kufr and acts of disobedience. The image is of people walking toward a reckoning they have been assembling with their own grip, deed after deed, sent on ahead of them.",
            "bn": "আর ‘তাদের হাত যা আগে পাঠিয়েছে’ বলতে কী? তাবারী ‘বিমা কাদ্দামাত আইদীহিম’ সোজা অর্থে নেন, ‘বিমা ইকতাসাবু’, অর্থাৎ তারা যা কামিয়েছে তার কারণে। কুরতুবী প্রশ্ন তোলেন, কুরআন বিশেষ করে হাতের কথা বলল কেন। জবাবে বলেন, মানুষ যা অর্জন করে তার বেশির ভাগই হাত দিয়েই করে, তাই হাত এখানে গোটা আমলনামার প্রতীক। আর হাত যা পাঠিয়েছে, তা বলতে তিনি নির্দিষ্ট করে বোঝান কুফর ও নাফরমানি। ছবিটা এমন: মানুষ এক হিসাবের দিকে হেঁটে যাচ্ছে, যা সে নিজের হাতেই একটু একটু করে জোগাড় করেছে, একটার পর একটা আমল আগেভাগে পাঠিয়ে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Room for the Plea",
          "bn": "অজুহাতের দরজা বন্ধ"
        },
        "p": [
          {
            "en": "Here is the verse's heart. Ibn Kathir reads the deleted clause as an unstated \"and so We sent you to them\": We sent you, Muhammad ﷺ, li-tuqīma ʿalayhim al-ḥujja wa-li-taqṭaʿa ʿudhrahum — to establish the proof against them and to cut off their excuse — so that when punishment comes for their disbelief, they cannot argue that no messenger and no warner ever reached them. The messenger's arrival is not only guidance offered; it is a legal door being shut, so a particular complaint can never again be raised.",
            "bn": "এখানেই আয়াতের প্রাণ। ইবন কাসীর উহ্য অংশটিকে পড়েন এভাবে: ‘তাই আমি তোমাকে তাদের কাছে পাঠিয়েছি’। হে মুহাম্মাদ ﷺ, আমি তোমাকে পাঠিয়েছি ‘লিতুকীমা আলাইহিমুল হুজ্জা ওয়া লিতাকতাআ উযরাহুম’, অর্থাৎ তাদের বিরুদ্ধে প্রমাণ কায়েম করতে আর তাদের অজুহাতের পথ বন্ধ করতে। যাতে কুফরির কারণে শাস্তি এলে তারা বলতে না পারে, আমাদের কাছে তো কোনো রাসূল বা সতর্ককারী আসেনি। রাসূলের আগমন শুধু হেদায়েতের ডাক নয়। এ যেন আইনের একটা দরজা বন্ধ হয়ে যাওয়া, যাতে এই নির্দিষ্ট নালিশটা আর কখনো তোলা না যায়।"
          },
          {
            "en": "As-Sa'di, in a single compact line, says the same: fa-arsalnāka yā Muḥammad, li-dafʿi ḥujjatihim wa-qaṭʿi maqālatihim — \"so We sent you, Muhammad, to repel their argument and to cut off their claim.\" The \"claim\" is precisely the sentence the verse quotes and leaves hanging: if only You had sent us someone. Once a warner has actually come, that sentence is no longer available to anyone. The excuse is not defeated in debate; it is removed in advance, taken off the table before the Day of accounting ever arrives.",
            "bn": "সাদী এক লাইনেই একই কথা বলেন: ‘ফাআরসালনাকা ইয়া মুহাম্মাদ, লিদাফয়ি হুজ্জাতিহিম ওয়া কাতয়ি মাকালাতিহিম’, অর্থাৎ হে মুহাম্মাদ, তাই আমি তোমাকে পাঠিয়েছি তাদের যুক্তি খণ্ডন করতে আর তাদের মুখের কথা বন্ধ করতে। এই ‘কথা’ ঠিক সেই বাক্য, যা আয়াত উদ্ধৃত করে অসমাপ্ত রেখে দেয়: আপনি যদি আমাদের কাছে কাউকে পাঠাতেন! একবার সত্যি সত্যি সতর্ককারী এসে গেলে সেই বাক্য আর কেউ বলতে পারে না। তর্ক করে অজুহাতটাকে হারানো হয় না; হিসাবের দিন আসার অনেক আগেই সেটাকে আগেভাগে সরিয়ে ফেলা হয়।"
          },
          {
            "en": "This is why the verse belongs to God's justice before anything else. He has bound Himself, the commentators say, not to punish until the warning has genuinely arrived. A person may still refuse the warner — many did, as the next verse shows — but refusal is then a choice made with open eyes. What God will not permit is a punishment met with an honest \"we were never told.\" That protest, the verse quietly guarantees, will have no owner.",
            "bn": "এ কারণেই আয়াতটি সবার আগে আল্লাহর ইনসাফের কথা। মুফাসসিরগণ বলেন, আল্লাহ নিজের উপর এটা বাধ্যতামূলক করে নিয়েছেন: সতর্কবার্তা সত্যিই না পৌঁছানো পর্যন্ত তিনি শাস্তি দেবেন না। এরপরও মানুষ সতর্ককারীকে ফিরিয়ে দিতে পারে, অনেকে দিয়েছেও, পরের আয়াতই তা দেখায়। কিন্তু তখন সেই প্রত্যাখ্যান জেনেবুঝে নেওয়া সিদ্ধান্ত। আল্লাহ যা হতে দেবেন না, তা হলো এমন শাস্তি, যার সামনে কেউ সত্যি সত্যি বলতে পারে, ‘আমাদের তো কেউ জানায়নি’। আয়াত নিঃশব্দে নিশ্চয়তা দেয়: এই নালিশ তোলার মতো কেউ থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Qur'an Repeats Itself",
          "bn": "কুরআন বারবার যা বলে"
        },
        "p": [
          {
            "en": "Ibn Kathir reinforces the point by gathering other verses that say it outright. The clearest is 4:165: God sent \"messengers as bearers of good news and as warners, so that mankind would have no plea against God after the messengers\" — rusulan mubashshirīna wa-mundhirīna li-allā yakūna li-n-nāsi ʿalā Allāhi ḥujjatun baʿda r-rusul. At-Tabari independently closes his comment on our verse with that very phrase. The sending of messengers is designed, among its purposes, to leave no argument standing before God on the Day of accounting.",
            "bn": "ইবন কাসীর আরও কয়েকটি আয়াত এনে কথাটা জোরালো করেন, যেখানে একই কথা সরাসরি বলা আছে। সবচেয়ে স্পষ্ট ৪:১৬৫ আয়াত: আল্লাহ পাঠিয়েছেন ‘সুসংবাদদাতা ও সতর্ককারী রাসূলদের, যাতে রাসূলদের পরে আল্লাহর বিরুদ্ধে মানুষের কোনো যুক্তি না থাকে’: ‘রুসুলান মুবাশশিরীনা ওয়া মুনযিরীনা লিআল্লা ইয়াকূনা লিন-নাসি আলাল্লাহি হুজ্জাতুন বাদার-রুসুল’। তাবারীও আলাদাভাবে আমাদের আয়াতের ব্যাখ্যা শেষ করেন ঠিক এই বাক্য দিয়ে। রাসূল পাঠানোর উদ্দেশ্যগুলোর একটি হলো, হিসাবের দিন আল্লাহর সামনে কোনো যুক্তি যেন টিকে না থাকে।"
          },
          {
            "en": "He cites 6:156 and 6:157 next, where God names the excuses His Book forecloses: lest you say, \"the Scripture was sent down only to two communities before us, and we knew nothing of their study,\" or, \"had it come to us, we would have been better guided than they.\" Then comes the answer: \"so a clear proof has now come to you from your Lord, and guidance and mercy.\" The pattern matches our verse exactly: an excuse imagined in full, quoted, then cancelled by the arrival of revelation.",
            "bn": "এরপর তিনি ৬:১৫৬ ও ৬:১৫৭ আয়াত আনেন। সেখানে আল্লাহ নিজেই সেই অজুহাতগুলো বলে দেন, যার পথ তাঁর কিতাব আগেভাগেই বন্ধ করে দেয়: পাছে তোমরা বলো, ‘কিতাব তো নাজিল হয়েছিল কেবল আমাদের আগের দুই সম্প্রদায়ের উপর, আর তাদের পড়াশোনার কিছুই আমরা জানতাম না’; কিংবা বলো, ‘আমাদের উপর কিতাব নাজিল হলে আমরা তাদের চেয়ে বেশি হেদায়েত পেতাম’। তারপর জবাব: ‘তোমাদের রবের কাছ থেকে তোমাদের কাছে এখন স্পষ্ট প্রমাণ, হেদায়েত ও রহমত এসে গেছে’। ধাঁচটা আমাদের আয়াতের সঙ্গে হুবহু মেলে: আগে অজুহাতটা পুরোপুরি কল্পনা করে উদ্ধৃত করা হয়, তারপর ওহি এসে তা বাতিল করে দেয়।"
          },
          {
            "en": "The third is 5:19, addressed to the People of the Scripture: God's messenger has come \"after a break in the messengers, lest you say, no bringer of good news and no warner came to us — but now a bringer of good news and a warner has come to you.\" The structure never varies across them. God states the alibi a person might reach for, then removes its ground by sending someone. Ibn Kathir notes that such verses are many; this is a fixed principle of His dealing, not a single remark.",
            "bn": "তৃতীয়টি ৫:১৯ আয়াত, যেখানে আহলে কিতাবকে বলা হয়েছে: আল্লাহর রাসূল এসেছেন ‘রাসূলদের আগমনে দীর্ঘ বিরতির পর, যাতে তোমরা বলতে না পারো, আমাদের কাছে কোনো সুসংবাদদাতা বা সতর্ককারী আসেনি। এখন তো তোমাদের কাছে সুসংবাদদাতা ও সতর্ককারী এসে গেছেন’। সব কটি আয়াতে ধাঁচ একই। মানুষ যে ছুতা ধরতে পারে, আল্লাহ আগে তা বলে দেন, তারপর কাউকে পাঠিয়ে সেই ছুতার ভিতটাই সরিয়ে দেন। ইবন কাসীর বলেন, এমন আয়াত অনেক। এটা আল্লাহর আচরণের এক স্থায়ী নীতি, কোনো বিচ্ছিন্ন মন্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why He Sent the Warners",
          "bn": "তিনি কেন সতর্ককারী পাঠালেন"
        },
        "p": [
          {
            "en": "The Qur'an's logic has a striking echo in the Sunnah. Al-Mughira ibn Shu'ba (RA) reported that Saʿd ibn ʿUbada (RA) once spoke of his fierce jealousy over his wife, and word of it reached the Prophet ﷺ. He answered that he himself was more jealous than Saʿd, and God more jealous still, and that out of that jealousy God forbade shameful deeds open and hidden. Then came the sentence that touches our verse: \"there is none who likes that the people should repent to Him and beg His pardon than Allah, and for this reason He sent the warners and the givers of good news.\" It is in Sahih al-Bukhari.",
            "bn": "কুরআনের এই যুক্তির চমৎকার প্রতিধ্বনি পাওয়া যায় সুন্নাহয়। মুগীরা ইবন শুবা (রাঃ) বর্ণনা করেন, সাদ ইবন উবাদা (রাঃ) একবার নিজের স্ত্রীকে নিয়ে তীব্র আত্মমর্যাদাবোধের কথা বলেছিলেন, আর সে কথা নবী ﷺ-এর কানে পৌঁছায়। তিনি বললেন, তিনি নিজে সাদের চেয়েও বেশি আত্মমর্যাদাবোধ রাখেন, আর আল্লাহ রাখেন তাঁর চেয়েও বেশি; সেই আত্মমর্যাদাবোধের কারণেই আল্লাহ প্রকাশ্য ও গোপন সব অশ্লীল কাজ হারাম করেছেন। তারপর এল সেই বাক্য, যা আমাদের আয়াতকে ছুঁয়ে যায়: ‘মানুষ তাঁর কাছে তওবা করুক আর ক্ষমা চাক, এটা আল্লাহর চেয়ে বেশি আর কেউ পছন্দ করে না; এ কারণেই তিনি সতর্ককারী ও সুসংবাদদাতাদের পাঠিয়েছেন’। হাদিসটি সহিহ বুখারীতে আছে।"
          },
          {
            "en": "The word the translator renders by that whole phrase is one Arabic term, al-ʿudhr — the excuse, the acceptable plea. God loves to leave room for it, the hadith says, and so He sent al-mubashshirīn wa-l-mundhirīn, the bringers of good news and the warners, the same pairing the cross-verses use. Verse 28:47 shows that disposition from the other side. God so values that no one be caught without an excuse that He holds back a deserved punishment until a warner has removed the last ground for one. Being warned is no threat held over us. It is God refusing to let us be ambushed.",
            "bn": "অনুবাদক এই পুরো বাক্যাংশ দিয়ে যা বোঝাচ্ছেন, মূলে তা একটিমাত্র আরবি শব্দ: ‘আল-উযর’, অর্থাৎ ওজর, গ্রহণযোগ্য কৈফিয়ত। হাদিস বলছে, আল্লাহ এই ওজরের সুযোগ রাখতে ভালোবাসেন, তাই তিনি পাঠিয়েছেন ‘আল-মুবাশশিরীন ওয়াল-মুনযিরীন’, সুসংবাদদাতা ও সতর্ককারীদের; ঠিক এই জোড়া শব্দই আমরা আগের আয়াতগুলোতে দেখেছি। ২৮:৪৭ আয়াত একই মেজাজ দেখায় উল্টো দিক থেকে। কেউ যেন ওজর ছাড়া ধরা না পড়ে, আল্লাহর কাছে এটা এতই গুরুত্বপূর্ণ যে সতর্ককারী এসে ওজরের শেষ ভিতটুকু সরিয়ে না দেওয়া পর্যন্ত তিনি প্রাপ্য শাস্তিও আটকে রাখেন। সতর্ক করা আমাদের মাথার উপর ঝুলিয়ে রাখা কোনো হুমকি নয়। এ হলো আল্লাহর এমন ব্যবস্থা, যাতে আমরা অতর্কিতে ধরা না পড়ি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Excuse in a Long Silence",
          "bn": "দীর্ঘ নীরবতাও ওজর নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses over who \"them\" refers to. He reports two identifications: the Quraysh, the Arabs of Makkah to whom the Prophet ﷺ was directly sent, and, on another view, the People of the Scripture. He lets both stand without forcing a choice, as commentators often do when the wording fits more than one audience. Either way the subject is people who had rejected the truth, and the verse's concern stays the same: that none of them be able to say the truth never came to them.",
            "bn": "‘তাদের’ বলতে কাদের বোঝানো হয়েছে, এ প্রশ্নে কুরতুবী একটু থামেন। তিনি দুটি মত উল্লেখ করেন: কুরাইশ, অর্থাৎ মক্কার সেই আরবরা, যাদের কাছে নবী ﷺ সরাসরি প্রেরিত হয়েছিলেন; আর অন্য মতে আহলে কিতাব। তিনি জোর করে একটি বেছে না নিয়ে দুটিই রেখে দেন। শব্দ যখন একাধিক শ্রোতার সঙ্গে খাপ খায়, মুফাসসিরগণ প্রায়ই এমন করেন। যে মতই ধরা হোক, কথা হচ্ছে সত্য প্রত্যাখ্যানকারী লোকদের নিয়ে, আর আয়াতের চিন্তা একই থাকে: তাদের কেউ যেন বলতে না পারে, সত্য তো আমাদের কাছে আসেইনি।"
          },
          {
            "en": "On the deleted clause, al-Qurtubi records a deeper reading from al-Qushayri. The point of the ellipsis, he says, is this: these disbelievers were not without excuse, for the earlier revealed laws and the call to God's oneness had reached them. But the era since the last messenger had grown long — taṭāwala l-ʿahd — so were God to punish them now, one might protest that so much time had passed his forgetting should be forgiven, and imagine that a valid excuse. There is no real excuse once the news of the messengers has reached a people.",
            "bn": "উহ্য অংশটি নিয়ে কুরতুবী কুশাইরীর আরও গভীর একটি ব্যাখ্যা তুলে ধরেন। কুশাইরী বলেন, বাক্যটা অসমাপ্ত রাখার মর্ম এই: এই কাফেররা আসলে ওজরহীন ছিল না, কারণ আগে নাজিল হওয়া শরিয়ত আর তাওহিদের দাওয়াত তাদের কাছে পৌঁছে গিয়েছিল। কিন্তু শেষ রাসূলের পর অনেক কাল কেটে গিয়েছিল, ‘তাতাওয়ালাল-আহদ’। তাই এখন আল্লাহ তাদের শাস্তি দিলে কেউ হয়তো আপত্তি তুলত, এত দীর্ঘ সময় পেরিয়ে গেছে, ভুলে যাওয়াটা তো মাফ হওয়া উচিত; আর ভাবত, এটাই বৈধ ওজর। অথচ রাসূলদের খবর কোনো জাতির কাছে একবার পৌঁছে গেলে আর কোনো সত্যিকারের ওজর থাকে না।"
          },
          {
            "en": "So, al-Qushayri concludes, God \"completed the removal of the excuse and completed the clarification\" by sending Muhammad ﷺ afresh, for God has decreed that He punishes no servant until the clarification, the proof, and the sending of messengers are complete. Al-Qurtubi also notes, as a separate debate, that some argued from this verse that reason alone obliges faith; he reports the view rather than settling it. The governing idea holds: punishment waits on warning, here renewed.",
            "bn": "তাই কুশাইরীর উপসংহার: আল্লাহ মুহাম্মাদ ﷺ-কে নতুন করে পাঠিয়ে ‘ওজরের পথ পুরোপুরি বন্ধ করেছেন, আর বিষয়টা পুরোপুরি স্পষ্ট করে দিয়েছেন’। কারণ আল্লাহ স্থির করে রেখেছেন, বয়ান, প্রমাণ আর রাসূল প্রেরণ পূর্ণ না হওয়া পর্যন্ত তিনি কোনো বান্দাকে শাস্তি দেন না। কুরতুবী আলাদা একটি বিতর্ক হিসেবে আরও জানান, কেউ কেউ এ আয়াত থেকে যুক্তি দিয়েছেন যে শুধু বুদ্ধি-বিবেকই ঈমান আনা ওয়াজিব করে দেয়। তিনি মতটি উল্লেখ করেন, মীমাংসা করেন না। মূল কথা অটল থাকে: সতর্ক করার আগে শাস্তি আসে না, আর এখানে সেই সতর্কবার্তা নতুন করে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Dressed as Justice",
          "bn": "রহমত এসেছে ইনসাফের বেশে"
        },
        "p": [
          {
            "en": "Read beside the verse before it, the mercy becomes unmistakable. In 28:46 the Prophet ﷺ is called \"a mercy from your Lord, to warn a people to whom no warner had come before you.\" Verse 28:47 then says what that mercy spares them from. The sending is mercy precisely because it is also justice: God arranging that no one will stand before Him stripped of a fair hearing. The warning is not the opposite of compassion; it is the shape compassion takes when a reckoning is real and coming.",
            "bn": "ঠিক আগের আয়াতের পাশে রেখে পড়লে রহমতটা আর চোখ এড়ায় না। ২৮:৪৬ আয়াতে নবী ﷺ-কে বলা হয়েছে ‘তোমার রবের পক্ষ থেকে রহমত, যাতে তুমি এমন এক সম্প্রদায়কে সতর্ক করো, যাদের কাছে তোমার আগে কোনো সতর্ককারী আসেনি’। এরপর ২৮:৪৭ আয়াত বলে, সেই রহমত তাদের কিসের হাত থেকে বাঁচায়। রাসূল পাঠানো রহমত, ঠিক এই কারণে যে তা একই সঙ্গে ইনসাফও: আল্লাহ এমন ব্যবস্থা করেছেন, যাতে কাউকেই ন্যায্য শুনানি ছাড়া তাঁর সামনে দাঁড়াতে না হয়। সতর্কবার্তা দয়ার উল্টো কিছু নয়। হিসাব যখন সত্যিই আছে এবং আসছে, তখন দয়া এই রূপই নেয়।"
          },
          {
            "en": "There is a quiet comfort in this, and a quiet demand. The comfort is that God does not spring punishment on the unwarned; He gives the word first, and time with the word. The demand is that the time is not neutral. Every day the warning stands unanswered is a day of the excuse being dismantled, not being built. The space God leaves is room to return, not permission to delay, and the one who mistakes the one for the other is spending the very mercy that was meant to save him.",
            "bn": "এর ভেতরে আছে এক নীরব সান্ত্বনা, আর এক নীরব দাবি। সান্ত্বনা হলো, যাকে সতর্ক করা হয়নি, আল্লাহ তার উপর হঠাৎ শাস্তি চাপিয়ে দেন না। তিনি আগে বার্তা পাঠান, আর বার্তার সঙ্গে সময়ও দেন। দাবি হলো, সেই সময়টা নিরপেক্ষ নয়। সতর্কবার্তায় সাড়া না দিয়ে কাটানো প্রতিটি দিন ওজর গড়ার দিন নয়, ওজর ভেঙে পড়ার দিন। আল্লাহ যে অবকাশ দেন, তা ফিরে আসার সুযোগ, দেরি করার অনুমতি নয়। যে একটাকে অন্যটা ভেবে বসে, সে আসলে সেই রহমতটুকুই খরচ করে ফেলছে, যা রাখা হয়েছিল তাকে বাঁচানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Verdict This Is",
          "bn": "রায়টি আসলে কার"
        },
        "p": [
          {
            "en": "A word of care is needed here, as with every verse that speaks of a people under warning. The verse describes those who rejected the truth after it reached them, and states a principle about God's own justice in warning before He punishes. It licenses nothing against any living person or community, and is no verdict any human may pass on a neighbour. The identifications the commentators debated — Quraysh, or the People of the Scripture — concern the first audience of a seventh-century address, not a charter for suspicion today. The judgment it describes is God's alone.",
            "bn": "এখানে একটু সাবধানে কথা বলা দরকার, যেমন দরকার সতর্ক-করা কোনো জাতির কথা বলা প্রতিটি আয়াতেই। আয়াতটি তাদের কথা বলে, যাদের কাছে সত্য পৌঁছানোর পরও তারা তা প্রত্যাখ্যান করেছিল। সঙ্গে আল্লাহর নিজের ইনসাফের একটি নীতিও জানায়: শাস্তি দেওয়ার আগে তিনি সতর্ক করেন। এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুই বৈধ করে না, আর কোনো মানুষ এ দিয়ে তার প্রতিবেশীর উপর রায় দিতে পারে না। মুফাসসিররা যে পরিচয় নিয়ে মতভেদ করেছেন, কুরাইশ নাকি আহলে কিতাব, তা সপ্তম শতকের সেই সম্বোধনের প্রথম শ্রোতাদের নিয়ে; আজ কাউকে সন্দেহ করার সনদ নয়। আয়াত যে বিচারের কথা বলে, তা কেবল আল্লাহর।"
          },
          {
            "en": "What the verse does leave in a reader's hands is lighter and more personal. If being warned is a mercy, I have already received it; the Qur'an in front of me is the warner the earlier peoples pleaded for. The honest question is no longer whether the message came, but what I have done since it did. And because the mercy of being told can pass through me to someone else, a gentle duty is folded into it: to warn the way God warns, hoping for a person rather than condemning him.",
            "bn": "তবে আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা অনেক হালকা, অনেক ব্যক্তিগত। সতর্কবাণী পাওয়া যদি রহমত হয়, সে রহমত আমি আগেই পেয়ে গেছি। আমার সামনে রাখা কুরআনই সেই সতর্ককারী, আগের জাতিরা যার জন্য আকুতি জানিয়েছিল। তাই সত্যিকারের প্রশ্ন আর এটা নয় যে বার্তা এসেছিল কি না। প্রশ্ন হলো, আসার পর আমি কী করেছি। আর জানতে পারার এই রহমত আমার হাত দিয়ে আরেকজনের কাছেও পৌঁছাতে পারে। তাই এর ভেতরে একটা কোমল দায়িত্বও আছে: আল্লাহ যেভাবে সতর্ক করেন, সেভাবে সতর্ক করা; মানুষটিকে দোষী সাব্যস্ত করে নয়, তার ভালোর আশা রেখে।"
          }
        ]
      }
    ]
  },
  "28:48": {
    "sections": [
      {
        "h": {
          "en": "The Excuse Gone, a Condition Appears",
          "bn": "ওজর ফুরাল, এবার শর্ত"
        },
        "p": [
          {
            "en": "In 28:47 people are pictured pleading that no messenger had reached them. Here the messenger has come. Fa-lamma ja'ahumu l-haqqu min 'indina: then, when the truth came to them from Us, they said, why was he not given the like of what Musa was given? Ibn Kathir joins the two verses. Those who would have argued, had they been punished before the proof was set up, that no messenger came to them are the ones who, once the truth came on the tongue of Muhammad ﷺ, answered with obstinacy.",
            "bn": "২৮:৪৭ আয়াতে একদল মানুষের ওজরের কথা ছিল: আমাদের কাছে তো কোনো রাসূল আসেননি। এখানে রাসূল এসে গেছেন। ফালাম্মা জাআহুমুল হাক্কু মিন ইনদিনা: তারপর আমার কাছ থেকে যখন তাদের কাছে সত্য এল, তারা বলল, মূসাকে যা দেওয়া হয়েছিল, তাঁকে তেমন কিছু দেওয়া হলো না কেন? ইবন কাসীর দুই আয়াতকে এক সুতায় গাঁথেন। প্রমাণ কায়েম হওয়ার আগে শাস্তি এলে যারা যুক্তি দিত যে তাদের কাছে কোনো রাসূল আসেননি, মুহাম্মাদ ﷺ-এর জবানে সত্য আসার পর তারাই জবাব দিল একগুঁয়েমি দিয়ে।"
          },
          {
            "en": "What is the truth that came? At-Tabari, al-Qurtubi and al-Baghawi say it is Muhammad ﷺ, and at-Tabari adds, with the message from Allah to them. As-Sa'di says it is the Qur'an that Allah revealed to him, and calls it the truth in which there is no doubt. The two answers meet, since the Messenger came with the Book. Either way, the verse has named what came as the truth, and as from Us, before it lets anyone object.",
            "bn": "যে সত্য এল, সেটা কী? তাবারী, কুরতুবী ও বাগাভী বলেন, তিনি মুহাম্মাদ ﷺ। তাবারী যোগ করেন, আল্লাহর পক্ষ থেকে তাদের কাছে রিসালাত নিয়ে। সা'দীর মতে এ হলো কুরআন, যা আল্লাহ তাঁর কাছে ওহী করেছেন। তিনি একে বলেন এমন সত্য, যাতে কোনো সন্দেহ নেই। দুই জবাব এক জায়গায় এসে মেলে, কারণ রাসূল এসেছিলেন কিতাব নিয়েই। যেটাই ধরা হোক, কাউকে আপত্তি তুলতে দেওয়ার আগেই আয়াতটি জানিয়ে দিয়েছে, যা এসেছে তা সত্য, আর তা এসেছে আল্লাহর কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Like of What, Exactly?",
          "bn": "ঠিক কিসের মতো কিছু?"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi explain lawla here as halla, a pressing why not. What did they want him to have? Ibn Kathir, adding and Allah knows best, takes it to be Musa's many signs: the staff and the hand, the flood, the locusts, the frogs and the blood, the parting of the sea, the shade of the clouds, the manna and the quails. Al-Baghawi also puts the signs first, such as the white hand and the staff. On this reading they were asking for something to look at.",
            "bn": "কুরতুবী ও বাগাভী এখানে লাওলা শব্দের অর্থ করেন হাল্লা, মানে জোর দিয়ে বলা, কেন নয়? তারা তাঁর হাতে কী দেখতে চেয়েছিল? ইবন কাসীর 'আল্লাহই ভালো জানেন' বলে নিয়ে জানান, তারা চেয়েছিল মূসা (আঃ)-এর অনেক নিদর্শনের মতো কিছু: লাঠি আর হাত, তুফান, পঙ্গপাল, ব্যাঙ আর রক্ত, সাগর ভাগ হওয়া, মেঘের ছায়া, মান্না আর সালওয়া। বাগাভীও আগে রাখেন নিদর্শনের কথা, যেমন উজ্জ্বল সাদা হাত আর লাঠি। এই অর্থ ধরলে তাদের দাবি ছিল চোখে দেখার মতো কিছু।"
          },
          {
            "en": "Others hear a demand about how a Book should arrive. As-Sa'di explains: a Book sent down to him from heaven all at once. At-Tabari says simply, of the Book. Al-Baghawi gives the all-at-once view after it, under the words it is said. Al-Qurtubi joins both demands: the staff and the white hand, and a Qur'an sent down whole like the Torah. Al-Muyassar joins them too: miracles the senses can take in, and a Book that came down whole.",
            "bn": "অন্যরা এখানে শোনেন কিতাব কীভাবে আসবে, সেই দাবি। সা'দীর ব্যাখ্যা: আসমান থেকে তাঁর উপর পুরো কিতাব একবারে নামুক। তাবারী শুধু বলেন, কিতাবের কথা। একবারে নামার মতটি বাগাভী আনেন পরে, 'বলা হয়' কথাটি দিয়ে। কুরতুবী দুটোকেই একসঙ্গে রাখেন: লাঠি আর সাদা হাত, সঙ্গে তাওরাতের মতো একবারে নাযিল হওয়া কুরআন। মুয়াসসারও দুটো মিলিয়ে বলে: ইন্দ্রিয় দিয়ে ধরা যায় এমন মুজিযা, আর একবারে নামা কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Portions Are No Evidence Against It",
          "bn": "ভাগে ভাগে আসা দোষের প্রমাণ নয়"
        },
        "p": [
          {
            "en": "As-Sa'di answers that second demand head on. As he puts their thought, so long as it comes down in parts, it is not from Allah. Then he asks what evidence there is in this, and what doubt it could raise about where the Qur'an is from. They were objecting, he says, with something that is no objection. How a Book is delivered, a passage at a time or all at once, does not by itself tell anyone who sent it.",
            "bn": "দ্বিতীয় দাবিটার জবাব সা'দী সরাসরি দেন। তাঁর ভাষায় তাদের ভাবনাটা এ রকম: যতক্ষণ ভাগে ভাগে নামছে, ততক্ষণ এটা আল্লাহর কাছ থেকে নয়। তিনি জিজ্ঞেস করেন, এতে দলিলটা কোথায়? কুরআন কোথা থেকে এসেছে, তা নিয়ে এতে সন্দেহই বা জাগে কীভাবে? তিনি বলেন, তারা এমন কিছু দিয়ে আপত্তি তুলেছিল, যা দিয়ে আপত্তিই চলে না। কিতাব একটু একটু করে আসুক কিংবা পুরোটা একবারে, শুধু তা দেখে বলা যায় না কে পাঠিয়েছেন।"
          },
          {
            "en": "He then turns the complaint over. Coming in parts, he writes, belongs to the perfection of this Qur'an and to Allah's care for the Messenger who received it: by it Allah made his heart firm, and the believers gained more faith. He closes with the words of 25:33, that they bring you no example but We bring you the truth and a better explanation. What they listed as a lack was, in his reading, a kindness. The reflections on 25:33, 17:106 and 28:51 follow that thread further.",
            "bn": "এরপর তিনি অভিযোগটা উল্টে দেখান। তিনি লেখেন, ভাগে ভাগে নামা এই কুরআনের পূর্ণতারই অংশ। যে রাসূল তা পেলেন, তাঁর প্রতি আল্লাহর যত্নও এতে প্রকাশ পায়। এভাবে আল্লাহ তাঁর অন্তর মজবুত করেছেন, আর মুমিনদের ঈমান বেড়েছে। তিনি শেষ করেন ২৫:৩৩ আয়াতের কথা দিয়ে: তারা তোমার কাছে যে উদাহরণই আনুক, আমি তোমাকে দিই সত্য আর আরও সুন্দর ব্যাখ্যা। তারা যাকে ঘাটতি বলে গুনেছিল, তাঁর ব্যাখ্যায় সেটা ছিল মমতা। ২৫:৩৩, ১৭:১০৬ ও ২৮:৫১ আয়াতের আলোচনায় এ কথাটা আরও এগিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Measure They Had Thrown Away",
          "bn": "যে মাপকাঠি তারাই ফেলে দিয়েছিল"
        },
        "p": [
          {
            "en": "The second answer is the verse's own. To ask for the like of what Musa (AS) was given is to speak as if his gift were a standard everyone in the conversation accepted. A-wa-lam yakfuru bi-ma utiya Musa min qabl: did they not disbelieve in what Musa was given before? As-Sa'di calls their comparison with the Book of Musa a qiyas, an analogy, which they had themselves undone. How, he asks, do they measure this Book by a Book they rejected and did not believe in?",
            "bn": "দ্বিতীয় জবাবটা আয়াতের নিজের। মূসা (আঃ)-কে যা দেওয়া হয়েছিল, তার মতো কিছু চাওয়ার মানে এমনভাবে কথা বলা, যেন তাঁর পাওয়া জিনিসটা সবার মেনে নেওয়া মাপকাঠি। আওয়ালাম ইয়াকফুরূ বিমা ঊতিয়া মূসা মিন কাবলু: মূসাকে আগে যা দেওয়া হয়েছিল, তারা কি তা অস্বীকার করেনি? মূসার কিতাবের সঙ্গে তাদের এই তুলনাকে সা'দী বলেন কিয়াস, আর জানান, সে কিয়াস তারা নিজেরাই ভেঙে দিয়েছে। তাঁর প্রশ্ন: যে কিতাব তারা অস্বীকার করেছে, যার উপর ঈমান আনেনি, তার সঙ্গে মিলিয়ে এ কিতাবকে তারা মাপে কীভাবে?"
          },
          {
            "en": "The reply takes nothing away from Musa (AS). It rests on the greatness of what he was given; earlier, 28:43 calls his Book insight for people, a guidance and a mercy. What it takes away is the claim that a gift like his would have settled the matter for these objectors. Ibn Kathir makes the point from history: with all those signs, nothing took effect on Pharaoh and his chiefs. The like had been given once, and it was refused. More of the same was not what was missing.",
            "bn": "এ জবাবে মূসা (আঃ)-এর মর্যাদা একটুও কমে না। তাঁকে যা দেওয়া হয়েছিল তা যে কত বড়, জবাবটা দাঁড়িয়ে আছে তার উপরেই। এর আগে ২৮:৪৩ তাঁর কিতাবকে বলেছে মানুষের জন্য অন্তর্দৃষ্টি, হিদায়াত ও রহমত। এ জবাব শুধু ভেঙে দেয় এই দাবি যে তেমন কিছু পেলেই আপত্তিকারীরা মেনে নিত। ইবন কাসীর কথাটা দেখান ইতিহাস থেকে: এত নিদর্শনের পরও ফিরআউন আর তার প্রধানদের উপর কোনো কাজ হয়নি। তেমন জিনিস একবার দেওয়া হয়েছিল, আর তা ফিরিয়ে দেওয়া হয়েছে। কাজেই একই জিনিস আরও চাইলেই অভাব মিটত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Had Refused It Before?",
          "bn": "আগে কারা অস্বীকার করেছিল?"
        },
        "p": [
          {
            "en": "Did they not disbelieve: who are they? At-Tabari takes them to be those of the Jews who had taught Quraysh this argument, and leans on Mujahid's report that they told Quraysh what to ask. Al-Muyassar also says the Jews. Al-Qurtubi relates the same account from some people, and says the argument then comes back on those who supplied the question. On this view the speakers in Makkah were repeating words others had handed them. Even then the charge rests on whoever framed the question, not on a people.",
            "bn": "তারা কি অস্বীকার করেনি? এই 'তারা' কারা? তাবারীর মতে, ইহুদিদের মধ্যে যারা কুরাইশকে এই যুক্তি শিখিয়েছিল, তারা। তিনি ভর করেন মুজাহিদের বর্ণনায়: কী চাইতে হবে, কুরাইশকে তারাই বলে দিত। মুয়াসসারও বলে ইহুদিদের কথা। কুরতুবী একদল লোকের বরাতে একই বিবরণ আনেন, আর বলেন, তাহলে যারা প্রশ্নটা জুগিয়েছিল, যুক্তিটা ফিরে যায় তাদের দিকেই। এ মত ধরলে মক্কার বক্তারা আওড়াচ্ছিল অন্যের শেখানো কথা। তখনও দায় থাকে কেবল তাদের, যারা প্রশ্নটা সাজিয়েছিল, কোনো জাতির নয়।"
          },
          {
            "en": "Ibn Kathir reads the word far more widely: did not mankind, al-bashar, disbelieve in those mighty signs that Musa was given? The people he has in view are Pharaoh and his chiefs. He quotes their answer to the two brothers in 10:78, that they would not believe them, and the summary in 23:48, that they called both of them liars and were among those destroyed.",
            "bn": "ইবন কাসীর শব্দটাকে অনেক ব্যাপক অর্থে পড়েন: মূসাকে দেওয়া সেই বিরাট নিদর্শনগুলো কি মানুষ, আল-বাশার, অস্বীকার করেনি? তাঁর চোখের সামনে আছে ফিরআউন আর তার প্রধানরা। ১০:৭৮ আয়াত থেকে তিনি আনেন দুই ভাইকে দেওয়া তাদের জবাব: আমরা তোমাদের দুজনের উপর ঈমান আনব না। আর ২৩:৪৮ থেকে আনেন শেষ কথাটা: তারা দুজনকেই মিথ্যাবাদী বলল, ফলে তারা ধ্বংস হওয়া লোকদের দলে গেল।"
          },
          {
            "en": "Al-Baghawi keeps it in Makkah. The disbelievers there, he says, had disbelieved in the signs of Musa just as they disbelieved in the signs of Muhammad ﷺ. Then the contradiction sits in one mouth: they appeal to a prophet whose signs they do not accept. Three readings, then. The reply works under each of them, since the standard being held up was one that somebody behind the question had already refused.",
            "bn": "বাগাভী কথাটা মক্কাতেই রাখেন। তিনি বলেন, সেখানকার কাফিররা মুহাম্মাদ ﷺ-এর নিদর্শন যেমন অস্বীকার করেছে, মূসার নিদর্শনও তেমনি অস্বীকার করেছিল। তাহলে স্ববিরোধটা একই মুখে: যে নবীর নিদর্শন তারা মানে না, দোহাই দিচ্ছে তাঁরই। সব মিলিয়ে ব্যাখ্যা তিনটি। জবাবটা তিন ক্ষেত্রেই খাটে। কারণ যে মাপকাঠি তুলে ধরা হচ্ছিল, প্রশ্নটার পেছনে থাকা কেউ না কেউ সেটা আগেই ফিরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sihran or Sahiran, and Why",
          "bn": "সিহরান না সাহিরান, আর কেন"
        },
        "p": [
          {
            "en": "Then their verdict is quoted, so that it can be answered: two works of magic backing each other. The word is read in two ways. At-Tabari gives sihran, two works of magic, to most readers of Kufa, and sahiran, two magicians, to most readers of Madina and Basra. In both forms it is a slander, and it belongs to those who spoke it. The reflection on 28:50 lists whom or what they meant; what matters here is why the commentators lean as they do.",
            "bn": "এরপর তাদের রায়টা তুলে ধরা হয়, যাতে তার জবাব দেওয়া যায়: দুটোই জাদু, একটা আরেকটাকে মদদ দেয়। শব্দটা পড়া হয় দুইভাবে। তাবারীর বর্ণনায় কুফার বেশির ভাগ কারী পড়েন সিহরান, দুই জাদু। মদীনা ও বসরার বেশির ভাগ কারী পড়েন সাহিরান, দুই জাদুকর। দুই রূপেই এটা অপবাদ, আর সে অপবাদ তাদেরই, যারা মুখে এনেছিল। তারা কাদের বা কী বোঝাতে চেয়েছিল, ২৮:৫০ আয়াতের আলোচনায় তার তালিকা আছে। এখানে দেখার বিষয়, তাফসীরকারেরা কে কেন কোন দিকে ঝোঁকেন।"
          },
          {
            "en": "At-Tabari argues from what stands on either side. Before the phrase comes the demand for the like of what Musa was given, which he takes as talk of a Book. After it, in 28:49, comes bring a Book from Allah better in guidance than both. What lies between, he says, is more fittingly about a Book than about something else. So he prefers sihran, and takes the two to be the Torah, the Book of Musa, and the Injil, the Book of 'Isa (AS).",
            "bn": "তাবারীর যুক্তি আসে আগে-পরের কথা থেকে। এর আগে আছে মূসাকে যা দেওয়া হয়েছিল তার মতো কিছু চাওয়া, আর তাঁর মতে সেটা কিতাবেরই কথা। এর পরে ২৮:৪৯ আয়াতে আছে, আল্লাহর কাছ থেকে এমন কিতাব আনো, যা এ দুটির চেয়ে ভালো পথ দেখায়। তিনি বলেন, মাঝখানের কথাটাও অন্য কিছুর চেয়ে কিতাব নিয়ে হওয়াই বেশি মানানসই। তাই তিনি বেছে নেন সিহরান। দুটি বলতে তিনি বোঝেন মূসা (আঃ)-এর কিতাব তাওরাত আর ঈসা (আঃ)-এর কিতাব ইনজীল।"
          },
          {
            "en": "Ibn Kathir uses the same following verse and lands elsewhere: on the reading sihran, the evident sense is the Torah and the Qur'an, since 28:49 follows and Allah often pairs those two. Al-Baghawi gives the case for sahiran: backing each other suits people and their actions better than books, so with sihran the phrase is used by extension. As for the view that 'Isa and Muhammad, peace be upon them, were meant, Ibn Kathir finds it far-fetched, because 'Isa is not mentioned here.",
            "bn": "ইবন কাসীর পরের ওই আয়াতই ধরেন, কিন্তু পৌঁছান অন্য জায়গায়। সিহরান পড়লে তাঁর কাছে স্পষ্ট অর্থ তাওরাত ও কুরআন, কারণ পরেই আসছে ২৮:৪৯, আর আল্লাহ এ দুই কিতাবের কথা প্রায়ই একসঙ্গে বলেন। সাহিরান পাঠের যুক্তি দেন বাগাভী: একে অন্যকে মদদ দেওয়ার কথা বইয়ের চেয়ে মানুষ আর তাদের কাজের সঙ্গে বেশি মানায়। তাই সিহরান পড়লে কথাটা ধরতে হয় একটু প্রসারিত অর্থে। আর যাঁরা বলেন এখানে ঈসা ও মুহাম্মাদ (আলাইহিমাস সালাম) উদ্দেশ্য, তাঁদের মত ইবন কাসীরের কাছে দূরের, কেননা এখানে ঈসার কোনো উল্লেখ নেই।"
          },
          {
            "en": "At-Tabari also keeps a small scene. Mujahid was beside Ibn 'Abbas (RA), who was seeking refuge with Allah between the Corner and the Maqam, and asked him: how do you read it, sihran or sahiran? Ibn 'Abbas gave no answer. 'Ikrima said sahiran, and Mujahid supposed that Ibn 'Abbas would have objected had he disliked it. Later Humayd told 'Ikrima of this and asked how he used to read it, the report not naming whom he meant, and the answer was sihran, the Torah and the Injil. The scene settles nothing; the reading stays open here.",
            "bn": "তাবারী ছোট একটা দৃশ্যও ধরে রেখেছেন। ইবন আব্বাস (রাঃ) রুকন ও মাকামের মাঝে আল্লাহর আশ্রয় চেয়ে দোয়া করছিলেন, মুজাহিদ ছিলেন তাঁর পাশে। তিনি জিজ্ঞেস করলেন, আপনি কীভাবে পড়েন, সিহরান না সাহিরান? কোনো জবাব এল না। ইকরিমা বললেন, সাহিরান। মুজাহিদ ভাবলেন, অপছন্দ হলে ইবন আব্বাস নিশ্চয়ই আপত্তি করতেন। পরে হুমাইদ ইকরিমাকে ঘটনাটা জানিয়ে জিজ্ঞেস করলেন, তিনি এটা কীভাবে পড়তেন? কার কথা জানতে চাইলেন, বর্ণনায় তার নাম নেই। জবাব এল, সিহরান, মানে তাওরাত ও ইনজীল। এ দৃশ্যে প্রশ্নটার মীমাংসা হয় না, এখানেও তা খোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Backing Each Other, Heard Rightly",
          "bn": "একে অন্যের সমর্থন, ঠিকভাবে শুনলে"
        },
        "p": [
          {
            "en": "Tazahara: they back each other. As-Sa'di spells out the insult, that the Qur'an and the Torah cooperate in their magic and in leading people astray. Yet two glosses in Ibn Kathir let the same word be heard another way. As-Suddi explains it as each of the two confirming the other. Mujahid, for whom the two are Musa and Harun (AS), says they helped each other and each affirmed the other. The objectors looked at agreement and called it a plot.",
            "bn": "তাযাহারা: তারা একে অন্যকে মদদ দেয়। অপবাদটা কী ছিল, সা'দী তা খুলে বলেন: কুরআন আর তাওরাত নাকি জাদুতে আর মানুষকে পথহারা করায় একে অন্যের সহযোগী। অথচ ইবন কাসীরের আনা দুটি ব্যাখ্যায় একই শব্দ অন্যভাবে শোনা যায়। সুদ্দী বলেন, এর মানে দুটির প্রতিটি অন্যটিকে সত্য বলেছে। মুজাহিদের মতে এ দুজন মূসা ও হারূন (আঃ)। তিনি বলেন, তাঁরা একে অন্যকে সাহায্য করেছেন, একে অন্যকে সত্য বলেছেন। আপত্তিকারীরা দেখেছিল মিল, আর তার নাম দিয়েছিল চক্রান্ত।"
          },
          {
            "en": "Agreement is what one would expect of words sent by one Lord. Ibn Kathir shows the Qur'an setting the two Books together, in 6:91 and 6:92, in 6:154 and 6:155, and in the words of the jinn in 46:30. He adds Waraqa ibn Nawfal's words, this is the Namus sent down to Musa. No Book sent to the prophets, he concludes, is more complete or more noble than the Qur'an, and next to it in honour stands the Torah given to Musa (AS).",
            "bn": "একই রবের পাঠানো কথায় মিল থাকবে, সেটাই তো স্বাভাবিক। ইবন কাসীর দেখান, কুরআন এ দুই কিতাবকে বারবার পাশাপাশি রেখেছে: ৬:৯১ ও ৬:৯২ আয়াতে, ৬:১৫৪ ও ৬:১৫৫ আয়াতে, আর ৪৬:৩০ আয়াতে জিনদের কথায়। সঙ্গে তিনি আনেন ওয়ারাকা ইবন নাওফালের কথা: এ সেই নামূস, যা মূসার উপর নাযিল হয়েছিল। তাঁর শেষ কথা, নবীদের কাছে পাঠানো কিতাবগুলোর মধ্যে কুরআনের চেয়ে পূর্ণ বা সম্মানিত আর কোনোটি নয়। মর্যাদায় তার পরেই মূসা (আঃ)-কে দেওয়া তাওরাত।"
          },
          {
            "en": "Their last words are inna bi-kullin kafirun, we disbelieve in each. In each of the two, say Ibn Kathir and al-Qurtubi; in every Book on earth, says at-Tabari, Torah, Injil, Zabur and Furqan. By now the opening demand has undone itself, for no one sincerely asks for the like of a thing he rejects. As-Sa'di says as much: they try to cancel the truth with what is no proof, and their sayings contradict each other.",
            "bn": "তাদের শেষ কথা: ইন্না বিকুল্লিন কাফিরূন, আমরা প্রতিটিই অস্বীকার করি। ইবন কাসীর ও কুরতুবী বলেন, দুটির প্রতিটিই। তাবারী বলেন, জমিনে যত কিতাব আছে সব: তাওরাত, ইনজীল, যাবূর, ফুরকান। এতক্ষণে প্রথম দাবিটা নিজে থেকেই ভেঙে পড়েছে। যে জিনিস কেউ মানেই না, তার মতো আরেকটা সে মন থেকে চায় কী করে? সা'দীও এ কথাই বলেন: যা কোনো দলিল নয়, তা দিয়ে তারা সত্যকে বাতিল করতে চায়, আর তাদের এক কথা আরেক কথাকে কাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Then, Not Now",
          "bn": "নামগুলো তখনকার, আজকের নয়"
        },
        "p": [
          {
            "en": "Al-Kalbi, quoted by al-Baghawi and al-Qurtubi, ties the saying to an occasion. Quraysh sent to leading Jews of Madina to ask about Muhammad ﷺ, were told that his description was in the Torah, and when the answer came back they said this. Neither commentator grades the account, so it stands here only as al-Kalbi's. None of the commentaries read here attaches a hadith of the Prophet ﷺ to the verse.",
            "bn": "কথাটার একটা উপলক্ষের বিবরণ দেন কালবী, বাগাভী ও কুরতুবীর উদ্ধৃতিতে। কুরাইশ মুহাম্মাদ ﷺ সম্পর্কে জানতে মদীনার কয়েকজন ইহুদি নেতার কাছে লোক পাঠিয়েছিল। তাদের জানানো হলো, তাঁর বর্ণনা তাওরাতে আছে। সে জবাব ফিরে আসার পর তারা এ কথা বলল। দুই তাফসীরকারের কেউই বিবরণটির মান বলেননি, তাই এখানে এটা কেবল কালবীর বর্ণনা হিসেবেই রইল। এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "The commentators name Quraysh, Jews of that time, and Pharaoh's court, and they name them for what was said then, about those messengers. The verse describes what it describes. It licenses nothing against any living person or community, Jewish, Arab or any other, and no one today inherits blame for a sentence spoken in that hour. Nor is it a charge to bring against a neighbour with a hard question. Asking in order to learn is not the same as setting terms in order to refuse.",
            "bn": "তাফসীরকারেরা নাম নিয়েছেন কুরাইশের, সে সময়ের কিছু ইহুদির, আর ফিরআউনের দরবারের। নিয়েছেন তখন, সেই রাসূলদের নিয়ে যা বলা হয়েছিল, শুধু তার জন্য। আয়াতটি যা বর্ণনা করে, সেটুকুই বর্ণনা করে। ইহুদি, আরব বা অন্য যে-ই হোক, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। সেই সময়ে বলা কোনো কথার দায় আজকের কারও ঘাড়ে আসে না। কোনো প্রতিবেশী কঠিন প্রশ্ন করলে তার বিরুদ্ধে তোলার অভিযোগও এটা নয়। জানার জন্য প্রশ্ন করা আর না মানার জন্য শর্ত দেওয়া এক কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before I Ask for Another Sign",
          "bn": "আরেকটা নিদর্শন চাওয়ার আগে"
        },
        "p": [
          {
            "en": "As-Sa'di ends with a question of his own. Was their disbelief in both a search for the truth, and a following of something they had that was better than the two, or was it mere desire? The answer comes two verses later, in 28:50. But the question travels. I can ask for a clearer verse, a wiser teacher or a better moment, and mean it. I can also ask so that the asking never has to end.",
            "bn": "সা'দী শেষ করেন নিজের একটা প্রশ্ন দিয়ে। দুটোকেই তাদের অস্বীকার করা কি ছিল সত্যের খোঁজ, আর এ দুটির চেয়ে ভালো কিছুর অনুসরণ? নাকি নিছক খেয়ালখুশি? জবাব আসে দুই আয়াত পরে, ২৮:৫০ আয়াতে। তবে প্রশ্নটা আমার কাছেও এসে পৌঁছায়। আরও স্পষ্ট আয়াত, আরও জ্ঞানী শিক্ষক, আরও ভালো সময় আমি মন থেকেই চাইতে পারি। আবার এমনভাবেও চাইতে পারি, যাতে চাওয়াটা কোনোদিন শেষ করতে না হয়।"
          },
          {
            "en": "The verse gives me a way to know which I am doing. When I say I would obey if only the proof were like some other proof, I can look at how I treated that other one. The Qur'an reached its first listeners part by part, and it reaches me that way too: a line heard in prayer, a page opened after a hard day. The part that has come to me today is the part I am asked to answer.",
            "bn": "আমি কোনটা করছি, তা চেনার উপায় আয়াতটিই দেখিয়ে দেয়। যখন বলি, প্রমাণটা অমুক প্রমাণের মতো হলে মেনে নিতাম, তখন দেখতে পারি সেই অমুক প্রমাণের সঙ্গে আমি কী করেছিলাম। কুরআন তার প্রথম শ্রোতাদের কাছে এসেছিল ভাগে ভাগে। আমার কাছেও সেভাবেই আসে: নামাযে শোনা এক লাইন, কঠিন একটা দিনের শেষে খোলা একটা পাতা। আজ যে অংশটুকু আমার কাছে এসেছে, আমাকে সাড়া দিতে বলা হয়েছে সেটুকুতেই।"
          }
        ]
      }
    ]
  },
  "28:50": {
    "sections": [
      {
        "h": {
          "en": "Silence After the Challenge",
          "bn": "চ্যালেঞ্জের পরের নীরবতা"
        },
        "p": [
          {
            "en": "In 28:48 the truth reaches the deniers and they ask why the Prophet was not given the like of what Musa (AS) was given; they call the two revelations two works of magic backing each other, and say they reject both. In 28:49 the Prophet is told to answer: then bring a book from Allah that guides better than these two, and I will follow it, if you are truthful. Our verse opens on what follows: fa-in lam yastajibu laka, and if they do not respond to you.",
            "bn": "২৮:৪৮ আয়াতে সত্য অস্বীকারকারীদের কাছে পৌঁছায়, আর তারা প্রশ্ন তোলে: মূসা (আঃ)-কে যা দেওয়া হয়েছিল, নবীকে তেমন কেন দেওয়া হলো না? দুই ওহীকে তারা বলে দুই জাদু, যা একটা আরেকটাকে মদদ দেয়। তারপর ঘোষণা দেয়, আমরা দুটোই মানি না। ২৮:৪৯ আয়াতে নবী ﷺ-কে জবাব শেখানো হয়: তাহলে আল্লাহর কাছ থেকে এমন কিতাব আনো, যা এ দুটির চেয়ে ভালো পথ দেখায়, তোমরা সত্যবাদী হলে আমি সেটাই মেনে চলব। আমাদের আয়াত শুরু হয় এর পরের কথায়: ফা ইন লাম ইয়াসতাজীবূ লাকা, আর তারা যদি তোমার ডাকে সাড়া না দেয়।"
          },
          {
            "en": "What would a response have been? Al-Baghawi keeps it tight: they did not bring what you asked for. As-Sa'di says the same: they did not bring a book more guiding than the two. The Muyassar adds the result: they did not answer by bringing the book, and no argument was left to them. Ibn Kathir widens it. In his reading the clause means they did not answer what you said to them and did not follow the truth.",
            "bn": "সাড়া দেওয়া মানে এখানে কী হতো? বাগাভী কথাটা আঁটসাঁট রাখেন: তুমি যা চেয়েছিলে, তারা তা আনেনি। সা'দীও একই কথা বলেন: এ দুটির চেয়ে বেশি পথ দেখায় এমন কোনো কিতাব তারা আনেনি। মুয়াসসার ফলটাও জুড়ে দেয়: কিতাব এনে তারা জবাব দেয়নি, আর তাদের হাতে কোনো যুক্তি বাকি থাকেনি। ইবন কাসীর অর্থটা আরও ছড়িয়ে দেন। তাঁর ব্যাখ্যায় এর মানে, তুমি তাদের যা বলেছ তার জবাব তারা দেয়নি, সত্যের অনুসরণও করেনি।"
          },
          {
            "en": "Al-Qurtubi, on 28:49, explains why the demand was put this way. Since you disbelieve in these two books, he paraphrases, bring a book from Allah more guiding than both, so that it would be an excuse for you in your disbelief, if you are truthful that they are magic. It named the one thing that could have justified the refusal. When nothing of the kind arrives, the refusal stands with nothing to lean on.",
            "bn": "২৮:৪৯ আয়াতের আলোচনায় কুরতুবী বোঝান, দাবিটা কেন এভাবে রাখা হলো। তাঁর ভাষ্যে কথাটা এমন: তোমরা যখন এ দুই কিতাব অস্বীকারই করছ, তখন আল্লাহর কাছ থেকে এ দুটির চেয়ে বেশি পথ দেখায় এমন কিতাব আনো, যাতে সেটা তোমাদের কুফরের পক্ষে একটা ওজর হয়, যদি এ দুটোকে জাদু বলার দাবিতে তোমরা সত্যবাদী হও। প্রত্যাখ্যানকে যা একমাত্র ন্যায্য করতে পারত, দাবিটা ঠিক সেটার নাম নিয়েছিল। তেমন কিছু যখন এল না, প্রত্যাখ্যান দাঁড়িয়ে রইল ভর দেওয়ার কিছু ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Two Books?",
          "bn": "কোন দুই কিতাব?"
        },
        "p": [
          {
            "en": "The commentators differ over 28:48. At-Tabari, on 28:48, records the readers split between sihran, two works of magic, and sahiran, two magicians, and the early exegetes split with them: Musa and Muhammad, Musa and Harun, 'Isa and Muhammad, the Torah and the Qur'an, the Torah and the Injil. His own preference is sihran meaning the Torah and the Injil, because the words before and after speak of a book. On 28:50 he names the speakers to match: those of the Jews who called the Torah and the Injil two magics.",
            "bn": "২৮:৪৮ আয়াত নিয়ে তাফসীরকারদের মত ভিন্ন। ২৮:৪৮ আয়াতে তাবারী জানান, কারীরা দুই ভাগ: কেউ পড়েন সিহরান, দুই জাদু, কেউ সাহিরান, দুই জাদুকর। আগের মুফাসসিররাও সেভাবে ভাগ হয়েছেন। কারও মতে এ দুজন মূসা ও মুহাম্মাদ, কারও মতে মূসা ও হারূন, কারও মতে ঈসা ও মুহাম্মাদ। কেউ বলেছেন তাওরাত ও কুরআন, কেউ তাওরাত ও ইনজীল। তাবারী নিজে পছন্দ করেন সিহরান, অর্থ তাওরাত ও ইনজীল, কারণ আগে-পরের কথা কিতাব নিয়েই। ২৮:৫০ আয়াতে তিনি সেই হিসাবেই বক্তাদের চিনিয়ে দেন: ইহুদিদের সেই লোকেরা, যারা তাওরাত ও ইনজীলকে দুই জাদু বলেছিল।"
          },
          {
            "en": "Ibn Kathir sets two reports side by side. From Mujahid, Sa'id ibn Jubayr and Abu Razin, the two are Musa and Harun (AS), which he calls a good suggestion. From Ibn 'Abbas (RA), through 'Ali ibn Abi Talhah and al-'Awfi, they are the Torah and the Qur'an. Al-Qurtubi, on 28:49, addresses the challenge to the polytheists and names the books of Musa and Muhammad. Both at-Tabari and Ibn Kathir relay Mujahid that the Jews told Quraysh what to ask. Whichever reading holds, those challenged in 28:49 brought nothing.",
            "bn": "ইবন কাসীর দুটি বর্ণনা পাশাপাশি রাখেন। মুজাহিদ, সাঈদ ইবন জুবাইর ও আবূ রাযীনের মতে এ দুজন মূসা ও হারূন (আঃ)। এ মতকে তিনি ভালো মত বলেছেন। আলী ইবন আবী তালহা ও আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে এসেছে, এ দুটি তাওরাত ও কুরআন। ২৮:৪৯ আয়াতে কুরতুবী চ্যালেঞ্জটা মুশরিকদের দিকে ফেরান, আর নাম নেন মূসা ও মুহাম্মাদের কিতাবের। তাবারী ও ইবন কাসীর দুজনেই মুজাহিদের কথা আনেন যে ইহুদিরা কুরাইশকে শিখিয়ে দিত কী চাইতে হবে। যে পাঠই ধরা হোক, ২৮:৪৯ আয়াতে যাদের চ্যালেঞ্জ দেওয়া হয়েছিল, তারা কিছুই আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Know What He Knew",
          "bn": "যা জানতেন, তা-ই জানার আদেশ"
        },
        "p": [
          {
            "en": "Then comes fa-'lam, then know. At-Tabari raises the obvious objection himself. Did the Prophet not already know that what the Jews and others said of the Torah and the Injil, calling them two magics, was false, before they failed to bring a better book? His answer is that the sentence takes the form of an address to the Messenger, while what is meant by it is the people to whom it is to be said. The knowing is meant for those listeners.",
            "bn": "তারপর আসে ফা'লাম, তাহলে জেনে রাখো। প্রশ্নটা তাবারী নিজেই তোলেন। ইহুদি ও অন্যরা তাওরাত আর ইনজীলকে দুই জাদু বলে যা বলছিল, তা যে মিথ্যা, নবী ﷺ কি তা আগে থেকে জানতেন না? তারা ভালো কিতাব আনতে ব্যর্থ হওয়ার পরেই কি কেবল জানলেন? তাবারীর জবাব: বাক্যটির চেহারা রাসূলকে সম্বোধনের, কিন্তু উদ্দেশ্য তারা, যাদের কাছে কথাটা বলা হবে। অর্থাৎ জানার কথাটা আসলে সেই শ্রোতাদের জন্য।"
          },
          {
            "en": "He then spells out the scene. The Prophet is to say to the polytheists of Quraysh: did not those who told you to ask why Muhammad was not given what Musa was given disbelieve in what Musa was given, and call what came to Musa and 'Isa two magics? Then you say to them: if you are truthful that it is magic, bring a book from Allah more guiding than both. If they do not answer you, know that they are liars, following their own desires in denying Muhammad and leaving the truth while they know it.",
            "bn": "এরপর তাবারী নিজের পাঠ অনুযায়ী পুরো দৃশ্যটা খুলে বলেন। নবী ﷺ কুরাইশের মুশরিকদের বলবেন: যারা তোমাদের শিখিয়ে দিয়েছে, মুহাম্মাদকে মূসার মতো কেন দেওয়া হলো না, তারাই কি এর আগে মূসাকে দেওয়া জিনিস অস্বীকার করেনি? মূসা ও ঈসার কাছে যা এসেছিল, তাকেই কি তারা দুই জাদু বলেনি? এবার তোমরাই তাদের বলো: এ জাদু, এ দাবিতে সত্যবাদী হলে আল্লাহর কাছ থেকে এ দুটির চেয়ে বেশি পথ দেখায় এমন কিতাব আনো। তারা তোমাদের জবাব না দিলে জেনে রাখো, তারা মিথ্যাবাদী। মুহাম্মাদকে অস্বীকার করার বেলায় তারা চলছে নিজেদের মনের খেয়াল ধরে, আর সত্য জেনেশুনেই তা ছেড়ে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire With Empty Hands",
          "bn": "খালি হাতে খেয়ালখুশি"
        },
        "p": [
          {
            "en": "Annama yattabi'una ahwa'ahum: they only follow their desires. Ahwa' is the plural of hawa, and the commentators define it less by what it is than by what it lacks. Ibn Kathir glosses the phrase briefly: without evidence and without proof. Al-Qurtubi says their desires are the opinions of their hearts, what they think good, and what Satan makes dear to them, and he adds at once that they have no argument. In both glosses, what marks out this desire is the proof that is missing behind it.",
            "bn": "আন্নামা ইয়াত্তাবিঊনা আহওয়াআহুম: তারা শুধু নিজেদের প্রবৃত্তির অনুসরণ করে। আহওয়া শব্দটি হাওয়ার বহুবচন। তাফসীরকারেরা এর সংজ্ঞা দেন, এটা কী তার চেয়ে বেশি, এতে কী নেই তা দিয়ে। ইবন কাসীর অল্প কথায় ব্যাখ্যা সারেন: কোনো দলিল ছাড়া, কোনো প্রমাণ ছাড়া। কুরতুবী বলেন, তাদের প্রবৃত্তি হলো তাদের অন্তরের মতামত, যা তারা ভালো মনে করে, আর শয়তান যা তাদের কাছে প্রিয় করে তোলে। সঙ্গে সঙ্গে তিনি যোগ করেন, তাদের হাতে কোনো যুক্তি নেই। দুই ব্যাখ্যাতেই এই প্রবৃত্তিকে আলাদা করে চেনায় একটা জিনিস: এর পেছনে কোনো প্রমাণ নেই।"
          },
          {
            "en": "At-Tabari calls them the desires of their own selves, and says that what they utter about the two books is a lie and a falsehood with no reality to it. As-Sa'di explains the clause by what the deniers were not doing. Their refusal to follow you, he says, is not a going towards some truth they know, nor towards any guidance; it is the mere following of their desires. The refusal looks like a position, but there is nothing on the other side of it.",
            "bn": "তাবারী একে বলেন তাদের নিজেদের মনের খেয়াল। তিনি আরও বলেন, দুই কিতাব নিয়ে তারা যা বলে, তা মিথ্যা ও বাতিল কথা, এর কোনো বাস্তবতা নেই। সা'দী আয়াতের এ অংশ বোঝান অস্বীকারকারীরা কী করছিল না, তা দিয়ে। তাঁর কথায়, তোমার অনুসরণ ছেড়ে দিয়ে তারা এমন কোনো সত্যের দিকে যাচ্ছে না যা তারা চেনে, কোনো হিদায়াতের দিকেও না। এ শুধু প্রবৃত্তির পেছনে চলা। বাইরে থেকে প্রত্যাখ্যানটাকে একটা অবস্থান মনে হয়, কিন্তু এর অপর পাশে কিছুই নেই।"
          },
          {
            "en": "The verse then moves from a plural to a singular. First they follow ahwa'ahum, their desires; then comes man ittaba'a hawahu, whoever follows his desire. The second sentence names no group. It describes anyone who fits it. As-Sa'di draws the general rule in so many words: in this verse is evidence that everyone who does not respond to the Messenger, and goes to a saying that contradicts the Messenger's saying, has not gone to guidance; he has gone to desire.",
            "bn": "এরপর আয়াতটি বহুবচন থেকে একবচনে আসে। প্রথমে তারা অনুসরণ করে আহওয়াআহুম, নিজেদের প্রবৃত্তিগুলো। তারপর আসে মান ইত্তাবাআ হাওয়াহু, যে নিজের প্রবৃত্তির অনুসরণ করে। দ্বিতীয় বাক্যে কোনো দলের নাম নেই, এর বর্ণনায় যে-ই পড়ে, সে-ই এর আওতায়। সা'দী সোজাসুজি সাধারণ নিয়মটা বের করেন: এ আয়াতে প্রমাণ আছে, যে-ই রাসূলের ডাকে সাড়া দেয় না, আর রাসূলের কথার বিপরীত কোনো কথার দিকে যায়, সে হিদায়াতের দিকে যায়নি, গেছে প্রবৃত্তির দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hawa Set Against Huda",
          "bn": "হুদার মুখোমুখি হাওয়া"
        },
        "p": [
          {
            "en": "The question follows: wa-man adallu mimman ittaba'a hawahu bi-ghayri hudan min Allah, and who is more astray than whoever follows his desire without guidance from Allah? At-Tabari fills in each side. More astray, he says, from the path of right conduct; following the desire of his own self without a clear statement from Allah and a covenant from Allah, and leaving the covenant that Allah made with His creation in His revelation. Ibn Kathir's gloss is shorter: without guidance taken from the Book of Allah.",
            "bn": "তারপর প্রশ্ন: ওয়া মান আদাল্লু মিম্মানিত্তাবাআ হাওয়াহু বিগাইরি হুদাম মিনাল্লাহ, আল্লাহর হিদায়াত ছাড়া যে নিজের প্রবৃত্তির অনুসরণ করে, তার চেয়ে বড় পথভ্রষ্ট আর কে? তাবারী দুই দিকই ভরাট করে দেন। বেশি পথভ্রষ্ট, অর্থাৎ সঠিক আচরণের রাস্তা থেকে। সে চলে নিজের মনের খেয়াল ধরে, আল্লাহর কাছ থেকে কোনো স্পষ্ট বর্ণনা বা অঙ্গীকার ছাড়াই। আর আল্লাহ তাঁর ওহী ও নাযিল করা বাণীতে সৃষ্টির সঙ্গে যে অঙ্গীকার করেছেন, তা সে ছেড়ে দেয়। ইবন কাসীরের ব্যাখ্যা আরও ছোট: আল্লাহর কিতাব থেকে নেওয়া কোনো হিদায়াত ছাড়া।"
          },
          {
            "en": "As-Sa'di turns the question into a scene. This man, he says, is among the most astray of people, because guidance was offered to him, and the straight path that leads to Allah and to the abode of His honour, and he did not turn to it or come towards it. His desire called him to the roads that lead to ruin and wretchedness, and he followed it and left the guidance.",
            "bn": "সা'দী প্রশ্নটাকে একটা দৃশ্যে রূপ দেন। তাঁর কথায়, এ লোক মানুষের মধ্যে সবচেয়ে পথভ্রষ্টদের একজন। কারণ তার সামনে হিদায়াত পেশ করা হয়েছিল, পেশ করা হয়েছিল সেই সরল পথ, যা আল্লাহর কাছে আর তাঁর সম্মানের ঘরে পৌঁছে দেয়। সে সেদিকে ফিরেও তাকায়নি, এগিয়েও আসেনি। তার প্রবৃত্তি তাকে ডেকেছে ধ্বংস আর দুর্ভাগ্যের দিকে যাওয়া রাস্তাগুলোয়। সে সেই ডাক মেনেছে, হিদায়াত ফেলে রেখেছে।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar answer the question as a statement: no one is more astray than he is. Read together, the commentators set two leaders side by side. One comes from Allah: a clear statement, a covenant, a proof drawn from His Book, a path offered. The other comes from the self: what the heart approves and what Satan makes dear. As-Sa'di's closing line on the verse puts the pair in its sharpest form. Whoever leaves the Messenger's word for another, he says, has not gone to huda; he has gone to hawa.",
            "bn": "কুরতুবী ও মুয়াসসার প্রশ্নটির জবাব দেন সরাসরি বিবৃতিতে: তার চেয়ে বড় পথভ্রষ্ট কেউ নেই। তাফসীরগুলো একসঙ্গে পড়লে দেখা যায়, পাশাপাশি দুই পথপ্রদর্শক দাঁড়িয়ে। একজন আসে আল্লাহর কাছ থেকে: স্পষ্ট বর্ণনা, অঙ্গীকার, তাঁর কিতাব থেকে নেওয়া প্রমাণ, সামনে পেশ করা পথ। অন্যজন আসে নিজের ভেতর থেকে: অন্তর যা ভালো মনে করে, আর শয়তান যা প্রিয় করে তোলে। আয়াতের শেষে সা'দীর বাক্যটি এই জোড়াকে সবচেয়ে ধারালো রূপ দেয়। রাসূলের কথা ছেড়ে যে অন্য কথার দিকে যায়, সে হুদার দিকে যায়নি, গেছে হাওয়ার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Doors Shut From Within",
          "bn": "ভেতর থেকে বন্ধ দরজা"
        },
        "p": [
          {
            "en": "The verse closes: inna Allaha la yahdi al-qawma al-zalimin, Allah does not guide the wrongdoing people. At-Tabari reads la yahdi as la yuwaffiq: He does not grant them success in reaching the truth and the path of right guidance. He then names who they are by what they did. They opposed Allah's command, abandoned His obedience, denied His Messenger, altered His covenant, and followed the desires of their own selves, preferring obedience to Satan over obedience to their Lord.",
            "bn": "আয়াতের শেষ কথা: ইন্নাল্লাহা লা ইয়াহদিল কাওমায যালিমীন, আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না। তাবারী লা ইয়াহদি-র ব্যাখ্যা করেন লা ইউওয়াফফিক দিয়ে: সত্যে পৌঁছানোর আর সঠিক পথে চলার তাওফীক তিনি তাদের দেন না। তারপর তারা কারা, তা তিনি চেনান তাদের কাজ দিয়ে। তারা আল্লাহর হুকুমের বিরোধিতা করেছে, তাঁর আনুগত্য ছেড়েছে, তাঁর রাসূলকে মিথ্যা বলেছে, তাঁর অঙ্গীকার বদলে দিয়েছে। আর নিজেদের মনের খেয়াল ধরে চলেছে, রবের আনুগত্যের চেয়ে শয়তানের আনুগত্যকে বেশি পছন্দ করে।"
          },
          {
            "en": "The Muyassar uses the same word, la yuwaffiq, and describes the wrongdoers as those who opposed Allah's command and overstepped His limits. As-Sa'di explains the link between the wrong and the outcome. It was their wrongdoing and hostility, and their lack of love for the truth, he says, that made it necessary that they remain in their misguidance and that Allah not guide them. The wrongdoers here are those for whom wrong has become a description and stubbornness a trait.",
            "bn": "মুয়াসসারও একই শব্দ ব্যবহার করে, লা ইউওয়াফফিক। তার বর্ণনায় যালিম তারা, যারা আল্লাহর হুকুমের বিরোধিতা করেছে আর তাঁর সীমা লঙ্ঘন করেছে। যুলুম আর পরিণামের মধ্যে যোগসূত্রটা সা'দী ব্যাখ্যা করেন। তাঁর কথায়, তাদের যুলুম, শত্রুতা আর সত্যের প্রতি ভালোবাসার অভাবই অনিবার্য করে তুলেছে যে তারা গোমরাহিতে থেকে যাবে, আর আল্লাহ তাদের হিদায়াত দেবেন না। এখানে যালিম তারা, যুলুম যাদের পরিচয় হয়ে গেছে, আর হঠকারিতা যাদের স্বভাব।"
          },
          {
            "en": "He goes on with an image of two sets of doors. Guidance came to them and they rejected it; desire presented itself and they followed it. They shut upon themselves the doors and roads of guidance, and opened upon themselves the doors and paths of error. Each reading ties the verse's closing words to a described conduct. The surah returns to guidance a few verses later, in 28:56, which has its own page.",
            "bn": "এরপর সা'দী দুই সারি দরজার ছবি আঁকেন। হিদায়াত তাদের কাছে এসেছিল, তারা তা ফিরিয়ে দিয়েছে। প্রবৃত্তি সামনে এসে দাঁড়িয়েছিল, তারা তার পেছনে চলেছে। হিদায়াতের দরজা আর রাস্তা তারা নিজেরাই নিজেদের উপর বন্ধ করেছে, আর গোমরাহির দরজা আর পথ নিজেরাই খুলে দিয়েছে। প্রতিটি ব্যাখ্যাই আয়াতের শেষ কথাকে বেঁধে দেয় বর্ণিত এক আচরণের সঙ্গে। কয়েক আয়াত পরে ২৮:৫৬ আয়াতে সূরাটি আবার হিদায়াতের প্রসঙ্গে ফেরে, সে আয়াতের আলাদা পাতা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Label for Others",
          "bn": "অন্যের গায়ে লাগানোর তকমা নয়"
        },
        "p": [
          {
            "en": "The verse describes particular people in a particular exchange: in the commentators' readings, those who called the revealed books magic, were asked for a better book, and brought nothing. It licenses nothing against any living person or community. It is not a label to fasten on a neighbour of another faith, or on a fellow Muslim who disagrees, and it gives no one the right to declare what moves another person's heart. In at-Tabari's reading the knowledge that they followed desire came through revelation, not through anyone's guess.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা দেয় নির্দিষ্ট এক কথোপকথনের নির্দিষ্ট কিছু মানুষের। তাফসীরকারদের ব্যাখ্যায় তারা ছিল সেই লোকেরা, যারা নাযিল হওয়া কিতাবকে জাদু বলেছিল, যাদের কাছে ভালো কিতাব চাওয়া হয়েছিল, আর যারা কিছুই আনতে পারেনি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ভিন্ন ধর্মের প্রতিবেশী বা দ্বিমত করা কোনো মুসলিম ভাইয়ের গায়ে লাগানোর তকমা এটা নয়। অন্যের অন্তর কী চালাচ্ছে, তা ঘোষণা করার অধিকারও এ আয়াত কাউকে দেয় না। তাবারীর ব্যাখ্যায় তারা যে প্রবৃত্তির পেছনে চলছে, এ জ্ঞান এসেছিল ওহীর মাধ্যমে, কারও অনুমান থেকে নয়।"
          },
          {
            "en": "Two further notes on sources. None of the tafsirs fetched for this verse attaches a hadith to it, so this page quotes none. Nor do they give a separate occasion of revelation for it; the verse's setting is its place in the passage, as the answer to the challenge of 28:49. Each reading above is named for the commentator in whose text it was found.",
            "bn": "উৎস নিয়ে আরও দুটি কথা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ পাতায় কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটির আলাদা কোনো শানে নুযূলও তারা বলেনি। আয়াতের প্রেক্ষাপট তার অবস্থানই: ২৮:৪৯ আয়াতের চ্যালেঞ্জের জবাব। ওপরের প্রতিটি ব্যাখ্যা যে তাফসীরকারের লেখায় পাওয়া গেছে, তাঁর নামেই উল্লেখ করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Desire Nearest to Me",
          "bn": "আমার সবচেয়ে কাছের প্রবৃত্তি"
        },
        "p": [
          {
            "en": "As-Sa'di's rule is the place where the verse turns to the reader. When a clear word of the Messenger reaches me and I go to some other saying, he asks in effect whether I have gone to guidance or to desire. The verse supplies the test it gave the deniers: bring something more guiding. If I can name a stronger proof, I am weighing evidence. If I cannot, my refusal has nothing in its hands but what I happen to want.",
            "bn": "সা'দীর নিয়মটাই সেই জায়গা, যেখানে আয়াতটি পাঠকের দিকে মুখ ফেরায়। রাসূলের কোনো স্পষ্ট কথা আমার কাছে পৌঁছানোর পর আমি যদি অন্য কোনো কথার দিকে যাই, তাঁর প্রশ্নটা কার্যত এই দাঁড়ায়: আমি কি হিদায়াতের দিকে গেলাম, নাকি প্রবৃত্তির দিকে? অস্বীকারকারীদের যে পরীক্ষা দেওয়া হয়েছিল, আয়াতটি সেটাই আমার সামনে রাখে: এর চেয়ে বেশি পথ দেখায় এমন কিছু আনো। আরও শক্ত কোনো দলিল দেখাতে পারলে আমি প্রমাণ মাপছি। না পারলে আমার প্রত্যাখ্যানের হাতে আছে শুধু আমার চাওয়া।"
          },
          {
            "en": "Al-Qurtubi's definition explains why this is hard to see from inside. Desire is the opinion of the heart and what it thinks good, so it rarely announces itself as desire. It arrives as a view, an exception, a sense that my case is different. A command about prayer, honest dealing, or a guarded tongue reaches me, and I find reasons. The verse does not ask me to stop wanting things. It asks whether, at the point where my wanting and Allah's guidance part ways, I can tell which one I am following.",
            "bn": "ভেতর থেকে কেন এটা দেখা কঠিন, কুরতুবীর সংজ্ঞাই তা বুঝিয়ে দেয়। প্রবৃত্তি হলো অন্তরের মত আর অন্তর যা ভালো মনে করে, তাই সে কদাচিৎ নিজেকে প্রবৃত্তি বলে পরিচয় দেয়। সে আসে একটা মত হয়ে, একটা ব্যতিক্রম হয়ে, এই অনুভূতি হয়ে যে আমার ব্যাপারটা আলাদা। নামায, সৎ লেনদেন কিংবা জবান সামলানোর কোনো হুকুম আমার কাছে আসে, আর আমি কারণ খুঁজে বের করি। আয়াতটি আমাকে চাওয়া বন্ধ করতে বলে না। জিজ্ঞেস করে, যেখানে আমার চাওয়া আর আল্লাহর হিদায়াত দুই দিকে ভাগ হয়ে যায়, সেখানে আমি কি বুঝতে পারি কোনটার পেছনে চলছি?"
          },
          {
            "en": "At-Tabari's phrase is the warning in it: they leave the truth while they know it. As-Sa'di's picture is the hope in it, read the other way round: the man he describes was offered guidance and did not turn towards it, so the remedy is to turn towards it while it is offered. The verse's own first verb names the act. Istijaba is a response, an answer given to a call. The call has already reached the reader; what remains is to answer it.",
            "bn": "তাবারীর একটি বাক্যে এখানে সতর্কবার্তা আছে: সত্য জেনেশুনেই তারা তা ছেড়ে দেয়। আর সা'দীর ছবিটা উল্টো দিক থেকে পড়লে এতে আশার কথা আছে। যার কথা তিনি বলছেন, তার সামনে হিদায়াত পেশ করা হয়েছিল, সে সেদিকে ফেরেনি। তাই প্রতিকার হলো, হিদায়াত সামনে থাকতে থাকতেই সেদিকে ফেরা। আয়াতের প্রথম ক্রিয়াই কাজটার নাম বলে দেয়। ইসতিজাবা মানে সাড়া দেওয়া, ডাকের জবাব দেওয়া। ডাক পাঠকের কাছে পৌঁছে গেছে। বাকি শুধু জবাব দেওয়া।"
          }
        ]
      }
    ]
  },
  "28:51": {
    "sections": [
      {
        "h": {
          "en": "Six Words After the Challenge",
          "bn": "চ্যালেঞ্জের পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Wa-laqad wassalna lahumu l-qawla la'allahum yatadhakkarun: and We have joined the word for them, so that they might remember. In the Arabic it is six words, and it comes straight after a hard exchange. In 28:48 the Makkans ask why the Prophet ﷺ was not given what Musa (AS) was given, and dismiss what came as two works of magic, each backing the other. In 28:49 they are challenged to bring a better guide from Allah. In 28:50 he is told that if they do not answer, they follow only their desires. The reply here is no new argument. It names what Allah had been doing all along.",
            "bn": "ওয়া লাকাদ ওয়াসসালনা লাহুমুল কাওলা লাআল্লাহুম ইয়াতাযাক্কারূন: আমি তাদের জন্য বাণী জুড়ে জুড়ে পাঠিয়েছি, যাতে তারা উপদেশ নেয়। আরবিতে মোট ছয়টি শব্দ, আর তা আসে এক কঠিন বাদানুবাদের ঠিক পরে। ২৮:৪৮ আয়াতে মক্কার লোকেরা প্রশ্ন তোলে, মূসা (আঃ)-কে যা দেওয়া হয়েছিল, নবী ﷺ-কে তেমনটা কেন দেওয়া হলো না। যা এসেছে, তাকে তারা বলে দুটি জাদু, একটা আরেকটাকে সমর্থন করে। ২৮:৪৯ আয়াতে তাদের বলা হয়, আল্লাহর কাছ থেকে এর চেয়ে ভালো পথ দেখানো কিতাব নিয়ে এসো। ২৮:৫০ আয়াতে নবী ﷺ-কে জানানো হয়, তারা সাড়া না দিলে বুঝে নাও, তারা শুধু প্রবৃত্তির পেছনে চলে। এখানে জবাবটা নতুন কোনো যুক্তি নয়। আল্লাহ শুরু থেকে যা করে আসছিলেন, আয়াতটি তারই নাম বলে দেয়।"
          },
          {
            "en": "What follows shows who did listen. 28:52 speaks of those to whom We gave the Scripture before it, who believe in it, and 28:53 gives their words when it is recited to them: we have believed in it; it is the truth from our Lord. So the verse stands between those who were sent the word in succession and turned from it, and those who heard it and knew it. The commentators take it apart piece by piece: the verb wassalna and its image, what the word carried, who lahum, them, refers to, and the hope in la'allahum yatadhakkarun.",
            "bn": "পরের আয়াতগুলো দেখায়, কারা আসলে কান দিয়েছিল। ২৮:৫২ আয়াত বলে তাদের কথা, যাদের আগে কিতাব দেওয়া হয়েছিল এবং যারা এতে ঈমান আনে। ২৮:৫৩ আয়াতে তাদের মুখের কথা: যখন তাদের সামনে তিলাওয়াত করা হয়, তারা বলে, আমরা এতে ঈমান এনেছি, এ আমাদের রবের কাছ থেকে আসা সত্য। ফলে আয়াতটি দাঁড়িয়ে আছে দুই দলের মাঝখানে। একদলের কাছে বাণী এসেছে ধারাবাহিকভাবে, তারা মুখ ফিরিয়েছে। অন্য দল শুনেছে এবং চিনে নিয়েছে। তাফসীরকারেরা আয়াতটিকে অংশে অংশে খুলে দেখেন: ওয়াসসালনা ক্রিয়া আর তার ভেতরের ছবি, বাণী কী বহন করেছিল, লাহুম বা তাদের বলতে কারা, আর লাআল্লাহুম ইয়াতাযাক্কারূন কথাটির ভেতরের আশা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ropes Spliced Strand by Strand",
          "bn": "সুতায় সুতায় জোড়া দড়ি"
        },
        "p": [
          {
            "en": "At-Tabari begins with the picture inside the verb. Its root, he says, is the joining of ropes to one another, wasl al-hibal ba'diha bi-ba'd, and he quotes a poet: so say to the Banu Marwan, what is the matter with a pledge, and a weak rope that is forever being joined? (our translation). Al-Qurtubi gives the same origin and the same line, then adds a verse of Imru' al-Qays that speaks of a joined thread, a word from the same root as wassalna. A rope is not twisted in a single piece. Strands and lengths are added until it holds.",
            "bn": "তাবারী শুরু করেন ক্রিয়াটির ভেতরের ছবি দিয়ে। তিনি বলেন, এর মূলে আছে দড়ির সঙ্গে দড়ি জোড়া দেওয়া, ওয়াসলুল হিবালি বা'দিহা বি-বা'দ। এরপর তিনি এক কবির পঙক্তি আনেন: বনু মারওয়ানকে বলো, এ কেমন অঙ্গীকার, এ কেমন দুর্বল দড়ি, যাকে কেবল জোড়াই দিতে হয়? (আমাদের অনুবাদ)। কুরতুবীও একই মূল আর একই পঙক্তি দেন। তারপর ইমরুউল কায়সের একটি পঙক্তি যোগ করেন, যেখানে জোড়া লাগানো এক সুতার কথা আছে। শব্দটা ওয়াসসালনার একই ধাতু থেকে। দড়ি এক টানে পাকানো হয় না। সুতা আর টুকরো জুড়তে জুড়তে তা শক্ত হয়ে ওঠে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same image from the related noun tawsil, which it says literally means strengthening a rope by adding more strings to its strands. Here, it explains, the meaning is that Allah has kept the guidance continuous, and that certain subjects of counsel are repeated in the Qur'an to make them more effective. Al-Qurtubi also records that al-Hasan read the verb as wasalna, without the doubled middle letter. He notes the reading and moves straight on, and the doubled form, wassalna, is the wording of the verse as it is written and recited.",
            "bn": "মাআরিফুল কুরআনও একই ছবি টানে এর সমগোত্রীয় শব্দ তাওসীল থেকে। তার ব্যাখ্যায় শব্দটির আক্ষরিক অর্থ, দড়ির আঁশে আরও সুতা যোগ করে তাকে মজবুত করা। এখানে এর মানে, আল্লাহ হিদায়াতের ধারা অবিচ্ছিন্ন রেখেছেন। আর কুরআনে কিছু নসিহতের বিষয় বারবার আসে, যাতে তা আরও গভীরে দাগ কাটে। কুরতুবী আরও উল্লেখ করেন, হাসান ক্রিয়াটি পড়েছেন ওয়াসালনা, মাঝের অক্ষরে তাশদীদ ছাড়া। তিনি কিরাআতটি উল্লেখ করেই সামনে এগিয়ে যান। মুসহাফে লেখা আর তিলাওয়াতে পড়া রূপটি তাশদীদসহ ওয়াসসালনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain, Detailed, Made Complete",
          "bn": "স্পষ্ট, বিস্তারিত, পূর্ণাঙ্গ"
        },
        "p": [
          {
            "en": "Then the glosses. At-Tabari says the people of interpretation said much what he said, though their wordings differ: some said bayyanna, some said fassalna. Bayyanna, We made it plain, comes from Ibn 'Abbas (RA) in al-Baghawi and al-Qurtubi, from Sufyan ibn 'Uyayna in at-Tabari and al-Qurtubi, and from as-Suddi in Ibn Kathir and al-Qurtubi. Fassalna, We set it out in detail, is Mujahid's gloss in at-Tabari and Ibn Kathir.",
            "bn": "এবার শব্দটির ব্যাখ্যা। তাবারী বলেন, তাফসীরবিদেরা মোটামুটি তাঁর কথাই বলেছেন, যদিও তাঁদের শব্দ আলাদা। কেউ বলেছেন বাইয়ান্না, কেউ ফাসসালনা। বাইয়ান্না মানে আমি স্পষ্ট করেছি। এ ব্যাখ্যা ইবন আব্বাস (রাঃ)-এর, বাগাভী ও কুরতুবীর বর্ণনায়। সুফইয়ান ইবন উয়াইনারও, তাবারী ও কুরতুবীর বর্ণনায়। আর সুদ্দীরও, ইবন কাসীর ও কুরতুবীর বর্ণনায়। ফাসসালনা মানে আমি বিশদভাবে খুলে বলেছি। এটা মুজাহিদের ব্যাখ্যা, তাবারী ও ইবন কাসীরে।"
          },
          {
            "en": "Al-Muyassar joins the two: fassalna wa-bayyanna, We set out and made plain the Qur'an, as a mercy to your people, O Messenger. A third gloss comes through al-Qurtubi from Abu 'Ubayda and al-Akhfash: wassalna means atmamna, We completed it, as when you join something to something else, ka-silatika sh-shay'. The glosses hardly compete. A word set out part by part becomes plain as it goes, and when the parts are all joined it is complete. The rope holds all three meanings at once: each added strand shows more of where it runs, and the rope grows until it reaches.",
            "bn": "মুয়াসসার দুই ব্যাখ্যাকে এক করে বলে: ফাসসালনা ওয়া বাইয়ান্না। হে রাসূল, তোমার কওমের প্রতি রহমত হিসেবে আমি কুরআনকে বিশদ করেছি, স্পষ্ট করেছি। তৃতীয় ব্যাখ্যা আসে কুরতুবীর মাধ্যমে, আবু উবাইদা ও আখফাশ থেকে: ওয়াসসালনা মানে আতমামনা, আমি তা পূর্ণ করেছি, যেমন তুমি এক জিনিসকে আরেক জিনিসের সঙ্গে জুড়ে দাও। ব্যাখ্যাগুলোর মধ্যে বিরোধ খুব সামান্য। অংশে অংশে খুলে বলা কথা চলতে চলতে স্পষ্ট হয়। সব অংশ জোড়া লাগলে তা পূর্ণ হয়। দড়ির ছবিতে তিনটি অর্থই একসঙ্গে ধরা আছে। প্রতিটি নতুন সুতা দেখিয়ে দেয় দড়িটা কোন দিকে যাচ্ছে, আর দড়ি লম্বা হতে হতে গন্তব্যে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Little by Little, as Mercy",
          "bn": "অল্প অল্প করে, রহমত হয়ে"
        },
        "p": [
          {
            "en": "A second line of glosses hears in wassalna not plainness but succession. Al-Qurtubi's first gloss is atba'na ba'dahu ba'dan, We made part of it follow part, and We sent messenger after messenger. Al-Baghawi gives al-Farra': We sent down the verses of the Qur'an, each following the last. Al-Qurtubi then cites ahl al-ma'ani, the scholars of meaning: We made it continuous and successive, sending the Qur'an down part following part, promise and threat, stories and lessons, counsels and admonitions, wanting them to remember and so succeed. Here the rope is lengthened over time rather than thickened.",
            "bn": "ব্যাখ্যার আরেকটি ধারা ওয়াসসালনার মধ্যে স্পষ্টতার চেয়ে বেশি শোনে ধারাবাহিকতা। কুরতুবীর প্রথম ব্যাখ্যা: আতবা'না বা'দাহু বা'দা, আমি এর এক অংশের পেছনে আরেক অংশ পাঠিয়েছি, আর রাসূলের পর রাসূল পাঠিয়েছি। বাগাভী আনেন ফাররার কথা: আমি কুরআনের আয়াত নাযিল করেছি একটার পর একটা। এরপর কুরতুবী আহলুল মাআনী, অর্থতত্ত্বের আলেমদের কথা আনেন: আমি কুরআনকে লাগাতার আর ধারাবাহিক করেছি, এক অংশের পর আরেক অংশ নাযিল করেছি। তাতে আছে ওয়াদা আর হুঁশিয়ারি, কাহিনি আর শিক্ষা, নসিহত আর উপদেশ। উদ্দেশ্য, তারা যেন উপদেশ নেয় আর সফল হয়। এখানে দড়ি মোটা হচ্ছে না, সময়ের সঙ্গে লম্বা হচ্ছে।"
          },
          {
            "en": "As-Sa'di gives the reason. Wassalna, he writes, means We made it follow on and kept it joined, sending it down little by little, shay'an fa-shay'an, as mercy to them and kindness. They might remember, he says, when its verses are repeated to them and its clear proofs come down at the moment they are needed. Its coming in separate parts was therefore a mercy to them, so why did they object to what was for their own good? Al-Qurtubi, too, reads the verse as a reply to those who asked why the Qur'an was not given to Muhammad ﷺ all at once.",
            "bn": "সা'দী কারণটাও বলে দেন। তাঁর ভাষায় ওয়াসসালনা মানে, আমি একে লাগাতার রেখেছি, জুড়ে জুড়ে পাঠিয়েছি, অল্প অল্প করে নাযিল করেছি, শাইআন ফাশাইআ। তা করেছি তাদের প্রতি রহমত ও মমতা থেকে। তিনি বলেন, এর আয়াত যখন তাদের সামনে বারবার আসে, আর এর স্পষ্ট প্রমাণগুলো নামে ঠিক প্রয়োজনের মুহূর্তে, তখন তারা হয়তো উপদেশ নেবে। কাজেই ভাগে ভাগে নাযিল হওয়াটা ছিল তাদের জন্য রহমত। তাহলে নিজেদের কল্যাণের জিনিস নিয়েই তারা আপত্তি তুলল কেন? কুরতুবীও আয়াতটিকে তাদের জবাব হিসেবে পড়েন, যারা বলেছিল, মুহাম্মাদ ﷺ-কে পুরো কুরআন একবারে কেন দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "This World Joined to the Next",
          "bn": "দুনিয়ার খবরে আখিরাতের খবর"
        },
        "p": [
          {
            "en": "What, then, was joined? Qatada, in at-Tabari and Ibn Kathir: Allah joined the word for them in this Qur'an, telling them how He had dealt with those who went before and how He will deal. Al-Baghawi has the first half, and Muqatil: We made plain to the disbelievers of Makka the reports the Qur'an holds of past nations, and how they were punished for their denial. At-Tabari's own gloss gathers these: the reports of those who passed, the punishment that came on them when they belied Our messengers, and what We will do with whoever follows in their tracks, so that they remember, take the lesson and are admonished.",
            "bn": "তাহলে জোড়া দেওয়া হলো কী? কাতাদা বলেন, তাবারী ও ইবন কাসীরের বর্ণনায়: আল্লাহ এই কুরআনে তাদের জন্য বাণী জুড়ে দিয়েছেন। তিনি জানিয়েছেন, আগে যারা গেছে তাদের সঙ্গে তিনি কী করেছেন, আর ভবিষ্যতে কী করবেন। বাগাভী এর প্রথম অংশটুকু আনেন, সঙ্গে মুকাতিলের কথা: মক্কার কাফিরদের কাছে আমি স্পষ্ট করেছি কুরআনে থাকা অতীত জাতিগুলোর খবর, অস্বীকারের কারণে তাদের কেমন শাস্তি হয়েছিল। তাবারীর নিজের ব্যাখ্যায় এসব এক জায়গায় আসে: বিগত লোকদের খবর, আমার রাসূলদের মিথ্যা বলায় তাদের উপর নেমে আসা শাস্তি, আর তাদের পথ যে ধরবে, তার সঙ্গে আমি কী করব। উদ্দেশ্য, তারা যেন স্মরণ করে, শিক্ষা নেয়, সতর্ক হয়।"
          },
          {
            "en": "Ibn Zayd's line goes furthest. We joined for them, he says, the news of this world with the news of the Hereafter, until it is as if they had seen the Hereafter and witnessed it while still in this world. At-Tabari, al-Qurtubi and al-Baghawi all carry it. In at-Tabari's fuller version he adds: through the signs We show them in this world and things like them. Then he recited 11:103, indeed in that is a sign for those who fear the punishment of the Hereafter, and said: We will fulfil for them what We promised in the Hereafter, as We fulfilled for the prophets what We promised them.",
            "bn": "ইবন যায়দের কথা সবচেয়ে দূর পর্যন্ত যায়। তিনি বলেন, আমি তাদের জন্য দুনিয়ার খবরের সঙ্গে আখিরাতের খবর জুড়ে দিয়েছি। এমনভাবে যে, যেন তারা আখিরাত চোখে দেখেছে, দুনিয়াতে থেকেই তা প্রত্যক্ষ করেছে। তাবারী, কুরতুবী ও বাগাভী তিনজনই কথাটি এনেছেন। তাবারীর পূর্ণ বর্ণনায় তিনি যোগ করেন: দুনিয়াতে আমি তাদের যেসব নিদর্শন আর তার মতো জিনিস দেখাই, তার মাধ্যমে। তারপর তিনি ১১:১০৩ তিলাওয়াত করেন: নিশ্চয়ই এতে নিদর্শন আছে তার জন্য, যে আখিরাতের শাস্তিকে ভয় করে। আর বলেন: আখিরাতে দেওয়া ওয়াদা আমি তাদের জন্য পূরণ করব, যেমন নবীদের দেওয়া ওয়াদা আমি পূরণ করেছি।"
          },
          {
            "en": "At-Tabari's version ends with what that fulfilment was: judging between the prophets and their peoples. So the joining runs two ways. It ties story to story across the generations, and what was seen in this world to what is promised in the next. A promise already seen kept, as with Musa (AS) and Pharaoh earlier in this surah, makes the promise still to come believable. The last strand is the one no listener has yet seen, and the strands before it carry its weight.",
            "bn": "তাবারীর বর্ণনায় বাক্যটি শেষ হয় সেই পূরণের বিবরণ দিয়ে: নবী আর তাঁদের কওমের মধ্যে ফয়সালা করে দেওয়া। কাজেই এ জোড়া দুই দিকে চলে। এক দিকে প্রজন্মের পর প্রজন্মের কাহিনি একটার সঙ্গে আরেকটা বাঁধা। অন্য দিকে দুনিয়াতে যা দেখা গেছে, তার সঙ্গে বাঁধা আখিরাতে যা ওয়াদা করা হয়েছে। এই সূরাতেই আগে মূসা (আঃ) আর ফিরআউনের কাহিনিতে পূরণ হওয়া ওয়াদা চোখের সামনে আছে। তা দেখে ভবিষ্যতের ওয়াদাও বিশ্বাস করা সহজ হয়। শেষ সুতাটা এখনো কোনো শ্রোতা দেখেনি। আগের সুতাগুলোই তার ভার বয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh, the Jews, or Both",
          "bn": "কুরাইশ, ইহুদি, নাকি উভয়ই"
        },
        "p": [
          {
            "en": "Who are lahum, them? The commentators give three answers. Mujahid, by two chains in at-Tabari, says Quraysh, and al-Qurtubi has the same from him. Ibn Kathir reports it from Mujahid and others and calls it the evident sense, wa-hadha huwa az-zahir. Others said the Jews. At-Tabari's own opening gloss takes in both: We joined the word, O Muhammad, for your people of Quraysh and for the Jews of the Children of Israel. Al-Qurtubi lists the three views, Quraysh, the Jews, and all of them together, and does not choose between them.",
            "bn": "লাহুম, অর্থাৎ তাদের, বলতে কারা? তাফসীরকারেরা তিনটি উত্তর দেন। তাবারীতে দুটি সনদে মুজাহিদ বলেন, কুরাইশ। কুরতুবীও তাঁর থেকে একই কথা আনেন। ইবন কাসীর এটি মুজাহিদ ও অন্যদের থেকে বর্ণনা করে বলেন, এটাই বাহ্যিক অর্থ, ওয়া হাযা হুয়ায যাহির। আবার কেউ কেউ বলেছেন, ইহুদিরা। তাবারীর নিজের শুরুর ব্যাখ্যা দুই দলকেই ধরে: হে মুহাম্মাদ, তোমার কওম কুরাইশ আর বনী ইসরাঈলের ইহুদিদের জন্য আমি বাণী জুড়ে দিয়েছি। কুরতুবী তিনটি মতই উল্লেখ করেন: কুরাইশ, ইহুদি, আর সবাই একসঙ্গে। কোনোটিকে তিনি বেছে নেন না।"
          },
          {
            "en": "The view that the Jews are meant rests on a report at-Tabari gives on this verse itself. Rifa'a al-Qurazi is reported as saying that it came down about ten men, himself among them. A second chain names the speaker 'Atiyya al-Qurazi and runs the passage on as far as 28:53, we were Muslims before it. Ibn Kathir relays Rifa'a's report through Ibn Jarir and Ibn Abi Hatim, and pauses on who this Rifa'a was: Ibn Qaraza al-Qurazi, he says, while Ibn Manda named him Rifa'a ibn Samaw'al. Neither at-Tabari nor Ibn Kathir grades it, so it stands as an attributed account belonging to this verse.",
            "bn": "ইহুদিদের কথা বোঝানো হয়েছে, এই মতের ভিত্তি একটি বর্ণনা, যা তাবারী এই আয়াতের আলোচনাতেই আনেন। রিফাআ আল-কুরাযী থেকে বর্ণিত, আয়াতটি দশজন লোকের ব্যাপারে নাযিল হয়েছিল, আর তিনি নিজে তাঁদের একজন। আরেকটি সনদে বক্তা আতিয়্যা আল-কুরাযী, আর সেখানে অংশটি চলে ২৮:৫৩ পর্যন্ত, যেখানে আছে: এর আগেও আমরা মুসলিম ছিলাম। ইবন কাসীর রিফাআর বর্ণনাটি ইবন জারীর ও ইবন আবী হাতিমের সূত্রে আনেন। তারপর থামেন এই রিফাআ কে, সে প্রশ্নে। তাঁর মতে ইবন কারাযা আল-কুরাযী, অথচ ইবন মানদাহ তাঁকে বলেছেন রিফাআ ইবন সামাওআল। তাবারী বা ইবন কাসীর, কেউই বর্ণনাটির মান নির্ণয় করেননি। তাই এটি এই আয়াতেরই এক সূত্রনির্ভর বর্ণনা হিসেবে থাকে।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a saying of the Prophet ﷺ to it. The verse itself names no one. Whether them means Quraysh, the Jews of that time, or both, it describes what was sent to particular people in a particular hour and how some of them received it. It licenses nothing against any community living today, Arab or Jewish, and gives no reader a charge to carry against a neighbour. Its pressure falls the other way, on whoever has the word in hand now and has not yet let it remind him.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করেনি। আয়াত নিজে কারও নাম বলে না। তাদের বলতে কুরাইশ হোক, সে সময়ের ইহুদিরা হোক, বা উভয়ই, আয়াতটি নির্দিষ্ট সময়ে নির্দিষ্ট মানুষের কাছে কী পাঠানো হয়েছিল আর তাদের কেউ কেউ তা কীভাবে নিয়েছিল, সেটুকুই বলে। আজকের কোনো জনগোষ্ঠী, আরব হোক বা ইহুদি, কারও বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীর বিরুদ্ধে কোনো অভিযোগ তোলার হাতিয়ারও কোনো পাঠককে দেয় না। এর চাপ বরং উল্টো দিকে পড়ে: আজ যার হাতে বাণী আছে, অথচ সে এখনো তাকে উপদেশ দেওয়ার সুযোগ দেয়নি, তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hope in La'allahum",
          "bn": "লাআল্লাহুম শব্দের আশা"
        },
        "p": [
          {
            "en": "La'allahum yatadhakkarun, so that they might remember. Remember what, and to what end? Ibn 'Abbas (RA), in al-Qurtubi: they would remember Muhammad ﷺ and believe in him. At-Tabari carries a related word from him, he means Muhammad, and explains it as though Ibn 'Abbas meant that they might remember Allah's covenant with them concerning Muhammad, and so affirm his prophethood and believe him. 'Ali ibn 'Isa, in al-Qurtubi: they would remember, and fear that what struck those before them would strike them too.",
            "bn": "লাআল্লাহুম ইয়াতাযাক্কারূন, যাতে তারা স্মরণ করে। কী স্মরণ করবে, আর তার ফল কী হবে? কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: তারা মুহাম্মাদ ﷺ-কে স্মরণ করবে, আর তাঁর প্রতি ঈমান আনবে। তাবারী তাঁর থেকে কাছাকাছি একটি কথা আনেন, এখানে মুহাম্মাদ উদ্দেশ্য। তাবারী এর ব্যাখ্যা দেন: ইবন আব্বাস যেন বোঝাতে চেয়েছেন, মুহাম্মাদের ব্যাপারে তাদের প্রতি আল্লাহর যে অঙ্গীকার, তারা তা স্মরণ করবে, তাঁর নবুওয়াত মেনে নেবে, তাঁকে সত্য বলে গ্রহণ করবে। কুরতুবীর বর্ণনায় আলী ইবন ঈসা বলেন: তারা স্মরণ করবে, আর ভয় পাবে, আগের লোকদের উপর যা নেমেছিল তা তাদের উপরও নেমে আসতে পারে।"
          },
          {
            "en": "An-Naqqash, as al-Qurtubi relates, has them take admonition from the Qur'an and leave the worship of idols. At-Tabari's own gloss is that they would remember, then take the lesson and be admonished, and al-Muyassar says much the same. As-Sa'di ties the remembering to the way the word was sent: it comes when its verses are repeated to them and its proofs arrive at the moment of need. The readings sit close together, recalling, fearing, leaving and believing, and none of them shuts out the others.",
            "bn": "কুরতুবী নাক্কাশের মত বর্ণনা করেন: তারা কুরআন থেকে উপদেশ নিয়ে মূর্তিপূজা ছেড়ে দেবে। তাবারীর নিজের ব্যাখ্যা, তারা স্মরণ করবে, তারপর শিক্ষা নেবে, সতর্ক হবে। মুয়াসসারও প্রায় একই কথা বলে। সা'দী স্মরণকে জুড়ে দেন বাণী পাঠানোর ধরনের সঙ্গে: আয়াত যখন বারবার তাদের সামনে আসে, আর প্রমাণ নামে ঠিক প্রয়োজনের সময়, তখনই স্মরণ জাগে। ব্যাখ্যাগুলো পাশাপাশি থাকে: মনে পড়া, ভয় পাওয়া, ছেড়ে দেওয়া, ঈমান আনা। কোনোটিই অন্যটিকে বাদ দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying It a Third Time",
          "bn": "তৃতীয়বারও বলে যাওয়া"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a rule for preaching from the verse. An important trait of the prophets' preaching, it says, was that they conveyed the truth continuously, and rejection did not deter them. If someone did not listen the first time, they said it a second time, and if that failed, a third, without any sign of exhaustion. It adds a limit: no preacher or well-wisher has power to change a heart, but the prophets could keep up the effort without losing heart. Even today, it says, the same principle applies, and those who preach should take serious note of it.",
            "bn": "মাআরিফুল কুরআন এ আয়াত থেকে দাওয়াতের একটি নিয়ম বের করে। তার ভাষায়, নবীদের দাওয়াতের এক বড় বৈশিষ্ট্য ছিল, তাঁরা লাগাতার সত্য পৌঁছে দিতেন। প্রত্যাখ্যান তাঁদের থামাতে পারত না। কেউ প্রথমবার না শুনলে দ্বিতীয়বার বলতেন। তাতেও কাজ না হলে তৃতীয়বার। ক্লান্তির কোনো ছাপ তাঁদের মধ্যে দেখা যেত না। সঙ্গে একটা সীমাও টেনে দেয়: কোনো দাঈ বা শুভাকাঙ্ক্ষীর হাতে কারও অন্তর বদলানোর ক্ষমতা নেই। তবে নবীরা হতাশ না হয়ে চেষ্টা চালিয়ে যেতে পারতেন। আজও একই নীতি খাটে, বলে মাআরিফুল কুরআন, আর যাঁরা দাওয়াত দেন, তাঁদের কথাটা গুরুত্ব দিয়ে মনে রাখা উচিত।"
          },
          {
            "en": "The surah sets that limit in words a few verses on, in 28:56: you do not guide whom you love, but Allah guides whom He wills. The word is joined strand by strand, and whoever carries it keeps adding strands; whether it holds a heart is not his to decide. And the word has been joined for me too, in a verse heard in prayer, a story met again, a warning that keeps coming back. Each return is part of the joining, not a repetition to skip, and the hope in la'allahum is still waiting for my answer.",
            "bn": "এ সূরা কয়েক আয়াত পরেই, ২৮:৫৬ আয়াতে, সেই সীমা স্পষ্ট ভাষায় বলে দেয়: তুমি যাকে ভালোবাস তাকে হিদায়াত দিতে পার না, বরং আল্লাহ যাকে চান হিদায়াত দেন। বাণী জোড়া লাগে সুতায় সুতায়। যে তা বয়ে নিয়ে যায়, সে সুতা জুড়তেই থাকে। সেই দড়ি কোনো অন্তরকে বাঁধবে কি না, তা তার হাতে নেই। আর বাণী আমার জন্যও জোড়া হয়ে এসেছে: নামাজে শোনা একটি আয়াতে, আবার দেখা হওয়া একটি কাহিনিতে, বারবার ফিরে আসা একটি সতর্কবাণীতে। প্রতিবার ফিরে আসা সেই জোড়ারই অংশ, এড়িয়ে যাওয়ার মতো পুনরাবৃত্তি নয়। আর লাআল্লাহুম কথাটির আশা এখনো আমার জবাবের অপেক্ষায়।"
          }
        ]
      }
    ]
  },
  "28:54": {
    "sections": [
      {
        "h": {
          "en": "A Pointer That Reaches Back",
          "bn": "পেছনে ফেরানো এক ইশারা"
        },
        "p": [
          {
            "en": "Ula'ika yu'tawna ajrahum marratayn: those will be given their reward twice. The verse opens with a pointer, and the pointer reaches back. Just before it, 28:52 speaks of those to whom We gave the Scripture before it, who believe in it, and 28:53 gives their words when it is recited to them: we believe in it, it is the truth from our Lord, we were Muslims before it. At-Tabari begins his comment on this verse with the same link: these, whose description has been given.",
            "bn": "উলাইকা ইউ'তাওনা আজরাহুম মাররাতাইন: তাদেরকে তাদের প্রতিদান দেওয়া হবে দুবার। আয়াতের শুরুতেই একটা ইশারা, আর ইশারাটা পেছনের দিকে। ঠিক আগে ২৮:৫২ আয়াত বলছে তাদের কথা, যাদেরকে এর আগে কিতাব দেওয়া হয়েছিল এবং যারা এতে ঈমান আনে। ২৮:৫৩ আয়াত তুলে ধরে তাদের মুখের কথা, যখন তাদের সামনে কুরআন পড়া হয়: আমরা এতে ঈমান এনেছি, এ আমাদের রবের পক্ষ থেকে সত্য, এর আগেও আমরা মুসলিম ছিলাম। তাবারী এ আয়াতের ব্যাখ্যা শুরুই করেন এই যোগসূত্র ধরে: এরা তারাই, যাদের গুণের বর্ণনা আগে দেওয়া হয়েছে।"
          },
          {
            "en": "The surrounding passage explains why these people are set in view. From 28:48 the Makkans dismiss what has come to them as two works of magic backing each other, and 28:51 says the word has been sent to them in succession so that they might take heed. On 28:52 at-Tabari says the verse means a group of the People of the Book who believed in His Messenger and confirmed him, affirming that the Qur'an is truth from Allah, and he sets them against the ignorant among the unlettered, to whom no scripture had come.",
            "bn": "আশপাশের আয়াতগুলো দেখলেই বোঝা যায়, এদের কথা কেন এখানে সামনে আনা হলো। ২৮:৪৮ আয়াত থেকে দেখা যায়, মক্কার লোকেরা তাদের কাছে আসা বাণীকে উড়িয়ে দিচ্ছে, বলছে এ দুটি যাদু, একটা আরেকটার সহায়ক। ২৮:৫১ আয়াত বলছে, তাদের কাছে বাণী পরপর পৌঁছানো হয়েছে, যাতে তারা উপদেশ নেয়। ২৮:৫২ আয়াতের ব্যাখ্যায় তাবারী বলেন, এখানে উদ্দেশ্য আহলে কিতাবের একদল মানুষ, যারা তাঁর রাসূলের উপর ঈমান এনেছে, তাঁকে সত্য বলে মেনেছে, আর স্বীকার করেছে যে কুরআন আল্লাহর পক্ষ থেকে সত্য। তিনি তাদেরকে দাঁড় করান উম্মী লোকদের মধ্যকার অজ্ঞদের বিপরীতে, যাদের কাছে কোনো কিতাব আসেনি।"
          },
          {
            "en": "On 28:53 at-Tabari explains how they could say they were Muslims before the Qur'an. They believed in the books the earlier prophets brought, and those books carried the description of Muhammad ﷺ, so they already affirmed him, his sending and his book before it came down. Ibn Kathir, on the same passage, gathers verses with the same picture: 2:121, on those who recite the Book as it should be recited, and 3:199, on those among the People of the Scripture who believe in what was sent to both, humbling themselves before Allah.",
            "bn": "কুরআন আসার আগেই তারা মুসলিম ছিল, এ কথা তারা কীভাবে বলতে পারল? ২৮:৫৩ আয়াতের ব্যাখ্যায় তাবারী তা খুলে বলেন। আগের নবীরা যে কিতাব এনেছিলেন, তারা তাতে ঈমান রাখত। সেই কিতাবেই মুহাম্মাদ ﷺ-এর পরিচয় ও গুণের বর্ণনা ছিল। তাই কুরআন নাযিলের আগেই তারা তাঁকে, তাঁর আগমনকে আর তাঁর কিতাবকে সত্য বলে মেনে নিয়েছিল। ইবন কাসীর এই অংশের আলোচনায় একই ছবির আরও আয়াত জড়ো করেন। যেমন ২:১২১, যারা কিতাবকে যথাযথভাবে তিলাওয়াত করে। আর ৩:১৯৯, আহলে কিতাবের সেই মানুষেরা, যারা দুই দিকে নাযিল হওয়া বাণীতেই ঈমান রাখে এবং আল্লাহর সামনে বিনীত থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Early Reports Give",
          "bn": "প্রাথমিক বর্ণনায় আসা নাম"
        },
        "p": [
          {
            "en": "Who were they? The reports at-Tabari gathers on 28:52 give more than one answer, and none of them is a saying of the Prophet ﷺ. Mujahid, by two chains, says the passage concerns those of the People of the Book who became Muslim. Qatada says they used to be told it came down about people of the Book who held to a law of truth until Allah sent Muhammad ﷺ, then believed in him, and he names Salman and Abd Allah ibn Salam among them.",
            "bn": "এরা কারা? ২৮:৫২ আয়াতে তাবারী যেসব বর্ণনা জড়ো করেছেন, তাতে উত্তর একটা নয়। আর এর কোনোটিই নবী ﷺ-এর বাণী নয়। মুজাহিদ দুটি সনদে বলেন, এ অংশ আহলে কিতাবের মধ্যে যারা মুসলিম হয়েছে তাদের নিয়ে। কাতাদা বলেন, তাঁদের কাছে বলা হতো যে আয়াতগুলো নাযিল হয়েছে আহলে কিতাবের এমন কিছু মানুষের ব্যাপারে, যারা সত্যের এক শরীয়ত আঁকড়ে ছিল। তারপর আল্লাহ মুহাম্মাদ ﷺ-কে পাঠালে তারা তাঁর উপর ঈমান আনে। তাদের মধ্যে তিনি সালমান ও আবদুল্লাহ ইবন সালাম (রাঃ)-এর নাম উল্লেখ করেন।"
          },
          {
            "en": "In another of at-Tabari's chains, Ali ibn Rifa'a says ten men of the People of the Book, his father Abu Rifa'a among them, came to the Prophet ﷺ, believed, and were harmed for it, and the passage came down. Ibn Kathir carries a different report from Sa'id ibn Jubayr: seventy priests sent by the Negus, to whom the Prophet ﷺ recited Ya Sin; they wept and accepted Islam. The verse itself names no one. These reports are best held as what they are, attributed accounts that do not settle a single occasion.",
            "bn": "তাবারীর আরেক সনদে আলী ইবন রিফাআ বলেন, আহলে কিতাবের দশজন লোক নবী ﷺ-এর কাছে এসেছিল, তাদের মধ্যে ছিলেন তাঁর বাবা আবু রিফাআ। তারা ঈমান আনে, আর এ জন্য তাদের উপর নির্যাতন নেমে আসে। তখন এ অংশ নাযিল হয়। ইবন কাসীর আনেন সাঈদ ইবন জুবাইরের ভিন্ন এক বর্ণনা। নাজাশী সত্তরজন পাদ্রী পাঠিয়েছিলেন, নবী ﷺ তাদের সামনে সূরা ইয়াসীন তিলাওয়াত করেন, তারা কেঁদে ফেলে এবং ইসলাম গ্রহণ করে। আয়াত নিজে কারও নাম বলেনি। তাই এই বর্ণনাগুলোকে বর্ণনা হিসেবেই রাখা ভালো। এগুলো নির্দিষ্ট লোকের নামে বলা কথা, নাযিলের একটিমাত্র উপলক্ষ এগুলো দিয়ে স্থির হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief Counted a Second Time",
          "bn": "ঈমানের দ্বিতীয় হিসাব"
        },
        "p": [
          {
            "en": "What earns the second reward? The commentators agree on its outline. Al-Muyassar: they are given the reward of their deeds twice, for faith in their own book and for faith in the Qur'an. Al-Baghawi: for their faith in the first Book and in the later Book. As-Sa'di: a reward for the first faith and a reward for the second. Ibn Kathir frames it by messengers: they believed in the first messenger and then in the second, and so are given their reward twice.",
            "bn": "দ্বিতীয় প্রতিদান আসে কীসের বিনিময়ে? মূল কথায় তাফসীরকারেরা একমত। মুয়াসসার বলে, তাদের আমলের প্রতিদান দেওয়া হবে দুবার: নিজেদের কিতাবে ঈমানের জন্য একবার, কুরআনে ঈমানের জন্য আরেকবার। বাগাভীর কথায়, প্রথম কিতাব ও পরের কিতাব, দুটোতেই ঈমান আনার কারণে। সা'দী বলেন, এক প্রতিদান প্রথম ঈমানের, আরেক প্রতিদান দ্বিতীয় ঈমানের। ইবন কাসীর বিষয়টা দেখান রাসূলদের দিক থেকে। তারা প্রথম রাসূলের উপর ঈমান এনেছে, তারপর দ্বিতীয় রাসূলের উপর, তাই তাদের প্রতিদান দুবার।"
          },
          {
            "en": "Bima sabaru, for what they patiently endured, gives the ground. Ibn Kathir reads it as patience in following the truth, and gives the reason in a clause: taking on such a thing weighs heavily on souls. As-Sa'di widens it. They were patient upon faith and stayed firm in deeds; no doubt shook them from it, and neither standing nor desire turned them back. Read together, the two tie the double reward to endurance, and not to belief alone.",
            "bn": "বিমা সাবারূ, অর্থাৎ তারা যে ধৈর্য ধরেছে তার কারণে। এই অংশেই কারণটা বলা হয়েছে। ইবন কাসীরের মতে, এ হলো সত্যের অনুসরণে ধৈর্য। কারণও তিনি এক কথায় বলে দেন: এমন বোঝা কাঁধে নেওয়া মানুষের মনের পক্ষে খুব ভারী। সা'দী কথাটা আরও বিস্তৃত করেন। তারা ঈমানের উপর ধৈর্য ধরেছে, আমলে অটল থেকেছে। কোনো সংশয় তাদের টলাতে পারেনি, পদমর্যাদা বা প্রবৃত্তির টানও তাদের ঈমান থেকে ফেরাতে পারেনি। দুটি ব্যাখ্যা পাশাপাশি রাখলে দেখা যায়, দ্বিগুণ প্রতিদানের সঙ্গে শুধু ঈমান নয়, সহ্য করার ব্যাপারটাও জড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Endurance Is Meant",
          "bn": "কোন সবরের কথা বলা হচ্ছে"
        },
        "p": [
          {
            "en": "At-Tabari states plainly that the people of interpretation differed over which patience the promise rests on. Some said it was their patience upon the first Book, their following Muhammad ﷺ, and their patience in that; this is Qatada's view. Ibn Zayd agreed with him: they had been upon the religion of Isa (AS), then accepted Islam when the Prophet ﷺ came, and so had their reward twice, for their first patience and for entering Islam with him.",
            "bn": "তাবারী পরিষ্কার বলে দেন, প্রতিশ্রুতিটা কোন ধৈর্যের উপর দাঁড়িয়ে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। একদলের মতে, এ হলো প্রথম কিতাবের উপর তাদের ধৈর্য, মুহাম্মাদ ﷺ-এর অনুসরণ, আর সেই পথে অবিচল থাকা। এটি কাতাদার মত। ইবন যায়দও তাঁর সঙ্গে একমত। তাঁর কথায়, তারা ছিল ঈসা (আঃ)-এর দ্বীনের উপর। নবী ﷺ এলে তারা ইসলাম গ্রহণ করে। তাই প্রথমবারের ধৈর্যের জন্য একবার, আর নবী ﷺ-এর সঙ্গে ইসলামে প্রবেশের জন্য আরেকবার, এভাবে তারা দুবার প্রতিদান পায়।"
          },
          {
            "en": "Others, ad-Dahhak among them, said it was their belief in Muhammad ﷺ before he was sent and their following him once he was. A further line comes from Mujahid: a people accepted Islam, their own people harmed them, and the verse came down. In at-Tabari's chain Mujahid calls them former idolaters; al-Baghawi relays him as saying they were of the People of the Book. Al-Qurtubi declines to narrow it at all: bima sabaru is general, covering their patience upon their old religion, then upon this religion, and upon the harm the disbelievers did them.",
            "bn": "আরেকদলের মতে, যাদের মধ্যে আছেন দাহহাক, ধৈর্য মানে নবী ﷺ প্রেরিত হওয়ার আগেই তাঁর উপর ঈমান রাখা, আর প্রেরিত হলে তাঁর অনুসরণ করা। মুজাহিদ থেকে আসে আরেকটি ধারা। একদল মানুষ ইসলাম গ্রহণ করলে তাদের নিজেদের লোকেরাই তাদের কষ্ট দিত, তখন আয়াতটি নাযিল হয়। তাবারীর সনদে মুজাহিদ তাদের বলেছেন আগের মুশরিক। কিন্তু বাগাভীর বর্ণনায় মুজাহিদ বলছেন, তারা ছিল আহলে কিতাব। কুরতুবী কোনোটাতেই সীমা টানেন না। তাঁর মতে বিমা সাবারূ কথাটা ব্যাপক। এর মধ্যে আছে নিজেদের আগের দ্বীনের উপর ধৈর্য, তারপর এই দ্বীনের উপর ধৈর্য, আর কাফিরদের দেওয়া কষ্টে ধৈর্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Who Hold Two Rewards",
          "bn": "দুই প্রতিদানের তিন মানুষ"
        },
        "p": [
          {
            "en": "Ibn Kathir says the hadith is in both Sahihs, through Amir ash-Sha'bi from Abu Burda from Abu Musa al-Ash'ari; al-Qurtubi cites it from Muslim and adds that al-Bukhari recorded it too. Al-Bukhari's wording (Sahih al-Bukhari 97): Three have two rewards: a man of the People of the Book who believed in his prophet and believed in Muhammad ﷺ; the owned slave when he fulfils the right of Allah and the right of his masters; and a man who had a slave woman, who trained her and trained her well, taught her and taught her well, then freed her and married her: he has two rewards.",
            "bn": "ইবন কাসীর বলেন, হাদীসটি দুই সহীহ গ্রন্থেই আছে, আমির আশ-শা'বী থেকে, তিনি আবু বুরদা থেকে, তিনি আবু মূসা আশআরী (রাঃ) থেকে। কুরতুবী এটি মুসলিম থেকে উদ্ধৃত করেন এবং জানান, বুখারীও এটি বর্ণনা করেছেন। বুখারীর ভাষ্য (সহীহ বুখারী ৯৭): তিনজনের জন্য দুটি প্রতিদান। আহলে কিতাবের সেই লোক, যে নিজের নবীর উপর ঈমান এনেছে এবং মুহাম্মাদ ﷺ-এর উপরও ঈমান এনেছে। মালিকানাধীন দাস, যখন সে আল্লাহর হক আদায় করে এবং তার মনিবদের হকও আদায় করে। আর সেই লোক, যার কাছে এক দাসী ছিল। সে তাকে আদব শিখিয়েছে এবং উত্তমভাবে শিখিয়েছে, তাকে জ্ঞান দিয়েছে এবং উত্তমভাবে দিয়েছে, তারপর তাকে মুক্ত করে বিয়ে করেছে। তার জন্য দুটি প্রতিদান।"
          },
          {
            "en": "The narration ends with ash-Sha'bi telling his listener: we have given it to you for nothing, and people used to ride to Madinah for less than this. Al-Qurtubi relays the same remark. The hadith itself does not mention this verse; the commentators set it beside the verse because its first person is the one 28:52 to 28:54 describe. Note also its wording: two rewards, ajran, where the verse says their reward twice. Ibn Kathir further relays from Ahmad a report of Abu Umamah, from the day of the Conquest, on the same subject; he gives it no grading, and it is not used here.",
            "bn": "বর্ণনার শেষে শা'বী শ্রোতাকে বলেন, এটা তোমাকে বিনা পরিশ্রমে দিয়ে দিলাম, অথচ এর চেয়ে ছোট কিছুর জন্যও মানুষ মদীনা পর্যন্ত সফর করত। কুরতুবীও এই মন্তব্যটি উল্লেখ করেন। হাদীসে এ আয়াতের কথা নেই। তাফসীরকারেরা হাদীসটি আয়াতের পাশে রাখেন, কারণ এর প্রথম ব্যক্তিটিই সেই মানুষ, যার বর্ণনা ২৮:৫২ থেকে ২৮:৫৪ আয়াতে এসেছে। শব্দেও একটা পার্থক্য খেয়াল করার মতো। হাদীসে আছে দুটি প্রতিদান, আজরান। আয়াতে আছে তাদের প্রতিদান দুবার। ইবন কাসীর আহমাদ থেকে মক্কা বিজয়ের দিনের একটি বর্ণনাও আনেন, আবু উমামা (রাঃ) থেকে, একই বিষয়ে। তিনি এর কোনো মান উল্লেখ করেননি, তাই এখানে তা ব্যবহার করা হয়নি।"
          },
          {
            "en": "Al-Qurtubi then relays an explanation from those he calls our scholars of why each of the three earns two. Each was addressed with two commands from two directions. The man of the Book was addressed through his own prophet, then through ours, and he answered and followed, so he has the reward of both religions. The slave is under command from Allah and from his master. Al-Qurtubi adds that each of the two rewards is itself multiplied, since a good deed is worth ten like it, so the rewards compound.",
            "bn": "এরপর কুরতুবী 'আমাদের আলেমরা' বলে একটি ব্যাখ্যা আনেন: তিনজনের প্রত্যেকে কেন দুটি করে প্রতিদান পায়। প্রত্যেককে দুই দিক থেকে দুটি আদেশ দেওয়া হয়েছিল। আহলে কিতাবের লোকটিকে প্রথমে ডাকা হয়েছে তার নিজের নবীর মাধ্যমে, পরে আমাদের নবী ﷺ-এর মাধ্যমে। সে ডাকে সাড়া দিয়েছে, অনুসরণ করেছে, তাই সে দুই দ্বীনেরই প্রতিদান পায়। দাসের উপর আদেশ আছে আল্লাহর পক্ষ থেকে, মনিবের পক্ষ থেকেও। কুরতুবী আরও বলেন, দুটি প্রতিদানের প্রত্যেকটিও আবার বহুগুণ হয়, কারণ একটি নেকি দশটি নেকির সমান। ফলে প্রতিদান বাড়তেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Deed Written Twice",
          "bn": "প্রতিটি আমল দুবার লেখা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an asks why these people in particular are paid double, and sets the verse beside 33:31, where the Prophet's wives who obey Allah and His Messenger and do good are promised their reward twice. One answer is that each has done two good deeds. Ma'arif objects: two rewards for two deeds is owed to everyone, as 3:195 says that Allah does not let the work of any worker be lost, so it would mark no distinction.",
            "bn": "মাআরিফুল কুরআন প্রশ্ন তোলে, বিশেষ করে এদেরকেই কেন দ্বিগুণ দেওয়া হবে? সঙ্গে আয়াতটিকে রাখে ৩৩:৩১-এর পাশে। সেখানে নবী ﷺ-এর স্ত্রীদের মধ্যে যারা আল্লাহ ও তাঁর রাসূলের আনুগত্য করে এবং নেক আমল করে, তাদেরকেও প্রতিদান দুবার দেওয়ার ওয়াদা আছে। একটা উত্তর হতে পারে, তারা দুটি নেক কাজ করেছে। মাআরিফ এতে আপত্তি তোলে। দুই কাজের দুই প্রতিদান তো সবার প্রাপ্য। ৩:১৯৫ আয়াতেই আছে, আল্লাহ কোনো আমলকারীর আমল নষ্ট করেন না। তাহলে এতে আলাদা কোনো মর্যাদা থাকে না।"
          },
          {
            "en": "Its own answer is that every single deed of theirs is written twice: two rewards for one prayer, two for one act of charity. It draws this from the wording. The fitting phrase for two rewards would have been ajrayn; the verse says ajrahum marratayn, their reward twice. As for why, Ma'arif calls it Allah's prerogative to raise one deed over another, notes that some scholars point to the hardship involved, which bima sabaru supports, and closes: Allah knows best.",
            "bn": "মাআরিফের নিজের উত্তর হলো, তাদের প্রতিটি আমলই দুবার লেখা হবে। একটি নামাযে দুটি প্রতিদান, একটি সাদাকায় দুটি প্রতিদান। এ কথা সে নেয় আয়াতের শব্দ থেকে। দুটি প্রতিদান বোঝাতে মানানসই শব্দ ছিল আজরাইন। কিন্তু আয়াত বলছে আজরাহুম মাররাতাইন, তাদের প্রতিদান দুবার। আর কেন এদের জন্য এমন, সে প্রশ্নে মাআরিফ বলে, কোন আমলকে কোন আমলের উপরে মর্যাদা দেবেন, তা আল্লাহরই এখতিয়ার। কিছু আলেম কারণ হিসেবে কষ্ট ও কঠিনতার কথা বলেন, আর বিমা সাবারূ কথাটি সে মতের পক্ষে যায়। শেষে মাআরিফ বলে, আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Turned Aside With Good",
          "bn": "ভালো দিয়ে মন্দ সরানো"
        },
        "p": [
          {
            "en": "Wa-yadra'una bil-hasanati as-sayyi'ah: and they push away the bad with the good. Al-Qurtubi gives the root, dar' meaning pushing away, and two readings. They push away harm with forbearance and good words, or they push away sins with repentance and asking forgiveness. Ibn Kathir and Muqatil, relayed by al-Baghawi, take the first: they pardon and overlook rather than answer bad with its like. At-Tabari takes the second: they push away their own bad deeds with good ones. Al-Baghawi also relays Ibn Abbas: they push away shirk with the testimony that there is no god but Allah.",
            "bn": "ওয়া ইয়াদরাউনা বিল হাসানাতিস সাইয়্যিআহ: আর তারা ভালো দিয়ে মন্দকে ঠেলে সরায়। কুরতুবী শব্দের মূল জানান, দার মানে ধাক্কা দিয়ে সরানো। তারপর দুটি ব্যাখ্যা দেন। হয় তারা সহনশীলতা ও সুন্দর কথা দিয়ে কষ্টকে সরায়, নয়তো তওবা ও ইস্তিগফার দিয়ে গুনাহ সরায়। ইবন কাসীর, আর বাগাভীর বর্ণনায় মুকাতিল, প্রথম ব্যাখ্যা নেন: মন্দের জবাব মন্দ দিয়ে নয়, তারা মাফ করে, এড়িয়ে যায়। তাবারী নেন দ্বিতীয়টি: নিজেদের ভালো কাজ দিয়ে তারা নিজেদের মন্দ কাজ মুছে দেয়। বাগাভী ইবন আব্বাস (রাঃ)-এর কথাও আনেন: লা ইলাহা ইল্লাল্লাহর সাক্ষ্য দিয়ে তারা শিরককে সরিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di makes the first reading their settled way: doing good to everyone, even to those who wrong them in word and deed. Ma'arif al-Qur'an sees no contradiction and draws two counsels: a sin is best followed by a good deed, and a person who is wronged may retaliate within limits but does far better to answer with kindness, as 41:34 urges. At-Tirmidhi (1987) records from Abu Dharr: Have taqwa of Allah wherever you are, follow a bad deed with a good deed and it will wipe it out, and treat people with good character. He grades it hasan sahih.",
            "bn": "সা'দী প্রথম ব্যাখ্যাকে তাদের স্থায়ী স্বভাব বলে দেখান। সবার প্রতি ভালো ব্যবহার করা, এমনকি যে কথায় ও কাজে তাদের সঙ্গে মন্দ করে, তার প্রতিও। মাআরিফুল কুরআন দুই ব্যাখ্যায় কোনো বিরোধ দেখে না, বরং দুটি উপদেশ বের করে। গুনাহ হয়ে গেলে তার পেছনে নেক আমল করা সবচেয়ে ভালো প্রতিকার। আর যার উপর অন্যায় হয়েছে, সে সীমা না ছাড়িয়ে প্রতিশোধ নিতে পারে, তবে দয়া দিয়ে জবাব দেওয়া অনেক উত্তম, যেমন ৪১:৩৪ আয়াত শেখায়। তিরমিযী (১৯৮৭) আবু যর (রাঃ) থেকে বর্ণনা করেন: যেখানেই থাকো আল্লাহকে ভয় করো, মন্দ কাজের পর ভালো কাজ করো, তা মন্দকে মুছে দেবে, আর মানুষের সঙ্গে সুন্দর আচরণ করো। তিনি একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Open Hands, Turned Faces",
          "bn": "খোলা হাত, ফেরানো মুখ"
        },
        "p": [
          {
            "en": "Wa-mimma razaqnahum yunfiqun: and from what We have provided them, they spend. Ibn Kathir specifies lawful provision, spent on the obligatory support of family and relatives, the obligatory zakat, and voluntary charity. At-Tabari names wealth spent in obedience to Allah: striving in His path, charity to someone in need, or keeping ties of kinship. Al-Muyassar says, in the ways of good and righteousness. Al-Qurtubi sees an encouragement to charity, and adds that spending can also come from the body, through fasting and prayer.",
            "bn": "ওয়া মিম্মা রাযাকনাহুম ইউনফিকূন: আর আমি তাদের যে রিযিক দিয়েছি, তা থেকে তারা খরচ করে। ইবন কাসীর বলেন, এ হালাল রিযিক থেকে খরচ: পরিবার ও আত্মীয়দের জন্য ফরয ভরণপোষণ, ফরয যাকাত, আর নফল সাদাকা। তাবারী বলেন, সম্পদ খরচ হয় আল্লাহর আনুগত্যে। হতে পারে তাঁর পথে জিহাদে, অভাবী মানুষকে সাদাকা দিয়ে, কিংবা আত্মীয়তার বন্ধন রক্ষায়। মুয়াসসারের ভাষায়, কল্যাণ ও নেকির পথে। কুরতুবী এখানে সাদাকার প্রতি উৎসাহ দেখেন। সঙ্গে বলেন, খরচ শরীর দিয়েও হতে পারে, রোযা ও নামাযের মাধ্যমে।"
          },
          {
            "en": "At-Tabari closes his comment with Qatada's remark that Allah praised them beautifully, as you hear. The praise runs on into 28:55: when they hear idle talk they turn away from it and say, for us our deeds and for you yours, peace be upon you, we do not seek the ignorant. Ibn Kathir, on that verse, says they do not answer a foolish person in kind and say nothing but good. Endurance, a good answer to harm and open-handedness are drawn as one character.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন কাতাদার একটি কথা দিয়ে: তোমরা তো শুনছই, আল্লাহ তাদের কী সুন্দর প্রশংসা করেছেন। প্রশংসা গড়িয়ে যায় ২৮:৫৫ আয়াতে। তারা অনর্থক কথা শুনলে মুখ ফিরিয়ে নেয় আর বলে, আমাদের আমল আমাদের, তোমাদের আমল তোমাদের, তোমাদের প্রতি সালাম, আমরা অজ্ঞদের সঙ্গ চাই না। সে আয়াতের ব্যাখ্যায় ইবন কাসীর বলেন, কোনো নির্বোধ মানুষ মন্দ কথা বললে তারা একই ভাষায় জবাব দেয় না, ভালো কথা ছাড়া কিছু বলে না। ধৈর্য, মন্দের জবাবে ভালো আর খোলা হাত, তিনটি মিলে একটাই চরিত্রের ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise That Condemns No One",
          "bn": "যে প্রশংসা কাউকে দোষী করে না"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse praises particular people who believed, as the text describes them, and promises them a reward. It licenses nothing against any living Jewish or Christian person or community, no contempt for anyone who has not believed, and no verdict by us on anyone's heart. Two verses later, 28:56 tells the Prophet ﷺ that he does not guide whom he loves; Allah guides whom He wills. And the verse's own content, answering harm with good, forbids any harsher use of it.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি নির্দিষ্ট কিছু মানুষের প্রশংসা করে, যারা ঈমান এনেছিল, ঠিক যেভাবে কুরআন তাদের বর্ণনা দিয়েছে, আর তাদের প্রতিদানের ওয়াদা দেয়। জীবিত কোনো ইহুদি বা খ্রিস্টান ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যে ঈমান আনেনি তাকে তুচ্ছ করার অনুমতিও দেয় না, কারও অন্তর নিয়ে রায় দেওয়ার অধিকারও আমাদের দেয় না। দুই আয়াত পরেই ২৮:৫৬ নবী ﷺ-কে বলছে, আপনি যাকে ভালোবাসেন তাকে হিদায়াত দিতে পারেন না, আল্লাহ যাকে চান হিদায়াত দেন। আর আয়াতের নিজের শিক্ষাই তো মন্দের জবাব ভালো দিয়ে দেওয়া। এর কঠোর কোনো ব্যবহার সেই শিক্ষারই বিরোধী।"
          },
          {
            "en": "Turned inward, the verse asks three things of a reader who never held an earlier scripture. Is there a truth I have been shown that I keep at a distance because accepting it would cost me standing? When I am wronged, is my first move to repay, or to push the harm away with something better? And does what I have been given ever leave my hands? Ma'arif calls returning cruelty with kindness a high degree of nobility. The verse names it among the marks of people paid twice.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি এমন পাঠকের কাছেও তিনটি প্রশ্ন রাখে, যার হাতে কখনো আগের কোনো কিতাব ছিল না। আমাকে দেখানো এমন কোনো সত্য কি আছে, যা মেনে নিলে আমার মর্যাদায় টান পড়বে বলে দূরে সরিয়ে রেখেছি? কেউ আমার উপর অন্যায় করলে আমার প্রথম চিন্তা কি শোধ নেওয়া, নাকি আরও ভালো কিছু দিয়ে কষ্টটা সরিয়ে দেওয়া? আর আমাকে যা দেওয়া হয়েছে, তা কি কখনো আমার হাত থেকে অন্যের কাছে যায়? মাআরিফ বলে, জুলুমের জবাবে দয়া দেখানো উঁচু স্তরের মহত্ত্ব। আয়াত একে গুনেছে দুবার প্রতিদান পাওয়া মানুষের চিহ্নের মধ্যে।"
          }
        ]
      }
    ]
  },
  "28:56": {
    "sections": [
      {
        "h": {
          "en": "Whom You Loved",
          "bn": "যাকে তুমি ভালোবাস"
        },
        "p": [
          {
            "en": "Innaka la tahdi man ahbabta: indeed, you do not guide whom you love. The clause is five words in the mushaf, addressed to the Prophet ﷺ himself; at-Tabari opens by naming him: you, O Muhammad. The verse does not speak of those he warned or argued with, but of the person he loved. Then comes the turn, wa lakinna-llaha yahdi man yasha', but Allah guides whom He wills, and the close is on knowledge: wa huwa a'lamu bil-muhtadin, and He knows best those who are guided.",
            "bn": "ইন্নাকা লা তাহদী মান আহবাবতা: তুমি যাকে ভালোবাস, তাকে তুমি হিদায়াত দিতে পারো না। মুসহাফে বাক্যটি মাত্র পাঁচ শব্দের, আর এর সম্বোধন স্বয়ং নবী ﷺ-এর প্রতি। তাবারী শুরুতেই নাম ধরে বলেন: হে মুহাম্মাদ, তুমি। যাদের তিনি সতর্ক করেছেন বা যাদের সঙ্গে তর্ক করেছেন, আয়াত তাদের কথা তোলে না। তোলে সেই মানুষটির কথা, যাকে তিনি ভালোবাসতেন। তারপর মোড় ঘোরে: ওয়া লাকিন্নাল্লাহা ইয়াহদী মান ইয়াশা, বরং আল্লাহ যাকে চান হিদায়াত দেন। আয়াত থামে জ্ঞানের কথায়: ওয়া হুয়া আ'লামু বিল-মুহতাদীন, হিদায়াতপ্রাপ্তদের তিনিই সবচেয়ে ভালো জানেন।"
          },
          {
            "en": "Ibn Kathir gives the plain sense: that is not yours to do; upon you is only the conveying, Allah guides whom He wills, and His is the far-reaching wisdom and the decisive proof. He sets two verses beside it. 2:272 says: not upon you is their guidance, but Allah guides whom He wills. 12:103 says: and most of mankind will not believe, even if you eagerly desire it. Then he calls this verse more specific than all of that.",
            "bn": "ইবন কাসীর সোজা অর্থটা বলে দেন: এ কাজ তোমার নয়, তোমার দায়িত্ব শুধু পৌঁছে দেওয়া। আল্লাহ যাকে চান হিদায়াত দেন, আর পূর্ণ হিকমত ও অকাট্য প্রমাণ তাঁরই। পাশে তিনি দুটি আয়াত রাখেন। ২:২৭২ বলছে: তাদের হিদায়াতের দায় তোমার উপর নয়, বরং আল্লাহ যাকে চান হিদায়াত দেন। ১২:১০৩ বলছে: তুমি যতই চাও, অধিকাংশ মানুষ ঈমান আনবে না। এরপর তিনি বলেন, এ আয়াত ওই সবকিছুর চেয়ে বেশি নির্দিষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "At Abu Talib's Bedside",
          "bn": "আবু তালিবের শয্যাপাশে"
        },
        "p": [
          {
            "en": "The commentators attach the verse to one deathbed. Ibn Kathir writes that it is established in the two Sahihs that it came down about Abu Talib, the Prophet's uncle. Al-Bukhari records it in his Sahih, number 4772, from Sa'id ibn al-Musayyab from his father: When death came to Abu Talib, the Messenger of Allah ﷺ came to him and found Abu Jahl and 'Abdullah ibn Abi Umayyah ibn al-Mughirah with him. He said: O uncle, say la ilaha illallah, a word with which I will plead for you before Allah.",
            "bn": "তাফসীরকারেরা আয়াতটিকে একটি মৃত্যুশয্যার সঙ্গে যুক্ত করেন। ইবন কাসীর লেখেন, দুই সহীহ গ্রন্থে প্রমাণিত যে আয়াতটি নবী ﷺ-এর চাচা আবু তালিবের ব্যাপারে নাযিল হয়েছে। বুখারী তাঁর সহীহ গ্রন্থে ৪৭৭২ নম্বরে বর্ণনাটি এনেছেন, সাঈদ ইবনুল মুসাইয়্যিব থেকে, তিনি তাঁর পিতা থেকে: আবু তালিবের মৃত্যু যখন ঘনিয়ে এল, রাসূলুল্লাহ ﷺ তাঁর কাছে এলেন। সেখানে তিনি আবু জাহল আর আবদুল্লাহ ইবন আবি উমাইয়া ইবনুল মুগীরাকে দেখতে পেলেন। তিনি বললেন: চাচা, লা ইলাহা ইল্লাল্লাহ বলুন। এ এমন এক বাক্য, যা দিয়ে আমি আল্লাহর কাছে আপনার পক্ষে যুক্তি দাঁড় করাব।"
          },
          {
            "en": "Abu Jahl and 'Abdullah ibn Abi Umayyah said: Will you turn away from the religion of 'Abd al-Muttalib? The Messenger of Allah ﷺ kept offering it to him, and the two kept repeating that saying, until the last thing Abu Talib said to them was: on the religion of 'Abd al-Muttalib; and he refused to say la ilaha illallah. The Messenger of Allah ﷺ said: By Allah, I will ask forgiveness for you as long as I am not forbidden from it. Then Allah revealed: it is not for the Prophet and those who believe to ask forgiveness for the polytheists, 9:113.",
            "bn": "আবু জাহল আর আবদুল্লাহ ইবন আবি উমাইয়া বলল: আবদুল মুত্তালিবের ধর্ম থেকে কি মুখ ফিরিয়ে নেবেন? রাসূলুল্লাহ ﷺ বারবার কালিমাটি তাঁর সামনে পেশ করতে থাকলেন, আর ওই দুজনও বারবার নিজেদের কথাটা আওড়াতে থাকল। শেষে আবু তালিব তাদের সঙ্গে শেষ যে কথা বললেন তা হলো: আবদুল মুত্তালিবের ধর্মের উপর। লা ইলাহা ইল্লাল্লাহ বলতে তিনি অস্বীকার করলেন। রাসূলুল্লাহ ﷺ বললেন: আল্লাহর কসম, যতক্ষণ আমাকে নিষেধ করা না হয়, আমি আপনার জন্য ক্ষমা চাইতেই থাকব। তখন আল্লাহ নাযিল করলেন: নবী ও মুমিনদের জন্য মুশরিকদের ক্ষমা প্রার্থনা করা সংগত নয়, ৯:১১৩।"
          },
          {
            "en": "And Allah revealed concerning Abu Talib, saying to the Messenger of Allah ﷺ: indeed, you do not guide whom you love, but Allah guides whom He wills. So the narration ends. Muslim records the same report from al-Musayyab as well (number 24), and both collectors placed it in their Sahih, their own mark of soundness. At-Tabari carries it with his own chains, and Ma'arif al-Qur'an names Sahih Muslim for it.",
            "bn": "আর আল্লাহ আবু তালিবের ব্যাপারে রাসূলুল্লাহ ﷺ-কে বলে নাযিল করলেন: তুমি যাকে ভালোবাস তাকে হিদায়াত দিতে পারো না, বরং আল্লাহ যাকে চান হিদায়াত দেন। এখানেই বর্ণনা শেষ। মুসলিমও মুসাইয়্যিব থেকে একই বর্ণনা এনেছেন (২৪ নম্বর)। দুজনেই এটিকে নিজেদের সহীহ গ্রন্থে রেখেছেন, যা তাঁদের নিজস্ব বিশুদ্ধতার স্বীকৃতি। তাবারী নিজের সনদে বর্ণনাটি আনেন, আর মাআরিফুল কুরআন এর সূত্র হিসেবে সহীহ মুসলিমের নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Chains, One Verse",
          "bn": "ভিন্ন সনদ, একই আয়াত"
        },
        "p": [
          {
            "en": "A second report gives Abu Talib's own reason. Muslim records it from Abu Hurayrah (number 25): the Prophet ﷺ said to his uncle at his death, say la ilaha illallah and I will bear witness for you with it on the Day of Resurrection. He answered that were it not that Quraysh would shame him, saying fear of death had driven him to it, he would have delighted the Prophet's eyes with it; and Allah revealed this verse. Ibn Kathir notes that at-Tirmidhi also records it and calls it hasan gharib, known only through Yazid ibn Kaysan.",
            "bn": "দ্বিতীয় একটি বর্ণনায় আবু তালিবের নিজের কারণটা পাওয়া যায়। মুসলিম এটি আবু হুরায়রা (রাঃ) থেকে এনেছেন (২৫ নম্বর)। মৃত্যুর সময় নবী ﷺ চাচাকে বললেন: লা ইলাহা ইল্লাল্লাহ বলুন, কিয়ামতের দিন আমি এর দ্বারা আপনার পক্ষে সাক্ষ্য দেব। তিনি জবাব দিলেন, কুরাইশ যদি এই বলে লজ্জা না দিত যে মৃত্যুর ভয়েই সে এ কথা বলেছে, তবে এ কালিমা বলে তোমার চোখ জুড়িয়ে দিতাম। তখন আল্লাহ এ আয়াত নাযিল করলেন। ইবন কাসীর জানান, তিরমিযীও এটি বর্ণনা করেছেন এবং একে হাসান গরীব বলেছেন। তাঁর কথায়, ইয়াযীদ ইবন কায়সানের সূত্র ছাড়া এটি জানা যায় না।"
          },
          {
            "en": "At-Tabari brings the Abu Hurayrah report through several chains and adds Mujahid's version, in which the Prophet ﷺ asks his uncle to say the word of sincerity, with which he would argue for him on the Day of Resurrection, and Abu Talib answers: my nephew, the religion of the elders. Ibn Kathir names Ibn 'Abbas, Ibn 'Umar, Mujahid, ash-Sha'bi and Qatada as all saying it did.",
            "bn": "তাবারী আবু হুরায়রা (রাঃ)-এর বর্ণনাটি কয়েকটি সনদে আনেন, সঙ্গে যোগ করেন মুজাহিদের ভাষ্য। সেখানে নবী ﷺ চাচাকে ইখলাসের কালিমা বলতে বলেন, যা দিয়ে কিয়ামতের দিন তিনি তাঁর পক্ষে যুক্তি দেবেন। আবু তালিব উত্তর দেন: ভাতিজা, মুরুব্বিদের ধর্ম। ইবন কাসীর নাম ধরে বলেন, ইবন আব্বাস, ইবন উমার, মুজাহিদ, শা'বী ও কাতাদা সবাই একই কথা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi adds a correction of method. Az-Zajjaj had said the Muslims were unanimous that the verse came down about Abu Talib. Al-Qurtubi writes that the right way to put it is that most of the mufassirun agree on it, and that it is the text of the hadith of al-Bukhari and Muslim. He also reports from Abu Rawq, and from Qatada, that the second clause, but Allah guides whom He wills, points to al-'Abbas.",
            "bn": "কুরতুবী পদ্ধতির একটা সংশোধন যোগ করেন। যাজ্জাজ বলেছিলেন, আয়াতটি আবু তালিবের ব্যাপারে নাযিল হয়েছে, এ নিয়ে মুসলিমদের ইজমা আছে। কুরতুবী লেখেন, সঠিক কথা হলো অধিকাংশ মুফাসসির এতে একমত, আর এটাই বুখারী ও মুসলিমের হাদীসের সরাসরি বক্তব্য। তিনি আবু রাওক থেকে, এবং কাতাদা থেকেও, বর্ণনা করেন যে দ্বিতীয় অংশ, বরং আল্লাহ যাকে চান হিদায়াত দেন, আব্বাসের দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Chosen With Care",
          "bn": "সাবধানে বাছা শব্দ"
        },
        "p": [
          {
            "en": "On Abu Talib himself the sources choose their words, and this article keeps to theirs. Ibn Kathir describes him as sheltering the Prophet ﷺ, supporting him and standing in his ranks, and loving him with a strong love that was natural, not religious. When death came, he writes, the Prophet ﷺ called him to faith and to Islam, but the decree had gone before, he was snatched from his hand, and he remained on the disbelief he had been on; and to Allah belongs complete wisdom.",
            "bn": "আবু তালিবের ব্যাপারে সূত্রগুলো শব্দ বাছাই করে কথা বলে, আর এ লেখাও তাদের শব্দের মধ্যেই থাকছে। ইবন কাসীরের বর্ণনায় তিনি নবী ﷺ-কে আগলে রাখতেন, সাহায্য করতেন, তাঁর পাশে দাঁড়াতেন। তাঁকে গভীরভাবে ভালোবাসতেন, তবে সে ভালোবাসা ছিল স্বভাবগত, শরীয়তগত নয়। ইবন কাসীর লেখেন, মৃত্যু যখন এল, নবী ﷺ তাঁকে ঈমান ও ইসলামের দিকে ডাকলেন। কিন্তু তাকদীর আগেই নির্ধারিত হয়ে ছিল, তিনি নবীর হাত থেকে ছিনিয়ে নেওয়া হলেন এবং আগে যে কুফরের উপর ছিলেন তার উপরই রয়ে গেলেন। আর পূর্ণ হিকমত আল্লাহরই।"
          },
          {
            "en": "As-Sa'di turns the same fact toward the Prophet ﷺ. Had guidance been in his power, he writes, he would have guided the one whose kindness had reached him, who supported him and shielded him from his own people: his uncle Abu Talib. Yet the Prophet ﷺ gave his uncle a kindness greater than anything his uncle had done for him, the call to the religion and complete, sincere counsel; but guidance is in the hand of Allah.",
            "bn": "সা'দী একই ঘটনাকে নবী ﷺ-এর দিক থেকে দেখেন। তিনি লেখেন, হিদায়াত যদি নবীর ক্ষমতায় থাকত, তবে তিনি অবশ্যই সেই মানুষটিকে হিদায়াত দিতেন, যার অনুগ্রহ তাঁর কাছে পৌঁছেছিল, যিনি তাঁকে সাহায্য করেছিলেন এবং নিজের গোত্রের হাত থেকে রক্ষা করেছিলেন: তাঁর চাচা আবু তালিব। অথচ চাচা তাঁর জন্য যা করেছিলেন, তার চেয়ে বড় অনুগ্রহ নবী ﷺ চাচাকে দিয়েছিলেন: দীনের দাওয়াত আর পরিপূর্ণ আন্তরিক নসীহত। কিন্তু হিদায়াত আল্লাহর হাতে।"
          },
          {
            "en": "Some are more reticent still. Ma'arif al-Qur'an cites Ruh al-Ma'ani as advising that one refrain from discussing, or passing judgment without need, on whether Abu Talib accepted faith, since it may hurt the Prophet ﷺ, given his natural love for his uncle. What the verse itself states is narrower than any verdict: guidance was not the Prophet's to give, even to the one he loved.",
            "bn": "কেউ কেউ আরও সংযত। মাআরিফুল কুরআন রূহুল মাআনী থেকে উদ্ধৃত করে যে আবু তালিব ঈমান এনেছিলেন কি না, তা নিয়ে অকারণে আলোচনা করা বা রায় দেওয়া থেকে বিরত থাকা উচিত। কারণ চাচার প্রতি নবী ﷺ-এর স্বভাবগত ভালোবাসার কারণে এতে তিনি কষ্ট পেতে পারেন। আয়াত নিজে যা বলে তা যেকোনো রায়ের চেয়ে সংকীর্ণ: হিদায়াত দেওয়া নবীর হাতে ছিল না, প্রিয়জনের বেলাতেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Showing the Road, Opening Hearts",
          "bn": "পথ দেখানো, হৃদয় খোলা"
        },
        "p": [
          {
            "en": "How can a Prophet sent to guide be told that he does not guide? As-Sa'di answers first that no one can: not you, O Muhammad, and anyone else all the more so. The guidance of tawfiq, creating faith in the heart, is beyond every creature and in the hand of Allah alone. But the Qur'an affirms another guidance of the Prophet ﷺ in 42:52: and indeed you guide to a straight path. That, as-Sa'di writes, is the guidance of explaining and directing: he makes the path clear, urges people toward it and spends his effort to bring them onto it.",
            "bn": "যে নবীকে হিদায়াত দেওয়ার জন্যই পাঠানো হয়েছে, তাঁকে কীভাবে বলা হয় যে তিনি হিদায়াত দেন না? সা'দী প্রথমে বলেন, কেউই পারে না। হে মুহাম্মাদ, তুমি পারো না, আর অন্যরা তো আরও আগে অক্ষম। তাওফীকের হিদায়াত, অর্থাৎ হৃদয়ে ঈমান সৃষ্টি করা, কোনো সৃষ্টির সাধ্যে নেই, তা একমাত্র আল্লাহর হাতে। কিন্তু ৪২:৫২ আয়াতে কুরআন নবী ﷺ-এর জন্য আরেক হিদায়াত সাব্যস্ত করে: নিশ্চয়ই তুমি সরল পথের দিকে পথ দেখাও। সা'দী বলেন, এটা বয়ান ও ইরশাদের হিদায়াত। নবী পথটা স্পষ্ট করেন, মানুষকে সেদিকে উৎসাহ দেন, আর তাদের সে পথে আনতে নিজের সব চেষ্টা ঢেলে দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same line in its own terms: hidayah can mean showing the path, which need not bring the traveller to the destination, or bringing him there. Every prophet guided in the first sense, since that was the duty he was sent with; this verse denies only the second, putting faith in a heart. The Muyassar writes the distinction into two words of its gloss, the guidance of tawfiq. At-Tabari reaches it through the verb: Allah guides whom He wills by granting him tawfiq for faith.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় একই রেখা টানে। হিদায়াতের এক অর্থ পথ দেখানো, তাতে পথিক গন্তব্যে পৌঁছবেই এমন নয়। আরেক অর্থ গন্তব্যে পৌঁছে দেওয়া। প্রথম অর্থে প্রত্যেক নবীই হিদায়াতকারী, কারণ এটাই ছিল তাঁদের দায়িত্ব। এ আয়াত নাকচ করছে কেবল দ্বিতীয়টি, অর্থাৎ হৃদয়ে ঈমান বসিয়ে দেওয়া। মুয়াসসার তার ব্যাখ্যায় দুই শব্দে পার্থক্যটা লিখে দেয়: তাওফীকের হিদায়াত। তাবারী পৌঁছান ক্রিয়াপদের পথ ধরে: আল্লাহ যাকে চান, ঈমানের তাওফীক দিয়ে তাকে হিদায়াত দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Loved for Kinship, or Guidance",
          "bn": "রক্তের টান, নাকি হিদায়াতের আকাঙ্ক্ষা"
        },
        "p": [
          {
            "en": "Man ahbabta is short, and the commentators read it two ways. At-Tabari's first gloss supplies an object: you do not guide the one whose guidance you love, so that the love is the Prophet's longing for a person to be guided. He then adds that if it were said the meaning is whom you love for his kinship to you, that too would be a valid view. Al-Baghawi lays out the same pair: whom you love his guidance, and, introduced with it is said, whom you love for his kinship.",
            "bn": "মান আহবাবতা ছোট্ট কথা, তবে তাফসীরকারেরা একে দুইভাবে পড়েন। তাবারীর প্রথম ব্যাখ্যায় একটি কর্ম যুক্ত হয়: যার হিদায়াত তুমি ভালোবাস, তাকে তুমি হিদায়াত দিতে পারো না। এখানে ভালোবাসা মানে কারও হিদায়াতের জন্য নবীর আকুলতা। তারপর তিনি যোগ করেন, কেউ যদি বলে এর অর্থ আত্মীয়তার কারণে যাকে তুমি ভালোবাস, সেটাও একটি গ্রহণযোগ্য মত হতো। বাগাভীও একই জোড়া রাখেন: যার হিদায়াত তুমি ভালোবাস। আর 'বলা হয়' বলে দ্বিতীয়টি: আত্মীয়তার কারণে যাকে তুমি ভালোবাস।"
          },
          {
            "en": "Al-Qurtubi records the first reading under it is said: whom you love that he be guided. As-Sa'di's gloss leans on the person instead: you cannot guide anyone, even if he were among the most beloved of people to you. The two readings place the weight differently, on the longing or on the bond, and the sources leave both standing without ranking them. This article does the same.",
            "bn": "কুরতুবী প্রথম পাঠটি আনেন 'বলা হয়' দিয়ে: যার হিদায়াত পাওয়াটা তুমি ভালোবাস। সা'দীর ব্যাখ্যার ঝোঁক বরং মানুষটির দিকে: তুমি কাউকে হিদায়াত দিতে পারো না, সে তোমার সবচেয়ে প্রিয় মানুষদের একজন হলেও। দুই পাঠ ভার রাখে দুই জায়গায়, একটি আকুলতায়, অন্যটি রক্তের বন্ধনে। সূত্রগুলো কোনোটিকে এগিয়ে না রেখে দুটিকেই রেখে দেয়। এ লেখাও তাই করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known to Him, the Guided",
          "bn": "হিদায়াতপ্রাপ্তরা তাঁর জানা"
        },
        "p": [
          {
            "en": "The closing clause, wa huwa a'lamu bil-muhtadin, draws the widest range of glosses. Ibn Kathir: He knows best who deserves guidance from who deserves misguidance. At-Tabari: Allah knows best whoever, in His prior knowledge, will be guided to right conduct; that is the person Allah guides, setting him straight and granting him tawfiq. At-Tabari restates it as: He knows best for whom He has decreed guidance, and cites Mujahid: for whom He decreed guidance and misguidance.",
            "bn": "শেষ অংশ, ওয়া হুয়া আ'লামু বিল-মুহতাদীন, নিয়ে ব্যাখ্যার পরিসর সবচেয়ে বড়। ইবন কাসীর বলেন: কে হিদায়াতের যোগ্য আর কে গোমরাহির যোগ্য, তিনিই সবচেয়ে ভালো জানেন। তাবারী বলেন: আল্লাহর জ্ঞানে আগে থেকেই যার ব্যাপারে আছে যে সে সঠিক পথ পাবে, তাকে আল্লাহ সবচেয়ে ভালো জানেন। আল্লাহ তাকেই হিদায়াত দেন, তাকে সোজা রাখেন, তাওফীক দেন। তাবারী কথাটা আবার বলেন এভাবে: যার জন্য তিনি হিদায়াত নির্ধারণ করেছেন, তাকে তিনি সবচেয়ে ভালো জানেন। আর মুজাহিদ থেকে আনেন: যার জন্য তিনি হিদায়াত ও গোমরাহি নির্ধারণ করেছেন।"
          },
          {
            "en": "Al-Baghawi gives the decree reading from Mujahid and Muqatil, and al-Qurtubi gives it from Mujahid alone. The Muyassar and as-Sa'di frame it by fitness: He knows best who is fit for guidance, and so guides him. As-Sa'di completes the pair: as against whoever is not fit for it, whom He leaves in his misguidance. None of the sources sets decree and fitness against each other. All of them place the knowledge that sorts hearts with Allah, not with the caller.",
            "bn": "বাগাভী তাকদীরের পাঠটি আনেন মুজাহিদ ও মুকাতিল থেকে, কুরতুবী শুধু মুজাহিদ থেকে। মুয়াসসার আর সা'দী কথাটা সাজান যোগ্যতার দিক থেকে: কে হিদায়াতের উপযুক্ত, তিনিই ভালো জানেন, তাই তাকে হিদায়াত দেন। সা'দী জোড়াটা পূর্ণ করেন: আর কে উপযুক্ত নয়, তাকে তিনি তার গোমরাহিতেই রেখে দেন। তাকদীর আর যোগ্যতাকে কোনো সূত্রই পরস্পরের বিপরীতে দাঁড় করায় না। সবাই মানুষের হৃদয় বাছাইয়ের জ্ঞান রাখেন আল্লাহর কাছে, দাঈর কাছে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Between Two Responses",
          "bn": "দুই সাড়ার মাঝে বসানো"
        },
        "p": [
          {
            "en": "The neighbouring verses frame it. Just before, 28:52 to 28:55 describe people given the Scripture before it who say, when it is recited to them, we believe in it, it is the truth from our Lord; they are given their reward twice, they avert evil with good, and when they hear idle talk they turn away, saying peace be upon you, we do not seek the ignorant. Just after, 28:57 reports the Makkans: if we follow the guidance with you, we will be snatched from our land.",
            "bn": "আশপাশের আয়াতগুলো একে ঘিরে রেখেছে। ঠিক আগে, ২৮:৫২ থেকে ২৮:৫৫ আয়াতে আছে তাদের কথা, যাদের আগেই কিতাব দেওয়া হয়েছিল। তাদের সামনে এটি তিলাওয়াত করা হলে তারা বলে, আমরা এতে ঈমান এনেছি, এ আমাদের রবের পক্ষ থেকে সত্য। তাদের প্রতিদান দেওয়া হবে দুবার। তারা ভালো দিয়ে মন্দ ঠেকায়। আর বেহুদা কথা শুনলে মুখ ফিরিয়ে বলে, তোমাদের প্রতি সালাম, আমরা অজ্ঞদের সঙ্গ চাই না। ঠিক পরে, ২৮:৫৭ আয়াতে মক্কাবাসীর কথা: তোমার সঙ্গে হিদায়াত মানলে আমাদের দেশ থেকে ছিনিয়ে নেওয়া হবে।"
          },
          {
            "en": "Ibn Kathir reads 28:57 as an excuse: they feared that the Arab tribes around them would make war on them. Allah's answer, he writes, is that He had settled them in a sanctuary that had been safe since it was built; how could it be safe for them in disbelief and unsafe once they followed the truth? The verse set between these two responses tells the Prophet ﷺ where guidance comes from.",
            "bn": "ইবন কাসীর ২৮:৫৭ আয়াতকে একটা অজুহাত হিসেবে পড়েন: তারা ভয় পেত, চারপাশের আরব গোত্রগুলো তাদের বিরুদ্ধে যুদ্ধে নামবে। তিনি লেখেন, আল্লাহর জবাব হলো, তিনি তাদের এমন এক হারামে বসিয়েছেন, যা নির্মাণের সময় থেকেই নিরাপদ। কুফরের মধ্যে থেকে যদি তারা সেখানে নিরাপদ থাকে, তবে সত্য মেনে নিলে কেন নিরাপদ থাকবে না? দুই সাড়ার মাঝখানে বসানো আয়াতটি নবী ﷺ-কে জানিয়ে দেয়, হিদায়াত আসে কোথা থেকে।"
          },
          {
            "en": "Ibn Kathir also brings a report, from Ibn Abi Hatim and without grading it, of an envoy sent by Caesar. The man, from Tanukh, handed over the letter, and the Prophet ﷺ asked whether he would take the religion of his father Ibrahim (AS), the hanifiyyah. The envoy said he was the messenger of a people and would keep their religion until he returned to them. The Prophet ﷺ laughed, looked at his companions, and recited this verse. Here it is spoken over a stranger, not over kin.",
            "bn": "ইবন কাসীর ইবন আবি হাতিম থেকে আরেকটি বর্ণনা আনেন, তবে এর মান নিয়ে কিছু বলেন না। কায়সারের এক দূতের ঘটনা। তানূখ গোত্রের সেই লোকটি চিঠি তুলে দিলে নবী ﷺ জিজ্ঞেস করলেন, সে কি তার পিতা ইবরাহীম (আঃ)-এর ধর্ম, হানীফিয়্যাহ গ্রহণ করবে? দূত বলল, সে এক জাতির প্রতিনিধি, তাদের কাছে ফিরে না যাওয়া পর্যন্ত তাদের ধর্মেই থাকবে। নবী ﷺ হাসলেন, সাহাবীদের দিকে তাকালেন, আর এ আয়াতটি পাঠ করলেন। এখানে আয়াতটি উচ্চারিত হলো এক অপরিচিত মানুষকে ঘিরে, কোনো আত্মীয়কে নয়।"
          },
          {
            "en": "What the verse leaves in the caller's hands is what Ibn Kathir names at the start: the conveying. It takes away the outcome, and with it both despair when someone refuses and the claim to credit when someone accepts. And this must be said plainly: the verse and the narration describe what the text describes, a call at one deathbed and a refusal, and they license nothing against any living person or community, and no verdict by us on anyone's heart. Guidance is Allah's to give; the call remains ours to make.",
            "bn": "আয়াতটি দাঈর হাতে যা রেখে যায়, ইবন কাসীর শুরুতেই তার নাম বলেছেন: পৌঁছে দেওয়া। ফলাফলটা আয়াত তুলে নেয়, আর সঙ্গে নিয়ে যায় দুটি জিনিস: কেউ ফিরিয়ে দিলে হতাশা, আর কেউ গ্রহণ করলে নিজের কৃতিত্বের দাবি। কথাটা সোজাসুজি বলা দরকার। আয়াত ও বর্ণনাটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: এক মৃত্যুশয্যায় একটি দাওয়াত আর একটি প্রত্যাখ্যান। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এরা কোনো অনুমতি দেয় না, কারও হৃদয় নিয়ে আমাদের রায় দেওয়ারও না। হিদায়াত দেওয়া আল্লাহর কাজ, দাওয়াত দেওয়া আমাদের।"
          }
        ]
      }
    ]
  },
  "28:58": {
    "sections": [
      {
        "h": {
          "en": "Fear Pointed the Wrong Way",
          "bn": "ভুল দিকে তাক করা ভয়"
        },
        "p": [
          {
            "en": "Wa-kam ahlakna min qaryatin batirat ma'ishataha: and how many a town have We destroyed that grew insolent over its living. The verse answers the sentence just before it, where in 28:57 they say, if we follow the guidance with you, we will be snatched from our land. Al-Qurtubi, giving it from az-Zajjaj, says Allah here made clear to whoever imagined the Arabs would fight him if he believed that the fear lies more in leaving faith: how many a people disbelieved, and ruin came down on them.",
            "bn": "ওয়া কাম আহলাকনা মিন কারইয়াতিন বাতিরাত মা'ঈশাতাহা: আর কত জনপদ আমি ধ্বংস করেছি, যারা নিজেদের জীবিকা নিয়ে উদ্ধত হয়ে উঠেছিল। আয়াতটি ঠিক আগের বাক্যের জবাব। ২৮:৫৭ আয়াতে তারা বলে, তোমার সঙ্গে হিদায়াত মেনে চললে আমাদের ভূমি থেকে আমাদের ছিনিয়ে নেওয়া হবে। কুরতুবী যাজ্জাজের সূত্রে বলেন, কেউ ভেবেছিল ঈমান আনলে আরবরা তার সঙ্গে লড়াই করবে। আল্লাহ তাকে দেখিয়ে দিলেন, ভয়ের জায়গা বরং ঈমান ছেড়ে দেওয়ায়। কত জাতি কুফরি করেছে, তারপর তাদের উপর নেমে এসেছে বরবাদি।"
          },
          {
            "en": "Ibn Kathir opens the same way: Allah says this mu'arridan bi-ahli Makkah, in allusion to the people of Makka. Ma'arif al-Qur'an counts the verse as the second reply to their excuse and finds the third in 28:60, whatever thing you are given is the enjoyment of worldly life. It reasons: they should recall how other peoples' dwellings, forts and means of protection were destroyed for rejecting the truth. What they ought to fear is their own disbelief, the real cause of ruin, and not faith.",
            "bn": "ইবন কাসীরও শুরু করেন একই কথায়: আল্লাহ এ কথা বলছেন মক্কাবাসীর দিকে ইঙ্গিত করে। মাআরিফুল কুরআন এ আয়াতকে তাদের অজুহাতের দ্বিতীয় জবাব বলে গণ্য করে, আর তৃতীয় জবাব পায় ২৮:৬০ আয়াতে: তোমাদের যা কিছু দেওয়া হয়েছে, তা দুনিয়ার জীবনের ভোগ্যবস্তু। তার যুক্তি এমন: অন্য জাতিগুলোর বসতি, দুর্গ আর আত্মরক্ষার সব উপায় কীভাবে সত্য প্রত্যাখ্যানের কারণে ধ্বংস হয়েছে, তা তাদের মনে করা উচিত। ভয় করার জিনিস তাদের নিজেদের কুফরি, যা ধ্বংসের আসল কারণ। ঈমান ভয়ের জিনিস নয়।"
          },
          {
            "en": "As-Sa'di's commentary runs on from 28:57 without a break. Let them follow this noble Messenger, he says there, so that their safety and ease may be complete; and here he continues: let them beware of denying him and of batar with Allah's blessing, or they will be given fear after their safety, abasement after their honour and poverty after their wealth. That is why, he writes, Allah warned them with what He had done to the nations before them, and then said: and how many a town have We destroyed.",
            "bn": "সা'দীর ব্যাখ্যা ২৮:৫৭ থেকে না থেমে এগিয়ে আসে। সেখানে তিনি বলেন, তারা যেন এই সম্মানিত রাসূলের অনুসরণ করে, যাতে তাদের নিরাপত্তা আর স্বাচ্ছন্দ্য পূর্ণ হয়। এখানে এসে যোগ করেন: তারা যেন তাঁকে মিথ্যা বলা থেকে আর আল্লাহর নিয়ামত পেয়ে বাতার থেকে সাবধান থাকে। নইলে নিরাপত্তার বদলে আসবে ভয়, সম্মানের বদলে লাঞ্ছনা, প্রাচুর্যের বদলে দারিদ্র্য। তিনি লেখেন, এ কারণেই আল্লাহ তাদের আগের জাতিগুলোর পরিণতি দিয়ে সতর্ক করলেন, তারপর বললেন: আর কত জনপদ আমি ধ্বংস করেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Insolent Over Plenty",
          "bn": "প্রাচুর্য পেয়ে উদ্ধত"
        },
        "p": [
          {
            "en": "What is batar? At-Tabari glosses the phrase as a chain of verbs: its livelihood made it insolent, so it grew insolent, exulted, overstepped and denied its Lord. Ibn Kathir's chain is close to his: it overstepped, exulted and was ungrateful for Allah's blessing in the provision He had granted them. Al-Qurtubi gives az-Zajjaj's definition in a phrase: batar is overstepping with blessing. In each gloss the word names not the having of plenty but a way of carrying it, heady and thankless.",
            "bn": "বাতার কী? তাবারী শব্দটি খোলেন কয়েকটি ক্রিয়া পরপর সাজিয়ে: জীবিকা জনপদটিকে উদ্ধত করে তুলল, তাই সে উদ্ধত হলো, মাতোয়ারা হলো, সীমা ছাড়াল, আর নিজের রবকে অস্বীকার করল। ইবন কাসীরের তালিকাও কাছাকাছি: তারা সীমা ছাড়িয়েছিল, মাতোয়ারা হয়েছিল, আর আল্লাহ যে রিজিক দিয়েছিলেন সেই নিয়ামতের নাশুকরি করেছিল। কুরতুবী যাজ্জাজের সংজ্ঞা দেন এক কথায়: নিয়ামত পেয়ে সীমা ছাড়ানোই বাতার। কোনো ব্যাখ্যাতেই শব্দটি প্রাচুর্য থাকাকে বোঝায় না। বোঝায় প্রাচুর্য বহন করার এক ধরন, যাতে আছে মত্ততা আর অকৃতজ্ঞতা।"
          },
          {
            "en": "At-Tabari then brings Ibn Zayd, who defines it more sharply. Batar, he says, is the ashar of the people of heedlessness and the people of falsehood, and the riding of sins against Allah; and he adds, that is batar in blessing. Ashar is reckless exultation. Ibn Zayd gives it two companions, heedlessness and falsehood, and one deed, riding headlong into disobedience. His last clause places it inside a blessing: batar grows where there is plenty.",
            "bn": "তারপর তাবারী আনেন ইবন যায়দের কথা, যিনি আরও ধারালোভাবে সংজ্ঞা দেন। তাঁর মতে বাতার হলো গাফিল আর বাতিলপন্থীদের আশার, আর আল্লাহর নাফরমানিতে সওয়ার হওয়া। সঙ্গে যোগ করেন, এটাই নিয়ামতে বাতার। আশার মানে বেপরোয়া মাতামাতি। ইবন যায়দ একে দুটি সঙ্গী দেন, গাফলতি আর বাতিল। আর একটি কাজ দেন, গুনাহের পিঠে চড়ে ছুটে চলা। শেষ কথাটিতে তিনি বিষয়টিকে নিয়ামতের ভেতরে রাখেন: বাতার জন্মায় সেখানেই, যেখানে প্রাচুর্য আছে।"
          },
          {
            "en": "Al-Baghawi reads the phrase as insolent in its living and glosses the verb the same way: it exulted and overstepped. Then he gives 'Ata''s picture of such a town: they lived in batar, ate Allah's provision and worshipped idols. The food was His, and the worship went elsewhere. Nothing in it says the eating was wrong. What turned the provision into an accusation was the hand that took from Allah and bowed to something else.",
            "bn": "বাগাভী বাক্যটি পড়েন 'জীবিকায় উদ্ধত' অর্থে, আর ক্রিয়াটির ব্যাখ্যাও দেন একইভাবে: মাতোয়ারা হলো, সীমা ছাড়াল। তারপর এমন জনপদের একটা ছবি দেন আতার কথায়: তারা বাতারের মধ্যে জীবন কাটিয়েছে, আল্লাহর রিজিক খেয়েছে আর মূর্তির পূজা করেছে। খাবার ছিল তাঁর, অথচ ইবাদত গেল অন্যের কাছে। খাওয়াটা অন্যায় ছিল, এমন কথা এখানে নেই। রিজিককে অভিযোগে পরিণত করেছে সেই হাত, যা নিয়েছে আল্লাহর কাছ থেকে, আর মাথা নুইয়েছে অন্য কিছুর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Busy With the Bread",
          "bn": "জীবিকায় ডুবে ঈমান ভোলা"
        },
        "p": [
          {
            "en": "Two commentators name how it happened. Al-Muyassar: many people of the towns We destroyed when their livelihood distracted them from faith in the messengers, so they disbelieved and overstepped. As-Sa'di uses three verbs: the town boasted of its livelihood, the livelihood distracted it, and it was taken up with it, away from faith in the messengers; so Allah destroyed them, took the blessing from them and brought retribution down on them. In both, the fault begins as preoccupation and ends as refusal.",
            "bn": "কীভাবে এমন হলো, দুজন তাফসীরকার তা বলে দেন। মুয়াসসার বলে: জনপদগুলোর বহু মানুষকে আমি ধ্বংস করেছি, যখন জীবিকা তাদের রাসূলদের প্রতি ঈমান থেকে অন্যমনস্ক করে রেখেছিল, ফলে তারা কুফরি করল আর সীমা ছাড়াল। সা'দী আনেন তিনটি ক্রিয়া। জনপদটি জীবিকা নিয়ে গর্ব করল, জীবিকা তাকে ভুলিয়ে রাখল, আর সে তাতে এমন ব্যস্ত হলো যে রাসূলদের প্রতি ঈমান থেকে সরে রইল। তাই আল্লাহ তাদের ধ্বংস করলেন, নিয়ামত কেড়ে নিলেন, আর শাস্তি নামিয়ে দিলেন। দুই ব্যাখ্যাতেই দোষ শুরু হয় ব্যস্ততা দিয়ে, শেষ হয় প্রত্যাখ্যানে।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 16:112 and 16:113, the town given its provision in plenty that then denied the favours of Allah. The parallel is his. What the two share is the order of events. The blessing comes first and is real. Then it becomes the thing that fills the eye and the day, and He who sent it drops out of view.",
            "bn": "ইবন কাসীর এ আয়াতকে রাখেন ১৬:১১২ ও ১৬:১১৩ আয়াতের পাশে। সেখানে আছে সেই জনপদের কথা, যে প্রচুর রিজিক পেয়েও আল্লাহর নিয়ামত অস্বীকার করেছিল। এ মিলটা ইবন কাসীরের দেখানো। দুটির মধ্যে মিল ঘটনার ক্রমে। প্রথমে আসে নিয়ামত, আর সেটা সত্যিকারের নিয়ামত। তারপর সেটাই চোখ আর দিন জুড়ে বসে যায়, আর যিনি পাঠিয়েছেন, তিনি চোখের আড়ালে চলে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Act Was the Insolence",
          "bn": "ঔদ্ধত্য আসলে কার কাজ"
        },
        "p": [
          {
            "en": "The grammar of batirat ma'ishataha is itself disputed. The noun after the verb stands in the accusative, and three explanations are given for it. At-Tabari's is that the verb has been given to the town though it really belongs to the livelihood, as people say, your opinion made you foolish so you were foolish in it, or your wealth made you insolent so you were insolent with it. Ma'ishataha is then accusative 'ala t-tafsir, by way of specification.",
            "bn": "বাতিরাত মা'ঈশাতাহা বাক্যাংশের ব্যাকরণ নিয়েই মতভেদ আছে। ক্রিয়ার পরের বিশেষ্যটি যবরযুক্ত, আর এর তিনটি ব্যাখ্যা পাওয়া যায়। তাবারীর ব্যাখ্যা হলো, কাজটি আসলে জীবিকার, কিন্তু ক্রিয়াটি জুড়ে দেওয়া হয়েছে জনপদের সঙ্গে। যেমন বলা হয়, তোমার মত তোমাকে বোকা বানাল, তাই তুমি তাতে বোকামি করলে। কিংবা, তোমার সম্পদ তোমাকে উদ্ধত করল, তাই তুমি তা নিয়ে উদ্ধত হলে। এ ব্যাখ্যায় মা'ঈশাতাহা যবর পেয়েছে 'আলাত-তাফসীর', মানে বিষয় নির্দিষ্ট করার জন্য।"
          },
          {
            "en": "Al-Qurtubi gives the same analysis from al-Farra', with his parallels: illa man safiha nafsahu, except whoever makes a fool of himself, in 2:130, and fa-in tibna lakum 'an shay'in minhu nafsan in 4:4. He then records the objection. For the Basrans, putting a definite noun in the accusative of specification is impossible, because a specifying noun must be a single indefinite word that points to a kind, and ma'ishataha, its living, is definite.",
            "bn": "কুরতুবী একই বিশ্লেষণ আনেন ফাররা থেকে, তাঁর দেওয়া দৃষ্টান্তসহ: ইল্লা মান সাফিহা নাফসাহু, যে নিজেকে বোকা বানায় সে ছাড়া, ২:১৩০ আয়াতে। আর ফা-ইন তিবনা লাকুম আন শাইয়িন মিনহু নাফসান, ৪:৪ আয়াতে। তারপর তিনি আপত্তিটিও লিখে রাখেন। বসরার ব্যাকরণবিদদের মতে নির্দিষ্ট বিশেষ্যকে তাময়ীয হিসেবে যবর দেওয়া অসম্ভব। কারণ তাময়ীয হতে হয় একক, অনির্দিষ্ট শব্দ, যা কোনো জাতকে নির্দেশ করে। অথচ মা'ঈশাতাহা, অর্থাৎ তার জীবিকা, নির্দিষ্ট শব্দ।"
          },
          {
            "en": "A second explanation supplies a dropped preposition: fi ma'ishatiha, insolent in its living, and once fi fell away the verb reached the noun directly. Al-Qurtubi gives this from al-Mazini, and az-Zajjaj compares 7:155, where Musa (AS) chose his people, seventy men, meaning from his people. Al-Baghawi glosses the phrase the same way. A third view, which al-Qurtubi introduces with it is said, takes batirat in the sense of jahilat: the town was ignorant of the thanks owed for its living. None of the three is settled here.",
            "bn": "দ্বিতীয় ব্যাখ্যায় একটি অব্যয় উহ্য ধরা হয়: ফী মা'ঈশাতিহা, জীবিকায় উদ্ধত। ফী বাদ পড়ায় ক্রিয়াটি সরাসরি বিশেষ্যে গিয়ে পৌঁছেছে। কুরতুবী এ মত আনেন মাযিনী থেকে। যাজ্জাজ এর তুলনা দেন ৭:১৫৫ আয়াতের সঙ্গে, যেখানে মূসা (আঃ) তাঁর কওমের সত্তরজনকে বেছে নিলেন, মানে কওমের মধ্য থেকে। বাগাভীও বাক্যাংশটি এভাবেই ব্যাখ্যা করেন। তৃতীয় মতটি কুরতুবী আনেন 'বলা হয়' দিয়ে: এখানে বাতিরাত মানে জাহিলাত। অর্থাৎ জনপদটি জীবিকার জন্য যে শুকরিয়া পাওনা ছিল, তা জানত না। তিনটির কোনোটিকেই এখানে চূড়ান্ত ধরা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Little of Which?",
          "bn": "সামান্য, কিন্তু কীসের"
        },
        "p": [
          {
            "en": "Fa-tilka masakinuhum lam tuskan min ba'dihim illa qalilan: and those are their dwellings, not lived in after them except a little. A little of what? The first reading takes it as a little of the dwellings: a few were lived in again, and most lie in ruin. Al-Qurtubi and Ma'arif al-Qur'an give this from az-Zajjaj. At-Tabari reads it so: the wording seems to say the dwellings were lived in a little, but the sense is a little of them, as people say, I paid your due except a little of it.",
            "bn": "ফা-তিলকা মাসাকিনুহুম লাম তুসকান মিম বা'দিহিম ইল্লা কালীলা: ওই তো তাদের বাসস্থান, তাদের পরে সেখানে বসতি হয়নি, সামান্য ছাড়া। কীসের সামান্য? প্রথম পাঠে এর মানে ঘরগুলোর সামান্য অংশ: অল্প কিছু ঘরে আবার মানুষ থেকেছে, বেশিরভাগ পড়ে আছে ধ্বংস হয়ে। কুরতুবী আর মাআরিফুল কুরআন এ মত আনেন যাজ্জাজ থেকে। তাবারীও এভাবে পড়েন। শব্দ দেখে মনে হয়, ঘরগুলোতে সামান্য বসতি হয়েছিল। কিন্তু অর্থ হলো, ঘরগুলোর অল্প কয়েকটিতে। যেমন লোকে বলে, তোমার পাওনা শোধ করেছি, সামান্য একটু ছাড়া।"
          },
          {
            "en": "Al-Muyassar keeps the same words, a little of them, and al-Baghawi lists this reading second: only the fewest were rebuilt, and most are ruin. The other reading takes the exception as a little of the dwelling itself: no one has lived there since except the traveller and the passer-by on the road, for a day or an hour. Al-Qurtubi, al-Baghawi and Ma'arif all give this from Ibn 'Abbas (RA), and Ma'arif states the difference plainly: the exemption is not for the place but for the time.",
            "bn": "মুয়াসসারও একই কথা রাখে, ঘরগুলোর সামান্য। বাগাভী এ পাঠটি আনেন দ্বিতীয় মত হিসেবে: খুব অল্প ঘরই আবার আবাদ হয়েছে, বেশিরভাগ বিরান। অন্য পাঠে ব্যতিক্রমটা বসবাসের সামান্যতা: তাদের পরে সেখানে কেউ থাকেনি, শুধু মুসাফির আর পথচারী ছাড়া, তাও এক দিন বা এক ঘণ্টার জন্য। কুরতুবী, বাগাভী আর মাআরিফুল কুরআন, তিনজনই এ মত আনেন ইবন আব্বাস (রাঃ) থেকে। মাআরিফুল কুরআন পার্থক্যটা সোজাসুজি বলে দেয়: ব্যতিক্রমটা জায়গার নয়, সময়ের।"
          },
          {
            "en": "Al-Qurtubi records an objection to the first reading. If the exception were of the dwellings, it runs, the word would be illa qalilun, in the nominative; the accusative qalilan makes the little describe the living there, not lived in except a little living. Ibn Kathir simply gives the picture: their homes were effaced, and you see nothing but their dwellings. As-Sa'di gives a cause: the houses stand empty because ruin and destruction followed one upon another for them, leaving the places desolate after them.",
            "bn": "প্রথম পাঠের বিরুদ্ধে কুরতুবী একটি আপত্তি লিখে রাখেন। আপত্তিটা এই: ব্যতিক্রম যদি ঘরের হতো, তবে শব্দটি হতো ইল্লা কালীলুন, পেশযুক্ত। যবরযুক্ত কালীলান বসবাসেরই বিশেষণ, মানে অল্প একটু বসবাস ছাড়া সেখানে কেউ থাকেনি। ইবন কাসীর শুধু ছবিটা দেন: তাদের ঘরবাড়ি মুছে গেছে, তাদের বাসস্থান ছাড়া আর কিছুই চোখে পড়ে না। সা'দী একটা কারণ বলেন: ধ্বংস আর বিনাশ একের পর এক তাদের উপর নেমেছিল, তাই তাদের পরে জায়গাগুলো জনশূন্য পড়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heir to the Emptied Houses",
          "bn": "শূন্য ঘরের আসল ওয়ারিস"
        },
        "p": [
          {
            "en": "Wa-kunna nahnu l-warithin: and it is We who were the inheritors. At-Tabari spells it out. None of them inherited what We laid waste of their dwellings; the houses went back to how they had been before anyone lived in them, with no owner but Allah, to whom belongs the inheritance of the heavens and the earth. Ibn Kathir says only that the towns returned to ruin with no one in them. Al-Qurtubi takes the inheritance to be what they left behind after their destruction.",
            "bn": "ওয়া কুন্না নাহনুল ওয়ারিসীন: আর আমিই ছিলাম উত্তরাধিকারী। তাবারী খুলে বলেন বাক্যটির ভেতরের কথা। আমি যে ঘরবাড়ি বিরান করেছি, তাদের কেউ তার ওয়ারিস হয়নি। ঘরগুলো ফিরে গেছে বসতির আগের অবস্থায়, আল্লাহ ছাড়া তার আর কোনো মালিক নেই, আসমান আর জমিনের উত্তরাধিকার যাঁর। ইবন কাসীর শুধু বলেন, জনপদগুলো আবার বিরান হয়ে গেল, সেখানে কেউ রইল না। কুরতুবীর মতে উত্তরাধিকার মানে ধ্বংসের পর তারা যা রেখে গিয়েছিল।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di turn the phrase from the houses to the people. We are the inheritors of the servants, as-Sa'di writes: We cause them to die, then everything We gave them to enjoy comes back to Us, then We bring them back to Us and repay them for their deeds. Al-Muyassar says the same more briefly, without the line on the blessings returning. Al-Baghawi simply cites 19:40: indeed it is We who will inherit the earth and whoever is on it.",
            "bn": "মুয়াসসার আর সা'দী বাক্যটিকে ঘর থেকে মানুষের দিকে ফিরিয়ে দেন। সা'দী লেখেন, আমিই বান্দাদের উত্তরাধিকারী: আমি তাদের মৃত্যু দিই, তারপর যত নিয়ামত ভোগ করতে দিয়েছিলাম সবই আমার কাছে ফিরে আসে, তারপর তাদেরও আমার কাছে ফিরিয়ে এনে তাদের আমলের প্রতিদান দিই। মুয়াসসার একই কথা বলে আরও সংক্ষেপে, নিয়ামত ফিরে আসার কথাটা বাদ দিয়ে। বাগাভী শুধু উল্লেখ করেন ১৯:৪০ আয়াত: পৃথিবী আর তার উপর যারা আছে, সবার উত্তরাধিকারী আমিই হব।"
          },
          {
            "en": "Ibn Kathir also records, from Ibn Abi Hatim, that Ibn Mas'ud (RA) heard Ka'b tell 'Umar (RA) a story about Sulayman (AS) and an owl that ends with this phrase. It is Ka'b's story, not a word of the Prophet ﷺ, Ibn Kathir gives it no grading, and nothing here is built on it. None of the commentaries fetched for this verse attaches a hadith to it. The verse leaves a plain fact: owners pass, and He who gave the house receives it back.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরও একটি বর্ণনা আনেন। ইবন মাসউদ (রাঃ) শুনেছিলেন, কা'ব উমর (রাঃ)-কে সুলায়মান (আঃ) আর একটি পেঁচার গল্প শোনাচ্ছেন, যার শেষে এই বাক্যটি আসে। গল্পটি কা'বের, নবী ﷺ-এর কথা নয়। ইবন কাসীর এর কোনো মান উল্লেখ করেননি, আর এখানে এর উপর কিছুই দাঁড় করানো হচ্ছে না। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরেই এর সঙ্গে যুক্ত কোনো হাদীস নেই। আয়াতটি যে কথা রেখে যায় তা সহজ: মালিকেরা চলে যায়, আর যিনি ঘর দিয়েছিলেন, তিনিই তা ফিরিয়ে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Today's Ruins",
          "bn": "আজকের ধ্বংসে কোনো রায় নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah did to towns of the past: their ruin was His act and His verdict, after their people grew insolent over His provision and turned from the messengers. It licenses nothing against any living person or community. No one may look at a ruined town today, a poor country, a flood or an earthquake, and read it as Allah's sentence on the people who suffer it. That knowledge belongs to Him alone, and those who suffer are owed help, not a verdict.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে অতীতের কিছু জনপদের সঙ্গে আল্লাহ কী করেছিলেন। তাদের ধ্বংস ছিল তাঁরই কাজ, তাঁরই ফয়সালা, যখন তারা তাঁর রিজিক পেয়ে উদ্ধত হয়েছিল আর রাসূলদের থেকে মুখ ফিরিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো বিধ্বস্ত শহর, গরিব দেশ, বন্যা বা ভূমিকম্প দেখে কেউ বলতে পারে না, এটা ওই মানুষগুলোর উপর আল্লাহর শাস্তির রায়। সে জ্ঞান একমাত্র তাঁর। যারা বিপদে আছে, তাদের প্রাপ্য সাহায্য, রায় নয়।"
          },
          {
            "en": "Nor does the verse fault livelihood itself. Every gloss above names the swagger, the thanklessness and the distraction, never the trade, the harvest or the comfortable home. Ibn Kathir names ingratitude for the provision, and Ibn Zayd calls it batar in blessing: the fault lies in how the gift was received, not in the gift. A full table is a blessing to be thanked for. The warning is aimed at the heart that sits at it and forgets who set it, and that heart is first of all the reader's own.",
            "bn": "আয়াতটি জীবিকাকেও দোষ দেয় না। উপরের প্রতিটি ব্যাখ্যা দোষ দেখায় দম্ভে, অকৃতজ্ঞতায় আর অন্যমনস্কতায়। ব্যবসা, ফসল বা আরামের ঘর কোথাও দোষী নয়। ইবন কাসীর বলেন রিজিকের নাশুকরির কথা, আর ইবন যায়দ একে বলেন নিয়ামতে বাতার। দোষ তাই নিয়ামত গ্রহণের ধরনে, নিয়ামতের মধ্যে নয়। ভরা দস্তরখান শুকরিয়া আদায়ের মতো নিয়ামত। সতর্কবাণীর লক্ষ্য সেই অন্তর, যে দস্তরখানে বসে ভুলে যায় কে তা সাজিয়েছেন। আর সে অন্তর সবার আগে পাঠকের নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fear Worth Keeping",
          "bn": "যে ভয় পুষে রাখা দরকার"
        },
        "p": [
          {
            "en": "The fear in 28:57 was not foolish on its face. A town that took an unpopular side could lose a great deal among neighbours who were hostile to it. The verse does not argue the risk away; it sets another risk beside it. Towns have been emptied, it says, by the swagger that plenty breeds and the turning from messengers that follows. The fear they felt pointed outward, at the tribes. The fear the verse asks for points inward, at what ease does to a heart.",
            "bn": "২৮:৫৭ আয়াতের ভয়টা বাইরে থেকে দেখলে অযৌক্তিক নয়। চারপাশের প্রতিবেশীরা যখন শত্রু, তখন অজনপ্রিয় পক্ষ নিলে একটা জনপদের অনেক কিছু হারানোর থাকে। আয়াত সেই ঝুঁকি উড়িয়ে দেয় না। বরং তার পাশে আরেকটা ঝুঁকি রাখে। জনপদ জনশূন্য হয়েছে প্রাচুর্য থেকে জন্মানো দম্ভে, আর তার পিছু পিছু আসা রাসূলদের প্রত্যাখ্যানে। তাদের ভয় ছিল বাইরের দিকে, গোত্রগুলোর দিকে। আয়াত যে ভয় চায়, তা ভেতরের দিকে: সচ্ছলতা একটা অন্তরকে কী বানিয়ে ফেলে।"
          },
          {
            "en": "So the verse turns to me. What do I fear losing if I obey: a job, a standing, a circle of friends? And what am I already losing by thanking no one for what I have? Work that crowds out prayer, possessions I boast of, comfort that makes me careless of sin: these are the small beginnings of batar as the commentators describe it. Every house I live in will be inherited someday. The question is only whether I lived in it thankfully.",
            "bn": "তাই আয়াতটি আমার দিকে ফেরে। আনুগত্য করলে আমি কী হারানোর ভয় পাই? চাকরি, সম্মান, বন্ধুদের মহল? আর যা পেয়েছি তার জন্য কারও শুকরিয়া না করে এখনই কী হারাচ্ছি? যে কাজ নামাজকে ঠেলে সরায়, যে সম্পদ নিয়ে গর্ব করি, যে আরাম গুনাহের ব্যাপারে আমাকে বেপরোয়া করে, তাফসীরকারদের বর্ণনা অনুযায়ী এগুলোই বাতারের ছোট ছোট শুরু। যে ঘরে আমি থাকি, একদিন তারও ওয়ারিস হবে অন্য কেউ। প্রশ্ন শুধু এটুকু: সে ঘরে আমি শুকরিয়া নিয়ে থেকেছিলাম কি না।"
          }
        ]
      }
    ]
  },
  "28:59": {
    "sections": [
      {
        "h": {
          "en": "Two Gates, Not One",
          "bn": "দুই দরজা, একটি নয়"
        },
        "p": [
          {
            "en": "The verse reads like a law written out in the open. Your Lord would never destroy the towns until He had sent to their mother a messenger reciting His signs to them; and He would not destroy the towns except while their people were wrongdoers. Two conditions stand in the sentence, not one. A warning must arrive first, carried by a messenger who recites clear verses. And only then, if the people hold to their wrong, does the ruin come. Miss either half and you have missed what the verse is doing.",
            "bn": "আয়াতটি যেন সবার সামনে খোলাখুলি লেখা এক বিধান। তোমার রব কোনো জনপদ ধ্বংস করেন না, যতক্ষণ না তার কেন্দ্রে একজন রাসূল পাঠান, যিনি তাদের তাঁর আয়াত পড়ে শোনান। আর তিনি কোনো জনপদ ধ্বংস করেন না, যদি না তার বাসিন্দারা জালিম হয়। বাক্যে শর্ত দুটি, একটি নয়। প্রথমে আসতে হবে সতর্কবাণী, নিয়ে আসবেন একজন রাসূল, যিনি স্পষ্ট আয়াত পড়ে শোনান। এরপর মানুষ যদি নিজের জুলুমে অটল থাকে, কেবল তখনই নেমে আসে ধ্বংস। দুই অংশের যেকোনোটা বাদ দিলে আয়াতটি আসলে কী করছে, সেটাই হাতছাড়া হয়ে যায়।"
          },
          {
            "en": "That shape matters because it tells us something about the One who speaks. The destruction is never a sudden temper; it is the end of a sequence that began with mercy. The sentence slows everything down. It inserts a messenger, a recitation, a chance to hear, and a stubborn refusal, all before the word destroy is allowed to land. This article follows the verse through those two gates in turn.",
            "bn": "এই গঠনটা গুরুত্বপূর্ণ, কারণ যিনি কথা বলছেন তাঁর সম্পর্কে এটা কিছু জানায়। তাঁর ধ্বংস কখনো হঠাৎ রেগে যাওয়া নয়। এ এক ধারার শেষ ধাপ, যার শুরু হয়েছিল রহমত দিয়ে। বাক্যটি সবকিছুকে ধীর করে দেয়। 'ধ্বংস' শব্দটা আসার আগেই সে মাঝখানে বসিয়ে দেয় একজন রাসূল, তিলাওয়াত, শোনার সুযোগ, আর একগুঁয়ে অস্বীকার। এই লেখায় আমরা আয়াতের সঙ্গে সঙ্গে এই দুই দরজা একে একে পার হব।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Comes First",
          "bn": "সতর্কবাণী আগে আসে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the opening clause through Allah's wisdom and mercy: it is from His wisdom and His mercy, he writes, that He does not punish the nations for their mere disbelief before establishing the proof against them by sending the messengers to them. The order is deliberate. Guilt alone does not trigger ruin. A people may already be in the wrong, and still the sentence holds Allah's hand until a messenger has stood among them and recited the signs that show the truth of what he brings and the honesty of what he calls them to.",
            "bn": "সা'দী শুরুর অংশটি পড়েন আল্লাহর হিকমত ও রহমতের আলোয়। তিনি লেখেন, রাসূল পাঠিয়ে প্রমাণ দাঁড় করানোর আগে শুধু কুফরের কারণে জাতিগুলোকে শাস্তি না দেওয়া তাঁর হিকমত ও রহমতেরই প্রকাশ। এই ক্রম ইচ্ছাকৃত। কেবল দোষ থাকলেই ধ্বংস নেমে আসে না। কোনো জাতি হয়তো আগে থেকেই অন্যায়ে ডুবে আছে, তবু আয়াত অনুযায়ী আল্লাহ শাস্তি থামিয়ে রাখেন, যতক্ষণ না একজন রাসূল তাদের মাঝে দাঁড়িয়ে সেই নিদর্শনগুলো পড়ে শোনান, যা তাঁর আনা বার্তার সত্যতা আর তাঁর আহ্বানের সততা প্রমাণ করে।"
          },
          {
            "en": "Ibn Kathir frames the same clause as a statement about Allah's justice. Allah informs us of His justice, he writes, and that He does not destroy anyone unjustly; rather, He destroys the one He destroys only after the proof has been established against them. Al-Qurtubi presses the point further. Allah does not treat His own knowledge of a people's state as a charge against them. He knows the wrongdoer is a wrongdoer, yet He will not act on that knowledge alone; the sending of messengers is what settles the matter, so that no one is ruined on a hidden reckoning.",
            "bn": "ইবন কাসীর একই অংশকে দেখেন আল্লাহর ইনসাফের ঘোষণা হিসেবে। তিনি লেখেন, আল্লাহ আমাদের তাঁর ইনসাফের কথা জানাচ্ছেন: তিনি কাউকে অন্যায়ভাবে ধ্বংস করেন না, বরং যাকে ধ্বংস করেন, তার বিরুদ্ধে প্রমাণ দাঁড়ানোর পরেই করেন। কুরতুবী কথাটা আরও এগিয়ে নেন। কোনো জাতির অবস্থা আল্লাহ জানেন, কিন্তু নিজের সেই জ্ঞানকে তিনি তাদের বিরুদ্ধে অভিযোগ বানান না। জালিম যে জালিম, তা তিনি জানেন, তবু শুধু সেই জ্ঞানের ভিত্তিতে পদক্ষেপ নেন না। রাসূল পাঠানোর মধ্য দিয়েই বিষয়টির মীমাংসা হয়, যাতে কেউ গোপন হিসাবের ভিত্তিতে ধ্বংস না হয়।"
          },
          {
            "en": "This is close to the verse before it in the surah, but it is not the same point. The earlier passage turns on leaving a people with no excuse to plead. Here the weight falls the other way, on what Allah holds Himself to before He acts: warning issued, signs recited, time given to hear. Read this way, a verse about ruined cities becomes a verse about how carefully the Judge moves before the ruin is ever spoken.",
            "bn": "সূরায় এর আগের আয়াতের সঙ্গে এর মিল আছে, তবে কথাটা এক নয়। আগের অংশের মূল কথা ছিল, মানুষের হাতে অজুহাত দেখানোর মতো কিছুই না রাখা। এখানে ভারটা উল্টো দিকে: পদক্ষেপ নেওয়ার আগে আল্লাহ নিজের জন্য কী নিয়ম রাখেন। সতর্কবাণী দেওয়া হবে, নিদর্শন পড়ে শোনানো হবে, শোনার সময় দেওয়া হবে। এভাবে পড়লে ধ্বংস হওয়া জনপদের আয়াতটি হয়ে ওঠে এক বিচারকের কথা, ধ্বংসের রায় মুখে আনার আগে যিনি কত সাবধানে পা ফেলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Mother Town",
          "bn": "কার কেন্দ্রভূমি"
        },
        "p": [
          {
            "en": "The word umm, mother, carries the knot. One reading fixes it to a single place. At-Tabari takes umm al-qura to be Makkah, and backs it with Qatada, who said plainly that the mother of towns is Makkah and that Allah sent to them a messenger, Muhammad. The Muyassar glosses it the same way, naming Makkah outright, and Ibn Kathir, reciting to them Our verses, writes that the mother town here is Makkah. On this reading the verse speaks first of the towns around Makkah in the Prophet's own time.",
            "bn": "গিঁটটা বাঁধা আছে 'উম্ম' শব্দে, যার অর্থ মা। এক ব্যাখ্যা একে একটিমাত্র জায়গায় বেঁধে দেয়। তাবারী উম্মুল কুরা বলতে মক্কা বোঝেন, আর প্রমাণ হিসেবে আনেন কাতাদাকে। কাতাদা সোজা বলেছেন, জনপদগুলোর মা হলো মক্কা, আর আল্লাহ তাদের কাছে একজন রাসূল পাঠিয়েছেন, মুহাম্মদ ﷺ-কে। মুয়াসসারও একই অর্থ করে, সরাসরি মক্কার নাম নিয়ে। ইবন কাসীরও 'তাদের কাছে আমার আয়াত পড়ে শোনান' অংশের ব্যাখ্যায় লেখেন, এখানে কেন্দ্রভূমি মানে মক্কা। এই ব্যাখ্যায় আয়াতটি প্রথমে বলে নবী ﷺ-এর সময়ে মক্কার আশপাশের জনপদগুলোর কথা।"
          },
          {
            "en": "The other reading keeps umm general: the chief or greatest town of any region, whatever its name. Al-Qurtubi records it beside the first, saying some hold its mother to mean its greatest, and he quotes al-Hasan reading it as its earliest. Al-Baghawi takes the clause to mean its largest and greatest town. As-Sa'di describes it without naming Makkah at all, as the town and city to which the surrounding people return, which they frequent, and whose news is not hidden from them. Ma'arif al-Qur'an settles on the plain phrase the central town.",
            "bn": "অন্য ব্যাখ্যা 'উম্ম'-কে সাধারণ অর্থে রাখে: যেকোনো অঞ্চলের প্রধান বা সবচেয়ে বড় জনপদ, নাম যা-ই হোক। কুরতুবী প্রথম মতের পাশে এটিও উল্লেখ করেন। তিনি বলেন, কারও মতে 'তার মা' মানে তার সবচেয়ে বড় জনপদ, আর হাসান থেকে আনেন, এর মানে তার সবচেয়ে পুরোনো জনপদ। বাগাভীর মতে অংশটির অর্থ: সেখানকার সবচেয়ে বড় ও প্রধান জনপদ। সা'দী মক্কার নামই নেন না। তিনি একে বলেন সেই জনপদ বা শহর, চারপাশের মানুষ যেখানে ফিরে আসে, বারবার যাতায়াত করে, আর যার খবর তাদের অজানা থাকে না। মাআরিফুল কুরআন থামে একটি সাদামাটা কথায়: কেন্দ্রীয় জনপদ।"
          },
          {
            "en": "Ibn Kathir, who names Makkah as his own choice, still records the general sense and does not dismiss it. It is said, he reports, that to their mother means to its origin and its great town, as with the mother towns of districts and regions; he attributes this to az-Zamakhshari, Ibn al-Jawzi and others, and adds that it is not far-fetched. So the two readings are not quite rivals. One hears a specific city, Makkah; the other hears a rule about chief cities anywhere. The verse holds both, and the commentators let it.",
            "bn": "ইবন কাসীর নিজে মক্কাকেই বেছে নেন, তবু সাধারণ অর্থটিও উল্লেখ করেন, উড়িয়ে দেন না। তিনি জানান, কারও মতে 'তাদের মা' মানে তাদের মূল ও প্রধান জনপদ, যেমন নানা জেলা ও অঞ্চলের কেন্দ্রীয় শহর থাকে। এ মত তিনি যামাখশারী, ইবনুল জাওযী ও অন্যদের দিকে সম্পৃক্ত করেন, আর যোগ করেন, এটা অযৌক্তিক নয়। তাই দুই ব্যাখ্যা ঠিক পরস্পরের প্রতিদ্বন্দ্বী নয়। একটিতে শোনা যায় নির্দিষ্ট এক শহরের নাম, মক্কা; অন্যটিতে যেকোনো জায়গার প্রধান শহর নিয়ে একটি নিয়ম। আয়াত দুটিকেই ধারণ করে, আর মুফাসসিররাও তাতে বাধা দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Send to the Centre",
          "bn": "কেন কেন্দ্রে পাঠানো"
        },
        "p": [
          {
            "en": "Both al-Qurtubi and al-Baghawi give the same reason the great town is singled out. Messengers, they write, are sent to the notables, and the notables dwell in the cities, which are the mother of what lies around them. A message delivered at the centre does not stay there. As-Sa'di draws this out: a messenger raised in the mother city has his word reach its far and its near alike, whereas raising messengers in distant towns and remote edges invites obscurity and neglect. The great cities are where a call becomes visible and spreads.",
            "bn": "বড় জনপদকে কেন আলাদা করে বেছে নেওয়া হলো, কুরতুবী আর বাগাভী দুজনেই এর একই কারণ বলেন। তাঁরা লেখেন, রাসূলদের পাঠানো হয় সমাজের গণ্যমান্যদের কাছে, আর গণ্যমান্যরা থাকেন শহরে। শহরই চারপাশের সবকিছুর মা। কেন্দ্রে পৌঁছানো বার্তা সেখানে আটকে থাকে না। সা'দী কথাটা খুলে বলেন: মূল শহরে পাঠানো রাসূলের কথা দূর-নিকট সবখানে পৌঁছে যায়। অথচ দূরের জনপদে বা প্রত্যন্ত কোণে রাসূল পাঠালে তা আড়ালে পড়ে থাকে, অবহেলার শিকার হয়। বড় শহরেই কোনো আহ্বান চোখে পড়ে, আর সেখান থেকেই ছড়িয়ে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an turns the same observation toward how communities actually work. Smaller towns lean on the cities for their needs, economic and educational, so that what becomes known in a city becomes known in the towns around it. When a prophet calls in a great city, the message reaches everyone beyond it in no time, and if they then reject it, the consequence reaches all of them too. The centre is chosen not for grandeur but because it is how a warning travels to a whole land.",
            "bn": "মাআরিফুল কুরআন একই পর্যবেক্ষণকে মিলিয়ে দেখে সমাজ বাস্তবে কীভাবে চলে তার সঙ্গে। ছোট জনপদগুলো অর্থনীতি আর শিক্ষার প্রয়োজনে শহরের উপর নির্ভর করে। ফলে শহরে যা জানাজানি হয়, চারপাশের জনপদেও তা জানাজানি হয়ে যায়। কোনো নবী বড় শহরে দাওয়াত দিলে বার্তা অল্প সময়েই বাইরের সবার কাছে পৌঁছে যায়। এরপর তারা যদি তা প্রত্যাখ্যান করে, পরিণতিও সবার উপর এসে পড়ে। কেন্দ্রকে বেছে নেওয়া হয় তার জৌলুসের জন্য নয়, বরং এ পথেই সতর্কবাণী গোটা দেশে পৌঁছায় বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only While They Wronged",
          "bn": "কেবল জুলুমের কারণেই"
        },
        "p": [
          {
            "en": "The second clause closes the other gate: He would not destroy the towns except while their people were wrongdoers. At-Tabari reads it as a flat exclusion. Allah would not destroy a town while it was a believer in Him; He destroys it only for its wronging of itself by its disbelief in Him. He cites Ibn Abbas to the same effect: Allah has never destroyed a town for its faith, but He destroys towns for wrongdoing when their people wrong; had a town believed, it would not have been destroyed along with those who were.",
            "bn": "দ্বিতীয় অংশ বন্ধ করে দেয় অন্য দরজাটি: তিনি কোনো জনপদ ধ্বংস করেন না, যদি না তার বাসিন্দারা জালিম হয়। তাবারীর কাছে এ এক সোজাসাপ্টা নাকচ। আল্লাহ কোনো জনপদকে ধ্বংস করেন না, যতক্ষণ সে তাঁর উপর ঈমান রাখে। তিনি ধ্বংস করেন কেবল তখন, যখন সে তাঁর সঙ্গে কুফরি করে নিজের উপর জুলুম করে। একই কথা তিনি ইবন আব্বাস (রাঃ) থেকেও উদ্ধৃত করেন: আল্লাহ কখনো কোনো জনপদকে তার ঈমানের কারণে ধ্বংস করেননি। তিনি জনপদ ধ্বংস করেন জুলুমের কারণে, যখন তার লোকেরা জুলুম করে। কোনো জনপদ ঈমান আনলে, যারা ধ্বংস হয়েছে তাদের সঙ্গে সেও ধ্বংস হতো না।"
          },
          {
            "en": "As-Sa'di, al-Baghawi and the Muyassar read the wrongdoing as disbelief and disobedience that make a people deserving of punishment. As-Sa'di then draws the two clauses into a single sentence: the upshot is that Allah does not punish anyone except by his wrongdoing and after the proof is established against him. Both conditions, side by side. Guilt without a warning does not bring ruin, and a warning without guilt does not bring it either. The town must have heard, and must still be wronging, before the sentence is carried out.",
            "bn": "সা'দী, বাগাভী আর মুয়াসসার এখানে জুলুম বলতে বোঝেন সেই কুফর আর নাফরমানি, যা কোনো জাতিকে শাস্তির যোগ্য করে তোলে। এরপর সা'দী দুই অংশকে এক বাক্যে বেঁধে দেন: সারকথা, আল্লাহ কাউকে শাস্তি দেন না, যতক্ষণ না সে জুলুম করে আর তার বিরুদ্ধে প্রমাণ দাঁড়িয়ে যায়। দুই শর্ত পাশাপাশি। সতর্কবাণী ছাড়া দোষ থাকলেও ধ্বংস আসে না, আবার দোষ ছাড়া সতর্কবাণী থাকলেও আসে না। রায় কার্যকর হওয়ার আগে জনপদকে সতর্কবাণী শুনতে হবে, আর তারপরও জুলুমে লেগে থাকতে হবে।"
          },
          {
            "en": "Al-Qurtubi sees in this a declaration about Allah Himself. He destroys them only once they have earned it by clinging to disbelief after being warned, he writes, and in this is a showing of His justice and His sanctity above all wrongdoing. He quotes another verse to seal it: your Lord would never destroy the towns wrongfully while their people were doing right (11:117). To destroy a people who were setting things right would itself be wrong, and the verse's very wording rules it out. His dealing with them is justice through and through.",
            "bn": "কুরতুবী এখানে দেখেন আল্লাহর নিজের সম্পর্কে এক ঘোষণা। তিনি লেখেন, সতর্ক করার পরও কুফর আঁকড়ে থেকে তারা যখন শাস্তির যোগ্য হয়ে ওঠে, কেবল তখনই আল্লাহ তাদের ধ্বংস করেন। এতে ফুটে ওঠে তাঁর ইনসাফ, আর সব জুলুম থেকে তাঁর পবিত্রতা। কথাটা পাকা করতে তিনি আরেকটি আয়াত আনেন: তোমার রব এমন নন যে জনপদগুলোকে অন্যায়ভাবে ধ্বংস করবেন, অথচ তার বাসিন্দারা সংশোধনে লেগে আছে (১১:১১৭)। যারা নিজেদের শুধরে নিচ্ছিল, তাদের ধ্বংস করা নিজেই জুলুম হতো, আর আয়াতের শব্দই সে সম্ভাবনা নাকচ করে দেয়। তাদের সঙ্গে তাঁর আচরণ আগাগোড়া ইনসাফ।"
          }
        ]
      },
      {
        "h": {
          "en": "From One City Outward",
          "bn": "এক শহর থেকে চারদিকে"
        },
        "p": [
          {
            "en": "Ibn Kathir finds in the mother town a sign about the final messenger. The verse, he says, points to the unlettered Prophet, Muhammad, raised from the Mother of Cities as a messenger to every town, Arab and non-Arab alike. He reads this against other verses: so that you may warn the Mother of Towns and all around it (42:7); Say, O mankind, I am the Messenger of Allah to you all (7:158); that I may warn you by it, and whomever it reaches (6:19). Sent to the centre, he is by that very fact sent to the whole.",
            "bn": "ইবন কাসীর এই কেন্দ্রভূমির কথায় শেষ রাসূলের দিকে একটি ইঙ্গিত খুঁজে পান। তিনি বলেন, আয়াতটি ইশারা করে উম্মি নবী মুহাম্মদ ﷺ-এর দিকে, যাঁকে উম্মুল কুরা থেকে পাঠানো হয়েছে প্রতিটি জনপদের রাসূল করে, আরব-অনারব সবার জন্য। এর পাশে তিনি অন্য আয়াতগুলো রাখেন: যাতে তুমি উম্মুল কুরা ও তার চারপাশের সবাইকে সতর্ক করো (৪২:৭); বলো, হে মানুষ, আমি তোমাদের সবার কাছে আল্লাহর রাসূল (৭:১৫৮); যাতে আমি এ দিয়ে তোমাদের সতর্ক করি, আর যার কাছে এটা পৌঁছায় তাকেও (৬:১৯)। কেন্দ্রে পাঠানো হয়েছে বলেই তাঁকে আসলে পাঠানো হয়েছে সবার কাছে।"
          },
          {
            "en": "This reach is stated plainly in a sound hadith. Al-Bukhari records from Jabir ibn Abdullah that the Prophet, peace be upon him, said: I have been given five things which were not given to anyone before me, and he listed them, closing, Every Prophet used to be sent to his nation only, but I have been sent to all mankind. The narration is in the collection of al-Bukhari, who placed it among the sound reports; the grading is not ours to raise or lower. It carries the verse's logic into the Prophet's own words.",
            "bn": "এই ব্যাপ্তির কথা একটি সহীহ হাদিসে সোজাসুজি এসেছে। বুখারী জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আমাকে পাঁচটি জিনিস দেওয়া হয়েছে, যা আমার আগে কাউকে দেওয়া হয়নি। এরপর তিনি সেগুলো একে একে বলেন, আর শেষে বলেন: প্রত্যেক নবীকে পাঠানো হতো কেবল তাঁর নিজের জাতির কাছে, আর আমাকে পাঠানো হয়েছে সমগ্র মানবজাতির কাছে। বর্ণনাটি বুখারীর সংকলনে আছে, তিনি একে সহীহ বর্ণনার মধ্যে রেখেছেন; এর মান বাড়ানো বা কমানো আমাদের কাজ নয়। আয়াতের যুক্তিই এখানে উঠে এসেছে নবী ﷺ-এর নিজের মুখে।"
          },
          {
            "en": "Ibn Kathir draws the consequence out to the end. The sending of the unlettered Prophet reached all the towns, he writes, because he was sent to their mother and origin. With that, prophethood was sealed: no prophet and no messenger after him, yet his way remains as long as night and day remain. The warning the verse makes a condition of ruin has already gone out to every town through this one messenger from this one city.",
            "bn": "ইবন কাসীর এর পরিণতি শেষ পর্যন্ত টেনে নেন। তিনি লেখেন, উম্মি নবীর রিসালাত সব জনপদে পৌঁছেছে, কারণ তাঁকে পাঠানো হয়েছিল সেগুলোর মা ও মূলের কাছে। আর এর মধ্য দিয়েই নবুয়তের ধারা শেষ হলো: তাঁর পরে আর কোনো নবী নেই, কোনো রাসূল নেই। তবু যতদিন রাত-দিন থাকবে, ততদিন তাঁর পথ থাকবে। যে সতর্কবাণী না এলে আয়াত অনুযায়ী ধ্বংস আসে না, তা এই এক শহরের এই একজন রাসূলের মাধ্যমে প্রতিটি জনপদে ইতিমধ্যেই পৌঁছে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What It Does Not Permit",
          "bn": "আয়াত যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah alone did to nations of the past: He, as Lord and Judge, destroyed certain towns after sending them a messenger and after their people persisted in wrongdoing. Every mufassir here reads it as a statement about His justice, not as a rule for anyone else to apply. The act belongs to Allah. It is His to warn, His to weigh guilt, and His to bring down a sentence, and the verse grants no share in that act to any human being or group.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলে অতীতের জাতিগুলোর সঙ্গে কেবল আল্লাহ যা করেছেন, সেই কথা। রব ও বিচারক হিসেবে তিনি কিছু জনপদ ধ্বংস করেছেন, তাদের কাছে রাসূল পাঠানোর পর, আর তাদের লোকেরা জুলুমে অটল থাকার পর। এখানকার প্রত্যেক মুফাসসির একে পড়েন তাঁর ইনসাফের ঘোষণা হিসেবে, অন্য কারও প্রয়োগ করার মতো নিয়ম হিসেবে নয়। কাজটি আল্লাহর। সতর্ক করা তাঁর, দোষ মাপা তাঁর, শাস্তির রায় দেওয়াও তাঁর। এই কাজে আয়াত কোনো মানুষ বা দলকে কোনো ভাগ দেয় না।"
          },
          {
            "en": "So the verse licenses nothing against any living person or community. It is no warrant to harm, drive out, or destroy anyone, and nobody may step into the place of the Judge and treat a neighbour, a town, or a people as marked for ruin. Whoever turns a verse about Allah's justice into a cover for his own violence has inverted it completely. The response the commentators model is to stand in awe of how justly Allah acts and to examine oneself, never to raise a hand.",
            "bn": "তাই আয়াতটি কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। এটি কাউকে ক্ষতি করা, তাড়িয়ে দেওয়া বা ধ্বংস করার কোনো সনদ নয়। কেউ নিজেকে বিচারকের আসনে বসিয়ে কোনো প্রতিবেশী, জনপদ বা জাতিকে ধ্বংসের জন্য চিহ্নিত হিসেবে গণ্য করতে পারে না। যে আল্লাহর ইনসাফ নিয়ে একটি আয়াতকে নিজের সহিংসতার আড়াল বানায়, সে একে পুরোপুরি উল্টে ফেলেছে। তাফসীরকারেরা যে সাড়াটি দেখিয়ে দেন তা হলো: আল্লাহ কত ইনসাফের সঙ্গে কাজ করেন তাতে বিস্মিত হওয়া আর নিজেকে যাচাই করা, কখনো হাত তোলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Under the Two",
          "bn": "দুই শর্তের নিচে জীবন"
        },
        "p": [
          {
            "en": "Read through wisdom and mercy, as as-Sa'di reads it, the verse turns toward the reader. The warning in my own life came first, as the verse says it always does; the message has reached me whole, carried from one city to all. What the verse makes a condition of ruin is not an accident I might slip past on a technicality but a gift already given. Its frightening half is held back behind a patience I live inside every day I am still here.",
            "bn": "সা'দীর মতো হিকমত আর রহমতের আলোয় পড়লে আয়াতটি পাঠকের দিকে ফিরে তাকায়। আমার নিজের জীবনেও সতর্কবাণী আগে এসেছে, আয়াত যেমন বলে সবসময় আসে। এক শহর থেকে সবার কাছে বয়ে আনা বার্তাটা আমার কাছে পুরোটাই পৌঁছেছে। আয়াত যে সতর্কবাণীকে ধ্বংসের শর্ত বানায়, তা এমন কোনো ফাঁক নয় যার সুযোগে আমি পার পেয়ে যাব। তা এক দান, যা আমাকে আগেই দেওয়া হয়েছে। আয়াতের ভয়ের দিকটা থেমে আছে এক ধৈর্যের আড়ালে, আর যতদিন আমি বেঁচে আছি, প্রতিটি দিন সেই ধৈর্যের ছায়াতেই কাটাই।"
          },
          {
            "en": "That leaves the second condition as the live question. The measure is not that I once erred but that I settle into wrong after the warning has come and stay there. So the verse sends me to look, not at ruined cities far away, but at what I am still holding on to now, after I have heard. The mercy in the order, warning before judgement, is also a summons. The time between the hearing and the reckoning is exactly where a person turns, and it is open while I read.",
            "bn": "তাহলে আসল প্রশ্ন হয়ে দাঁড়ায় দ্বিতীয় শর্তটি। মাপকাঠি এটা নয় যে আমি কখনো ভুল করেছি। মাপকাঠি হলো, সতর্কবাণী আসার পরও আমি জুলুমে থিতু হয়ে সেখানেই পড়ে থাকি কি না। তাই আয়াত আমাকে তাকাতে বলে দূরের ধ্বংস হওয়া শহরের দিকে নয়, বরং শোনার পরও এখনো আমি কী আঁকড়ে ধরে আছি তার দিকে। বিচারের আগে সতর্ক করা, এই ক্রমের ভেতরে যে রহমত, তা একটা ডাকও। শোনা আর হিসাবের মাঝের সময়টুকুতেই মানুষ ফিরে আসে, আর আমি যখন পড়ছি, সেই সময় এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "28:61": {
    "sections": [
      {
        "h": {
          "en": "Set Side by Side",
          "bn": "পাশাপাশি দুটি জীবন"
        },
        "p": [
          {
            "en": "The preceding verse, 28:60, has just told its listeners that whatever they have been given is the enjoyment and adornment of worldly life, and that what is with Allah is better and more lasting. Then 28:61 turns from things to people. It opens with a-fa-man, is he who, a question that expects the answer no. Al-Muyassar finishes it in his own words: la yastawi al-fariqan, the two parties are not equal. As-Sa'di recasts it as hal yastawi, are they alike?",
            "bn": "ঠিক আগের আয়াত, ২৮:৬০, শ্রোতাদের জানিয়ে দিয়েছে: তোমাদের যা কিছু দেওয়া হয়েছে, সবই দুনিয়ার জীবনের ভোগ আর তার সাজসজ্জা, আর আল্লাহর কাছে যা আছে তা উত্তম ও বেশি স্থায়ী। এরপর ২৮:৬১ জিনিসপত্র ছেড়ে মানুষের দিকে ফেরে। শুরু হয় আফামান দিয়ে: সে কি ঐ ব্যক্তির মতো? প্রশ্নটার উত্তর আগে থেকেই 'না'। মুয়াসসার নিজের ভাষায় উত্তরটা জুড়ে দেন: লা ইয়াসতাউইল ফারীকান, দুই দল সমান নয়। সা'দী প্রশ্নটাকে নতুন করে সাজান: হাল ইয়াসতাউই, এরা কি এক?"
          },
          {
            "en": "Two portraits follow, each in a few words. In the first, We promised him a good promise, and he will meet it. In the second, We gave him the enjoyment of the life of this world, then on the Day of Resurrection he is among al-muhdarin, those brought. Allah is the speaker in both halves: We promised, and We gave enjoyment. What it marks is how his story ends, with the word thumma, then.",
            "bn": "এরপর দুটি ছবি, প্রতিটি অল্প কয়েকটি শব্দে আঁকা। প্রথম ছবিতে: আমি তাকে উত্তম ওয়াদা দিয়েছি, আর সে তা পাবে। দ্বিতীয় ছবিতে: আমি তাকে দুনিয়ার জীবনের ভোগ-সম্ভার দিয়েছি, তারপর কিয়ামতের দিন সে আল-মুহদারীনের একজন, যাদের হাজির করা হবে। দুই অংশেই বক্তা আল্লাহ: আমি ওয়াদা দিয়েছি, আমিই ভোগ দিয়েছি। আয়াত চিহ্নিত করে তার গল্পের শেষটা, ছুম্মা শব্দ দিয়ে: তারপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Met Without Fail",
          "bn": "যে ওয়াদা পূরণ হবেই"
        },
        "p": [
          {
            "en": "Wa'dan hasanan, a good promise: al-Qurtubi and al-Baghawi both say it means Paradise, al-Qurtubi adding the reward it holds, and as-Sa'di calls it the fine reward that is Paradise with its immense bliss. At-Tabari spells out how a person comes to hold such a promise. Allah promised Paradise to those of His creation who obey Him; this man believed what was promised, affirmed it and obeyed, and by that obedience became deserving that Allah fulfil for him what He had promised.",
            "bn": "ওয়া'দান হাসানান, উত্তম ওয়াদা। কুরতুবী আর বাগাভী দুজনেই বলেন, এর অর্থ জান্নাত। কুরতুবী সঙ্গে যোগ করেন, জান্নাতে যে সওয়াব আছে সেটাও। সা'দী একে বলেন সেই সুন্দর প্রতিদান, যা হলো জান্নাত আর তার বিশাল নিয়ামত। এমন ওয়াদা একজন মানুষ কীভাবে পায়, তাবারী তা খুলে বলেন। আল্লাহ তাঁর সৃষ্টির মধ্যে যারা তাঁর আনুগত্য করে, তাদের জান্নাতের ওয়াদা দিয়েছেন। এই লোক ওয়াদাটা বিশ্বাস করেছে, সত্য বলে মেনেছে, আনুগত্য করেছে। সেই আনুগত্যের কারণেই সে এর হকদার হয়েছে যে আল্লাহ তাকে দেওয়া ওয়াদা পূরণ করবেন।"
          },
          {
            "en": "At-Tabari then gives Qatadah's reading: he is the believer who heard the Book of Allah, affirmed it, and believed what Allah promised in it. Ibn Kathir describes him the same way, as a believer who trusts what Allah has promised for his righteous deeds, a reward he is heading toward la mahala, without fail. The promise belongs to someone who heard, believed and acted, and the commentators count the acting as part of who he is.",
            "bn": "তাবারী এরপর কাতাদার ব্যাখ্যা আনেন: সে হলো সেই মুমিন, যে আল্লাহর কিতাব শুনেছে, তাকে সত্য বলে মেনেছে, আর কিতাবে আল্লাহ যে ওয়াদা দিয়েছেন তাতে ঈমান এনেছে। ইবন কাসীরও তাকে একইভাবে চেনান। সে এমন মুমিন, যে নেক আমলের বদলে আল্লাহর ওয়াদা করা প্রতিদানে ভরসা রাখে, আর সেই প্রতিদানের দিকেই সে এগোচ্ছে, লা মাহালা, অবধারিতভাবে। ওয়াদাটা তার, যে শুনেছে, ঈমান এনেছে, আমল করেছে। আর তাফসীরকারেরা তাকে চেনানোর সময় আমলটাকেও তার পরিচয়ের অংশ ধরেন।"
          },
          {
            "en": "Fa-huwa laqihi, and he will meet it. Al-Baghawi glosses the phrase with three words: musibuhu, mudrikuhu, sa'irun ilayh, he will obtain it, he will reach it, and he is on his way to it. As-Sa'di grounds the certainty in the Promiser Himself. The believer will meet it with no doubt or hesitation, because it is a promise from the Generous, true to His word, who does not break His appointment, made to a servant who did what pleases Him and kept away from what angers Him.",
            "bn": "ফাহুয়া লাকীহি, আর সে তা পাবে। বাগাভী কথাটার ব্যাখ্যা দেন তিনটি শব্দে: মুসীবুহু, মুদরিকুহু, সাইরুন ইলাইহি। অর্থাৎ সে তা লাভ করবে, তার নাগাল পাবে, আর সেদিকেই সে চলেছে। সা'দী নিশ্চয়তার ভিত্তি খোঁজেন ওয়াদাকারীর মধ্যে। মুমিন কোনো সন্দেহ বা দ্বিধা ছাড়াই তা পাবে। কারণ ওয়াদাটা এসেছে এমন এক দয়ালু সত্তার কাছ থেকে, যিনি কথা রাখেন, প্রতিশ্রুত সময়ের খেলাফ করেন না। আর ওয়াদাটা দেওয়া হয়েছে এমন বান্দাকে, যে তাঁর সন্তুষ্টির কাজ করেছে আর তাঁর অসন্তুষ্টি থেকে দূরে থেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoyment Lent for Days",
          "bn": "কয়েক দিনের ভোগ"
        },
        "p": [
          {
            "en": "Then the second man: matta'nahu mata'a al-hayat ad-dunya, We gave him the enjoyment of worldly life. Ibn Kathir identifies him as a disbeliever who denies the meeting with Allah, His promise and His threat, and who is given enjoyment in this life for ayyaman qala'il, a few days. Al-Baghawi adds three words of his own after the phrase: wa yazulu 'an qarib, and it passes away before long. Both make the shortness of the enjoyment the point, not its size.",
            "bn": "এবার দ্বিতীয় লোকটি: মাত্তা'নাহু মাতা'আল হায়াতিদ দুনইয়া, আমি তাকে দুনিয়ার জীবনের ভোগ দিয়েছি। ইবন কাসীর তাকে চেনান কাফির হিসেবে। সে আল্লাহর সঙ্গে সাক্ষাৎকে মিথ্যা বলে, তাঁর ওয়াদা আর তাঁর হুঁশিয়ারি দুটোকেই অস্বীকার করে। দুনিয়ায় তাকে ভোগ করতে দেওয়া হয় আইয়ামান কালাইল, অল্প কয়েকটা দিন। বাগাভী কথাটার পরে নিজের তিনটি শব্দ জুড়ে দেন: ওয়া ইয়াযূলু আন কারীব, আর তা অচিরেই মিলিয়ে যায়। দুজনের কাছেই আসল কথা ভোগের স্বল্পতা, তার পরিমাণ নয়।"
          },
          {
            "en": "At-Tabari names what the man did with what he was given. He enjoyed it, forgot to act on what Allah promised the people of obedience, gave up seeking it, and athara ladhdhatan 'ajilatan 'ala ajila, preferred the pleasure at hand to the pleasure deferred. Al-Muyassar keeps that last phrase word for word. Neither of them charges him here with enjoying what was forbidden. The fault they name is forgetting and preferring: a lasting thing was on offer, and he chose what was already in his hand.",
            "bn": "হাতে যা পেয়েছিল তা দিয়ে লোকটা কী করল, তাবারী তা বলে দেন। সে ভোগ করেছে। আনুগত্যকারীদের জন্য আল্লাহ যে ওয়াদা দিয়েছেন, সে অনুযায়ী আমল করতে ভুলে গেছে, তার খোঁজও ছেড়ে দিয়েছে। আর আছারা লাযযাতান আজিলাতান আলা আজিলা: পরের আনন্দের চেয়ে এখনকার আনন্দকে বেছে নিয়েছে। মুয়াসসার শেষ কথাটা হুবহু রেখে দেন। এখানে দুজনের কেউই তাকে হারাম ভোগের দায়ে অভিযুক্ত করেন না। তাঁরা যে দোষের নাম নেন তা হলো ভুলে যাওয়া আর বেছে নেওয়া। স্থায়ী জিনিস সামনে ছিল, অথচ সে হাতের জিনিসটাকেই বেছে নিল।"
          },
          {
            "en": "As-Sa'di draws the sharpest picture. In this world the man takes and gives, eats and drinks, and enjoys himself as cattle do. His world has kept him busy from his Hereafter; he never raised his head toward Allah's guidance and never yielded to the messengers. He stays that way, and from his world he gathers no provision but loss and ruin. Provision is a traveller's supply, and the point is bitter: he had everything a journey needs, and packed loss.",
            "bn": "সবচেয়ে কড়া ছবিটা আঁকেন সা'দী। দুনিয়ায় লোকটা নেয় আর দেয়, খায় আর পান করে, আর চতুষ্পদ জন্তুর মতো ভোগ করে। দুনিয়া তাকে আখিরাত থেকে ব্যস্ত করে রেখেছে। আল্লাহর হিদায়াতের দিকে সে কখনো মাথা তোলেনি, রাসূলদের কথাও মানেনি। এভাবেই সে চলতে থাকে, আর দুনিয়া থেকে ক্ষতি আর ধ্বংস ছাড়া কোনো পাথেয় সংগ্রহ করে না। পাথেয় মানে মুসাফিরের সঙ্গে নেওয়া রসদ। সা'দীর কথার ভেতরের তিক্ততা এখানেই: সফরের জন্য যা দরকার সবই তার হাতে ছিল, অথচ সে গাঁটরিতে বাঁধল শুধু ক্ষতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought, and Brought to What",
          "bn": "হাজির করা, কিসের সামনে"
        },
        "p": [
          {
            "en": "Al-muhdarin is a passive participle: those who are made present, those who are brought. The word itself leaves unsaid where they are brought, and the commentators fill the gap. Ibn Kathir reports Mujahid and Qatadah: min al-mu'adhdhabin, among those punished. At-Tabari's own gloss is those made to witness Allah's punishment and His painful penalty, and says the interpreters said much the same. He gives Qatadah again, in Allah's punishment, and Mujahid: the people of the Fire, they were brought to it.",
            "bn": "আল-মুহদারীন কর্মবাচ্য শব্দ: যাদের হাজির করানো হয়, যাদের টেনে আনা হয়। কোথায় আনা হবে, শব্দটা নিজে তা বলে না। ফাঁকটা পূরণ করেন তাফসীরকারেরা। ইবন কাসীর মুজাহিদ ও কাতাদার কথা আনেন: মিনাল মুআযযাবীন, শাস্তিপ্রাপ্তদের একজন। তাবারী নিজে ব্যাখ্যা করেন এভাবে: যাদের আল্লাহর আযাব আর তাঁর কষ্টদায়ক শাস্তি প্রত্যক্ষ করানো হবে। তিনি বলেন, তাফসীরবিদেরাও প্রায় এ কথাই বলেছেন। এরপর তিনি আবার কাতাদার কথা আনেন, আল্লাহর আযাবের মধ্যে। আর মুজাহিদের কথা: তারা জাহান্নামের অধিবাসী, তাদের সেখানে হাজির করা হয়েছে।"
          },
          {
            "en": "Two other readings place the weight a step earlier. Al-Muyassar writes that he is among those brought lil-hisab wal-jaza', for the reckoning and the recompense. As-Sa'di writes lil-hisab, for the reckoning, and adds what the man learns there: that he sent ahead nothing good for himself, only what harms him, and has moved to the abode where deeds are repaid. Then as-Sa'di turns to the reader: what do you suppose he comes to, and how do you reckon he will be dealt with?",
            "bn": "আরও দুটি ব্যাখ্যা জোর দেয় এক ধাপ আগের মুহূর্তে। মুয়াসসার লেখেন, তাকে হাজির করা হবে লিল হিসাবি ওয়াল জাযা, হিসাব আর প্রতিফলের জন্য। সা'দী লেখেন লিল হিসাব, হিসাবের জন্য। সঙ্গে যোগ করেন সেখানে লোকটা কী জানতে পারে: নিজের জন্য সে ভালো কিছুই আগে পাঠায়নি, পাঠিয়েছে শুধু যা তার ক্ষতি করে। আর সে চলে এসেছে সেই ঘরে, যেখানে আমলের প্রতিদান দেওয়া হয়। তারপর সা'দী পাঠকের দিকে ফেরেন: তোমাদের কী ধারণা, সে কোথায় গিয়ে ঠেকবে? তার সঙ্গে কী আচরণ করা হবে বলে তোমরা মনে করো?"
          },
          {
            "en": "Ibn Kathir sets the word beside two places where it recurs. In 37:57 a believer in Paradise looks down at his companion in the depths and says: had it not been for the favour of my Lord, I would have been among the muhdarin. In 37:158 the jinn know that they will be brought. The believer of 37:57 does not credit himself with being spared; he credits his Lord's favour. That is a fitting guard for anyone who reads 28:61 and places himself in its first half.",
            "bn": "ইবন কাসীর শব্দটাকে পাশাপাশি রাখেন আরও দুই জায়গার সঙ্গে, যেখানে এটা ফিরে এসেছে। ৩৭:৫৭ আয়াতে জান্নাতের এক মুমিন নিচে তার সঙ্গীর দিকে তাকিয়ে বলে: আমার রবের অনুগ্রহ না থাকলে আমিও হাজিরকৃতদের দলে থাকতাম। আর ৩৭:১৫৮ আয়াতে জিনেরা জানে, তাদেরও হাজির করা হবে। ৩৭:৫৭ আয়াতের মুমিন বেঁচে যাওয়ার কৃতিত্ব নিজেকে দেয় না, দেয় তার রবের অনুগ্রহকে। যে ২৮:৬১ পড়ে নিজেকে প্রথম অংশে বসিয়ে দেয়, তার জন্য এটা দরকারি এক সাবধানবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Reports Carry",
          "bn": "বর্ণনায় যাদের নাম আসে"
        },
        "p": [
          {
            "en": "At-Tabari writes that the people of interpretation differed over whom the verse came down about. Some said the Prophet ﷺ and Abu Jahl ibn Hisham, and he gives this from Mujahid through Shu'bah and Aban ibn Taghlib; Ibn Jurayj, glossing only the first half, says: the Prophet ﷺ. Others said Hamzah and 'Ali ibn Abi Talib, with Abu Jahl, again from Mujahid through Shu'bah and Aban by another of Shu'bah's students. A third route, again through Shu'bah, names Hamzah and Abu Jahl alone.",
            "bn": "তাবারী লেখেন, আয়াতটি কাদের ব্যাপারে নাযিল হয়েছে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। কেউ বলেছেন নবী ﷺ আর আবু জাহল ইবন হিশামের ব্যাপারে। এটি তিনি এনেছেন মুজাহিদ থেকে, শু'বা ও আবান ইবন তাগলিবের সূত্রে। ইবন জুরাইজ শুধু প্রথম অংশের ব্যাখ্যায় বলেন: নবী ﷺ। অন্যরা বলেছেন হামযা (রাঃ) ও আলী ইবন আবি তালিব (রাঃ), আর আবু জাহলের ব্যাপারে। এটিও মুজাহিদ থেকে, শু'বা ও আবানের সূত্রে, তবে শু'বার অন্য এক শিষ্যের মাধ্যমে। তৃতীয় আরেক সূত্রে, সেটিও শু'বার মাধ্যমে, শুধু হামযা (রাঃ) আর আবু জাহলের নাম আসে।"
          },
          {
            "en": "Al-Qurtubi widens the list. He relays from Ibn 'Abbas that it came down about Hamzah ibn 'Abd al-Muttalib and Abu Jahl ibn Hisham; from Mujahid, the Prophet ﷺ and Abu Jahl; from Muhammad ibn Ka'b, Hamzah and 'Ali, and Abu Jahl and 'Umarah ibn al-Walid. It was also said, he adds, 'Ammar and al-Walid ibn al-Mughirah, which he attributes to as-Suddi. Al-Baghawi gives the same names, but his Muhammad ibn Ka'b has only Hamzah, 'Ali and Abu Jahl, with no 'Umarah.",
            "bn": "কুরতুবী তালিকাটা আরও বড় করেন। তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছে হামযা ইবন আবদিল মুত্তালিব (রাঃ) আর আবু জাহল ইবন হিশামের ব্যাপারে। মুজাহিদ থেকে: নবী ﷺ আর আবু জাহল। মুহাম্মাদ ইবন কা'ব থেকে: হামযা (রাঃ) ও আলী (রাঃ), আর আবু জাহল ও উমারা ইবনুল ওয়ালীদ। তিনি আরও জানান, কেউ কেউ বলেছেন আম্মার (রাঃ) আর ওয়ালীদ ইবনুল মুগীরার কথা, আর এ মতটি তিনি সুদ্দীর বলে উল্লেখ করেন। বাগাভীও একই নামগুলো দেন। তবে তাঁর বর্ণনায় মুহাম্মাদ ইবন কা'ব শুধু হামযা (রাঃ), আলী (রাঃ) আর আবু জাহলের নাম বলেন, উমারার নাম সেখানে নেই।"
          },
          {
            "en": "Read these reports for what they are. None of them is a hadith from the Prophet ﷺ. They are the statements of a Companion, as al-Qurtubi relays Ibn 'Abbas, and of Successors and those after them, and the commentators do not settle on one pairing. No tafsir fetched for this verse attaches a sound hadith to it. The names are given here as each text gives them, and Ibn Kathir sums up the first two plainly: both views are narrated from Mujahid.",
            "bn": "বর্ণনাগুলো যা, সেভাবেই পড়া দরকার। এর কোনোটিই নবী ﷺ-এর হাদীস নয়। এগুলো একজন সাহাবীর কথা, যেমন কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, আর তাবিঈ ও তাঁদের পরবর্তীদের কথা। কোন জুটিটা ঠিক, তাফসীরকারেরা তা চূড়ান্ত করেন না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। তাই নামগুলো এখানে সেভাবেই দেওয়া হলো, যেভাবে প্রতিটি গ্রন্থ দিয়েছে। প্রথম দুটি মত সম্পর্কে ইবন কাসীর সোজা কথায় বলেন: দুটিই মুজাহিদ থেকে বর্ণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "An Occasion, Not a Fence",
          "bn": "উপলক্ষ, বেড়া নয়"
        },
        "p": [
          {
            "en": "The commentators themselves point past the names. Ibn Kathir writes: wa-z-zahir annaha 'amma, the apparent sense is that it is general. Al-Qurtubi quotes al-Qushayri: the sound view is that it came down about the believer and the disbeliever at large. Al-Baghawi opens his list with Qatadah, who says the verse means the believer and the disbeliever. At-Tabari frames his own gloss in the same open terms before he ever reaches the reports: whoever of Our creation We promised Paradise for obeying Us.",
            "bn": "নামগুলো পেরিয়ে আরও দূরে ইঙ্গিত করেন তাফসীরকারেরা নিজেরাই। ইবন কাসীর লেখেন: ওয়ায যাহিরু আন্নাহা আম্মা, বাহ্যিক অর্থ হলো আয়াতটি সবার জন্য। কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন: সঠিক মত হলো, এটি সাধারণভাবে মুমিন ও কাফিরের ব্যাপারে নাযিল হয়েছে। বাগাভী তাঁর তালিকা শুরুই করেন কাতাদাকে দিয়ে, যিনি বলেন আয়াতের উদ্দেশ্য মুমিন আর কাফির। তাবারীও বর্ণনাগুলোতে পৌঁছানোর আগে নিজের ব্যাখ্যা দেন একই খোলা ভাষায়: আমার সৃষ্টির মধ্যে যাকেই আমি আনুগত্যের বদলে জান্নাতের ওয়াদা দিয়েছি।"
          },
          {
            "en": "Ath-Tha'labi, also through al-Qurtubi, gives the widest reading. In sum, he says, it came down about every disbeliever given enjoyment in this world through good health and wealth, who has the Fire in the next, and about every believer who bore the trials of this world patiently, trusting in Allah's promise, who has Paradise. His believer is not drawn with wealth. He is drawn with trial and patience, so the contrast in his reading runs between ease now and ease later.",
            "bn": "সবচেয়ে বিস্তৃত ব্যাখ্যা দেন সা'লাবী, সেটিও কুরতুবীর মাধ্যমে। তাঁর কথা, মোটকথা আয়াতটি নাযিল হয়েছে এমন প্রত্যেক কাফিরের ব্যাপারে, যাকে দুনিয়ায় সুস্থতা আর সম্পদ দিয়ে ভোগ করতে দেওয়া হয়েছে, আর আখিরাতে যার জন্য জাহান্নাম। আর এমন প্রত্যেক মুমিনের ব্যাপারে, যে আল্লাহর ওয়াদায় ভরসা রেখে দুনিয়ার বিপদে সবর করেছে, আর যার জন্য জান্নাত। তাঁর বর্ণনায় মুমিনের ছবিতে সম্পদ নেই। আছে বিপদ আর সবর। ফলে তাঁর পাঠে তুলনাটা দাঁড়ায় এখনকার আরাম আর পরের আরামের মধ্যে।"
          },
          {
            "en": "This must be said plainly. The reports name men of Makkah in the Prophet's ﷺ own lifetime, and the verse describes what it describes: two kinds of life and where each ends. It licenses nothing against any living person or community. No one alive may be pointed out as the man of enjoyment whose end is the Fire, and another person's health or wealth is no sign of it. The verse hands its question only to its reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। বর্ণনাগুলোতে নাম এসেছে নবী ﷺ-এর জীবদ্দশার মক্কার কয়েকজন মানুষের। আর আয়াত তাই বর্ণনা করে, যা সে বর্ণনা করে: দুই রকম জীবন, আর কোনটা কোথায় গিয়ে শেষ হয়। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ বেঁচে থাকা কাউকে আঙুল তুলে বলা যাবে না যে এই সেই ভোগী, যার শেষ ঠিকানা জাহান্নাম। অন্যের সুস্থতা বা সম্পদ তার কোনো আলামতও নয়। আয়াত তার প্রশ্নটা তুলে দেয় শুধু তার পাঠকের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Finger Dipped in the Sea",
          "bn": "সাগরে ডোবানো আঙুল"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English that treats 28:60 and 28:61 together, brings a general narration on what worldly life is worth. It is not attached to this verse. Muslim records it in his Sahih, number 2858, from al-Mustawrid, of Banu Fihr: the Messenger of Allah ﷺ said, By Allah, this world beside the Hereafter is only like what one of you does when he puts this finger of his into the sea; let him see what it comes back with. The narrator Yahya pointed with his forefinger.",
            "bn": "ইবন কাসীর, তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে, যেখানে ২৮:৬০ আর ২৮:৬১ একসঙ্গে আলোচিত, দুনিয়ার জীবনের মূল্য নিয়ে একটি সাধারণ বর্ণনা আনেন। এটি এ আয়াতের সঙ্গে যুক্ত নয়। মুসলিম তাঁর সহীহ গ্রন্থে ২৮৫৮ নম্বরে বনু ফিহরের মুসতাওরিদ (রাঃ) থেকে বর্ণনাটি এনেছেন। রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহর কসম, আখিরাতের তুলনায় দুনিয়া কেবল এতটুকু, যেমন তোমাদের একজন তার এই আঙুলটা সাগরে ডোবাল, তারপর দেখুক আঙুল কী নিয়ে ফেরে। বর্ণনাকারী ইয়াহইয়া তর্জনী দিয়ে ইশারা করে দেখান।"
          },
          {
            "en": "Read beside 28:61, the narration changes the scale of the comparison. The second man's enjoyment may look large to those around him, and the verse does not deny that it was real or that Allah gave it. Set against what the first man will meet, it is the wet on a fingertip. That is why Ibn Kathir and al-Baghawi stress the few days and the quick passing: the size of a share means little when the share is lent.",
            "bn": "২৮:৬১ আয়াতের পাশে রেখে পড়লে বর্ণনাটা তুলনার মাপটাই বদলে দেয়। দ্বিতীয় লোকটির ভোগ আশপাশের মানুষের চোখে বিশাল মনে হতে পারে। সেই ভোগ যে সত্যিই ছিল, আর আল্লাহই যে তা দিয়েছিলেন, আয়াত তা অস্বীকার করে না। কিন্তু প্রথম লোকটি যা পাবে, তার পাশে রাখলে এ ভোগ আঙুলের ডগায় লেগে থাকা এক ফোঁটা পানি। ইবন কাসীর আর বাগাভী অল্প কয়েক দিন আর দ্রুত মিলিয়ে যাওয়ার কথায় জোর দেন এ কারণেই। ভাগটা যখন ধার, তখন তার আকারের দাম সামান্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing Before the Summons",
          "bn": "ডাক আসার আগেই বাছাই"
        },
        "p": [
          {
            "en": "Al-Muyassar and as-Sa'di close on nearly the same sentence: fa-l-yakhtar al-'aqil li-nafsihi ma huwa awla bil-ikhtiyar, so let the one with sense choose for himself what most deserves choosing. Al-Muyassar names it: obedience to Allah and seeking His pleasure. As-Sa'di calls it the worthier of the two to be preferred. The verb of preferring is the one at-Tabari used for the second man, who preferred a pleasure now to one deferred. The verse asks for the same faculty, turned the other way.",
            "bn": "মুয়াসসার আর সা'দী প্রায় একই বাক্যে শেষ করেন: ফালইয়াখতারিল আকিলু লিনাফসিহি মা হুয়া আওলা বিল ইখতিয়ার, বুদ্ধিমান যেন নিজের জন্য সেটাই বেছে নেয়, যা বেছে নেওয়ার সবচেয়ে উপযুক্ত। মুয়াসসার তার নামও বলেন: আল্লাহর আনুগত্য আর তাঁর সন্তুষ্টির খোঁজ। সা'দী একে বলেন দুই পথের মধ্যে অগ্রাধিকার পাওয়ার বেশি হকদারটি। অগ্রাধিকার দেওয়ার এই ক্রিয়াটিই তাবারী ব্যবহার করেছিলেন দ্বিতীয় লোকটির বেলায়, যে পরের আনন্দের চেয়ে এখনকার আনন্দকে আগে রেখেছিল। আয়াত সেই একই ক্ষমতা চায়, শুধু উল্টো দিকে ঘুরিয়ে।"
          },
          {
            "en": "The question comes while there is still time to answer. A few verses on, 28:67 says: as for whoever repented, believed and did righteous deeds, it may be that he will be among the successful. The listener of 28:61 still stands in this life, with both the enjoyment and the promise in front of him. Someone enjoying the world today has not yet become the man who is brought; the Day has not come, and the door of 28:67 is open.",
            "bn": "প্রশ্নটা করা হচ্ছে এমন সময়ে, যখন উত্তর দেওয়ার সুযোগ এখনো আছে। কয়েক আয়াত পরেই ২৮:৬৭ বলছে: তবে যে তওবা করেছে, ঈমান এনেছে আর নেক আমল করেছে, আশা করা যায় সে সফলদের মধ্যে থাকবে। ২৮:৬১ যে শুনছে, সে এখনো এই জীবনেই দাঁড়িয়ে, ভোগ আর ওয়াদা দুটোই তার সামনে। আজ যে দুনিয়া ভোগ করছে, সে এখনো সেই হাজিরকৃত লোক হয়ে যায়নি। সেই দিন এখনো আসেনি, আর ২৮:৬৭ আয়াতের দরজা খোলা।"
          },
          {
            "en": "At-Tabari's portrait of the second man also gives a quiet test for anyone. The fault he names is not having enjoyment but what it did: he forgot to act on the promise and gave up seeking it. So the honest question is not how much I have been given. It is whether what I have been given has made me forget the promise, and whether I am still seeking it.",
            "bn": "দ্বিতীয় লোকটির যে ছবি তাবারী আঁকেন, তাতে যে কারও জন্য একটা নিঃশব্দ পরীক্ষাও আছে। তিনি যে দোষের নাম নেন, তা ভোগ পাওয়া নয়, ভোগ তাকে কী করেছে সেটা। সে ওয়াদা অনুযায়ী আমল করতে ভুলে গেছে, তার খোঁজও ছেড়ে দিয়েছে। তাই সৎ প্রশ্নটা এই নয় যে আমাকে কতটা দেওয়া হয়েছে। প্রশ্ন হলো, যা দেওয়া হয়েছে তা কি আমাকে ওয়াদাটা ভুলিয়ে দিয়েছে? আমি কি এখনো তার খোঁজে আছি?"
          }
        ]
      }
    ]
  },
  "28:64": {
    "sections": [
      {
        "h": {
          "en": "Left Alone With the Partners",
          "bn": "শরীকদের সঙ্গে একা"
        },
        "p": [
          {
            "en": "Surah al-Qasas has carried its listener to the Day of Resurrection. In 28:62 Allah calls the idolaters and asks: where are My partners whom you used to claim? Ibn Kathir's abridged English calls the question a rebuke and a warning: where are the idols and rivals you worshipped, and can they help you or save you? In 28:63 those upon whom the word has come true speak first, and Ibn Kathir identifies them as the devils, the evil jinn and those who used to call people to disbelief.",
            "bn": "সূরা কাসাস শ্রোতাকে নিয়ে গেছে কিয়ামতের দিনে। ২৮:৬২ আয়াতে আল্লাহ মুশরিকদের ডেকে জিজ্ঞেস করেন: তোমরা যাদের আমার শরীক বলে দাবি করতে, তারা কোথায়? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এই প্রশ্নকে বলে ধমক আর সতর্কবাণী। অর্থাৎ দুনিয়ায় যেসব মূর্তি আর প্রতিদ্বন্দ্বীর ইবাদত করতে, তারা কোথায়? তারা কি তোমাদের সাহায্য করতে পারে, বাঁচাতে পারে? ২৮:৬৩ আয়াতে প্রথমে মুখ খোলে তারা, যাদের উপর আল্লাহর কথা সত্য হয়ে গেছে। ইবন কাসীর তাদের চিহ্নিত করেন শয়তান, দুষ্ট জিন আর কুফরের দিকে আহ্বানকারীদের দল হিসেবে।"
          },
          {
            "en": "Their answer is a disowning. We led these astray as we ourselves went astray, they say; we declare ourselves clear of them before You; it was not us they worshipped. Ma'arif al-Qur'an, reading the passage as a whole, draws the conclusion: whoever follows those who would put him on the wrong path, by his own choice, while clear arguments stand before him, has no excuse to offer. Verse 28:64 opens at exactly this point. The leaders have walked away, and the followers are left with the partners alone.",
            "bn": "তাদের জবাব আসলে দায় ঝেড়ে ফেলা। তারা বলে: এদের আমরা পথভ্রষ্ট করেছি, যেমন আমরা নিজেরাও পথভ্রষ্ট হয়েছিলাম। তোমার সামনে আমরা এদের থেকে সম্পর্কহীন ঘোষণা করছি। এরা তো আমাদের ইবাদত করত না। মাআরিফুল কুরআন গোটা অংশটি একসঙ্গে পড়ে সিদ্ধান্ত টানে: সামনে স্পষ্ট দলিল থাকা সত্ত্বেও কেউ যদি নিজের ইচ্ছায় ভুল পথে নিতে চাওয়া লোকদের অনুসরণ করে, তার পেশ করার মতো কোনো ওজর থাকে না। ২৮:৬৪ আয়াত শুরু হয় ঠিক এখান থেকে। নেতারা সরে পড়েছে। অনুসারীদের হাতে রইল শুধু সেই শরীকরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Call Them to Save You",
          "bn": "বাঁচাতে ডাকো ওদের"
        },
        "p": [
          {
            "en": "Wa-qila ud'u shuraka'akum: and it will be said, call your partners. The verb is passive, and none of the fetched commentators names who says it. At-Tabari simply addresses it to those who took gods and rivals besides Allah in the world: call your partners, those you used to call on besides Allah. Notice the possessive. In 28:62 they were My partners, carrying the qualifier whom you used to claim, which Ibn Kathir's English renders My (so-called) partners. Here they are named simply as theirs.",
            "bn": "ওয়া কীলাদ'ঊ শুরাকা-আকুম: আর বলা হবে, তোমাদের শরীকদের ডাকো। ক্রিয়াটি কর্মবাচ্যে, কে বলবে তা আমাদের পড়া কোনো তাফসীরেই নেই। তাবারী শুধু জানান, কথাটি তাদের উদ্দেশে, যারা দুনিয়ায় আল্লাহর পাশাপাশি নানা উপাস্য ও প্রতিদ্বন্দ্বী দাঁড় করিয়েছিল: আল্লাহকে ছেড়ে যাদের তোমরা ডাকতে, সেই শরীকদের ডাকো। সম্বন্ধপদটা লক্ষ করুন। ২৮:৬২ আয়াতে তারা ছিল 'আমার শরীক', সঙ্গে জোড়া কথাটুকু: যাদের তোমরা দাবি করতে। ইবন কাসীরের ইংরেজি এর অনুবাদ করে 'আমার তথাকথিত শরীক'। এখানে তাদের নাম সোজাসুজি: তোমাদের শরীক।"
          },
          {
            "en": "Why call them? Ibn Kathir answers: so that they may rescue you from what you are in, as you used to hope from them in the worldly abode. Al-Baghawi names them as the idols and gives the same purpose: to rescue you from the punishment. Al-Qurtubi glosses the verb itself. Ud'u here means istaghithu: cry out for help to the gods you worshipped in the world, so that they come to your aid and defend you. On all three readings the call is a cry for rescue, the same rescue the worshippers once expected.",
            "bn": "ডাকতে বলা হচ্ছে কেন? ইবন কাসীর বলেন: যে অবস্থায় তোমরা আছ, তা থেকে যেন তারা তোমাদের উদ্ধার করে, যেমনটা দুনিয়ায় তোমরা তাদের কাছে আশা করতে। বাগাভী তাদের পরিচয় দেন মূর্তি হিসেবে, উদ্দেশ্যও বলেন একই: শাস্তি থেকে তোমাদের মুক্ত করুক। কুরতুবী ব্যাখ্যা করেন ক্রিয়াটিকেই। এখানে উদ'ঊ মানে ইসতাগীসূ, অর্থাৎ দুনিয়ায় যে উপাস্যদের ইবাদত করেছ, সাহায্যের জন্য তাদের কাছে আর্তনাদ করো, যেন তারা তোমাদের পক্ষ নেয় আর রক্ষা করে। তিনটি ব্যাখ্যাতেই ডাকটা উদ্ধারের আকুতি। ঠিক সেই উদ্ধার, যা উপাসকেরা একদিন তাদের কাছে আশা করত।"
          },
          {
            "en": "As-Sa'di adds the hour in which it happens. They are told to call on them, he writes, in keeping with the benefit they had hoped for from them, and they are commanded to do so in that hard moment, al-waqt al-harij, when a worshipper is forced to turn to the very thing he worshipped. They call on them, he continues, so that the partners might benefit them or ward off from them some part of Allah's punishment. On his reading, the hope of a lifetime is put to the test at the very moment it was meant for.",
            "bn": "সা'দী যোগ করেন ঘটনাটার সময়। তিনি লেখেন, তাদের কাছে যে উপকার আশা করত, সেই আশা অনুযায়ীই তাদের ডাকতে বলা হয়। আদেশটা আসে সেই কঠিন মুহূর্তে, আল-ওয়াকতুল হারিজ, যখন উপাসক বাধ্য হয়ে ফিরে যায় তার উপাস্যের কাছে। তিনি আরও বলেন, তারা ডাকে যাতে শরীকরা তাদের কোনো উপকার করে, কিংবা আল্লাহর শাস্তির কিছুটা হলেও তাদের থেকে সরিয়ে দেয়। তাঁর ব্যাখ্যায় সারাজীবনের আশাটা পরীক্ষায় পড়ে ঠিক সেই মুহূর্তে, যে মুহূর্তের জন্যই সেই আশা পুষে রাখা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Voice Comes Back",
          "bn": "ওপাশ থেকে কোনো সাড়া নেই"
        },
        "p": [
          {
            "en": "Fa-da'awhum fa-lam yastajibu lahum: so they call them, and they do not respond to them. At-Tabari's gloss is brief: they did not answer them. Al-Qurtubi gives the verb two layers: they did not answer them, and the callers drew no benefit from them. Since he has already read the calling as istighatha, a cry for help, his picture is of people crying out and hearing nothing. The verse gives the partners no words of refusal at all. It records only that no reply came.",
            "bn": "ফাদা'আওহুম ফালাম ইয়াসতাজীবূ লাহুম: তারা তাদের ডাকবে, কিন্তু ওরা তাদের ডাকে সাড়া দেবে না। তাবারীর ব্যাখ্যা ছোট্ট: ওরা তাদের জবাব দেয়নি। কুরতুবী ক্রিয়াটির দুটি স্তর দেখান। ওরা জবাব দেয়নি, আর যারা ডেকেছিল তারাও ওদের থেকে কোনো উপকার পায়নি। ডাকটাকে তিনি আগেই ইসতিগাসা, মানে সাহায্যের আর্তনাদ বলে ব্যাখ্যা করেছেন। তাই তাঁর ছবিতে মানুষ চিৎকার করে ডাকছে, অথচ কিছুই শুনছে না। আয়াত শরীকদের মুখে প্রত্যাখ্যানের কোনো কথাও দেয়নি। শুধু জানিয়েছে, কোনো জবাব আসেনি।"
          },
          {
            "en": "As-Sa'di reads what the silence teaches the callers. When no answer came, he says, those who disbelieved knew that they had been liars, deserving of the punishment. Ibn Kathir, explaining 28:63 in the grouped English on 28:62 to 28:67, sets the passage beside 46:5 and 46:6: who is more astray than anyone who calls, besides Allah, on those who will not answer him until the Day of Resurrection and are unaware of his calling; and when people are gathered, those called on become their enemies and deny their worship.",
            "bn": "নীরবতা ডাকনেওয়ালাদের কী শেখায়, সা'দী তা পড়েন। তিনি বলেন, কোনো জবাব না আসায় কাফিররা বুঝে গেল, তারা মিথ্যাবাদী ছিল এবং শাস্তিরই যোগ্য। ২৮:৬২ থেকে ২৮:৬৭ পর্যন্ত একসঙ্গে আলোচনা করা ইংরেজি তাফসীরে ২৮:৬৩ ব্যাখ্যা করতে গিয়ে ইবন কাসীর এ অংশকে রাখেন ৪৬:৫ ও ৪৬:৬ আয়াতের পাশে। সেখানে বলা হয়েছে, তার চেয়ে বেশি পথভ্রষ্ট কে, যে আল্লাহকে ছেড়ে এমন কাউকে ডাকে, যারা কিয়ামত পর্যন্ত তার ডাকে সাড়া দেবে না, তার ডাকের খবরও রাখে না? আর মানুষকে যখন একত্র করা হবে, তখন সেই উপাস্যরাই হবে তাদের শত্রু, অস্বীকার করবে তাদের ইবাদত।"
          },
          {
            "en": "No fetched commentary attaches a hadith to this verse. A narration on the same theme, not attached to 28:64, is in Sahih al-Bukhari (4497). 'Abdullah narrates: \"The Prophet ﷺ said one statement and I said another. The Prophet ﷺ said: Whoever dies while still invoking anything other than Allah as a rival to Allah will enter the Fire. And I said: Whoever dies without invoking anything as a rival to Allah will enter Paradise.\" Its verb for invoking, yad'u, is the verb of the command in this verse, ud'u, call.",
            "bn": "আমাদের পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। একই বিষয়ের একটি বর্ণনা সহীহ বুখারীতে আছে (৪৪৯৭), যা ২৮:৬৪ আয়াতের সঙ্গে যুক্ত নয়। আবদুল্লাহ বর্ণনা করেন: \"নবী ﷺ একটি কথা বললেন, আর আমি বললাম আরেকটি। নবী ﷺ বললেন: যে ব্যক্তি আল্লাহ ছাড়া অন্য কিছুকে আল্লাহর প্রতিদ্বন্দ্বী হিসেবে ডাকতে ডাকতে মারা যায়, সে জাহান্নামে প্রবেশ করবে। আর আমি বললাম: যে ব্যক্তি আল্লাহর কোনো প্রতিদ্বন্দ্বীকে না ডেকে মারা যায়, সে জান্নাতে প্রবেশ করবে।\" হাদীসে ডাকার ক্রিয়াটি ইয়াদ'ঊ। এ আয়াতের আদেশ উদ'ঊ, ডাকো, সেই একই ক্রিয়া থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied Once, Now Beheld",
          "bn": "একদিন অস্বীকার, আজ চোখের সামনে"
        },
        "p": [
          {
            "en": "Wa-ra'awu al-'adhab: and they see the punishment. At-Tabari glosses the seeing with a stronger verb, 'ayanu al-'adhab: they beheld the punishment face to face. The Muyassar uses the same word. Ibn Kathir reads the seeing as knowledge rather than sight alone: they became certain that they are going to the Fire, la mahala, with no way around it. His English abridgement keeps the same sense: they will realise for sure that they are inevitably destined for the Fire. Each of these readings puts the punishment in front of them, past any doubt.",
            "bn": "ওয়া রা-আউল আযাব: আর তারা শাস্তি দেখবে। তাবারী দেখাটা ব্যাখ্যা করেন আরও জোরালো ক্রিয়া দিয়ে, আ-য়ানুল আযাব: তারা শাস্তিকে সামনাসামনি প্রত্যক্ষ করল। মুয়াসসারও একই শব্দ ব্যবহার করে। ইবন কাসীর দেখাকে শুধু চোখের দেখা নয়, জানার অর্থে পড়েন: তারা নিশ্চিত হয়ে গেল যে তারা জাহান্নামের দিকেই যাচ্ছে, লা মাহালা, এর কোনো বিকল্প নেই। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরও একই কথা বলে: তারা নিশ্চিত বুঝবে, আগুনই তাদের অনিবার্য ঠিকানা। প্রতিটি ব্যাখ্যায় শাস্তি এসে দাঁড়ায় তাদের সামনে, সব সন্দেহের ওপারে।"
          },
          {
            "en": "As-Sa'di draws out the reversal. They see the punishment that is about to come down on them, 'iyanan, with their own eyes, he writes, after they had denied it and rejected it. What was once dismissed as a report now stands as sight. Ibn Kathir pairs the scene with a verse from al-Kahf, which he quotes in full in his Arabic: and the criminals see the Fire and realise that they are about to fall into it, and they find no way to turn from it (18:53). Both scenes rest on the same certainty.",
            "bn": "উল্টে যাওয়াটা সা'দী স্পষ্ট করে দেন। তিনি লেখেন, যে শাস্তি তাদের উপর নেমে আসছে, তা তারা দেখে ইয়ানান, নিজেদের চোখে। অথচ আগে তারা একে মিথ্যা বলেছিল, অস্বীকার করেছিল। একদিন যা খবর বলে উড়িয়ে দেওয়া হয়েছিল, আজ তা চোখের সামনে। ইবন কাসীর এ দৃশ্যের পাশে রাখেন সূরা কাহফের একটি আয়াত, তাঁর আরবি তাফসীরে পুরোটাই উদ্ধৃত: অপরাধীরা আগুন দেখবে, বুঝবে যে তাতে পড়তেই হবে, আর তা থেকে ফেরার কোনো পথ পাবে না (১৮:৫৩)। দুই দৃশ্যের ভিতেই একই নিশ্চয়তা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition Without Its Answer",
          "bn": "জবাবহীন এক শর্ত"
        },
        "p": [
          {
            "en": "Then the verse closes: law annahum kanu yahtadun, if only they had been guided. A conditional law normally carries a second clause, then this would have happened, and here none is spoken. Al-Qurtubi reports az-Zajjaj on the point: the answer of law is omitted, jawab law mahdhuf. Al-Baghawi says the same in nearly the same words. The commentators then supply the missing half themselves, and they do not all supply the same one. Three of them agree; a further reading, reported without a name, goes another way.",
            "bn": "তারপর আয়াতের শেষ: লাও আন্নাহুম কানূ ইয়াহতাদূন, যদি তারা হেদায়াত পেত! 'লাও' দিয়ে শুরু শর্তবাক্যে সাধারণত দ্বিতীয় একটা অংশ থাকে: তাহলে এমনটা হতো। এখানে সেই অংশটা বলা হয়নি। কুরতুবী এ বিষয়ে যাজ্জাজের কথা উদ্ধৃত করেন: 'লাও'-এর জবাব উহ্য, জাওয়াবু লাও মাহযূফ। বাগাভীও প্রায় একই ভাষায় একই কথা বলেন। এরপর তাফসীরকারেরা হারানো অংশটা নিজেরাই পূরণ করেন, তবে সবাই একইভাবে নয়। তিনজন একমত। আরেকটি ব্যাখ্যা, যার বক্তার নাম দেওয়া হয়নি, যায় ভিন্ন দিকে।"
          },
          {
            "en": "Az-Zajjaj's completion, as al-Qurtubi gives it: if they had been guided, the guidance would have saved them, and they would not have ended up at the punishment. Al-Baghawi's: if they had been guided in the world, they would not have seen the punishment. The Muyassar folds the answer into its paraphrase: had they been guided to the truth in the world, they would not have been punished. The three agree in substance. The unspoken half of the sentence is a punishment that would never have come.",
            "bn": "কুরতুবীর বর্ণনায় যাজ্জাজের পূরণ এমন: তারা হেদায়াত পেলে সেই হেদায়াতই তাদের বাঁচিয়ে দিত, শাস্তি পর্যন্ত তাদের পৌঁছাতে হতো না। বাগাভীর পূরণ: দুনিয়ায় তারা হেদায়াত পেলে শাস্তি দেখত না। মুয়াসসার জবাবটা ব্যাখ্যার ভেতরেই গুঁজে দেয়: দুনিয়ায় সত্যের হেদায়াত পেলে তাদের শাস্তি হতো না। সারকথায় তিনজন একই কথা বলছেন। বাক্যের না-বলা অংশটা হলো এমন এক শাস্তি, যা কখনো আসতই না।"
          },
          {
            "en": "Al-Qurtubi records a second completion, introduced only with qila, it has been said: if they had been guided, they would not have called on them, the partners. On this reading the unspoken half points back to the calling itself. Guided people would never have stood in that place, crying out to idols for rescue. Al-Qurtubi names no one for it and does not choose between it and az-Zajjaj's reading. Both are kept here as he leaves them, side by side.",
            "bn": "কুরতুবী আরেকটি পূরণ উল্লেখ করেন, শুধু 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে শুরু করে: তারা হেদায়াত পেলে ওদের ডাকত না, মানে শরীকদের। এ ব্যাখ্যায় না-বলা অংশটা ফিরে যায় ডাকার কাজটার দিকেই। হেদায়াতপ্রাপ্ত মানুষ কখনো সেখানে দাঁড়িয়ে উদ্ধারের জন্য মূর্তির কাছে আর্তনাদ করত না। কুরতুবী এর কোনো বক্তার নাম দেন না, যাজ্জাজের ব্যাখ্যা আর এটির মধ্যে কোনোটিকে বেছেও নেন না। এখানেও দুটিকে রাখা হলো যেভাবে তিনি রেখেছেন, পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Wish That Came Late",
          "bn": "নাকি দেরিতে জাগা আকাঙ্ক্ষা"
        },
        "p": [
          {
            "en": "Another way of reading law treats it not as a condition with a hidden answer but as a wish. At-Tabari takes this route: fa-waddu, they wished, when they saw the punishment, that they had been guided to the truth in the world. Ibn Kathir says the same in almost the same words: they wished, when they beheld the punishment, that they had been among the guided in the worldly abode. Al-Qurtubi gives this as a third reading, again under qila: they wish, when they see the punishment on the Day of Resurrection, that they had been guided in the world.",
            "bn": "'লাও'-কে পড়ার আরেকটি ধরন আছে: উহ্য জবাবওয়ালা শর্ত হিসেবে নয়, আকাঙ্ক্ষা হিসেবে। তাবারী এ পথ ধরেন: ফাওয়াদ্দূ, শাস্তি দেখে তারা কামনা করল, হায়, দুনিয়ায় যদি সত্যের হেদায়াত পেতাম! ইবন কাসীরও প্রায় একই শব্দে একই কথা বলেন: শাস্তি প্রত্যক্ষ করে তারা কামনা করল, দুনিয়ার জীবনে যদি হেদায়াতপ্রাপ্তদের দলে থাকত! কুরতুবী এটিকে তৃতীয় ব্যাখ্যা হিসেবে আনেন, এবারও 'কীলা' দিয়ে: কিয়ামতের দিন শাস্তি দেখে তারা কামনা করবে, দুনিয়ায় যদি হেদায়াত পেত।"
          },
          {
            "en": "So the commentators divide over the grammar. Az-Zajjaj and al-Baghawi supply a hidden answer; at-Tabari and Ibn Kathir read a wish; al-Qurtubi lays out both, with the further completion between them, and ranks none. The difference is kept here as a difference. Yet the readings share one thing: wherever they name a time for the guidance, they place it fi ad-dunya, in this world. At-Tabari, Ibn Kathir, al-Baghawi, the Muyassar, as-Sa'di and al-Qurtubi's wish reading all say so. The wish is made on the Day, but the guidance it longs for belonged to the life before.",
            "bn": "অর্থাৎ ব্যাকরণের প্রশ্নে তাফসীরকারেরা ভাগ হয়ে যান। যাজ্জাজ ও বাগাভী উহ্য জবাব পূরণ করেন, তাবারী ও ইবন কাসীর পড়েন আকাঙ্ক্ষা হিসেবে। কুরতুবী দুটিই তুলে ধরেন, মাঝে আরেকটি পূরণসহ, কোনোটিকে প্রাধান্য দেন না। মতভেদটা এখানে মতভেদ হিসেবেই রইল। তবু সব ব্যাখ্যার মধ্যে একটা মিল আছে। হেদায়াতের সময় যেখানেই উল্লেখ হয়েছে, তা রাখা হয়েছে ফিদ দুনিয়া, এই দুনিয়ায়। তাবারী, ইবন কাসীর, বাগাভী, মুয়াসসার, সা'দী আর কুরতুবীর আকাঙ্ক্ষাভিত্তিক ব্যাখ্যা, সবাই তা-ই বলে। আকাঙ্ক্ষাটা জাগে কিয়ামতের দিন, অথচ যে হেদায়াতের জন্য আফসোস, তার সময় ছিল আগের জীবনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided There If Guided Here",
          "bn": "এখানে পথ পেলে, ওখানেও পথ"
        },
        "p": [
          {
            "en": "As-Sa'di completes law in his own way, and his completion has two halves. Had they been guided, what befell them would not have befallen them; and they would have been guided to the path of Paradise, just as they would have been guided in the world. Then he ends with a line whose repetition carries the point: wa-lakin lam yahtadu, fa-lam yahtadu, but they were not guided, so they were not guided. On his reading, guidance on the Day continues the guidance taken before it.",
            "bn": "সা'দী 'লাও'-এর জবাব পূরণ করেন নিজের মতো করে, আর তাঁর পূরণের দুটি অংশ। তারা হেদায়াত পেলে তাদের উপর যা এসে পড়েছে তা আসত না। আর দুনিয়ায় যেমন সঠিক পথ পেত, তেমনি জান্নাতের পথও পেয়ে যেত। তারপর এমন এক বাক্যে তিনি শেষ করেন, যার পুনরাবৃত্তিতেই কথাটা ধরা: ওয়ালাকিন লাম ইয়াহতাদূ, ফালাম ইয়াহতাদূ। কিন্তু তারা পথ পায়নি, তাই পথ পেল না। তাঁর ব্যাখ্যায় সেদিনের পথ পাওয়া আসলে আগের জীবনে পাওয়া পথেরই ধারাবাহিকতা।"
          },
          {
            "en": "The surah does not end the scene on that silence. In 28:65 the question turns to what answer they gave the messengers, and 28:67 turns to whoever repented, believed and did good. Ma'arif al-Qur'an, whose commentary takes 28:61 to 28:67 together, has the misleaders plead that the prophets and their deputies had guided people to the right path with sound arguments, making the truth crystal clear, and that the followers rejected it of their own free will. Ma'arif accepts the plea's point. The guidance named in the last clause of 28:64, on that account, had already been delivered.",
            "bn": "সূরাটি দৃশ্যটাকে এই নীরবতায় শেষ করে না। ২৮:৬৫ আয়াতে প্রশ্ন ঘুরে যায়: রাসূলদের তোমরা কী জবাব দিয়েছিলে? আর ২৮:৬৭ আয়াত ফেরে তার দিকে, যে তওবা করেছে, ঈমান এনেছে, নেক আমল করেছে। মাআরিফুল কুরআন ২৮:৬১ থেকে ২৮:৬৭ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে পথভ্রষ্টকারীরা আত্মপক্ষে বলে: নবীরা ও তাঁদের প্রতিনিধিরা মজবুত দলিল দিয়ে মানুষকে সঠিক পথ দেখিয়েছিলেন, সত্যকে একেবারে পরিষ্কার করে দিয়েছিলেন। অনুসারীরাই নিজেদের স্বাধীন ইচ্ছায় তা প্রত্যাখ্যান করেছে। মাআরিফ এই যুক্তির সারকথা মেনে নেয়। সে হিসাবে ২৮:৬৪ আয়াতের শেষ অংশে যে হেদায়াতের কথা, তা আগেই পৌঁছে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Scene, Told Twice",
          "bn": "এক দৃশ্য, দুবার বলা"
        },
        "p": [
          {
            "en": "Ibn Kathir, in both his Arabic and the English abridgement, points to al-Kahf. There Allah says on that Day: call My partners whom you claimed; and they call them, and they do not respond to them, and a place of ruin, a mawbiq, is set between them (18:52). The middle of that verse, fa-da'awhum fa-lam yastajibu lahum, is word for word the middle of this one. In ash-Shu'ara' the same scene opens with the same passive, wa-qila: where is what you used to worship besides Allah (26:92).",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে আর সংক্ষিপ্ত ইংরেজিতে, দুই জায়গাতেই সূরা কাহফের দিকে ইঙ্গিত করেন। সেখানে আল্লাহ সেদিন বলবেন: যাদের তোমরা আমার শরীক মনে করতে, তাদের ডাকো। তারা ডাকবে, কিন্তু ওরা সাড়া দেবে না, আর তাদের মাঝে রেখে দেওয়া হবে এক ধ্বংস-গহ্বর, মাওবিক (১৮:৫২)। ওই আয়াতের মাঝের অংশ, ফাদা'আওহুম ফালাম ইয়াসতাজীবূ লাহুম, হুবহু এ আয়াতেরও মাঝের অংশ। সূরা শু'আরায় একই দৃশ্য শুরু হয় একই কর্মবাচ্য দিয়ে, ওয়া কীলা: আল্লাহকে ছেড়ে যাদের ইবাদত করতে, তারা কোথায় (২৬:৯২)?"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: people on the Day of Resurrection who had called on partners besides Allah, and the silence that met them. It names no living person and no community today, and it licenses nothing against anyone, whether a verdict on a neighbour, a label for another people, or harm of any kind. Its last clause is a sigh over guidance missed in this world. Read now, while this world still lasts, it asks the reader one thing: whom do I call when I am pressed?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন সেই মানুষেরা, যারা আল্লাহকে ছেড়ে শরীকদের ডাকত, আর যে নীরবতা তাদের ফিরিয়ে দিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের নাম এতে নেই। কারও বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না: প্রতিবেশীর ব্যাপারে রায় দেওয়া নয়, অন্য কোনো জাতির গায়ে তকমা লাগানো নয়, কোনো রকম ক্ষতি করা নয়। এর শেষ অংশটা দুনিয়ায় হারানো হেদায়াতের জন্য এক দীর্ঘশ্বাস। দুনিয়া যতদিন আছে, ততদিন আয়াতটি পাঠককে একটাই প্রশ্ন করে: বিপদে পড়লে আমি কাকে ডাকি?"
          }
        ]
      }
    ]
  },
  "28:65": {
    "sections": [
      {
        "h": {
          "en": "The Same Call, Another Question",
          "bn": "একই ডাক, ভিন্ন প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa-yawma yunadihim fa-yaqulu madha ajabtumu l-mursalin: and the Day He calls them and says, what did you answer the messengers? The verse is six words in Arabic, and its first three are the first three of 28:62. There the same call ended in a question about partners: where are My partners whom you used to claim? Here the call comes back with a different object. It no longer asks about what they set up beside Allah. It asks about the messengers who came to them, and about the reply they gave.",
            "bn": "ওয়া ইয়াওমা ইউনাদীহিম ফাইয়াকূলু মাযা আজাবতুমুল মুরসালীন: আর যেদিন তিনি তাদের ডাকবেন এবং বলবেন, রসূলদের তোমরা কী জবাব দিয়েছিলে? আরবিতে আয়াতটিতে শব্দ মাত্র ছয়টি, আর তার প্রথম তিনটি শব্দ হুবহু ২৮:৬২ আয়াতের প্রথম তিন শব্দ। সেখানে এই একই ডাক শেষ হয়েছিল শরীকদের নিয়ে প্রশ্নে: কোথায় আমার সেই শরীকরা, যাদের তোমরা দাবি করতে? এখানে ডাকটি ফিরে আসে, কিন্তু প্রশ্নের বিষয় বদলে যায়। আল্লাহর পাশে তারা কী দাঁড় করিয়েছিল, সে কথা আর নয়। এবার প্রশ্ন সেই রসূলদের নিয়ে, যাঁরা তাদের কাছে এসেছিলেন, আর তাঁদের তারা কী জবাব দিয়েছিল তা নিয়ে।"
          },
          {
            "en": "Who is being called? At-Tabari and the Muyassar begin the same way: on that Day Allah calls these idolaters, ha'ula'i l-mushrikin, the people the passage has been describing since 28:62. Al-Baghawi glosses the call itself as a question: that is, Allah asks the disbelievers. The summons is not an invitation but an interrogation, and its subject is no longer the partners. The verse records the question and no reply. What follows is told in the next verse, and Ibn Kathir, as we will see, reads the silence there as the only answer they have.",
            "bn": "কাকে ডাকা হচ্ছে? তাবারী ও মুয়াসসার একইভাবে শুরু করেন: সেদিন আল্লাহ এই মুশরিকদের ডাকবেন, হা-উলাইল মুশরিকীন, অর্থাৎ ২৮:৬২ থেকে যাদের কথা চলছে। বাগাভী ডাকটিকেই প্রশ্ন হিসেবে ব্যাখ্যা করেন: অর্থাৎ আল্লাহ কাফিরদের জিজ্ঞেস করবেন। এ ডাক তাই দাওয়াত নয়, জেরা। আর এর বিষয় এখন আর শরীকরা নয়। আয়াতটি প্রশ্নটুকু লিখে রাখে, কোনো জবাব লেখে না। এরপর কী ঘটে, তা বলে পরের আয়াত। ইবন কাসীর সেখানকার নীরবতাকেই তাদের একমাত্র জবাব হিসেবে পড়েন, সে কথায় আমরা পরে আসব।"
          }
        ]
      },
      {
        "h": {
          "en": "From Oneness to the Messengers",
          "bn": "তাওহীদের পর রিসালাত"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic draws the line between the two calls in a single sentence. The first call, he says, was about the question of tawhid, the oneness of Allah; this one carries ithbat an-nubuwwat, the affirming of the prophethoods. He then restates the verse as two questions of his own: what was your answer to the messengers sent to you, and how was your state with them? The second widens the first. It asks not only about a reply given once, but about the whole way these people stood towards those who were sent to them.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে একটি বাক্যেই দুই ডাকের পার্থক্য টেনে দেন। তিনি বলেন, প্রথম ডাক ছিল তাওহীদ, অর্থাৎ আল্লাহর একত্ব নিয়ে প্রশ্ন। আর এই ডাকে আছে ইসবাতুন নুবুওয়াত, নবুওয়াতের প্রতিষ্ঠা। এরপর তিনি আয়াতটিকে নিজের ভাষায় দুটি প্রশ্নে বলেন: তোমাদের কাছে যে রসূলদের পাঠানো হয়েছিল, তাঁদের তোমরা কী জবাব দিয়েছিলে? আর তাঁদের সঙ্গে তোমাদের অবস্থা কেমন ছিল? দ্বিতীয় প্রশ্নটি প্রথমটিকে আরও প্রশস্ত করে। একবার দেওয়া কোনো জবাবের কথাই শুধু নয়, প্রেরিতদের প্রতি এই লোকেরা গোটা জীবন কীভাবে দাঁড়িয়েছিল, সেটাও জানতে চায়।"
          },
          {
            "en": "The abridged English of Ibn Kathir runs the two clauses together, saying that the first call concerns tawhid, 'which includes evidences of the prophethood', as though one question held both. The Arabic keeps them apart: one call for oneness, then this one for the messengers. Ma'arif al-Qur'an, whose commentary takes 28:61 to 28:67 together, likewise makes the very first question one about shirk. And the affirming Ibn Kathir names lies inside the question itself: no one can be asked what he answered the messengers unless messengers came to him.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুটি অংশকে মিলিয়ে ফেলেছে। সেখানে বলা হয়েছে, প্রথম ডাক তাওহীদ নিয়ে, 'যার মধ্যে নবুওয়াতের প্রমাণও আছে', যেন একটি প্রশ্নের ভেতরেই দুটো ধরা। আরবি মূলে দুটি আলাদা: একটি ডাক একত্বের জন্য, তারপর এটি রসূলদের জন্য। মাআরিফুল কুরআন ২৮:৬১ থেকে ২৮:৬৭ পর্যন্ত আয়াতগুলোর তাফসীর একসঙ্গে করেছে। সেখানেও একেবারে প্রথম প্রশ্নটি শিরক নিয়ে। আর ইবন কাসীর যে প্রতিষ্ঠার কথা বলেন, তা প্রশ্নটির ভেতরেই আছে। রসূল না এলে কাউকে জিজ্ঞেস করা যায় না, রসূলদের সে কী জবাব দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Question, Five Glosses",
          "bn": "এক প্রশ্ন, পাঁচ ভাষ্য"
        },
        "p": [
          {
            "en": "At-Tabari spells out what the messengers were sent with. Allah says to these idolaters, in his paraphrase: what did you answer the messengers in what We sent them with to you, min du'a'ikum ila tawhidina wa-l-bara'ati mina l-awthani wa-l-asnam, calling you to Our oneness and to disowning the idols and the images. On his reading the message had two sides, one to accept and one to renounce. To answer the messengers rightly was to say yes to the first and to walk away from the second, and the question covers both.",
            "bn": "রসূলদের কী দিয়ে পাঠানো হয়েছিল, তাবারী তা খুলে বলেন। তাঁর ব্যাখ্যায় আল্লাহ এই মুশরিকদের বলবেন: আমি রসূলদের যা দিয়ে তোমাদের কাছে পাঠিয়েছিলাম, তাতে তোমরা তাঁদের কী জবাব দিয়েছিলে? মিন দুআইকুম ইলা তাওহীদিনা ওয়াল বারাআতি মিনাল আওসানি ওয়াল আসনাম: তাঁরা তোমাদের ডেকেছিলেন আমার একত্বের দিকে, আর মূর্তি ও প্রতিমা থেকে সম্পর্কচ্ছেদের দিকে। তাঁর পাঠে বার্তার দুটি দিক ছিল। একটি গ্রহণ করার, অন্যটি বর্জন করার। রসূলদের ঠিক জবাব দেওয়া মানে প্রথমটিতে হ্যাঁ বলা আর দ্বিতীয়টি ছেড়ে চলে আসা। প্রশ্নটি দুটোকেই ধরে।"
          },
          {
            "en": "Al-Qurtubi keeps the question in Allah's own voice: what was your answer to those of the prophets who were sent to you, when they conveyed My messages to you? The possessive in risalati, My messages, keeps the Sender in view; what the prophets carried was His. The Muyassar sharpens the interrogative. Its madha becomes bi-ayyi shay'in: with what thing did you answer the messengers, in what We sent them with to you? It asks for the content of the reply, as one might ask a witness what exactly was said.",
            "bn": "কুরতুবী প্রশ্নটিকে আল্লাহর নিজের কণ্ঠেই রাখেন: নবীদের মধ্যে যাঁদের তোমাদের কাছে পাঠানো হয়েছিল, তাঁরা যখন আমার রিসালাত তোমাদের কাছে পৌঁছে দিলেন, তখন তাঁদের প্রতি তোমাদের জবাব কী ছিল? রিসালাতী, আমার বার্তা, এই সম্বন্ধপদ প্রেরণকারীকে চোখের সামনে রাখে। নবীরা যা বহন করেছিলেন, তা ছিল তাঁরই। মুয়াসসার প্রশ্নবোধক শব্দটিকে আরও ধারালো করে। মাযা হয়ে যায় বিআইয়ি শাইয়িন: আমি রসূলদের যা দিয়ে তোমাদের কাছে পাঠিয়েছিলাম, তাতে কী দিয়ে তোমরা তাঁদের জবাব দিয়েছিলে? একজন সাক্ষীকে যেমন জিজ্ঞেস করা হয় ঠিক কী বলা হয়েছিল, এখানেও প্রশ্ন জবাবের বিষয়বস্তু নিয়ে।"
          },
          {
            "en": "As-Sa'di turns the question into a choice between two answers: did you believe them, or did you deny them and oppose them? Al-Baghawi's note stays with the scene: it is Allah who asks the disbelievers. None of the five disagrees with another on what the verse means. Their wordings lean in different directions: at-Tabari towards the message, al-Qurtubi towards its delivery and its Sender, the Muyassar towards the content of the reply, and as-Sa'di towards the only two replies that were possible.",
            "bn": "সা'দী প্রশ্নটিকে দুই জবাবের মধ্যে বেছে নেওয়ার প্রশ্নে পরিণত করেন: তোমরা কি তাঁদের সত্য বলে মেনেছিলে, নাকি মিথ্যা বলে প্রত্যাখ্যান করে তাঁদের বিরোধিতা করেছিলে? বাগাভীর টীকা দৃশ্যটির সঙ্গেই থাকে: জিজ্ঞেস করছেন আল্লাহ, আর জিজ্ঞাসিত হচ্ছে কাফিররা। আয়াতের অর্থ নিয়ে এই পাঁচজনের কেউ অন্যজনের সঙ্গে দ্বিমত করেন না। তবে প্রত্যেকের ভাষা একেক দিকে ঝোঁকে। তাবারী বার্তার দিকে, কুরতুবী তা পৌঁছানো আর প্রেরণকারীর দিকে, মুয়াসসার জবাবের বিষয়বস্তুর দিকে, আর সা'দী সম্ভাব্য দুটিমাত্র জবাবের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About a Reply",
          "bn": "প্রশ্নটা জবাব নিয়ে"
        },
        "p": [
          {
            "en": "The verb is ajabtum, from ajaba, to answer, the root j-w-b of jawab, a reply. The verse does not ask what they knew of the messengers or what they heard from them. It asks what they gave back. The same root sat in the verse before: fa-da'awhum fa-lam yastajibu lahum, they called on their partners, and the partners did not respond to them (28:64). People whose own call met no response are now asked about a call that was made to them, and how they responded to it.",
            "bn": "ক্রিয়াটি আজাবতুম, এসেছে আজাবা থেকে, যার অর্থ জবাব দেওয়া। এর ধাতু জ-ও-ব, জওয়াব শব্দটিও এখান থেকে। আয়াতটি জানতে চায় না রসূলদের সম্পর্কে তারা কী জানত, বা তাঁদের কাছ থেকে কী শুনেছিল। জানতে চায় তারা কী ফিরিয়ে দিয়েছিল। ঠিক আগের আয়াতেও এই ধাতু ছিল: ফাদাআওহুম ফালাম ইয়াসতাজীবূ লাহুম, তারা নিজেদের শরীকদের ডাকল, কিন্তু শরীকরা তাদের ডাকে সাড়া দিল না (২৮:৬৪)। যাদের নিজেদের ডাক কোনো সাড়া পায়নি, এবার তাদেরই জিজ্ঞেস করা হচ্ছে তাদের কাছে আসা এক ডাকের কথা, আর সে ডাকে তারা কীভাবে সাড়া দিয়েছিল।"
          },
          {
            "en": "Every gloss quoted above assumes that the call arrived. At-Tabari speaks of what We sent them with to you, al-Qurtubi of the prophets sent to you who conveyed My messages, and Ibn Kathir of the messengers sent to you. Nothing is asked about the messengers' side of the exchange. The surah has already said that no town is destroyed before a messenger recites Allah's verses in its mother town (28:59). What remains open is the hearers' side. The reply was theirs to give, and it is the one thing they are asked about.",
            "bn": "ওপরে যত ব্যাখ্যা এসেছে, সবগুলোই ধরে নেয় যে ডাকটি পৌঁছেছিল। তাবারী বলেন, আমি তাঁদের যা দিয়ে তোমাদের কাছে পাঠিয়েছিলাম। কুরতুবী বলেন, তোমাদের কাছে প্রেরিত নবীরা, যাঁরা আমার রিসালাত পৌঁছে দিয়েছিলেন। ইবন কাসীর বলেন, তোমাদের কাছে পাঠানো রসূলগণ। রসূলদের দিকের দায় নিয়ে এখানে কোনো প্রশ্ন নেই। সূরাটি আগেই বলে দিয়েছে, কোনো জনপদের কেন্দ্রে আল্লাহর আয়াত পড়ে শোনানোর জন্য রসূল না পাঠিয়ে সে জনপদ ধ্বংস করা হয় না (২৮:৫৯)। খোলা থাকে কেবল শ্রোতাদের দিক। জবাব দেওয়ার দায় ছিল তাদের, আর তাদের জিজ্ঞেসও করা হচ্ছে একমাত্র সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Questioned as in the Grave",
          "bn": "কবরের জিজ্ঞাসার মতো"
        },
        "p": [
          {
            "en": "Ibn Kathir then makes a comparison. This, he writes, is as the servant is asked in his grave: who is your Lord, who is your prophet, and what is your religion? As for the believer, he testifies that there is no god but Allah and that Muhammad is the servant of Allah and His Messenger. As for the disbeliever, he says: hah, hah, I do not know. The abridged English renders the cry as 'Oh, oh'. The believer's reply is a testimony; the disbeliever's is a sound, followed by an admission that he does not know.",
            "bn": "এরপর ইবন কাসীর একটি তুলনা টানেন। তিনি লেখেন, এ ঠিক তেমন, যেমন বান্দাকে তার কবরে জিজ্ঞেস করা হয়: তোমার রব কে? তোমার নবী কে? তোমার দ্বীন কী? মুমিন সাক্ষ্য দেয় যে আল্লাহ ছাড়া কোনো ইলাহ নেই, আর মুহাম্মাদ আল্লাহর বান্দা ও তাঁর রসূল। আর কাফির বলে: হা-হ, হা-হ, আমি জানি না। সংক্ষিপ্ত ইংরেজি সংস্করণে এই আর্তস্বর এসেছে 'ওহ, ওহ' হয়ে। মুমিনের জবাব একটি সাক্ষ্য। কাফিরের জবাব কেবল একটা আওয়াজ, তারপর না জানার স্বীকারোক্তি।"
          },
          {
            "en": "The comparison sets two questionings side by side, one in the grave and one on the Day of Resurrection. The grave asks about the Lord, the prophet and the religion; this verse asks what reply was given to the messengers. In each, as Ibn Kathir presents them, the believer answers with a testimony, and the disbeliever has only a sound and an admission of not knowing. His next sentence, taken up below, explains why the second has nothing more to say: what is missing at the questioning was missing before it.",
            "bn": "তুলনাটি দুটি জিজ্ঞাসাকে পাশাপাশি রাখে, একটি কবরে, অন্যটি কিয়ামতের দিন। কবরে প্রশ্ন হয় রব, নবী আর দ্বীন নিয়ে। এই আয়াতে প্রশ্ন হয় রসূলদের কী জবাব দেওয়া হয়েছিল তা নিয়ে। ইবন কাসীর যেভাবে দুটিকে সাজান, দুই জায়গাতেই মুমিন জবাব দেয় সাক্ষ্য দিয়ে, আর কাফিরের হাতে থাকে কেবল একটা আওয়াজ আর না জানার স্বীকারোক্তি। তাঁর পরের বাক্যটি, যা নিচে আসছে, ব্যাখ্যা করে কেন দ্বিতীয়জনের আর কিছু বলার থাকে না: জিজ্ঞাসার সময় যা নেই, তা আগেও ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Times, I Do Not Know",
          "bn": "তিনবার, আমি জানি না"
        },
        "p": [
          {
            "en": "Ibn Kathir names no collection for the grave's questions here. Sunan Abi Dawud (4753) records a long report from al-Bara' ibn 'Azib (RA). He recalls going out with the Messenger of Allah ﷺ behind the bier of a man of the Ansar. The grave was not yet dug, so the Prophet ﷺ sat down, and they sat around him as if birds were over their heads. He told them, twice or three times, to seek refuge with Allah from the punishment of the grave, and went on to describe the believer's questioning and then the disbeliever's.",
            "bn": "কবরের প্রশ্নগুলোর জন্য ইবন কাসীর এখানে কোনো গ্রন্থের নাম বলেননি। সুনান আবী দাঊদে (৪৭৫৩) বারা ইবন আযিব (রাঃ) থেকে একটি দীর্ঘ বর্ণনা আছে। তিনি স্মরণ করেন, আনসারের এক ব্যক্তির জানাযার পেছনে তাঁরা আল্লাহর রসূল ﷺ-এর সঙ্গে বের হয়েছিলেন। কবর তখনো খোঁড়া শেষ হয়নি। তাই নবী ﷺ বসে পড়লেন, আর তাঁরাও তাঁর চারপাশে এমনভাবে বসলেন, যেন মাথার ওপর পাখি বসে আছে। তিনি দুই বা তিনবার তাঁদের বললেন কবরের আযাব থেকে আল্লাহর কাছে আশ্রয় চাইতে। তারপর তিনি মুমিনের জিজ্ঞাসার বর্ণনা দিলেন, এরপর কাফিরের।"
          },
          {
            "en": "Of the disbeliever the report says: 'His spirit will be restored to his body, two angels will come to him, make him sit up and ask him: Who is your Lord? He will reply: Alas, alas! I do not know. They will ask him: What is your religion? He will reply: Alas, alas! I do not know. They will ask: Who was the man who was sent on a mission among you? He will reply: Alas, alas! I do not know.' Abu Dawud adds no grading of his own.",
            "bn": "কাফির সম্পর্কে বর্ণনাটি বলে: 'তার রূহ তার দেহে ফিরিয়ে দেওয়া হবে। দুজন ফেরেশতা তার কাছে আসবেন, তাকে উঠিয়ে বসাবেন এবং জিজ্ঞেস করবেন: তোমার রব কে? সে বলবে: হায়, হায়! আমি জানি না। তাঁরা জিজ্ঞেস করবেন: তোমার দ্বীন কী? সে বলবে: হায়, হায়! আমি জানি না। তাঁরা জিজ্ঞেস করবেন: তোমাদের মধ্যে যে ব্যক্তিকে পাঠানো হয়েছিল, তিনি কে? সে বলবে: হায়, হায়! আমি জানি না।' আবূ দাঊদ নিজে এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The report concerns the grave and is not attached to this verse; the link is Ibn Kathir's comparison, not the narration's. The English 'Alas, alas!' renders the same hah that Ibn Kathir quotes. In Abu Dawud's wording the third question asks about the man who was sent among you, which Ibn Kathir's summary gives as who is your prophet. The believer's side of the questioning, with al-Bukhari's narrations on it, is taken up under 14:27, where Allah makes firm those who believe with the firm word.",
            "bn": "বর্ণনাটি কবর নিয়ে, এ আয়াতের সঙ্গে এর সরাসরি কোনো সম্পর্ক বর্ণিত নেই। যোগসূত্রটি ইবন কাসীরের তুলনা, বর্ণনাটির নিজের নয়। ওপরে যা 'হায়, হায়!' হয়ে এসেছে, আরবিতে তা সেই একই হা-হ, যা ইবন কাসীর উদ্ধৃত করেন। আবূ দাঊদের ভাষায় তৃতীয় প্রশ্নটি তোমাদের মধ্যে প্রেরিত ব্যক্তিকে নিয়ে। ইবন কাসীরের সারসংক্ষেপে সেটিই এসেছে, তোমার নবী কে, এই রূপে। জিজ্ঞাসার মুমিনের দিকটি, বুখারীর বর্ণনাগুলোসহ, আলোচিত হয়েছে ১৪:২৭ আয়াতে, যেখানে আল্লাহ মুমিনদের দৃঢ় বাণী দিয়ে অটল রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left but Silence",
          "bn": "নীরবতা ছাড়া কিছু নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir's next sentence draws the conclusion. For this reason, he writes, the disbeliever has no answer on the Day of Resurrection except silence, because whoever is blind in this world is blind in the Hereafter and further astray from the way. The words he borrows are those of 17:72. He then joins them to the verse after ours with wa-li-hadha qala ta'ala, and for this the Exalted said: fa-'amiyat 'alayhimu l-anba'u yawma'idhin fa-hum la yatasa'alun, the news is blinded to them that Day, so they do not ask one another (28:66).",
            "bn": "ইবন কাসীরের পরের বাক্যে আসে উপসংহার। তিনি লেখেন, এ কারণেই কিয়ামতের দিন কাফিরের কাছে নীরবতা ছাড়া কোনো জবাব থাকবে না। কেননা যে এই দুনিয়ায় অন্ধ, সে আখিরাতেও অন্ধ, আর পথ থেকে আরও বেশি বিচ্যুত। তিনি যে শব্দগুলো ধার নেন, তা ১৭:৭২ আয়াতের। এরপর ওয়া লিহাযা কালা তাআলা, আর এজন্যই মহান আল্লাহ বলেছেন, এই কথা দিয়ে তিনি সেগুলোকে জুড়ে দেন আমাদের আয়াতের পরের আয়াতের সঙ্গে: ফাআমিয়াত আলাইহিমুল আমবাউ ইয়াওমাইযিন ফাহুম লা ইয়াতাসাআলূন, সেদিন সব খবর তাদের কাছে অন্ধকার হয়ে যাবে, ফলে তারা একজন আরেকজনকে জিজ্ঞেসও করবে না (২৮:৬৬)।"
          },
          {
            "en": "The two verses he joins share a root. A'ma in 17:72, blind, and 'amiyat in 28:66, made blind, both come from '-m-y, blindness. Ibn Kathir's sentence runs from one to the other: blindness towards the message in this world becomes, on the Day, blindness in the reply. Our verse asks its question, and what comes back is the silence he describes. The six words end in a question, and the surah lets the next verse explain why no answer is heard. The verse's own silence about a reply is part of what it says.",
            "bn": "তিনি যে দুটি আয়াত জুড়ে দেন, সেগুলোর ধাতু এক। ১৭:৭২ আয়াতের আ'মা, অন্ধ, আর ২৮:৬৬ আয়াতের আমিয়াত, অন্ধ করে দেওয়া হলো, দুটোই এসেছে আ-ম-ই ধাতু থেকে, যার অর্থ অন্ধত্ব। ইবন কাসীরের বাক্য একটি থেকে অন্যটিতে গড়িয়ে যায়। দুনিয়ায় বার্তার প্রতি যে অন্ধত্ব, সেদিন তা হয়ে দাঁড়ায় জবাবের অন্ধত্ব। আমাদের আয়াত প্রশ্ন করে, আর ফিরে আসে সেই নীরবতা, যার কথা তিনি বলেন। ছয়টি শব্দের আয়াতটি শেষ হয় একটি প্রশ্নে। কেন কোনো জবাব শোনা যায় না, তা ব্যাখ্যার ভার সূরাটি ছেড়ে দেয় পরের আয়াতের ওপর। জবাব নিয়ে আয়াতের নিজের নীরবতাও তার বক্তব্যেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Still Being Given",
          "bn": "যে জবাব এখনো চলছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: those who associated partners with Allah, called on the Day of Resurrection and asked what they answered the messengers. The question is Allah's, put on His Day. It names no living person and no community today, and it licenses nothing against anyone: no verdict on a neighbour, no label for another people, no harm of any kind. Ibn Kathir's comparison with the grave is no warrant either. No one can say of anyone who will testify there and who will say I do not know.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: যারা আল্লাহর সঙ্গে শরীক করেছিল, কিয়ামতের দিন তাদের ডাকা হবে আর জিজ্ঞেস করা হবে, রসূলদের তারা কী জবাব দিয়েছিল। প্রশ্নটি আল্লাহর, আর তা করা হবে তাঁরই দিনে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের নাম এতে নেই। কারও বিরুদ্ধে কোনো কিছুর অনুমতিও আয়াতটি দেয় না: প্রতিবেশীর ওপর রায় দেওয়ার নয়, অন্য কোনো জাতির গায়ে তকমা লাগানোর নয়, কোনো ধরনের ক্ষতি করার তো নয়ই। কবরের সঙ্গে ইবন কাসীরের তুলনাও এমন কোনো সনদ নয়। কে সেখানে সাক্ষ্য দেবে আর কে বলবে আমি জানি না, তা কেউ কারও সম্পর্কে বলতে পারে না।"
          },
          {
            "en": "What the verse leaves the reader is its grammar. It asks about a reply, and a reply is given by the one who hears, at the time of hearing. As-Sa'di's two answers, belief on one side, denial and opposition on the other, are not reserved for that Day; they are what anyone does with the message each time it reaches them. On Ibn Kathir's reasoning, the sight a person has on that Day is the sight he had here. The reply heard there will be the reply that was given here.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় তার ব্যাকরণ। প্রশ্নটি জবাব নিয়ে, আর জবাব দেয় সে-ই, যে শোনে, এবং দেয় শোনার সময়েই। সা'দী যে দুই জবাবের কথা বলেন, একদিকে সত্য বলে মেনে নেওয়া, অন্যদিকে মিথ্যা বলা আর বিরোধিতা করা, তা কেবল সেদিনের জন্য তোলা নেই। বার্তা যতবার কারও কাছে পৌঁছায়, ততবার সে এ দুয়ের একটিই করে। ইবন কাসীরের যুক্তিতে, সেদিন মানুষের যে দৃষ্টি থাকবে, তা এখানকারই দৃষ্টি। সেখানে যে জবাব শোনা যাবে, তা এখানে দেওয়া জবাবই।"
          },
          {
            "en": "So the question can be put to oneself now. When an instruction of the Messenger ﷺ reaches me, what do I answer: a hearing that becomes doing, or a hearing set aside for later? A reply is not only words. It is the prayer kept or delayed, the wrong left or continued, the truth spoken or held back once the message has been heard. Madha ajabtum: on that Day it will be asked in the past tense. Here it can still be asked of an answer that is not yet finished.",
            "bn": "তাই প্রশ্নটি এখনই নিজেকে করা যায়। রসূল ﷺ-এর কোনো নির্দেশ যখন আমার কাছে পৌঁছায়, আমি কী জবাব দিই? শোনাটা কি কাজে পরিণত হয়, নাকি পরের জন্য তুলে রাখি? জবাব কেবল মুখের কথা নয়। নামাজ সময়মতো পড়া বা পিছিয়ে দেওয়া, অন্যায় ছেড়ে দেওয়া বা চালিয়ে যাওয়া, বার্তা শোনার পর সত্য বলা বা চেপে যাওয়া, এ সবই জবাব। মাযা আজাবতুম: সেদিন প্রশ্নটি আসবে অতীত কালে। এখানে তা এখনো করা যায় এমন এক জবাব সম্পর্কে, যা এখনো শেষ হয়নি।"
          }
        ]
      }
    ]
  },
  "28:67": {
    "sections": [
      {
        "h": {
          "en": "When Every Answer Goes Dark",
          "bn": "সব জবাব যখন হারিয়ে যায়"
        },
        "p": [
          {
            "en": "Surah al-Qasas has set its listener on the Day of Resurrection. In 28:62 Allah calls the idolaters and asks where the partners they used to claim have gone. In 28:63 the ones who led them disown them: we led them astray as we ourselves were astray, and it was not us they worshipped. In 28:64 they are told to call on those partners; they call, and no one answers, and they see the punishment. Ibn Kathir, in the abridged English, reads the first question as rebuke and warning.",
            "bn": "সূরা কাসাস শ্রোতাকে দাঁড় করিয়েছে কিয়ামতের দিনে। ২৮:৬২ আয়াতে আল্লাহ মুশরিকদের ডেকে জিজ্ঞেস করেন, যাদের তোমরা আমার শরীক বলে দাবি করতে, তারা কোথায়? ২৮:৬৩ আয়াতে যারা তাদের পথ দেখিয়েছিল, তারাই দায় অস্বীকার করে। তারা বলে, আমরা নিজেরা যেমন বিভ্রান্ত ছিলাম, তেমনি এদেরও বিভ্রান্ত করেছি, এরা আসলে আমাদের ইবাদত করত না। ২৮:৬৪ আয়াতে বলা হয়, ডাকো তোমাদের শরীকদের। তারা ডাকে, কেউ সাড়া দেয় না, আর তারা আযাব চোখের সামনে দেখে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ প্রথম প্রশ্নটিকে পড়ে ভর্ৎসনা ও সতর্কবাণী হিসেবে।"
          },
          {
            "en": "Then 28:65 asks a second question: what answer did you give the messengers? In 28:66 the news goes blind upon them, and they cannot ask one another. Ibn Kathir cites Mujahid that the proof will be hidden from them, so that, he adds, they cannot ask one another for help through their ties of kinship. Ma'arif al-Qur'an draws a conclusion from the whole passage: whoever chooses to follow those who lead him wrong, with clear arguments and the right road before him, has no excuse to offer. Into that silence comes 28:67.",
            "bn": "তারপর ২৮:৬৫ আয়াতে দ্বিতীয় প্রশ্ন: রাসূলদের তোমরা কী জবাব দিয়েছিলে? ২৮:৬৬ আয়াতে সব খবর তাদের কাছে অন্ধকার হয়ে যায়, একে অন্যকে জিজ্ঞেস করারও উপায় থাকে না। ইবন কাসীর মুজাহিদের কথা আনেন: প্রমাণ তাদের কাছ থেকে আড়াল হয়ে যাবে। তিনি যোগ করেন, তাই রক্তের সম্পর্কের দোহাই দিয়ে তারা একে অন্যের কাছে সাহায্যও চাইতে পারবে না। মাআরিফুল কুরআন গোটা অংশ থেকে একটি সিদ্ধান্ত টানে। সামনে স্পষ্ট দলিল আর সঠিক পথ থাকার পরও যে নিজের ইচ্ছায় পথভ্রষ্টকারীদের পেছনে চলে, তার দেওয়ার মতো কোনো অজুহাত নেই। এই নীরবতার ভেতরেই আসে ২৮:৬৭।"
          }
        ]
      },
      {
        "h": {
          "en": "Repented Back in the World",
          "bn": "তওবা হয়েছিল দুনিয়াতেই"
        },
        "p": [
          {
            "en": "Fa-amma: but as for. The particle marks a turn, and here it sets one person apart from the whole crowd of 28:62 to 28:66. Man taba wa amana wa 'amila salihan: one who repented, believed and did righteous work. All three verbs are in the past tense, while the verse is still standing on the Day it has been describing. Ibn Kathir settles where each half belongs. The repenting, believing and doing, he says, were in this world, fi ad-dunya; the success he places on the Day of Resurrection.",
            "bn": "ফাআম্মা: তবে যে। শব্দটি মোড় ঘোরায়, আর এখানে ২৮:৬২ থেকে ২৮:৬৬ পর্যন্ত গোটা ভিড় থেকে একজন মানুষকে আলাদা করে দাঁড় করায়। মান তাবা ওয়া আমানা ওয়া আমিলা সালিহা: যে তওবা করেছিল, ঈমান এনেছিল আর সৎকাজ করেছিল। তিনটি ক্রিয়াই অতীত কালের, অথচ আয়াতটি তখনও দাঁড়িয়ে আছে সেই দিনে, যার বর্ণনা চলছিল। কোন অংশ কোথায়, ইবন কাসীর তা স্পষ্ট করে দেন। তাঁর ভাষায় তওবা, ঈমান আর আমল ছিল এই দুনিয়ায়, ফিদ দুনইয়া। আর সাফল্যকে তিনি রাখেন কিয়ামতের দিনে।"
          },
          {
            "en": "That reading makes the verse a report from the far side. Those standing in the scene have no more time to repent; their answers have gone dark. The one who is saved there is the one who had already turned, back in the life where turning was possible. As-Sa'di frames the link from the other direction: having mentioned how creation will be questioned about what they worshipped and about their messengers, Allah mentions the road by which a servant is rescued from His punishment. The question of 28:65 has an answer, and it is lived before the Day.",
            "bn": "এভাবে পড়লে আয়াতটি হয়ে যায় ওপারের এক খবর। দৃশ্যে যারা দাঁড়িয়ে, তওবার সময় তাদের ফুরিয়ে গেছে, তাদের জবাবও অন্ধকারে হারিয়েছে। সেখানে যে রক্ষা পায়, সে আগেই ফিরে এসেছিল, সেই জীবনে, যেখানে ফেরা সম্ভব ছিল। সা'দী একই যোগসূত্র দেখান অন্য দিক থেকে। সৃষ্টিকে তাদের মাবুদ আর তাদের রাসূলদের নিয়ে প্রশ্ন করা হবে, এ কথা বলার পর আল্লাহ সেই পথের কথা বলেছেন, যে পথে বান্দা তাঁর আযাব থেকে বাঁচে। ২৮:৬৫ আয়াতের প্রশ্নের একটা জবাব আছে। সে জবাব ওই দিনের আগেই জীবন দিয়ে দিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning From Partners and Sins",
          "bn": "শরীক ও গুনাহ থেকে ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari reads man taba as an idolater who repented, and he unfolds the word in a chain of verbs. He turned, anaba, and came back to the truth; he made divinity sincerely Allah's; he singled Allah out for worship and associated nothing in that worship. For at-Tabari the repentance here is first of all a change in whom the heart worships: what had been divided among partners is gathered onto Allah alone. That fits the scene, since the question just put to the crowd was where are My partners.",
            "bn": "তাবারী মান তাবা-কে পড়েন এভাবে: মুশরিকদের মধ্যে যে তওবা করেছে। তারপর শব্দটিকে তিনি খুলে দেখান একের পর এক ক্রিয়া দিয়ে। সে ফিরে এসেছে, আনাবা, আর হকের দিকে প্রত্যাবর্তন করেছে। উলূহিয়্যাতকে খাঁটিভাবে আল্লাহর জন্য করেছে। ইবাদত কেবল তাঁরই জন্য রেখেছে, তাতে কাউকে শরীক করেনি। তাবারীর কাছে এখানে তওবা মানে আগে অন্তরের মাবুদ বদলানো। যে ইবাদত অনেক শরীকের মধ্যে ভাগ হয়ে ছিল, তা এক আল্লাহর দিকে জড়ো হয়। দৃশ্যের সঙ্গে এ পাঠ মিলে যায়, কারণ ভিড়কে এইমাত্র জিজ্ঞেস করা হয়েছে, আমার শরীকেরা কোথায়?"
          },
          {
            "en": "Al-Qurtubi is briefer: taba means from shirk. The Muyassar reads the same context, saying whoever repented from among the idolaters and made his worship sincerely Allah's. So three of the commentators fetched for this verse read the repentance through the people of 28:62, those who had called on partners besides Allah. The verse itself names no group. It says only man, whoever, and lets the scene supply the case nearest to hand, without closing the word to anyone else.",
            "bn": "কুরতুবী আরও সংক্ষেপে বলেন: তাবা মানে শিরক থেকে তওবা। মুয়াসসারও একই প্রসঙ্গ ধরে। তার ভাষায়, মুশরিকদের মধ্যে যে তওবা করেছে আর ইবাদতকে খাঁটিভাবে আল্লাহর জন্য করেছে। তাহলে এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার তিনটিই তওবাকে পড়ছে ২৮:৬২ আয়াতের লোকদের দিক থেকে, যারা আল্লাহ ছাড়া শরীকদের ডাকত। আয়াত নিজে কোনো দলের নাম নেয় না। সে শুধু বলে মান, যে-ই হোক। দৃশ্য হাতের কাছের উদাহরণটা জুগিয়ে দেয়, কিন্তু শব্দটিকে আর কারও জন্য বন্ধ করে না।"
          },
          {
            "en": "As-Sa'di widens the field. He describes the person saved as marked by repentance from shirk and from sins, al-ma'asi. This is not a dispute with the others, since none of them says sins are left out; it is a difference of emphasis. At-Tabari, al-Qurtubi and the Muyassar stay with the case the context presents, and as-Sa'di draws out the rule for every servant. Read together, they leave no one outside the verse: the idolater who turns to the worship of Allah alone, and the believer who turns back from a sin.",
            "bn": "সা'দী ক্ষেত্রটা আরও বড় করেন। তাঁর বর্ণনায় যে রক্ষা পায়, তার পরিচয় শিরক থেকে তওবা এবং গুনাহ থেকেও তওবা, আল-মাআসী। এটা অন্যদের সঙ্গে বিরোধ নয়, কারণ তাঁদের কেউই বলেননি যে গুনাহ এর বাইরে। পার্থক্যটা জোর দেওয়ার জায়গায়। তাবারী, কুরতুবী আর মুয়াসসার প্রসঙ্গ যে উদাহরণ সামনে আনে, তার সঙ্গেই থাকেন। আর সা'দী সেখান থেকে প্রত্যেক বান্দার জন্য নিয়মটা বের করে আনেন। একসঙ্গে পড়লে আয়াতের বাইরে কেউ থাকে না। শিরক ছেড়ে এক আল্লাহর ইবাদতে ফেরা মানুষও এর ভেতরে, গুনাহ থেকে ফেরা মুমিনও।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Takes a Shape",
          "bn": "যে ঈমান আকার নেয়"
        },
        "p": [
          {
            "en": "Amana, he believed. At-Tabari glosses it as affirming his Prophet Muhammad ﷺ, and al-Qurtubi with the single word saddaqa, he affirmed as true. As-Sa'di divides it in two: he believed in Allah and so worshipped Him, and he believed in His messengers and so affirmed them. That pairing mirrors the two questions as-Sa'di names before it. The first, in 28:62, was about whom they worshipped; the second, in 28:65, was about how they answered the messengers. The believer of this verse has an answer to each.",
            "bn": "আমানা, সে ঈমান এনেছে। তাবারীর ব্যাখ্যায় এর মানে তার নবী মুহাম্মাদ ﷺ-কে সত্য বলে মেনে নেওয়া। কুরতুবী বলেন এক শব্দে: সাদ্দাকা, সে সত্য বলে মেনেছে। সা'দী একে দুই ভাগে দেখান। সে আল্লাহর উপর ঈমান এনেছে, তাই তাঁর ইবাদত করেছে। তাঁর রাসূলদের উপর ঈমান এনেছে, তাই তাঁদের সত্য বলে মেনেছে। এই জোড়া সা'দীর আগে উল্লেখ করা দুই প্রশ্নের সঙ্গে মিলে যায়। ২৮:৬২ আয়াতের প্রশ্ন ছিল, তারা কার ইবাদত করত। ২৮:৬৫ আয়াতের প্রশ্ন ছিল, রাসূলদের তারা কী জবাব দিয়েছিল। এ আয়াতের মুমিনের কাছে দুটোরই জবাব আছে।"
          },
          {
            "en": "'Amila salihan, he did righteous work. At-Tabari: he acted on what Allah commanded him to do in His Book and on the tongue of His Messenger. The Muyassar: he did what Allah and His Messenger commanded. Al-Qurtubi gives it two layers, that he performed the obligations and did much of the voluntary. As-Sa'di adds a condition of manner, that the work be done following the messengers. Between them they measure a good deed not by how it feels to the doer, but by what the revelation asked for, done the way the Messenger did it.",
            "bn": "আমিলা সালিহা, সে সৎকাজ করেছে। তাবারী বলেন, আল্লাহ তাঁর কিতাবে এবং তাঁর রাসূলের মুখে যা করতে আদেশ দিয়েছেন, সে তা করেছে। মুয়াসসার বলে, আল্লাহ ও তাঁর রাসূল যা আদেশ করেছেন, সে তা পালন করেছে। কুরতুবী এতে দুটি স্তর দেখান: সে ফরযগুলো আদায় করেছে, আর নফল করেছে বেশি বেশি। সা'দী জুড়ে দেন পদ্ধতির শর্ত। আমলটা হতে হবে রাসূলদের অনুসরণ করে। সব মিলিয়ে তাঁরা নেক আমল মাপেন করনেওয়ালার ভালো লাগা দিয়ে নয়। মাপকাঠি হলো ওহী যা চেয়েছে, আর রাসূল যেভাবে করেছেন সেভাবে করা।"
          },
          {
            "en": "The three also come in an order. Repentance clears the ground, faith is what stands on it, and work is how that faith shows in a life. The verse offers none of them as a stand-in for the others, and the commentators read them as one description of one person. As-Sa'di says so outright at the end of his comment: the success belongs to whoever gathers these traits, and there is no road to it without them. A repentance with no faith behind it, or a faith that never reaches the hands, is not the whole of what the verse describes.",
            "bn": "তিনটি আসে একটা ক্রমে। তওবা জমি পরিষ্কার করে, ঈমান সেই জমিতে দাঁড়ায়, আর আমল দেখায় সেই ঈমান জীবনে কেমন চেহারা নিয়েছে। আয়াত কোনোটিকে অন্যটির বদলি হিসেবে দেয়নি, আর তাফসীরকারেরা তিনটিকে পড়েন একই মানুষের একটি বর্ণনা হিসেবে। সা'দী তাঁর আলোচনার শেষে কথাটা সোজাসুজি বলেন। সাফল্য তার, যে এই গুণগুলো একসঙ্গে জোগাড় করে, আর এগুলো ছাড়া সাফল্যে পৌঁছানোর কোনো পথ নেই। পেছনে ঈমান নেই এমন তওবা, কিংবা হাত পর্যন্ত পৌঁছায় না এমন ঈমান, আয়াতের পুরো ছবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Perhaps That Binds",
          "bn": "আশার শব্দে পাকা ওয়াদা"
        },
        "p": [
          {
            "en": "Fa-'asa an yakuna min al-muflihin: then perhaps he will be among the successful. In ordinary speech 'asa voices a hope, and the translations this app shows keep that surface. The Bengali reads asha kara jay, it may be hoped. The English adds a bracket: it is expected, that is, promised by Allah. That bracket agrees with the commentators. Three of them, in the texts fetched for this verse, say the same thing in nearly the same words, and they state it as a rule about the word whenever Allah is the one who says it.",
            "bn": "ফাআসা আঁই ইয়াকূনা মিনাল মুফলিহীন: আশা করা যায় সে সফলদের অন্তর্ভুক্ত হবে। সাধারণ কথায় আসা শব্দটি আশা প্রকাশ করে, আর এই অ্যাপে দেখানো অনুবাদগুলো সেই বাইরের অর্থটাই রেখেছে। বাংলায় আছে, আশা করা যায়। ইংরেজি অনুবাদ বন্ধনীতে যোগ করেছে: প্রত্যাশিত, অর্থাৎ আল্লাহর প্রতিশ্রুত। বন্ধনীর কথাটা তাফসীরকারদের সঙ্গে মিলে যায়। এ আয়াতের জন্য যে লেখাগুলো দেখা হয়েছে, তাতে তিনজন প্রায় একই ভাষায় একই কথা বলেন। আর তাঁরা কথাটা বলেন শব্দটির একটি নিয়ম হিসেবে, যখনই বক্তা স্বয়ং আল্লাহ।"
          },
          {
            "en": "At-Tabari closes his comment with it: 'asa min Allah wajib, perhaps from Allah is binding. Al-Qurtubi writes 'asa min Allah wajiba, in the same sense. Ibn Kathir uses a near synonym, mujiba, and gives the ground: this will come to pass by Allah's grace and favour, la mahala, without fail. His abridged English puts it that the word, used of Allah, implies the thing described will inevitably come to pass. The certainty does not rest on the weight of the deed. Ibn Kathir rests it on Allah's fadl and mann, His grace and His gift.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন এ কথা দিয়ে: আসা মিনাল্লাহি ওয়াজিব, আল্লাহর পক্ষ থেকে আসা মানে অবধারিত। কুরতুবীও লেখেন আসা মিনাল্লাহি ওয়াজিবা, একই অর্থে। ইবন কাসীর কাছাকাছি একটি শব্দ ব্যবহার করেন, মূজিবা, আর কারণও বলে দেন। এটা ঘটবেই আল্লাহর অনুগ্রহ ও দানে, লা মাহালা, কোনো সন্দেহ ছাড়াই। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, আল্লাহর বেলায় শব্দটি বোঝায় যে বর্ণিত বিষয় অবশ্যই ঘটবে। নিশ্চয়তাটা আমলের ওজনের উপর দাঁড়িয়ে নেই। ইবন কাসীর একে দাঁড় করান আল্লাহর ফযল আর মান্নের উপর, তাঁর অনুগ্রহ আর তাঁর দানের উপর।"
          },
          {
            "en": "Two of the commentators also leave the word out when they paraphrase. At-Tabari restates the clause as fa-huwa min al-munjihin, then he is among those who succeed, and the Muyassar writes fa-huwa min al-fa'izin, then he is among the winners. Neither keeps a perhaps in his own sentence. Because the rule is stated of 'asa from Allah in general, it reaches other verses too: 9:102, perhaps Allah will turn to them in forgiveness, and 66:8, perhaps your Lord will remove your misdeeds. Each is spoken of people who turn back to Him.",
            "bn": "দুজন তাফসীরকার নিজের ভাষায় কথাটা বলার সময় শব্দটাই বাদ দেন। তাবারী বাক্যটিকে বলেন এভাবে: ফাহুয়া মিনাল মুনজিহীন, তাহলে সে সফলকামদের একজন। মুয়াসসার লেখে: ফাহুয়া মিনাল ফাইযীন, তাহলে সে বিজয়ীদের একজন। কারও নিজের বাক্যে আশার শব্দটি নেই। নিয়মটি যেহেতু আল্লাহর পক্ষ থেকে আসা সম্পর্কে সাধারণভাবে বলা, তাই অন্য আয়াতেও তা খাটে। যেমন ৯:১০২, আশা করা যায় আল্লাহ তাদের তওবা কবুল করবেন। আর ৬৬:৮, আশা করা যায় তোমাদের রব তোমাদের গুনাহগুলো মুছে দেবেন। দুটিই বলা হয়েছে এমন মানুষদের নিয়ে, যারা তাঁর দিকে ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gaining the Sought, Spared the Feared",
          "bn": "চাওয়া পাওয়া, ভয় থেকে মুক্তি"
        },
        "p": [
          {
            "en": "Al-muflihun, the successful, gathers several glosses. At-Tabari calls them al-munjihin, those whose effort comes good, who attain what they sought from Allah, and who dwell for ever in His gardens. Al-Qurtubi: those who win happiness, al-fa'izin bi-s-sa'ada. Al-Baghawi in two words: as-su'ada' an-najin, the happy and the saved. As-Sa'di pairs a gain with an escape: an-najihin bi-l-matlub, an-najin min al-marhub, those who reach what is sought and are rescued from what is feared. Success here has two faces, something gained and something escaped.",
            "bn": "আল-মুফলিহূন, সফলকামেরা। শব্দটির কয়েকটি ব্যাখ্যা পাওয়া যায়। তাবারী তাদের বলেন আল-মুনজিহীন, যাদের চেষ্টা সফল হয়েছে, আল্লাহর কাছে যা চেয়েছিল তা পেয়েছে, আর যারা চিরকাল থাকবে তাঁর জান্নাতে। কুরতুবীর ভাষায়, যারা সৌভাগ্য লাভ করেছে, আল-ফাইযীনা বিস সাআদাহ। বাগাভী বলেন দুই শব্দে: আস-সুআদা আন-নাজীন, সৌভাগ্যবান ও মুক্তিপ্রাপ্ত। সা'দী একটি প্রাপ্তির পাশে একটি মুক্তি রাখেন: আন-নাজিহীনা বিল মাতলূব, আন-নাজীনা মিনাল মারহূব। অর্থাৎ যারা কাঙ্ক্ষিত জিনিস পেয়েছে আর ভয়ের জিনিস থেকে বেঁচেছে। সাফল্যের তাই দুটি দিক: কিছু পাওয়া, আর কিছু থেকে রক্ষা।"
          },
          {
            "en": "On when the success falls, two of the fetched texts differ. Ibn Kathir, as already seen, places it on the Day of Resurrection: the deeds in this world, the success then. The Muyassar says the one who repents is among the winners fi ad-darayn, in both abodes, this world and the next. Both readings are in the texts, and this article leaves them side by side. In the scene the verse closes, the Day is plainly in view; the Muyassar's phrase lets the success reach back into the life where the repentance was made.",
            "bn": "সাফল্য কখন মিলবে, এ নিয়ে দেখা দুটি লেখা আলাদা কথা বলে। ইবন কাসীর, আগেই দেখা গেছে, একে রাখেন কিয়ামতের দিনে: আমল দুনিয়ায়, সাফল্য তখন। মুয়াসসার বলে, তওবাকারী বিজয়ীদের একজন ফিদ দারাইন, দুই জগতেই, এই দুনিয়ায় এবং আখিরাতে। দুই পাঠই লেখায় আছে, আর এই প্রবন্ধ দুটিকে পাশাপাশি রেখে দেয়। আয়াত যে দৃশ্যের ইতি টানে, সেখানে কিয়ামতের দিনটি স্পষ্টভাবে চোখের সামনে। আর মুয়াসসারের কথাটি সাফল্যকে পৌঁছে দেয় সেই জীবন পর্যন্ত, যেখানে তওবাটা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception Heard Elsewhere",
          "bn": "অন্য সূরাতেও একই ব্যতিক্রম"
        },
        "p": [
          {
            "en": "The same three verbs, in the same order, stand elsewhere in the Qur'an, and each time right after a picture of loss. In 19:60, after successors who neglected prayer and pursued desires, comes illa man taba wa amana wa 'amila salihan: except one who repents, believes and does righteousness, for those will enter Paradise. In 25:70, after grave sins and a punishment multiplied, the same exception opens again, and Allah will replace their evil deeds with good. In 20:82 Allah says of Himself: I am the Perpetual Forgiver of whoever repents, believes and does righteousness.",
            "bn": "একই তিনটি ক্রিয়া, একই ক্রমে, কুরআনের অন্য জায়গাতেও আছে, আর প্রতিবারই ক্ষতির একটি ছবির ঠিক পরে। ১৯:৬০ আয়াতে, যে উত্তরসূরিরা নামায নষ্ট করেছিল আর প্রবৃত্তির পেছনে ছুটেছিল তাদের কথার পর আসে: ইল্লা মান তাবা ওয়া আমানা ওয়া আমিলা সালিহা। তবে যে তওবা করে, ঈমান আনে আর সৎকাজ করে, তারা জান্নাতে প্রবেশ করবে। ২৫:৭০ আয়াতে বড় বড় গুনাহ আর দ্বিগুণ শাস্তির কথার পর একই ব্যতিক্রম আবার খোলে, আর আল্লাহ তাদের মন্দগুলোকে নেকিতে বদলে দেবেন। ২০:৮২ আয়াতে আল্লাহ নিজের সম্পর্কে বলেন: যে তওবা করে, ঈমান আনে আর সৎকাজ করে, আমি তার জন্য অতি ক্ষমাশীল।"
          },
          {
            "en": "None of the commentators fetched for this verse attaches a hadith to it. A general narration on the open door of repentance, not tied to this verse, is in Sahih Muslim (2759), from Abu Musa, from the Prophet ﷺ: Allah, Mighty and Majestic, stretches out His hand by night so that the one who did wrong by day may repent, and stretches out His hand by day so that the one who did wrong by night may repent, until the sun rises from where it sets. Muslim placed it in his Sahih.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তওবার খোলা দরজা নিয়ে একটি সাধারণ বর্ণনা আছে সহীহ মুসলিমে (২৭৫৯), যা এ আয়াতের সঙ্গে বাঁধা নয়। আবু মূসা (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: মহান ও মহিমাময় আল্লাহ রাতে তাঁর হাত প্রসারিত করেন, যাতে দিনে যে অন্যায় করেছে সে তওবা করে। আর দিনে তাঁর হাত প্রসারিত করেন, যাতে রাতে যে অন্যায় করেছে সে তওবা করে। এভাবে চলবে যতক্ষণ না সূর্য তার অস্ত যাওয়ার দিক থেকে উদিত হয়। ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Present Tense for Us",
          "bn": "আমাদের জন্য সময় এখনো আছে"
        },
        "p": [
          {
            "en": "The verse is spoken inside a scene about idolaters on the Day of Resurrection, and it describes what that scene describes. It names no one living. It gives no one a licence to point at a person or a community today and place them in the crowd of 28:62, or to say of anyone that the door has shut on them. While a person is alive, the past-tense verbs of this verse still lie ahead of them. Whoever repents, believes and does good is the person the verse promises, whatever he or she was before.",
            "bn": "আয়াতটি বলা হয়েছে কিয়ামতের দিনের মুশরিকদের এক দৃশ্যের ভেতরে, আর দৃশ্যটি যা বর্ণনা করে, আয়াতও তা-ই বর্ণনা করে। জীবিত কারও নাম এতে নেই। আজ কোনো মানুষ বা কোনো সম্প্রদায়ের দিকে আঙুল তুলে তাদের ২৮:৬২ আয়াতের ভিড়ে দাঁড় করানোর অনুমতি এ আয়াত কাউকে দেয় না। কারও সম্পর্কে দরজা বন্ধ হয়ে গেছে, এ কথা বলারও অনুমতি দেয় না। মানুষ যতদিন বেঁচে আছে, এ আয়াতের অতীত কালের ক্রিয়াগুলো তার জন্য এখনো সামনে পড়ে আছে। আগে সে যা-ই থাকুক, যে তওবা করে, ঈমান আনে আর সৎকাজ করে, আয়াতের ওয়াদা তারই জন্য।"
          },
          {
            "en": "The verse also guards against the opposite mistake. As-Sa'di's closing line, that there is no road to success without these things, leaves no room for leaning on family or name, the ties of kinship that, in Ibn Kathir's reading of 28:66, bring no help on that Day. What it asks is within anyone's reach: to turn, to believe, to do the good the Messenger showed. Allah's perhaps, as the commentators read it, is a promise. The time to take it up is now, before the questions of 28:62 and 28:65 are asked.",
            "bn": "আয়াত উল্টো দিকের ভুল থেকেও সাবধান করে। সা'দীর শেষ কথা, এগুলো ছাড়া সাফল্যের কোনো পথ নেই, বংশ বা নামের উপর ভরসা করার জায়গা রাখে না। ইবন কাসীরের ২৮:৬৬ আয়াতের ব্যাখ্যায় সেই আত্মীয়তার বন্ধনও ওই দিন কোনো কাজে আসে না। আয়াত যা চায়, তা সবার নাগালের মধ্যে: ফিরে আসা, ঈমান আনা, আর রাসূল যে নেক আমল দেখিয়েছেন তা করা। তাফসীরকারদের পাঠে আল্লাহর আশার শব্দটি আসলে ওয়াদা। সেটা লুফে নেওয়ার সময় এখনই, ২৮:৬২ আর ২৮:৬৫ আয়াতের প্রশ্নগুলো আসার আগে।"
          }
        ]
      }
    ]
  },
  "28:70": {
    "sections": [
      {
        "h": {
          "en": "A Creed Amid the Reckoning",
          "bn": "হিসাবের মাঝে এক আকীদা"
        },
        "p": [
          {
            "en": "Surah al-Qasas has been walking through the Day of Resurrection. In 28:65 Allah calls the deniers and asks what answer they gave the messengers; in 28:66 their arguments go dark and they cannot even question one another; in 28:68 and 28:69 the Lord who creates and chooses is also the Lord who knows what every chest conceals. Then, set into the middle of that scene, comes 28:70, a verse that reads almost entirely as creed, a plain statement of who this Judge actually is.",
            "bn": "সূরা আল-কাসাস তখন কিয়ামতের দিনটা ধরে এগোচ্ছে। ২৮:৬৫ আয়াতে আল্লাহ অস্বীকারকারীদের ডেকে জিজ্ঞেস করেন, রাসূলদের তারা কী জবাব দিয়েছিল। ২৮:৬৬ আয়াতে তাদের যুক্তি অন্ধকার হয়ে যায়, একে অন্যকে জিজ্ঞেস করার পথও থাকে না। ২৮:৬৮ ও ২৮:৬৯ আয়াতে যিনি যা ইচ্ছে সৃষ্টি করেন ও মনোনীত করেন, তিনিই আবার জানেন প্রতিটি বুক কী লুকিয়ে রাখে। সেই দৃশ্যের ঠিক মাঝখানে আসে ২৮:৭০, প্রায় পুরোটাই আকীদার একটি আয়াত, এই বিচারক আসলে কে তার সোজা ঘোষণা।"
          },
          {
            "en": "Four clauses carry it. He is Allah, and there is no deity except Him. To Him belongs all praise, in the first life and in the Hereafter. His is the decision. And to Him you will be returned. This article keeps to these four and does not run ahead into the night-and-day argument of 28:71 and 28:72, or the account of Qarun that opens at 28:76. The question here is narrower: what is being affirmed, and why here.",
            "bn": "চারটি বাক্য আয়াতটিকে বহন করে। তিনিই আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই। সমস্ত প্রশংসা তাঁরই, এই প্রথম জীবনে আর আখিরাতে। বিধান তাঁরই। আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। এই লেখা এই চারটি কথার মধ্যেই থাকবে, ২৮:৭১ ও ২৮:৭২ আয়াতের রাত-দিনের যুক্তিতে কিংবা ২৮:৭৬ আয়াত থেকে শুরু হওয়া কারূনের ঘটনায় ছুটে যাবে না। এখানকার প্রশ্নটা ছোট। কী ঘোষণা করা হচ্ছে, আর কেন এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "He Alone, No Other",
          "bn": "তিনি একাই, আর কেউ নয়"
        },
        "p": [
          {
            "en": "Wa huwa Allahu la ilaha illa huwa: and He is Allah; there is no deity except Him. At-Tabari glosses it as the Worshipped One whom alone it is right to worship, with no other whose worship is permitted. Ibn Kathir reads the clause as His being alone in divinity, so that there is no object of worship besides Him, just as there is no Lord besides Him who creates and chooses. Al-Qurtubi calls Him the One singled out in oneness, and al-Muyassar, there is no deity in truth but Him.",
            "bn": "ওয়া হুয়াল্লাহু লা ইলাহা ইল্লা হুয়া: আর তিনিই আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই। তাবারী এর ব্যাখ্যায় বলেন, তিনিই সেই মাবুদ, কেবল যাঁরই ইবাদত করা সঠিক, যাঁকে ছাড়া আর কারও ইবাদত বৈধ নয়। ইবন কাসীর পড়েন, তিনি উলুহিয়াতে একক, তাই তিনি ছাড়া কোনো মাবুদ নেই, যেমন তিনি ছাড়া এমন কোনো রব নেই যিনি সৃষ্টি করেন ও মনোনীত করেন। কুরতুবী তাঁকে বলেন একত্বে একক, আর মুয়াসসার বলে, সত্যিকার অর্থে তিনিই একমাত্র মাবুদ।"
          },
          {
            "en": "That last link, in Ibn Kathir, reaches back two verses. In 28:68 the Lord creates what He wills and chooses; here that same Lord is the only one worthy of worship. The affirmation is not abstract. Just above, in 28:64, the partners that people called upon could not answer and could not help. The verse now names what the scene has already shown: the only one who answers, who creates, who judges, is the one deity there is, and worship aimed anywhere else lands nowhere.",
            "bn": "ইবন কাসীরের ওই শেষ যোগসূত্রটি দুই আয়াত পেছনে পৌঁছায়। ২৮:৬৮ আয়াতে রব যা ইচ্ছে সৃষ্টি করেন ও মনোনীত করেন, আর এখানে সেই একই রবই একমাত্র ইবাদতের যোগ্য। ঘোষণাটি ফাঁকা কথা নয়। এর ঠিক উপরে, ২৮:৬৪ আয়াতে, মানুষ যাদের ডেকেছিল সেই শরীকরা সাড়া দিতে পারেনি, সাহায্যও করতে পারেনি। দৃশ্য যা আগেই দেখিয়ে দিয়েছে, আয়াত এবার তার নাম দেয়: যিনি সাড়া দেন, সৃষ্টি করেন, বিচার করেন, তিনিই একমাত্র ইলাহ, আর অন্য কোথাও মুখ ফেরানো ইবাদত কোথাও পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praised in Both Lives",
          "bn": "দুই জীবনেই তাঁর প্রশংসা"
        },
        "p": [
          {
            "en": "Lahu l-hamdu fi l-ula wa l-akhira: to Him belongs the praise in the first and the last. What are the first and the last? The dominant reading takes them as the two lives. At-Tabari glosses al-ula plainly as this world, al-dunya, paired with the Hereafter, al-akhira; al-Muyassar says the same, that the beautiful praise and the thanks are His in the world and in the world to come. On this reading the verse claims every honour a person could ever offer, in both the house they live in now and the one they are heading for.",
            "bn": "লাহুল হামদু ফিল উলা ওয়াল আখিরাহ: প্রথমে আর শেষে সমস্ত প্রশংসা তাঁরই। প্রথম আর শেষ মানে কী? প্রধান পাঠ এ দুটিকে দুই জীবন ধরে নেয়। তাবারী আল-উলা শব্দের সোজা অর্থ করেন এই দুনিয়া, আর তার সঙ্গে আখিরাত। মুয়াসসারও একই কথা বলে, দুনিয়া ও আখিরাতে সুন্দর প্রশংসা আর শুকরিয়া তাঁরই। এই পাঠে আয়াত দাবি করে মানুষের দেওয়ার মতো সব সম্মান, যে ঘরে সে এখন আছে আর যে ঘরের দিকে সে চলেছে, দুই জায়গাতেই।"
          },
          {
            "en": "A second reading widens the pair. Ibn Kathir does not stop at the two abodes; he glosses the clause as meaning that in everything He does He is the one praised, for His justice and His wisdom. Read that way, al-ula wa l-akhira reaches over the whole span of His acts, first and last, beginning and end. The two readings do not fight. Whether you measure by the two lives or by the sweep of all He does, the conclusion is al-Qurtubi's: all praises are due to Him alone.",
            "bn": "দ্বিতীয় একটি পাঠ জোড়াটিকে আরও বড় করে। ইবন কাসীর দুই ঘরে থেমে থাকেন না। তিনি ব্যাখ্যা করেন, তিনি যা-ই করেন তাতেই তিনিই প্রশংসিত, তাঁর ইনসাফ আর হিকমতের জন্য। এভাবে পড়লে আল-উলা ওয়াল আখিরাহ তাঁর সব কাজের গোটা বিস্তার জুড়ে পৌঁছায়, প্রথম ও শেষ, শুরু ও সমাপ্তি। দুই পাঠের মধ্যে ঝগড়া নেই। দুই জীবন দিয়ে মাপুন বা তাঁর সব কাজের বিস্তার দিয়ে, সিদ্ধান্ত কুরতুবীরই: সমস্ত প্রশংসা কেবল তাঁরই প্রাপ্য।"
          },
          {
            "en": "Al-Baghawi adds a human picture to the clause. His friends, he says, praise Him in this world, and they praise Him in the Hereafter, in the Garden. Praise here is not only His by right; it is something His servants actually do, and keep doing after death. The grateful tongue that says al-hamdu lillah in a narrow present is the same tongue that will say it in the open Hereafter. The habit begun now is the habit carried across.",
            "bn": "বাগাভী এ কথার সঙ্গে মানুষের জীবনের একটা ছবি জুড়ে দেন। তিনি বলেন, তাঁর প্রিয় বান্দারা দুনিয়াতে তাঁর প্রশংসা করে, আর আখিরাতে জান্নাতে গিয়েও তাঁর প্রশংসা করবে। তাহলে প্রশংসা শুধু হক হিসেবেই তাঁর নয়; তাঁর বান্দারা সত্যিই তা করে, মৃত্যুর পরও করে যায়। এই সংকীর্ণ বর্তমানে কৃতজ্ঞ যে জিহ্বা আলহামদুলিল্লাহ বলে, আখিরাতের খোলা প্রান্তরে সেই জিহ্বাই তা বলবে। যে অভ্যাস এখন শুরু হয়, সেটাই ওপারে সঙ্গে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Word Decides",
          "bn": "শেষ কথা যাঁর"
        },
        "p": [
          {
            "en": "Wa lahu l-hukm: and His is the decision. At-Tabari reads al-hukm as the judgement He passes between His creation; al-Qurtubi, that there is no ruling except His. Ibn Kathir sharpens the point: it is the decision that none can follow up or overturn, by His subduing power, His dominance, His wisdom and His mercy. A human verdict can be appealed, reversed, ignored; this verdict stands because whoever gives it holds all that the verdict touches. There is no higher court.",
            "bn": "ওয়া লাহুল হুকম: আর বিধান তাঁরই। তাবারী আল-হুকম বলতে বোঝেন সৃষ্টির মধ্যে তিনি যে ফয়সালা করেন। কুরতুবী বলেন, তাঁর ছাড়া আর কারও বিধান নেই। ইবন কাসীর কথাটা আরও ধারালো করেন: এ এমন ফয়সালা, যা কেউ পুনর্বিবেচনা করতে বা উল্টে দিতে পারে না, কারণ পেছনে আছে তাঁর পরাক্রম, তাঁর আধিপত্য, তাঁর হিকমত আর তাঁর রহমত। মানুষের রায়ের বিরুদ্ধে আপিল চলে, রায় উল্টে যায়, কেউ মানেও না। কিন্তু এই রায় টিকে থাকে, কারণ রায় যা কিছু ছুঁয়ে যায়, তার সবই রায়দাতার হাতে। এর উপরে আর কোনো আদালত নেই।"
          },
          {
            "en": "As-Sa'di opens the word into three. He is the Ruler in both abodes. In this world He rules by the decree of destiny, al-hukm al-qadari, whose trace is everything He has created and brought into being; and by the ruling of religion, al-hukm al-dini, whose trace is all the sacred law, its commands and its prohibitions. In the Hereafter He rules by His decree and by His recompense. One word, al-hukm, and it covers what exists, what is commanded, and how it all ends.",
            "bn": "সাদী শব্দটিকে তিন ভাগে খুলে দেখান। দুই জগতেই শাসক তিনি। দুনিয়ায় তিনি শাসন করেন তাকদিরের বিধান দিয়ে, আল-হুকম আল-কাদারি, যার ছাপ তাঁর সৃষ্টি করা ও অস্তিত্বে আনা সবকিছুতে; আর দীনের বিধান দিয়ে, আল-হুকম আদ-দীনি, যার ছাপ গোটা শরীয়ত, তার আদেশ আর নিষেধ। আখিরাতে তিনি শাসন করেন তাঁর ফয়সালা আর প্রতিদান দিয়ে। একটিমাত্র শব্দ, আল-হুকম, অথচ তাতে ধরা আছে যা কিছু অস্তিত্বে আছে, যা কিছু আদেশ করা হয়েছে, আর সবকিছুর শেষ পরিণতি।"
          },
          {
            "en": "Al-Baghawi reads al-hukm as the decisive judgement between creatures, and reports from Ibn Abbas a two-sided verdict: forgiveness decreed for the people of His obedience, wretchedness for the people of disobedience. This is worth placing carefully. The seal of the surah, 28:88, returns to His being the one to whom the judgement belongs as everything else perishes. Here, in the body of the surah, the same truth is planted as an affirmation among the living: His word already decides, in this world and the next, not only at the very end.",
            "bn": "বাগাভী আল-হুকম বলতে বোঝেন সৃষ্টির মধ্যে চূড়ান্ত ফয়সালা, আর ইবন আব্বাস (রাঃ) থেকে দুই দিকের এক রায় বর্ণনা করেন: তাঁর আনুগত্যকারীদের জন্য মাগফিরাত, আর নাফরমানদের জন্য দুর্ভাগ্য। কথাটা সাবধানে জায়গামতো রাখা দরকার। সূরার শেষ আয়াত ২৮:৮৮ আবার ফিরে আসে এই সত্যে: সবকিছু ধ্বংস হয়ে যাবে, আর ফয়সালা থাকবে কেবল তাঁরই। আর এখানে, সূরার মাঝখানে, সেই একই সত্য জীবিত মানুষদের সামনে এক ঘোষণা হিসেবে রাখা হয়েছে: তাঁর কথাই এখন ফয়সালা করে, দুনিয়াতেও, আখিরাতেও, কেবল একদম শেষে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Everyone Comes Back",
          "bn": "সবাই ফিরে আসবে তাঁরই কাছে"
        },
        "p": [
          {
            "en": "Wa ilayhi turja'un: and to Him you will be returned. At-Tabari reads it as the return after death, where He judges between you with truth. Al-Muyassar says you are brought back to Him after your death for the reckoning and the recompense. The verb is passive and plural: it is not a journey you choose or a destination you negotiate. Everyone addressed in the scene, denier and believer alike, is carried back to the same place, and the One they return to is the One who has just been named.",
            "bn": "ওয়া ইলাইহি তুরজাউন: আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। তাবারী এটি পড়েন মৃত্যুর পরের ফেরা হিসেবে, যেখানে তিনি তোমাদের মধ্যে সত্য দিয়ে ফয়সালা করবেন। মুয়াসসার বলে, মৃত্যুর পর হিসাব আর প্রতিদানের জন্য তোমাদের তাঁর কাছেই ফিরিয়ে আনা হবে। ক্রিয়াটি কর্মবাচ্য আর বহুবচন। এটা নিজের বেছে নেওয়া সফর নয়, দরদাম করার কোনো গন্তব্যও নয়। দৃশ্যে যাদের সম্বোধন করা হয়েছে, অস্বীকারকারী আর মুমিন সবাইকে, একই জায়গায় ফিরিয়ে আনা হয়, আর যাঁর কাছে তারা ফেরে তিনিই এইমাত্র নাম-নেওয়া সেই সত্তা।"
          },
          {
            "en": "Ibn Kathir joins the return to the judging. All of you, on the Day of Resurrection, and He will repay every worker for his work, good and evil, and not one hidden thing among their deeds escapes Him. That clause reaches back to 28:69, where the Lord knows what their chests conceal and what they declare. Nothing is filed away unseen. As-Sa'di closes the same loop: He will recompense each of you for his deed, of good and of evil. The return is not an ending; it is an accounting.",
            "bn": "ইবন কাসীর ফেরাকে বিচারের সঙ্গে জুড়ে দেন: কিয়ামতের দিন তোমরা সবাই ফিরবে, আর তিনি প্রত্যেক আমলকারীকে তার আমলের প্রতিদান দেবেন, ভালো হোক বা মন্দ; তাদের আমলের একটি গোপন জিনিসও তাঁর কাছে লুকানো থাকে না। এ কথা ফিরে যায় ২৮:৬৯ আয়াতে, যেখানে রব জানেন তাদের বুক কী গোপন করে আর কী প্রকাশ করে। কিছুই চোখের আড়ালে তুলে রাখা হয় না। সাদীও একই বৃত্ত পূর্ণ করেন: তিনি তোমাদের প্রত্যেককে তার আমলের প্রতিদান দেবেন, ভালোর আর মন্দের। ফেরা কোনো সমাপ্তি নয়, ফেরা মানে হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Weighs Heaviest",
          "bn": "যে শব্দ পাল্লা ভারী করে"
        },
        "p": [
          {
            "en": "One sound narration ties this verse's praise to its return. Muslim records in his Sahih, from Abu Malik al-Ash'ari, that the Messenger of Allah ﷺ said: Cleanliness is half of faith, and al-hamdu lillah fills the scale, and subhan Allah and al-hamdu lillah fill up what is between the heavens and the earth, and prayer is a light, and charity is proof, and endurance is a brightness, and the Qur'an is a proof for you or against you. Every person goes out in the morning and sells his soul, setting it free or destroying it.",
            "bn": "একটি সহীহ হাদিস এই আয়াতের প্রশংসাকে তার শেষের ফেরার সঙ্গে জুড়ে দেয়। মুসলিম তাঁর সহীহ গ্রন্থে আবু মালিক আল-আশআরী (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: পবিত্রতা ঈমানের অর্ধেক। আলহামদুলিল্লাহ পাল্লা ভরে দেয়। সুবহানাল্লাহ আর আলহামদুলিল্লাহ আসমান-জমিনের মাঝের সবটুকু ভরে দেয়। সালাত আলো, সদকা প্রমাণ, ধৈর্য দীপ্তি। আর কুরআন হয় তোমার পক্ষে দলিল, নয়তো তোমার বিপক্ষে। প্রত্যেক মানুষ সকালে বের হয় আর নিজেকে বিক্রি করে; কেউ নিজেকে মুক্ত করে, কেউ ধ্বংস করে।"
          },
          {
            "en": "Hold that beside the verse. The praise that is His in the first life and the last, in 28:70, is the very word the hadith says fills the scale, and the scale is set up precisely at the return the verse ends on. So al-hamdu lillah is not a small politeness. It is weight laid up now, in al-ula, to be found waiting in al-akhira. Whoever keeps the word on his tongue is not only acknowledging a truth; he is sending something ahead to the place he is returning to.",
            "bn": "এবার এটা আয়াতের পাশে রাখুন। ২৮:৭০ আয়াতে যে প্রশংসা প্রথম জীবনে আর শেষ জীবনে তাঁরই, হাদিস বলছে সেই শব্দটাই পাল্লা ভরে দেয়। আর পাল্লা বসানো হবে ঠিক সেই ফেরার সময়, যেখানে এসে আয়াত শেষ হয়। তাই আলহামদুলিল্লাহ নিছক ভদ্রতার একটা কথা নয়। এ এমন ওজন, যা এখন, এই উলা-তে জমা হচ্ছে, আর আখিরাতে গিয়ে অপেক্ষায় পাওয়া যাবে। যে মুখে এই শব্দটা লেগে থাকে, সে শুধু একটা সত্য মেনে নিচ্ছে না; যেখানে সে ফিরছে, সেখানে আগেভাগে কিছু পাঠিয়ে রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Four Belong Together",
          "bn": "চারটি কথা কেন একসাথে"
        },
        "p": [
          {
            "en": "Set the four clauses against the verses around them and they stop looking like a list. The deities who could not answer in 28:64 are answered by there is no deity except Him. The Lord who creates and chooses in 28:68 is the Lord whose is the decision. The Lord who knows what chests conceal in 28:69 is the Lord to whom you are returned, where nothing concealed survives. The verse is not changing the subject; it is naming the One the whole Judgement scene has been circling.",
            "bn": "চারটি বাক্যকে আশপাশের আয়াতের পাশে রাখুন, তখন আর সেগুলোকে নিছক তালিকা মনে হবে না। ২৮:৬৪ আয়াতে যে উপাস্যরা সাড়া দিতে পারেনি, তাদের জবাব হলো: তিনি ছাড়া কোনো ইলাহ নেই। ২৮:৬৮ আয়াতে যিনি সৃষ্টি করেন ও মনোনীত করেন, বিধান তাঁরই। ২৮:৬৯ আয়াতে যিনি জানেন বুক কী গোপন করে, তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে, যেখানে কোনো গোপন কিছুই টেকে না। আয়াত প্রসঙ্গ বদলাচ্ছে না। গোটা কিয়ামতের দৃশ্য যাঁকে ঘিরে ঘুরছিল, আয়াত তাঁরই নাম নিচ্ছে।"
          },
          {
            "en": "The order has a shape as well. First the ground: He alone is God. Then the response that ground calls for: all praise is His. Then the authority that follows from it: His is the decision. Then the destination it all moves toward: to Him you return. Belief, worship, submission, and expectation, in four short phrases. A person who takes the first has somewhere to stand; a person who takes the last has somewhere to go; and the two praises, first and last, join the standing to the going.",
            "bn": "ক্রমটারও একটা গড়ন আছে। প্রথমে ভিত্তি, তিনিই একমাত্র ইলাহ। তারপর সেই ভিত্তি যে সাড়া চায়, সমস্ত প্রশংসা তাঁর। তারপর তা থেকে আসা কর্তৃত্ব, বিধান তাঁর। তারপর যে গন্তব্যের দিকে সবটা চলে, তাঁর কাছেই ফেরা। ঈমান, ইবাদত, আত্মসমর্পণ আর প্রত্যাশা, চারটি ছোট কথায়। যে প্রথমটি গ্রহণ করে তার দাঁড়ানোর জায়গা আছে, যে শেষটি গ্রহণ করে তার যাওয়ার জায়গা আছে, আর দুই প্রশংসা, প্রথম ও শেষ, দাঁড়ানোকে যাওয়ার সঙ্গে জুড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Now, For Then",
          "bn": "এখনকার প্রশংসা, সেদিনের জন্য"
        },
        "p": [
          {
            "en": "What does a verse of pure creed ask of an ordinary week? First, one direction. If there is no deity but Him, the heart that keeps a second address is divided against itself, and the verse asks for it back. Second, that praise travel. When something good arrives, al-hamd can stop at the hand that passed it over, or go up to the One whose it is in both lives. Third, a kind of rest: the decision is His, so a verdict that was never yours to give can be set down.",
            "bn": "খাঁটি আকীদার একটি আয়াত সাধারণ একটা সপ্তাহের কাছে কী চায়? প্রথমত, একটিমাত্র দিক। তিনি ছাড়া যদি কোনো ইলাহ না থাকে, তবে যে মন আরেকটা ঠিকানাও আঁকড়ে রাখে, সে নিজের ভেতরেই দুই ভাগ হয়ে যায়, আর আয়াত সেই মনকে ফেরত চায়। দ্বিতীয়ত, প্রশংসা যেন উপরে পৌঁছায়। ভালো কিছু এলে আলহামদ থেমে যেতে পারে যে হাত জিনিসটা এগিয়ে দিল সেখানেই, আবার উঠে যেতে পারে তাঁর কাছে, দুই জীবনেই প্রশংসা যাঁর। তৃতীয়ত, এক ধরনের স্বস্তি: বিধান তাঁর, তাই যে রায় দেওয়ার দায় কখনো আপনার ছিল না, তা নামিয়ে রাখা যায়।"
          },
          {
            "en": "And the return reframes the whole of it. This verse is not only a fact about a courtroom at the end of time; it is an affirmation set among the living, mid-surah, for people still choosing where to face. You are going back to Him. The praise offered now, in al-ula, is the praise that meets you in al-akhira; the decision accepted now is the decision you will stand under then. The creed in the middle of the scene is meant to be lived before it is confirmed.",
            "bn": "আর ফেরার কথাটা গোটা বিষয়কে নতুন করে দেখায়। এই আয়াত কেবল সময়ের শেষে বসা এক আদালতের খবর নয়। এ হলো সূরার মাঝখানে জীবিত মানুষদের সামনে রাখা এক ঘোষণা, তাদের জন্য, যারা এখনো ঠিক করছে কোন দিকে মুখ ফেরাবে। আপনি তাঁর কাছেই ফিরছেন। এখন, এই উলা-তে যে প্রশংসা করবেন, আখিরাতে সেই প্রশংসাই আপনার সামনে আসবে। এখন যে বিধান মেনে নেবেন, সেদিন সেই বিধানের নিচেই দাঁড়াবেন। দৃশ্যের মাঝখানের এই আকীদা জীবনে পালন করার জন্য, সেদিন তার সত্যতা চোখে দেখার আগেই।"
          }
        ]
      }
    ]
  },
  "28:72-73": {
    "sections": [
      {
        "h": {
          "en": "Two Questions Facing Each Other",
          "bn": "মুখোমুখি দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "Surah al-Qasas has just set out a creed in 28:70: He is Allah, there is no deity but Him, all praise and the decision are His, and to Him is the return. Two questions follow, built on one frame. Say: have you considered, if Allah made the night everlasting over you until the Day of Resurrection, what god besides Allah could bring you light? Will you not hear? That is 28:71. Then 28:72 turns the frame over: if He made the day everlasting, who could bring you a night to rest in? Will you not see?",
            "bn": "২৮:৭০ আয়াতে সূরা কাসাস সবে এক আকীদা ঘোষণা করেছে: তিনিই আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই, সব প্রশংসা আর ফয়সালা তাঁরই, আর তাঁর কাছেই সবাইকে ফিরে যেতে হবে। এরপর আসে দুটি প্রশ্ন, একই ছাঁচে গড়া। বলুন, তোমরা কি ভেবে দেখেছ, আল্লাহ যদি কিয়ামতের দিন পর্যন্ত তোমাদের উপর রাতকে স্থায়ী করে দেন, তবে আল্লাহ ছাড়া কোন ইলাহ তোমাদের আলো এনে দেবে? তবুও কি তোমরা শুনবে না? এ হলো ২৮:৭১। তারপর ২৮:৭২ ছাঁচটা উল্টে দেয়: তিনি যদি দিনকে স্থায়ী করে দেন, তবে কে তোমাদের এমন রাত এনে দেবে, যাতে তোমরা বিশ্রাম নিতে পার? তবুও কি তোমরা দেখবে না?"
          },
          {
            "en": "At-Tabari names the first hearers: say, O Muhammad, to the idolaters of your people. The argument was put to people who worshipped others beside Allah. It names no group living today, and its question reaches every reader who has slept through a night without a thought for who brought it. Then 28:73 stops asking and states the answer: out of His mercy He made for you the night and the day. The next verse, 28:74, returns to the Day when the partners are called for. None of the commentaries consulted for these two verses attaches a hadith to them.",
            "bn": "প্রথম শ্রোতা কারা, তাবারী তা বলে দেন: হে মুহাম্মাদ, আপনার কওমের মুশরিকদের বলুন। আল্লাহ যুক্তিটা রেখেছিলেন এমন লোকদের সামনে, যারা তাঁর পাশাপাশি অন্যদের ইবাদত করত। আজকের কোনো দলের নাম এ আয়াতে নেই। এর প্রশ্নটা বরং পৌঁছে যায় প্রত্যেক পাঠকের কাছে, যে পুরো একটা রাত ঘুমিয়ে কাটিয়েছে অথচ একবারও ভাবেনি রাতটা কে এনে দিল। তারপর ২৮:৭৩ প্রশ্ন থামিয়ে উত্তরটা বলে দেয়: তিনি নিজের রহমতে তোমাদের জন্য রাত ও দিন বানিয়েছেন। পরের আয়াত, ২৮:৭৪, আবার ফিরে যায় সেই দিনে, যেদিন শরিকদের ডাকা হবে। এ দুই আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এদের সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day With No Evening",
          "bn": "সন্ধ্যাহীন এক দিন"
        },
        "p": [
          {
            "en": "Sarmadan is the word that carries the weight. At-Tabari glosses it as lasting, with no night alongside it, ever. Al-Baghawi puts it in fewer words: with no night in it. The Muyassar renders it simply as lasting, and Ibn Kathir as lasting and continuous. The limit placed on it is the Day of Resurrection. Nobody is told the day would hold for a season or a year; it would hold for as long as this world does, with no evening anywhere in it.",
            "bn": "পুরো ভারটা বইছে একটি শব্দ: সারমাদান। তাবারী এর অর্থ করেন, স্থায়ী, যার সঙ্গে কখনোই কোনো রাত থাকবে না। বাগাভী আরও সংক্ষেপে বলেন: যাতে কোনো রাত নেই। মুয়াসসার শুধু বলে, স্থায়ী; আর ইবন কাসীর বলেন, স্থায়ী ও অবিরাম। এর সীমা টানা আছে কিয়ামতের দিনে। দিনটা এক মৌসুম বা এক বছর টিকবে, এমন কথা আয়াত বলে না। টিকবে যতদিন এ দুনিয়া টিকে থাকে, আর তার কোথাও কোনো সন্ধ্যা থাকবে না।"
          },
          {
            "en": "Ibn Kathir spells out what that would mean. Had the day been made lasting and continuous until the Day of Resurrection, it would harm people, and their bodies would tire and grow weary from so much movement and work. That, he says, is why the verse goes on to ask who could bring a night in which you rest. The abridged English Ibn Kathir reads the two verses together as a reminder that night and day are among the blessings of Allah and signs of His oneness, and gives the endless night of 28:71 its own harm: boredom and stress.",
            "bn": "এর মানে কী দাঁড়াত, ইবন কাসীর তা খুলে বলেন। দিনকে যদি কিয়ামত পর্যন্ত স্থায়ী ও অবিরাম করে দেওয়া হতো, তাতে মানুষের ক্ষতি হতো; এত চলাফেরা আর কাজের চাপে শরীর ক্লান্ত হয়ে অবসন্ন হয়ে পড়ত। তিনি বলেন, এ কারণেই আয়াত এরপর জিজ্ঞেস করে: কে এমন রাত এনে দেবে, যাতে তোমরা বিশ্রাম নেবে? তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুই আয়াতকে একসঙ্গে পড়ে, এ কথা মনে করাতে যে রাত ও দিন আল্লাহর নিয়ামত এবং তাঁর একত্বের নিদর্শন। সেখানে ২৮:৭১-এর অন্তহীন রাতেরও নিজস্ব ক্ষতি আছে: একঘেয়েমি আর মানসিক চাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Night to Settle In",
          "bn": "থিতু হওয়ার রাত"
        },
        "p": [
          {
            "en": "Man ilahun ghayru Llah: who is a god other than Allah? At-Tabari renders ilah as one who is worshipped, and sets it against the One to whom the worship of everything belongs. The question has an edge. If no other worshipped being can bring back the dark, then whatever worship it receives is spent on something that can deliver nothing. Ya'tikum bi-laylin taskununa fihi: bring you a night in which you would settle. At-Tabari and the Muyassar gloss taskununa as settling down and growing calm in it.",
            "bn": "মান ইলাহুন গাইরুল্লাহ: আল্লাহ ছাড়া কোন ইলাহ? তাবারী ইলাহ শব্দের অর্থ করেন মাবুদ, যার ইবাদত করা হয়। আর তাকে দাঁড় করান সেই সত্তার মুখোমুখি, সবকিছুর ইবাদত যাঁর প্রাপ্য। প্রশ্নটার একটা ধার আছে। অন্য কোনো মাবুদ যদি অন্ধকার ফিরিয়ে আনতে না পারে, তবে তার পেছনে যত ইবাদত খরচ হয়, সবই যায় এমন কিছুর কাছে, যার দেওয়ার কিছুই নেই। ইয়া'তীকুম বিলাইলিন তাসকুনূনা ফীহি: তোমাদের এমন রাত এনে দেবে, যাতে তোমরা থিতু হবে। তাবারী আর মুয়াসসার তাসকুনূনার অর্থ করেন, রাতে স্থির হয়ে শান্ত হয়ে যাওয়া।"
          },
          {
            "en": "Al-Qurtubi adds what the rest is from: you settle in it from fatigue. Ibn Kathir has you rest from your movements and your work. Ma'arif al-Qur'an notices a difference between the two verses. Here the night is named together with its benefit, rest. In 28:71 the light is asked for with no benefit attached, because, it says, the benefits of daylight are so many and so well known that listing them was not needed, while the darkness of night has no benefit besides giving rest to everything. So the night is named by its one gift.",
            "bn": "কুরতুবী যোগ করেন বিশ্রামটা কিসের থেকে: ক্লান্তি থেকে রাতে তোমরা স্থির হবে। ইবন কাসীরের ভাষায়, চলাফেরা আর কাজকর্ম থেকে তোমরা বিশ্রাম নেবে। মাআরিফুল কুরআন দুই আয়াতের মধ্যে একটা পার্থক্য খেয়াল করে। এখানে রাতের সঙ্গে তার উপকারের নামও এসেছে: বিশ্রাম। কিন্তু ২৮:৭১-এ আলো চাওয়া হয়েছে কোনো উপকারের উল্লেখ ছাড়াই। মাআরিফের ব্যাখ্যা, দিনের আলোর উপকার এত বেশি আর এত জানা যে সেগুলো গুনিয়ে বলার দরকার ছিল না। অথচ সবকিছুকে বিশ্রাম দেওয়া ছাড়া রাতের অন্ধকারের আর কোনো উপকার নেই। তাই রাতকে চেনানো হয়েছে তার একমাত্র দানের নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Eyes Are Asked",
          "bn": "চোখের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "A-fala tubsirun: will you not see? See what, the commentators ask, and they answer in more than one way. At-Tabari keeps the eyes literal: do you not see with your own eyes the alternation of night and day upon you, a mercy from Allah to you and a proof from Him against you? From that, he says, you would know that worship befits only the One who blessed you with it, and no other, the One who has the power by which He made the two differ. The Muyassar asks the same question about the eyes in plainer words.",
            "bn": "আফালা তুবসিরূন: তবুও কি তোমরা দেখবে না? কী দেখবে, তাফসীরকারেরা জিজ্ঞেস করেন, আর উত্তর দেন একাধিকভাবে। তাবারী চোখকে চোখের অর্থেই রাখেন। তোমরা কি নিজের চোখে দেখ না, তোমাদের উপর রাত আর দিন কেমন পালাক্রমে আসে? এ তোমাদের প্রতি আল্লাহর রহমত, আবার তোমাদের বিরুদ্ধে তাঁর দলিলও। তাবারী বলেন, এ থেকেই তোমরা বুঝতে পারতে যে ইবাদত কেবল তাঁরই প্রাপ্য, যিনি তোমাদের এ নিয়ামত দিয়েছেন, অন্য কারও নয়; যাঁর সেই ক্ষমতা আছে, যা দিয়ে তিনি দুটিকে আলাদা করেছেন। মুয়াসসারও চোখ নিয়ে একই প্রশ্ন তোলে, আরও সহজ কথায়।"
          },
          {
            "en": "Al-Qurtubi turns the seeing back on the hearers: will you not see the error you are in by worshipping other than Him? If you admit that none but He can bring night and day, then why do you associate partners with Him? Al-Baghawi gives the short form: will you not see the error you are upon. As-Sa'di widens it: will you not see the places of lesson and the sites of the signs, so that your inner sight is lit and you take the straight road. One reading looks up at the sky; the others look back at the one who is looking.",
            "bn": "কুরতুবী দেখার প্রশ্নটা ঘুরিয়ে দেন শ্রোতাদের নিজেদের দিকে: অন্যের ইবাদত করে তোমরা যে ভুলে আছ, তা কি দেখবে না? তোমরা যদি মেনে নাও যে রাত আর দিন আনার ক্ষমতা তিনি ছাড়া আর কারও নেই, তবে তাঁর সঙ্গে শরিক কর কেন? বাগাভী একই কথা ছোট করে বলেন: তোমরা যে ভুলের উপর আছ, তা কি দেখবে না? সা'দী পরিধিটা বাড়িয়ে দেন: শিক্ষা নেওয়ার জায়গা আর নিদর্শনের ক্ষেত্রগুলো কি দেখবে না, যাতে তোমাদের অন্তর্দৃষ্টি আলোকিত হয় আর তোমরা সরল পথে চল? এক পাঠ চোখ তোলে আকাশের দিকে; বাকিগুলো ফিরে তাকায় যে দেখছে, তার নিজের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing by Night, Sight by Day",
          "bn": "রাতে কান, দিনে চোখ"
        },
        "p": [
          {
            "en": "Why does the endless night close with will you not hear, and the endless day with will you not see? Two answers are on record, and they reason from different sides. As-Sa'di says it is because the power of hearing is stronger at night than the power of sight, and by day the reverse. In the dark you hear what you cannot see. On 28:71 he also says what the hearing should be: hearing the admonitions and signs of Allah with understanding, acceptance and compliance. On his reading, each closing word suits the hour it describes.",
            "bn": "অন্তহীন রাতের আয়াত কেন শেষ হয় 'তবুও কি তোমরা শুনবে না' দিয়ে, আর অন্তহীন দিনের আয়াত 'তবুও কি তোমরা দেখবে না' দিয়ে? দুটি উত্তর পাওয়া যায়, আর দুটির যুক্তি দুই দিক থেকে আসে। সা'দী বলেন, কারণ রাতে শোনার শক্তি দেখার শক্তির চেয়ে বেশি কাজ করে, আর দিনে ঠিক উল্টো। অন্ধকারে যা দেখা যায় না, তা শোনা যায়। ২৮:৭১ প্রসঙ্গে তিনি এটাও বলেন, শোনাটা কেমন হওয়া চাই: আল্লাহর উপদেশ আর নিদর্শন এমনভাবে শোনা, যাতে বোঝা থাকে, কবুল থাকে, মেনে চলা থাকে। তাঁর পাঠে প্রতিটি শেষ শব্দ যে সময়ের ছবি আঁকে, তার সঙ্গেই মানানসই।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Mazhari, reasons from the benefits instead. The benefits of the day are so many that they cannot be seen, only heard of, so the verse about bringing back the light closes with hearing; most of what people know, it adds, has reached them through hearing and very little through seeing. The benefits of the night are far fewer and can be seen, so the verse about bringing back the night closes with sight. Neither source mentions the other's reason; the two stand side by side.",
            "bn": "মাআরিফুল কুরআন মাযহারীর বরাতে যুক্তি টানে উপকারের দিক থেকে। দিনের উপকার এত বেশি যে তা চোখে দেখা যায় না, কেবল শুনে জানা যায়। তাই আলো ফিরিয়ে আনার আয়াত শেষ হয় শোনার কথায়। মাআরিফ আরও বলে, মানুষ যা জেনেছে তার বেশির ভাগ এসেছে শুনে, দেখে এসেছে খুব সামান্য। রাতের উপকার তুলনায় অনেক কম, আর সেগুলো দেখা যায়। তাই রাত ফিরিয়ে আনার আয়াত শেষ হয় দেখার কথায়। কোনো সূত্রই অন্যটির যুক্তির উল্লেখ করে না; দুটি পাশাপাশি থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Folded, Then Spread Out",
          "bn": "আগে ভাঁজ, পরে মেলে ধরা"
        },
        "p": [
          {
            "en": "Then 28:73 drops the supposition. Wa-min rahmatihi: and out of His mercy He made for you the night and the day. At-Tabari locates the mercy in the difference itself. He made the two differ: He made this night dark so that you settle and grow calm in it, resting your bodies from the toil of going about by day for your livelihood; and He made this day bright so that you see in it and go about by your sight, seeking the provision He divided among you by His bounty.",
            "bn": "এরপর ২৮:৭৩ আর 'যদি' দিয়ে কথা বলে না। ওয়া মিন রাহমাতিহী: আর তিনি নিজের রহমতে তোমাদের জন্য রাত ও দিন বানিয়েছেন। তাবারী রহমতটা খুঁজে পান পার্থক্যের মধ্যেই। তিনি দুটিকে আলাদা করেছেন। রাতকে করেছেন অন্ধকার, যাতে তোমরা তাতে থিতু হও, শান্ত হও, আর দিনভর রুজির খোঁজে ছোটাছুটির ক্লান্তি থেকে শরীরকে বিশ্রাম দাও। আর দিনকে করেছেন আলোকিত, যাতে তাতে দেখতে পাও, চোখের আলোয় চলাফেরা করতে পার, আর তাঁর অনুগ্রহে তোমাদের মধ্যে যে রিজিক তিনি ভাগ করে দিয়েছেন, তা খুঁজে নিতে পার।"
          },
          {
            "en": "Ibn Kathir calls the verse's shape laff wa-nashr, a folding and an unfolding. Night and day are named together first; then rest goes back to the night, and the seeking of His bounty to the day, by travel and journeying, movement and work. Al-Baghawi and the Muyassar divide it the same way. As-Sa'di calls the verse a reminder of favour, by which Allah calls His servants to thank Him and to carry out His worship and His right; by night, he adds, bodies and souls alike rest from the toil of the day. Then he asks: is anyone able to do any of that?",
            "bn": "ইবন কাসীর আয়াতের এ গঠনকে বলেন লাফ্ফ ওয়া নাশর, অর্থাৎ আগে ভাঁজ করে রাখা, পরে মেলে ধরা। প্রথমে রাত আর দিন একসঙ্গে আসে। তারপর বিশ্রাম ফিরে যায় রাতের কাছে, আর তাঁর অনুগ্রহ খোঁজা যায় দিনের কাছে: সফর, যাত্রা, চলাফেরা আর কাজকর্মের মাধ্যমে। বাগাভী আর মুয়াসসারও আয়াতটা একইভাবে ভাগ করে দেখায়। সা'দীর মতে আয়াতটি আল্লাহর অনুগ্রহের স্মরণ, যা দিয়ে তিনি বান্দাদের ডাকেন তাঁর শুকরিয়া করতে, তাঁর ইবাদত আর হক আদায় করতে। তিনি আরও বলেন, রাতে দিনের খাটুনি থেকে শরীর আর মন দুটিই বিশ্রাম পায়। তারপর তিনি প্রশ্ন রাখেন: এর কোনো একটিও কি কেউ করতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "One Pronoun, Two Times",
          "bn": "এক সর্বনাম, দুই সময়"
        },
        "p": [
          {
            "en": "A small word holds a real question. Li-taskunu fihi: that you may rest in it. In what? Ibn Kathir and al-Baghawi answer plainly: in the night. At-Tabari gives two ways of reading the pronoun. In the first it refers to the night alone, and a second pronoun is understood for the day, along with the seeking. In the second it refers to both night and day, and stays singular for the reason Arabs say your coming and your going troubles me: coming and going are acts, and an act is spoken of in the singular, whether much or little.",
            "bn": "ছোট্ট একটি শব্দে লুকিয়ে আছে সত্যিকারের একটা প্রশ্ন। লিতাসকুনূ ফীহি: যাতে তোমরা তাতে বিশ্রাম নাও। কিসে? ইবন কাসীর আর বাগাভী সোজা উত্তর দেন: রাতে। তাবারী সর্বনামটা পড়ার দুটি পথ দেখান। প্রথম পথে এটি শুধু রাতকে বোঝায়, আর দিনের বেলায় অনুগ্রহ খোঁজার সঙ্গে দ্বিতীয় আরেকটি সর্বনাম উহ্য ধরা হয়। দ্বিতীয় পথে এটি রাত ও দিন দুটিকেই বোঝায়, তবু একবচন থাকে। আরবরা যেমন বলে, ইকবালুকা ওয়া ইদবারুকা ইউ'যীনী, তোমার আসা আর যাওয়া আমাকে কষ্ট দেয়; জিনিস দুটি, অথচ আরবিতে ক্রিয়া একবচন। কারণ আসা-যাওয়া হলো কাজ, আর কাজ বেশি হোক বা কম, একবচনেই বলা হয়।"
          },
          {
            "en": "Al-Qurtubi reads it as in both of them, and adds a view introduced with it is said: that the pronoun refers to time, which is the night and the day together. For the seeking he supplies that you seek of His provision in it, meaning in the day, with the in it left out of the wording. The commentators leave the matter open between them, and this article leaves it open too. Under every reading the gift in view is the same: two times, from one Giver, each with its use.",
            "bn": "কুরতুবী একে পড়েন 'দুটিতেই' অর্থে, আর 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: সর্বনামটা সময়কে বোঝায়, আর সময় মানে রাত ও দিন একসঙ্গে। অনুগ্রহ খোঁজার অংশে তিনি একটি শব্দ পূরণ করে নেন: যাতে তাতে, অর্থাৎ দিনে, তাঁর রিজিক খোঁজ; এখানে 'তাতে' শব্দটা বাক্য থেকে বাদ পড়েছে। তাফসীরকারেরা বিষয়টি নিজেদের মধ্যে খোলা রেখেছেন, এ লেখাও খোলা রাখছে। যে পাঠই নেওয়া হোক, দানটা একই: দুটি সময়, একই দাতার কাছ থেকে, প্রতিটির নিজস্ব কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise With No Partner",
          "bn": "শরিকহীন প্রশংসা"
        },
        "p": [
          {
            "en": "Wa-la'allakum tashkurun: and so that you may be grateful. At-Tabari ties the thanks to the question of partners. He did all this for you, he says, so that you single Him out with thanks and make praise purely His, because no partner shared with Him in this favour to you; and so there ought to be no partner with Him in the praise for it. The question that opened with what god besides Allah closes here. The One who gave alone is the One to be thanked alone.",
            "bn": "ওয়া লাআল্লাকুম তাশকুরূন: আর যাতে তোমরা শুকরিয়া আদায় কর। তাবারী শুকরিয়াকে জুড়ে দেন শরিকের প্রশ্নের সঙ্গে। তিনি বলেন, আল্লাহ তোমাদের জন্য এসব করেছেন, যাতে তোমরা শুকরিয়ায় তাঁকে একক রাখ আর প্রশংসা খাঁটিভাবে তাঁর জন্যই রাখ। কারণ তোমাদের প্রতি এ অনুগ্রহে কোনো শরিক তাঁর সঙ্গে ভাগ বসায়নি। তাই এর প্রশংসাতেও তাঁর কোনো শরিক থাকা উচিত নয়। আল্লাহ ছাড়া কোন ইলাহ, এই প্রশ্ন দিয়ে যা শুরু হয়েছিল, তা এখানে এসে শেষ হয়। যিনি একাই দিয়েছেন, শুকরিয়াও একমাত্র তাঁরই।"
          },
          {
            "en": "Ibn Kathir gives the thanks a shape in practice. You thank Allah with the kinds of worship in the night and the day, and whoever misses something by night makes it up by day, or misses it by day and makes it up by night. He joins this to 25:62: and it is He who has made the night and the day in succession for whoever desires to remember or desires gratitude. Al-Baghawi names what the thanks is for, the blessings of Allah, and the Muyassar reads it as thanks to Him for His favour in all this.",
            "bn": "ইবন কাসীর শুকরিয়াকে আমলের রূপ দেন। রাতে আর দিনে নানা রকম ইবাদত দিয়ে তোমরা আল্লাহর শুকরিয়া আদায় করবে। রাতে কারও কিছু ছুটে গেলে সে দিনে তা পুষিয়ে নেবে, আর দিনে ছুটে গেলে রাতে। এর সঙ্গে তিনি জুড়ে দেন ২৫:৬২: আর তিনিই রাত ও দিনকে করেছেন একের পর এক আসা-যাওয়াকারী, তার জন্য যে উপদেশ নিতে চায় কিংবা শুকরিয়া আদায় করতে চায়। বাগাভী বলেন শুকরিয়াটা কিসের জন্য: আল্লাহর নিয়ামতের জন্য। আর মুয়াসসারের পাঠে এ হলো এ সবকিছুতে তাঁর অনুগ্রহের জন্য তাঁর শুকরিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed Against Its Absence",
          "bn": "না থাকার পাল্লায় মাপা"
        },
        "p": [
          {
            "en": "As-Sa'di draws one lesson from these verses that reaches well past them. A servant ought to reflect on the blessings of Allah upon him, look into them with insight, and measure each one against the state of its absence. When he weighs the time it is present against the time it is gone, his mind wakes to where the favour lies. The two questions of 28:71 and 28:72 carry out exactly that weighing for the reader, once with the night and once with the day.",
            "bn": "সা'দী এ আয়াতগুলো থেকে এমন একটি শিক্ষা বের করেন, যা এদের সীমা ছাড়িয়ে অনেক দূর যায়। বান্দার উচিত নিজের উপর আল্লাহর নিয়ামতগুলো নিয়ে ভাবা, অন্তর্দৃষ্টি দিয়ে সেগুলোর দিকে তাকানো, আর প্রতিটি নিয়ামতকে তার না থাকার অবস্থার সঙ্গে মেপে দেখা। নিয়ামত থাকার সময় আর না থাকার সময়, দুটিকে যখন সে পাল্লায় তোলে, তখন তার বুদ্ধি জেগে ওঠে, সে বুঝতে পারে অনুগ্রহটা কোথায়। ২৮:৭১ আর ২৮:৭২ আয়াতের দুই প্রশ্ন পাঠকের হয়ে ঠিক এই মাপজোখটাই করে দেয়, একবার রাত দিয়ে, একবার দিন দিয়ে।"
          },
          {
            "en": "He describes the opposite case as well: the one who runs along with habit and sees all this as something that has always continued and always will. His heart is blind to praising Allah for His blessings, and to seeing how much he needs them at every moment, and such a state stirs in him no thought of thanks or remembrance. Night has fallen over each of us thousands of times. The verses ask whether any one of those nights was ever received as a gift.",
            "bn": "উল্টো অবস্থার কথাও তিনি বলেন। কেউ অভ্যাসের স্রোতে গা ভাসিয়ে চলে, আর ভাবে, এ তো সবসময় এভাবেই চলে এসেছে, সবসময় এভাবেই চলবে। আল্লাহর নিয়ামতের জন্য তাঁর প্রশংসা করতে তার অন্তর অন্ধ। প্রতি মুহূর্তে সে যে এসবের মুখাপেক্ষী, তা দেখতেও সে অন্ধ। এমন অবস্থা তার মনে শুকরিয়া বা জিকিরের কোনো ভাবনাই জাগায় না। আমাদের প্রত্যেকের উপর হাজার হাজারবার রাত নেমেছে। আয়াতগুলো জানতে চায়, সেই রাতগুলোর একটিকেও কি কখনো দান হিসেবে গ্রহণ করা হয়েছে?"
          }
        ]
      }
    ]
  },
  "28:75": {
    "sections": [
      {
        "h": {
          "en": "The Question Asked Twice",
          "bn": "একই প্রশ্ন দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "The preceding verse repeats, word for word, a question first heard in 28:62: where are My partners, whom you used to claim? Ibn Kathir, in the abridged English, calls it another call by way of rebuke for those who worshipped others besides Allah, made before all the witnesses. Between the two askings the sūrah has shown the misleaders disowning those they led in 28:63, the partners failing to answer in 28:64, and a second question in 28:65: what did you answer the messengers?",
            "bn": "এর আগের আয়াতটি হুবহু সেই প্রশ্নই আবার তোলে, যা প্রথম শোনা গেছে ২৮:৬২ আয়াতে: তোমরা যাদের আমার শরীক বলে দাবি করতে, তারা কোথায়? সংক্ষিপ্ত ইংরেজি ইবন কাসীরে একে বলা হয়েছে আরেকটি ডাক, যারা আল্লাহকে ছেড়ে অন্যদের ইবাদত করত তাদের ভর্ৎসনা করে, সব সাক্ষীর সামনে। দুই ডাকের মাঝখানে সূরাটি আরও কিছু দৃশ্য দেখিয়ে দিয়েছে। ২৮:৬৩ আয়াতে পথভ্রষ্টকারীরা নিজেদের অনুসারীদের দায় অস্বীকার করে। ২৮:৬৪ আয়াতে শরীকদের ডাকা হয়, তারা সাড়া দেয় না। আর ২৮:৬৫ আয়াতে আসে দ্বিতীয় প্রশ্ন: রাসূলদের তোমরা কী জবাব দিয়েছিলে?"
          },
          {
            "en": "Ma'arif al-Qur'an ties our verse to that second question. An earlier verse, it says, mentioned the question the disbelievers will be asked about how they replied to the prophets' call to the truth; now this verse states that the prophets will testify about the reply that was given. So the scene moves from what the accused are asked to what is said about them by others. Right after it, in 28:76, a new passage opens with Qārūn, and the courtroom closes here, on this verse.",
            "bn": "মাআরিফুল কুরআন আমাদের আয়াতটিকে ওই দ্বিতীয় প্রশ্নের সঙ্গে জুড়ে দেয়। তার ভাষায়, আগের এক আয়াতে বলা হয়েছিল, নবীরা সত্যের দিকে ডাকলে কাফিররা কী জবাব দিয়েছিল, কিয়ামতের দিন সে প্রশ্ন তাদের করা হবে। এ আয়াত জানায়, সেই জবাবের ব্যাপারে নবীরা নিজেরাই সাক্ষ্য দেবেন। দৃশ্যটা তাই সরে আসে অভিযুক্তদের কী জিজ্ঞেস করা হলো, সেখান থেকে তাদের সম্পর্কে অন্যরা কী বলছে, সেখানে। এর ঠিক পরে, ২৮:৭৬ আয়াতে, কারূনকে নিয়ে নতুন অংশ শুরু হয়। আদালতের দৃশ্য শেষ হয় এখানেই, এই আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn Out and Set Forth",
          "bn": "টেনে এনে সামনে দাঁড় করানো"
        },
        "p": [
          {
            "en": "Wa-naza'na min kulli ummatin shahidan. The verb naza'a is to pull a thing out from where it sits. Al-Baghawi glosses it simply as akhrajna, We brought out. At-Tabari gives ahdarna, We made present: from every community We brought its witness. He then records a second sense, introduced with it was said: naza'a fulan bi-hujjatin, so-and-so drew out such an argument, meaning he produced it and brought it forth. On that sense the witness is produced the way an argument is produced.",
            "bn": "ওয়া নাযা'না মিন কুল্লি উম্মাতিন শাহীদা। নাযা'আ মানে কোনো জিনিসকে তার জায়গা থেকে টেনে বের করা। বাগাভী সোজা অর্থ দেন আখরাজনা, আমি বের করে আনলাম। তাবারী বলেন আহদারনা, আমি হাজির করলাম: প্রত্যেক দল থেকে তার সাক্ষীকে আমি উপস্থিত করলাম। তারপর 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি অর্থ আনেন। আরবরা বলে, নাযা'আ ফুলানুন বিহুজ্জাতিন, অমুক এমন এক যুক্তি টেনে আনল, মানে যুক্তিটা হাজির করল, সামনে রাখল। এ অর্থে সাক্ষীকে সামনে আনা হয় ঠিক যেভাবে কোনো দলিল পেশ করা হয়।"
          },
          {
            "en": "Al-Qurtubi comes at the same picture through the noun. Shahid, he says, means the one who is present, al-hadir; so the verse means We made present their messenger who had been sent to them. Notice too the tense. The Arabic verbs naza'na and qulna are in the past form, although the event lies ahead, which is why the translation renders them as we will extract and say. The scene reaches the listener as something already settled, told from its far side.",
            "bn": "কুরতুবী একই ছবিতে পৌঁছান বিশেষ্যটি ধরে। তিনি বলেন, শাহীদ মানে যে হাজির থাকে, আল-হাদির। তাই আয়াতের অর্থ, তাদের কাছে পাঠানো রাসূলকে আমি হাজির করলাম। ক্রিয়ার কালটাও লক্ষ করার মতো। ঘটনাটা সামনে আসছে, অথচ আরবি নাযা'না আর কুলনা দুটোই অতীতকালের রূপে। অনুবাদে তাই লেখা হয়, বের করে আনব, বলব। শ্রোতার কাছে দৃশ্যটা পৌঁছায় এমনভাবে, যেন সব আগেই চূড়ান্ত হয়ে গেছে, আর বর্ণনা আসছে তার ওপার থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Prophet, Its Witness",
          "bn": "নবীই তার সাক্ষী"
        },
        "p": [
          {
            "en": "Who is this witness? Mujahid answers in one word: a messenger. At-Tabari carries his report through two chains, from Ibn Abi Najih and from Ibn Jurayj, and Ibn Kathir and al-Qurtubi both cite it. Qatada, also in at-Tabari, says the same at greater length: its witness is its prophet, who testifies against it that he conveyed the message of his Lord. Al-Baghawi says it is their messenger who was sent to them, and the Muyassar names the prophet of each nation that denied.",
            "bn": "এই সাক্ষী কে? মুজাহিদ এক শব্দে জবাব দেন: একজন রাসূল। তাবারী তাঁর এ কথা দুটি সূত্রে বর্ণনা করেন, একটি ইবন আবী নাজীহ থেকে, অন্যটি ইবন জুরাইজ থেকে। ইবন কাসীর আর কুরতুবীও কথাটা উদ্ধৃত করেন। তাবারীতেই কাতাদা একই কথা একটু বিস্তারে বলেন: প্রত্যেক উম্মতের সাক্ষী তার নবী, তিনি তার বিরুদ্ধে সাক্ষ্য দেবেন যে রবের বার্তা তিনি পৌঁছে দিয়েছিলেন। বাগাভীর মতে, সাক্ষী হলেন তাদের কাছে পাঠানো রাসূল। আর মুয়াসসার বলে, যে জাতিগুলো অস্বীকার করেছিল, প্রত্যেকের সাক্ষী তাদের নবী।"
          },
          {
            "en": "What exactly does the prophet testify to? Here the wording shifts in emphasis. At-Tabari has him testify to how his nation answered what he brought them from Allah. Qatada, as at-Tabari relays him, has him testify that he delivered the message. The Muyassar has him testify to what took place in the world, their shirk and their denial of their messengers. Read together, these cover both sides of one account: the message was given, and this is what was done with it.",
            "bn": "নবী ঠিক কোন বিষয়ে সাক্ষ্য দেবেন? এখানে বর্ণনাগুলোর জোর একটু ভিন্ন জায়গায়। তাবারীর মতে, আল্লাহর কাছ থেকে তিনি যা এনেছিলেন, তাঁর উম্মত তার কী জবাব দিয়েছিল, সে বিষয়ে। তাবারীর বর্ণনায় কাতাদা বলেন, তিনি সাক্ষ্য দেবেন যে বার্তা পৌঁছে দিয়েছিলেন। মুয়াসসার বলে, দুনিয়ায় যা ঘটেছিল তার সাক্ষ্য: তাদের শিরক, আর রাসূলদের প্রতি তাদের অস্বীকার। একসঙ্গে পড়লে একই হিসাবের দুই দিক ধরা পড়ে। বার্তা দেওয়া হয়েছিল, আর তার সঙ্গে এই আচরণ করা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Further Readings",
          "bn": "আরও দুটি ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Not every reading stops there. Al-Qurtubi records, under the words it was said, that the witnesses are the upright ones of the Hereafter, who testify against people about what they did in the world. He then weighs the two views and calls the first, that the witness is a prophet, the more evident, because of 4:41: how will it be when We bring from every nation a witness, and bring you as a witness against these? The witness of each nation, he concludes, is its messenger who testifies against it.",
            "bn": "সব ব্যাখ্যা এখানেই থামে না। কুরতুবী 'বলা হয়' শব্দে আরেকটি মত উল্লেখ করেন: এই সাক্ষীরা আখিরাতের ন্যায়নিষ্ঠ লোক, যারা দুনিয়ায় মানুষের আমলের ব্যাপারে তাদের বিরুদ্ধে সাক্ষ্য দেবে। তারপর তিনি দুটি মত মেপে দেখেন। প্রথমটি, অর্থাৎ সাক্ষী নবী, তাঁর মতে বেশি স্পষ্ট। কারণ ৪:৪১ আয়াত: তখন কী অবস্থা হবে, যখন আমি প্রত্যেক উম্মত থেকে একজন সাক্ষী আনব, আর তোমাকে আনব এদের বিরুদ্ধে সাক্ষী করে? তাঁর সিদ্ধান্ত, প্রত্যেক উম্মতের সাক্ষী তার রাসূল, যিনি তার বিরুদ্ধে সাক্ষ্য দেবেন।"
          },
          {
            "en": "As-Sa'di reads the scene differently again. For him a witness is drawn from each denying nation to testify to what happened in the world, their shirk and their beliefs, and he likens these witnesses to delegates chosen for a case. We selected, he explains, from the leaders of the deniers the one who would take up the dispute on their behalf and argue for his brothers, someone walking the same road as they were. Then, once they came out for judgement, the demand for proof was made.",
            "bn": "সা'দী দৃশ্যটা আবার অন্যভাবে পড়েন। তাঁর মতে প্রত্যেক অস্বীকারকারী জাতি থেকে একজনকে বের করে আনা হবে, দুনিয়ায় যা ঘটেছিল, তাদের শিরক আর আকিদা, তার সাক্ষ্য দিতে। এদের তিনি তুলনা করেন মামলার জন্য বাছাই করা প্রতিনিধির সঙ্গে। তাঁর ব্যাখ্যা: অস্বীকারকারীদের নেতাদের মধ্য থেকে আমি এমন লোক বেছে নিলাম, যে তাদের হয়ে বিবাদে দাঁড়াবে, নিজের ভাইদের পক্ষে তর্ক করবে, আর যে তাদেরই পথের পথিক। বিচারের জন্য তারা সামনে এলে তখনই প্রমাণের দাবি তোলা হলো।"
          },
          {
            "en": "So the sources fetched for this verse hold two pictures. In one, the reading of Mujahid and Qatada, also held by at-Tabari, Ibn Kathir, al-Baghawi, al-Qurtubi and the Muyassar, the prophet stands as witness against his people. In the other, as-Sa'di's, the deniers' own chosen spokesmen are brought out to plead their case. Both end in the same place, a case with no proof to offer, and this article leaves the difference standing rather than choosing between them.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাতে তাই দুটি ছবি পাওয়া যায়। একটি মুজাহিদ আর কাতাদার ব্যাখ্যা, যা তাবারী, ইবন কাসীর, বাগাভী, কুরতুবী আর মুয়াসসারও গ্রহণ করেছেন। সেখানে নবী দাঁড়ান নিজের জাতির বিরুদ্ধে সাক্ষী হয়ে। অন্যটি সা'দীর। সেখানে অস্বীকারকারীদের নিজেদের বাছাই করা মুখপাত্রদের সামনে আনা হয় তাদের পক্ষে মামলা লড়তে। দুটোই শেষ হয় একই জায়গায়: এমন এক মামলা, যার পক্ষে দেওয়ার মতো কোনো প্রমাণ নেই। এ লেখা দুটোর একটিকে বেছে নেয় না, মতভেদটা যেমন আছে তেমনই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked for a Proof",
          "bn": "প্রমাণের দাবি"
        },
        "p": [
          {
            "en": "Fa-qulna hatu burhanakum: and We said, bring your proof. Qatada, in at-Tabari, glosses burhan as bayyina, your evidence. Mujahid, through both chains, says: your argument for what you used to worship and to say. At-Tabari places the demand precisely. It is addressed to the nation of each prophet that rejected his counsel, once its prophet has testified that he delivered Allah's message: bring your argument for associating partners with Allah, after Allah had left you no excuse by sending messengers and had set His proofs before you.",
            "bn": "ফাকুলনা হাতূ বুরহানাকুম: আর আমি বললাম, তোমাদের প্রমাণ আনো। তাবারীতে কাতাদা বুরহানের অর্থ করেন বাইয়্যিনা, তোমাদের সুস্পষ্ট দলিল। মুজাহিদ দুই সূত্রেই বলেন: তোমরা যার ইবাদত করতে আর যা বলতে, তার পক্ষে তোমাদের যুক্তি। তাবারী দাবিটার জায়গা ঠিক করে দেন। এ কথা বলা হচ্ছে প্রত্যেক নবীর সেই উম্মতকে, যারা তাঁর নসিহত ফিরিয়ে দিয়েছিল, আর তখন, যখন নবী সাক্ষ্য দিয়েছেন যে আল্লাহর বার্তা তিনি পৌঁছে দিয়েছিলেন। আল্লাহ রাসূল পাঠিয়ে তোমাদের সব ওজর শেষ করে দিয়েছিলেন, তোমাদের সামনে দলিল দাঁড় করিয়েছিলেন। এরপরও আল্লাহর সঙ্গে শরীক করার পক্ষে তোমাদের যুক্তি আনো।"
          },
          {
            "en": "Ibn Kathir names the claim that needs proving: the soundness of your claim that Allah has partners. Al-Baghawi puts it in the first person of the divine speech: your proof that I have a partner. As-Sa'di unfolds the demand into a string of questions. Did We command you to do this? Did My messengers command you? Did you find it anywhere in My books? Is there any among them who deserves any share of divinity? Do they benefit you, or ward off Allah's punishment from you?",
            "bn": "কোন দাবির প্রমাণ চাওয়া হচ্ছে, ইবন কাসীর তার নাম বলে দেন: আল্লাহর শরীক আছে, তোমাদের এই দাবি যে সঠিক, তার প্রমাণ। বাগাভী কথাটা রাখেন আল্লাহর নিজের মুখের ভাষায়: আমার শরীক আছে, তার প্রমাণ। সা'দী দাবিটাকে খুলে দেন একের পর এক প্রশ্নে। আমি কি তোমাদের এর আদেশ দিয়েছিলাম? আমার রাসূলরা কি দিয়েছিলেন? আমার কোনো কিতাবে কি এর কিছু পেয়েছিলে? ওদের মধ্যে কেউ কি ইলাহ হওয়ার সামান্য অংশেরও হকদার? ওরা কি তোমাদের কোনো উপকার করতে পারে, কিংবা আল্লাহর শাস্তি ঠেকাতে পারে?"
          },
          {
            "en": "He closes the string with a challenge: let them do it, if they have any standing, and let them show you, if they have any power. The same words, hatu burhanakum, are put to the idolaters in this world, in 21:24 and 27:64, when the Prophet ﷺ is told to ask them for proof of gods beside Allah. In 21:24 the verse adds that most of them do not know the truth, so they turn away. Here the question is asked a final time, before witnesses, where there is no room left to turn away from it.",
            "bn": "প্রশ্নের সারি তিনি শেষ করেন এক চ্যালেঞ্জ দিয়ে: ওদের যোগ্যতা থাকলে করে দেখাক, ক্ষমতা থাকলে তোমাদের দেখিয়ে দিক। হাতূ বুরহানাকুম, এই একই কথা মুশরিকদের এই দুনিয়াতেও বলা হয়েছিল, ২১:২৪ ও ২৭:৬৪ আয়াতে। সেখানে নবী ﷺ-কে বলা হয়, আল্লাহর পাশাপাশি অন্য ইলাহের পক্ষে তাদের কাছে প্রমাণ চাইতে। ২১:২৪ আয়াত সঙ্গে এটাও জানায় যে তাদের বেশির ভাগ সত্য জানে না, তাই মুখ ফিরিয়ে নেয়। এখানে প্রশ্নটা করা হচ্ছে শেষবারের মতো, সাক্ষীদের সামনে, যেখানে মুখ ফিরিয়ে নেওয়ার আর কোনো সুযোগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Came Late",
          "bn": "যে জানা এল দেরিতে"
        },
        "p": [
          {
            "en": "Fa-'alimu anna al-haqqa lillah: then they knew that the truth is Allah's. Ibn Kathir explains it as there is no god besides Him, and adds that they did not speak and could find no answer to give. Al-Baghawi glosses al-haqq as at-tawhid, the oneness of Allah. Al-Qurtubi says they came to know the truthfulness of what the prophets had brought. At-Tabari gathers several things into the knowing: the conclusive argument belonged to Allah against them, the truth was His, His report was true, and they became certain of lasting punishment.",
            "bn": "ফা'আলিমূ আন্নাল হাক্কা লিল্লাহ: তখন তারা জানল, সত্য আল্লাহরই। ইবন কাসীর এর ব্যাখ্যা দেন, তিনি ছাড়া কোনো ইলাহ নেই। সঙ্গে যোগ করেন, তারা মুখ খুলল না, দেওয়ার মতো কোনো জবাবও খুঁজে পেল না। বাগাভী আল-হাক্কের অর্থ করেন তাওহীদ, আল্লাহর একত্ব। কুরতুবী বলেন, নবীরা যা এনেছিলেন তা যে সত্য, এটা তারা জানতে পারল। তাবারী এই জানার মধ্যে কয়েকটি কথা একসঙ্গে রাখেন। চূড়ান্ত দলিল তাদের বিরুদ্ধে আল্লাহরই হাতে, সত্য তাঁরই, তাঁর দেওয়া খবর সত্য। আর তারা নিশ্চিত হয়ে গেল, আল্লাহর স্থায়ী শাস্তি তাদের জন্য অপেক্ষা করছে।"
          },
          {
            "en": "As-Sa'di describes the same moment in the language of a court. They knew then that their claim was false and corrupt, and that the truth is Allah's. The case had turned against them, their argument was cut off, and Allah's argument had prevailed. What stays with the reader is the timing of the knowledge. They now know exactly what they had been told, but they know it at the moment when, as at-Tabari and the Muyassar say, nothing they held can help them.",
            "bn": "সা'দী একই মুহূর্তটা বর্ণনা করেন আদালতের ভাষায়। তখন তারা জানল, তাদের কথা ছিল বাতিল ও ভ্রান্ত, আর সত্য আল্লাহরই। মামলা ঘুরে গেছে তাদেরই বিরুদ্ধে, তাদের যুক্তি ফুরিয়ে গেছে, আর আল্লাহর দলিল জয়ী হয়েছে। পাঠকের মনে যা আটকে থাকে, তা এই জানার সময়টা। যা তাদের বলা হয়েছিল, এখন তারা ঠিক তা-ই জানে। কিন্তু জানছে এমন মুহূর্তে, যখন তাবারী ও মুয়াসসারের ভাষায়, যা কিছু তারা আঁকড়ে ধরেছিল তার কিছুই তাদের কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone When Called Upon",
          "bn": "ডাকার দিনে উধাও"
        },
        "p": [
          {
            "en": "Wa-dalla 'anhum ma kanu yaftarun: and what they used to invent was lost from them. At-Tabari explains dalla as faded away and departed: the things they used to associate with Allah in the world, their guesses, and the lies they told against Him by means of them. Those things did not help them there; rather they harmed them and brought them into the fire of Hell. The Muyassar says the same in brief: it went from them and did not benefit them, but harmed them.",
            "bn": "ওয়া দাল্লা আনহুম মা কানূ ইয়াফতারূন: আর তারা যা রচনা করত, তা তাদের কাছ থেকে হারিয়ে গেল। তাবারী দাল্লার অর্থ করেন, মিলিয়ে গেল, চলে গেল। দুনিয়ায় তারা আল্লাহর সঙ্গে যাদের শরীক করত, যত অনুমান করত, আর তাদের নিয়ে আল্লাহর নামে যত মিথ্যা বলত, সবই। সেখানে এগুলো তাদের কোনো কাজে আসেনি। উল্টো ক্ষতি করেছে, তাদের নিয়ে গেছে জাহান্নামের আগুনে। মুয়াসসারও সংক্ষেপে একই কথা বলে: সেগুলো তাদের ছেড়ে চলে গেল, কোনো উপকার করল না, বরং ক্ষতি করল।"
          },
          {
            "en": "Al-Qurtubi says dalla here means went away and became void, and defines what they invented as the lie they fabricated against Allah, that there are gods with Him to be worshipped. Ibn Kathir says simply that they went and were of no benefit to them. As-Sa'di piles up the verbs: it dissolved, vanished and ceased to be. He then adds a last clause: they knew that Allah had been just with them, since He placed punishment only on those who had earned it and deserved it.",
            "bn": "কুরতুবীর মতে এখানে দাল্লা মানে চলে গেল, বাতিল হয়ে গেল। আর তারা যা রচনা করত, তা হলো আল্লাহর নামে বানানো সেই মিথ্যা যে তাঁর সঙ্গে আরও ইলাহ আছে, যাদের ইবাদত করা যায়। ইবন কাসীর সোজা বলেন, ওরা চলে গেল, তাদের কোনো উপকারে এল না। সা'দী একের পর এক ক্রিয়া জুড়ে দেন: গলে গেল, মিলিয়ে গেল, নেই হয়ে গেল। শেষে একটা কথা যোগ করেন। তারা জানল, আল্লাহ তাদের প্রতি ন্যায়ই করেছেন। শাস্তি তিনি দিয়েছেন কেবল তাকেই, যে তা অর্জন করেছে আর যার তা প্রাপ্য।"
          },
          {
            "en": "The verse closes a thread opened in 28:64, where the people are told to call on their partners, they call, and no one responds. There the partners were silent. Here they are not even present. The word dalla belongs to the root of straying and being lost, and the turn is hard to miss: what they followed in the world, and strayed by following, is now itself lost to them.",
            "bn": "২৮:৬৪ আয়াতে যে সুতো শুরু হয়েছিল, এ আয়াত তা শেষ করে। সেখানে বলা হয়েছিল, তোমাদের শরীকদের ডাকো। তারা ডাকল, কেউ সাড়া দিল না। সেখানে শরীকরা চুপ ছিল। এখানে তারা হাজিরই নেই। দাল্লা শব্দটি সেই মূল থেকে, যার অর্থ পথ হারানো, হারিয়ে যাওয়া। মোড়টা চোখ এড়ায় না। দুনিয়ায় যার পেছনে চলে তারা পথ হারিয়েছিল, আজ সে নিজেই তাদের কাছ থেকে হারিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When He Said, Stop",
          "bn": "যখন তিনি বললেন, থামো"
        },
        "p": [
          {
            "en": "In Sahih al-Bukhari (4582), 'Abdullah ibn Mas'ud reports: \"Allah's Messenger (ﷺ) said to me, 'Recite (of the Qur'an) for me.' I said, 'Shall I recite it to you although it had been revealed to you?' He said, 'I like to hear (the Qur'an) from others.' So I recited Surat an-Nisa' till I reached: 'How (will it be) then when We bring from each nation a witness, and We bring you (O Muhammad) as a witness against these people?' (4:41) Then he said, 'Stop!' And behold, his eyes were overflowing with tears.\"",
            "bn": "সহীহ বুখারীতে (৪৫৮২) আবদুল্লাহ ইবন মাসউদ (রাঃ) বর্ণনা করেন, নবী ﷺ আমাকে বললেন, 'আমাকে পড়ে শোনাও।' আমি বললাম, 'আপনাকে পড়ে শোনাব, অথচ আপনার উপরই তো নাযিল হয়েছে?' তিনি বললেন, 'অন্যের মুখে শুনতে আমার ভালো লাগে।' তখন আমি তাঁকে সূরা নিসা পড়ে শোনালাম। যখন এই আয়াতে পৌঁছলাম, 'তখন কী অবস্থা হবে, যখন আমি প্রত্যেক উম্মত থেকে একজন সাক্ষী আনব, আর তোমাকে আনব এদের বিরুদ্ধে সাক্ষী করে?' (৪:৪১), তিনি বললেন, 'থামো।' তাকিয়ে দেখি, তাঁর দুই চোখ দিয়ে অশ্রু ঝরছে।"
          },
          {
            "en": "That narration is about 4:41, a parallel verse, not about 28:75, and it stands here only as a general report on the scene of the witnesses. None of the tafsir fetched for this verse attaches a hadith to it. The same scene returns in 16:84 and 16:89, where the witness is raised from among each people itself. What the narration shows is how the Prophet ﷺ received the thought of that Day: not as a point to note and pass, but with tears.",
            "bn": "এই বর্ণনা ৪:৪১ আয়াত নিয়ে, যা আমাদের আয়াতের সমান্তরাল। ২৮:৭৫ নিয়ে নয়। এখানে তা আনা হয়েছে শুধু সাক্ষীদের দৃশ্য সম্পর্কে একটি সাধারণ বর্ণনা হিসেবে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি। একই দৃশ্য আবার আসে ১৬:৮৪ ও ১৬:৮৯ আয়াতে, যেখানে সাক্ষী ওঠানো হবে প্রত্যেক জাতির নিজেদের মধ্য থেকে। বর্ণনাটি দেখায়, সেই দিনের কথা নবী ﷺ কীভাবে গ্রহণ করতেন। একটা তথ্য হিসেবে টুকে রেখে এগিয়ে যাননি, গ্রহণ করেছেন চোখের পানিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Court, Not Ours",
          "bn": "আদালত তাঁর, আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: nations that denied their messengers and set up partners with Allah, standing before Him on the Day of Judgement. The court is His, the witnesses are brought out by Him, and the verdict is His alone. It licenses nothing against any living person or community. It names no one today as one of those nations, and it hands no reader the role of witness or judge over anyone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠ নিজে বর্ণনা করে: যে জাতিগুলো তাদের রাসূলদের অস্বীকার করেছিল আর আল্লাহর সঙ্গে শরীক দাঁড় করিয়েছিল, তারা কিয়ামতের দিন তাঁর সামনে দাঁড়িয়ে। আদালত তাঁর, সাক্ষীদের তিনিই সামনে আনেন, রায়ও কেবল তাঁরই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কাউকে এটি সেই জাতিগুলোর একজন বলে চিহ্নিত করে না। কোনো পাঠককে অন্য কারও উপর সাক্ষী বা বিচারকের আসনেও বসায় না।"
          },
          {
            "en": "Turned inward, the demand for proof is one a believer can put to himself now, while an answer still changes something. Whatever I lean on in place of Allah, a person, a fortune or a fear, can be asked the same question: where is my proof for it? The verse says every such invention will leave its owner stranded. And as-Sa'di's closing clause carries comfort beside the warning: Allah places punishment only on those who have earned it.",
            "bn": "নিজের দিকে ফেরালে প্রমাণের এই দাবি একজন মুমিন আজই নিজেকে করতে পারেন, যখন জবাবে এখনো কিছু বদলায়। আল্লাহর জায়গায় আমি যার উপর ভর দিই, কোনো মানুষ, কোনো সম্পদ বা কোনো ভয়, তাকে একই প্রশ্ন করা যায়: এর পক্ষে আমার প্রমাণ কোথায়? আয়াত বলছে, এমন প্রতিটি মনগড়া ভরসা তার মালিককে একা ফেলে চলে যাবে। আর সা'দীর শেষ কথায় সতর্কবার্তার পাশে সান্ত্বনাও আছে: আল্লাহ শাস্তি দেন কেবল তাকেই, যে তা অর্জন করেছে।"
          }
        ]
      }
    ]
  },
  "28:76": {
    "sections": [
      {
        "h": {
          "en": "A New Story Opens",
          "bn": "নতুন এক কাহিনির শুরু"
        },
        "p": [
          {
            "en": "The sūrah has just closed the argument against the idol-worshippers of Makkah, asking who but Allah could give them day or night, and promising a Day when their invented partners vanish. Then the ۞, the mark of a new quarter-hizb, and a new name: Qārūn. Ma'arif al-Qur'an notes the thread that joins them. An earlier verse had said that whatever you are given is only the enjoyment of this worldly life. Qārūn is that warning turned into a man.",
            "bn": "সূরা এইমাত্র মক্কার মূর্তিপূজকদের বিরুদ্ধে যুক্তি শেষ করেছে। জিজ্ঞেস করেছে, আল্লাহ ছাড়া কে তাদের দিন বা রাত এনে দিতে পারে, আর জানিয়ে দিয়েছে এমন এক দিনের কথা, যেদিন তাদের বানানো শরীকেরা হারিয়ে যাবে। তারপর ۞ চিহ্ন, অর্থাৎ নতুন রুবউ হিযবের শুরু, আর নতুন একটি নাম: কারূন। মাআরিফুল কুরআন দুই অংশের মাঝের সুতোটা ধরিয়ে দেয়। আগের এক আয়াত বলেছিল, তোমাদের যা কিছু দেওয়া হয়েছে তা কেবল দুনিয়ার জীবনের ভোগ। কারূন যেন সেই সতর্কবাণীরই মানুষ-রূপ।"
          },
          {
            "en": "The verse opens with a flat fact: inna Qārūna kāna min qawmi Mūsā, indeed Qārūn was from the people of Musa. As-Sa'di reads qawm here as the Children of Israel, the nation Allah had favoured and lifted above the people of its time. That is the sting in the opening. Qārūn did not come from outside the believing community to attack it. He rose from inside it, one of its own, and the harm he did was done to his own kin.",
            "bn": "আয়াত শুরু হয় একটা সোজা তথ্য দিয়ে: ইন্না কারূনা কানা মিন কওমি মূসা, কারূন ছিল মূসার সম্প্রদায়ের লোক। সাদী এখানে 'কওম' মানে নেন বনী ইসরাইল, যে জাতিকে আল্লাহ তাদের যুগের সবার উপর মর্যাদা দিয়েছিলেন। আর এখানেই শুরুর কথাটার খোঁচা। কারূন বাইরে থেকে এসে ঈমানদারদের উপর হামলা করেনি। সে উঠে এসেছিল ভেতর থেকেই, তাদেরই একজন হয়ে, আর যে ক্ষতি সে করল তা করল নিজের স্বজনদের উপরেই।"
          },
          {
            "en": "The name itself sits oddly in Arabic. Ma'arif al-Qur'an observes that Qārūn is a non-Arabic word, likely Hebrew, and al-Qurtubi explains the grammar: because it is both foreign and a proper name, it does not take the usual tanwīn. A small grammatical flag, but it fits the story the sūrah is telling. This is a figure the Qur'an holds up from outside the Arab setting of its first hearers, an example whose lesson was meant to travel past any one people or age.",
            "bn": "নামটাও আরবিতে একটু বেখাপ্পা। মাআরিফুল কুরআন বলে, কারূন আরবি শব্দ নয়, সম্ভবত হিব্রু। কুরতুবী ব্যাকরণটা খুলে বলেন: শব্দটি একে তো বিদেশি, তার ওপর একজনের নাম, তাই এতে সাধারণ নিয়মের তানবীন বসে না। ব্যাকরণের ছোট্ট একটা ইঙ্গিত, তবু সূরার কাহিনির সঙ্গে তা মিলে যায়। কুরআন এখানে এমন একজনকে সামনে আনছে, যে প্রথম শ্রোতাদের আরব পরিবেশের বাইরের মানুষ। তার শিক্ষা কোনো এক জাতি বা এক যুগে আটকে থাকার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Wronged His Own",
          "bn": "নিজের লোকেরই উপর জুলুম"
        },
        "p": [
          {
            "en": "Then comes the turn: fa-baghā ʿalayhim, but he tyrannised them. The word baghy carries more than one weight, and the commentators spread out across its senses rather than settle on one. Al-Muyassar reads it as overstepping every bound in pride and domineering over them. Qatādah, as al-Baghawi reports him, reads the baghy as his sheer excess of wealth; ad-Dahhāk, in the same place, reads it as outright disbelief. The verse itself fixes only that he turned on his own people.",
            "bn": "তারপর আসে মোড়: ফাবাগা আলাইহিম, কিন্তু সে তাদের উপর জুলুম করল। 'বাগী' শব্দটির অর্থ একাধিক, তাই তাফসীরকারেরা একটিতে না থেমে নানা অর্থ সামনে আনেন। মুয়াসসারের মতে, এর মানে অহংকার আর দাপটে সব সীমা ছাড়িয়ে তাদের উপর চড়াও হওয়া। বাগাভীর বর্ণনায় কাতাদা বলেন, বাগী মানে তার সম্পদের মাত্রাছাড়া প্রাচুর্য; একই জায়গায় দাহহাক বলেন, এর মানে সরাসরি কুফর। আয়াত নিজে কেবল এটুকু নিশ্চিত করে যে সে নিজের লোকদের বিরুদ্ধেই দাঁড়িয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an gathers two main readings. The more common is cruelty: drunk on his wealth, he began to oppress people. It cites Yahyā ibn Sallām and Sa'īd ibn al-Musayyab, who held that Qārūn was set by Pharaoh over the Children of Israel and used that post to harass them. The second reading is arrogance: he grew conceited and looked down on his own people. Al-Qurtubi adds a further sense from Ibn Bahr, that his baghy was crediting the treasures to his own skill and cleverness.",
            "bn": "মাআরিফুল কুরআন মূল দুটি অর্থ জড়ো করে। বেশি প্রচলিত অর্থটি হলো জুলুম: সম্পদের নেশায় মত্ত হয়ে সে মানুষের উপর অত্যাচার শুরু করে। এটি ইয়াহইয়া ইবন সাল্লাম আর সাঈদ ইবন মুসায়্যিবের কথা তুলে ধরে, যাঁদের মতে ফেরাউন কারূনকে বনী ইসরাইলের উপর নিয়োগ করেছিল, আর সে সেই পদ কাজে লাগিয়ে তাদের হয়রানি করত। দ্বিতীয় অর্থটি অহংকার: সে দাম্ভিক হয়ে নিজের লোকদের তুচ্ছ করতে লাগল। কুরতুবী ইবন বাহর থেকে আরেকটি অর্থ যোগ করেন, বাগী ছিল ধনভান্ডারকে নিজের দক্ষতা আর বুদ্ধির ফল বলে দাবি করা।"
          },
          {
            "en": "These are not rival stories so much as facets of one failure, and keeping them side by side is more honest than forcing a single verdict. Whether the baghy was oppression, arrogance, ingratitude, or all three braided together, the common root is a man who took a gift and turned it into a weapon against the people around him. At-Tabari preserves Qatādah's line that in the end his own baghy destroyed him. The gift was real; the ruin was self-made.",
            "bn": "এগুলো আলাদা আলাদা কাহিনি নয়, বরং একটি ব্যর্থতার ভিন্ন ভিন্ন দিক, আর এদের পাশাপাশি রাখাই এক রায় চাপিয়ে দেওয়ার চেয়ে সৎ। বাগী জুলুম হোক, অহংকার হোক, অকৃতজ্ঞতা হোক, কিংবা তিনটি একসঙ্গে পেঁচানো হোক, মূল শিকড় একটাই: একজন মানুষ আল্লাহর দান পেয়ে তা আশপাশের মানুষের বিরুদ্ধে অস্ত্র বানিয়ে ফেলল। তাবারী কাতাদার সেই কথাটি রেখে দেন যে শেষমেশ তার নিজের বাগীই তাকে ধ্বংস করল। দান ছিল সত্যি, কিন্তু ধ্বংসটা সে নিজেই ডেকে এনেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Kin We Cannot Name",
          "bn": "যে আত্মীয়তা অনিশ্চিত"
        },
        "p": [
          {
            "en": "How exactly was Qārūn related to Musa? The reports do not agree. Ibn Kathir lists Ibn 'Abbās, al-Nakha'ī, Qatādah, Mālik ibn Dīnār, Ibn Jurayj and others, all saying he was Musa's cousin, the son of his paternal uncle. Against them, Ibn Kathir notes, Muhammad ibn Ishāq held that Qārūn was Musa's uncle. Ibn Jarīr at-Tabari records both and says most scholars took the cousin view, closing, as he so often does, with 'and Allah knows best.'",
            "bn": "কারূন মূসার সঙ্গে ঠিক কীভাবে সম্পর্কিত ছিল? বর্ণনাগুলো একমত নয়। ইবন কাসীর তালিকা দেন ইবন আব্বাস, নাখয়ী, কাতাদা, মালিক ইবন দীনার, ইবন জুরাইজ ও আরও অনেকের, যাঁরা সবাই বলেন সে ছিল মূসার চাচাতো ভাই, চাচার ছেলে। এর বিপরীতে, ইবন কাসীর জানান, মুহাম্মাদ ইবন ইসহাক মনে করতেন কারূন ছিল মূসার চাচা। ইবন জারীর তাবারী দুটোই লিপিবদ্ধ করেন এবং বলেন অধিকাংশ আলেম চাচাতো ভাইয়ের মত নিয়েছেন, আর শেষ করেন তাঁর চিরচেনা কথায়: 'আল্লাহই ভালো জানেন।'"
          },
          {
            "en": "This is a detail the Qur'an deliberately leaves unfixed, and so should we. The revelation commits us only to min qawmi Mūsā, from the people of Musa; the precise rung on the family tree is a matter the earliest authorities themselves could not settle, drawn largely from Isrā'īliyyāt. Nothing in the lesson of the verse rests on it. What matters is already in the Arabic: he was near to Musa, one of the chosen nation, and nearness to a prophet did not save a man who chose baghy.",
            "bn": "এ এমন একটি বিষয়, যা কুরআন ইচ্ছে করেই খোলা রেখেছে; আমাদেরও তা খোলা রাখা উচিত। ওহি আমাদের কেবল এটুকু মানতে বলে: মিন কওমি মূসা, সে মূসার সম্প্রদায়ের লোক। বংশতালিকার ঠিক কোন ধাপে তার জায়গা, তা একেবারে প্রথম যুগের আলেমরাও মীমাংসা করতে পারেননি, আর এসব কথার বড় অংশ এসেছে ইসরাঈলিয়াত থেকে। আয়াতের শিক্ষার কিছুই এর উপর নির্ভর করে না। আসল কথা আরবিতেই আছে: সে ছিল মূসার কাছের মানুষ, মনোনীত জাতিরই একজন। অথচ যে মানুষ বাগী বেছে নিল, নবীর নৈকট্যও তাকে বাঁচাতে পারল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keys That Stagger Men",
          "bn": "যে চাবির ভারে মানুষ নুয়ে পড়ে"
        },
        "p": [
          {
            "en": "Wa-ātaynāhu mina l-kunūzi: and We gave him of the treasures. The giving is owned by Allah in the verse; the wealth was a grant, not an achievement. Kunūz, Ma'arif al-Qur'an notes, is the plural of kanz, buried or hoarded treasure. Then the measure of it: mā inna mafātiḥahu la-tanū'u bil-'uṣbati ulī l-quwwa, treasure whose very keys would weigh down a band of strong men. The Qur'an gauges the hoard not by naming a sum but by the strain of merely carrying its keys.",
            "bn": "ওয়া আতাইনাহু মিনাল কুনূয: আর আমি তাকে ধনভান্ডার থেকে দিয়েছিলাম। আয়াত দেওয়ার কাজটা আল্লাহর নিজের বলে জানায়; সম্পদ ছিল তাঁর দান, কারূনের অর্জন নয়। মাআরিফুল কুরআন বলে, কুনূয হলো কানযের বহুবচন, অর্থাৎ মাটিতে পুঁতে রাখা বা জমিয়ে রাখা ধন। এরপর তার পরিমাণ: মা ইন্না মাফাতিহাহু লাতানূউ বিল উসবাতি উলিল কুওয়া, এমন ধন যার শুধু চাবিগুলো বইতেই একদল শক্তিশালী লোক নুয়ে পড়ত। কুরআন ধনের পরিমাণ কোনো অঙ্ক বলে মাপে না, মাপে কেবল তার চাবি বইতে কত কষ্ট হয় তা দিয়ে।"
          },
          {
            "en": "The word mafātiḥ itself carries two readings, and the commentators give both. Al-Baghawi reports that Qatādah, Mujāhid and a group took it as keys, the things a door is opened with; others read it as the storerooms themselves, as in 'with Him are the keys (mafātiḥ) of the unseen' at 6:59. As-Sa'di keeps to keys and draws the force out of it: if the keys alone bend a strong group, what then of the treasuries they open? It is a measure that works either way.",
            "bn": "মাফাতিহ শব্দটাও দুই অর্থ বহন করে, আর তাফসীরকারেরা দুটোই দেন। বাগাভী জানান কাতাদা, মুজাহিদ ও একদল একে নিয়েছেন 'চাবি' অর্থে, যা দিয়ে দরজা খোলা হয়; অন্যরা একে পড়েছেন ভান্ডার বা কুঠুরি অর্থে, যেমন ৬:৫৯ আয়াতে আছে 'তাঁরই কাছে গায়েবের চাবি (মাফাতিহ)'। সাদী 'চাবি' অর্থেই থাকেন এবং এর জোরটা বের করে আনেন: চাবিগুলোই যদি একদল বলবানকে নুইয়ে দেয়, তবে সেগুলো যে ভান্ডার খোলে তার কথা কী বলব? মাপটা দুই অর্থেই খাটে।"
          },
          {
            "en": "As for the 'uṣba, the strong band, al-Qurtubi records that the early scholars differed over its number across some eleven opinions, from a mere handful up to seventy. He lays them out and settles on none, and neither should a reader. The number is not the point and was never revealed; the image is. A group of powerful men, straining under keys alone, is the Qur'an's way of saying: more than any one man can honestly need, and more than enough to test what he is made of.",
            "bn": "আর 'উসবা', সেই শক্তিশালী দল, তার সংখ্যা নিয়ে কুরতুবী জানান, প্রথম যুগের আলেমদের প্রায় ১১টি মত ছিল, অল্প কয়েকজন থেকে সত্তর জন পর্যন্ত। তিনি মতগুলো সাজিয়ে দেন, কিন্তু কোনোটিকে চূড়ান্ত বলেন না। পাঠকেরও কোনো একটিকে আঁকড়ে ধরার দরকার নেই। সংখ্যাটা আসল কথা নয়, তা কখনো নাজিলও হয়নি; আসল হলো ছবিটা। একদল শক্তিশালী মানুষ শুধু চাবির ভারেই হাঁপিয়ে উঠছে, এ হলো কুরআনের বলার ধরন: একজন মানুষের সত্যিকারের প্রয়োজনের চেয়ে অনেক বেশি, আর তার ভেতরটা যাচাই করার জন্য যথেষ্টের চেয়েও বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Gladness Turns Proud",
          "bn": "আনন্দ যখন গর্ব হয়"
        },
        "p": [
          {
            "en": "Idh qāla lahu qawmuhu: when his people said to him, do not exult; Allah does not love the exultant. Ibn Kathir and as-Sa'di agree on who spoke: the righteous among his own people, by way of sincere counsel and warning. This is the quiet dignity of the scene. His own community did not envy him or flatter him. They stood beside a man swelling with fortune and told him the plain, uncomfortable truth, that the swelling itself was the danger.",
            "bn": "ইয কালা লাহু কওমুহু: যখন তার সম্প্রদায় তাকে বলল, গর্ব করো না, আল্লাহ গর্বিতদের ভালোবাসেন না। কথাগুলো কারা বলেছিল, এ নিয়ে ইবন কাসীর ও সাদী একমত: তার নিজের সম্প্রদায়ের নেককার মানুষেরা, আন্তরিক নসিহত আর সতর্ক করার জন্য। দৃশ্যটার শান্ত মর্যাদা এখানেই। তার নিজের লোকেরা তাকে হিংসাও করেনি, তোষামোদও করেনি। সৌভাগ্যে ফুলে ওঠা মানুষটির পাশে দাঁড়িয়ে তারা সোজা, অস্বস্তিকর সত্যটা বলে দিল: এই ফুলে ওঠাটাই আসল বিপদ।"
          },
          {
            "en": "But is all gladness forbidden? Ma'arif al-Qur'an answers carefully. Faraḥ is blamed in this verse and in 'do not exult in what has come to you' at 57:23, yet it is praised elsewhere: 'that day the believers will rejoice' at 30:4, and 'in that let them rejoice' at 10:58. The line between them is not the feeling but what it rests on. Faraḥ is blameworthy when it swells into arrogance and boasting, when a man treats a gift as his own accomplishment rather than his Lord's favour.",
            "bn": "কিন্তু সব আনন্দই কি নিষিদ্ধ? মাআরিফুল কুরআন সাবধানে জবাব দেয়। এই আয়াতে ফারাহকে দোষ দেওয়া হয়েছে, আবার ৫৭:২৩ আয়াতেও, যেখানে বলা হয়েছে তোমাদের কাছে যা এসেছে তা নিয়ে উল্লসিত হয়ো না। অথচ অন্যত্র তার প্রশংসা আছে: ৩০:৪ আয়াতে 'সেদিন মুমিনরা আনন্দিত হবে', আর ১০:৫৮ আয়াতে 'এতে তারা যেন আনন্দ করে'। এ দুইয়ের সীমারেখা অনুভূতিতে নয়, বরং তা কিসের উপর দাঁড়িয়ে তাতে। ফারাহ দোষের হয় তখনই যখন তা অহংকার আর দম্ভে ফুলে ওঠে, যখন কেউ দানকে রবের অনুগ্রহ না ভেবে নিজের কৃতিত্ব ভাবে।"
          },
          {
            "en": "The commentators gloss the exultant the same way. Ibn 'Abbās, in Ibn Kathir, reads al-fariḥīn as those who rejoice and gloat; Mujāhid reads them as the insolent and reckless who do not thank Allah for what He gave them. So the fault the people named was never joy itself. It was gladness cut loose from gratitude, pleasure that forgets it was a loan. The remedy was not grief but thankfulness, which turns the same gift the other way.",
            "bn": "তাফসীরকারেরা 'গর্বিতদের' একইভাবে ব্যাখ্যা করেন। ইবন আব্বাস, ইবন কাসীরের বরাতে, 'ফারিহীন' বলতে বোঝেন যারা উল্লাস করে আর দম্ভ দেখায়; মুজাহিদ বোঝেন ঔদ্ধত্যপূর্ণ বেপরোয়া লোকদের, যারা আল্লাহ যা দিয়েছেন তার জন্য তাঁর শুকরিয়া আদায় করে না। তাই লোকেরা যে দোষের কথা বলল, তা কখনোই আনন্দ নিজে নয়। তা ছিল কৃতজ্ঞতা থেকে ছিঁড়ে যাওয়া আনন্দ, যে ভোগ ভুলে যায় এ ছিল ধার। সমাধান ছিল শোক নয়, শুকরিয়া, যা সেই একই দানকে উল্টো দিকে ঘুরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Garment Dragged Low",
          "bn": "মাটিতে টানা পোশাক"
        },
        "p": [
          {
            "en": "Two commentators reach for the same hadith here. Al-Baghawi and al-Qurtubi both note a report that one form of Qārūn's baghy was lengthening his robe a hand's span to lord it over his people, and both attach to it the Prophet's ﷺ warning. In Sahih al-Bukhari, Abu Hurayra narrates that the Messenger of Allah ﷺ said, 'Allah will not look, on the Day of Resurrection, at a person who drags his garment out of pride and arrogance.' Its grading is the soundness of al-Bukhari's collection.",
            "bn": "এখানে দুজন তাফসীরকার একই হাদিসের কথা আনেন। বাগাভী ও কুরতুবী দুজনেই একটি বর্ণনা উল্লেখ করেন: কারূনের বাগীর একটি রূপ ছিল, লোকদের উপর বড়াই দেখাতে সে নিজের জামা এক বিঘত লম্বা করত। আর দুজনেই এর সঙ্গে নবী ﷺ-এর সতর্কবাণী জুড়ে দেন। সহীহ বুখারীতে আবু হুরাইরা বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন, 'যে ব্যক্তি অহংকার আর দম্ভে নিজের কাপড় মাটিতে টেনে চলে, কিয়ামতের দিন আল্লাহ তার দিকে তাকাবেন না।' হাদিসটি সহীহ বুখারীর, তাই এর মান সেই সংকলনেরই মান।"
          },
          {
            "en": "The link the two scholars draw is exact. Qārūn's pride showed in something as small as the hem of a garment worn to look down on others, and the hadith condemns precisely that gesture, the garment trailed to be seen above his proper rank. The sin is not cloth or length; it is the heart that dresses to diminish other people. Read beside the verse, the hadith makes faraḥ concrete: pride is rarely announced, it leaks out in how a person carries what he has.",
            "bn": "দুই আলেম যে যোগসূত্র টানেন, তা একেবারে নিখুঁত। কারূনের অহংকার প্রকাশ পেয়েছিল জামার প্রান্তের মতো ছোট্ট জিনিসে, যা সে পরত অন্যদের ছোট দেখাতে। হাদিস ঠিক এই ভঙ্গিটাকেই নিন্দা করে: নিজের প্রাপ্য মর্যাদার চেয়ে উঁচু দেখাতে কাপড় মাটিতে টেনে চলা। দোষটা কাপড়ে বা তার দৈর্ঘ্যে নয়, দোষটা সেই মনে, যে মন অন্যকে ছোট করার জন্য সাজে। আয়াতের পাশে রাখলে হাদিসটি ফারাহকে চোখের সামনে এনে দেয়। অহংকার খুব কমই ঢাক পিটিয়ে আসে; মানুষ নিজের যা আছে তা কীভাবে বয়ে বেড়ায়, তার মধ্য দিয়েই তা চুঁইয়ে বেরিয়ে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Against Wealth",
          "bn": "সম্পদের বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "This verse must not be made to say what it does not. It condemns two things by name, baghy and faraḥ, tyranny and arrogant exultation. It does not condemn wealth. Qārūn's treasure came from Allah's own giving, and the very next verse (28:77) will tell him to seek the Hereafter with what Allah gave him, not to throw it away. As-Sa'di's warning is against letting wealth distract from the Hereafter, against loving it, not against possessing it. The fault was in the man, not in the money.",
            "bn": "এই আয়াতের মুখে এমন কথা বসানো যাবে না, যা সে বলে না। আয়াত নাম ধরে দুটি জিনিসের নিন্দা করে: বাগী আর ফারাহ, অর্থাৎ জুলুম আর দাম্ভিক উল্লাস। সম্পদের নিন্দা করে না। কারূনের ধন এসেছিল আল্লাহরই দান থেকে, আর ঠিক পরের আয়াতে (২৮:৭৭) তাকে বলা হবে, আল্লাহ যা দিয়েছেন তা দিয়ে আখিরাত খোঁজো, ছুড়ে ফেলো না। সাদীর সতর্কবাণীও সম্পদ রাখার বিরুদ্ধে নয়; তা সম্পদকে ভালোবেসে আখিরাত থেকে মন সরিয়ে নেওয়ার বিরুদ্ধে। দোষ ছিল মানুষটার, টাকার নয়।"
          },
          {
            "en": "Nor is this a charter to despise the rich as a class. The verse tells one man's story, a man whose sin was that he oppressed people and gloated, not that he was prosperous. To read it as a verdict on everyone who owns much is to repeat Qārūn's own error in reverse, judging people by their purse. The verse speaks only of what it names, and licenses nothing against any living person or community, rich or poor. It hands the reader a mirror, not a stone.",
            "bn": "আবার এ আয়াত ধনীদের পুরো শ্রেণিটাকে ঘৃণা করার সনদও নয়। আয়াত একজন মানুষের কাহিনি বলে, যার দোষ ছিল মানুষের উপর জুলুম আর দম্ভ, ধনী হওয়া নয়। যাদের অনেক আছে, তাদের সবার বিরুদ্ধে একে রায় বানানো মানে উল্টো দিক থেকে কারূনেরই ভুলটা করা: মানুষকে তার থলি দিয়ে বিচার করা। আয়াত কেবল তা-ই বলে, যা তার কথায় আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ধনী হোক বা গরিব, কিছুরই অনুমতি দেয় না। আয়াত পাঠকের হাতে তুলে দেয় একটি আয়না, পাথর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Turned Inward",
          "bn": "আয়াত নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "So the verse turns back on whoever reads it. Few of us will ever hold keys that stagger strong men, but everyone is given something, and the test as-Sa'di sketched is the same at every scale. Health, skill, standing, a good name, a little more than the neighbour: each is a kanz of its own, and each can be carried with gratitude or with swagger. The question is not the size of the gift but the posture of whoever holds it.",
            "bn": "তাই আয়াত ফিরে তাকায় যে পড়ছে তারই দিকে। আমাদের খুব কম মানুষই কখনো এমন চাবি হাতে পাবে যা বলবানকেও নোয়ায়, কিন্তু সবাইকেই কিছু-না-কিছু দেওয়া হয়েছে, আর সাদী যে পরীক্ষার কথা এঁকেছেন তা প্রতিটি মাপেই এক। স্বাস্থ্য, দক্ষতা, মর্যাদা, সুনাম, প্রতিবেশীর চেয়ে একটুখানি বেশি—এর প্রতিটিই নিজের মতো এক কানয, আর প্রতিটিই বহন করা যায় কৃতজ্ঞতায়, নয়তো দম্ভে। প্রশ্নটা দানের আকার নয়, বরং যে ধরে আছে তার ভঙ্গি।"
          },
          {
            "en": "And the kindest figures in the scene are the people who spoke up. They risked a rich and powerful kinsman's anger to say three words: do not exult. Most of us have both roles to fill. Sometimes we are the person swelling and need to hear it; sometimes we are the friend who must find the courage and the gentleness to say it to someone we love. Qārūn's tragedy is that he was told, clearly and in time, and would not hear.",
            "bn": "আর এই দৃশ্যে সবচেয়ে দরদি মানুষ তারাই, যারা মুখ খুলেছিল। ধনী, ক্ষমতাধর এক আত্মীয়ের রাগের ঝুঁকি নিয়েও তারা তিনটি শব্দ বলেছিল: গর্ব করো না। আমাদের বেশির ভাগকেই দুই জায়গাতেই দাঁড়াতে হয়। কখনো আমরাই সেই ফুলে-ফেঁপে ওঠা মানুষ, কথাটা যার শোনা দরকার। কখনো আমরা সেই বন্ধু, প্রিয় কাউকে কথাটা বলার জন্য যাকে সাহস আর কোমলতা দুটোই জোগাড় করতে হয়। কারূনের দুর্ভাগ্য এখানেই: তাকে স্পষ্ট করে, সময় থাকতেই বলা হয়েছিল, তবু সে শুনতে চায়নি।"
          }
        ]
      }
    ]
  },
  "28:77": {
    "sections": [
      {
        "h": {
          "en": "Counsel Inside a Story",
          "bn": "কাহিনির ভেতরের নসিহত"
        },
        "p": [
          {
            "en": "This verse is speech reported inside a story, not Allah's direct address to the reader. 28:76 has just introduced Qarun, of the people of Musa (AS), his treasures, his transgression against his people, and their first words to him: do not exult, for Allah does not love the exultant. This verse carries that counsel on without a break, in four clauses: seek the Hereafter, do not forget your share, do good, and do not seek corruption.",
            "bn": "এ আয়াতে আল্লাহ সরাসরি পাঠককে সম্বোধন করছেন না। এটা একটা কাহিনির ভেতরে উদ্ধৃত কথা। আগের আয়াত ২৮:৭৬ পরিচয় করিয়ে দিয়েছে কারূনকে: সে মূসা (আঃ)-এর সম্প্রদায়ের লোক, বিপুল ধনভান্ডারের মালিক, নিজের লোকদের উপর বাড়াবাড়ি করেছিল। তার সম্প্রদায় প্রথমে তাকে বলেছিল, দম্ভ করো না, আল্লাহ দাম্ভিকদের ভালোবাসেন না। এ আয়াতে সেই নসিহতই থামা ছাড়া এগিয়ে চলে চারটি বাক্যে: আখিরাত খোঁজো, নিজের অংশ ভুলো না, ইহসান করো, বিপর্যয় চেয়ো না।"
          },
          {
            "en": "Who were the counsellors? At-Tabari reads the verse as Allah reporting what Qarun's people said to him, and he opens it with the charge that lies under their words: do not transgress against your people, Qarun, through the abundance of your wealth. Ibn Kathir, in the abridged English on 28:76, says it was the righteous among his people who exhorted him, by way of sincere advice and guidance. Ma'arif al-Qur'an calls them simply the Muslims.",
            "bn": "উপদেশদাতারা কারা ছিল? তাবারী আয়াতটি পড়েন কারূনের প্রতি তার সম্প্রদায়ের কথার বিবরণ হিসেবে, যা আল্লাহ জানিয়ে দিচ্ছেন। শুরুতেই তিনি তাদের কথার নিচে চাপা অভিযোগটা খুলে বলেন: হে কারূন, সম্পদের প্রাচুর্যের জোরে নিজের লোকদের উপর বাড়াবাড়ি করো না। ২৮:৭৬-এর আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, তার সম্প্রদায়ের নেককার লোকেরাই আন্তরিক নসিহত আর সৎ পরামর্শ হিসেবে তাকে বুঝিয়েছিল। মাআরিফুল কুরআন তাদের সোজা মুসলিম বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeking the Home With the Gift",
          "bn": "দান দিয়েই আখিরাতের খোঁজ"
        },
        "p": [
          {
            "en": "Wa-btaghi fima ataka-llahu-d-dara-l-akhirah: seek, in what Allah has given you, the home of the Hereafter. Ibn Kathir: use this abundant wealth and lavish blessing in obedience to your Lord, drawing near to Him by every kind of act of nearness that earns reward in the Hereafter. At-Tabari says it in other words: seek, with the wealth Allah gave you, the good things of the Hereafter, by working in obedience to Allah in this world. Al-Qurtubi names the home: it is Paradise.",
            "bn": "ওয়াবতাগি ফীমা আতাকাল্লাহুদ দারাল আখিরাহ: আল্লাহ তোমাকে যা দিয়েছেন, তার মধ্যে আখিরাতের আবাস খোঁজো। ইবন কাসীর বলেন: আল্লাহর দেওয়া এই বিপুল সম্পদ আর অঢেল নিয়ামত রবের আনুগত্যে কাজে লাগাও। নানা রকম নেক আমল দিয়ে তাঁর নৈকট্য খোঁজো, যার সওয়াব মিলবে আখিরাতে। তাবারী একই কথা বলেন অন্য শব্দে: দুনিয়ায় আল্লাহর আনুগত্যের কাজ করে, তাঁর দেওয়া সম্পদ দিয়ে আখিরাতের কল্যাণ তালাশ করো। কুরতুবী আবাসটির নামও বলে দেন: তা জান্নাত।"
          },
          {
            "en": "Al-Qurtubi adds a principle: it is the believer's due to spend the world on what benefits him in the Hereafter, not on tyranny and transgression. Al-Baghawi places the seeking in gratitude: that you give thanks to Allah for what He blessed you with and spend it in His pleasure. As-Sa'di frames it as an advantage: you hold means to the Hereafter that others do not, so seek with them what is with Allah, give in charity, and do not stop at satisfying desires and gathering pleasures.",
            "bn": "কুরতুবী এর সঙ্গে একটা মূলনীতি জুড়ে দেন। মুমিনের করণীয় হলো দুনিয়াকে এমন খাতে খরচ করা যা আখিরাতে তার কাজে আসে, দাম্ভিকতা আর জুলুমে নয়। বাগাভী এই খোঁজার জায়গা দেখান শোকরে: আল্লাহ যে নিয়ামত দিয়েছেন তার শোকর আদায় করা, আর তাঁর সন্তুষ্টির পথে তা খরচ করা। সা'দী একে দেখেন সুযোগ হিসেবে। তোমার হাতে আখিরাতের এমন উপকরণ আছে যা অন্যদের হাতে নেই। তাই তা দিয়ে আল্লাহর কাছে যা আছে তা খোঁজো, সদকা করো, শুধু চাহিদা মেটানো আর ভোগ জোগাড়ে আটকে থেকো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Share as Deeds Sent Ahead",
          "bn": "অংশ মানে আগে পাঠানো আমল"
        },
        "p": [
          {
            "en": "Then wa la tansa nasibaka mina-d-dunya: and do not forget your share of this world. Al-Qurtubi opens his comment with ikhtulifa fihi, it was disputed, and the commentators do split into two readings with early names behind each. This article sets them side by side and chooses neither. The first reading takes your share of this world to be the good you do in it for the Hereafter. Al-Qurtubi gives it to Ibn 'Abbas and the majority: do not waste your life by failing to do righteous work in your world.",
            "bn": "তারপর: ওয়ালা তানসা নাসীবাকা মিনাদ দুনইয়া, দুনিয়া থেকে তোমার অংশ ভুলে যেয়ো না। কুরতুবী এখানে আলোচনা শুরু করেন এক কথায়: এ নিয়ে মতভেদ আছে। সত্যিই ব্যাখ্যাকারেরা দুই মতে ভাগ হয়েছেন, আর দুই মতের পেছনেই প্রথম যুগের নাম আছে। এ লেখা দুটিকে পাশাপাশি রাখছে, কোনোটিকে বেছে নিচ্ছে না। প্রথম মত বলে, দুনিয়া থেকে তোমার অংশ হলো আখিরাতের জন্য দুনিয়ায় করা নেক আমল। কুরতুবী এ মত ইবন আব্বাস (রাঃ) ও অধিকাংশ আলিমের বলে উল্লেখ করেন: দুনিয়ায় নেক আমল না করে নিজের আয়ু নষ্ট করো না।"
          },
          {
            "en": "At-Tabari, who adopts this reading himself, gives its chains. From Ibn 'Abbas, by two routes: do not leave off working for Allah in this world; and, that you work in it for your Hereafter. From Mujahid, by several routes: working in obedience to Him, and in one, obedience to Allah is his share of the world, for which he is rewarded in the Hereafter. From Ibn Zayd: do not forget to send ahead from your world for your Hereafter, for there you will find only what you sent ahead.",
            "bn": "তাবারী নিজে এই মত গ্রহণ করেছেন, আর এর সনদগুলোও দিয়েছেন। ইবন আব্বাস (রাঃ) থেকে দুই সূত্রে: দুনিয়ায় আল্লাহর জন্য আমল করা ছেড়ে দিয়ো না; আর, দুনিয়ায় নিজের আখিরাতের জন্য আমল করবে। মুজাহিদ থেকে কয়েক সূত্রে: তাঁর আনুগত্যের আমল। একটি বর্ণনায় কথাটা আরও খোলা: আল্লাহর আনুগত্যই দুনিয়ায় মানুষের অংশ, যার প্রতিদান সে আখিরাতে পাবে। ইবন যায়দ বলেন: দুনিয়া থেকে আখিরাতের জন্য আগে পাঠাতে ভুলো না, কারণ সেখানে কেবল তা-ই পাবে যা আগে পাঠিয়েছ।"
          },
          {
            "en": "Al-Baghawi carries the same reading from Mujahid and Ibn Zayd and states its logic: the real share a person has of this world is to work in it for the Hereafter. As-Suddi said: through charity and keeping the ties of kinship. 'Ali said: do not forget your health, your strength, your youth and your wealth, to seek the Hereafter with them. Ma'arif al-Qur'an notes that on this reading the second clause repeats the first for emphasis, and that this portion alone truly belongs to a person; the rest belongs to the heirs.",
            "bn": "বাগাভীও মুজাহিদ ও ইবন যায়দের সূত্রে এই মত আনেন, আর এর যুক্তিটাও বলে দেন: দুনিয়া থেকে মানুষের আসল অংশ হলো আখিরাতের জন্য সেখানে আমল করা। সুদ্দী বলেন: সদকা আর আত্মীয়তার সম্পর্ক রক্ষার মাধ্যমে। আলী (রাঃ) বলেন: তোমার সুস্থতা, শক্তি, যৌবন আর সচ্ছলতা দিয়ে আখিরাত খুঁজতে ভুলো না। মাআরিফুল কুরআনের মন্তব্য, এ ব্যাখ্যায় দ্বিতীয় বাক্যটি প্রথমটিরই জোরালো পুনরাবৃত্তি। সেখানে আরও বলা হয়, এই অংশটুকুই আসলে মানুষের নিজের, বাকিটা যাবে ওয়ারিসদের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Share as Lawful Provision",
          "bn": "অংশ মানে হালাল রিজিক"
        },
        "p": [
          {
            "en": "The second reading takes your share to be your portion of lawful provision, which you are not to neglect. Qatada reported al-Hasan: what Allah has made lawful for you of it, for in that you have sufficiency and enough. Qatada himself, by another chain: seeking the lawful. Ibn Jurayj: the lawful in it. Al-Qurtubi assigns this reading to al-Hasan and Qatada: do not waste your share of your world in enjoying the lawful, seeking it, and looking to how your worldly affairs will end.",
            "bn": "দ্বিতীয় মত বলে, তোমার অংশ মানে হালাল রিজিকে তোমার ভাগ, যাকে অবহেলা করা চলবে না। কাতাদা হাসান থেকে বর্ণনা করেন: আল্লাহ দুনিয়ার যা তোমার জন্য হালাল করেছেন, তাতেই তোমার সচ্ছলতা আর যথেষ্টতা। আরেক সনদে কাতাদার নিজের কথা: হালাল তালাশ করা। ইবন জুরাইজ বলেন: দুনিয়ার হালাল। কুরতুবী এ মত হাসান ও কাতাদার বলে উল্লেখ করেন। তাঁদের কথায়, হালাল উপভোগ করা, হালাল খোঁজা আর দুনিয়ার কাজের পরিণামের দিকে নজর রাখা, এসবে তোমার ভাগ নষ্ট করো না।"
          },
          {
            "en": "Al-Qurtubi reports from Imam Malik: it is eating and drinking without excess. Al-Baghawi reports from Mansur ibn Zadhan: your sustenance and the sustenance of your family. Ibn Kathir lists what Allah has permitted, food, drink, clothing, dwellings and marriage, and adds: your Lord has a right over you, your self has a right over you, your family has a right over you, and your visitors have a right over you, so give each his due. The Muyassar reads it as enjoying the lawful without extravagance.",
            "bn": "কুরতুবী ইমাম মালিক থেকে আনেন: অপচয় ছাড়া খাওয়া ও পান করা। বাগাভী মানসূর ইবন যাযান থেকে আনেন: তোমার আর তোমার পরিবারের খোরাক। ইবন কাসীর আল্লাহর অনুমোদিত জিনিসের তালিকা দেন: খাবার, পানীয়, পোশাক, বাসস্থান আর বিয়ে। তারপর বলেন, তোমার উপর তোমার রবের হক আছে, তোমার নিজের হক আছে, তোমার পরিবারের হক আছে, তোমার মেহমানদেরও হক আছে। তাই প্রত্যেক হকদারকে তার হক বুঝিয়ে দাও। মুয়াসসার পড়ে এভাবে: অপচয় না করে হালাল উপভোগ।"
          },
          {
            "en": "As-Sa'di puts this reading in the counsellors' own voice: we do not order you to give away all your wealth in charity and be left with nothing; spend for your Hereafter, and enjoy your world in a way that neither dents your religion nor harms your Hereafter. Ma'arif al-Qur'an says the same in its own terms: do not become a pauper by giving everything away in charity, but keep something back for your own needs.",
            "bn": "সা'দী এই মতকে উপদেশদাতাদের মুখেই বসিয়ে দেন। যেন তারা বলছে: আমরা তোমাকে সব সম্পদ সদকা করে নিঃস্ব হয়ে যেতে বলছি না। আখিরাতের জন্য খরচ করো, আর দুনিয়াকে এমনভাবে উপভোগ করো যাতে তোমার দ্বীনে চিড় না ধরে, আখিরাতেরও ক্ষতি না হয়। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: সব দান করে দিয়ে কাঙাল হয়ে যেয়ো না, নিজের প্রয়োজনের জন্যও কিছু রেখে দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Stern Warning or Gentle Word",
          "bn": "কড়া সতর্কতা, না কোমল কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi, quoting Ibn 'Atiyya, describes what each reading does to the tone of the counsel. On the first, the sentence is severity in admonition: even your share of the world is only what you work for the Hereafter. On the second, it carries some gentleness toward Qarun and a setting right of what he desires, and Ibn 'Atiyya says such gentleness must be used with whoever is being admonished, for fear that he recoil from harshness.",
            "bn": "কুরতুবী ইবন আতিয়্যার কথা উদ্ধৃত করে দেখান, কোন মত নসিহতের সুর কীভাবে বদলে দেয়। প্রথম মতে বাক্যটি উপদেশে কঠোরতা: দুনিয়া থেকে তোমার অংশও শুধু সেটুকু, যা আখিরাতের জন্য করো। দ্বিতীয় মতে এতে কারূনের প্রতি খানিকটা নরম ভাব আছে, তার মনের চাওয়াটাকে সঠিক খাতে আনার চেষ্টা আছে। ইবন আতিয়্যা বলেন, যাকে উপদেশ দেওয়া হয় তার সঙ্গে এমন নরম ভাবই রাখা দরকার, নইলে কঠোরতায় সে মুখ ফিরিয়ে নিতে পারে।"
          },
          {
            "en": "Al-Qurtubi then says the two readings were joined by Ibn 'Umar in his saying: till for your world as though you will live forever, and work for your Hereafter as though you will die tomorrow. He also quotes Ibn al-'Arabi, who called Qatada's gloss, the lawful is your share of the world, the finest thing said on the clause, and who took Imam Malik's words as a reply to those who go to extremes in worship and austerity. Between the two readings stands al-Hasan's line, carried by at-Tabari and al-Baghawi alike: send ahead the surplus, and keep what gets you by.",
            "bn": "এরপর কুরতুবী বলেন, দুই মতকে এক করেছেন ইবন উমর (রাঃ) তাঁর এই কথায়: দুনিয়ার জন্য এমনভাবে চাষ করো যেন চিরকাল বাঁচবে, আর আখিরাতের জন্য এমনভাবে আমল করো যেন কালই মারা যাবে। তিনি ইবনুল আরাবীর কথাও আনেন। ইবনুল আরাবীর চোখে এ বাক্যের সবচেয়ে চমৎকার ব্যাখ্যা কাতাদার: হালালই দুনিয়া থেকে তোমার অংশ। আর ইমাম মালিকের কথাকে তিনি দেখেছেন ইবাদত ও কৃচ্ছ্রসাধনে বাড়াবাড়িকারীদের জবাব হিসেবে। দুই মতের মাঝখানে দাঁড়িয়ে আছে হাসানের কথা, যা তাবারী ও বাগাভী দুজনেই এনেছেন: বাড়তিটা আগে পাঠাও, আর যতটুকু দিয়ে চলে যায় ততটুকু রাখো।"
          },
          {
            "en": "Al-Qurtubi records one more reading without naming its holder, under qila, it was said: the share meant is the shroud. On this reading the clause continues the warning, as if they said: do not forget that you will leave all your wealth except this share of yours, the shroud. He cites two lines of verse in that spirit. One says your share of all you gather through the years is two sheets you are wound in, and embalming spice. The other asks of the man who owned the whole world: did he leave it with anything but cotton and a shroud?",
            "bn": "কুরতুবী আরেকটি মত আনেন 'বলা হয়েছে' শব্দে, কার মত তা না বলে: এখানে অংশ মানে কাফন। এ পাঠে বাক্যটি সতর্কবাণীরই ধারাবাহিকতা। যেন তারা বলছে, ভুলো না, তোমার সব সম্পদ তুমি রেখে যাবে, শুধু তোমার এই অংশটুকু ছাড়া, আর তা হলো কাফন। এ ভাবের দুটি কবিতার চরণও তিনি উদ্ধৃত করেন। একটি বলে, সারা জীবন যা জমাও তা থেকে তোমার ভাগ দুটি চাদর, যাতে তোমাকে মোড়ানো হবে, আর খানিকটা সুগন্ধি। অন্যটি প্রশ্ন করে: গোটা দুনিয়ার মালিক যে ছিল, সে কি তুলা আর কাফন ছাড়া কিছু নিয়ে বিদায় নিয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Good Measured by Good Received",
          "bn": "পাওয়া কল্যাণের মাপে কল্যাণ"
        },
        "p": [
          {
            "en": "Wa ahsin kama ahsana-llahu ilayk: and do good as Allah has done good to you. Ibn Kathir turns the good outward: be good to His creation as He has been good to you. The Muyassar: be good to people with charity, as Allah has been good to you with this great wealth. As-Sa'di: to the servants of Allah. At-Tabari makes it a matter of spending: do well in spending the wealth Allah gave you, in its proper ways, as Allah did well by you in widening it for you.",
            "bn": "ওয়া আহসিন কামা আহসানাল্লাহু ইলাইক: আল্লাহ যেমন তোমার প্রতি ইহসান করেছেন, তুমিও তেমনি ইহসান করো। ইবন কাসীর এই কল্যাণকে বাইরের দিকে ফেরান: তিনি যেমন তোমার প্রতি দয়া করেছেন, তুমিও তাঁর সৃষ্টির প্রতি দয়া করো। মুয়াসসার বলে: আল্লাহ যেমন এত সম্পদ দিয়ে তোমার উপকার করেছেন, তুমিও সদকা দিয়ে মানুষের উপকার করো। সা'দীর ভাষায়: আল্লাহর বান্দাদের প্রতি। তাবারী একে খরচের প্রশ্ন বানান। আল্লাহ সম্পদ বাড়িয়ে তোমার প্রতি যে অনুগ্রহ করেছেন, তেমনি তাঁর দেওয়া সম্পদ সঠিক খাতে সুন্দরভাবে খরচ করো।"
          },
          {
            "en": "Al-Qurtubi's first gloss turns the good toward Allah: obey Allah and worship Him, as He has blessed you. Al-Baghawi gives the same, do good by obeying Allah as He did good to you with His blessing, and then, under qila, do good to people. Al-Qurtubi also records, under qila, that it is a command to support the poor, and quotes Ibn al-'Arabi: there are many sayings on it, and what gathers them is using Allah's blessings in obedience to Allah. In every gloss the word kama, as, is the hinge: the good asked for is measured by the good received.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যা কল্যাণকে আল্লাহর দিকে ফেরায়: তিনি যেমন তোমাকে নিয়ামত দিয়েছেন, তেমনি তাঁর আনুগত্য ও ইবাদত করো। বাগাভীও একই কথা বলেন: আল্লাহ যেমন নিয়ামত দিয়ে তোমার প্রতি ইহসান করেছেন, তুমিও তাঁর আনুগত্য দিয়ে ইহসান করো। তারপর 'বলা হয়েছে' শব্দে আনেন: মানুষের প্রতি ইহসান করো। কুরতুবীও 'বলা হয়েছে' শব্দে আনেন, এটা মিসকিনদের পাশে দাঁড়ানোর আদেশ। তিনি ইবনুল আরাবীর কথাও উদ্ধৃত করেন: এ নিয়ে বহু মত আছে, আর সবগুলোর সারকথা হলো আল্লাহর নিয়ামতকে আল্লাহর আনুগত্যে লাগানো। প্রতিটি ব্যাখ্যার কেন্দ্রে 'কামা', মানে 'যেমন'। যে কল্যাণ চাওয়া হচ্ছে, তার মাপ পাওয়া কল্যাণ।"
          },
          {
            "en": "For his first gloss al-Qurtubi points to the hadith on ihsan. It is in Sahih al-Bukhari (50), in Abu Hurayra's account of the day Jibril came to the Prophet ﷺ and asked about faith, Islam, ihsan and the Hour. Its exchange on ihsan, in the Dar-us-Salam English translation, reads: 'Then he further asked, What is Ihsan (perfection)? Allah's Messenger (ﷺ) replied, To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.' Al-Bukhari placed the narration in his Sahih.",
            "bn": "প্রথম ব্যাখ্যার সমর্থনে কুরতুবী ইহসান-বিষয়ক হাদীসের দিকে ইঙ্গিত করেন। হাদীসটি সহীহ বুখারীতে আছে (৫০), আবূ হুরায়রা (রাঃ)-এর বর্ণনায়। সেদিন জিবরীল (আঃ) নবী ﷺ-এর কাছে এসে ঈমান, ইসলাম, ইহসান আর কিয়ামত সম্পর্কে প্রশ্ন করেছিলেন। ইহসান নিয়ে প্রশ্নোত্তরটি এমন: তিনি জিজ্ঞেস করলেন, ইহসান কী? তিনি বললেন: আল্লাহর ইবাদত এমনভাবে করা, যেন তুমি তাঁকে দেখছ। আর যদি তুমি তাঁকে না দেখো, তবে তিনি তো তোমাকে দেখছেন। বুখারী এ বর্ণনাটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Corruption He Was Told to Shun",
          "bn": "যে বিপর্যয় থেকে তাকে থামানো হলো"
        },
        "p": [
          {
            "en": "Wa la tabghi-l-fasada fi-l-ard: and do not seek corruption in the land. Ibn Kathir: do not let your aim, in what you have, be to corrupt the earth with it and harm Allah's creation. At-Tabari ties it to the fault 28:76 has already named: do not seek what Allah has forbidden you of transgression against your people, and the Muyassar keeps his wording. Al-Qurtubi: do not do acts of disobedience. Al-Baghawi states it as a rule: whoever disobeys Allah has sought corruption in the land.",
            "bn": "ওয়ালা তাবগিল ফাসাদা ফিল আরদ: দেশে বিপর্যয় চেয়ো না। ইবন কাসীর বলেন: তোমার হাতে যা আছে, তা দিয়ে জমিনে ফাসাদ ছড়ানো আর আল্লাহর সৃষ্টির ক্ষতি করা যেন তোমার লক্ষ্য না হয়। তাবারী একে জুড়ে দেন সেই দোষের সঙ্গে, যার নাম ২৮:৭৬ আগেই নিয়েছে: নিজের লোকদের উপর বাড়াবাড়ি, যা আল্লাহ তোমার জন্য হারাম করেছেন, তা চেয়ো না। মুয়াসসার তাঁর শব্দগুলোই রাখে। কুরতুবী বলেন: গুনাহের কাজ করো না। বাগাভী একে নিয়মের রূপ দেন: যে আল্লাহর নাফরমানি করল, সে-ই দেশে বিপর্যয় চাইল।"
          },
          {
            "en": "As-Sa'di names three forms of it: arrogance, working in disobedience to Allah, and being so taken up with the blessings that a person is distracted from Him who gave them. The verse then closes, inna-llaha la yuhibbu-l-mufsidin, Allah does not love the corrupters. At-Tabari reads the corrupters as those who commit transgression and sins. As-Sa'di adds that Allah will punish them for it with the severest punishment, and the Muyassar that He will requite them for their evil deeds.",
            "bn": "সা'দী এর তিনটি রূপের নাম বলেন: অহংকার, আল্লাহর নাফরমানির কাজ, আর নিয়ামতে এমন মগ্ন হয়ে পড়া যে নিয়ামতদাতার দিক থেকে মন সরে যায়। তারপর আয়াত শেষ হয়: ইন্নাল্লাহা লা ইউহিব্বুল মুফসিদীন, আল্লাহ বিপর্যয় সৃষ্টিকারীদের ভালোবাসেন না। তাবারীর মতে মুফসিদীন তারা, যারা বাড়াবাড়ি আর গুনাহে লিপ্ত। সা'দী যোগ করেন, এর জন্য আল্লাহ তাদের কঠিনতম শাস্তি দেবেন। মুয়াসসার বলে, তিনি তাদের মন্দ কাজের প্রতিফল দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Would Not Hear",
          "bn": "যে শুনতে চায়নি"
        },
        "p": [
          {
            "en": "Of Qarun himself, the abridged Ibn Kathir on 28:76 records from Ibn 'Abbas that he was the son of Musa's paternal uncle, and names Ibrahim an-Nakha'i, Qatada, Malik ibn Dinar, Ibn Jurayj and others as saying he was Musa's cousin. The counsel was refused. In 28:78 he answers: I was only given it because of knowledge I have. In 28:79 he goes out before his people in his adornment, and in 28:81 the earth swallows him and his home, with no company to help him besides Allah.",
            "bn": "কারূনের পরিচয় নিয়ে ইবন কাসীরের সংক্ষিপ্ত সংস্করণ ২৮:৭৬-এর আলোচনায় ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে, সে ছিল মূসা (আঃ)-এর চাচাতো ভাই। ইবরাহীম নাখঈ, কাতাদা, মালিক ইবন দীনার, ইবন জুরাইজ ও আরও অনেকে একই কথা বলেছেন বলে সেখানে উল্লেখ আছে। নসিহত সে মানেনি। ২৮:৭৮-এ তার জবাব: এ সম্পদ তো আমি পেয়েছি আমার জ্ঞানের জোরে। ২৮:৭৯-এ সে জাঁকজমক নিয়ে লোকদের সামনে বের হয়। আর ২৮:৮১-এ জমিন তাকে ও তার ঘরকে গ্রাস করে নেয়। আল্লাহ ছাড়া তাকে সাহায্য করার মতো কোনো দল ছিল না।"
          },
          {
            "en": "Qarun is a condemned figure, and these verses describe one man, his wealth, his refusal and his end. They describe what the text describes and license nothing against any living person or community, rich or poor; the verse itself never blames the wealth, only what he did with it. What it leaves its reader are four clauses that fit whatever Allah has given: seek the Hereafter with it; do not forget your share, on either reading; do good as good was done to you; and do not seek corruption in the land.",
            "bn": "কারূন এক নিন্দিত চরিত্র। এই আয়াতগুলো একজন মানুষের কথা বলে: তার সম্পদ, তার অস্বীকার আর তার পরিণতি। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ধনী হোক বা গরিব, কিছু করার অনুমতি এখান থেকে মেলে না। আয়াত নিজে কখনো সম্পদকে দোষ দেয়নি, দোষ দিয়েছে সম্পদ নিয়ে তার আচরণকে। পাঠকের জন্য সে রেখে যায় চারটি কথা, আল্লাহ যাকে যা দিয়েছেন সবার বেলায় খাটে: তা দিয়ে আখিরাত খোঁজো; নিজের অংশ ভুলো না, যে মতেই পড়ো; যেমন কল্যাণ পেয়েছ তেমন কল্যাণ করো; আর দেশে বিপর্যয় চেয়ো না।"
          }
        ]
      }
    ]
  },
  "28:79": {
    "sections": [
      {
        "h": {
          "en": "Out Before His People",
          "bn": "লোকদের সামনে বেরিয়ে আসা"
        },
        "p": [
          {
            "en": "Fa-kharaja ʿala qawmihi fi zinatihi: so he went out before his people in his adornment. The fa ties the scene to what came just before. In 28:78 Qarun met his people's counsel with a claim, I was given it only because of knowledge I have. Ma'arif al-Qur'an, in the passage it files with this verse, finds the more plausible sense of that knowledge to be skill in trade and earning, and answers that the skill itself was a gift of Allah.",
            "bn": "ফাখারাজা আলা কাওমিহী ফী যীনাতিহী: অতঃপর সে সাজসজ্জা নিয়ে তার লোকদের সামনে বেরিয়ে এল। শুরুর 'ফা' দৃশ্যটাকে ঠিক আগের কথার সঙ্গে বেঁধে দেয়। ২৮:৭৮ আয়াতে লোকেরা কারূনকে উপদেশ দিয়েছিল, আর সে জবাবে দাবি করেছিল: এ সম্পদ আমাকে দেওয়া হয়েছে আমার নিজের জ্ঞানের কারণে। মাআরিফুল কুরআন এ আয়াতের সঙ্গে রাখা আলোচনায় বলে, সেই জ্ঞানের বেশি সংগত অর্থ হলো ব্যবসা আর উপার্জনের দক্ষতা। সঙ্গে জবাবও দেয়: ওই দক্ষতাও আল্লাহরই দান।"
          },
          {
            "en": "So the order of the story is plain: first the claim, then the procession. Al-Muyassar names the purpose in one phrase. He went out intending by it to display his greatness and the abundance of his wealth. Ibn Kathir and as-Sa'di both set the scene on a single day, dhata yawm. The verse gives Qarun no words here at all. He says nothing; he only appears, and lets the finery stand behind the claim he has just made. Every word spoken in the verse belongs to the people watching.",
            "bn": "গল্পের ধারাটা তাই পরিষ্কার। আগে দাবি, তারপর শোভাযাত্রা। মুয়াসসার উদ্দেশ্যটা এক কথায় বলে দেয়: নিজের বড়ত্ব আর সম্পদের প্রাচুর্য দেখানোর ইচ্ছা নিয়েই সে বেরিয়েছিল। ইবন কাসীর ও সা'দী দুজনেই ঘটনাটাকে একটি দিনের ঘটনা বলেন, যাতা ইয়াওম, কোনো এক দিন। এখানে আয়াত কারূনের মুখে কোনো কথা দেয়নি। সে কিছু বলে না, শুধু হাজির হয়। এইমাত্র যে দাবি সে করেছে, তার পেছনে দাঁড় করিয়ে দেয় নিজের জাঁকজমক। আয়াতে যত কথা উচ্চারিত হয়েছে, সবই দর্শকদের মুখের।"
          }
        ]
      },
      {
        "h": {
          "en": "Finery as He Counted It",
          "bn": "তার চোখে যা সাজসজ্জা"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the phrase with care. His people are the Children of Israel, and the zina is what Qarun regarded as adornment from the goods of this life: clothes, mounts and display. He reads fi zinatihi as maʿa zinatihi, with his adornment, and cites a line of poetry in which fi carries the same sense of with. His wording places the valuation inside Qarun's own eyes. It was adornment as he counted it.",
            "bn": "কুরতুবী শব্দগুলোর ব্যাখ্যা দেন সাবধানে। তার লোক মানে বনী ইসরাঈল। আর যীনা মানে দুনিয়ার ভোগ্যবস্তুর মধ্যে কারূন যেগুলোকে সাজসজ্জা মনে করত: পোশাক, বাহন আর জৌলুস। ফী যীনাতিহী-কে তিনি পড়েন মাআ যীনাতিহী, অর্থাৎ সাজসজ্জাসহ। প্রমাণ হিসেবে আনেন একটি কবিতার চরণ, যেখানে 'ফী' একই অর্থে 'সঙ্গে' বোঝায়। তাঁর শব্দচয়নে মূল্য বিচারটা থাকে কারূনের নিজের চোখে। এ ছিল তার নিজের হিসাবের সাজ।"
          },
          {
            "en": "Ibn Kathir describes great adornment and a dazzling show: mounts, and fine clothes on him and on his servants and retinue. As-Sa'di says he came out in the highest state his worldly life could reach. He had prepared and beautified himself with the most he was able, and such adornment, from a man like him, is usually immense, gathering together the world's adornment, its flower, its brightness, its freshness and its pride.",
            "bn": "ইবন কাসীর বর্ণনা করেন বিশাল সাজসজ্জা আর চোখধাঁধানো জৌলুসের কথা: বাহন, আর তার নিজের গায়ে এবং তার চাকর ও লোকলস্করের গায়ে দামি পোশাক। সা'দী বলেন, দুনিয়ার জীবনে তার পক্ষে যত উঁচু অবস্থায় থাকা সম্ভব, সেই অবস্থায় সে বেরিয়েছিল। যতটা পারে প্রস্তুতি নিয়েছিল, নিজেকে সাজিয়েছিল। তার মতো লোকের সাজ সাধারণত হয় বিপুল। দুনিয়ার শোভা, তার ফুল, তার ঝলক, তার সতেজতা আর তার অহংকার, সব যেন এক জায়গায় জড়ো হয়েছিল।"
          },
          {
            "en": "Then as-Sa'di turns from the man to the effect. In that state the eyes fixed on him, his attire filled the hearts, and his adornment beguiled the souls. The order matters. Before any word is spoken, the sight has already done its work on the watchers. The verse studies what a display does to the people who look at it.",
            "bn": "এরপর সা'দী মানুষটির কথা ছেড়ে তার প্রভাবের দিকে যান। ওই অবস্থায় সবার চোখ তার উপর আটকে গেল। তার পোশাক মন ভরে দিল, তার সাজ মানুষের প্রাণ কেড়ে নিল। ক্রমটা লক্ষ করার মতো। কেউ একটি কথা বলার আগেই দৃশ্যটা দর্শকদের উপর নিজের কাজ সেরে ফেলেছে। আয়াতটি তাই দেখায়, জাঁকজমক তাদের কী করে, যারা দাঁড়িয়ে তা দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Colours the Narrators Recalled",
          "bn": "বর্ণনাকারীদের স্মৃতির রং"
        },
        "p": [
          {
            "en": "The verse says zina and stops. The early authorities supplied a picture, and at-Tabari collects it, saying the adornment, as it has been mentioned, was garments dyed deep red. From Jabir he reports crimson; from Mujahid, Ibrahim an-Nakhaʿi and al-Hasan, red garments, al-Hasan adding yellow. Mujahid, in another report, has white horses with red saddles and riders in safflower-dyed clothes, and Ibn Jurayj has a grey mule and a train of slave women.",
            "bn": "আয়াত শুধু 'যীনা' বলেই থেমে যায়। প্রথম যুগের আলিমরা একটা ছবি জুড়ে দিয়েছেন, আর তাবারী তা জড়ো করেছেন। তিনি বলেন, যেমনটা বর্ণিত আছে, সেই সাজ ছিল গাঢ় লাল রঙে রাঙানো পোশাক। জাবির (রাঃ) থেকে তিনি আনেন টকটকে লাল রং। মুজাহিদ, ইবরাহীম নাখঈ আর হাসান থেকে লাল পোশাক, হাসান তার সঙ্গে হলুদও যোগ করেন। আরেক বর্ণনায় মুজাহিদ বলেন সাদা ঘোড়া আর লাল জিনের কথা, আরোহীদের গায়ে কুসুম ফুলে রাঙানো কাপড়। ইবন জুরাইজ বলেন ধূসর খচ্চর আর দাসীদের এক সারির কথা।"
          },
          {
            "en": "The numbers do not agree. Qatada, introducing it with we were told, has them ride out on four thousand mounts; Ibn Zayd, from what his father used to mention, says seventy thousand. Al-Baghawi adds Muqatil's version, with a golden saddle and four thousand horsemen. Al-Qurtubi gathers much the same and sets it on a feast day, recording al-Ghaznawi's view that it was the Sabbath. None of this is in the verse, and none of it comes from the Prophet ﷺ. It may colour the scene; nothing should be built on a colour or a number.",
            "bn": "সংখ্যাগুলো মেলে না। কাতাদা 'আমাদের জানানো হয়েছে' বলে শুরু করে বলেন, তারা ৪ হাজার বাহনে চড়ে বেরিয়েছিল। ইবন যাইদ বাবার মুখে যা শুনতেন তা থেকে বলেন ৭০ হাজার। বাগাভী যোগ করেন মুকাতিলের বর্ণনা: সোনার জিন আর ৪ হাজার অশ্বারোহী। কুরতুবী প্রায় একই কথা জড়ো করেন এবং দিনটাকে বলেন ঈদের দিন, সঙ্গে গাযনাবীর মত উল্লেখ করেন যে দিনটা ছিল শনিবার। এর কিছুই আয়াতে নেই, আর কিছুই নবী ﷺ থেকে আসেনি। এগুলো দৃশ্যে রং দিতে পারে। কিন্তু কোনো রং বা সংখ্যার উপর কিছু দাঁড় করানো ঠিক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by Their Wanting",
          "bn": "চাওয়া দিয়েই যাদের পরিচয়"
        },
        "p": [
          {
            "en": "Then the crowd speaks: qala alladhina yuriduna al-hayata ad-dunya, said those who want the life of this world. The verse does not name them by wealth or poverty, tribe or rank. It names them by what they want. As-Sa'di defines them exactly: those whose will had fastened on this world until it became the farthest point of their desire, with no will left for anything beyond it. At-Tabari reads the object a little more narrowly: those of Qarun's people who wanted the adornment of the life of this world.",
            "bn": "এবার ভিড় কথা বলে: কালাল্লাযীনা ইউরীদূনাল হায়াতাদ দুনইয়া, যারা দুনিয়ার জীবন চায় তারা বলল। আয়াত তাদের পরিচয় দেয়নি ধনী-গরিব দিয়ে, গোত্র বা পদমর্যাদা দিয়েও নয়। পরিচয় দিয়েছে তাদের চাওয়া দিয়ে। সা'দী তাদের সংজ্ঞা দেন নিখুঁতভাবে: যাদের ইচ্ছা দুনিয়াতেই আটকে গেছে, দুনিয়াই হয়ে গেছে তাদের আকাঙ্ক্ষার শেষ সীমা, এর বাইরে আর কিছুর ইচ্ছা তাদের নেই। তাবারী বিষয়টাকে একটু সরু করে পড়েন: কারূনের লোকদের মধ্যে যারা দুনিয়ার জীবনের সাজসজ্জা চাইত।"
          },
          {
            "en": "Ibn Kathir describes them as people who lean toward the world's glitter and adornment, and al-Muyassar spells out what they wished for: Qarun's wealth, his adornment and his standing, al-jah. Three things, not one; the wish took in the whole figure he cut, not only the money. The same verb returns four verses later. In 28:83 the home of the Hereafter is assigned to those who do not want height on the earth or corruption. The surah sorts people by their wanting before it speaks of their doing.",
            "bn": "ইবন কাসীর তাদের বর্ণনা দেন এমন লোক হিসেবে, যাদের মন দুনিয়ার চাকচিক্য আর সাজের দিকে ঝুঁকে থাকে। মুয়াসসার খুলে বলে তারা কী চেয়েছিল: কারূনের সম্পদ, তার সাজসজ্জা আর তার প্রতিপত্তি, আল-জাহ। একটি নয়, তিনটি জিনিস। ইচ্ছাটা শুধু টাকার জন্য ছিল না, ছিল তার গোটা চেহারাটার জন্য। একই ক্রিয়া চারটি আয়াত পরে আবার আসে। ২৮:৮৩ আয়াতে আখিরাতের ঘর রাখা হয়েছে তাদের জন্য, যারা পৃথিবীতে উচ্চতা চায় না, বিপর্যয়ও চায় না। কাজের কথা বলার আগে সূরাটি মানুষকে ভাগ করে তাদের চাওয়া দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers Who Wished, or Others",
          "bn": "মুমিনদের আকাঙ্ক্ষা, নাকি অন্যদের"
        },
        "p": [
          {
            "en": "Who were these people? Al-Qurtubi records two answers and settles on neither. One, introduced with it was said: they were believers of that time, who wished for wealth like his out of a desire for this world. The other, again with it was said: they were people who did not believe in the Hereafter and had no desire for it, the disbelievers. The first reading makes the wish a weakness inside faith. The second makes it the natural speech of a heart that sees nothing past the present.",
            "bn": "এরা কারা ছিল? কুরতুবী দুটি উত্তর উল্লেখ করেন, কোনোটিকেই চূড়ান্ত করেন না। একটি 'বলা হয়েছে' দিয়ে শুরু: তারা ছিল সে যুগের মুমিন, দুনিয়ার প্রতি টানের কারণে কারূনের মতো সম্পদ কামনা করেছিল। অন্যটিও 'বলা হয়েছে' দিয়ে: তারা এমন লোক, যারা আখিরাতে বিশ্বাস করত না, আখিরাতের প্রতি তাদের কোনো আগ্রহও ছিল না, অর্থাৎ কাফির। প্রথম পাঠে আকাঙ্ক্ষাটা ঈমানের ভেতরের এক দুর্বলতা। দ্বিতীয় পাঠে তা এমন হৃদয়ের স্বাভাবিক কথা, যে বর্তমানের বাইরে কিছুই দেখে না।"
          },
          {
            "en": "As-Sa'di comes at the question from another side. He does not ask about their creed. He says the onlookers split into two groups, and each spoke according to what it held of himma and desire, its reach of aspiration. On his reading, what divides the crowd is how high its wanting climbs. The verse leaves the identity open, and so should the reader. What it does make plain is that a single sight drew two opposite responses, and the next verse gives the second.",
            "bn": "সা'দী প্রশ্নটায় ঢোকেন অন্য দিক থেকে। তাদের আকীদা নিয়ে তিনি প্রশ্ন তোলেন না। তিনি বলেন, দর্শকেরা দুই দলে ভাগ হয়ে গেল, আর প্রত্যেকে কথা বলল নিজের হিম্মত আর আকাঙ্ক্ষা অনুযায়ী। তাঁর পাঠে ভিড়কে ভাগ করে দেয় চাওয়াটা কত উঁচুতে ওঠে, সেটাই। এরা ঠিক কারা, আয়াত তা খোলা রেখেছে, পাঠকেরও খোলা রাখা উচিত। আয়াত যা স্পষ্ট করে তা হলো, একই দৃশ্য দুটি বিপরীত সাড়া জাগিয়েছিল। দ্বিতীয় সাড়াটা আসে পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "True Inside a Small Frame",
          "bn": "ছোট ফ্রেমের ভেতরে সত্য"
        },
        "p": [
          {
            "en": "Ya layta lana mithla ma utiya Qarun: if only we had the like of what Qarun was given. Then innahu la-dhu hazzin ʿazim: he is indeed one of great fortune. The commentators gloss hazz alike. At-Tabari: a portion of this world. Al-Qurtubi and Ibn Kathir: an ample share of this world. Al-Baghawi: of wealth. The abridged English Ibn Kathir: he is very lucky and has a great share in this world. Every gloss adds the same limit, of this world, and the limit carries the point.",
            "bn": "ইয়া লাইতা লানা মিসলা মা ঊতিয়া কারূন: হায়, কারূনকে যা দেওয়া হয়েছে আমাদেরও যদি তেমন থাকত! তারপর ইন্নাহূ লাযূ হাযযিন আযীম: নিশ্চয়ই সে মহা ভাগ্যবান। 'হায' শব্দের ব্যাখ্যায় তাফসীরকারেরা একমত। তাবারী বলেন, দুনিয়ার একটা অংশ। কুরতুবী ও ইবন কাসীর বলেন, দুনিয়ার প্রচুর অংশ। বাগাভী বলেন, সম্পদের অংশ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, সে খুব ভাগ্যবান, দুনিয়াতে তার বড় অংশ আছে। প্রতিটি ব্যাখ্যা একই সীমা টেনে দেয়, দুনিয়ার। আসল কথাটা ওই সীমাতেই।"
          },
          {
            "en": "Here as-Sa'di makes a striking concession. They spoke the truth, he says: he truly was a man of great fortune, if the matter ended at their desires and there were no other home beyond this world. He had been given of it what brings the utmost enjoyment of worldly comfort, and with it he could reach everything he sought. The admirers' sentence is not a lie. It is true inside a frame that is too small, and the error lies in the frame.",
            "bn": "এখানে সা'দী একটা চমকে দেওয়ার মতো কথা স্বীকার করেন। তিনি বলেন, তারা সত্যই বলেছিল। সে সত্যিই মহা ভাগ্যবান ছিল, যদি ব্যাপারটা তাদের কামনাতেই শেষ হয়ে যেত আর দুনিয়ার পরে অন্য কোনো ঘর না থাকত। দুনিয়ার সুখভোগের চূড়ান্ত যা, তার সবই তাকে দেওয়া হয়েছিল। তা দিয়ে সে যা চাইত তা-ই হাতে পেত। ভক্তদের কথাটা তাই মিথ্যা নয়। কথাটা সত্য, তবে খুব ছোট এক ফ্রেমের ভেতরে। ভুলটা ফ্রেমে।"
          },
          {
            "en": "As-Sa'di then names the fault. An aspiration that makes this its final aim and the end of its seeking is among the lowest of aspirations, without the least climb toward the high aims and precious goals. The reply comes in 28:80, from those given knowledge. Ma'arif al-Qur'an, discussing that verse, notes how it sets them against those who want this life: it is not their way to make wealth the object of life; they take of it what their needs require and stay content.",
            "bn": "তারপর সা'দী দোষটার নাম বলেন। যে হিম্মত এটাকেই চূড়ান্ত লক্ষ্য আর চাওয়ার শেষ সীমা বানায়, তা সবচেয়ে নিচু হিম্মতগুলোর একটি। উঁচু লক্ষ্য আর দামি প্রাপ্তির দিকে তার সামান্যতম ওঠাও নেই। জবাব আসে ২৮:৮০ আয়াতে, যাদের জ্ঞান দেওয়া হয়েছিল তাদের মুখে। মাআরিফুল কুরআন ওই আয়াতের আলোচনায় দেখায়, আয়াতটি জ্ঞানীদের দাঁড় করিয়েছে দুনিয়া-চাওয়া লোকদের মুখোমুখি। সম্পদকে জীবনের লক্ষ্য বানানো জ্ঞানীদের স্বভাব নয়। প্রয়োজন মেটাতে যতটুকু লাগে, ততটুকু নেন, আর তাতেই সন্তুষ্ট থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Only Wishes Allowed",
          "bn": "যে দুটি কামনা বৈধ"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a hadith to it. Two sound narrations speak to the same wish in general terms, and neither is reported about this verse. Sahih al-Bukhari (73) records from ʿAbdullah ibn Masʿud that the Prophet ﷺ said: \"Do not wish to be like anyone except in two cases. (The first is) A person, whom Allah has given wealth and he spends it righteously; (the second is) the one whom Allah has given wisdom (the Holy Qur'an) and he acts according to it and teaches it to others.\"",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে দুটি সহীহ বর্ণনা সাধারণভাবে একই আকাঙ্ক্ষার কথা বলে, যদিও কোনোটিই এ আয়াত প্রসঙ্গে বর্ণিত নয়। সহীহ বুখারী (৭৩) আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করে, নবী ﷺ বলেছেন: \"দুটি ক্ষেত্র ছাড়া কারও মতো হওয়ার কামনা কোরো না। এক, যাকে আল্লাহ সম্পদ দিয়েছেন, আর সে তা ন্যায়ের পথে খরচ করে। দুই, যাকে আল্লাহ হিকমত (কুরআন) দিয়েছেন, আর সে সে অনুযায়ী আমল করে এবং অন্যকে শেখায়।\""
          },
          {
            "en": "Set beside 28:79, the hadith does not leave wealth out of what may be wished for. It names wealth, and ties the wish to one use of it: spending it rightly. The crowd wished for Qarun's wealth as it looked that day, in procession. A second narration speaks to the eyes. Sahih Muslim (2963) records from Abu Hurayra that the Messenger of Allah ﷺ said: \"Look at those who stand at a lower level than you but don't look at those who stand at a higher level than you, for that is better-suited that you do not disparage Allah's favors.\"",
            "bn": "২৮:৭৯ আয়াতের পাশে রাখলে দেখা যায়, হাদীসটি কামনার তালিকা থেকে সম্পদকে বাদ দেয়নি। সম্পদের নামই নিয়েছে, তবে কামনাটাকে বেঁধে দিয়েছে তার একটি ব্যবহারের সঙ্গে: ন্যায়ের পথে খরচ। ভিড় কারূনের সম্পদ চেয়েছিল সেদিনের শোভাযাত্রায় যেমন দেখাচ্ছিল, তেমন করে। দ্বিতীয় বর্ণনাটি চোখের কথা বলে। সহীহ মুসলিম (২৯৬৩) আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের চেয়ে যারা নিচে আছে তাদের দিকে তাকাও, তোমাদের চেয়ে যারা উপরে আছে তাদের দিকে তাকিয়ো না। আল্লাহর নিয়ামতকে তুচ্ছ না ভাবার জন্য এটাই বেশি উপযোগী।\""
          },
          {
            "en": "The crowd in this verse did what the second narration warns against: every eye went up. As-Sa'di's phrase, that the eyes fixed on Qarun, catches the posture exactly. The hadith gives its own reason for looking down instead, so that a person does not belittle the favours of Allah already in hand. Neither narration names Qarun, and neither is offered as the explanation of the verse. They stand beside it as teaching on the same human pull.",
            "bn": "এ আয়াতের ভিড় ঠিক সেটাই করেছিল, যা থেকে দ্বিতীয় বর্ণনা সাবধান করে: সবার চোখ উঠে গিয়েছিল উপরের দিকে। সা'দীর কথা, সবার চোখ কারূনের উপর আটকে গেল, ভঙ্গিটা নিখুঁতভাবে ধরে। নিচের দিকে তাকানোর কারণও হাদীস নিজেই বলে দেয়: যাতে হাতে থাকা আল্লাহর নিয়ামতকে মানুষ ছোট করে না দেখে। কোনো বর্ণনাতেই কারূনের নাম নেই, কোনোটিকেই আয়াতের ব্যাখ্যা হিসেবে আনা হয়নি। মানুষের একই টানের ব্যাপারে শিক্ষা হিসেবে এগুলো আয়াতের পাশে দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Charge Against the Wealthy",
          "bn": "ধনীদের বিরুদ্ধে কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This verse describes one man's display and one crowd's wish, inside a story the Qur'an tells to its end. It licenses nothing against any wealthy person or community today. It gives no one leave to read a neighbour's clothes or house as Qarun's procession, or to presume pride behind a good garment. The faults the surrounding verses name are tyranny over his people, exultation, and the claim that he owed his wealth to himself; and 28:77 had told him not to forget his share of this world.",
            "bn": "এ আয়াত একজন মানুষের জাঁকজমক আর এক দল লোকের আকাঙ্ক্ষার বর্ণনা দেয়, এমন এক কাহিনির ভেতরে যা কুরআন শেষ পর্যন্ত বলেছে। আজকের কোনো ধনী ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর পোশাক বা বাড়িকে কারূনের শোভাযাত্রা ভাবার, কিংবা ভালো কাপড়ের পেছনে অহংকার আছে ধরে নেওয়ার অধিকার কাউকে দেয় না। আশপাশের আয়াতগুলো যে দোষের নাম নেয়, তা হলো নিজের লোকদের উপর জুলুম, দম্ভ, আর সম্পদকে নিজের কৃতিত্ব বলে দাবি করা। আর ২৮:৭৭ আয়াতে তাকে বলাই হয়েছিল, দুনিয়ায় নিজের অংশ ভুলে যেও না।"
          },
          {
            "en": "Nor does it license contempt for the admirers. They are ordinary people saying what ordinary people say, and 28:82 shows the same people who wished for his place, the next day, owning that Allah's favour alone kept the earth from swallowing them too. The verse sketches a temptation common to anyone who has stood at a roadside watching splendour pass. Whoever reads it as a charge sheet against others has missed that the crowd is drawn wide enough to include the reader.",
            "bn": "ভক্তদের তুচ্ছ করারও কোনো অনুমতি এ আয়াত দেয় না। তারা সাধারণ মানুষ, সাধারণ মানুষ যা বলে তা-ই বলেছে। ২৮:৮২ আয়াতে পরদিন সেই একই লোকদের দেখা যায়, যারা কারূনের জায়গাটা কামনা করেছিল। এবার তারা স্বীকার করছে, শুধু আল্লাহর অনুগ্রহেই মাটি তাদেরও গিলে নেয়নি। রাস্তার ধারে দাঁড়িয়ে যে কেউ কখনো জৌলুস চলে যেতে দেখেছে, তার সবার চেনা এক প্রলোভনের ছবি আঁকে আয়াতটি। যে এটাকে অন্যদের বিরুদ্ধে অভিযোগপত্র বানায়, সে খেয়াল করেনি, ভিড়টা এত বড় করে আঁকা যে পাঠকও তার ভেতরে পড়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing at the Roadside",
          "bn": "রাস্তার ধারে দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "So the verse holds a mirror at two angles. One angle shows the procession. Few readers will ever ride out with a retinue, but almost everyone has some small stage: a photograph, a purchase, a title, a way of entering a room. Al-Muyassar's phrase fits any scale, going out to display one's greatness and the abundance of what one has. The question for the one on display is what the display is for, and whether, like Qarun in 28:78, he has quietly credited himself with the gift.",
            "bn": "আয়াতটি তাই দুই কোণ থেকে আয়না ধরে। এক কোণে দেখা যায় শোভাযাত্রা। লোকলস্কর নিয়ে বের হওয়ার সুযোগ খুব কম পাঠকেরই আসবে। কিন্তু প্রায় সবারই ছোট একটা মঞ্চ থাকে: একটা ছবি, একটা কেনাকাটা, একটা পদবি, ঘরে ঢোকার একটা ভঙ্গি। মুয়াসসারের কথাটা যেকোনো মাপে খাটে: নিজের বড়ত্ব আর যা আছে তার প্রাচুর্য দেখাতে বেরিয়ে পড়া। যে নিজেকে দেখাচ্ছে, তার প্রশ্ন হলো এ প্রদর্শন কীসের জন্য। আর ২৮:৭৮ আয়াতের কারূনের মতো সে কি চুপচাপ দানটার কৃতিত্ব নিজের ঘরে তুলে নিয়েছে?"
          },
          {
            "en": "The other angle shows the roadside. As-Sa'di's test is a test of himma, of how high the wanting reaches. The fault he names is not the noticing; it is making this world the final aim and the end of one's seeking. The two narrations above give a practical turn: point the wish toward wealth spent rightly and wisdom acted on, and look more at those below than at those above. Then the sentence of 28:80 comes easier in one's own heart: the reward of Allah is better.",
            "bn": "অন্য কোণে দেখা যায় রাস্তার ধার। সা'দীর পরীক্ষাটা হিম্মতের পরীক্ষা, চাওয়াটা কত উঁচুতে পৌঁছায় তার পরীক্ষা। তিনি যে দোষের নাম নেন, তা চোখে পড়া নয়। দোষ হলো দুনিয়াকেই চূড়ান্ত লক্ষ্য আর চাওয়ার শেষ সীমা বানানো। ওপরের দুটি বর্ণনা কাজের একটা পথ দেখায়। কামনাটা ঘুরিয়ে দিন সেই সম্পদের দিকে যা ন্যায়ের পথে খরচ হয়, আর সেই হিকমতের দিকে যার উপর আমল হয়। আর উপরের লোকদের চেয়ে নিচের লোকদের দিকে বেশি তাকান। তখন ২৮:৮০ আয়াতের কথাটা নিজের মনে বলা সহজ হয়ে আসে: আল্লাহর প্রতিদানই উত্তম।"
          }
        ]
      }
    ]
  },
  "28:81": {
    "sections": [
      {
        "h": {
          "en": "When the Pride Peaked",
          "bn": "অহংকার যখন চূড়ায়"
        },
        "p": [
          {
            "en": "Fa-khasafna bihi wa-bi-darihi l-ard: so We caused the earth to swallow him and his house. The verse comes straight after Qarun's going out in his finery in 28:79 and the rebuke of the people of knowledge in 28:80, and its opening fa, so, ties it to them. Ibn Kathir reads the link this way: having told of Qarun strutting in his adornment, boasting over his people and wronging them, Allah follows it with the news that He made the earth swallow him and his house. The pride is told first; the ruin answers it.",
            "bn": "ফাখাসাফনা বিহী ওয়া বিদারিহিল আরদ: অতঃপর আমি তাকে ও তার ঘরকে মাটির ভেতরে ধসিয়ে দিলাম। ২৮:৭৯ আয়াতে কারূনের জাঁকজমক নিয়ে বেরিয়ে আসা আর ২৮:৮০ আয়াতে জ্ঞানীদের ধমকের ঠিক পরেই আয়াতটি আসে। শুরুর 'ফা' (অতঃপর) শব্দটি একে আগের দৃশ্যের সঙ্গে বেঁধে দেয়। ইবন কাসীর যোগসূত্রটা এভাবে পড়েন: কারূন সাজসজ্জায় কীভাবে দম্ভভরে চলত, সম্প্রদায়ের সামনে বড়াই করত আর তাদের ওপর জুলুম করত, তা জানানোর পর আল্লাহ খবর দেন, তিনি তাকে ও তার ঘরকে মাটিতে ধসিয়ে দিয়েছেন। আগে অহংকারের কথা, তারপর তার জবাবে ধ্বংস।"
          },
          {
            "en": "As-Sa'di fixes the moment the blow fell. When Qarun's oppression and boasting had run their full course, when the world had been decked out before his eyes and his delight in it had grown great, the punishment took him suddenly; his verb is baghatahu, it came on him unawares. The Muyassar keeps to the plain line: Allah made the earth swallow Qarun and his house, he had no troops to help him besides Allah, and he could not hold himself back from Allah once He brought His retribution down on him.",
            "bn": "আঘাতটা ঠিক কখন এল, সা'দী তা চিহ্নিত করেন। কারূনের জুলুম আর বড়াই যখন শেষ সীমায় পৌঁছাল, দুনিয়া তার চোখে সেজেগুজে উঠল আর তা নিয়ে তার মুগ্ধতা বেড়েই চলল, ঠিক তখনই আযাব তাকে আচমকা ধরে ফেলল। তাঁর ব্যবহৃত ক্রিয়াটি 'বাগাতাহু', অর্থাৎ অপ্রস্তুত অবস্থায় এসে পড়ল। মুয়াসসার সাদামাটা কথায় থামে: আল্লাহ কারূন ও তার ঘরকে মাটিতে ধসিয়ে দিলেন। আল্লাহ ছাড়া তাকে সাহায্য করার মতো কোনো বাহিনী ছিল না। আর আল্লাহ যখন তার ওপর শাস্তি নামালেন, তখন সে নিজেকে তাঁর হাত থেকে রক্ষা করতে পারেনি।"
          },
          {
            "en": "Al-Qurtubi shows the range of the word. Khasafa l-makan is said when a place goes down into the earth, and khasafa llahu bihi l-ard means Allah made him vanish into it. The same root names the eclipse of the moon: al-Qurtubi cites Tha'lab that kasafat for the sun and khasafa for the moon is the best usage. Khasf also means diminution; of someone who settles for the lesser portion it is said that he accepted the khasf. One word, then, holds three pictures: a going down, a light put out, and a loss.",
            "bn": "শব্দটার পরিধি দেখান কুরতুবী। কোনো জায়গা মাটির ভেতরে নেমে গেলে বলা হয় 'খাসাফাল মাকান', আর 'খাসাফাল্লাহু বিহিল আরদ' মানে আল্লাহ তাকে মাটির ভেতরে অদৃশ্য করে দিলেন। একই ধাতু থেকে আসে চন্দ্রগ্রহণের নাম। কুরতুবী সা'লাবের কথা উদ্ধৃত করেন: সূর্যের বেলায় 'কাসাফাত', চাঁদের বেলায় 'খাসাফা', এটাই সবচেয়ে উত্তম প্রয়োগ। আবার 'খাসফ' মানে কমতি বা হীনতাও। কেউ কম ভাগ মেনে নিলে বলা হয়, সে খাসফে রাজি হয়েছে। এক শব্দে তাই তিনটি ছবি: নিচে নেমে যাওয়া, আলো নিভে যাওয়া, আর ক্ষতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Him, and His House",
          "bn": "সে, আর তার ঘর"
        },
        "p": [
          {
            "en": "Why and his house? The commentators give readings that can stand side by side. At-Tabari glosses the phrase as Qarun and the people of his house. It was said and his house, he explains, because it is mentioned that when Musa (AS) commanded the earth to take Qarun, he commanded it to take those sitting with him in his house as well. They were a company gathered about him, at-Tabari says, who shared his hypocrisy and backed him in harming Musa (AS).",
            "bn": "'ওয়া বিদারিহী', আর তার ঘরকেও: কথাটা যোগ হল কেন? তাফসীরকারদের ব্যাখ্যাগুলো একটি অন্যটিকে বাতিল করে না, পাশাপাশি দাঁড়াতে পারে। তাবারী অর্থ করেন: কারূন ও তার ঘরের লোকজন। তিনি বলেন, 'তার ঘরকেও' বলা হয়েছে, কারণ উল্লেখ আছে যে মূসা (আঃ) যখন মাটিকে কারূনকে ধরার আদেশ দেন, তখন তার ঘরে তার সঙ্গে বসে থাকা লোকদেরও ধরার আদেশ দেন। তাবারীর ভাষায়, এরা ছিল তাকে ঘিরে থাকা একদল লোক, যারা তার মতোই মুনাফেকিতে ডুবে ছিল এবং মূসা (আঃ)-কে কষ্ট দেওয়ায় তার সহযোগী ছিল।"
          },
          {
            "en": "As-Sa'di reads the house as the things in it. The earth took Qarun together with what had deceived him: his house, his furnishings and his goods. On this reading the verse buries the very objects that had fed his pride, and nothing he had paraded was left above ground for anyone to envy. What had been built to be seen went where no one could see it.",
            "bn": "সা'দী ঘর বলতে ঘরের জিনিসপত্রও বোঝেন। যেসব জিনিস কারূনকে ধোঁকায় ফেলেছিল, তার ঘর, আসবাব আর মালপত্র, সব নিয়েই মাটি তাকে গ্রাস করল। এই পাঠে আয়াতটি ঠিক সেই জিনিসগুলোকেই মাটিচাপা দেয়, যেগুলো তার অহংকারের খোরাক জুগিয়েছিল। যা দেখিয়ে সে বেড়াত, তার কিছুই আর মাটির ওপরে রইল না যে কেউ তা দেখে ঈর্ষা করবে। যা বানানো হয়েছিল লোককে দেখানোর জন্য, তা চলে গেল এমন জায়গায়, যেখানে কারও চোখ পৌঁছায় না।"
          },
          {
            "en": "A third line comes from reports. Al-Qurtubi relays from Muqatil that after Musa (AS) commanded the earth and it swallowed Qarun, Bani Isra'il said he had destroyed him only to inherit his wealth; then, after three days, Allah made the earth swallow his house and all his wealth as well. Al-Baghawi, closing what he cites from the people of reports, has Bani Isra'il whispering the same suspicion the next morning, and the house, treasures and wealth going down after. On these reports nothing of his was left for anyone to inherit.",
            "bn": "তৃতীয় ব্যাখ্যাটি আসে বর্ণনা থেকে। কুরতুবী মুকাতিলের সূত্রে জানান, মূসা (আঃ) মাটিকে আদেশ দিলেন আর মাটি কারূনকে গিলে নিল। তখন বনী ইসরাঈল বলাবলি করল, তার সম্পদের উত্তরাধিকারী হওয়ার জন্যই তিনি তাকে ধ্বংস করেছেন। তিনটি দিন পেরোনোর পর আল্লাহ তার ঘর আর সমস্ত সম্পদও মাটিতে ধসিয়ে দিলেন। খবরের জ্ঞান রাখেন যাঁরা, তাঁদের বর্ণনা বাগাভী শেষ করেন এই দৃশ্যে: পরদিন সকালে বনী ইসরাঈল নিজেদের মধ্যে একই সন্দেহ নিয়ে কানাকানি করছে, আর তারপর ঘর, ধনভান্ডার, সম্পদ সবই তলিয়ে গেল। এসব বর্ণনা অনুযায়ী, উত্তরাধিকারে নেওয়ার মতো তার কিছুই আর অবশিষ্ট রইল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Down to the Lowest",
          "bn": "সবার নিচে নামিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di names the logic of the punishment: jaza'an min jinsi 'amalihi, a requital of the same kind as his deed. Just as Qarun raised himself over the servants of Allah, Allah brought him down asfala safilin, lowest of the low, he and everything that had deceived him. The man who set himself above people was put beneath everyone; his punishment was his sin turned upside down.",
            "bn": "শাস্তির যুক্তিটা সা'দী নাম ধরে বলেন: 'জাযাআন মিন জিনসি আমালিহী', তার কাজের ধরনেই তার প্রতিফল। কারূন যেমন আল্লাহর বান্দাদের ওপর নিজেকে উঁচু করেছিল, আল্লাহ তেমনি তাকে নামিয়ে দিলেন 'আসফালা সাফিলীন'-এ, নিচের চেয়েও নিচে। সে একা নয়, যেসব জিনিস তাকে ধোঁকায় ফেলেছিল, সেগুলোও। যে মানুষ নিজেকে সবার ওপরে বসিয়েছিল, তার জায়গা হল সবার নিচে। তার শাস্তি যেন তার গুনাহকেই উল্টে দেওয়া।"
          },
          {
            "en": "The surrounding verses carry the same pattern. In 28:76 Qarun bagha 'alayhim, he wronged his people and lorded it over them, and in 28:79 he went out to them in his finery. In 28:83, once the earth has closed, the Hereafter is promised to those who do not want 'uluwwan fi l-ard, height in the land. Read between those verses, the swallowing is no random disaster that happened to fall on a rich man. It is height answered with depth.",
            "bn": "আশপাশের আয়াতগুলোও একই নকশা ধরে রাখে। ২৮:৭৬ আয়াতে কারূন 'বাগা আলাইহিম', নিজের সম্প্রদায়ের ওপর জুলুম করেছিল, কর্তৃত্ব ফলিয়েছিল। ২৮:৭৯ আয়াতে সে সাজসজ্জা নিয়ে তাদের সামনে বেরিয়েছিল। আর মাটি বন্ধ হয়ে যাওয়ার পর ২৮:৮৩ আয়াতে আখিরাতের প্রতিশ্রুতি দেওয়া হয় তাদের, যারা পৃথিবীতে 'উলুওয়্যান', উঁচু হতে চায় না। এই আয়াতগুলোর মাঝখানে রেখে পড়লে বোঝা যায়, মাটিতে ধসে যাওয়াটা কোনো ধনী মানুষের ঘাড়ে হঠাৎ এসে পড়া এলোমেলো দুর্যোগ নয়। উচ্চতার জবাব এসেছে গভীরতা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man's Height Each Day",
          "bn": "প্রতিদিন এক মানুষ সমান"
        },
        "p": [
          {
            "en": "How far did he go down? The verse gives no measure. The reports do, and none of them is raised to the Prophet ﷺ. At-Tabari carries from Ibn 'Abbas (RA) that he was swallowed down to the seventh earth, and Ibn Kathir repeats the seventh earth from him. Qatada's report, which at-Tabari and Ibn Kathir introduce with it was mentioned to us and al-Baghawi also carries, says he is swallowed a man's height every day and goes on sinking, yatajaljal, until the Day of Resurrection; at-Tabari and al-Baghawi add that he never reaches the bottom.",
            "bn": "কত গভীরে সে নেমে গেল? আয়াত কোনো মাপ দেয় না। মাপ দেয় বর্ণনাগুলো, আর তার একটিও নবী ﷺ পর্যন্ত পৌঁছানো নয়। তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তাকে সপ্তম জমিন পর্যন্ত ধসিয়ে দেওয়া হয়েছিল। ইবন কাসীরও ইবন আব্বাস (রাঃ) থেকে সপ্তম জমিনের কথা আনেন। কাতাদার বর্ণনা তাবারী ও ইবন কাসীর শুরু করেন 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে, আর বাগাভীও বর্ণনাটি আনেন: প্রতিদিন তাকে এক মানুষ সমান নিচে নামানো হয়, আর কিয়ামত পর্যন্ত সে তলিয়েই যেতে থাকে, 'ইয়াতাজালজাল'। তাবারী ও বাগাভী যোগ করেন, তলায় সে কখনো পৌঁছায় না।"
          },
          {
            "en": "Others give a larger figure. At-Tabari relays from Ibn Jurayj, with it has reached us, that he is swallowed a hundred statures every day and will not reach the lowest part of the earth before the Day of Resurrection, and from Malik ibn Dinar, again as something that reached him, the same hundred statures a day. Al-Qurtubi, with yurwa, it is narrated, has him sinking a man's height daily until, when he reaches the floor of the lowest earth, Israfil blows the Horn. All of these are handed on as things heard, and this article settles none of them.",
            "bn": "অন্যরা আরও বড় অঙ্ক দেন। তাবারী ইবন জুরাইজ থেকে 'আমাদের কাছে পৌঁছেছে' বলে আনেন, প্রতিদিন তাকে একশো মানুষ সমান নিচে নামানো হয়, আর কিয়ামতের আগে সে মাটির তলদেশে পৌঁছাবে না। মালিক ইবন দীনার থেকেও, তাঁর কাছে পৌঁছানো কথা হিসেবেই, একই অঙ্ক আনেন: দিনে একশো মানুষ সমান। কুরতুবী 'ইউরওয়া', অর্থাৎ বর্ণিত আছে, বলে আনেন: প্রতিদিন এক মানুষ সমান নামতে নামতে সে যখন সর্বনিম্ন জমিনের তলায় পৌঁছাবে, তখন ইসরাফীল (আঃ) শিঙায় ফুঁ দেবেন। সবই শোনা কথা হিসেবে হাতে হাতে এসেছে। এই লেখা এগুলোর কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Who Is Still Sinking",
          "bn": "যে এখনো তলিয়ে যাচ্ছে"
        },
        "p": [
          {
            "en": "Ibn Kathir sets a hadith beside the verse and says it is established in the Sahih. Al-Bukhari records that Ibn 'Umar (RA) narrated: The Prophet ﷺ said, \"While a man was walking, dragging his dress with pride, he was caused to be swallowed by the earth and will go on sinking in it till the Day of Resurrection.\" It is in Sahih al-Bukhari (3485), and its standing is that of the collection. The Arabic for his sinking is yatajaljal, the word Qatada's report also uses of Qarun.",
            "bn": "ইবন কাসীর আয়াতের পাশে একটি হাদীস রাখেন এবং বলেন, এটি সহীহ গ্রন্থে প্রমাণিত। বুখারী বর্ণনা করেন, ইবন উমার (রাঃ) বলেছেন, নবী ﷺ বলেছেন: \"এক লোক অহংকারবশে তার ইযার (নিম্নবসন) টেনে নিয়ে যাচ্ছিল, এমন সময় তাকে মাটিতে ধসিয়ে দেওয়া হল। কিয়ামত পর্যন্ত সে মাটির ভেতরে তলিয়েই যেতে থাকবে।\" (আমাদের অনুবাদ) হাদীসটি সহীহ বুখারীতে (৩৪৮৫) আছে, আর এর মান সেই গ্রন্থেরই মান। তার তলিয়ে যাওয়া বোঝাতে আরবি শব্দটি 'ইয়াতাজালজাল', কাতাদার বর্ণনাও কারূনের বেলায় এই শব্দই ব্যবহার করে।"
          },
          {
            "en": "Ibn Kathir adds that al-Bukhari also has it through Jarir ibn Zayd, from Salim, from Abu Hurayra (RA); al-Bukhari gives that route at 5790, right after a version from Ibn 'Umar (RA). The hadith names no one. It speaks of a man, and Ibn Kathir sets it beside the verse without saying that the man is Qarun. He also relays a version from Imam Ahmad through Abu Sa'id (RA), which he says only Ahmad records and whose chain he calls hasan, and one from Abu Ya'la through Anas (RA), to which he attaches no grading. Both tell of a man swallowed in the same way; they are only mentioned here.",
            "bn": "ইবন কাসীর আরও বলেন, বুখারী এটি জারীর ইবন যায়দ, সালিম ও আবু হুরায়রা (রাঃ)-এর সূত্রেও এনেছেন। বুখারী সেই সূত্রটি দিয়েছেন ৫৭৯০ নম্বরে, ইবন উমার (রাঃ)-এর একটি বর্ণনার ঠিক পরে। হাদীসে কারও নাম নেই। এতে আছে শুধু এক ব্যক্তির কথা, আর ইবন কাসীরও লোকটিকে কারূন না বলেই হাদীসটি আয়াতের পাশে রাখেন। তিনি ইমাম আহমাদ থেকে আবু সাঈদ (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন, যা তাঁর ভাষায় কেবল আহমাদই এনেছেন এবং যার সনদকে তিনি হাসান বলেন। আবু ইয়ালা থেকে আনাস (রাঃ)-এর সূত্রেও একটি বর্ণনা আনেন, যার কোনো মান তিনি উল্লেখ করেননি। দুটিতেই একইভাবে ধসে যাওয়া এক লোকের কথা আছে। এখানে এগুলোর কেবল উল্লেখই করা হল।"
          },
          {
            "en": "Read together, the verse and the hadith show the same fall at two sizes. Qarun's pride had treasure, a house and a following behind it; the man in the hadith had only a garment trailed out of vanity. The warning does not wait for anyone to grow rich: pride can be carried in very little, and be met by the same end.",
            "bn": "আয়াত আর হাদীস পাশাপাশি পড়লে একই পতন দুই মাপে চোখে পড়ে। কারূনের অহংকারের পেছনে ছিল ধনভান্ডার, ঘর আর দলবল। হাদীসের লোকটির ছিল কেবল অহংকারে মাটিতে টেনে নেওয়া একটা কাপড়। কাজেই সতর্কবাণীটা কারও ধনী হওয়ার অপেক্ষায় বসে থাকে না। অহংকার খুব সামান্য জিনিসেও বয়ে বেড়ানো যায়, আর তার পরিণতিও হতে পারে একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reports Divide",
          "bn": "যেখানে বর্ণনাগুলো ভাগ হয়ে যায়"
        },
        "p": [
          {
            "en": "The Qur'an has already given the causes: Qarun wronged his people (28:76), credited his wealth to a knowledge of his own (28:78) and paraded it before them (28:79). The reports add a scene. Ibn Kathir says it is mentioned that Qarun's ruin came about through a prayer of Allah's prophet Musa (AS), and that its cause is disputed. From Ibn 'Abbas (RA) and as-Suddi he gives a short account in which Qarun paid to have a false charge laid against Musa (AS) before the assembly of Bani Isra'il, and the charge collapsed when the one he had paid, adjured by Allah, took it back.",
            "bn": "কারণগুলো কুরআন নিজেই আগে বলে দিয়েছে: কারূন নিজের সম্প্রদায়ের ওপর জুলুম করেছিল (২৮:৭৬), নিজের সম্পদকে নিজের জ্ঞানের ফল বলে দাবি করেছিল (২৮:৭৮), আর সেই সম্পদ জাহির করে তাদের সামনে বেরিয়েছিল (২৮:৭৯)। বর্ণনাগুলো এর সঙ্গে একটি দৃশ্য জোড়ে। ইবন কাসীর বলেন, উল্লেখ আছে যে কারূনের ধ্বংস হয়েছিল আল্লাহর নবী মূসা (আঃ)-এর দুআয়, তবে তার কারণ নিয়ে মতভেদ আছে। ইবন আব্বাস (রাঃ) ও সুদ্দী থেকে তিনি একটি সংক্ষিপ্ত বর্ণনা আনেন: কারূন টাকা দিয়ে বনী ইসরাঈলের সমাবেশে মূসা (আঃ)-এর বিরুদ্ধে মিথ্যা অভিযোগ তোলার ব্যবস্থা করেছিল। কিন্তু যাকে টাকা দেওয়া হয়েছিল, আল্লাহর কসম দিয়ে জিজ্ঞেস করা হলে সে অভিযোগ ফিরিয়ে নেয়, আর অভিযোগটি ভেঙে পড়ে।"
          },
          {
            "en": "The second account, introduced with qila, it is said, has the two men pray against each other after Qarun's display: Qarun's prayer goes unanswered, and that of Musa (AS) is answered. At-Tabari carries several chains from Ibn 'Abbas (RA), some tying the quarrel to the command of zakat, and al-Baghawi a long version from the people of reports; their details differ from one telling to the next. Ibn Kathir's own stance takes one sentence: strange Isra'iliyyat are mentioned at this point, and we have turned away from them. This article does the same: it names the accounts and leaves them.",
            "bn": "দ্বিতীয় বর্ণনাটি আসে 'কীলা', অর্থাৎ 'বলা হয়', শব্দ দিয়ে। এতে কারূনের জাঁকজমক দেখানোর পর দুজন একে অন্যের বিরুদ্ধে দুআ করেন: কারূনের দুআ কবুল হয় না, কবুল হয় মূসা (আঃ)-এর দুআ। তাবারী ইবন আব্বাস (রাঃ) থেকে কয়েকটি সনদে বর্ণনা আনেন, যার কোনো কোনোটি বিবাদের শুরুকে যাকাতের বিধানের সঙ্গে জুড়ে দেয়। বাগাভী আনেন খবরের জ্ঞান রাখেন যাঁরা, তাঁদের দীর্ঘ এক বর্ণনা। খুঁটিনাটি এক বর্ণনা থেকে আরেক বর্ণনায় বদলে যায়। ইবন কাসীর নিজের অবস্থান জানান একটিমাত্র বাক্যে: এখানে অদ্ভুত কিছু ইসরাঈলী বর্ণনা উল্লেখ করা হয়, আমরা সেগুলো থেকে মুখ ফিরিয়ে নিয়েছি। এই লেখাও তা-ই করে: বর্ণনাগুলোর উল্লেখ করে, তারপর সেগুলো ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Band to Fall Back On",
          "bn": "ফিরে যাওয়ার মতো দল নেই"
        },
        "p": [
          {
            "en": "Fa-ma kana lahu min fi'atin yansurunahu min duni llah: and there was for him no fi'a to help him besides Allah. At-Tabari explains the word. A fi'a is a group of people, at root the group a man falls back to, yafi'u ilayhi, when he needs them for help against an enemy; the Arabs then used it of any group that served a man as help and backing, and he cites lines of the poet Khufaf for it. Qarun, he says, had no troops to return to and no band to help him when Allah's displeasure came down; rather, they disowned him.",
            "bn": "'ফামা কানা লাহূ মিন ফিআতিন ইয়ানসুরূনাহূ মিন দূনিল্লাহ': আল্লাহ ছাড়া তাকে সাহায্য করার মতো কোনো 'ফিআ' তার ছিল না। তাবারী শব্দটা বুঝিয়ে দেন। ফিআ মানে মানুষের একটি দল। মূলে এর অর্থ সেই দল, শত্রুর বিরুদ্ধে সাহায্যের দরকার হলে মানুষ যাদের কাছে ফিরে যায়, 'ইয়াফীউ ইলাইহি'। পরে আরবরা কারও সহায় ও পৃষ্ঠবল হয়ে থাকা যেকোনো দলকেই ফিআ বলতে থাকে। এর সমর্থনে তাবারী কবি খুফাফের কবিতা উদ্ধৃত করেন। তিনি বলেন, আল্লাহর অসন্তোষ যখন নেমে এল, কারূনের এমন কোনো বাহিনী ছিল না যাদের কাছে সে ফিরে যেতে পারে, ছিল না সাহায্য করার মতো কোনো দল। বরং তারা তার সঙ্গে সম্পর্কই অস্বীকার করল।"
          },
          {
            "en": "The other commentators gloss it alike. Qatada, in at-Tabari, says he had no troops to help him and no strength by which he could hold out against Allah. Al-Baghawi and al-Qurtubi give fi'a as a company, al-Qurtubi adding a band; as-Sa'di widens it to company, band, servants and troops. Ibn Kathir names what failed him: his wealth and all he had gathered, his servants and his retinue availed him nothing, and did not push Allah's retribution and punishment away from him.",
            "bn": "অন্য তাফসীরকারেরাও প্রায় একই অর্থ করেন। তাবারীতে কাতাদা বলেন, তাকে সাহায্য করার মতো কোনো বাহিনী তার ছিল না, ছিল না এমন কোনো শক্তি, যা দিয়ে সে আল্লাহর মোকাবিলায় টিকে থাকতে পারে। বাগাভী ও কুরতুবী ফিআর অর্থ করেন দল, কুরতুবী সঙ্গে যোগ করেন 'উসবা', অর্থাৎ গোষ্ঠী। সা'দী অর্থটা আরও ছড়িয়ে দেন: দল, গোষ্ঠী, খাদেম আর সৈন্য। কী কী তাকে ব্যর্থ করেছিল, ইবন কাসীর তা গুনে বলেন: তার সম্পদ, তার জমানো সবকিছু, তার খাদেম আর লোকলশকর কোনো কাজে আসেনি। আল্লাহর শাস্তি ও প্রতিশোধ তারা তার ওপর থেকে সরাতে পারেনি।"
          },
          {
            "en": "Wa-ma kana mina l-muntasirin: nor was he of those who could defend themselves. At-Tabari: he was not one who could take his own part against Allah once He brought His retribution down, holding it off by his own strength. Al-Baghawi and al-Qurtubi gloss muntasirin as mumtani'in, those able to shield themselves from the swallowing that came down. As-Sa'di puts it in four Arabic words: fa-ma nusira wa-la intasara, he was not helped, and he did not help himself. Ibn Kathir: there was no helper for him, neither from himself nor from anyone else.",
            "bn": "'ওয়ামা কানা মিনাল মুনতাসিরীন': আর সে নিজেও আত্মরক্ষা করতে পারে এমনদের একজন ছিল না। তাবারীর ব্যাখ্যা: আল্লাহ যখন তার ওপর শাস্তি নামালেন, তখন নিজের শক্তি দিয়ে তা ঠেকিয়ে আল্লাহর বিরুদ্ধে নিজের পক্ষ নিতে পারে, সে এমন লোক ছিল না। বাগাভী ও কুরতুবী 'মুনতাসিরীন'-এর অর্থ করেন 'মুমতানিঈন', অর্থাৎ নেমে আসা ধস থেকে নিজেদের বাঁচাতে পারে যারা। সা'দী কথাটা ধরেন চারটি আরবি শব্দে: 'ফামা নুসিরা ওয়ালা ইনতাসারা', তাকে সাহায্য করা হয়নি, আর সে নিজেও নিজেকে সাহায্য করতে পারেনি। ইবন কাসীর বলেন, তার কোনো সাহায্যকারী ছিল না, না তার নিজের ভেতর থেকে, না অন্য কারও কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict in Today's Rubble",
          "bn": "আজকের ধ্বংসস্তূপে কোনো রায় নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one named man, whose wrongs the Qur'an listed before it told his end, and what Allah did with him. It licenses nothing against any wealthy person, or any living person or community. Nor may anyone read an earthquake, a sinkhole or a collapsed building today as Allah's verdict on the people caught in it. Only revelation can say that a particular ruin was a punishment. It said so of Qarun; it says nothing of the ruins in our news.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল সেটুকুই বর্ণনা করে, যা পাঠে আছে: নাম ধরে বলা একজন মানুষ, যার অন্যায়গুলো কুরআন তার পরিণতির আগেই গুনে বলেছে, আর আল্লাহ তার সঙ্গে কী করেছেন। কোনো ধনী মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধেও না। আজকের কোনো ভূমিকম্প, মাটি ধসে গর্ত হওয়া বা ভবন ধসকেও কেউ সেখানে আটকে পড়া মানুষদের ওপর আল্লাহর রায় বলে পড়তে পারে না। কোনো নির্দিষ্ট ধ্বংস শাস্তি ছিল কি না, তা বলতে পারে কেবল ওহী। কারূনের বেলায় ওহী তা বলেছে। আমাদের খবরের পাতার ধ্বংসস্তূপ নিয়ে কিছুই বলেনি।"
          },
          {
            "en": "The question the verse leaves is for the reader. Those who had wished for his place said the next day: If not that Allah had conferred favour on us, He would have caused it to swallow us (28:82). They looked at the closed ground and saw themselves. The fair reading does the same. It does not count other people's falls. It asks what I lean on besides Allah, whom I have raised myself over, and whether anything I am proud of would stand beside me for a moment on the day it is tested.",
            "bn": "আয়াতটি শেষ প্রশ্নটা রেখে যায় পাঠকের জন্য। যারা তার জায়গায় থাকতে চেয়েছিল, পরদিন তারাই বলল: আল্লাহ যদি আমাদের প্রতি অনুগ্রহ না করতেন, তবে আমাদেরও মাটিতে ধসিয়ে দিতেন (২৮:৮২)। বন্ধ হয়ে যাওয়া মাটির দিকে তাকিয়ে তারা নিজেদের দেখতে পেয়েছিল। ঠিক পাঠও তা-ই করে। সে অন্যের পতন গোনে না। সে জিজ্ঞেস করে, আল্লাহ ছাড়া আমি কিসের ওপর ভর দিয়ে আছি, কার ওপর নিজেকে উঁচু করেছি, আর যা নিয়ে আমার গর্ব, পরীক্ষার দিনে তার কোনোটা কি এক মুহূর্তের জন্যও আমার পাশে দাঁড়াবে?"
          }
        ]
      }
    ]
  },
  "28:83": {
    "sections": [
      {
        "h": {
          "en": "After the Ground Closed",
          "bn": "মাটি বুজে যাওয়ার পর"
        },
        "p": [
          {
            "en": "The account of Qarun has run its course by 28:82: the earth has swallowed him and his house, and yesterday's admirers are thankful to have been spared. As-Sa'di reads 28:83 as the lesson drawn from all of it. Allah has mentioned Qarun, what he was given of this world and where his affair ended, and that the people of knowledge said Allah's reward is better for whoever believes and does good. So now He makes the Hereafter desirable, and names the way that reaches it.",
            "bn": "২৮:৮২ আয়াতে এসে কারূনের বৃত্তান্ত শেষ। মাটি তাকে আর তার ঘরকে গিলে ফেলেছে, আর গতকাল যারা তার মতো হতে চেয়েছিল, তারা বেঁচে যাওয়ায় আজ শুকরিয়া করছে। সা'দী ২৮:৮৩ আয়াতকে দেখেন গোটা ঘটনার নির্যাস হিসেবে। আল্লাহ কারূনের কথা বললেন, দুনিয়ার কী কী তাকে দেওয়া হয়েছিল আর শেষে তার কী দশা হলো, সেটাও বললেন। জ্ঞানীরা যে বলেছিলেন, ঈমান ও নেক আমলকারীর জন্য আল্লাহর প্রতিদানই উত্তম, তাও উল্লেখ করলেন। এবার তিনি আখিরাতের প্রতি আগ্রহ জাগাচ্ছেন এবং সেখানে পৌঁছানোর পথটা বলে দিচ্ছেন।"
          },
          {
            "en": "The verse opens with tilka, that. Al-Qurtubi says the Hereafter is meant as Paradise, and that the word is used to magnify it and raise its standing: that home you have heard mentioned and whose description has reached you. As-Sa'di fills the description in: the home Allah told of in His books and His messengers told of, which has gathered every delight and from which everything that clouds or spoils has been pushed away. Ibn Kathir calls its bliss lasting, never shifting and never ending.",
            "bn": "আয়াত শুরু হয় তিলকা শব্দ দিয়ে, অর্থাৎ ওই যে। কুরতুবী বলেন, আখিরাতের ঘর বলতে এখানে জান্নাত বোঝানো হয়েছে। শব্দটা আনা হয়েছে তার মহিমা ও মর্যাদা বোঝাতে: সেই ঘর, যার কথা তুমি শুনেছ আর যার বর্ণনা তোমার কাছে পৌঁছেছে। সা'দী বর্ণনাটা পূর্ণ করেন। এ সেই ঘর, যার খবর আল্লাহ তাঁর কিতাবগুলোতে দিয়েছেন আর তাঁর রাসূলগণ দিয়েছেন। সব নিয়ামত সেখানে জমা, আর যা কিছু মন খারাপ করে বা আনন্দ নষ্ট করে, তা সেখান থেকে দূর করা হয়েছে। ইবন কাসীর এর নিয়ামতকে বলেন স্থায়ী, যা বদলায় না, ফুরায়ও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Barred at the Level of Desire",
          "bn": "বাধা পড়ে চাওয়াতেই"
        },
        "p": [
          {
            "en": "Najʿaluha lilladhina la yuriduna: We assign it to those who do not want. The verse could have said those who do not exalt themselves, or do not corrupt. It names the wanting instead. As-Sa'di: they have no desire for it at all, so how could they work for height on the earth over Allah's servants? If they have no will toward height and corruption, then their will is turned toward Allah, their aim is the Hereafter, and their state is humility toward His servants and yielding to the truth.",
            "bn": "নাজআলুহা লিল্লাযীনা লা ইউরীদূনা: আমি তা দিই তাদেরকে, যারা চায় না। আয়াত বলতে পারত, যারা নিজেদের বড় করে না বা বিপর্যয় ঘটায় না। তা না বলে আয়াত ধরেছে চাওয়াটাকে। সা'দী বলেন: তাদের মনে এর কোনো ইচ্ছাই নেই, তাহলে আল্লাহর বান্দাদের উপরে উঁচু হওয়ার জন্য তারা কাজ করবে কীভাবে? উঁচু হওয়া আর বিপর্যয়ের দিকে যাদের ইচ্ছা নেই, তাদের ইচ্ছা তখন আল্লাহর দিকে ফেরানো। তাদের লক্ষ্য আখিরাত, আর তাদের অবস্থা হলো বান্দাদের সামনে বিনয় আর সত্যের কাছে নত হওয়া।"
          },
          {
            "en": "As-Sa'di then draws a conclusion from the verse's restriction. The home is assigned to these people, so those who do want height on the earth, or corruption, have no share in the Hereafter and no portion of it. Ma'arif al-Qur'an reads the same clause as a lesson about intention. Since the mere intending of pride and mischief is said to bar a person from the Hereafter's share, it follows, citing Ruh al-Ma'ani, that a firm resolve to sin is itself a sin.",
            "bn": "আয়াতের সীমাবদ্ধ বাক্যগঠন থেকে সা'দী একটা সিদ্ধান্ত টানেন। ঘরটা যেহেতু এদের জন্যই নির্ধারিত, তাই যারা পৃথিবীতে উঁচু হতে চায় বা বিপর্যয় চায়, আখিরাতে তাদের কোনো ভাগ নেই, কোনো অংশও নেই। মাআরিফুল কুরআন একই অংশ থেকে নিয়তের শিক্ষা বের করে। অহংকার আর বিপর্যয়ের নিছক ইচ্ছাই যদি আখিরাতের অংশ থেকে বঞ্চিত করে, তাহলে রূহুল মাআনীর বরাতে বোঝা যায়, গুনাহর পাকা সংকল্পও গুনাহ।"
          },
          {
            "en": "Ma'arif adds a qualification, citing al-Ghazali. If a person changes his mind out of fear of Allah, a reward is written for him instead of a sin. If he held the firm intention and failed to act only because something beyond his control stopped him, the sin stays recorded against him. Read this way, the verse looks first at what a person is reaching for, before any deed.",
            "bn": "গাযালীর বরাতে মাআরিফ এর সঙ্গে একটা শর্ত জোড়ে। কেউ যদি আল্লাহর ভয়ে মত বদলায়, তবে গুনাহর বদলে তার আমলনামায় নেকি লেখা হয়। আর যদি পাকা নিয়ত থাকে, কিন্তু শুধু নিজের সাধ্যের বাইরের কোনো কারণে কাজটা করতে না পারে, তবে গুনাহটা তার নামেই লেখা থাকে। এভাবে পড়লে আয়াত কাজের আগেই দেখে, মানুষটা কীসের দিকে হাত বাড়াচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Height Against Whom",
          "bn": "উঁচু হওয়া, কার বিপরীতে"
        },
        "p": [
          {
            "en": "What is the ʿuluww, the height, that must not even be wanted? A first line of glosses sets it against the truth. At-Tabari explains it as arrogance toward the truth on the earth and haughtiness against it, and al-Muyassar keeps his words: arrogance against the truth. Al-Qurtubi has it as elevation and arrogance over faith and the believers. Al-Baghawi reports al-Kalbi and Muqatil reading it as arrogance in refusing faith. On this line the height is a refusal to bow to what is right.",
            "bn": "যে উলুব্ব বা উঁচু হওয়া চাওয়াও চলে না, সেটা আসলে কী? এক দল ব্যাখ্যা একে দাঁড় করায় সত্যের বিপরীতে। তাবারী বলেন, এর মানে পৃথিবীতে সত্যের প্রতি অহংকার আর সত্যের বিরুদ্ধে দম্ভ। মুয়াসসারও তাঁর ভাষা রাখে: সত্যের বিরুদ্ধে অহংকার। কুরতুবীর ব্যাখ্যায় এটা ঈমান ও মুমিনদের উপরে নিজেকে তোলা আর অহংকার করা। বাগাভী কালবী ও মুকাতিল থেকে বর্ণনা করেন, এর অর্থ ঈমান আনতে অহংকারে অস্বীকার। এ ব্যাখ্যায় উঁচু হওয়া মানে ন্যায়ের সামনে মাথা নোয়াতে অস্বীকার।"
          },
          {
            "en": "A second line sets it against people. Ibn Kathir: lifting oneself above Allah's creatures, magnifying oneself over them and tyrannising them. He and at-Tabari both report ʿIkrima: al-ʿuluww is tyranny; Saʿid ibn Jubayr: it is transgression; Muslim al-Batin: arrogance on the earth without right; Ibn Jurayj: self-magnifying and tyranny. Al-Baghawi adds ʿAtaʾ: lording it over people and holding them cheap. Ma'arif al-Qur'an puts it in a sentence: presenting oneself as superior, looking down on others and treating them with contempt.",
            "bn": "দ্বিতীয় দল ব্যাখ্যা একে দাঁড় করায় মানুষের বিপরীতে। ইবন কাসীর বলেন, আল্লাহর সৃষ্টির উপরে নিজেকে তোলা, তাদের সামনে নিজেকে বড় দেখানো আর তাদের উপর জুলুম চালানো। তিনি ও তাবারী দুজনেই বর্ণনা করেন: ইকরিমা বলেছেন, উলুব্ব মানে স্বেচ্ছাচারী দাপট। সাঈদ ইবন জুবাইর বলেছেন, সীমালঙ্ঘন। মুসলিম আল-বাতীন বলেছেন, পৃথিবীতে অন্যায়ভাবে অহংকার। ইবন জুরাইজ বলেছেন, নিজেকে বড় করা আর দাপট দেখানো। বাগাভী যোগ করেন আতার কথা: মানুষের উপর কর্তৃত্ব ফলানো আর তাদের তুচ্ছ ভাবা। মাআরিফুল কুরআন এক বাক্যে বলে: নিজেকে অন্যদের চেয়ে শ্রেষ্ঠ দেখানো, অন্যদের হেয় চোখে দেখা আর অপমানজনক আচরণ করা।"
          },
          {
            "en": "Al-Baghawi records a further gloss, from al-Hasan, that points at a quieter form: not seeking nobility and honour in the presence of a man of power. The commentators do not set the two lines against each other. At-Tabari, after giving his own reading, says the people of interpretation spoke in the same vein. Height against the truth and height over people sit together in their glosses, and a hadith quoted below names both of them in one breath.",
            "bn": "বাগাভী আরও একটা ব্যাখ্যা আনেন হাসান থেকে, যা এক নীরব রূপের দিকে ইশারা করে: ক্ষমতাবান কারও দরবারে মর্যাদা আর সম্মান না খোঁজা। তাফসীরকারেরা এ দুই দল ব্যাখ্যাকে পরস্পরের বিরোধী হিসেবে দাঁড় করান না। তাবারী নিজের ব্যাখ্যা দেওয়ার পর বলেন, তাফসীরবিদেরা একই ধাঁচে বলেছেন। সত্যের বিপরীতে উঁচু হওয়া আর মানুষের উপরে উঁচু হওয়া তাঁদের ব্যাখ্যায় পাশাপাশি থাকে। সামনে উদ্ধৃত একটি হাদীস দুটোকেই এক নিঃশ্বাসে উল্লেখ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as Fasad",
          "bn": "ফাসাদ বলতে কী"
        },
        "p": [
          {
            "en": "Wa la fasadan, nor corruption, drew a wider spread of readings. Ibn Jurayj, reported by at-Tabari, Ibn Kathir and al-Qurtubi, and Muqatil alongside him in al-Qurtubi and al-Baghawi, said: working sins. At-Tabari's own gloss joins two things: wronging people without right, and working disobedience to Allah on the earth. Muslim al-Batin, in at-Tabari and Ibn Kathir, said: taking wealth without right. Al-Baghawi gives that reading to ʿIkrima, and al-Qurtubi to ʿIkrima and Muslim al-Batin together. Ma'arif al-Qur'an reports Sufyan ath-Thawri taking the word as oppression.",
            "bn": "ওয়া লা ফাসাদা, বিপর্যয়ও নয়: এ শব্দ নিয়ে ব্যাখ্যা আরও ছড়ানো। তাবারী, ইবন কাসীর ও কুরতুবী বর্ণনা করেন ইবন জুরাইজের কথা, আর কুরতুবী ও বাগাভী তাঁর পাশে রাখেন মুকাতিলকে: এর মানে গুনাহের কাজ করা। তাবারীর নিজের ব্যাখ্যায় দুটো জিনিস একসঙ্গে: অন্যায়ভাবে মানুষের উপর জুলুম, আর পৃথিবীতে আল্লাহর নাফরমানি। তাবারী ও ইবন কাসীরে মুসলিম আল-বাতীন বলেন: অন্যায়ভাবে সম্পদ দখল। বাগাভী এ ব্যাখ্যা দেন ইকরিমার নামে, আর কুরতুবী ইকরিমা ও মুসলিম আল-বাতীন দুজনের নামে। মাআরিফুল কুরআন সুফিয়ান সাওরী থেকে আনে, শব্দটির অর্থ জুলুম।"
          },
          {
            "en": "Two narrower readings stand at the edge. Al-Kalbi, in al-Qurtubi and al-Baghawi, took fasad as calling people to worship other than Allah; Yahya ibn Sallam, in al-Qurtubi, took it as killing the prophets and the believers. At the other end, as-Sa'di says the word covers every sin, and Ma'arif records commentators who held that every sin is a corruption in the world, because its harm cuts down the world's blessings. The commentators leave these side by side, and so does this article.",
            "bn": "দুটি সংকীর্ণ ব্যাখ্যা আছে এক প্রান্তে। কুরতুবী ও বাগাভীতে কালবী বলেন, ফাসাদ মানে আল্লাহ ছাড়া অন্যের ইবাদতের দিকে মানুষকে ডাকা। কুরতুবীতে ইয়াহইয়া ইবন সাল্লাম বলেন, নবীগণ ও মুমিনদের হত্যা। অন্য প্রান্তে সা'দী বলেন, শব্দটা সব গুনাহকে শামিল করে। মাআরিফ কিছু তাফসীরকারের মত আনে যে প্রতিটি গুনাহই দুনিয়ায় ফাসাদ, কারণ গুনাহর কুফল দুনিয়ার বরকত কমিয়ে দেয়। তাফসীরকারেরা এ ব্যাখ্যাগুলো পাশাপাশি রেখে দেন, এ লেখাও তা-ই করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Strap Finer Than His",
          "bn": "জুতার ফিতা, তার চেয়ে ভালো"
        },
        "p": [
          {
            "en": "At-Tabari gives a saying of ʿAli (RA) with its chain, through Ibn Wakiʿ, his father and Ashʿath as-Samman: a man may be pleased that the strap of his sandal is finer than his companion's strap, and so he enters under the words, That home of the Hereafter We assign to those who do not want height on the earth. Ibn Kathir carries the same report from Ibn Jarir. Neither of them, in the text fetched here, comments on its chain; both treat it as a saying of ʿAli, not of the Prophet ﷺ.",
            "bn": "তাবারী আলী (রাঃ)-এর একটি উক্তি সনদসহ আনেন, ইবন ওয়াকী, তাঁর পিতা ও আশআস আস-সাম্মানের সূত্রে। উক্তিটি হলো: মানুষ খুশি হয় যে তার জুতার ফিতা সঙ্গীর জুতার ফিতার চেয়ে ভালো, আর এতেই সে পড়ে যায় এ আয়াতের আওতায়: আখিরাতের সেই ঘর আমি তাদের জন্য নির্ধারণ করি, যারা পৃথিবীতে উঁচু হতে চায় না। ইবন কাসীর একই বর্ণনা আনেন ইবন জারীর থেকে। এখানে সংগৃহীত লেখায় তাঁদের কেউই সনদ নিয়ে মন্তব্য করেননি। দুজনেই একে আলী (রাঃ)-এর উক্তি হিসেবেই রাখেন, নবী ﷺ-এর বাণী হিসেবে নয়।"
          },
          {
            "en": "Ibn Kathir does not let the saying stand alone. He takes it to apply when a man wants, by that, to boast and lord it over others, which is blameworthy, and cites the Prophet ﷺ in the Sahih. Sahih Muslim (2865) has it as an addition in a transmission of ʿIyad ibn Himar's report: and Allah revealed to me that you should be humble, so that no one boasts over another and no one transgresses against another. But if a man loves it only for its beauty, Ibn Kathir says, there is no harm in it.",
            "bn": "ইবন কাসীর উক্তিটাকে একা ছেড়ে দেন না। তিনি বলেন, এটা প্রযোজ্য তখন, যখন মানুষ এর মাধ্যমে অহংকার করতে আর অন্যের উপর বড়াই ফলাতে চায়। কারণ সেটা নিন্দনীয়, আর এর পক্ষে তিনি সহীহ গ্রন্থ থেকে নবী ﷺ-এর বাণী আনেন। সহীহ মুসলিমে (২৮৬৫) ইয়াদ ইবন হিমারের বর্ণনার এক সূত্রে এটি অতিরিক্ত অংশ হিসেবে আছে: আর আল্লাহ আমার প্রতি ওহী পাঠিয়েছেন যে তোমরা বিনয়ী হও, যাতে কেউ কারও উপর বড়াই না করে আর কেউ কারও উপর সীমালঙ্ঘন না করে। কিন্তু কেউ যদি শুধু সৌন্দর্যের জন্যই জিনিসটা ভালোবাসে, ইবন কাসীর বলেন, তাতে দোষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Speck in the Heart",
          "bn": "অন্তরে বিন্দু পরিমাণ"
        },
        "p": [
          {
            "en": "The question Ibn Kathir raises, whether loving a fine thing is itself pride, was put to the Prophet ﷺ directly. Sahih Muslim (91) records from ʿAbdullah ibn Masʿud (RA) that the Prophet ﷺ said: No one will enter Paradise who has in his heart the weight of a speck of pride. A man said: A man loves that his garment be fine and his sandals fine. He said: Allah is beautiful and loves beauty. Pride is rejecting the truth and looking down on people.",
            "bn": "ইবন কাসীর যে প্রশ্ন তোলেন, সুন্দর জিনিস ভালোবাসাই কি অহংকার, সেটা সরাসরি নবী ﷺ-কে জিজ্ঞেস করা হয়েছিল। সহীহ মুসলিমে (৯১) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: যার অন্তরে বিন্দু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। এক ব্যক্তি বলল: মানুষ তো চায় তার পোশাক সুন্দর হোক, তার জুতা সুন্দর হোক। তিনি বললেন: আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হলো সত্যকে প্রত্যাখ্যান করা আর মানুষকে তুচ্ছ জ্ঞান করা।"
          },
          {
            "en": "Muslim placed it in his Sahih. No commentator fetched here attaches it to this verse as the reason for its revelation; it is a general teaching on pride, and Ibn Kathir brings its question and answer to explain the verse, not to date it. Its closing definition maps neatly onto the two lines of gloss above. Rejecting the truth is the height that at-Tabari and al-Muyassar describe, and looking down on people is the height Ibn Kathir, ʿAtaʾ and Ma'arif describe. The hadith keeps both under a single name.",
            "bn": "ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। এখানে সংগৃহীত কোনো তাফসীরকার একে এ আয়াতের নাযিলের কারণ হিসেবে জুড়ে দেননি। এটা অহংকার নিয়ে সাধারণ শিক্ষা। ইবন কাসীর এর প্রশ্নোত্তর অংশটা আনেন আয়াতের অর্থ বোঝাতে, নাযিলের প্রেক্ষাপট বলতে নয়। হাদীসের শেষ সংজ্ঞাটা উপরের দুই দল ব্যাখ্যার সঙ্গে সুন্দর মিলে যায়। সত্যকে প্রত্যাখ্যান, এ সেই উঁচু হওয়া, যার কথা তাবারী ও মুয়াসসার বলেন। মানুষকে তুচ্ছ জ্ঞান করা, এ সেই উঁচু হওয়া, যার কথা বলেন ইবন কাসীর, আতা ও মাআরিফ। হাদীস দুটোকেই এক নামে বেঁধে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Off the Mount, Onto the Ground",
          "bn": "বাহন থেকে নেমে মাটিতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells how a man of the early generations read this verse. Sufyan ibn ʿUyayna reported from Ismaʿil ibn Abi Khalid that ʿAli ibn al-Husayn, riding past some poor men who were eating scraps of bread, greeted them, and they invited him to their food. He recited this verse, That home of the Hereafter We assign to those who do not want height on the earth nor corruption, dismounted and ate with them. Al-Qurtubi says at-Tabarani recorded it through ʿAbdullah ibn Ahmad ibn Hanbal from his father.",
            "bn": "আগের প্রজন্মের এক মানুষ এ আয়াতকে কীভাবে পড়েছিলেন, কুরতুবী তা বলেন। সুফিয়ান ইবন উয়াইনা ইসমাঈল ইবন আবী খালিদ থেকে বর্ণনা করেন: আলী ইবনুল হুসাইন বাহনে চড়ে যাচ্ছিলেন। পথে কয়েকজন গরিব মানুষ রুটির টুকরো খাচ্ছিল। তিনি তাদের সালাম দিলেন, আর তারা তাঁকে নিজেদের খাবারে ডাকল। তিনি এ আয়াত তিলাওয়াত করলেন, আখিরাতের সেই ঘর আমি তাদের জন্য নির্ধারণ করি, যারা পৃথিবীতে উঁচু হতে চায় না, বিপর্যয়ও চায় না। তারপর নেমে তাদের সঙ্গে খেলেন। কুরতুবী বলেন, তাবারানী এটি বর্ণনা করেছেন আবদুল্লাহ ইবন আহমাদ ইবন হাম্বলের মাধ্যমে, তাঁর পিতা থেকে।"
          },
          {
            "en": "The account goes on. He told them: I have answered your invitation, so answer mine. He took them to his house, fed them, clothed them and sent them on their way. Al-Qurtubi also quotes Abu Muʿawiya on who the man without the wanting is: the person not distressed by lowliness on the earth and does not compete for honour on it. The highest of them with Allah, he said, is the most humble, and the most honoured tomorrow are those who cling most to lowliness today.",
            "bn": "ঘটনা এখানেই শেষ নয়। তিনি তাদের বললেন: আমি তোমাদের দাওয়াত কবুল করেছি, এবার তোমরা আমারটা কবুল করো। তিনি তাদের নিজের বাড়িতে নিয়ে গেলেন, খাওয়ালেন, কাপড় পরালেন, তারপর বিদায় দিলেন। কুরতুবী আবু মুআবিয়ার কথাও আনেন, যে মানুষ উঁচু হতে চায় না সে কে: পৃথিবীতে হীন অবস্থায় যে অস্থির হয় না, আর এখানকার সম্মান নিয়ে যে পাল্লা দেয় না। তিনি বলেন, আল্লাহর কাছে তাদের মধ্যে সবচেয়ে উঁচু সে, যে সবচেয়ে বিনয়ী। আর কাল সবচেয়ে সম্মানিত তারা, যারা আজ বিনয়ের হীন অবস্থাকে সবচেয়ে আঁকড়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Outcome Belongs to the Wary",
          "bn": "শেষ ফল মুত্তাকীদের"
        },
        "p": [
          {
            "en": "Wal-ʿaqibatu lil-muttaqin: and the outcome is for those who guard themselves. At-Tabari says the outcome is Paradise, and defines the muttaqin as those who guarded against disobeying Allah and carried out what He made obligatory. He reports Qatada: Paradise is for the muttaqin. Al-Qurtubi gives the same from ad-Dahhak, and al-Muyassar calls it the praised outcome, Paradise, for whoever guards against Allah's punishment, does the acts of obedience and leaves the forbidden. Al-Baghawi likewise speaks of the praised outcome.",
            "bn": "ওয়াল আকিবাতু লিল মুত্তাকীন: আর শেষ ফল মুত্তাকীদের জন্য। তাবারী বলেন, শেষ ফল মানে জান্নাত। মুত্তাকী তারা, যারা আল্লাহর নাফরমানি থেকে বেঁচে থেকেছে আর তাঁর ফরজগুলো আদায় করেছে। তিনি কাতাদা থেকে বর্ণনা করেন: জান্নাত মুত্তাকীদের জন্য। কুরতুবী একই কথা আনেন দাহহাক থেকে। মুয়াসসার বলে, প্রশংসিত শেষ ফল, অর্থাৎ জান্নাত, তার জন্য যে আল্লাহর আযাব থেকে বাঁচে, আনুগত্যের কাজ করে আর হারাম ছেড়ে দেয়। বাগাভীও প্রশংসিত শেষ ফলের কথা বলেন।"
          },
          {
            "en": "As-Sa'di reads ʿaqiba as the state of success and attainment that settles and goes on. Others, he says, even if some prominence and ease come their way, do not keep it long, and it passes soon. That is the Qarun account in a sentence. Ma'arif al-Qur'an draws a further point from the closing words: keeping clear of pride and mischief is not enough on its own to earn the Hereafter's share, for following the righteous path and fulfilling the religion's obligations is needed as well.",
            "bn": "সা'দী আকিবা বলতে বোঝেন সাফল্য আর লক্ষ্যে পৌঁছানোর সেই অবস্থা, যা স্থির হয় আর টিকে থাকে। অন্যদের কথা তিনি বলেন: কিছুটা প্রভাব আর আরাম তাদের হাতে এলেও তা বেশি দিন থাকে না, শিগগিরই চলে যায়। এক বাক্যে এটাই কারূনের বৃত্তান্ত। মাআরিফুল কুরআন শেষ শব্দগুলো থেকে আরেকটা কথা বের করে। শুধু অহংকার আর বিপর্যয় থেকে দূরে থাকলেই আখিরাতের অংশ মেলে না। সঠিক পথে চলা আর দ্বীনের ফরজগুলো পালন করাও জরুরি।"
          },
          {
            "en": "Al-Qurtubi closes with a reading he introduces under qila, it was said. The phrase the home of the Hereafter takes in both reward and punishment, and the meaning is that only the one who guards himself benefits from that home. For whoever does not, the home is against him and not for him, because it harms him and does not help him. On this reading the verse is not only a promise; it is also a quiet notice to everyone else.",
            "bn": "কুরতুবী শেষ করেন একটি মত দিয়ে, যা তিনি আনেন কীলা বলে, অর্থাৎ বলা হয়েছে। আখিরাতের ঘর কথাটায় প্রতিদান ও শাস্তি দুটোই আছে। অর্থ হলো, সে ঘর থেকে উপকার পায় শুধু সে, যে তাকওয়া অবলম্বন করে। যে করে না, ঘরটা তার পক্ষে নয়, তার বিপক্ষে। কারণ তা তার ক্ষতি করে, কোনো উপকারে আসে না। এ মতে আয়াত শুধু ওয়াদা নয়, বাকি সবার জন্য নিঃশব্দ এক সতর্কবার্তাও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reader Examined First",
          "bn": "আগে পরীক্ষা পাঠকের"
        },
        "p": [
          {
            "en": "This verse closes the account of a condemned man. It describes what the text describes, Qarun's height, his end and the home promised to people unlike him, and it licenses nothing against any living person, leader or community. It gives no one a verdict to pass on a ruler, a rich family or a rival group. Its own wording points elsewhere: those who do not want. Wanting is visible to no one but Allah and the person who wants.",
            "bn": "এ আয়াত এক নিন্দিত মানুষের বৃত্তান্তের ইতি টানে। আয়াত শুধু তা-ই বলে, যা পাঠে আছে: কারূনের উঁচু হওয়া, তার পরিণতি, আর তার মতো নয় এমন মানুষদের জন্য ওয়াদাকৃত ঘর। জীবিত কোনো মানুষ, নেতা বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো শাসক, ধনী পরিবার বা প্রতিপক্ষ দলের উপর রায় দেওয়ার অধিকারও কাউকে দেয় না। আয়াতের নিজের শব্দ অন্য দিকে ইশারা করে: যারা চায় না। কে কী চায়, তা আল্লাহ আর সেই মানুষটি ছাড়া কেউ দেখে না।"
          },
          {
            "en": "So the reader is the first one examined. Ibn Kathir's line keeps it honest both ways: a good garment or a good pair of sandals is no crime, and the same pair worn to be a step above a companion is. Between those two, the deciding thing is the wanting the verse names. As-Sa'di described where such wanting goes when it leaves the earth: toward Allah, the Hereafter, humility with His servants and yielding to the truth. That is the direction the verse invites.",
            "bn": "কাজেই প্রথম পরীক্ষা পাঠকের নিজের। ইবন কাসীরের সীমারেখা এ পরীক্ষাকে দুই দিক থেকেই সৎ রাখে। ভালো পোশাক বা ভালো জুতা কোনো অপরাধ নয়। কিন্তু সঙ্গীর চেয়ে এক ধাপ উপরে থাকার জন্য পরা সেই একই জুতা অপরাধ। দুইয়ের মাঝে সিদ্ধান্ত হয় সেই চাওয়া দিয়ে, যার নাম আয়াত নিয়েছে। পৃথিবীর উঁচু আসন ছেড়ে এই চাওয়া কোথায় যায়, সা'দী তা বলে দিয়েছেন: আল্লাহর দিকে, আখিরাতের দিকে, বান্দাদের সঙ্গে বিনয় আর সত্যের কাছে নত হওয়ার দিকে। আয়াত সেই দিকেই ডাকে।"
          }
        ]
      }
    ]
  },
  "28:85": {
    "sections": [
      {
        "h": {
          "en": "The Surah Turns to Him",
          "bn": "এবার সম্বোধন নবীকে"
        },
        "p": [
          {
            "en": "Inna alladhi farada 'alayka l-Qur'ana la-radduka ila ma'ad: He who laid the Qur'an on you will surely bring you back to a place of return. After 28:83 and 28:84 set out the home of the Hereafter and the recompense of deeds, the surah turns to the Prophet ﷺ himself, and four verses close it. Al-Qurtubi says Allah ends the surah with glad tidings for His Prophet: his return to Makka, overcoming his enemies.",
            "bn": "ইন্নাল্লাযী ফারাদা আলাইকাল কুরআনা লারাদ্দুকা ইলা মাআদ: যিনি তোমার উপর কুরআনের দায়িত্ব দিয়েছেন, তিনি অবশ্যই তোমাকে ফিরিয়ে নেবেন এক ফেরার ঠিকানায়। ২৮:৮৩ ও ২৮:৮৪ আয়াত জানিয়ে দিয়েছে আখিরাতের ঘর কাদের জন্য, আর আমলের প্রতিদান কেমন হবে। এরপর সূরা সরাসরি নবী ﷺ-কে সম্বোধন করে, আর চারটি আয়াতে শেষ হয়। কুরতুবী বলেন, আল্লাহ সূরাটি শেষ করেছেন তাঁর নবীকে এক সুসংবাদ দিয়ে: শত্রুদের পরাভূত করে তিনি মক্কায় ফিরবেন।"
          },
          {
            "en": "Ma'arif al-Qur'an ties this close to the story that fills the surah: Musa (AS) and Pharaoh, Pharaoh's enmity towards the Children of Israel, and Musa prevailing over Pharaoh's people. The Prophet ﷺ, it says, faced something similar: he was harassed, plans were made to kill him, and the Muslims' lives in Makka were made miserable. Yet Allah, following His old way, gave them victory, and in the end gave the Muslims Makka, the city they had been made to leave.",
            "bn": "মাআরিফুল কুরআন এ সমাপ্তিকে জুড়ে দেয় সূরাজুড়ে বলা কাহিনির সঙ্গে। আল্লাহ বিস্তারিত শুনিয়েছেন মূসা (আঃ) ও ফিরআউনের কথা। বনী ইসরাঈলের প্রতি ফিরআউনের শত্রুতা ছিল, আর শেষে ফিরআউনের লোকদের উপর বিজয়ী হয়েছিলেন মূসা (আঃ)। মাআরিফ বলে, নবী ﷺ-ও পড়েছিলেন প্রায় একই অবস্থায়। তাঁকে হয়রানি করা হয়েছে, হত্যার ষড়যন্ত্র হয়েছে, মক্কায় মুসলিমদের জীবন দুর্বিষহ করে তোলা হয়েছে। তবু আল্লাহ তাঁর পুরোনো রীতি অনুযায়ী তাঁদের বিজয় দিয়েছেন। শেষ পর্যন্ত সেই মক্কাই মুসলিমদের হাতে তুলে দিয়েছেন, যেখান থেকে তাঁদের বের করে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Laid It on You",
          "bn": "যিনি এ ভার চাপিয়েছেন"
        },
        "p": [
          {
            "en": "Allah is named here by a single act: alladhi farada 'alayka l-Qur'an. At-Tabari glosses it as He who sent the Qur'an down to you, and relays Mujahid through two chains: who gave it to you. Al-Qurtubi also says farada means sent down, and al-Baghawi calls that the view of most commentators. He then gives 'Ata' a different sense: He made acting on the Qur'an binding on you. Ibn Kathir reads it as a duty owed to others: He made conveying it to people binding on you.",
            "bn": "এখানে আল্লাহ নিজের পরিচয় দিচ্ছেন একটি কাজ দিয়ে: আল্লাযী ফারাদা আলাইকাল কুরআন। তাবারী এর ব্যাখ্যা করেন, যিনি তোমার প্রতি কুরআন নাযিল করেছেন। দুটি সনদে তিনি মুজাহিদের কথাও আনেন: যিনি তোমাকে তা দিয়েছেন। কুরতুবীও বলেন, ফারাদা মানে নাযিল করেছেন, আর বাগাভী একে অধিকাংশ মুফাসসিরের মত বলেন। তারপর বাগাভী আতার কাছ থেকে ভিন্ন এক অর্থ আনেন: আল্লাহ কুরআনের উপর আমল তোমার জন্য ওয়াজিব করেছেন। ইবন কাসীর একে দেখেন অন্যদের প্রতি দায় হিসেবে: মানুষের কাছে তা পৌঁছে দেওয়া তিনি তোমার উপর ফরয করেছেন।"
          },
          {
            "en": "Al-Muyassar holds both senses: He sent it down and made its conveying, and holding fast to it, binding on you. As-Sa'di widens the duty: He sent it down, set rulings in it, made plain the lawful and the unlawful, and commanded you to convey it to the worlds. Ma'arif al-Qur'an says He made it obligatory to recite, teach and act on, and reads a hint in the name: by calling Himself the One who enjoined the Qur'an while promising the return, Allah signals that reciting it and acting on its commands bring His help and victory.",
            "bn": "মুয়াসসার দুটো অর্থই একসঙ্গে ধরে রাখে: তিনি কুরআন নাযিল করেছেন, আর তা পৌঁছে দেওয়া ও আঁকড়ে থাকা তোমার উপর ফরয করেছেন। সা'দী দায়িত্বের পরিধি আরও বাড়িয়ে দেন। তিনি তা নাযিল করেছেন, তাতে বিধান দিয়েছেন, হালাল-হারাম স্পষ্ট করেছেন, আর বিশ্ববাসীর কাছে তা পৌঁছে দিতে তোমাকে আদেশ করেছেন। মাআরিফুল কুরআন বলে, কুরআন তিলাওয়াত করা, শেখানো ও তার উপর আমল করা তাঁর জন্য বাধ্যতামূলক করা হয়েছে। নামটি বাছাইয়ের মধ্যে মাআরিফ একটি ইঙ্গিতও দেখে। ফেরার প্রতিশ্রুতি দিতে গিয়ে আল্লাহ নিজেকে চিনিয়েছেন কুরআনের দায়িত্বদাতা হিসেবে। এর অর্থ, কুরআন তিলাওয়াত আর তার বিধান মেনে চলাই আল্লাহর সাহায্য ও বিজয় এনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Return Left Unnamed",
          "bn": "নাম না বলা ঠিকানা"
        },
        "p": [
          {
            "en": "Then the promise: la-radduka ila ma'ad, He will surely bring you back to a ma'ad. Ma'arif al-Qur'an gives the word's plain sense, a place of return, and the verse itself does not name the place. Al-Qurtubi and al-Baghawi both relay al-Qutabi (al-Qutaybi in al-Baghawi) on its everyday use: a man's ma'ad is his town, because he goes away and then comes back. Al-Qurtubi, recording the Resurrection reading as az-Zajjaj's choice, adds the saying, between me and you is the ma'ad, meaning the Day of Resurrection, because on it people return alive.",
            "bn": "এরপর প্রতিশ্রুতি: লারাদ্দুকা ইলা মাআদ, তিনি অবশ্যই তোমাকে ফিরিয়ে নেবেন এক মাআদে। মাআরিফুল কুরআন শব্দটির সরল অর্থ দেয়: ফেরার জায়গা। জায়গাটা কোথায়, আয়াত নিজে তা বলে না। কুরতুবী ও বাগাভী দুজনেই শব্দটির প্রচলিত ব্যবহার নিয়ে কুতাবীর কথা আনেন (বাগাভীর বানানে কুতাইবী): মানুষের মাআদ তার নিজের শহর, কারণ সে বাইরে যায়, আবার ফিরে আসে। কুরতুবী কিয়ামতের অর্থটিকে যাজ্জাজের পছন্দ বলে উল্লেখ করেন। সঙ্গে একটি প্রচলিত কথাও আনেন: তোমার আর আমার মাঝে মাআদ। অর্থাৎ কিয়ামতের দিন, কারণ সেদিন মানুষ জীবিত হয়ে ফিরে আসবে।"
          },
          {
            "en": "Here the commentators part ways; this is the verse's great dispute. At-Tabari sorts the early reports under three headings: your going on to Paradise, with the reports about the Day of Resurrection and the Hereafter placed under it; death; and the place you left, which is Makka. Ibn Kathir leads with the Day of Resurrection and then sets out the others. Al-Qurtubi leads with Makka, calls it the more widely held view, and gives Paradise as something said. What follows takes the readings in turn and leaves the dispute standing.",
            "bn": "এখান থেকেই মুফাসসিরদের পথ আলাদা হয়ে যায়। এ আয়াতের বড় মতভেদ এটাই। তাবারী পূর্বসূরিদের বর্ণনাগুলো সাজান তিনটি শিরোনামে। প্রথমটি জান্নাতে তোমার পৌঁছানো, আর কিয়ামত ও আখিরাত নিয়ে বর্ণনাগুলোও তিনি রাখেন এর নিচে। দ্বিতীয়টি মৃত্যু। তৃতীয়টি যেখান থেকে তুমি বেরিয়ে এসেছ সেই জায়গা, অর্থাৎ মক্কা। ইবন কাসীর শুরু করেন কিয়ামতের দিন দিয়ে, তারপর বাকিগুলো আনেন। কুরতুবী শুরু করেন মক্কা দিয়ে, একে বলেন অধিক প্রচলিত মত, আর জান্নাতের কথা আনেন 'বলা হয়' দিয়ে। পরের অংশগুলো একে একে প্রতিটি পাঠ দেখবে, মতভেদটা যেমন আছে তেমনই রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to the Town He Left",
          "bn": "ছেড়ে আসা শহরে ফেরা"
        },
        "p": [
          {
            "en": "The Makka reading carries the firmest chain. Al-Bukhari records it in his book of tafsir: \"Narrated Ibn `Abbas: Qur'an 28.85'...will bring you home' means to Mecca.\" (Sahih al-Bukhari 4773). Ibn Kathir notes that an-Nasa'i records it in the tafsir of his Sunan, and Ibn Jarir by the same route. Al-'Awfi's report from Ibn 'Abbas adds a clause: He will bring you back to Makka as He brought you out of it. Mujahid, in several chains in at-Tabari, said: to your birthplace in Makka.",
            "bn": "মক্কার পাঠটির সনদ সবচেয়ে মজবুত। বুখারী তাঁর সহীহের তাফসীর অধ্যায়ে এনেছেন: \"ইবন আব্বাস (রাঃ) থেকে বর্ণিত: কুরআন ২৮.৮৫-এর '...তোমাকে ফিরিয়ে নেবেন' মানে মক্কায়।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৪৭৭৩)। ইবন কাসীর জানান, নাসাঈ তাঁর সুনানের তাফসীর অংশে এটি এনেছেন, আর ইবন জারীরও একই সূত্রে। আওফীর সূত্রে ইবন আব্বাসের বর্ণনায় একটি কথা যোগ হয়েছে: তিনি তোমাকে মক্কায় ফিরিয়ে আনবেন, যেমন সেখান থেকে বের করে এনেছেন। তাবারীতে কয়েকটি সনদে মুজাহিদের কথা আছে: তোমার জন্মস্থান মক্কায়।"
          },
          {
            "en": "Ibn Kathir adds that Ibn Abi Hatim reports the like from Ibn 'Abbas, Yahya ibn al-Jazzar, Sa'id ibn Jubayr, 'Atiyya and ad-Dahhak. Al-Muyassar adopts it outright: He will return you to the place you left, Makka. Al-Qurtubi calls it the more widely held view, that of Jabir ibn 'Abd Allah, Ibn 'Abbas, Mujahid and others. Ma'arif al-Qur'an reads it the same way: the separation from Makka would be brief, and the verse was advance news of its conquest.",
            "bn": "ইবন কাসীর আরও জানান, ইবন আবী হাতিম একই রকম কথা বর্ণনা করেছেন ইবন আব্বাস, ইয়াহইয়া ইবনুল জাযযার, সাঈদ ইবন জুবাইর, আতিয়্যা ও দাহহাক থেকে। মুয়াসসার সরাসরি এ মত গ্রহণ করে: যে জায়গা থেকে তুমি বেরিয়ে এসেছ, সেই মক্কায় তিনি তোমাকে ফিরিয়ে নেবেন। কুরতুবী একে অধিক প্রচলিত মত বলেন, যা জাবির ইবন আবদুল্লাহ, ইবন আব্বাস, মুজাহিদ ও অন্যদের মত। মাআরিফুল কুরআনও একই কথা বলে: মক্কা থেকে বিচ্ছেদ হবে অল্প দিনের, আর আয়াতটি ছিল মক্কা বিজয়ের আগাম খবর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Longing at al-Juhfa",
          "bn": "জুহফায় এক ব্যাকুলতা"
        },
        "p": [
          {
            "en": "Some commentators attach an occasion to this reading. Al-Qurtubi relays Muqatil: the Prophet ﷺ left the cave by night, emigrating to Madina off the usual road for fear of pursuit; when he rejoined the road and stopped at al-Juhfa, he knew the way to Makka and longed for it, and Jibril (AS) brought the verse. Ma'arif al-Qur'an tells it from Muqatil too. Al-Baghawi tells it without naming a source. Al-Qurtubi also relays Ibn 'Abbas: the verse came down at al-Juhfa, and is neither Makkan nor Madinan.",
            "bn": "কোনো কোনো মুফাসসির এ পাঠের সঙ্গে একটি প্রেক্ষাপট জুড়ে দেন। কুরতুবী মুকাতিলের বর্ণনা আনেন: নবী ﷺ রাতে গুহা থেকে বেরিয়ে মদীনার দিকে হিজরত করছিলেন, পিছু ধাওয়ার ভয়ে চেনা রাস্তা এড়িয়ে। পরে আবার রাস্তায় উঠে জুহফায় থামলেন, মক্কার পথ চিনতে পারলেন, আর মক্কার জন্য তাঁর মন ব্যাকুল হয়ে উঠল। তখন জিবরীল (আঃ) আয়াতটি নিয়ে এলেন। মাআরিফুল কুরআনও কাহিনিটি মুকাতিল থেকে বলে। বাগাভী এটি বলেন কোনো সূত্রের নাম না নিয়ে। কুরতুবী ইবন আব্বাসের কথাও আনেন: আয়াতটি নাযিল হয়েছে জুহফায়, তা মাক্কীও নয়, মাদানীও নয়।"
          },
          {
            "en": "Ibn Kathir gives a second route, from ad-Dahhak through Ibn Abi Hatim, where Sufyan remarks that they heard it from Muqatil seventy years before: when the Prophet ﷺ left Makka and reached al-Juhfa he longed for it, and the verse came down. Ibn Kathir observes that ad-Dahhak's words imply this verse is Madinan, though the surah as a whole is Makkan. None of the tafsirs read here gives the occasion a graded chain or a sound hadith, so it stands as their report, and nothing is built on it.",
            "bn": "ইবন কাসীর আরেকটি সূত্র দেন, ইবন আবী হাতিমের মাধ্যমে দাহহাক থেকে। সেখানে সুফিয়ান বলেন, সত্তর বছর আগে তাঁরা এটি মুকাতিলের কাছে শুনেছিলেন। বর্ণনাটি হল, নবী ﷺ মক্কা ছেড়ে জুহফায় পৌঁছে মক্কার জন্য ব্যাকুল হলেন, তখন আয়াতটি নাযিল হল। ইবন কাসীর মন্তব্য করেন, দাহহাকের এ কথা থেকে বোঝা যায় আয়াতটি মাদানী, যদিও পুরো সূরাটি মাক্কী। এখানে পড়া তাফসীরগুলোর কোনোটিই প্রেক্ষাপটটির পক্ষে মান যাচাই করা সনদ বা সহীহ হাদীস দেয় না। তাই এটি তাঁদের বর্ণনা হিসেবেই রইল, এর উপর কিছু দাঁড় করানো হল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About What He Carried",
          "bn": "বয়ে আনা ভারের জবাবদিহি"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with a different return. Allah, he says, is commanding His Messenger to convey the message and recite the Qur'an to people, and telling him he will be brought back to a ma'ad, the Day of Resurrection, where he will be asked about the burdens of prophethood entrusted to him. He cites 7:6, 5:109 and 39:69, where the messengers are questioned and the prophets brought forward.",
            "bn": "ইবন কাসীর শুরু করেন অন্য এক ফেরা দিয়ে। তাঁর মতে আল্লাহ এখানে রাসূলকে আদেশ দিচ্ছেন বার্তা পৌঁছে দিতে ও মানুষকে কুরআন পড়ে শোনাতে। সঙ্গে জানিয়ে দিচ্ছেন, তাঁকে ফিরিয়ে নেওয়া হবে এক মাআদে, অর্থাৎ কিয়ামতের দিনে। সেখানে নবুওয়াতের যে ভার তাঁকে দেওয়া হয়েছিল, সে বিষয়ে তাঁকে জিজ্ঞেস করা হবে। প্রমাণ হিসেবে তিনি আনেন ৭:৬, ৫:১০৯ ও ৩৯:৬৯ আয়াত, যেখানে রাসূলদের প্রশ্ন করা হবে আর নবীদের হাজির করা হবে।"
          },
          {
            "en": "As-Sa'di reaches the Hereafter through an argument from wisdom. It does not befit Allah's wisdom, he says, that life should be this worldly life alone, with His servants neither rewarded nor punished. He must bring you back to a ma'ad, where those who did good are repaid for their good and those who did evil for their disobedience.",
            "bn": "সা'দী আখিরাতে পৌঁছান হিকমতের যুক্তি দিয়ে। তিনি বলেন, জীবন বলতে শুধু এই দুনিয়ার জীবনই থাকবে, বান্দারা কোনো পুরস্কার বা শাস্তি পাবে না, এটা আল্লাহর হিকমতের সঙ্গে মানায় না। তাই তিনি অবশ্যই তোমাকে এক মাআদে ফিরিয়ে নেবেন, যেখানে সৎকর্মশীলরা তাদের সৎকর্মের প্রতিদান পাবে, আর মন্দকর্মীরা পাবে তাদের নাফরমানির প্রতিফল।"
          },
          {
            "en": "For this reading Ibn Kathir names Ibn 'Abbas through 'Ikrima, and Malik from az-Zuhri. In his wording Mujahid said: He will bring you to life on the Day of Resurrection, and he reports the like from 'Ikrima, 'Ata', Sa'id ibn Jubayr, Abu Qaz'a, Abu Malik and Abu Salih. Al-Hasan al-Basri swore to it: yes, by Allah, he has a ma'ad; Allah will raise him on the Day of Resurrection, then admit him to Paradise. Nu'aym al-Qari said Bayt al-Maqdis, which Ibn Kathir folds into this reading as the land of the Gathering.",
            "bn": "এ পাঠের পক্ষে ইবন কাসীর ইকরিমার সূত্রে ইবন আব্বাসের নাম আনেন, আর মালিকের সূত্রে যুহরীর। তাঁর ভাষ্যে মুজাহিদ বলেছেন: কিয়ামতের দিন তিনি তোমাকে জীবিত করবেন। একই রকম কথা তিনি আনেন ইকরিমা, আতা, সাঈদ ইবন জুবাইর, আবু কাযআ, আবু মালিক ও আবু সালিহ থেকে। হাসান বসরী কসম খেয়ে এ কথা বলেছেন: হ্যাঁ, আল্লাহর কসম, তাঁর একটি মাআদ আছে। আল্লাহ কিয়ামতের দিন তাঁকে উঠাবেন, তারপর জান্নাতে প্রবেশ করাবেন। নুআইম আল-কারী বলেছেন বাইতুল মাকদিস। ইবন কাসীর এটিকেও এ পাঠের ভেতরে ধরেন, কারণ সেটিই হাশরের ভূমি।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, and a Garden Regained",
          "bn": "মৃত্যু, আর ফিরে পাওয়া জান্নাত"
        },
        "p": [
          {
            "en": "A third reading is death. Sa'id ibn Jubayr reports it from Ibn 'Abbas, and all four commentaries here that list the readings carry it: at-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi. At-Tabari also gives it as Sa'id's own word, and in one of his chains Sa'id and Ibn 'Abbas together say: to death, or to Makka. The two readings that look furthest apart, the home town and the end of life, sit side by side in that single report.",
            "bn": "তৃতীয় পাঠ মৃত্যু। সাঈদ ইবন জুবাইর এটি বর্ণনা করেন ইবন আব্বাস থেকে। পাঠগুলোর তালিকা দেয় এমন চারটি তাফসীরেই তা আছে: তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী। তাবারী এটিকে সাঈদের নিজের কথা হিসেবেও আনেন। তাঁর একটি সনদে সাঈদ ও ইবন আব্বাস দুজনে একসঙ্গে বলেন: মৃত্যুর দিকে, অথবা মক্কার দিকে। যে দুটি পাঠকে সবচেয়ে দূরের মনে হয়, নিজের শহর আর জীবনের শেষ, সে দুটি এখানে পাশাপাশি বসে আছে একই বর্ণনায়।"
          },
          {
            "en": "A fourth reading is Paradise. At-Tabari relays Ibn 'Abbas through 'Ikrima: to your source in Paradise; and Abu Sa'id al-Khudri: his ma'ad is his Hereafter, Paradise. Abu Malik said: He will return you to Paradise, then ask you about the Qur'an, and Ibn Kathir has nearly the same words from Abu Salih from Ibn 'Abbas. At-Tabari also gives it from Abu Salih, and from 'Ikrima and Mujahid together. Al-Qurtubi lists Mujahid, Abu Malik, Abu Salih, Abu Sa'id al-Khudri and Ibn 'Abbas for it.",
            "bn": "চতুর্থ পাঠ জান্নাত। তাবারী ইকরিমার সূত্রে ইবন আব্বাসের কথা আনেন: জান্নাতে তোমার আসল উৎসের দিকে। আবু সাঈদ খুদরী (রাঃ) বলেছেন: তাঁর মাআদ তাঁর আখিরাত, অর্থাৎ জান্নাত। আবু মালিক বলেছেন: তিনি তোমাকে জান্নাতে ফিরিয়ে নেবেন, তারপর কুরআন সম্পর্কে তোমাকে জিজ্ঞেস করবেন। ইবন কাসীর প্রায় একই কথা আনেন আবু সালিহের সূত্রে ইবন আব্বাস থেকে। তাবারী এটি আবু সালিহ থেকেও আনেন, আর ইকরিমা ও মুজাহিদ থেকে একসঙ্গে। কুরতুবী এ মতের পক্ষে নাম নেন মুজাহিদ, আবু মালিক, আবু সালিহ, আবু সাঈদ খুদরী ও ইবন আব্বাসের।"
          },
          {
            "en": "How is someone returned to a place he has not yet lived in? At-Tabari raises the question and answers it two ways, and al-Qurtubi gives the same pair. His father Adam (AS) was sent out of the Garden, so his children are as if sent out with him, and whoever enters it is as one brought back. Or the Prophet ﷺ entered it on the night of the Isra', as at-Tabari says reports relate, and was then returned to earth, so he will go back to the place he came out from.",
            "bn": "যে জায়গায় কেউ এখনো বাস করেনি, সেখানে তাকে ফিরিয়ে নেওয়ার কথা আসে কীভাবে? তাবারী নিজেই প্রশ্নটা তোলেন, আর দুটি উত্তর দেন। কুরতুবীও একই দুটি কারণ বলেন। প্রথম কারণ, তাঁর পিতা আদম (আঃ)-কে জান্নাত থেকে বের করা হয়েছিল, ফলে তাঁর সন্তানেরাও যেন বেরিয়ে এসেছে। তাদের যে-ই সেখানে প্রবেশ করে, সে যেন ফিরে যায়। দ্বিতীয় কারণ, নবী ﷺ ইসরার রাতে জান্নাতে প্রবেশ করেছিলেন, তাবারী বলেন তাঁর থেকে এমন বর্ণনা এসেছে। তারপর তাঁকে পৃথিবীতে ফিরিয়ে আনা হয়। তাই যেখান থেকে তিনি বেরিয়ে এসেছিলেন, সেখানেই আবার যাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Joining the Readings Together",
          "bn": "পাঠগুলোর মেলবন্ধন"
        },
        "p": [
          {
            "en": "Look at the names and the camps blur. Ibn 'Abbas is reported for Makka, for death, for the Resurrection and for Paradise. Mujahid is cited for his birthplace, for the Day of Resurrection and for Paradise. Abu Malik and Abu Salih stand on Ibn Kathir's Resurrection list and on at-Tabari's Paradise list. The same people heard more than one destination in the word. Qatada, in Ibn Kathir, remarks that this verse was among what Ibn 'Abbas used to keep to himself.",
            "bn": "নামগুলোর দিকে তাকালে দলের সীমারেখা ঝাপসা হয়ে যায়। ইবন আব্বাসের নামে বর্ণনা আছে মক্কার, মৃত্যুর, কিয়ামতের, জান্নাতেরও। মুজাহিদের নাম আসে জন্মস্থানের পক্ষে, কিয়ামতের পক্ষে, জান্নাতের পক্ষেও। আবু মালিক ও আবু সালিহ ইবন কাসীরের কিয়ামতের তালিকাতেও আছেন, তাবারীর জান্নাতের তালিকাতেও। একই মানুষেরা শব্দটির মধ্যে একটির বেশি গন্তব্য শুনেছেন। ইবন কাসীরের বর্ণনায় কাতাদা মন্তব্য করেন, এ আয়াত ছিল সেসব বিষয়ের একটি, যা ইবন আব্বাস নিজের কাছে চেপে রাখতেন।"
          },
          {
            "en": "Ibn Kathir joins the readings through Ibn 'Abbas himself, who at times explained the return as Makka, meaning the Conquest, which for him signalled that the Prophet's ﷺ end was near. Al-Bukhari records the scene: 'Umar asked the elders of Badr about Surat an-Nasr, 110:1 to 110:3, and Ibn 'Abbas said it was the sign of the death of Allah's Messenger ﷺ, of which Allah had informed him. 'Umar said: \"I do not know anything about it other than what you have said.\" (Sahih al-Bukhari 4970).",
            "bn": "ইবন কাসীর পাঠগুলো মেলান ইবন আব্বাসের মাধ্যমেই। ইবন আব্বাস কখনো ফেরাকে ব্যাখ্যা করতেন মক্কা দিয়ে, অর্থাৎ মক্কা বিজয়। আর তাঁর কাছে সে বিজয় ছিল এই ইঙ্গিত যে নবী ﷺ-এর বিদায় ঘনিয়ে এসেছে। বুখারী দৃশ্যটি বর্ণনা করেছেন। উমর (রাঃ) বদরী প্রবীণদের কাছে সূরা নাসর (১১০:১ থেকে ১১০:৩) সম্পর্কে জানতে চাইলেন। ইবন আব্বাস বললেন, এ হল আল্লাহর রাসূল ﷺ-এর মৃত্যুর আলামত, যা আল্লাহ তাঁকে জানিয়ে দিয়েছেন। উমর (রাঃ) বললেন: \"তুমি যা বললে, এর বাইরে আমি এ সম্পর্কে কিছু জানি না।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৪৯৭০)।"
          },
          {
            "en": "Hence, Ibn Kathir says, Ibn 'Abbas read it at other times as death, as the Day of Resurrection after death, and as Paradise, his reward and destination for conveying Allah's message to jinn and humankind. At-Tabari takes another road. He prefers: He will return you to your 'ada, your accustomed lot, whether death or where you were born, taking ma'ad here from 'ada, custom, not from 'awd, coming back. Only if radd is read as your destination does it mean return, and then it is Makka opened to you, or Paradise. Neither reconciliation cancels the other.",
            "bn": "তাই ইবন কাসীর বলেন, ইবন আব্বাস অন্য সময়ে একে পড়েছেন মৃত্যু হিসেবে, মৃত্যুর পরের কিয়ামত হিসেবে, আর জান্নাত হিসেবে। জিন ও মানুষের কাছে আল্লাহর বার্তা পৌঁছে দেওয়ার পুরস্কার ও শেষ ঠিকানা সেই জান্নাত। তাবারী হাঁটেন অন্য পথে। তাঁর পছন্দের ব্যাখ্যা: তিনি তোমাকে ফিরিয়ে নেবেন তোমার 'আদা'-র দিকে, অর্থাৎ তোমার জন্য যা চিরাচরিত নিয়ম। সেটা মৃত্যু, অথবা যেখানে জন্মেছ সেই জায়গা। এখানে মাআদ এসেছে আদা (অভ্যাস) থেকে, আওদ (ফিরে আসা) থেকে নয়। শুধু 'রাদ্দ'-কে যদি গন্তব্য অর্থে পড়া হয়, তবেই শব্দটি ফেরা বোঝায়। তখন তা হবে তোমার জন্য বিজিত মক্কা, অথবা জান্নাত। এ দুটি সমন্বয়ের কোনোটিই অন্যটিকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Musa Had Spoken",
          "bn": "মূসা (আঃ)-এর মুখে আগেই শোনা কথা"
        },
        "p": [
          {
            "en": "The second half turns from promise to dispute: qul rabbi a'lamu man ja'a bil-huda wa man huwa fi dalalin mubin. Al-Qurtubi and al-Baghawi make it the reply to the disbelievers of Makka, who had called him astray; al-Baghawi names the parties, the Prophet ﷺ and the idolaters, and says Allah knows both. At-Tabari adds: of us and of you, and reads mubin as plain to the thinker who reflects. As-Sa'di: once guidance is made clear, no room is left for argument, only requital from the Knower of the unseen and the seen.",
            "bn": "আয়াতের দ্বিতীয় ভাগ প্রতিশ্রুতি থেকে বিবাদের দিকে মোড় নেয়: কুল রাব্বী আ'লামু মান জাআ বিলহুদা ওয়া মান হুয়া ফী দালালিম মুবীন। কুরতুবী ও বাগাভী একে মক্কার কাফিরদের জবাব হিসেবে দেখেন, যারা তাঁকে পথভ্রষ্ট বলেছিল। বাগাভী দুই পক্ষের নামও বলেন, নবী ﷺ আর মুশরিকরা, আর বলেন, আল্লাহ দুই দলকেই জানেন। তাবারী যোগ করেন: আমাদের মধ্যে ও তোমাদের মধ্যে। তাঁর মতে মুবীন মানে, যে চিন্তাশীল ভেবে দেখে, তার কাছে তা স্পষ্ট। সা'দী বলেন, হিদায়াত স্পষ্ট করে দেওয়ার পর তর্কের আর জায়গা থাকে না। বাকি থাকে শুধু প্রতিদান, যা দেবেন গায়েব ও প্রকাশ্য সব কিছুর জ্ঞানী।"
          },
          {
            "en": "Ibn Kathir's gloss uses words the surah has already used: you will come to know whose the final home will be. In 28:37 Musa (AS) says: My Lord knows best who has come with guidance from Him and whose will be the final home. The surah that told his story ends with the Prophet ﷺ told to say nearly the same, and neither sentence names a party. The verse answered the Makkan deniers of its time. It licenses no one to brand any living person or community as those in clear error.",
            "bn": "ইবন কাসীরের ব্যাখ্যায় এমন কথা আসে, যা এ সূরা আগেই বলেছে: তোমরা জানতে পারবে শেষ ঘর কার হবে। ২৮:৩৭ আয়াতে মূসা (আঃ) বলেন: আমার রব ভালো জানেন কে তাঁর কাছ থেকে হিদায়াত নিয়ে এসেছে, আর শেষ ঘর কার হবে। যে সূরা তাঁর কাহিনি শুনিয়েছে, তার শেষে নবী ﷺ-কে প্রায় একই কথা বলতে বলা হয়েছে। কোনো বাক্যেই কোনো পক্ষের নাম নেওয়া হয়নি। আয়াতটি জবাব দিয়েছিল সে সময়ের মক্কার অস্বীকারকারীদের। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়কে সুস্পষ্ট গোমরাহিতে আছে বলে দাগিয়ে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          }
        ]
      }
    ]
  },
  "28:88": {
    "sections": [
      {
        "h": {
          "en": "Where al-Qasas Comes to Rest",
          "bn": "যেখানে এসে সূরা থামে"
        },
        "p": [
          {
            "en": "This is the last verse of Surah al-Qasas, and it closes a run of four verses addressed to the Prophet ﷺ. 28:85 tells him that He who imposed the Qur'an on him will return him to a ma'ad, a place of return. Ibn Kathir's abridged commentary takes it first as the Day of Resurrection, where he will be asked about the prophethood entrusted to him. It adds that al-Bukhari records Ibn Abbas (RA) glossing it as Makkah, that Mujahid said his birthplace in Makkah, and that Ibn Abbas is also reported to have read it as death, the Resurrection or Paradise.",
            "bn": "এটি সূরা আল-কাসাসের শেষ আয়াত। নবী ﷺ-কে সম্বোধন করা চারটি আয়াতের ধারা এখানে এসে থামে। ২৮:৮৫ তাঁকে জানায়, যিনি তাঁর ওপর কুরআন ফরজ করেছেন, তিনি তাঁকে এক 'মাআদ'-এ, মানে ফেরার জায়গায়, ফিরিয়ে নেবেনই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর প্রথমে একে কিয়ামতের দিন হিসেবে পড়ে, যেদিন তাঁকে অর্পিত নবুওয়াতের হিসাব চাওয়া হবে। সেখানে আরও আছে, বুখারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন যে এর অর্থ মক্কা। মুজাহিদ বলেছেন, মক্কায় তাঁর জন্মভূমি। ইবন আব্বাস (রাঃ) থেকে মৃত্যু, পুনরুত্থান আর জান্নাত অর্থও বর্ণিত হয়েছে।"
          },
          {
            "en": "28:86 reminds him that he had not hoped for the Book, which came as a mercy from his Lord, and forbids him to be a helper to the disbelievers. 28:87 tells him not to let them turn him from Allah's verses, to call to his Lord, and never to be among the mushrikin; Ibn Kathir reads it as: do not let their opposition affect you or worry you. Earlier, 28:56 told him that he does not guide whom he loves, 28:76 opened the story of Qarun, and 28:77 gave Qarun his people's advice to seek the home of the Hereafter with what Allah had given him.",
            "bn": "২৮:৮৬ মনে করিয়ে দেয়, কিতাব পাওয়ার আশা তিনি কখনো করেননি; এটা এসেছে তাঁর রবের রহমত হয়ে। তাই তিনি যেন কাফিরদের সহায়ক না হন। ২৮:৮৭ বলে, তারা যেন তাঁকে আল্লাহর আয়াত থেকে ফেরাতে না পারে, তিনি যেন রবের দিকে ডাকেন, আর কখনো মুশরিকদের দলে না যান। ইবন কাসীরের ব্যাখ্যায়: তাদের বিরোধিতা যেন তাঁর ওপর প্রভাব না ফেলে, তা নিয়ে তিনি যেন দুশ্চিন্তা না করেন। এর আগে ২৮:৫৬ বলেছে, তিনি যাকে ভালোবাসেন তাকে হিদায়াত দিতে পারেন না। ২৮:৭৬ শুরু করেছে কারূনের কাহিনি, আর ২৮:৭৭-এ কারূনের কওম তাকে বলেছে, আল্লাহর দেওয়া সম্পদ দিয়ে আখিরাতের ঘর খোঁজো।"
          }
        ]
      },
      {
        "h": {
          "en": "Call On No Other",
          "bn": "আর কাউকে ডাকা নয়"
        },
        "p": [
          {
            "en": "Wa la tad'u ma'a-llahi ilahan akhar: and do not call, alongside Allah, on another god. At-Tabari, al-Qurtubi and al-Muyassar all gloss the verb tad'u as worship. At-Tabari names the addressee and widens the object: do not worship, O Muhammad, alongside Him whom you worship, to whom belongs the worship of everything, any other object of worship besides Him. Al-Qurtubi and al-Muyassar give the short form, do not worship another with Him. As-Sa'di turns the prohibition into its positive side: rather, make your worship sincere for Allah alone.",
            "bn": "ওয়া লা তাদউ মাআল্লাহি ইলাহান আখার: আল্লাহর সঙ্গে অন্য কোনো ইলাহকে ডেকো না। তাবারী, কুরতুবী ও মুয়াসসার তিনজনই 'তাদউ' ক্রিয়ার অর্থ করেন ইবাদত। তাবারী সম্বোধিত মানুষটির নাম নেন, আর নিষেধের পরিধিও বাড়িয়ে দেন: হে মুহাম্মাদ, যাঁর ইবাদত তুমি কর, সবকিছুর ইবাদত যাঁর প্রাপ্য, তাঁর সঙ্গে আর কোনো মাবুদের ইবাদত কোরো না। কুরতুবী আর মুয়াসসার বলেন সংক্ষেপে: তাঁর সঙ্গে আর কারও ইবাদত কোরো না। সা'দী নিষেধটাকে উল্টো দিক থেকে আদেশ বানিয়ে দেন: বরং তোমার ইবাদত কেবল আল্লাহর জন্য খাঁটি করো।"
          },
          {
            "en": "Then the ground of the command: la ilaha illa Huwa, there is no god but He. Al-Qurtubi calls the phrase a negation of every object of worship and an affirmation of worship for Him. Ibn Kathir explains it as: worship befits no one but Him, and divinity is fitting only for His greatness. At-Tabari ties the clause straight into what follows: there is no object of worship fit for worship except Allah, besides whose Face everything perishes. As-Sa'di adds love to worship: no one deserves to be taken as god, loved and worshipped, except Allah, the Perfect, the Remaining.",
            "bn": "এরপর আদেশের ভিত্তি: লা ইলাহা ইল্লা হুয়া, তিনি ছাড়া কোনো ইলাহ নেই। কুরতুবীর ভাষায়, কথাটি একসঙ্গে সব মাবুদকে অস্বীকার করে আর ইবাদতকে কেবল তাঁর জন্য সাব্যস্ত করে। ইবন কাসীর ব্যাখ্যা করেন: ইবাদত তিনি ছাড়া আর কারও জন্য মানায় না, আর ইলাহ হওয়া কেবল তাঁর মহত্ত্বেরই উপযুক্ত। তাবারী বাক্যটিকে সরাসরি পরের অংশের সঙ্গে জুড়ে দেন: ইবাদতের যোগ্য কোনো মাবুদ নেই আল্লাহ ছাড়া, যাঁর চেহারা ছাড়া সবকিছুই ধ্বংসশীল। সা'দী ইবাদতের সঙ্গে ভালোবাসাকেও যোগ করেন। তাঁর মতে ইলাহ হিসেবে গ্রহণ করা, ভালোবাসা ও ইবাদত পাওয়ার হকদার কেউ নেই, আছেন কেবল পূর্ণাঙ্গ ও চিরস্থায়ী আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Perishing and Passing Away",
          "bn": "ধ্বংস আর বিলয়"
        },
        "p": [
          {
            "en": "Kullu shay'in halikun: everything is perishing. Al-Muyassar pairs the word with another to fix its sense, halik wa fan, perishing and passing away. Ma'arif al-Qur'an says that everything other than Allah is mortal, will be destroyed and will vanish. Ibn Kathir reads the clause first as news about Allah rather than about the world: it informs us that He is the Everlasting, the Remaining, the Living, the Self-Sustaining, He whose creatures die while He does not die. He sets beside it 55:26 and 55:27: everyone upon the earth passes away, and the Face of your Lord remains, full of majesty and honour.",
            "bn": "কুল্লু শাইইন হালিকুন: সবকিছুই ধ্বংসশীল। অর্থটা পাকা করতে মুয়াসসার শব্দটির পাশে আরেকটি শব্দ বসান: হালিক ও ফান, ধ্বংস হবে এবং মিলিয়ে যাবে। মাআরিফুল কুরআন বলে, আল্লাহ ছাড়া সবকিছুই মরণশীল, সব ধ্বংস হবে, বিলীন হয়ে যাবে। ইবন কাসীর বাক্যটিকে প্রথমে দুনিয়ার খবর হিসেবে নয়, আল্লাহর পরিচয় হিসেবে পড়েন। তাঁর মতে এটি জানিয়ে দেয়, তিনি চিরস্থায়ী, চিরবিদ্যমান, চিরঞ্জীব, সবকিছুর ধারক। তাঁর সৃষ্টি মরে যায়, তিনি মরেন না। এর পাশে তিনি রাখেন ৫৫:২৬ ও ৫৫:২৭: ভূপৃষ্ঠে যারা আছে সবাই বিলীন হবে, আর টিকে থাকবে তোমার রবের চেহারা, যিনি মহিমাময় ও মহানুভব।"
          },
          {
            "en": "As-Sa'di draws an argument out of the same clause. His word for the perishing is mudmahill, fading away to nothing, and from it he reasons: if everything besides Him is perishing and fading, then the worship of what perishes is itself void, void because its goal is void and its end is ruined. On his reading the clause does not stand after the command by chance. It is the reason given for it: what will not last cannot be the one called upon. Read so, the verse argues from the end of things back to the present choice of whom to worship.",
            "bn": "সা'দী একই বাক্য থেকে একটি যুক্তি বের করে আনেন। ধ্বংসশীল বোঝাতে তিনি বলেন 'মুদমাহিল', যা ক্ষয়ে ক্ষয়ে শূন্যে মিলিয়ে যায়। তাঁর যুক্তি এরকম: তিনি ছাড়া সবকিছু যদি এভাবে ধ্বংস হয়ে মিলিয়ে যায়, তবে যা ধ্বংস হবে তার ইবাদতও বাতিল। বাতিল, কারণ তার লক্ষ্যটাই বাতিল, আর তার পরিণতি নষ্ট। তাঁর পাঠে বাক্যটি আদেশের পরে এমনি এমনি বসেনি। এটাই আদেশের কারণ: যা টিকবে না, তাকে ডাকা চলে না। এভাবে পড়লে আয়াতটি সবকিছুর শেষ পরিণতি থেকে যুক্তি টেনে ফিরে আসে আজকের সিদ্ধান্তে, কার ইবাদত করব।"
          }
        ]
      },
      {
        "h": {
          "en": "Except Him, or Except for Him",
          "bn": "তিনি, নাকি তাঁর জন্য করা আমল"
        },
        "p": [
          {
            "en": "Illa wajhah: except His Face. Here the commentators part ways, and at-Tabari says so plainly: there is disagreement over its meaning. Some said it means that everything perishes except Him. Others said it means except what is intended for His Face, and they cited a poet's line in support: I seek the forgiveness of Allah for a sin I cannot count, the Lord of the servants; to Him go the wajh and the deed. At-Tabari reports both readings, with the line for the second, and does not choose between them.",
            "bn": "ইল্লা ওয়াজহাহ: তাঁর চেহারা ছাড়া। এখানে এসে মুফাসসিরদের পথ আলাদা হয়ে যায়, আর তাবারী তা খোলাখুলিই বলেন: এর অর্থ নিয়ে মতভেদ আছে। কেউ বলেছেন, এর মানে তিনি ছাড়া সবকিছু ধ্বংস হবে। অন্যরা বলেছেন, এর মানে যা তাঁর চেহারার উদ্দেশে করা হয়েছে তা ছাড়া। নিজেদের ব্যাখ্যার পক্ষে তাঁরা এক কবির চরণ এনেছেন: আমি আল্লাহর কাছে ক্ষমা চাই এমন গুনাহর জন্য, যা গুনে শেষ করতে পারি না; তিনি বান্দাদের রব, অভিমুখ আর আমল তাঁরই দিকে। তাবারী দুটি ব্যাখ্যাই উল্লেখ করেন, দ্বিতীয়টির সঙ্গে চরণটিও দেন, কিন্তু কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "The names attached to each reading differ between the books. Al-Qurtubi gives Mujahid for except Him, and Abu al-'Aliyah and Sufyan for except what is intended for His Face, which he explains as what is aimed at by way of drawing near to Him. Ibn Kathir instead attributes the second reading to Mujahid and ath-Thawri, and adds that al-Bukhari reports it in his Sahih as though endorsing it. Al-Baghawi leads with except Him and names Abu al-'Aliyah for the second. So Mujahid stands under one reading in al-Qurtubi and under the other in Ibn Kathir.",
            "bn": "কোন ব্যাখ্যা কার, সে নামগুলোও এক বই থেকে আরেক বইয়ে বদলে যায়। কুরতুবী 'তিনি ছাড়া' অর্থটি দেন মুজাহিদের নামে। আর 'যা তাঁর চেহারার উদ্দেশে করা হয়েছে' অর্থটি দেন আবুল আলিয়া ও সুফইয়ানের নামে, এবং ব্যাখ্যা করেন: যা দিয়ে তাঁর নৈকট্য চাওয়া হয়। ইবন কাসীর আবার দ্বিতীয় অর্থটিকে মুজাহিদ ও সাওরীর নামে দেন। তিনি যোগ করেন, বুখারী তাঁর সহীহ গ্রন্থে এটি এমনভাবে এনেছেন যেন তিনি একে সমর্থন করছেন। বাগাভী প্রথমে বলেন 'তিনি ছাড়া', আর দ্বিতীয়টির জন্য নাম নেন আবুল আলিয়ার। তাহলে কুরতুবীর বইয়ে মুজাহিদ একটি ব্যাখ্যার পক্ষে, ইবন কাসীরের বইয়ে অন্যটির পক্ষে।"
          },
          {
            "en": "Three rarer glosses appear in the same files, each with its holder. Al-Qurtubi reports from as-Sadiq that it means His religion, and from Abu 'Ubaydah, through Muhammad ibn Yazid, that it means His standing, as one says that a man has a face among people. Al-Baghawi reports, under the words it was said and with no name, that it means His dominion. Ma'arif al-Qur'an takes the Face as the very Being of Allah, and reports that some commentators take it as the good deeds done exclusively for Him, which alone will not be destroyed.",
            "bn": "একই তাফসীরগুলোতে আরও তিনটি বিরল ব্যাখ্যা আছে, প্রত্যেকটির সঙ্গে বক্তার নাম। কুরতুবী সাদিক থেকে বর্ণনা করেন, এর অর্থ তাঁর দীন। আর মুহাম্মাদ ইবন ইয়াযীদের সূত্রে আবু উবাইদা থেকে বর্ণনা করেন, এর অর্থ তাঁর মর্যাদা, যেমন বলা হয়, মানুষের মাঝে অমুকের একটা 'চেহারা' আছে। বাগাভী কারও নাম না নিয়ে 'বলা হয়েছে' বলে উল্লেখ করেন, এর অর্থ তাঁর রাজত্ব। মাআরিফুল কুরআন চেহারা বলতে বোঝে আল্লাহর সত্তাকেই। সেইসঙ্গে জানায়, কোনো কোনো মুফাসসির এর অর্থ নিয়েছেন কেবল আল্লাহর জন্য করা নেক আমল, যা ধ্বংস হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beings and Deeds Together",
          "bn": "সত্তা ও আমল, দুটোই"
        },
        "p": [
          {
            "en": "Ibn Kathir does not treat the two main readings as rivals. On the first, the Face stands for the Self: he says that here, as in 55:27, the verse expresses the Dhat by the word wajh, so that except His Face means except Him. That reading, he says, entails that every being passes away, perishes and ceases except His own Being, for He is the First and the Last, before everything and after everything. The second reading, he says, does not contradict the first, because it is a statement about deeds rather than about beings.",
            "bn": "ইবন কাসীর প্রধান দুটি ব্যাখ্যাকে পরস্পরের প্রতিদ্বন্দ্বী মনে করেন না। প্রথম ব্যাখ্যায় চেহারা মানে তাঁর সত্তা। তিনি বলেন, ৫৫:২৭-এর মতো এখানেও 'ওয়াজহ' শব্দ দিয়ে 'যাত' বোঝানো হয়েছে, তাই 'তাঁর চেহারা ছাড়া' মানে 'তিনি ছাড়া'। তাঁর মতে এই ব্যাখ্যার দাবি হলো, তাঁর সত্তা ছাড়া প্রতিটি সত্তা বিলীন হবে, ধ্বংস হবে, মুছে যাবে। কারণ তিনিই প্রথম ও শেষ, সবকিছুর আগে এবং সবকিছুর পরে। দ্বিতীয় ব্যাখ্যা প্রথমটির বিরোধী নয়, তিনি বলেন। কেননা সেটি সত্তার কথা বলে না, বলে আমলের কথা।"
          },
          {
            "en": "On that second reading, he explains, every deed is batil, void, except the righteous deeds intended for the Face of Allah, Mighty and Majestic, and conforming to the Shari'ah. Al-Muyassar adds a sentence of its own after its gloss: in this verse is the affirmation of the attribute of the Face for Allah, as befits His perfection and the greatness of His majesty. These are the readings as the commentators give them, each in its holder's name. This article takes no position of its own among them and adds nothing to what the commentators say.",
            "bn": "দ্বিতীয় ব্যাখ্যায়, তিনি বুঝিয়ে বলেন, সব আমলই বাতিল, কেবল সেই নেক আমল ছাড়া যা মহান আল্লাহর চেহারার উদ্দেশে করা হয়েছে এবং যা শরীয়তের সঙ্গে মেলে। মুয়াসসার তার ব্যাখ্যার পরে নিজের পক্ষ থেকে একটি বাক্য যোগ করে: এই আয়াতে আল্লাহর জন্য 'চেহারা' গুণ সাব্যস্ত হয়েছে, তাঁর পূর্ণতা ও মহিমার যেমন উপযুক্ত। মুফাসসিরগণ যেভাবে দিয়েছেন, ব্যাখ্যাগুলো এখানে সেভাবেই এসেছে, প্রত্যেকটি তার বক্তার নামে। এগুলোর মধ্যে এই লেখা নিজের কোনো অবস্থান নেয় না, তাঁদের কথার বাইরে কিছু যোগও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Poet's Truest Word",
          "bn": "এক কবির সবচেয়ে সত্য কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one hadith to the clause, saying it is established in the Sahih through Abu Salamah from Abu Hurayrah. Al-Bukhari records it through Abu Salamah, from Abu Hurayrah (RA), who said that the Prophet ﷺ said: 'The truest word a poet has said is the word of Labid: Indeed, everything apart from Allah is batil. And Umayyah ibn Abi as-Salt almost became Muslim.' That is Sahih al-Bukhari 3841. Al-Bukhari placed it in his Sahih, and that placement is the only grading the article reports for it.",
            "bn": "এই বাক্যের সঙ্গে ইবন কাসীর একটি হাদীস জুড়ে দেন এবং বলেন, আবু সালামার সূত্রে আবু হুরাইরা থেকে এটি সহীহ গ্রন্থে প্রমাণিত। বুখারী আবু সালামার সূত্রে আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: 'কবিরা যত কথা বলেছে, তার মধ্যে সবচেয়ে সত্য কথা লাবীদের কথা: শোনো, আল্লাহ ছাড়া সবকিছুই বাতিল। আর উমাইয়া ইবন আবিস সালত প্রায় মুসলিম হয়ে গিয়েছিল।' এটি সহীহ বুখারীর ৩৮৪১ নম্বর হাদীস। বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন, আর এই লেখা হাদীসটির মান হিসেবে কেবল সেটুকুই উল্লেখ করে।"
          },
          {
            "en": "The key word is batil. The English translation of al-Bukhari renders it perishable. Ibn Kathir uses the same word when he says that deeds are batil except those intended for the Face of Allah, and as-Sa'di uses it when he says that the worship of what perishes is batil. Ibn Kathir sets the hadith beside the clause and does not explain the link; the shared claim is plain, that everything apart from Allah does not hold. One Prophetic word, one commentator's reconciliation and another's argument all turn on that single term.",
            "bn": "মূল শব্দটি 'বাতিল'। বুখারীর ইংরেজি অনুবাদে এর অর্থ করা হয়েছে নশ্বর। ইবন কাসীরও একই শব্দ ব্যবহার করেন, যখন বলেন আল্লাহর চেহারার উদ্দেশে করা আমল ছাড়া বাকি সব আমল বাতিল। সা'দীও এই শব্দই আনেন, যখন বলেন যা ধ্বংস হবে তার ইবাদত বাতিল। ইবন কাসীর হাদীসটি বাক্যের পাশে রেখে দেন, যোগসূত্রটা আর ব্যাখ্যা করেন না। তবে মিলটা স্পষ্ট: আল্লাহ ছাড়া কোনো কিছুই টিকে থাকে না। নবীজির একটি বাণী, এক মুফাসসিরের সমন্বয় আর আরেকজনের যুক্তি, তিনটিই ঘুরছে এই এক শব্দকে ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn 'Umar at the Ruin",
          "bn": "ভাঙা বাড়ির দুয়ারে ইবন উমর"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment on the clause with a report about a Companion, not a saying of the Prophet ﷺ. He cites it from Ibn Abi ad-Dunya's book at-Tafakkur wa-l-I'tibar, with its chain to one Abu al-Walid, who said: whenever Ibn 'Umar (RA) wanted to tend his heart, he would go to a ruin, stand at its door and call out in a grieving voice, where are your people? Then he would turn back to himself and say: kullu shay'in halikun illa wajhah.",
            "bn": "এই বাক্যের আলোচনা ইবন কাসীর শেষ করেন একজন সাহাবীর ঘটনা দিয়ে, নবী ﷺ-এর কোনো বাণী দিয়ে নয়। তিনি এটি নেন ইবন আবিদ দুনইয়ার 'আত-তাফাক্কুর ওয়াল-ই'তিবার' গ্রন্থ থেকে, আবুল ওয়ালীদ নামে এক বর্ণনাকারী পর্যন্ত সনদসহ। আবুল ওয়ালীদ বলেন, ইবন উমর (রাঃ) যখন নিজের অন্তরের খোঁজখবর নিতে চাইতেন, তখন কোনো ভাঙা বাড়িতে যেতেন। তার দরজায় দাঁড়িয়ে বিষণ্ণ গলায় ডাক দিতেন: তোমার বাসিন্দারা কোথায়? তারপর নিজের দিকে ফিরে বলতেন: কুল্লু শাইইন হালিকুন ইল্লা ওয়াজহাহ।"
          },
          {
            "en": "Ibn Kathir gives the chain and no grading, and the article reports it as he gives it: a Companion's practice, transmitted through one later book, not a hadith of the Prophet ﷺ. What it shows is a use of the verse. Ibn 'Umar did not recite it to others at the ruin; he turned it on himself. The ruin's question was put to a doorway with no one behind it, and the verse supplied the answer. Ibn Kathir's word for the purpose is tending the heart, a regular visit to keep it in order.",
            "bn": "ইবন কাসীর সনদটি দেন, কিন্তু কোনো মান উল্লেখ করেন না। এই লেখাও তাই একে সেভাবেই রাখে: একজন সাহাবীর আমল, পরবর্তী এক গ্রন্থের মাধ্যমে বর্ণিত, নবী ﷺ-এর হাদীস নয়। ঘটনাটি দেখায় আয়াতটি কীভাবে কাজে লাগানো যায়। ভাঙা বাড়ির সামনে ইবন উমর (রাঃ) আয়াতটি অন্যদের শোনাননি, শুনিয়েছেন নিজেকে। প্রশ্নটা ছিল এমন এক দরজার কাছে, যার ভেতরে কেউ নেই, আর উত্তরটা দিয়েছে আয়াত। উদ্দেশ্য বোঝাতে ইবন কাসীর যে শব্দ ব্যবহার করেছেন তার মানে অন্তরের দেখভাল, নিয়মিত খোঁজ নিয়ে তাকে ঠিক রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Decision and the Return",
          "bn": "ফয়সালা আর ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "Lahu-l-hukm: His is the judgement. At-Tabari explains it as judgement among His creation, His alone; no one besides Him has any judgement over them along with Him. Ibn Kathir glosses it as dominion and disposal, and adds that none can reverse His decision. Al-Baghawi gives the shortest gloss, the final deciding of the case. Al-Qurtubi and as-Sa'di both widen its reach to this world and the Hereafter. The same two closing clauses, lahu-l-hukmu wa ilayhi turja'un, also end 28:70 in this surah.",
            "bn": "লাহুল হুকম: ফয়সালা তাঁরই। তাবারীর ব্যাখ্যায়, সৃষ্টির মাঝে ফয়সালা কেবল তাঁর। তাদের ব্যাপারে তাঁর সঙ্গে আর কারও কোনো ফয়সালার অধিকার নেই। ইবন কাসীর এর অর্থ করেন রাজত্ব আর কর্তৃত্ব, এবং যোগ করেন, তাঁর সিদ্ধান্ত কেউ উল্টাতে পারে না। বাগাভীর ব্যাখ্যা সবচেয়ে সংক্ষিপ্ত: মামলার চূড়ান্ত নিষ্পত্তি। কুরতুবী ও সা'দী দুজনেই এর পরিধি বাড়িয়ে দেন দুনিয়া ও আখিরাত পর্যন্ত। শেষের এই দুটি বাক্য, লাহুল হুকমু ওয়া ইলাইহি তুরজাউন, এই সূরার ২৮:৭০ আয়াতেরও সমাপ্তি।"
          },
          {
            "en": "Wa ilayhi turja'un: and to Him you will be returned. Al-Muyassar says: after your death, for the reckoning and the recompense. At-Tabari says He will judge between you with justice, giving your believers their reward and your disbelievers what He promised them. Ibn Kathir says that on the day of your return He will repay you for your deeds, good with good and evil with evil. As-Sa'di spells out a restriction: to Him, and to no one else, you return.",
            "bn": "ওয়া ইলাইহি তুরজাউন: আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। মুয়াসসার বলে: মৃত্যুর পর, হিসাব আর প্রতিদানের জন্য। তাবারী বলেন, তিনি তোমাদের মাঝে ন্যায়ের সঙ্গে ফয়সালা করবেন, তোমাদের মুমিনদের দেবেন তাদের প্রতিদান, আর কাফিরদের দেবেন যা তিনি তাদের প্রতিশ্রুতি দিয়েছেন। ইবন কাসীর বলেন, ফেরার দিন তিনি তোমাদের আমলের বদলা দেবেন: ভালোর বদলে ভালো, মন্দের বদলে মন্দ। সা'দী সীমাটা স্পষ্ট করে দেন: তাঁরই কাছে, আর কারও কাছে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Draws the Conclusion",
          "bn": "সা'দীর উপসংহার"
        },
        "p": [
          {
            "en": "As-Sa'di ends his commentary on the surah by gathering the verse into one conclusion. Since everything besides Allah is void and perishing, and Allah is the One who remains, besides whom there is no god, whose is the judgement in this world and the next, and to whom all creatures return to be repaid for their deeds, it is binding on anyone with intelligence to worship Allah alone, with no partner, and to work for what brings him near to Him.",
            "bn": "সূরার তাফসীর শেষ করতে গিয়ে সা'দী গোটা আয়াতটিকে একটি উপসংহারে গেঁথে দেন। আল্লাহ ছাড়া সবকিছুই বাতিল ও ধ্বংসশীল। আল্লাহই চিরস্থায়ী, তিনি ছাড়া কোনো ইলাহ নেই, দুনিয়া ও আখিরাতে ফয়সালা তাঁরই, আর আমলের বদলা পেতে সব সৃষ্টি তাঁর কাছেই ফিরে যাবে। তাই যার বুদ্ধি আছে, তার জন্য অপরিহার্য হলো শরীকহীনভাবে কেবল আল্লাহর ইবাদত করা, আর এমন আমল করা যা তাকে তাঁর কাছাকাছি নিয়ে যায়।"
          },
          {
            "en": "He continues: to beware of His displeasure and punishment, and of coming before his Lord unrepentant, still holding on to his errors and sins. At-Tabari's mention of the disbelievers, like the verses that precede it, describes what the text describes and licenses nothing against any living person or community. Ibn Kathir ends where the surah ends, with the words: Allah knows best; the end of the tafsir of Surah al-Qasas.",
            "bn": "তিনি আরও বলেন: তাঁর অসন্তুষ্টি আর শাস্তি থেকে সাবধান থাকা, আর তওবা না করে, ভুল ও গুনাহ আঁকড়ে ধরে রবের সামনে হাজির হওয়া থেকে বেঁচে থাকা। তাবারীর বক্তব্যে কাফিরদের যে উল্লেখ, আর এর আগের আয়াতগুলোতে যা এসেছে, তা কেবল পাঠ যা বর্ণনা করে তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। ইবন কাসীর থামেন যেখানে সূরা থামে, এই কথায়: আল্লাহই ভালো জানেন; সূরা আল-কাসাসের তাফসীর এখানে শেষ।"
          }
        ]
      }
    ]
  }
});
