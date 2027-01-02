/**
 * Tadabbur long-form articles — surah 76.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "76:1": {
    "sections": [
      {
        "h": {
          "en": "A Question That Affirms",
          "bn": "যে প্রশ্ন আসলে ঘোষণা"
        },
        "p": [
          {
            "en": "Hal ata 'ala-l-insani hinun mina-d-dahri lam yakun shay'an madhkura: has there come upon man a stretch of time when he was not a thing mentioned? The sentence opens with hal, the ordinary particle of a question, yet at-Tabari reads it here as qad: there certainly came. In this place, he says, hal states and does not deny, as when a man asks another, to make him acknowledge it, did I honour you, when he had honoured him. Elsewhere, he adds, the same particle can deny: does anyone do such a thing, meaning no one does.",
            "bn": "হাল আতা আলাল ইনসানি হীনুম মিনাদ দাহরি লাম ইয়াকুন শাইআম মাযকূরা: মানুষের উপর কি মহাকালের এমন এক সময় আসেনি, যখন সে উল্লেখ করার মতো কিছুই ছিল না? বাক্যের শুরু 'হাল' দিয়ে, যা আরবিতে প্রশ্নের সাধারণ অব্যয়। তবু তাবারী এখানে একে পড়েন 'কাদ' অর্থে: নিশ্চয়ই এসেছে। তিনি বলেন, এই জায়গায় হাল খবর দেয়, অস্বীকার করে না। যেমন কেউ অন্যকে দিয়ে স্বীকার করাতে জিজ্ঞেস করে, আমি কি তোমাকে সম্মান করেছি? অথচ সম্মান সে করেছেই। অন্য জায়গায় একই অব্যয় অস্বীকারও বোঝাতে পারে, তিনি যোগ করেন। যেমন, কেউ কি এমন কাজ করে? মানে, কেউ করে না।"
          },
          {
            "en": "Al-Qurtubi gives the same reading a longer pedigree. Hal in the sense of qad, he says, was the view of al-Kisa'i, al-Farra' and Abu 'Ubaydah, and it is reported from Sibawayh too. Al-Farra' draws the line: hal can deny or it can state, and this is the stating kind, as when you ask did I give you, making the other admit you gave. Al-Qurtubi also records, under 'it was said', that it keeps the force of a question. Ma'arif al-Qur'an explains the effect: a question about a self-evident truth draws the same answer from anyone, at any time.",
            "bn": "কুরতুবী এই পাঠের পেছনে আরও কয়েকটি নাম দেখান। তাঁর বর্ণনায়, হালকে কাদ অর্থে নেওয়া কিসাঈ, ফাররা ও আবু উবাইদার মত, আর সিবাওয়াইহ থেকেও এমন বর্ণনা আছে। ফাররা দুটি ব্যবহারের মধ্যে সীমা টানেন। হাল কখনো অস্বীকার বোঝায়, কখনো খবর দেয়, আর এখানে খবরের ব্যবহার। যেমন আপনি জিজ্ঞেস করলেন, আমি কি তোমাকে দিয়েছি? এতে অপরজনকে স্বীকার করাচ্ছেন যে আপনি দিয়েছেন। কুরতুবী 'বলা হয়েছে' বলে আরেকটি মতও আনেন: এটি প্রশ্নের অর্থেই আছে। মাআরিফুল কুরআন এর ফলটা বুঝিয়ে দেয়: স্বতঃসিদ্ধ সত্য নিয়ে প্রশ্ন করলে যে কেউ, যে কোনো সময়, একই উত্তর দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam, or Every One of Us",
          "bn": "আদম, নাকি আমরা সবাই"
        },
        "p": [
          {
            "en": "Who is al-insan here? At-Tabari answers: Adam (AS). He brings the reading from Qatada, who said a time came upon Adam, and from Sufyan, who said simply, Adam. Qatada also gave the reason the line fits him: man was created recently, and we know of no creature Allah made after him; in another chain, Adam was the last of creation to be made. Al-Qurtubi names Qatada, ath-Thawri, 'Ikrimah and as-Suddi for the same view, and al-Baghawi glosses al-insan as Adam (AS) without naming anyone.",
            "bn": "এখানে আল-ইনসান কে? তাবারীর উত্তর: আদম (আঃ)। এই পাঠ তিনি আনেন কাতাদা থেকে, যিনি বলেছেন আদমের উপর এক সময় এসেছিল, আর সুফিয়ান থেকে, যিনি শুধু বলেছেন, আদম। আয়াতটি কেন তাঁর বেলায় খাটে, কাতাদা তার কারণও বলেছেন। মানুষকে সৃষ্টি করা হয়েছে সবার শেষে, তার পরে আল্লাহর বানানো আর কোনো সৃষ্টির কথা আমাদের জানা নেই। আরেক সনদে তাঁর কথা: সৃষ্টির মধ্যে আদমই ছিলেন সর্বশেষ। কুরতুবী একই মতের জন্য কাতাদা, সাওরী, ইকরিমা ও সুদ্দীর নাম নেন। বাগাভী কারও নাম না নিয়েই আল-ইনসানের ব্যাখ্যা দেন আদম (আঃ)।"
          },
          {
            "en": "Muqatil, in al-Qurtubi's report, reads the sentence with its order turned: has there come a stretch of time when man was not a thing mentioned, since Allah made him after all the animals and made no animal after him. Al-Qurtubi then records, under 'it has been said', a second identification: al-insan here is the human kind, Adam's descendants, and the stretch is the nine months a child spends in its mother's womb, unmentioned while it is a clot and a lump of flesh, a thing of no weight in that state.",
            "bn": "কুরতুবীর বর্ণনায় মুকাতিল বাক্যটিকে পড়েন শব্দের ক্রম উল্টে: এমন কোনো সময় কি আসেনি যখন মানুষ উল্লেখযোগ্য কিছুই ছিল না? কারণ আল্লাহ তাকে বানিয়েছেন সব প্রাণীর পরে, তার পরে আর কোনো প্রাণী বানাননি। এরপর কুরতুবী 'বলা হয়েছে' বলে আরেকটি পরিচয় আনেন। এখানে আল-ইনসান মানে মানবজাতি, আদমের বংশধরেরা। আর সময়টা হলো মায়ের পেটে কাটানো ৯ মাস। তখন সে জমাট রক্ত, তারপর মাংসপিণ্ড, তার কোনো উল্লেখ নেই। সেই অবস্থায় তার কোনো গুরুত্বই নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this second reading the view of most commentators: the period runs from conception to birth, through every stage from drop to body to life, while no one knows the child's sex, name, shape or size. So there are two genuine readings, each with its holders: Adam before the spirit, and every human being before birth. This article keeps both and chooses neither. The verse's force does not hang on the choice, since either way whoever is listening now once went unmentioned.",
            "bn": "মাআরিফুল কুরআন এই দ্বিতীয় পাঠকে বলে অধিকাংশ তাফসীরকারের মত। সময়টা গর্ভধারণ থেকে জন্ম পর্যন্ত। ফোঁটা থেকে দেহ, দেহ থেকে প্রাণ, সব ধাপ এর মধ্যে। তখনো কেউ জানে না শিশুটি ছেলে না মেয়ে, তার নাম কী, চেহারা বা আকার কেমন। তাহলে পাঠ দুটি, দুটিই খাঁটি, দুটিরই ধারক আছেন: রূহ ফুঁকে দেওয়ার আগের আদম, আর জন্মের আগের প্রতিটি মানুষ। এই লেখা দুটিকেই রাখে, কোনোটিকে বেছে নেয় না। আয়াতের জোর এই বাছাইয়ের উপর নির্ভর করে না। যে পাঠই নিন, আজ যিনি শুনছেন, তিনিও একসময় ছিলেন অনুল্লিখিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Years, or No Count",
          "bn": "চল্লিশ বছর, নাকি অগণিত কাল"
        },
        "p": [
          {
            "en": "Hinun mina-d-dahr: a stretch out of time. At-Tabari reports that the people of interpretation disagreed over how long this hin was. Some said forty years: Adam's clay lay shaped, with no spirit breathed into it, for forty years, and that is the length meant. A shaped body was already a thing, they argued, but not yet a thing mentioned. Others said the hin here has no limit. On ad-dahr itself at-Tabari is brief: in this place it has no boundary that can be fixed.",
            "bn": "হীনুম মিনাদ দাহর: মহাকালের এক টুকরো সময়। তাবারী জানান, এই হীন কত দীর্ঘ, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। কেউ বলেছেন চল্লিশ বছর। আদমের মাটির দেহ গড়া অবস্থায় পড়ে ছিল চল্লিশ বছর, তাতে রূহ ফুঁকে দেওয়া হয়নি, আর এটাই সেই সময়। তাঁদের যুক্তি, গড়া দেহ তখনই একটা কিছু, কিন্তু উল্লেখ করার মতো কিছু নয়। অন্যরা বলেছেন, এখানে হীনের কোনো সীমা নেই। আর দাহর সম্পর্কে তাবারীর কথা সংক্ষিপ্ত: এখানে এর এমন কোনো সীমা নেই যা নির্দিষ্ট করা যায়।"
          },
          {
            "en": "The forty years come with more detail in other commentaries, and every figure is a report, not a measurement. Al-Baghawi has Adam lying as clay between Makkah and at-Ta'if for forty years before the spirit, and adds, from Ibn 'Abbas, that He then created him after 120 years. Al-Qurtubi gives stages: from Ibn 'Abbas, through ad-Dahhak, forty years as clay, forty as altered mud, forty as dry ringing clay; and from Ibn Mas'ud, forty more as dust, a hundred and sixty in all.",
            "bn": "অন্য তাফসীরে চল্লিশ বছরের কথা আসে আরও খুঁটিনাটিসহ, তবে প্রতিটি সংখ্যাই বর্ণনা, মাপজোখ নয়। বাগাভীর বর্ণনায় রূহ আসার আগে আদম চল্লিশ বছর মাটির দেহ হয়ে পড়ে ছিলেন মক্কা ও তায়েফের মাঝখানে। তিনি ইবন আব্বাস থেকে যোগ করেন, এরপর ১২০ বছর পরে আল্লাহ তাঁকে সৃষ্টি করেন। কুরতুবী ধাপগুলো সাজিয়ে দেন। দাহহাকের সূত্রে ইবন আব্বাস থেকে: চল্লিশ বছর মাটি, চল্লিশ বছর গন্ধযুক্ত কাদা, চল্লিশ বছর শুকনো ঠনঠনে মাটি। আর ইবন মাসঊদ যোগ করেন ধুলো হিসেবে আরও চল্লিশ বছর, সব মিলিয়ে একশো ষাট।"
          },
          {
            "en": "Al-Qurtubi also keeps a report, through al-Mawardi and again from Ibn 'Abbas, that the measure of this hin is not known at all. Ma'arif al-Qur'an reads the nunation of hinun as marking a long and indefinite period, and allows a wider sense: the food from which a person's origin is formed existed long before him, so the stretch may run to thousands of years. The Muyassar keeps to the plain line: a long span of time passed over man before the spirit was breathed into him.",
            "bn": "কুরতুবী আরেকটি বর্ণনাও রাখেন, মাওয়ারদীর সূত্রে, সেটিও ইবন আব্বাস থেকে: এই হীনের পরিমাণ কারও জানা নেই। মাআরিফুল কুরআন বলে, হীনুন শব্দের তানবীন বোঝায় দীর্ঘ ও অনির্দিষ্ট সময়। সে আরও বিস্তৃত অর্থের সুযোগ রাখে। মানুষের সূচনা যে খাবার থেকে, সে খাবার তার বহু আগে থেকেই ছিল। তাই সময়টা হাজার হাজার বছরও হতে পারে। মুয়াসসার সাদামাটা কথায় থামে: মানুষের উপর দিয়ে দীর্ঘ সময় পার হয়েছে, তারপর তাতে রূহ ফুঁকে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Unknown, Unnamed, Unremarked",
          "bn": "নাম নেই, খবর নেই"
        },
        "p": [
          {
            "en": "Lam yakun shay'an madhkura: he was not a thing mentioned. Al-Baghawi explains it as not spoken of, not known, his name not known nor what was intended by him; he was a thing, but not mentioned, from his creation out of clay until the spirit was breathed in. Al-Qurtubi gives the same gloss from al-Farra', Qutrub and Tha'lab: a shaped body of dust and clay, not spoken of and not known, until the spirit came into it and he became mentioned.",
            "bn": "লাম ইয়াকুন শাইআম মাযকূরা: সে উল্লেখযোগ্য কিছু ছিল না। বাগাভী এর ব্যাখ্যা দেন এভাবে: তার কথা কেউ বলত না, কেউ তাকে চিনত না, জানত না তার নাম কী, তাকে দিয়ে কী উদ্দেশ্য। মাটি থেকে গড়ার সময় থেকে রূহ ফুঁকে দেওয়া পর্যন্ত সে একটা কিছু ছিল, তবে তার উল্লেখ ছিল না। কুরতুবী একই ব্যাখ্যা আনেন ফাররা, কুতরুব ও সা'লাব থেকে। ধুলো আর মাটির গড়া একটা দেহ, যার কথা কেউ বলে না, যাকে কেউ চেনে না। তারপর তাতে রূহ এল, আর সে হয়ে উঠল উল্লেখযোগ্য।"
          },
          {
            "en": "At-Tabari, reporting those who held the forty-year view, takes madhkur as standing: he was not a thing with any renown, rank or honour; he was only sticky clay and altered mud. Ibn Kathir gives the reason in a phrase: he was not a thing worth mention because of his lowliness and weakness. And from Ibn 'Abbas, through ad-Dahhak, al-Qurtubi records the widest sweep of all: he was mentioned neither in heaven nor on earth.",
            "bn": "তাবারী চল্লিশ বছরের মতের ধারকদের কথা তুলে ধরে মাযকূর বলতে বোঝান মর্যাদা। তার কোনো খ্যাতি ছিল না, পদমর্যাদা ছিল না, সম্মান ছিল না। সে ছিল শুধু আঠালো মাটি আর গন্ধযুক্ত কাদা। ইবন কাসীর কারণটা বলেন অল্প কথায়: নিজের তুচ্ছতা আর দুর্বলতার কারণে সে উল্লেখ করার মতো কিছু ছিল না। আর দাহহাকের সূত্রে ইবন আব্বাস থেকে কুরতুবী সবচেয়ে বিস্তৃত কথাটা আনেন: আকাশেও তার উল্লেখ ছিল না, জমিনেও না।"
          },
          {
            "en": "Al-Qurtubi then refines what mention means. Yahya ibn Sallam said man was not mentioned among creation, though with Allah he was mentioned, and al-Qushayri said the same. Another view holds that this dhikr is not report, since the Lord's telling of what exists is from eternity, but standing and worth, as one calls a man madhkur, a man of note; al-Qurtubi cites 43:44, it is a dhikr for you and your people. Then, when Allah told the angels He had made Adam a vicegerent and laid the trust on him, his excellence showed, and he became mentioned.",
            "bn": "এরপর কুরতুবী উল্লেখ কথাটার অর্থ আরও সূক্ষ্ম করেন। ইয়াহইয়া ইবন সাল্লাম বলেছেন, সৃষ্টির মধ্যে মানুষের উল্লেখ ছিল না, যদিও আল্লাহর কাছে তার উল্লেখ ছিল। কুশাইরীও একই কথা বলেছেন। আরেক মতে, এখানে যিকর মানে খবর দেওয়া নয়, কারণ সৃষ্টজগৎ সম্পর্কে রবের বলা অনাদি। বরং যিকর মানে মর্যাদা ও মূল্য, যেমন কাউকে বলা হয় মাযকূর, অর্থাৎ নামডাকওয়ালা লোক। কুরতুবী প্রমাণ দেন ৪৩:৪৪ থেকে: এটি আপনার ও আপনার কওমের জন্য যিকর। তারপর আল্লাহ যখন ফেরেশতাদের জানালেন যে আদমকে খলিফা বানিয়েছেন এবং তাঁর উপর আমানত তুলে দিয়েছেন, তখন তাঁর মর্যাদা প্রকাশ পেল, তিনি হলেন উল্লেখযোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Something, or Nothing at All",
          "bn": "কিছু একটা, নাকি কিছুই না"
        },
        "p": [
          {
            "en": "Beneath the glosses lies a real question: was man something during that stretch, or nothing at all? At-Tabari raises a point of language. Allah said a time came upon man, and it is not natural speech to say a time came upon a person before he existed; to mean that, one would say a time came before he was created, not upon him. Ma'arif al-Qur'an makes the same argument: time could not come upon man in a state of pure non-existence, so he existed in some form, though not worth mentioning.",
            "bn": "ব্যাখ্যাগুলোর নিচে একটা আসল প্রশ্ন লুকিয়ে আছে। সেই সময়ে মানুষ কি একটা কিছু ছিল, নাকি একেবারেই কিছু ছিল না? তাবারী ভাষার একটা দিক তোলেন। আল্লাহ বলেছেন মানুষের উপর এক সময় এসেছিল। অথচ কেউ অস্তিত্বে আসার আগে তার উপর সময় এসেছিল, এমন কথা স্বাভাবিক আরবিতে বলা হয় না। সে অর্থ বোঝাতে হলে বলা হতো, তাকে সৃষ্টির আগে এক সময় এসেছিল, তার উপর নয়। মাআরিফুল কুরআনও একই যুক্তি দেয়। সম্পূর্ণ অনস্তিত্বে থাকা মানুষের উপর সময় আসতে পারে না। কাজেই সে কোনো না কোনো রূপে ছিল, শুধু উল্লেখের মতো ছিল না।"
          },
          {
            "en": "Al-Qurtubi records the short form of this view from al-Farra', through Muhammad ibn al-Jahm: he was a thing, and he was not mentioned. He also records the opposite view, that the negation falls on thing itself: ages passed while Adam was not yet a thing, nor created, nor mentioned to any creature, since he was the last kind Allah made; this, he says, is the sense of Qatada and Muqatil. As-Sa'di reads the verse in that direction too: a long age passed over man before his existence, while he was non-existent, not even mentioned.",
            "bn": "কুরতুবী মুহাম্মাদ ইবনুল জাহমের সূত্রে ফাররা থেকে এই মতের সংক্ষিপ্ত রূপটি আনেন: সে একটা কিছু ছিল, তবে তার উল্লেখ ছিল না। বিপরীত মতটিও তিনি রাখেন। সে মতে না-বোধকতা গিয়ে পড়ে 'কিছু' শব্দের উপরেই। যুগের পর যুগ কেটেছে, আর আদম তখনো কিছুই ছিলেন না, সৃষ্টও না, কোনো সৃষ্টির কাছে উল্লিখিতও না, কারণ আল্লাহ সব শেষে তাঁকে বানিয়েছেন। কুরতুবী বলেন, কাতাদা ও মুকাতিলের কথার অর্থ এটাই। সা'দীও আয়াতটিকে এই দিকেই পড়েন। মানুষের অস্তিত্বের আগে তার উপর দিয়ে দীর্ঘ কাল গেছে, যখন সে ছিল অনস্তিত্বে, উল্লেখের প্রশ্নই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Would That It Had Ended There",
          "bn": "যদি সেখানেই শেষ হতো"
        },
        "p": [
          {
            "en": "Two Companions are reported to have stopped at this verse. Al-Baghawi writes, under 'it is reported', that 'Umar (RA) heard a man recite lam yakun shay'an madhkura and said, would that it had been completed; al-Baghawi explains that he meant, would that man had remained as he was. Al-Qurtubi carries the same remark from 'Umar, and before it a remark from Abu Bakr (RA), who on reciting the verse said, would that it had been completed, so that we were not put to the test.",
            "bn": "বর্ণনা আছে, দুজন সাহাবি এই আয়াতে এসে থেমে গিয়েছিলেন। বাগাভী 'বর্ণিত আছে' বলে লেখেন, উমর (রাঃ) এক ব্যক্তিকে লাম ইয়াকুন শাইআম মাযকূরা পড়তে শুনে বললেন, হায়, এটা যদি পূর্ণ হয়ে যেত! বাগাভী বুঝিয়ে দেন, তাঁর মানে ছিল, মানুষ যদি যেমন ছিল তেমনই থেকে যেত। কুরতুবীও উমরের এই কথাটি আনেন। তার আগে আনেন আবু বকর (রাঃ)-এর কথা। আয়াতটি পড়ে তিনি বলেছিলেন, এটা যদি পূর্ণ হয়ে যেত, তাহলে আমাদের পরীক্ষায় পড়তে হতো না।"
          },
          {
            "en": "Al-Qurtubi explains Abu Bakr's wish: would that the period over Adam, when he was not a thing mentioned, had run its course that way, so that he fathered no children and his children were not tested. Neither commentator gives a chain for these words, so they stand here as reports and no more. What they show is how the verse was heard: not as a boast that man has risen, but as a reminder that coming into mention also meant coming under trial, which is exactly where 76:2 goes next.",
            "bn": "আবু বকরের ইচ্ছাটা কুরতুবী খুলে বলেন। আদমের উপর দিয়ে যে সময় গেছে, যখন তিনি উল্লেখযোগ্য কিছু ছিলেন না, সেটা যদি ওভাবেই শেষ হতো! তাহলে তাঁর সন্তান হতো না, আর সন্তানদেরও পরীক্ষা দিতে হতো না। দুই তাফসীরকারের কেউই এ কথাগুলোর সনদ দেননি। তাই এখানে এগুলো শুধু বর্ণনা হিসেবেই থাকছে। তবে এগুলো দেখায়, আয়াতটি তখন কীভাবে শোনা হতো। মানুষ বড় হয়ে উঠেছে, এমন গর্বের কথা হিসেবে নয়। বরং উল্লেখের জগতে আসা মানেই পরীক্ষার মুখে আসা, এই স্মরণ হিসেবে। ঠিক সেদিকেই যায় পরের আয়াত, ৭৬:২।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at Friday Dawn",
          "bn": "জুমার দিনের ফজরে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with a hadith he cites from Sahih Muslim, and Muslim records it (879) from Ibn 'Abbas: the Prophet ﷺ used to recite in the dawn prayer on Friday Alif Lam Mim Tanzil, as-Sajdah, and Hal ata 'ala-l-insani hinun mina-d-dahr; and the Prophet ﷺ used to recite in the Friday prayer Surat al-Jumu'ah and al-Munafiqun. Muslim placed it in his Sahih, his collection of sound reports. It concerns the surah as a whole and its place in worship; it does not explain this verse.",
            "bn": "ইবন কাসীর সূরাটি শুরু করেন সহীহ মুসলিমের একটি হাদীস দিয়ে। মুসলিম (৮৭৯) ইবন আব্বাস থেকে বর্ণনা করেন: নবী ﷺ জুমার দিন ফজরের নামাজে পড়তেন আলিফ লাম মীম তানযীল, অর্থাৎ সূরা সাজদা, আর হাল আতা আলাল ইনসানি হীনুম মিনাদ দাহর। আর নবী ﷺ জুমার নামাজে পড়তেন সূরা জুমুআ ও সূরা মুনাফিকূন। মুসলিম হাদীসটি রেখেছেন তাঁর সহীহ গ্রন্থে, যা বিশুদ্ধ বর্ণনার সংকলন। হাদীসটি গোটা সূরা আর ইবাদতে তার জায়গা নিয়ে, এই আয়াতের ব্যাখ্যা নিয়ে নয়।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi also carry a report, through Ibn Zayd, of a black man who died of longing when the surah's description of Paradise was recited; Ibn Kathir himself labels it mursal gharib, its chain stopping short of a Companion and its line single, so this article does not lean on it. No sound hadith attached to the meaning of 76:1 appears in the commentaries read for it. On placement the sources differ: Ibn Kathir calls the surah Makkan, al-Baghawi reports Makkan from 'Ata' and Madinan from Mujahid and Qatada, and al-Qurtubi reports Makkan from Ibn 'Abbas and Madinan from the majority.",
            "bn": "ইবন কাসীর ও কুরতুবী ইবন যায়দের সূত্রে আরেকটি বর্ণনাও আনেন। এক কৃষ্ণাঙ্গ ব্যক্তির সামনে সূরাটির জান্নাতের বর্ণনা পড়া হলে জান্নাতের আকুলতায় তিনি মারা যান। ইবন কাসীর নিজেই একে বলেছেন মুরসাল গরীব, অর্থাৎ সনদ সাহাবি পর্যন্ত পৌঁছায়নি, আর সূত্রও একক। তাই এই লেখা এর উপর ভর দেয় না। ৭৬:১-এর অর্থের সঙ্গে যুক্ত কোনো সহীহ হাদীস এই আয়াতের জন্য পড়া তাফসীরগুলোতে নেই। সূরাটি কোথায় নাযিল, তা নিয়ে সূত্রগুলো একমত নয়। ইবন কাসীর বলেন মক্কী। বাগাভী আতা থেকে মক্কী আর মুজাহিদ ও কাতাদা থেকে মাদানী বর্ণনা করেন। কুরতুবী ইবন আব্বাস থেকে মক্কী আর অধিকাংশের মতে মাদানী বর্ণনা করেন।"
          },
          {
            "en": "Al-Qurtubi also mentions al-Qushayri's statement that the surah came down concerning 'Ali ibn Abi Talib (RA), and answers it in a sentence: the purpose of the surah is general, and the same holds for everything said to have come down for some particular cause. No occasion of revelation is used here for 76:1. The verse is read as the sources read it, as a statement about man's beginning that reaches every hearer.",
            "bn": "কুরতুবী কুশাইরীর একটি কথাও উল্লেখ করেন, সূরাটি নাকি আলী ইবন আবী তালিব (রাঃ)-কে নিয়ে নাযিল হয়েছে। এর জবাব তিনি দেন এক বাক্যে: সূরার উদ্দেশ্য সবার জন্য, আর কোনো বিশেষ উপলক্ষে নাযিল হয়েছে বলে যা কিছু বলা হয়, সবার বেলায় কথা একই। তাই ৭৬:১-এর জন্য এখানে কোনো শানে নুযূল ব্যবহার করা হয়নি। সূত্রগুলো আয়াতটিকে যেভাবে পড়ে, এখানেও সেভাবেই পড়া হলো: মানুষের সূচনা নিয়ে এমন এক খবর, যা প্রত্যেক শ্রোতার কাছে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy-One Years Ago",
          "bn": "একাত্তর বছর আগে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the next verse as the explanation of the present verse: then Allah explains it, We created man from a mingled drop, amshaj meaning mixed, in order to test him, and gave him hearing and sight to use in obedience or disobedience; he sets the test beside 67:2. Then 76:3, We guided him to the way, which he glosses as We explained it and made it clear, and he is either grateful or ungrateful. As-Sa'di says at the outset that the surah sets out man's first state, his beginning, his middle and his end.",
            "bn": "ইবন কাসীর পরের আয়াতকে পড়েন এই আয়াতের ব্যাখ্যা হিসেবে। আল্লাহ বুঝিয়ে দিচ্ছেন: আমি মানুষকে সৃষ্টি করেছি মিশ্রিত ফোঁটা থেকে, তাকে পরীক্ষা করার জন্য। আমশাজ মানে মিশ্রিত। তাকে দিয়েছি শোনার ও দেখার শক্তি, যাতে সে তা আনুগত্যে বা নাফরমানিতে লাগাতে পারে। এই পরীক্ষার পাশে তিনি রাখেন ৬৭:২। তারপর ৭৬:৩: আমি তাকে পথ দেখিয়েছি। তাঁর ব্যাখ্যায়, পথটা আমি তাকে বুঝিয়ে দিয়েছি, স্পষ্ট করে দিয়েছি। এখন সে হয় কৃতজ্ঞ, নয় অকৃতজ্ঞ। সা'দী শুরুতেই বলেন, সূরাটি তুলে ধরে মানুষের প্রথম অবস্থা, তার সূচনা, মাঝখান আর শেষ।"
          },
          {
            "en": "Ma'arif al-Qur'an turns the verse into an exercise. A man of seventy, it says, should reflect that seventy-one years ago nothing at all could be said of him; even his parents had not pictured him in particular. What gathered particles from across the earth into a person who hears, sees and understands? Asked honestly, the question leaves little room for pride and a great deal for thanks. The one who was not a thing mentioned is now addressed in revelation, and the very next verses ask what he will do with that.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে বানিয়ে দেয় একটা অনুশীলন। সত্তর বছরের একজন মানুষ ভাবুক, একাত্তর বছর আগে তার সম্পর্কে কিছুই বলার ছিল না। এমনকি তার বাবা-মাও আলাদা করে তার কথা কল্পনা করেননি। তাহলে কে পৃথিবীর নানা প্রান্ত থেকে কণা জড়ো করে এমন একজন মানুষ গড়লেন, যে শোনে, দেখে, বোঝে? প্রশ্নটা সৎভাবে করলে অহংকারের জায়গা থাকে সামান্য, শুকরিয়ার জায়গা থাকে অনেক। যে একসময় উল্লেখের মতো কিছুই ছিল না, ওহি আজ তাকেই সম্বোধন করছে। আর ঠিক পরের আয়াতগুলো জানতে চায়, এ নিয়ে সে কী করবে।"
          }
        ]
      }
    ]
  },
  "76:2": {
    "sections": [
      {
        "h": {
          "en": "A Beginning With a Name",
          "bn": "যে শুরুর নাম আছে"
        },
        "p": [
          {
            "en": "Inna khalaqna-l-insana min nutfatin amshajin nabtalihi fa-ja'alnahu sami'an basira: indeed, We created man from a mingled drop, to test him, and We made him hearing and seeing. The verse is ten Arabic words. 76:1 looked back to a time when man was not a thing mentioned. This verse names what he began from, says that he is tested, and says what he was given.",
            "bn": "ইন্না খালাকনাল ইনসানা মিন নুতফাতিন আমশাজিন নাবতালীহি ফাজাআলনাহু সামীআম বাসীরা: আমি মানুষকে সৃষ্টি করেছি মিশ্রিত এক বিন্দু থেকে, তাকে পরীক্ষা করব বলে, আর তাকে করেছি শ্রবণ ও দৃষ্টিশক্তির অধিকারী। আরবিতে শব্দ দশটি। ৭৬:১ ফিরে তাকিয়েছিল এমন এক সময়ের দিকে, যখন মানুষ উল্লেখ করার মতো কিছুই ছিল না। এ আয়াত বলে দেয় তার শুরু কী থেকে, জানায় যে তার পরীক্ষা হচ্ছে, আর জানায় তাকে কী দেওয়া হয়েছে।"
          },
          {
            "en": "Who is man here? On 76:1 the commentators divided between Adam (AS) and all of us, and the reflection there sets out both views. Here those who take up the question agree. At-Tabari says the offspring of Adam, al-Baghawi says the same, and al-Qurtubi adds that there is no dispute about it. As-Sa'di puts the two beginnings in order: Allah created Adam, the father, from clay, and then continued his descendants from a mingled drop. The sentence is about whoever receives it.",
            "bn": "এখানে মানুষ বলতে কে? ৭৬:১ আয়াতে তাফসীরকারেরা দুই ভাগ হয়েছিলেন: কেউ বলেছেন আদম (আঃ), কেউ বলেছেন আমরা সবাই। দুই মতই সেখানকার আলোচনায় আছে। এখানে যাঁরা প্রশ্নটা তুলেছেন, তাঁরা একমত। তাবারী বলেন আদমের বংশধর, বাগাভীও তাই বলেন, আর কুরতুবী যোগ করেন যে এতে কোনো মতভেদ নেই। সা'দী দুই শুরুকে পরপর সাজান: আল্লাহ পিতা আদমকে সৃষ্টি করলেন মাটি থেকে, তারপর তাঁর বংশধারা চালু রাখলেন মিশ্রিত বিন্দু থেকে। কাজেই কথাটা যার কাছেই পৌঁছায়, তাকে নিয়েই।"
          },
          {
            "en": "One limit should be stated at the start. What follows reports how these commentators understood the words. It does not claim that the verse foretold any later discovery, and it does not measure the verse by one. The stages a child passes through are told in the reflections on 22:5, 71:14 and 75:37, and again where the Qur'an lists them, from 23:12 to 23:14, so they are not retold here. This verse has its own subject: a mingled beginning, a test, and two gifts.",
            "bn": "শুরুতেই একটি সীমা বলে রাখা দরকার। তাফসীরকারেরা শব্দগুলো কীভাবে বুঝেছেন, এ লেখা শুধু তা-ই জানায়। আয়াতটি পরের যুগের কোনো আবিষ্কারের আগাম খবর দিয়েছে, এমন দাবি এখানে নেই। কোনো আবিষ্কার দিয়ে আয়াতকে মাপাও হচ্ছে না। সন্তান যেসব ধাপ পার হয়, তার কথা আছে ২২:৫, ৭১:১৪ ও ৭৫:৩৭ আয়াতের আলোচনায়, আর কুরআন যেখানে ধাপগুলো পরপর গুনে দেয়, সেই ২৩:১২ থেকে ২৩:১৪ আয়াতে। তাই এখানে তা আবার বলা হলো না। এ আয়াতের নিজের বিষয় আলাদা: মিশ্রিত এক শুরু, এক পরীক্ষা, আর দুটি দান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Little Water in a Vessel",
          "bn": "পাত্রে রাখা একটু পানি"
        },
        "p": [
          {
            "en": "Nutfa is a homely word. At-Tabari explains it as any small amount of water in a vessel, whether a well or a waterskin, and al-Qurtubi says much the same, describing it also as water that drips. Both bring a line in which 'Abdullah ibn Rawahah (RA) speaks to his own soul. In al-Qurtubi's fuller form it runs: \"Why do I see you disliking the Garden? Are you anything but a nutfa in a waterskin?\" (our translation).",
            "bn": "নুতফা একেবারে ঘরোয়া শব্দ। তাবারীর ব্যাখ্যায় এর মানে পাত্রে থাকা যেকোনো অল্প পানি, তা কুয়া হোক বা মশক। কুরতুবীও প্রায় একই কথা বলেন, সঙ্গে জানান যে এ হলো ফোঁটা ফোঁটা ঝরা পানি। দুজনেই এমন এক পঙ্‌ক্তি আনেন, যেখানে আব্দুল্লাহ ইবন রাওয়াহা (রাঃ) নিজের নফসের সঙ্গে কথা বলছেন। কুরতুবীর কাছে পঙ্‌ক্তিটি আরও পূর্ণ: \"কী হলো, তোমাকে যে দেখি জান্নাত অপছন্দ করছ? মশকের ভেতর একটু নুতফা ছাড়া তুমি আর কী?\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Qurtubi says he was reproaching himself, and that shows what the word can do. A Companion turns it on his own reluctance, not on anyone else. As-Sa'di takes the same direction when he glosses the drop as lowly water, which people find distasteful. In both places the word is aimed at pride. It gives no reason to despise the body, and none to think less of the mother and father through whom a person came.",
            "bn": "কুরতুবী বলেন, তিনি নিজেকেই তিরস্কার করছিলেন। শব্দটা কী কাজ করতে পারে, তা এতেই বোঝা যায়। একজন সাহাবী একে লাগান নিজের অনীহার বিরুদ্ধে, অন্য কারও বিরুদ্ধে নয়। সা'দীও একই দিকে যান, যখন তিনি বিন্দুটিকে বলেন তুচ্ছ পানি, যা মানুষের কাছে অরুচিকর। দুই জায়গাতেই নিশানা হলো অহংকার। এতে শরীরকে ঘৃণা করার কোনো কারণ নেই। যে মা-বাবার মাধ্যমে মানুষ আসে, তাঁদের খাটো করে দেখারও কোনো কারণ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mingled, but Mingled How?",
          "bn": "মিশ্রণটা আসলে কীসের"
        },
        "p": [
          {
            "en": "Amshaj means mixed things. At-Tabari and al-Qurtubi give its singular as mishj or mashij, from a verb that means to mix one thing with another. What is mixed? The first answer is the fluid of the man and the fluid of the woman, when they come together. At-Tabari carries it from Ibn 'Abbas (RA), 'Ikrimah, ar-Rabi' ibn Anas, al-Hasan and Mujahid, and Ibn Kathir names the same five. Al-Muyassar explains the verse this way as well.",
            "bn": "আমশাজ মানে মিশে থাকা জিনিস। তাবারী ও কুরতুবী এর একবচন বলেন মিশজ বা মাশীজ, আর যে ক্রিয়া থেকে এসেছে তার অর্থ একটার সঙ্গে আরেকটা মেশানো। কী মিশেছে? প্রথম উত্তর: পুরুষের পানি আর নারীর পানি, যখন দুটি একত্র হয়। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ), ইকরিমা, রাবী ইবন আনাস, হাসান ও মুজাহিদ থেকে। ইবন কাসীরও এই পাঁচজনের নামই নেন। মুয়াসসারও আয়াতটিকে এভাবেই ব্যাখ্যা করে।"
          },
          {
            "en": "The second answer is the stages a person passes through: a drop, then a clot, then a lump, then bones clothed with flesh. At-Tabari reports it from Qatadah, and in other chains from Ibn 'Abbas and 'Ikrimah too, so those two names stand on both sides. Others took the word of the drop's hues, as Mujahid does in some reports, or of its veins, a view al-Baghawi gives from Ibn Mas'ud (RA). At-Tabari lists all of these before he weighs them.",
            "bn": "দ্বিতীয় উত্তর: মানুষ যেসব ধাপ পার হয়ে আসে। প্রথমে বিন্দু, তারপর জমাট রক্ত, তারপর মাংসপিণ্ড, তারপর হাড়, যার উপর মাংসের আবরণ। তাবারী এটি বর্ণনা করেন কাতাদা থেকে, আর অন্য সনদে ইবন আব্বাস ও ইকরিমা থেকেও। ফলে এই দুজনের নাম দুই দিকেই পাওয়া যায়। কেউ কেউ শব্দটিকে নিয়েছেন বিন্দুর রং অর্থে, কিছু বর্ণনায় মুজাহিদের কথাও তাই। আবার কেউ নিয়েছেন তার শিরা অর্থে, বাগাভী এ মত দেন ইবন মাসউদ (রাঃ) থেকে। তাবারী আগে সবগুলো মত সাজান, তারপর যাচাই করেন।"
          },
          {
            "en": "He finds the first answer nearest to what is right, and his reason is a close reading of the words. Allah described the drop itself as mingled. Once it has become a clot, at-Tabari says, it has passed beyond the meaning of a drop, so how could it be a mingled drop while it is a clot? The other reading keeps its support: al-Qurtubi sets beside Qatadah's view the opening of the passage in Surat al-Mu'minun, 23:12, on man's creation from an extract of clay.",
            "bn": "তাঁর কাছে প্রথম মতটিই সঠিকের সবচেয়ে কাছাকাছি, আর যুক্তিটা আসে শব্দের দিকে মন দিয়ে তাকানো থেকে। আল্লাহ মিশ্রিত বলেছেন বিন্দুকেই। তাবারী বলেন, বিন্দু যখন জমাট রক্ত হয়ে গেল, তখন তো তা আর বিন্দুর অর্থে রইল না। তাহলে জমাট রক্ত থাকা অবস্থায় তা মিশ্রিত বিন্দু হয় কী করে? অন্য মতটিরও নিজের সমর্থন আছে। কাতাদার কথার পাশে কুরতুবী রাখেন সূরা আল-মুমিনূনের সেই অংশের শুরু, ২৩:১২, যেখানে মাটির নির্যাস থেকে মানুষ সৃষ্টির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Male and Female, Both Present",
          "bn": "নারী ও পুরুষ, দুজনেই আছেন"
        },
        "p": [
          {
            "en": "There is a small puzzle of grammar here. The drop is one, yet amshaj is a plural. Al-Qurtubi passes on an explanation from scholars of meaning: the word gathers several things but has the sense of a singular, because it describes the drop, just as Arabic says burmatun a'shar of a cooking pot and thawbun akhlaq of a garment. So a single drop is described by a word that holds more than one thing inside it.",
            "bn": "এখানে ব্যাকরণের ছোট্ট একটা ধাঁধা আছে। বিন্দু তো একটি, অথচ আমশাজ শব্দটি বহুবচন। অর্থবিশারদদের একটি ব্যাখ্যা কুরতুবী তুলে ধরেন: শব্দটি অনেক কিছুকে জড়ো করে, তবু অর্থে একবচন, কারণ তা বিন্দুরই বিশেষণ। আরবিতে যেমন হাঁড়ির বেলায় বলা হয় বুরমাতুন আ'শার, আর কাপড়ের বেলায় সাওবুন আখলাক। কাজেই একটিমাত্র বিন্দুর পরিচয় দেওয়া হচ্ছে এমন শব্দে, যার ভেতরে একের বেশি জিনিস ধরা আছে।"
          },
          {
            "en": "Among at-Tabari's reports is one in which Mujahid supports the first answer with another verse. Allah created the child, he says, from the fluid of the man and the fluid of the woman, and Allah has said: O mankind, indeed We created you from male and female (49:13). Mujahid quotes only that much. The same verse goes on to say that the most honoured before Allah is the most mindful of Him. Read beside it, the mingled drop leaves little room for boasting about ancestry.",
            "bn": "তাবারীর বর্ণনাগুলোর একটিতে মুজাহিদ প্রথম উত্তরের পক্ষে আরেকটি আয়াত আনেন। তিনি বলেন, আল্লাহ সন্তানকে সৃষ্টি করেছেন পুরুষের পানি ও নারীর পানি থেকে, আর আল্লাহ তো বলেছেন: হে মানুষ, আমি তোমাদের সৃষ্টি করেছি এক পুরুষ ও এক নারী থেকে (৪৯:১৩)। মুজাহিদ এটুকুই উদ্ধৃত করেন। ওই আয়াতই পরে বলে, আল্লাহর কাছে সবচেয়ে সম্মানিত সে, যে সবচেয়ে বেশি তাকওয়াবান। এর পাশে রেখে পড়লে মিশ্রিত বিন্দুর কথায় বংশ নিয়ে বড়াই করার জায়গা আর তেমন থাকে না।"
          },
          {
            "en": "On this reading neither parent is left out of the sentence. The reflection on 86:6 asks how two waters can be named as one, and that need not be repeated. One thought can be added, for the reader and not as a gloss. Someone who has been hurt by one side of the family, or who never knew it, still has a beginning that is not in doubt. The verse opens with We created, and that comes before every family story.",
            "bn": "এ পাঠে বাবা বা মা, কেউই বাক্য থেকে বাদ পড়েন না। দুই পানিকে কীভাবে এক নামে ডাকা যায়, সে কথা ৮৬:৬ আয়াতের আলোচনায় আছে, এখানে আর বলার দরকার নেই। একটি ভাবনা শুধু যোগ করা যায়, তাফসীর হিসেবে নয়, পাঠকের জন্য। পরিবারের কোনো এক দিক থেকে যিনি কষ্ট পেয়েছেন, কিংবা সেই দিকটিকে কখনো চেনেনইনি, তাঁর শুরুটাও কিন্তু অনিশ্চিত নয়। আয়াত শুরু হয় 'আমি সৃষ্টি করেছি' দিয়ে, আর সে কথা সব পারিবারিক কাহিনির আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Test Is Made Of",
          "bn": "কী দিয়ে এই পরীক্ষা"
        },
        "p": [
          {
            "en": "Nabtalihi: We test him. At-Tabari and Ibn Kathir gloss it with one plain verb, We try him. What does the trying consist of? Al-Qurtubi gives two answers. Al-Kalbi says it is by good and by ill. Al-Hasan says that a person's thanks are tried in ease and his patience in hardship. The two sit well together, and 21:35, which has its own reflection, says it outright: Allah tests people with evil and with good.",
            "bn": "নাবতালীহি: আমি তাকে পরীক্ষা করি। তাবারী ও ইবন কাসীর এর ব্যাখ্যায় সোজা একটি ক্রিয়াই রাখেন: আমি তাকে যাচাই করি। যাচাই হয় কী দিয়ে? কুরতুবী দুটি উত্তর দেন। কালবী বলেন, ভালো দিয়ে আর মন্দ দিয়ে। হাসান বলেন, সুখের সময় যাচাই হয় মানুষের শোকর, আর কষ্টের সময় তার সবর। দুটি কথা পাশাপাশি ভালোই মানায়। ২১:৩৫ আয়াত, যার আলাদা আলোচনা আছে, কথাটা খোলাখুলি বলে দেয়: আল্লাহ মানুষকে মন্দ দিয়েও পরীক্ষা করেন, ভালো দিয়েও।"
          },
          {
            "en": "Others look to duty. Al-Baghawi says He tests him by command and prohibition, and al-Muyassar by the obligations of the religion, which come to him later. Al-Qurtubi records a similar sense, We charge him with duties, and under it Muqatil's view that this means deeds, after the creating is done. On these readings the test is no trap laid for anyone. It is a life with responsibilities in it.",
            "bn": "অন্যরা তাকান দায়িত্বের দিকে। বাগাভী বলেন, আল্লাহ তাকে পরীক্ষা করেন আদেশ ও নিষেধ দিয়ে। মুয়াসসার বলে, শরীয়তের বিধিবিধান দিয়ে, যা তার উপর আসে পরে। কুরতুবীও কাছাকাছি এক অর্থ আনেন, আমি তাকে দায়িত্ব দিই, আর এর অধীনে রাখেন মুকাতিলের মত: সৃষ্টির পর আমল দিয়ে। এসব পাঠে পরীক্ষা মানে কাউকে ফাঁদে ফেলা নয়। পরীক্ষা মানে এমন এক জীবন, যাতে দায়িত্ব আছে।"
          },
          {
            "en": "Two more readings stay close to the drop. From Ibn 'Abbas (RA), al-Qurtubi relays: We turn him through form after form of creation, in order to test him by good and ill. As-Sa'di makes the beginning itself the test. Will a person see his first state and take heed of it, or will he forget it and be deceived by his own self? That question can be asked in the middle of a success as easily as in a loss.",
            "bn": "আরও দুটি পাঠ বিন্দুর কাছাকাছিই থাকে। ইবন আব্বাস (রাঃ) থেকে কুরতুবী আনেন: আমি তাকে সৃষ্টির রূপের পর রূপ পার করাই, যাতে ভালো ও মন্দ দিয়ে তাকে পরীক্ষা করি। আর সা'দীর কাছে শুরুটাই পরীক্ষা। মানুষ কি নিজের প্রথম অবস্থার দিকে তাকিয়ে সজাগ হবে, নাকি তা ভুলে গিয়ে নিজের নফসের ধোঁকায় পড়বে? এ প্রশ্ন ক্ষতির দিনে যেমন করা যায়, সাফল্যের মাঝখানেও তেমনি করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Does the Sentence Run Backwards?",
          "bn": "বাক্যের ক্রম কি উল্টো"
        },
        "p": [
          {
            "en": "The verse says that Allah tests man, and then, so We made him hearing and seeing. Some scholars of Arabic held that the sense runs the other way. Al-Qurtubi names al-Farra': the meaning, and Allah knows best, is We made him hearing and seeing in order to test him, so what is placed first belongs, in meaning, after. Al-Baghawi reports this from some of the people of Arabic. Both commentators give the reason: testing takes place only once the creation is complete.",
            "bn": "আয়াত আগে বলে আল্লাহ মানুষকে পরীক্ষা করেন, তারপর বলে, তাই তাকে করেছি শ্রবণ ও দৃষ্টিশক্তির অধিকারী। আরবি ভাষার কোনো কোনো পণ্ডিতের মতে অর্থের ক্রম আসলে উল্টো। কুরতুবী ফাররার নাম নেন। তাঁর কথায় অর্থ দাঁড়ায়, আর আল্লাহই ভালো জানেন: আমি তাকে শ্রবণ ও দৃষ্টিশক্তি দিয়েছি, যাতে তাকে পরীক্ষা করি। অর্থাৎ যা আগে বসেছে, অর্থে তার জায়গা পরে। বাগাভী এ মত আনেন আরবি ভাষার কিছু পণ্ডিতের বরাতে। কারণটা দুই তাফসীরকারই দেন: সৃষ্টি পূর্ণ হওয়ার আগে পরীক্ষা হয় না।"
          },
          {
            "en": "At-Tabari knows this view and sees no sound basis for it. Testing, he says, depends on sound faculties and a mind free of impairment, even where hearing and sight are absent. Why, then, are the two named? To remind us of Allah's favours, he answers, and to point to the place where thanks are due. As for the test, it comes with being created sound in nature and in mind, and he cites 51:56, on jinn and mankind being created only to worship Allah.",
            "bn": "তাবারী এ মত জানেন, কিন্তু এর কোনো সঠিক ভিত্তি দেখেন না। তিনি বলেন, পরীক্ষা নির্ভর করে সুস্থ সামর্থ্য আর ত্রুটিমুক্ত বোধশক্তির উপর, শ্রবণ ও দৃষ্টি না থাকলেও। তাহলে এ দুটির নাম এল কেন? তাঁর উত্তর: আল্লাহর নিয়ামত মনে করিয়ে দিতে, আর শোকরের জায়গাটা দেখিয়ে দিতে। পরীক্ষার ভিত্তি হলো সুস্থ স্বভাব ও সুস্থ বোধ নিয়ে সৃষ্টি হওয়া। এর পক্ষে তিনি আনেন ৫১:৫৬ আয়াত, যেখানে আছে জিন ও মানুষের সৃষ্টি শুধু আল্লাহর ইবাদতের জন্য।"
          },
          {
            "en": "Put simply, on the first view hearing and sight are given for the test; on the second they are gifts named beside it, and the test would stand without them. Al-Muyassar, whose wording is given under 76:3, ties the two senses to the test as well, though it does not discuss the order of the words. The difference concerns how one sentence is built. No one on either side doubts that man is tested, or that his hearing and sight come from Allah.",
            "bn": "সোজা কথায়, প্রথম মতে শ্রবণ ও দৃষ্টি দেওয়া হয়েছে পরীক্ষার জন্যই। দ্বিতীয় মতে এ দুটি পরীক্ষার পাশে উল্লেখ করা দান, এগুলো ছাড়াও পরীক্ষা থাকত। মুয়াসসারও এ দুই শক্তিকে পরীক্ষার সঙ্গে জুড়ে দেয়, তার কথাগুলো ৭৬:৩ আয়াতের আলোচনায় আছে। তবে শব্দের আগে-পরে নিয়ে সে কিছু বলে না। মতভেদটা একটি বাক্যের গড়ন নিয়ে। মানুষের পরীক্ষা হয়, আর তার শোনা ও দেখার শক্তি আল্লাহর দেওয়া, এ নিয়ে কোনো পক্ষেরই সন্দেহ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "For Those Without Either Sense",
          "bn": "যিনি শোনেন না বা দেখেন না"
        },
        "p": [
          {
            "en": "At-Tabari's remark matters to anyone who meets this verse without hearing, or without sight. In his account such a person is not outside it. The verse speaks of mankind in general and names two gifts that are generally given. It does not say that someone who lacks one of them is less honoured, or that the lack is a punishment, and none of the commentaries read here says so on this verse. It is no slight to anyone who is deaf or blind.",
            "bn": "যিনি কানে শোনেন না, কিংবা চোখে দেখেন না, তাঁর কাছে এ আয়াত পৌঁছালে তাবারীর কথাটির আলাদা মূল্য আছে। তাঁর ব্যাখ্যায় এমন মানুষ আয়াতের বাইরে নন। আয়াত বলছে গোটা মানবজাতির কথা, আর এমন দুটি দানের নাম নিচ্ছে যা সাধারণত মানুষ পায়। যাঁর একটি নেই তাঁর সম্মান কম, কিংবা না থাকাটা কোনো শাস্তি, আয়াত এমন কথা বলে না। এখানে দেখা কোনো তাফসীরেও এ আয়াতের আলোচনায় তেমন কথা নেই। বধির বা অন্ধ কারও প্রতি এতে কোনো তাচ্ছিল্য নেই।"
          },
          {
            "en": "Elsewhere the Qur'an places the loss that matters most in the heart: it is not the eyes that are blind, but the hearts within the breasts (22:46). The reflection on 8:22 shows the same of deafness, and in 24:61 the blind are the first of those told there is no blame on them. So this verse licenses nothing against any living person or community. Whatever reaches someone, through sound, print, touch, signs or another's patience, can be met with thanks.",
            "bn": "কুরআন অন্য জায়গায় জানিয়ে দেয়, সবচেয়ে বড় হারানোটা অন্তরের: চোখ তো অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের অন্তর (২২:৪৬)। বধিরতার বেলায়ও কথাটা তা-ই, ৮:২২ আয়াতের আলোচনায় তা আছে। আর যাদের উপর কোনো দোষ নেই বলে জানানো হয়েছে, ২৪:৬১ আয়াতে তাদের মধ্যে সবার আগে আছেন অন্ধ মানুষ। কাজেই এ আয়াত জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আওয়াজ, লেখা, স্পর্শ, ইশারা বা অন্য কারও ধৈর্য, যে পথেই কারও কাছে কিছু পৌঁছাক, তার জবাব হতে পারে শোকর।"
          }
        ]
      },
      {
        "h": {
          "en": "Favour, Kindness, and a Proof",
          "bn": "নিয়ামত, মমতা আর দলিল"
        },
        "p": [
          {
            "en": "Fa-ja'alnahu sami'an basira. At-Tabari puts it plainly: We made him possessed of hearing to hear with and sight to see with. Then he says what the giving was: a favour from Allah to His servants, kindness from Him to them, and a proof for Him against them. The first two ask for thanks. The third asks for care, since a gift that is also a proof is one a person will answer for.",
            "bn": "ফাজাআলনাহু সামীআম বাসীরা। তাবারী সহজ ভাষায় বলেন: আমি তাকে দিয়েছি শোনার জন্য শ্রবণশক্তি আর দেখার জন্য দৃষ্টিশক্তি। তারপর বলেন, এই দেওয়াটা কী ছিল: বান্দাদের প্রতি আল্লাহর নিয়ামত, তাদের প্রতি তাঁর মমতা, আর তাদের বিপক্ষে তাঁর দলিল। প্রথম দুটি চায় শোকর। তৃতীয়টি চায় সাবধানতা, কারণ যে দান একই সঙ্গে দলিল, তার জবাবও দিতে হবে।"
          },
          {
            "en": "What are the two for? Al-Qurtubi records an answer: hearing with which to hear guidance, and sight with which to see it. As-Sa'di, speaking of people in general, widens the list to all the powers, inner and outer, given so that a person can reach his aims. The commentaries read here attach no graded hadith to these words.",
            "bn": "এ দুটি কীসের জন্য? কুরতুবী একটি উত্তর আনেন: এমন শ্রবণ যা দিয়ে সে হিদায়াত শুনবে, এমন দৃষ্টি যা দিয়ে সে হিদায়াত দেখবে। সা'দী সাধারণভাবে মানুষের কথা বলতে গিয়ে তালিকাটা বড় করেন: ভেতরের ও বাইরের সব শক্তি, যাতে মানুষ নিজের লক্ষ্যে পৌঁছাতে পারে। এখানে দেখা তাফসীরগুলো এ কথার সঙ্গে মান উল্লেখ করা কোনো হাদিস জোড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Do With This Much",
          "bn": "এতটুকু পেয়ে আমি কী করি"
        },
        "p": [
          {
            "en": "The next verse, 76:3, says that Allah guided man to the way, whether he is grateful or ungrateful. By then he has been created, given means to take in the truth, and shown the road, and none of it was his own work. So, once a day, before speaking of what I have achieved, I can recall the little water I began as. Then I can name the day honestly, ease or hardship, and give it what al-Hasan says it is testing: my thanks, or my patience.",
            "bn": "পরের আয়াত ৭৬:৩ বলে, আল্লাহ মানুষকে পথ দেখিয়ে দিয়েছেন, সে কৃতজ্ঞ হোক বা অকৃতজ্ঞ। ততক্ষণে তাকে সৃষ্টি করা হয়েছে, সত্য গ্রহণের উপায় দেওয়া হয়েছে, রাস্তাও দেখানো হয়েছে। এর কোনোটিই তার নিজের অর্জন নয়। তাই দিনে একবার, নিজের সাফল্যের গল্প করার আগে, মনে করতে পারি সেই সামান্য পানির কথা, যা দিয়ে আমার শুরু। তারপর দিনটাকে সৎভাবে চিনে নিতে পারি: সুখের, নাকি কষ্টের? আর হাসানের কথা অনুযায়ী দিনটি যা যাচাই করছে, তা-ই দিতে পারি: শোকর, অথবা সবর।"
          }
        ]
      }
    ]
  },
  "76:3": {
    "sections": [
      {
        "h": {
          "en": "Hearing, Seeing, Then the Way",
          "bn": "শোনা, দেখা, তারপর পথ"
        },
        "p": [
          {
            "en": "Inna hadaynahu as-sabila imma shakiran wa imma kafura: indeed, We guided him to the way, be he grateful or be he ungrateful. Seven Arabic words, and the surah's argument turns on them. The verse before, 76:2, says that Allah created man from a mixed drop in order to test him, and made him hearing and seeing. The verse after, 76:4, names what is prepared for the disbelievers. Before both, 76:1, treated at length separately, asks whether there came upon man a stretch of time when he was nothing remembered.",
            "bn": "ইন্না হাদাইনাহুস সাবীলা ইম্মা শাকিরাও ওয়া ইম্মা কাফূরা: আমি তাকে পথ দেখিয়ে দিয়েছি, হয় সে কৃতজ্ঞ হবে, নয়তো অকৃতজ্ঞ। আরবিতে মাত্র সাতটি শব্দ, অথচ গোটা সূরার যুক্তি এদের উপর ভর করে ঘোরে। আগের আয়াত ৭৬:২ বলে, আল্লাহ মানুষকে মিশ্রিত শুক্রবিন্দু থেকে সৃষ্টি করেছেন তাকে পরীক্ষা করার জন্য, আর তাকে বানিয়েছেন শ্রবণ ও দৃষ্টিশক্তির অধিকারী। পরের আয়াত ৭৬:৪ জানিয়ে দেয় কাফিরদের জন্য কী প্রস্তুত আছে। তারও আগে ৭৬:১ প্রশ্ন তোলে, মানুষের উপর কি এমন এক কাল আসেনি যখন সে উল্লেখ করার মতো কিছুই ছিল না? সে আয়াত নিয়ে আলাদা বিস্তারিত লেখা আছে।"
          },
          {
            "en": "The commentators read the two verses as one movement. Al-Muyassar explains the test of 76:2 as the test of the religious obligations that come later, and says hearing and sight were given for that purpose: to hear the signs and to see the proofs. It then runs straight on into 76:3. At-Tabari reports from Ibn Zayd, on the words from 76:2 to We guided him to the way: We look at what he will do, which of the two roads he takes and which of the two things he chooses; and this, Ibn Zayd says, is the testing.",
            "bn": "তাফসীরকারেরা দুটি আয়াতকে মিলিয়ে একটি অখণ্ড বক্তব্য হিসেবে পড়েন। মুয়াসসারের ব্যাখ্যায় ৭৬:২-এর পরীক্ষা মানে পরে আসা শরীয়তের বিধিবিধান দিয়ে পরীক্ষা। শোনা আর দেখার শক্তি দেওয়ার উদ্দেশ্যও সেখানে বলা আছে: মানুষ যেন আয়াত শোনে আর প্রমাণগুলো চোখে দেখে। তারপর কোনো বিরতি ছাড়াই মুয়াসসার চলে যায় ৭৬:৩-এ। তাবারী ইবন যায়দের কথা আনেন, যিনি ৭৬:২ থেকে 'আমি তাকে পথ দেখিয়েছি' পর্যন্ত অংশের ব্যাখ্যায় বলেছেন: আমি দেখি সে কী করে, দুই রাস্তার কোনটা ধরে, দুই বিষয়ের কোনটা বেছে নেয়। ইবন যায়দের ভাষায়, এটাই পরীক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Explained, Made Clear, Shown",
          "bn": "বুঝিয়ে, স্পষ্ট করে, দেখিয়ে"
        },
        "p": [
          {
            "en": "What does hadaynahu mean here? Ibn Kathir answers with three verbs: We explained it to him, We made it clear to him, and We made him see it. He supports the gloss with two verses. In 41:17 Allah says of Thamud, We guided them, but they preferred blindness to guidance; the guidance there is something a people received and then turned from. In 90:10 Allah says, And We showed him the two ways, which Ibn Kathir explains as the path of good and the path of evil.",
            "bn": "এখানে হাদাইনাহু শব্দের মানে কী? ইবন কাসীর জবাব দেন তিনটি ক্রিয়া দিয়ে: আমি তাকে তা বুঝিয়ে দিয়েছি, তার কাছে স্পষ্ট করেছি, আর তাকে তা দেখিয়ে দিয়েছি। এই ব্যাখ্যার পক্ষে তিনি দুটি আয়াত আনেন। ৪১:১৭ আয়াতে সামূদ জাতি সম্পর্কে আল্লাহ বলেন, আমি তাদের পথ দেখিয়েছিলাম, কিন্তু তারা হিদায়াতের চেয়ে অন্ধত্বকেই বেশি পছন্দ করল। সেখানে হিদায়াত এমন জিনিস, যা একটি জাতি পেয়েছিল এবং পরে মুখ ফিরিয়ে নিয়েছিল। ৯০:১০ আয়াতে আল্লাহ বলেন, আমি তাকে দুটি পথ দেখিয়েছি। ইবন কাসীর এর ব্যাখ্যা দেন: ভালোর পথ আর মন্দের পথ।"
          },
          {
            "en": "He names those who held this reading: Ikrimah, Atiyyah, Ibn Zayd, and Mujahid in the well-known report from him, together with the majority. The other commentators gloss the verb the same way, each with a slightly different object. At-Tabari: We made clear to him the road to Paradise and made its path known to him. Al-Baghawi: We made clear to him the path of truth and falsehood, of guidance and misguidance, and made known to him the road of good and evil. Al-Muyassar pairs the same terms.",
            "bn": "এ ব্যাখ্যা কাদের, তাও তিনি জানান: ইকরিমা, আতিয়্যা, ইবন যায়দ, মুজাহিদ (তাঁর থেকে প্রসিদ্ধ বর্ণনা অনুযায়ী), আর অধিকাংশ আলেম। অন্য তাফসীরকারেরাও ক্রিয়াটিকে একইভাবে বোঝেন, শুধু কী দেখানো হলো সেখানে একটু করে তফাত। তাবারীর ভাষায়: আমি তার কাছে জান্নাতের রাস্তা স্পষ্ট করেছি এবং সে পথ তাকে চিনিয়ে দিয়েছি। বাগাভীর ভাষায়: হক ও বাতিলের পথ, হিদায়াত ও গোমরাহির পথ তার কাছে স্পষ্ট করেছি, ভালো ও মন্দের রাস্তা তাকে চিনিয়েছি। মুয়াসসারও একই জোড়া শব্দ ব্যবহার করে।"
          },
          {
            "en": "Al-Qurtubi adds the means: We made known to him the road of guidance and misguidance, of good and evil, by sending the messengers, and then he believed or disbelieved; he too cites 90:10. As-Sa'di lays the act out in sequence. Allah sent him messengers and revealed books to him, guided him to the road that leads to Allah and made him desire it, told him what awaits him on arrival, then told him of the road that leads to ruin, warned him from it, and tested him by both.",
            "bn": "কুরতুবী মাধ্যমটির কথাও বলেন: রাসূলদের পাঠিয়ে আমি তাকে হিদায়াত ও গোমরাহির, ভালো ও মন্দের রাস্তা চিনিয়েছি, তারপর সে ঈমান এনেছে অথবা কুফরি করেছে। তিনিও ৯০:১০ উদ্ধৃত করেন। সা'দী পুরো কাজটা ধাপে ধাপে সাজান। আল্লাহ তার কাছে রাসূল পাঠিয়েছেন, কিতাব নাজিল করেছেন, আল্লাহর কাছে পৌঁছানোর রাস্তা দেখিয়েছেন এবং সে পথের প্রতি আগ্রহ জাগিয়েছেন। সেখানে পৌঁছালে কী মিলবে, তাও জানিয়েছেন। তারপর ধ্বংসের দিকে নিয়ে যাওয়া রাস্তার খবর দিয়েছেন, তা থেকে ভয় দেখিয়েছেন, আর এই দুই দিয়েই তাকে পরীক্ষা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Womb and Other Readings",
          "bn": "মাতৃগর্ভ ও অন্য ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Not every early authority took the way to be the way of religion. Ibn Kathir reports from Mujahid, Abu Salih, ad-Dahhak and as-Suddi that the way here means the child's coming out of the womb. He calls this a strange view (gharib) and says the sound, well-known reading is the first. Al-Qurtubi reports the womb reading from ad-Dahhak, Abu Salih and as-Suddi, then adds an opinion under it is said: the way is a person's benefits and harms, which he finds by his nature and the completeness of his intellect.",
            "bn": "প্রাথমিক যুগের সবাই এখানে পথ বলতে দীনের পথ বোঝেননি। ইবন কাসীর মুজাহিদ, আবু সালিহ, দাহহাক ও সুদ্দী থেকে বর্ণনা করেন যে এখানে পথ মানে মায়ের গর্ভ থেকে শিশুর বেরিয়ে আসা। তিনি একে বিরল মত (গরীব) বলেন, আর জানান যে সহীহ ও প্রসিদ্ধ ব্যাখ্যা প্রথমটিই। কুরতুবী গর্ভের ব্যাখ্যাটি আনেন দাহহাক, আবু সালিহ ও সুদ্দী থেকে। তারপর 'বলা হয়' দিয়ে আরেকটি মত যোগ করেন: পথ মানে মানুষের লাভ ও ক্ষতির বিষয়গুলো, যেগুলো সে নিজের স্বভাব আর পূর্ণ বুদ্ধি দিয়ে চিনে নেয়।"
          },
          {
            "en": "Mujahid appears again with a different gloss. In al-Qurtubi he says: We made clear to him the way to wretchedness and to felicity. At-Tabari carries the same report, through Ibn Abi Najih from Mujahid: the way is wretchedness and felicity. Al-Qurtubi also records a point of usage. One says hadaytuhu as-sabil, hadaytuhu lis-sabil and hadaytuhu ila as-sabil: the verb takes the way directly or through either preposition. In 76:3 it takes it directly, with nothing between the verb and the way.",
            "bn": "মুজাহিদের নাম আবার আসে, ভিন্ন এক ব্যাখ্যা নিয়ে। কুরতুবীতে তিনি বলেন: আমি তার কাছে দুর্ভাগ্য ও সৌভাগ্যের পথ স্পষ্ট করেছি। তাবারীও ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে একই বর্ণনা আনেন: পথ মানে দুর্ভাগ্য আর সৌভাগ্য। কুরতুবী ভাষার ব্যবহার নিয়েও একটি কথা লিখে রাখেন। আরবিতে বলা যায় হাদাইতুহুস সাবীল, হাদাইতুহু লিস সাবীল, আবার হাদাইতুহু ইলাস সাবীল। অর্থাৎ ক্রিয়াটি পথকে সরাসরি গ্রহণ করতে পারে, দুটি অব্যয়ের যেকোনোটির মাধ্যমেও পারে। ৭৬:৩ আয়াতে ক্রিয়া আর পথের মাঝে কিছু নেই, সরাসরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Showing, and What Follows",
          "bn": "দেখানো, তারপর যা আসে"
        },
        "p": [
          {
            "en": "The commentators who gloss hadaynahu as making plain are speaking of guidance as showing. On that reading the road was put in view, and the verb does not say who walks it. Al-Qurtubi records an opinion, under it is said, that names what lies beyond the showing. Hadaynahu means We guided him to right conduct: We made clear to him the path of tawhid by setting up the proofs for it. Then, if We create guidance in him, he is guided and believes; and if We forsake him, he disbelieves.",
            "bn": "যে তাফসীরকারেরা হাদাইনাহু-কে স্পষ্ট করে দেওয়া অর্থে নেন, তাঁরা হিদায়াত বলতে দেখিয়ে দেওয়া বোঝান। এ ব্যাখ্যায় রাস্তাটা চোখের সামনে রাখা হয়েছে, কিন্তু কে সে রাস্তায় হাঁটবে, ক্রিয়াটি তা বলে না। কুরতুবী 'বলা হয়' দিয়ে এমন একটি মত আনেন, যা দেখানোর পরের ধাপের কথা বলে। সে মতে হাদাইনাহু মানে আমি তাকে সঠিক পথের দিশা দিয়েছি, প্রমাণ দাঁড় করিয়ে তাওহীদের রাস্তা তার কাছে স্পষ্ট করেছি। তারপর আমি যদি তার মধ্যে হিদায়াত সৃষ্টি করি, সে হিদায়াত পায় ও ঈমান আনে। আর যদি তাকে সাহায্য না করে ছেড়ে দিই, সে কুফরি করে।"
          },
          {
            "en": "The same opinion gives an everyday comparison: it is as when you say, I have advised you; if you wish, accept, and if you wish, leave it. Imma shakiran, it adds, is like that, and al-Qurtubi closes with and Allah knows best. Ma'arif al-Qur'an states the human side directly: Allah sent Prophets and Books to show both ways, and man has been given a choice to adopt either. In these tafsirs the second step, being actually guided, appears in that recorded opinion; the verb itself speaks of the showing.",
            "bn": "একই মত দৈনন্দিন জীবনের একটি উপমাও দেয়: যেমন আপনি কাউকে বললেন, আমি তোমাকে উপদেশ দিয়েছি, চাইলে গ্রহণ করো, চাইলে ছেড়ে দাও। মতটি বলে, ইম্মা শাকিরান কথাটাও তেমনই। কুরতুবী শেষ করেন 'আল্লাহই ভালো জানেন' বলে। মাআরিফুল কুরআন মানুষের দিকটা সোজাসুজি বলে: দুটি পথ দেখাতে আল্লাহ নবী ও কিতাব পাঠিয়েছেন, আর যেকোনো একটি বেছে নেওয়ার স্বাধীনতা মানুষকে দেওয়া হয়েছে। এই তাফসীরগুলোতে দ্বিতীয় ধাপ, মানে সত্যিই হিদায়াত পাওয়া, আসে কেবল কুরতুবীর উদ্ধৃত ওই মতে। ক্রিয়াটি নিজে বলে দেখিয়ে দেওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Imma, and Imma",
          "bn": "ইম্মা, আর ইম্মা"
        },
        "p": [
          {
            "en": "The grammar of the second half divides the commentators. Ibn Kathir reads shakiran and kafuran as accusative because they are circumstantial (hal) to the pronoun him in hadaynahu; the implied sense, in his words, is that he is, in that, either wretched or happy. At-Tabari allows the same analysis as a second option. Imma and imma may carry one meaning, as in 9:106, either He will punish them or He will turn to them; the phrase is then a hal: We guided him to the way, either wretched or happy.",
            "bn": "আয়াতের দ্বিতীয় অংশের ব্যাকরণ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। ইবন কাসীরের মতে শাকিরান ও কাফূরান যবরযুক্ত, কারণ এ দুটি হাদাইনাহু-র 'তাকে' সর্বনামের অবস্থা (হাল) বোঝায়। তাঁর ভাষায় ভেতরের অর্থ হলো: সে এ অবস্থায় হয় দুর্ভাগা, নয় সৌভাগ্যবান। তাবারী দ্বিতীয় সম্ভাবনা হিসেবে একই বিশ্লেষণ মেনে নেন। তাঁর মতে দুটি ইম্মা একই অর্থ বহন করতে পারে, যেমন ৯:১০৬ আয়াতে: হয় তিনি তাদের শাস্তি দেবেন, নয়তো তাদের তওবা কবুল করবেন। তখন কথাটা হাল হয়ে দাঁড়ায়: আমি তাকে পথ দেখিয়েছি, হয় দুর্ভাগা অবস্থায়, নয় সৌভাগ্যবান অবস্থায়।"
          },
          {
            "en": "At-Tabari adds that some grammarians of Basra read it this way, comparing 19:75, either the punishment or the Hour, as though imma had not been said; they also allowed a fresh clause after it in the nominative. Readers of the abridged English Ibn Kathir will find This is his decree at this point. The Arabic word there is taqdiruhu, and in Ibn Kathir's sentence it introduces the implied wording of the construction he has just named; it is not a statement about decree.",
            "bn": "তাবারী জানান, বসরার কিছু ব্যাকরণবিদও এভাবে পড়তেন। তাঁরা তুলনা টানতেন ১৯:৭৫ আয়াতের সঙ্গে, যেখানে আছে: হয় শাস্তি, নয় কিয়ামত। সেখানে ইম্মা যেন উচ্চারিতই হয়নি, এমনভাবে বাক্যটি চলে। তাঁরা পরের অংশকে নতুন বাক্য ধরে পেশযুক্ত পড়ারও অনুমতি দিতেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি অনুবাদে এখানে লেখা আছে 'This is his decree', অর্থাৎ এটাই তার তাকদীর। কিন্তু আরবিতে শব্দটি তাকদীরুহু, আর ইবন কাসীরের বাক্যে সেটা সদ্য উল্লেখ করা ব্যাকরণগত গঠনের ভেতরের অর্থ খুলে দেয়। এটা তাকদীর বিষয়ে কোনো বক্তব্য নয়।"
          },
          {
            "en": "The other reading makes the sentence conditional. At-Tabari gives it first: We made clear to him the road to Paradise, if he gives thanks or disbelieves; on that sense imma and imma carry the meaning of a condition. Al-Qurtubi traces it to the grammarians of Kufa: the in of imma is conditional and the ma is added, and al-Farra' chose this. The Basrans did not allow it, he says, since a conditional in does not come before nouns unless a verb is understood after it. Al-Baghawi records the conditional reading under it is said.",
            "bn": "অন্য পাঠে বাক্যটি শর্তবাচক। তাবারী এটিকেই আগে আনেন: আমি তার কাছে জান্নাতের রাস্তা স্পষ্ট করেছি, সে শোকর করুক অথবা কুফরি করুক। এ অর্থে দুটি ইম্মা শর্তের মানে বহন করে। কুরতুবী এ মতকে কূফার ব্যাকরণবিদদের দিকে ফেরান। তাঁদের মতে ইম্মা-র 'ইন' শর্তবাচক, আর 'মা' অতিরিক্ত। ফাররা এ মতটিই বেছে নিয়েছিলেন। কুরতুবী বলেন, বসরীরা একে বৈধ মানেননি, কারণ শর্তের 'ইন' বিশেষ্যের আগে বসে না, যদি না তার পরে কোনো ক্রিয়া উহ্য থাকে। বাগাভীও 'বলা হয়' দিয়ে শর্তবাচক পাঠটি উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Person, or Two Parties",
          "bn": "একজন মানুষ, নাকি দুই দল"
        },
        "p": [
          {
            "en": "A second question sits beside the grammar: do the two words describe two possible states of the one guided person, or the two kinds into which people divide? The hal reading of Ibn Kathir and at-Tabari ties both words to the single him of the verse: the one shown the way is, in that, either wretched or happy. Al-Qurtubi keeps to the individual as well: whichever of the two he does, We have made it clear to him. Al-Baghawi glosses: either a believer, felicitous, or a disbeliever, wretched.",
            "bn": "ব্যাকরণের পাশেই আরেকটি প্রশ্ন আছে। শব্দ দুটি কি পথ-দেখানো একজন মানুষের সম্ভাব্য দুটি অবস্থার কথা বলে, নাকি মানুষ যে দুই ভাগে ভাগ হয়ে যায় তার কথা? ইবন কাসীর ও তাবারীর হাল-পাঠ দুটি শব্দকেই আয়াতের ওই এক 'তাকে'-র সঙ্গে বেঁধে দেয়: যাকে পথ দেখানো হয়েছে, সে এ অবস্থায় হয় দুর্ভাগা, নয় সৌভাগ্যবান। কুরতুবীও ব্যক্তির উপরই নজর রাখেন: দুটির যেটাই সে করুক, আমি তার কাছে তা স্পষ্ট করে দিয়েছি। বাগাভীর ব্যাখ্যা: হয় সৌভাগ্যবান মুমিন, নয় দুর্ভাগা কাফির।"
          },
          {
            "en": "As-Sa'di reads a division of humankind. After describing the two roads he says that people therefore split into two: a party grateful for Allah's blessing upon him, upholding the rights Allah laid on him; and a party ungrateful for that blessing, who was given blessings of religion and of the world, rejected them, disbelieved in his Lord, and took the road that leads to ruin. Ma'arif al-Qur'an likewise speaks of mankind falling into two groups. Both readings are held, and this article does not choose between them.",
            "bn": "সা'দী আয়াতে মানবজাতির বিভাজন দেখেন। দুই রাস্তার বর্ণনা দিয়ে তিনি বলেন, এর ফলে মানুষ দুই ভাগ হয়ে গেল। এক ভাগ নিজের উপর আল্লাহর নিয়ামতের শোকর আদায় করে, আল্লাহ তার উপর যে হকগুলো চাপিয়েছেন সেগুলো পালন করে। আরেক ভাগ সেই নিয়ামতের প্রতি অকৃতজ্ঞ। আল্লাহ তাকে দীন ও দুনিয়ার নিয়ামত দিয়েছিলেন, সে তা ফিরিয়ে দিয়েছে, নিজের রবের সঙ্গে কুফরি করেছে, আর ধ্বংসের রাস্তা ধরেছে। মাআরিফুল কুরআনও মানবজাতির দুই দলে ভাগ হওয়ার কথা বলে। দুটি পাঠই আলেমদের মধ্যে আছে, এ লেখা কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "Why is the counterpart of kafur here shakir, grateful, and not believer? The commentators answer by naming what the thanks or ingratitude is for. Qatadah, in at-Tabari, says: grateful for the blessings, or ungrateful for them. As-Sa'di's two parties are defined by Allah's blessing, accepted or rejected. Al-Muyassar joins the two vocabularies: either a believer who is grateful, or an ungrateful denier. Ma'arif al-Qur'an does the same: the first group appreciated Allah's bounties, gave thanks and believed; the other stayed ungrateful and disbelieved.",
            "bn": "এখানে কাফূরের বিপরীতে কেন শাকির, অর্থাৎ কৃতজ্ঞ, এল, মুমিন নয়? তাফসীরকারেরা এর জবাব দেন শোকর আর অকৃতজ্ঞতা কীসের জন্য, তা বলে দিয়ে। তাবারীতে কাতাদা বলেন: নিয়ামতের জন্য কৃতজ্ঞ, অথবা নিয়ামতের প্রতি অকৃতজ্ঞ। সা'দীর দুই দলের পরিচয়ও আল্লাহর নিয়ামত দিয়ে: কেউ তা গ্রহণ করে, কেউ ফিরিয়ে দেয়। মুয়াসসার দুই ধরনের শব্দকে এক করে: হয় কৃতজ্ঞ মুমিন, নয় অস্বীকারকারী অকৃতজ্ঞ। মাআরিফুল কুরআনও তা-ই করে। এক দল আল্লাহর নিয়ামতের কদর বুঝে শোকর করেছে ও ঈমান এনেছে, অন্য দল অকৃতজ্ঞ থেকে কুফরি করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shakir, Not Shakur",
          "bn": "শাকির, শাকূর নয়"
        },
        "p": [
          {
            "en": "The two words are not built on the same pattern. Kafur is an intensive form; shakir is the plain participle, where an intensive shakur was available. Al-Qurtubi asks why the verse pairs shakir with kafur, and not shakur with kafur, though the latter pair would match in intensity. He relays an answer from al-Mawardi: the pairing denies intensity in thanks and affirms it in ingratitude, because the thanks owed to Allah can never be fully paid, so intensity is withheld from it, and it is not withheld from ingratitude.",
            "bn": "শব্দ দুটি একই ছাঁচে গড়া নয়। কাফূর আধিক্যবাচক রূপ। শাকির সাধারণ কর্তৃবাচক রূপ, যদিও আধিক্যবাচক শাকূর ব্যবহার করা যেত। কুরতুবী প্রশ্ন তোলেন: আয়াতে শাকিরের সঙ্গে কাফূর কেন, শাকূরের সঙ্গে কাফূর কেন নয়, যখন দ্বিতীয় জোড়াটি তীব্রতায় সমান হতো? তিনি মাওয়ারদীর একটি জবাব উদ্ধৃত করেন। এই জোড়া শোকরের বেলায় আধিক্য নাকচ করে আর কুফরের বেলায় তা সাব্যস্ত করে। কারণ আল্লাহর শোকর কখনো পুরোপুরি আদায় করা যায় না, তাই শোকর থেকে আধিক্য সরিয়ে নেওয়া হয়েছে। কুফর থেকে তা সরানো হয়নি।"
          },
          {
            "en": "Al-Mawardi's last clause, as al-Qurtubi gives it, turns on proportion. A person's thanks is little, measured against the many blessings upon him; and his ingratitude is much, even when it is little, measured against the kindness shown to him. On that account a small ingratitude already earns the intensive word, while the fullest thanks a person can offer stays short of it. In the tafsirs fetched for this verse it is the only explanation of the contrast, and al-Qurtubi presents it as al-Mawardi's.",
            "bn": "কুরতুবীর বর্ণনায় মাওয়ারদীর শেষ কথাটি অনুপাত নিয়ে। মানুষের উপর নিয়ামত এত বেশি যে তার তুলনায় তার শোকর সামান্য। আর তার প্রতি যে অনুগ্রহ করা হয়েছে, তার তুলনায় তার কুফর সামান্য হলেও অনেক। এ হিসাবে ছোট্ট একটু অকৃতজ্ঞতাও আধিক্যবাচক শব্দের যোগ্য হয়ে যায়, অথচ মানুষ যত পূর্ণ শোকরই করুক, তা ওই শব্দ পর্যন্ত পৌঁছায় না। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোতে এই বৈপরীত্যের এটাই একমাত্র ব্যাখ্যা, আর কুরতুবী একে মাওয়ারদীর কথা হিসেবেই পেশ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Morning, a Sale",
          "bn": "প্রতি ভোরে বেচাকেনা"
        },
        "p": [
          {
            "en": "Ibn Kathir sets one hadith from the six collections beside his gloss either wretched or happy. Muslim records it in his Sahih from Abu Malik al-Ash'ari (RA). Ibn Kathir quotes only its last sentence, with the two outcomes in reverse order; Muslim's own wording is longer and is given here whole. He also cites a narration from Jabir that ends with the words of this verse, and two from Ahmad's Musnad; none is confirmed here, so they are left aside.",
            "bn": "ছয়টি হাদীসগ্রন্থের একটি থেকে ইবন কাসীর একটি হাদীস আনেন, তাঁর 'হয় দুর্ভাগা, নয় সৌভাগ্যবান' ব্যাখ্যার পাশে। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে আবু মালিক আশআরী (রাঃ) থেকে এটি বর্ণনা করেছেন। ইবন কাসীর শুধু শেষ বাক্যটি উদ্ধৃত করেন, তাও দুই পরিণতির ক্রম উল্টে। সহীহ মুসলিমের নিজস্ব ভাষ্য আরও দীর্ঘ, এখানে তা পুরোটাই দেওয়া হলো। তিনি জাবির (রাঃ) থেকে এমন একটি বর্ণনাও আনেন, যা শেষ হয় এই আয়াতের শব্দ দিয়েই, আর ইমাম আহমাদের মুসনাদ থেকে আনেন দুটি। এগুলোর কোনোটিই এখানে যাচাই করা হয়নি, তাই বাদ রাখা হলো।"
          },
          {
            "en": "The Messenger of Allah (ﷺ) said: \"Cleanliness is half of faith and al-Hamdu Lillah (all praise and gratitude is for Allah alone) fills the scale, and Subhan Allah (Glory be to Allah) and al-Hamdu Lillah fill up what is between the heavens and the earth, and prayer is a light, and charity is proof (of one's faith) and endurance is a brightness and the Holy Qur'an is a proof on your behalf or against you. All men go out early in the morning and sell themselves, thereby setting themselves free or destroying themselves.\" (Sahih Muslim 223)",
            "bn": "রাসূলুল্লাহ ﷺ বলেছেন: \"পবিত্রতা ঈমানের অর্ধেক। আলহামদুলিল্লাহ (সব প্রশংসা আল্লাহর) মীযান ভরে দেয়। সুবহানাল্লাহ (আল্লাহ পবিত্র) ও আলহামদুলিল্লাহ আসমান ও জমিনের মাঝখানের সবকিছু ভরে দেয়। নামাজ আলো, সদকা (একজন মানুষের ঈমানের) প্রমাণ, সবর দীপ্তি, আর কুরআন তোমার পক্ষে অথবা তোমার বিপক্ষে দলিল। প্রত্যেক মানুষ ভোরে বেরিয়ে পড়ে এবং নিজেকে বিক্রি করে। তারপর হয় নিজেকে মুক্ত করে, নয়তো ধ্বংস করে।\" (সহীহ মুসলিম, হাদীস ২২৩, আমাদের অনুবাদ)"
          },
          {
            "en": "The surah moves on at once. 76:4 names what is prepared for the disbelievers: chains, shackles and a blaze. As-Sa'di says the verses now give the state of the two parties at the recompense, and Ma'arif al-Qur'an notes that the disbelievers' end comes first. From 76:5 the righteous drink from a cup mixed with kafur; 76:12 to 76:22, and 76:25, are treated separately. The verse describes a condemned group by what it chose, and it licenses nothing against any living person or community.",
            "bn": "সূরাটি সঙ্গে সঙ্গে সামনে এগোয়। ৭৬:৪ আয়াত জানায় কাফিরদের জন্য কী প্রস্তুত: শেকল, বেড়ি আর জ্বলন্ত আগুন। সা'দী বলেন, এখান থেকে প্রতিদানের সময়ে দুই দলের অবস্থার কথা আসছে। মাআরিফুল কুরআন লক্ষ করে, আগে আসে কাফিরদের পরিণতি। ৭৬:৫ থেকে নেককারেরা কর্পুর মেশানো পানপাত্র থেকে পান করে। ৭৬:১২ থেকে ৭৬:২২ এবং ৭৬:২৫ নিয়ে আলাদা লেখা আছে। আয়াতটি একটি নিন্দিত দলকে বর্ণনা করে তাদের নিজেদের বেছে নেওয়া পথ দিয়ে। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      }
    ]
  },
  "76:4": {
    "sections": [
      {
        "h": {
          "en": "After Grateful or Ungrateful",
          "bn": "কৃতজ্ঞ নাকি অকৃতজ্ঞ, তার পরের কথা"
        },
        "p": [
          {
            "en": "Inna a'tadna lil-kafirina salasila wa aghlalan wa sa'ira: indeed, We have prepared for the disbelievers chains and shackles and a blaze. It is six words in Arabic, and it is a verse of warning. The verse before it, 76:3, ended on a pair of words, grateful and ungrateful, and the reflection there stays with that choice. Ibn Ashur says that such a pair makes listeners want to know what comes of each state. This sentence begins the answer.",
            "bn": "ইন্না আ'তাদনা লিল-কাফিরীনা সালাসিলা ওয়া আগলালাও ওয়া সাঈরা: নিশ্চয়ই আমি কাফিরদের জন্য প্রস্তুত করে রেখেছি শিকল, বেড়ি আর জ্বলন্ত আগুন। আরবিতে ছয়টি শব্দ, আর আয়াতটি সতর্কবাণীর। আগের আয়াত ৭৬:৩ শেষ হয়েছিল একজোড়া শব্দে: কৃতজ্ঞ আর অকৃতজ্ঞ। সেই বেছে নেওয়ার কথা আছে ওই আয়াতের আলোচনায়। ইবন আশূর বলেন, এমন জোড়া শুনলে শ্রোতার জানতে ইচ্ছা করে, কোন অবস্থার ফল কী। এই বাক্য থেকে তার জবাব শুরু।"
          },
          {
            "en": "At-Tabari keeps gratitude in view when he explains who is meant: those who were ungrateful for Our favour and went against Our command. Al-Qurtubi looks at both groups together. Allah, he says, gave duties to people of sound mind and enabled them to do what He commanded; then whoever disbelieves has punishment, and whoever affirms His oneness and gives thanks has reward. In his account the warning falls on people who had been given the means to do otherwise.",
            "bn": "কারা উদ্দেশ্য, তা বোঝাতে গিয়ে তাবারী শোকরের প্রসঙ্গটা ধরে রাখেন: যারা আমার নিয়ামতের অকৃতজ্ঞতা করেছে আর আমার আদেশের বিরুদ্ধে গেছে। কুরতুবী দুই দলকে একসঙ্গে দেখেন। তিনি বলেন, আল্লাহ বিবেকবান মানুষকে দায়িত্ব দিয়েছেন, আর যা আদেশ করেছেন তা করার সামর্থ্যও দিয়েছেন। এরপর যে কুফরি করে তার জন্য শাস্তি, আর যে তাওহীদ মানে ও শোকর করে তার জন্য সওয়াব। তাঁর বর্ণনায় এ সতর্কবাণী এমন লোকদের জন্য, অন্য পথে চলার সামর্থ্য যাদের দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Warning Speaks First",
          "bn": "সতর্কবাণী আগে কেন"
        },
        "p": [
          {
            "en": "In 76:3 the grateful are named first, yet the disbelievers are answered first. Several commentators ask why. Ibn Ashur's reason is nearness: the ungrateful were the last ones mentioned, so the sentence takes them up at once. Tantawi gives the same reason and adds another. The recompense of the disbelievers was to be stated in brief, he says, and that of the believers told in detail after it, so the short account goes ahead of the long one.",
            "bn": "৭৬:৩ আয়াতে আগে এসেছে কৃতজ্ঞ, অথচ জবাবে আগে এল কাফিরদের কথা। কেন, এ প্রশ্ন তুলেছেন কয়েকজন তাফসীরকার। ইবন আশূরের উত্তর হলো নৈকট্য: অকৃতজ্ঞের উল্লেখ ছিল সবার শেষে, তাই বাক্যটা সঙ্গে সঙ্গে তাকেই ধরেছে। তানতাবী একই কারণ দেখান, সঙ্গে আরেকটা যোগ করেন। তাঁর মতে কাফিরদের প্রতিফল বলা হবে সংক্ষেপে, আর মুমিনদেরটা তার পরে বিস্তারিত। তাই ছোট কথাটা আগে, লম্বাটা পরে।"
          },
          {
            "en": "Abu as-Su'ud offers further reasons, and al-Alusi's list is close to his. A warning is the weightier thing to mention and does more good. It is better for a speech to open and close with the believers. And their description is long, so placing it first might disturb the balance of the passage. He compares 3:106, where the brightened faces are named before the darkened ones, and the darkened are then spoken of first.",
            "bn": "আবুস সুঊদ আরও কিছু কারণ দেন, আলূসীর তালিকাও প্রায় একই। সতর্ক করার কথাটা বেশি জরুরি, উপকারও তাতে বেশি। কথার শুরু আর শেষ মুমিনদের দিয়ে হওয়াই সুন্দর। তা ছাড়া মুমিনদের বর্ণনা লম্বা, সেটা আগে আনলে গোটা অংশের ভারসাম্য নষ্ট হতে পারত। তিনি ৩:১০৬ আয়াতের সঙ্গে তুলনা করেন। সেখানে উজ্জ্বল মুখের নাম আসে কালো মুখের আগে, অথচ এরপর আগে বলা হয় কালো মুখের লোকদের কথা।"
          },
          {
            "en": "One of those reasons deserves a second look: the good a warning does. It can only do that good to someone who is still able to act on it. The proportions of the surah say something too, though this is our own observation and not a commentator's. The warning takes one verse. The account of the righteous, what they did and what they are given, runs from 76:5 to 76:22, a count the reflection on 76:5 also makes.",
            "bn": "এর মধ্যে একটা কারণের দিকে আবার তাকানো যাক: সতর্কবাণীর উপকার। সে উপকার শুধু তারই হতে পারে, যার এখনো কিছু করার সুযোগ আছে। সূরার মাপটাও কিছু বলে, যদিও এটা আমাদের নিজেদের পর্যবেক্ষণ, কোনো তাফসীরকারের কথা নয়। সতর্কবাণী নিয়েছে একটিমাত্র আয়াত। আর নেককারেরা কী করেছে এবং কী পাবে, সে বর্ণনা চলেছে ৭৬:৫ থেকে ৭৬:২২ পর্যন্ত; ৭৬:৫-এর আলোচনাতেও এ হিসাব আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prepared, and Said With Stress",
          "bn": "প্রস্তুত, আর জোর দিয়ে বলা"
        },
        "p": [
          {
            "en": "A'tadna means We have made ready. Ar-Razi explains the verb through the word 'atid: a thing is prepared so that it is at hand whenever it is needed, and he cites 50:23, where the same word is used. Ibn Ashur looks at the spelling. The scholars of the language, he says, did not settle whether the root has two d's, as in a'adda, or a t and a d; he thinks it more likely that these are two verbs from two dialects. The surah's last verse, 76:31, uses a'adda.",
            "bn": "আ'তাদনা মানে আমি প্রস্তুত করে রেখেছি। রাযী ক্রিয়াটি বোঝান 'আতীদ' শব্দ দিয়ে: জিনিসটা এমনভাবে তৈরি রাখা, যেন দরকার হলেই হাতের কাছে পাওয়া যায়। প্রমাণ হিসেবে তিনি আনেন ৫০:২৩, যেখানে এই শব্দটিই আছে। ইবন আশূর নজর দেন বানানে। তিনি বলেন, ধাতুতে 'আআদ্দা'র মতো দুটি দাল, নাকি একটি তা ও একটি দাল, ভাষাবিদেরা তার মীমাংসা করেননি। তাঁর কাছে বেশি সম্ভাব্য হলো, এ দুটি দুই অঞ্চলের ভাষা থেকে আসা দুটি আলাদা ক্রিয়া। সূরার শেষ আয়াত ৭৬:৩১-এ আছে 'আআদ্দা'।"
          },
          {
            "en": "The sentence opens with inna, indeed. Ibn Ashur hears dread in that stress: whoever threatens and then emphasises it has let it be known that the threat will not be relaxed. The verb is in the past tense, and ar-Razi reports a discussion about that. Scholars on his side took it as evidence that the Fire, with its chains, has already been created. A scholar he calls al-Qadi replied that a threat so certain is spoken of as if it were there. Ar-Razi answers that the plain sense is not left without need. We report the exchange and give no verdict on it.",
            "bn": "বাক্যের শুরু 'ইন্না' দিয়ে, মানে নিশ্চয়ই। এই জোরের ভেতরে ইবন আশূর ভয় জাগানোর সুর শোনেন: যে হুঁশিয়ারি দেয়, তারপর তা জোর দিয়ে বলে, সে জানিয়ে দেয় যে এতে কোনো ছাড় নেই। ক্রিয়াটি অতীত কালের, আর তা নিয়ে এক আলোচনা শোনান রাযী। তাঁর পক্ষের আলিমেরা একে প্রমাণ ধরেছেন যে শিকলসহ জাহান্নাম আগেই সৃষ্টি হয়ে আছে। যাঁকে তিনি 'কাযী' বলেন, তাঁর জবাব: এত নিশ্চিত হুঁশিয়ারির কথা এমনভাবে বলা হয়, যেন তা সামনেই আছে। রাযী উত্তর দেন, একান্ত প্রয়োজন না হলে সরাসরি অর্থ থেকে সরে আসা হয় না। আমরা আলোচনাটা শুধু জানালাম, কোনো রায় দিলাম না।"
          }
        ]
      },
      {
        "h": {
          "en": "Chains, Shackles and Blaze, Briefly",
          "bn": "শিকল, বেড়ি, আগুন: অল্প কথায়"
        },
        "p": [
          {
            "en": "Salasil is the plural of silsila, a chain. The commentators do not all say the same about where it goes. The Muyassar speaks of the feet. Muqatil, as Ibn al-Jawzi relays him, puts the chains on the necks and the shackles on the hands. Tantawi says that people are led by them. At-Tabari says only that they are held fast with them. Al-Qurtubi recalls the length given in 69:32, which has its own reflection.",
            "bn": "সালাসিল হলো সিলসিলার বহুবচন, মানে শিকল। শিকল কোথায় পরানো হবে, সে ব্যাপারে তাফসীরকারদের কথা এক নয়। মুয়াসসার বলে পায়ের কথা। ইবনুল জাওযীর উদ্ধৃতিতে মুকাতিল বলেন, শিকল গলায় আর বেড়ি হাতে। তানতাবীর মতে শিকল দিয়ে তাদের চালিয়ে নেওয়া হবে। তাবারী শুধু বলেন, তা দিয়ে শক্ত করে বাঁধা হবে। কুরতুবী মনে করিয়ে দেন ৬৯:৩২ আয়াতে বলা দৈর্ঘ্যের কথা, সে আয়াতের আলাদা আলোচনা আছে।"
          },
          {
            "en": "Aghlal is the plural of ghull. At-Tabari, and several commentators after him, explain it as what ties the hands up to the neck. Ibn Ashur describes a large iron ring set on the neck, with the chain attached to it, and he reads 40:71 beside this verse, as Ibn Kathir does. The reflections on 13:5 and 36:8 say more about the word. Sa'ir is a fire that has been kindled; Ibn Ashur says it began as a description, a fire fed with more fuel, and then became a name for Hell.",
            "bn": "আগলাল হলো গুল্ল-এর বহুবচন। তাবারী আর তাঁর পরের কয়েকজন তাফসীরকারের ব্যাখ্যায় এ এমন বাঁধন, যা হাতকে গলার সঙ্গে বেঁধে রাখে। ইবন আশূর বর্ণনা দেন গলায় পরানো লোহার বড় এক বেষ্টনীর, যার সঙ্গে শিকল জোড়া থাকে। এ আয়াতের পাশে তিনি ৪০:৭১ রেখে পড়েন, ইবন কাসীরও তা-ই করেন। শব্দটি নিয়ে আরও কথা আছে ১৩:৫ ও ৩৬:৮-এর আলোচনায়। সাঈর মানে জ্বালিয়ে তোলা আগুন। ইবন আশূর বলেন, শুরুতে এটি ছিল বিশেষণ, জ্বালানি দিয়ে বাড়ানো আগুন; পরে তা জাহান্নামের নাম হয়ে গেছে।"
          },
          {
            "en": "As-Sa'di goes on to quote 4:56 and says plainly that the punishment of those he is describing has no end. We pass on his words and add no picture to them. The verse itself is sparing. It names three things and then leaves the subject. A reader who feels its weight from those three words has heard it properly, and nothing is gained by imagining more.",
            "bn": "সা'দী এরপর ৪:৫৬ উদ্ধৃত করেন আর সোজাসুজি বলেন, যাদের কথা তিনি বলছেন তাদের এ শাস্তির শেষ নেই। তাঁর কথাটা আমরা পৌঁছে দিলাম, তাতে নিজেদের কোনো ছবি যোগ করলাম না। আয়াতটি নিজেই সংযত। তিনটি জিনিসের নাম বলে, তারপর প্রসঙ্গ ছেড়ে দেয়। এই তিন শব্দেই যিনি কথাটার ভার টের পান, তিনি ঠিকমতোই শুনেছেন। এর বেশি কল্পনা করে কোনো লাভ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Salasila, or Salasilan",
          "bn": "সালাসিলা, নাকি সালাসিলান"
        },
        "p": [
          {
            "en": "The first of the three nouns is recited in two ways. Al-Qurtubi lists Nafi', al-Kisa'i, Abu Bakr from 'Asim and Hisham from Ibn 'Amir as reading salasilan, with tanwin, when they join it to the next word; Ibn Ashur adds Abu Ja'far. The rest read salasila, without it. On Ibn 'Amir the books are not at one: al-Baghawi and Ibn al-Jawzi list him among those who leave the tanwin out, and al-Alusi reports the same of Hisham's transmission from him. We leave that difference as it stands.",
            "bn": "তিনটি শব্দের প্রথমটি দুইভাবে তিলাওয়াত হয়। কুরতুবীর তালিকায় নাফি, কিসাঈ, আসিম থেকে আবু বকর আর ইবন আমির থেকে হিশাম পরের শব্দের সঙ্গে মিলিয়ে পড়ার সময় তানবীনসহ পড়েন 'সালাসিলান'। ইবন আশূর এঁদের সঙ্গে আবু জা'ফরের নাম যোগ করেন। বাকিরা তানবীন ছাড়া পড়েন 'সালাসিলা'। ইবন আমিরের বেলায় বইগুলোর বর্ণনা এক নয়। বাগাভী ও ইবনুল জাওযী তাঁকে রাখেন তানবীন ছাড়া পড়া কারীদের মধ্যে, আর তাঁর থেকে হিশামের বর্ণনা নিয়ে আলূসীও একই কথা জানান। এ অমিল আমরা যেমন আছে তেমনই রেখে দিলাম।"
          },
          {
            "en": "How each reader stops on the word is a further matter, with a final alif or without it, and the commentaries do not all report it alike. They do speak of the written form. Ibn Ashur says that every copy of the mushaf sent out to the cities had an alif after the second lam. Al-Qurtubi relays from Abu 'Ubayd that he saw the word written with that alif in the mushaf of 'Uthman (RA), and that he chose the tanwin in keeping with the script.",
            "bn": "শব্দটিতে এসে কোন কারী কীভাবে থামেন, শেষে আলিফসহ নাকি আলিফ ছাড়া, সেটা আরেক প্রশ্ন। সব তাফসীরে তার বর্ণনা এক রকম নয়। লেখার রূপ নিয়েও তাঁরা কথা বলেন। ইবন আশূর জানান, বিভিন্ন শহরে পাঠানো মুসহাফের প্রতিটি কপিতে দ্বিতীয় লামের পরে আলিফ ছিল। আবু উবাইদ থেকে কুরতুবী বর্ণনা করেন, তিনি উসমান (রাঃ)-এর মুসহাফে শব্দটি ওই আলিফসহ লেখা দেখেছেন, আর লিপির সঙ্গে মিল রেখে তানবীনের পাঠ বেছে নিয়েছেন।"
          },
          {
            "en": "A plural of this shape does not normally take tanwin, so the scholars explain why it does here. Al-Akhfash, in al-Qurtubi, relates that some Arabs gave tanwin to nearly every word that usually goes without it. Ibn Ashur, Abu as-Su'ud and al-Alusi hear the word matching its neighbours, aghlalan and sa'iran. Ibn Ashur then reminds the reader that the readings are transmissions that were heard. None of the commentaries read here draws a different meaning from the two, and neither is preferred on this page.",
            "bn": "এই গড়নের বহুবচনে সাধারণত তানবীন হয় না। এখানে কেন হলো, আলিমেরা তা বুঝিয়ে দেন। কুরতুবীর উদ্ধৃতিতে আখফাশ জানান, যেসব শব্দে সাধারণত তানবীন হয় না, কিছু আরব তার প্রায় সবগুলোতেই তানবীন দিত। ইবন আশূর, আবুস সুঊদ ও আলূসীর কানে শব্দটি মিলে যায় পাশের দুই শব্দ 'আগলালান' ও 'সাঈরান'-এর সঙ্গে। ইবন আশূর এরপর মনে করিয়ে দেন, কিরাআত হলো শুনে শুনে বর্ণিত হয়ে আসা পাঠ। এখানে পড়া কোনো তাফসীর দুই পাঠ থেকে আলাদা অর্থ বের করে না, আর এ লেখাও কোনোটিকে এগিয়ে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not for Fear of Escape",
          "bn": "পালানোর ভয়ে বাঁধা নয়"
        },
        "p": [
          {
            "en": "Why would anyone in the Fire need to be shackled? Al-Qurtubi brings an answer from al-Hasan. The shackles were not put on the necks of its people because they had been too much for their Lord to hold; they were put there to humble them. Tantawi says the same of the hands gathered to the necks: it is by way of abasement. On this explanation nobody there is being kept from getting away, for no one could.",
            "bn": "জাহান্নামে কাউকে আবার বেড়ি পরানোর দরকার কী? হাসানের একটি উত্তর আনেন কুরতুবী। জাহান্নামের লোকদের গলায় বেড়ি এ জন্য পরানো হয়নি যে তাদের ধরে রাখা তাদের রবের সাধ্যের বাইরে ছিল। পরানো হয়েছে তাদের অপদস্থ করতে। গলার সঙ্গে হাত বেঁধে রাখার ব্যাপারে তানতাবীও একই কথা বলেন: এ তাদের লাঞ্ছিত করার জন্য। এই ব্যাখ্যায় পালানো ঠেকানোর কোনো প্রশ্ন নেই, কারণ পালানোর সাধ্যই কারও নেই।"
          },
          {
            "en": "Who are they? As-Sa'di describes them by what they did: they disbelieved in Allah, denied His messengers and were bold in disobeying Him. Abu as-Su'ud ties them back to the verse before. They are those individuals, he says, out of the human beings whom We guided to the way. So the people of this verse are not strangers to guidance in his reading. The road had been shown to them as it was shown to the grateful.",
            "bn": "এরা কারা? সা'দী তাদের পরিচয় দেন কাজ দিয়ে: তারা আল্লাহকে অস্বীকার করেছে, তাঁর রাসূলদের মিথ্যা বলেছে, আর গুনাহের কাজে দুঃসাহস দেখিয়েছে। আবুস সুঊদ তাদের জুড়ে দেন আগের আয়াতের সঙ্গে। তাঁর ভাষায়, যে মানুষকে আমি পথ দেখিয়েছি, এরা তাদেরই মধ্যকার লোক। তাঁর পাঠে তাই এ আয়াতের লোকেরা হিদায়াতের খবর না পাওয়া কেউ নয়। কৃতজ্ঞদের যেমন পথ দেখানো হয়েছিল, এদেরও তেমনি।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of what Allah has prepared for the Hereafter, and the judgement is His. It licenses nothing against any living person or community. It is no model for how people may treat a prisoner or an opponent, and it gives no one leave to say that a neighbour, a relative or a people will end here. How a living person will meet Allah is not known to us, and that includes ourselves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আখিরাতের জন্য আল্লাহ যা প্রস্তুত রেখেছেন, আয়াতটি সে কথা বলে, আর বিচার তাঁরই হাতে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। বন্দি বা প্রতিপক্ষের সঙ্গে কেমন আচরণ করা যাবে, এ তার নমুনাও নয়। কোনো প্রতিবেশী, আত্মীয় বা জাতির পরিণতি এটাই হবে, এমন কথা বলার অধিকারও কাউকে দেয় না। জীবিত কেউ কোন অবস্থায় আল্লাহর সামনে দাঁড়াবে, তা আমরা জানি না, নিজেদের বেলায়ও না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Hands Are Free",
          "bn": "হাত দুটো যতদিন খোলা"
        },
        "p": [
          {
            "en": "Under the word aghlal al-Qurtubi places a saying of the Companion Abu ad-Darda' (RA), through Jubayr ibn Nufayr. He used to say: \"Raise these hands to Allah, glorious is His praise, before they are shackled with the shackles\" (our translation). Al-Qurtubi names no book for it and says nothing about its strength. It is a Companion's advice, not presented as a hadith, and we prove nothing by it. None of the commentaries read here explains this verse by a hadith of the Prophet ﷺ or gives an occasion for its revelation.",
            "bn": "আগলাল শব্দের আলোচনায় কুরতুবী সাহাবী আবুদ দারদা (রাঃ)-এর একটি কথা এনেছেন, জুবাইর ইবন নুফাইরের সূত্রে। তিনি বলতেন: \"বেড়িতে বাঁধা পড়ার আগেই এই হাতগুলো আল্লাহর দিকে তোলো, মহান তাঁর প্রশংসা।\" (আমাদের অনুবাদ) কথাটা কোন বইয়ে আছে, কুরতুবী তা জানাননি, বর্ণনাটি কতটা মজবুত তাও বলেননি। এটি একজন সাহাবীর নসিহত, হাদীস হিসেবে পেশ করা হয়নি, আর আমরা এ দিয়ে কিছু প্রমাণও করছি না। এখানে পড়া কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস দিয়ে এ আয়াতের ব্যাখ্যা করেনি, নাযিলের কোনো উপলক্ষও জানায়নি।"
          },
          {
            "en": "His sentence turns the verse from a picture into a use of time. The hands it mentions are the ones we have now, and they can still be lifted in prayer. They can be opened as well. This next link is ours: 17:29 uses a word from the same root for a miser, whose hand is chained to his neck, and four verses after this one, in 76:8, the righteous give food to the needy, the orphan and the captive. A hand that gives today is already out of one kind of shackle.",
            "bn": "তাঁর এই একটা বাক্যে আয়াতটা আর শুধু ছবি থাকে না, হয়ে ওঠে সময় কাজে লাগানোর তাগিদ। যে হাতের কথা তিনি বলছেন, সে তো আমাদের আজকের হাত, দোয়ায় এখনো তোলা যায়। খুলেও দেওয়া যায়। পরের যোগসূত্রটা আমাদের নিজেদের। ১৭:২৯ আয়াতে কৃপণের হাতকে বলা হয়েছে গলার সঙ্গে বাঁধা, শব্দটি এসেছে একই ধাতু থেকে। আর এর চারটি আয়াত পরে, ৭৬:৮-এ, নেককারেরা মিসকীন, ইয়াতীম আর বন্দিকে খাবার দেয়। যে হাত আজ দিতে পারে, এক ধরনের বেড়ি থেকে সে এখনই মুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "For a Reader Who Is Afraid",
          "bn": "যে পাঠক ভয় পেয়েছেন, তাঁর জন্য"
        },
        "p": [
          {
            "en": "If this verse frightens you, look at what stands on either side of it. Before it is 76:3: We guided him to the way. After it is 76:5, where the righteous drink from a cup, and the reflection there takes up that gift. Ma'arif al-Qur'an marks the turn with the words on the other hand, and speaks of huge bounties. Fear that makes a person look for the way again is doing what a warning is for.",
            "bn": "এ আয়াত পড়ে ভয় লাগলে দুই পাশে কী আছে, একবার দেখুন। আগে আছে ৭৬:৩: আমি তাকে পথ দেখিয়ে দিয়েছি। পরে আছে ৭৬:৫, সেখানে নেককারেরা পেয়ালা থেকে পান করছে, আর সে নিয়ামতের কথা আছে ওই আয়াতের আলোচনায়। মাআরিফুল কুরআন মোড়টা ধরিয়ে দেয় 'অন্যদিকে' বলে, তারপর জানায় বিশাল সব নিয়ামতের কথা। যে ভয় মানুষকে আবার পথ খুঁজতে পাঠায়, সে ভয় সতর্কবাণীর কাজটাই করছে।"
          },
          {
            "en": "A general narration, not tied to this verse, keeps fear and hope together. In Sahih al-Bukhari (6469), from Abu Hurayra (RA), the Prophet ﷺ tells of mercy made in a hundred parts, ninety-nine of them kept with Allah, and says that even a disbeliever who knew all the mercy with Allah would not give up on Paradise, while a believer who knew all the punishment with Him would not feel safe from the Fire. The reflection on 15:49 gives it more fully. Neither half of it lets anyone settle their own end in advance, so your fear is a reason to turn to Him and not a verdict on you.",
            "bn": "ভয় আর আশা দুটোকে একসঙ্গে ধরে রাখে একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ বুখারীতে (৬৪৬৯) আবু হুরায়রা (রাঃ)-এর বর্ণনায় নবী ﷺ জানান, রহমতকে একশ ভাগ করা হয়েছে, তার নিরানব্বই ভাগ আল্লাহ নিজের কাছে রেখেছেন। তিনি বলেন, আল্লাহর কাছে কত রহমত আছে তার সবটা জানলে কাফিরও জান্নাতের আশা ছাড়ত না, আর তাঁর কাছে কত শাস্তি আছে তার সবটা জানলে মুমিনও নিজেকে আগুন থেকে নিরাপদ ভাবত না। ১৫:৪৯-এর আলোচনায় হাদীসটি আরও বিস্তারিত আছে। আগেভাগে নিজের পরিণতি ধরে নেওয়ার সুযোগ এ হাদীসের কোনো অংশেই নেই। তাই আপনার ভয় তাঁর দিকে ফেরার কারণ, আপনার ব্যাপারে কোনো রায় নয়।"
          },
          {
            "en": "So the verse can be used tonight in a small way. Name one favour and thank Allah for it aloud, since the surah set gratitude against its opposite just before this. Raise both hands and ask Him to forgive a particular thing and to keep you on the way He showed. Then give something, even a plate of food, without waiting for thanks, as 76:9 describes. None of this is hard, and all of it belongs to people whose hands are still free.",
            "bn": "আজ রাতেই ছোট করে এ আয়াত কাজে লাগানো যায়। একটা নিয়ামতের নাম ধরে মুখে আল্লাহর শোকর করুন, কারণ ঠিক এর আগেই সূরা শোকর আর অকৃতজ্ঞতাকে মুখোমুখি রেখেছে। দুই হাত তুলে নির্দিষ্ট একটা গুনাহের মাফ চান, আর চান তাঁর দেখানো পথে টিকে থাকার তাওফিক। তারপর কাউকে কিছু দিন, এক থালা খাবার হলেও, ধন্যবাদের অপেক্ষা না করে, যেমনটা ৭৬:৯ আয়াতে আছে। এর কোনোটাই কঠিন নয়, আর সবটাই তাদের জন্য, যাদের হাত এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "76:5": {
    "sections": [
      {
        "h": {
          "en": "From the Blaze to the Cup",
          "bn": "আগুনের পরেই পেয়ালা"
        },
        "p": [
          {
            "en": "Inna al-abrara yashrabuna min ka'sin kana mizajuha kafura: indeed the righteous will drink from a cup whose mixture is kafur. The verse stands directly after 76:4, where Allah says He has prepared chains, shackles and a blaze for the disbelievers. Ibn Kathir marks the hinge in a single clause: having mentioned the blaze He prepared for those wretched ones, He then said this. 76:3 had already named the two outcomes, grateful or ungrateful. Count the verses that follow: one for the first end, and from here to 76:22 for the second.",
            "bn": "ইন্নাল আবরারা ইয়াশরাবূনা মিন কা'সিন কানা মিযাজুহা কাফূরা: নিশ্চয়ই নেককারেরা এমন পেয়ালা থেকে পান করবে, যার মিশ্রণ কাফূর। আয়াতটি এসেছে ঠিক ৭৬:৪-এর পরে। সেখানে আল্লাহ বলছেন, কাফিরদের জন্য তিনি শেকল, বেড়ি আর জ্বলন্ত আগুন প্রস্তুত রেখেছেন। ইবন কাসীর এক বাক্যে মোড়টা দেখিয়ে দেন: ওই হতভাগাদের জন্য প্রস্তুত আগুনের কথা বলার পর তিনি এ কথা বললেন। ৭৬:৩ আগেই দুই পরিণতির নাম বলে দিয়েছে: কৃতজ্ঞ, নয়তো অকৃতজ্ঞ। এবার আয়াত গুনে দেখুন। প্রথম পরিণতির জন্য একটি আয়াত, আর দ্বিতীয়টির জন্য এখান থেকে ৭৬:২২ পর্যন্ত।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the order the same way: after the punishment of the disbelievers come great bounties for the believers and the righteous, and among them drinks are mentioned first. The Muyassar gives the plain sense: the people of obedience and sincerity, who render Allah His due, will drink on the Day of Resurrection from a cup of wine mixed with the finest of fragrances, the water of kafur. 76:4 states what awaits those who reject; it names no living person and licenses nothing against anyone.",
            "bn": "মাআরিফুল কুরআনও ক্রমটা এভাবেই পড়ে। কাফিরদের শাস্তির পর আসে মুমিন ও নেককারদের জন্য বিশাল নিয়ামতের কথা, আর তার মধ্যে প্রথমে পানীয়। মুয়াসসার সোজা অর্থটা দেয়: আনুগত্য ও ইখলাসের লোকেরা, যারা আল্লাহর হক আদায় করে, কিয়ামতের দিন এমন পেয়ালা থেকে পান করবে, যাতে আছে শ্রেষ্ঠ সুগন্ধে মেশানো শরাব, আর সেই সুগন্ধ কাফূরের পানি। ৭৬:৪ জানায় অস্বীকারকারীদের জন্য কী অপেক্ষা করছে। কোনো জীবিত মানুষের নাম সেখানে নেই, কারও বিরুদ্ধে কিছু করার অনুমতিও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Abrar, Defined by Obedience",
          "bn": "আবরার: আনুগত্যে যাদের পরিচয়"
        },
        "p": [
          {
            "en": "Who are al-abrar? At-Tabari answers with deeds: those who were dutiful through obeying their Lord, in performing what He made obligatory and avoiding disobedience to Him. Al-Baghawi says they are the believers truthful in their faith and obedient to their Lord. He also gives the grammar. The singular may be baarr, on the pattern of shahid and ashhad or nasir and ansar, or barr, on the pattern of nahr and anhar. Either way the word names a settled quality.",
            "bn": "আবরার কারা? তাবারী উত্তর দেন আমল দিয়ে: যারা রবের আনুগত্যের মাধ্যমে সদাচারী হয়েছে, তাঁর ফরজগুলো আদায় করেছে আর তাঁর নাফরমানি থেকে দূরে থেকেছে। বাগাভী বলেন, তারা সেই মুমিনেরা, যারা ঈমানে সত্যবাদী আর রবের অনুগত। ব্যাকরণটাও তিনি জানান। একবচন হতে পারে আলিফসহ 'বার্‌র', যেমন শাহিদ থেকে আশহাদ বা নাসির থেকে আনসার। আবার হতে পারে আলিফ ছাড়া 'বার্‌র', যেমন নাহর থেকে আনহার। যে রূপেই হোক, শব্দটা এক স্থায়ী গুণের নাম।"
          },
          {
            "en": "Al-Qurtubi opens with a short definition: the abrar are the people of truthfulness, and the barr is the one who carries out Allah's command. He adds, as something said, that the barr is the one who affirms Allah's oneness. Then he quotes al-Jawhari's Sihah: one says that a man yabirru his Creator, meaning he obeys Him, and that a mother is barra to her child. One root holds both duty to the Creator and a mother's tenderness.",
            "bn": "কুরতুবী শুরু করেন ছোট্ট এক সংজ্ঞা দিয়ে: আবরার হলো সত্যবাদীরা, আর বার্‌র সেই ব্যক্তি, যে আল্লাহর হুকুম পালন করে। তিনি 'বলা হয়' বলে আরেকটি মতও আনেন: বার্‌র মানে তাওহীদে বিশ্বাসী। তারপর জাওহারীর সিহাহ থেকে উদ্ধৃত করেন। আরবরা বলে, অমুক তার স্রষ্টার প্রতি 'ইয়াবিররু', মানে সে তাঁর আনুগত্য করে। আবার বলে, মা তার সন্তানের প্রতি 'বার্‌রা', মানে স্নেহময়ী। একই ধাতুতে ধরা আছে স্রষ্টার প্রতি দায়িত্ব আর মায়ের মমতা।"
          },
          {
            "en": "Qatadah, in al-Qurtubi's record, ties the name to what comes next: the abrar are those who render Allah His due and fulfil the vow. That second phrase is the wording of 76:7, which begins the surah's account of what these people did. Those deeds have their own verses and are not retold here; this one gives them only a name and a drink.",
            "bn": "কুরতুবীর বর্ণনায় কাতাদা সামনের কথার সঙ্গে এর যোগ দেখিয়ে দেন: আবরার তারা, যারা আল্লাহর হক আদায় করে আর মানত পূর্ণ করে। শেষ অংশটা হুবহু ৭৬:৭-এর ভাষা। সেখান থেকেই সূরা শুরু করে এই মানুষগুলোর কাজের বিবরণ। সেসব আমলের জন্য আলাদা আয়াত আছে, এখানে তার পুনরাবৃত্তি নেই। এ আয়াত তাদের দেয় শুধু একটা নাম আর একটা পানীয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even an Ant Harmed",
          "bn": "একটা পিঁপড়াও কষ্ট পায় না"
        },
        "p": [
          {
            "en": "As-Sa'di describes al-abrar from the inside out. They are those whose hearts became barr through what filled them: love of Allah, knowledge of Him, and beautiful character. Because the hearts were so, the limbs became so as well, and they put them to work in deeds of birr. In his definition goodness is first a condition of the heart, and the visible acts are what that condition produces.",
            "bn": "সা'দী আবরারের বর্ণনা দেন ভেতর থেকে বাইরের দিকে। তারা সেই মানুষ, যাদের অন্তর নেককার হয়েছে ভেতরে যা ছিল তার কারণে: আল্লাহর ভালোবাসা, তাঁর পরিচয়, আর সুন্দর চরিত্র। অন্তর এমন হওয়ায় অঙ্গপ্রত্যঙ্গও নেককার হয়েছে, আর তারা সেগুলোকে খাটিয়েছে নেক আমলে। তাঁর সংজ্ঞায় ভালো হওয়া আগে অন্তরের অবস্থা। চোখে পড়া আমলগুলো সেই অবস্থারই ফল।"
          },
          {
            "en": "Al-Qurtubi gathers sayings that push the word outward. Al-Hasan said: the barr is the one who does not harm even the dharr, the smallest ants. Al-Qurtubi also relays two reports ascribed to the Prophet ﷺ on why they are called abrar, one of them through Ibn 'Umar (RA). He names no collector and no chain for either report, so their wording is not quoted, and this page sets them aside and keeps al-Hasan's line as al-Hasan's own.",
            "bn": "কুরতুবী এমন কিছু উক্তি জড়ো করেন, যা শব্দটাকে বাইরের দিকে ছড়িয়ে দেয়। হাসান বলেছেন: বার্‌র সেই ব্যক্তি, যে ক্ষুদ্রতম পিঁপড়াকেও কষ্ট দেয় না। কেন তাদের আবরার বলা হয়, সে বিষয়ে কুরতুবী নবী ﷺ-এর নামে দুটি বর্ণনাও আনেন, তার একটি ইবন উমর (রাঃ) থেকে। দুটো বর্ণনার কোনোটির সংগ্রাহক বা সনদ তিনি উল্লেখ করেননি। তাই সেগুলোর শব্দ উদ্ধৃত করা হলো না, এ লেখা সেগুলোর উপর ভর করে না। হাসানের কথাটা থাকছে হাসানেরই কথা হিসেবে।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a sound hadith to 76:5 itself. A general narration on the same word is in Sahih Muslim (2553), not tied to this verse by any of them. An-Nawwas ibn Sam'an (RA) asked the Messenger of Allah ﷺ about birr and sin. In the answer birr is good character, and sin is what troubles the heart and what one would not want people to know; the reflection on 20:60 gives the wording. The hadith sits close to as-Sa'di's emphasis on character.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই ৭৬:৫-এর সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি। একই শব্দ নিয়ে একটি সাধারণ বর্ণনা আছে সহীহ মুসলিমে (২৫৫৩), যা তাঁদের কেউ এ আয়াতের সঙ্গে জোড়েননি। নাওয়াস ইবন সাম'আন (রাঃ) রাসূলুল্লাহ ﷺ-কে নেকি ও গুনাহ সম্পর্কে জিজ্ঞেস করেছিলেন। উত্তরে নেকিকে বলা হয়েছে উত্তম চরিত্র। আর গুনাহ তা, যা মনে অস্বস্তি জাগায় এবং মানুষ জানুক, তা কেউ চায় না। হাদীসের শব্দগুলো আছে ২০:৬০-এর প্রবন্ধে। চরিত্রের উপর সা'দীর জোরের সঙ্গে এ হাদীসের মিল স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ka's Is Never Empty",
          "bn": "কা'স কখনো খালি নয়"
        },
        "p": [
          {
            "en": "Yashrabuna min ka'sin: they drink from a cup. At-Tabari defines a ka's as any vessel that has drink in it. Al-Qurtubi tightens the definition: in the language, a ka's is a vessel containing drink, and when there is no drink in it, it is not called a ka's. He cites a line from 'Amr ibn Kulthum to show the usage. The word itself, then, already holds something to drink. Ibn 'Abbas, in al-Qurtubi's report, said that what is meant is wine.",
            "bn": "ইয়াশরাবূনা মিন কা'স: তারা পেয়ালা থেকে পান করবে। তাবারীর সংজ্ঞায় কা'স হলো এমন যেকোনো পাত্র, যাতে পানীয় আছে। কুরতুবী সংজ্ঞাটা আরও আঁটসাঁট করেন। ভাষার দিক থেকে কা'স সেই পাত্র, যাতে পানীয় আছে। পানীয় না থাকলে তাকে কা'স বলা হয় না। প্রয়োগ দেখাতে তিনি আমর ইবন কুলসূমের একটি পঙক্তি আনেন। মানে শব্দটার ভেতরেই পান করার জিনিস ধরা আছে। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন, এখানে উদ্দেশ্য শরাব।"
          },
          {
            "en": "As-Sa'di reads it the same way: a delicious drink of wine that has been mixed with kafur, blended with it to cool it and break its sharpness. Kana mizajuha: its mixture was. Al-Qurtubi glosses mizaj as what is blended and mingled into a drink, citing a line of Hassan in which a drink's mixture is honey and water. He also treats kana here as an added word, so the sense is simply a cup whose mixture is kafur.",
            "bn": "সা'দীও তা-ই বলেন: শরাবের এক সুস্বাদু পানীয়, যাতে কাফূর মেশানো হয়েছে, যেন তা ঠান্ডা হয় আর তার ঝাঁঝ ভাঙে। কানা মিযাজুহা: তার মিশ্রণ ছিল। কুরতুবী মিযাজের ব্যাখ্যা দেন, পানীয়ের সঙ্গে যা মেশানো ও গুলিয়ে দেওয়া হয়। প্রমাণ হিসেবে হাসসানের একটি পঙক্তি আনেন, যেখানে এক পানীয়ের মিশ্রণ মধু আর পানি। তাঁর মতে এখানে 'কানা' অতিরিক্ত শব্দ। অর্থ দাঁড়ায় সোজা: এমন পেয়ালা, যার মিশ্রণ কাফূর।"
          },
          {
            "en": "'Ikrimah read the word differently. Al-Qurtubi and al-Baghawi both record him saying that mizajuha means its taste. On his reading the verse speaks less of something poured in than of how the drink tastes. Neither al-Qurtubi nor al-Baghawi chooses between blend and flavour; both list the two, and either way the drink's character is kafur.",
            "bn": "ইকরিমা শব্দটা পড়েছেন অন্যভাবে। কুরতুবী ও বাগাভী দুজনেই তাঁর উক্তি এনেছেন: মিযাজুহা মানে তার স্বাদ। তাঁর পাঠে আয়াতের কথা ঢেলে দেওয়া কোনো জিনিস নিয়ে নয়, পানীয়ের স্বাদ নিয়ে। মিশ্রণ নাকি স্বাদ, কুরতুবী বা বাগাভী কেউই এর একটা বেছে নেননি, দুজনেই দুটো মত রেখেছেন। যেটাই হোক, পানীয়ের বৈশিষ্ট্য কাফূর।"
          }
        ]
      },
      {
        "h": {
          "en": "Substance, Simile or Spring",
          "bn": "বস্তু, উপমা, নাকি ঝরনা"
        },
        "p": [
          {
            "en": "What is the kafur? The first reading takes it as the substance known by that name, camphor. Ibn Kathir says its properties are known, coolness and a good scent, together with the delight that is added to it in Paradise. At-Tabari explains the verse as a drink like kafur in the pleasantness of its scent, and states that the general body of interpreters took kafur as a description of the drink. He cites Mujahid, who said it is mixed, and Qatadah: a people for whom it is mixed with kafur and sealed with musk.",
            "bn": "কাফূর আসলে কী? প্রথম পাঠ একে ধরে ওই নামের পরিচিত বস্তু হিসেবে, অর্থাৎ কর্পূর। ইবন কাসীর বলেন, এর গুণ সবার জানা, শীতলতা আর সুগন্ধ। জান্নাতে এর সঙ্গে যুক্ত হবে বাড়তি স্বাদ। তাবারী আয়াতের ব্যাখ্যা দেন এমন পানীয় হিসেবে, যা সুবাসে কাফূরের মতো। তিনি জানান, তাফসীরকারদের অধিকাংশ কাফূরকে পানীয়ের বিশেষণ হিসেবে নিয়েছেন। মুজাহিদের কথা আনেন: তা মেশানো হবে। কাতাদার কথাও আনেন: এমন এক দল, যাদের জন্য তা কাফূরে মেশানো হবে আর মুশক দিয়ে মুখ বন্ধ করা হবে।"
          },
          {
            "en": "The second reading makes Kafur a name. Al-Qurtubi reports Ibn 'Abbas: it is the name of a spring of water in Paradise, called the spring of Kafur, and the water of that spring is blended into the drink. Al-Baghawi gives the same from 'Ata' and al-Kalbi. At-Tabari mentions it with the words it has been said, and al-Qurtubi, on 76:6, records al-Farra' holding it. Ma'arif al-Qur'an also reports some commentators taking it as a fountain.",
            "bn": "দ্বিতীয় পাঠে কাফূর একটা নাম। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এটি জান্নাতের এক পানির ঝরনার নাম, যাকে বলা হয় কাফূরের ঝরনা। সেই ঝরনার পানি পানীয়ের সঙ্গে মেশানো হবে। বাগাভী একই কথা আনেন আতা ও কালবী থেকে। তাবারী এটি উল্লেখ করেন 'বলা হয়েছে' বলে। আর ৭৬:৬-এর আলোচনায় কুরতুবী জানান, ফাররাও এ মত পোষণ করতেন। মাআরিফুল কুরআনও জানায়, কিছু তাফসীরকার একে ঝরনা ধরেছেন।"
          },
          {
            "en": "A third reading makes it a likeness. Al-Baghawi gives it from the scholars of meanings: like kafur in its whiteness, its good scent and its coolness, because kafur is not drunk, just as hatta idha ja'alahu naran in 18:96 means until he made it like fire. Al-Qurtubi carries the same under it was said, with another view: the kafur is in its scent, not its taste. The commentators keep these side by side, and so does this page.",
            "bn": "তৃতীয় পাঠে এটি উপমা। বাগাভী এ মত আনেন অর্থবিদ আলেমদের থেকে: শুভ্রতায়, সুগন্ধে আর শীতলতায় কাফূরের মতো, কারণ কাফূর পান করার জিনিস নয়। যেমন ১৮:৯৬-এ 'হাত্তা ইযা জা'আলাহূ নারা' মানে, যতক্ষণ না তিনি তাকে আগুনের মতো করলেন। কুরতুবীও 'বলা হয়' বলে এ মত আনেন, সঙ্গে আরেকটি: কাফূর থাকবে এর ঘ্রাণে, স্বাদে নয়। তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, এ লেখাও তা-ই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Word for His Gift",
          "bn": "আমাদের শব্দে তাঁর দান"
        },
        "p": [
          {
            "en": "Whichever reading one takes, several commentators draw a limit. Al-Qurtubi records Muqatil: it is not the kafur of this world, but Allah named what is with Him by the names of what is with you, so that hearts might find their way to it. The word is borrowed because it is the one we have; it points towards the thing without describing it in full.",
            "bn": "যে পাঠই নেওয়া হোক, একাধিক তাফসীরকার একটা সীমা টেনে দেন। কুরতুবী মুকাতিলের কথা আনেন: এটা দুনিয়ার কাফূর নয়। বরং আল্লাহ তাঁর কাছে যা আছে, তার নাম দিয়েছেন তোমাদের কাছে যা আছে তার নামে, যাতে অন্তর সেদিকে পথ পায়। শব্দটা ধার করা, কারণ আমাদের কাছে এ শব্দটাই আছে। তা জিনিসটার দিকে ইশারা করে, পূর্ণ বিবরণ দেয় না।"
          },
          {
            "en": "As-Sa'di turns the same limit into a rule. This kafur, at the height of delight, is free of everything that spoils or troubles, the defects found in the kafur of this world. Then he generalises: whatever defect exists in this world in the things Allah names as being in Paradise will be absent in the hereafter. He gives examples from the Qur'an, among them the thornless lote trees and the talh trees layered with fruit in 56:28 and 56:29, and 43:71, which says Paradise holds whatever souls desire and eyes delight in.",
            "bn": "সা'দী একই সীমাকে একটা নিয়মে রূপ দেন। চরম স্বাদের এই কাফূর সব রকম কলুষ আর বিরক্তিকর জিনিস থেকে মুক্ত, যা দুনিয়ার কাফূরে পাওয়া যায়। তারপর তিনি কথাটা সাধারণ করে বলেন: আল্লাহ জান্নাতে যেসব জিনিসের নাম নিয়েছেন, দুনিয়াতে সেগুলোর যে ত্রুটি আছে, আখিরাতে তা থাকবে না। কুরআন থেকে তিনি উদাহরণ দেন। তার মধ্যে আছে ৫৬:২৮ ও ৫৬:২৯-এর কাঁটাহীন কুলগাছ আর থরে থরে ফলে ভরা তালহ গাছ, আর ৪৩:৭১, যেখানে বলা হয়েছে জান্নাতে থাকবে মন যা চায় আর চোখ যাতে তৃপ্ত হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an makes a related point in plain terms: if camphor is taken in its popular sense, that does not mean the camphor of Paradise is the same as the camphor of this world, since the worldly kind is not palatable. This page goes no further than these texts. The verse gives a name and the commentators give its known qualities, coolness, fragrance and whiteness; what the drink truly is, and how it is mixed, is left with Allah.",
            "bn": "মাআরিফুল কুরআন একই রকম কথা বলে সহজ ভাষায়। কর্পূরকে প্রচলিত অর্থে নিলেও তার মানে এই নয় যে জান্নাতের কর্পূর আর দুনিয়ার কর্পূর এক, কারণ দুনিয়ার কর্পূর খাওয়ার উপযোগী নয়। এ লেখা এই বক্তব্যগুলোর বাইরে যাচ্ছে না। আয়াত একটা নাম দিয়েছে, তাফসীরকারেরা দিয়েছেন তার পরিচিত গুণ: শীতলতা, সুবাস, শুভ্রতা। পানীয়টা আসলে কী, কীভাবেই বা মেশানো হবে, সেই জ্ঞান আল্লাহর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Spring Led Where They Will",
          "bn": "ইচ্ছেমতো বইয়ে নেওয়া ঝরনা"
        },
        "p": [
          {
            "en": "The sentence does not end at kafur. 76:6 continues: 'aynan yashrabu biha 'ibadu llahi yufajjirunaha tafjira, a spring from which Allah's servants drink, making it gush forth abundantly. At-Tabari shows how the reading of kafur shapes the grammar. If Kafur is a spring, the word 'aynan explains it. If kafur describes the drink, 'aynan states where the mixture comes from. It may also be the object of they drink, or a word of praise. Al-Qurtubi gives az-Zajjaj's reading, from a spring.",
            "bn": "বাক্যটা কাফূরে এসে থামে না। ৭৬:৬ বলে: আইনান ইয়াশরাবু বিহা ইবাদুল্লাহি ইউফাজ্জিরূনাহা তাফজীরা, এমন এক ঝরনা, যা থেকে আল্লাহর বান্দারা পান করবে, আর তারা তা ইচ্ছেমতো প্রবাহিত করবে। কাফূরের পাঠ কীভাবে ব্যাকরণ বদলে দেয়, তাবারী তা দেখান। কাফূর যদি ঝরনার নাম হয়, তবে 'আইনান' শব্দটা তার ব্যাখ্যা। কাফূর যদি পানীয়ের বিশেষণ হয়, তবে 'আইনান' জানায় মিশ্রণটা কোথা থেকে আসে। এটি 'তারা পান করবে' ক্রিয়ার কর্মও হতে পারে, আবার প্রশংসাসূচক শব্দও। কুরতুবী আনেন যাজ্জাজের পাঠ: ঝরনা থেকে।"
          },
          {
            "en": "Yashrabu biha: literally, they drink with it. Al-Farra', quoted by at-Tabari and al-Qurtubi, says drinking with it and drinking it mean the same, carrying the sense of being quenched by it. Ibn Kathir says the verb takes on the meaning of quenching, which is why it is joined to bi. Who are 'ibad Allah? Al-Baghawi reports Ibn 'Abbas: the friends of Allah. At-Tabari: the servants of Allah whom He admits into Paradise. Ibn Kathir: the near ones among Allah's servants, who drink this spring pure and unmixed, while for the abrar it is mixed.",
            "bn": "ইয়াশরাবু বিহা: শাব্দিক অর্থে, তা দিয়ে পান করে। তাবারী ও কুরতুবী ফাররার কথা আনেন: 'তা দিয়ে পান করা' আর 'তা পান করা' একই অর্থ, সঙ্গে আছে তৃষ্ণা মেটার ভাব। ইবন কাসীর বলেন, ক্রিয়াটি তৃপ্ত হওয়ার অর্থ ধারণ করেছে, তাই 'বি' দিয়ে যুক্ত হয়েছে। ইবাদুল্লাহ, আল্লাহর বান্দা কারা? বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: আল্লাহর ওলিরা। তাবারী বলেন: আল্লাহর সেই বান্দারা, যাদের তিনি জান্নাতে প্রবেশ করাবেন। ইবন কাসীরের মতে তারা আল্লাহর নৈকট্যপ্রাপ্ত বান্দা। তারা এই ঝরনা খাঁটি অবস্থায় পান করবে, কিছু না মিশিয়ে, আর আবরারদের জন্য তা মেশানো হবে।"
          },
          {
            "en": "Yufajjirunaha tafjira: they make it gush. Mujahid, in at-Tabari and Ibn Kathir, said they lead it wherever they wish. Qatadah said its water is obedient to them, and Sufyan said they turn it wherever they want. At-Tabari adds: from their dwellings and their palaces, as they please. As-Sa'di draws a further point from the word spring: they need not fear the cup running out, because it has a source that does not stop, ever overflowing, and they may turn it to gardens or between their homes.",
            "bn": "ইউফাজ্জিরূনাহা তাফজীরা: তারা তা উৎসারিত করবে। তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন, তারা যেখানে চাইবে সেখানে তা টেনে নিয়ে যাবে। কাতাদা বলেন, তার পানি তাদের অনুগত। সুফইয়ান বলেন, তারা যেদিকে চাইবে সেদিকে তা ঘুরিয়ে দেবে। তাবারী যোগ করেন: নিজেদের বাসস্থান আর প্রাসাদ থেকে, যেমন খুশি। 'ঝরনা' শব্দ থেকে সা'দী আরেকটা কথা বের করেন। পেয়ালা ফুরিয়ে যাওয়ার ভয় তাদের নেই, কারণ এর উৎস কখনো থামে না, সারাক্ষণ উপচে পড়ছে। তারা চাইলে তা বাগানের দিকে বইয়ে দেবে, কিংবা ঘরবাড়ির মাঝখান দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Coolness, and a Name to Earn",
          "bn": "শীতলতা, আর অর্জনের মতো এক নাম"
        },
        "p": [
          {
            "en": "Two voices set kafur beside ginger. Ibn Kathir quotes al-Hasan: the coolness of kafur within the pleasantness of zanjabil, and then brings in 76:6. Ibn Kaysan, in al-Qurtubi and al-Baghawi, said the drink is perfumed with musk, kafur and ginger. Ginger is named in the surah at 76:17, and the article on 76:12 to 76:22 takes up what is said there. Al-Qurtubi also relays a report on four springs of Paradise from al-Hakim at-Tirmidhi, without a grading; nothing here rests on it.",
            "bn": "দুজন আলেম কাফূরকে আদার পাশে রেখেছেন। ইবন কাসীর হাসানের কথা আনেন: আদার মনোরম স্বাদের ভেতরে কাফূরের শীতলতা। তারপর তিনি ৭৬:৬ উল্লেখ করেন। কুরতুবী ও বাগাভীর বর্ণনায় ইবন কাইসান বলেন, পানীয়টি সুবাসিত হবে মুশক, কাফূর আর আদা দিয়ে। এ সূরায় আদার নাম এসেছে ৭৬:১৭ আয়াতে। সেখানে কী বলা হয়েছে, ৭৬:১২ থেকে ৭৬:২২-এর লেখায় তার আলোচনা আছে। কুরতুবী হাকীম তিরমিযী থেকে জান্নাতের চারটি ঝরনা নিয়ে একটি বর্ণনাও আনেন, কোনো মান উল্লেখ ছাড়া। এ লেখার কিছুই সেটির উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "What follows is this page's own reflection. The verse before speaks of fire; this one answers with coolness, and gives the people a name before it gives them anything else. In these glosses al-abrar is not a title handed out at the gate. In at-Tabari's it is earned by obedience, in as-Sa'di's it grows from the heart outward, and in al-Hasan's line it reaches as far as an ant. The drink cannot be pictured. The name can be checked, today, against how one treats the Lord and the people nearest at hand.",
            "bn": "এর পরের কথাগুলো এ লেখার নিজস্ব ভাবনা। আগের আয়াত আগুনের কথা বলে, এ আয়াত জবাব দেয় শীতলতা দিয়ে। আর কিছু দেওয়ার আগে মানুষগুলোকে একটা নাম দেয়। এসব ব্যাখ্যায় আবরার এমন কোনো উপাধি নয়, যা দরজায় পৌঁছে হাতে তুলে দেওয়া হয়। তাবারীর ব্যাখ্যায় তা অর্জিত হয় আনুগত্যে। সা'দীর ব্যাখ্যায় তা বেড়ে ওঠে অন্তর থেকে বাইরের দিকে। হাসানের কথায় তা পৌঁছে যায় একটা পিঁপড়া পর্যন্ত। পানীয়টার ছবি আঁকা যায় না। কিন্তু নামটা আজই যাচাই করা যায়: রবের সঙ্গে আর হাতের কাছের মানুষদের সঙ্গে আমি কেমন আচরণ করি।"
          }
        ]
      }
    ]
  },
  "76:6": {
    "sections": [
      {
        "h": {
          "en": "The Cup Has a Source",
          "bn": "পেয়ালার পেছনে এক উৎস"
        },
        "p": [
          {
            "en": "'Aynan yashrabu biha 'ibadu llahi yufajjirunaha tafjira: a spring from which the servants of Allah drink, making it gush forth. The verse has seven Arabic words and opens with a noun, not with a new statement, so it leans on what came before. 76:5 gave the righteous a cup whose mixture is kafur. This verse goes behind the cup, to the water. The reflection on 76:5 tells what as-Sa'di hears in that step: no fear of the drink running out, because its supply is never cut off.",
            "bn": "আইনান ইয়াশরাবু বিহা ইবাদুল্লাহি ইউফাজ্জিরূনাহা তাফজীরা: এক ঝরনা, যা থেকে আল্লাহর বান্দারা পান করবে, আর তারা তা উৎসারিত করে বইয়ে দেবে। আরবিতে এর শব্দ সাতটি। শুরু হয়েছে একটা নাম দিয়ে, নতুন কোনো বাক্য দিয়ে নয়। তাই আগের কথার উপর ভর দিয়েই একে পড়তে হয়। ৭৬:৫ নেককারদের হাতে দিয়েছে এমন পেয়ালা, যার মিশ্রণ কাফূর। এ আয়াত যায় পেয়ালার পেছনে, পানির কাছে। সা'দী এখানে যে ভরসার কথা শোনেন, তা আছে ৭৬:৫-এর আলোচনায়: পানীয় ফুরিয়ে যাওয়ার ভয় নেই, কারণ এর জোগান কখনো বন্ধ হয় না।"
          },
          {
            "en": "What kafur is, whether a substance, a likeness or a spring's own name, is set out in the reflection on 76:5, and the question stays open there. This page stays with three things the present verse says: that they drink bi-ha, literally by it; that the drinkers are called servants of Allah; and that they themselves make the spring gush. Each of the three made the commentators stop and explain. Their answers differ, and the differences are kept.",
            "bn": "কাফূর আসলে কী, কোনো বস্তু, উপমা, নাকি কোনো ঝরনার নাম, তা নিয়ে কথা আছে ৭৬:৫-এর আলোচনায়। প্রশ্নটা সেখানে খোলাই রাখা হয়েছে। এ লেখা থাকবে এ আয়াতের তিনটি কথা নিয়ে। তারা পান করে 'বিহা', শাব্দিক অর্থে তা দিয়ে। যারা পান করে, তাদের নাম আল্লাহর বান্দা। আর ঝরনাটা উৎসারিত করে তারা নিজেরাই। তিনটি জায়গাতেই তাফসীরকারেরা থেমে ব্যাখ্যা করেছেন। তাঁদের উত্তর এক নয়। সেই ভিন্নতা নিচে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hangs on One Ending",
          "bn": "একটি যবরের উপর কত কথা"
        },
        "p": [
          {
            "en": "The word 'aynan is in the accusative, and the commentators give several reasons. At-Tabari, on this verse, ties it to the cup's mixture as a hal, a word describing a state: the mixture comes from a spring. Ibn Kathir calls it tamyiz, a word that specifies. Al-Qurtubi lists more. It may stand in place of kafur, if that is a spring's name, as al-Farra' held; or in place of the cup; or it may be praise, with 'I mean' understood. Al-Baghawi passes on az-Zajjaj's preference: the meaning is 'from a spring'.",
            "bn": "'আইনান' শব্দে যবর কেন, তাফসীরকারেরা তার কয়েকটি কারণ দেখান। তাবারী এ আয়াতে শব্দটিকে জোড়েন পেয়ালার মিশ্রণের সঙ্গে, 'হাল' হিসেবে, অর্থাৎ অবস্থা বোঝানো শব্দ: মিশ্রণটা আসে এক ঝরনা থেকে। ইবন কাসীর একে বলেন 'তাময়ীয', যে শব্দ নির্দিষ্ট করে দেয়। কুরতুবীর তালিকা আরও লম্বা। কাফূর যদি ঝরনার নাম হয়, যেমন ফাররার মত, তবে শব্দটি কাফূরের বদলে এসেছে। পেয়ালার বদলেও আসতে পারে। আবার প্রশংসার জন্যও হতে পারে, যেখানে 'আমি বোঝাচ্ছি' কথাটা উহ্য। বাগাভী জানান যাজ্জাজের পছন্দ: অর্থটা হলো 'এক ঝরনা থেকে'।"
          },
          {
            "en": "Ma'arif al-Qur'an shows why this matters to a reader who is no grammarian. If 'spring' explains kafur, it says, then it becomes certain that Kafur is the name of a spring. If 'spring' explains the cup, the cup holds a drink from a spring specified for Allah's servants. On the first reading we learn what the cup is mixed with; on the second, where the drink itself comes from. Al-Qurtubi sets such possibilities side by side and chooses none, and the reflection on 83:28 follows a similar debate over the spring named there.",
            "bn": "ব্যাকরণ যার বিষয় নয়, তার কাছেও কথাটার দাম কোথায়, মাআরিফুল কুরআন তা দেখিয়ে দেয়। 'ঝরনা' শব্দটা যদি কাফূরের ব্যাখ্যা হয়, তবে নিশ্চিত হয়ে যায় যে কাফূর এক ঝরনার নাম। আর যদি পেয়ালার ব্যাখ্যা হয়, তবে পেয়ালায় আছে এমন ঝরনার পানীয়, যা আল্লাহর বান্দাদের জন্য নির্দিষ্ট। প্রথম পাঠে জানা যায় পেয়ালায় কী মেশানো হয়েছে, দ্বিতীয় পাঠে জানা যায় পানীয়টাই কোথা থেকে এসেছে। কুরতুবী এমন সম্ভাবনাগুলো পাশাপাশি রাখেন, কোনোটা বেছে নেন না। ৮৩:২৮-এর আলোচনায় সেখানকার ঝরনা নিয়েও প্রায় একই রকম বিতর্ক আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Hear Biha",
          "bn": "'বিহা' শোনার তিন ধরন"
        },
        "p": [
          {
            "en": "One might expect yashrabu minha, he drinks from it. The verse says biha. The reflection on 76:5 gives al-Farra's answer in brief: drinking by it and drinking it mean the same. Al-Qurtubi also keeps his everyday parallel: a man speaks with good speech, bi-kalamin hasan, and a man speaks good speech, kalaman hasanan. At-Tabari carries the same example, and the same old line of verse, which opens sharibna bi-ma'i l-bahr, 'they drank of the sea's water' (our translation). On this view the two phrasings come to one sense.",
            "bn": "মনে হতে পারে, কথাটা হওয়ার ছিল 'ইয়াশরাবু মিনহা', তা থেকে পান করে। আয়াত বলছে 'বিহা'। ফাররার উত্তর সংক্ষেপে আছে ৭৬:৫-এর আলোচনায়: 'তা দিয়ে পান করা' আর 'তা পান করা' অর্থে সমান। রোজকার কথা থেকে নেওয়া তাঁর নমুনাটিও কুরতুবী রাখেন: কেউ 'সুন্দর কথা দিয়ে' কথা বলে, আবার কেউ 'সুন্দর কথা' বলে। তাবারীও এই নমুনা আনেন, সঙ্গে আনেন একই পুরোনো কবিতার চরণ, যার শুরু 'শারিবনা বিমাইল বাহর': 'তারা পান করল সাগরের পানি' (আমাদের অনুবাদ)। এ মতে দুই রকম বলার অর্থ শেষে একই।"
          },
          {
            "en": "Others put it more briefly. Al-Qurtubi records, as something said, that the meaning is 'they drink it' and the ba is extra. He then records that the ba stands in place of min, so that they drink from it, and names al-Qutabi for this. Al-Baghawi gives the same two options without choosing, and the Muyassar's paraphrase simply says minha, from it. The reflection on 68:6 meets this little letter again, and there al-Qurtubi cites the present verse as a parallel.",
            "bn": "অন্যরা আরও সংক্ষেপে বলেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে একটি মত আনেন: অর্থ হলো 'তারা তা পান করে', আর 'বা' অক্ষরটি অতিরিক্ত। তারপর আনেন আরেকটি মত: 'বা' এসেছে 'মিন'-এর জায়গায়, মানে তারা তা থেকে পান করে। এ মতের সঙ্গে তিনি কুতাবীর নাম দেন। বাগাভী এ দুটি সম্ভাবনাই তুলে ধরেন, কোনোটা বেছে নেন না। মুয়াসসার সোজা বলে 'মিনহা', তা থেকে। ৬৮:৬-এর আলোচনায় এই ছোট্ট অক্ষরটির সঙ্গে আবার দেখা হয়। সেখানে কুরতুবী এ আয়াতকেই নমুনা হিসেবে আনেন।"
          },
          {
            "en": "The third way hears more in the letter. At-Tabari's own first gloss on yashrabu biha is yurwa biha: they are watered by it until their thirst is quenched. Al-Farra's words in al-Qurtubi touch this too: it is as though to drink by it is to be quenched by it. Ibn Kathir explains the grammar. The verb 'drink' has been made to hold the verb 'be quenched' inside it, and that is why it is joined to its object by bi. Read so, the verse says more than that they drink. It says the drink does what a drink is for.",
            "bn": "তৃতীয় ধরনটি অক্ষরটির ভেতরে আরও কিছু শোনে। 'ইয়াশরাবু বিহা'র যে ব্যাখ্যা তাবারী নিজে সবার আগে দেন, তা হলো 'ইউরওয়া বিহা': তা দিয়ে তাদের তৃষ্ণা মিটিয়ে দেওয়া হয়। কুরতুবীতে ফাররার কথাতেও এর ছোঁয়া আছে: তা দিয়ে পান করা যেন তা দিয়ে তৃপ্ত হওয়া। ব্যাকরণটা বুঝিয়ে বলেন ইবন কাসীর। 'পান করা' ক্রিয়াটির ভেতরে 'তৃপ্ত হওয়া'র অর্থ পুরে দেওয়া হয়েছে, তাই সেটি 'বি' দিয়ে যুক্ত হয়েছে। এভাবে পড়লে আয়াত শুধু পান করার কথা বলে না। বলে, পানীয়ের যা কাজ, এ পানীয় তা পুরোপুরি করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Drinking Until Thirst Is Gone",
          "bn": "তৃষ্ণা একেবারে মিটে যাওয়া"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a graded hadith to this verse. Al-Qurtubi relays one report, which al-Hasan raises to the Prophet ﷺ, from al-Hakim at-Tirmidhi's Nawadir al-Usul. Its topic is the springs of Paradise. Al-Qurtubi gives no grading, so its wording is left out and nothing here rests on it. What follows is a general narration about a different water, and no commentary read here ties it to 76:6.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে মান উল্লেখ করে কোনো হাদীস জোড়েনি। কুরতুবী একটি বর্ণনা আনেন হাকীম তিরমিযীর 'নাওয়াদিরুল উসূল' থেকে। হাসান তা নবী ﷺ-এর কথা হিসেবে বর্ণনা করেছেন। বিষয় জান্নাতের ঝরনা। কুরতুবী এর কোনো মান বলেন না। তাই কথাগুলো এখানে তোলা হলো না, এর উপর কিছু দাঁড় করানোও হলো না। নিচের হাদীসটি সাধারণ, অন্য এক পানির কথা। এখানে পড়া কোনো তাফসীর একে ৭৬:৬-এর সঙ্গে জোড়েনি।"
          },
          {
            "en": "Al-Bukhari (6579) records from 'Abdullah ibn 'Amr (RA) that the Prophet ﷺ said: \"My Lake-Fount is (so large that it takes) a month's journey to cross it. Its water is whiter than milk, and its smell is nicer than musk (a kind of Perfume), and its drinking cups are (as numerous) as the (number of) stars of the sky; and whoever drinks from it, will never be thirsty.\" The Lake-Fount is the Prophet's ﷺ own and is not the spring of this verse. Its last clause, though, in our own comparison, puts plainly what at-Tabari and Ibn Kathir heard in yashrabu biha: a drink that ends thirst.",
            "bn": "বুখারী (৬৫৭৯) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"আমার হাউজ এক মাসের পথ। তার পানি দুধের চেয়ে সাদা, তার ঘ্রাণ মিশকের চেয়ে সুগন্ধি, আর তার পানপাত্রগুলো আকাশের তারার মতো। যে তা থেকে পান করবে, সে আর কখনো তৃষ্ণার্ত হবে না।\" (আমাদের অনুবাদ) এই হাউজ নবী ﷺ-এর নিজের। এ আয়াতের ঝরনা সেটি নয়। তবে তাবারী ও ইবন কাসীর 'ইয়াশরাবু বিহা'র ভেতরে যা শুনেছেন, আমাদের নিজেদের তুলনায় হাদীসের শেষ কথাটা তা-ই সোজা ভাষায় বলে: এমন পানীয়, যা তৃষ্ণার শেষ টেনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Servants Are Meant",
          "bn": "কোন বান্দাদের কথা বলা হচ্ছে"
        },
        "p": [
          {
            "en": "Who are 'ibad Allah, the servants of Allah? The reflection on 76:5 gives three glosses: the friends of Allah, from Ibn 'Abbas (RA); those whom He admits into Paradise, from at-Tabari; those brought near, from Ibn Kathir. Do 76:5 and 76:6 then describe one company or two? Ibn Kathir tells them apart: the near ones drink the spring pure, and for the righteous it is blended. Ma'arif al-Qur'an says only that, if 'spring' explains the cup, the phrase may refer to a category other than the righteous. At-Tabari's gloss draws no such line. This page does not decide.",
            "bn": "'ইবাদুল্লাহ', আল্লাহর বান্দা, কারা? ৭৬:৫-এর আলোচনায় তিনটি ব্যাখ্যা আছে: ইবন আব্বাস (রাঃ) থেকে, আল্লাহর ওলিরা; তাবারী থেকে, যাদের তিনি জান্নাতে দাখিল করবেন; ইবন কাসীর থেকে, নৈকট্যপ্রাপ্তরা। তাহলে ৭৬:৫ ও ৭৬:৬ আয়াতে একটি দলের কথা, নাকি দুটি দলের? ইবন কাসীর তাদের আলাদা করেন: নৈকট্যপ্রাপ্তরা এ ঝরনা থেকে পান করবে খাঁটি, আর নেককারদের জন্য তা মেশানো হবে। মাআরিফুল কুরআন শুধু বলে, 'ঝরনা' যদি পেয়ালার ব্যাখ্যা হয়, তবে কথাটা নেককারদের বাইরে আরেক শ্রেণিকে বোঝাতে পারে। তাবারীর ব্যাখ্যায় এমন কোনো ভাগ নেই। এ লেখাও কোনো রায় দেয় না।"
          },
          {
            "en": "Two of them come back to this phrase at 39:7. Al-Qurtubi, explaining there a view of Ibn 'Abbas (RA) and as-Suddi, quotes 76:6 and glosses the servants as the believers. Al-Baghawi, on the same view, says such wording is general in expression and particular in meaning: some of the servants are intended. Every being in the heavens and the earth comes to the Most Merciful as a servant, as 19:93 says. Here the common name has become an honour, and the reflection on 25:63 explains those two kinds of servanthood.",
            "bn": "৩৯:৭-এ এসে দুজন তাফসীরকার এ কথাটিতে আবার ফেরেন। সেখানে ইবন আব্বাস (রাঃ) ও সুদ্দীর একটি মত বোঝাতে গিয়ে কুরতুবী ৭৬:৬ উদ্ধৃত করেন, আর বান্দাদের অর্থ করেন মুমিনরা। একই মত প্রসঙ্গে বাগাভী বলেন, এমন কথা শব্দে ব্যাপক, অর্থে নির্দিষ্ট: এখানে কিছু বান্দাকে বোঝানো হয়েছে। ১৯:৯৩ বলে, আসমান ও জমিনের প্রত্যেকেই দয়াময়ের কাছে বান্দা হয়ে হাজির হবে। সবার সেই সাধারণ নামটাই এখানে হয়ে উঠেছে সম্মানের নাম। বান্দা হওয়ার এই দুই অর্থের কথা আছে ২৫:৬৩-এর আলোচনায়।"
          },
          {
            "en": "By our count the exact phrase 'ibad Allah comes seven times in the Qur'an. Five are in Surat as-Saffat, at 37:40, 37:74, 37:128, 37:160 and 37:169, each followed by al-mukhlasin, a word the reflection on 37:43 studies. Two stand without that word: 44:18, in a messenger's words to Pharaoh's people, and this verse. 76:5 named people by their goodness; this verse names people by Him to whom they belong. The name is Allah's to give, and nothing in this verse lets anyone tell others that they are shut out of it.",
            "bn": "আমাদের গণনায় 'ইবাদুল্লাহ' কথাটা কুরআনে হুবহু এসেছে ৭ বার। পাঁচবার সূরা সাফফাতে: ৩৭:৪০, ৩৭:৭৪, ৩৭:১২৮, ৩৭:১৬০ ও ৩৭:১৬৯ আয়াতে। প্রতিবারই তার পরে আছে 'আল-মুখলাসীন', যে শব্দের আলোচনা আছে ৩৭:৪৩-এর লেখায়। দুটি জায়গায় শব্দটি নেই: ৪৪:১৮ আয়াতে, ফেরাউনের কওমের উদ্দেশে এক রাসূলের কথায়, আর এ আয়াতে। ৭৬:৫ মানুষকে ডেকেছে তাদের নেকির নামে। এ আয়াত ডাকে তারা যাঁর, তাঁর নামে। এ নাম দেওয়ার মালিক আল্লাহ। এ আয়াতের জোরে কেউ অন্য কাউকে বলতে পারে না যে, সে এ নামের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Split, Pour and Steer",
          "bn": "চিরে আনা, বইয়ে দেওয়া, চালিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Yufajjirunaha tafjira: the verb is followed by its own verbal noun. At-Tabari explains tafjir as making water flow and making it run. Ibn Kathir explains it as making it well up, and sets 17:90 and 18:33 beside it. Al-Qurtubi's word is splitting: they split it open as a man lets a river out here and there, to wherever he wants. Al-Baghawi has the same comparison, of someone who owns a river. The Muyassar adds ease: they make it run wherever they wish, an easy running.",
            "bn": "ইউফাজ্জিরূনাহা তাফজীরা: ক্রিয়ার পরেই এসেছে সেই ক্রিয়ার নিজের মূল শব্দ। তাবারী 'তাফজীর'-এর অর্থ করেন পানি বইয়ে দেওয়া, চালু করে দেওয়া। ইবন কাসীর অর্থ করেন মাটি থেকে উৎসারিত করা, আর পাশে রাখেন ১৭:৯০ ও ১৮:৩৩। কুরতুবীর শব্দ হলো চেরা: তারা তা চিরে বের করে, যেমন মানুষ নদীর পানি এদিকে ওদিকে কেটে নেয়, যেখানে তার দরকার। বাগাভীও একই তুলনা দেন, যার নিজের একটা নদী আছে তার সঙ্গে। মুয়াসসার যোগ করে সহজতার কথা: তারা যেখানে চায়, সেখানে তা অনায়াসে বইয়ে দেয়।"
          },
          {
            "en": "The early voices dwell less on the bursting than on the steering. The reflection on 76:5 quotes Mujahid, Qatada and Sufyan: the water is led, it obeys, it is turned. At-Tabari has another wording from Mujahid as well: they direct it where they wish. Ibn Kathir adds 'Ikrimah's name to this group. The phrase all of them share is haythu sha'u, where they wish. Here water runs where the slope sends it; there, on these glosses, it goes by the wish of the people.",
            "bn": "প্রথম যুগের আলেমরা উৎসারণের চেয়ে বেশি কথা বলেন চালানো নিয়ে। ৭৬:৫-এর আলোচনায় মুজাহিদ, কাতাদা ও সুফইয়ানের কথা আছে: পানিকে নিয়ে যাওয়া হয়, পানি বাধ্য থাকে, পানিকে ঘুরিয়ে দেওয়া হয়। তাবারীতে মুজাহিদের আরেকটি ভাষ্যও আছে: তারা যেদিকে চায় সেদিকে তা ফেরায়। ইবন কাসীর এ দলে ইকরিমার নামও যোগ করেন। সবার মুখে একটা কথা এক: 'হাইসু শাঊ', যেখানে তারা চায়। এ দুনিয়ায় পানি গড়ায় ঢাল যেদিকে। এসব ব্যাখ্যায় ওখানে পানি চলে মানুষের ইচ্ছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Makes the Water Burst",
          "bn": "পানি উৎসারিত করে কে"
        },
        "p": [
          {
            "en": "By our count this root is used of water in nine verses. In three of them Allah says that He did it: a river between two gardens (18:33), springs in the land (36:34), the earth in the flood (54:12). Elsewhere water bursts from the rock Musa (AS) struck (2:60) and from stones (2:74), and the seas are burst (82:3). At 17:90 and 17:91 deniers demand it of the Prophet ﷺ before they will believe. Only in 76:6 are the doers the servants in the Garden. Ibn Kathir cites 17:90 and 18:33; the rest of the comparison is our own.",
            "bn": "আমাদের গণনায় এই ধাতু পানির বেলায় এসেছে নয়টি আয়াতে। তার তিনটিতে আল্লাহ বলেন, কাজটা তিনি করেছেন: দুই বাগানের মাঝে নদী (১৮:৩৩), জমিনে ঝরনা (৩৬:৩৪), প্লাবনের সময় মাটি (৫৪:১২)। অন্য জায়গায় পানি ফেটে বেরোয় মূসা (আঃ)-এর আঘাত করা পাথর থেকে (২:৬০), আর পাথরের বুক থেকে (২:৭৪)। সাগরও ফাটিয়ে দেওয়া হয় (৮২:৩)। ১৭:৯০ ও ১৭:৯১ আয়াতে অস্বীকারকারীরা ঈমান আনার শর্ত হিসেবে নবী ﷺ-এর কাছে তা দাবি করে। শুধু ৭৬:৬-এ কাজটা করে জান্নাতের বান্দারা। ১৭:৯০ ও ১৮:৩৩ ইবন কাসীরের আনা, তুলনার বাকিটা আমাদের নিজেদের।"
          },
          {
            "en": "The servants are not given a power beside Allah's. In at-Tabari's gloss they are people whom He admitted; the spring is His, and the wish they follow is a gift from Him. The same surah says to people in this life that they do not will unless Allah wills (76:30). As-Sa'di carries this verse's verb to other springs of Paradise, at 51:15, 55:50 and 88:12. So in his reading the freedom promised here is not tied to one spring only.",
            "bn": "তাই বলে বান্দাদের হাতে আল্লাহর পাশাপাশি আলাদা কোনো ক্ষমতা এসে যায় না। তাবারীর ব্যাখ্যায় এরা সেই মানুষ, যাদের তিনি জান্নাতে দাখিল করেছেন। ঝরনা তাঁর, আর যে ইচ্ছায় তারা চলে তা-ও তাঁর দান। এ সূরাই দুনিয়ার মানুষকে বলে, আল্লাহ না চাইলে তোমরা চাইতেও পারো না (৭৬:৩০)। সা'দী এ আয়াতের ক্রিয়াটি জান্নাতের অন্য ঝরনার বেলাতেও আনেন, ৫১:১৫, ৫৫:৫০ ও ৮৮:১২ আয়াতে। অর্থাৎ তাঁর পাঠে এই স্বাধীনতা একটামাত্র ঝরনায় আটকে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Water That Follows Along",
          "bn": "সঙ্গে সঙ্গে চলা পানি"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment on the gushing with a picture, introduced only by 'it is said'. One of them walks among his houses and goes up to his palaces with a stick in his hand, pointing to the water. It runs with him wherever he turns, on level ground with no channel cut, and follows him up to the highest of his palaces. He names no one for it, so it stays an image here; the reflection on 101:7 has a shorter one like it. From Mujahid al-Qurtubi adds: it follows them, and whichever way they lean, it leans with them.",
            "bn": "উৎসারণের ব্যাখ্যা কুরতুবী শুরু করেন একটি ছবি দিয়ে, যার আগে শুধু 'বলা হয়' কথাটুকু আছে। তাদের একজন নিজের ঘরগুলোর মাঝে হাঁটে, প্রাসাদে ওঠে। হাতে একটি ছড়ি, তা দিয়ে সে পানির দিকে ইশারা করে। সে যেদিকে ঘোরে, পানি তার সঙ্গে চলে, সমান মাটির উপর দিয়ে, কোনো নালা ছাড়াই। সবচেয়ে উঁচু প্রাসাদে উঠলেও পিছু পিছু ওঠে। কথাটা কার, কুরতুবী তা বলেন না। তাই এখানে তা একটা ছবি হিসেবেই রইল। এমন আরেকটি ছোট ছবি আছে ১০১:৭-এর আলোচনায়। মুজাহিদ থেকে কুরতুবী যোগ করেন: পানি তাদের পিছু চলে, তারা যেদিকে ঝোঁকে, পানিও সেদিকে ঝোঁকে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di need no stick, only places. Ibn Kathir lists palaces, houses, sitting places and quarters: they have the use of the spring wherever they wish. As-Sa'di lists gardens in bloom, fresh meadows, the spaces between palaces and dwellings, or any side they find lovely. Among these places are the majalis, where people sit together, so, as we read it, the water is not for solitary drinkers alone. How such water runs, and what it is like, the verse does not say, and this page leaves it with Allah.",
            "bn": "ইবন কাসীর ও সা'দীর ছবিতে কোনো ছড়ি নেই, আছে শুধু জায়গার নাম। ইবন কাসীর বলেন প্রাসাদ, ঘর, বসার মজলিস আর থাকার জায়গার কথা: যেখানে চায়, সেখানেই তারা ঝরনাটা কাজে লাগায়। সা'দী বলেন ফুলে ভরা বাগান, সতেজ চারণভূমি, প্রাসাদ আর বাসস্থানের ফাঁকে ফাঁকে জায়গা, কিংবা যেদিকটা তাদের ভালো লাগে। এসব জায়গার মধ্যে মজলিসও আছে, যেখানে মানুষ একসঙ্গে বসে। তাই আমাদের পাঠে ছবিটা শুধু একা বসে পান করার নয়। সে পানি কীভাবে চলে, কেমন তার রূপ, আয়াত তা বলে না। এ লেখাও তা আল্লাহর কাছে ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Led First, Then Leading",
          "bn": "আগে নিজে চলা, পরে চালানো"
        },
        "p": [
          {
            "en": "What follows is this page's own reflection. The next verses turn to what these people did: they kept their vows, feared a Day, and gave food they loved without asking for thanks (76:7, 76:8 and 76:9). They spent their lives being led, by a command, by a promise, by another person's hunger. Then a spring is put before them and they do the leading. A servant's whole work is to go where he is sent. In the Garden, the water goes where the servant sends it.",
            "bn": "এবারের কথাগুলো এ লেখার নিজস্ব ভাবনা। পরের আয়াতগুলো বলে এ মানুষগুলো কী করত। তারা মানত পূরণ করত, এক দিনকে ভয় করত, নিজের প্রিয় খাবার অন্যকে খাওয়াত, কৃতজ্ঞতা চাইত না (৭৬:৭, ৭৬:৮ ও ৭৬:৯)। সারা জীবন তাদের চালিয়েছে কখনো রবের হুকুম, কখনো নিজের দেওয়া কথা, কখনো আরেকজনের ক্ষুধা। তারপর তাদের সামনে এক ঝরনা, আর এবার চালানোর ভার তাদের। বান্দার কাজই হলো যেখানে পাঠানো হয় সেখানে যাওয়া। জান্নাতে বান্দা যেখানে পাঠায়, পানি সেখানে যায়।"
          },
          {
            "en": "The name in this verse can be lived in before that day. The Prophet ﷺ called Muslims servants of Allah in the very sentence where he told them to be brothers; the reflection on 26:161 gives the wording. So I can ask where I am sending what is in my hands: water, money, an hour, a kind word. The verse is a promise and not a measuring stick. It describes a reward with Allah, and it licenses no one to rank living people or to look down on any person or community.",
            "bn": "এ আয়াতের নামটা সেই দিনের আগেই জীবনে বয়ে বেড়ানো যায়। নবী ﷺ মুসলিমদের যে বাক্যে ভাই ভাই হতে বলেছেন, সেই বাক্যেই তাদের ডেকেছেন আল্লাহর বান্দা বলে। পুরো কথাটা আছে ২৬:১৬১-এর আলোচনায়। তাই নিজেকে জিজ্ঞেস করতে পারি, আমার হাতে যা আছে তা কোন দিকে পাঠাচ্ছি: পানি, টাকা, এক ঘণ্টা সময়, একটা নরম কথা। আয়াতটি ওয়াদা, মানুষ মাপার ফিতা নয়। এ আল্লাহর কাছে থাকা এক পুরস্কারের বর্ণনা। জীবিত কাউকে উঁচু-নিচু সাজানোর, কিংবা কোনো মানুষ বা গোষ্ঠীকে ছোট করে দেখার অনুমতি এতে নেই।"
          }
        ]
      }
    ]
  },
  "76:7": {
    "sections": [
      {
        "h": {
          "en": "From the Cup to the Conduct",
          "bn": "পানপাত্র থেকে আমলের দিকে"
        },
        "p": [
          {
            "en": "Yufuna bi-n-nadhr: they fulfil the vow. Two verses have described what the righteous will drink, a cup mixed with kafur and a spring they make gush wherever they wish. Now the surah turns to why. Ma'arif al-Qur'an reads this verse as giving the reason the righteous believers receive these favours. As-Sa'di notes that Allah here mentions a set of their deeds, and the list runs on through 76:10: vows kept, a Day feared, food given while it is still loved, and the words of people who want neither reward nor thanks.",
            "bn": "ইউফূনা বিন-নাযর: তারা মানত পূরণ করে। আগের দুই আয়াতে বলা হয়েছে নেককাররা কী পান করবে: কর্পুর মেশানো পানপাত্র, আর এমন ঝর্ণা যা তারা যেখানে চায় সেখানে বইয়ে নেয়। এবার সূরা বলছে, কেন। মাআরিফুল কুরআনের মতে এ আয়াতে সেই কারণটাই বলা হয়েছে, যার জন্য নেককার মুমিনরা এসব নিয়ামত পাবে। সা'দী লক্ষ করেন, আল্লাহ এখানে তাদের কয়েকটি আমলের উল্লেখ করেছেন। তালিকাটা চলে ৭৬:১০ পর্যন্ত: মানত রক্ষা, একটি দিনের ভয়, প্রিয় খাবার অন্যকে খাওয়ানো, আর এমন মানুষের কথা যারা বিনিময় চায় না, কৃতজ্ঞতাও না।"
          },
          {
            "en": "The verbs are in the present tense, yet they describe what these people did before any cup was handed to them. Al-Baghawi says it plainly: this is among their traits in the world; they used to be like this there. At-Tabari finds a word left unsaid. The sense, he writes, is that the righteous drink from a cup mixed with kafur, kanu yufuna, they used to fulfil the vow, and kanu was dropped because the context points to it. Al-Qurtubi records the same reading from al-Farra' and al-Jurjani, adding that the Arabs sometimes add kana and sometimes leave it out.",
            "bn": "ক্রিয়াগুলো বর্তমান কালের, অথচ সেগুলো বলছে পানপাত্র হাতে পাওয়ার আগে এই মানুষেরা কী করত। বাগাভী সোজা কথায় বলেন, এ তাদের দুনিয়ার জীবনের গুণ, দুনিয়ায় তারা এমনই ছিল। তাবারী এখানে একটি না-বলা শব্দ খুঁজে পান। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায় এমন: নেককাররা কর্পুর মেশানো পানপাত্র থেকে পান করবে; কানূ ইউফূনা, তারা মানত পূরণ করত। প্রসঙ্গই বুঝিয়ে দেয় বলে 'কানূ' শব্দটি বাদ পড়েছে। কুরতুবী একই ব্যাখ্যা আনেন ফাররা ও জুরজানী থেকে, আর যোগ করেন যে আরবরা কখনো 'কানা' বাড়িয়ে বলে, কখনো বাদ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Binding Laid on Oneself",
          "bn": "নিজের কাঁধে নিজে নেওয়া দায়"
        },
        "p": [
          {
            "en": "What is a nadhr? At-Tabari defines it as every deed a person makes binding on himself. Al-Baghawi gives the sense in one word, ijab, making something binding. Al-Qurtubi offers two formulations: in reality it is what a responsible person obliges himself to do, or, for a tighter definition, a responsible person's obliging himself to an act of obedience that would not bind him had he not imposed it. Ma'arif al-Qur'an gives the literal meaning as taking on an obligation that the Shari'ah had not placed on one, and says that once taken, fulfilling it becomes obligatory.",
            "bn": "নাযর বা মানত আসলে কী? তাবারীর সংজ্ঞায়, মানুষ নিজের উপর যে কাজ বাধ্যতামূলক করে নেয়, তা-ই নাযর। বাগাভী অর্থটা দেন একটি শব্দে: ঈজাব, অর্থাৎ কোনো কিছু অবশ্যকরণীয় করে নেওয়া। কুরতুবী দুইভাবে বলেন। প্রথমত, শরীয়তের দায়িত্বপ্রাপ্ত মানুষ নিজের উপর যে কাজ আবশ্যক করে নেয়, সেটাই এর মূল কথা। আরও আঁটসাঁট সংজ্ঞা চাইলে: এমন কোনো ইবাদত নিজের উপর আবশ্যক করে নেওয়া, যা সে নিজে না চাপালে তার উপর আসত না। মাআরিফুল কুরআন শাব্দিক অর্থ দেয় এভাবে: শরীয়ত যে দায় চাপায়নি, তা নিজের কাঁধে তুলে নেওয়া। আর একবার নিলে তা পূরণ করা ওয়াজিব হয়ে যায়।"
          },
          {
            "en": "At-Tabari supports the word with a line from 'Antara about two men who reviled his honour and vowed to shed his blood: ash-shatimay 'irdi wa-lam ashtumhuma, wa-n-nadhirayni idha lam alqahuma dami, 'the two who revile my honour though I never reviled them, and who vow my blood while I have not met them' (our translation). The line shows only how the word was used: a nadhr is a binding a person lays on himself, here for harm. At-Tabari's own gloss on this verse keeps the praise for vows made in obedience to Allah.",
            "bn": "শব্দটির প্রমাণ হিসেবে তাবারী আনতারার একটি পঙ্‌ক্তি আনেন। দুই লোক কবির সম্মানে গালি দিয়েছিল আর তার রক্ত ঝরানোর মানত করেছিল: আশ-শাতিমাই ইরদী ওয়া লাম আশতুমহুমা, ওয়ান-নাযিরাইনি ইযা লাম আলকাহুমা দামী, 'যে দুজন আমার সম্মানে গালি দেয়, অথচ আমি তাদের গালি দিইনি, আর আমার সঙ্গে দেখা না হতেই আমার রক্তের মানত করে' (আমাদের অনুবাদ)। পঙ্‌ক্তিটি শুধু শব্দের ব্যবহার দেখায়: নাযর হলো মানুষের নিজের উপর চাপানো বাধ্যবাধকতা, এখানে তা ক্ষতির জন্য। তবে এ আয়াতের ব্যাখ্যায় তাবারী প্রশংসাটা রাখেন আল্লাহর আনুগত্যে করা মানতের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Vows Proper, or Every Duty",
          "bn": "শুধু মানত, নাকি সব ফরজ"
        },
        "p": [
          {
            "en": "The commentators divide over what the vow here covers. One side takes it as vows in the strict sense. At-Tabari's lead gloss says the righteous were righteous by keeping the vows they used to make in obedience to Allah, and he cites Mujahid, through Ibn Abi Najih: 'when they vowed in Allah's right'. Al-Qurtubi and al-Baghawi give the same from Mujahid and 'Ikrima together. At-Tabari also records Sufyan saying, in brief, 'in what is not disobedience'. Al-Qurtubi opens with the simplest form of this reading: they do not break their word when they vow.",
            "bn": "এখানে 'মানত' কতটা জুড়ে আছে, তা নিয়ে তাফসীরকারদের মত দুই দিকে। এক পক্ষ একে সংকীর্ণ অর্থের মানতই ধরেন। তাবারীর প্রথম ব্যাখ্যা হলো, নেককাররা নেককার হয়েছে আল্লাহর আনুগত্যে করা মানত পূরণ করে। তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: 'যখন তারা আল্লাহর হকের ব্যাপারে মানত করত।' কুরতুবী ও বাগাভী একই কথা আনেন মুজাহিদ ও ইকরিমা দুজনের নামে। তাবারী সুফইয়ানের সংক্ষিপ্ত কথাও আনেন: 'যা নাফরমানি নয়, তাতে।' কুরতুবী এই মতের সবচেয়ে সরল রূপ দিয়েই শুরু করেন: মানত করলে তারা কথার খেলাপ করে না।"
          },
          {
            "en": "The other side reads the vow as the obligations Allah Himself imposed. Qatada, in at-Tabari's chain through Sa'id, says they used to vow the obedience of Allah, prayer, zakat, hajj, 'umra and what was made obligatory on them, 'and so Allah named them al-abrar'. Through Ma'mar the list is obedience to Allah, prayer, hajj and 'umra. Al-Qurtubi and al-Baghawi give Qatada's wording as what Allah made obligatory on them of prayer, zakat, fasting, hajj, 'umra and the other duties. Al-Baghawi places his gloss of nadhr as ijab, making binding, directly after Qatada's words.",
            "bn": "অন্য পক্ষ মানত বলতে বোঝেন আল্লাহর নিজের চাপানো ফরজগুলো। তাবারীর সনদে সাঈদের সূত্রে কাতাদা বলেন, তারা আল্লাহর আনুগত্যের মানত করত: নামাজ, যাকাত, হজ, উমরা আর তাদের উপর যা ফরজ করা হয়েছে। 'এ কারণেই আল্লাহ তাদের নাম দিয়েছেন আবরার।' মা'মারের সূত্রে তালিকাটা এমন: আল্লাহর আনুগত্য, নামাজ, হজ ও উমরা। কুরতুবী ও বাগাভী কাতাদার কথা আনেন এভাবে: আল্লাহ তাদের উপর যা ফরজ করেছেন, যেমন নামাজ, যাকাত, রোজা, হজ, উমরা ও অন্যান্য ওয়াজিব। বাগাভী কাতাদার কথার ঠিক পরেই নাযরের অর্থ দেন ঈজাব, অর্থাৎ আবশ্যক করা।"
          },
          {
            "en": "Al-Qurtubi gives this second reading support from elsewhere in the Qur'an. He cites 22:29, wa-l-yufu nudhurahum, 'and let them fulfil their vows', where the vows are the rites the pilgrims bound on themselves by entering ihram for hajj, and he says this strengthens Qatada's view. He adds from al-Qushayri that the nadhr takes in whatever a person bound himself to by his faith, in obeying Allah's command. The two sides are reported here as the commentators report them, with neither struck out.",
            "bn": "দ্বিতীয় মতের পক্ষে কুরতুবী কুরআনেরই আরেক জায়গা থেকে সমর্থন আনেন। তিনি ২২:২৯ উল্লেখ করেন, ওয়াল-ইউফূ নুযূরাহুম, 'আর তারা যেন তাদের মানত পূরণ করে।' সেখানে মানত মানে হজের সেই আমলগুলো, যা হাজীরা ইহরাম বেঁধে নিজেদের উপর আবশ্যক করে নিয়েছেন। কুরতুবী বলেন, এ আয়াত কাতাদার মতকে শক্তিশালী করে। তিনি কুশাইরী থেকে আরও আনেন যে ঈমান আনার মাধ্যমে আল্লাহর হুকুম মানার যে দায় মানুষ নিজের উপর নিয়েছে, নাযরের মধ্যে তা-ও পড়ে। দুই মতই এখানে রাখা হলো তাফসীরকারেরা যেভাবে রেখেছেন, কোনোটিকে বাদ না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Covenants, an Oath, or Both",
          "bn": "অঙ্গীকার, শপথ, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Al-Qurtubi records further voices. Al-Kalbi said they complete their covenants, al-'uhud, and al-Qurtubi comments that the meaning is the same. Two reports reach him from Malik. Ashhab relates that Malik said the vow in this verse is the vow of freeing a slave, of fasting and of prayer. Abu Bakr ibn 'Abd al-'Aziz relates that Malik said the nadhr is the oath, al-yamin. Al-Qurtubi sets the two reports side by side and does not choose between them, and neither does this article.",
            "bn": "কুরতুবী আরও কয়েকটি মত আনেন। কালবী বলেছেন, তারা তাদের অঙ্গীকারগুলো, আল-উহূদ, পূর্ণ করে। কুরতুবী মন্তব্য করেন, অর্থ একই। ইমাম মালিক থেকে তাঁর কাছে দুটি বর্ণনা পৌঁছেছে। আশহাবের বর্ণনায় মালিক বলেছেন, এ আয়াতের মানত হলো দাস মুক্ত করা, রোজা রাখা আর নামাজ পড়ার মানত। আবূ বকর ইবন আবদুল আযীযের বর্ণনায় মালিক বলেছেন, নাযর মানে শপথ, আল-ইয়ামীন। কুরতুবী দুটো বর্ণনা পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। এ লেখাও বেছে নিচ্ছে না।"
          },
          {
            "en": "Some join the two sides rather than choose. Ibn Kathir explains the verse as worship in two forms: carrying out the acts of obedience made obligatory by the law itself, and what they made obligatory on themselves by way of vow. As-Sa'di and Ma'arif al-Qur'an argue from the lesser to the greater. As-Sa'di: if they keep the vow, which only became binding because they bound themselves to it, then their keeping of the original duties is all the more certain. Ma'arif concludes that the fulfilment of vows thus covers the whole range of religious obligations.",
            "bn": "কেউ কেউ একটিকে বেছে না নিয়ে দুটিকে মিলিয়ে দেন। ইবন কাসীর আয়াতটি ব্যাখ্যা করেন দুই রকম ইবাদত হিসেবে: শরীয়ত মূলগতভাবে যে আনুগত্য ফরজ করেছে তা পালন করা, আর মানতের মাধ্যমে তারা নিজেরা যা নিজেদের উপর ফরজ করে নিয়েছে তা পালন করা। সা'দী ও মাআরিফুল কুরআন যুক্তি দেন ছোট থেকে বড়র দিকে। সা'দীর কথা: মানত তো তাদের উপর ওয়াজিব হয়েছে কেবল তারা নিজেরা ওয়াজিব করে নিয়েছে বলে। সেটাই যদি তারা পূরণ করে, তবে মূল ফরজগুলো পালনে তারা আরও বেশি যত্নবান। মাআরিফের উপসংহার: মানত পূরণের কথাটি এভাবে দ্বীনের সব দায়িত্বকে জুড়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Vowed Obedience, Never Disobedience",
          "bn": "আনুগত্যের মানত, নাফরমানির নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir brings one hadith under this verse, through Malik from 'A'isha, and notes that al-Bukhari recorded it by way of Malik; al-Baghawi gives his own chain down to Malik with the same wording. In Sahih al-Bukhari (6696), 'A'isha (RA) narrates that the Prophet ﷺ said: \"Whoever vows that he will be obedient to Allah, should remain obedient to Him; and whoever made a vow that he will disobey Allah, should not disobey Him.\" The two halves mirror each other, and the vow is judged by what it binds a person to.",
            "bn": "ইবন কাসীর এ আয়াতের অধীনে একটি হাদীস আনেন, মালিকের সূত্রে আয়েশা (রাঃ) থেকে, আর উল্লেখ করেন যে বুখারী তা মালিকের সূত্রে বর্ণনা করেছেন। বাগাভী নিজের সনদে মালিক পর্যন্ত পৌঁছে একই শব্দে হাদীসটি আনেন। সহীহ বুখারীতে (৬৬৯৬) আয়েশা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: 'যে আল্লাহর আনুগত্য করার মানত করে, সে যেন তাঁর আনুগত্য করে। আর যে আল্লাহর নাফরমানি করার মানত করে, সে যেন তাঁর নাফরমানি না করে।' (আমাদের অনুবাদ) হাদীসের দুই অংশ একে অপরের প্রতিচ্ছবি। মানতের বিচার হয় তা মানুষকে কোন কাজে বাঁধে, তা দিয়ে।"
          },
          {
            "en": "The hadith is a general teaching on vows, not a report about this verse, and none of the commentaries fetched on 76:7 attaches an occasion of revelation to it; the narrations about one household's vow belong to the discussion of 76:8 and are not retold here. What the hadith adds is the limit Sufyan pointed to. Ma'arif al-Qur'an lists conditions for a valid vow, among them that it is no sin and not already a duty, with Abu Hanifa adding that the act be worship of a kind made obligatory in some form; the details, it says, belong to the books of fiqh.",
            "bn": "হাদীসটি মানত বিষয়ে একটি সাধারণ শিক্ষা, এ আয়াত সম্পর্কে কোনো বর্ণনা নয়। ৭৬:৭-এর জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল উল্লেখ করেনি। এক পরিবারের মানত নিয়ে যেসব বর্ণনা আছে, সেগুলো ৭৬:৮-এর আলোচনার অংশ, এখানে আবার বলা হচ্ছে না। হাদীসটি যোগ করে সেই সীমারেখা, যার দিকে সুফইয়ান ইঙ্গিত করেছিলেন। মাআরিফুল কুরআন সহীহ মানতের কিছু শর্ত উল্লেখ করে। যেমন তা গুনাহের কাজ হবে না, আগে থেকেই ফরজ কোনো কাজও হবে না। আবু হানীফার মতে আরও শর্ত হলো, কাজটি এমন ইবাদত হতে হবে যার জাতীয় কোনো ইবাদত কোনোভাবে ফরজ করা হয়েছে। বিস্তারিত বিধান, মাআরিফের ভাষায়, ফিকহের কিতাবের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Like a Crack Through Glass",
          "bn": "কাচের ফাটলের মতো"
        },
        "p": [
          {
            "en": "Wa-yakhafuna yawman kana sharruhu mustatira: and they fear a Day whose evil is mustatir. Ibn 'Abbas, in Ibn Kathir's record, glossed it with one word, fashiyan, spreading. Qatada, recorded by at-Tabari and Ibn Kathir, swore an oath over it: by Allah, the evil of that Day spread until it filled the heavens and the earth. Ibn Kathir explains it as spread out and general over people, except those on whom Allah has mercy, and al-Muyassar says the same, adding that the harm of that Day is grave.",
            "bn": "ওয়া ইয়াখাফূনা ইয়াওমান কানা শাররুহু মুস্তাতীরা: আর তারা ভয় করে এমন এক দিনকে, যার অনিষ্ট মুস্তাতীর। ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) এর অর্থ দিয়েছেন এক শব্দে: ফাশিয়ান, ছড়িয়ে পড়া। তাবারী ও ইবন কাসীর কাতাদার কথা আনেন, যিনি এ নিয়ে কসম খেয়ে বলেছেন: আল্লাহর কসম, সেই দিনের অনিষ্ট এমনভাবে ছড়িয়েছে যে আসমান ও জমিন ভরে গেছে। ইবন কাসীরের ব্যাখ্যায়, সে অনিষ্ট মানুষের উপর ছড়ানো ও সর্বব্যাপী, কেবল আল্লাহ যাদের উপর রহম করেন তারা ছাড়া। মুয়াসসারও একই কথা বলে, সঙ্গে যোগ করে যে সেই দিনের ক্ষতি ভয়াবহ।"
          },
          {
            "en": "At-Tabari glosses mustatir as drawn out, long and spreading, and takes the image from ordinary speech: people say istatara as-sad'u fi z-zujaja, the crack ran on through the glass, meaning it lengthened; he notes that this is not said of a wall. His witness is a line of al-A'sha about a woman who left: fa-banat wa-qad as'arat fi l-fu'adi sad'an 'ala na'yiha mustatira, 'she went away, having left in the heart a crack that, for all her distance, kept spreading' (our translation). Ibn Kathir repeats both the glass and the line from at-Tabari.",
            "bn": "তাবারী মুস্তাতীরের অর্থ করেন: প্রলম্বিত, দীর্ঘ, ছড়িয়ে পড়া। ছবিটা তিনি নেন মানুষের রোজকার কথা থেকে। লোকে বলে, ইসতাতারাস সাদউ ফিয যুজাজা, কাচের ফাটলটা ছড়িয়ে গেল, মানে লম্বা হয়ে গেল। তিনি খেয়াল করিয়ে দেন, দেয়ালের বেলায় কথাটা বলা হয় না। প্রমাণ হিসেবে তিনি আনেন আ'শার একটি পঙ্‌ক্তি, এক নারীর চলে যাওয়া নিয়ে: ফাবানাত ওয়া কাদ আস'আরাত ফিল-ফুআদি সাদআন আলা না'য়িহা মুস্তাতীরা, 'সে চলে গেল, হৃদয়ে রেখে গেল এমন এক ফাটল, যা তার দূরত্ব সত্ত্বেও ছড়িয়েই চলল' (আমাদের অনুবাদ)। ইবন কাসীর তাবারী থেকে কাচের উপমা আর পঙ্‌ক্তিটি দুটোই আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blaze, Dawn and Scattered Stars",
          "bn": "আগুন, ভোর আর ছিটকে পড়া তারা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more of the word's uses. He glosses it as high, calamitous and spreading, and says its sense in the language is extending. Besides a crack running through a flask or glass, the Arabs say istatara al-hariq when a fire spreads, and istatara al-fajr when the light of dawn spreads. Al-Baghawi has the dawn too: istatara as-subh, when the morning stretches and spreads. Al-Qurtubi quotes a line of Hassan for its wording alone, hariqun bi-l-Buwayrati mustatir, a blaze at al-Buwayra spreading. A crack, a fire and a dawn share one motion: they begin at a point and do not stay there.",
            "bn": "কুরতুবী শব্দটির আরও কিছু ব্যবহার জড়ো করেন। তাঁর ব্যাখ্যায় এর অর্থ উঁচু, বিপর্যয়কর ও ছড়িয়ে পড়া, আর ভাষায় এর মূল অর্থ প্রসারিত হওয়া। শিশি বা কাচে ফাটল ছড়ানো ছাড়াও আরবরা বলে, ইসতাতারাল হারীক, যখন আগুন ছড়িয়ে পড়ে। আর ইসতাতারাল ফাজর, যখন ভোরের আলো ছড়িয়ে যায়। বাগাভীও ভোরের কথা আনেন: ইসতাতারাস সুবহ, যখন সকাল প্রসারিত হয়ে ছড়িয়ে পড়ে। কুরতুবী হাসসানের একটি পঙ্‌ক্তি আনেন কেবল শব্দের প্রমাণ হিসেবে: হারীকুন বিল-বুওয়াইরাতি মুস্তাতীর, বুওয়াইরায় ছড়িয়ে পড়া আগুন। ফাটল, আগুন আর ভোর, তিনটির চলন একই। শুরু হয় এক বিন্দু থেকে, তারপর আর সেখানে থেমে থাকে না।"
          },
          {
            "en": "Muqatil, in al-Qurtubi and al-Baghawi, describes the spread itself. The evil of that Day was widespread in the heavens, so they split open, the stars scattered and the angels were terrified; on the earth the mountains were blown away and the waters sank. Al-Baghawi's version adds that the sun and moon were wrapped up, and that everything on the earth, mountain and building alike, was broken. These are Muqatil's words as the two commentators relay them. Several of the images are the Qur'an's own wording elsewhere, as in 82:1, 82:2, 81:1 and 77:10.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় মুকাতিল সেই ছড়িয়ে পড়ার ছবিটাই আঁকেন। সেই দিনের অনিষ্ট আসমানে ছড়িয়ে পড়ল, ফলে আসমান ফেটে গেল, তারাগুলো ছিটকে পড়ল, ফেরেশতারা আতঙ্কিত হলো। আর জমিনে পাহাড়গুলো উড়িয়ে দেওয়া হলো, পানি মাটির গভীরে নেমে গেল। বাগাভীর বর্ণনায় আরও আছে, সূর্য ও চাঁদকে গুটিয়ে নেওয়া হলো, আর জমিনের উপরের সব কিছু, পাহাড় হোক বা দালান, ভেঙে পড়ল। এগুলো মুকাতিলের কথা, দুই তাফসীরকার যেভাবে বর্ণনা করেছেন। তবে এর কয়েকটি ছবি কুরআনেরই অন্য জায়গার ভাষা, যেমন ৮২:১ ও ৮২:২, ৮১:১ এবং ৭৭:১০।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Kept Beside the Promise",
          "bn": "প্রতিশ্রুতির পাশে রাখা ভয়"
        },
        "p": [
          {
            "en": "Why do the two halves of the verse sit together? At-Tabari joins them directly: they fear Allah's punishment, for failing to fulfil what they had vowed to Him of good, on a Day whose evil is drawn out. Ibn Kathir widens the fear to everything forbidden: they abandon what Allah prohibited them out of fear of an evil reckoning on the Day of Return. As-Sa'di ends the same way: they feared that its evil would reach them, so they left every cause that would bring it on. Each reads the fear as something that changes what a person does now.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি কেন? তাবারী সরাসরি দুটোকে জুড়ে দেন: আল্লাহর জন্য যে নেক কাজের মানত তারা করেছিল, তা পূরণ না করলে আল্লাহর শাস্তি আসবে, সেই প্রলম্বিত অনিষ্টের দিনে। এ ভয়ই তাদের মনে। ইবন কাসীর ভয়টাকে ছড়িয়ে দেন সব নিষিদ্ধ কাজে: প্রত্যাবর্তনের দিনে মন্দ হিসাবের ভয়ে তারা আল্লাহর নিষেধ করা সব কিছু ছেড়ে দেয়। সা'দীও একই জায়গায় থামেন: তারা ভয় পেয়েছে যে সেই দিনের অনিষ্ট তাদের ছুঁয়ে যাবে, তাই যা কিছু সেদিকে টেনে নেয়, সব ছেড়ে দিয়েছে। তিনজনের কাছেই এ ভয় এমন জিনিস, যা মানুষের আজকের আমল বদলে দেয়।"
          },
          {
            "en": "The same fear returns in the righteous' own words three verses later, in 76:10: inna nakhafu min rabbina yawman 'abusan qamtarira, we fear from our Lord a Day grim and distressful. The fear of 76:7 is how the verse describes them; the fear of 76:10 is how they speak of themselves while feeding others. The verse after that, 76:11, tells how Allah answers it, guarding them from the evil of that very Day. The word sharr, evil, is used of the Day in both 76:7 and 76:11, so the thing they feared is the thing they are spared.",
            "bn": "তিনটি আয়াত পরে, ৭৬:১০-এ, একই ভয় ফিরে আসে নেককারদের নিজেদের মুখে: ইন্না নাখাফু মির রাব্বিনা ইয়াওমান আবূসান কামতারীরা, আমরা আমাদের রবের পক্ষ থেকে এক ভীতিপ্রদ, ভয়ানক দিনের ভয় করি। ৭৬:৭-এর ভয় হলো আয়াত তাদের যেভাবে বর্ণনা করছে। আর ৭৬:১০-এর ভয় হলো অন্যকে খাওয়ানোর সময় তারা নিজেদের সম্পর্কে যা বলে। তার পরের আয়াত, ৭৬:১১, জানায় আল্লাহ এর কী জবাব দেন: ঠিক সেই দিনের অনিষ্ট থেকে তিনি তাদের রক্ষা করেন। ৭৬:৭ ও ৭৬:১১, দুই জায়গাতেই দিনটির জন্য এসেছে শার, অনিষ্ট শব্দটি। যে জিনিসের ভয় তারা করত, ঠিক সেটা থেকেই তাদের বাঁচানো হলো।"
          },
          {
            "en": "The verse pairs two things that are easy to separate. A promise to Allah made in a hard hour, a fast vowed for a recovery or a charity vowed for a safe return, is easy to forget once the hour has passed; the righteous are praised for remembering. A Day whose harm runs outward like a crack in glass is easy to push into the distance; the righteous keep it near enough to shape what they do today. Kept together, the fear stops the promise from slipping, and the promise gives the fear something to do.",
            "bn": "আয়াতটি এমন দুটি জিনিস একসঙ্গে রেখেছে, যাদের আলাদা হয়ে যাওয়া খুব সহজ। কঠিন সময়ে আল্লাহকে দেওয়া কথা, যেমন সুস্থ হলে রোজা রাখার মানত, কিংবা নিরাপদে ফিরলে সদকা দেওয়ার মানত, সময়টা পেরিয়ে গেলে সহজেই ভুলে যাওয়া যায়। নেককারদের প্রশংসা করা হয়েছে মনে রাখার জন্য। আর যে দিনের অনিষ্ট কাচের ফাটলের মতো ছড়াতে থাকে, তাকে দূরে ঠেলে রাখাও সহজ। নেককাররা তাকে এতটা কাছে রাখে যে আজকের আমল তা দিয়েই গড়ে ওঠে। দুটো একসঙ্গে থাকলে ভয় প্রতিশ্রুতিকে ঢিলে হতে দেয় না, আর প্রতিশ্রুতি ভয়কে কাজে লাগায়।"
          }
        ]
      }
    ]
  },
  "76:8": {
    "sections": [
      {
        "h": {
          "en": "Craving It, Then Giving It",
          "bn": "নিজের মন চায়, তবু দিয়ে দেয়"
        },
        "p": [
          {
            "en": "Wa-yut'imuna at-ta'ama 'ala hubbihi: and they give food despite their love for it. The verse continues the portrait of al-abrar, the righteous, which began at 76:5 and turned to their deeds at 76:7 with vows kept and a Day feared. At-Tabari reads the phrase plainly: these righteous ones fed others with food they loved and craved. He says the people of interpretation said the same, and gives Mujahid's words, 'while they desire it', and the answer of Sulayman ibn Qays, father of Muqatil ibn Sulayman: 'out of their love for the food'.",
            "bn": "ওয়া ইউত‘ইমূনাত তা‘আমা ‘আলা হুব্বিহী: আর তারা খাবারের প্রতি ভালোবাসা থাকা সত্ত্বেও খাবার খাওয়ায়। ৭৬:৫ আয়াত থেকে আল-আবরার, অর্থাৎ নেককারদের যে ছবি আঁকা শুরু হয়েছিল, ৭৬:৭ আয়াতে তা তাদের আমলের দিকে ঘুরেছে: তারা মানত পূরণ করে, সেই দিনকে ভয় করে। এ আয়াত সেই ছবিটাই এগিয়ে নেয়। তাবারী কথাটা সরলভাবে পড়েন: এই নেককাররা অন্যকে এমন খাবার খাওয়াত, যা তারা নিজেরাই ভালোবাসত, খেতে চাইত। তিনি জানান, তাফসীরকারেরা এমনটাই বলেছেন। প্রমাণ হিসেবে আনেন মুজাহিদের কথা, 'অথচ তারা তা খেতে চায়', আর মুকাতিল ইবন সুলাইমানের বাবা সুলাইমান ইবন কাইসের জবাব, 'খাবারের প্রতি তাদের ভালোবাসা থাকা অবস্থায়'।"
          },
          {
            "en": "The others fill in what that love means. Al-Baghawi joins love of the food to its scarcity, their desire for it and their need of it; the Muyassar has them feed 'despite their love for it and their need of it'. Ibn Kathir calls this the most evident reading, names Mujahid and Muqatil for it, says Ibn Jarir chose it, and sets beside it 2:177, gives wealth despite love for it, and 3:92, you will not attain righteousness until you spend from what you love. Ma'arif al-Qur'an draws the line sharply: not that they eat their fill and hand the remains to the poor.",
            "bn": "সেই ভালোবাসার ভেতরে কী আছে, অন্যরা তা খুলে বলেন। বাগাভী খাবারের ভালোবাসার সঙ্গে জুড়ে দেন এর স্বল্পতা, তাদের খাওয়ার ইচ্ছা আর তাদের নিজেদের প্রয়োজন। মুয়াসসার বলে, খাবারের প্রতি ভালোবাসা আর নিজেদের দরকার থাকা সত্ত্বেও তারা খাওয়াত। ইবন কাসীর এটাকেই সবচেয়ে স্পষ্ট অর্থ বলেন। তিনি এর পক্ষে মুজাহিদ ও মুকাতিলের নাম নেন, আর জানান ইবন জারীর এ মতটি বেছে নিয়েছেন। পাশে রাখেন ২:১৭৭, যেখানে ভালোবাসা সত্ত্বেও সম্পদ দেওয়ার কথা, আর ৩:৯২: প্রিয় জিনিস থেকে ব্যয় না করা পর্যন্ত তোমরা পুণ্যে পৌঁছাতে পারবে না। মাআরিফুল কুরআন সীমারেখাটা পরিষ্কার করে দেয়। পেট ভরে খেয়ে বাকিটা গরিবকে দেওয়া, এ আয়াতের কথা সেটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Love Does Hubbihi Name?",
          "bn": "হুব্বিহী: কার প্রতি ভালোবাসা?"
        },
        "p": [
          {
            "en": "The pronoun hi, 'it' or 'Him', can point back to more than one thing, and the commentators record the alternatives. Ibn Kathir reports that it has been said: out of love for Allah, the pronoun returning to Him because the context points to Him. Al-Baghawi gives the same reading with the same 'it has been said'. Al-Qurtubi names a holder for it, ad-Darani, and a third reading from al-Fudayl ibn 'Iyad: out of love for feeding itself. So three objects of love are on record: the food, Allah, and the giving.",
            "bn": "হি সর্বনামটি একাধিক জিনিসের দিকে ফিরতে পারে, আর তাফসীরকারেরা সেই বিকল্পগুলো লিখে রেখেছেন। ইবন কাসীর জানান, কেউ কেউ বলেছেন এর অর্থ আল্লাহর প্রতি ভালোবাসায়। তাঁদের মতে সর্বনামটি আল্লাহর দিকে ফেরে, কারণ প্রসঙ্গ সেদিকেই ইঙ্গিত করে। বাগাভীও একই অর্থ আনেন, একইভাবে 'বলা হয়েছে' কথাটি দিয়ে। কুরতুবী এ মতের একজন ধারকের নাম বলেন, দারানী। সঙ্গে আনেন ফুদাইল ইবন ‘ইয়াদের তৃতীয় একটি মত: খাওয়ানোর কাজটাকেই ভালোবেসে। তাহলে ভালোবাসার তিনটি লক্ষ্য লিপিবদ্ধ আছে: খাবার, আল্লাহ, আর দান করা।"
          },
          {
            "en": "Ibn Kathir and at-Tabari keep the pronoun on the food; al-Baghawi lists it first and gives love of Allah as a further view. As-Sa'di folds the two together without naming either side: they are in a state where they love wealth and food, yet they have put love of Allah ahead of love of themselves. Read that way, the readings stop competing. The love of food is the cost, and the love of Allah is what pays it. This article takes no side between them.",
            "bn": "ইবন কাসীর ও তাবারী সর্বনামটিকে খাবারের সঙ্গেই রাখেন। বাগাভী এটাকে প্রথমে আনেন, আর আল্লাহর ভালোবাসাকে আরেকটি মত হিসেবে উল্লেখ করেন। সা'দী কোনো পক্ষের নাম না নিয়ে দুটি মতকে একসঙ্গে বেঁধে দেন। তাঁর কথায়, তারা এমন অবস্থায় আছে যখন সম্পদ ও খাবার তাদের প্রিয়, তবু তারা নিজেদের মনের ভালোবাসার আগে আল্লাহর ভালোবাসাকে রেখেছে। এভাবে পড়লে মতগুলোর মধ্যে আর টানাটানি থাকে না। খাবারের ভালোবাসা হলো মূল্য, আর আল্লাহর ভালোবাসা সেই মূল্য পরিশোধ করে। এ লেখা তাঁদের মধ্যে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sugar, Grapes and a Latecomer",
          "bn": "চিনি, আঙুর আর দেরিতে আসা শিশু"
        },
        "p": [
          {
            "en": "The commentators also illustrate the phrase from the early generations. Al-Qurtubi reports that whenever a beggar came to ar-Rabi' ibn Khuthaym, he would say: feed him sugar, for ar-Rabi' loves sugar. Ibn Kathir relays from al-Bayhaqi, through Nafi', that Ibn 'Umar (RA) fell ill and longed for grapes when they were first in season. His wife Safiyyah bought a bunch for a dirham; a beggar followed the messenger to the door, and Ibn 'Umar said, give it to him. It happened twice before she bought a third bunch.",
            "bn": "তাফসীরকারেরা প্রথম যুগের মানুষদের জীবন থেকেও কথাটার ছবি দেখান। কুরতুবী জানান, রবী‘ ইবন খুসাইমের কাছে কোনো ভিক্ষুক এলে তিনি বলতেন, ওকে চিনি খাওয়াও, কারণ রবী‘ চিনি ভালোবাসে। ইবন কাসীর বাইহাকী থেকে নাফি‘-এর সূত্রে একটি ঘটনা আনেন। ইবন উমার (রাঃ) অসুস্থ হলেন, তখন সবে আঙুরের মৌসুম শুরু, আর তাঁর আঙুর খেতে মন চাইল। তাঁর স্ত্রী সাফিয়্যা এক দিরহামে এক থোকা আঙুর কিনে আনালেন। যে লোক আনতে গিয়েছিল, তার পিছু পিছু এক ভিক্ষুক দরজায় এসে হাজির। ইবন উমার বললেন, ওকে দিয়ে দাও। এমন হলো দুবার, তারপর তৃতীয় থোকাটি কেনা হলো।"
          },
          {
            "en": "On the second time Safiyyah sent word to the beggar: by Allah, if you come back you will never get any good from it. Al-Qurtubi adds, from al-Hasan, that an orphan who used to join Ibn 'Umar's meals once came after the food was finished, and Ibn 'Umar called for sawiq, a barley mash, with honey for him. These are reports of the early Muslims, not sayings of the Prophet ﷺ. The first two make the verse concrete, the gift being the very thing the giver wanted; the third shows an orphan remembered even when he came late.",
            "bn": "দ্বিতীয়বারের পর সাফিয়্যা ভিক্ষুকের কাছে খবর পাঠালেন: আল্লাহর কসম, আবার এলে এখান থেকে আর কখনো কিছু পাবে না। কুরতুবী হাসানের সূত্রে আরেকটি দৃশ্য যোগ করেন। এক ইয়াতীম ইবন উমারের খাবারের সময় নিয়মিত আসত। একবার সে এল খাওয়া শেষ হয়ে যাওয়ার পরে। ইবন উমার তখন তার জন্য মধুর সঙ্গে ছাতু আনালেন। এগুলো প্রথম যুগের মুসলিমদের ঘটনা, নবী ﷺ-এর বাণী নয়। প্রথম দুটি ঘটনায় আয়াতটি চোখের সামনে বাস্তব হয়ে ওঠে: দাতা নিজে যা চাইছিলেন, ঠিক সেটাই দিয়ে দিয়েছেন। তৃতীয়টি দেখায়, দেরিতে এলেও ইয়াতীমকে ভোলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Healthy, Tight-Fisted, Afraid of Want",
          "bn": "সুস্থ শরীর, কৃপণ মন, অভাবের ভয়"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the food reading with a hadith he cites from 'the Sahih'. Al-Bukhari records it in his Sahih (1419) from Abu Hurayrah (RA): 'A man came to the Prophet ﷺ and asked, \"O Allah's Messenger! Which charity is the most superior in reward?\" He replied, \"The charity which you practice while you are healthy, niggardly and afraid of poverty and wish to become wealthy. Do not delay it to the time of approaching death and then say, 'Give so much to such and such, and so much to such and such.' And it has already belonged to such and such.\"'",
            "bn": "খাবারের দিকেই সর্বনাম ফেরে, এ মতের পক্ষে ইবন কাসীর 'সহীহ' গ্রন্থ থেকে একটি হাদীস আনেন। বুখারী তাঁর সহীহ গ্রন্থে (১৪১৯) আবু হুরাইরা (রাঃ) থেকে তা বর্ণনা করেছেন: 'এক ব্যক্তি নবী ﷺ-এর কাছে এসে জিজ্ঞেস করল, হে আল্লাহর রাসূল, কোন সাদাকার সওয়াব সবচেয়ে বেশি? তিনি বললেন, তুমি যখন সুস্থ, মনে কৃপণতা আছে, দারিদ্র্যের ভয় করছ আর ধনী হওয়ার আশা রাখছ, তখনকার সাদাকা। আর দেরি কোরো না, যতক্ষণ না প্রাণ কণ্ঠনালিতে এসে পৌঁছায় আর তুমি বলো, অমুকের জন্য এত, অমুকের জন্য এত। অথচ তখন তো তা অমুকের হয়েই গেছে।'"
          },
          {
            "en": "Ibn Kathir explains the link: the best charity is given while you love wealth, are eager for it and need it, 'and that is why Allah said: and they give food despite their love for it'. The hadith is a general one on charity and is not tied to this verse by any report; the tie is Ibn Kathir's. Still, it names the state the verse praises. The gift that counts most is the one given while the hand still wants to close, not the bequest dictated at death.",
            "bn": "ইবন কাসীর যোগসূত্রটা বুঝিয়ে দেন। সবচেয়ে উত্তম সাদাকা হলো সেটি, যা দেওয়া হয় যখন সম্পদ আপনার প্রিয়, তার প্রতি আপনার লোভ আছে, আর তা আপনার দরকারও। 'এজন্যই আল্লাহ বলেছেন: আর তারা খাবারের প্রতি ভালোবাসা সত্ত্বেও খাবার খাওয়ায়।' হাদীসটি সাদাকা বিষয়ে একটি সাধারণ হাদীস। কোনো বর্ণনা একে এ আয়াতের সঙ্গে জুড়ে দেয়নি, জোড়াটা ইবন কাসীরের নিজের। তবু আয়াত যে অবস্থার প্রশংসা করে, হাদীসটি সেই অবস্থার নাম বলে দেয়। সবচেয়ে মূল্যবান দান সেটি, যা দেওয়া হয় হাত যখন এখনো মুঠো করে রাখতে চায়। মৃত্যুশয্যায় বলে যাওয়া অসিয়ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Humbled by Need, Left Fatherless",
          "bn": "অভাবে নত, বাবা-হারা"
        },
        "p": [
          {
            "en": "Then the three who are fed. Miskin, at-Tabari says, means those in need whom need has humbled. Al-Baghawi: a poor person who has no wealth. The Muyassar: a poor person unable to earn, who owns nothing of the world's goods. Al-Qurtubi relays from Ibn 'Abbas, through Abu Salih, that the miskin is he who goes round asking you for your wealth. Yatim, at-Tabari says, is the child whose father has died and who has nothing; al-Baghawi, a young child without a father; al-Qurtubi glosses it as the orphans of the Muslims.",
            "bn": "এবার সেই তিনজন, যাদের খাওয়ানো হয়। তাবারী বলেন, মিসকীন হলো অভাবী মানুষ, অভাব যাদের নত করে দিয়েছে। বাগাভীর ভাষায়, এমন গরিব, যার কোনো সম্পদ নেই। মুয়াসসার বলে, এমন গরিব, যে উপার্জন করতে অক্ষম, দুনিয়ার কোনো সম্বল যার হাতে নেই। কুরতুবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, মিসকীন সে, যে ঘুরে ঘুরে আপনার কাছে আপনার সম্পদ চায়। ইয়াতীম সম্পর্কে তাবারী বলেন, যে শিশুর বাবা মারা গেছে আর তার কিছুই নেই। বাগাভী বলেন, বাবা-হারা ছোট শিশু। কুরতুবী একে মুসলিমদের ইয়াতীম বলে ব্যাখ্যা করেন।"
          },
          {
            "en": "As-Sa'di adds a point about choosing: in their feeding they seek out the most deserving and the neediest of people, and the verse then names them. At-Tabari states the motive in a single clause. Allah praised these righteous ones for feeding such people seeking closeness to Him and His pleasure, and out of mercy for them. Both halves are there, devotion upward and compassion outward. The next verse, 76:9, gives what they say or intend as they feed, and is read on its own.",
            "bn": "সা'দী বাছাইয়ের একটি দিক যোগ করেন। খাওয়ানোর সময় তারা মানুষের মধ্যে সবচেয়ে হকদার আর সবচেয়ে অভাবী লোক খোঁজে, আর আয়াতটি তারপর তাদের নাম বলে দেয়। তাবারী তাদের উদ্দেশ্যটা এক কথায় বলেন। আল্লাহ এই নেককারদের প্রশংসা করেছেন, কারণ তারা এদের খাওয়াত আল্লাহর নৈকট্য আর তাঁর সন্তুষ্টির আশায়, আর এদের প্রতি দয়া থেকে। দুটো দিকই আছে: উপরের দিকে ইবাদত, আর মানুষের দিকে মমতা। পরের আয়াত, ৭৬:৯, বলে খাওয়ানোর সময় তারা কী বলে বা মনে রাখে। সেটার আলোচনা আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Captive From Either Side",
          "bn": "যে পক্ষেরই হোক, বন্দি তো বন্দি"
        },
        "p": [
          {
            "en": "The third, asir, the captive, is where the commentators differ most. At-Tabari defines him two ways: a fighter from the land of war taken by force, or one of the people of the qiblah taken and held in custody by right. Then he lays out the disagreement. Qatadah said Allah commanded good treatment of captives, and their captives in those days were idolaters; in another wording Qatadah adds, 'and your Muslim brother has more right that you feed him'. 'Ikrimah and al-Hasan likewise said the captives of that time were only polytheists. Ibn Kathir gives the same from Ibn 'Abbas.",
            "bn": "তৃতীয়জন আসীর, বন্দি। তাফসীরকারদের মতভেদ এখানেই সবচেয়ে বেশি। তাবারী দুইভাবে এর সংজ্ঞা দেন। হয় যুদ্ধরত দেশের কোনো যোদ্ধা, যাকে জোর করে ধরে আনা হয়েছে। নয়তো কিবলার অনুসারীদের কেউ, যাকে ন্যায্য কারণে ধরে আটক রাখা হয়েছে। তারপর তিনি মতভেদটা সাজিয়ে দেন। কাতাদা বলেছেন, আল্লাহ বন্দিদের সঙ্গে সদ্ব্যবহারের আদেশ দিয়েছেন, অথচ সেকালে তাদের বন্দিরা ছিল মুশরিক। আরেক বর্ণনায় কাতাদা যোগ করেন, 'আর তোমার মুসলিম ভাই তো খাওয়ানোর আরও বেশি হকদার।' ইকরিমা ও হাসানও বলেছেন, সে যুগের বন্দিরা মুশরিকই ছিল। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকেও একই কথা আনেন।"
          },
          {
            "en": "Others read it as the Muslim held in custody. Mujahid said the asir is the one imprisoned, al-mahbus; Ibn Kathir names Sa'id ibn Jubayr, al-Hasan and ad-Dahhak for 'from the people of the qiblah'. Sa'id ibn Jubayr, in at-Tabari's chain, says both: from the people of the qiblah and others, and 'Ata' agreed. At-Tabari's verdict is that the word covers both groups, and the statement stays general until something binding narrows it. The verse is not about those vow-keepers alone but about everyone with this description, then and until the Hour.",
            "bn": "অন্যরা একে আটক মুসলিম বলে পড়েছেন। মুজাহিদ বলেছেন, আসীর মানে কারাবন্দি, আল-মাহবূস। ইবন কাসীর 'কিবলার অনুসারীদের মধ্য থেকে' মতটির জন্য সা‘ঈদ ইবন জুবাইর, হাসান ও দাহহাকের নাম নেন। তাবারীর সনদে সা‘ঈদ ইবন জুবাইর দুটোই বলেন: কিবলার অনুসারী আর অন্যরাও। আতা-ও একই কথা বলেছেন। তাবারীর সিদ্ধান্ত হলো, শব্দটি দুই দলকেই ধারণ করে। আর মেনে নেওয়ার মতো কোনো দলিল সীমিত না করা পর্যন্ত কথাটি ব্যাপক থাকবে। আয়াতটি সে যুগের মানত পূরণকারীদের নিয়েই শুধু নয়। এ গুণ যার মধ্যে আছে, সে যুগে এবং কিয়ামত পর্যন্ত, তাদের সবার কথা বলছে।"
          },
          {
            "en": "Ibn Kathir supports the polytheist reading by saying that at Badr the Messenger ﷺ ordered his Companions to honour the captives, and they would put them before themselves at the morning meal; he names no collection for it here. Ma'arif al-Qur'an applies the word to all prisoners, Muslim offenders and non-Muslims alike, held under the Shari'ah, and calls feeding them, even non-Muslims, an act of reward. Al-Baghawi draws the same conclusion: feeding captives, even polytheists, is good and its reward is hoped for. The verse praises feeding a man who may well be an enemy.",
            "bn": "মুশরিক বন্দির মতের পক্ষে ইবন কাসীর বলেন, বদরের দিন রাসূল ﷺ সাহাবিদের বন্দিদের সম্মান করতে আদেশ দিয়েছিলেন, আর তাঁরা সকালের খাবারে বন্দিদের নিজেদের আগে রাখতেন। এখানে তিনি এর কোনো হাদীসগ্রন্থের নাম বলেননি। মাআরিফুল কুরআন শব্দটিকে সব বন্দির উপর প্রয়োগ করে, শরীয়তের নিয়মে আটক মুসলিম অপরাধী হোক বা অমুসলিম। তাদের খাওয়ানোকে, অমুসলিম হলেও, সওয়াবের কাজ বলে। বাগাভীর সিদ্ধান্তও একই: বন্দিদের খাওয়ানো, মুশরিক হলেও, ভালো কাজ, এর সওয়াবের আশা করা যায়। আয়াতটি এমন মানুষকে খাওয়ানোর প্রশংসা করছে, যে হয়তো শত্রুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Slave, Wife, or Captive of Madness",
          "bn": "দাস, স্ত্রী, নাকি পাগলামির বন্দি"
        },
        "p": [
          {
            "en": "Three wider readings stretch the word further. 'Ikrimah said the captives are slaves; Ibn Kathir reports it and recalls that the Prophet ﷺ urged good treatment of the enslaved in several hadiths. Abu Dawud records (5156), without a grading of his own, from 'Ali (RA): 'The last words which the Messenger of Allah ﷺ spoke were: Prayer, prayer; fear Allah about those whom your right hands possess.' That narration is general and is not tied to this verse.",
            "bn": "আরও তিনটি মত শব্দটিকে আরও প্রশস্ত করে। ইকরিমা বলেছেন, বন্দি মানে দাস। ইবন কাসীর এ মত উল্লেখ করে মনে করিয়ে দেন, নবী ﷺ একাধিক হাদীসে দাসদের সঙ্গে সদ্ব্যবহারের তাগিদ দিয়েছেন। আবু দাউদ (৫১৫৬) আলী (রাঃ) থেকে বর্ণনা করেছেন, নিজে কোনো মান উল্লেখ না করে: 'রাসূলুল্লাহ ﷺ-এর শেষ কথা ছিল: নামাজ, নামাজ। তোমাদের ডান হাত যাদের মালিক, তাদের ব্যাপারে আল্লাহকে ভয় করো।' বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "A second reading makes the captive a wife. Al-Qurtubi gives it from Abu Hamzah ath-Thumali, al-Baghawi with 'it has been said', and both rest it on the Prophet's ﷺ description of wives as 'awan, captives, in a man's household. At-Tirmidhi records that description within a longer Farewell Hajj sermon (1163), grades it hasan sahih, and himself explains 'awan as captives in your hands. A third reading is offered by al-Mawardi as a possibility, quoted by al-Qurtubi: the one lacking in reason, held captive by his madness.",
            "bn": "দ্বিতীয় মতে বন্দি মানে স্ত্রী। কুরতুবী এটি আনেন আবু হামযা সুমালী থেকে, আর বাগাভী আনেন 'বলা হয়েছে' দিয়ে। দুজনেই এর ভিত্তি করেন নবী ﷺ-এর সেই কথার উপর, যেখানে তিনি স্ত্রীদের পুরুষের ঘরে ‘আওয়ান, অর্থাৎ বন্দি বলেছেন। তিরমিযী বিদায় হজ্জের এক দীর্ঘ ভাষণের ভেতরে এ কথাটি বর্ণনা করেছেন (১১৬৩), একে হাসান সহীহ বলেছেন, আর নিজেই ‘আওয়ান শব্দের ব্যাখ্যা দিয়েছেন: তোমাদের হাতে বন্দি। তৃতীয় মতটি মাওয়ার্দী একটি সম্ভাবনা হিসেবে বলেছেন, কুরতুবী তা উদ্ধৃত করেন: যার বুদ্ধি অপূর্ণ, যে তার উন্মাদনার হাতে বন্দি।"
          },
          {
            "en": "Al-Qurtubi also records a claim of abrogation, attributed to Sa'id ibn Jubayr: feeding the miskin was abrogated by the verse of sadaqat, and feeding the captive by the verse of the sword. Others, he says, held the ruling still standing, feeding the orphan and the poor being voluntary. Al-Qurtubi himself leans to 'Ata's general view that the captive may be of the people of the qiblah or others, calling it a view that gathers all the rest. Feeding a polytheist captive is then an act of closeness to Allah, though from voluntary charity, not the obligatory kind.",
            "bn": "কুরতুবী রহিত হওয়ার একটি দাবিও লিখে রেখেছেন, যা সা‘ঈদ ইবন জুবাইরের নামে বর্ণিত। তাঁর মতে মিসকীনকে খাওয়ানোর বিধান সাদাকার আয়াত দিয়ে, আর বন্দিকে খাওয়ানোর বিধান তরবারির আয়াত দিয়ে রহিত হয়ে গেছে। কুরতুবী জানান, অন্যরা বলেছেন বিধানটি এখনো বহাল, ইয়াতীম ও মিসকীনকে খাওয়ানো স্বেচ্ছায় করা দান। কুরতুবী নিজে আতার ব্যাপক মতের দিকে ঝোঁকেন: বন্দি কিবলার অনুসারী হতে পারে, অন্য কেউও হতে পারে। তাঁর ভাষায়, এ মত বাকি সব মতকে এক করে। তাহলে মুশরিক বন্দিকে খাওয়ানোও আল্লাহর নৈকট্যের কাজ। তবে তা নফল সাদাকা থেকে, ফরজ সাদাকা থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories Told About Its Revelation",
          "bn": "নাযিলের প্রেক্ষাপট নিয়ে নানা বর্ণনা"
        },
        "p": [
          {
            "en": "Several occasions of revelation are relayed for this verse, and none is settled. Al-Baghawi and al-Qurtubi both report from Muqatil that it came down about a man of the Ansar who in a single day fed a poor man, an orphan and a captive. Al-Qurtubi, under 76:9, adds others: that it concerned seven Emigrants who took charge of the captives of Badr, as al-Mawardi mentions; and a story from ath-Tha'labi of an Ansari couple who fed three hungry petitioners in turn. Al-Baghawi opens them by noting that the scholars differed over the cause of revelation.",
            "bn": "এ আয়াত নাযিলের কয়েকটি প্রেক্ষাপট বর্ণিত হয়েছে, কোনোটাই প্রতিষ্ঠিত নয়। বাগাভী ও কুরতুবী দুজনেই মুকাতিল থেকে জানান, আয়াতটি এক আনসারী ব্যক্তিকে নিয়ে নেমেছে, যিনি একই দিনে এক মিসকীন, এক ইয়াতীম আর এক বন্দিকে খাইয়েছিলেন। কুরতুবী ৭৬:৯ আয়াতের আলোচনায় আরও কয়েকটি বর্ণনা আনেন। মাওয়ার্দীর উল্লেখমতে, এটি সেই ৭ জন মুহাজির সম্পর্কে, যাঁরা বদরের বন্দিদের দায়িত্ব নিয়েছিলেন। আর সা‘লাবীর বরাতে এক আনসারী দম্পতির ঘটনা, যাঁরা পরপর তিনজন ক্ষুধার্ত প্রার্থীকে খাইয়েছিলেন। বাগাভী এগুলোর শুরুতেই বলে নেন, নাযিলের কারণ নিয়ে আলেমদের মতভেদ আছে।"
          },
          {
            "en": "The best known is told of 'Ali ibn Abi Talib (RA). Al-Baghawi relays, through Mujahid and 'Ata' from Ibn 'Abbas, that 'Ali (RA) worked for a Jewish man for some barley, and the household cooked it a third at a time; each time it was ready a poor man, then an orphan, then a polytheist captive asked, was given it, and they went hungry that day. Al-Baghawi passes no judgement on it. Al-Qurtubi relays a longer version, through Layth from Mujahid from Ibn 'Abbas, with Fatimah (RA), a servant girl, their two young sons and a vow of three days' fasting.",
            "bn": "সবচেয়ে প্রসিদ্ধ বর্ণনাটি আলী ইবন আবী তালিব (রাঃ)-কে নিয়ে। বাগাভী মুজাহিদ ও আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আলী (রাঃ) কিছু যবের বিনিময়ে এক ইহুদির কাজ করেছিলেন। পরিবারটি সেই যব তিনটি ভাগে ভাগ করে এক এক ভাগ রান্না করল। প্রতিবার খাবার তৈরি হতেই কেউ এসে চাইল: প্রথমে এক মিসকীন, তারপর এক ইয়াতীম, তারপর এক মুশরিক বন্দি। প্রত্যেককে খাবারটা দিয়ে দেওয়া হলো, আর সেদিন তাঁরা না খেয়ে রইলেন। বাগাভী এ বর্ণনা নিয়ে কোনো মন্তব্য করেননি। কুরতুবী লাইসের সূত্রে মুজাহিদ হয়ে ইবন আব্বাস (রাঃ) থেকে একটি দীর্ঘতর রূপ আনেন। তাতে আছেন ফাতিমা (রাঃ), এক দাসী, তাঁদের দুই ছোট ছেলে, আর তিন দিন রোজা রাখার মানত।"
          },
          {
            "en": "Al-Qurtubi judges that longer narration plainly: a report that is not sound and not established. He quotes al-Hakim at-Tirmidhi, in Nawadir al-Usul, calling it embellished and counterfeit, arguing that providing for dependants is a duty and that no thinking person would suppose 'Ali (RA) kept small children hungry for three days. Al-Qurtubi's own conclusion is that the correct view is that the verse came down about all the righteous and everyone who does a good deed, so it is general. What it praises is open to any household, then and now.",
            "bn": "দীর্ঘ বর্ণনাটি নিয়ে কুরতুবীর রায় পরিষ্কার: এটি সহীহ নয়, প্রমাণিতও নয়। তিনি 'নাওয়াদিরুল উসূল' গ্রন্থ থেকে হাকীম তিরমিযীর কথা উদ্ধৃত করেন, যিনি একে সাজানো ও জাল বলেছেন। তাঁর যুক্তি, পরিবার-পরিজনের ভরণপোষণ দেওয়া ফরজ। কোনো বুদ্ধিমান মানুষ ভাবতে পারে না যে আলী (রাঃ) ছোট ছোট শিশুদের টানা তিনটি দিন অনাহারে রেখেছেন। কুরতুবীর নিজের সিদ্ধান্ত হলো, সঠিক মত এই যে আয়াতটি সব নেককার আর যে-ই ভালো কাজ করে, তাদের সবার সম্পর্কে নেমেছে। তাই এর বিধান ব্যাপক। আয়াত যে কাজের প্রশংসা করে, তার দরজা সব ঘরের জন্য খোলা, তখনও, এখনও।"
          }
        ]
      }
    ]
  },
  "76:9": {
    "sections": [
      {
        "h": {
          "en": "The Voice Turns to We",
          "bn": "হঠাৎ 'আমরা' বলে কথা"
        },
        "p": [
          {
            "en": "Innama nut'imukum li-wajhi llah, la nuridu minkum jaza'an wa-la shukura: we feed you only for the Face of Allah; we want from you neither repayment nor thanks. Until now the righteous were 'they': they keep vows in 76:7, they give food in 76:8. Here, with no 'they said' in the Arabic, the verb of 76:8 returns with two sides facing each other: we feed, and you are fed. At-Tabari supplies the missing word, yaquluna, they say, and places it at the moment of feeding. Ibn Kathir supplies it as 'saying'. What kind of saying it was is where the commentaries part.",
            "bn": "ইন্নামা নুত'ইমুকুম লিওয়াজহিল্লাহ, লা নুরীদু মিনকুম জাযাআন ওয়ালা শুকূরা: আমরা তোমাদের খাওয়াই শুধু আল্লাহর চেহারার জন্য; তোমাদের কাছে প্রতিদান চাই না, কৃতজ্ঞতাও না। এতক্ষণ নেককাররা ছিলেন 'তারা': ৭৬:৭ আয়াতে তারা মানত পূরণ করে, ৭৬:৮ আয়াতে খাবার খাওয়ায়। এখানে আরবিতে 'তারা বলে' কথাটা নেই, অথচ ৭৬:৮ আয়াতের সেই ক্রিয়াই ফিরে আসে দুই পক্ষকে মুখোমুখি বসিয়ে: আমরা খাওয়াই, তোমরা খাও। না-বলা শব্দটা তাবারী জুগিয়ে দেন, ইয়াকূলূনা, তারা বলে, আর কথাটাকে বসান খাওয়ানোর মুহূর্তে। ইবন কাসীরও একই অর্থের শব্দ যোগ করেন। তবে এ কেমন বলা, সেখানেই তাফসীরগুলো আলাদা হয়ে যায়।"
          },
          {
            "en": "This article stays with the ten words themselves. Who the needy, the orphan and the captive are, and the accounts told of the occasion, belong to 76:8. Al-Qurtubi gives several of those accounts under our verse, among them a long one about the Prophet's ﷺ household; none of them is retold here. His own conclusion, that the passage is about all the righteous, leaves the sentence open to anyone who feeds another. Three questions remain. Were the words spoken? What does 'for the Face of Allah' mean? And what exactly is being turned down?",
            "bn": "এ লেখা থাকছে আয়াতের দশটি শব্দ নিয়েই। মিসকীন, ইয়াতীম আর বন্দি কারা, আর কোন ঘটনায় এ আয়াত নাযিল হয়েছে বলে বর্ণনা আছে, সেসব ৭৬:৮ আয়াতের আলোচনায়। কুরতুবী এমন কয়েকটি বর্ণনা আমাদের আয়াতের নিচেই এনেছেন, তার একটি নবী ﷺ-এর পরিবারকে নিয়ে লম্বা এক বর্ণনা। এখানে সেগুলো আর বলা হচ্ছে না। তাঁর নিজের সিদ্ধান্ত, আয়াতগুলো সব নেককারের কথা বলে। তাই যে-ই কাউকে খাওয়ায়, বাক্যটা তার জন্যও খোলা। বাকি থাকে তিনটি প্রশ্ন। কথাগুলো কি মুখে বলা হয়েছিল? 'আল্লাহর চেহারার জন্য' মানে কী? আর ঠিক কোন জিনিসটা তাঁরা চাইছেন না?"
          }
        ]
      },
      {
        "h": {
          "en": "With the Tongue, to the Guest",
          "bn": "মেহমানের সামনে মুখের কথা"
        },
        "p": [
          {
            "en": "One reading takes the words as speech. Al-Qurtubi opens his comment with it: they say with their tongues, bi-alsinatihim, to the needy one, the orphan and the captive. At-Tabari's paraphrase sounds the same. They say to those they are feeding: we do not want from you, O people, any reward or thanks for our feeding you. The 'you' in nut'imukum sits easily here, since someone is being addressed. Yet neither commentator stops there. Each goes on to report early authorities who said that none of this was uttered, and neither says in so many words which view he prefers.",
            "bn": "এক ব্যাখ্যায় এগুলো মুখে বলা কথা। কুরতুবী তাঁর আলোচনা শুরুই করেন এটি দিয়ে: তারা নিজেদের জিহ্বায়, বিআলসিনাতিহিম, মিসকীন, ইয়াতীম ও বন্দিকে বলে। তাবারীর ব্যাখ্যাও শুনতে একই রকম। যাদের খাওয়াচ্ছে, তাদের তারা বলে: হে লোকেরা, তোমাদের খাওয়ানোর বদলে তোমাদের কাছে আমরা কোনো প্রতিদান বা কৃতজ্ঞতা চাই না। নুত'ইমুকুম শব্দের 'তোমাদের' এখানে সহজেই মানিয়ে যায়, কারণ সামনে শ্রোতা আছে। তবে দুজনের কেউই এখানে থেমে যান না। প্রথম যুগের যাঁরা বলেছেন এর কিছুই মুখে উচ্চারণ করা হয়নি, তাঁদের কথাও দুজনে আনেন। কোন মতটি তাঁদের কাছে এগিয়ে, তা কেউ স্পষ্ট করে বলেননি।"
          },
          {
            "en": "If it was said aloud, it did something for the person eating. This is our reflection and not a commentator's: whoever takes food from a stranger may wonder what will be asked of him later. The sentence answers before he has to ask. Nothing is owed, now or when fortunes change. Spoken gently, it lets a hungry person eat without lowering his eyes. Spoken to be overheard, the same words would be fishing for the praise they refuse.",
            "bn": "মুখে বলা হয়ে থাকলে যে খাচ্ছে তার একটা উপকার হয়েছিল। এটি আমাদের ভাবনা, কোনো তাফসীরকারের কথা নয়। অচেনা কারও হাত থেকে খাবার নিলে মনে খটকা লাগতে পারে, পরে এর বদলে কী চাওয়া হবে? প্রশ্নটা মুখে আনার আগেই বাক্যটা জবাব দিয়ে দেয়। কোনো দেনা রইল না, আজও না, দিন বদলালেও না। নরম গলায় বললে ক্ষুধার্ত মানুষটি চোখ না নামিয়ে খেতে পারে। আবার লোককে শোনানোর জন্য বললে এই কথাগুলোই সেই প্রশংসা খুঁজে বেড়ায়, যা মুখে ফিরিয়ে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Only Allah Overheard",
          "bn": "যে কথা শুধু আল্লাহ জানতেন"
        },
        "p": [
          {
            "en": "The other reading comes from two early authorities. At-Tabari gives it with his chains, both through Salim. Mujahid said that they did not speak it, but Allah knew it from their hearts and praised them for it, so that whoever desires may desire the same. Sa'id ibn Jubayr said it with an oath: by Allah, they did not say it with their tongues. Ibn Kathir joins the two names to one wording. Al-Baghawi reports only this view, from both men, and sets no other beside it.",
            "bn": "অন্য ব্যাখ্যাটি আসে প্রথম যুগের দুজনের কাছ থেকে। তাবারী নিজের সনদসহ তা আনেন, দুটি সনদই সালিমের মাধ্যমে। মুজাহিদ বলেন, তারা এ কথা মুখে আনেনি; আল্লাহই তাদের অন্তর থেকে তা জেনেছেন আর এর জন্য তাদের প্রশংসা করেছেন, যাতে আগ্রহী মানুষ এমন হতে আগ্রহী হয়। সাঈদ ইবন জুবাইর কসম করে বলেন: আল্লাহর কসম, তারা জিহ্বায় এ কথা বলেনি। ইবন কাসীর দুজনের নামে একটিই ভাষ্য দেন। বাগাভী দুজনের বরাতে শুধু এ মতটিই আনেন, পাশে আর কোনো মত রাখেন না।"
          },
          {
            "en": "The last clause deserves a pause: li-yarghaba fi dhalika raghib, so that one who desires may desire it. On this reading the sentence was never heard at the meal. Allah knew what was in their hearts and put it into words, and people have recited those words ever since. What the givers kept to themselves became an invitation to everyone who hears the surah. Al-Qurtubi also sets down a line from Ibn 'Abbas (RA): such were their intentions in this world when they gave the food.",
            "bn": "শেষের অংশটায় একটু থামা দরকার: লিইয়ারগাবা ফী যালিকা রাগিব, যাতে আগ্রহী মানুষ এতে আগ্রহী হয়। এ ব্যাখ্যায় খাওয়ার সময় বাক্যটা কেউ শোনেইনি। তাদের মনে কী ছিল, আল্লাহ জানতেন। তিনিই তা ভাষায় আনলেন, আর তখন থেকে মানুষ সেই কথা তিলাওয়াত করে আসছে। দাতারা যা নিজেদের মনে রেখেছিলেন, সূরাটি যে-ই শোনে তার জন্য তা দাওয়াত হয়ে গেল। কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি কথাও আনেন: দুনিয়ায় খাবার খাওয়ানোর সময় তাদের নিয়ত এমনই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Deed Does the Talking",
          "bn": "কাজই যখন কথা বলে"
        },
        "p": [
          {
            "en": "A third way of putting it stands between the two. Ibn Kathir writes that they were saying this bi-lisan al-hal, with the tongue of their state, and then quotes Mujahid and Sa'id. As-Sa'di uses the same phrase: by their spending and feeding they aim at the Face of Allah, and they say with the tongue of their state what the verse says. The mouth may be silent, in other words, while the way a person acts says it for him. Al-Muyassar, explaining 76:7 to 76:10 together, chooses different words: they say within themselves, fi anfusihim, that they do this good seeking Allah's pleasure.",
            "bn": "এ দুইয়ের মাঝখানে আরেকভাবে কথাটা বলা হয়েছে। ইবন কাসীর লেখেন, তারা এ কথা বলছিল বিলিসানিল হাল, অর্থাৎ অবস্থার ভাষায়। এরপরই তিনি মুজাহিদ ও সাঈদের কথা আনেন। সা'দীও একই শব্দ ব্যবহার করেন: খরচ করে আর খাইয়ে তারা আল্লাহর চেহারা চায়, আর আয়াতের কথাটা তারা বলে অবস্থার ভাষায়। সোজা কথায়, মুখ হয়তো চুপ, কিন্তু মানুষটার আচরণই তার হয়ে বলে দেয়। মুয়াসসার ৭৬:৭ থেকে ৭৬:১০ একসঙ্গে ব্যাখ্যা করতে গিয়ে অন্য শব্দ বেছে নেয়: তারা মনে মনে বলে, ফী আনফুসিহিম, এ ভালো কাজ তারা করছে আল্লাহর সন্তুষ্টি চেয়ে।"
          },
          {
            "en": "So the sides are these: spoken with the tongue, never uttered but known to Allah from the heart, said by the state they were in, or said inwardly. This page does not settle it. What they share is plain. On every reading the sentence was true of the people it describes, and none of these comments makes it a formula that a giver must recite over a plate.",
            "bn": "তাহলে মতগুলো দাঁড়ায় এমন: মুখে বলা হয়েছে; কখনো উচ্চারণ হয়নি, আল্লাহ অন্তর থেকে জেনেছেন; অবস্থাই তা বলেছে; অথবা মনে মনে বলা হয়েছে। এ লেখা কোনো একটিকে চূড়ান্ত করছে না। মিলের জায়গাটা পরিষ্কার। যে ব্যাখ্যাই ধরা হোক, আয়াত যাদের কথা বলছে তাদের বেলায় বাক্যটা সত্য ছিল। আর খাবারের থালা সামনে রেখে দাতাকে এ বাক্য পড়তেই হবে, এমন কথা এসব ব্যাখ্যার কোথাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reward, but Not From You",
          "bn": "সওয়াব চাই, তবে তোমাদের কাছে নয়"
        },
        "p": [
          {
            "en": "Li-wajhi llah, for the Face of Allah: the commentators explain the phrase by what the givers hoped for. At-Tabari: seeking Allah's pleasure and nearness to Him. Ibn Kathir: hoping for Allah's reward and His pleasure. Al-Muyassar: seeking what pleases Allah, and seeking His reward. Al-Qurtubi alone puts fear beside hope: for Allah, in dread of His punishment and in longing for His reward. That fear has a footing in the passage itself, for in the next verse, 76:10, the same speakers give it as their reason: we fear from our Lord a Day that is stern and distressful.",
            "bn": "লিওয়াজহিল্লাহ, আল্লাহর চেহারার জন্য। দাতারা কী আশা করছিলেন, তাফসীরকারেরা তা দিয়েই কথাটা বোঝান। তাবারী: আল্লাহর সন্তুষ্টি আর তাঁর নৈকট্য চেয়ে। ইবন কাসীর: আল্লাহর সওয়াব ও সন্তুষ্টির আশায়। মুয়াসসার: আল্লাহ যাতে খুশি হন তা চেয়ে, আর তাঁর সওয়াব চেয়ে। আশার পাশে ভয়কে রাখেন একা কুরতুবী: আল্লাহর জন্য, তাঁর আযাবের ভয়ে আর তাঁর সওয়াবের আকাঙ্ক্ষায়। এ ভয়ের সূত্র আয়াতগুলোর ভেতরেই আছে। ঠিক পরের আয়াত ৭৬:১০-এ এই মানুষেরাই কারণ হিসেবে বলে: আমরা আমাদের রবের পক্ষ থেকে এক কঠিন, ভয়ংকর দিনের ভয় করি।"
          },
          {
            "en": "None of this describes people who want nothing at all. The refusal carries one small word, minkum, from you. They do hope for a reward, and three of these glosses say so openly; they do not want it from the person eating. The surah later answers that hope, and the article on 76:12 to 76:22 follows how the words for repayment and thanks come back there as gifts from Allah. The same aim is named in 2:272 and 92:20. The article on 55:26 and 55:27 sets this verse beside 18:28, where the Face is again what is sought.",
            "bn": "এর কোনোটিই এমন মানুষের ছবি নয়, যারা কিছুই চায় না। না-চাওয়ার বাক্যে ছোট একটি শব্দ আছে, মিনকুম, তোমাদের কাছ থেকে। সওয়াবের আশা তাদের আছেই, উপরের তিনটি ব্যাখ্যা তা খোলাখুলি বলে। শুধু যে খাচ্ছে, তার কাছ থেকে তারা তা চায় না। সূরাটি পরে সেই আশার জবাব দেয়। প্রতিদান আর কৃতজ্ঞতার শব্দ দুটি সেখানে কীভাবে আল্লাহর দান হয়ে ফিরে আসে, তা আছে ৭৬:১২ থেকে ৭৬:২২ আয়াতের আলোচনায়। একই উদ্দেশ্যের কথা আছে ২:২৭২ ও ৯২:২০ আয়াতে। ৫৫:২৬ ও ৫৫:২৭ আয়াতের আলোচনায় এ আয়াতের পাশে রাখা হয়েছে ১৮:২৮, সেখানেও চাওয়ার বিষয় আল্লাহর চেহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Money, Not Mention",
          "bn": "টাকা নয়, নামডাকও নয়"
        },
        "p": [
          {
            "en": "Two things are turned down. Jaza' is the return: at-Tabari glosses it as thawab, a reward, al-Qurtubi as mukafa'a, a repayment, and al-Muyassar as 'iwad, something given in exchange. Shukur is the thanks. Al-Qurtubi: nor that you praise us for it. Al-Muyassar: we do not aim at praise or commendation from you. As-Sa'di puts the pair most briefly, no return in money and no praise in words. Between them the two words cover what a person can give back, whether it is in the hand or on the tongue.",
            "bn": "দুটি জিনিস তারা চায় না। জাযা মানে বিনিময়। তাবারী এর অর্থ করেন সাওয়াব, প্রতিদান; কুরতুবী করেন মুকাফাআহ, শোধ; আর মুয়াসসার করে ইওয়ায, বদলে দেওয়া জিনিস। শুকূর হলো কৃতজ্ঞতা। কুরতুবীর কথায়: এর জন্য তোমরা আমাদের প্রশংসা করবে, তা-ও চাই না। মুয়াসসারের কথায়: তোমাদের কাছ থেকে প্রশংসা বা গুণগান আমাদের উদ্দেশ্য নয়। সা'দী জোড়াটা বলেন সবচেয়ে সংক্ষেপে: টাকাপয়সার প্রতিদান নয়, মুখের প্রশংসাও নয়। মানুষ যা ফিরিয়ে দিতে পারে, হাতে হোক বা মুখে, দুই শব্দ মিলে তার সবটাই ধরে ফেলে।"
          },
          {
            "en": "Ibn Kathir adds a detail to the second: nor that you thank us 'inda n-nas, before people. That is narrower than thanks itself; it is the mention that builds a name. As-Sa'di and al-Muyassar speak of praise without that limit. On the form of the word, at-Tabari allows two explanations: a plural of shukr, as fulus is of fals, or a verbal noun like qu'ud, sitting, and khuruj, going out. Al-Baghawi gives only the second.",
            "bn": "দ্বিতীয়টির সঙ্গে ইবন কাসীর একটু বাড়তি কথা যোগ করেন: ইনদান নাস, মানুষের সামনে তোমরা আমাদের কৃতজ্ঞতা জানাবে, তা-ও চাই না। এটি শুধু কৃতজ্ঞতার চেয়ে সরু অর্থ; এতে মানুষের নাম ছড়ায়। সা'দী ও মুয়াসসার প্রশংসার কথা বলেন এমন কোনো সীমা না টেনে। শব্দের গঠন নিয়ে তাবারী দুটি ব্যাখ্যার সুযোগ রাখেন। হয় এটি শুকর শব্দের বহুবচন, যেমন ফালস থেকে ফুলূস; নয়তো কু'ঊদ (বসা) আর খুরূজ (বের হওয়া) শব্দের মতো কাজের নাম। বাগাভী শুধু দ্বিতীয়টি বলেন।"
          },
          {
            "en": "Think of who is being fed. A person in need, a child without a father and a captive have little to pay with. A word of thanks may be the one thing they can still offer, and the sentence releases them even from that. This too is our own reflection. Many of us would never ask a poor person to pay us back, yet we feel it when the thank-you does not come. The verse names that second wish right after the first, as one more thing a giver can want, and can stop wanting.",
            "bn": "কাদের খাওয়ানো হচ্ছে, একবার ভাবুন। অভাবী মানুষ, বাবা-হারা শিশু আর বন্দি, শোধ দেওয়ার মতো তাদের তেমন কিছু নেই। হয়তো শুধু একটা কৃতজ্ঞতার কথাই তারা দিতে পারে, আর বাক্যটা সেই দায় থেকেও তাদের ছেড়ে দেয়। এটিও আমাদের নিজেদের ভাবনা। গরিব মানুষের কাছে টাকা ফেরত চাওয়ার কথা আমাদের অনেকের মাথায়ই আসে না। কিন্তু ধন্যবাদটা না এলে মনে ঠিকই লাগে। আয়াত প্রথম চাওয়ার পরপরই এই দ্বিতীয় চাওয়ার নাম নেয়। দাতার মনে এ চাওয়াও থাকতে পারে, আর তা ছেড়েও দেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Guest's Side of It",
          "bn": "যিনি পেলেন, তাঁর করণীয়"
        },
        "p": [
          {
            "en": "The commentaries read here bring no hadith to explain these words. A general one, not attached to the verse, speaks to the person who receives. Abu Dawud records it (1672) from 'Abdullah ibn 'Umar (RA), with no grading of his own. Among other instructions, the Prophet ﷺ tells anyone who has been done a kindness to recompense the one who did it, and, if he lacks the means, to pray for that person until he feels it has been repaid.",
            "bn": "এখানে পড়া তাফসীরগুলো এ কথাগুলোর ব্যাখ্যায় কোনো হাদীস আনে না। তবে সাধারণ একটি হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়, কথা বলে যিনি পেলেন তাঁর সঙ্গে। আবু দাউদ এটি বর্ণনা করেছেন (১৬৭২) আবদুল্লাহ ইবন উমর (রাঃ) থেকে, নিজে কোনো মান উল্লেখ করেননি। অন্য কয়েকটি নির্দেশের সঙ্গে নবী ﷺ সেখানে বলেন, কেউ উপকার করলে তার প্রতিদান দিতে হবে। সামর্থ্য না থাকলে তার জন্য দোয়া করে যেতে হবে, যতক্ষণ না মনে হয় শোধ হয়ে গেছে।"
          },
          {
            "en": "The Arabic command there is fa-kafi'uhu, recompense him, from the same root as mukafa'a, the word al-Qurtubi uses for the return these givers do not want. The verse and the hadith speak to different people. The one who gives is shown wanting no repayment. The one who receives is told to offer it, and to pray when he has nothing else. So 'no need to thank me' tells nobody to stop being grateful. Thanking people stays a good habit, and narrations about it are at 93:11. Nor does the verse ask a giver to push thanks away when it comes.",
            "bn": "হাদীসটির আরবি আদেশ হলো ফাকাফিঊহু, তার প্রতিদান দাও। কুরতুবী যে মুকাফাআহ শব্দ দিয়ে এই দাতাদের না-চাওয়া প্রতিদান বুঝিয়েছেন, এটি সেই একই ধাতু থেকে আসা। আয়াত আর হাদীস কথা বলে দুই আলাদা মানুষের সঙ্গে। যিনি দেন, তিনি শোধ চান না। যিনি পান, তাঁকে বলা হচ্ছে শোধ দিতে, আর কিছুই না থাকলে দোয়া করতে। তাই 'ধন্যবাদ লাগবে না' কথাটা কাউকে কৃতজ্ঞতা ছাড়তে বলে না। মানুষকে ধন্যবাদ দেওয়া ভালো অভ্যাসই থাকে, এ নিয়ে কয়েকটি হাদীস আছে ৯৩:১১ আয়াতের আলোচনায়। আর কেউ কৃতজ্ঞতা জানালে তা ফিরিয়ে দিতে হবে, আয়াত দাতাকে এমন কথাও বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Window Into Other Hearts",
          "bn": "অন্যের নিয়ত মাপার আয়াত নয়"
        },
        "p": [
          {
            "en": "The verse praises certain givers; it does not hand us a measure for others. On the reading of Mujahid and Sa'id, their motive is known only because Allah knew it from their hearts, and no onlooker has that knowledge. So the verse licenses no verdict on the sincerity of any living person or community: not the donor whose name is on a wall, not the charity that thanks its supporters in public, not the guest who forgot to thank us. What spoils a gift, reminders, hurt and the wish for increase, is discussed at 2:264 and 30:39.",
            "bn": "আয়াতটি কিছু দাতার প্রশংসা করে, অন্যদের মাপার ফিতা আমাদের হাতে তুলে দেয় না। মুজাহিদ ও সাঈদের ব্যাখ্যায় তাদের নিয়ত জানা গেছে শুধু এ কারণে যে আল্লাহ তাদের অন্তর থেকে তা জেনেছেন। বাইরে থেকে দেখা কোনো মানুষের সেই জ্ঞান নেই। তাই জীবিত কোনো ব্যক্তি বা সমাজের ইখলাস নিয়ে রায় দেওয়ার অনুমতি এ আয়াত দেয় না। যে দাতার নাম দেয়ালে লেখা, যে সংস্থা সবার সামনে দাতাদের ধন্যবাদ দেয়, যে মেহমান আমাদের ধন্যবাদ দিতে ভুলে গেছে, কারও ব্যাপারেই না। দান কিসে নষ্ট হয়, খোঁটা, কষ্ট দেওয়া আর বাড়তি পাওয়ার লোভ, সে আলোচনা আছে ২:২৬৪ ও ৩০:৩৯ আয়াতে।"
          },
          {
            "en": "Nor is it a reason to leave one's own family unfed. Under this verse al-Qurtubi quotes al-Hakim at-Tirmidhi, who recalls two hadiths about what a person owes to his household: that the best charity is given from what is left over once one's needs are met, and that it is sin enough to neglect those who depend on you. The hadiths themselves are quoted at 2:219 and 4:85.",
            "bn": "নিজের পরিবারকে না খাইয়ে রাখার অজুহাতও এ আয়াত নয়। এ আয়াতের নিচে কুরতুবী হাকীম তিরমিযীর কথা আনেন। পরিবারের প্রতি মানুষের দায়িত্ব নিয়ে তিনি দুটি হাদীস মনে করিয়ে দেন। একটির কথা, নিজের প্রয়োজন মেটার পর যা বাঁচে, তা থেকে দেওয়া দানই সেরা। অন্যটির কথা, যাদের ভরণপোষণ আপনার উপর, তাদের অবহেলা করাই গুনাহ হিসেবে যথেষ্ট। হাদীস দুটি উদ্ধৃত আছে ২:২১৯ ও ৪:৮৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "What is left is a question for one's own hand. After the plate has gone, what am I still waiting for? A message, a mention, a favour to be remembered later? If none of them comes and the gift feels wasted, the waiting has shown me something. The sentence need not be said aloud. It can be said before knocking on the door, to the One whose answer is wanted: this is for You, and I ask nothing for it from them.",
            "bn": "বাকি থাকে নিজের হাতের কাছে একটা প্রশ্ন। খাবারের থালাটা চলে যাওয়ার পরও আমি কিসের অপেক্ষায় আছি? একটা মেসেজ, কারও মুখে আমার নাম, নাকি এমন এক উপকার, যা পরে মনে রাখা হবে? এর কিছুই যদি না আসে, আর দানটা জলে গেল বলে মনে হয়, তবে ওই অপেক্ষাই আমাকে কিছু একটা দেখিয়ে দিল। বাক্যটা জোরে বলার দরকার নেই। দরজায় টোকা দেওয়ার আগে মনে মনে তাঁকেই বলা যায়, যাঁর জবাবটা আমি চাই: এটা আপনার জন্য, এদের কাছে এর বদলে কিছু চাই না।"
          }
        ]
      }
    ]
  },
  "76:10": {
    "sections": [
      {
        "h": {
          "en": "One Speech Across Two Verses",
          "bn": "দুই আয়াত জুড়ে এক কথা"
        },
        "p": [
          {
            "en": "Inna nakhafu min rabbina yawman 'abusan qamtarira: we fear from our Lord a Day that frowns, grim and hard. In 76:9 the people who feed the needy, the orphan and the captive say what they want, the Face of Allah, and what they do not want, repayment or thanks. These seven Arabic words finish their speech. No new speaker comes in; the 'we' who feed are the 'we' who fear.",
            "bn": "ইন্না নাখাফু মির রব্বিনা ইয়াওমান আবূসান কামতারীরা: আমরা আমাদের রবের কাছ থেকে এমন এক দিনকে ভয় করি, যে দিন ভ্রুকুটি-ভরা, ভীষণ কঠিন। মিসকীন, ইয়াতীম আর বন্দিকে যারা খাওয়ায়, ৭৬:৯ আয়াতে তারা বলেছে কী চায় আর কী চায় না। চায় আল্লাহর চেহারা; প্রতিদান বা কৃতজ্ঞতা চায় না। আরবির এই সাতটি শব্দে তাদের কথা শেষ হয়। নতুন কোনো বক্তা আসেনি। যে 'আমরা' খাওয়ায়, সেই 'আমরা'ই ভয় করে।"
          },
          {
            "en": "At-Tabari reads the two verses as one statement. We do not feed you, he has them say, to ask you for a return or for thanks; we feed you in the hope that our Lord will keep us safe from His punishment on a Day whose terror is severe and whose affair is immense. Ibn Kathir follows the same thread: we do this only so that perhaps Allah will have mercy on us and meet us with His gentleness on that Day.",
            "bn": "তাবারী দুই আয়াতকে একটানা একটি কথা হিসেবে পড়েন। তাঁর ব্যাখ্যায় তারা বলছে: তোমাদের কাছে বিনিময় বা কৃতজ্ঞতা চাইতে তোমাদের খাওয়াই না। খাওয়াই এই আশায় যে, যে দিনের বিভীষিকা প্রচণ্ড আর ব্যাপার বিরাট, সেই দিনে আমাদের রব তাঁর শাস্তি থেকে আমাদের নিরাপদ রাখবেন। ইবন কাসীরও একই সুতো ধরে এগোন: আমরা এটা করি শুধু এজন্য যে, হয়তো আল্লাহ আমাদের উপর রহম করবেন আর সেই দিনে তাঁর কোমলতা দিয়ে আমাদের গ্রহণ করবেন।"
          },
          {
            "en": "Was it said aloud? The question covers the whole speech, and the reflection on 76:9 sets out the answers: spoken to the guest, said by their state, or, with Mujahid and Sa'id ibn Jubayr, never uttered and known to Allah from their hearts. Al-Muyassar, explaining the verses together, has them say it within themselves. As for the accounts of who these people were, the reflection on 76:8 gives them, along with what was said about their soundness. Under this verse itself, the commentaries read here mention no occasion of revelation.",
            "bn": "কথাটা কি মুখে বলা হয়েছিল? প্রশ্নটা পুরো বক্তব্য নিয়েই, আর ৭৬:৯ আয়াতের আলোচনায় উত্তরগুলো সাজানো আছে: মেহমানকে মুখে বলা হয়েছে, অবস্থার ভাষায় বলা হয়েছে, কিংবা মুজাহিদ ও সাঈদ ইবন জুবাইরের মতে কখনো উচ্চারণই হয়নি, আল্লাহ অন্তর থেকে জেনেছেন। মুয়াসসার আয়াতগুলো একসঙ্গে ব্যাখ্যা করে বলে, তারা মনে মনে এ কথা বলে। এ মানুষগুলো কারা ছিলেন, সে বিষয়ের বর্ণনা আর সেগুলোর শুদ্ধতা নিয়ে যা বলা হয়েছে, তা আছে ৭৬:৮ আয়াতের আলোচনায়। এ আয়াতের নিচে এখানে পড়া তাফসীরগুলো নাযিলের কোনো ঘটনা উল্লেখ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dread That Still Hopes",
          "bn": "যে ভয় আশা ছাড়ে না"
        },
        "p": [
          {
            "en": "The verse says fear, yet both paraphrases are built on hope. At-Tabari's phrase is raja'an minna, out of hope on our part, that our Lord will make us safe. Ibn Kathir's word is la'alla, perhaps: perhaps Allah will have mercy on us. Neither of them stops to explain the change. Our own guess is simple. Someone who feared that Day and had no hope at all would see little use in feeding anybody. The plate in their hands already shows that they expect mercy to be possible.",
            "bn": "আয়াতে আছে ভয়ের কথা, অথচ দুজনের ব্যাখ্যাই দাঁড়িয়ে আছে আশার উপর। তাবারীর শব্দ রাজাআন মিন্না, আমাদের পক্ষ থেকে এই আশায়, যে আমাদের রব আমাদের নিরাপদ রাখবেন। ইবন কাসীরের শব্দ লাআল্লা, হয়তো: হয়তো আল্লাহ আমাদের উপর রহম করবেন। ভয় থেকে আশায় কেন গেলেন, দুজনের কেউ তা বুঝিয়ে বলেন না। আমাদের নিজেদের ধারণাটা সহজ। যে ওই দিনকে ভয় পায় কিন্তু কোনো আশাই রাখে না, কাউকে খাইয়ে লাভ কী, সে ভাবত। হাতের থালাটাই বলে দিচ্ছে, রহমত পাওয়া যেতে পারে বলে তারা বিশ্বাস করে।"
          },
          {
            "en": "Look also at where the fear points. Min rabbina, from our Lord: the Day they dread is no blind disaster. It comes from the One whose Face they were seeking a verse earlier, and they still call Him ours. The commentaries read here do not pause on this phrase, so the thought is offered as a reflection. We usually run from whatever frightens us. These people move towards the One from whom the Day will come, and they bring Him a deed. Fear of His judgement and longing for His pleasure sit in the same speech without any strain.",
            "bn": "ভয়টা কোন দিকে মুখ করে আছে, সেটাও দেখার মতো। মির রব্বিনা, আমাদের রবের কাছ থেকে। যে দিনকে তারা ভয় পায়, তা কোনো অন্ধ দুর্যোগ নয়। আগের আয়াতে যাঁর চেহারা তারা চেয়েছে, দিনটি আসবে তাঁরই কাছ থেকে, আর এখনো তারা তাঁকে বলছে 'আমাদের' রব। এখানে পড়া তাফসীরগুলো এ শব্দে থামেনি, তাই কথাটা আমাদের ভাবনা হিসেবেই রইল। যা ভয় দেখায়, আমরা সাধারণত তার কাছ থেকে পালাই। এরা এগিয়ে যায় তাঁরই দিকে, যাঁর কাছ থেকে দিনটি আসবে, আর সঙ্গে নেয় একটা আমল। তাঁর বিচারের ভয় আর তাঁর সন্তুষ্টির আকাঙ্ক্ষা একই কথায় পাশাপাশি থাকে, কোনো টানাটানি ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Can a Day Frown?",
          "bn": "দিন কীভাবে ভ্রু কুঁচকায়?"
        },
        "p": [
          {
            "en": "'Abus is built on the verb 'abasa, to frown, and a frown belongs to a face. How can a day have one? Al-Baghawi answers from the way Arabs speak. Faces will frown on that Day from its terror and severity, and the frown is credited to the Day itself, as people say yawmun sa'im wa-laylun qa'im, a fasting day and a standing night, though it is a person who fasts and stands. Al-Qurtubi gets there with one small added word: we fear yawman dha 'ubus, a day that has frowning in it.",
            "bn": "আবূস এসেছে আবাসা ক্রিয়া থেকে, মানে ভ্রু কুঁচকানো, মুখ কালো করা। সে তো মুখের কাজ। দিনের আবার ভ্রুকুটি হয় কী করে? বাগাভী উত্তর দেন আরবদের কথা বলার ধরন থেকে। সেই দিনের বিভীষিকা আর কঠোরতায় মুখগুলো কুঁচকে যাবে, আর সেই ভ্রুকুটিকে বলা হয়েছে দিনেরই ভ্রুকুটি। যেমন লোকে বলে ইয়াওমুন সাইম ওয়া লাইলুন কাইম, রোজাদার দিন আর নামাযে দাঁড়ানো রাত, যদিও রোজা রাখে আর দাঁড়ায় মানুষ। কুরতুবী ছোট্ট একটি শব্দ যোগ করে একই জায়গায় পৌঁছান: আমরা ভয় করি ইয়াওমান যা উবূস, এমন দিনকে যার মধ্যে ভ্রুকুটি আছে।"
          },
          {
            "en": "Al-Baghawi then adds a second explanation under 'it was said': the Day is described with a frown because of the severity in it. On the first account the faces frown and the Day borrows their look; on the second the harshness is the Day's own. At-Tabari lets both be heard together. Faces will frown on it from the severity of its hateful things, he writes, and the trial of its people will be long and hard. As-Sa'di goes straight to the Day: severe in its grimness and its evil.",
            "bn": "এরপর বাগাভী 'বলা হয়েছে' বলে দ্বিতীয় একটি ব্যাখ্যা আনেন: দিনটির ভেতরে যে কঠোরতা আছে, তার জন্যই তাকে ভ্রুকুটির গুণ দেওয়া হয়েছে। প্রথম ব্যাখ্যায় ভ্রু কুঁচকায় মুখগুলো, দিন তাদের চেহারাটা ধার নেয়। দ্বিতীয়টিতে রুক্ষতা দিনটির নিজেরই। তাবারীর কথায় দুটোই একসঙ্গে শোনা যায়। তিনি লেখেন, সেই দিনের অপ্রিয় বিষয়গুলোর তীব্রতায় মুখ কুঁচকে যাবে, আর সেদিনের মানুষদের বিপদ হবে দীর্ঘ ও কঠিন। সা'দী সোজা দিনটির কথাই বলেন: তার রুক্ষতা ও অনিষ্ট প্রচণ্ড।"
          },
          {
            "en": "The root comes in two other verses, 74:22 and 80:1, and the reflection on 80:1 notes how rare it is. In both of those the frown is a person's. Only here does a day wear it. Al-Baghawi also carries a gloss from al-Kalbi: the 'abus is that which has no inbisat in it, no ease, no opening out. Most of us have sat across from a closed face and found nothing in it that let us come nearer.",
            "bn": "এ ধাতু আর দুটি আয়াতে এসেছে, ৭৪:২২ আর ৮০:১। শব্দটা যে কত বিরল, ৮০:১ আয়াতের আলোচনায় তা বলা আছে। ওই দুই জায়গায় ভ্রুকুটিটা মানুষের। শুধু এখানেই ভ্রুকুটি একটা দিনের। বাগাভী কালবীর একটি ব্যাখ্যাও আনেন: আবূস তা-ই, যার মধ্যে কোনো ইনবিসাত নেই, কোনো প্রসন্নতা নেই, খোলামেলা ভাব নেই। গোমড়া মুখের সামনে আমরা অনেকেই বসেছি, যেখানে কাছে যাওয়ার মতো কোনো ফাঁক মেলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lips, Eyebrows and Forehead",
          "bn": "ঠোঁট, ভ্রু আর কপাল"
        },
        "p": [
          {
            "en": "Qamtarir appears nowhere else in the Qur'an, and many early explainers reach for the face again. At-Tabari carries from Ibn 'Abbas (RA), by several routes, that it means drawing tight what is between the eyes; one of them has a Day on which a man contracts his brow and his face. Mujahid says much the same, and in another report that it draws the face together in a scowl. Qatada says that faces frown on it and tighten between the eyes out of loathing for that Day.",
            "bn": "কামতারীর শব্দটি কুরআনে আর কোথাও নেই। প্রথম যুগের অনেক ব্যাখ্যাকার এখানেও মুখের দিকেই তাকান। তাবারী কয়েকটি সনদে ইবন আব্বাস (রাঃ) থেকে আনেন, এর মানে দুই চোখের মাঝখানটা কুঁচকে ফেলা। তার একটিতে আছে এমন দিনের কথা, যেদিন মানুষ ভ্রুর মাঝখান আর মুখ কুঁচকে ফেলবে। মুজাহিদও প্রায় একই কথা বলেন। তাঁর আরেক বর্ণনায় আছে, তা মুখকে বিরক্তিতে গুটিয়ে দেয়। কাতাদা বলেন, সেই দিনকে অপছন্দ করে মুখগুলো কালো হবে, দুই চোখের মাঝখান কুঁচকে যাবে।"
          },
          {
            "en": "In al-Qurtubi, Mujahid shares the two words out: the 'abus is with the lips, the qamtarir with the forehead and the eyebrows. He made them, al-Qurtubi remarks, descriptions of a face altered by the hardships of that Day. Ibn Kathir gives a similar division from Sa'id ibn Jubayr and Qatada, and puts terror behind both movements. Abu 'Ubayda adds ordinary usage: a man is called qamtarir when he is knotted between the eyes. Al-Baghawi reports the facial sense from Qatada, Mujahid and Muqatil, and al-Muyassar follows it, with faces frowning and foreheads knitting.",
            "bn": "কুরতুবীর বর্ণনায় মুজাহিদ শব্দ দুটি ভাগ করে দেন: আবূস হয় ঠোঁটে, কামতারীর হয় কপালে আর ভ্রুতে। কুরতুবী মন্তব্য করেন, মুজাহিদ এ দুটিকে ধরেছেন সেই দিনের কষ্টে বদলে যাওয়া মুখের বর্ণনা হিসেবে। ইবন কাসীর কাছাকাছি একটি ভাগ আনেন সাঈদ ইবন জুবাইর ও কাতাদা থেকে, আর দুটোর পেছনেই কারণ দেখান বিভীষিকা। আবূ উবাইদা চলতি ব্যবহার জানান: যে মানুষের দুই চোখের মাঝখান কুঁচকে আছে, তাকে কামতারীর বলে। বাগাভী মুখের এই অর্থটি আনেন কাতাদা, মুজাহিদ ও মুকাতিল থেকে। মুয়াসসারও সে পথেই যায়: মুখ কালো হবে, কপালে ভাঁজ পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrow, Long, Severe",
          "bn": "সংকীর্ণ, দীর্ঘ, কঠোর"
        },
        "p": [
          {
            "en": "A second pair of glosses leaves the face and describes the Day. Through 'Ali ibn Abi Talha, Ibn 'Abbas (RA) says that 'abus means dayyiq, narrow, and qamtarir means tawil, long. At-Tabari lists this as a view of its own, and al-Qurtubi and Ibn Kathir both carry it. Put together, they give a Day that presses in from the sides and does not soon end. As-Sa'di finds the tightness in the other word: for him it is qamtarir that means hard-pressed and narrow.",
            "bn": "আরেক জোড়া অর্থ মুখ ছেড়ে দিনটিরই বর্ণনা দেয়। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, আবূস মানে দাইয়িক, সংকীর্ণ, আর কামতারীর মানে তাবীল, দীর্ঘ। তাবারী এটিকে আলাদা মত হিসেবে আনেন, কুরতুবী আর ইবন কাসীরও তা উল্লেখ করেন। দুটি মিলিয়ে দাঁড়ায় এমন এক দিন, যা চারপাশ থেকে চেপে ধরে আর সহজে ফুরায় না। সা'দী সংকীর্ণতা খুঁজে পান অন্য শব্দটিতে: তাঁর কাছে কামতারীরই হলো কষ্টকর ও সংকীর্ণ।"
          },
          {
            "en": "Others say simply: severe. Ibn Zayd, in at-Tabari, takes 'abus as evil and qamtarir as severe, and al-Kalbi, in al-Baghawi, also has severe for qamtarir. Al-Akhfash, whom al-Baghawi and al-Qurtubi both cite, joins hardness to length: the hardest of days, and the longest in trial. At-Tabari himself defines qamtarir as severe and then describes it in almost those same terms.",
            "bn": "অন্যরা সোজা বলেন: কঠোর। তাবারীতে ইবন যায়দের মতে আবূস মানে অনিষ্ট আর কামতারীর মানে কঠোর। বাগাভীতে কালবীও কামতারীরের অর্থ করেন কঠোর। আখফাশের কথা বাগাভী আর কুরতুবী দুজনেই আনেন। তিনি কাঠিন্যের সঙ্গে দৈর্ঘ্য জুড়ে দেন: সবচেয়ে কঠিন দিন, আর বিপদে সবচেয়ে লম্বা। তাবারী নিজে কামতারীরের অর্থ করেন কঠোর, তারপর প্রায় একই ভাষায় তার বর্ণনা দেন।"
          },
          {
            "en": "Ibn Kathir does state a preference. Having listed the glosses, he calls the saying of Ibn 'Abbas (RA) the clearest, sweetest and worthiest of them. Yet he has just quoted two sayings from him, the narrow and long Day and another about a frown, which comes below, and he does not say here which one he means. We leave it as he left it.",
            "bn": "ইবন কাসীর অবশ্য একটি পছন্দ জানান। অর্থগুলো সাজিয়ে তিনি বলেন, এগুলোর মধ্যে ইবন আব্বাস (রাঃ)-এর কথাই সবচেয়ে স্পষ্ট, সবচেয়ে মিষ্টি, সবচেয়ে অগ্রগণ্য। কিন্তু একটু আগে তিনি তাঁর দুটি কথা উদ্ধৃত করেছেন। এক, সংকীর্ণ ও দীর্ঘ দিন; দুই, ভ্রুকুটি নিয়ে আরেকটি কথা, যা নিচে আসছে। কোনটি বোঝাচ্ছেন, তা এখানে বলেননি। তিনি যেমন রেখে গেছেন, আমরাও তেমনই রাখলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Battle Dust and a She-Camel",
          "bn": "যুদ্ধের ধুলা আর এক উটনী"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers what the Arabs did with the word. They call a day qamtarir, qumatir or 'asib in one sense, and say iqmatarra when it turns severe. At-Tabari has the same family, and 'asib is what Lut (AS) calls the day his guests arrive, in 11:77. One line in al-Qurtubi sets 'abus beside qumatir on a battlefield: 'So they fled when the dust of war rose, and the frowning, grim day held on in it' (our translation).",
            "bn": "আরবরা শব্দটি কীভাবে ব্যবহার করত, কুরতুবী তা জড়ো করেন। তারা একই অর্থে কোনো দিনকে বলে কামতারীর, কুমাতির বা আসীব, আর দিন কঠোর হয়ে উঠলে বলে ইকমাতাররা। তাবারীও এই শব্দগুলো একসঙ্গে আনেন। ১১:৭৭ আয়াতে মেহমানরা আসার দিনটিকে লূত (আঃ) আসীব বলেছিলেন। কুরতুবীর আনা একটি কবিতার চরণে আবূস আর কুমাতির যুদ্ধের মাঠে পাশাপাশি দাঁড়ায়: 'যুদ্ধের ধুলা উঠতেই তারা পালাল, আর ভ্রুকুটি-ভরা কঠিন দিনটা সেখানে চলতেই থাকল' (আমাদের অনুবাদ)।"
          },
          {
            "en": "Az-Zajjaj goes to the herd instead. Iqmatarrat is said of a she-camel when she raises her tail, draws her two sides together and lifts her nose; he derives the verb from qutr, a side, with the letter mim added. Al-Kisa'i pairs it with izmaharra, and so the day is both qamtarir and zamharir. That second word is waiting three verses on, in 76:13, where the people of the Garden see no zamharir; the reflection on 76:12 to 76:22 explains it there. Al-Qurtubi does not draw the link, and we only note the echo.",
            "bn": "যাজ্জাজ যান উটের পালের কাছে। উটনী যখন লেজ তোলে, শরীরের দুই পাশ গুটিয়ে আনে আর নাক উঁচু করে, তখন বলা হয় ইকমাতাররাত। তাঁর মতে ক্রিয়াটি এসেছে কুতর থেকে, মানে পাশ, আর মাঝের মীম অক্ষরটি বাড়তি। কিসাঈ এর জোড়া হিসেবে আনেন ইযমাহাররা ক্রিয়াটি, তাই দিনটি যেমন কামতারীর, তেমনি যামহারীর। দ্বিতীয় শব্দটি অপেক্ষা করছে তিনটি আয়াত পরে, ৭৬:১৩ আয়াতে, যেখানে জান্নাতের মানুষ কোনো যামহারীর দেখবে না। সেখানে এর অর্থ কী, তা আছে ৭৬:১২ থেকে ৭৬:২২ আয়াতের আলোচনায়। কুরতুবী এই যোগ টানেননি, আমরা শুধু মিলটুকু খেয়াল করছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sweat, and Who Says 'We'",
          "bn": "ঘাম, আর 'আমরা' বলে কারা"
        },
        "p": [
          {
            "en": "One report goes further than a frown. At-Tabari and Ibn Kathir carry it from Ibn 'Abbas (RA) through 'Ikrima, and al-Qurtubi has it without a chain: the disbeliever will frown on that Day until sweat like tar runs from him; the first two say, from between his eyes. At-Tabari also records 'Ikrima's own wording, that the qamtarir is what comes out of their foreheads like tar and runs down their faces. This is a Companion explaining a word. None of the commentaries read here raises it to the Prophet ﷺ, or brings any hadith under this verse.",
            "bn": "একটি বর্ণনা ভ্রুকুটির চেয়েও এগিয়ে যায়। তাবারী আর ইবন কাসীর তা আনেন ইকরিমার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে, কুরতুবী আনেন সনদ ছাড়া: সেই দিন কাফির ভ্রু কুঁচকে থাকবে, শেষে তার শরীর থেকে আলকাতরার মতো ঘাম গড়াবে। প্রথম দুজনের বর্ণনায় তা গড়ায় দুই চোখের মাঝখান থেকে। তাবারী ইকরিমার নিজের ভাষ্যও আনেন: কামতারীর হলো যা তাদের কপাল থেকে আলকাতরার মতো বেরিয়ে মুখ বেয়ে নামবে। এটি একজন সাহাবীর করা শব্দের ব্যাখ্যা। এখানে পড়া কোনো তাফসীর একে নবী ﷺ পর্যন্ত পৌঁছায় না, এ আয়াতের নিচে কোনো হাদীসও আনে না।"
          },
          {
            "en": "A general hadith, which none of them attaches to this verse, also speaks of sweat on that Day. Al-Bukhari records in his Sahih (6532) from Abu Hurayra (RA) that Allah's Messenger ﷺ said: \"The people will sweat so profusely on the Day of Resurrection that their sweat will sink seventy cubits deep into the earth, and it will rise up till it reaches the people's mouths and ears.\" It speaks of people, and it does not mention tar, so the two should not be blended. Ibn 'Umar's (RA) narration about the same scene is quoted in the reflection on 83:5.",
            "bn": "সেই দিনের ঘামের কথা একটি সাধারণ হাদীসেও আছে, যদিও এ তাফসীরগুলোর কোনোটি তাকে এ আয়াতের সঙ্গে জোড়ে না। বুখারী তাঁর সহীহ গ্রন্থে (৬৫৩২) আবূ হুরাইরা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"কিয়ামতের দিন মানুষ এত ঘামবে যে তাদের ঘাম জমিনের সত্তর হাত গভীরে চলে যাবে, আর তা উপরে উঠে মানুষের মুখ ও কান পর্যন্ত পৌঁছাবে।\" (আমাদের অনুবাদ) এখানে কথা হচ্ছে মানুষকে নিয়ে, আলকাতরার উল্লেখও নেই। তাই দুটিকে মিলিয়ে ফেলা ঠিক নয়। একই দৃশ্য নিয়ে ইবন উমর (রাঃ)-এর বর্ণনাটি উদ্ধৃত আছে ৮৩:৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "The report from Ibn 'Abbas (RA) describes a scene of that Day. It licenses nothing against any living person or community, and no tired or unhappy face today tells us where its owner will stand then. The speakers in the verse point at nobody. They do not say that others should be afraid; they say, we fear. The surah has already promised the righteous a cup and a spring in 76:5 and 76:6, and here those same righteous people count themselves among the ones who need to be kept safe.",
            "bn": "ইবন আব্বাস (রাঃ)-এর কথাটি সেই দিনের এক দৃশ্যের বর্ণনা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজ কারও ক্লান্ত বা মলিন মুখ দেখে সেদিন সে কোথায় দাঁড়াবে, তা-ও জানা যায় না। আয়াতের বক্তারা কারও দিকে আঙুল তোলে না। অন্যদের ভয় পাওয়া উচিত, এমন কথা বলে না; বলে, আমরা ভয় করি। এই সূরাই ৭৬:৫ ও ৭৬:৬ আয়াতে নেককারদের পানপাত্র আর ঝর্ণার ওয়াদা দিয়েছে। অথচ সেই নেককাররাই এখানে নিজেদের ধরছে তাদের মধ্যে, যাদের নিরাপত্তা দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hard Day, a Gentle Hand",
          "bn": "কঠিন দিন, কোমল হাত"
        },
        "p": [
          {
            "en": "The next verse answers this one, and the reflection on 76:11 follows that answer closely. Two small links can be added from this side, both our own observation. The Day they feared wears a frown, and what they are given is nadra, a radiance the commentators place in the face. And when Ibn Kathir voices their hope, the verb he uses is yatalaqqana, that He meet us with His gentleness. In 76:11 Allah laqqahum, from the same root of meeting: He gives them radiance and joy.",
            "bn": "পরের আয়াতই এ আয়াতের জবাব, আর ৭৬:১১ আয়াতের আলোচনায় সেই জবাব খুঁটিয়ে দেখা হয়েছে। এ পাশ থেকে ছোট দুটি মিল যোগ করা যায়, দুটোই আমাদের নিজেদের চোখে পড়া। যে দিনকে তারা ভয় করত তার মুখে ভ্রুকুটি, আর তারা পায় নাদরা, এমন উজ্জ্বলতা যা তাফসীরকারদের মতে ফোটে মুখে। আবার ইবন কাসীর যখন তাদের আশাটা ভাষায় আনেন, তাঁর ক্রিয়া ইয়াতালাক্কানা, তিনি যেন কোমলতা দিয়ে আমাদের গ্রহণ করেন। ৭৬:১১ আয়াতে আছে লাক্কাহুম, সাক্ষাতের সেই একই ধাতু থেকে: আল্লাহ তাদের দেন উজ্জ্বলতা আর আনন্দ।"
          },
          {
            "en": "And in the meantime, what did the fear do? It fed someone. A general hadith, which these commentaries do not bring here, runs the same way. Al-Bukhari (2442) records from 'Abdullah ibn 'Umar (RA) that whoever brings a fellow Muslim out of a distress, Allah will bring him out of a distress of the Day of Resurrection; the reflection on 49:10 has the wording. The people in our passage met a hard Day ahead by easing a hard day in front of them.",
            "bn": "আর এর মাঝখানে ভয়টা কী করল? একজনকে খাওয়াল। একটি সাধারণ হাদীস একই দিকে যায়, যদিও এ তাফসীরগুলো তা এখানে আনে না। বুখারী (২৪৪২) আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণনা করেন, যে কোনো মুসলিম ভাইকে একটি কষ্ট থেকে বের করে আনে, আল্লাহ তাকে কিয়ামতের দিনের একটি কষ্ট থেকে বের করে আনবেন। হাদীসটির ভাষ্য আছে ৪৯:১০ আয়াতের আলোচনায়। আমাদের আয়াতগুলোর মানুষেরা সামনের কঠিন দিনের মোকাবিলা করেছে চোখের সামনের একটা কঠিন দিনকে সহজ করে দিয়ে।"
          },
          {
            "en": "So the verse gives me something to ask about my own fear. Some fear only circles inside, and a person worn down by it needs kindness and help, not a lecture about the Day. The fear described here moves outward. It hopes, it knows whose Day is coming, and it ends at somebody's plate. When the thought of that Day reaches me, what do my hands do next? They could carry a meal, let a debt go, or knock on the door of someone whose own day is long and narrow.",
            "bn": "তাই আয়াতটি আমার নিজের ভয় নিয়ে একটা প্রশ্ন হাতে তুলে দেয়। কিছু ভয় শুধু ভেতরেই ঘুরপাক খায়। যে মানুষ তাতে কাহিল, তার দরকার মমতা আর সাহায্য, কিয়ামত নিয়ে বক্তৃতা নয়। এ আয়াতের ভয় বাইরের দিকে হাঁটে। সে আশা রাখে, কার দিন আসছে তা জানে, আর গিয়ে থামে কারও খাবারের থালায়। সেই দিনের কথা মনে এলে আমার হাত এরপর কী করে? একবেলা খাবার পৌঁছে দিতে পারে, একটা পাওনা ছেড়ে দিতে পারে, কিংবা টোকা দিতে পারে এমন কারও দরজায়, যার নিজের দিনটাই দীর্ঘ আর সংকীর্ণ।"
          }
        ]
      }
    ]
  },
  "76:11": {
    "sections": [
      {
        "h": {
          "en": "A Fear Answered in Kind",
          "bn": "ভয়ের জবাব, ভয়ের ভাষায়"
        },
        "p": [
          {
            "en": "Fa-waqahumu Allahu sharra dhalika al-yawmi wa-laqqahum nadratan wa-sururan: so Allah shielded them from the evil of that Day, and gave them radiance and joy. The verse is eight Arabic words. Its first letter, the fa, so, ties it to the sentence just before, where the righteous give the reason for their feeding of the needy, the orphan and the captive: we fear from our Lord a grim and frowning Day (76:10). This verse answers that fear directly. What they dreaded is exactly what they are spared.",
            "bn": "ফা-ওয়াকাহুমুল্লাহু শাররা যালিকাল ইয়াওমি ওয়া লাক্কাহুম নাদরাতাও ওয়া সুরূরা: তাই আল্লাহ তাদের সেই দিনের অনিষ্ট থেকে বাঁচালেন, আর দিলেন উজ্জ্বলতা ও আনন্দ। আরবিতে আয়াতটি আটটি শব্দের। প্রথম অক্ষর 'ফা', মানে তাই। এই অক্ষর আয়াতটিকে বেঁধে দেয় ঠিক আগের বাক্যের সঙ্গে। সেখানে নেককাররা মিসকীন, ইয়াতীম ও বন্দিকে খাওয়ানোর কারণ বলেছে: আমরা আমাদের রবের কাছ থেকে এক কঠিন, ভ্রুকুটি-ভরা দিনকে ভয় করি (৭৬:১০)। এ আয়াত সেই ভয়েরই সরাসরি জবাব। যা নিয়ে তারা ডরাত, ঠিক সেটা থেকেই তারা রেহাই পেল।"
          },
          {
            "en": "At-Tabari reads the link in exactly these terms. Allah, he says, repelled from them what they used to be wary of in the world, the evil of the frowning, grim Day, because of what they used to do in the world that pleased their Lord. His sentence joins three things: a fear held in this life, the deeds that fear produced, and the protection given in the next. The protection is not detached from what they did; he names the deeds as its ground, and describes them as the kind that please their Lord.",
            "bn": "তাবারী সংযোগটা ঠিক এভাবেই পড়েন। তাঁর কথায়, দুনিয়ায় তারা যে কঠিন, ভ্রুকুটি-ভরা দিনের অনিষ্ট থেকে সাবধান থাকত, আল্লাহ তা তাদের থেকে সরিয়ে দিলেন। কারণ দুনিয়ায় তারা এমন আমল করত, যাতে তাদের রব তাদের উপর সন্তুষ্ট হন। তাঁর বাক্যে তিনটি জিনিস জোড়া লাগে। এ জীবনের ভয়, সেই ভয় থেকে জন্ম নেওয়া আমল, আর পরের জীবনের হেফাজত। হেফাজতটা তাদের কাজ থেকে বিচ্ছিন্ন নয়। তিনি আমলকেই এর ভিত্তি বলেন, আর সেই আমলের পরিচয় দেন এমন কাজ হিসেবে, যাতে রব খুশি হন।"
          },
          {
            "en": "That Day: the demonstrative points back to a Day already named. 76:7 had described the righteous as people who fear a Day whose evil, sharruhu, spreads far, and 76:10 called it grim and frowning. Now the same word sharr returns with the same Day, and this time it is turned away from them. 76:7 is left for its own reflection; here it is enough to see the circle close. The Day is named a third time, and the evil they feared in it does not reach them.",
            "bn": "'সেই দিন' কথাটা আগে বলা একটি দিনের দিকে ইশারা করে। ৭৬:৭ আয়াতে নেককারদের পরিচয় ছিল: তারা এমন এক দিনকে ভয় করে, যার অনিষ্ট, শাররুহু, বহুদূর ছড়িয়ে পড়ে। ৭৬:১০ আয়াতে সেই দিনকে বলা হলো কঠিন ও ভ্রুকুটি-ভরা। এখন একই দিনের সঙ্গে 'শার' শব্দটা আবার ফিরে আসে, তবে এবার তা তাদের কাছ থেকে সরিয়ে নেওয়া হয়। ৭৬:৭ আয়াতের আলোচনা তার নিজের জায়গায় থাকুক। এখানে শুধু বৃত্তটা পূর্ণ হতে দেখাই যথেষ্ট। দিনটির উল্লেখ আসে তৃতীয়বার, আর যে অনিষ্টের ভয় তারা করত, তা তাদের ছুঁতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Waqahum, Then Laqqahum",
          "bn": "ওয়াকাহুম, তারপর লাক্কাহুম"
        },
        "p": [
          {
            "en": "Ibn Kathir stops on the sound of the verse before its sense. Waqahum and laqqahum, he says, belong to at-tajanus al-baligh, the eloquent pairing of words that sound alike. Their roots, w-q-y and l-q-y, differ only in the first letter, and both verbs close on -ahum, them. The abridged English of his tafsir renders the remark as a way of eloquence in stating similarity. The ear hears one movement in two beats: something kept away from them, and something brought to them.",
            "bn": "ইবন কাসীর অর্থে যাওয়ার আগে আয়াতের আওয়াজে থামেন। তাঁর মতে ওয়াকাহুম আর লাক্কাহুম আত-তাজানুস আল-বালীগের নমুনা, অর্থাৎ কাছাকাছি আওয়াজের শব্দ পাশাপাশি বসানোর অলংকার। দুটির ধাতু و-ق-ي আর ل-ق-ي, পার্থক্য শুধু প্রথম অক্ষরে। আর দুটি ক্রিয়াই শেষ হয় '-আহুম' দিয়ে, যার মানে তাদের। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ মন্তব্যটিকে বলে মিল দেখানোর এক অলংকারপূর্ণ ধরন। কানে আসে দুই তালে একটি চলা। একটা জিনিস তাদের থেকে দূরে রাখা হলো, আরেকটা জিনিস তাদের কাছে আনা হলো।"
          },
          {
            "en": "Both verbs are past in form, though the Day they speak of has not yet come. Translations divide on how to carry this into English. The rendering printed with this verse says will protect them and give them, while the abridged English of Ibn Kathir says saved them and gave them. None of the commentators fetched for this verse remarks on the tense, so nothing is built on it here.",
            "bn": "দুটি ক্রিয়াই গঠনে অতীতকালের, যদিও যে দিনের কথা বলা হচ্ছে তা এখনো আসেনি। ইংরেজিতে এটা কীভাবে আনা হবে, তা নিয়ে অনুবাদগুলো আলাদা পথে যায়। এ আয়াতের সঙ্গে যে ইংরেজি অনুবাদ দেওয়া আছে, সেখানে ভবিষ্যৎকাল: রক্ষা করবেন, দেবেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে অতীতকাল: বাঁচালেন, দিলেন। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই কালের ব্যাপারে মন্তব্য করেনি। তাই এখানে এর উপর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Pushed Away",
          "bn": "যা দূরে ঠেলে দেওয়া হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines the shielding as a repelling: He pushed away from them the evil of that Day. Then he names what that evil holds: its might, its severity and its punishment. Al-Baghawi keeps to a relative clause, the evil of that Day which they fear. The Muyassar speaks of the hardships of that Day. Ibn Kathir puts the same thing as a gift of safety: He made them secure from what they had feared of it.",
            "bn": "কুরতুবী রক্ষা করাকে ব্যাখ্যা করেন ঠেলে সরানো দিয়ে: তিনি তাদের কাছ থেকে সেই দিনের অনিষ্ট সরিয়ে দিলেন। তারপর বলেন সেই অনিষ্টে কী আছে: তার প্রচণ্ডতা, তার কাঠিন্য আর তার আজাব। বাগাভী এক বাক্যাংশেই থামেন: সেই দিনের অনিষ্ট, যাকে তারা ভয় করে। মুয়াসসার বলে সেই দিনের কঠিন বিপদগুলোর কথা। ইবন কাসীর একই কথা বলেন নিরাপত্তার দান হিসেবে: তারা সেই দিনের যা কিছু ভয় করত, তিনি তা থেকে তাদের নিরাপদ করলেন।"
          },
          {
            "en": "As-Sa'di describes the protection from inside the scene. The greatest terror, al-faza' al-akbar, will not grieve them, and the angels will come to meet them. He completes the thought with words from another surah, the angels' greeting in 21:103: this is your Day which you were promised. In his reading the protection reaches past the punishment to the terror itself. It is not only that the blow misses them; the dread of that Day does not grieve them either.",
            "bn": "সা'দী হেফাজতের কথা বলেন দৃশ্যের ভেতর থেকে। সবচেয়ে বড় আতঙ্ক, আল-ফাযাউল আকবার, তাদের দুঃখ দেবে না, আর ফেরেশতারা এগিয়ে এসে তাদের বরণ করবে। কথাটা তিনি শেষ করেন আরেক সূরার শব্দে, ২১:১০৩ আয়াতে ফেরেশতাদের অভ্যর্থনা দিয়ে: এই তো তোমাদের সেই দিন, যার ওয়াদা তোমাদের দেওয়া হয়েছিল। তাঁর পাঠে হেফাজত শুধু আজাব পর্যন্ত থামে না, আতঙ্ক পর্যন্ত পৌঁছায়। আঘাতটা তাদের এড়িয়ে যায়, এটুকুই নয়। সেই দিনের ভয়ও তাদের দুঃখ দিতে পারে না।"
          },
          {
            "en": "Read together, the commentators move from the outside in. Al-Qurtubi and the Muyassar name what the Day contains; al-Baghawi and Ibn Kathir name what the believers felt about it beforehand; as-Sa'di names what they will feel on it. None of them treats the Day as mild. The verse says only that its evil is kept from these people, and that Allah Himself keeps it away.",
            "bn": "সবাইকে একসঙ্গে পড়লে দেখা যায়, তাফসীরকারেরা বাইরে থেকে ভেতরের দিকে এগোন। কুরতুবী আর মুয়াসসার বলেন, দিনটিতে কী আছে। বাগাভী আর ইবন কাসীর বলেন, আগে থেকে মুমিনরা দিনটি নিয়ে কী অনুভব করত। সা'দী বলেন, সেদিন তারা কী অনুভব করবে। কেউই দিনটিকে হালকা করে দেখান না। আয়াত শুধু এটুকু বলে যে এই মানুষদের থেকে তার অনিষ্ট দূরে রাখা হয়েছে, আর দূরে রাখছেন আল্লাহ নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Given at the Meeting",
          "bn": "দেখা হওয়ার মুহূর্তে দান"
        },
        "p": [
          {
            "en": "Laqqahum comes from the root of meeting, l-q-y. Al-Qurtubi glosses it as brought to them and gave them, and adds a time: when they met, which he explains in turn as when they saw. The object of that meeting is left in a pronoun, and this article does not press it further. What the gloss does make plain is that the gift is tied to a moment of encounter.",
            "bn": "লাক্কাহুম এসেছে সাক্ষাতের ধাতু ل-ق-ي থেকে। কুরতুবী এর ব্যাখ্যা করেন: তাদের কাছে এনে দিলেন, তাদের দিলেন। সঙ্গে একটা সময়ও জুড়ে দেন: যখন তাদের সাক্ষাৎ হলো। আর সাক্ষাতের ব্যাখ্যা দেন দেখা দিয়ে, যখন তারা দেখল। কার সঙ্গে সাক্ষাৎ, তা একটি সর্বনামে রাখা আছে, এ লেখা তা নিয়ে আর টানাটানি করছে না। তবে তাঁর ব্যাখ্যা থেকে এটুকু পরিষ্কার: দানটা বাঁধা আছে মুখোমুখি হওয়ার এক মুহূর্তের সঙ্গে।"
          },
          {
            "en": "As-Sa'di glosses the same verb as He honoured them and gave them. Where al-Qurtubi's gloss stresses arrival, as-Sa'di's stresses honour: the giving is a mark of regard. The Muyassar is plainer still and says only that He gave them. The three glosses do not contradict one another. Each lights a different side of one word, which in this verse holds meeting, giving and honour together, and each keeps Allah as the One who gives.",
            "bn": "সা'দী একই ক্রিয়ার ব্যাখ্যা দেন এভাবে: তিনি তাদের সম্মানিত করলেন, তাদের দিলেন। কুরতুবীর ব্যাখ্যায় জোর এসে পৌঁছানোর উপর, সা'দীর ব্যাখ্যায় জোর সম্মানের উপর। দানটা এখানে কদরের চিহ্ন। মুয়াসসার আরও সাদামাটা, শুধু বলে: তিনি তাদের দিলেন। তিনটি ব্যাখ্যা একে অন্যের বিরোধী নয়। প্রত্যেকে একই শব্দের আলাদা দিকে আলো ফেলে। এ আয়াতে শব্দটির ভেতর একসঙ্গে আছে সাক্ষাৎ, দান আর সম্মান। আর তিনটি ব্যাখ্যাতেই দাতা আল্লাহ।"
          },
          {
            "en": "Here the verse turns from removal to gift. Being spared the evil of the Day would already be mercy, yet the verse adds something to it. The following verses, from 76:12 on, go on to name the reward for their patience, and they have their own reflection. This verse stops at two things only, one on the face and one in the heart, and that is where the commentators spend most of their words.",
            "bn": "এখানে এসে আয়াত সরিয়ে নেওয়া থেকে দেওয়ার দিকে মোড় নেয়। সেই দিনের অনিষ্ট থেকে রেহাই পাওয়াটাই রহমত হতো, তবু আয়াত তার সঙ্গে আরও কিছু যোগ করে। পরের আয়াতগুলো, ৭৬:১২ থেকে, তাদের সবরের প্রতিদানের নাম বলে, আর সেগুলোর আলোচনা আলাদা জায়গায়। এ আয়াত থামে মাত্র দুটি জিনিসে। একটা চেহারায়, একটা অন্তরে। তাফসীরকারদের বেশির ভাগ কথাও খরচ হয়েছে এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces Outside, Hearts Within",
          "bn": "বাইরে চেহারা, ভেতরে অন্তর"
        },
        "p": [
          {
            "en": "The commentators agree on how the gift divides: nadra belongs to the faces and surur to the hearts. At-Tabari gives it in his own paraphrase, radiance in their faces and joy in their hearts, and then says the people of interpretation said much the same. He gives it from al-Hasan, through Ibn 'Ulayya from Abu Raja': radiance in the faces, and joy in the hearts. He gives it from Qatada, through Sa'id: radiance in their faces, and joy in their hearts.",
            "bn": "দানটা কীভাবে ভাগ হয়, সে ব্যাপারে তাফসীরকারেরা একমত। নাদরা চেহারার, সুরূর অন্তরের। তাবারী নিজের ভাষায় বলেন: তাদের চেহারায় উজ্জ্বলতা, তাদের অন্তরে আনন্দ। তারপর জানান, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন। হাসান থেকে তিনি এটি আনেন ইবন উলাইয়া ও আবূ রাজার সূত্রে: চেহারায় উজ্জ্বলতা, অন্তরে আনন্দ। কাতাদা থেকে আনেন সাঈদের সূত্রে, সর্বনাম জুড়ে দিয়ে: তাদের চেহারায় উজ্জ্বলতা, তাদের অন্তরে আনন্দ।"
          },
          {
            "en": "Ibn Kathir names four for the same reading: al-Hasan al-Basri, Qatada, Abu l-'Aliya and ar-Rabi' ibn Anas. Al-Qurtubi names al-Hasan and Mujahid. Al-Baghawi and as-Sa'di give it as the plain sense without naming anyone. The Muyassar widens each half a little: beauty and light in their faces, delight and gladness in their hearts. On this division, every source fetched for the verse speaks with one voice.",
            "bn": "একই ব্যাখ্যার জন্য ইবন কাসীর চারজনের নাম নেন: হাসান বসরী, কাতাদা, আবুল আলিয়া আর রাবী ইবন আনাস। কুরতুবী নাম নেন হাসান ও মুজাহিদের। বাগাভী আর সা'দী কারও নাম না নিয়ে এটাকেই সোজা অর্থ হিসেবে দেন। মুয়াসসার প্রতিটি ভাগকে একটু প্রশস্ত করে: চেহারায় সৌন্দর্য ও নূর, অন্তরে খুশি ও আনন্দ। এই ভাগের প্রশ্নে এ আয়াতের জন্য আনা প্রতিটি সূত্র একই কথা বলে।"
          },
          {
            "en": "As-Sa'di draws the conclusion in one clause: so He joined for them the bliss of the outward and the inward. The pairing matters. A face can be made to shine with no glad heart behind it, and a heart can rejoice behind a face that shows nothing. Here neither half is missing: the outer sign and the inner state come together.",
            "bn": "সা'দী এক বাক্যাংশে উপসংহার টানেন: এভাবে তিনি তাদের জন্য বাইরের আর ভেতরের নিয়ামত একসঙ্গে জুড়ে দিলেন। এই জোড়ার একটা অর্থ আছে। ভেতরে খুশি না থাকলেও চেহারা চকচকে করা যায়। আবার অন্তর খুশি থাকলেও চেহারায় তার কিছুই না ফুটতে পারে। এখানে কোনো ভাগই বাদ নেই। বাইরের চিহ্ন আর ভেতরের অবস্থা আসে একসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whiteness, Splendour, or Blessing",
          "bn": "শুভ্রতা, শোভা, নাকি নিয়ামত"
        },
        "p": [
          {
            "en": "What exactly is nadra? Al-Qurtubi first glosses it as husn, beauty, and surur as hubur, gladness. Then he lists three senses for nadra, with a name for each. The first is whiteness and purity, from ad-Dahhak. The second is beauty and splendour, from Ibn Jubayr. The third is the trace of blessing, athar an-ni'ma, from Ibn Zayd. He sets them out as three and does not choose among them.",
            "bn": "নাদরা আসলে কী? কুরতুবী প্রথমে নাদরার অর্থ দেন হুসন, সৌন্দর্য, আর সুরূরের অর্থ দেন হুবূর, খুশি। তারপর নাদরার তিনটি অর্থ গুনে বলেন, প্রতিটির সঙ্গে একজনের নাম। প্রথমটি শুভ্রতা ও পরিচ্ছন্নতা, দাহহাকের কথা। দ্বিতীয়টি সৌন্দর্য ও শোভা, ইবন জুবাইরের কথা। তৃতীয়টি নিয়ামতের ছাপ, আসারুন নি'মা, ইবন যায়দের কথা। তিনি তিনটিকে পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Ibn Zayd's sense also appears in at-Tabari, through Yunus from Ibn Wahb: Ibn Zayd said, ni'ma and surur, blessing and joy. On his reading the first word speaks of the visible mark of being well provided for. Al-Baghawi's beauty in their faces and the Muyassar's beauty and light lean towards the second sense. These are different emphases, and nothing in the texts fetched here ranks them, so all three are left standing.",
            "bn": "ইবন যায়দের এই অর্থ তাবারীও এনেছেন, ইউনুস ও ইবন ওয়াহবের সূত্রে। ইবন যায়দ বলেন: নি'মা ও সুরূর, অর্থাৎ নিয়ামত ও আনন্দ। তাঁর পাঠে প্রথম শব্দটি বোঝায় ভালোভাবে রিজিক পাওয়ার দৃশ্যমান ছাপ। বাগাভীর 'তাদের চেহারায় সৌন্দর্য' আর মুয়াসসারের 'সৌন্দর্য ও নূর' দ্বিতীয় অর্থের দিকে ঝোঁকে। এগুলো জোরের পার্থক্য। এখানে আনা লেখাগুলোর কোনোটিই এদের মধ্যে ক্রম ঠিক করে না, তাই তিনটি অর্থই রেখে দেওয়া হলো।"
          },
          {
            "en": "The same root appears one surah earlier, in 75:22: faces that Day will be radiant, nadira, and 75:23 continues, looking at their Lord. Those verses have their own reflection, and their questions are not reopened here. It is enough to notice that the Qur'an uses this word for the faces of the people of Paradise in both places.",
            "bn": "একই ধাতু এক সূরা আগে ৭৫:২২ আয়াতে এসেছে: সেদিন কিছু চেহারা হবে উজ্জ্বল, নাদিরা। ৭৫:২৩ আয়াত বলে, তারা তাকিয়ে থাকবে তাদের রবের দিকে। সেই আয়াতগুলোর আলোচনা আলাদা জায়গায়, তাদের প্রশ্ন এখানে আর খোলা হচ্ছে না। শুধু এটুকু লক্ষ করাই যথেষ্ট যে দুই জায়গাতেই কুরআন শব্দটি ব্যবহার করেছে জান্নাতবাসীদের চেহারার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Heart Lights the Face",
          "bn": "অন্তর খুশি হলে চেহারা জ্বলে"
        },
        "p": [
          {
            "en": "Ibn Kathir gives a reason for the pairing: when the heart is glad, the face lights up. He sets the verse beside 80:38 and 80:39, faces that Day bright, laughing, rejoicing at good news. Then he brings two reports about the Prophet ﷺ from this world. He gives them without a collection or a number. Both are in Sahih al-Bukhari, the collection al-Bukhari limited to reports he judged sound.",
            "bn": "ইবন কাসীর জোড়াটির একটা কারণ দেখান: অন্তর খুশি হলে চেহারা আলোকিত হয়। আয়াতটিকে তিনি রাখেন ৮০:৩৮ ও ৮০:৩৯ আয়াতের পাশে: সেদিন কিছু চেহারা হবে উজ্জ্বল, হাসিমুখ, সুসংবাদে খুশি। তারপর নবী ﷺ সম্পর্কে এ দুনিয়ার দুটি বর্ণনা আনেন। তিনি কোনো সংকলন বা নম্বর উল্লেখ করেন না। দুটি বর্ণনাই সহীহ বুখারীতে আছে। এ গ্রন্থে ইমাম বুখারী শুধু সেসব বর্ণনা এনেছেন, যেগুলো তাঁর বিচারে সহীহ।"
          },
          {
            "en": "The first is from Ka'b ibn Malik (RA). In al-Bukhari's wording (no. 3556): \"Narrated `Abdullah bin Ka`b: I heard Ka`b bin Malik talking after his failure to join (the Ghazwa of) Tabuk. He said, \"When I greeted Allah's Messenger (ﷺ) whose face was glittering with happiness, for whenever Allah's Messenger (ﷺ) was happy, his face used to glitter, as if it was a piece of the moon, and we used to recognize it (i.e. his happiness) from his face.\"\" In the long version of the story (no. 4418), that greeting comes on the day Ka'b's repentance was accepted.",
            "bn": "প্রথমটি কা'ব ইবন মালিক (রাঃ)-এর। সহীহ বুখারীর (৩৫৫৬) ভাষ্য: আবদুল্লাহ ইবন কা'ব বলেন, আমি কা'ব ইবন মালিককে তাবুক থেকে পিছিয়ে থাকার ঘটনা বলতে শুনেছি। তিনি বলেন, \"আমি যখন আল্লাহর রাসূল ﷺ-কে সালাম দিলাম, তখন খুশিতে তাঁর চেহারা ঝলমল করছিল। আল্লাহর রাসূল ﷺ খুশি হলে তাঁর চেহারা আলোকিত হয়ে উঠত, যেন চাঁদের একটি টুকরো। আর আমরা তা চিনে নিতাম।\" (আমাদের অনুবাদ)। ঘটনার দীর্ঘ বর্ণনায় (বুখারী ৪৪১৮) এই সালাম আসে সেই দিনে, যেদিন কা'বের তওবা কবুল হয়েছিল।"
          },
          {
            "en": "The second is from 'A'isha (RA). Al-Bukhari records (no. 3555) that the Prophet ﷺ came in to her happy, the lines of his face glittering with joy, because of what al-Mudliji had remarked on seeing the feet of Zayd and Usama. Neither report is attached to this verse. They are general narrations, and Ibn Kathir uses them only to show that gladness inside shows outside. No tafsir fetched here attaches a sound hadith to the verse itself.",
            "bn": "দ্বিতীয়টি আয়েশা (রাঃ)-এর। সহীহ বুখারীতে (৩৫৫৫) আছে, নবী ﷺ খুশি মনে তাঁর কাছে এলেন, চেহারার রেখাগুলো আনন্দে ঝলমল করছিল। কারণ, যায়দ ও উসামার পা দেখে মুদলিজী একটি মন্তব্য করেছিল। দুটি বর্ণনার কোনোটিই এ আয়াতের সঙ্গে বাঁধা নয়। এগুলো সাধারণ বর্ণনা। ইবন কাসীর এগুলো আনেন শুধু এটুকু দেখাতে যে ভেতরের খুশি বাইরে ফুটে ওঠে। এ আয়াতের জন্য আনা কোনো তাফসীর আয়াতটির সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Became Bread",
          "bn": "যে ভয় রুটি হয়ে গেল"
        },
        "p": [
          {
            "en": "The verse is a reward, and it is also a portrait of a fear that worked. The people of 76:8 and 76:9 fed others and wanted nothing back, and the reason they gave, in 76:10, was fear of that Day. It became food in other people's hands. The verse then shows the end of that road: the Day they feared does them no harm, and they are given more than safety.",
            "bn": "আয়াতটি প্রতিদানের কথা, আবার এমন এক ভয়েরও ছবি, যে ভয় কাজে লেগেছে। ৭৬:৮ ও ৭৬:৯ আয়াতের মানুষেরা অন্যদের খাইয়েছে, বিনিময়ে কিছু চায়নি। আর ৭৬:১০ আয়াতে তারা কারণ বলেছে: সেই দিনের ভয়। সে ভয় অন্যের হাতে খাবার হয়ে পৌঁছেছে। তারপর আয়াত দেখায় সেই পথের শেষ মাথা। যে দিনকে তারা ভয় করত, সেদিন তাদের কোনো ক্ষতি হয় না, আর তারা নিরাপত্তার চেয়েও বেশি কিছু পায়।"
          },
          {
            "en": "This speaks to a common confusion about fearing the Hereafter. Fear on its own can sour into anxiety that produces nothing. The fear praised here is the kind that moves the hand, and the verse shows Allah meeting it with safety and joy. At-Tabari's phrasing holds the two ends together: what they did in the world, pleasing to their Lord, is the ground on which the protection rests.",
            "bn": "আখিরাতের ভয় নিয়ে একটা প্রচলিত বিভ্রান্তির জবাব এখানে আছে। শুধু ভয় অনেক সময় এমন দুশ্চিন্তায় গিয়ে ঠেকে, যা থেকে কিছুই জন্মায় না। এখানে যে ভয়ের প্রশংসা, সে ভয় হাতকে নড়ায়। আর আয়াত দেখায়, আল্লাহ সেই ভয়ের জবাব দেন নিরাপত্তা আর আনন্দ দিয়ে। তাবারীর কথায় দুই মাথা একসঙ্গে বাঁধা: দুনিয়ায় তারা যা করেছে, যাতে রব খুশি হন, তার উপরই হেফাজত দাঁড়িয়ে।"
          },
          {
            "en": "The verse also leaves something for ordinary days. Ibn Kathir's link between heart and face has a small, present form: gladness that is real tends to show. If the promised radiance is the outward sign of an inward joy, a believer may ask what kind of gladness his own heart is growing now, and whether it is the kind that will still be there on that Day.",
            "bn": "সাধারণ দিনগুলোর জন্যও আয়াত কিছু রেখে যায়। অন্তর আর চেহারার যে সম্পর্ক ইবন কাসীর দেখান, তার একটা ছোট রূপ এখনই আছে। খাঁটি খুশি সাধারণত চেহারায় ফুটে ওঠে। প্রতিশ্রুত উজ্জ্বলতা যদি ভেতরের আনন্দের বাইরের চিহ্ন হয়, তবে একজন মুমিন নিজেকে জিজ্ঞেস করতে পারেন: আমার অন্তরে এখন কোন ধরনের খুশি বেড়ে উঠছে? সেটা কি এমন খুশি, যা সেই দিনেও টিকে থাকবে?"
          }
        ]
      }
    ]
  },
  "76:12-22": {
    "sections": [
      {
        "h": {
          "en": "The Price Is Named First",
          "bn": "আগে দাম, পরে বর্ণনা"
        },
        "p": [
          {
            "en": "Wa jazahum bima sabaru jannatan wa harira: and He rewarded them, for their patience, with a garden and silk. Before a single couch or cup is described, 76:12 names what is being paid for. Ibn Kathir reads the phrase as a cause: because of their patience He gave them a garden and silk, which he glosses as a spacious home, an easy life and fine clothing. At-Tabari words it as reward for their patience in this world in obeying Allah and in doing what pleases Him.",
            "bn": "ওয়া জাযাহুম বিমা সাবারূ জান্নাতান ওয়া হারীরা: তাদের ধৈর্যের বিনিময়ে তিনি তাদের দিলেন জান্নাত ও রেশম। কোনো আসন বা পেয়ালার বর্ণনা আসার আগেই ৭৬:১২ বলে দেয়, দামটা কীসের। ইবন কাসীর বাক্যটিকে কারণ হিসেবে পড়েন: তাদের ধৈর্যের কারণেই তিনি তাদের দিলেন জান্নাত ও রেশম। তাঁর ব্যাখ্যায় এর মানে প্রশস্ত বাসস্থান, স্বচ্ছন্দ জীবন আর সুন্দর পোশাক। তাবারী কথাটা বলেন এভাবে: দুনিয়াতে আল্লাহর আনুগত্যে আর তাঁর পছন্দের কাজে তারা যে ধৈর্য ধরেছিল, এ তারই প্রতিদান।"
          },
          {
            "en": "That patience has a history in the verses just before. 76:7 to 76:10 describe people who fulfil their vows, feed the needy, the orphan and the captive while loving the food themselves, and say they want neither reward nor thanks, only fearing a Day. Ibn Kathir records Mujahid and Sa'id ibn Jubayr saying they did not speak this aloud; Allah knew it in their hearts and praised them for it. The surah opened in 76:1 with man before he was anything mentioned, and 76:3 left him grateful or ungrateful. Here the grateful are paid.",
            "bn": "এই ধৈর্যের পেছনের ঘটনা ঠিক আগের আয়াতগুলোতেই আছে। ৭৬:৭ থেকে ৭৬:১০ এমন মানুষের কথা বলে, যারা মানত পূরণ করে, নিজেরা খাবারটা ভালোবেসেও মিসকীন, ইয়াতীম ও বন্দীকে খাওয়ায়, আর বলে, আমরা প্রতিদানও চাই না, কৃতজ্ঞতাও চাই না, শুধু একটি দিনকে ভয় করি। ইবন কাসীর মুজাহিদ ও সাঈদ ইবন জুবাইরের কথা আনেন: তারা মুখে এসব বলেনি। আল্লাহ তাদের অন্তরের কথা জানতেন, তাই এর প্রশংসা করেছেন। সূরাটি শুরু হয়েছিল ৭৬:১ আয়াতে মানুষের সেই সময় দিয়ে, যখন সে উল্লেখযোগ্য কিছুই ছিল না। ৭৬:৩ তাকে রেখে গিয়েছিল কৃতজ্ঞ অথবা অকৃতজ্ঞ হিসেবে। এখানে কৃতজ্ঞদের পাওনা মিটিয়ে দেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Facing Three Ways",
          "bn": "ধৈর্যের তিন দিক"
        },
        "p": [
          {
            "en": "What were they patient about? At-Tabari answers in Qatadah's words: they were patient in obeying Allah, and patient in keeping away from disobeying Him and from what He forbade. As-Sa'di divides the same patience three ways: over obedience to Allah, so they did what they could of it; away from disobedience, so they left it; and under Allah's painful decrees, so they did not resent them. Al-Baghawi gives the first pair in a single phrase, obeying Allah and avoiding disobedience to Him, before he lists narrower readings.",
            "bn": "কীসের উপর তারা ধৈর্য ধরেছিল? তাবারী জবাব দেন কাতাদার ভাষায়: আল্লাহর আনুগত্যে তারা ধৈর্য ধরেছিল, আর ধৈর্য ধরেছিল তাঁর নাফরমানি ও তাঁর হারাম করা জিনিস থেকে দূরে থাকতে। সা'দী একই ধৈর্যকে তিনটি ভাগে সাজান। আল্লাহর আনুগত্যে ধৈর্য, তাই যতটুকু পেরেছে আমল করেছে। নাফরমানি থেকে ধৈর্য, তাই তা ছেড়ে দিয়েছে। আর আল্লাহর কষ্টদায়ক তাকদীরে ধৈর্য, তাই তাতে অসন্তুষ্ট হয়নি। বাগাভী প্রথম দুটি একটি বাক্যেই বলেন: আল্লাহর আনুগত্য আর তাঁর নাফরমানি থেকে বেঁচে থাকা। তারপর তিনি আরও সরু কিছু ব্যাখ্যা তুলে ধরেন।"
          },
          {
            "en": "Those narrower readings each name a cost. Al-Baghawi reports ad-Dahhak saying patience over poverty, and 'Ata' saying over hunger. Al-Qurtubi opens with poverty, records al-Qurazi saying fasting, and has 'Ata' specify hunger for three days, the days of the vow. Ibn Kathir carries a scene from Ibn 'Asakir: when this verse was recited to Abu Sulayman ad-Darani, he said it meant patience in leaving desires in this world, and recited lines on how many a person desire has killed or taken captive.",
            "bn": "এই সরু ব্যাখ্যাগুলোর প্রতিটি একেকটা দামের নাম বলে। বাগাভী দাহহাকের মত আনেন: দারিদ্র্যের উপর ধৈর্য। আতার মত: ক্ষুধার উপর ধৈর্য। কুরতুবী শুরু করেন দারিদ্র্য দিয়ে, কুরাযীর মত আনেন যে এ হলো রোজা, আর আতার কথায় আরও নির্দিষ্ট করে বলেন: টানা তিনটি দিনের ক্ষুধা, মানতের সেই দিনগুলো। ইবন কাসীর ইবন আসাকির থেকে একটি দৃশ্য আনেন। আবু সুলাইমান দারানীর সামনে এই আয়াত পড়া হলে তিনি বললেন, এর মানে দুনিয়ার কামনা ছেড়ে দেওয়ার ধৈর্য। তারপর তিনি কবিতা আবৃত্তি করলেন: কামনা কত মানুষকে মেরেছে, কত মানুষকে বন্দী করেছে।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar that carries a judgement. The ma in bima sabaru makes a verbal noun, 'for their patience', and he says this fits the view that the verse came down about all the righteous. Under 76:13 he also carries, introduced only by 'Ibn 'Abbas said', a report in which the people of Paradise see a light, are told it is 'Ali and Fatimah (RA) laughing, and hear that the surah was revealed about them. He gives it no chain and no weighing; nothing here rests on it.",
            "bn": "কুরতুবী ব্যাকরণের একটা কথা যোগ করেন, যার ভেতরে একটা সিদ্ধান্তও আছে। বিমা সাবারূ-র 'মা' ক্রিয়াকে ক্রিয়াবাচক বিশেষ্যে বদলে দেয়, অর্থ দাঁড়ায় 'তাদের ধৈর্যের কারণে'। তাঁর মতে এটি সেই মতের সঙ্গে মেলে, যাতে আয়াতটি সব নেককারের ব্যাপারে নাযিল হয়েছে। ৭৬:১৩ আয়াতের আলোচনায় তিনি শুধু 'ইবন আব্বাস বলেছেন' বলে একটি বর্ণনাও আনেন। তাতে জান্নাতবাসীরা একটা আলো দেখে, তাদের বলা হয় এ আলী ও ফাতিমা (রাঃ)-এর হাসি, আর সূরাটি তাঁদের ব্যাপারেই নাযিল হয়েছে। কুরতুবী এর কোনো সনদ দেননি, যাচাইও করেননি। এই লেখার কিছুই এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Silk for Those Who Refrained",
          "bn": "যারা বিরত ছিল, তাদের রেশম"
        },
        "p": [
          {
            "en": "Of everything in the garden, why name silk beside it? As-Sa'di suggests, with a careful 'perhaps', that Allah singled out silk because it is their outward dress, the clothing that shows the state of the one who wears it. Al-Qurtubi ties the silk to restraint: whoever wears silk in this world will not wear it in the next, and those clothed in it there receive it in exchange for holding themselves back here from the garments Allah forbade.",
            "bn": "জান্নাতের এত কিছুর মধ্যে তার পাশে আলাদা করে রেশমের নাম কেন? সা'দী সাবধানে 'সম্ভবত' বলে একটা কারণ দেখান: রেশম তাদের বাইরের পোশাক, আর পোশাকই বলে দেয় পরিধানকারীর অবস্থা। তাই আল্লাহ রেশমকে আলাদা করে উল্লেখ করেছেন। কুরতুবী রেশমকে জুড়ে দেন সংযমের সঙ্গে। যে দুনিয়াতে রেশম পরে, সে আখিরাতে তা পরবে না। আর সেখানে যাদের রেশম পরানো হবে, তারা তা পাবে দুনিয়াতে আল্লাহর হারাম করা পোশাক থেকে নিজেদের আটকে রাখার বিনিময়ে।"
          },
          {
            "en": "76:13 seats them: muttaki'ina fiha 'ala al-ara'ik, reclining in it on couches. At-Tabari explains the ara'ik as beds within curtained canopies, citing Ibn 'Abbas (RA), Qatadah and Mujahid, and al-Baghawi adds that a couch is only called an arika when bed and canopy come together. Al-Qurtubi notices something in the grammar: muttaki'in describes those whom He rewarded and depends on the verb of rewarding, not on 'they were patient', because the patience was in this world and the reclining is in the next.",
            "bn": "৭৬:১৩ তাদের বসিয়ে দেয়: মুত্তাকিঈনা ফীহা আলাল আরাইক, সেখানে তারা আসনে হেলান দিয়ে থাকবে। তাবারী আরাইকের ব্যাখ্যা দেন পর্দাঘেরা চাঁদোয়ার ভেতরের খাট হিসেবে, আর এর পক্ষে আনেন ইবন আব্বাস (রাঃ), কাতাদা ও মুজাহিদের কথা। বাগাভী যোগ করেন, খাট আর চাঁদোয়া একসঙ্গে না হলে তাকে আরীকা বলা হয় না। কুরতুবী ব্যাকরণে একটা জিনিস লক্ষ করেন। মুত্তাকিঈন শব্দটি তাদের অবস্থা বোঝায় যাদের তিনি প্রতিদান দিয়েছেন, আর এটি নির্ভর করে প্রতিদান দেওয়ার ক্রিয়ার উপর, 'তারা ধৈর্য ধরেছিল' ক্রিয়ার উপর নয়। কারণ ধৈর্য ছিল দুনিয়াতে, আর হেলান দিয়ে বসা আখিরাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Sun Nor Zamharir",
          "bn": "সূর্যও নয়, যামহারীরও নয়"
        },
        "p": [
          {
            "en": "La yarawna fiha shamsan wa la zamharira: they will see in it neither sun nor zamharir. At-Tabari explains: no sun whose heat would hurt them, and no zamharir, which is severe cold, whose chill would hurt them. He cites Mujahid calling it appalling cold, and Qatadah: Allah knew that fierce heat harms and fierce cold harms, so He shielded them from both. Ibn Kathir calls it one lasting, unbroken climate, and quotes 18:108: they will not wish to move from it.",
            "bn": "লা ইয়ারাওনা ফীহা শামসান ওয়ালা যামহারীরা: সেখানে তারা সূর্যও দেখবে না, যামহারীরও না। তাবারীর ব্যাখ্যা: এমন সূর্য নেই যার তাপ তাদের কষ্ট দেবে, আর যামহারীর নেই, অর্থাৎ তীব্র শীত, যার ঠান্ডা তাদের কষ্ট দেবে। তিনি মুজাহিদের কথা আনেন, যিনি একে বলেছেন ভয়ংকর ঠান্ডা। কাতাদার কথাও আনেন: আল্লাহ জানেন, প্রচণ্ড গরমও কষ্ট দেয়, প্রচণ্ড শীতও কষ্ট দেয়, তাই তিনি দুটো থেকেই তাদের রক্ষা করেছেন। ইবন কাসীরের ভাষায় সেখানকার আবহাওয়া একই রকম, স্থায়ী, কখনো বদলায় না। তিনি ১৮:১০৮ উদ্ধৃত করেন: তারা সেখান থেকে সরে যেতে চাইবে না।"
          },
          {
            "en": "Al-Qurtubi records a second sense of the word. Tha'lab said zamharir is the moon in the dialect of the tribe of Tayyi', and al-Qurtubi quotes one of their poets to show it. On that reading the verse says they see no sun like this world's sun and no moon like its moon: they live in lasting light, with neither night nor day, since daylight comes from the sun and night's light from the moon. Both readings stand in his text, and this article chooses neither.",
            "bn": "কুরতুবী শব্দটির আরেকটি অর্থও লিখে রাখেন। সা'লাব বলেছেন, তাই গোত্রের ভাষায় যামহারীর মানে চাঁদ। কুরতুবী প্রমাণ হিসেবে তাদের একজন কবির পঙ্‌ক্তি উদ্ধৃত করেন। এই পাঠে আয়াতের অর্থ দাঁড়ায়: তারা দুনিয়ার সূর্যের মতো সূর্য দেখবে না, দুনিয়ার চাঁদের মতো চাঁদও দেখবে না। তারা থাকবে স্থায়ী আলোয়, যেখানে রাতও নেই, দিনও নেই। কারণ দিনের আলো আসে সূর্য থেকে, আর রাতের আলো চাঁদ থেকে। দুটো পাঠই তাঁর লেখায় পাশাপাশি আছে, আর এই লেখা কোনোটিকেই বেছে নিচ্ছে না।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both attach a hadith here, and al-Bukhari records it in his Sahih (3260) from Abu Hurairah (RA): Allah's Messenger ﷺ said, \"The (Hell) Fire complained to its Lord saying, 'O my Lord! My different parts eat up each other.' So, He allowed it to take two breaths, one in the winter and the other in summer, and this is the reason for the severe heat and the bitter cold you find (in weather).\" The report's Arabic word for that bitter cold is zamharir.",
            "bn": "তাবারী ও কুরতুবী দুজনেই এখানে একটি হাদীস যুক্ত করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৩২৬০) এটি আবু হুরায়রা (রাঃ) থেকে এনেছেন: আল্লাহর রাসূল ﷺ বলেছেন, \"জাহান্নামের আগুন তার রবের কাছে অভিযোগ করে বলল, 'হে আমার রব! আমার এক অংশ আরেক অংশকে খেয়ে ফেলছে।' তখন তিনি তাকে দুটি নিঃশ্বাসের অনুমতি দিলেন, একটি শীতে, আরেকটি গ্রীষ্মে। তোমরা যে প্রচণ্ড গরম আর তীব্র শীত পাও, তা এরই কারণে।\" সেই বর্ণনার আরবিতে তীব্র শীতের শব্দটি যামহারীর।"
          }
        ]
      },
      {
        "h": {
          "en": "Silver You Can See Through",
          "bn": "যে রুপার ভেতর দেখা যায়"
        },
        "p": [
          {
            "en": "76:15 sends vessels of silver round among them, and cups that were qawarir, a word Ibn Kathir says is used only of glass. 76:16 then joins the two: qawarira min fiddah, glass of silver. At-Tabari explains that Allah made them silver while they have the clearness of glass, so they hold the whiteness of silver and the clarity of glass, and he cites Ibn 'Abbas (RA), Mujahid, Qatadah and al-Hasan. Ibn Kathir draws the consequence: these cups are silver yet transparent, their contents seen from outside, and nothing in this world is like them.",
            "bn": "৭৬:১৫ তাদের সামনে ঘুরিয়ে আনে রুপার পাত্র, আর এমন পানপাত্র যা ছিল কাওয়ারীর। ইবন কাসীর বলেন, এই শব্দ শুধু কাচের জন্যই ব্যবহৃত হয়। তারপর ৭৬:১৬ দুটিকে মিলিয়ে দেয়: কাওয়ারীরা মিন ফিদ্দাহ, রুপার তৈরি কাচ। তাবারীর ব্যাখ্যা: আল্লাহ এগুলো বানিয়েছেন রুপা দিয়ে, অথচ এগুলোতে আছে কাচের স্বচ্ছতা। তাই এতে একসঙ্গে রুপার শুভ্রতা আর কাচের স্বচ্ছতা। এর পক্ষে তিনি ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও হাসানের কথা আনেন। ইবন কাসীর এর ফল টানেন: পাত্রগুলো রুপার, তবু স্বচ্ছ, ভেতরে কী আছে বাইরে থেকে দেখা যায়। দুনিয়াতে এর কোনো তুলনা নেই।"
          },
          {
            "en": "Ibn Kathir also carries a report, passed through Ibn al-Mubarak from an unnamed man, that Ibn 'Abbas said everything in Paradise has some likeness given in this world except the glass of silver. Then qaddaruha taqdira: they measured them exactly. Ibn Kathir names Ibn 'Abbas, Mujahid, Sa'id ibn Jubayr, Qatadah and others for 'to the measure of their thirst, no more and no less', and a second report from Ibn 'Abbas, 'measured to the hand', which he says does not conflict. As-Sa'di gives the reason: more would spoil the pleasure, less would not quench.",
            "bn": "ইবন কাসীর একটি বর্ণনাও আনেন, যা ইবন মুবারক থেকে এক অজ্ঞাতনামা ব্যক্তির মাধ্যমে এসেছে। তাতে ইবন আব্বাস বলেছেন, জান্নাতের সব কিছুর কোনো না কোনো সাদৃশ্য দুনিয়াতে দেওয়া হয়েছে, শুধু রুপার কাচ ছাড়া। তারপর কাদ্দারূহা তাকদীরা: তারা সেগুলো মেপে ঠিক করেছে। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর, কাতাদা ও আরও অনেকের নাম নেন এই অর্থের পক্ষে: তৃষ্ণা মেটার ঠিক মাপে, বেশিও না, কমও না। ইবন আব্বাস থেকে আরেকটি বর্ণনা আছে, 'হাতের মাপে', আর ইবন কাসীর বলেন, দুটোর মধ্যে বিরোধ নেই। সা'দী কারণটা বলেন: বেশি হলে স্বাদ কমে যেত, কম হলে তৃষ্ণা মিটত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ginger, and a Spring Called Smooth",
          "bn": "আদা আর এক মসৃণ ঝর্ণা"
        },
        "p": [
          {
            "en": "76:17 mixes their cup with zanjabil, ginger. Ibn Kathir sets it beside the kafur of 76:5: sometimes their drink is mixed with camphor, which is cool, and sometimes with ginger, which is warm, so that it is balanced, while the muqarrabun drink each pure, as Qatadah and others said. Al-Qurtubi explains the flavour: the Arabs relished drink mixed with ginger, so they were drawn to the next life by what they held to be the height of pleasure.",
            "bn": "৭৬:১৭ তাদের পেয়ালায় মিশিয়ে দেয় যানজাবীল, অর্থাৎ আদা। ইবন কাসীর একে রাখেন ৭৬:৫ আয়াতের কাফূরের পাশে। কখনো তাদের পানীয়ে মেশানো হয় কর্পূর, যা ঠান্ডা, কখনো আদা, যা গরম, যাতে ভারসাম্য থাকে। আর মুকাররাবূন দুটোই খাঁটি অবস্থায় পান করে, যেমন কাতাদা ও অন্যরা বলেছেন। কুরতুবী স্বাদের কারণটা বলেন: আরবরা আদা মেশানো পানীয় খুব পছন্দ করত। তাই তারা যাকে আনন্দের চূড়া মনে করত, তা দিয়েই তাদের আখিরাতের দিকে আগ্রহী করা হয়েছে।"
          },
          {
            "en": "76:18 then names a spring: 'aynan fiha tusamma salsabila. Whether salsabil is a name is disputed. Ibn Kathir reports 'Ikrimah: it is the name of a spring in Paradise. At-Tabari holds that tusamma here means 'is described', and that salsabil describes the spring as smooth in the throat, swift in its flow and yielding to the people of Paradise, who turn it where they wish, as Mujahid and Qatadah said; he says the interpreters agree it is a description, not a name. Al-Baghawi says most scholars hold the same. Both views are kept here.",
            "bn": "তারপর ৭৬:১৮ একটি ঝর্ণার নাম বলে: আইনান ফীহা তুসাম্মা সালসাবীলা। সালসাবীল নাম কি না, তা নিয়ে মতভেদ আছে। ইবন কাসীর ইকরিমার কথা আনেন: এটি জান্নাতের একটি ঝর্ণার নাম। তাবারীর মত ভিন্ন। তাঁর মতে এখানে তুসাম্মা মানে 'বর্ণনা করা হয়'। সালসাবীল ঝর্ণাটির গুণ: গলায় সহজে নামে, দ্রুত বয়ে চলে, আর জান্নাতবাসীদের বশে থাকে, তারা যেদিকে চায় সেদিকে ঘুরিয়ে নেয়, যেমন মুজাহিদ ও কাতাদা বলেছেন। তাবারী বলেন, তাফসীরকারেরা একমত যে এটি গুণবাচক শব্দ, নাম নয়। বাগাভী বলেন, অধিকাংশ আলেমের মতও তাই। এখানে দুই মতই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Youths Like Scattered Pearls",
          "bn": "ছড়ানো মুক্তার মতো কিশোর"
        },
        "p": [
          {
            "en": "76:19 sends wildanun mukhalladun round among them, and at-Tabari sets out the disagreement over mukhalladun. Qatadah said it means they do not die. Others said they wear bracelets, which at-Tabari also reports as the word's sense in the dialect of Himyar; others said they wear earrings; and it was said their youth is permanent and never moves from that age. At-Tabari adds Arab usage: a man who grows old while his hair stays black is called mukhallad. He takes this to confirm Qatadah, since what stays in one state neither ages nor dies.",
            "bn": "৭৬:১৯ তাদের মাঝে ঘুরিয়ে আনে উইলদানুম মুখাল্লাদূন, আর মুখাল্লাদূন শব্দ নিয়ে মতভেদটা তাবারী গুছিয়ে দেখান। কাতাদা বলেছেন, এর মানে তারা মরবে না। কেউ বলেছেন, তারা কঙ্কণ পরা। তাবারী এটাও জানান যে হিমইয়ার গোত্রের ভাষায় শব্দটির এই অর্থ। কেউ বলেছেন, তারা কানের দুল পরা। আবার বলা হয়েছে, তাদের কৈশোর স্থায়ী, সেই বয়স থেকে তারা কখনো সরে না। তাবারী আরবদের ব্যবহারও আনেন: কেউ বুড়ো হয়ে গেল অথচ চুল কালোই থেকে গেল, তাকে বলা হয় মুখাল্লাদ। তাঁর মতে এতে কাতাদার কথাই পোক্ত হয়, কারণ যে একই অবস্থায় থাকে, সে বুড়োও হয় না, মরেও না।"
          },
          {
            "en": "Ibn Kathir reads it as one unchanging state, their age never passing beyond it, and says those who explained it as earrings expressed the meaning that way because earrings suit the young. This article does not choose among them. On the pearls, al-Baghawi says pearls scattered on a carpet look finer than when strung, and that the youths are likened to scattered pearls because they spread out in service; al-Qurtubi contrasts the hur, likened to hidden pearls because they are not set to serve.",
            "bn": "ইবন কাসীর একে পড়েন একই অপরিবর্তিত অবস্থা হিসেবে, যার বাইরে তাদের বয়স কখনো যায় না। তিনি বলেন, যারা একে কানের দুল দিয়ে ব্যাখ্যা করেছেন, তারা অর্থটা এভাবে প্রকাশ করেছেন, কারণ দুল ছোটদেরই মানায়। এই লেখা এগুলোর কোনোটিকে বেছে নিচ্ছে না। মুক্তার উপমা নিয়ে বাগাভী বলেন, গালিচায় ছড়ানো মুক্তা মালায় গাঁথা মুক্তার চেয়ে সুন্দর দেখায়। কিশোরদের ছড়ানো মুক্তার সঙ্গে তুলনা করা হয়েছে, কারণ খেদমতে তারা চারদিকে ছড়িয়ে থাকে। কুরতুবী এর পাশে হূরদের কথা রাখেন: তাদের তুলনা লুকিয়ে রাখা মুক্তার সঙ্গে, কারণ তাদের খেদমতে লাগানো হয় না।"
          },
          {
            "en": "The rest can be gathered briefly. 76:14 brings the fruit within reach whether he stands, sits or lies, as Mujahid says in at-Tabari. For the great dominion of 76:20, at-Tabari reports Mujahid and Sufyan: the angels greeting them and asking leave to enter, and al-Qurtubi links this to 13:24, 'peace be upon you for what you patiently endured'. 76:21 dresses them in sundus and istabraq, two kinds of silk, adorns them with silver bracelets, which Ibn Kathir calls the description of the righteous, and gives them a pure drink that, he says, cleanses their inner selves of envy and rancour.",
            "bn": "বাকিগুলো সংক্ষেপে বলা যায়। ৭৬:১৪ ফলকে নাগালে এনে দেয়। তাবারীতে মুজাহিদ বলেন, সে দাঁড়াক, বসুক বা শুয়ে থাকুক, ফল তার হাতের কাছে থাকে। ৭৬:২০ আয়াতের বিশাল রাজত্ব সম্পর্কে তাবারী মুজাহিদ ও সুফিয়ানের কথা আনেন: ফেরেশতারা তাদের সালাম দেবে আর ভেতরে আসার অনুমতি চাইবে। কুরতুবী একে জুড়ে দেন ১৩:২৪ আয়াতের সঙ্গে: 'তোমাদের উপর শান্তি, তোমরা যে ধৈর্য ধরেছিলে তার বিনিময়ে।' ৭৬:২১ তাদের পরায় সুনদুস ও ইসতাবরাক, দুই রকমের রেশম, সাজায় রুপার কঙ্কণে। ইবন কাসীর বলেন, এ নেককারদের বর্ণনা। আর তাদের দেওয়া হয় পবিত্র পানীয়, যা তাঁর ভাষায় তাদের ভেতর থেকে হিংসা ও বিদ্বেষ ধুয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanked for a Little Effort",
          "bn": "অল্প চেষ্টারও কদর"
        },
        "p": [
          {
            "en": "The passage closes on words spoken to them: inna hadha kana lakum jaza'an wa kana sa'yukum mashkura, indeed this is a reward for you, and your effort has been appreciated. At-Tabari explains that it will be said to them that the honour given them is a reward for the good they did in the world, and that their work was mashkur: their Lord praised them for it, was pleased with it, and rewarded them. He cites Qatadah twice: 'He forgave them the sin and thanked them for the good', and 'Allah has thanked a little striving.'",
            "bn": "অংশটি শেষ হয় তাদের উদ্দেশে বলা কথায়: ইন্না হাযা কানা লাকুম জাযাআন ওয়া কানা সা'য়ুকুম মাশকূরা, নিশ্চয়ই এ তোমাদের প্রতিদান, আর তোমাদের চেষ্টার কদর করা হয়েছে। তাবারীর ব্যাখ্যা: তাদের বলা হবে, যে সম্মান তোমাদের দেওয়া হলো, তা দুনিয়াতে তোমাদের নেক আমলের প্রতিদান। আর তোমাদের আমল ছিল মাশকূর: তোমাদের রব এর জন্য তোমাদের প্রশংসা করেছেন, তোমাদের জন্য তাতে সন্তুষ্ট হয়েছেন, আর এর বিনিময়ে প্রতিদান দিয়েছেন। তিনি কাতাদার দুটি কথা আনেন: 'তিনি তাদের গুনাহ মাফ করেছেন আর তাদের নেকির কদর করেছেন।' আর: 'আল্লাহ অল্প চেষ্টারও কদর করেছেন।'"
          },
          {
            "en": "Al-Qurtubi defines what this thanks means when it comes from Allah: His thanking of the servant is His accepting the servant's obedience, praising him and rewarding him. He records Mujahid glossing mashkur as maqbul, accepted, and says the meanings are close, since when He accepts a deed He thanks it, and when He thanks it He rewards it abundantly. Ibn Kathir says it is spoken to them as honour and kindness, citing 69:24 and 7:43, and explains: Allah rewarded you for the little with much.",
            "bn": "আল্লাহর পক্ষ থেকে এই কদরের মানে কী, কুরতুবী তা স্পষ্ট করেন: বান্দার প্রতি তাঁর শোকর মানে বান্দার আনুগত্য কবুল করা, তার প্রশংসা করা আর তাকে প্রতিদান দেওয়া। তিনি মুজাহিদের ব্যাখ্যা আনেন: মাশকূর মানে মাকবূল, কবুল করা। কুরতুবী বলেন, অর্থ দুটি কাছাকাছি। কারণ তিনি কোনো আমল কবুল করলে তার কদর করেন, আর কদর করলে প্রচুর প্রতিদান দেন। ইবন কাসীর বলেন, তাদের সম্মান ও অনুগ্রহ দেখাতেই এ কথা বলা হবে। তিনি ৬৯:২৪ ও ৭:৪৩ উদ্ধৃত করেন, আর ব্যাখ্যা দেন: আল্লাহ তোমাদের অল্পের বিনিময়ে অনেক দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi also carries here a report from Ibn 'Umar about an Abyssinian man who wept until he died on hearing this surah; Ibn Kathir, giving it from at-Tabarani under 76:20, calls it very strange, so nothing is built on it. What any reader can check is the vocabulary. In 76:9 the righteous told people they wanted from them neither jaza' nor shukur; 76:22 gives them jaza' and calls their effort mashkur, from the root of shukur. The surah then turns to the Prophet ﷺ: patience in 76:24, his Lord's name morning and evening in 76:25.",
            "bn": "কুরতুবী এখানে ইবন উমর থেকে একটি বর্ণনাও আনেন: এক হাবশী ব্যক্তি এই সূরা শুনে কাঁদতে কাঁদতে মারা গিয়েছিলেন। ইবন কাসীর ৭৬:২০ আয়াতের আলোচনায় তাবারানী থেকে এটি এনে একে খুবই গরীব, অর্থাৎ অত্যন্ত অপরিচিত বলেছেন। তাই এর উপর কিছু দাঁড় করানো হলো না। তবে শব্দগুলো যে কেউ নিজে মিলিয়ে দেখতে পারেন। ৭৬:৯ আয়াতে নেককাররা মানুষকে বলেছিল, তোমাদের কাছে আমরা জাযাও চাই না, শুকূরও না। ৭৬:২২ তাদের দেয় জাযা, আর তাদের চেষ্টাকে বলে মাশকূর, যা শুকূরেরই ধাতু থেকে। এরপর সূরা ফেরে নবী ﷺ-এর দিকে: ৭৬:২৪ আয়াতে ধৈর্য, ৭৬:২৫ আয়াতে সকাল-সন্ধ্যায় রবের নাম।"
          }
        ]
      }
    ]
  },
  "76:24": {
    "sections": [
      {
        "h": {
          "en": "So, After the Gift",
          "bn": "উপহারের পরেই 'তাই'"
        },
        "p": [
          {
            "en": "Fa-sbir li-hukmi rabbika wa-la tuti' minhum athiman aw kafura: so be patient for the decision of your Lord, and do not obey from among them a sinner or an ungrateful one. The verse has nine Arabic words and two commands, one to hold on and one to refuse. It opens with fa, so, which ties it to what came before. In 76:23 Allah tells the Prophet ﷺ that it is He who sent the Qur'an down to him. The patience follows from that.",
            "bn": "ফাসবির লিহুকমি রাব্বিকা ওয়ালা তুতি' মিনহুম আছিমান আও কাফূরা: তাই আপনার রবের ফয়সালার জন্য ধৈর্য ধরুন, আর তাদের মধ্যে কোনো পাপাচারী বা অকৃতজ্ঞের আনুগত্য করবেন না। আরবিতে নয়টি শব্দ, নির্দেশ দুটি: একটি ধরে রাখার, অন্যটি ফিরিয়ে দেওয়ার। শুরুতে আছে 'ফা', মানে তাই। এই ছোট্ট অক্ষর আয়াতটিকে আগের কথার সঙ্গে বেঁধে দেয়। ৭৬:২৩ আয়াতে আল্লাহ নবী ﷺ-কে জানান, কুরআন তিনিই তাঁর উপর নাজিল করেছেন। ধৈর্যের নির্দেশ আসে সেই কথার সূত্র ধরে।"
          },
          {
            "en": "The commentators hear the link differently. Ibn Kathir paraphrases: just as I honoured you with what I sent down to you, be patient with His decree, and know that He will manage your affairs well. At-Tabari says on 76:23 that the Qur'an was sent down as a trial and a test from Allah, and here he writes: be patient with what your Lord has tested you with. As-Sa'di finds in 76:23 itself the command to carry out the Qur'an's orders fully, and to be patient in doing so.",
            "bn": "এই যোগসূত্র তাফসীরকারেরা একেকজন একেকভাবে শোনেন। ইবন কাসীর কথাটা এভাবে খুলে বলেন: আপনার উপর যা নাজিল করেছি তা দিয়ে যেমন আপনাকে সম্মানিত করেছি, তেমনি তাঁর ফয়সালায় ধৈর্য ধরুন, আর জেনে রাখুন তিনি আপনার কাজ সুন্দরভাবে সামলাবেন। তাবারী ৭৬:২৩ আয়াতে বলেন, কুরআন নাজিল হয়েছে আল্লাহর পক্ষ থেকে পরীক্ষা হিসেবে। আর এখানে লেখেন: আপনার রব যা দিয়ে আপনাকে পরীক্ষা করেছেন, তাতে ধৈর্য ধরুন। সা'দী ৭৬:২৩ আয়াতের ভেতরেই কুরআনের হুকুম পুরোপুরি পালনের আর তাতে ধৈর্য ধরার নির্দেশ দেখতে পান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Decision Heard Several Ways",
          "bn": "ফয়সালা বলতে কী বোঝায়"
        },
        "p": [
          {
            "en": "What is the hukm, the decision, that calls for patience? At-Tabari answers with duties: the obligations his Lord laid on him, the delivery of His messages, and upholding what the revelation bound him to. Al-Qurtubi begins with the decree of your Lord, then relays ad-Dahhak from Ibn 'Abbas (RA): be patient with the harm of the idolaters; so have I decreed. Next come the words: it was then abrogated by the verse of fighting. Al-Qurtubi does not weigh them, and no other commentary read here mentions an abrogation.",
            "bn": "যে হুকম বা ফয়সালার জন্য ধৈর্য চাওয়া হচ্ছে, সেটা কী? তাবারীর উত্তরে আছে দায়িত্বের কথা: রব তাঁর উপর যা ফরজ করেছেন, রবের বার্তা পৌঁছে দেওয়া, আর ওহী তাঁকে যা পালন করতে বলেছে তা ধরে রাখা। কুরতুবী শুরু করেন 'আপনার রবের ফয়সালা' অর্থ দিয়ে। তারপর ইবন আব্বাস (রাঃ) থেকে দাহহাকের বর্ণনা আনেন: মুশরিকদের কষ্ট দেওয়ায় ধৈর্য ধরুন, আমি এমনই ফয়সালা করেছি। এরপরই আছে এ কথা: পরে যুদ্ধের আয়াত দিয়ে এটি রহিত হয়েছে। কুরতুবী কথাটি যাচাই করেন না, আর এখানে পড়া অন্য কোনো তাফসীরে রহিত হওয়ার উল্লেখ নেই।"
          },
          {
            "en": "Al-Qurtubi adds two readings without saying who held them. In one, the patience is for the acts of obedience Allah has ruled upon him. In the other, it becomes waiting: await Allah's judgement, since He has promised you help against them, and do not hurry it, for it will certainly come. As-Sa'di joins two senses. There is the ruling of decree, which is not to be resented, and the ruling of religion, which is to be carried on with, no obstacle holding him back. The Muyassar says much the same.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা আনেন, তবে সেগুলো কার তা বলেন না। একটিতে ধৈর্য মানে আল্লাহ যেসব ইবাদত ও আনুগত্যের হুকুম দিয়েছেন তাতে লেগে থাকা। অন্যটিতে ধৈর্য হয়ে যায় অপেক্ষা: আল্লাহর ফয়সালার অপেক্ষা করুন, কারণ তিনি তাদের বিরুদ্ধে আপনাকে সাহায্যের ওয়াদা দিয়েছেন। তাড়াহুড়া করবেন না, তা আসবেই। সা'দী দুটি অর্থকে এক জায়গায় আনেন। একটি তাকদীরের ফয়সালা, যাতে অসন্তুষ্ট হওয়া চলে না। অন্যটি দ্বীনের হুকুম, যার উপর চলতে হয়, কোনো বাধায় থামা যায় না। মুয়াসসারের কথাও প্রায় একই।"
          },
          {
            "en": "So the patience faces three ways: bearing what people do, carrying what Allah commands, and waiting for what He has promised. None of these writers calls another reading wrong. The same phrase, be patient for the decision of your Lord, stands in 52:48 and 68:48, and the reflections there follow the word hukm further. In 52:48 it leads to the assurance that he is in Allah's sight, and in 68:48 to a warning drawn from the companion of the fish. Only here does it lead straight to a refusal.",
            "bn": "তাহলে ধৈর্যের দিক তিনটি: মানুষের দেওয়া কষ্ট সওয়া, আল্লাহর হুকুম বয়ে চলা, আর তাঁর ওয়াদার জন্য অপেক্ষা করা। এই লেখকদের কেউ অন্যের ব্যাখ্যাকে ভুল বলেন না। 'আপনার রবের ফয়সালার জন্য ধৈর্য ধরুন' কথাটি ৫২:৪৮ ও ৬৮:৪৮ আয়াতেও আছে, হুকম শব্দের আরও আলোচনা সেই দুই আয়াতের আলোচনায় পাবেন। ৫২:৪৮ আয়াতে এর পরে আসে আশ্বাস, তিনি আল্লাহর চোখের সামনেই আছেন। ৬৮:৪৮ আয়াতে আসে মাছওয়ালার ঘটনা থেকে নেওয়া সতর্কতা। কেবল এখানেই কথাটি সোজা গিয়ে পৌঁছায় এক প্রত্যাখ্যানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Athim and Kafur Side by Side",
          "bn": "পাশাপাশি আছিম আর কাফূর"
        },
        "p": [
          {
            "en": "Athim comes from ithm, sin. Al-Qurtubi explains it as a person who has sin upon him, at-Tabari ties it to committing acts of disobedience to Allah, and as-Sa'di says: a doer of sin and disobedience. Kafur can carry ingratitude as well as disbelief, and at-Tabari keeps both. He describes a person who denies Allah's favours and bounties to him, and so disbelieves in Him and worships something else. Near the start of the surah, in 76:3, the same word stands opposite shakir, the thankful.",
            "bn": "আছিম এসেছে ইছম থেকে, মানে পাপ। কুরতুবীর ব্যাখ্যায় সে পাপের অধিকারী। তাবারী শব্দটিকে জোড়েন আল্লাহর নাফরমানির কাজে লিপ্ত হওয়ার সঙ্গে। সা'দী বলেন, যে পাপ ও নাফরমানি করে। কাফূর শব্দে অকৃতজ্ঞতা আর কুফর দুই অর্থই থাকতে পারে, তাবারী দুটোই রাখেন। তিনি এমন মানুষের কথা বলেন, যে তার উপর আল্লাহর নিয়ামত ও অনুগ্রহ অস্বীকার করে, আর তাই তাঁকে অবিশ্বাস করে অন্যের ইবাদত করে। সূরার শুরুর দিকে ৭৬:৩ আয়াতে এই শব্দটিই দাঁড়িয়ে আছে শাকির বা কৃতজ্ঞের উল্টো দিকে।"
          },
          {
            "en": "Are these two kinds of person, or one? Ibn Kathir separates them: the athim is wicked in his deeds, the kafur disbelieving in his heart. Al-Qurtubi relays another division without a name: the athim is the hypocrite, and the kafur is the disbeliever who shows his disbelief. The Muyassar speaks of one sunk in desires and one extreme in disbelief and misguidance. Ibn Zayd, as at-Tabari reports him, joins the two: the athim is the sinning wrongdoer, and so is the kafur; all of this is one.",
            "bn": "এরা কি দুই রকম মানুষ, নাকি একই? ইবন কাসীর আলাদা করেন: আছিম কাজে পাপাচারী, কাফূর অন্তরে অবিশ্বাসী। কুরতুবী কারও নাম না দিয়ে আরেকটি ভাগ আনেন: আছিম হলো মুনাফিক, আর কাফূর সেই কাফির যে নিজের কুফর প্রকাশ করে। মুয়াসসার বলে দুজনের কথা: একজন প্রবৃত্তিতে ডুবে আছে, আরেকজন কুফর ও গোমরাহিতে সীমা ছাড়িয়েছে। তাবারীর বর্ণনায় ইবন যায়দ দুটোকে মিলিয়ে দেন: আছিম হলো পাপী জালিম, কাফূরও তা-ই; সব মিলিয়ে একই।"
          },
          {
            "en": "These answers do not line up. For Ibn Kathir the kafur is known by what is in the heart; in the unnamed view he is the person who hides nothing. They are left here as their authors gave them. What the readings share is that both words describe a stance towards Allah: disobeying Him, or denying Him and what He gave. Neither word names a tribe, a family or a trade, and neither is a label the verse hands to its reader for use on others.",
            "bn": "উত্তরগুলো এক সুতোয় গাঁথা নয়। ইবন কাসীরের কাছে কাফূরের পরিচয় অন্তরের ভেতরে। নামহীন মতটিতে কাফূর সে-ই, যে কিছুই লুকায় না। যাঁর কথা যেমন, এখানে তেমনই রাখা হলো। মিল এক জায়গায়: দুটি শব্দই আল্লাহর প্রতি মানুষের অবস্থান বোঝায়। কেউ তাঁর নাফরমানি করে, কেউ তাঁকে আর তাঁর দেওয়া নিয়ামতকে অস্বীকার করে। কোনো শব্দই গোত্র, পরিবার বা পেশার নাম নয়। অন্যের গায়ে সেঁটে দেওয়ার জন্য আয়াত পাঠকের হাতে কোনো তকমাও তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Or and Not And",
          "bn": "'এবং' নয়, কেন 'অথবা'"
        },
        "p": [
          {
            "en": "Between the two words stands aw, or. Is the Prophet ﷺ told to avoid only one of them? No commentator here reads it so. Al-Qurtubi gives az-Zajjaj's answer: aw is stronger here than and. Say do not obey Zayd and 'Amr, and a man who obeys only one of them has not disobeyed you, since you forbade the two together. Say or, and each of them, taken alone, is someone to be refused.",
            "bn": "দুটি শব্দের মাঝখানে আছে 'আও', মানে অথবা। তাহলে কি নবী ﷺ-কে দুজনের কেবল একজনকে এড়াতে বলা হচ্ছে? এখানকার কোনো তাফসীরকার তা বলেন না। কুরতুবী যাজ্জাজের উত্তর আনেন: এখানে 'এবং'-এর চেয়ে 'অথবা' বেশি জোরালো। ধরুন বললেন, যায়দ এবং আমরের কথা মানবে না। কেউ শুধু একজনের কথা মানলে সে আপনার অবাধ্য হলো না, কারণ আপনি দুজনকে একসঙ্গে মানতে নিষেধ করেছিলেন। কিন্তু 'অথবা' বললে দুজনের প্রত্যেকেই আলাদাভাবে এমন মানুষ হয়ে যায়, যার কথা মানা যাবে না।"
          },
          {
            "en": "Al-Farra' takes another road. In al-Qurtubi's wording, he says aw stands here in the place of la, as if the verse said: nor an ungrateful one. At-Tabari has him say that it stands in the place of and, and that in denials, questions and conditions it can carry the sense of nor. Both quote the same lines of verse, where a mourner measures his grief against a bereaved mother's, and or plainly means nor.",
            "bn": "ফাররা যান অন্য পথে। কুরতুবীর ভাষ্যে তিনি বলেন, 'আও' এখানে 'লা'-এর জায়গায় বসেছে, যেন আয়াতটি বলছে: কোনো অকৃতজ্ঞেরও না। তাবারীর বর্ণনায় তাঁর কথা হলো, শব্দটি এখানে 'এবং'-এর জায়গায়, আর না-বাচক, প্রশ্ন ও শর্তের বাক্যে এতে 'এটাও না' অর্থ আসতে পারে। দুজনেই একই কবিতার পঙ্‌ক্তি আনেন। সেখানে এক শোকার্ত মানুষ সন্তানহারা মায়ের শোকের সঙ্গে নিজের শোক মাপে, আর 'অথবা' সেখানে পরিষ্কারভাবেই 'এটাও না' বোঝায়।"
          },
          {
            "en": "Al-Baghawi is the briefest: the sense is and, he says, with the alif being an added letter. Al-Qurtubi also uses this verse as an example elsewhere. On 51:39 he cites it for or in the sense of and; on 7:98 he cites it for the or that takes in either of two things. The explanations differ, yet they arrive at the same meaning. The sinner is not to be obeyed, nor the ungrateful, nor the two together.",
            "bn": "সবচেয়ে ছোট কথা বাগাভীর: অর্থ হলো 'এবং অকৃতজ্ঞ', আলিফটি বাড়তি অক্ষর। কুরতুবী অন্য জায়গায়ও এ আয়াতকে উদাহরণ হিসেবে আনেন। ৫১:৩৯ আয়াতের আলোচনায় দেখান, 'অথবা' কখনো 'এবং' অর্থে আসে। ৭:৯৮ আয়াতের আলোচনায় দেখান সেই 'অথবা', যা দুটি জিনিসের যেকোনোটিকেই ধরে। ব্যাখ্যা আলাদা, অথচ সবাই এসে মেলে একই অর্থে। পাপাচারীর কথা মানা যাবে না, অকৃতজ্ঞের কথাও না, দুজন একসঙ্গে হলেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Threat and Two Offers",
          "bn": "এক হুমকি আর দুই প্রস্তাব"
        },
        "p": [
          {
            "en": "Two reports put names to the pair. At-Tabari introduces the first with it was said: Qatada held that the words came down about Abu Jahl. In a second line, through Ma'mar, Qatada says it had reached him that Abu Jahl vowed to tread on Muhammad's neck if he saw him praying, and that Allah then sent down this sentence. Al-Qurtubi has the same from Ma'mar, and al-Baghawi places it at the time when prayer was made obligatory for the Prophet ﷺ.",
            "bn": "দুটি বর্ণনা এই দুজনের নাম বলে। প্রথমটি তাবারী আনেন 'বলা হয়েছে' কথাটি দিয়ে: কাতাদার মতে কথাগুলো নাজিল হয়েছে আবু জাহল সম্পর্কে। মা'মারের সূত্রে আরেক বর্ণনায় কাতাদা বলেন, তাঁর কাছে এ খবর পৌঁছেছে যে আবু জাহল বলেছিল, মুহাম্মাদকে নামাজ পড়তে দেখলে সে তাঁর ঘাড় মাড়িয়ে দেবে। তখন আল্লাহ এই বাক্য নাজিল করেন। কুরতুবীও মা'মারের সূত্রে একই কথা আনেন। বাগাভী ঘটনাটি রাখেন সেই সময়ে, যখন নবী ﷺ-এর উপর নামাজ ফরজ হলো।"
          },
          {
            "en": "The second comes from Muqatil, in al-Baghawi and al-Qurtubi. The sinner was 'Utba ibn Rabi'a and the ungrateful al-Walid ibn al-Mughira, as al-Baghawi has it. They asked the Prophet ﷺ to turn back from this matter. 'Utba offered his daughter in marriage without a dower, and al-Walid offered money until he was satisfied. Tafsir al-Jalalayn names the same two men, then allows that every sinner and every disbeliever may be meant.",
            "bn": "দ্বিতীয় বর্ণনা মুকাতিলের, আছে বাগাভী ও কুরতুবীতে। বাগাভীর ভাষ্যে আছিম হলো উতবা ইবন রাবীআ, আর কাফূর ওয়ালীদ ইবনুল মুগীরা। তারা নবী ﷺ-কে এ কাজ থেকে ফিরে আসতে বলেছিল। উতবা প্রস্তাব দেয়, মোহর ছাড়াই নিজের মেয়েকে তাঁর সঙ্গে বিয়ে দেবে। ওয়ালীদ বলে, তিনি খুশি না হওয়া পর্যন্ত সম্পদ দিয়ে যাবে। তাফসীরে জালালাইন এই দুজনেরই নাম নেয়, তারপর জানায়, প্রত্যেক পাপাচারী ও প্রত্যেক কাফিরও উদ্দেশ্য হতে পারে।"
          },
          {
            "en": "None of these books grades either account here, so both stay as reports, not as an established occasion. Nor does any of them attach a saying of the Prophet ﷺ to this verse. The threat itself is in al-Bukhari (4958), from Ibn 'Abbas (RA), and in Muslim (2797), from Abu Hurayrah (RA). Al-Bukhari's report names no verse, and Muslim's names verses of Surah 96. The reflections on 96:11 and 96:15 give the wording.",
            "bn": "এসব কিতাবের কোনোটিই এখানে বর্ণনা দুটির মান বলে না। তাই দুটোই বর্ণনা হিসেবে থাকল, প্রতিষ্ঠিত শানে নুযুল হিসেবে নয়। এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিসও এগুলোতে নেই। হুমকির ঘটনাটি অবশ্য বুখারীতে আছে (৪৯৫৮), ইবন আব্বাস (রাঃ) থেকে, আর মুসলিমে আছে (২৭৯৭), আবু হুরায়রা (রাঃ) থেকে। বুখারীর বর্ণনা কোনো আয়াতের নাম নেয় না, মুসলিমের বর্ণনা বলে ৯৬ নম্বর সূরার আয়াতের কথা। হাদিস দুটির ভাষা আছে ৯৬:১১ ও ৯৬:১৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to One Already Standing",
          "bn": "যিনি অটল, তাঁকেই বলা"
        },
        "p": [
          {
            "en": "The words are addressed to the Prophet ﷺ, and nothing in the texts read here says that he obeyed such people or leaned towards them. The story of the offers tells only what was put to him. Ibn Kathir hears a command to go on: if the disbelievers and the hypocrites want to turn you from what was sent down to you, do not obey them; convey it, and rely on Allah, for He will protect you from the people. That promise is the subject of 5:67.",
            "bn": "কথাটা বলা হচ্ছে নবী ﷺ-কে। তিনি এমন লোকের কথা মেনেছিলেন বা তাদের দিকে ঝুঁকেছিলেন, এখানে পড়া কোনো তাফসীরে তা নেই। প্রস্তাবের বর্ণনায় আছে শুধু তাঁর সামনে কী রাখা হয়েছিল। ইবন কাসীর এখানে এগিয়ে চলার নির্দেশ শোনেন: আপনার উপর যা নাজিল হয়েছে তা থেকে কাফির ও মুনাফিকরা ফেরাতে চাইলে তাদের কথা মানবেন না। তা পৌঁছে দিন, আল্লাহর উপর ভরসা করুন, কারণ মানুষের হাত থেকে তিনিই আপনাকে রক্ষা করবেন। সেই ওয়াদার কথা আছে ৫:৬৭ আয়াতে।"
          },
          {
            "en": "The Qur'an gives him this refusal in other places too, often with something to do beside it. In 25:52 it is striving with the Qur'an, in 33:48 relying on Allah, in 96:19 prostrating and drawing near. Here the companion is patience, and it comes first. The commentators do not explain that order. As our own reflection: someone who cannot wait for Allah's decision is easily hurried into someone else's.",
            "bn": "কুরআন তাঁকে এই প্রত্যাখ্যানের নির্দেশ অন্য জায়গাতেও দিয়েছে, অনেক সময় পাশে একটা কাজও দিয়েছে। ২৫:৫২ আয়াতে তা কুরআন দিয়ে জোর চেষ্টা, ৩৩:৪৮ আয়াতে আল্লাহর উপর ভরসা, ৯৬:১৯ আয়াতে সিজদা করা আর কাছে আসা। এখানে সঙ্গী হলো ধৈর্য, আর সেটাই এসেছে আগে। এই ক্রমের কারণ তাফসীরকারেরা বলেননি। আমাদের নিজেদের ভাবনা এটুকু: আল্লাহর ফয়সালার জন্য যে অপেক্ষা করতে পারে না, অন্যের ফয়সালায় তাকে তাড়িয়ে নেওয়া সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Order Refused, Not the Person",
          "bn": "ফেরানো হয় নির্দেশ, মানুষ নয়"
        },
        "p": [
          {
            "en": "How wide is the refusal? At-Tabari fences it with one phrase: do not obey, in disobedience to Allah, a sinner or an ungrateful one among the idolaters of your people. Al-Jalalayn's wider reading has the same fence: obey neither of them in what he may call you to of sin or disbelief. As-Sa'di has in view stubborn opponents who want to turn him back, and says such people order only what their own desires want.",
            "bn": "এই প্রত্যাখ্যানের সীমা কতদূর? তাবারী একটি কথা দিয়ে বেড়া টেনে দেন: আল্লাহর নাফরমানির কাজে আপনার কওমের মুশরিকদের কোনো পাপাচারী বা অকৃতজ্ঞের কথা মানবেন না। জালালাইনের ব্যাপক ব্যাখ্যাতেও একই বেড়া: পাপ বা কুফরের যে দিকেই ডাকুক, দুজনের কারও কথা মানবেন না। সা'দীর চোখের সামনে আছে সেই একগুঁয়ে বিরোধীরা, যারা তাঁকে ফিরিয়ে দিতে চায়। তিনি বলেন, এমন লোক হুকুম দেয় কেবল নিজের মন যা চায় তারই।"
          },
          {
            "en": "So the verse is no licence to disobey whoever is in charge. Parents, teachers, employers and officials give many orders that involve no sin, and this verse does not speak of those. The Qur'an shows the shape of a right refusal in 31:15: parents who press a child to associate partners with Allah are not obeyed in that, and are still kept company with kindness. The general hadith on obeying except in sin, al-Bukhari (7144), is given in the reflection on 4:59; it is not a comment on this verse.",
            "bn": "তাই দায়িত্বে যিনিই থাকুন, তাঁর অবাধ্য হওয়ার ছাড়পত্র এ আয়াত নয়। মা-বাবা, শিক্ষক, মালিক, কর্মকর্তা অনেক নির্দেশ দেন যাতে কোনো গুনাহ নেই। আয়াতটি সেসব নিয়ে কথা বলছে না। ঠিকভাবে ফিরিয়ে দেওয়ার চেহারা কুরআন দেখায় ৩১:১৫ আয়াতে: মা-বাবা শিরক করতে চাপ দিলে সে কথায় আনুগত্য নেই, তবু তাঁদের সঙ্গে থাকতে হবে সদ্ভাবে। গুনাহ ছাড়া অন্য কাজে আনুগত্যের সাধারণ হাদিসটি, বুখারী (৭১৪৪), আছে ৪:৫৯ আয়াতের আলোচনায়। সেটি এ আয়াতের ব্যাখ্যা হিসেবে আসেনি।"
          },
          {
            "en": "This needs saying plainly. The verse describes people in Makkah who were pressing the Prophet ﷺ to leave what he was sent with. It describes what it describes, and it licenses nothing against any living person or community. No one may take the words sinner and ungrateful and pin them on a neighbour, a relative, a rival or a leader. Nor does refusing an order permit insult, a broken promise or unfair dealing with the person who gave it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার সেই লোকদের কথা বলে, যারা নবী ﷺ-কে তাঁর আনা বার্তা ছাড়তে চাপ দিচ্ছিল। যা বর্ণনা করে তা এটুকুই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। 'পাপাচারী' আর 'অকৃতজ্ঞ' শব্দ দুটি তুলে নিয়ে প্রতিবেশী, আত্মীয়, প্রতিদ্বন্দ্বী বা নেতার গায়ে সেঁটে দেওয়ার অধিকার কারও নেই। কারও নির্দেশ ফিরিয়ে দিলেই তাকে অপমান করা, ওয়াদা ভাঙা বা তার সঙ্গে বেইনসাফি করাও জায়েজ হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Yes Is Spoken",
          "bn": "মুখে 'হ্যাঁ' আসার আগে"
        },
        "p": [
          {
            "en": "The passage does not leave patience without support. As-Sa'di closes his comment by noting that standing in Allah's worship helps a person to be patient, and that is his bridge to 76:25, the Lord's name morning and evening. Ma'arif al-Qur'an calls the worship that follows a remedy for the persecution. The reflection on 76:25 takes it up from there. The order is worth keeping in mind: revelation, patience, refusal, then remembrance.",
            "bn": "ধৈর্যকে একা ফেলে রাখা হয়নি। সা'দী তাঁর আলোচনা শেষ করেন এই বলে যে আল্লাহর ইবাদতে দাঁড়ানো মানুষকে ধৈর্য ধরতে সাহায্য করে। এভাবেই তিনি ৭৬:২৫ আয়াতে যান, যেখানে আছে সকাল-সন্ধ্যায় রবের নাম। পরের আয়াতগুলোর ইবাদতকে মাআরিফুল কুরআন বলে নির্যাতনের ওষুধ। সেখান থেকে বাকি কথা ৭৬:২৫ আয়াতের আলোচনায়। ক্রমটা মনে রাখার মতো: আগে ওহী, তারপর ধৈর্য, তারপর প্রত্যাখ্যান, তারপর জিকির।"
          },
          {
            "en": "Whatever the standing of the two reports, they picture two ways a person gets moved: by fear and by favour. What follows is our own application. A manager wants a false figure on a form and hints at trouble. A friend offers an easy profit and asks me not to ask where it comes from. I may refuse politely and still lose by it, and the verse does not promise a quick return. It asks for patience with the decision of my Lord. So before the next yes, I can stop long enough to ask what it would make me leave.",
            "bn": "বর্ণনা দুটির মান যা-ই হোক, মানুষকে নড়ানোর দুটি পথ সেখানে দেখা যায়: ভয় আর লোভ। এরপরের কথাগুলো আমাদের নিজেদের প্রয়োগ। অফিসের বড় কর্তা ফরমে একটা মিথ্যা সংখ্যা বসাতে বলেন, না বসালে ঝামেলার ইঙ্গিতও দেন। বন্ধু সহজ লাভের প্রস্তাব আনে, সঙ্গে বলে দেয়, টাকা কোথা থেকে আসছে জানতে চেয়ো না। ভদ্রভাবে ফিরিয়ে দিয়েও আমার ক্ষতি হতে পারে। আয়াত তাড়াতাড়ি ফল পাওয়ার ওয়াদা দেয় না, চায় রবের ফয়সালায় ধৈর্য। তাই পরের 'হ্যাঁ' বলার আগে একটু থেমে ভাবতে পারি, এটা বললে আমাকে কী ছাড়তে হবে।"
          }
        ]
      }
    ]
  },
  "76:25": {
    "sections": [
      {
        "h": {
          "en": "After the Heavy Command",
          "bn": "ভারী নির্দেশের ঠিক পরে"
        },
        "p": [
          {
            "en": "The surah has just finished describing the garden, the silver bracelets and the purifying drink, and the word of thanks for an effort accepted. Then it turns to one man. In 76:23 Allah reminds His Messenger ﷺ that it is He who sent the Qur'an down to him in stages. In 76:24 come two commands: be patient for the decision of your Lord, and do not obey a sinner or an ungrateful one among them. This verse follows, joined by a simple and: wa-dhkur, and mention.",
            "bn": "সূরাটি এইমাত্র জান্নাতের বর্ণনা শেষ করেছে: রুপার কঙ্কণ, পবিত্র পানীয়, আর কবুল হওয়া চেষ্টার জন্য কৃতজ্ঞতার কথা। এবার কথা ফেরে একজন মানুষের দিকে। ৭৬:২৩ আয়াতে আল্লাহ তাঁর রাসূল ﷺ-কে মনে করিয়ে দেন, ধাপে ধাপে কুরআন তিনিই তাঁর উপর নাজিল করেছেন। ৭৬:২৪ আয়াতে আসে দুটি নির্দেশ: রবের ফয়সালার জন্য ধৈর্য ধরুন, আর তাদের মধ্যে কোনো পাপাচারী বা অকৃতজ্ঞের আনুগত্য করবেন না। এরপর আমাদের আয়াত, জোড়া লেগেছে ছোট্ট একটি 'ওয়া' দিয়ে: ওয়াযকুর, আর স্মরণ করুন।"
          },
          {
            "en": "The Muyassar reads the two verses as one instruction. Be patient with your Lord's decree of what happens and accept it, it says, and carry on with His religious ruling; do not obey anyone among the idolaters who is sunk in his desires or extreme in disbelief and misguidance; and keep up the remembrance of your Lord's name and calling on Him at the start of the day and at its end. In that reading, the verse is the third part of one answer to pressure, not a separate topic.",
            "bn": "মুয়াসসার দুটি আয়াতকে পড়ে একটিমাত্র নির্দেশ হিসেবে। তার ভাষ্যে: যা ঘটে, রবের সেই তাকদীরি ফয়সালায় ধৈর্য ধরুন আর তা মেনে নিন; তাঁর দ্বীনি বিধানের উপর চলতে থাকুন। মুশরিকদের মধ্যে যে প্রবৃত্তিতে ডুবে আছে, বা কুফর ও গোমরাহিতে সীমা ছাড়িয়েছে, তার কথা মানবেন না। আর দিনের শুরুতে ও শেষে নিয়মিত রবের নামের জিকির ও তাঁর কাছে দোয়া চালিয়ে যান। এ পাঠে আয়াতটি আলাদা কোনো প্রসঙ্গ নয়। চাপের মুখে দেওয়া একই জবাবের তৃতীয় অংশ।"
          },
          {
            "en": "Ibn Kathir glosses the patience as: just as you have been honoured by what was revealed to you, be patient with His decree and know that He will manage your affairs well. Ma'arif al-Qur'an says the remembrance and worship that follow will serve as a remedy for the persecution. The sinner and the ungrateful in 76:24 are the Prophet's opponents in that setting. The verses describe them as the text describes them, and license nothing against any living person or community.",
            "bn": "ধৈর্যের ব্যাখ্যায় ইবন কাসীর বলেন: আপনার উপর যা নাজিল হয়েছে তা দিয়ে যেমন আপনাকে সম্মানিত করা হয়েছে, তেমনি তাঁর ফয়সালায় ধৈর্য ধরুন, আর জেনে রাখুন তিনি আপনার কাজ সুন্দরভাবে সামলে দেবেন। মাআরিফুল কুরআন বলে, এরপর যে জিকির আর ইবাদতের কথা আসে, তা নির্যাতনের ওষুধ হয়ে কাজ করবে। ৭৬:২৪ আয়াতের পাপাচারী ও অকৃতজ্ঞ হলো সেই প্রেক্ষাপটে নবী ﷺ-এর বিরোধীরা। আয়াতগুলো তাদের সেভাবেই বর্ণনা করে যেভাবে পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Edges of Daylight",
          "bn": "দিনের আলোর দুই কিনারা"
        },
        "p": [
          {
            "en": "The verse names its times with two words, bukratan and asilan, and the commentators gloss them by the edges of the day rather than by any hour. Ibn Kathir, in the Arabic, writes only: that is, the first part of the day and its last. The abridged English of his commentary says the same, at the beginning of the day and at its end. As-Sa'di uses the identical pair of phrases, and so does the Muyassar. Morning and evening here mean the day's two borders.",
            "bn": "আয়াতটি সময় বলে দেয় দুটি শব্দে: বুকরাতান ও আসীলান। তাফসীরকারেরা এগুলোর ব্যাখ্যা দেন দিনের প্রান্ত দিয়ে, ঘড়ির কোনো নির্দিষ্ট ঘণ্টা দিয়ে নয়। আরবি তাফসীরে ইবন কাসীর লেখেন শুধু এটুকু: অর্থাৎ দিনের প্রথম ভাগ আর শেষ ভাগ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি রূপও একই কথা বলে, দিনের শুরুতে আর শেষে। সা'দী ঠিক এই জোড়া শব্দই ব্যবহার করেন, মুয়াসসারও তাই। এখানে সকাল আর সন্ধ্যা মানে দিনের দুই সীমানা।"
          },
          {
            "en": "Al-Qurtubi pauses on the second word. The plural of asil, he says, is asa'il and also usul, on the pattern of safa'in and sufun for ships, and asa'il is a plural of a plural. He quotes two lines of poetry to show both forms in use, one of them about a house whose people the poet honours and in whose shade he sits in the late afternoons. Then he says the subject was covered in full at the close of Surat al-A'raf, and does not repeat it here.",
            "bn": "কুরতুবী দ্বিতীয় শব্দটিতে একটু থামেন। তিনি বলেন, আসীলের বহুবচন আসাইল, আবার উসুলও হয়, যেমন জাহাজ অর্থে সাফাইন ও সুফুন। আর আসাইল হলো বহুবচনের বহুবচন। দুটি রূপই যে চালু ছিল, তা দেখাতে তিনি কবিতার দুটি পঙ্‌ক্তি তুলে ধরেন। তার একটিতে কবি এমন এক ঘরের কথা বলেন, যার লোকদের তিনি সম্মান করেন আর যার ছায়ায় বিকেলবেলা বসে থাকেন। তারপর তিনি জানান, সূরা আল-আ'রাফের শেষে বিষয়টি পুরোপুরি আলোচনা হয়ে গেছে, তাই এখানে আর পুনরাবৃত্তি করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Prayers, by Whose Count",
          "bn": "কোন নামাজ, কার হিসাবে"
        },
        "p": [
          {
            "en": "Some commentators read the mention as prayer and attach it to particular prayers. At-Tabari does so in his own words: call on Him by it in the morning in the Subh prayer, and late in the day in the Zuhr and 'Asr prayers. He also reports from Ibn Zayd, through Yunus and Ibn Wahb: bukratan is the morning prayer, salat as-subh, which is Fajr; and asilan is the Zuhr prayer, which Ibn Zayd calls the asil prayer. In Ibn Zayd's reading each edge of the day holds one prayer.",
            "bn": "কয়েকজন তাফসীরকার এই স্মরণকে নামাজ হিসেবে পড়েন এবং নির্দিষ্ট নামাজের সঙ্গে মিলিয়ে দেন। তাবারীর নিজের কথাতেই তা আছে: এ নাম ধরে তাঁকে ডাকুন সকালে ফজরের নামাজে, আর দিনের শেষভাগে যোহর ও আসরের নামাজে। ইউনুস ও ইবন ওয়াহবের সূত্রে তিনি ইবন যায়দ থেকেও বর্ণনা করেন: বুকরাতান মানে সকালের নামাজ, সালাতুস সুবহ, অর্থাৎ ফজর। আর আসীলান মানে যোহরের নামাজ, ইবন যায়দ যাকে বলেন আসীলের নামাজ। ইবন যায়দের পাঠে দিনের প্রতিটি প্রান্তে একটি করে নামাজ।"
          },
          {
            "en": "Al-Qurtubi opens with a paraphrase: that is, pray to your Lord at the start of the day and at its end. At its start, he says, is the morning prayer; at its end, the Zuhr and the 'Asr. So all three agree on bukratan, the dawn prayer, and differ on asilan. Ibn Zayd names one prayer for it, Zuhr; at-Tabari and al-Qurtubi name two, Zuhr and 'Asr. Both readings are reported here as they stand, and the article does not choose between them.",
            "bn": "কুরতুবী শুরু করেন এক বাক্যের ব্যাখ্যা দিয়ে: অর্থাৎ দিনের শুরুতে আর শেষে আপনার রবের জন্য নামাজ পড়ুন। তিনি বলেন, শুরুতে আছে সকালের নামাজ, আর শেষে যোহর ও আসর। তাহলে বুকরাতান নিয়ে তিনজনই একমত, এটা ভোরের নামাজ। মতভেদ আসীলান নিয়ে। ইবন যায়দ এর জন্য একটি নামাজের নাম বলেন, যোহর। তাবারী ও কুরতুবী বলেন দুটি নামাজের কথা, যোহর ও আসর। দুটি মতই এখানে যেমন আছে তেমন রাখা হলো, কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          },
          {
            "en": "Al-Qurtubi carries the scheme into the next verse. And of the night prostrate to Him means Maghrib and the later 'Isha; and glorify Him a long night means voluntary prayer by night. He closes with the words: Ibn Habib said it, and later adds that Ibn Habib's view is good. Read across the two verses, his scheme places the five prayers and the night's voluntary prayer. Ibn Zayd, as at-Tabari reports him, reads the night verse another way, taken up below.",
            "bn": "কুরতুবী এই হিসাব পরের আয়াতেও টেনে নেন। 'আর রাতের কিছু অংশে তাঁর জন্য সিজদা করুন' মানে মাগরিব ও শেষের ইশা। 'আর রাতের দীর্ঘ সময় তাঁর তাসবীহ করুন' মানে রাতের নফল নামাজ। শেষে তিনি লেখেন: এটি ইবন হাবীবের কথা। পরে যোগ করেন, ইবন হাবীবের মতটি উত্তম। দুই আয়াত মিলিয়ে পড়লে তাঁর হিসাবে পাঁচ ওয়াক্ত নামাজ আর রাতের নফল, সবই জায়গা পেয়ে যায়। তাবারীর বর্ণনায় ইবন যায়দ রাতের আয়াতটি পড়েন অন্যভাবে, সে কথা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer, Remembrance, or Both",
          "bn": "নামাজ, জিকির, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Not every commentator makes the mention a prayer. The Muyassar says: keep up the remembrance of your Lord's name and calling on Him, at the start of the day and its end, with no prayer named. As-Sa'di holds the two together. After glossing the times, he says that into the command enter the prescribed prayers and the voluntary prayers that follow them, and also remembrance, tasbih, tahlil and takbir at those times: glorifying Allah, declaring there is no god but He, and proclaiming Him greatest.",
            "bn": "সব তাফসীরকার এই স্মরণকে নামাজ বানান না। মুয়াসসার বলে: দিনের শুরুতে ও শেষে নিয়মিত রবের নামের জিকির আর তাঁর কাছে দোয়া চালিয়ে যান। কোনো নামাজের নাম সেখানে নেই। সা'দী দুটি দিককেই একসঙ্গে ধরেন। সময়ের ব্যাখ্যা দেওয়ার পর তিনি বলেন, এই নির্দেশের ভেতরে পড়ে ফরজ নামাজ আর তার সঙ্গের নফল, আর সেই সময়গুলোর জিকির, তাসবীহ, তাহলীল ও তাকবীর। অর্থাৎ সুবহানাল্লাহ বলা, আল্লাহ ছাড়া কোনো ইলাহ নেই বলা, আর আল্লাহু আকবার বলা।"
          },
          {
            "en": "Al-Qurtubi's notes on the next verse record the same division. Ibn Abbas and Sufyan, he reports, said that every tasbih in the Qur'an is prayer. Another view, given without a name, says it is remembrance in general, whether inside prayer or outside it. Ma'arif al-Qur'an has both in one line: the Prophet ﷺ is commanded to pronounce the name of Allah and to worship Him day and night. Ibn Kathir, for his part, names no act at all for this verse, only the two times.",
            "bn": "পরের আয়াতের আলোচনায় কুরতুবী একই ভাগাভাগি তুলে ধরেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) ও সুফিয়ান বলেছেন, কুরআনে যেখানেই তাসবীহ, সেখানেই তা নামাজ। আরেকটি মত, কারও নাম ছাড়া, বলে এটা সাধারণ জিকির, নামাজের ভেতরে হোক বা বাইরে। মাআরিফুল কুরআন এক বাক্যেই দুটো রাখে: নবী ﷺ-কে আদেশ দেওয়া হয়েছে আল্লাহর নাম উচ্চারণ করতে আর দিনরাত তাঁর ইবাদত করতে। ইবন কাসীর এ আয়াতে কোনো আমলের নামই বলেন না, শুধু দুটি সময়ের কথা বলেন।"
          },
          {
            "en": "So the readings run along a line. For at-Tabari, Ibn Zayd and al-Qurtubi the mention is set prayer at set times. For the Muyassar it is remembrance and supplication. As-Sa'di and Ma'arif al-Qur'an include both. None of these texts says the other readings are wrong, and nothing in them forces a choice. The wording itself is the mention of the name, ism, of your Lord, the same rabbika whose decision the Prophet ﷺ was told just a verse earlier to wait for with patience.",
            "bn": "তাহলে ব্যাখ্যাগুলো সাজানো যায় এক সারিতে। তাবারী, ইবন যায়দ ও কুরতুবীর কাছে এ স্মরণ মানে নির্দিষ্ট সময়ের নির্দিষ্ট নামাজ। মুয়াসসারের কাছে জিকির আর দোয়া। সা'দী ও মাআরিফুল কুরআন দুটোকেই ধরেন। যে পাঠগুলো হাতে আছে, তার কোনোটিই অন্য মতকে ভুল বলে না, বেছে নিতেও বাধ্য করে না। আয়াতের নিজের শব্দ হলো রবের নাম, ইসম, স্মরণ করা। এ সেই রাব্বিকা, যাঁর ফয়সালার জন্য ঠিক আগের আয়াতে নবী ﷺ-কে ধৈর্য ধরে অপেক্ষা করতে বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Prostration Through the Night",
          "bn": "রাতভর সিজদার আহ্বান"
        },
        "p": [
          {
            "en": "The next verse, 76:26, completes the day: and during the night prostrate to Him, and glorify Him a long night. At-Tabari's gloss is direct. Prostrate to Him in your prayer, he says, and glorify Him a long night, meaning most of the night, as Allah says elsewhere, and he quotes 73:2 to 73:4: stand the night except a little, half of it, or reduce from it a little, or add to it. He notes that the people of interpretation said the same, and reports Ibn Abbas: it means the prayer and the tasbih.",
            "bn": "পরের আয়াত, ৭৬:২৬, দিনটাকে পূর্ণ করে: আর রাতের কিছু অংশে তাঁর জন্য সিজদা করুন, আর রাতের দীর্ঘ সময় তাঁর তাসবীহ করুন। তাবারীর ব্যাখ্যা সরাসরি। তিনি বলেন, নামাজে তাঁর জন্য সিজদা করুন, আর দীর্ঘ রাত তাসবীহ করুন, মানে রাতের বেশির ভাগ সময়। এর সমর্থনে তিনি ৭৩:২ থেকে ৭৩:৪ আয়াত তুলে আনেন: অল্প কিছু অংশ বাদে রাতে দাঁড়ান, অর্ধেক রাত, বা তার চেয়ে একটু কম, বা একটু বেশি। তিনি জানান, ব্যাখ্যাকারেরা এমনটাই বলেছেন, আর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: এর মানে নামাজ ও তাসবীহ।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, sets the night verse beside 17:79: and in some parts of the night offer the prayer with it as an additional prayer for you; it may be that your Lord will raise you to a praised station. He also sets it beside 73:1 to 73:4, the address to the man wrapped in garments, told to stand the night and recite the Qur'an in measured tones. Both commentators, then, read the night verse alongside passages spoken to the Prophet ﷺ about his own night prayer.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপ রাতের আয়াতটিকে রাখে ১৭:৭৯ আয়াতের পাশে: রাতের কিছু অংশে কুরআন নিয়ে নামাজে দাঁড়ান, এটা আপনার জন্য অতিরিক্ত। আশা করা যায় আপনার রব আপনাকে প্রশংসিত স্থানে পৌঁছে দেবেন। তিনি একে রাখেন ৭৩:১ থেকে ৭৩:৪ আয়াতের পাশেও, যেখানে চাদর জড়ানো মানুষটিকে রাতে দাঁড়াতে আর থেমে থেমে কুরআন পড়তে বলা হয়েছে। দুই তাফসীরকারই তাহলে রাতের আয়াতটি পড়েন এমন সব আয়াতের সঙ্গে মিলিয়ে, যেগুলো নবী ﷺ-কে তাঁর নিজের রাতের নামাজ নিয়ে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "From Duty to Voluntary",
          "bn": "ফরজ থেকে নফলের পথে"
        },
        "p": [
          {
            "en": "Ibn Zayd, in at-Tabari's report, says of the night verse: this was the first thing to be made obligatory. He recited 73:1 to 73:3, then 73:20: your Lord knows that you stand nearly two-thirds of the night, and half of it, and a third of it, as far as so recite what is easy of the Qur'an. Then he said: this was removed from the Messenger of Allah ﷺ and from the people, and He made it voluntary, saying in 17:79, as an additional prayer for you.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ রাতের আয়াতটি সম্পর্কে বলেন: এটাই ছিল সবার আগে ফরজ হওয়া বিধান। তিনি তিলাওয়াত করেন ৭৩:১ থেকে ৭৩:৩ আয়াত, তারপর ৭৩:২০ আয়াত: আপনার রব জানেন, আপনি রাতের প্রায় দুই-তৃতীয়াংশ, কখনো অর্ধেক, কখনো এক-তৃতীয়াংশ দাঁড়িয়ে থাকেন। পড়েন 'কাজেই কুরআনের যতটুকু সহজ ততটুকু পড়ো' পর্যন্ত। তারপর বলেন: আল্লাহর রাসূল ﷺ ও মানুষের উপর থেকে এটা তুলে নেওয়া হলো, আর তিনি একে নফল করে দিলেন। এর দলিল ১৭:৭৯ আয়াত: আপনার জন্য অতিরিক্ত।"
          },
          {
            "en": "Al-Qurtubi lists the views on glorify Him a long night without settling all of them. Ibn Zayd and others say it was abrogated by the five daily prayers. Another view says it is a recommendation. Another says it is particular to the Prophet ﷺ. Al-Qurtubi refers the reader to his discussion in Surat al-Muzzammil, and judges Ibn Habib's reading, voluntary prayer by night, to be good. These are attributed positions; the article itself makes no ruling on the night prayer's status.",
            "bn": "'রাতের দীর্ঘ সময় তাঁর তাসবীহ করুন' নিয়ে কুরতুবী কয়েকটি মত তুলে ধরেন, সবগুলোর নিষ্পত্তি করেন না। ইবন যায়দ ও অন্যরা বলেন, পাঁচ ওয়াক্ত নামাজ এসে এ বিধান রহিত করেছে। আরেক মত বলে, এটা মুস্তাহাব পর্যায়ের নির্দেশ। আরেক মতে, এটা শুধু নবী ﷺ-এর জন্য নির্দিষ্ট। কুরতুবী পাঠককে সূরা আল-মুযযাম্মিলের আলোচনায় ফেরত পাঠান, আর ইবন হাবীবের ব্যাখ্যা, অর্থাৎ রাতের নফল নামাজ, উত্তম বলে মত দেন। এগুলো যার যার নামে বলা মত। রাতের নামাজের বিধান নিয়ে এ লেখা নিজে কোনো রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken First to Him",
          "bn": "কথাটা প্রথমে তাঁকেই বলা"
        },
        "p": [
          {
            "en": "The commentators read the address as the Prophet's own. Ibn Kathir frames the passage as Allah reminding His Messenger ﷺ of the Qur'an and commanding him to be patient and to remember. Ma'arif al-Qur'an lists the revelation, and then this remembrance and night worship, among the special favours given to the Prophet ﷺ, and calls the remembrance a remedy for what his opponents were doing to him. None of the commentaries consulted here attaches a hadith to this verse or gives an occasion of revelation for it, and this article cites none.",
            "bn": "তাফসীরকারেরা সম্বোধনটিকে নবী ﷺ-এর নিজের প্রতি বলেই পড়েন। ইবন কাসীর অংশটির পরিচয় দেন এভাবে: আল্লাহ তাঁর রাসূল ﷺ-কে কুরআনের নিয়ামতের কথা মনে করিয়ে দিচ্ছেন, ধৈর্য ধরতে আর স্মরণ করতে বলছেন। মাআরিফুল কুরআন ওহি নাজিলকে, তারপর এই জিকির ও রাতের ইবাদতকে, নবী ﷺ-কে দেওয়া বিশেষ নিয়ামতের তালিকায় রাখে। বিরোধীরা তাঁর সঙ্গে যা করছিল, এ জিকিরকে বলে তারই ওষুধ। হাতে থাকা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস জোড়ে না, নাজিলের কোনো উপলক্ষও বলে না। এ লেখাও তাই কোনো হাদিস উদ্ধৃত করছে না।"
          },
          {
            "en": "How far it reaches beyond him, they do not say with a single voice. In Ibn Zayd's report the night duty was lifted from the Messenger ﷺ and from the people, so in his account the people had carried it too. Al-Qurtubi and as-Sa'di gloss the day verse by the prescribed prayers, acts that are not his alone, though neither says here that the command itself passes to others. Al-Qurtubi also records the view that the long night glorification is particular to the Prophet ﷺ. The article goes no further than they do.",
            "bn": "তাঁর বাইরে অন্যদের পর্যন্ত কথাটা কতদূর যায়, এ নিয়ে তাঁরা এক সুরে কথা বলেন না। ইবন যায়দের বর্ণনায় রাতের দায়িত্ব রাসূল ﷺ ও মানুষ, দুই পক্ষের উপর থেকেই তুলে নেওয়া হয়েছিল। তাঁর বর্ণনা অনুযায়ী তাহলে মানুষও সে দায়িত্ব বহন করত। কুরতুবী ও সা'দী দিনের আয়াতটি ব্যাখ্যা করেন ফরজ নামাজ দিয়ে, যা শুধু তাঁর একার আমল নয়। তবে এখানে তাঁদের কেউই বলেন না যে নির্দেশটি নিজেই অন্যদের উপর বর্তায়। কুরতুবী এ মতও উল্লেখ করেন যে রাতের দীর্ঘ তাসবীহ শুধু নবী ﷺ-এর জন্য নির্দিষ্ট। তাঁরা যেখানে থামেন, এ লেখাও সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name at Both Borders",
          "bn": "দুই সীমানায় রবের নাম"
        },
        "p": [
          {
            "en": "Notice what the five words leave out. They promise no quick relief and give no instruction about the opponents; that was settled in 76:24. They give an order of life instead: the revelation first, then patience, then refusing to obey, then the Lord's name at the day's two borders and prostration in the night. The Muyassar's verb for it is keep up, dawim, which is not a single act but a habit. Ma'arif al-Qur'an calls the habit a remedy, given to a man under pressure.",
            "bn": "লক্ষ করুন, পাঁচটি শব্দ কী বাদ রাখে। দ্রুত মুক্তির কোনো প্রতিশ্রুতি নেই, বিরোধীদের নিয়েও কোনো নির্দেশ নেই, সে কথা ৭৬:২৪ আয়াতেই মীমাংসা হয়ে গেছে। তার বদলে আসে জীবনের একটা ক্রম: আগে ওহি, তারপর ধৈর্য, তারপর আনুগত্যে অস্বীকৃতি, তারপর দিনের দুই সীমানায় রবের নাম আর রাতে সিজদা। মুয়াসসার এর জন্য যে ক্রিয়া বেছে নেয় তা হলো দাওয়িম, নিয়মিত চালিয়ে যাও। এ কোনো এক দফার কাজ নয়, অভ্যাস। মাআরিফুল কুরআন এই অভ্যাসকে বলে ওষুধ, চাপের মধ্যে থাকা একজন মানুষকে দেওয়া।"
          },
          {
            "en": "Whether the mention is Fajr at dawn with Zuhr alone or Zuhr and 'Asr at the day's end, or remembrance and supplication, or all of these, every reading consulted here puts the name of the Lord at the edges of the day, where the day is opened and closed. Without going past the commentators, a reader can at least look at the edges of his or her own day, and ask what is placed there, and whose name is spoken first when the morning begins and last when the light goes.",
            "bn": "এ স্মরণ ভোরের ফজর আর দিনশেষে শুধু যোহর হোক, বা যোহর ও আসর দুটোই হোক, বা জিকির ও দোয়া হোক, কিংবা সবগুলো একসঙ্গে, হাতে থাকা প্রতিটি ব্যাখ্যাই রবের নামকে রাখে দিনের কিনারায়, যেখানে দিন খোলে আর বন্ধ হয়। তাফসীরকারদের ছাড়িয়ে না গিয়েও একজন পাঠক অন্তত নিজের দিনের কিনারাগুলোর দিকে তাকাতে পারেন। সেখানে কী রাখা আছে? সকাল শুরু হলে প্রথম কার নাম মুখে আসে, আর আলো নিভে এলে শেষ নামটি কার?"
          }
        ]
      }
    ]
  },
  "76:27": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Night",
          "bn": "রাতের নির্দেশের পরে আট শব্দ"
        },
        "p": [
          {
            "en": "Inna ha'ula'i yuhibbuna al-'ajilata wa-yadharuna wara'ahum yawman thaqila: indeed, these love the immediate, and leave behind them a heavy Day. It is eight words in Arabic, and it comes straight after a run of commands to the Prophet ﷺ. In 76:23 to 76:26 Allah reminds him that He sent the Qur'an down to him, tells him to be patient for his Lord's decision, not to obey a sinner or an ingrate among them, to remember his Lord's name morning and evening, and to prostrate through a long part of the night.",
            "bn": "ইন্না হাউলাই ইউহিব্বূনাল আজিলাতা ওয়া ইয়াযারূনা ওয়ারাআহুম ইয়াওমান সাকীলা: নিশ্চয় এরা নগদকে ভালোবাসে, আর নিজেদের পেছনে ফেলে রাখে এক ভারী দিন। আরবিতে আয়াতটি আটটি শব্দের। এর ঠিক আগে নবী ﷺ-কে পরপর কয়েকটি নির্দেশ দেওয়া হয়েছে। ৭৬:২৩ থেকে ৭৬:২৬ আয়াতে আল্লাহ তাঁকে মনে করিয়ে দেন, কুরআন তিনিই নাজিল করেছেন। তারপর বলেন, রবের ফয়সালার জন্য সবর করুন, ওদের কোনো পাপী বা অকৃতজ্ঞের কথা মানবেন না, সকাল-সন্ধ্যায় রবের নাম স্মরণ করুন, আর রাতের দীর্ঘ অংশ তাঁর সামনে সিজদায় কাটান।"
          },
          {
            "en": "Ibn Kathir marks the turn with a single word: then He said, rebuking the disbelievers. Ma'arif al-Qur'an reads the whole stretch as one argument. The opponents, it says, would obstinately reject the message and persecute him; the remembrance and the night worship would serve as a remedy for that persecution; and towards the end of the passage this verse shows the reason for the persistence of the obdurate. On that reading the verse explains, once the instructions are given, why the resistance would not soon stop.",
            "bn": "ইবন কাসীর মোড়টা চিহ্নিত করেন ছোট্ট একটি শব্দে: 'তারপর তিনি বললেন', কাফিরদের ভর্ৎসনা করে। মাআরিফুল কুরআন পুরো অংশটাকে পড়ে একটি যুক্তির ধারা হিসেবে। তার বক্তব্য, বিরোধীরা জেদ ধরে বার্তা প্রত্যাখ্যান করবে আর তাঁকে কষ্ট দেবে। সেই কষ্টের প্রতিষেধক হবে জিকির আর রাতের ইবাদত। আর অংশটির শেষ দিকে এই আয়াত দেখিয়ে দেয়, একগুঁয়েরা কেন অটল হয়ে থাকে। এভাবে পড়লে নির্দেশগুলো দেওয়ার পর আয়াতটি বুঝিয়ে দেয়, বিরোধিতা কেন সহজে থামবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Ha'ula'i Points At",
          "bn": "হাউলাই কাদের দিকে ইশারা"
        },
        "p": [
          {
            "en": "Ha'ula'i, these, is a pointing word, and the commentators say whom it points at. Al-Qurtubi calls the words rebuke and reproach and says the people of Makkah are meant. Al-Baghawi says the disbelievers of Makkah; the Muyassar, the idolaters; at-Tabari, those who associate partners with Allah. As-Sa'di defines them by their response: those who belied you, O Messenger, after the signs had been made clear to them, after they had been drawn by hope and warned by fear, and still none of it benefited them at all.",
            "bn": "হাউলাই মানে 'এরা', আঙুল তুলে দেখানোর শব্দ। কাদের দিকে আঙুল, তাফসীরকারেরা তা বলে দেন। কুরতুবীর মতে কথাগুলো ভর্ৎসনা ও তিরস্কার, আর উদ্দেশ্য মক্কার লোকেরা। বাগাভী বলেন মক্কার কাফিরেরা, মুয়াসসার বলে মুশরিকেরা, তাবারী বলেন আল্লাহর সঙ্গে শরিককারীরা। সা'দী তাদের চেনান তাদের সাড়া দিয়ে। হে রাসূল, এরা সেই লোক, যারা আপনাকে মিথ্যা বলেছে, অথচ নিদর্শনগুলো তাদের সামনে স্পষ্ট করা হয়েছিল। আশার কথা শুনিয়ে টানা হয়েছিল, ভয়ের কথা শুনিয়ে সতর্ক করা হয়েছিল। তবু কিছুই তাদের এতটুকু কাজে আসেনি।"
          },
          {
            "en": "Al-Qurtubi then records two other identifications, each introduced only with 'it was said' and with no source named. One: the verse came down about the Jews, over what they concealed of the description of the Messenger ﷺ and of the soundness of his prophethood, and their love of the immediate was the bribes they took for concealing it. Two: it means the hypocrites, because they hid disbelief inside and sought the world. He does not choose between them, and he closes with a sentence of his own: the verse is general.",
            "bn": "এরপর কুরতুবী আরও দুটি মত উল্লেখ করেন। দুটিই শুধু 'বলা হয়েছে' বলে আনা, কোনো সূত্রের নাম নেই। এক মতে আয়াত নাজিল হয়েছে ইহুদিদের ব্যাপারে। তারা রাসূল ﷺ-এর পরিচয়ের বিবরণ আর তাঁর নবুয়তের সত্যতা গোপন করেছিল, আর নগদের প্রতি তাদের ভালোবাসা ছিল সেই গোপনের বিনিময়ে ঘুষ নেওয়া। অন্য মতে উদ্দেশ্য মুনাফিকেরা, কারণ তারা ভেতরে কুফর লুকিয়ে রাখত আর দুনিয়া খুঁজত। কুরতুবী এর কোনোটিকে বেছে নেন না। শেষে নিজের একটি বাক্য যোগ করেন: আয়াতটি সবার জন্য প্রযোজ্য।"
          },
          {
            "en": "Ibn Kathir reaches the same width another way. He says the rebuke is aimed at the disbelievers and those who resemble them in love of this world, in turning towards it and pouring themselves into it, and in leaving the abode of the Hereafter behind their backs. So the first people named are the deniers in Makkah, while both al-Qurtubi's closing remark and Ibn Kathir's phrase about those who resemble them carry the description past them, to anyone whose loves take the same shape.",
            "bn": "ইবন কাসীর একই প্রশস্ততায় পৌঁছান অন্য পথে। তাঁর ভাষায় ভর্ৎসনা কাফিরদের প্রতি, আর তাদের প্রতিও যারা দুনিয়ার ভালোবাসায় তাদের মতো। দুনিয়ার দিকে মুখ ফেরানো, তাতে নিজেকে ঢেলে দেওয়া, আর আখিরাতের ঘরকে পিঠের পেছনে ফেলে রাখা, এই তিন ব্যাপারেই তারা এক রকম। তাহলে প্রথমে যাদের নাম আসে, তারা মক্কার অস্বীকারকারীরা। কিন্তু কুরতুবীর শেষ মন্তব্য আর ইবন কাসীরের 'যারা তাদের মতো' কথাটি বর্ণনাটাকে তাদের ছাড়িয়ে নিয়ে যায়। পৌঁছে দেয় এমন যে কারও কাছে, যার ভালোবাসার গড়ন একই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Warrant",
          "bn": "সেকালের বিবরণ, আজকের রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a group, in the main reading the Makkan deniers who opposed the Prophet ﷺ, who loved this world and left the Day out of their reckoning. It licenses nothing against any living person or community. The report about the Jews reaches us in al-Qurtubi only as one of several things that were said, with no chain and no source, and it is not an established occasion of revelation. It gives no ground for saying anything about Jews today, or about anyone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে। একটি দল, প্রধান ব্যাখ্যায় মক্কার সেই অস্বীকারকারীরা, যারা নবী ﷺ-এর বিরোধিতা করেছিল, দুনিয়াকে ভালোবেসেছিল আর সেই দিনকে হিসাব থেকে বাদ দিয়েছিল। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ইহুদিদের ব্যাপারে বর্ণনাটি কুরতুবীর কাছে আছে কয়েকটি 'বলা হয়েছে' কথার একটি হিসেবে মাত্র। এর কোনো সনদ নেই, সূত্র নেই, আর এটি প্রতিষ্ঠিত শানে নুযূলও নয়। আজকের ইহুদিদের বা অন্য কারও সম্পর্কে কিছু বলার ভিত্তি এতে নেই।"
          },
          {
            "en": "What the wide readings do open is self-examination. When al-Qurtubi says the verse is general and Ibn Kathir adds those who resemble them, the first person that reaches is the believer holding the mushaf. Love of the immediate is not a trait owned by a single people; it is a pull everyone feels. The verse names it in others first, where it is easier to see, and then leaves the reader with the harder question of how far it has reached into their own day.",
            "bn": "প্রশস্ত ব্যাখ্যাগুলো বরং খুলে দেয় নিজের হিসাব নেওয়ার দরজা। কুরতুবী যখন বলেন আয়াতটি সবার জন্য, আর ইবন কাসীর যোগ করেন 'যারা তাদের মতো', তখন কথাটা প্রথমে এসে লাগে মুসহাফ হাতে বসে থাকা মুমিনের গায়েই। নগদের ভালোবাসা কোনো এক জাতির একার বৈশিষ্ট্য নয়। এ টান সবাই অনুভব করে। আয়াত আগে অন্যদের মধ্যে তা দেখায়, যেখানে চোখে পড়া সহজ। তারপর পাঠকের হাতে তুলে দেয় কঠিন প্রশ্নটা: এই টান তার নিজের দিনের কতখানি দখল করে নিয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Loving What Arrives Quickly",
          "bn": "যা দ্রুত আসে, তার প্রেমে"
        },
        "p": [
          {
            "en": "Al-'ajila, the immediate, is an adjective standing in for a noun left unsaid. Al-Baghawi supplies it: ad-dar al-'ajila, the hastening abode, which is this world. Al-Qurtubi and at-Tabari likewise gloss the word simply as ad-dunya. It shares its root with haste, and the description fits what it names: this world arrives at once, pays now, and asks for no waiting. The verse does not say these people own it or use it. It says they love it, and love decides where attention goes.",
            "bn": "আল-আজিলা শব্দটি একটি বিশেষণ, যার বিশেষ্যটা উহ্য। বাগাভী সেটা পূরণ করে দেন: আদ-দারুল আজিলা, তড়িঘড়ি হাতে আসা ঘর, অর্থাৎ এই দুনিয়া। কুরতুবী আর তাবারীও শব্দটির অর্থ করেন সোজা দুনিয়া। তাড়াহুড়া অর্থের ধাতু থেকেই এর জন্ম, আর নামটা যার, তার সঙ্গে মিলেও যায়। দুনিয়া আসে সঙ্গে সঙ্গে, দাম মেটায় এখনই, অপেক্ষা করতে বলে না। আয়াত বলে না যে এরা দুনিয়ার মালিক বা দুনিয়া ভোগ করে। বলে, এরা দুনিয়াকে ভালোবাসে। আর মনোযোগ কোন দিকে যাবে, তা ঠিক করে দেয় ভালোবাসাই।"
          },
          {
            "en": "Each commentator adds a shade to that love. At-Tabari says they love to remain in it and its adornment delights them. The Muyassar says they love it and are kept busy by it. Ibn Kathir speaks of turning towards it and pouring themselves into it, a word used for something running down in one direction. As-Sa'di uses two verbs: they keep preferring the immediate, and they settle down in it at ease. Put together, the glosses trace a path from liking, to being occupied, to preferring, to resting content.",
            "bn": "প্রত্যেক তাফসীরকার এই ভালোবাসায় একটু করে রং যোগ করেন। তাবারী বলেন, তারা দুনিয়ায় থেকে যেতে ভালোবাসে, আর এর সাজসজ্জা তাদের মুগ্ধ করে। মুয়াসসার বলে, তারা দুনিয়াকে ভালোবাসে আর তাতেই ব্যস্ত থাকে। ইবন কাসীর বলেন দুনিয়ার দিকে মুখ ফেরানো আর তাতে নিজেকে ঢেলে দেওয়ার কথা। শব্দটা এমন কিছুর জন্য, যা গড়িয়ে এক দিকেই নামে। সা'দী দুটি ক্রিয়া ব্যবহার করেন: তারা নগদকে প্রাধান্য দিয়েই চলে, আর তাতে নিশ্চিন্তে থিতু হয়। সব মিলিয়ে একটা ধাপ দেখা যায়। প্রথমে ভালো লাগা, তারপর ব্যস্ততা, তারপর প্রাধান্য, শেষে তাতেই তৃপ্ত হয়ে থাকা।"
          },
          {
            "en": "As-Sa'di ends his comment with a sentence that sums up the whole state: as if they had been created only for this world and for staying in it. The same pair of verbs, love and leave, appears in 75:20 and 75:21, spoken there to the listeners directly: you love the immediate and leave the Hereafter. In 76:27 the words are spoken to the Prophet ﷺ, and the people are described from outside, as these. The charge is the same; only the direction of speech has changed.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এমন এক বাক্যে, যাতে পুরো অবস্থাটা ধরা পড়ে: যেন তাদের সৃষ্টিই করা হয়েছে শুধু দুনিয়ার জন্য, এখানে থেকে যাওয়ার জন্য। ভালোবাসা আর ফেলে রাখা, এই একই ক্রিয়াজোড়া আছে ৭৫:২০ ও ৭৫:২১ আয়াতে। সেখানে শ্রোতাদের সরাসরি বলা হয়েছে: তোমরা নগদকে ভালোবাস আর আখিরাতকে ছেড়ে দাও। ৭৬:২৭ আয়াতে কথা বলা হচ্ছে নবী ﷺ-কে, আর লোকগুলোর বর্ণনা আসছে বাইরে থেকে, 'এরা' বলে। অভিযোগ একই, বদলেছে শুধু কথার দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Wara'ahum, Ahead or Behind",
          "bn": "ওয়ারাআহুম: সামনে, না পেছনে"
        },
        "p": [
          {
            "en": "Wa-yadharuna, and they leave; al-Qurtubi glosses it as yada'una, they leave off. The harder word is wara'ahum. Its plain sense is behind them, but the commentators divide on what it means here. Al-Qurtubi's first explanation is bayna aydihim, before them: they leave a heavy Day that lies ahead, meaning they abandon belief in the Day of Resurrection. Al-Baghawi says the same, ahead of them, and spells out the leaving: they neither believe in it nor work for it. As-Sa'di too glosses wara'ahum as amamahum, in front of them.",
            "bn": "ওয়া ইয়াযারূনা, আর তারা ফেলে রাখে। কুরতুবী এর অর্থ করেন ইয়াদাঊনা, তারা ছেড়ে দেয়। কঠিন শব্দটা হলো ওয়ারাআহুম। সাধারণ অর্থে এর মানে তাদের পেছনে। কিন্তু এখানে এর অর্থ নিয়ে তাফসীরকারেরা দুই ভাগ। কুরতুবীর প্রথম ব্যাখ্যা বাইনা আইদীহিম, তাদের সামনে। অর্থাৎ সামনে অপেক্ষমাণ এক ভারী দিনকে তারা ফেলে রাখে, কিয়ামতের দিনের প্রতি ঈমান ছেড়ে দেয়। বাগাভীও বলেন সামনে, আর ফেলে রাখাটা খুলে বলেন: তারা সে দিনে ঈমানও আনে না, তার জন্য আমলও করে না। সা'দীও ওয়ারাআহুমের অর্থ করেন আমামাহুম, তাদের সামনে।"
          },
          {
            "en": "The other reading keeps behind in its usual sense. Al-Qurtubi gives it second, under 'it was said': behind them, that is, they leave the Hereafter behind their backs and do not work for it. Ibn Kathir reads it this way, leaving the abode of the Hereafter behind their backs. The Muyassar puts the work for the Hereafter behind their backs, along with what would save them on a Day of great hardships. At-Tabari reads it the same way: they leave behind their backs the work for the Hereafter, and what would rescue them from Allah's punishment on that Day.",
            "bn": "অন্য ব্যাখ্যায় পেছন মানে পেছনই। কুরতুবী এটি আনেন দ্বিতীয় স্থানে, 'বলা হয়েছে' দিয়ে: তাদের পেছনে, অর্থাৎ তারা আখিরাতকে পিঠের পেছনে ফেলে রাখে আর তার জন্য আমল করে না। ইবন কাসীরও এভাবেই পড়েন: আখিরাতের ঘরকে পিঠের পেছনে ফেলে রাখা। মুয়াসসারের ভাষায় তারা পিঠের পেছনে ফেলে রাখে আখিরাতের আমল, আর সেই জিনিস, যা প্রচণ্ড কষ্টের এক দিনে তাদের বাঁচাত। তাবারীও একই কথা বলেন। তারা পিঠের পেছনে ফেলে রাখে আখিরাতের আমল, আর সেই দিন আল্লাহর আজাব থেকে যা তাদের মুক্তি দিত, তাও।"
          },
          {
            "en": "At-Tabari is the one who weighs the two. He reports that some took the words to mean they leave a heavy Day before them, and says this is not a rejected view, though what he has given is closer to the meaning of the word. The others simply state their gloss. Both readings name the same failure seen from two sides. On one, the Day is ahead and they walk towards it without preparing; on the other, they have turned their backs on it, and it is still there.",
            "bn": "দুই মতকে পাশাপাশি রেখে ওজন করেন তাবারী। তিনি জানান, কেউ কেউ এর অর্থ করেছেন, তারা সামনে থাকা এক ভারী দিনকে ফেলে রাখে। তাঁর মতে এটি বাতিল কথা নয়, তবে তিনি যা বলেছেন, শব্দের অর্থের সঙ্গে সেটাই বেশি মেলে। বাকিরা শুধু নিজের ব্যাখ্যাটা বলে যান। দুই ব্যাখ্যাই একই ব্যর্থতাকে দুই দিক থেকে দেখায়। এক অর্থে দিনটা সামনে, আর তারা প্রস্তুতি ছাড়াই সেদিকে হেঁটে চলেছে। অন্য অর্থে তারা দিনটার দিকে পিঠ ফিরিয়েছে, অথচ দিনটা ঠিক সেখানেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Day Weighs",
          "bn": "দিনটা কেন এত ভারী"
        },
        "p": [
          {
            "en": "Yawman thaqila, a heavy Day. Every commentator consulted here identifies it as the Day of Resurrection, and at-Tabari relays from Sufyan that it is the Hereafter. Al-Qurtubi glosses heavy as hard and severe, and supports it with 7:187, where the Hour is said to lie heavy, thaqulat, in the heavens and the earth. He then gives two reasons for the name. It is called heavy for its hardships and terrors; and, in a view he introduces with 'it was said', for the judging that takes place in it between His servants.",
            "bn": "ইয়াওমান সাকীলা, এক ভারী দিন। এখানে যাদের তাফসীর দেখা হয়েছে, সবাই একে কিয়ামতের দিন বলেছেন। তাবারী সুফিয়ান থেকে বর্ণনা করেন, এটা আখিরাত। কুরতুবী 'ভারী' শব্দের অর্থ করেন কঠিন ও প্রচণ্ড। সমর্থনে আনেন ৭:১৮৭ আয়াত, যেখানে বলা হয়েছে কিয়ামত আসমান ও জমিনে ভারী হয়ে আছে, সাকুলাত। তারপর তিনি এই নামের দুটি কারণ বলেন। এক, এর কষ্ট আর বিভীষিকার জন্য একে ভারী বলা হয়েছে। দুই, 'বলা হয়েছে' দিয়ে আনা এক মতে, সেদিন আল্লাহ তাঁর বান্দাদের মধ্যে যে ফয়সালা করবেন, তার জন্য।"
          },
          {
            "en": "Others stress its weight in their own ways. Al-Baghawi says simply severe. The Muyassar calls it a Day of great hardships. As-Sa'di points to its length, a Day whose measure he gives as fifty thousand years of your counting, the figure of 70:4, and to how it will feel to those who denied it, citing 54:8, where the disbelievers say, this is a hard day. Set beside al-'ajila, the contrast sits on the surface of the verse: what they love is light and quick, and what they leave is heavy and long.",
            "bn": "অন্যরা দিনটার ভার বোঝান নিজের মতো করে। বাগাভী শুধু বলেন, প্রচণ্ড। মুয়াসসার বলে, ভীষণ কষ্টের এক দিন। সা'দী দেখান তার দৈর্ঘ্য। তাঁর ভাষায় সে দিনের পরিমাণ তোমাদের গণনার পঞ্চাশ হাজার বছর, যে সংখ্যাটা আছে ৭০:৪ আয়াতে। আর দেখান, অস্বীকারকারীদের কাছে দিনটা কেমন লাগবে। এর জন্য আনেন ৫৪:৮ আয়াত, যেখানে কাফিরেরা বলে, এ এক কঠিন দিন। আল-আজিলার পাশে রাখলে বৈপরীত্যটা আয়াতের গায়েই চোখে পড়ে। তারা যা ভালোবাসে, তা হালকা আর ক্ষণিকের। আর যা ফেলে রাখে, তা ভারী আর দীর্ঘ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Day, Feared or Left",
          "bn": "এক দিন: কারও ভয়, কারও অবহেলা"
        },
        "p": [
          {
            "en": "Within this surah the word yawman, a Day, has come before. In 76:7 the righteous fulfil their vows and fear a Day whose evil spreads far, and in 76:10 they say: we fear from our Lord a Day, grim and distressful. Here, near the surah's end, the same word returns with the opposite verb: these leave a heavy Day. The Day has not changed; the stance towards it has. In 76:11 those who feared it are guarded from its evil, a verse treated in its own place.",
            "bn": "এই সূরায় ইয়াওমান, এক দিন, শব্দটা আগেও এসেছে। ৭৬:৭ আয়াতে নেককারেরা মানত পূরণ করে আর এমন এক দিনকে ভয় করে, যার অনিষ্ট চারদিকে ছড়িয়ে পড়বে। ৭৬:১০ আয়াতে তারা বলে, আমরা আমাদের রবের কাছ থেকে এক ভ্রূকুটিময়, ভয়ংকর দিনের ভয় করি। আর এখানে, সূরার শেষ দিকে, একই শব্দ ফিরে এসেছে উল্টো ক্রিয়ার সঙ্গে: এরা এক ভারী দিনকে ফেলে রাখে। দিনটা বদলায়নি, বদলেছে তার প্রতি মানুষের অবস্থান। ৭৬:১১ আয়াতে যারা ভয় করেছিল, তাদের সেই দিনের অনিষ্ট থেকে রক্ষা করা হয়। সে আয়াতের আলোচনা তার নিজের জায়গায়।"
          },
          {
            "en": "The next verse turns to the deniers' own bodies: We created them and made their frames strong, and when We will We can replace them with others like them. Ma'arif al-Qur'an joins the two verses. These people, it says, are intoxicated with the fleeting pleasures of this world and have neglected the Hereafter, whereas had they pondered their own being they would have recognised their Creator. And 76:31 closes the surah with mercy for whom He wills and a painful punishment prepared for the wrongdoers.",
            "bn": "পরের আয়াত তাকায় অস্বীকারকারীদের নিজের শরীরের দিকে: আমিই তাদের সৃষ্টি করেছি, তাদের গঠন মজবুত করেছি, আর যখন চাইব, তাদের জায়গায় তাদের মতো অন্যদের নিয়ে আসব। মাআরিফুল কুরআন দুটি আয়াতকে জুড়ে দেয়। তার ভাষায়, এরা দুনিয়ার ক্ষণস্থায়ী আনন্দে মাতাল হয়ে আখিরাতকে অবহেলা করেছে। অথচ নিজের অস্তিত্ব নিয়ে একটু ভাবলেই তারা নিজেদের স্রষ্টাকে চিনতে পারত। আর ৭৬:৩১ আয়াতে সূরা শেষ হয় এভাবে: তিনি যাকে চান নিজের রহমতে দাখিল করেন, আর জালিমদের জন্য তৈরি করে রেখেছেন যন্ত্রণাদায়ক আজাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing the Day Forward",
          "bn": "দিনটাকে চোখের সামনে আনা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an established occasion of revelation; the account about the Jews appears only as one thing that was said. What the surah does give is its own answer, placed just before the verse. The Prophet ﷺ is told to be patient, to refuse the sinner and the ingrate, to remember his Lord's name at both ends of the day, and to prostrate through the night. Ma'arif al-Qur'an calls that preoccupation a remedy for the deniers' persecution.",
            "bn": "এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়েনি, কোনো প্রতিষ্ঠিত শানে নুযূলও দেয়নি। ইহুদিদের ব্যাপারে বর্ণনাটি এসেছে শুধু 'বলা হয়েছে' কথাগুলোর একটি হিসেবে। সূরা নিজেই অবশ্য একটা জবাব দেয়, আয়াতের ঠিক আগে। নবী ﷺ-কে বলা হয় সবর করতে, পাপী আর অকৃতজ্ঞের কথা না মানতে, দিনের দুই প্রান্তে রবের নাম স্মরণ করতে, আর রাতভর সিজদা করতে। মাআরিফুল কুরআন এই ব্যস্ততাকে বলে অস্বীকারকারীদের দেওয়া কষ্টের প্রতিষেধক।"
          },
          {
            "en": "For a reader the verse becomes a test of where things sit. What is in front of me, the things I look at, plan for and worry over? And what is behind me, settled, postponed, left for later? Both readings of wara'ahum ask that question from two sides. The fault named here is not having a share of the world but letting the world crowd out the Day. The practical step is to bring the Day forward: some work each day done for nothing that comes quickly, done only because that Day is heavy.",
            "bn": "পাঠকের জন্য আয়াতটি হয়ে ওঠে এক পরীক্ষা: কোন জিনিস কোথায় রাখা আছে। আমার সামনে কী, যার দিকে তাকাই, যার পরিকল্পনা করি, যা নিয়ে দুশ্চিন্তা করি? আর পেছনে কী, যার হিসাব মিটে গেছে বলে ধরে নিয়েছি, যা পিছিয়ে রেখেছি, 'পরে দেখা যাবে' বলে? ওয়ারাআহুমের দুই ব্যাখ্যাই এই প্রশ্ন করে দুই দিক থেকে। এখানে দোষ দুনিয়ার ভাগ পাওয়া নয়, দোষ দুনিয়াকে দিয়ে সেই দিনকে ঠেলে সরিয়ে দেওয়া। কাজের কথা হলো দিনটাকে সামনে নিয়ে আসা। প্রতিদিন এমন কিছু আমল, যার বিনিময় নগদে আসে না। করা হয় শুধু এই জন্য যে সেই দিনটা ভারী।"
          }
        ]
      }
    ]
  },
  "76:29": {
    "sections": [
      {
        "h": {
          "en": "Three Verses From the End",
          "bn": "শেষ থেকে তিন আয়াত আগে"
        },
        "p": [
          {
            "en": "Surat al-Insan has thirty-one verses, and this is the twenty-ninth. Its last stretch turns from the reward of the righteous to the Prophet ﷺ himself: the Qur'an sent down to him in stages (76:23), patience for his Lord's decision and no obedience to a sinner or an ungrateful man among them (76:24), his Lord's name morning and evening (76:25), and prostration and long glorification by night (76:26). Then 76:27 turns to those who love the immediate and leave a heavy Day behind them, and 76:28 reminds them who created them.",
            "bn": "সূরা আল-ইনসানের আয়াত একত্রিশটি, এটি উনত্রিশতম। সূরার শেষ অংশ নেককারদের পুরস্কারের কথা ছেড়ে সরাসরি নবী ﷺ-এর দিকে ফেরে। তাঁর উপর কুরআন নাযিল হয়েছে ধাপে ধাপে (৭৬:২৩)। রবের ফয়সালার জন্য তাঁকে সবর করতে হবে, ওদের মধ্যকার কোনো পাপী বা নাশোকরের কথা মানা চলবে না (৭৬:২৪)। সকাল-সন্ধ্যায় রবের নাম স্মরণ করতে হবে (৭৬:২৫), রাতে সিজদা আর দীর্ঘ তাসবীহ করতে হবে (৭৬:২৬)। এরপর ৭৬:২৭ ফেরে তাদের দিকে, যারা নগদ দুনিয়াকে ভালোবাসে আর ভারী এক দিনকে পেছনে ফেলে রাখে। ৭৬:২৮ তাদের মনে করিয়ে দেয়, কে তাদের সৃষ্টি করেছেন।"
          },
          {
            "en": "Those verses describe a group of deniers in the Prophet's ﷺ time; they license nothing against any living person or community. On 76:28, and when We will We can replace them, Ibn Kathir records two readings: that Allah will raise them again in a new form, or, from Ibn Zayd and Ibn Jarir, that He can bring another people in their place. Either way, the verse just before this speaks of what Allah wills.",
            "bn": "ওই আয়াতগুলো নবী ﷺ-এর যুগের একদল অস্বীকারকারীর বর্ণনা দেয়। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। ৭৬:২৮-এর কথা, আমি যখন চাইব তাদের বদলে দেব, এর দুটি ব্যাখ্যা ইবন কাসীর উল্লেখ করেন। এক, আল্লাহ তাদের নতুন আকারে আবার জীবিত করবেন। দুই, ইবন যায়দ ও ইবন জারীরের মতে, তিনি তাদের জায়গায় অন্য এক জাতি নিয়ে আসতে পারেন। যে ব্যাখ্যাই ধরা হোক, এর ঠিক আগের আয়াতটি আল্লাহর চাওয়ার কথাই বলে।"
          },
          {
            "en": "The nine Arabic words of 76:29 stand word for word at 73:19 in Surat al-Muzzammil. There too the surah had earlier commanded prayer by night (73:1 to 73:4), a passage Ibn Kathir sets beside 76:26. But the neighbours differ. At 73:19 the words lead into 73:20, the long verse that lightens the night prayer. Here they lead into 76:30, on the will, and 76:31, on whom Allah admits into His mercy, which closes the surah. What follows reads the verse in al-Insan's own setting, between those two.",
            "bn": "৭৬:২৯-এর নয়টি আরবি শব্দ হুবহু আছে সূরা আল-মুযযাম্মিলের ৭৩:১৯ আয়াতে। সেখানেও সূরার শুরুতে রাতের নামাযের হুকুম এসেছিল (৭৩:১ থেকে ৭৩:৪)। ইবন কাসীর ৭৬:২৬-এর আলোচনায় সে অংশটিই পাশে এনেছেন। তবে দুই জায়গায় প্রতিবেশী আয়াত আলাদা। ৭৩:১৯-এর পরে আসে ৭৩:২০, সেই দীর্ঘ আয়াত যা রাতের নামাযের ভার হালকা করে। আর এখানে পরে আসে ৭৬:৩০, ইচ্ছার কথা নিয়ে, তারপর ৭৬:৩১, আল্লাহ কাকে রহমতে প্রবেশ করান সে কথা নিয়ে, যা দিয়ে সূরা শেষ হয়। এ লেখা আয়াতটিকে পড়বে আল-ইনসানের নিজের প্রেক্ষাপটে, এ দুই আয়াতের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hadhihi, This Surah",
          "bn": "হাযিহী, অর্থাৎ এই সূরা"
        },
        "p": [
          {
            "en": "Inna hadhihi tadhkiratun: indeed, this is a reminder. The commentators fetched for this verse say what this points to. Ibn Kathir, al-Qurtubi and al-Baghawi each gloss it as this surah, and so does the Muyassar. At-Tabari says the same and supports it with a chain to Qatada: indeed, this surah is a reminder. The demonstrative is feminine, hadhihi, where 76:22, indeed this is a reward for you, used the masculine hadha. Sura is itself a feminine noun in Arabic, which sits easily with their gloss.",
            "bn": "ইন্না হাযিহী তাযকিরাহ: নিশ্চয়ই এ এক উপদেশ। এই বলতে কী বোঝানো হয়েছে, এ আয়াতের যেসব তাফসীর দেখা হয়েছে সেগুলো তা স্পষ্ট করে বলে। ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই বলেন, এই সূরা। মুয়াসসারও তা-ই বলে। তাবারীও একই কথা বলেন, আর কাতাদা পর্যন্ত সনদ দিয়ে তা সমর্থন করেন: নিশ্চয়ই এই সূরা এক উপদেশ। এখানে ইঙ্গিতবাচক শব্দটি স্ত্রীলিঙ্গ, হাযিহী। অথচ ৭৬:২২-এ, এ তোমাদের প্রতিদান, সেখানে এসেছিল পুংলিঙ্গ হাযা। আরবিতে সূরা শব্দটি নিজেও স্ত্রীলিঙ্গ, তাই তাফসীরকারদের ব্যাখ্যার সঙ্গে তা সহজেই মেলে।"
          },
          {
            "en": "On the word tadhkirah the glosses gather around admonition. Al-Qurtubi calls it maw'izah, an admonition; al-Baghawi pairs reminding with admonition; the Muyassar calls the surah an admonition to the worlds. At-Tabari widens it by naming who receives it: a reminder for whoever takes reminder, takes admonition and takes a lesson. As-Sa'di explains it from the reader's side. The believer is reminded by it, he says, and benefits from what it holds of warning, takhwif, and of encouragement, targhib.",
            "bn": "তাযকিরাহ শব্দের ব্যাখ্যাগুলো এসে মেলে নসীহতের কাছে। কুরতুবী একে বলেন মাওইযাহ, অর্থাৎ নসীহত। বাগাভী স্মরণ করানো আর নসীহত দুটোকে একসঙ্গে রাখেন। মুয়াসসার বলে, এ সূরা জগদ্বাসীর জন্য নসীহত। তাবারী কথাটা খুলে দেন কে তা গ্রহণ করে তা বলে: যে উপদেশ নেয়, নসীহত মানে আর শিক্ষা গ্রহণ করে, তার জন্য এ এক উপদেশ। সা'দী ব্যাখ্যা করেন পাঠকের দিক থেকে। তাঁর কথায়, মুমিন এর দ্বারা উপদেশ পায় আর এর ভেতরের ভয় দেখানো, তাখবীফ, ও আগ্রহ জাগানো, তারগীব, দুটো থেকেই উপকৃত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Road, Several Names",
          "bn": "এক পথ, নানা নাম"
        },
        "p": [
          {
            "en": "Fa-man sha'a ittakhadha ila rabbihi sabilan: so whoever wills may take to his Lord a way. Ibn Kathir glosses sabil with two near-synonyms, tariq and maslak, a road and a path, and then gives the sense: whoever wills is guided by the Qur'an. He sets beside it 4:39, and what harm would come to them if they believed in Allah and the Last Day and spent from what Allah provided for them?",
            "bn": "ফামান শা-আত্তাখাযা ইলা রব্বিহী সাবীলা: কাজেই যার ইচ্ছে, সে তার রবের দিকে পথ ধরুক। ইবন কাসীর সাবীল শব্দের অর্থ দেন কাছাকাছি দুটি শব্দে, তারীক ও মাসলাক, অর্থাৎ রাস্তা ও পথ। তারপর মর্ম বলেন: যে চায়, সে কুরআন দিয়ে হিদায়াত পায়। পাশে আনেন ৪:৩৯: তারা যদি আল্লাহ ও শেষ দিবসে ঈমান আনত আর আল্লাহর দেওয়া রিযক থেকে খরচ করত, তাতে তাদের কী ক্ষতি হত?"
          },
          {
            "en": "Al-Qurtubi gives three glosses. First, a road that leads to obeying Him and seeking His pleasure. Then, under it is said, two more: wasilah, a means, and a direction and road to Paradise. He closes with a short remark: the meaning is one. Al-Baghawi has the sense of a means as well, and says what it is made of: a means through obedience. So in both, the way is not a feeling about Allah but something done, a practice that carries a person somewhere.",
            "bn": "কুরতুবী তিনটি ব্যাখ্যা দেন। প্রথমটি: এমন পথ, যা তাঁর আনুগত্য আর তাঁর সন্তুষ্টি খোঁজার দিকে পৌঁছে দেয়। তারপর 'বলা হয়েছে' বলে আরও দুটি আনেন: ওয়াসীলা, অর্থাৎ মাধ্যম, আর জান্নাতের দিকে মুখ ফেরানো ও তার পথ। শেষে ছোট্ট মন্তব্য: অর্থ একটাই। বাগাভীও মাধ্যমের অর্থ নেন, আর বলে দেন মাধ্যমটা কী দিয়ে তৈরি: আনুগত্যের মাধ্যম। দুজনের কাছেই পথ তাই আল্লাহর প্রতি নিছক কোনো অনুভূতি নয়। পথ মানে কিছু করা, এমন আমল যা মানুষকে কোথাও নিয়ে যায়।"
          },
          {
            "en": "At-Tabari names the destination as the pleasure of his Lord, reached by working in obedience to Him and stopping where His command and His prohibition set the limit. The Muyassar says that whoever wants good for himself in this world and the next takes, through faith and taqwa, a road that brings him to Allah's forgiveness and His pleasure. As-Sa'di: a road that reaches Him. The readings name obedience, pleasure, Paradise and forgiveness, and al-Qurtubi's own remark, the meaning is one, is how he holds his together.",
            "bn": "তাবারী গন্তব্যের নাম দেন রবের সন্তুষ্টি। সেখানে পৌঁছানো যায় তাঁর আনুগত্যের আমল করে, আর তাঁর আদেশ-নিষেধ যেখানে সীমা টানে সেখানে থেমে গিয়ে। মুয়াসসার বলে, দুনিয়া ও আখিরাতে যে নিজের ভালো চায়, সে ঈমান ও তাকওয়ার মাধ্যমে এমন পথ ধরে যা তাকে আল্লাহর মাগফিরাত আর সন্তুষ্টির কাছে পৌঁছে দেয়। সা'দী বলেন: এমন পথ, যা তাঁর কাছে পৌঁছায়। ব্যাখ্যাগুলোতে নাম আসে আনুগত্য, সন্তুষ্টি, জান্নাত আর মাগফিরাতের। কুরতুবীর নিজের মন্তব্য, অর্থ একটাই, এভাবেই তিনি নিজের ব্যাখ্যাগুলো এক সুতোয় বাঁধেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown at the Opening, Taken Here",
          "bn": "শুরুতে দেখানো, এখানে ধরা"
        },
        "p": [
          {
            "en": "The word sabil has been in this surah before. 76:2 says that man was created from a mixed drop so that he might be tested, and was made hearing and seeing. 76:3 then says: indeed, We guided him to the way, al-sabil, be he grateful or ungrateful. At the opening the way is definite, the way, and Allah is the one who shows it. Near the close it is indefinite, a way, and the one who takes it is whoever wills, taking it to his Lord.",
            "bn": "সাবীল শব্দটি এ সূরায় আগেও এসেছে। ৭৬:২ বলে, মানুষকে মিশ্রিত শুক্রবিন্দু থেকে সৃষ্টি করা হয়েছে তাকে পরীক্ষা করার জন্য, আর তাকে করা হয়েছে শ্রবণশক্তি ও দৃষ্টিশক্তির অধিকারী। তারপর ৭৬:৩: আমি তাকে পথ দেখিয়েছি, আস-সাবীল, হয় সে শোকরগুজার হবে, নয়তো নাশোকর। সূরার শুরুতে পথ নির্দিষ্ট, সেই পথ, আর তা দেখান আল্লাহ নিজে। শেষের কাছে এসে পথ অনির্দিষ্ট, একটি পথ। আর তা ধরে সে-ই, যে চায়। ধরে তার রবের দিকে।"
          },
          {
            "en": "A second word from that opening also returns. Kafur, ungrateful, names in 76:3 the person who turns from the way, and 76:24 forbids the Prophet ﷺ to obey any athim aw kafur, sinner or ungrateful, among the deniers. As-Sa'di's words on 76:29 run close to 76:3: Allah makes truth and guidance plain, then gives people the choice between being guided by it and turning from it, with the proof established against them. No commentary fetched here draws the link between the two verses.",
            "bn": "শুরুর আরেকটি শব্দও ফিরে আসে। ৭৬:৩-এ কাফূর, অর্থাৎ নাশোকর, সেই মানুষের নাম যে পথ থেকে মুখ ফেরায়। আর ৭৬:২৪ নবী ﷺ-কে নিষেধ করে অস্বীকারকারীদের মধ্যকার কোনো আসিম বা কাফূর, পাপী বা নাশোকরের কথা মানতে। ৭৬:২৯ নিয়ে সা'দীর কথা ৭৬:৩-এর খুব কাছাকাছি। তিনি বলেন, আল্লাহ সত্য আর হিদায়াত স্পষ্ট করে দেন, তারপর মানুষকে বেছে নিতে দেন: হয় তা দিয়ে হিদায়াত পাবে, নয়তো মুখ ফিরিয়ে নেবে। আর তাদের বিরুদ্ধে প্রমাণ দাঁড়িয়েই থাকে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই দুই আয়াতের মধ্যে এ যোগসূত্র টানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer in 76:30",
          "bn": "৭৬:৩০-এ এল জবাব"
        },
        "p": [
          {
            "en": "Then 76:30: wa ma tasha'una illa an yasha'a Allah, and you do not will except that Allah wills. Al-Qurtubi quotes the grammarian al-Farra: this answers whoever wills may take to his Lord a way; then He told them that the matter is not theirs, and that they do not will that way unless Allah wills it for them. At-Tabari reads it the same way: you do not will to take the way to your Lord unless Allah wills that for you, because the matter is His and not yours.",
            "bn": "তারপর ৭৬:৩০: ওয়া মা তাশা-ঊনা ইল্লা আঁই ইয়াশা-আল্লাহ, আল্লাহ না চাইলে তোমরা চাইতে পারো না। কুরতুবী ব্যাকরণবিদ ফাররার কথা উদ্ধৃত করেন: এটি 'যার ইচ্ছে সে তার রবের দিকে পথ ধরুক' কথাটির জবাব। এরপর আল্লাহ তাদের জানিয়ে দিলেন, বিষয়টা তাদের হাতে নয়। আল্লাহ তাদের জন্য সে পথ না চাইলে তারা তা চাইতে পারে না। তাবারীও একইভাবে পড়েন: তোমাদের রবের দিকে পথ ধরতে তোমরা চাইতে পারো না, যতক্ষণ না আল্লাহ তোমাদের জন্য তা চান। কারণ বিষয়টা তাঁর হাতে, তোমাদের হাতে নয়।"
          },
          {
            "en": "Al-Baghawi: you do not will except by the will of Allah, because the matter is His. Al-Qurtubi names what the willing is of, in his own gloss: obedience, steadfastness and taking the way to Allah; no one's will takes effect or comes first unless His will comes first. The Muyassar makes it general: you do not want any matter at all except by Allah's decree and His will. As-Sa'di: the will of Allah is effective, nafidhah.",
            "bn": "বাগাভী বলেন: আল্লাহর ইচ্ছা ছাড়া তোমরা চাইতে পারো না, কারণ বিষয়টা তাঁর। কুরতুবী নিজের ব্যাখ্যায় বলে দেন কী চাওয়ার কথা হচ্ছে: আনুগত্য, অবিচল থাকা আর আল্লাহর দিকে পথ ধরা। তাঁর কথায়, কারও ইচ্ছা কার্যকর হয় না, আগেও যায় না, যদি না আল্লাহর ইচ্ছা আগে যায়। মুয়াসসার কথাটা সব বিষয়ে ছড়িয়ে দেয়: আল্লাহর তাকদীর আর ইচ্ছা ছাড়া তোমরা কোনো কিছুই চাও না। সা'দী বলেন: আল্লাহর ইচ্ছা কার্যকর, নাফিযাহ।"
          },
          {
            "en": "At-Tabari adds a variant wording: in the reading of Abdullah, as it has been mentioned, the clause runs wa ma tasha'una illa ma sha'a Allah, and you do not will except what Allah wills. Al-Qurtubi and al-Baghawi record a difference in the verb's first letter. Some read yasha'una, they will, as a report about them; the rest read tasha'una, you will, as direct address. For the first, al-Qurtubi names the reciters Ibn Kathir and Abu Amr; al-Baghawi names Ibn Kathir, Ibn Amir and Abu Amr.",
            "bn": "তাবারী একটি ভিন্ন শব্দরূপও উল্লেখ করেন। যেমনটা বর্ণিত আছে, আবদুল্লাহর কিরাআতে বাক্যটি এমন: ওয়া মা তাশা-ঊনা ইল্লা মা শা-আল্লাহ, আল্লাহ যা চান তা ছাড়া তোমরা কিছু চাও না। কুরতুবী ও বাগাভী ক্রিয়ার প্রথম অক্ষরে একটি পার্থক্য উল্লেখ করেন। কেউ কেউ পড়েন ইয়াশা-ঊন, তারা চায়, তাদের সম্পর্কে খবর হিসেবে। বাকিরা পড়েন তাশা-ঊন, তোমরা চাও, সরাসরি সম্বোধন হিসেবে। প্রথম পাঠের জন্য কুরতুবী নাম নেন কারী ইবন কাসীর ও আবু আমরের। বাগাভী নাম নেন ইবন কাসীর, ইবন আমির ও আবু আমরের।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted, or Explained?",
          "bn": "মানসূখ, নাকি ব্যাখ্যা?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more view and answers it. It is said, he writes, that the first verse is abrogated by the second: that whoever wills may take a way was lifted by you do not will except that Allah wills. He does not accept it. The more likely, in his words, is that there is no abrogation here; the second verse explains that the first comes about only by Allah's will. In his reading 76:29 stays in force, and 76:30 says what it rests on.",
            "bn": "কুরতুবী আরও একটি মত উল্লেখ করে তার জবাব দেন। তিনি লেখেন, বলা হয়েছে প্রথম আয়াতটি দ্বিতীয়টির দ্বারা মানসূখ, অর্থাৎ 'যার ইচ্ছে সে পথ ধরুক' কথাটি রহিত হয়ে গেছে 'আল্লাহ না চাইলে তোমরা চাইতে পারো না' দিয়ে। তিনি এ মত মানেন না। তাঁর ভাষায়, বেশি সঙ্গত হলো এখানে কোনো নাসখ নেই। দ্বিতীয় আয়াত শুধু ব্যাখ্যা করে যে প্রথমটা ঘটে কেবল আল্লাহর ইচ্ছায়। তাঁর পাঠে ৭৬:২৯ বহাল থাকে, আর ৭৬:৩০ বলে দেয় তা কিসের উপর দাঁড়িয়ে আছে।"
          },
          {
            "en": "This is the one open disagreement on the pair in the commentaries fetched here, and it concerns how the two verses relate. It comes with it is said and no name, and the scholar who reports it sets it aside; the others do not raise abrogation at all. The article adds no doctrine of its own to theirs. What the text says is short: a sentence spoken to whoever wills, then a sentence placing that willing within Allah's will and closing with two of His names. The two verses state both, side by side.",
            "bn": "এখানে দেখা তাফসীরগুলোতে এ জোড়া আয়াত নিয়ে খোলাখুলি মতভেদ এই একটাই, আর তা দুই আয়াতের পারস্পরিক সম্পর্ক নিয়ে। মতটি এসেছে 'বলা হয়েছে' দিয়ে, কারও নাম ছাড়া। যিনি তা উল্লেখ করেছেন তিনি নিজেই তা সরিয়ে রেখেছেন, আর বাকিরা নাসখের কথা তোলেনইনি। এ লেখা তাঁদের কথার সঙ্গে নিজের পক্ষ থেকে কোনো আকীদাগত মত যোগ করে না। মূল পাঠ যা বলে তা সংক্ষিপ্ত: একটি বাক্য সম্বোধন করে তাকে, যে চায়। পরের বাক্য সেই চাওয়াকে রাখে আল্লাহর ইচ্ছার ভেতরে, আর শেষ হয় তাঁর দুটি নাম দিয়ে। দুই আয়াত দুটো কথাই পাশাপাশি বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Willing in Four Verses",
          "bn": "চার আয়াতে চাওয়ার কথা"
        },
        "p": [
          {
            "en": "Read the surah's last four verses together and one verb runs through them, from the root sh-y-'. At 76:28 it is Allah's: when We will, idha shi'na. At 76:29 it is man's: whoever wills, man sha'a. At 76:30 it is both, you do not will, tasha'una, except that Allah wills, yasha'a. At 76:31 it is Allah's again: He admits whom He wills, man yasha'u, into His mercy. Five uses in four verses, and 76:29 is the one place where the willing belongs to the person addressed.",
            "bn": "সূরার শেষ চারটি আয়াত একসঙ্গে পড়লে দেখা যায়, শ-য়-আ ধাতুর একটি ক্রিয়া সবগুলোর ভেতর দিয়ে চলে গেছে। ৭৬:২৮-এ তা আল্লাহর: আমি যখন চাইব, ইযা শি'না। ৭৬:২৯-এ মানুষের: যে চায়, মান শা-আ। ৭৬:৩০-এ দুজনেরই: তোমরা চাইতে পারো না, তাশা-ঊন, যদি না আল্লাহ চান, ইয়াশা-আ। ৭৬:৩১-এ আবার আল্লাহর: তিনি যাকে চান, মান ইয়াশা-উ, তাকে নিজের রহমতে প্রবেশ করান। চার আয়াতে পাঁচবার। এর মধ্যে ৭৬:২৯-ই একমাত্র জায়গা, যেখানে চাওয়াটা সম্বোধিত মানুষের নিজের।"
          },
          {
            "en": "76:30 closes: indeed, Allah is ever Knowing, Wise. Ibn Kathir explains the pairing through guidance. He knows who deserves guidance, so He makes it easy for him and prepares its causes; whoever deserves to go astray, He turns away from guidance; His is the conclusive wisdom and the decisive argument. As-Sa'di likewise places the wisdom in His guiding whoever is guided and leaving astray whoever strays. At-Tabari: none of you will pass beyond what was set for him beforehand in His knowledge of how He arranges your affairs.",
            "bn": "৭৬:৩০ শেষ হয় এভাবে: নিশ্চয়ই আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়। ইবন কাসীর এ জোড়া নাম ব্যাখ্যা করেন হিদায়াতের দিক থেকে। কে হিদায়াতের যোগ্য তিনি জানেন, তাই তার জন্য তা সহজ করে দেন আর তার উপকরণ জুগিয়ে দেন। আর যে পথভ্রষ্টতার যোগ্য, তাকে তিনি হিদায়াত থেকে ফিরিয়ে দেন। চূড়ান্ত প্রজ্ঞা আর অকাট্য যুক্তি তাঁরই। সা'দীও প্রজ্ঞাকে রাখেন হিদায়াতপ্রাপ্তকে হিদায়াত দেওয়া আর পথভ্রষ্টকে পথভ্রষ্ট রাখার মধ্যে। তাবারী বলেন: তোমাদের কাজকর্ম তিনি কীভাবে সাজান, সে বিষয়ে তাঁর জ্ঞানে যা আগেই স্থির হয়ে আছে, তোমাদের কেউ তা ছাড়িয়ে যাবে না।"
          },
          {
            "en": "Al-Qurtubi keeps the two names close to the listeners' conduct: knowing your deeds, wise in what He commands and forbids you. The Muyassar: knowing the states of His creation, wise in His arranging and His making. Then the surah's last verse, 76:31, and the Muyassar names those He admits into His mercy as the believers, and the wrongdoers as those who overstep Allah's limits. Like 76:27, this verse describes what it describes and licenses no verdict on any living person or community.",
            "bn": "কুরতুবী নাম দুটিকে রাখেন শ্রোতাদের আমলের কাছাকাছি: তোমাদের আমল সম্পর্কে তিনি জানেন, তোমাদের যা আদেশ ও নিষেধ করেন তাতে তিনি প্রজ্ঞাময়। মুয়াসসার বলে: সৃষ্টির অবস্থা তিনি জানেন, তাঁর পরিচালনা আর সৃষ্টিকর্মে তিনি প্রজ্ঞাময়। তারপর সূরার শেষ আয়াত ৭৬:৩১। মুয়াসসার বলে, যাদের তিনি রহমতে প্রবেশ করান তারা মুমিন, আর যালিম তারা, যারা আল্লাহর সীমা লঙ্ঘন করে। ৭৬:২৭-এর মতো এ আয়াতও কেবল নিজের বর্ণনাটুকুই দেয়। আজকের কোনো মানুষ বা সম্প্রদায় সম্পর্কে রায় দেওয়ার কোনো অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Taking the Way Looks Like",
          "bn": "পথ ধরা দেখতে কেমন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it. For what taking the way looks like, though, the reader need not leave the surah. At-Tabari describes it as working in obedience and stopping at His command and prohibition; al-Baghawi calls it a means through obedience; the Muyassar names faith and taqwa. Just before this verse the surah set out the practice it gave the Prophet ﷺ: patience for his Lord's decision, his Lord's name morning and evening, prostration and long glorification by night (76:24 to 76:26).",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট যুক্ত করেনি। তবে পথ ধরা দেখতে কেমন, তা জানতে পাঠককে সূরার বাইরে যেতে হয় না। তাবারী একে বলেন আনুগত্যের আমল করা আর তাঁর আদেশ-নিষেধের সীমায় থেমে যাওয়া। বাগাভী বলেন আনুগত্যের মাধ্যম। মুয়াসসার নাম নেয় ঈমান ও তাকওয়ার। এ আয়াতের ঠিক আগে সূরা সেই আমলগুলো সাজিয়ে দিয়েছে যা নবী ﷺ-কে দেওয়া হয়েছিল: রবের ফয়সালায় সবর, সকাল-সন্ধ্যায় রবের নাম স্মরণ, রাতে সিজদা আর দীর্ঘ তাসবীহ (৭৬:২৪ থেকে ৭৬:২৬)।"
          },
          {
            "en": "Those were commands to him, and the commentaries on 76:25 differ over how far they reach his community, as the article on that verse sets out. Here the address widens on its own terms: whoever wills. A person who reads al-Insan to its end has heard the way shown in 76:3, the reward described at length, and now the plain offer, made to anyone who hears it, to take a way to his Lord.",
            "bn": "ওগুলো ছিল তাঁর প্রতি হুকুম। সে হুকুম তাঁর উম্মত পর্যন্ত কতটা পৌঁছায়, তা নিয়ে ৭৬:২৫-এর তাফসীরগুলোতে মতভেদ আছে, সে আয়াতের লেখায় তা আলোচিত হয়েছে। এখানে সম্বোধন নিজের ভাষাতেই বড় হয়ে যায়: যে চায়। আল-ইনসান শেষ পর্যন্ত যে পড়েছে, সে ৭৬:৩-এ পথ দেখানোর কথা শুনেছে, পুরস্কারের দীর্ঘ বর্ণনা শুনেছে। আর এখন শুনছে সোজা প্রস্তাব, যে-ই শোনে তার জন্য: সে চাইলে তার রবের দিকে একটি পথ ধরতে পারে।"
          },
          {
            "en": "Read with 76:30 beside it, the verse leaves two things to carry, both in its own words and the next verse's. The choice is spoken to you, and the way is yours to take. And if you find yourself taking it, the next sentence tells you whose will was there before yours, which is a reason for thanks rather than for pride. The commentators name the way's end as His pleasure, His forgiveness or Paradise. The verse itself names it in two words, ila rabbihi: to his Lord.",
            "bn": "৭৬:৩০ পাশে রেখে পড়লে আয়াতটি দুটো কথা হাতে তুলে দেয়, দুটোই এ আয়াত আর পরের আয়াতের নিজের ভাষায়। বাছাইয়ের কথা বলা হচ্ছে আপনাকেই, পথ ধরার ভার আপনার। আর যদি নিজেকে সে পথে পান, পরের বাক্য জানিয়ে দেয় আপনার ইচ্ছার আগে কার ইচ্ছা ছিল। সেটা অহংকারের নয়, শোকরের কারণ। তাফসীরকারেরা পথের শেষ প্রান্তের নাম দেন তাঁর সন্তুষ্টি, তাঁর মাগফিরাত কিংবা জান্নাত। আয়াত নিজে তা বলে দুই শব্দে, ইলা রব্বিহী: তার রবের দিকে।"
          }
        ]
      }
    ]
  },
  "76:31": {
    "sections": [
      {
        "h": {
          "en": "Ten Words to Close al-Insan",
          "bn": "দশ শব্দে আল-ইনসানের সমাপ্তি"
        },
        "p": [
          {
            "en": "Yudkhilu man yasha'u fi rahmatihi, wa z-zalimina a'adda lahum 'adhaban aliman: He admits whom He wills into His mercy; and the wrongdoers, He has prepared for them a painful punishment. This is 76:31, ten Arabic words and the last verse of Surat al-Insan. It follows straight on from 76:30, which closed with two of Allah's names, Knowing and Wise. Its first verb carries on the willing of the verses before it, a thread the article on 76:29 follows.",
            "bn": "ইউদখিলু মান ইয়াশা-উ ফী রাহমাতিহী, ওয়ায যালিমীনা আ'আদ্দা লাহুম 'আযাবান আলীমা: তিনি যাকে চান তাঁর রহমতে দাখিল করেন; আর যালিমরা, তাদের জন্য তিনি প্রস্তুত রেখেছেন যন্ত্রণাদায়ক শাস্তি। এটি ৭৬:৩১, আরবিতে দশটি শব্দ, সূরা আল-ইনসানের শেষ আয়াত। ঠিক আগের আয়াত ৭৬:৩০ শেষ হয়েছিল আল্লাহর দুটি নামে, আলীম ও হাকীম। এ আয়াতের প্রথম ক্রিয়াটি আগের আয়াতগুলোর সেই 'চাওয়া'র ধারাই এগিয়ে নেয়। সে ধারার বিবরণ আছে ৭৬:২৯-এর প্রবন্ধে।"
          },
          {
            "en": "The two halves are not built alike. The first is a verb with Allah as its subject: He admits, and the one admitted is whoever He wills. The second puts the wrongdoers at the front, before any verb, and only then says what has been made ready for them. Mercy is named first and punishment last, so the surah's final word is aliman, painful. The commentators mark the close in their own ways: at-Tabari, the end of the commentary on Surat al-Insan; al-Qurtubi, the surah is concluded; as-Sa'di, with praise to Allah, to whom all favour belongs.",
            "bn": "আয়াতের দুই ভাগ একই ছাঁচে গড়া নয়। প্রথম ভাগ একটি ক্রিয়া, যার কর্তা আল্লাহ: তিনি দাখিল করেন, আর দাখিল হয় সে-ই, যাকে তিনি চান। দ্বিতীয় ভাগ কোনো ক্রিয়ার আগেই যালিমদের সামনে এনে দাঁড় করায়, তারপর জানায় তাদের জন্য কী তৈরি রাখা হয়েছে। রহমতের নাম আসে আগে, শাস্তির নাম শেষে। ফলে সূরার শেষ শব্দটি দাঁড়ায় আলীম, যন্ত্রণাদায়ক। তাফসীরকারেরা যার যার ভঙ্গিতে সমাপ্তি চিহ্নিত করেন। তাবারী লেখেন, সূরা আল-ইনসানের তাফসীর এখানে শেষ। কুরতুবী লেখেন, সূরা সমাপ্ত। আর সা'দী শেষ করেন আল্লাহর প্রশংসা দিয়ে, সব অনুগ্রহ যাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy as a Place Entered",
          "bn": "রহমত, যার ভেতরে নেওয়া হয়"
        },
        "p": [
          {
            "en": "Fi rahmatihi, into His mercy. The preposition fi pictures mercy as somewhere a person is brought inside, and the commentators fetched for this verse say where that is. Al-Qurtubi: He admits him into Paradise, rahiman lahu, having mercy on him. In his gloss the mercy is two things at once, the place a person enters and the mercy with which Allah brings him there. He gives no second reading of the word.",
            "bn": "ফী রাহমাতিহী, তাঁর রহমতে। 'ফী' অব্যয়টি রহমতকে এমন জায়গা হিসেবে দেখায়, যার ভেতরে মানুষকে নিয়ে যাওয়া হয়। সে জায়গা কোনটি, এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো তা বলে দেয়। কুরতুবীর ব্যাখ্যা: তিনি তাকে জান্নাতে দাখিল করেন, রাহিমান লাহু, তার প্রতি দয়া করে। তাঁর ব্যাখ্যায় রহমত একসঙ্গে দুটি জিনিস। একদিকে সেই জায়গা, যেখানে মানুষ প্রবেশ করে। অন্যদিকে সেই দয়া, যা নিয়ে আল্লাহ তাকে সেখানে পৌঁছান। শব্দটির আর কোনো ব্যাখ্যা তিনি দেন না।"
          },
          {
            "en": "At-Tabari also ends at the Garden, but he describes the road to it. Your Lord admits whom He wills of you into His mercy, he says, and then spells out what that admission is made of. He turns to him in repentance, so that he dies repentant of his straying; He forgives him his sins; and He admits him into His Garden. Three acts of Allah come before the entry, and the first reaches the person while he is still alive.",
            "bn": "তাবারীর ব্যাখ্যাও জান্নাতে গিয়ে থামে, তবে তিনি সেখানে পৌঁছানোর পথটাও দেখান। তিনি বলেন, তোমাদের রব তোমাদের মধ্যে যাকে চান তাঁর রহমতে দাখিল করেন। তারপর খুলে বলেন, এ দাখিল আসলে কী কী নিয়ে গঠিত। আল্লাহ তার তওবা কবুল করে তাকে ফিরিয়ে আনেন, ফলে সে নিজের পথভ্রষ্টতা থেকে তওবা করা অবস্থায় মারা যায়। তারপর তিনি তার গুনাহ মাফ করেন, আর তাকে নিজের জান্নাতে দাখিল করেন। প্রবেশের আগে আল্লাহর তিনটি কাজ, আর প্রথমটি মানুষের কাছে পৌঁছায় সে বেঁচে থাকতেই।"
          },
          {
            "en": "As-Sa'di places the mercy earlier still. He singles him out with His care, 'inayah, he writes; He grants him success in the means of felicity, asbab al-sa'adah; and He guides him to its paths. Where al-Qurtubi names the arrival, as-Sa'di names what Allah does for a person on the way. The three glosses stand at different points on one road: the care and enabling first, then the turning and forgiving, then the Garden.",
            "bn": "সা'দী রহমতকে রাখেন আরও আগে। তিনি লেখেন, আল্লাহ তাকে নিজের বিশেষ যত্ন, 'ইনায়াহ, দিয়ে আলাদা করে নেন। সৌভাগ্যের উপায়, আসবাবুস সা'আদাহ, অবলম্বনের তাওফীক দেন, আর সেদিকে যাওয়ার পথ দেখান। কুরতুবী নাম নেন গন্তব্যের, আর সা'দী বলেন পথে আল্লাহ মানুষের জন্য কী করেন। তিনটি ব্যাখ্যা যেন একই রাস্তার তিন জায়গায় দাঁড়িয়ে। আগে যত্ন আর তাওফীক, তারপর তওবা কবুল ও মাফ, শেষে জান্নাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Dying Turned Back to Him",
          "bn": "তওবার উপর শেষ নিঃশ্বাস"
        },
        "p": [
          {
            "en": "At-Tabari's gloss has two small features worth slowing down for. The first is a word he adds, minkum, of you. He reads the verse as speaking to its listeners, as 76:30 did: your Lord admits whom He wills of you. The mercy at the surah's close is not described from a distance. It is set in front of the very people who have just been told that a reminder has come to them and that their willing rests on His.",
            "bn": "তাবারীর ব্যাখ্যায় ছোট দুটি দিক আছে, যেখানে একটু থেমে ভাবা দরকার। প্রথমটি তাঁর যোগ করা একটি শব্দ, মিনকুম, তোমাদের মধ্যে। ৭৬:৩০ যেমন শ্রোতাদের সরাসরি সম্বোধন করেছিল, তিনিও এ আয়াতকে সেভাবেই পড়েন: তোমাদের রব তোমাদের মধ্যে যাকে চান তাঁর রহমতে দাখিল করেন। সূরার শেষে রহমতের কথা তাই দূর থেকে দেওয়া বিবরণ নয়। তা রাখা হয়েছে ঠিক তাদের সামনে, যাদের এইমাত্র বলা হলো, তোমাদের কাছে উপদেশ এসেছে, আর তোমাদের চাওয়া নির্ভর করে তাঁর চাওয়ার উপর।"
          },
          {
            "en": "The second is that both halves of his gloss turn on how a life ends. Whoever is shown mercy dies ta'iban, repentant, of his straying. The wrongdoers, in his next sentence, are those who wronged themselves and died upon their shirk, fa-matu 'ala shirkihim. His gloss names dalalah, straying, in the life of the person shown mercy, and what decides that life, in his wording, is that Allah turned to him and he died repentant. In at-Tabari's reading the verse sorts people by the state in which they die.",
            "bn": "দ্বিতীয় দিকটি হলো, তাঁর ব্যাখ্যার দুই ভাগই ঘোরে জীবনের শেষটা নিয়ে। রহমত যে পায়, সে মারা যায় তা-ইবান, তওবাকারী হয়ে, নিজের পথভ্রষ্টতা থেকে ফিরে। আর পরের বাক্যে যালিমরা হলো তারা, যারা নিজেদের উপর যুলম করেছে এবং নিজেদের শিরকের উপরই মারা গেছে, ফামাতূ 'আলা শিরকিহিম। লক্ষ করুন, রহমতপ্রাপ্ত মানুষের জীবনেও তিনি দালালাহ, পথভ্রষ্টতার কথা বলেন। তাঁর ভাষায় সে জীবনের ফয়সালা হয় এ দিয়ে যে আল্লাহ তার তওবা কবুল করলেন আর সে তওবাকারী অবস্থায় মারা গেল। তাবারীর পাঠে আয়াতটি মানুষকে ভাগ করে মৃত্যুর সময়ের অবস্থা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrongdoers, and Their Wrong",
          "bn": "যালিম কারা, যুলম কী"
        },
        "p": [
          {
            "en": "Wa z-zalimina, and the wrongdoers. Al-Baghawi's whole comment on the word is two Arabic words: that is, al-mushrikin, those who associate partners with Allah. Al-Qurtubi's text gives the same gloss inside the paraphrase it relays from the grammarian az-Zajjaj: and He punishes the wrongdoers, that is, the mushrikin. At-Tabari, as above, says those who wronged themselves and died upon their shirk. Three commentators, then, read the word through shirk, and at-Tabari adds whom the wrong was done to: themselves.",
            "bn": "ওয়ায যালিমীনা, আর যালিমরা। শব্দটির উপর বাগাভীর পুরো মন্তব্য আরবিতে মাত্র দুই শব্দ: অর্থাৎ আল-মুশরিকীন, যারা আল্লাহর সঙ্গে শরীক করে। কুরতুবীর পাঠেও একই ব্যাখ্যা আছে, ব্যাকরণবিদ যাজ্জাজের কাছ থেকে তিনি যে ব্যাখ্যা উদ্ধৃত করেন তার ভেতরে: আর তিনি যালিমদের শাস্তি দেন, অর্থাৎ মুশরিকদের। তাবারী, আগেই দেখা গেছে, বলেন: যারা নিজেদের উপর যুলম করেছে আর শিরকের উপর মারা গেছে। তিনজন তাফসীরকারই শব্দটিকে পড়েন শিরকের আলোয়। তাবারী সঙ্গে যোগ করেন, যুলমটা হয়েছে কার উপর: তাদের নিজেদের উপর।"
          },
          {
            "en": "As-Sa'di describes them by a choice rather than a creed: those who chose wretchedness, al-shaqa', over guidance. He gives the reason for their punishment in two words, bi-zulmihim wa 'udwanihim, for their wrong and their aggression. On the punishment itself, at-Tabari and al-Qurtubi gloss alim alike, mu'lim, muji', painful and hurting, and at-Tabari names it: the punishment of Jahannam, prepared for them in the Hereafter. Al-Qurtubi adds only that the word has been explained before, in Surat al-Baqara and elsewhere.",
            "bn": "সা'দী তাদের পরিচয় দেন বিশ্বাস দিয়ে নয়, বাছাই দিয়ে: যারা হেদায়াতের বদলে দুর্ভাগ্য, আশ-শাকা, বেছে নিয়েছে। তাদের শাস্তির কারণও তিনি বলেন দুই শব্দে, বিযুলমিহিম ওয়া 'উদওয়ানিহিম, তাদের যুলম আর সীমালঙ্ঘনের দরুন। শাস্তিটা নিয়ে তাবারী ও কুরতুবী আলীম শব্দের একই ব্যাখ্যা দেন: মু'লিম, মূজি', কষ্টদায়ক ও যন্ত্রণাদায়ক। তাবারী শাস্তিটির নামও বলেন: জাহান্নামের শাস্তি, যা আখিরাতে তাদের জন্য প্রস্তুত। কুরতুবী শুধু যোগ করেন, শব্দটির ব্যাখ্যা আগেই সূরা আল-বাকারা ও অন্যান্য জায়গায় দেওয়া হয়েছে।"
          },
          {
            "en": "This verse names a category, the wrongdoers, and states what Allah has prepared for them. It describes what it describes. It licenses nothing against any living person or community, and gives no reader the right to place a particular person in either half of it. Admission to mercy is left with the One who wills it, and at-Tabari's gloss ties the label to how a life ends, which is not yet settled for anyone still alive.",
            "bn": "এ আয়াত একটি শ্রেণির নাম নেয়, যালিম, আর জানায় আল্লাহ তাদের জন্য কী প্রস্তুত রেখেছেন। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। নির্দিষ্ট কোনো মানুষকে এর কোনো এক ভাগে বসিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। রহমতে দাখিল করার ভার তাঁরই হাতে, যিনি তা চান। আর তাবারীর ব্যাখ্যা এ নামটিকে বেঁধেছে জীবনের শেষ অবস্থার সঙ্গে, যা কোনো জীবিত মানুষের বেলায় এখনো চূড়ান্ত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided, or Left Astray",
          "bn": "পথ দেখানো, পথ হারানো"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment on the verse is a single sentence of creed. That is, he writes, He guides whom He wills and leads astray whom He wills; whoever He guides, none can lead astray, and whoever He leads astray, none can guide. The English abridgment of his commentary gives the same sentence. He does not gloss mercy, wrongdoers or punishment one by one. For him the two halves of the verse are an outcome, and guidance and its absence are Allah's to give.",
            "bn": "এ আয়াতে ইবন কাসীরের মন্তব্য আকীদার একটিমাত্র বাক্য। তিনি লেখেন, অর্থাৎ তিনি যাকে চান হেদায়াত দেন, যাকে চান পথভ্রষ্ট করেন। যাকে তিনি হেদায়াত দেন, কেউ তাকে পথভ্রষ্ট করতে পারে না; আর যাকে তিনি পথভ্রষ্ট করেন, কেউ তাকে হেদায়াত দিতে পারে না। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত রূপেও একই বাক্য। রহমত, যালিম বা শাস্তি, কোনোটির আলাদা ব্যাখ্যা তিনি দেন না। তাঁর কাছে আয়াতের দুই ভাগ একটি পরিণতি, আর হেদায়াত দেওয়া বা না দেওয়া আল্লাহরই এখতিয়ার।"
          },
          {
            "en": "As-Sa'di, as seen above, speaks of the wrongdoers as those who chose wretchedness over guidance, and of their punishment as being for their own wrong. The two commentaries sit side by side, one stressing Allah's will and the other the person's choice and deed, and the verse itself holds both: whom He wills in its first half, a name taken from conduct, the wrongdoers, in its second. This article adds no position of its own to theirs and settles nothing between them.",
            "bn": "সা'দী, আগেই দেখা গেছে, যালিমদের বলেন তারা, যারা হেদায়াতের বদলে দুর্ভাগ্য বেছে নিয়েছে, আর তাদের শাস্তিকে বলেন তাদের নিজেদের যুলমের ফল। দুই তাফসীর পাশাপাশি দাঁড়িয়ে। একটি জোর দেয় আল্লাহর ইচ্ছার উপর, অন্যটি মানুষের বাছাই আর আমলের উপর। আয়াত নিজেও দুটিকেই ধরে রাখে। প্রথম ভাগে আছে 'যাকে তিনি চান', দ্বিতীয় ভাগে আমল থেকে নেওয়া একটি নাম, যালিম। এ প্রবন্ধ তাঁদের কথার সঙ্গে নিজের কোনো মত যোগ করে না, দুজনের মধ্যে কোনো ফয়সালাও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Left Unspoken",
          "bn": "না-বলা এক ক্রিয়া"
        },
        "p": [
          {
            "en": "Grammar gives this verse a question of its own. Wa z-zalimina is accusative, ending in -ina, yet no verb before it takes it as an object, and the verb after it, a'adda, already has its own: for them, a punishment. Why not the nominative, wa z-zalimuna? Al-Qurtubi answers with an implied verb. The sense is wa yu'adhdhibu z-zalimin, and He punishes the wrongdoers, and the word is accusative because that unspoken verb governs it.",
            "bn": "ব্যাকরণ এ আয়াতে নিজস্ব একটি প্রশ্ন তোলে। ওয়ায যালিমীনা শব্দটি নসব অবস্থায়, শেষে '-ঈনা'। অথচ এর আগের কোনো ক্রিয়া একে কর্ম হিসেবে নেয় না। পরের ক্রিয়া আ'আদ্দার কর্মও আলাদা: তাদের জন্য একটি শাস্তি। তাহলে রফা অবস্থার 'ওয়ায যালিমূনা' নয় কেন? কুরতুবীর উত্তর একটি উহ্য ক্রিয়া। অর্থটা হলো ওয়া ইউ'আযযিবুয যালিমীন, আর তিনি যালিমদের শাস্তি দেন। মুখে না-আসা সেই ক্রিয়াই শব্দটিকে নসবে এনেছে।"
          },
          {
            "en": "He then relays the grammarian az-Zajjaj. The wrongdoers are accusative because what comes before them is accusative: He admits whom He wills, and He punishes the wrongdoers. A'adda lahum, He has prepared for them, then explains the implied verb. The passage supports this with two lines of verse, the second opening, and the wolf, I fear it if I pass by it alone, read as I fear the wolf, I fear it. Az-Zajjaj's verdict: the accusative is the preferred choice, though the nominative would be permissible.",
            "bn": "তারপর তিনি ব্যাকরণবিদ যাজ্জাজের কথা আনেন। যাজ্জাজের মতে যালিমীনা নসবে, কারণ এর আগের অংশটি নসবে: তিনি যাকে চান দাখিল করেন, আর যালিমদের শাস্তি দেন। আ'আদ্দা লাহুম, তিনি তাদের জন্য প্রস্তুত রেখেছেন, এ কথাটি সেই উহ্য ক্রিয়ার ব্যাখ্যা। এর পক্ষে আলোচনায় দুই চরণ কবিতা আসে। দ্বিতীয় চরণের শুরু: আর নেকড়ে, একা তার পাশ দিয়ে গেলে আমি তাকে ভয় করি। এর অর্থ ধরা হয়, আমি নেকড়েকে ভয় করি, তাকে ভয় করি। যাজ্জাজের রায়: নসবই পছন্দনীয়, যদিও রফাও জায়েয।"
          },
          {
            "en": "Az-Zajjaj adds an everyday sentence to show the same choice: a'taytu Zaydan wa 'Amran a'dadtu lahu birran, I gave Zayd, and 'Amr, I prepared a kindness for him. The accusative 'Amran is preferred, he says, meaning and I was kind to 'Amr. At-Tabari reaches the accusative by a shorter route. He ties wa z-zalimina to a'adda itself and gives the sense plainly: and He prepared for the wrongdoers a painful punishment. The meaning comes out the same in both; the account of the case differs.",
            "bn": "একই বাছাই বোঝাতে যাজ্জাজ রোজকার ভাষার একটি বাক্যও দেন: আ'তাইতু যাইদান ওয়া 'আমরান আ'দাদতু লাহু বিররান, আমি যায়দকে দিলাম, আর আমর, তার জন্য সদাচার প্রস্তুত রাখলাম। তিনি বলেন, এখানে 'আমরান' নসবে বলাই পছন্দনীয়, অর্থাৎ আর আমি আমরের সঙ্গে সদাচার করলাম। তাবারী নসবে পৌঁছান সংক্ষিপ্ত পথে। তিনি ওয়ায যালিমীনাকে সরাসরি আ'আদ্দার সঙ্গে জোড়েন এবং অর্থটা সোজা করে বলেন: আর তিনি যালিমদের জন্য যন্ত্রণাদায়ক শাস্তি প্রস্তুত রেখেছেন। দুজনের কাছে অর্থ একই দাঁড়ায়, পার্থক্য কেবল শব্দের অবস্থার ব্যাখ্যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why 42:8 Says Zalimun",
          "bn": "৪২:৮-এ যালিমূন কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets beside this a verse that opens the same way. In the surah he calls Ha Mim 'Ayn Sin Qaf, 42:8 reads yudkhilu man yasha'u fi rahmatihi, wa z-zalimuna ma lahum min waliyyin wa la nasir: He admits whom He wills into His mercy, and the wrongdoers have no protector and no helper. There the word is nominative. No verb follows it there that falls on it in meaning, he explains, so it could not be joined to the accusative before it, and it stands as the subject of a new sentence.",
            "bn": "কুরতুবী এর পাশে রাখেন আরেকটি আয়াত, যার শুরুটা একই। যে সূরাকে তিনি হা-মীম 'আইন-সীন-কাফ বলে উল্লেখ করেন, তার ৪২:৮ আয়াতে আছে: ইউদখিলু মান ইয়াশা-উ ফী রাহমাতিহী, ওয়ায যালিমূনা মা লাহুম মিন ওয়ালিয়্যিন ওয়ালা নাসীর। তিনি যাকে চান তাঁর রহমতে দাখিল করেন, আর যালিমদের কোনো অভিভাবক নেই, কোনো সাহায্যকারীও নেই। সেখানে শব্দটি রফা অবস্থায়। কুরতুবী কারণ বলেন: সেখানে পরে এমন কোনো ক্রিয়া নেই, অর্থের দিক থেকে যার কাজ এ শব্দের উপর পড়ে। ফলে আগের নসব-শব্দের সঙ্গে একে জোড়া যায়নি, তাই এটি নতুন বাক্যের শুরু হয়ে রফায় এসেছে।"
          },
          {
            "en": "Here, by contrast, a'adda lahum 'adhaban, He has prepared for them a punishment, points to and He punishes, so the accusative is allowed. The two verses share their opening words and part at the same word, and in al-Qurtubi's account what decides each case is what comes after it. Two reported readings then keep the question open. Al-Qurtubi records that Aban ibn 'Uthman read wa z-zalimuna, nominative, as a subject, with a'adda lahum as its predicate: and the wrongdoers, He has prepared for them.",
            "bn": "এখানে কিন্তু আ'আদ্দা লাহুম 'আযাবান, তিনি তাদের জন্য শাস্তি প্রস্তুত রেখেছেন, কথাটি ইঙ্গিত দেয় 'আর তিনি শাস্তি দেন' অর্থের দিকে। তাই নসব বৈধ হয়েছে। দুই আয়াতের শুরুর শব্দগুলো এক, আলাদা হয়েছে ঠিক একই শব্দে। কুরতুবীর বিবরণে দুই জায়গাতেই ফয়সালা করে শব্দটির পরে যা আসে তা। এরপর দুটি বর্ণিত কিরাআত প্রশ্নটিকে খোলা রাখে। কুরতুবী উল্লেখ করেন, আবান ইবন উসমান পড়েছেন 'ওয়ায যালিমূনা', রফা অবস্থায়, বাক্যের উদ্দেশ্য হিসেবে, আর আ'আদ্দা লাহুম তার বিধেয়: আর যালিমরা, তিনি তাদের জন্য প্রস্তুত রেখেছেন।"
          },
          {
            "en": "At-Tabari records, with the words it is mentioned, that in the reading of 'Abd Allah the clause runs wa li-z-zalimina a'adda lahum, with the preposition li, for, repeated: and for the wrongdoers, He has prepared for them. The Arabs do that, he says, and cites two lines of verse; in one, bi is doubled in 'an bima bihi, where plain speech would say 'amma bihi. Neither commentator weighs these readings against the text recited, which reads wa z-zalimina, and this article weighs none of them.",
            "bn": "তাবারী 'বলা হয়' কথাটি দিয়ে জানান, আবদুল্লাহর কিরাআতে বাক্যটি এমন: ওয়া লিযযালিমীনা আ'আদ্দা লাহুম, 'লি' অব্যয়টি, যার অর্থ 'জন্য', দুবার এসেছে। অর্থাৎ, আর যালিমদের জন্য, তিনি তাদের জন্য প্রস্তুত রেখেছেন। তাবারী বলেন, আরবরা এমনটা করে থাকে, আর প্রমাণ হিসেবে দুটি কবিতার চরণ আনেন। একটিতে 'আন বিমা বিহী' কথায় 'বি' দুবার এসেছে, অথচ সাধারণ কথায় হতো 'আম্মা বিহী'। পঠিত পাঠ হলো ওয়ায যালিমীনা। দুই তাফসীরকারের কেউ এ কিরাআতগুলোকে তার সঙ্গে মেপে দেখেন না, এ প্রবন্ধও কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Last Verse Leaves",
          "bn": "শেষ আয়াত যা রেখে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it, and none is offered here. Ma'arif al-Qur'an, whose commentary groups this verse with those before it, closes its treatment of the surah at the verse on man's strongly made frame and does not comment on this verse separately. The reader is left with the verse itself and the short glosses above, and they are enough to work with.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট যুক্ত করে না, তাই এখানেও কিছু দেওয়া হলো না। মাআরিফুল কুরআন এ আয়াতকে আগের আয়াতগুলোর সঙ্গে এক দলে রেখে আলোচনা করে। মানুষের মজবুত গঠনের আয়াতে এসে সে সূরার আলোচনা শেষ করে, এ আয়াতের উপর আলাদা কিছু বলে না। পাঠকের হাতে তাই থাকে আয়াতটি আর উপরের সংক্ষিপ্ত ব্যাখ্যাগুলো। কাজ করার জন্য এটুকুই যথেষ্ট।"
          },
          {
            "en": "Read as a whole, the verse leaves a reader two things to do, both drawn from the glosses above. The first is to ask for the mercy rather than assume it, since in every gloss it is something Allah does: admitting, turning to a person, granting the means and guiding along them. The other is to take at-Tabari's reading to heart while there is still time. The person he describes as shown mercy had strayed and died repentant; the wrongdoers died on what they were.",
            "bn": "পুরো আয়াত একসঙ্গে পড়লে পাঠকের সামনে দুটি কাজ থাকে, দুটিই উপরের ব্যাখ্যা থেকে নেওয়া। প্রথমটি হলো রহমত ধরে না নিয়ে তা চাওয়া। কারণ প্রতিটি ব্যাখ্যায় রহমত আল্লাহর কাজ: দাখিল করা, মানুষের তওবা কবুল করে তাকে ফেরানো, উপায় দান করা আর সে পথে চালানো। দ্বিতীয়টি হলো সময় থাকতে তাবারীর ব্যাখ্যাকে মনে গেঁথে নেওয়া। তাঁর বর্ণনায় রহমত যে পেয়েছে, সে-ও একসময় পথ হারিয়েছিল, কিন্তু তওবা করে মারা গেছে। আর যালিমরা মারা গেছে যে অবস্থায় ছিল, সে অবস্থাতেই।"
          },
          {
            "en": "Four verses earlier, 76:27 turned to people who love the immediate and leave a heavy Day behind them; that verse has its own article. Here the surah, which opened by asking whether there came on man a stretch of time when he was not yet a thing mentioned, ends by naming where he can be brought: into His mercy. Al-Qurtubi ends his comment with al-hamdu lillah, praise be to Allah, and then a last line: the surah is concluded.",
            "bn": "চারটি আয়াত আগে ৭৬:২৭ কথা বলেছিল তাদের নিয়ে, যারা নগদ দুনিয়া ভালোবাসে আর এক ভারী দিনকে পেছনে ফেলে রাখে। সে আয়াতের প্রবন্ধ আলাদা আছে। যে সূরা শুরু হয়েছিল এ প্রশ্নে, মানুষের উপর কি এমন এক কাল আসেনি, যখন সে উল্লেখযোগ্য কিছুই ছিল না, সে সূরা শেষ হয় মানুষকে কোথায় নেওয়া যায় তার নাম নিয়ে: তাঁর রহমতে। কুরতুবী তাঁর আলোচনা শেষ করেন আলহামদু লিল্লাহ বলে, সব প্রশংসা আল্লাহর। তারপর শেষ লাইন: সূরা সমাপ্ত।"
          }
        ]
      }
    ]
  }
});
