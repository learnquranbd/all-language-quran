/**
 * Tadabbur long-form articles — surah 47.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "47:1": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, Three Verbs",
          "bn": "আট শব্দে তিন ক্রিয়া"
        },
        "p": [
          {
            "en": "Surah Muhammad begins directly with a verdict: alladhina kafaru wa saddu 'an sabili Allahi adalla a'malahum, those who disbelieve and bar from the way of Allah, He sends their deeds astray. Eight Arabic words carry three verbs. Two describe what certain people did, and the third, with Allah as its subject, says what became of their deeds. Al-Qurtubi gives the surah two names, Surat al-Qital, the surah of fighting, and Surah Muhammad ﷺ, and counts thirty-nine verses, adding that thirty-eight is also said.",
            "bn": "সূরা মুহাম্মাদ কোনো ভূমিকা ছাড়াই শুরু হয় একটি রায় দিয়ে: আল্লাযীনা কাফারূ ওয়া সাদ্দূ আন সাবীলিল্লাহি আদাল্লা আ'মালাহুম। যারা কুফরি করে এবং আল্লাহর পথ থেকে বাধা দেয়, তিনি তাদের আমলগুলো পথহারা করে দেন। আটটি আরবি শব্দে তিনটি ক্রিয়া। প্রথম দুটি বলে কিছু লোক কী করেছে। তৃতীয়টির কর্তা আল্লাহ, আর সেটি বলে তাদের আমলের পরিণতি কী হলো। কুরতুবী সূরাটির দুটি নাম দেন: সূরাতুল কিতাল, অর্থাৎ যুদ্ধের সূরা, আর সূরা মুহাম্মাদ ﷺ। আয়াতসংখ্যা তিনি বলেন উনচল্লিশ, সঙ্গে যোগ করেন, আটত্রিশের কথাও বলা হয়েছে।"
          },
          {
            "en": "Where it came down is reported in more than one way. Al-Qurtubi cites an-Nahhas that it is Madinan on the word of Ibn Abbas (RA). Al-Mawardi says it is Madinan by everyone's account except Ibn Abbas and Qatadah, who exempt one verse, 47:13, tied to a moment when the Prophet ﷺ was leaving Makkah. Al-Tha'labi calls it Makkan, and Ibn Hibat Allah relays that from ad-Dahhak and Sa'id ibn Jubayr. Ma'arif al-Qur'an places it soon after the migration, when rulings on fighting came down. The 47:13 report carries no chain here, and nothing below rests on it.",
            "bn": "সূরাটি কোথায় নাজিল হয়েছে, সে নিয়ে একাধিক বর্ণনা আছে। কুরতুবী নাহহাসের সূত্রে বলেন, ইবন আব্বাস (রাঃ)-এর মতে এটি মাদানী। মাওয়ার্দী বলেন, সবার মতেই মাদানী, শুধু ইবন আব্বাস ও কাতাদা একটি আয়াতকে আলাদা করেছেন: ৪৭:১৩, যা নবী ﷺ-এর মক্কা ছেড়ে যাওয়ার এক মুহূর্তের সঙ্গে যুক্ত। সা'লাবী একে মাক্কী বলেন, আর ইবন হিবাতিল্লাহ এ মত বর্ণনা করেন দাহহাক ও সাঈদ ইবন জুবাইর থেকে। মাআরিফুল কুরআনের মতে সূরাটি নাজিল হয় হিজরতের অল্প পরে, যখন যুদ্ধের বিধান নাজিল হচ্ছিল। ৪৭:১৩ সংক্রান্ত বর্ণনাটির এখানে কোনো সনদ নেই, তাই এ লেখার কোনো কথা তার ওপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Disbelief, Then a Barrier",
          "bn": "কুফরি, তারপর পথরোধ"
        },
        "p": [
          {
            "en": "The first verb, kafaru, is given different objects in the commentaries fetched for this verse. At-Tabari: they denied the oneness of Allah and worshipped another besides Him. Ibn Kathir: they disbelieved in the signs of Allah. The Muyassar: they denied that Allah alone is the true God, with no partner. Al-Qurtubi relays Ibn Abbas and Mujahid: they disbelieved in Allah's oneness. One names the signs, the others the oneness, but all of them read the verse as opening with a refusal, and the refusal stands first in the order of its words.",
            "bn": "প্রথম ক্রিয়া কাফারূ। এ আয়াতের তাফসীরগুলো এর কর্ম হিসেবে ভিন্ন ভিন্ন জিনিস বসায়। তাবারীর মতে, তারা আল্লাহর একত্ব অস্বীকার করেছে আর তাঁকে বাদ দিয়ে অন্যের ইবাদত করেছে। ইবন কাসীরের মতে, তারা আল্লাহর আয়াতগুলো অস্বীকার করেছে। মুয়াসসার বলে, তারা মানেনি যে একমাত্র আল্লাহই সত্য ইলাহ, তাঁর কোনো শরিক নেই। কুরতুবী ইবন আব্বাস ও মুজাহিদ থেকে আনেন: তারা আল্লাহর তাওহীদ অস্বীকার করেছে। কেউ বলেন আয়াতের কথা, কেউ বলেন একত্বের কথা। তবু সবার পাঠেই আয়াতের শুরু এক প্রত্যাখ্যান দিয়ে, আর শব্দের ক্রমেও সেই প্রত্যাখ্যানই প্রথমে।"
          },
          {
            "en": "The second verb, saddu, is read in two directions, toward the doers themselves and toward others. Ibn Kathir supplies the object: they barred others. At-Tabari says whom: anyone who wanted to worship Allah, affirm His oneness and believe His Prophet Muhammad ﷺ. Al-Qurtubi relays Ibn Abbas and Mujahid, with as-Suddi, that they barred themselves and the believers from Allah's religion, Islam, by forbidding people to enter it. As-Sa'di likewise has them bar themselves and others. Ad-Dahhak, in al-Qurtubi, reads the way of Allah as the House of Allah, closed to those making for it.",
            "bn": "দ্বিতীয় ক্রিয়া সাদ্দূ। তাফসীরে এর দুই দিকই পড়া হয়েছে: নিজেদের ফিরিয়ে রাখা, আবার অন্যদেরও। ইবন কাসীর কর্ম জুড়ে দেন: তারা অন্যদের বাধা দিয়েছে। তাবারী বলেন কাদের: যে-ই আল্লাহর ইবাদত করতে, তাঁর একত্ব মেনে নিতে আর তাঁর নবী মুহাম্মাদ ﷺ-কে সত্য বলে মানতে চেয়েছে, তাকেই। কুরতুবী ইবন আব্বাস ও মুজাহিদ থেকে আনেন, সুদ্দীও একই কথা বলেন: তারা নিজেদের এবং মুমিনদের আল্লাহর দ্বীন ইসলাম থেকে আটকেছে, মানুষকে তাতে ঢুকতে নিষেধ করে। সা'দীর কথাতেও তারা নিজেদের ও অন্যদের আটকায়। কুরতুবীর বর্ণনায় দাহহাক আল্লাহর পথ বলতে বোঝেন আল্লাহর ঘর, যার দিকে যারা যেত তাদের পথ তারা বন্ধ করত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Men Who Fed Badr",
          "bn": "বদরে যারা খাবার জুগিয়েছিল"
        },
        "p": [
          {
            "en": "Who is meant? Al-Qurtubi relays from Ibn Abbas that the verse came down about al-mut'imun at Badr, the men who supplied the food for their side's army, twelve in number, and he lists them by name. He gives the report without a chain, and it is not confirmed here from any collection of the occasions of revelation. This article does not repeat the names: a list relayed without a chain cannot carry the weight of a verdict on each person in it.",
            "bn": "আয়াতটি কাদের নিয়ে? কুরতুবী ইবন আব্বাস থেকে বর্ণনা করেন, আয়াতটি নাজিল হয় বদরের মুতইমীনদের নিয়ে, অর্থাৎ যারা নিজেদের বাহিনীর খাবার জুগিয়েছিল। তারা ছিল ১২ জন, আর কুরতুবী তাদের নামও উল্লেখ করেন। বর্ণনাটি তিনি সনদ ছাড়া আনেন। শানে নুযূলের কোনো সংকলন থেকে এখানে এর সমর্থন পাওয়া যায়নি। এ লেখা নামগুলো আর উদ্ধৃত করছে না। সনদ ছাড়া বর্ণিত একটি তালিকার ওপর এর প্রত্যেক মানুষের ব্যাপারে রায়ের ভার চাপানো যায় না।"
          },
          {
            "en": "Other early readings are wider. In the same passage al-Qurtubi relays Ibn Abbas and Mujahid, with as-Suddi, that these are the people of Makkah. As-Sa'di names no one: they are the heads of disbelief and the leaders of misguidance, who joined disbelief in Allah and His signs to barring. At-Tabari, Ibn Kathir and the Muyassar also describe them only by what they did. So two sides stand in the sources: a report that points to twelve men at one battle, and readings that take the verse as the description of a kind. Ibn Abbas's name, as al-Qurtubi relays it, stands behind both.",
            "bn": "প্রথম যুগের অন্য পাঠগুলো আরও বিস্তৃত। একই আলোচনায় কুরতুবী ইবন আব্বাস ও মুজাহিদ থেকে আনেন, সুদ্দীও তাই বলেন: এরা মক্কাবাসী। সা'দী কারও নাম নেন না। তাঁর কথায় এরা কুফরের নেতা, গোমরাহির ইমাম, যারা আল্লাহ ও তাঁর আয়াত অস্বীকারের সঙ্গে মানুষকে বাধা দেওয়াও জুড়েছে। তাবারী, ইবন কাসীর ও মুয়াসসারও তাদের চেনান শুধু তাদের কাজ দিয়ে। ফলে উৎসে দুটি দিক পাশাপাশি দাঁড়ায়। একদিকে এক যুদ্ধের ১২ জন লোকের দিকে ইঙ্গিত করা একটি বর্ণনা। অন্যদিকে এমন পাঠ, যা আয়াতকে এক ধরনের মানুষের বিবরণ হিসেবে দেখে। কুরতুবীর বর্ণনামতে দুই দিকের পেছনেই আছে ইবন আব্বাসের নাম।"
          },
          {
            "en": "The article keeps both, as the sources give them, without choosing. The wording itself, alladhina, those who, describes; it does not list. Whatever the occasion, the verse speaks of acts that can be named, disbelieving and barring, and not of a family or a tribe. What it condemns is the act and where the act ends, and the surah, as later sections show, ties the final verdict to how a life ends.",
            "bn": "এ লেখা দুটোই রাখছে, উৎসে যেভাবে আছে সেভাবে, কোনোটিকে বেছে না নিয়ে। আয়াতের শব্দ আল্লাযীনা, অর্থাৎ যারা, একটি বিবরণ দেয়, নামের তালিকা নয়। নাজিলের উপলক্ষ যা-ই হোক, আয়াত কথা বলে এমন কাজ নিয়ে যার নাম দেওয়া যায়: কুফরি আর পথরোধ। কোনো পরিবার বা গোত্র নিয়ে নয়। নিন্দা কাজের, আর কাজটি কোথায় গিয়ে শেষ হয় তার। সামনের অংশে দেখা যাবে, সূরাটি চূড়ান্ত রায়কে বেঁধে দেয় জীবন কীভাবে শেষ হলো তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Made a Straying",
          "bn": "আমল যখন পথ হারায়"
        },
        "p": [
          {
            "en": "Adalla a'malahum: He sent their deeds astray. At-Tabari keeps the picture inside the verb. Allah made their deeds a straying, without guidance and without right direction, because they were done in the way of the Shaytan and without uprightness. Al-Baghawi says He voided them and did not accept them. Ibn Kathir says He voided and removed them, and gave them neither recompense nor reward, and he recalls 25:23, where Allah turns to what such people did of deeds and makes it scattered dust. Each gloss ends in the same place: the deeds reach nothing.",
            "bn": "আদাল্লা আ'মালাহুম: তিনি তাদের আমলগুলো পথহারা করে দেন। তাবারী ক্রিয়ার ভেতরের ছবিটা ধরে রাখেন। আল্লাহ তাদের আমলকে বানিয়ে দিলেন পথভ্রষ্টতা, যাতে না আছে হিদায়াত, না সঠিক দিশা। কারণ সেগুলো করা হয়েছিল শয়তানের পথে, সোজা পথে নয়। বাগাভী বলেন, তিনি সেগুলো বাতিল করেছেন, কবুল করেননি। ইবন কাসীরের ভাষায়, তিনি সেগুলো বাতিল করে মুছে দিয়েছেন, এর কোনো প্রতিদান বা সওয়াব রাখেননি। এখানে তিনি ২৫:২৩ আয়াত স্মরণ করান, যেখানে আল্লাহ এমন লোকদের আমলের দিকে এগিয়ে গিয়ে সেগুলোকে বানিয়ে দেন ছড়ানো ধূলিকণা। প্রতিটি ব্যাখ্যা শেষ হয় এক জায়গায়: এসব আমল কোথাও পৌঁছায় না।"
          },
          {
            "en": "The Muyassar adds a turn. Allah removed their deeds, voided them, and made them wretched by means of them, ashqahum bi-sababiha. As-Sa'di uses the same words. On this reading the deeds are not only lost; they become the cause of their doers' misery. The surah sets its own contrast three verses later. 47:4 closes on those killed in the way of Allah: fa-lan yudilla a'malahum, He will never send their deeds astray. The same verb, negated, marks the other road, and the article on that verse treats it.",
            "bn": "মুয়াসসার এখানে আরেকটু যোগ করে। আল্লাহ তাদের আমল মুছে দিয়েছেন, বাতিল করেছেন, আর সেই আমল দিয়েই তাদের হতভাগ্য করেছেন: আশকাহুম বিসাবাবিহা। সা'দীও একই শব্দ ব্যবহার করেন। এ পাঠে আমল শুধু হারিয়েই যায় না, বরং যারা করেছে তাদের দুর্ভাগ্যের কারণ হয়ে দাঁড়ায়। সূরাটি তিনটি আয়াত পরে নিজেই এর বিপরীত ছবি দেয়। ৪৭:৪ শেষ হয় আল্লাহর পথে নিহতদের কথায়: ফালান ইউদিল্লা আ'মালাহুম, তিনি কখনো তাদের আমল পথহারা করবেন না। একই ক্রিয়া, না-বাচক রূপে, অন্য পথটিকে চিহ্নিত করে। সে আয়াতের লেখায় এর আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plot, or a Kindness?",
          "bn": "চক্রান্ত, নাকি সৌজন্য?"
        },
        "p": [
          {
            "en": "Which deeds were sent astray? The commentators give two answers. Ad-Dahhak, relayed by both al-Qurtubi and al-Baghawi, reads the deeds as their plotting: Allah voided their scheming and their plans against the Prophet ﷺ and turned the reverse of fortune upon them. On this reading the verb, in the past tense, records a campaign that failed. What they built to stop the message came to nothing, and the harm they intended fell back on themselves.",
            "bn": "কোন আমলগুলো পথ হারাল? তাফসীরকারেরা দুটি উত্তর দেন। কুরতুবী ও বাগাভী দুজনেই দাহহাকের মত আনেন: আমল মানে তাদের চক্রান্ত। নবী ﷺ-এর বিরুদ্ধে তাদের কূটকৌশল আর ষড়যন্ত্র আল্লাহ বাতিল করে দিলেন, আর বিপর্যয়ের চাকা ঘুরিয়ে দিলেন তাদেরই দিকে। এ পাঠে অতীতকালের ক্রিয়াটি একটি ব্যর্থ অভিযানের খতিয়ান। বার্তাকে থামাতে তারা যা গড়েছিল তা ভেঙে পড়ল, আর যে ক্ষতি তারা চেয়েছিল তা তাদের ঘাড়েই ফিরে এল।"
          },
          {
            "en": "The second answer reads the deeds as their good works. Al-Qurtubi gives it with 'it is said': Allah voided what they did in their disbelief and used to call noble deeds, makarim: joining ties of kinship, freeing captives, hosting guests and keeping faith with those under their protection. Al-Baghawi, in a bracket in his text, names feeding people and keeping ties of kinship. The feeding sits close to the report of the men who fed the army at Badr, though no commentator fetched here joins the two.",
            "bn": "দ্বিতীয় উত্তরে আমল মানে তাদের ভালো কাজ। কুরতুবী কথাটি আনেন 'বলা হয়' দিয়ে: কুফরের অবস্থায় তারা যেসব কাজ করত আর সেগুলোকে মহৎ গুণ, মাকারিম বলে গর্ব করত, আল্লাহ সেগুলো বাতিল করেছেন। যেমন আত্মীয়তার বন্ধন রক্ষা, বন্দিদের মুক্ত করা, মেহমানদারি, আর আশ্রিতের হেফাজত। বাগাভী তাঁর লেখায় বন্ধনীর ভেতরে উল্লেখ করেন খাবার খাওয়ানো আর আত্মীয়তা রক্ষার কথা। খাওয়ানোর এ কথা বদরে বাহিনীকে খাবার জোগানো লোকদের বর্ণনার খুব কাছে বসে। তবে এখানে সংগৃহীত কোনো তাফসীরকার দুটিকে জুড়ে দেননি।"
          },
          {
            "en": "As-Sa'di keeps both. The verse, he says, covers the deeds they did to scheme against the truth and the friends of Allah, whose scheming Allah turned back into their own throats so that they reached nothing they aimed at. It also covers the deeds they hoped to be rewarded for, which Allah will make void. He gives the cause too: they followed falsehood, which is every aim not directed to the face of Allah, and works done for falsehood share its end. 47:3 states that cause, and its article treats it.",
            "bn": "সা'দী দুটোই রাখেন। তাঁর মতে আয়াতের আওতায় আছে সেসব কাজ, যা তারা করেছিল সত্য আর আল্লাহর বন্ধুদের বিরুদ্ধে ষড়যন্ত্র করতে। আল্লাহ তাদের সে চক্রান্ত তাদেরই গলায় ফিরিয়ে দিলেন, তারা যা চেয়েছিল তার কিছুই পেল না। আওতায় আছে সেসব কাজও, যার জন্য তারা সওয়াব আশা করত। আল্লাহ সেগুলোও বাতিল করবেন। কারণটিও তিনি বলেন: তারা বাতিলের অনুসরণ করেছে। বাতিল হলো এমন প্রতিটি লক্ষ্য, যাতে আল্লাহর সন্তুষ্টি চাওয়া হয় না। বাতিলের জন্য করা কাজও তাই বাতিলের পরিণতিই পায়। ৪৭:৩ আয়াত এ কারণটিই বলে, আর সে আয়াতের লেখায় তার আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Feeding of Ibn Jud'an",
          "bn": "ইবন জুদআনের অন্নদান"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains why the good works fail. They are good in themselves, it says, but in the Hereafter they bring benefit only with faith, because faith is a necessary condition for good actions to count; the disbelievers take their comfort in this world as the reward of such deeds. None of the commentaries fetched for this verse attaches a hadith to it. One narration in Sahih Muslim, not tied to this verse, speaks to the same question of deeds done without faith.",
            "bn": "ভালো কাজগুলো কেন ব্যর্থ হয়, মাআরিফুল কুরআন তা ব্যাখ্যা করে। নিজের দিক থেকে কাজগুলো ভালোই। কিন্তু আখিরাতে এগুলোর উপকার মেলে কেবল ঈমানের সঙ্গে, কারণ ভালো কাজ গ্রহণযোগ্য হওয়ার জন্য ঈমান অপরিহার্য শর্ত। কাফিররা এসব কাজের প্রতিদান হিসেবে দুনিয়ার আরামটুকু পেয়ে যায়। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি। তবে সহীহ মুসলিমের একটি বর্ণনা, এ আয়াতের সঙ্গে যুক্ত না হয়েও, ঈমানহীন আমলের একই প্রশ্নের জবাব দেয়।"
          },
          {
            "en": "Muslim (214) records that 'A'ishah (RA) asked the Prophet ﷺ about Ibn Jud'an, who in the days before Islam had kept the ties of kinship and fed the poor: would that benefit him? He answered that it would not, because the man had never once asked his Lord to forgive his sin on the Day of Judgement. The reflection on 14:18 gives the wording. The reply does not call the feeding bad. It names what was absent beneath it, a single turning to Allah, and that absence is the whole of the answer.",
            "bn": "মুসলিম (২১৪) বর্ণনা করেন, আয়েশা (রাঃ) নবী ﷺ-কে ইবন জুদআন সম্পর্কে জিজ্ঞেস করেছিলেন। ইসলামের আগে লোকটি আত্মীয়তার বন্ধন রক্ষা করত, মিসকীনকে খাওয়াত। এতে কি তার উপকার হবে? নবী ﷺ জানালেন, হবে না। কারণ প্রতিদান দিবসে নিজের গুনাহের ক্ষমা সে রবের কাছে কোনোদিন চায়নি। পুরো ভাষ্য আছে ১৪:১৮ আয়াতের আলোচনায়। জবাবে খাওয়ানোকে মন্দ বলা হয়নি। বলা হয়েছে তার নিচে কী ছিল না: আল্লাহর দিকে একবারের জন্যও ফেরা। পুরো উত্তরটা ওই অনুপস্থিতির ওপরই দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Opening Words Return",
          "bn": "শুরুর কথা আবার ফেরে"
        },
        "p": [
          {
            "en": "The surah does not leave the phrase at its opening. 47:8 repeats the verdict on those who disbelieve: wretchedness is theirs, wa adalla a'malahum, and He sent their deeds astray. 47:9 gives a cause, that they disliked what Allah sent down, and uses another verb, ahbata, He made their deeds void. Near the end, 47:32 returns to the opening pair word for word, those who disbelieve and bar from the way of Allah, and adds that they opposed the Messenger after guidance had become clear to them. They will not harm Allah at all, and He will make their deeds void.",
            "bn": "সূরাটি কথাটিকে শুরুতেই ফেলে রাখে না। ৪৭:৮ আয়াতে কাফিরদের ব্যাপারে রায় আবার আসে: তাদের জন্য দুর্ভোগ, ওয়া আদাল্লা আ'মালাহুম, আর তিনি তাদের আমল পথহারা করে দিয়েছেন। ৪৭:৯ কারণ বলে: আল্লাহ যা নাজিল করেছেন তারা তা অপছন্দ করেছে। সেখানে ক্রিয়াটা ভিন্ন, আহবাতা, তিনি তাদের আমল নিষ্ফল করে দিয়েছেন। শেষের দিকে ৪৭:৩২ হুবহু শুরুর জোড়া কথায় ফেরে: যারা কুফরি করে এবং আল্লাহর পথ থেকে বাধা দেয়। সঙ্গে যোগ হয়, হিদায়াত স্পষ্ট হওয়ার পরও তারা রাসূলের বিরোধিতা করেছে। তারা আল্লাহর কোনো ক্ষতিই করতে পারবে না, আর তিনি তাদের আমল নিষ্ফল করে দেবেন।"
          },
          {
            "en": "Two verses later the pair comes once more, in 47:34, with a new condition: then they died while disbelievers, and Allah will never forgive them. The verdict waits on how a life ends, and no reader can know that ending for another. Between those two verses, 47:33 turns to the believers: obey Allah and obey the Messenger, and do not make your deeds void. The surah that opens with the deeds of others lost closes its argument by telling its own readers that theirs can be lost too.",
            "bn": "দুই আয়াত পরে ৪৭:৩৪-এ জোড়াটি আরেকবার আসে, নতুন এক শর্ত নিয়ে: তারপর তারা কাফির অবস্থায় মারা গেছে, আল্লাহ তাদের কখনো ক্ষমা করবেন না। অর্থাৎ রায় নির্ভর করে জীবনটা কীভাবে শেষ হয় তার ওপর। আর অন্যের সেই শেষটা কোনো পাঠকের জানা নেই। এ দুই আয়াতের মাঝখানে ৪৭:৩৩ মুমিনদের দিকে ফেরে: তোমরা আল্লাহর আনুগত্য করো, রাসূলের আনুগত্য করো, আর নিজেদের আমল নষ্ট করে দিয়ো না। যে সূরা অন্যদের আমল হারানোর কথা দিয়ে শুরু, তার যুক্তির শেষ ধাপে নিজের পাঠকদেরই বলা হয়: তোমাদের আমলও হারাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description With No Target",
          "bn": "বিবরণ আছে, নিশানা নেই"
        },
        "p": [
          {
            "en": "The surah moves in 47:4 to the conduct of a war already joined, and the article on that verse treats its rulings. 47:1 is not that command. It describes what the text describes: people who disbelieved and barred others, and what became of their deeds. It names no living person and no community today, and it licenses nothing against anyone: no fighting, no hostility, no contempt for a neighbour of another faith. Even the narrowest reading points to men of one battle long past, and the verdict on anyone's deeds belongs to Allah alone.",
            "bn": "৪৭:৪ আয়াতে সূরাটি চলে যায় ইতিমধ্যে শুরু হয়ে যাওয়া এক যুদ্ধের নিয়মকানুনে, আর সে আয়াতের লেখায় তার বিধান আলোচিত হয়েছে। ৪৭:১ সেই নির্দেশ নয়। আয়াতটি শুধু ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: কিছু লোক কুফরি করেছে, অন্যদের বাধা দিয়েছে, আর তাদের আমলের পরিণতি কী হয়েছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের নাম এতে নেই। কারও বিরুদ্ধে কিছুরই অনুমতি এ আয়াত দেয় না: না লড়াই, না শত্রুতা, না ভিন্ন ধর্মের প্রতিবেশীর প্রতি অবজ্ঞা। সবচেয়ে সংকীর্ণ পাঠও ইঙ্গিত করে বহু আগে শেষ হয়ে যাওয়া একটি যুদ্ধের কিছু লোকের দিকে। আর কার আমলের কী পরিণতি, সে রায় কেবল আল্লাহর।"
          },
          {
            "en": "What the verse leaves a reader is two checks. The first is on barring. In at-Tabari's reading, saddu means turning back someone who wanted to come to Allah, and a reader can ask whether harshness, mockery or a poor example has done the same in a small way. The second is on roots. A deed can be generous and still be cut off, as Ma'arif al-Qur'an says, when faith is not beneath it. The very next verse, 47:2, names what holds deeds in place: faith, righteous work, and belief in what was sent down to Muhammad ﷺ.",
            "bn": "আয়াতটি পাঠকের হাতে দুটি পরীক্ষা রেখে যায়। প্রথমটি পথরোধ নিয়ে। তাবারীর পাঠে সাদ্দূ মানে আল্লাহর দিকে আসতে চাওয়া মানুষকে ফিরিয়ে দেওয়া। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, আমার রূঢ়তা, ঠাট্টা বা খারাপ দৃষ্টান্ত কি ছোট পরিসরে হলেও একই কাজ করেছে? দ্বিতীয়টি শিকড় নিয়ে। মাআরিফুল কুরআন যেমন বলে, কোনো কাজ উদার হয়েও বিচ্ছিন্ন থেকে যেতে পারে, যদি তার নিচে ঈমান না থাকে। ঠিক পরের আয়াত ৪৭:২ বলে দেয় আমলকে কী ধরে রাখে: ঈমান, সৎকর্ম, আর মুহাম্মাদ ﷺ-এর ওপর যা নাজিল হয়েছে তাতে বিশ্বাস।"
          }
        ]
      }
    ]
  },
  "47:2": {
    "sections": [
      {
        "h": {
          "en": "The People Who Stand Opposite",
          "bn": "বিপরীত দিকে যারা দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Wa-lladhina amanu wa-'amilu s-salihati wa-amanu bima nuzzila 'ala Muhammadin wa-huwa l-haqqu min rabbihim, kaffara 'anhum sayyi'atihim wa-aslaha balahum: and those who believe and do righteous deeds and believe in what was sent down to Muhammad, and it is the truth from their Lord, He covers over their misdeeds and sets their bal right. One word is left in Arabic, because the commentators explain it in more than one way. 47:1 named those who disbelieve and bar from Allah's way; eighteen Arabic words now describe the people opposite them.",
            "bn": "ওয়াল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ওয়া আমানূ বিমা নুযযিলা আলা মুহাম্মাদিন ওয়া হুওয়াল হাক্কু মির রাব্বিহিম, কাফফারা আনহুম সায়্যিআতিহিম ওয়া আসলাহা বালাহুম: আর যারা ঈমান আনে, নেক আমল করে, আর মুহাম্মাদের উপর যা নাযিল হয়েছে তাতে বিশ্বাস রাখে, আর সেটাই তাদের রবের কাছ থেকে আসা সত্য, তিনি তাদের মন্দ কাজগুলো ঢেকে দেন আর তাদের 'বাল' ঠিক করে দেন। একটি শব্দ আরবিতেই রাখা হলো, কারণ মুফাসসিরগণ একে একাধিকভাবে ব্যাখ্যা করেন। ৪৭:১ আয়াতে ছিল তারা, যারা কুফরি করে আর আল্লাহর পথ আটকায়। এখানে ১৮টি আরবি শব্দে তাদের বিপরীতে দাঁড়ানো মানুষদের কথা।"
          },
          {
            "en": "Ibn 'Ashur matches the two verses part by part. Faith answers disbelief. Belief in what was sent down to Muhammad ﷺ answers the barring of Allah's way. The righteous deeds, the covering of misdeeds and the setting right of the bal each answer something within the words He sent their deeds astray. Ar-Razi draws the contrast at the centre. Those people turned themselves away from the Prophet's ﷺ path, and these urged themselves along it. So Allah sent the good deeds of the first astray, and veiled the bad deeds of the second.",
            "bn": "ইবন আশূর আয়াত দুটিকে অংশে অংশে মেলান। কুফরির জবাবে ঈমান। আল্লাহর পথ আটকানোর জবাবে মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া বাণীতে বিশ্বাস। আর 'তিনি তাদের আমল বিপথে দিলেন', এ কথার ভেতরে যা যা আছে, তার একেকটির জবাবে নেক আমল, মন্দ কাজ ঢেকে দেওয়া আর 'বাল' ঠিক করে দেওয়া। রাযী বৈপরীত্যটা দেখান একেবারে মাঝখানে। ওরা নবী ﷺ-এর পথ থেকে নিজেদের ফিরিয়ে রেখেছিল, এরা সে পথে নিজেদের এগিয়ে নিয়েছে। তাই আল্লাহ ওদের ভালো কাজ বিপথে দিলেন, আর এদের মন্দ কাজের উপর পর্দা টেনে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hosts, Emigrants, or Everyone",
          "bn": "আশ্রয়দাতা, মুহাজির, নাকি সবাই"
        },
        "p": [
          {
            "en": "Who are they? At-Tabari gives, with his chain, the answer of Ibn 'Abbas (RA): the Ansar, the Helpers of Madinah. Al-Qurtubi has it from Ibn 'Abbas and Mujahid. Muqatil said the verse came down about certain people of Quraysh in particular. Ibn al-Jawzi writes simply, the Companions of the Messenger of Allah ﷺ. Az-Zamakhshari and al-Alusi also list two views without naming who held them: that these are the believers among the People of the Book, and that the words are general.",
            "bn": "এরা কারা? তাবারী নিজের সনদে ইবন আব্বাস (রাঃ)-এর উত্তর আনেন: মদিনার আনসার। কুরতুবীতে একই কথা আছে ইবন আব্বাস ও মুজাহিদের নামে। মুকাতিল বলেন, আয়াতটি নাযিল হয়েছে বিশেষভাবে কুরাইশের কিছু মানুষকে নিয়ে। ইবনুল জাওযী শুধু লেখেন, রাসূলুল্লাহ ﷺ-এর সাহাবীগণ। যামাখশারী ও আলূসী আরও দুটি মত উল্লেখ করেন, তবে কার মত তা বলেন না। একটিতে এরা আহলে কিতাবের ঈমানদারগণ, অন্যটিতে কথাটি সবার জন্য।"
          },
          {
            "en": "The answer changes the next phrase, as al-Qurtubi shows. If these are the Ansar, the righteous deeds are their sharing of homes and wealth. If they are of Quraysh, the deed is the hijrah. If the verse is general, it means every deed that pleases Allah. Ibn 'Atiyya reports the view about the Ansar and then adds that the words afterwards take in everyone who comes under them. Al-Alusi gives the general view its reason: nothing calls for restricting the wording.",
            "bn": "উত্তর বদলালে পরের কথাটির অর্থ কীভাবে বদলায়, কুরতুবী তা দেখান। এরা আনসার হলে নেক আমল মানে নিজেদের ঘর আর সম্পদে অন্যকে শরিক করা। কুরাইশের মানুষ হলে তা হিজরত। আর আয়াত সবার জন্য হলে, আল্লাহ খুশি হন এমন প্রতিটি কাজ। ইবন আতিয়্যা আনসারের মতটি এনে যোগ করেন, এরপর শব্দগুলো তাদের সবাইকে ধরে, যারা এর আওতায় আসে। সবার জন্য হওয়ার মতটির যুক্তি আলূসী এভাবে দেন: শব্দগুলোকে সীমিত করার কোনো দরকার নেই।"
          },
          {
            "en": "No commentary read here joins a hadith about that sharing to the verse. A general narration from Abu Hurayrah (RA) shows one form of it. In the published English of Sahih al-Bukhari (3782): \"The Ansar said (to the Prophet (ﷺ) ), 'Please divide the date-palm trees between us and them (i.e. emigrants).' The Prophet (ﷺ) said, 'No.' The Ansar said, 'Let them (i.e. the emigrants) do the labor for us in the gardens and share the date-fruits with us.' The emigrants said, 'We accepted this.'\" The reflection on 59:9 has a related report of shared fruit.",
            "bn": "এখানে পড়া কোনো তাফসীর সেই ভাগাভাগি নিয়ে কোনো হাদীস এ আয়াতের সঙ্গে জোড়েনি। তবে একটি সাধারণ বর্ণনায় তার একটা চেহারা দেখা যায়। সহীহ বুখারীতে (৩৭৮২) আবু হুরায়রা (রাঃ) বলেন: \"আনসাররা (নবী ﷺ-কে) বললেন, 'আমাদের আর তাঁদের মধ্যে খেজুরগাছগুলো ভাগ করে দিন।' তিনি বললেন, 'না।' আনসাররা বললেন, 'তাহলে তাঁরা আমাদের হয়ে খাটুনিটা করে দিন, আর খেজুরে আমাদের সঙ্গে শরিক হোন।' তাঁরা বললেন, 'আমরা শুনলাম ও মেনে নিলাম।'\" (আমাদের অনুবাদ) ফল ভাগ করে নেওয়ার কাছাকাছি আরেকটি বর্ণনা আছে ৫৯:৯ আয়াতের ভাবনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Believe Is Said Twice",
          "bn": "ঈমানের কথা দুবার কেন"
        },
        "p": [
          {
            "en": "The verse has already said amanu, they believed. Why say it again? Ibn Kathir calls it a specific thing joined to a general one; the reflection on 47:3 follows his point. Ar-Razi's first answer runs the other way. The first belief is in Allah, His Messenger and the Last Day, and the second in everything that came in the words of Allah and His Messenger, the general after the particular. He also allows that the second clause simply explains the first.",
            "bn": "আমানূ, তারা ঈমান এনেছে, এ কথা তো আগেই বলা হয়ে গেছে। আবার কেন? ইবন কাসীরের মতে এখানে সাধারণ কথার সঙ্গে বিশেষ একটি কথা যোগ হলো। তাঁর এ কথার আলোচনা আছে ৪৭:৩ আয়াতের ভাবনায়। রাযীর প্রথম উত্তর চলে উল্টো দিকে। প্রথম ঈমান আল্লাহ, তাঁর রাসূল আর শেষ দিনের উপর। দ্বিতীয়টি আল্লাহ ও তাঁর রাসূলের কথায় যা কিছু এসেছে তার সবটার উপর, অর্থাৎ বিশেষের পরে সাধারণ। আরেকটি সম্ভাবনাও তিনি খোলা রাখেন: দ্বিতীয় কথাটি প্রথমটিরই ব্যাখ্যা।"
          },
          {
            "en": "Others hear honour in the repetition. Az-Zamakhshari says that, out of all that must be believed, what was sent down to the Messenger of Allah ﷺ is singled out as an honour, and to teach that faith is neither sound nor complete without it. Al-Alusi calls it the root of everything else that must be believed. And what does this belief look like in a life? Sufyan ath-Thawri, quoted by al-Qurtubi and al-Baghawi, answers in a few words: they did not oppose him in anything.",
            "bn": "অন্যরা এই পুনরুক্তিতে সম্মান শুনতে পান। যামাখশারী বলেন, যা কিছুতে ঈমান আনা জরুরি, তার মধ্য থেকে আল্লাহর রাসূল ﷺ-এর উপর নাযিল হওয়া বিষয়টি আলাদা করে বলা হয়েছে মর্যাদা বোঝাতে, আর এ কথা শেখাতে যে এটি ছাড়া ঈমান শুদ্ধও হয় না, পূর্ণও হয় না। আলূসী একে বলেন ঈমানের বাকি সব বিষয়ের মূল। আর জীবনে এই ঈমান দেখতে কেমন? কুরতুবী ও বাগাভী সুফিয়ান সাওরীর ছোট্ট উত্তরটি আনেন: তারা কোনো কিছুতেই তাঁর বিরোধিতা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "True, and From Their Lord",
          "bn": "সত্য, আর তাদের রবের কাছ থেকে"
        },
        "p": [
          {
            "en": "Wa-huwa l-haqqu min rabbihim, and it is the truth from their Lord. What is it? Al-Mawardi allows two answers, that their faith is the truth or that the Qur'an is. Al-Qurtubi has both, and with the second he adds that the Qur'an abrogated what came before it. Az-Zamakhshari relays a view that it is the religion of Muhammad ﷺ. Ar-Razi looks at the last two words. Everything from Allah is true, he says, so he first takes them as a second statement: it is the truth, and it is from their Lord.",
            "bn": "ওয়া হুওয়াল হাক্কু মির রাব্বিহিম, আর সেটাই তাদের রবের কাছ থেকে আসা সত্য। 'সেটা' কী? মাওয়ারদী দুটি উত্তরের সুযোগ রাখেন: তাদের ঈমান সত্য, অথবা কুরআন সত্য। কুরতুবীতে দুটোই আছে, আর দ্বিতীয়টির সঙ্গে তিনি যোগ করেন, কুরআন তার আগে যা এসেছিল তা রহিত করেছে। যামাখশারী একটি মত আনেন যে সেটা মুহাম্মাদ ﷺ-এর দ্বীন। রাযী তাকান শেষ দুটি শব্দের দিকে। তিনি বলেন, আল্লাহর কাছ থেকে যা আসে তার সবই তো সত্য। তাই প্রথমে তিনি এ দুই শব্দকে ধরেন আলাদা আরেকটি খবর হিসেবে: এটি সত্য, আর এটি তাদের রবের কাছ থেকে।"
          },
          {
            "en": "Why their Lord, and not Allah, as in the verse before? Ibn 'Ashur says the name honours the believers further, and that 47:1 for its part did not say the way of their Lord. As-Sa'di dwells on what the name holds. He is the Lord who raised them with His favour and managed their lives with His gentleness. He raised them upon the truth, they followed it, and so their affairs became sound.",
            "bn": "আগের আয়াতের মতো 'আল্লাহ' না বলে এখানে 'তাদের রব' কেন? ইবন আশূর বলেন, এ নামে মুমিনদের সম্মান আরও বাড়ানো হয়েছে। আর ৪৭:১ আয়াতেও তো 'তাদের রবের পথ' বলা হয়নি। সা'দী থামেন নামটির ভেতরের অর্থে। তিনি সেই রব, যিনি নিজের নিয়ামত দিয়ে তাদের বড় করেছেন, কোমলতায় তাদের জীবন চালিয়েছেন। তিনি তাদের গড়ে তুলেছেন সত্যের উপর, তারা সত্যের পেছনে চলেছে, আর তাতেই তাদের সব কিছু ঠিক হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered, and Not Charged",
          "bn": "ঢেকে দেওয়া, আর হিসাবে না ধরা"
        },
        "p": [
          {
            "en": "Kaffara 'anhum sayyi'atihim. Tantawi goes back to the root, which means to veil and to cover: a farmer is said to do it when he covers what he has sown, to shield it from harm. Here, he says, the word is a figure for wiping out and removing. The Muyassar puts pardon and covering together and adds the result: He did not punish them for what they had done.",
            "bn": "কাফফারা আনহুম সায়্যিআতিহিম। তানতাবী ফিরে যান শব্দের মূলে, যার অর্থ আড়াল করা, ঢেকে দেওয়া। কৃষক যখন ক্ষতি থেকে বাঁচাতে নিজের বোনা ফসল ঢেকে দেয়, তখনও এ শব্দ চলে। তাঁর মতে এখানে শব্দটি রূপক, উদ্দেশ্য মুছে ফেলা, সরিয়ে দেওয়া। মুয়াসসার মাফ করা আর ঢেকে দেওয়া একসঙ্গে রাখে, সঙ্গে ফলটাও জানায়: যা করেছিল সেজন্য তিনি তাদের শাস্তি দেননি।"
          },
          {
            "en": "Which misdeeds? For al-Qurtubi, those that had passed before they believed. Az-Zamakhshari includes disbelief itself and the sins that went with it, covered because they turned back from them and repented. As-Sa'di says the small and the great. Ibn 'Ashur sorts them: what they did before faith, then the small sins, then some of the great, in a measure Allah knows, when these are few beside their good deeds. He cites 9:102, about people who mixed a righteous deed with another that was bad.",
            "bn": "কোন মন্দ কাজগুলো? কুরতুবীর মতে, ঈমান আনার আগে যা হয়ে গেছে। যামাখশারী খোদ কুফরিকেও ধরেন, সঙ্গে সে সময়ের গুনাহগুলোকেও। এগুলো ঢেকে দেওয়া হলো, কারণ তারা তা থেকে ফিরে এসেছে, তওবা করেছে। সা'দী বলেন ছোট-বড় সবই। ইবন আশূর ভাগ করে দেখান: ঈমানের আগের কাজ, তারপর ছোট গুনাহ, তারপর বড় গুনাহের কিছু অংশ, যার পরিমাণ আল্লাহ জানেন, যখন নেক আমলের পাশে সেগুলো অল্প। তিনি ৯:১০২ আয়াত আনেন, যেখানে মানুষ ভালো কাজের সঙ্গে মন্দ কাজ মিশিয়ে ফেলেছে।"
          },
          {
            "en": "Ar-Razi reads the two gifts as two replies. The covering of misdeeds is the reward of faith, and the setting right of the bal is the reward of righteous work. He then asks a disarming question. What believer can be imagined from whom no prayer, no fast, no charity and no feeding of anyone ever comes? Our own thought: whoever feels that little good has come from them can start counting there.",
            "bn": "রাযী দুটি উপহারকে পড়েন দুটি জবাব হিসেবে। মন্দ কাজ ঢেকে দেওয়া ঈমানের প্রতিদান, আর 'বাল' ঠিক করে দেওয়া নেক আমলের প্রতিদান। এরপর একটি প্রশ্ন করেন, যা মন নরম করে দেয়। এমন মুমিন কি ভাবা যায়, যার কাছ থেকে একটি নামায, একটি রোজা, একটু সদকা, কাউকে একবেলা খাওয়ানো, কিছুই কখনো আসে না? আমাদের নিজেদের একটি কথা: যার মনে হয় তার হাতে ভালো কাজ প্রায় কিছুই হয়নি, সে এই প্রশ্ন থেকেই গোনা শুরু করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bal as Affairs and State",
          "bn": "বাল মানে বিষয়, বাল মানে হাল"
        },
        "p": [
          {
            "en": "Going by the text itself, the word bal comes in four places in the Qur'an. In 12:50 and 20:51 someone asks about the bal of other people: what of the women, what of the earlier generations? The other two are here and in 47:5, where the promise looks ahead to those killed in Allah's way. At-Tabari compares it to sha'n, a person's affair.",
            "bn": "কুরআনের পাঠ ধরে গুনলে 'বাল' শব্দটি আছে ৪টি জায়গায়। ১২:৫০ ও ২০:৫১ আয়াতে কেউ অন্যদের 'বাল' জানতে চায়: সেই নারীদের কী খবর, আগের প্রজন্মগুলোর কী হলো? বাকি দুটি এখানে আর ৪৭:৫ আয়াতে, যেখানে আল্লাহর পথে নিহতদের জন্য সামনের দিনের ওয়াদা। তাবারী শব্দটির তুলনা করেন শা'ন-এর সঙ্গে, মানে মানুষের বিষয় বা ব্যাপার।"
          },
          {
            "en": "The earliest glosses, from Ibn 'Abbas (RA), Mujahid, Qatada and Ibn Zayd, are matter, affair and state; the reflection on 47:3 sets them out, and Ibn Kathir finds them all close. Al-Mawardi takes these three as speaking of what concerns their life in this world. Az-Zamakhshari fills in both sides: success granted in matters of religion, and in this world the upper hand, through the help and support He gave them. As we read him, this describes those people and forecasts no one's fortune today.",
            "bn": "সবচেয়ে পুরোনো ব্যাখ্যাগুলো ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও ইবন যায়দের: বিষয়, ব্যাপার, অবস্থা। ৪৭:৩ আয়াতের ভাবনায় এগুলো সাজানো আছে, আর ইবন কাসীরের কাছে সবগুলোই কাছাকাছি। মাওয়ারদী এ তিনটিকে ধরেন তাদের দুনিয়ার জীবনের কথা হিসেবে। যামাখশারী দুই দিকই ভরে দেন: দ্বীনের কাজে তাওফীক, আর দুনিয়ায় আল্লাহর দেওয়া সাহায্য ও সমর্থনে প্রাধান্য। আমরা যতটুকু বুঝি, ওই মানুষদের কী দেওয়া হয়েছিল, তিনি তা-ই বলছেন। আজ কার ভাগ্যে কী আছে, এ তার আগাম খবর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bal as Mind and Heart",
          "bn": "বাল মানে মন, বাল মানে দিল"
        },
        "p": [
          {
            "en": "Others hear the word further in. Ibn 'Atiyya says its exact sense is thought, and the place where a person's thinking happens, the heart; when that is sound, his state is sound. So the word seems to him to point to the soundness of their creed, with the rest following. Ibn 'Ashur holds that bal is used most often for the mind and what passes through it. People act according to how they see, he writes, and Allah set their outlook and their minds straight, so that they think only what is good.",
            "bn": "অন্যরা শব্দটি শোনেন আরও ভেতরে। ইবন আতিয়্যা বলেন, এর যথাযথ অর্থ চিন্তা, আর মানুষের চিন্তা যেখানে চলে সেই জায়গা, অর্থাৎ অন্তর। সেটা ঠিক হলে তার অবস্থাও ঠিক। তাই তাঁর মনে হয়, শব্দটি তাদের আকীদা ঠিক হওয়ার দিকে ইশারা করে, বাকি সব আসে তার পিছু পিছু। ইবন আশূরের মতে 'বাল' সবচেয়ে বেশি চলে মন আর মনে যা আসে তা বোঝাতে। তিনি লেখেন, মানুষ কাজ করে নিজের দেখার ধরন অনুযায়ী। আল্লাহ তাদের দৃষ্টি আর বুদ্ধি সোজা করে দিয়েছেন, তাই তারা ভালো ছাড়া ভাবে না।"
          },
          {
            "en": "An-Naqqash, as al-Qurtubi and al-Mawardi report him, read it as their intentions, and both writers say that this reading is about the soundness of their religion. Al-Qurtubi also passes on al-Jawhari's note that bal can mean ease of soul. Al-Baghawi glosses it as state, then reports from Ibn 'Abbas (RA) that Allah protected them all the days of their lives. He explains that the mending comes back to their deeds, so that they would not disobey.",
            "bn": "কুরতুবী ও মাওয়ারদীর বর্ণনায় নাক্কাশ এর অর্থ নিয়েছেন তাদের নিয়ত। দুজনেই বলেন, এভাবে পড়লে কথাটি তাদের দ্বীন ঠিক হওয়া নিয়ে। কুরতুবী জাওহারীর একটি কথাও পৌঁছে দেন, 'বাল' মানে মনের স্বস্তিও হতে পারে। বাগাভী অর্থ করেন অবস্থা, তারপর ইবন আব্বাস (রাঃ) থেকে আনেন যে আল্লাহ তাদের জীবনভর রক্ষা করেছেন। তিনি বুঝিয়ে দেন, এই মেরামত ফিরে যায় তাদের আমলের দিকে, যাতে তারা নাফরমানি না করে।"
          },
          {
            "en": "Some commentators do not divide it. Ma'arif al-Qur'an lets the word carry both affairs and heart, as the reflection on 47:3 explains. As-Sa'di lists their religion and their worldly life, their hearts and their deeds, their reward, which Allah makes grow, and then every state they are in. The Muyassar has their affair in this world and the Hereafter. Tantawi gives each world its share: here they are enabled to repent sincerely, and there they are granted an ample reward.",
            "bn": "কেউ কেউ শব্দটিকে ভাগ করেন না। মাআরিফুল কুরআন একে বিষয়আশয় আর অন্তর দুই অর্থই বইতে দেয়, ৪৭:৩ আয়াতের ভাবনায় তা বলা আছে। সা'দী একে একে গোনেন তাদের দ্বীন ও দুনিয়া, তাদের অন্তর ও আমল, তাদের সওয়াব যা আল্লাহ বাড়িয়ে দেন, তারপর তাদের সব অবস্থা। মুয়াসসার বলে দুনিয়া ও আখিরাতে তাদের ব্যাপার। তানতাবী দুই জগতকে যার যার অংশ দেন: এখানে তারা খাঁটি তওবার তাওফীক পায়, আর সেখানে পায় বিপুল প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Asked for One Another",
          "bn": "যে উপহার একে অন্যের জন্য চাওয়া"
        },
        "p": [
          {
            "en": "The verse's verb and noun meet again in a prayer, as Ibn Kathir recalls: the reply a sneezer gives to the one who has just asked Allah's mercy for them. The reflection on 47:3 tells it from al-Bukhari (6224). Ibn 'Atiyya brings a shorter form, may Allah set your bal right, and puts it beside the phrase it crossed my bal. The word means the same in both, he says after al-Mubarrad. So the gift this verse speaks of is also something people ask for one another.",
            "bn": "ইবন কাসীর মনে করিয়ে দেন, আয়াতের এই ক্রিয়া আর এই শব্দ আবার একসঙ্গে আসে একটি দোয়ায়। হাঁচিদাতার জন্য কেউ আল্লাহর রহমত চাইলে জবাবে সে এই দোয়া করে। বুখারী (৬২২৪) থেকে সেটি বলা আছে ৪৭:৩ আয়াতের ভাবনায়। ইবন আতিয়্যা আনেন আরও ছোট একটি রূপ, 'আল্লাহ আপনার বাল ঠিক করে দিন'। পাশে রাখেন আরেকটি কথা, 'আমার বালে এল', মানে মনে পড়ল। তাঁর মতে দুই জায়গায় শব্দটির অর্থ একই, আর এ কথা তিনি নিয়েছেন মুবাররাদ থেকে। তাহলে এ আয়াতে যে উপহারের কথা, মানুষ তা একে অন্যের জন্যও চায়।"
          },
          {
            "en": "What follows is our own reflection. The verse describes what Allah does for those who believe, and that is no ground for contempt. It asks for belief in what was sent down to Muhammad ﷺ without a word here against the people of earlier scriptures; one view listed above even finds believers from among them in it. It licenses nothing against any living person or community. Nor does it tell us whose inner state has been mended and whose has not. That knowledge is Allah's. What we can do is want this gift for the person beside us, and ask.",
            "bn": "এরপরের কথাটুকু আমাদের নিজেদের ভাবনা। যারা ঈমান আনে, আল্লাহ তাদের জন্য কী করেন, আয়াত সেটাই বলে। কাউকে তুচ্ছ করার ভিত্তি এটা নয়। মুহাম্মাদ ﷺ-এর উপর যা নাযিল হয়েছে তাতে বিশ্বাসের কথা এখানে আছে, কিন্তু আগের কিতাবের মানুষদের বিরুদ্ধে একটি শব্দও নেই। উপরে বলা একটি মতে তো তাঁদের মধ্যকার ঈমানদারগণই এ আয়াতে আছেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কার ভেতরটা ঠিক হয়েছে আর কারটা হয়নি, তাও এ আয়াত আমাদের জানায় না। সে খবর আল্লাহর কাছে। আমরা যা পারি তা হলো, পাশের মানুষটির জন্য এ উপহার চাওয়া, মনে আর মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Life Lies in Pieces",
          "bn": "জীবন যখন টুকরো হয়ে আছে"
        },
        "p": [
          {
            "en": "Tantawi calls these last words an immense favour, felt only by those to whom Allah grants it. The treasures of the earth do not help a person whose heart is scattered and whose soul is torn; what helps is a mind at rest and a contented heart. We would add that an anxious or ill mind, a debt or a broken home is no sign here that someone's faith is at fault, even when bal is read as mind or heart. No commentary read here promises a life without hardship, and in 47:31 the surah itself tells the believers that Allah will test them.",
            "bn": "তানতাবী শেষের এই কথাটুকুকে বলেন বিরাট নিয়ামত, যা কেবল সে-ই টের পায় যাকে আল্লাহ তা দিয়েছেন। যার অন্তর ছড়িয়ে-ছিটিয়ে আছে, ভেতরটা ছিঁড়ে গেছে, পৃথিবীর সব ধনভান্ডারেও তার কাজ হয় না। কাজে লাগে শান্ত মন আর সন্তুষ্ট অন্তর। আমাদের নিজেদের একটি কথা যোগ করি: দুশ্চিন্তায় ভোগা বা অসুস্থ মন, ঋণ কিংবা ভাঙা সংসার, এর কোনোটিই এখানে কারও ঈমানে দোষ থাকার চিহ্ন নয়। 'বাল' মানে মন বা অন্তর ধরলেও তা-ই। এখানে পড়া কোনো তাফসীর কষ্টহীন জীবনের কথা দেয় না। আর ৪৭:৩১ আয়াতে সূরা নিজেই মুমিনদের জানায়, আল্লাহ তাদের পরীক্ষা করবেন।"
          },
          {
            "en": "What the verse gives is an order of things. Faith, good work and belief in what was sent down are ours to hold to; the covering and the mending are Allah's. In a supplication for the distressed that Abu Dawud records (5090), a person asks Him to set right all his sha'n, Mujahid's own word for bal. No commentary read here ties it to this verse; its wording is in the reflection on 27:62. So name to Him the thing that is out of order. Then do one good deed near at hand, perhaps like the sharing in that narration about the Ansar, and make room for someone.",
            "bn": "আয়াত যা দেয় তা হলো কোনটা কার কাজ, তার একটা ধারা। ঈমান, নেক আমল আর নাযিল হওয়া বাণীতে বিশ্বাস, এগুলো ধরে রাখা আমাদের কাজ। ঢেকে দেওয়া আর মেরামত করা আল্লাহর। আবু দাউদ (৫০৯০) বিপদগ্রস্তের একটি দোয়া এনেছেন, যেখানে মানুষ নিজের সব শা'ন ঠিক করে দিতে বলে। মুজাহিদ 'বাল' বোঝাতে এই শব্দটিই বলেছিলেন। এখানে পড়া কোনো তাফসীর দোয়াটিকে এ আয়াতের সঙ্গে জোড়েনি। এর কথাগুলো আছে ২৭:৬২ আয়াতের ভাবনায়। তাই যা এলোমেলো হয়ে আছে, তার নাম ধরে তাঁকে বলুন। তারপর হাতের কাছের একটি নেক আমল করুন। হতে পারে আনসারদের ওই বর্ণনার মতো ভাগ করে নেওয়া, কারও জন্য একটু জায়গা করে দেওয়া।"
          }
        ]
      }
    ]
  },
  "47:3": {
    "sections": [
      {
        "h": {
          "en": "Two Verdicts, Then a Cause",
          "bn": "দুই রায়, তারপর কারণ"
        },
        "p": [
          {
            "en": "Surah Muhammad opens without a story. 47:1 speaks of those who disbelieve and bar others from Allah's way: He sends their deeds astray. Ibn Kathir explains that He makes those deeds vain and futile and denies them any reward for them, and he recalls 25:23, where such deeds are made into scattered dust. 47:2 turns to those who believe, do righteous deeds and believe in what was sent down to Muhammad ﷺ: He wipes away their misdeeds and sets their state right. Two outcomes are stated before any cause is given.",
            "bn": "সূরা মুহাম্মাদ কোনো কাহিনি দিয়ে শুরু হয়নি। ৪৭:১ আয়াত বলে তাদের কথা, যারা কুফরি করে আর মানুষকে আল্লাহর পথ থেকে ফিরিয়ে রাখে: আল্লাহ তাদের আমল পথহারা করে দেন। ইবন কাসীর ব্যাখ্যা করেন, তিনি সেসব আমলকে অসার ও নিষ্ফল করে দেন, তার কোনো প্রতিদান তাদের দেন না। এখানে তিনি ২৫:২৩ আয়াত স্মরণ করান, যেখানে এমন আমল বিক্ষিপ্ত ধূলিকণা হয়ে যায়। ৪৭:২ আয়াত ফেরে মুমিনদের দিকে। যারা ঈমান আনে, নেক আমল করে আর মুহাম্মাদ ﷺ-এর উপর যা নাযিল হয়েছে তাতে বিশ্বাস রাখে, আল্লাহ তাদের গুনাহ মুছে দেন আর তাদের অবস্থা শুধরে দেন। কারণ বলার আগেই দুটি পরিণাম ঘোষিত হয়ে গেল।"
          },
          {
            "en": "47:3 supplies the cause. It opens dhalika bi-anna, that is because. At-Tabari spells out what 'that' points to: what We did with these two parties, sending the disbelievers' deeds astray and making them without straightness or guidance, and expiating for those who believed, is a recompense from Us to each party for what it did. Ibn Kathir voices it the same way: We only invalidated the deeds of the disbelievers, passed over the misdeeds of the righteous and set their affairs right, because of what follows. Al-Qurtubi gives the grammar two ways: the matter is that, or that misguidance and guidance just mentioned have this as their cause.",
            "bn": "৪৭:৩ আয়াত সেই কারণটা জানায়। শুরু হয় যালিকা বিআন্না দিয়ে, অর্থাৎ এটা এজন্য যে। 'এটা' বলতে কী বোঝানো হচ্ছে, তাবারী খুলে বলেন। দুই দলের সঙ্গে আমরা যা করেছি, কাফিরদের আমল পথহারা করে সোজা পথ ও হিদায়াত থেকে বিচ্যুত করে দিয়েছি আর মুমিনদের গুনাহ মাফ করেছি, তা প্রত্যেক দলকে তার কাজের প্রতিদান। ইবন কাসীরও একই সুরে বলেন: আমরা কাফিরদের আমল বাতিল করেছি, নেককারদের গুনাহ ক্ষমা করেছি আর তাদের সব বিষয় শুধরে দিয়েছি, কারণ পরের কথাটি। কুরতুবী ব্যাকরণটা দুভাবে দেখান। হয় অর্থ: বিষয়টা এই। নয়তো: আগে বলা পথভ্রষ্টতা আর হিদায়াত, দুটোর কারণ এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Sides Follow",
          "bn": "দুই দলই অনুসারী"
        },
        "p": [
          {
            "en": "The verse uses one verb for both groups: ittaba'u, they followed. The disbelievers followed falsehood; the believers followed the truth from their Lord. Nothing in the wording divides people into those who follow and those who stand on their own. Both follow. The difference lies entirely in what is followed. Ibn Kathir draws out what the verb carries on the first side: they chose falsehood over the truth. On his reading, following is a choice between two things that were both on offer, and 47:1 is the answer to that choice.",
            "bn": "আয়াতটি দুই দলের জন্য একটিই ক্রিয়া ব্যবহার করেছে: ইত্তাবাউ, তারা অনুসরণ করেছে। কাফিররা অনুসরণ করেছে বাতিলের, মুমিনরা অনুসরণ করেছে রবের কাছ থেকে আসা হকের। শব্দের ভেতরে এমন কোনো ভাগ নেই যে কিছু লোক অনুসরণ করে আর কিছু লোক নিজের পায়ে দাঁড়ায়। সবাই অনুসরণ করে। তফাতটা পুরোপুরি এখানে, কাকে অনুসরণ করা হচ্ছে। প্রথম দলের বেলায় ক্রিয়াটির ভেতরের অর্থ ইবন কাসীর বের করে আনেন: তারা হকের উপর বাতিলকে বেছে নিয়েছে। তাঁর পাঠে অনুসরণ মানে সামনে থাকা দুটি জিনিসের মধ্যে একটিকে বাছাই করা। আর ৪৭:১ আয়াত সেই বাছাইয়েরই জবাব।"
          },
          {
            "en": "The second half repeats a phrase from the verse before. 47:2 had said of what was sent down to Muhammad ﷺ, wa huwa al-haqqu min rabbihim, and it is the truth from their Lord; Ibn Kathir calls that clause a beautifully placed parenthesis. Now the same words, al-haqq min rabbihim, return as what the believers follow. The truth is named together with its source. Falsehood in this verse is given no such phrase; it stands as al-batil alone, and the verse says nothing of where it comes from.",
            "bn": "আয়াতের দ্বিতীয় অংশে আগের আয়াতের একটি কথা ফিরে আসে। মুহাম্মাদ ﷺ-এর উপর যা নাযিল হয়েছে, সে সম্পর্কে ৪৭:২ আয়াত বলেছিল: ওয়া হুওয়াল হাক্কু মির রাব্বিহিম, আর তা তাদের রবের কাছ থেকে আসা হক। ইবন কাসীর এই বাক্যাংশকে বলেন চমৎকারভাবে বসানো এক মধ্যবর্তী বাক্য। এবার সেই একই শব্দ, আল-হাক্কু মির রাব্বিহিম, ফিরে এসেছে মুমিনদের অনুসরণের বিষয় হয়ে। হকের নামের সঙ্গেই তার উৎস বলা আছে। এ আয়াতে বাতিলের সঙ্গে তেমন কিছু জোড়া নেই। শুধু আল-বাতিল, আর তা কোথা থেকে আসে, আয়াত সে বিষয়ে কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood, Glossed Two Ways",
          "bn": "বাতিলের দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What is al-batil here? At-Tabari answers that the disbelievers followed the Shaytan and obeyed him, and he is the falsehood. He supports this with a report, through his own chain, from Mujahid: falsehood here is the Shaytan. Al-Baghawi glosses the word with that single name, the Shaytan, and the Muyassar gives the same reading: they followed the Shaytan and obeyed him. On this reading the falsehood in the verse is someone who is obeyed, and following him means doing what he calls to.",
            "bn": "এখানে আল-বাতিল কী? তাবারীর জবাব: কাফিররা শয়তানের অনুসরণ করেছে আর তার আনুগত্য করেছে। সে-ই বাতিল। এর পক্ষে তিনি নিজের সনদে মুজাহিদের একটি বর্ণনা আনেন: এখানে বাতিল মানে শয়তান। বাগাভীও শব্দটির ব্যাখ্যায় ওই একটি নামই বলেন, শয়তান। মুয়াসসারের পাঠও একই: তারা শয়তানের পেছনে চলেছে আর তার কথা মেনেছে। এই পাঠে আয়াতের বাতিল এমন কেউ, যার হুকুম মানা হয়। তার অনুসরণ মানে সে যেদিকে ডাকে, সেদিকে চলা।"
          },
          {
            "en": "Al-Qurtubi gives a different gloss: al-batil is shirk, associating partners with Allah, and al-haqq is tawhid and faith. He states the verse's pairing in its shortest form: the disbeliever followed falsehood, and the believer followed the truth. The commentators fetched here do not argue the point against each other; each simply sets down his gloss, one naming the one who calls and the other naming what he calls to. Neither turns the verse into a matter of cleverness. Both make it a matter of allegiance.",
            "bn": "কুরতুবীর ব্যাখ্যা ভিন্ন। তাঁর মতে আল-বাতিল হলো শিরক, আল্লাহর সঙ্গে শরিক করা। আর আল-হাক হলো তাওহীদ ও ঈমান। আয়াতের জোড়াটিকে তিনি সবচেয়ে ছোট করে বলেন: কাফির বাতিলের পেছনে চলেছে, মুমিন চলেছে হকের পেছনে। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলোতে মুফাসসিররা পরস্পরের বিরুদ্ধে যুক্তি দেননি। প্রত্যেকে শুধু নিজের ব্যাখ্যাটা লিখে গেছেন। একজন বলেছেন কে ডাকে, আরেকজন বলেছেন কীসের দিকে ডাকে। কেউই আয়াতটিকে বুদ্ধির প্রশ্ন বানাননি। দুজনের কাছেই প্রশ্নটা আনুগত্যের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Truth With an Address",
          "bn": "যে হকের ঠিকানা আছে"
        },
        "p": [
          {
            "en": "The truth is glossed in more ways still. At-Tabari: the believers followed the truth that came to them from their Lord, and that is Muhammad ﷺ and what he brought from his Lord of light and proof. The Muyassar, close to him, says they followed the Messenger ﷺ and what he brought of light and guidance. Al-Baghawi glosses al-haqq with one word: the Qur'an. Al-Qurtubi, as noted, says tawhid and faith. A person, a Book and a creed: each gloss stands in its own commentary, and none of the four is set against another.",
            "bn": "হকের ব্যাখ্যা আরও কয়েক রকম। তাবারী বলেন, মুমিনরা সেই হকের অনুসরণ করেছে যা তাদের রবের কাছ থেকে এসেছে। আর সেটা হলেন মুহাম্মাদ ﷺ এবং তিনি রবের কাছ থেকে যে নূর ও প্রমাণ নিয়ে এসেছেন। মুয়াসসার তাঁর কাছাকাছি কথা বলে: তারা রাসূল ﷺ-এর অনুসরণ করেছে, আর তিনি যে নূর ও হিদায়াত এনেছেন তার। বাগাভী আল-হাকের ব্যাখ্যা দেন এক শব্দে: কুরআন। কুরতুবীর কথা আগেই এসেছে, তাওহীদ ও ঈমান। একজন মানুষ, একটি কিতাব, একটি আকীদা। প্রত্যেক ব্যাখ্যা নিজ নিজ তাফসীরে আছে, আর চারটির কোনোটিকেই অন্যটির বিপরীতে দাঁড় করানো হয়নি।"
          },
          {
            "en": "47:2 had already joined these. It spoke of faith and righteous deeds, then added belief in what was sent down to Muhammad ﷺ. Ibn Kathir says this addition joins a specific meaning to a general one, and that it proves belief in him is, after his coming, a required condition of true faith. Ma'arif al-Qur'an makes the same point on 47:2: the explicit sentence specifies that the actual basis of faith is to embrace all the teachings of the Last Prophet ﷺ. Both comments come in groups that take in 47:3.",
            "bn": "৪৭:২ আয়াত আগেই এগুলোকে একসঙ্গে জুড়ে দিয়েছিল। সেখানে ঈমান আর নেক আমলের কথা বলার পর আলাদা করে যোগ হয়েছে মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া বিষয়ে বিশ্বাস। ইবন কাসীর বলেন, এটা সাধারণ কথার সঙ্গে একটি নির্দিষ্ট কথা যোগ করা। এ থেকে প্রমাণ হয়, তাঁর আগমনের পর তাঁর উপর ঈমান আনা সত্যিকারের ঈমানের অপরিহার্য শর্ত। মাআরিফুল কুরআনও ৪৭:২ আয়াতে একই কথা বলে: এই স্পষ্ট বাক্যটি নির্দিষ্ট করে দেয় যে ঈমানের আসল ভিত্তি শেষ নবী ﷺ-এর সব শিক্ষা গ্রহণ করা। দুটি মন্তব্যই এমন আয়াতগুচ্ছের আলোচনায় এসেছে, যার মধ্যে ৪৭:৩ আয়াতও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Amthalahum Can Mean",
          "bn": "আমসালাহুম শব্দের অর্থগুলো"
        },
        "p": [
          {
            "en": "The verse ends kadhalika yadribu Allahu li-n-nasi amthalahum: thus Allah strikes for people their amthal. The word is the plural of mathal, a likeness or example, and the verb is literally to strike, the verb used for setting a likeness forth. The commentators fetched for this verse do not settle on a single reading of the word. Ibn Kathir reads it as consequence: Allah makes clear to them where their deeds lead and what they will come to in their return. On this reading the likenesses are the outcomes of 47:1 and 47:2, shown in advance.",
            "bn": "আয়াতের শেষ বাক্য: কাযালিকা ইয়াদরিবুল্লাহু লিন্নাসি আমসালাহুম, এভাবেই আল্লাহ মানুষের জন্য তাদের দৃষ্টান্ত তুলে ধরেন। আমসাল শব্দটি মাসাল-এর বহুবচন, অর্থ উপমা বা দৃষ্টান্ত। ক্রিয়াটির শাব্দিক অর্থ আঘাত করা, তবে উপমা পেশ করার জন্য এটাই ব্যবহৃত হয়। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো শব্দটিকে এক অর্থে পড়েনি। ইবন কাসীর পড়েন পরিণাম হিসেবে: আল্লাহ তাদের সামনে স্পষ্ট করে দেন তাদের আমল কোথায় গিয়ে ঠেকবে, আর আখিরাতে ফিরে গিয়ে তারা কী পাবে। এই পাঠে দৃষ্টান্ত মানে ৪৭:১ ও ৪৭:২ আয়াতের দুই পরিণাম, যা আগেভাগেই দেখিয়ে দেওয়া হলো।"
          },
          {
            "en": "At-Tabari reads it as resemblance. As I have made clear to you, people, what I did with the party of disbelief and the party of faith, so do We set out likenesses for people and draw resemblances for them, attaching to every people, from among the likenesses, forms that match them. The Muyassar follows him: He attaches to each people the likenesses and forms that suit it. Al-Baghawi gives a one-word gloss, ashkalahum, their kinds, and then relays al-Zajjaj: thus Allah makes clear the likenesses of the believers' good deeds and of the sending astray of the disbelievers' deeds.",
            "bn": "তাবারী পড়েন সাদৃশ্য হিসেবে। হে মানুষ, কুফরির দল আর ঈমানের দলের সঙ্গে আমি যা করেছি, তা যেভাবে তোমাদের সামনে স্পষ্ট করলাম, সেভাবেই আমরা মানুষের জন্য উপমা দিই, সদৃশ জিনিস দেখাই। প্রত্যেক দলের সঙ্গে জুড়ে দিই তার মানানসই রূপ। মুয়াসসারও তাঁর পথ ধরে বলে: প্রত্যেক দলের সঙ্গে তিনি জুড়ে দেন তার উপযোগী উপমা ও রূপ। বাগাভী এক শব্দে ব্যাখ্যা দেন, আশকালাহুম, অর্থাৎ তাদের ধরন। তারপর তিনি যাজ্জাজের কথা উদ্ধৃত করেন: এভাবেই আল্লাহ মুমিনদের নেক আমলের দৃষ্টান্ত, আর কাফিরদের আমল পথহারা হওয়ার দৃষ্টান্ত স্পষ্ট করে দেন।"
          },
          {
            "en": "Al-Qurtubi reads it as explanation: like this explanation He has given, Allah explains to people the matter of good deeds and bad deeds. As-Sa'di reads it as description: Allah has made clear to people the people of good and the people of evil, and has mentioned for each of them a description by which they are known and told apart. So there are four emphases: outcome, resemblance, explanation and description. The sources state them side by side without disputing, and this article keeps all four as they give them.",
            "bn": "কুরতুবী পড়েন ব্যাখ্যা হিসেবে: যেভাবে এখানে তিনি বিষয়টি বুঝিয়ে দিলেন, সেভাবেই আল্লাহ মানুষকে ভালো আর মন্দ কাজের ব্যাপারটা বুঝিয়ে দেন। সা'দী পড়েন বর্ণনা হিসেবে: আল্লাহ মানুষের সামনে ভালো লোক আর মন্দ লোক স্পষ্ট করে দিয়েছেন। প্রত্যেকের জন্য এমন এক বৈশিষ্ট্য বলে দিয়েছেন, যা দিয়ে তাদের চেনা যায় আর আলাদা করা যায়। তাহলে চারটি দিক দাঁড়াল: পরিণাম, সাদৃশ্য, ব্যাখ্যা আর বর্ণনা। উৎসগুলো এগুলো পাশাপাশি রেখেছে, কোনো বিরোধ ছাড়া। এ লেখাও চারটিকেই রাখছে, যেভাবে তারা বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Likenesses Are These?",
          "bn": "এ দৃষ্টান্ত কাদের?"
        },
        "p": [
          {
            "en": "Al-Qurtubi settles a smaller question: the pronoun in amthalahum, their likenesses, returns to both groups, those who disbelieve and those who believe. The verse does not set out only the disbelievers as a warning. The believers' description is set out as well, and it comes with conditions: faith, righteous deeds and belief in what was sent down to Muhammad ﷺ. A reader who is glad to carry the name 'believer' also finds, in 47:2, the description that the name has to match. The mirror faces both ways.",
            "bn": "কুরতুবী একটি ছোট প্রশ্নের মীমাংসা করেন। আমসালাহুম, তাদের দৃষ্টান্ত, এখানে 'তাদের' সর্বনামটি দুই দলকেই বোঝায়: যারা কুফরি করেছে আর যারা ঈমান এনেছে। অর্থাৎ আয়াত শুধু কাফিরদের সতর্কবাণী হিসেবে তুলে ধরেনি। মুমিনদের বর্ণনাও তুলে ধরেছে, আর সে বর্ণনার শর্ত আছে: ঈমান, নেক আমল আর মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া বিষয়ে বিশ্বাস। 'মুমিন' নামটি নিয়ে যে পাঠক খুশি, ৪৭:২ আয়াতে সে-ও পায় সেই বর্ণনা, যার সঙ্গে নামটিকে মিলতে হবে। আয়নাটা দুই দিকেই মুখ করে আছে।"
          },
          {
            "en": "As-Sa'di closes his short comment with a verse from Surah al-Anfal, 8:42: so that whoever perished might perish upon clear evidence, and whoever lived might live upon clear evidence. On his reading the descriptions are set out so that no one reaches an outcome without first having been shown its road. Ibn Kathir's reading points the same way from the other end: the likenesses show people where they will come to in their return, and they are shown while there is still time to change which description one fits.",
            "bn": "সা'দী তাঁর ছোট্ট মন্তব্য শেষ করেন সূরা আনফালের ৮:৪২ আয়াত দিয়ে: যাতে যে ধ্বংস হয় সে স্পষ্ট প্রমাণ দেখে ধ্বংস হয়, আর যে বেঁচে থাকে সে-ও স্পষ্ট প্রমাণ দেখে বেঁচে থাকে। তাঁর পাঠে বর্ণনাগুলো এজন্যই তুলে ধরা, যাতে পথটা আগে না দেখে কেউ পরিণামে না পৌঁছায়। ইবন কাসীরের পাঠ অন্য প্রান্ত থেকে একই দিকে ইশারা করে। দৃষ্টান্তগুলো মানুষকে দেখায়, আখিরাতে ফিরে তারা কোথায় গিয়ে দাঁড়াবে। আর দেখায় এমন সময়ে, যখন কোন বর্ণনার সঙ্গে নিজে মিলবে তা বদলানোর সুযোগ এখনো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Never a Licence",
          "bn": "আয়না, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "The surah moves next, in 47:4, to the conduct of a war already joined, and the article on that verse treats its rulings. This verse is not that command. It describes two paths and the outcomes Allah attaches to them, as the text describes them. It licenses nothing against any living person or community: no hostility, no contempt, no harm to a neighbour of another faith. The people of 47:1 are named by what they did, disbelieving and barring others from Allah's way, and the verdict on their deeds belongs to Allah alone.",
            "bn": "পরের আয়াত ৪৭:৪-এ সূরা চলে যায় এমন এক যুদ্ধের বিধানে, যা আগেই শুরু হয়ে গেছে। সে আয়াতের আলোচনায় তার বিধানগুলো আছে। এই আয়াত সেই নির্দেশ নয়। এটি দুটি পথ আর আল্লাহ সেগুলোর সঙ্গে যে পরিণাম জুড়ে দিয়েছেন তার বর্ণনা, যেমনটা আয়াতে আছে ঠিক ততটুকুই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। শত্রুতা নয়, অবজ্ঞা নয়, ভিন্ন ধর্মের প্রতিবেশীর কোনো ক্ষতিও নয়। ৪৭:১ আয়াতের লোকদের চেনানো হয়েছে তাদের কাজ দিয়ে: কুফরি আর আল্লাহর পথে বাধা। তাদের আমলের ফয়সালা একমাত্র আল্লাহর।"
          },
          {
            "en": "The commentators' readings face the same direction. On Ibn Kathir's reading the likenesses show people the end of their own deeds; on as-Sa'di's, each group is given a description by which it is known. A description is something to measure oneself against. Used as a stick for others, it turns the verse inside out, because the following that 47:3 names, of falsehood or of truth, is something each reader does for himself, and something he can still change before the return that Ibn Kathir speaks of.",
            "bn": "মুফাসসিরদের পাঠও একই দিকে মুখ করা। ইবন কাসীরের পাঠে দৃষ্টান্ত মানুষকে দেখায় তাদের নিজেদের আমলের শেষ পরিণতি। সা'দীর পাঠে প্রত্যেক দলকে দেওয়া হয়েছে এমন বর্ণনা, যা দিয়ে তাকে চেনা যায়। বর্ণনা হলো নিজেকে মেপে দেখার জিনিস। অন্যকে পেটানোর লাঠি বানালে আয়াতের অর্থ উল্টে যায়। কারণ ৪৭:৩ আয়াত যে অনুসরণের কথা বলে, বাতিলের হোক বা হকের, তা প্রত্যেক পাঠক নিজেই করে। আর ইবন কাসীর যে প্রত্যাবর্তনের কথা বলেন, তার আগে সে নিজেই তা বদলাতেও পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "May Allah Set Right Your State",
          "bn": "আল্লাহ আপনার অবস্থা শুধরে দিন"
        },
        "p": [
          {
            "en": "The reward in 47:2, aslaha balahum, comes back in 47:5 for those killed in Allah's way: He will guide them and set right their bal. Ibn Kathir, commenting on the group 47:1 to 47:3, reports the early glosses: Ibn Abbas (RA), their matter; Mujahid, their affair; Qatadah and Ibn Zayd, their condition; and he says these are similar in meaning. Ma'arif al-Qur'an says bal is used for a person's state of affairs and also for the heart, that here it can carry both, and that setting the heart right leads to setting a person's works right.",
            "bn": "৪৭:২ আয়াতের প্রতিদান, আসলাহা বালাহুম, ৪৭:৫ আয়াতে ফিরে আসে আল্লাহর পথে নিহতদের জন্য: তিনি তাদের পথ দেখাবেন আর তাদের বাল শুধরে দেবেন। ৪৭:১ থেকে ৪৭:৩ আয়াতগুচ্ছের আলোচনায় ইবন কাসীর পূর্বসূরিদের ব্যাখ্যা উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেছেন, তাদের বিষয়। মুজাহিদ বলেছেন, তাদের ব্যাপার। কাতাদা ও ইবন যায়দ বলেছেন, তাদের অবস্থা। ইবন কাসীরের মতে এগুলোর অর্থ কাছাকাছি। মাআরিফুল কুরআন বলে, বাল শব্দটি কখনো জীবনের অবস্থা বোঝায়, কখনো অন্তর। এখানে দুটোই হতে পারে, আর অন্তর ঠিক হলে আমলও ঠিক হয়ে যায়।"
          },
          {
            "en": "Ibn Kathir also mentions the phrase in the reply to a person who sneezes. Al-Bukhari (6224) records from Abu Hurayrah (RA) that the Prophet ﷺ said: if anyone of you sneezes, let him say al-hamdu lillah, and let his brother or his companion say to him yarhamuka Allah; and when he says to him yarhamuka Allah, let him say yahdikumu Allahu wa yuslihu balakum, may Allah guide you and set right your state. The narration does not mention this verse, and no tafsir fetched here attaches a hadith to 47:3 itself.",
            "bn": "ইবন কাসীর হাঁচির জবাবে বলা কথাটিও উল্লেখ করেন। বুখারী (৬২২৪) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: তোমাদের কেউ হাঁচি দিলে সে যেন বলে, আলহামদু লিল্লাহ। আর তার ভাই বা সঙ্গী যেন তাকে বলে, ইয়ারহামুকাল্লাহ। সে যখন তাকে ইয়ারহামুকাল্লাহ বলবে, তখন হাঁচিদাতা যেন বলে, ইয়াহদীকুমুল্লাহু ওয়া ইউসলিহু বালাকুম, আল্লাহ আপনাকে হিদায়াত দিন আর আপনার অবস্থা শুধরে দিন। এই বর্ণনায় আয়াতটির উল্লেখ নেই। আর এখানে দেখা কোনো তাফসীর ৪৭:৩ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Checking What I Follow",
          "bn": "কার পেছনে চলছি, যাচাই"
        },
        "p": [
          {
            "en": "The verse lets a reader ask the question without accusing anyone: what do I follow? At-Tabari's reading of falsehood as one who is obeyed, and al-Qurtubi's reading of it as shirk, both make the question practical. Whose voice moves me, and to whom do I turn in worship? The truth, by the glosses gathered above, has an address: the Messenger ﷺ and what he brought, the Qur'an, tawhid and faith. What I follow can be checked against that address, and at-Tabari's phrase for it is light and proof.",
            "bn": "আয়াতটি পাঠককে কাউকে দোষ না দিয়েই প্রশ্নটা করার সুযোগ দেয়: আমি কার পেছনে চলছি? তাবারী বাতিলকে পড়েন এমন কেউ হিসেবে যার কথা মানা হয়, আর কুরতুবী পড়েন শিরক হিসেবে। দুই পাঠই প্রশ্নটিকে হাতে-কলমে নিয়ে আসে। কার কথায় আমি নড়ি? ইবাদতে আমি কার দিকে মুখ ফেরাই? উপরে জড়ো করা ব্যাখ্যা অনুযায়ী হকের একটা ঠিকানা আছে: রাসূল ﷺ ও তিনি যা এনেছেন, কুরআন, তাওহীদ আর ঈমান। আমি যার অনুসরণ করছি, তাকে এই ঠিকানার সঙ্গে মিলিয়ে দেখা যায়। তাবারী এর নাম দিয়েছেন নূর ও প্রমাণ।"
          },
          {
            "en": "The outcomes are worth weighing in the order the surah gives them. Deeds can be done, many of them, and still be sent astray, as 47:1 says and as 25:23, cited by Ibn Kathir, pictures in scattered dust. The believers of 47:2 are not promised a record without faults; they are promised that their misdeeds are wiped away and their state set right. The likenesses are set out now, in this verse, while the following can still be changed and the return has not yet come.",
            "bn": "পরিণামগুলো সূরা যে ক্রমে দিয়েছে, সেই ক্রমেই ভেবে দেখার মতো। আমল করা যায়, অনেক আমল, তবু তা পথ হারাতে পারে। ৪৭:১ আয়াত সে কথাই বলে, আর ইবন কাসীরের উদ্ধৃত ২৫:২৩ আয়াত তার ছবি আঁকে বিক্ষিপ্ত ধূলিকণায়। ৪৭:২ আয়াতের মুমিনদের নির্ভুল আমলনামার প্রতিশ্রুতি দেওয়া হয়নি। প্রতিশ্রুতি হলো, তাদের গুনাহ মুছে দেওয়া হবে আর তাদের অবস্থা শুধরে দেওয়া হবে। দৃষ্টান্তগুলো তুলে ধরা হয়েছে এখনই, এই আয়াতে, যখন অনুসরণের পথ বদলানো যায় আর প্রত্যাবর্তনের দিন এখনো আসেনি।"
          }
        ]
      }
    ]
  },
  "47:4": {
    "sections": [
      {
        "h": {
          "en": "When the Two Armies Meet",
          "bn": "দুই বাহিনী যখন মুখোমুখি"
        },
        "p": [
          {
            "en": "The surah opens with two groups: in 47:1 those who disbelieve and bar others from Allah's way, and in 47:2 and 47:3 those who believe. Al-Qurtubi says that once the two were set apart, the command to fight came. The verse begins fa-idha laqitum, so when you meet. At-Tabari glosses those who disbelieve as those of the people of war; as-Sa'di reads the meeting as in war and fighting, and the Muyassar places it on the fields of battle.",
            "bn": "সূরার শুরু দুই দলকে নিয়ে। ৪৭:১ আয়াতে আছে তারা, যারা কুফরি করে আর মানুষকে আল্লাহর পথ থেকে ফিরিয়ে রাখে। ৪৭:২ ও ৪৭:৩ আয়াতে আছে তারা, যারা ঈমান আনে। কুরতুবী বলেন, দুই দলকে আলাদা করে দেখানোর পরই লড়াইয়ের নির্দেশ এসেছে। আয়াতের শুরু ফা-ইযা লাকীতুম দিয়ে: অতএব যখন তোমরা মুখোমুখি হও। তাবারীর ব্যাখ্যায় 'যারা কুফরি করেছে' মানে যুদ্ধরত পক্ষের লোকেরা। সা'দী এই সাক্ষাৎকে বলেন যুদ্ধ ও লড়াইয়ের সাক্ষাৎ, আর মুয়াসসার একে রাখে রণক্ষেত্রে।"
          },
          {
            "en": "Who is meant? Al-Qurtubi reports Ibn Abbas (RA): the idol-worshipping polytheists. A wider view, which he cites from al-Mawardi and which Ibn al-'Arabi preferred, takes in anyone of another religion, but only if he has neither covenant nor protection. Who decides what follows? At-Tabari places the choice with the Messenger ﷺ and those who took charge of the community's affairs after him; Ibn Kathir and al-Baghawi speak of the imam. As-Sa'di adds that every situation has its ruling: where there is no war, there is no killing and no capture.",
            "bn": "কাদের কথা বলা হচ্ছে? কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: মূর্তিপূজারী মুশরিকরা। আরেকটু বিস্তৃত মত তিনি মাওয়ারদী থেকে উদ্ধৃত করেন, যা ইবনুল আরাবী পছন্দ করেছেন। সে মতে অন্য যেকোনো ধর্মের লোক এর আওতায় পড়ে, তবে শর্ত হলো তার সঙ্গে কোনো চুক্তি বা নিরাপত্তার অঙ্গীকার থাকবে না। এরপর কী হবে, সে সিদ্ধান্ত কার? তাবারী এই এখতিয়ার দেন রাসূল ﷺ এবং তাঁর পরে যারা উম্মাহর দায়িত্ব নিয়েছেন তাদের হাতে। ইবন কাসীর ও বাগাভী বলেন ইমামের কথা। সা'দী যোগ করেন, প্রতিটি অবস্থার আলাদা বিধান। যেখানে যুদ্ধ নেই, সেখানে হত্যাও নেই, বন্দি করাও নেই।"
          },
          {
            "en": "That last sentence deserves to be heard plainly. Fa-idha laqitum describes an encounter in war, fought under the authority the sources name, and not a general posture towards people of another faith. The verse licenses nothing against any living person or community, and no individual or group may take it into their own hands. What follows reports what the commentators wrote about a battlefield and its captives, in their words and under their names, without a ruling in this article's voice.",
            "bn": "শেষ কথাটা স্পষ্ট করে শোনা দরকার। ফা-ইযা লাকীতুম বলছে যুদ্ধে মুখোমুখি হওয়ার কথা, আর সে যুদ্ধ লড়া হয় সূত্রগুলোর বলা কর্তৃত্বের অধীনে। ভিন্ন বিশ্বাসের মানুষের সঙ্গে সাধারণভাবে কেমন আচরণ হবে, সে কথা এখানে নেই। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, আর কোনো ব্যক্তি বা দল নিজ হাতে এর প্রয়োগ তুলে নিতে পারে না। সামনে যা আছে, তা রণক্ষেত্র আর বন্দিদের নিয়ে তাফসীরকারেরা যা লিখেছেন তার বিবরণ, তাঁদের নামে ও তাঁদের ভাষায়। এ লেখা নিজে থেকে কোনো ফতোয়া দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Necks, Then Bonds",
          "bn": "আঘাত, তারপর বাঁধন"
        },
        "p": [
          {
            "en": "Fa-darba r-riqab: then striking of the necks. Al-Qurtubi gives az-Zajjaj's reading, strike the necks a striking, and says the necks are named because killing in battle mostly comes that way. He adds why the verse did not simply say kill them: the expression carries a severity the plain word lacks. Hatta idha athkhantumuhum: until, when you have overcome them. Al-Qurtubi takes it as having killed many, and points back to 8:67; al-Baghawi has pressing hard in the fighting and overpowering them.",
            "bn": "ফা-দারবার রিকাব: তখন ঘাড়ে আঘাত। কুরতুবী যাজ্জাজের ব্যাখ্যা আনেন: ঘাড়ে আঘাত হানো। ঘাড়ের কথা আলাদা করে বলার কারণ, তাঁর মতে, যুদ্ধে প্রাণহানি বেশিরভাগ সেখানেই ঘটে। আয়াত কেন সোজা 'তাদের হত্যা করো' বলেনি, সে প্রশ্নের জবাবও তিনি দেন: এ শব্দবন্ধে যে কঠোরতা আছে, সাধারণ শব্দে তা নেই। হাত্তা ইযা আসখানতুমূহুম: অবশেষে যখন তাদের কাবু করে ফেলো। কুরতুবী এর অর্থ করেন অনেককে হত্যা করা, আর ৮:৬৭ আয়াতের দিকে ইঙ্গিত করেন। বাগাভীর ব্যাখ্যায় এর মানে লড়াইয়ে চূড়ান্ত চাপ দিয়ে তাদের পরাভূত করা।"
          },
          {
            "en": "At-Tabari reads it as overcoming them and subduing those whose necks were not struck, so that they become captives in your hands. The Muyassar has weakening them and breaking their strength. Then fa-shuddu l-wathaq, make the bond fast. As-Sa'di glosses al-wathaq as the tie, and calls the binding a precaution once taking captives is judged the better course. Al-Qurtubi says it is so they do not slip away; at-Tabari, so that they cannot kill you and flee.",
            "bn": "তাবারীর মতে এর মানে তাদের উপর জয়ী হওয়া, আর যাদের ঘাড়ে আঘাত পড়েনি তাদের কাবু করা, যাতে তারা তোমাদের হাতে বন্দি হয়। মুয়াসসার বলে, তাদের দুর্বল করে দেওয়া আর শক্তি ভেঙে দেওয়া। এরপর ফা-শুদ্দুল ওয়াসাক: বাঁধন শক্ত করো। সা'দী আল-ওয়াসাকের অর্থ বলেন রশি বা বাঁধন। বন্দি করাই যখন ভালো পথ বলে মনে হয়, তখন এই বাঁধনকে তিনি বলেন সতর্কতা। কুরতুবী বলেন, যাতে তারা ফসকে না যায়। তাবারী বলেন, যাতে তারা তোমাদের হত্যা করে পালিয়ে যেতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour, or a Ransom",
          "bn": "অনুগ্রহ, নয়তো মুক্তিপণ"
        },
        "p": [
          {
            "en": "Fa-imma mannan ba'du wa imma fida'an: then either a favour afterwards, or a ransom. At-Tabari, al-Qurtubi and al-Baghawi agree that mann is setting the captive free with no compensation. For ransom, as-Sa'di describes captives buying themselves, or being bought back by their own people with wealth, or being exchanged for a Muslim captive. Al-Qurtubi notes that killing goes unmentioned here because the head of the verse already stated it.",
            "bn": "ফা-ইম্মা মান্নান বা'দু ওয়া ইম্মা ফিদাআ: তারপর হয় অনুগ্রহ, নয়তো মুক্তিপণ। তাবারী, কুরতুবী ও বাগাভী একমত, মান্ন মানে কোনো বিনিময় ছাড়াই বন্দিকে মুক্ত করে দেওয়া। মুক্তিপণের রূপ সা'দী এভাবে বলেন: বন্দি নিজেই অর্থ দিয়ে নিজেকে ছাড়িয়ে নেবে, কিংবা তার লোকেরা অর্থ দিয়ে তাকে ছাড়িয়ে নেবে, কিংবা তার বদলে কোনো মুসলিম বন্দি ফেরত আসবে। কুরতুবী বলেন, হত্যার কথা এখানে আসেনি, কারণ আয়াতের শুরুতেই তা বলা হয়ে গেছে।"
          },
          {
            "en": "When was this said? Ibn Kathir writes that the verse appears to have come after Badr, when Allah reproached the believers in 8:67 and 8:68 for taking many captives for ransom. Ma'arif al-Qur'an, citing Tafsir Mazhari, takes the same order: the stern Anfal verses came first, and this later verse permits both release and ransom. It reports Ibn Abbas (RA) saying the Muslims were few at Badr, and al-Baghawi gives his words: when the Muslims grew many and their power was firm, Allah revealed this about captives.",
            "bn": "কথাটা কখন বলা হয়েছিল? ইবন কাসীর লেখেন, বাহ্যত আয়াতটি বদরের পরে নাজিল হয়েছে। তখন ৮:৬৭ ও ৮:৬৮ আয়াতে আল্লাহ মুমিনদের তিরস্কার করেছিলেন, কারণ তাঁরা মুক্তিপণের আশায় অনেক বন্দি ধরেছিলেন। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে একই ক্রম ধরে: আনফালের কঠোর আয়াতগুলো আগে এসেছে, আর পরে আসা এ আয়াত মুক্তি ও মুক্তিপণ দুটোরই অনুমতি দেয়। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ)-এর কথা আনে যে বদরের দিন মুসলিমরা সংখ্যায় কম ছিলেন। বাগাভী তাঁর কথাটি উদ্ধৃত করেন: মুসলিমরা যখন সংখ্যায় বেড়ে গেলেন আর তাঁদের শক্তি দৃঢ় হলো, তখন আল্লাহ বন্দিদের ব্যাপারে এ আয়াত নাজিল করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Still in Force",
          "bn": "রহিত, নাকি এখনো বহাল"
        },
        "p": [
          {
            "en": "The scholars genuinely divided here; al-Qurtubi counts five positions. A first group held that the choice of release and ransom was abrogated by fa-qtulu l-mushrikina haythu wajadtumuhum, kill the polytheists wherever you find them, in 9:5, or by 8:57. At-Tabari gives this from Ibn Jurayj, as-Suddi, ad-Dahhak and Qatada, and, through al-'Awfi, from Ibn Abbas (RA). Al-Qurtubi adds Mujahid, and calls abrogation the well-known position of Abu Hanifa, for fear the released would return to fight. Al-Baghawi places al-Awza'i and the people of opinion in this group.",
            "bn": "এখানে আলিমদের মধ্যে সত্যিকারের মতভেদ আছে, কুরতুবী পাঁচটি মত গুনে দেখান। প্রথম দলের মতে মুক্তি ও মুক্তিপণের এই এখতিয়ার রহিত হয়ে গেছে ৯:৫ আয়াতের ফাকতুলুল মুশরিকীনা হাইসু ওয়াজাদতুমূহুম দিয়ে, অর্থাৎ মুশরিকদের যেখানে পাও হত্যা করো, অথবা ৮:৫৭ আয়াত দিয়ে। তাবারী এ মত আনেন ইবন জুরাইজ, সুদ্দী, দাহহাক ও কাতাদা থেকে। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকেও আনেন। কুরতুবী এর সঙ্গে মুজাহিদকে যোগ করেন, আর বলেন, আবু হানীফার প্রসিদ্ধ মতও রহিত হওয়ার পক্ষে, কারণ আশঙ্কা ছিল মুক্তিপ্রাপ্তরা আবার যুদ্ধে ফিরবে। বাগাভী আওযাঈ ও আসহাবুর রায়কে এই দলে রাখেন।"
          },
          {
            "en": "Others reversed it. Al-Qurtubi reports ad-Dahhak, in another narration, saying this verse abrogated 9:5, and Ata' saying the captive is not killed but released or ransomed. Al-Hasan disliked killing a captive and, in al-Qurtubi's account, allowed release, ransom or enslavement, but not killing. At-Tabari records Ibn Umar (RA) refusing when al-Hajjaj handed him a captive to kill: we were not commanded this, and he recited the verse. Ibn al-'Arabi, quoted by al-Qurtubi, answers that the Prophet ﷺ both said and did it, and suggests Ibn Umar disliked it from al-Hajjaj's hand.",
            "bn": "অন্যরা বিষয়টা উল্টে দেখেন। কুরতুবী দাহহাকের আরেকটি বর্ণনা আনেন, যাতে তিনি বলেন, এ আয়াতই ৯:৫ আয়াতকে রহিত করেছে। আতা বলেন, বন্দিকে হত্যা করা হবে না, বরং অনুগ্রহ করে ছেড়ে দেওয়া হবে বা মুক্তিপণ নেওয়া হবে। হাসান বন্দি হত্যা অপছন্দ করতেন। কুরতুবীর বর্ণনায় তিনি মুক্তি, মুক্তিপণ বা দাস বানানোর অনুমতি দিতেন, হত্যার নয়। তাবারী লেখেন, হাজ্জাজ ইবন উমর (রাঃ)-এর হাতে এক বন্দিকে হত্যার জন্য তুলে দিলে তিনি অস্বীকার করেন। বলেন, আমাদের এর নির্দেশ দেওয়া হয়নি, তারপর আয়াতটি তিলাওয়াত করেন। কুরতুবী ইবনুল আরাবীর জবাব উদ্ধৃত করেন: নবী ﷺ নিজে এ কথা বলেছেন এবং করেছেনও। তাঁর ধারণা, ইবন উমর কাজটা হাজ্জাজের হাত থেকে নিতে অপছন্দ করেছিলেন।"
          },
          {
            "en": "The largest group held the verse in force, with the leader's choice open. Al-Qurtubi gives this from Ibn Abbas (RA) through 'Ali ibn Abi Talha, and from Ibn Umar, al-Hasan, Ata', Malik, ash-Shafi'i, ath-Thawri, al-Awza'i and Abu 'Ubayd, and prefers it, citing the practice of the Prophet ﷺ and the rightly guided caliphs. So al-Awza'i appears in both camps, depending on the commentator. At-Tabari reaches the same result: not abrogated, with killing still among the options from another verse. Ibn Kathir reports ash-Shafi'i adding enslavement, and Ma'arif al-Qur'an a second, permissive narration from Abu Hanifa.",
            "bn": "সবচেয়ে বড় দলের মতে আয়াতটি বহাল, আর নেতার এখতিয়ার খোলা। কুরতুবী এ মত আনেন ইবন আব্বাস (রাঃ) থেকে আলী ইবন আবী তালহার সূত্রে, আর ইবন উমর, হাসান, আতা, মালিক, শাফিঈ, সাওরী, আওযাঈ ও আবু উবাইদ থেকে। তিনি নিজেও এ মতটিই পছন্দ করেন, দলিল হিসেবে আনেন নবী ﷺ ও খুলাফায়ে রাশেদীনের আমল। ফলে আওযাঈর নাম দুই দলেই পাওয়া যায়; কোন দলে, তা নির্ভর করে কোন তাফসীরকারের বর্ণনা পড়ছেন তার উপর। তাবারীও একই সিদ্ধান্তে পৌঁছান: আয়াত রহিত নয়, আর অন্য আয়াতের ভিত্তিতে হত্যাও এখতিয়ারের মধ্যে থাকে। ইবন কাসীর জানান, শাফিঈ এর সঙ্গে দাস বানানোকেও যোগ করেছেন। মাআরিফুল কুরআন আবু হানীফা থেকে অনুমতির পক্ষে দ্বিতীয় একটি বর্ণনার কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Captive at the Pillar",
          "bn": "খুঁটিতে বাঁধা এক বন্দি"
        },
        "p": [
          {
            "en": "Al-Baghawi attaches one report to the verse, through al-Bukhari's own chain, and at-Tabari and al-Qurtubi name the same man among the captives the Prophet ﷺ released. It is in Sahih al-Bukhari, number 4372, a collection al-Bukhari restricted to reports he judged sound. Abu Hurayra (RA) said: The Prophet ﷺ sent horsemen towards Najd, and they brought a man of Banu Hanifa called Thumama ibn Uthal, and tied him to a pillar of the mosque. The Prophet ﷺ came out to him and said: What do you have, Thumama? He said: I have good, Muhammad.",
            "bn": "বাগাভী আয়াতের সঙ্গে একটি হাদিস জুড়ে দেন, বুখারীর নিজের সনদে। নবী ﷺ যে বন্দিদের মুক্তি দিয়েছিলেন, তাবারী ও কুরতুবীও তাদের মধ্যে এই মানুষটির নাম নেন। হাদিসটি সহীহ বুখারীতে আছে, নম্বর ৪৩৭২। বুখারী তাঁর এ সংকলনে কেবল সেসব বর্ণনাই রেখেছেন, যেগুলো তাঁর বিচারে সহীহ। আবু হুরায়রা (রাঃ) বলেন: নবী ﷺ নজদের দিকে একদল অশ্বারোহী পাঠালেন। তারা বনু হানীফার এক লোককে ধরে আনল, নাম সুমামা ইবন উসাল। তারা তাকে মসজিদের একটি খুঁটির সঙ্গে বেঁধে রাখল। নবী ﷺ বেরিয়ে তার কাছে এলেন এবং বললেন: সুমামা, তোমার কাছে কী আছে? সে বলল: হে মুহাম্মাদ, আমার কাছে কল্যাণই আছে।"
          },
          {
            "en": "If you kill me, you kill a man of blood; if you show favour, you show favour to one who is grateful; and if you want wealth, then ask of it whatever you wish. Then came the next day, and he said to him: What do you have, Thumama? He said: What I told you: if you show favour, you show favour to one who is grateful. He left him until the day after, and said: What do you have, Thumama? He said: I have what I told you. He said: Release Thumama. He went to some palms near the mosque, bathed, then entered the mosque and said:",
            "bn": "যদি আমাকে হত্যা করেন, তবে রক্তের দায় আছে এমন একজনকেই হত্যা করবেন। যদি অনুগ্রহ করেন, তবে একজন কৃতজ্ঞ মানুষের প্রতি অনুগ্রহ করবেন। আর যদি সম্পদ চান, তবে যা ইচ্ছা চেয়ে নিন। পরের দিন এলে তিনি আবার বললেন: সুমামা, তোমার কাছে কী আছে? সে বলল: যা আপনাকে বলেছি তা-ই। যদি অনুগ্রহ করেন, তবে একজন কৃতজ্ঞ মানুষের প্রতি অনুগ্রহ করবেন। তিনি তাকে তার পরের দিন পর্যন্ত রেখে দিলেন, তারপর বললেন: সুমামা, তোমার কাছে কী আছে? সে বলল: আমার কাছে তা-ই আছে, যা আপনাকে বলেছি। তিনি বললেন: সুমামাকে ছেড়ে দাও। সে মসজিদের কাছের খেজুর বাগানে গেল, গোসল করল, তারপর মসজিদে ঢুকে বলল:"
          },
          {
            "en": "I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah. Muhammad, by Allah, there was no face on earth more hateful to me than yours, and now your face has become the most beloved of faces to me. By Allah, there was no religion more hateful to me than yours, and now your religion has become the most beloved religion to me. By Allah, there was no land more hateful to me than yours, and now your land is the most beloved of lands to me.",
            "bn": "আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো ইলাহ নেই, আর সাক্ষ্য দিচ্ছি, মুহাম্মাদ আল্লাহর রাসূল। হে মুহাম্মাদ, আল্লাহর কসম, পৃথিবীর বুকে আপনার চেহারার চেয়ে অপছন্দের কোনো চেহারা আমার কাছে ছিল না। আর এখন আপনার চেহারাই আমার কাছে সবচেয়ে প্রিয়। আল্লাহর কসম, আপনার দীনের চেয়ে অপছন্দের কোনো দীন আমার কাছে ছিল না। আর এখন আপনার দীনই আমার কাছে সবচেয়ে প্রিয়। আল্লাহর কসম, আপনার শহরের চেয়ে অপছন্দের কোনো শহর আমার কাছে ছিল না। আর এখন আপনার শহরই আমার কাছে সবচেয়ে প্রিয়।"
          },
          {
            "en": "Your horsemen took me while I intended 'umrah; what do you think? The Messenger of Allah ﷺ gave him glad tidings and told him to perform 'umrah. When he reached Makkah, someone said to him: Have you deserted your religion? He said: No, but I have accepted Islam with Muhammad, the Messenger of Allah ﷺ. And no, by Allah, not a grain of wheat will come to you from al-Yamamah until the Prophet ﷺ gives leave for it. Ibn Kathir cites Thumama's three sentences for allowing the leader to kill; at-Tabari and al-Qurtubi cite the release as mann.",
            "bn": "আপনার অশ্বারোহীরা আমাকে ধরেছে, তখন আমি উমরা করতে যাচ্ছিলাম। এখন আপনার কী মত? রাসূলুল্লাহ ﷺ তাকে সুসংবাদ দিলেন এবং উমরা করতে বললেন। সে মক্কায় পৌঁছালে কেউ তাকে বলল: তুমি কি ধর্ম ছেড়ে দিলে? সে বলল: না, বরং আমি আল্লাহর রাসূল মুহাম্মাদ ﷺ-এর সঙ্গে ইসলাম গ্রহণ করেছি। আল্লাহর কসম, নবী ﷺ অনুমতি না দেওয়া পর্যন্ত ইয়ামামা থেকে গমের একটি দানাও তোমাদের কাছে আসবে না। ইবন কাসীর সুমামার ওই তিনটি বাক্য দিয়ে দেখান যে নেতা হত্যাও করতে পারেন। তাবারী ও কুরতুবী তার মুক্তিকে মান্নের উদাহরণ হিসেবে আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Until War Sets Down Its Load",
          "bn": "যতক্ষণ না যুদ্ধ বোঝা নামায়"
        },
        "p": [
          {
            "en": "Hatta tada'a l-harbu awzaraha: until the war lays down its burdens. Al-Baghawi explains wizr as what a person carries, so weapons are called awzar because they are borne; the sense is until the people of war put down their arms and stop fighting. Al-Qurtubi gives the same, with arms laid down through defeat or truce. Al-Baghawi reports al-Kalbi: until they accept Islam or make peace; and al-Farra': until none remain but a Muslim or one at peace. As-Sa'di reads it as until no war remains.",
            "bn": "হাত্তা তাদাআল হারবু আওযারাহা: যতক্ষণ না যুদ্ধ তার বোঝা নামিয়ে রাখে। বাগাভী বলেন, ভিযর হলো মানুষ যা বহন করে। অস্ত্রকে আওযার বলা হয়, কারণ তা বয়ে বেড়াতে হয়। অর্থ দাঁড়ায়: যুদ্ধরত লোকেরা অস্ত্র নামিয়ে রাখবে আর লড়াই থেকে বিরত হবে। কুরতুবীও একই কথা বলেন: পরাজয় বা সন্ধির ফলে অস্ত্র নামিয়ে রাখা। বাগাভী কালবীর কথা আনেন: যতক্ষণ না তারা ইসলাম গ্রহণ করে বা সন্ধি করে। আর ফাররার কথা: মুসলিম বা সন্ধিতে থাকা মানুষ ছাড়া আর কেউ বাকি না থাকা পর্যন্ত। সা'দীর ব্যাখ্যায়: যুদ্ধের আর কিছুই বাকি না থাকা পর্যন্ত।"
          },
          {
            "en": "Others read the phrase as reaching further. Mujahid said, in Ibn Kathir's wording, until 'Isa son of Maryam (AS) descends; at-Tabari's longer report from him has every Jew, Christian and follower of a religion accepting Islam and enmity leaving all things, and al-Qurtubi gives the same from Mujahid and Sa'id ibn Jubayr. Qatada, in at-Tabari and Ibn Kathir, said until no shirk remains, which Ibn Kathir likens to 2:193. At-Tabari's own reading takes the awzar as the sins of those at war, laid down when they repent and believe.",
            "bn": "অন্যদের মতে কথাটির পরিধি আরও দূর পর্যন্ত। ইবন কাসীরের ভাষায় মুজাহিদ বলেছেন: যতক্ষণ না ঈসা ইবন মারইয়াম (আঃ) অবতরণ করেন। তাবারী মুজাহিদ থেকে আরও দীর্ঘ বর্ণনা আনেন: প্রত্যেক ইহুদি, খ্রিস্টান ও অন্য ধর্মের অনুসারী ইসলাম গ্রহণ করবে, আর সব কিছু থেকে শত্রুতা দূর হয়ে যাবে। কুরতুবীও মুজাহিদ ও সাঈদ ইবন জুবাইর থেকে একই কথা আনেন। তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদা বলেছেন: শিরক আর বাকি না থাকা পর্যন্ত। ইবন কাসীর একে ২:১৯৩ আয়াতের সঙ্গে তুলনা করেন। তাবারীর নিজের ব্যাখ্যায় আওযার মানে যুদ্ধরত লোকদের গুনাহ, যা তারা নামিয়ে রাখে তওবা করে ঈমান আনার মাধ্যমে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Could Have Won Alone",
          "bn": "চাইলে তিনি একাই জিততেন"
        },
        "p": [
          {
            "en": "Dhalika, wa law yasha'u llahu la-ntasara minhum: so it is; had Allah willed, He would have exacted retribution from them Himself. Al-Qurtubi says this means destroying them without fighting, and reports Ibn Abbas (RA): with an army of angels. Wa lakin li-yabluwa ba'dakum bi-ba'd: but to test some of you by means of others. At-Tabari says He tests the believers by them, to make known who strives and who is patient, and tests them by the believers, so that some take heed and turn to the truth.",
            "bn": "যালিকা, ওয়া লাও ইয়াশাউল্লাহু লানতাসারা মিনহুম: বিষয়টা এমনই। আল্লাহ চাইলে নিজেই তাদের থেকে প্রতিশোধ নিতেন। কুরতুবী বলেন, এর মানে লড়াই ছাড়াই তাদের ধ্বংস করে দেওয়া, আর ইবন আব্বাস (রাঃ)-এর কথা আনেন: ফেরেশতাদের এক বাহিনী দিয়ে। ওয়া লাকিন লিইয়াবলুওয়া বা'দাকুম বিবা'দ: কিন্তু তিনি তোমাদের একদলকে আরেক দল দিয়ে পরীক্ষা করতে চান। তাবারী বলেন, তিনি তাদের দিয়ে মুমিনদের পরীক্ষা করেন, যাতে জানা যায় কে জিহাদ করে আর কে সবর করে। আবার মুমিনদের দিয়ে তাদের পরীক্ষা করেন, যাতে তাদের কেউ কেউ শিক্ষা নিয়ে সত্যের দিকে ফেরে।"
          },
          {
            "en": "As-Sa'di gives the sharpest reason. Through such testing the truthful is told apart from the liar, and whoever believes comes to believe with insight, not with a faith built on following whoever wins, which he calls very weak and hardly able to last through trials. Ma'arif al-Qur'an adds that earlier nations were struck by calamities that took men, women and children alike, while in war fought by its rules women and children are kept safe.",
            "bn": "সবচেয়ে ধারালো কারণটা দেন সা'দী। এমন পরীক্ষার মধ্য দিয়ে সত্যবাদী আর মিথ্যাবাদী আলাদা হয়ে যায়। আর যে ঈমান আনে, সে আনে বুঝে-শুনে, জয়ী পক্ষের পেছনে চলার উপর গড়া ঈমান নিয়ে নয়। এমন ঈমানকে তিনি বলেন খুবই দুর্বল, বিপদ-আপদের সময় তা টিকে থাকে না বললেই চলে। মাআরিফুল কুরআন যোগ করে, আগের জাতিগুলোর উপর এমন বিপর্যয় এসেছিল যা পুরুষ, নারী ও শিশু সবাইকে নিয়ে গেছে। অথচ নিয়ম মেনে লড়া যুদ্ধে নারী ও শিশুরা নিরাপদ থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds That Are Never Lost",
          "bn": "যে আমল কখনো হারায় না"
        },
        "p": [
          {
            "en": "The verse closes on those who fall: wa-lladhina qutilu fi sabili llah, those who are killed in Allah's way. At-Tabari names the readings. Most readers of the Hijaz and Kufa read qātalū, with an alif, those who fought, which he prefers, while granting every reading a sense; Abu 'Amr read qutilu, those who were killed, al-Hasan quttilu, and al-Jahdari qatalū, without the alif, those who killed. Al-Baghawi says the people of Basra and Hafs read qutilu, the reading of the Arabic shown with this verse. Qatada said, in a report opened with it was mentioned to us, that the verse came down at Uhud.",
            "bn": "আয়াত শেষ হয় যারা প্রাণ দিয়েছেন তাদের কথায়: ওয়াল্লাযীনা কুতিলু ফী সাবীলিল্লাহ, যারা আল্লাহর পথে নিহত হয়েছে। তাবারী কিরাআতগুলোর নাম বলেন। হিজায ও কুফার অধিকাংশ কারী পড়েছেন কা-তালূ (আলিফসহ), অর্থাৎ যারা লড়াই করেছে। তিনি এটিকেই অগ্রাধিকার দেন, তবে মানেন যে প্রতিটি কিরাআতেরই অর্থ আছে। আবু আমর পড়েছেন কুতিলু, যারা নিহত হয়েছে। হাসান পড়েছেন কুত্তিলু, আর জাহদারী কাতালূ (আলিফ ছাড়া), যারা হত্যা করেছে। বাগাভী বলেন, বসরার কারীরা ও হাফস পড়েছেন কুতিলু, আর এ আয়াতের সঙ্গে দেওয়া আরবি পাঠ সেটাই। কাতাদার একটি বর্ণনা শুরু হয় 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে। তাতে তিনি জানান, আয়াতটি উহুদের দিন নাজিল হয়েছিল।"
          },
          {
            "en": "Fa-lan yudilla a'malahum: He will never let their deeds go astray. The words answer 47:1, where the deeds of those who barred others from Allah's way were sent astray, and at-Tabari and Ma'arif al-Qur'an both draw that contrast. Ibn Kathir says Allah will rather multiply them; as-Sa'di, that He accepts them and shows their fruit in both worlds, and he describes the people meant as those who fought whom they were commanded to fight, so that Allah's word is highest. The promise is tied to that description and that setting, and to no cause anyone chooses for himself.",
            "bn": "ফালান ইউদিল্লা আ'মালাহুম: তিনি কখনো তাদের আমল বিফলে যেতে দেবেন না। কথাটা ৪৭:১ আয়াতের জবাব। সেখানে বলা আছে, যারা মানুষকে আল্লাহর পথে বাধা দিত, তাদের আমল বিফল করে দেওয়া হয়েছে। তাবারী ও মাআরিফুল কুরআন দুটোই এই বৈপরীত্য দেখান। ইবন কাসীর বলেন, আল্লাহ বরং সেগুলো বহুগুণ বাড়িয়ে দেবেন। সা'দী বলেন, তিনি সেগুলো কবুল করেন, আর দুনিয়া ও আখিরাতে তার ফল প্রকাশ করেন। কাদের কথা বলা হচ্ছে, তাও তিনি স্পষ্ট করেন: যাদের সঙ্গে লড়ার নির্দেশ এসেছিল, তারা তাদের সঙ্গেই লড়েছে, যাতে আল্লাহর কালিমা সমুন্নত থাকে। প্রতিশ্রুতিটা বাঁধা সেই বিবরণ আর সেই প্রেক্ষাপটের সঙ্গে। কেউ নিজে যে লক্ষ্য বেছে নেয়, তার সঙ্গে নয়।"
          }
        ]
      }
    ]
  },
  "47:6": {
    "sections": [
      {
        "h": {
          "en": "Four Words That Close a Promise",
          "bn": "চার শব্দে প্রতিশ্রুতির সমাপ্তি"
        },
        "p": [
          {
            "en": "The verse finishes a sentence that began at the end of 47:4. Those killed in Allah's way, it said there, will never have their deeds sent astray. Then 47:5: sayahdihim wa-yuslihu balahum, He will guide them and set right their state. Then four Arabic words: wa-yudkhiluhumu l-jannata 'arrafaha lahum, and He will admit them to the Garden, which He has made known to them. Ma'arif al-Qur'an counts this as the third of the gifts promised to them in the passage, before 47:7 turns to address the believers.",
            "bn": "আয়াতটি এমন এক বাক্য শেষ করে, যার শুরু ৪৭:৪ আয়াতের শেষ অংশে। সেখানে বলা হয়েছে, যারা আল্লাহর পথে নিহত হয়েছে, তিনি কখনো তাদের আমল বিফলে যেতে দেবেন না। তারপর ৪৭:৫: সাইয়াহদীহিম ওয়া ইউসলিহু বা-লাহুম, তিনি তাদের পথ দেখাবেন আর তাদের অবস্থা ঠিক করে দেবেন। তারপর আরবিতে চারটি শব্দ: ওয়া ইউদখিলুহুমুল জান্নাতা আররাফাহা লাহুম, আর তিনি তাদের জান্নাতে প্রবেশ করাবেন, যা তিনি তাদের চিনিয়ে দিয়েছেন। মাআরিফুল কুরআন এটিকে এ অংশে তাদের জন্য প্রতিশ্রুত তৃতীয় দান হিসেবে গোনে। এর পরেই ৪৭:৭ আয়াত সরাসরি মুমিনদের সম্বোধন করে।"
          },
          {
            "en": "Notice the tenses. Yudkhiluhum, He will admit them, looks ahead; 'arrafaha, He made it known, is a past verb. Whatever the making known is, the verse places it before the entry, or at least speaks of it as already done when the entry comes. As-Sa'di builds his reading on that order: first a knowing given to them, then the entry, then a second knowing inside. The Muyassar does the same. The rest of this article is about which knowing the verb means; the commentators differ.",
            "bn": "ক্রিয়ার কালগুলো খেয়াল করুন। ইউদখিলুহুম, তিনি প্রবেশ করাবেন, সামনের দিকে তাকায়। আররাফাহা, তিনি চিনিয়েছেন, অতীতকালের ক্রিয়া। চেনানোটা যা-ই হোক, আয়াত তাকে রাখে প্রবেশের আগে, অন্তত প্রবেশের মুহূর্তে তা হয়ে গেছে এভাবেই বলে। সা'দী তাঁর ব্যাখ্যা দাঁড় করান এই ক্রমের উপর: আগে তাদের এক ধরনের চেনা দেওয়া হলো, তারপর প্রবেশ, তারপর ভেতরে গিয়ে আরেক চেনা। মুয়াসসারও একই পথে চলে। এ লেখার বাকি অংশ এ প্রশ্ন নিয়ে যে ক্রিয়াটি কোন চেনার কথা বলছে। তাফসীরকারেরা এতে ভিন্ন মত দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided Where, and When?",
          "bn": "কোথায়, কখন পথ দেখানো?"
        },
        "p": [
          {
            "en": "47:5 already raises a question: how are those who have been killed still to be guided? Ibn Kathir, in the abridged English, answers by looking forward. He will guide them means He will guide them to Jannah, and he sets beside it 10:9, where their Lord guides the believers by their faith, with rivers flowing beneath them in the Gardens of Pleasure. Wa-yuslihu balahum, in the same work, means their situation and their affairs. On this reading, 47:6 simply names where the guidance ends.",
            "bn": "৪৭:৫ আয়াত আগেই একটা প্রশ্ন তোলে: যারা নিহত হয়ে গেছে, তাদের আবার পথ দেখানো হবে কীভাবে? সংক্ষিপ্ত ইংরেজি ইবন কাসীর জবাব দেন সামনের দিকে তাকিয়ে। তিনি তাদের পথ দেখাবেন মানে, জান্নাতের পথ দেখাবেন। পাশে তিনি রাখেন ১০:৯ আয়াত, যেখানে রব মুমিনদের ঈমানের কারণে পথ দেখান, আর নিয়ামতের উদ্যানে তাদের নিচ দিয়ে নদী বয়ে যায়। একই গ্রন্থে ওয়া ইউসলিহু বা-লাহুম মানে তাদের অবস্থা ও কাজকর্ম। এ পাঠে ৪৭:৬ শুধু জানিয়ে দেয় পথ দেখানো শেষ হয় কোথায়।"
          },
          {
            "en": "The Muyassar, explaining 47:5 and 47:6 together, looks back instead. Allah will grant them success, in the days of their life in this world, in obeying Him and doing what pleases Him, and will set right their state, their affairs and their reward in this world and the next. So the guidance is the life that led to their death in His way, and the Garden is where it ends. The two readings do not cancel each other, but they are different, and neither text sets itself beside the other.",
            "bn": "মুয়াসসার ৪৭:৫ ও ৪৭:৬ একসঙ্গে ব্যাখ্যা করে, আর তাকায় পেছনের দিকে। দুনিয়ার জীবনের দিনগুলোতে আল্লাহ তাদের নিজের আনুগত্য আর সন্তুষ্টির কাজে তাওফীক দেবেন, আর দুনিয়া ও আখিরাতে তাদের অবস্থা, কাজকর্ম ও প্রতিদান ঠিক করে দেবেন। তাহলে পথ দেখানো মানে সেই জীবন, যা শেষ হয়েছে তাঁর পথে মৃত্যুতে, আর জান্নাত সেই পথের শেষ মাথা। দুটি পাঠ একে অপরকে বাতিল করে না, তবে দুটো আলাদা। আর কোনো গ্রন্থই অন্যটির পাঠ পাশে রেখে আলোচনা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Known, or Made Fragrant",
          "bn": "চেনানো, নাকি সুবাসিত করা"
        },
        "p": [
          {
            "en": "'Arrafa comes from the root '-r-f, and most of the commentators take it from ma'rifa, knowing: He made it known to them. But al-Baghawi relays, through 'Ata' from Ibn Abbas (RA), a different sense: 'arrafaha lahum, He made it fragrant for them, from al-'arf, a pleasant smell, as in ta'am mu'arraf, food that has been perfumed. Al-Qurtubi gives the same from Ibn Abbas, adding that He made it pleasant with every kind of delight, and that the Arabs say 'arraftu l-qidr when they season a cooking pot with salt and spices.",
            "bn": "আররাফা এসেছে আইন-রা-ফা ধাতু থেকে। অধিকাংশ তাফসীরকার একে নেন মা'রিফা, অর্থাৎ চেনা বা জানা থেকে: তিনি তাদের তা চিনিয়ে দিয়েছেন। কিন্তু বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেক অর্থ বর্ণনা করেন: আররাফাহা লাহুম মানে তিনি তাদের জন্য জান্নাতকে সুগন্ধময় করেছেন। শব্দটা আল-আরফ থেকে, যার মানে মনোরম ঘ্রাণ। যেমন তাআম মুআররাফ, সুগন্ধি মেশানো খাবার। কুরতুবীও ইবন আব্বাস থেকে একই কথা আনেন। সঙ্গে যোগ করেন, তিনি নানা রকম আনন্দের উপকরণ দিয়ে তা মনোরম করেছেন। আরবরা হাঁড়ির খাবারে লবণ আর মসলা দিলে বলে, আররাফতুল কিদর।"
          },
          {
            "en": "Al-Qurtubi supports the fragrance reading with a line of verse praising a man as scented the way an ibt is scented, and he explains the ibt as a sleeveless shift worn by women. Then, under it is said, he records a third sense: food piled in layers for its abundance, as silk is called mu'arraf when laid one sheet upon another, from 'urf, a thing in succession, like a horse's mane. He lists these beside the reading of knowing and does not choose among them. The dispute over the word stays open.",
            "bn": "সুগন্ধের অর্থের পক্ষে কুরতুবী একটি কবিতার চরণ আনেন। তাতে এক ব্যক্তির প্রশংসায় বলা হয়েছে, তাকে সুবাসিত করা হয়েছে যেমন সুবাসিত করা হয় 'ইতব'। কুরতুবী ব্যাখ্যা করেন, ইতব হলো হাতাবিহীন এক ধরনের জামা, যা নারীরা পরে। তারপর 'বলা হয়' কথাটি দিয়ে তিনি তৃতীয় এক অর্থ উল্লেখ করেন: প্রাচুর্যের কারণে খাবার স্তরে স্তরে সাজানো। যেমন একটার উপর আরেকটা রাখা রেশমকে বলা হয় মুআররাফ। শব্দটা 'উরফ থেকে, যা একটানা সারি, ঘোড়ার কেশরের মতো। চেনার অর্থের পাশে তিনি এগুলো সাজিয়ে রাখেন, কোনোটিকে বেছে নেন না। শব্দটি নিয়ে মতভেদ খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking No One the Way",
          "bn": "কাউকে পথ জিজ্ঞেস না করে"
        },
        "p": [
          {
            "en": "The reading most of the commentators give comes from Mujahid, in words at-Tabari, Ibn Kathir and al-Baghawi all carry. The people of the Garden find their way to their houses and dwellings, and to the place Allah has allotted them there, without a mistake, as though they had lived in it since they were created; they ask no one for directions. Al-Baghawi calls this the view of most commentators, and al-Qurtubi says the meaning is Mujahid's and that of most of the commentators. In this sense the knowing happens at the door, on arrival.",
            "bn": "অধিকাংশ তাফসীরকার যে ব্যাখ্যা দেন, তা এসেছে মুজাহিদ থেকে। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই তাঁর কথা আনেন। জান্নাতবাসীরা নিজেদের ঘরবাড়ি আর বাসস্থানের পথ খুঁজে পাবে, আল্লাহ সেখানে তাদের জন্য যে জায়গা ভাগ করে রেখেছেন তার পথও। কোনো ভুল হবে না, যেন সৃষ্টির দিন থেকেই তারা সেখানে বাস করছে। কাউকে পথ জিজ্ঞেস করতে হবে না। বাগাভী একে বলেন অধিকাংশ তাফসীরকারের মত। কুরতুবী বলেন, এ অর্থ মুজাহিদের, আর অধিকাংশ তাফসীরকারেরও। এ অর্থে চেনাটা ঘটে দরজায়, পৌঁছানোর মুহূর্তে।"
          },
          {
            "en": "At-Tabari's own gloss is plain: He made it known and clear to them, so that a man comes to his home there on entering as he used to come to his home in this world, and it is not confusing to him. He then gives Qatada, who said only: that is, their homes in it. He gives Ibn Zayd too, who said it had reached him from several people that the people of the Garden enter it knowing their homes better than the homes they went back and forth to throughout their worldly lives; and that, he said, is this verse.",
            "bn": "তাবারীর নিজের ব্যাখ্যা সরল। তিনি তা তাদের কাছে চেনা ও স্পষ্ট করে দিয়েছেন। ফলে প্রবেশ করে মানুষ নিজের ঘরে যায় ঠিক যেভাবে দুনিয়ায় নিজের ঘরে যেত, কোনো দ্বিধা থাকে না। তারপর তিনি আনেন কাতাদার কথা, যিনি শুধু বলেছেন: অর্থাৎ সেখানে তাদের ঘরগুলো। ইবন যায়দের কথাও আনেন। তিনি বলেন, একাধিক জনের কাছ থেকে তাঁর কাছে পৌঁছেছে: জান্নাতবাসীরা জান্নাতে ঢুকবে আর সেখানকার ঘর তারা চিনবে দুনিয়ার সেই ঘরের চেয়েও ভালো, যেখানে সারা জীবন আসা-যাওয়া করেছে। তাঁর ভাষায়, এটাই এ আয়াতের কথা।"
          },
          {
            "en": "Ibn Kathir adds Muhammad ibn Ka'b: they will know their houses on entering the Garden as you know yours when you go home from the Friday prayer. Al-Qurtubi gives the same picture: on entering they are told, go off to your homes, and they know them better than the people of the Friday prayer know theirs. Al-Baghawi says the believer will find his rank, his wife and his servants more readily than his home and family in this world. Ma'arif al-Qur'an adds that without this, the Garden would feel like a strange world, and settling in would take time.",
            "bn": "ইবন কাসীর যোগ করেন মুহাম্মাদ ইবন কা'বের কথা: জান্নাতে ঢুকে তারা নিজেদের ঘর চিনবে, যেমন জুমা শেষে বাড়ি ফেরার সময় তোমরা নিজেদের ঘর চেনো। কুরতুবীও একই ছবি আঁকেন। প্রবেশের পর তাদের বলা হবে, নিজ নিজ ঘরে চলে যাও। জুমার লোকেরা যেমন নিজের ঘর চেনে, তারা তার চেয়েও ভালো চিনবে। বাগাভী বলেন, মুমিন দুনিয়ায় নিজের ঘর আর পরিবারকে যতটা সহজে খুঁজে পায়, জান্নাতে নিজের মর্যাদার স্থান, স্ত্রী আর সেবকদের পাবে তার চেয়েও সহজে। মাআরিফুল কুরআন যোগ করে, এমন না হলে জান্নাত মনে হতো এক অচেনা জগৎ, আর সেখানে মানিয়ে নিতে সময় লাগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Described Before It Was Seen",
          "bn": "দেখার আগেই যার বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets other readings beside Mujahid's. Al-Hasan said that Allah described the Garden to them in this world, so that when they entered it they recognised it by its description. Under it is said, al-Qurtubi gives two more: that He made it so clear to them that they knew it without needing to be shown, and that a word is understood in the verse, so that the meaning is He made known its paths, its dwellings and its houses. On al-Hasan's reading, the knowing begins long before the door, in what the believer heard and believed.",
            "bn": "মুজাহিদের ব্যাখ্যার পাশে কুরতুবী আরও কয়েকটি ব্যাখ্যা রাখেন। হাসান বলেছেন, আল্লাহ দুনিয়াতেই তাদের কাছে জান্নাতের বর্ণনা দিয়েছেন, তাই ঢুকে তারা সেই বর্ণনা দেখেই তা চিনে নিল। 'বলা হয়' কথাটি দিয়ে কুরতুবী আরও দুটি মত আনেন। একটি হলো, তিনি তা তাদের কাছে এত স্পষ্ট করেছেন যে কেউ দেখিয়ে না দিলেও তারা চিনেছে। আরেকটি হলো, আয়াতে একটি শব্দ উহ্য আছে, অর্থাৎ তিনি চিনিয়েছেন তার পথ, বাসস্থান আর ঘরগুলো। হাসানের পাঠে চেনা শুরু হয় দরজার অনেক আগে, মুমিন যা শুনেছে আর বিশ্বাস করেছে তার মধ্যেই।"
          },
          {
            "en": "As-Sa'di joins the two times. He made it known first, by making them long for it, describing it to them, and telling them of the deeds that lead to it, among them being killed in His way, and by granting them success in doing what He commanded. Then, when they enter, He makes known to them their homes and the lasting bliss and untroubled life those homes hold. The Muyassar has the same two stages: He made it known and described it, enabled them to do what He commanded, martyrdom in His way among it, then made known their homes on entry.",
            "bn": "সা'দী দুই সময়কে এক করে দেখান। প্রথমে তিনি জান্নাত চিনিয়েছেন: তার প্রতি আগ্রহ জাগিয়ে, তার বর্ণনা দিয়ে, আর সেখানে পৌঁছে দেয় এমন আমলের কথা জানিয়ে। সেসব আমলের একটি হলো তাঁর পথে নিহত হওয়া। আর তিনি যা আদেশ করেছেন তা পালনের তাওফীক দিয়েছেন। তারপর তারা প্রবেশ করলে তিনি তাদের চিনিয়ে দেন তাদের ঘর, আর সেই ঘরে থাকা চিরস্থায়ী নিয়ামত ও নির্বিঘ্ন জীবন। মুয়াসসারেও একই দুই ধাপ। তিনি তা চিনিয়েছেন ও বর্ণনা দিয়েছেন, তাঁর আদেশ পালনের তাওফীক দিয়েছেন, যার মধ্যে তাঁর পথে শাহাদাতও আছে। তারপর প্রবেশের সময় তাদের ঘর চিনিয়ে দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi closes his list with three further readings, each under it is said. He guided them to obedience until they had earned the Garden. He made known to the inhabitants of heaven that it belongs to them, to show their honour. He made known to the obedient that it is theirs. So the sides stand like this: Mujahid places the knowing at arrival, al-Hasan in this world, Ibn Abbas in a fragrance, and as-Sa'di and the Muyassar join a knowing before with a knowing after. None of the texts rules the others out.",
            "bn": "কুরতুবী তাঁর তালিকা শেষ করেন আরও তিনটি মত দিয়ে, প্রতিটিই 'বলা হয়' কথাটি দিয়ে শুরু। তিনি তাদের আনুগত্যের পথ দেখিয়েছেন, যতক্ষণ না তারা জান্নাতের যোগ্য হয়েছে। আসমানবাসীদের তিনি জানিয়েছেন যে জান্নাত তাদের, তাদের মর্যাদা প্রকাশ করতে। আনুগত্যকারীদের তিনি জানিয়েছেন যে তা তাদেরই। তাহলে মতগুলো দাঁড়ায় এভাবে। মুজাহিদ চেনাকে রাখেন পৌঁছানোর মুহূর্তে, হাসান দুনিয়ায়, ইবন আব্বাস (রাঃ) এক সুগন্ধে। আর সা'দী ও মুয়াসসার আগের এক চেনাকে পরের এক চেনার সঙ্গে জুড়ে দেন। কোনো তাফসীরই অন্যগুলোকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stopped at a Bridge First",
          "bn": "আগে এক সেতুতে থামানো"
        },
        "p": [
          {
            "en": "Ibn Kathir says a sound hadith came on this as well, which al-Bukhari records through Qatada from Abu al-Mutawakkil an-Naji from Abu Sa'id al-Khudri (RA), and al-Qurtubi says there is in al-Bukhari what shows that Mujahid's reading is sound. Al-Bukhari records it in his Sahih in two places, 2440 and 6535; the wording of 6535 is the one nearest to al-Qurtubi's quotation. At-Tabari gives a related report through Ma'mar from Qatada, but in his chain the words are Abu Sa'id's own, with no mention of the Prophet ﷺ. It is a separate report, and it is not mixed in here.",
            "bn": "ইবন কাসীর বলেন, এ বিষয়ে একটি সহীহ হাদীসও এসেছে, যা বুখারী বর্ণনা করেছেন কাতাদা থেকে, তিনি আবুল মুতাওয়াক্কিল নাজী থেকে, তিনি আবু সাঈদ খুদরী (রাঃ) থেকে। কুরতুবী বলেন, বুখারীতে এমন বর্ণনা আছে যা মুজাহিদের ব্যাখ্যা সঠিক হওয়ার প্রমাণ দেয়। বুখারী তাঁর সহীহ গ্রন্থে এটি এনেছেন দুই জায়গায়, ২৪৪০ ও ৬৫৩৫ নম্বরে। কুরতুবীর উদ্ধৃতির সবচেয়ে কাছের শব্দ ৬৫৩৫-এর। তাবারী কাতাদা থেকে মা'মারের সূত্রে এর কাছাকাছি একটি বর্ণনা আনেন। তবে তাঁর সনদে কথাগুলো আবু সাঈদ (রাঃ)-এর নিজের, নবী ﷺ-এর নাম সেখানে নেই। সেটি আলাদা বর্ণনা, এখানে তা মেশানো হয়নি।"
          },
          {
            "en": "In the published English of Sahih al-Bukhari 6535: Narrated Abu Sa`id Al-Khudri: Allah's Messenger (ﷺ) said, \"The believers, after being saved from the (Hell) Fire, will be stopped at a bridge between Paradise and Hell and mutual retaliation will be established among them regarding wrongs they have committed in the world against one another. After they are cleansed and purified (through the retaliation), they will be admitted into Paradise; and by Him in Whose Hand Muhammad's soul is, everyone of them will know his dwelling in Paradise better than he knew his dwelling in this world.\"",
            "bn": "সহীহ বুখারী ৬৫৩৫-এর প্রকাশিত ইংরেজির অনুবাদ: আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন, \"মুমিনরা জাহান্নামের আগুন থেকে রক্ষা পাওয়ার পর জান্নাত ও জাহান্নামের মাঝখানে এক সেতুর উপর তাদের থামানো হবে। দুনিয়ায় তারা একজন আরেকজনের উপর যেসব অন্যায় করেছিল, সেগুলোর পারস্পরিক বদলা তাদের মধ্যে কার্যকর করা হবে। (বদলার মাধ্যমে) তারা পরিচ্ছন্ন ও পবিত্র হয়ে গেলে তাদের জান্নাতে প্রবেশ করানো হবে। আর যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর কসম, তাদের প্রত্যেকে দুনিয়ায় নিজের বাসস্থান যতটা চিনত, জান্নাতে নিজের বাসস্থান তার চেয়েও ভালো চিনবে।\""
          },
          {
            "en": "The last clause is Mujahid's reading in the Prophet's ﷺ own words. But notice the order before it. The door is not opened at once: wrongs between believers are settled first, on that bridge, and only those who have been cleansed go in. In the Arabic chain of 6535, the narrator Yazid ibn Zuray' sets beside the hadith the words wa-naza'na ma fi sudurihim min ghill, and We removed whatever rancour was in their breasts, which are found in 7:43 and 15:47. The home is known, and the heart that enters it is clean.",
            "bn": "শেষ বাক্যটি নবী ﷺ-এর নিজের ভাষায় মুজাহিদের ব্যাখ্যাই। তবে তার আগের ক্রমটা খেয়াল করুন। দরজা সঙ্গে সঙ্গে খোলে না। আগে সেই সেতুর উপর মুমিনদের পারস্পরিক অন্যায়ের হিসাব মেটানো হয়, আর পরিচ্ছন্ন হওয়ার পরেই তারা ভেতরে যায়। ৬৫৩৫-এর আরবি সনদে বর্ণনাকারী ইয়াযীদ ইবন যুরাই' হাদীসটির পাশে রাখেন এই শব্দগুলো: ওয়া নাযা'না মা ফী সুদূরিহিম মিন গিল, আর তাদের অন্তরে যে বিদ্বেষ ছিল আমি তা দূর করে দিলাম। কথাগুলো আছে ৭:৪৩ ও ১৫:৪৭ আয়াতে। ঘর চেনা থাকে, আর যে অন্তর নিয়ে মানুষ সেখানে ঢোকে, তা থাকে পরিষ্কার।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel Walking Ahead?",
          "bn": "সামনে হেঁটে চলা এক ফেরেশতা?"
        },
        "p": [
          {
            "en": "One more picture needs care. Ibn Kathir relays a report from Muqatil ibn Hayyan, which Ibn Abi Hatim collected and which Muqatil opens with it reached us, on the topic of an angel who goes ahead of each person in the Garden to bring him to his dwelling. It is a later man's report of what reached him, not a narration from the Prophet ﷺ, and Ibn Kathir gives it no grading. We mention it and build nothing on it.",
            "bn": "আরেকটি ছবি নিয়ে সাবধান থাকা দরকার। ইবন কাসীর মুকাতিল ইবন হাইয়ানের একটি বর্ণনা উল্লেখ করেন, যা ইবন আবী হাতিম সংকলন করেছেন। মুকাতিল সেটা শুরু করেন 'আমাদের কাছে পৌঁছেছে' বলে। বিষয়টি হলো, জান্নাতে এক ফেরেশতা প্রত্যেক মানুষের আগে আগে চলে তাকে তার বাসস্থানে পৌঁছে দেয়। এটি পরবর্তী এক ব্যক্তির কাছে পৌঁছানো খবর, নবী ﷺ থেকে কোনো বর্ণনা নয়। ইবন কাসীর এর কোনো মান নির্ণয়ও করেননি। আমরা শুধু এর উল্লেখ করছি, এর উপর কিছু দাঁড় করাচ্ছি না।"
          },
          {
            "en": "Al-Qurtubi lists the same idea under it is said, as a knowing that comes through a guide, the angel entrusted with the servant's deeds, and then rejects it, saying the hadith of Abu Sa'id refutes it; in that hadith, each believer knows his own dwelling. Ma'arif al-Qur'an also speaks of some reports of an angel appointed to each person, and relays from Abu Hurayrah (RA) a saying it raises to the Prophet ﷺ about knowing one's home in Paradise, naming no collection and giving no grading. We could not confirm it, so its wording is left aside.",
            "bn": "কুরতুবী একই ধারণা 'বলা হয়' দিয়ে উল্লেখ করেন: চেনাটা আসে এক পথপ্রদর্শকের মাধ্যমে, বান্দার আমলের দায়িত্বে থাকা ফেরেশতার মাধ্যমে। তারপর তিনি তা নাকচ করেন। তাঁর ভাষায়, আবু সাঈদ (রাঃ)-এর হাদীস এটিকে খণ্ডন করে। সেই হাদীসে প্রত্যেক মুমিন নিজেই নিজের বাসস্থান চেনে। মাআরিফুল কুরআনও কিছু বর্ণনার কথা বলে, যাতে প্রত্যেকের জন্য একজন ফেরেশতা নিযুক্ত থাকার উল্লেখ আছে। সেখানে আবু হুরায়রা (রাঃ) থেকে নবী ﷺ-এর নামে জান্নাতে নিজের ঘর চেনা বিষয়ে একটি কথাও আনা হয়েছে, কিন্তু কোনো হাদীসগ্রন্থের নাম বা মান দেওয়া হয়নি। আমরা তা যাচাই করতে পারিনি, তাই এর শব্দ এখানে রাখা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Garden From Here",
          "bn": "এখান থেকেই জান্নাত চেনা"
        },
        "p": [
          {
            "en": "The promise in these verses is made to those killed in Allah's way; as-Sa'di and the Muyassar both name being killed in His way among the deeds that lead to this Garden. The verse describes what Allah has promised them, and it licenses nothing in any present-day cause, nor does it hand anyone the right to declare who among the dead belongs to it. Its conditions were set out in 47:4, and the judgement on any person rests with Allah alone. What the reader may take is the shape of the promise, not a verdict.",
            "bn": "এ আয়াতগুলোর প্রতিশ্রুতি আল্লাহর পথে নিহতদের জন্য। সা'দী ও মুয়াসসার দুজনই এই জান্নাতে পৌঁছে দেয় এমন আমলের মধ্যে তাঁর পথে নিহত হওয়ার কথা উল্লেখ করেন। আল্লাহ তাদের যা প্রতিশ্রুতি দিয়েছেন, আয়াত তা-ই বর্ণনা করে। আজকের কোনো লক্ষ্যের পক্ষে এ আয়াত কিছুরই অনুমতি দেয় না। মৃতদের মধ্যে কে এর অন্তর্ভুক্ত, তা ঘোষণা করার অধিকারও কাউকে দেয় না। এর শর্তগুলো এসেছে ৪৭:৪ আয়াতে, আর কোনো মানুষের ব্যাপারে ফয়সালা কেবল আল্লাহর। পাঠক এখান থেকে নিতে পারেন প্রতিশ্রুতির রূপটি, কারও ব্যাপারে রায় নয়।"
          },
          {
            "en": "And the shape of it reaches every believer. On al-Hasan's reading, the Garden is recognised by a description first heard in this world; on as-Sa'di's, the first knowing is a longing for it, a description of it and the deeds that lead to it. Each of these can begin today, in reading what Allah has described and doing what He has commanded. The bridge in al-Bukhari's hadith adds one more thing to do now: wrongs between believers are settled before the door, so whatever can be put right here is better put right here.",
            "bn": "আর সেই রূপটা প্রত্যেক মুমিনের কাছে পৌঁছায়। হাসানের পাঠে জান্নাত চেনা যায় এমন এক বর্ণনা দিয়ে, যা প্রথম শোনা হয়েছিল দুনিয়ায়। সা'দীর পাঠে প্রথম চেনা হলো তার প্রতি আগ্রহ, তার বর্ণনা, আর সেখানে নিয়ে যায় এমন আমল। এর প্রতিটিই আজ শুরু করা যায়: আল্লাহ যা বর্ণনা করেছেন তা পড়ে, আর যা আদেশ করেছেন তা পালন করে। বুখারীর হাদীসের সেতু এখনকার জন্য আরও একটা কাজ যোগ করে। মুমিনদের পারস্পরিক অন্যায় মেটানো হয় দরজার আগেই। তাই যা এখানে ঠিক করা যায়, তা এখানেই ঠিক করে নেওয়া ভালো।"
          }
        ]
      }
    ]
  },
  "47:7": {
    "sections": [
      {
        "h": {
          "en": "The Surah's First Direct Call",
          "bn": "সূরার প্রথম সরাসরি ডাক"
        },
        "p": [
          {
            "en": "Surah Muhammad opens by describing two groups: those who disbelieve and turn others from Allah's way, whose deeds He sends astray, and those who believe and follow the truth from their Lord, whose condition He sets right. At 47:4 the speech turns to the believers in a time of battle, and 47:5 and 47:6 promise those slain in Allah's way guidance, a state set right and a Paradise made known to them. Then comes 47:7, and with it the surah's first direct call: ya ayyuha alladhina amanu, O you who believe.",
            "bn": "সূরা মুহাম্মাদ শুরু হয় দুই দলের বর্ণনা দিয়ে। এক দল কুফরী করে আর মানুষকে আল্লাহর পথ থেকে ফিরিয়ে রাখে, আল্লাহ তাদের আমল বিপথে নিয়ে যান। অন্য দল ঈমান আনে আর রবের পক্ষ থেকে আসা সত্যের অনুসরণ করে, আল্লাহ তাদের অবস্থা ঠিক করে দেন। ৪৭:৪ আয়াতে কথা ঘুরে যায় যুদ্ধের সময়ের মুমিনদের দিকে। ৪৭:৫ ও ৪৭:৬ আয়াতে আল্লাহর পথে নিহতদের জন্য প্রতিশ্রুতি আসে: হিদায়াত, ঠিক করে দেওয়া অবস্থা, আর তাদের চেনানো জান্নাত। তারপর আসে ৪৭:৭, আর তার সঙ্গে এ সূরার প্রথম সরাসরি ডাক: ইয়া আইয়ুহাল্লাযীনা আমানু, হে ঈমানদারগণ।"
          },
          {
            "en": "The call comes only once more in the surah, at 47:33, where the believers are told to obey Allah and the Messenger and not to let their deeds go to waste. Here it opens a sentence of nine Arabic words: in tansuru Allaha yansurkum wa yuthabbit aqdamakum. A condition, a reply, and a further gift added to the reply. The battle passage before it supplies the setting in which most commentators read it, and this article only points to that passage. The verse after it, 47:8, sets the end of those who disbelieve against this promise.",
            "bn": "এ সূরায় এই ডাক আর একবারই আসে, ৪৭:৩৩ আয়াতে। সেখানে মুমিনদের বলা হয় আল্লাহ ও রাসূলের আনুগত্য করতে আর নিজেদের আমল নষ্ট না করতে। এখানে ডাকটি খুলে দেয় নয়টি আরবি শব্দের একটি বাক্য: ইন তানসুরুল্লাহা ইয়ানসুরকুম ওয়া ইউসাব্বিত আকদামাকুম। প্রথমে শর্ত, তারপর তার জবাব, আর জবাবের সঙ্গে বাড়তি এক দান। আগের যুদ্ধের অংশটিই সেই প্রেক্ষাপট, যার আলোয় বেশির ভাগ তাফসীরকার আয়াতটি পড়েন। এই প্রবন্ধ সে অংশের দিকে শুধু ইশারা করে রাখে। পরের আয়াত ৪৭:৮ এই প্রতিশ্রুতির পাশে কাফিরদের পরিণাম রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Help for the One Without Need",
          "bn": "অভাবহীনকে সাহায্য"
        },
        "p": [
          {
            "en": "The wording is striking on its face: if you help Allah. The surah has already answered the obvious question. In 47:4 Allah says that had He willed, He would have taken vengeance on the disbelievers Himself, but He lets people be tested by each other. Near its close, 47:38 says that Allah is al-Ghani, free of all need, and you are the needy, and that whoever holds back holds back only from himself. So whatever helping Allah means, it cannot mean meeting a need of His.",
            "bn": "শব্দগুলো প্রথম দেখায় চমকে দেয়: তোমরা যদি আল্লাহকে সাহায্য কর। মনে যে প্রশ্ন জাগে, সূরাটি আগেই তার জবাব দিয়ে রেখেছে। ৪৭:৪ আয়াতে আল্লাহ বলেন, তিনি চাইলে নিজেই কাফিরদের থেকে প্রতিশোধ নিতে পারতেন, কিন্তু তিনি মানুষকে একে অপরের দ্বারা পরীক্ষা করেন। সূরার শেষ দিকে ৪৭:৩৮ আয়াত জানায়, আল্লাহ আল-গনী, সব অভাব থেকে মুক্ত, আর তোমরাই অভাবী। যে কৃপণতা করে, সে কৃপণতা করে নিজেরই সঙ্গে। কাজেই আল্লাহকে সাহায্য করার অর্থ যা-ই হোক, তাঁর কোনো অভাব পূরণ করা তার অর্থ হতে পারে না।"
          },
          {
            "en": "The commentators fill in the object. Al-Qurtubi glosses it as the religion of Allah: if you help Allah's religion, He will help you against the disbelievers. He then reports Qutrub's reading, if you help the Prophet of Allah, and adds that the meaning is one. Al-Baghawi joins the two: His religion and His Messenger, and the Jalalayn, read for this verse, says the same. At-Tabari reads it as helping His Messenger Muhammad ﷺ against his enemies. The Qur'an pairs the two itself at 59:8, praising emigrants who help Allah and His Messenger.",
            "bn": "কাকে সাহায্য, তাফসীরকারেরা তা খুলে বলেন। কুরতুবী অর্থ করেন আল্লাহর দ্বীন: তোমরা আল্লাহর দ্বীনকে সাহায্য করলে তিনি কাফিরদের বিরুদ্ধে তোমাদের সাহায্য করবেন। এরপর তিনি কুতরুবের পাঠ উল্লেখ করেন, তোমরা আল্লাহর নবীকে সাহায্য করলে, আর বলেন, অর্থ একই। বাগাভী দুটিকে এক করে বলেন: তাঁর দ্বীন ও তাঁর রাসূল। এ আয়াতের ব্যাখ্যায় জালালাইনও একই কথা বলে। তাবারী পড়েন তাঁর রাসূল মুহাম্মাদ ﷺ-কে শত্রুদের বিরুদ্ধে সাহায্য করা। কুরআন নিজেও ৫৯:৮ আয়াতে দুটিকে জোড়া বাঁধে, যেখানে সেই মুহাজিরদের প্রশংসা আছে যারা আল্লাহ ও তাঁর রাসূলকে সাহায্য করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Given in Word and Deed",
          "bn": "কথায় ও কাজে সাহায্য"
        },
        "p": [
          {
            "en": "At-Tabari keeps closest to the hour of revelation. To help Allah, for him, is to help the Messenger ﷺ against those of the people of disbelief who were his enemies, and to strive against them alongside him, so that Allah's word be the highest. The reply follows the same line: He will help you against them and give you the upper hand over them, for He is the helper of His religion and of those close to Him. His reading ties the verse to the believers who stood with the Prophet ﷺ in his own time.",
            "bn": "তাবারী নাযিলের সময়ের সবচেয়ে কাছে থাকেন। তাঁর কাছে আল্লাহকে সাহায্য করা মানে রাসূল ﷺ-কে সাহায্য করা, কাফিরদের মধ্যে যারা তাঁর শত্রু ছিল তাদের বিরুদ্ধে, আর তাঁর সঙ্গে থেকে তাদের বিরুদ্ধে জিহাদ করা, যাতে আল্লাহর বাণীই সবার উপরে থাকে। জবাবও একই সুরে: তিনি তাদের বিরুদ্ধে তোমাদের সাহায্য করবেন, তাদের উপর তোমাদের বিজয়ী করবেন, কারণ তিনি নিজের দ্বীন আর নিজের বন্ধুদের সাহায্যকারী। তাঁর এই পাঠ আয়াতটিকে বেঁধে রাখে সেই মুমিনদের সঙ্গে, যারা নবী ﷺ-এর নিজের যুগে তাঁর পাশে দাঁড়িয়েছিলেন।"
          },
          {
            "en": "The Muyassar widens the circle. It addresses those who affirmed Allah and His Messenger and acted on His law, and names four ways of helping Allah's religion: striving in His path, judging by His Book, carrying out His commands and keeping away from what He forbids. Three of the four need no battlefield at all; they reach into an ordinary day of any believer's life. The promise it gives in return matches the verse: He will help you against your enemies and make your feet firm at the time of fighting.",
            "bn": "মুয়াসসার পরিধিটা বড় করে। সে সম্বোধন করে তাদের, যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে আর তাঁর শরীয়ত অনুযায়ী আমল করেছে। আল্লাহর দ্বীনকে সাহায্যের চারটি পথের নাম দেয়: তাঁর পথে জিহাদ, তাঁর কিতাব অনুযায়ী ফয়সালা, তাঁর হুকুম পালন আর তাঁর নিষেধ থেকে দূরে থাকা। এই চারটির তিনটির জন্য কোনো রণক্ষেত্র লাগে না। সেগুলো যেকোনো মুমিনের সাধারণ দিনের ভেতরেই ঢুকে পড়ে। বিনিময়ে যে প্রতিশ্রুতি সে দেয়, তা আয়াতেরই মতো: তিনি শত্রুদের বিরুদ্ধে তোমাদের সাহায্য করবেন আর যুদ্ধের সময় তোমাদের পা দৃঢ় রাখবেন।"
          },
          {
            "en": "As-Sa'di reads the verse as a command to the believers, and lists the help as upholding His religion, calling people to it, striving against His enemies, and seeking Allah's face in all of it. That last condition sits over the rest: the list names what is done, the condition names why. He closes with a sentence that gathers the verse into a rule: whoever helps Him with words and deeds, his Master will help him and make easy for him the means of help, firmness among them.",
            "bn": "সা'দী আয়াতটিকে মুমিনদের প্রতি আল্লাহর এক নির্দেশ হিসেবে পড়েন। সাহায্যের তালিকা তিনি দেন এভাবে: তাঁর দ্বীন কায়েম রাখা, মানুষকে তাঁর দিকে ডাকা, তাঁর শত্রুদের বিরুদ্ধে জিহাদ করা, আর এ সবকিছুতে আল্লাহর সন্তুষ্টি চাওয়া। শেষ শর্তটি বাকি সবকিছুর উপরে বসে আছে। তালিকা বলে কী করতে হবে, শর্তটি বলে কেন। শেষে তিনি এক বাক্যে আয়াতটিকে নিয়মে বেঁধে দেন: যে কথায় ও কাজে তাঁকে সাহায্য করে, তার মাওলা তাকে সাহায্য করবেন, আর সাহায্যের উপকরণ তার জন্য সহজ করে দেবেন, যার একটি হলো দৃঢ়তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense in the Same Coin",
          "bn": "যেমন কাজ, তেমন বদলা"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside 22:40, wa la-yansuranna Allahu man yansuruh: Allah will surely help whoever helps Him. He gives the principle in a phrase: the recompense is of the same kind as the deed. Helping is answered with help. Al-Qurtubi cites the same verse as its parallel. In 22:40 the setting is people driven from their homes for no reason but saying, Our Lord is Allah, and the verse names monasteries, churches, synagogues and mosques in which Allah's name is much remembered, which would have been pulled down had Allah not checked some people by means of others.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ২২:৪০ আয়াতের পাশে: ওয়া লাইয়ানসুরান্নাল্লাহু মাই ইয়ানসুরুহ, যে আল্লাহকে সাহায্য করে, আল্লাহ অবশ্যই তাকে সাহায্য করবেন। মূলনীতিটা তিনি বলেন অল্প কথায়: প্রতিদান আমলেরই জাতের হয়। সাহায্যের জবাব সাহায্য। কুরতুবীও এই আয়াতকেই এর সমতুল্য হিসেবে আনেন। ২২:৪০ আয়াতের প্রেক্ষাপট এমন একদল মানুষ, যাদের ঘরবাড়ি থেকে বের করে দেওয়া হয়েছে শুধু এ কারণে যে তারা বলে, আমাদের রব আল্লাহ। সেখানে আয়াতটি মঠ, গির্জা, ইহুদিদের উপাসনালয় আর মসজিদের নাম নেয়, যেখানে আল্লাহর নাম বেশি বেশি স্মরণ হয়। আল্লাহ যদি মানুষের একদলকে আরেক দল দিয়ে প্রতিহত না করতেন, এগুলো ভেঙে ফেলা হত।"
          },
          {
            "en": "At-Tabari reports from Qatada a reason for the promise: because it is a right upon Allah to give whoever asks of Him and to help whoever helps Him. The sentence pairs asking with giving and helping with being helped. Ibn Kathir adds, on the firm feet, a narration he relays without a source or a grading, on the topic of feet made firm on the Bridge; it is not confirmed in a text read for this article, so nothing here rests on it. No tafsir consulted attaches a sound hadith to this verse.",
            "bn": "তাবারী কাতাদা থেকে প্রতিশ্রুতির একটি কারণ বর্ণনা করেন: কেননা আল্লাহর উপর এ হক যে, যে তাঁর কাছে চায় তাকে তিনি দেবেন, আর যে তাঁকে সাহায্য করে তাকে তিনি সাহায্য করবেন। বাক্যটি চাওয়ার সঙ্গে দেওয়াকে, আর সাহায্য করার সঙ্গে সাহায্য পাওয়াকে জোড়া বাঁধে। দৃঢ় পায়ের প্রসঙ্গে ইবন কাসীর একটি বর্ণনা যোগ করেন, যার কোনো সূত্র বা মান তিনি উল্লেখ করেননি। বিষয়টি পুলসিরাতের উপর পা দৃঢ় রাখা। এ প্রবন্ধের জন্য আনা কোনো পাঠে এটি নিশ্চিত হয়নি, তাই এখানে কিছুই এর উপর দাঁড় করানো হয়নি। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Feet That Do Not Run",
          "bn": "যে পা পালায় না"
        },
        "p": [
          {
            "en": "Wa yuthabbit aqdamakum: and He will make your feet firm. Al-Baghawi, the Muyassar and the Jalalayn all place it at the time of fighting. At-Tabari explains what that firmness does: He strengthens you against them and makes you bold, so that you do not turn your backs on them, even if their number is great and yours is small. The picture is of a line that holds. Feet that stay planted are feet that do not flee, and the verse credits the planting to Allah, not to the soldier's own nerve.",
            "bn": "ওয়া ইউসাব্বিত আকদামাকুম: আর তিনি তোমাদের পা দৃঢ় করবেন। বাগাভী, মুয়াসসার আর জালালাইন সবাই একে যুদ্ধের সময়ের সঙ্গে যুক্ত করেন। এই দৃঢ়তা কী করে, তাবারী তা খুলে বলেন: তিনি তাদের বিরুদ্ধে তোমাদের শক্তি দেন, সাহস জোগান, যাতে তোমরা তাদের দিকে পিঠ না ফেরাও, তাদের সংখ্যা যত বেশি আর তোমাদের সংখ্যা যত কমই হোক। ছবিটা এমন এক সারির, যা ভাঙে না। যে পা মাটিতে গেঁথে থাকে, সে পা পালায় না। আর আয়াতটি সেই পা গেঁথে দেওয়ার কাজ সৈনিকের নিজের সাহসকে দেয় না, দেয় আল্লাহকে।"
          },
          {
            "en": "Al-Qurtubi gives the reading at the time of fighting as the meaning, then adds others, each introduced with it is said: firm upon Islam; firm upon the Bridge; and a reading in which the real firming is of hearts, by a sense of safety, so that firm feet become an expression for help and support in the place of battle. He does not argue between them. Together they stretch the phrase from a battlefield to a lifetime of faith and to the crossing on the Day of Judgement, and each keeps the same image of a foot that does not slip.",
            "bn": "কুরতুবী যুদ্ধের সময়ের অর্থটি মূল অর্থ হিসেবে দেন। তারপর 'বলা হয়' বলে আরও কয়েকটি পাঠ আনেন: ইসলামের উপর দৃঢ় রাখা; পুলসিরাতের উপর দৃঢ় রাখা; আর এমন এক পাঠ, যেখানে আসল দৃঢ়তা অন্তরের, নিরাপত্তার অনুভূতি দিয়ে। সে পাঠে পা দৃঢ় করা হয়ে যায় রণক্ষেত্রে সাহায্য ও সহায়তার এক রূপক। এগুলোর মধ্যে তিনি কোনো বিতর্কে যান না। সব মিলিয়ে বাক্যাংশটি রণক্ষেত্র থেকে ছড়িয়ে যায় সারা জীবনের ঈমান পর্যন্ত, আর বিচার দিবসের পারাপার পর্যন্ত। প্রতিটি পাঠেই একই ছবি থাকে: এমন পা, যা পিছলে যায় না।"
          },
          {
            "en": "As-Sa'di folds heart and body together. Allah binds their hearts with patience, calm and steadfastness, makes their bodies endure, and helps them against their enemies. His verb for the hearts, yarbitu 'ala qulubihim, is the very verb the Qur'an uses in 8:11 of the rain sent down upon the believers: to bind your hearts and make your feet firm by it. A foot holds when the heart behind it holds. As-Sa'di calls the verse a promise from the Generous, who is true to what He promises.",
            "bn": "সা'দী অন্তর আর শরীরকে একসঙ্গে ধরেন। আল্লাহ ধৈর্য, প্রশান্তি আর অবিচলতা দিয়ে তাদের অন্তর বেঁধে দেন, তাদের শরীরকে সহনশীল করেন, আর শত্রুদের বিরুদ্ধে তাদের সাহায্য করেন। অন্তরের জন্য তিনি যে ক্রিয়া ব্যবহার করেন, ইয়ারবিতু আলা কুলুবিহিম, কুরআন ঠিক সেটিই ব্যবহার করেছে ৮:১১ আয়াতে, মুমিনদের উপর নামানো বৃষ্টির প্রসঙ্গে: তোমাদের অন্তর বেঁধে দিতে আর তা দিয়ে তোমাদের পা দৃঢ় করতে। ভেতরে অন্তর টিকে থাকলে বাইরে পা-ও টিকে থাকে। সা'দী আয়াতটিকে বলেন এমন এক সত্তার প্রতিশ্রুতি, যিনি দয়ালু আর যাঁর প্রতিশ্রুতি সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "No Doer but Allah Alone",
          "bn": "আল্লাহ ছাড়া কোনো কর্তা নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices something else. In Surah al-Anfal the same firming passes through angels: your Lord revealed to the angels, I am with you, so make firm those who believe (8:12). Here in 47:7 no one stands in between; Allah says He Himself will make your feet firm. Al-Qurtubi says the Qur'an affirms an intermediary there and leaves it out here, and gives a second case: in 32:11 the angel of death takes souls, while 30:40 says it is Allah who causes you to die, and 67:2 that He created death and life.",
            "bn": "কুরতুবী আরেকটি বিষয় লক্ষ করেন। সূরা আনফালে এই দৃঢ় করার কাজ ফেরেশতাদের মাধ্যমে আসে: তোমার রব ফেরেশতাদের প্রতি ওহী পাঠালেন, আমি তোমাদের সঙ্গে আছি, অতএব মুমিনদের দৃঢ় রাখো (৮:১২)। এখানে ৪৭:৭ আয়াতে মাঝখানে কেউ নেই। আল্লাহ বলছেন, তিনি নিজেই তোমাদের পা দৃঢ় করবেন। কুরতুবী বলেন, কুরআন সেখানে মাধ্যমের কথা বলে, এখানে তা বাদ দেয়। এর আরেকটি দৃষ্টান্তও তিনি দেন: ৩২:১১ আয়াতে মৃত্যুর ফেরেশতা প্রাণ নেন, অথচ ৩০:৪০ বলে আল্লাহই তোমাদের মৃত্যু দেন, আর ৬৭:২ বলে তিনিই মৃত্যু ও জীবন সৃষ্টি করেছেন।"
          },
          {
            "en": "His conclusion is short: fa-la fa'ila illa Allahu wahdah, there is no doer but Allah alone. Angels, rain, courage and numbers are means; the act is His. The Qur'an says as much at 8:10: victory comes only from Allah. For a reader the point is practical. Help from Allah may arrive through people and causes, and when it does, thanks pass beyond them to Him. As-Sa'di's word for the One who helps is mawla, the Master and Protector, the same word 47:11 uses: Allah is the mawla of those who believe.",
            "bn": "তাঁর উপসংহার ছোট: ফালা ফাইলা ইল্লাল্লাহু ওয়াহদাহ, এক আল্লাহ ছাড়া কোনো কর্তা নেই। ফেরেশতা, বৃষ্টি, সাহস, লোকবল, এসবই উপকরণ। কাজটা তাঁরই। কুরআন ৮:১০ আয়াতে একই কথা বলে: সাহায্য কেবল আল্লাহর কাছ থেকেই আসে। পাঠকের জন্য কথাটা হাতে-কলমে কাজের। আল্লাহর সাহায্য মানুষ আর উপকরণের ভেতর দিয়ে আসতে পারে। যখন আসে, শুকরিয়া তাদের পেরিয়ে তাঁর কাছে পৌঁছায়। সাহায্যকারীর জন্য সা'দী যে শব্দ ব্যবহার করেন তা মাওলা, অর্থাৎ অভিভাবক ও রক্ষক। ৪৭:১১ আয়াতেও এই শব্দ: আল্লাহ মুমিনদের মাওলা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Answered as Promise",
          "bn": "দোয়া ফিরে আসে প্রতিশ্রুতি হয়ে"
        },
        "p": [
          {
            "en": "The two gifts of this verse appear elsewhere in the Qur'an as prayers. Those who went out to face Jalut and his army said: Our Lord, pour patience upon us, make our feet firm and help us against the disbelieving people (2:250). The followers who fought beside earlier prophets, and did not weaken at what struck them, said: Our Lord, forgive us our sins and our excess in our affairs, make our feet firm and help us against the disbelieving people (3:147). In both, firm feet and help are asked for together.",
            "bn": "এ আয়াতের দুই দান কুরআনের অন্য জায়গায় এসেছে দোয়া হয়ে। যারা জালূত ও তার বাহিনীর মুখোমুখি হতে বের হয়েছিল, তারা বলেছিল: হে আমাদের রব, আমাদের উপর ধৈর্য ঢেলে দাও, আমাদের পা দৃঢ় রাখো, আর কাফির সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করো (২:২৫০)। আগের নবীদের পাশে যারা লড়েছিল, আর যে বিপদ এসেছিল তাতে দুর্বল হয়নি, তারা বলেছিল: হে আমাদের রব, আমাদের গুনাহ আর আমাদের কাজের বাড়াবাড়ি ক্ষমা করো, আমাদের পা দৃঢ় রাখো, আর কাফির সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করো (৩:১৪৭)। দুই জায়গাতেই দৃঢ় পা আর সাহায্য একসঙ্গে চাওয়া হয়েছে।"
          },
          {
            "en": "In 47:7 the same two arrive as a reply rather than a request, and the condition stands in front: in tansuru Allah. Read side by side, the verses keep prayer and effort together. The believers of 2:250 and 3:147 prayed while they stood their ground, and the promise here speaks to those who are already giving. In none of them are firm feet a matter of natural courage; each time they are asked of Allah or given by Him. And 3:147 puts the asking of forgiveness first, before the firm feet.",
            "bn": "৪৭:৭ আয়াতে সেই দুটি একই জিনিস আসে চাওয়ার রূপে নয়, জবাবের রূপে, আর সামনে দাঁড়িয়ে থাকে শর্ত: ইন তানসুরুল্লাহ। পাশাপাশি পড়লে আয়াতগুলো দোয়া আর চেষ্টাকে আলাদা হতে দেয় না। ২:২৫০ ও ৩:১৪৭ আয়াতের মুমিনেরা মাটি আঁকড়ে দাঁড়িয়ে থেকেই দোয়া করেছিল। আর এখানকার প্রতিশ্রুতি তাদের উদ্দেশে, যারা ইতিমধ্যে দিচ্ছে। কোথাও দৃঢ় পা জন্মগত সাহসের ব্যাপার নয়। প্রতিবারই তা আল্লাহর কাছে চাওয়া হয়, অথবা তিনি দান করেন। আর ৩:১৪৭ আয়াত দৃঢ় পায়ের আগে রেখেছে গুনাহের ক্ষমা চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Read Through Its Commentators",
          "bn": "তাফসীরের আলোয় এক প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse addresses the believers of the Prophet's ﷺ own community, in the setting of the battle passage before it, and at-Tabari reads the help as help given to the Messenger ﷺ, alongside him. Nothing in 47:7 licenses fighting, violence or any political act by any person or group today, and no one may take its promise as a pledge that Allah stands behind a campaign of their own. The commentators' readings include striving alongside the Prophet ﷺ in that setting, and also obedience, calling to Allah and sincerity; this article reports them and goes no further.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের যুগের মুমিনদের সম্বোধন করে, আগের যুদ্ধের অংশের প্রেক্ষাপটে। আর তাবারী সাহায্যকে পড়েন রাসূল ﷺ-কে সাহায্য করা হিসেবে, তাঁর সঙ্গে থেকে। আজকের কোনো ব্যক্তি বা দলের জন্য ৪৭:৭ আয়াত লড়াই, সহিংসতা বা কোনো রাজনৈতিক পদক্ষেপের অনুমতি দেয় না। কেউ এর প্রতিশ্রুতিকে এমন নিশ্চয়তা ধরে নিতে পারে না যে আল্লাহ তার নিজের কোনো অভিযানের পেছনে আছেন। তাফসীরকারদের পাঠে আছে সেই প্রেক্ষাপটে নবী ﷺ-এর পাশে থেকে জিহাদ, আবার আনুগত্য, আল্লাহর দিকে ডাকা আর ইখলাসও। এ প্রবন্ধ সেসব পাঠ শুধু তুলে ধরে, এর বাইরে যায় না।"
          },
          {
            "en": "The verse after it, 47:8, sets the other path beside this one: for those who disbelieve there is misery, and their deeds are sent astray. Ibn Kathir reads that misery as the opposite of the firm feet promised here. The contrast concerns the end of a path as the Qur'an describes it. It describes what the text describes, gives no one a warrant to pronounce that end over a neighbour, and licenses nothing against any living person or community.",
            "bn": "পরের আয়াত ৪৭:৮ এই পথের পাশে অন্য পথটি রেখে দেয়: যারা কুফরী করে তাদের জন্য দুর্ভোগ, আর তাদের আমল বিপথে যায়। ইবন কাসীর সেই দুর্ভোগকে পড়েন এখানে প্রতিশ্রুত দৃঢ় পায়ের বিপরীত হিসেবে। এই বৈপরীত্য একটি পথের শেষ নিয়ে, কুরআন যেভাবে তা বর্ণনা করে। আয়াতটি কেবল তা-ই বর্ণনা করে যা পাঠে আছে। কাউকে প্রতিবেশীর উপর সেই পরিণাম ঘোষণা করার অধিকার দেয় না, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "What stays with the reader is the shape of the promise. Most of the help the commentators list lies within any believer's reach: carrying out a command, leaving a forbidden thing, speaking for the truth, keeping one's intention for Allah's face. Each is help to His religion, and its benefit returns to the one who gives it, just as 47:38 says that whoever holds back holds back only from himself. The feet that hold in a hard hour, in a temptation, a fear or a long trial, are the feet the verse says Allah will make firm.",
            "bn": "পাঠকের মনে যা থেকে যায়, তা এই প্রতিশ্রুতির গড়ন। তাফসীরকারেরা যে সাহায্যের তালিকা দেন, তার বেশির ভাগই যেকোনো মুমিনের নাগালে: একটি হুকুম পালন করা, একটি হারাম ছেড়ে দেওয়া, সত্যের পক্ষে কথা বলা, নিয়ত আল্লাহর সন্তুষ্টির জন্য খাঁটি রাখা। প্রতিটিই তাঁর দ্বীনের সাহায্য, আর তার লাভ ফিরে আসে দাতার কাছেই। ৪৭:৩৮ আয়াতও তো বলে, যে কৃপণতা করে সে নিজের সঙ্গেই কৃপণতা করে। কঠিন মুহূর্তে, প্রলোভনে, ভয়ে বা দীর্ঘ পরীক্ষায় যে পা টিকে থাকে, আয়াত বলছে সেই পা-ই আল্লাহ দৃঢ় করবেন।"
          }
        ]
      }
    ]
  },
  "47:8": {
    "sections": [
      {
        "h": {
          "en": "After the Promise of Firm Feet",
          "bn": "পা দৃঢ় করার প্রতিশ্রুতির পরে"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru fa-ta'san lahum wa adalla a'malahum: and those who disbelieve, a fall for them, and He sent their deeds astray (47:8). These six Arabic words follow straight on from 47:7, where Allah promises to make firm the feet of those who help Him. Ibn Kathir reads the fall as the reverse of that firm footing, a contrast the article on 47:7 already notes. This one stays with the verse's own two halves: a word for falling, and deeds that lose their way.",
            "bn": "ওয়াল্লাযীনা কাফারূ ফাতা'সাল লাহুম ওয়া আদাল্লা আ'মালাহুম: আর যারা কুফরি করে, তাদের জন্য পতন, আর তিনি তাদের আমলকে পথহারা করে দিয়েছেন (৪৭:৮)। আরবিতে মাত্র ছয়টি শব্দ, এসেছে ৪৭:৭ আয়াতের ঠিক পরেই। সেখানে আল্লাহ তাঁর সাহায্যকারীদের পা দৃঢ় করার প্রতিশ্রুতি দেন। ইবন কাসীরের মতে এখানকার পতন সেই দৃঢ় পায়ের উল্টো পিঠ, ৪৭:৭ আয়াতের আলোচনায় এ কথা আগেই এসেছে। এখানে আমরা থাকব এ আয়াতের নিজের দুটি অংশ নিয়ে: পড়ে যাওয়ার একটি শব্দ, আর পথ হারানো আমল।"
          },
          {
            "en": "One thing has to be said before the word is opened. It is a hard word, and it is Allah's. At-Tabari explains the people it falls on as those who disbelieved in Allah and denied His oneness. The verdict comes from the One who knows every heart and every ending. The verse does not hand the reader a curse to repeat over a person or a people, and nothing below should be read as if it did.",
            "bn": "শব্দটির ভেতরে ঢোকার আগে একটা কথা বলে নেওয়া দরকার। শব্দটি কঠিন, আর কথাটি আল্লাহর। যাদের উপর এটি পড়েছে, তাবারী তাদের পরিচয় দেন এভাবে: তারা আল্লাহকে অবিশ্বাস করেছে আর তাঁর একত্ব অস্বীকার করেছে। ফয়সালাটা এসেছে তাঁর কাছ থেকে, যিনি প্রতিটি মনের খবর আর প্রতিটি মানুষের শেষ জানেন। কোনো মানুষ বা জাতির উপর আওড়ানোর জন্য আয়াতটি পাঠকের হাতে অভিশাপ তুলে দেয় না। নিচের কোনো কথাও সেভাবে পড়া ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "On the Face, on the Head",
          "bn": "মুখ থুবড়ে, মাথা উল্টে"
        },
        "p": [
          {
            "en": "Ta's is a word about the body before it is a word about anyone's fate. Al-Qurtubi passes on, as something said, that it means sinking down and stumbling. Then he quotes the lexicographer Ibn as-Sikkit, who separates two kinds of fall: ta's is when a person goes down on his face, and naks is when he goes down on his head. Ibn as-Sikkit adds that ta's also means ruin. So the sense of destruction stands beside the picture of someone falling, and he keeps them both.",
            "bn": "তা'স শব্দটি কারও পরিণতির কথা বলার আগে শরীরের কথা বলে। কুরতুবী 'বলা হয়' কথাটি দিয়ে জানান, এর অর্থ নিচে নেমে যাওয়া আর হোঁচট খাওয়া। তারপর তিনি ভাষাবিদ ইবনুস সিক্কীতের কথা আনেন, যিনি দুই রকম পতনকে আলাদা করেন। কেউ মুখ থুবড়ে পড়লে সেটা তা'স, আর মাথার উপর পড়লে সেটা নাকস। ইবনুস সিক্কীত আরও বলেন, তা'স মানে ধ্বংসও। তাই ধ্বংসের অর্থ আর একজন মানুষের পড়ে যাওয়ার ছবি পাশাপাশি থাকে, তিনি দুটোই রেখে দেন।"
          },
          {
            "en": "Al-Jawhari, also in al-Qurtubi, goes back to its origin: al-kabb, being thrown down on the face. Its opposite, he says, is inti'ash, being raised up again. That opposite deserves a pause. People trip and get up every day, and a stumble by itself finishes no one. Set against its opposite, ta's is the going down without the getting up. The word appears nowhere else in the Qur'an, and for its sense the commentators turn to the speech of the Arabs.",
            "bn": "কুরতুবীর উদ্ধৃতিতে জাওহারীও আছেন, তিনি যান শব্দটির গোড়ায়: কাব্ব, অর্থাৎ উপুড় করে ফেলে দেওয়া। তাঁর কথায় এর বিপরীত হলো ইনতি'আশ, পড়ে যাওয়ার পর আবার উঠে দাঁড়ানো। এই বিপরীত শব্দটির কাছে একটু থামা যাক। মানুষ রোজই হোঁচট খায়, আবার উঠেও দাঁড়ায়। শুধু হোঁচট খেয়ে কেউ শেষ হয়ে যায় না। বিপরীতের পাশে রাখলে বোঝা যায়, তা'স হলো এমন পড়া, যার পরে ওঠা নেই। কুরআনের আর কোথাও শব্দটি আসেনি, তাই অর্থ খুঁজতে তাফসীরকারেরা যান আরবদের মুখের ভাষার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Calls to One Who Trips",
          "bn": "হোঁচট খাওয়া মানুষকে দুই ডাক"
        },
        "p": [
          {
            "en": "Al-Baghawi records how the word lived in everyday speech. When someone stumbled, people would say ta'san to him if they did not want him to get up. If they did want him up, they said its opposite, la'an. Al-Qurtubi notes the same pair, making ta'san lahu the contrary of la'an lahu. So two people could watch the very same stumble, and the single word each of them called out would show what they were hoping to see next.",
            "bn": "রোজকার কথায় শব্দটি কীভাবে চলত, বাগাভী তা জানিয়েছেন। কেউ হোঁচট খেলে, সে উঠে দাঁড়াক এমন না চাইলে লোকে বলত তা'সান। আর উঠে দাঁড়াক চাইলে বলত এর উল্টোটা, লা'আন। কুরতুবীও এই জোড়ার কথা বলেন: তা'সান লাহু হলো লা'আন লাহু-র বিপরীত। একই হোঁচট তাহলে দুজন মানুষ দেখতে পারে, আর তাদের মুখের একটিমাত্র শব্দই বলে দেবে, এরপর কে কী দেখতে চাইছে।"
          },
          {
            "en": "Al-Baghawi also passes on a reading, without naming whose it is, that stretches the fall across two worlds. In this world it is the stumble; in the next it is the plunge into the Fire. This article hears that beside 39:53, where Allah tells those who have wronged their own souls not to despair of His mercy. In this life a fall can still be followed by standing up, and the way back is open to whoever turns to Him.",
            "bn": "কার কথা তা না জানিয়ে বাগাভী আরেকটি ব্যাখ্যা আনেন, যেখানে এই পতন দুই জগৎ জুড়ে ছড়ানো। দুনিয়ায় এটি হোঁচট, আর আখিরাতে আগুনে গিয়ে পড়া। এ লেখা কথাটি ৩৯:৫৩ আয়াতের পাশে রেখে শুনছে। সেখানে যারা নিজেদের উপর জুলুম করেছে, আল্লাহ তাদের বলছেন তাঁর রহমত থেকে নিরাশ না হতে। দুনিয়ায় পড়ে যাওয়ার পরও উঠে দাঁড়ানো যায়, যে তাঁর দিকে ফেরে তার জন্য পথ খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Sayings on One Word",
          "bn": "এক শব্দে দশ মত"
        },
        "p": [
          {
            "en": "What, then, does the word carry in this verse? Al-Qurtubi counts ten sayings. From Ibn 'Abbas (RA) and Ibn Jurayj he gives bu'dan, distance: may they be far removed. From as-Suddi he gives grief, from Ibn Zayd misery, and from Tha'lab ruin. From ad-Dahhak he has two, disappointment and abasement. The others on his list run the same way. He sets the ten down one after another and does not say that any of them is the right one or that any is mistaken.",
            "bn": "এ আয়াতে শব্দটি তাহলে কী অর্থ বহন করে? কুরতুবী গুনে গুনে দশটি মত দেন। ইবন আব্বাস (রাঃ) ও ইবন জুরাইজ থেকে এনেছেন বু'দান, দূরত্ব: তারা দূরে সরে যাক। সুদ্দী থেকে দুঃখ, ইবন যায়দ থেকে দুর্দশা, সা'লাব থেকে ধ্বংস। দাহহাক থেকে এনেছেন দুটি, হতাশা আর লাঞ্ছনা। তালিকার বাকিগুলোও একই ধারার। তিনি দশটি মত একটির পর একটি বসিয়ে যান। কোনটি সঠিক আর কোনটি ভুল, সে কথা বলেন না।"
          },
          {
            "en": "The other commentators are briefer. At-Tabari puts three words together, disgrace, misery and affliction, and brings his chain to Ibn Zayd for misery. The Muyassar says ruin. Al-Baghawi keeps four of the early sayings, and one of them stays closest to the body: from Abu l-'Aliya he relates suqutan lahum, a fall for them. As-Sa'di says they are in ta's and explains it as intikas, a turning upside down of their affairs, and khidhlan, being left without help.",
            "bn": "অন্যরা আরও সংক্ষেপে বলেন। তাবারী তিনটি শব্দ একসঙ্গে রাখেন: অপমান, দুর্দশা আর বিপদ। দুর্দশার অর্থটি তিনি নিজের সনদে ইবন যায়দ পর্যন্ত পৌঁছান। মুয়াসসার বলে ধ্বংস। বাগাভী প্রথম যুগের চারটি মত রেখেছেন, তার একটি শরীরের ছবির সবচেয়ে কাছে। আবুল আলিয়া থেকে তিনি আনেন সুকূতান লাহুম, তাদের জন্য পতন। সা'দী বলেন, তারা আছে তা'সের মধ্যে। তাঁর ব্যাখ্যায় এর মানে ইনতিকাস, অর্থাৎ তাদের সব ব্যাপার উল্টে যাওয়া, আর খিযলান, অর্থাৎ সাহায্যহীন পড়ে থাকা।"
          },
          {
            "en": "As-Sa'di's last word sits well with the verse before. He describes these people as having helped falsehood, nasaru l-batil, and that is the verb of 47:7: if you help Allah, He will help you. He does not make the link himself; it is this article's observation. There, help given to Allah's religion is answered with help. Here, help given to what is false leaves the helpers with nobody to hold them up.",
            "bn": "সা'দীর শেষ শব্দটি আগের আয়াতের সঙ্গে সুন্দর মেলে। এদের সম্পর্কে তিনি বলেন নাসারুল বাতিল, তারা বাতিলকে সাহায্য করেছে। ৪৭:৭ আয়াতেও এই একই ক্রিয়া: তোমরা আল্লাহকে সাহায্য করলে তিনি তোমাদের সাহায্য করবেন। যোগসূত্রটা তিনি নিজে টানেননি, এ আমাদের নজরে পড়া মিল। ওখানে আল্লাহর দীনকে দেওয়া সাহায্যের জবাবে সাহায্য আসে। এখানে মিথ্যাকে সাহায্য করে সাহায্যকারীরা পড়ে থাকে, ধরে তোলার কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun With a Verb Inside",
          "bn": "বিশেষ্যের ভেতরে লুকানো ক্রিয়া"
        },
        "p": [
          {
            "en": "The grammar explains why the phrase sounds as it does. Al-Qurtubi and al-Baghawi both cite al-Farra': ta'san is a verbal noun, put in the accusative by way of supplication. Al-Qurtubi sets beside it the Arabs' saqyan lahu wa ra'yan, a wish for someone's watering and tending. The mould itself, then, is not harsh, and it can hold a blessing just as easily. What fills it in this verse is the fall, and the speaker is Allah.",
            "bn": "বাক্যটি কেন এমন শোনায়, ব্যাকরণ তা বুঝিয়ে দেয়। কুরতুবী ও বাগাভী দুজনেই ফাররার কথা আনেন: তা'সান হলো ক্রিয়া থেকে গড়া বিশেষ্য (মাসদার), আর এতে যবর এসেছে দোয়ার ঢঙে বলা হয়েছে বলে। কুরতুবী এর পাশে রাখেন আরবদের আরেকটি কথা, সাকইয়ান লাহু ওয়া রা'ইয়ান, যেখানে কারও জন্য পানি আর যত্ন চাওয়া হয়। ছাঁচটা তাহলে নিজে কঠোর নয়, এতে শুভকামনাও সমান সহজে ধরে। এ আয়াতে সেই ছাঁচে আছে পতন, আর বলছেন আল্লাহ।"
          },
          {
            "en": "At-Tabari asks how a past-tense verb, He sent astray, can be joined to a noun. Because ta's, he answers, though a noun, has the sense of a verb, since it holds the sense of supplication; it amounts to at'asahumu Allah, with Allah as the One who makes them fall. Al-Bukhari's own note after hadith 2887 explains the word in almost the same way: as if it said, fa-at'asahumu Allah. The noun by itself leaves the doer unnamed. Both men supply Him.",
            "bn": "তাবারীর প্রশ্ন, 'তিনি পথহারা করেছেন' তো অতীতকালের ক্রিয়া, একে বিশেষ্যের সঙ্গে জোড়া হলো কীভাবে? তাঁর জবাব, তা'স বিশেষ্য হলেও এতে ক্রিয়ার অর্থ আছে, কারণ এর ভেতরে দোয়ার অর্থ রয়েছে। কথাটা দাঁড়ায় আত'আসাহুমুল্লাহ, অর্থাৎ তাদের পতন ঘটান আল্লাহ। ২৮৮৭ নম্বর হাদিসের শেষে বুখারীর নিজের একটি মন্তব্য আছে, সেখানেও শব্দটির ব্যাখ্যা প্রায় একই: যেন বলা হচ্ছে, ফাআত'আসাহুমুল্লাহ। শুধু বিশেষ্যটুকু দেখলে কাজটা কার, তা বলা থাকে না। দুজনেই সেখানে আল্লাহর নাম বসিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Work Done Without a Road",
          "bn": "পথ ছাড়া পথচলা"
        },
        "p": [
          {
            "en": "The second half is wa adalla a'malahum, He sent their deeds astray. The surah opened on this verdict, and the article on 47:1 takes up which deeds are meant, plots or kindnesses. Here the commentators dwell on the cause. At-Tabari says He made their deeds things worked without guidance and without uprightness, because they were done in obedience to Shaytan and not in obedience to the Merciful. Al-Qurtubi and al-Baghawi give the same cause in a single clause.",
            "bn": "দ্বিতীয় অংশ ওয়া আদাল্লা আ'মালাহুম, তিনি তাদের আমলকে পথহারা করে দিয়েছেন। সূরার শুরুতেই এই ফয়সালা এসেছে। কোন আমলের কথা, চক্রান্ত নাকি সৌজন্যের কাজ, ৪৭:১ আয়াতের আলোচনায় তা আছে। এখানে তাফসীরকারেরা কারণটা ধরেন। তাবারী বলেন, আল্লাহ তাদের আমলকে এমন কাজ বানিয়ে দিয়েছেন যাতে হেদায়েত নেই, সোজা পথও নেই। কারণ সেসব করা হয়েছিল শয়তানের আনুগত্যে, দয়াময়ের আনুগত্যে নয়। কুরতুবী ও বাগাভী এক কথায় একই কারণ দেন।"
          },
          {
            "en": "What becomes of the deeds is put in several ways. Ibn Kathir says He made them void and null. The Muyassar says Allah took away their reward. At-Tabari also relays Ibn Zayd on the straying itself: Allah did not guide them as He guided the others. That is reported here as Ibn Zayd's saying, and this article builds no argument on it. The next verse gives a reason in the surah's own words: they disliked what Allah sent down (47:9).",
            "bn": "আমলগুলোর কী হলো, তা একেকজন একেকভাবে বলেন। ইবন কাসীর বলেন, আল্লাহ সেগুলো নিষ্ফল ও বাতিল করে দিয়েছেন। মুয়াসসার বলে, তিনি সেগুলোর সওয়াব সরিয়ে নিয়েছেন। পথ হারানো নিয়ে তাবারী ইবন যায়দের কথাও আনেন: অন্যদের যেমন হেদায়েত দিয়েছেন, আল্লাহ এদের তেমন দেননি। এটি ইবন যায়দের কথা হিসেবেই এখানে রইল, এর উপর আমরা কোনো যুক্তি দাঁড় করাচ্ছি না। কারণটা পরের আয়াত সূরার নিজের ভাষায় জানায়: আল্লাহ যা নাযিল করেছেন, তারা তা অপছন্দ করেছে (৪৭:৯)।"
          },
          {
            "en": "As-Sa'di looks at two sorts of work. The deeds with which they schemed against the truth came to nothing, and the scheme turned back on the schemers. The deeds they claimed to be doing for the face of Allah came to nothing as well. He is speaking of the people of this verse, not of believers. Still, his word is yaz'umun, they claim, and a reader may quietly ask how much of what he himself calls 'for Allah' would survive a close look.",
            "bn": "সা'দী দুই ধরনের কাজের কথা বলেন। যেসব কাজ দিয়ে তারা সত্যের বিরুদ্ধে চক্রান্ত করত, সেগুলো ব্যর্থ হয়েছে, চক্রান্ত ফিরে এসেছে চক্রান্তকারীদের দিকেই। আর যেসব কাজ আল্লাহর সন্তুষ্টির জন্য করছে বলে তারা দাবি করত, সেগুলোও বাতিল হয়ে গেছে। তিনি বলছেন এ আয়াতের লোকদের কথা, মুমিনদের কথা নয়। তবু তাঁর শব্দটি হলো ইয়ায'উমূন, তারা দাবি করে। পাঠক চুপচাপ নিজেকে জিজ্ঞেস করতে পারেন, আমি যাকে 'আল্লাহর জন্য' বলি, কাছ থেকে দেখলে তার কতটুকু টিকবে?"
          }
        ]
      },
      {
        "h": {
          "en": "When a Coin Holds the Rope",
          "bn": "রশি যখন টাকার হাতে"
        },
        "p": [
          {
            "en": "The same verb comes nearer home in a hadith that Ibn Kathir brings at this verse and for which al-Qurtubi names al-Bukhari. The Prophet ﷺ used ta'isa of the slave of the dinar and the dirham, the man who is content when he is given and discontented when he is not. The article on 36:60 quotes the wording of Bukhari 2886. The two commentators bring it for its word, and neither says that the verse came down about such a man.",
            "bn": "এই একই ক্রিয়া এক হাদিসে আমাদের অনেক কাছে চলে আসে। ইবন কাসীর এ আয়াতে হাদিসটি এনেছেন, আর কুরতুবী এর সূত্র হিসেবে বুখারীর নাম নিয়েছেন। নবী ﷺ তা'ইসা শব্দটি বলেছেন দিনার আর দিরহামের গোলাম সম্পর্কে, যে পেলে খুশি আর না পেলে নাখোশ। বুখারী ২৮৮৬-এর ভাষ্য ৩৬:৬০ আয়াতের আলোচনায় আছে। দুই তাফসীরকার হাদিসটি এনেছেন শব্দটির জন্য। আয়াতটি এমন কোনো লোককে নিয়ে নাযিল হয়েছে, দুজনের কেউ তা বলেননি।"
          },
          {
            "en": "Other wordings, in Bukhari 2887 and in Ibn Majah 4136, add a small picture: if a thorn pricks this man, may none draw it out. Ibn Kathir takes the clause to mean that Allah should not heal him. The words are the hadith's, about a heart owned by money, and are not ours to say over anyone who is ill or hurt. A thorn is about the smallest hurt there is, and most people have it out in a moment. Set beside 47:8, as this article sees it, the picture suits the word: a man brought down by something small, with nobody bending to help him.",
            "bn": "বুখারী ২৮৮৭ ও ইবন মাজাহ ৪১৩৬-এর বর্ণনায় ছোট্ট একটি ছবি যোগ হয়েছে: এই লোকের গায়ে কাঁটা বিঁধলে কেউ যেন তা তুলে না দেয়। ইবন কাসীর এর অর্থ করেন, আল্লাহ যেন তাকে আরোগ্য না দেন। কথাটা হাদিসের, টাকার হাতে বাঁধা পড়া মন নিয়ে। অসুস্থ বা আহত কোনো মানুষকে শোনানোর কথা এটি নয়। কাঁটা ফোটা তো সবচেয়ে ছোট কষ্টগুলোর একটা, বেশিরভাগ মানুষ মুহূর্তেই তা তুলে ফেলে। ৪৭:৮ আয়াতের পাশে রাখলে আমাদের চোখে ছবিটা শব্দটির সঙ্গে মিলে যায়: সামান্য জিনিসে কাবু হয়ে পড়ে আছে একজন মানুষ, আর তার দিকে কেউ ঝুঁকছে না।"
          },
          {
            "en": "Here the word reaches the reader's own heart. The man in the hadith is known by what pleases him and what upsets him. Someone may pray every day and still find that his whole mood was decided by what came in this month and what did not. The hadith does not turn such a person into one of those 47:8 speaks of, and nobody may say so of another. It leaves each of us with a private question: who is holding my rope?",
            "bn": "শব্দটি এখানে পাঠকের নিজের মনে এসে লাগে। হাদিসের লোকটিকে চেনা যায় কীসে সে খুশি হয় আর কীসে নারাজ হয়, তা দিয়ে। কেউ হয়তো রোজ নামাজ পড়ে, তবু তার মন ভালো থাকবে কি না তা ঠিক করে দেয় এ মাসে কত এলো আর কত এলো না। হাদিসটি তাকে ৪৭:৮ আয়াতের লোকদের একজন বানিয়ে দেয় না, অন্যের সম্পর্কে এমন কথা বলার অধিকারও কারও নেই। প্রত্যেকের জন্য সে রেখে যায় একান্ত নিজের একটি প্রশ্ন: আমার রশিটা কার হাতে?"
          }
        ]
      },
      {
        "h": {
          "en": "Allah's Words, Not Our Curse",
          "bn": "কথা আল্লাহর, আমাদের অভিশাপ নয়"
        },
        "p": [
          {
            "en": "So the limit needs stating firmly. 47:8 describes what its text describes, people who disbelieved as this surah portrays them, and what is said of them is said by Allah. The verse licenses nothing against any living person or community. It is not a prayer to say against a neighbour, a relative, an opponent, or the people of another faith or country, and it is no caption for anyone's illness, loss or disaster. How a living person's road will end is known to Allah alone.",
            "bn": "সীমাটা তাই জোর দিয়ে বলা দরকার। ৪৭:৮ আয়াত তা-ই বর্ণনা করে, যা এর ভাষায় আছে: এমন লোক, যারা কুফরি করেছে, যেভাবে এ সূরা তাদের ছবি এঁকেছে। তাদের সম্পর্কে যা বলা হয়েছে, তা বলেছেন আল্লাহ। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, প্রতিপক্ষ, অন্য ধর্ম বা অন্য দেশের মানুষের বিরুদ্ধে পড়ার দোয়া এটি নয়। কারও অসুখ, ক্ষতি বা দুর্যোগের গায়ে সেঁটে দেওয়ার কথাও নয়। জীবিত মানুষের পথ কোথায় গিয়ে শেষ হবে, তা জানেন শুধু আল্লাহ।"
          },
          {
            "en": "What the reader can carry away is smaller and closer. Part of it is a question of direction: whose obedience stands behind the work that fills my day? The rest comes from the old pair of calls, as a reflection on the word and not a ruling drawn from the verse. When somebody trips, in faith, in work or in good name, I can want him up. And for my own feet I can ask what 47:7 promises: that Allah make them firm.",
            "bn": "পাঠক যা সঙ্গে নিয়ে যেতে পারেন, তা আরও ছোট, আরও কাছের। তার একটা অংশ দিকের প্রশ্ন: যে কাজে আমার দিন ভরে থাকে, তার পেছনে কার আনুগত্য? বাকিটা আসে সেই পুরোনো দুই ডাক থেকে। এটি শব্দটি নিয়ে একটি ভাবনা, আয়াত থেকে বের করা কোনো বিধান নয়। কেউ যখন হোঁচট খায়, ঈমানে, কাজে বা সুনামে, তখন সে উঠে দাঁড়াক, আমি তা চাইতে পারি। আর নিজের পায়ের জন্য চাইতে পারি ৪৭:৭ আয়াতের প্রতিশ্রুত জিনিসটাই: আল্লাহ যেন আমার পা দৃঢ় রাখেন।"
          }
        ]
      }
    ]
  },
  "47:10": {
    "sections": [
      {
        "h": {
          "en": "A Question After Wasted Deeds",
          "bn": "নিষ্ফল আমলের পরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The two verses just before set the scene. Those who disbelieve, misery for them, and He has made their deeds go astray (47:8); that is because they disliked what Allah revealed, so He rendered their deeds worthless (47:9). Then the surah turns with a question: a-fa-lam yasiru fil-ard, have they not travelled through the land? Al-Qurtubi names the link. Having set out the states of the believer and the disbeliever, as an alert that faith is obligatory, Allah then joined this to looking. Al-Baghawi says it more briefly: then He made the disbelievers afraid.",
            "bn": "ঠিক আগের দুই আয়াত পটভূমি সাজিয়ে দিয়েছে। যারা কুফরি করে, তাদের জন্য দুর্ভোগ, আর তিনি তাদের আমল পথহারা করে দিয়েছেন (৪৭:৮)। কারণ আল্লাহ যা নাজিল করেছেন তারা তা অপছন্দ করেছে, তাই তিনি তাদের আমল নিষ্ফল করে দিয়েছেন (৪৭:৯)। এরপর সূরা মোড় নেয় এক প্রশ্নে: আফালাম ইয়াসীরূ ফিল আরদ, তারা কি দেশে দেশে ঘুরে বেড়ায়নি? দুই অংশের যোগসূত্র কুরতুবী ধরিয়ে দেন। মুমিন আর কাফিরের অবস্থা আল্লাহ আগে খুলে বলেছেন, যাতে বোঝা যায় ঈমান আনা ফরজ। তারপর সেই কথার সঙ্গে জুড়ে দিয়েছেন চোখ মেলে দেখার আহ্বান। বাগাভী আরও সংক্ষেপে বলেন: এরপর তিনি কাফিরদের ভয় দেখালেন।"
          },
          {
            "en": "The travelling and the looking already have their own pages here: 22:46, 27:69 and 30:9 take up who was being asked, which roads they knew, and what kind of seeing is meant. At-Tabari's note on this verse agrees with them. He calls the question a rebuke, since they used to journey to Syria and see the punishment Allah brought on the people of al-Hijr, Thamud, and to Yemen and see what befell Saba'. This article does not walk those roads again. It stays with the verse's last two clauses: dammara Allahu 'alayhim, and wa lil-kafirina amthaluha.",
            "bn": "ঘুরে বেড়ানো আর তাকিয়ে দেখার বিষয়টি এখানে আলাদা পাতায় আলোচিত হয়েছে। প্রশ্নটা কাদের করা হয়েছিল, কোন পথ তাদের চেনা ছিল, কেমন দেখা উদ্দেশ্য, এসব নিয়ে আছে ২২:৪৬, ২৭:৬৯ ও ৩০:৯। এ আয়াতে তাবারীর কথাও সেদিকেই যায়। তাঁর মতে প্রশ্নটা আসলে তিরস্কার। কারণ তারা শামে যেত আর হিজরবাসী সামূদের ওপর আল্লাহর নামানো শাস্তির চিহ্ন দেখত, ইয়ামানে যেত আর দেখত সাবার কী দশা হয়েছিল। সে পথে এ লেখা আর হাঁটবে না। এখানে মনোযোগ আয়াতের শেষ দুটি অংশে: দাম্মারাল্লাহু আলাইহিম, আর ওয়া লিলকাফিরীনা আমসালুহা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruin Brought Down Upon Them",
          "bn": "তাদের ওপর নামানো ধ্বংস"
        },
        "p": [
          {
            "en": "Dammara Allahu 'alayhim: Allah destroyed upon them. The verb comes with the preposition 'ala, upon, where an English reader might expect a plain object. Al-Qurtubi glosses it with two verbs, ahlakahum wa-sta'salahum: He destroyed them and pulled them out by the root. Then he adds a note on usage. One says dammarahu tadmiran, and one says dammara 'alayhi, and the two carry one meaning. Al-Baghawi needs a single word for the whole clause: ahlakahum, He destroyed them. Neither of them pauses longer over the phrase than that.",
            "bn": "দাম্মারাল্লাহু আলাইহিম: আল্লাহ তাদের ওপর ধ্বংস নামিয়েছেন। ক্রিয়াটির সঙ্গে এসেছে আলা, অর্থাৎ ওপরে, যেখানে সরাসরি কর্ম থাকলেই চলত বলে মনে হতে পারে। কুরতুবী দুটি ক্রিয়া দিয়ে এর অর্থ বলেন: আহলাকাহুম ওয়াসতা'সালাহুম, তিনি তাদের ধ্বংস করেছেন আর শিকড়সুদ্ধ উপড়ে ফেলেছেন। তারপর ব্যবহার নিয়ে ছোট্ট একটি মন্তব্য করেন। আরবরা দাম্মারাহু তাদমীরান যেমন বলে, দাম্মারা আলাইহি-ও বলে, আর দুটোর অর্থ একই। বাগাভীর কাছে পুরো অংশটার জন্য একটি শব্দই যথেষ্ট: আহলাকাহুম, তিনি তাদের ধ্বংস করেছেন। এর চেয়ে বেশি সময় দুজনের কেউই এ শব্দবন্ধে থামেন না।"
          },
          {
            "en": "That note is worth keeping in mind before building a sermon on a preposition. In English, upon them or over them can call up a roof falling from above. But al-Qurtubi treats the two forms as one meaning, so the weight of the clause does not rest on the 'ala. It rests on the subject. The verse does not say the earlier peoples declined, or were overtaken by circumstance. It names who did it: Allah destroyed them. The ruins the travellers passed were not an accident of history.",
            "bn": "একটি অব্যয়ের ওপর পুরো বক্তৃতা দাঁড় করানোর আগে মন্তব্যটা মনে রাখা ভালো। বাংলায় ওপরে কথাটা শুনলে চোখে ভাসতে পারে মাথার ওপর ছাদ ভেঙে পড়ার ছবি। তবে কুরতুবী দুই রূপকে একই অর্থের বলে ধরেছেন, তাই বাক্যের ভার আলা-র ওপর নয়। ভার কর্তার ওপর। আয়াত বলছে না যে আগের জাতিগুলো ধীরে ধীরে ক্ষয়ে গেছে, কিংবা পরিস্থিতির চাপে হারিয়ে গেছে। কে করেছেন, তা স্পষ্ট বলা আছে: আল্লাহ তাদের ধ্বংস করেছেন। পথিকেরা যে ধ্বংসাবশেষের পাশ দিয়ে যেত, তা ইতিহাসের কোনো দুর্ঘটনা ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls, Wealth and Schemes",
          "bn": "দেয়াল, সম্পদ আর চক্রান্ত"
        },
        "p": [
          {
            "en": "Destroyed upon them what? The verse leaves the object unspoken, and the English translation printed with the verse fills the gap with a bracket: destroyed [everything] over them. The commentators fill it too, each in his own way. At-Tabari paraphrases the clause as Allah's own question: did We not destroy them, and bring ruin upon their dwellings, and lay them waste? The Muyassar supplies a single object: Allah destroyed their homes upon them, diyarahum. For both, what fell upon the people was first of all the houses they lived in.",
            "bn": "তাদের ওপর কী ধ্বংস করা হলো? আয়াত তা খুলে বলেনি। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদ ফাঁকটা ভরেছে বন্ধনী দিয়ে: তাদের ওপর [সবকিছু] ধ্বংস করে দিয়েছেন। তাফসীরকারেরাও ফাঁকটা ভরেছেন, প্রত্যেকে নিজের মতো করে। তাবারী বাক্যটাকে আল্লাহর নিজের প্রশ্ন হিসেবে খুলে বলেন: আমি কি তাদের ধ্বংস করিনি, তাদের ঘরবাড়ি তাদের ওপর ভেঙে দিইনি, সেগুলো বিরান করে দিইনি? মুয়াসসার একটিমাত্র কর্ম যোগ করে: আল্লাহ তাদের ওপর তাদের ঘরবাড়ি ধ্বংস করে দিয়েছেন, দিয়ারাহুম। দুজনের কাছেই মানুষগুলোর ওপর প্রথমে যা ভেঙে পড়েছিল, তা তাদেরই বসতঘর।"
          },
          {
            "en": "As-Sa'di widens the list. Look right or left, he says, and these deniers find only peoples around them who perished and were destroyed, whom denial and disbelief uprooted until they fell still. Then he names what was destroyed upon them: their wealth and their homes. And he goes further with a bal, nay: He destroyed their deeds and their scheming, a'malahum wa-makrahum. For as-Sa'di the ruin did not stop at stone and property. What the people had worked at and plotted was brought down with the roofs.",
            "bn": "সা'দী তালিকাটা আরও বড় করেন। তিনি বলেন, এই অস্বীকারকারীরা ডানে-বাঁয়ে যেদিকেই তাকাক, চারপাশে দেখবে শুধু নিশ্চিহ্ন হয়ে যাওয়া জাতি। অস্বীকার আর কুফর তাদের শিকড়সুদ্ধ উপড়ে ফেলেছে, শেষে তারা নিভে গেছে। তারপর তিনি বলেন তাদের ওপর কী ধ্বংস হয়েছিল: তাদের সম্পদ আর ঘরবাড়ি। এরপর 'বরং' বলে আরও এগোন: তিনি ধ্বংস করেছেন তাদের আমল আর তাদের চক্রান্ত, আ'মালাহুম ওয়া মাকরাহুম। সা'দীর কাছে ধ্বংস পাথর আর সম্পত্তিতে থেমে থাকেনি। মানুষগুলো যা নিয়ে খেটেছিল, যা নিয়ে ফন্দি এঁটেছিল, ছাদের সঙ্গে সেসবও ধসে পড়েছিল।"
          },
          {
            "en": "Set beside the two verses before it, as-Sa'di's list reads like the same loss seen from outside. In 47:8 and 47:9 the deeds of those who disliked the revelation go astray and are made worthless. Here, in his gloss, the deeds and schemes of earlier deniers are destroyed along with their walls. He does not cite those verses at this point; the echo is the reader's to notice. But it changes what the travellers were being asked to see. A fallen house is the visible part. The wasted life that built it is what the surah has just warned of.",
            "bn": "আগের দুই আয়াতের পাশে রাখলে সা'দীর তালিকাকে মনে হয় একই ক্ষতির বাইরের চেহারা। ৪৭:৮ ও ৪৭:৯ আয়াতে, যারা ওহি অপছন্দ করেছে তাদের আমল পথহারা হয়, নিষ্ফল হয়ে যায়। আর এখানে তাঁর ব্যাখ্যায় আগের অস্বীকারকারীদের আমল আর চক্রান্ত ধ্বংস হয় দেয়ালের সঙ্গে সঙ্গে। এখানে তিনি ওই আয়াতগুলোর উল্লেখ করেননি, মিলটা পাঠকের নিজের চোখে পড়ার জিনিস। তবু এতে বদলে যায় পথিকদের কী দেখতে বলা হচ্ছে। ভেঙে পড়া ঘর হলো চোখে দেখা অংশ। যে জীবন সে ঘর গড়েছিল, তা বৃথা গেছে, আর ঠিক এ নিয়েই সূরা একটু আগে সতর্ক করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spared From Their Midst",
          "bn": "মাঝখান থেকে রক্ষা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the destruction with a second half the verse does not state. Allah punished them, he says, for their denial and their disbelief, and saved the believers from among them, min bayni azhurihim. Then he draws the link: wa li-hadha qala, and that is why He said, and for the disbelievers the like of it. The clause names the disbelievers because the earlier ruin did not fall on everyone. Those who believed in the messengers were brought out alive from the middle of their own people.",
            "bn": "ধ্বংসের কথা পড়তে গিয়ে ইবন কাসীর এর এমন এক দ্বিতীয় দিক জুড়ে দেন, যা আয়াতে খোলাখুলি বলা নেই। তিনি বলেন, আল্লাহ তাদের শাস্তি দিয়েছেন অস্বীকার আর কুফরের কারণে, আর মুমিনদের তাদের মাঝখান থেকে বাঁচিয়ে এনেছেন, মিন বাইনি আযহুরিহিম। তারপর যোগসূত্রটা টানেন: ওয়া লিহাযা কালা, এ কারণেই তিনি বলেছেন, আর কাফিরদের জন্য আছে এরই মতো। বাক্যাংশে কাফিরদের নাম এসেছে, কারণ আগের ধ্বংস সবার ওপর নামেনি। যারা রাসূলদের ওপর ঈমান এনেছিল, তাদের নিজ জাতির মাঝখান থেকে জীবিত বের করে আনা হয়েছিল।"
          },
          {
            "en": "As-Sa'di closes his comment on the same note: as for the believers, Allah rescues them from the punishment and gives them abundant reward. The article on 27:69 used this rescue as evidence for the Return; here it explains a single word, lil-kafirin. The next verse gives the reason in its own terms: Allah is the protector of those who believe, and the disbelievers have no protector (47:11). Ibn Kathir's grouped commentary attaches to that verse an exchange after Uhud, which al-Bukhari records in his Sahih (3039). It belongs to 47:11. No commentary read here attaches a hadith to 47:10 itself.",
            "bn": "সা'দীও তাঁর আলোচনা শেষ করেন একই সুরে: আর মুমিনদের আল্লাহ শাস্তি থেকে রক্ষা করেন এবং তাদের দেন প্রচুর প্রতিদান। ২৭:৬৯ আয়াতের প্রবন্ধে এই উদ্ধারকে পুনরুত্থানের প্রমাণ হিসেবে দেখানো হয়েছে। এখানে তা একটি শব্দের ব্যাখ্যা দেয়: লিলকাফিরীন। কারণটা পরের আয়াত নিজের ভাষায় বলে দেয়: আল্লাহ মুমিনদের অভিভাবক, আর কাফিরদের কোনো অভিভাবক নেই (৪৭:১১)। ইবন কাসীরের দলবদ্ধ তাফসীর সেই আয়াতের সঙ্গে উহুদের পরের একটি কথোপকথন জুড়ে দেয়, যা বুখারী তাঁর সহীহ গ্রন্থে (৩০৩৯) এনেছেন। সেটা ৪৭:১১-এর আলোচনার জিনিস। এখানে দেখা কোনো তাফসীর ৪৭:১০ আয়াতের সঙ্গে সরাসরি কোনো হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Like of What?",
          "bn": "কিসের মতো?"
        },
        "p": [
          {
            "en": "Wa lil-kafirina amthaluha: and for the disbelievers, its likes. The closing ha is a feminine pronoun, and the commentators ask what it points back to. Al-Qurtubi gives two answers. His own comes first: amthalu hadhihi al-fa'la, the likes of this deed, meaning the destruction itself. Then he reports a second: al-Zajjaj and at-Tabari say the ha returns to al-'aqiba, the end, so that the clause reads, for the disbelievers of Quraysh, the likes of the end of the earlier nations' denial, if they do not believe.",
            "bn": "ওয়া লিলকাফিরীনা আমসালুহা: আর কাফিরদের জন্য আছে এর অনুরূপ। শেষের হা স্ত্রীলিঙ্গ সর্বনাম। তাফসীরকারেরা প্রশ্ন তোলেন, এটি কোন শব্দের দিকে ফিরছে? কুরতুবী দুটি উত্তর দেন। প্রথমে নিজেরটা: আমসালু হাযিহিল ফা'লা, এই কাজের অনুরূপ, অর্থাৎ খোদ ধ্বংস। তারপর দ্বিতীয় মতটি জানান। যাজ্জাজ ও তাবারী বলেন, হা ফিরেছে আল-আকিবা অর্থাৎ পরিণামের দিকে। তখন অর্থ দাঁড়ায়: কুরাইশের কাফিরদের জন্য আছে আগের জাতিগুলোর অস্বীকারের পরিণামের অনুরূপ, যদি তারা ঈমান না আনে।"
          },
          {
            "en": "At-Tabari's own text bears out what al-Qurtubi relays. For the disbelievers of Quraysh who deny the Messenger, he writes, there are likes of the end that came to the earlier nations for denying their messengers. The Muyassar reads it the same way: the likes of that end which befell those nations. At-Tabari then cites Mujahid, through Ibn Abi Najih, with a slightly different turn: the like of what the first generations were destroyed by, a threat from Allah to them. Mujahid's wording looks at the means of ruin rather than its final state.",
            "bn": "কুরতুবী যা উদ্ধৃত করেছেন, তাবারীর নিজের লেখাতেও তা মেলে। তিনি লেখেন, রাসূলকে অস্বীকারকারী কুরাইশের কাফিরদের জন্য আছে সেই পরিণামের অনুরূপ, যা আগের জাতিগুলোর হয়েছিল নিজেদের রাসূলদের অস্বীকার করার কারণে। মুয়াসসারও একইভাবে পড়ে: সেসব জাতির ওপর যে পরিণাম নেমেছিল, তার অনুরূপ। এরপর তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন, যার ঝোঁক একটু ভিন্ন: প্রথম যুগের জাতিগুলোকে যা দিয়ে ধ্বংস করা হয়েছিল, তার মতো কিছু; এ তাদের প্রতি আল্লাহর এক হুমকি। মুজাহিদের ভাষা তাকায় ধ্বংসের উপায়ের দিকে, শেষ অবস্থার দিকে নয়।"
          },
          {
            "en": "The readings do not cancel each other, and the commentators do not argue the point at length. One points at the act of destruction, one at the outcome a people came to, one at the means by which it came. All three land on the same warning. The article keeps them side by side as al-Qurtubi does. One more feature is plain on the page: amthal is plural, likes and not a single like. None of the commentaries fetched here comments on the plural, so this article leaves it unexplained rather than guessing.",
            "bn": "মতগুলো একটি আরেকটিকে বাতিল করে না, আর তাফসীরকারেরাও এ নিয়ে লম্বা তর্কে যান না। একটি দেখায় ধ্বংসের কাজটিকে, একটি একটি জাতির শেষ পরিণতিকে, আরেকটি সে পরিণতি যে উপায়ে এসেছিল তাকে। তিনটিই গিয়ে থামে একই সতর্কবাণীতে। কুরতুবী যেমন রেখেছেন, এ লেখাও তেমনি পাশাপাশি রাখল। পাতায় আরেকটি জিনিস স্পষ্ট চোখে পড়ে: আমসাল শব্দটি বহুবচন, একটি নয়, অনেক অনুরূপ। এখানে সংগৃহীত কোনো তাফসীর এই বহুবচন নিয়ে কিছু বলেনি। তাই আন্দাজ না করে এ লেখা বিষয়টি ব্যাখ্যাহীনই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Disbelievers Are Meant",
          "bn": "কোন কাফিরদের কথা"
        },
        "p": [
          {
            "en": "Who are al-kafirin here? Most of the commentators fetched here read the word narrowly. Ma'arif al-Qur'an makes a grammatical case: the definite article al- in al-kafirin points to particular disbelievers, the disbelievers of Makkah, and the sentence warns them that as earlier generations were punished for their wrongdoing, they will meet a like fate. At-Tabari says the disbelievers of Quraysh who denied the Messenger ﷺ. Al-Qurtubi says Allah then threatened the idolaters of Makkah, and al-Baghawi uses almost the same words: He threatens the idolaters of Makkah.",
            "bn": "এখানে আল-কাফিরীন কারা? এখানে সংগৃহীত তাফসীরগুলোর বেশিরভাগ শব্দটিকে সংকীর্ণ অর্থে পড়ে। মাআরিফুল কুরআন ব্যাকরণ দিয়ে যুক্তি দেয়: আল-কাফিরীন শব্দের আলিফ-লাম নির্দিষ্ট কিছু কাফিরকে বোঝায়, অর্থাৎ মক্কার কাফিরদের। বাক্যটি তাদের সতর্ক করছে, আগের প্রজন্মগুলো যেমন নিজেদের অন্যায়ের শাস্তি পেয়েছে, তোমরাও তেমন পরিণতির মুখোমুখি হবে। তাবারী বলেন, রাসূল ﷺ-কে অস্বীকারকারী কুরাইশের কাফিররা। কুরতুবী বলেন, এরপর আল্লাহ মক্কার মুশরিকদের হুমকি দিলেন। বাগাভীর ভাষাও প্রায় এক: তিনি মক্কার মুশরিকদের হুমকি দিচ্ছেন।"
          },
          {
            "en": "As-Sa'di reads it wide. For the disbelievers in every time and place, he writes, there are likes of these grievous outcomes and blameworthy punishments. So the commentators differ: one group fixes the clause on the Makkans who first heard it, and as-Sa'di extends it as a pattern without limit of time or place. Both readings are kept here, with no ruling between them. Al-Qurtubi and al-Baghawi also attach a condition, in lam yu'minu, if they do not believe; how that condition works is followed through in the article on 27:69.",
            "bn": "সা'দী শব্দটিকে পড়েন ব্যাপক অর্থে। তিনি লেখেন, সব যুগে সব জায়গার কাফিরদের জন্য আছে এমন ভয়াবহ পরিণাম আর নিন্দনীয় শাস্তির অনুরূপ। অর্থাৎ তাফসীরকারদের মধ্যে মতভেদ আছে। একদল বাক্যাংশটিকে বাঁধেন মক্কার সেই লোকদের সঙ্গে, যারা প্রথম এটি শুনেছিল। সা'দী একে দেখেন এক নিয়ম হিসেবে, যা কোনো যুগ বা জায়গায় সীমাবদ্ধ নয়। এখানে দুটি মতই রাখা হলো, কোনোটির পক্ষে রায় না দিয়ে। কুরতুবী ও বাগাভী একটি শর্তও জুড়ে দেন: ইন লাম ইউমিনূ, যদি তারা ঈমান না আনে। শর্তটি কীভাবে কাজ করে, তা ২৭:৬৯ আয়াতের প্রবন্ধে বিস্তারিত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastened, or Held Back",
          "bn": "এখনই, নাকি পরের জন্য তোলা"
        },
        "p": [
          {
            "en": "When would the likes come? At-Tabari specifies their kind: min al-'adhab al-'ajil, of the hastened punishment, which comes in this world. For him the threat to Quraysh was of the same order as what the earlier nations had met. Ibn Kathir's grouped commentary, which runs from 47:10 to 47:13, adds another angle in its note on 47:13. He calls the passage a great threat and severe warning to the people of Makkah: if Allah destroyed earlier nations for denying their messengers, what did these expect in this world and the next?",
            "bn": "অনুরূপ শাস্তি কখন আসবে? তাবারী এর ধরন নির্দিষ্ট করে দেন: মিনাল আযাবিল আজিল, ত্বরিত শাস্তির মধ্য থেকে, যা দুনিয়াতেই আসে। তাঁর কাছে কুরাইশের প্রতি হুমকিটা ছিল আগের জাতিগুলো যা ভোগ করেছিল, সেই জাতের। ইবন কাসীরের দলবদ্ধ তাফসীর ৪৭:১০ থেকে ৪৭:১৩ পর্যন্ত চলে। ৪৭:১৩-এর আলোচনায় তিনি আরেকটি দিক যোগ করেন। তিনি এ অংশকে বলেন মক্কাবাসীর প্রতি বিরাট হুমকি ও কঠোর সতর্কবাণী। আগের জাতিগুলোকে রাসূলদের অস্বীকারের জন্য আল্লাহ যদি ধ্বংস করে থাকেন, তবে এরা দুনিয়া ও আখিরাতে নিজেদের জন্য কী আশা করে?"
          },
          {
            "en": "Then he adds a qualification. If the torment were lifted from many of them in this life, by the blessing of the presence of the Messenger, the Prophet of Mercy, it would be stored up for them in the next, and he cites 11:20: the punishment will be doubled for them. So at-Tabari names the worldly punishment, while Ibn Kathir allows that for many it might be held back to the Hereafter. These are two emphases more than a quarrel, and this article reports both as they stand.",
            "bn": "এরপর তিনি আরেকটি কথা যোগ করেন। রহমতের নবী, রাসূল ﷺ-এর উপস্থিতির বরকতে দুনিয়াতে তাদের অনেকের ওপর থেকে শাস্তি তুলে নেওয়া হলেও, তা আখিরাতের জন্য তাদের নামে জমা থাকবে। প্রমাণ হিসেবে তিনি আনেন ১১:২০ আয়াত: তাদের শাস্তি দ্বিগুণ করা হবে। তাহলে তাবারী নির্দিষ্ট করছেন দুনিয়ার শাস্তি, আর ইবন কাসীর সুযোগ রাখছেন যে অনেকের বেলায় তা আখিরাত পর্যন্ত পিছিয়ে যেতে পারে। একে বিরোধের চেয়ে দুই দিকে জোর দেওয়া বলাই ভালো। এ লেখা দুটিকেই যেমন আছে তেমন তুলে ধরল।"
          }
        ]
      },
      {
        "h": {
          "en": "To Be Heeded, Not Aimed",
          "bn": "মানার জন্য, তাক করার জন্য নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: earlier peoples whom Allah destroyed after they denied their messengers, and a warning to those, in most of these commentators' reading the deniers of Makkah, who were rejecting the Prophet ﷺ at the time. It licenses nothing against any living person or community. It names no present-day people or nation, and it gives no reader the right to point at a disaster, a ruined city or a suffering population and declare it the likes promised here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে, যা এর ভাষায় আছে: আগের কিছু জাতি, যারা রাসূলদের অস্বীকার করার পর আল্লাহ তাদের ধ্বংস করেছেন, আর তাদের প্রতি এক সতর্কবাণী, যারা সে সময় নবী ﷺ-কে প্রত্যাখ্যান করছিল। এখানকার বেশিরভাগ তাফসীরকারের মতে তারা মক্কার অস্বীকারকারীরা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি বা দেশের নাম এতে নেই। কোনো দুর্যোগ, কোনো ধ্বংসপ্রাপ্ত শহর বা কোনো বিপন্ন জনগোষ্ঠীর দিকে আঙুল তুলে এটাকেই এখানে প্রতিশ্রুত অনুরূপ শাস্তি বলে ঘোষণা করার অধিকারও এটি কাউকে দেয় না।"
          },
          {
            "en": "Even as-Sa'di's wide reading does not change that. He describes how Allah deals with disbelief across time; he does not hand his reader a list of who has met it. Who has disbelieved, and what has befallen whom and why, belongs to Allah's knowledge and judgement. The verse is spoken in the voice of a warning, and al-Qurtubi and al-Baghawi both hang it on an if: if they do not believe. A warning with a condition is meant to be heeded by the one who hears it, not used against someone else.",
            "bn": "সা'দীর ব্যাপক ব্যাখ্যাও এ কথা বদলায় না। তিনি বলছেন কুফরের সঙ্গে আল্লাহর আচরণ সব যুগে কেমন, পাঠকের হাতে এমন কোনো তালিকা তুলে দিচ্ছেন না যে কার ওপর তা নেমেছে। কে কুফরি করেছে, কার ওপর কী বিপদ এসেছে আর কেন, সে জ্ঞান ও বিচার আল্লাহর। আয়াতের সুর সতর্কবাণীর। কুরতুবী ও বাগাভী দুজনেই একে একটি শর্তে বেঁধেছেন: যদি তারা ঈমান না আনে। শর্তযুক্ত সতর্কবাণী শ্রোতার নিজের মানার জন্য, অন্যের বিরুদ্ধে ব্যবহারের জন্য নয়।"
          },
          {
            "en": "So the verse comes back to whoever is reading it. The surah has just said that deeds can be made worthless, and as-Sa'di's gloss shows deeds and schemes destroyed along with walls. That is the question worth carrying out of this verse: not which nation deserves the likes, but what I am building, and whether it rests on what Allah revealed or on something I would rather He had not. A ruin seen from the road is a lesson only if the traveller lets it speak about his own house.",
            "bn": "তাই আয়াত ফিরে আসে পাঠকের নিজের কাছে। সূরা একটু আগেই বলেছে, আমল নিষ্ফল হয়ে যেতে পারে। আর সা'দীর ব্যাখ্যায় দেয়ালের সঙ্গে আমল আর চক্রান্তও ধ্বংস হয়। এ আয়াত থেকে যে প্রশ্নটা সঙ্গে নিয়ে যাওয়ার মতো, তা এই নয় যে কোন জাতি অনুরূপ শাস্তির যোগ্য। প্রশ্ন হলো, আমি কী গড়ছি? তার ভিত কি আল্লাহর নাজিল করা বাণী, নাকি এমন কিছু যা নাজিল না হলেই আমি খুশি হতাম? পথের ধারের ধ্বংসাবশেষ তখনই শিক্ষা হয়, যখন পথিক তাকে নিজের ঘরের কথা বলতে দেয়।"
          }
        ]
      }
    ]
  },
  "47:12": {
    "sections": [
      {
        "h": {
          "en": "Two Halves, Two Times",
          "bn": "দুই ভাগ, দুই সময়"
        },
        "p": [
          {
            "en": "The verse is one sentence cut into two halves. In the first, Allah is the actor: inna Allaha yudkhilu, Allah admits those who believed and did righteous deeds into gardens beneath which rivers flow. In the second, the actors are the others, wa-lladhina kafaru, and what they do is described in two verbs, yatamatta'una wa ya'kuluna: they enjoy themselves and they eat, as livestock eat. Then a short clause with no verb at all closes the sentence: wa-n-naru mathwan lahum, and the Fire is a lodging for them.",
            "bn": "আয়াতটি একটিমাত্র বাক্য, দুই ভাগে কাটা। প্রথম ভাগে কাজ করছেন আল্লাহ: ইন্নাল্লাহা ইউদখিলু, যারা ঈমান এনেছে আর নেক আমল করেছে, আল্লাহ তাদের প্রবেশ করান এমন বাগানে, যার নিচ দিয়ে নদী বয়ে যায়। দ্বিতীয় ভাগে কাজ করছে অন্যরা, ওয়াল্লাযীনা কাফারু। তাদের কাজ দুটি ক্রিয়ায় বলা: ইয়াতামাত্তাউনা ওয়া ইয়া'কুলূনা, তারা ভোগ করে আর খায়, যেমন পশু খায়। শেষে একটি ছোট বাক্য, যাতে কোনো ক্রিয়াই নেই: ওয়ান্নারু মাসওয়ান লাহুম, আর আগুনই তাদের ঠিকানা।"
          },
          {
            "en": "Ibn Kathir reads the three parts as belonging to three different times. The admission into gardens is, in his gloss, on the Day of Resurrection. The enjoying and eating are fi dunyahum, in their worldly life, where they enjoy it and eat from it. The Fire as their lodging is yawma jaza'ihim, on the day of their recompense. So the verse sets a present scene between two future ones: what the deniers are doing now, framed by where the two groups are going.",
            "bn": "ইবন কাসীর তিনটি অংশকে তিন ভিন্ন সময়ের সঙ্গে মেলান। তাঁর ব্যাখ্যায় বাগানে প্রবেশ ঘটবে কিয়ামতের দিন। ভোগ আর খাওয়া হলো ফী দুনইয়াহুম, তাদের দুনিয়ার জীবনে, যেখানে তারা দুনিয়া উপভোগ করে আর তা থেকে খায়। আর আগুন তাদের ঠিকানা হবে ইয়াওমা জাযাইহিম, তাদের প্রতিফলের দিনে। ফলে আয়াতটি দুটি ভবিষ্যৎ দৃশ্যের মাঝখানে একটি বর্তমান দৃশ্য বসিয়ে দেয়। অস্বীকারকারীরা এখন কী করছে, তার দুই পাশে দুই দলের গন্তব্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Left to Themselves",
          "bn": "নিজেদের হাতে ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "The verse just before, 47:11, begins with dhalika, that is because, and turns back to what 47:10 has just said: Allah is the mawla, the protector, of those who believe, and the deniers have no mawla. As-Sa'di reads 47:12 as the unfolding of exactly that sentence. Having said that He is the wali of the believers, Allah mentions what He will do for them in the Hereafter, the entry into gardens. Having said that the deniers have no mawla, He mentions what became of them in this world.",
            "bn": "ঠিক আগের আয়াত ৪৭:১১ শুরু হয় যালিকা দিয়ে, অর্থাৎ এর কারণ এই। আয়াতটি ফিরে তাকায় ৪৭:১০-এ সদ্য বলা কথার দিকে: যারা ঈমান আনে আল্লাহ তাদের মাওলা, অভিভাবক, আর অস্বীকারকারীদের কোনো মাওলা নেই। সা'দী ৪৭:১২ আয়াতকে পড়েন ঠিক সেই বাক্যেরই বিস্তার হিসেবে। আল্লাহ মুমিনদের ওয়ালী, এ কথা বলার পর তিনি জানান আখিরাতে তাদের জন্য কী করবেন: বাগানে প্রবেশ। আর অস্বীকারকারীদের কোনো মাওলা নেই, এ কথা বলার পর তিনি জানান দুনিয়ায় তাদের কী দশা হলো।"
          },
          {
            "en": "What became of them, in as-Sa'di's words, is that wukilu ila anfusihim: they were handed over to themselves. With no protector, they did not take on the qualities of muru'a, of decency and manliness, nor the qualities that make a person human, but went down from them step after step until they became like livestock. On this reading the likeness grows out of the line before it: it describes what a self left to its own pull becomes.",
            "bn": "সা'দীর ভাষায় তাদের দশা হলো উকিলূ ইলা আনফুসিহিম: তাদের নিজেদের হাতেই ছেড়ে দেওয়া হলো। অভিভাবক না থাকায় তারা মুরুওয়াতের গুণ, অর্থাৎ ভদ্রতা আর মর্যাদাবোধ, অর্জন করেনি। মানুষকে মানুষ বানায় যে গুণগুলো, সেগুলোও ধরেনি। বরং ধাপে ধাপে সেখান থেকে নেমে গিয়ে পশুর মতো হয়ে গেছে। এই পাঠে উপমাটা আগের বাক্য থেকেই জন্ম নেয়। মানুষকে তার নিজের টানের হাতে ছেড়ে দিলে সে কী হয়ে যায়, উপমাটা তারই ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards Given as Honour",
          "bn": "সম্মান হিসেবে দেওয়া বাগান"
        },
        "p": [
          {
            "en": "At-Tabari opens his gloss with the name itself: Allah, to whom belongs the divinity that befits none besides Him, admits those who believed in Allah and His Messenger into basatin, orchards, with rivers running beneath their trees. He adds why: yaf'alu dhalika bihim takrimatan, He does that to them as an honour for their faith in Him and His Messenger. The Muyassar keeps the same two points, faith in Allah and His Messenger and the gardens given takrimatan lahum, as an honour to them.",
            "bn": "তাবারী ব্যাখ্যা শুরু করেন নামটি দিয়েই: আল্লাহ, যাঁর উলূহিয়্যাত আর কারও জন্য শোভা পায় না, তিনি আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনা লোকদের প্রবেশ করান বাসাতীনে, অর্থাৎ ফলের বাগানে, যার গাছের নিচ দিয়ে নদী বয়ে যায়। কেন, তাও তিনি বলেন: ইয়াফআলু যালিকা বিহিম তাকরিমাতান। আল্লাহ ও তাঁর রাসূলের প্রতি তাদের ঈমানের সম্মানে তিনি তাদের সঙ্গে এমন আচরণ করেন। মুয়াসসারও এই দুটি কথা ধরে রাখে: আল্লাহ ও রাসূলের প্রতি ঈমান, আর বাগান দেওয়া হবে তাকরিমাতান লাহুম, তাদের সম্মান জানাতে।"
          },
          {
            "en": "As-Sa'di lingers on the rivers for a moment: they water those blossoming orchards and those fresh, fruit-bearing trees, with every delightful kind and every delicious fruit. Al-Qurtubi, by contrast, says only that this clause has already been discussed in more than one place. The fuller picture of these rivers comes three verses later, in 47:15, which names them one by one; that verse has its own reflection here, and this one keeps its eyes on the contrast that follows.",
            "bn": "সা'দী নদীগুলোর কাছে একটু থামেন: এগুলো পানি দেয় সেই ফুলে ভরা বাগানে আর সতেজ ফলবান গাছে, যেখানে আছে সব রকমের মনোহর জিনিস আর সব রকমের সুস্বাদু ফল। কুরতুবী অবশ্য শুধু এটুকু বলেন যে এই অংশের আলোচনা আগে একাধিক জায়গায় হয়ে গেছে। নদীগুলোর পূর্ণ ছবি আসে তিন আয়াত পরে, ৪৭:১৫ আয়াতে, সেখানে একে একে তাদের নাম আছে। সে আয়াতের আলাদা আলোচনা এখানে আছে, তাই এ লেখা চোখ রাখে পরের বৈপরীত্যের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoyment of What Crumbles",
          "bn": "ঝরে পড়া জিনিসের ভোগ"
        },
        "p": [
          {
            "en": "Yatamatta'una, they enjoy themselves, stands in the verse without an object. The Qur'an does not say what it is they enjoy, only that enjoying is what they do, set beside eating as its twin. At-Tabari fills the gap: they enjoy, in this world, its hutam, its riyash and its zina. Hutam is what breaks and crumbles; riyash is goods and finery; zina is adornment. He then gives all three a pair of adjectives, al-faniya ad-darisa: perishing, and wearing away like a fading trace.",
            "bn": "ইয়াতামাত্তাউনা, তারা ভোগ করে। আয়াতে ক্রিয়াটির কোনো কর্ম নেই। তারা ঠিক কী ভোগ করে, কুরআন তা বলে না। শুধু বলে, ভোগ করাই তাদের কাজ, আর খাওয়াকে তার পাশে জোড়া হিসেবে রাখে। তাবারী শূন্যস্থান পূরণ করেন: তারা এই দুনিয়ায় ভোগ করে এর হুতাম, রিয়াশ আর যীনাত। হুতাম মানে যা ভেঙে চুরমার হয়ে যায়, রিয়াশ মানে মালপত্র আর জাঁকজমক, যীনাত মানে সাজসজ্জা। তারপর তিনটির গায়ে তিনি দুটি বিশেষণ জুড়ে দেন, আল-ফানিয়া আদ-দারিসা: যা ধ্বংস হয়ে যায়, আর মুছে যাওয়া চিহ্নের মতো ক্ষয়ে যায়।"
          },
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all place the enjoyment in the dunya, and the Muyassar speaks of their tamattu' bi-d-dunya, their enjoyment of this world. Al-Qurtubi and al-Baghawi then add a saying they introduce only with qila, it is said: the believer in this world takes provision, yatazawwad; the hypocrite adorns himself, yatazayyan; and the kafir enjoys, yatamatta'. They give no name for it, and it is reported here as they report it, an unattributed saying set beside the verse.",
            "bn": "ইবন কাসীর, কুরতুবী আর বাগাভী তিনজনই বলেন, এই ভোগ দুনিয়ার জীবনে। মুয়াসসারও বলে তাদের তামাত্তু' বিদ-দুনইয়া, অর্থাৎ দুনিয়া উপভোগের কথা। এরপর কুরতুবী ও বাগাভী একটি উক্তি যোগ করেন, যার শুরুতে শুধু কীলা, অর্থাৎ বলা হয়: মুমিন দুনিয়ায় পাথেয় সংগ্রহ করে, ইয়াতাযাওয়াদ। মুনাফিক নিজেকে সাজায়, ইয়াতাযাইয়ান। আর কাফির ভোগ করে, ইয়াতামাত্তা'। উক্তিটি কার, তাঁরা তা বলেননি। এখানেও তাই সেভাবেই আনা হলো, আয়াতের পাশে রাখা নামহীন এক উক্তি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings of the Livestock Likeness",
          "bn": "পশুর উপমার নানা পাঠ"
        },
        "p": [
          {
            "en": "Kama ta'kulu l-an'am, as livestock eat. At-Tabari's gloss is the longest. They eat in this world ghayra mufakkirina fi l-ma'ad, without thinking of the return, and without taking lesson from the proofs Allah set out for His creation, which lead to knowing His oneness and the truthfulness of His messengers. So their likeness, eating without knowledge or understanding, is that of livestock, al-baha'im al-musakhkhara, the beasts put to service, whose only concern is fodder. The Muyassar repeats that last phrase: livestock with no concern but feeding.",
            "bn": "কামা তা'কুলুল আনআম, যেমন পশু খায়। এর সবচেয়ে দীর্ঘ ব্যাখ্যা তাবারীর। তারা দুনিয়ায় খায় গাইরা মুফাক্কিরীনা ফিল মাআদ, অর্থাৎ ফিরে যাওয়ার কথা না ভেবে। আল্লাহ তাঁর সৃষ্টির সামনে নানা প্রমাণ সাজিয়ে রেখেছেন, যেগুলো তাঁর একত্ব আর রাসূলদের সত্যতা চিনিয়ে দেয়। সেগুলো থেকেও তারা শিক্ষা নেয় না। জ্ঞান আর বোঝাপড়া ছাড়াই তারা খায়, তাই তাদের উপমা আল-বাহাইম আল-মুসাখখারা, কাজে খাটানো চতুষ্পদ পশু, খাবার ছাড়া যাদের আর কোনো ভাবনা নেই। মুয়াসসার শেষ কথাটাই আবার বলে: খাওয়া ছাড়া যে পশুর আর কোনো চিন্তা নেই।"
          },
          {
            "en": "Ibn Kathir looks at the manner of eating. They enjoy their worldly life and eat from it ka-akli l-an'am, khadman wa qadman, a pair of words the abridged English renders as munching and gnawing, and laysa lahum himma illa fi dhalik: they have no concern other than that. The abridged English adds the words with greed in parentheses; that is the translator's gloss, and the Arabic consulted here has no such word. What Ibn Kathir's own text stresses is the single concern.",
            "bn": "ইবন কাসীর তাকান খাওয়ার ধরনের দিকে। তারা দুনিয়ার জীবন উপভোগ করে আর তা থেকে খায় কাআকলিল আনআম, খাদমান ওয়া কাদমান। সংক্ষিপ্ত ইংরেজি সংস্করণ এই জোড়া শব্দকে বলেছে চিবানো আর কামড়ানো। তারপর লাইসা লাহুম হিম্মাতুন ইল্লা ফী যালিক: এ ছাড়া তাদের আর কোনো চিন্তা নেই। সংক্ষিপ্ত ইংরেজি সংস্করণ বন্ধনীতে লোভের সঙ্গে কথাটি যোগ করেছে। ওটা অনুবাদকের নিজের ব্যাখ্যা, এখানে পাওয়া আরবি পাঠে এমন কোনো শব্দ নেই। ইবন কাসীরের নিজের পাঠ জোর দেয় ওই একটিমাত্র চিন্তার উপর।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give nearly the same words: they have no concern but their bellies and their private parts, and they are sahun, heedless, of what lies in their tomorrow; al-Baghawi adds lahun, distracted. As-Sa'di goes furthest: like livestock that have no 'aql, no reason, and no merit, their greatest concern and aim is enjoying the pleasures and desires of this world, so that you see their outward and inward movements circling those pleasures and never passing beyond them to what holds real good and happiness.",
            "bn": "কুরতুবী আর বাগাভী প্রায় একই কথা বলেন: পেট আর লজ্জাস্থান ছাড়া তাদের আর কোনো চিন্তা নেই, আর আগামী দিনে কী আছে সে ব্যাপারে তারা সাহূন, উদাসীন। বাগাভী যোগ করেন লাহূন, অন্যমনস্ক। সা'দী সবচেয়ে দূর পর্যন্ত যান। যে পশুর আকল নেই, কোনো মর্যাদা নেই, তার মতোই তাদের সবচেয়ে বড় চিন্তা আর লক্ষ্য দুনিয়ার মজা আর কামনা ভোগ করা। ফলে আপনি দেখবেন, তাদের বাইরের আর ভেতরের সব নড়াচড়া ওই মজাকে ঘিরেই ঘোরে। আসল কল্যাণ আর সুখ যেখানে, সেদিকে তা কখনো এগোয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Concern, Not the Plate",
          "bn": "দোষ থালায় নয়, চিন্তায়"
        },
        "p": [
          {
            "en": "Set side by side, the six Arabic commentaries consulted for this verse share a single word. At-Tabari and the Muyassar say the livestock have no hamm or himma but fodder; Ibn Kathir says these people have no himma but that, and al-Qurtubi and al-Baghawi none but their bellies and private parts; as-Sa'di speaks of jullu hammihim, the greater part of their concern. Each places the likeness in what fills a person's attention, and none of them, in the text consulted here, faults eating as such. Where they differ is in what they name as missing.",
            "bn": "এই আয়াতের জন্য সংগ্রহ করা ছয়টি আরবি তাফসীর পাশাপাশি রাখলে একটি শব্দ সবখানে মেলে। তাবারী আর মুয়াসসার বলেন, খাবার ছাড়া পশুর কোনো হাম্ম বা হিম্মাহ নেই। ইবন কাসীর বলেন, ওই ভোগ আর খাওয়া ছাড়া এই লোকদের কোনো হিম্মাহ নেই। কুরতুবী আর বাগাভী বলেন, পেট আর লজ্জাস্থান ছাড়া নেই। সা'দী বলেন জুল্লু হাম্মিহিম, তাদের চিন্তার বড় অংশ। সবাই উপমাটাকে বসান মানুষের মনোযোগ কী দিয়ে ভরা তার উপর। এখানে পাওয়া পাঠে তাঁদের কেউই খাওয়াকে নিজে থেকে দোষ বলেননি। তাঁদের পার্থক্য শুধু এখানে: কী অনুপস্থিত, তা তাঁরা ভিন্ন ভিন্ন নামে চিনিয়ে দেন।"
          },
          {
            "en": "Ibn Kathir then attaches a hadith, with the words wa li-hadha thabata fi s-sahih, and for this reason it is established in the Sahih. In al-Bukhari's wording, hadith 5393, Nafi' said: Ibn 'Umar never used to eat unless a poor man was brought to eat with him. I brought in a man to eat with him, and he ate a great deal, so Ibn 'Umar said: Nafi', do not bring this man in to me; I heard the Prophet ﷺ say: The believer eats in one intestine, and the kafir eats in seven intestines.",
            "bn": "এরপর ইবন কাসীর একটি হাদিস জুড়ে দেন, এই কথা বলে: ওয়া লিহাযা সাবাতা ফিস সহীহ, আর এ কারণেই সহীহ গ্রন্থে সাব্যস্ত আছে। বুখারীর শব্দে, হাদিস ৫৩৯৩, নাফি' বলেন: ইবন উমার (রাঃ) কোনো মিসকীনকে সঙ্গে খেতে না আনা পর্যন্ত খেতেন না। আমি একজন লোককে তাঁর সঙ্গে খাওয়ার জন্য নিয়ে এলাম। সে অনেক খেল। তখন ইবন উমার (রাঃ) বললেন: নাফি', এই লোককে আমার কাছে আর এনো না। আমি নবী ﷺ-কে বলতে শুনেছি: মুমিন খায় একটি নাড়িতে, আর কাফির খায় সাতটি নাড়িতে।"
          },
          {
            "en": "Al-Bukhari placed the narration in his Sahih. It is a general saying: it does not mention this verse, and its link to 47:12 is Ibn Kathir's. The published English of the hadith adds glosses in parentheses, satisfied with a little food and eats much food; those are the translator's, not the narration's. The narration does not say who the guest was or what he believed. Neither the verse nor the hadith hands anyone a way to read another person's faith off his plate.",
            "bn": "বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। কথাটা সাধারণ: এতে এই আয়াতের উল্লেখ নেই, আর ৪৭:১২ আয়াতের সঙ্গে একে জুড়েছেন ইবন কাসীর। হাদিসটির প্রকাশিত ইংরেজিতে বন্ধনীর ভেতরে কিছু ব্যাখ্যা আছে, যেমন অল্প খাবারে তুষ্ট আর বেশি খায়। ওগুলো অনুবাদকের, বর্ণনার নিজের নয়। অতিথি কে ছিল বা কী বিশ্বাস করত, বর্ণনায় তা বলা নেই। কারও থালা দেখে তার ঈমান মাপার কোনো উপায় এ আয়াতও দেয় না, এ হাদিসও না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lodging Made Ready",
          "bn": "প্রস্তুত করে রাখা ঠিকানা"
        },
        "p": [
          {
            "en": "The last clause, wa-n-naru mathwan lahum, is read by each commentator as a place of staying. At-Tabari: the Fire, the Fire of Jahannam, is a maskan and a ma'wa for them, a dwelling and a shelter, to which they come after their deaths. The Muyassar uses the same pair of words. Al-Qurtubi glosses mathwa as maqam wa manzil, a place to remain and a place to lodge. Ibn Kathir does not define the word but fixes its time: yawma jaza'ihim, on the day of their recompense.",
            "bn": "শেষ অংশ ওয়ান্নারু মাসওয়ান লাহুম, প্রত্যেক মুফাসসির একে পড়েন থেকে যাওয়ার জায়গা হিসেবে। তাবারী বলেন: আগুন, অর্থাৎ জাহান্নামের আগুন, তাদের মাসকান আর মা'ওয়া, বাসস্থান আর আশ্রয়স্থল। মৃত্যুর পর তারা সেখানেই গিয়ে পৌঁছাবে। মুয়াসসারও এই জোড়া শব্দই ব্যবহার করে। কুরতুবী মাসওয়ার ব্যাখ্যা দেন মাকাম ওয়া মানযিল, থাকার জায়গা আর ওঠার জায়গা। ইবন কাসীর শব্দটির সংজ্ঞা দেন না, তবে সময়টা বেঁধে দেন: ইয়াওমা জাযাইহিম, তাদের প্রতিফলের দিনে।"
          },
          {
            "en": "As-Sa'di ties the clause to everything before it with wa li-hadha, and for this reason: because their whole concern circled the pleasures of this world, the Fire was their mathwa, a manzil mu'add, a lodging made ready, which they do not leave and whose punishment is not lightened for them. The text's own shape is worth noticing too. The believers' half has a verb with Allah as its subject; this half ends without a verb, a plain statement of where they remain.",
            "bn": "সা'দী এই অংশকে আগের সব কথার সঙ্গে বাঁধেন ওয়া লিহাযা দিয়ে, অর্থাৎ এ কারণেই। তাদের সব চিন্তা যেহেতু দুনিয়ার মজাকে ঘিরেই ঘুরত, তাই আগুন হলো তাদের মাসওয়া, মানযিলুন মুআদ্দুন, প্রস্তুত করে রাখা ঠিকানা। সেখান থেকে তারা বের হবে না, আর তাদের শাস্তিও হালকা করা হবে না। আয়াতের নিজের গড়নটাও লক্ষ করার মতো। মুমিনদের অংশে একটি ক্রিয়া আছে, যার কর্তা আল্লাহ। এই অংশ শেষ হয় কোনো ক্রিয়া ছাড়াই, তারা কোথায় থাকবে তার সোজা বিবৃতি দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom It Names, Who Reads",
          "bn": "কাদের কথা, কে পড়ছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. At-Tabari identifies alladhina kafaru here as those who denied the oneness of Allah and belied His Messenger ﷺ, and the verse speaks only of what it names: a group, its present conduct and its end, with that end stated by Allah about the Day of Recompense. It licenses nothing against any living person or community. It is not a name to call any people, and the likeness to livestock is not an insult to throw at a neighbour of another faith. No reader holds the verdict it announces.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী এখানে আল্লাযীনা কাফারু বলতে বোঝান তাদের, যারা আল্লাহর একত্ব অস্বীকার করেছে আর তাঁর রাসূল ﷺ-কে মিথ্যা বলেছে। আয়াতটি শুধু সেটুকুই বর্ণনা করে যা পাঠে আছে: একটি দল, তাদের বর্তমান আচরণ আর তাদের পরিণাম। সেই পরিণামের কথা আল্লাহ নিজে বলেছেন প্রতিফলের দিন সম্পর্কে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো জাতিকে এ নামে ডাকা চলে না, আর পশুর উপমাটাও ভিন্ন ধর্মের প্রতিবেশীর দিকে ছুড়ে মারার গালি নয়। আয়াত যে রায় ঘোষণা করে, তা কোনো পাঠকের হাতে নেই।"
          },
          {
            "en": "What the verse leaves in the reader's own hands is the other half of the likeness. The believers are described by faith and righteous deeds, not by how little they eat. Yet the things the commentators name as missing in the condemned, at-Tabari's thought of the return and taking lesson from the proofs Allah set out, al-Qurtubi's and al-Baghawi's mindfulness of tomorrow, are things a believer can also let slip at a full table. The unattributed saying they cite puts the choice in three verbs: take provision, adorn, or merely enjoy.",
            "bn": "আয়াত পাঠকের নিজের হাতে যা রেখে যায়, তা উপমার অন্য দিকটা। মুমিনদের পরিচয় এসেছে ঈমান আর নেক আমল দিয়ে, কে কত কম খায় তা দিয়ে নয়। তবু নিন্দিতদের মধ্যে মুফাসসিরেরা যা নেই বলে চিনিয়ে দেন, তা একজন মুমিনও ভরা দস্তরখানে বসে হারিয়ে ফেলতে পারে। তাবারীর কথায় সেটা ফিরে যাওয়ার ভাবনা আর আল্লাহর সাজিয়ে রাখা প্রমাণ থেকে শিক্ষা নেওয়া; কুরতুবী আর বাগাভীর কথায় আগামী দিনের খেয়াল। তাঁদের উদ্ধৃত নামহীন উক্তিটি বেছে নেওয়ার বিষয়টা তিনটি ক্রিয়ায় সাজিয়ে দেয়: পাথেয় নেওয়া, নিজেকে সাজানো, নাকি শুধুই ভোগ করা।"
          },
          {
            "en": "The preceding verse closed on a protector: Allah is the mawla of those who believe. As-Sa'di read 47:12 as what follows from having that protector or lacking it. The gardens are Allah's doing, an honour, at-Tabari says, for faith. The eating, in every reading consulted here, is the deniers' own, and the fault in it lies in a concern that stops at the meal. A reader who keeps the return in view at the table has taken the verse as it was given, as a warning to heed.",
            "bn": "এর আগের আয়াত শেষ হয়েছিল অভিভাবকের কথায়: যারা ঈমান আনে আল্লাহ তাদের মাওলা। সা'দী ৪৭:১২ আয়াতকে পড়েছেন সেই অভিভাবক থাকা আর না থাকার ফল হিসেবে। বাগান আল্লাহর দান, তাবারীর ভাষায় ঈমানের সম্মান। আর এখানে পাওয়া প্রতিটি পাঠে খাওয়াটা অস্বীকারকারীদের নিজেদের কাজ। তার দোষ সেই চিন্তায়, যা খাবারে এসেই থেমে যায়। দস্তরখানে বসেও যে পাঠক ফিরে যাওয়ার কথা মনে রাখেন, তিনি আয়াতটিকে সেভাবেই নিয়েছেন যেভাবে তা দেওয়া হয়েছে: মেনে চলার মতো এক সতর্কবাণী হিসেবে।"
          }
        ]
      }
    ]
  },
  "47:13": {
    "sections": [
      {
        "h": {
          "en": "Spoken to One Man",
          "bn": "একজনকে বলা কথা"
        },
        "p": [
          {
            "en": "Wa-ka-ayyin min qaryatin hiya ashaddu quwwatan min qaryatika allati akhrajatka, ahlaknahum fa-la nasira lahum: and how many a town, stronger than your town which drove you out, We destroyed, and there was no helper for them. The verses just before it speak about people: have they not travelled (47:10), the disbelievers have no protector (47:11), they enjoy themselves and eat (47:12). Here the speech turns to one man. The town is yours, and the one driven out is you. At-Tabari writes the name into his paraphrase, how many, O Muhammad, and al-Muyassar writes O Messenger.",
            "bn": "ওয়া কাআইয়িন মিন কারইয়াতিন হিয়া আশাদ্দু কুওয়াতান মিন কারইয়াতিকাল্লাতী আখরাজাতকা, আহলাকনাহুম ফালা নাসিরা লাহুম: আপনার যে জনপদ আপনাকে বের করে দিয়েছে, তার চেয়ে শক্তিশালী কত জনপদকে আমি ধ্বংস করেছি, আর তাদের কোনো সাহায্যকারী ছিল না। ঠিক আগের আয়াতগুলোতে কথা চলছিল মানুষদের নিয়ে: তারা কি ঘুরে বেড়ায়নি (৪৭:১০), কাফিরদের কোনো অভিভাবক নেই (৪৭:১১), তারা ভোগ করে আর খায় (৪৭:১২)। এখানে এসে কথা ঘুরে যায় একজনের দিকে। জনপদ আপনার, যাঁকে বের করা হলো তিনিও আপনি। তাবারী তাঁর ব্যাখ্যায় নামটাই বসিয়ে দেন: কত জনপদ, হে মুহাম্মাদ। মুয়াসসার লেখে: হে রাসূল।"
          },
          {
            "en": "Al-Qurtubi notes that ka-ayyin here has the sense of kam, how many, and refers the reader to his discussion of it in Al 'Imran. The same opening stands at 22:45, 22:48 and 65:8, and the reflections there take up the word itself. Those verses say what the towns did: they were doing wrong, or they turned in disdain from the command of their Lord. This one says how strong they were, and it measures them against the town its first listener had been driven from. The count is left open, and no town is named.",
            "bn": "কুরতুবী জানান, এখানে কাআইয়িন মানে কাম, অর্থাৎ কত। শব্দটির আলোচনার জন্য তিনি পাঠককে আলে ইমরানে ফিরে যেতে বলেন। একই শুরু আছে ২২:৪৫, ২২:৪৮ ও ৬৫:৮ আয়াতে, শব্দটির কথাও সেসব আয়াতের আলোচনায় আছে। ওই আয়াতগুলো বলে জনপদগুলো কী করেছিল: তারা জুলুম করছিল, কিংবা রবের আদেশ থেকে উদ্ধত হয়ে মুখ ফিরিয়েছিল। আর এ আয়াত বলে তারা কত শক্তিশালী ছিল। সে শক্তি মাপা হয় এমন এক জনপদের পাশে রেখে, যেখান থেকে এর প্রথম শ্রোতাকেই বের করে দেওয়া হয়েছিল। সংখ্যাটা খোলা থাকে, কোনো জনপদের নামও আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Town's Name, Its People's Deed",
          "bn": "নাম জনপদের, কাজ মানুষের"
        },
        "p": [
          {
            "en": "The grammar moves from the place to the people, and at-Tabari explains how. The statement is made about the town, he says, and what is meant is its people. So akhrajatka, which drove you out, is feminine, to agree with the word town, while ahlaknahum, We destroyed them, speaks of people. He puts it in one line: the statement follows the wording once and the meaning once. Al-Qurtubi says the same more briefly. For him the opening means how many of the people of a town, and the town that drove you out means that its people drove you out.",
            "bn": "বাক্যটা জায়গা থেকে মানুষের দিকে সরে যায়, আর কীভাবে সরে তা বুঝিয়ে দেন তাবারী। তিনি বলেন, কথাটা বলা হয়েছে জনপদ নিয়ে, উদ্দেশ্য তার মানুষ। তাই আখরাজাতকা, অর্থাৎ যা আপনাকে বের করে দিয়েছে, এসেছে স্ত্রীলিঙ্গে, কারণ আরবিতে জনপদ শব্দটি স্ত্রীলিঙ্গ। অথচ আহলাকনাহুম, অর্থাৎ আমি তাদের ধ্বংস করেছি, বলছে মানুষের কথা। এক বাক্যে তিনি নিয়মটা বলে দেন: কথা একবার চলেছে শব্দ ধরে, একবার অর্থ ধরে। কুরতুবী একই কথা আরও ছোট করে বলেন। তাঁর কাছে শুরুটার মানে কত জনপদবাসী, আর জনপদ আপনাকে বের করেছে মানে তার বাসিন্দারা আপনাকে বের করেছে।"
          },
          {
            "en": "Al-Baghawi relays a gloss from Ibn 'Abbas (RA): how many men there were who were stronger than the people of Makkah. The sign of this, the note goes on, is in the verse itself, which says We destroyed them and does not say We destroyed it. Ibn Kathir opens the other phrase in the same direction: your town which drove you out means those who drove you out from among them. This matters for how Makkah is heard here. Streets and houses drive no one away. People did, and none of the commentaries read here says a word against the place.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ) থেকে একটি ব্যাখ্যা আনেন: কত মানুষ ছিল, যারা মক্কাবাসীর চেয়ে শক্তিশালী। এরপর বলা হয়, এর ইঙ্গিত আয়াতেই আছে। আয়াত বলেছে 'আমি তাদের ধ্বংস করেছি', বলেনি 'আমি সেটাকে ধ্বংস করেছি'। অন্য অংশটিও ইবন কাসীর একই দিকে খোলেন: আপনার জনপদ আপনাকে বের করেছে মানে সেই লোকেরা, যারা নিজেদের মাঝখান থেকে আপনাকে বের করে দিয়েছে। এখানে মক্কার নাম কীভাবে শুনব, তার জন্য কথাটা জরুরি। পথঘাট আর ঘরবাড়ি কাউকে তাড়ায় না। তাড়িয়েছিল মানুষ। এখানে পড়া কোনো তাফসীর জায়গাটির বিরুদ্ধে একটি কথাও বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Force, Numbers, Wealth, Tools",
          "bn": "শক্তি, সংখ্যা, সম্পদ, সরঞ্জাম"
        },
        "p": [
          {
            "en": "Stronger in what? At-Tabari unfolds ashaddu quwwatan, greater in strength, into three measures: the people of those towns were mightier in force, larger as a gathering and greater in number than the people of your town. Al-Muyassar keeps the first of these, mightier in force. As-Sa'di's list is longer and closer to daily life. He names wealth, children, helpers, buildings and tools. Between them, the commentators have covered most of what people usually count when they want to know how safe they are.",
            "bn": "কিসে বেশি শক্তিশালী? আশাদ্দু কুওয়াতান, অর্থাৎ শক্তিতে বেশি, কথাটাকে তাবারী তিনটি মাপে খুলে দেন। ওসব জনপদের মানুষ আপনার জনপদের মানুষের চেয়ে দাপটে বড় ছিল, দলে ভারী ছিল, সংখ্যায়ও বেশি ছিল। মুয়াসসার এর প্রথমটাই রাখে, দাপটে বড়। সা'দীর তালিকা আরও লম্বা, রোজকার জীবনেরও বেশি কাছের। তিনি নাম নেন সম্পদ, সন্তান, সাহায্যকারী, দালানকোঠা আর সরঞ্জামের। মানুষ নিজেকে কতটা নিরাপদ ভাববে, তা বুঝতে সাধারণত যা যা গোনে, তার বেশিরভাগই তাফসীরকারদের এ দুই তালিকায় এসে গেছে।"
          },
          {
            "en": "One word in as-Sa'di's list is worth holding on to: a'wan, helpers. The towns had them, and more of them than Makkah had. Yet the verse ends by saying that there was no nasir, no helper, for them. As-Sa'di does not remark on the two words himself; a reader notices them because they stand so close together in his note. What the towns had was help against other people. What they lacked was help against Allah's punishment, and against that, as-Sa'di says, their strength did nothing for them at all.",
            "bn": "সা'দীর তালিকার একটি শব্দ ধরে রাখার মতো: আ'ওয়ান, সাহায্যকারীরা। ওসব জনপদের তা ছিল, মক্কার চেয়ে বেশিই ছিল। অথচ আয়াত শেষ হয় এ কথা বলে যে তাদের কোনো নাসির ছিল না, কোনো সাহায্যকারী ছিল না। শব্দ দুটি নিয়ে সা'দী নিজে কিছু বলেন না। তাঁর লেখায় এরা এত কাছাকাছি আছে বলেই পাঠকের চোখে পড়ে। মানুষের বিরুদ্ধে সাহায্য তাদের ছিল। ছিল না আল্লাহর শাস্তির সামনে দাঁড়ানোর মতো কেউ। আর সেখানে, সা'দী বলেন, তাদের শক্তি তাদের এতটুকুও কাজে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Called Your Town",
          "bn": "তবু আপনারই জনপদ"
        },
        "p": [
          {
            "en": "Which town is meant by your town? At-Tabari records Qatada's answer through two chains, and both times it is Makkah. Ibn Kathir and al-Muyassar say so too, and no other view is mentioned. The possessive is easy to pass over. In the very clause that says the town drove him out, it is still qaryatika, your town. A reader who has been made to leave a home may find some comfort there. None of the commentaries read here stops at that ending, though as-Sa'di comes near it when he says what its people did: they drove you out of your homeland, 'an watanika.",
            "bn": "আপনার জনপদ বলতে কোন জনপদ? তাবারী দুই সনদে কাতাদার উত্তর এনেছেন, দুবারই তা মক্কা। ইবন কাসীর ও মুয়াসসারও তা-ই বলেন, অন্য কোনো মতের উল্লেখ নেই। 'আপনার' কথাটা সহজেই চোখ এড়িয়ে যায়। জনপদ তাঁকে বের করে দিয়েছে, এ কথা যে অংশে বলা হচ্ছে, সেখানেও শব্দটা কারইয়াতিকা, আপনার জনপদ। যাঁকে নিজের ঘর ছাড়তে হয়েছে, এমন পাঠক এতে কিছুটা সান্ত্বনা পেতে পারেন। এখানে পড়া কোনো তাফসীর এ নিয়ে থামে না। তবে সেখানকার লোকেরা কী করেছিল তা বলতে গিয়ে সা'দী এর কাছাকাছি আসেন: তারা আপনাকে আপনার স্বদেশ থেকে বের করে দিয়েছে, আন ওয়াতানিকা।"
          },
          {
            "en": "The driving out raises a question the reflection on 17:76 has already taken up: he left by his Lord's command, and still the Qur'an ascribes the expulsion to the town. Al-Qurtubi's explanation is given there, and 17:77 gathers other verses that speak of the event. What 47:13 adds is a comparison. It does not describe the plot, the journey or the people who planned it. It sets the town that did this beside others that had been stronger, and leaves the listener to look at what became of them.",
            "bn": "বের করে দেওয়ার কথাটা একটা প্রশ্ন তোলে, যা নিয়ে ১৭:৭৬ আয়াতের আলোচনায় কথা হয়েছে: তিনি বেরিয়েছিলেন রবের আদেশে, তবু কুরআন বের করার দায় দেয় জনপদকে। কুরতুবীর ব্যাখ্যা সেখানে আছে। এ ঘটনার কথা বলে এমন আরও আয়াত এক জায়গায় আছে ১৭:৭৭-এর আলোচনায়। ৪৭:১৩ যা যোগ করে, তা হলো তুলনা। চক্রান্ত, সফর কিংবা চক্রান্তকারীদের বর্ণনা এতে নেই। যে জনপদ এ কাজ করেছে, তাকে আয়াত রাখে তার চেয়ে শক্তিশালী জনপদগুলোর পাশে। তাদের কী হয়েছিল, সেদিকে তাকানোর ভার শ্রোতার।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Back at Makkah",
          "bn": "মক্কার দিকে ফিরে তাকানো"
        },
        "p": [
          {
            "en": "Four of the commentators attach an occasion to the verse. They relay from Ibn 'Abbas (RA) that when the Prophet ﷺ left Makkah for the cave, he turned towards the town and spoke to it, and that this verse was then sent down. At-Tabari gives the report with his chain. Ibn Kathir takes it from Ibn Abi Hatim, by a chain that meets at-Tabari's, and in both a narrator marks his telling with the words I think he said. Al-Baghawi gives it without a chain. Al-Qurtubi has it from ath-Tha'labi, and names Qatada beside Ibn 'Abbas.",
            "bn": "চারজন তাফসীরকার আয়াতটির সঙ্গে নাজিলের একটি প্রেক্ষাপট জুড়ে দেন। ইবন আব্বাস (রাঃ) থেকে তাঁরা বর্ণনা করেন, নবী ﷺ যখন মক্কা ছেড়ে গুহার দিকে বের হলেন, তখন শহরটির দিকে ফিরে তাকে উদ্দেশ করে কিছু কথা বললেন, আর এরপর এ আয়াত নাজিল হলো। তাবারী বর্ণনাটি আনেন নিজের সনদে। ইবন কাসীর নেন ইবন আবী হাতিম থেকে, যাঁর সনদ তাবারীর সনদের সঙ্গে গিয়ে মেলে। দুই জায়গাতেই একজন বর্ণনাকারী বলে রাখেন, 'আমার মনে হয় তিনি বলেছেন'। বাগাভী কোনো সনদ দেন না। কুরতুবী নেন সা'লাবী থেকে, আর ইবন আব্বাসের পাশে কাতাদার নামও বলেন।"
          },
          {
            "en": "What he said is described here only by its subject: his love for Makkah, and his being made to leave it. The report comes here without a hadith collector's own grading, so its words are not quoted. At-Tirmidhi (3926) has a narration on the same subject, also from Ibn 'Abbas (RA) but by another route. He calls it hasan sahih gharib from that route, and it does not mention this verse. An address to Makkah reported by a different Companion is given in the reflections on 42:7 and 90:1. How the surah as a whole is placed, with this verse excepted by some, is told at 47:1.",
            "bn": "তিনি কী বলেছিলেন, এখানে শুধু তার বিষয়টুকু বলা হলো: মক্কার প্রতি তাঁর ভালোবাসা, আর মক্কা ছাড়তে বাধ্য হওয়া। বর্ণনাটির সঙ্গে এখানে কোনো হাদীস সংকলকের নিজের দেওয়া মান নেই, তাই এর কথাগুলো উদ্ধৃত করা হলো না। একই বিষয়ে তিরমিযীর (৩৯২৬) একটি বর্ণনা আছে, সেটিও ইবন আব্বাস (রাঃ) থেকে, তবে অন্য সূত্রে। তিরমিযী ওই সূত্রে একে হাসান সহীহ গারীব বলেছেন, আর তাতে এ আয়াতের উল্লেখ নেই। মক্কাকে উদ্দেশ করে বলা কথা আরেক সাহাবীর বর্ণনায় আছে ৪২:৭ ও ৯০:১ আয়াতের আলোচনায়। পুরো সূরা কোথায় নাজিল হয়েছে, আর কেউ কেউ যে এ আয়াতকে আলাদা ধরেন, সে কথা আছে ৪৭:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "None Then, or None Now",
          "bn": "তখন ছিল না, নাকি এখনো নেই"
        },
        "p": [
          {
            "en": "Fa-la nasira lahum: and no helper for them. The Arabic clause carries no verb to fix the time, and at-Tabari sets out two ways of taking it. In the first it looks back: there was no helper for them when the destruction came. The Arabs, he explains, sometimes leave the word for was unspoken in a sentence like this. In the second it speaks of the present: there is no helper for them now, to help them against Allah's punishment. He lists the two side by side and does not choose between them.",
            "bn": "ফালা নাসিরা লাহুম: তাদের কোনো সাহায্যকারী নেই। আরবি অংশটিতে সময় বেঁধে দেওয়ার মতো কোনো ক্রিয়া নেই, আর তাবারী একে বোঝার দুটি পথ দেখান। প্রথমটিতে কথাটা অতীতের: ধ্বংস যখন এলো, তখন তাদের কোনো সাহায্যকারী ছিল না। তিনি বুঝিয়ে বলেন, এমন বাক্যে আরবরা কখনো কখনো 'ছিল' কথাটা মুখে আনে না, মনে ধরে নেয়। দ্বিতীয়টিতে কথাটা বর্তমানের: এখন তাদের এমন কেউ নেই, যে আল্লাহর শাস্তি থেকে তাদের সাহায্য করবে। দুটিকে তিনি পাশাপাশি রাখেন, কোনো একটি বেছে নেন না।"
          },
          {
            "en": "Al-Muyassar follows the first: they had no one to help them against Allah's punishment. As-Sa'di words the clause as Allah's own speech, We find no helper for them. Held together, the two ways show one people at two moments, without help on the day of their ruin and without help still. The surah has prepared for this. Two verses earlier it said that the disbelievers have no protector (47:11). Ibn Kathir also carries this clause to another place in the Qur'an, the end of Pharaoh and his people, as the reflection on 28:41 records.",
            "bn": "মুয়াসসার প্রথম পথে চলে: আল্লাহর শাস্তি থেকে তাদের সাহায্য করার মতো কেউ ছিল না। সা'দী অংশটিকে আল্লাহর নিজের কথার মতো করে বলেন: আমি তাদের কোনো সাহায্যকারী পাই না। দুটি পথ একসঙ্গে রাখলে একই মানুষদের দুই সময়ের ছবি পাওয়া যায়। ধ্বংসের দিন তারা ছিল অসহায়, আজও অসহায়। সূরা এ কথার জমিন আগেই তৈরি করে রেখেছে। দুই আয়াত আগে বলা হয়েছে, কাফিরদের কোনো অভিভাবক নেই (৪৭:১১)। ইবন কাসীর এ অংশটিকে কুরআনের আরেক জায়গাতেও নিয়ে যান, ফিরআউন ও তার লোকদের পরিণতির কথায়। তা আছে ২৮:৪১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Could the Weaker Expect?",
          "bn": "দুর্বলেরা তবে কী আশা করে?"
        },
        "p": [
          {
            "en": "The comparison is an argument, and two commentators draw it out. Ibn Kathir's version, a warning to the people of Makkah, is told in the reflection on 47:10. As-Sa'di builds his from what each side did. The stronger towns fell, he says, when they denied Our messengers and admonition did them no good. How then is it with these weak ones, the people of your town, when they have driven you out of your homeland, denied you and made an enemy of you, and you are the best of the messengers?",
            "bn": "এ তুলনা আসলে এক যুক্তি, আর দুজন তাফসীরকার তা খুলে দেখান। ইবন কাসীরের কথাটি মক্কাবাসীর প্রতি এক সতর্কবাণী, যা ৪৭:১০ আয়াতের আলোচনায় আছে। সা'দী তাঁর যুক্তি গড়েন কে কী করেছে তা দিয়ে। তিনি বলেন, শক্তিশালী জনপদগুলো ধ্বংস হয়েছে যখন তারা আমার রাসূলদের অস্বীকার করেছে, আর উপদেশ তাদের কোনো কাজে আসেনি। তাহলে এই দুর্বলদের কী অবস্থা হবে, যারা আপনার জনপদের লোক? তারা আপনাকে স্বদেশ থেকে বের করেছে, আপনাকে অস্বীকার করেছে, আপনার সঙ্গে শত্রুতা করেছে, অথচ আপনি রাসূলদের মধ্যে সর্বশ্রেষ্ঠ।"
          },
          {
            "en": "On this telling, strength is not what ruined those towns. As-Sa'di puts the cause elsewhere, in denial, and in admonition that was heard and did no good. Strength comes into it as the thing that might have been expected to help and did not. The comparison rests on that. If those who had more of it were not protected by it, those who had less could hardly rest on it. As-Sa'di presses the question to its end: are they not more deserving than others of destruction and punishment?",
            "bn": "এ বর্ণনায় শক্তি ওসব জনপদের ধ্বংসের কারণ নয়। কারণটা সা'দী রাখেন অন্য জায়গায়: অস্বীকারে, আর এমন উপদেশে যা শোনা হয়েছে কিন্তু কাজে লাগেনি। শক্তির কথা আসে এমন এক জিনিস হিসেবে, যা কাজে আসবে বলে আশা করা যেত, অথচ আসেনি। তুলনাটা দাঁড়িয়ে আছে এর ওপরই। যাদের বেশি ছিল, শক্তি যদি তাদেরই না বাঁচায়, তবে যাদের কম, তারা কোন ভরসায় থাকবে? সা'দী প্রশ্নটাকে শেষ পর্যন্ত নিয়ে যান: ধ্বংস আর শাস্তি কি অন্যদের চেয়ে এদেরই বেশি প্রাপ্য ছিল না?"
          }
        ]
      },
      {
        "h": {
          "en": "Were It Not for Mercy",
          "bn": "রহমত না থাকলে কী হতো"
        },
        "p": [
          {
            "en": "His sentence does not stop there. Lawla, he goes on, were it not that Allah sent His Messenger with mercy, and with patience towards every disbeliever and denier. A question that began with what Makkah deserved ends with why it did not come. Ibn Kathir says something close to it: if punishment in this world was lifted from many of them, that was through the blessing of the presence of the Messenger, the Prophet of mercy. What he adds about the next life, with 11:20, is reported at 47:10.",
            "bn": "তাঁর বাক্য সেখানে থামে না। তিনি বলে চলেন, লাওলা, অর্থাৎ যদি না আল্লাহ তাঁর রাসূলকে পাঠাতেন রহমত দিয়ে, আর প্রত্যেক কাফির ও অস্বীকারকারীর প্রতি ধৈর্য দিয়ে। যে প্রশ্ন শুরু হয়েছিল মক্কার কী প্রাপ্য ছিল তা দিয়ে, তা শেষ হয় কেন সেই শাস্তি আসেনি তার উত্তরে। ইবন কাসীরও এর কাছাকাছি কথা বলেন: দুনিয়ায় তাদের অনেকের ওপর থেকে শাস্তি যদি তুলে নেওয়া হয়ে থাকে, তবে তা রহমতের নবী, রাসূল ﷺ-এর উপস্থিতির বরকতে। আখিরাত নিয়ে তিনি ১১:২০ আয়াতসহ যা যোগ করেন, তা আছে ৪৭:১০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse itself does not say this. It stops at no helper for them, and the mercy comes from the commentators, who are explaining why the warning did not end for Makkah as it had ended for others. In their two notes, it is through the man who was driven out that the town was given time. Elsewhere the Qur'an promises him a return. Ibn 'Abbas (RA), in al-Bukhari's Sahih (4773), explained it as a return to Makkah, and the reflection on 28:85 has his words and the other readings.",
            "bn": "আয়াত নিজে এ কথা বলে না। আয়াত থেমে যায় 'তাদের কোনো সাহায্যকারী নেই' বলে। রহমতের কথাটা আনেন তাফসীরকারেরা। তাঁরা বোঝাচ্ছেন, সতর্কবাণী অন্যদের বেলায় যেভাবে শেষ হয়েছিল, মক্কার বেলায় কেন সেভাবে হয়নি। তাঁদের দুজনের কথায়, যাঁকে বের করে দেওয়া হলো, তাঁর কারণেই জনপদটি সময় পেল। কুরআনের আরেক জায়গায় তাঁকে ফিরিয়ে নেওয়ার ওয়াদা আছে। বুখারীর সহীহ গ্রন্থে (৪৭৭৩) ইবন আব্বাস (রাঃ) এর ব্যাখ্যা করেছেন মক্কায় ফেরা বলে। তাঁর কথা আর অন্য ব্যাখ্যাগুলো আছে ২৮:৮৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Lists Leave Out",
          "bn": "তালিকায় যা বাদ পড়ে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: earlier towns that were destroyed, and the idolaters of Quraysh who drove the Prophet ﷺ out of Makkah. It licenses nothing against any living person or community. It names none of the destroyed towns, and neither do the commentaries read here when they explain it. So no ruin may be pointed to as the place it means, and no people's suffering may be called its fulfilment. Nor is it a verdict on Makkah, which the verse goes on calling his town.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে, যা এর ভাষায় আছে: আগের কিছু জনপদ, যাদের ধ্বংস করা হয়েছে, আর কুরাইশের সেই মুশরিকরা, যারা নবী ﷺ-কে মক্কা থেকে বের করে দিয়েছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ধ্বংস হওয়া কোনো জনপদের নাম এতে নেই, এর ব্যাখ্যায় এখানে পড়া তাফসীরগুলোও কোনো নাম বলে না। তাই কোনো ধ্বংসাবশেষ দেখিয়ে বলা যায় না, এটাই সেই জায়গা। কোনো জনগোষ্ঠীর কষ্টকেও এ আয়াতের বাস্তবায়ন বলা যায় না। মক্কার বিরুদ্ধেও এটি কোনো রায় নয়। আয়াত তো শহরটিকে তাঁরই জনপদ বলে যাচ্ছে।"
          },
          {
            "en": "What is left for a reader is the measuring. Force, numbers, wealth, children, helpers, buildings, tools: the commentators' lists could be anyone's reasons for feeling safe. The verse does not blame a person for having them. It says that they did not help. And if, as as-Sa'di writes, the warned town was met with mercy and patience, then time is something to notice too. Someone who has been warned and not yet taken to account has been given room to turn back. What am I doing with that room, and what am I leaning on meanwhile?",
            "bn": "পাঠকের জন্য রয়ে যায় মাপার কাজটা। দাপট, সংখ্যা, সম্পদ, সন্তান, সাহায্যকারী, দালানকোঠা, সরঞ্জাম: তাফসীরকারদের এ তালিকা যে কারও নিরাপদ বোধ করার কারণ হতে পারে। এসব থাকার জন্য আয়াত কাউকে দোষ দেয় না। শুধু বলে, এগুলো কাজে আসেনি। আর সা'দী যেমন লেখেন, সতর্ক করা জনপদটি যদি রহমত আর ধৈর্য পেয়ে থাকে, তবে সময়টাও খেয়াল করার জিনিস। যাকে সতর্ক করা হয়েছে, অথচ এখনো পাকড়াও করা হয়নি, সে ফিরে আসার সুযোগ পেয়েছে। সেই সুযোগ দিয়ে আমি কী করছি? আর ততদিন ভর দিয়ে আছি কিসের ওপর?"
          }
        ]
      }
    ]
  },
  "47:14": {
    "sections": [
      {
        "h": {
          "en": "A Question After Fallen Towns",
          "bn": "ধ্বংস হওয়া জনপদের পরে প্রশ্ন"
        },
        "p": [
          {
            "en": "Afa-man kana 'ala bayyinatin min rabbihi: is the one who stands on clear evidence from his Lord like the one to whom the evil of his deed has been made fair? The verse is thirteen Arabic words and one question, and it ends without an answer. It comes straight after 47:13, where Allah tells His Messenger ﷺ of towns stronger than the town that drove him out, destroyed with no one to help them. Two kinds of people have already been set apart in the verses before; now they are placed side by side in a single sentence.",
            "bn": "আফামান কানা আলা বাইয়িনাতিম মির রাব্বিহী: যে তার রবের পক্ষ থেকে আসা সুস্পষ্ট প্রমাণের উপর দাঁড়িয়ে আছে, সে কি তার মতো, যার কাছে তার মন্দ আমলকে সুন্দর করে দেখানো হয়েছে? আরবীতে আয়াতটি তেরো শব্দের, পুরোটা একটিই প্রশ্ন, আর শেষ হয় কোনো উত্তর ছাড়াই। ঠিক আগের আয়াতে, ৪৭:১৩-এ, আল্লাহ তাঁর রাসূল ﷺ-কে এমন সব জনপদের কথা জানান, যেগুলো তাঁকে বের করে দেওয়া জনপদের চেয়ে শক্তিশালী ছিল, তবু ধ্বংস হয়েছে, কেউ তাদের সাহায্যে আসেনি। আগের আয়াতগুলো দুই ধরনের মানুষকে আলাদা করে দেখিয়েছে। এবার তাদের এক বাক্যে পাশাপাশি দাঁড় করানো হলো।"
          },
          {
            "en": "Al-Qurtubi names the letter that opens it: the alif here is an alif of taqrir, a question that draws an admission out of the listener rather than asking for information. The answer is left unsaid because it does not need saying. Ibn Kathir supplies it in three Arabic words, laysa hadha ka-hadha, this one is not like that one. Al-Muyassar closes its paraphrase with la yastawun, they are not equal, and as-Sa'di opens his comment the same way: the one is not equal to the other.",
            "bn": "শুরুর হরফটির পরিচয় দেন কুরতুবী। তাঁর ভাষায় এখানে আলিফটি তাকরীরের আলিফ, অর্থাৎ এমন প্রশ্ন যা তথ্য জানতে চায় না, শ্রোতার মুখ থেকে স্বীকারোক্তি বের করে আনে। উত্তরটা বলা হয়নি, কারণ বলার দরকারই নেই। ইবন কাসীর আরবী তিনটি শব্দে সেটা পূরণ করে দেন: লাইসা হাযা কাহাযা, এ ওর মতো নয়। মুয়াসসার তার ব্যাখ্যা শেষ করে লা ইয়াসতাউন বলে, তারা সমান নয়। সা'দীও তাঁর আলোচনা শুরু করেন একই কথায়: একজন আরেকজনের সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Under the Feet",
          "bn": "পায়ের নিচের মাটি"
        },
        "p": [
          {
            "en": "What is the bayyina the first man stands on? At-Tabari answers with three nouns: burhan, hujja and bayan, proof, argument and clear showing, concerning the command of his Lord and knowledge of His oneness. Then he says what that knowledge does: such a man worships Allah with insight from it, knowing that he has a Lord who will repay his obedience with the Garden and his wrongdoing and disobedience with the Fire. In at-Tabari's reading the evidence is not an idea held at a distance; it shapes how the man worships.",
            "bn": "প্রথম ব্যক্তি যে বাইয়িনার উপর দাঁড়িয়ে, সেটা কী? তাবারী উত্তর দেন তিনটি শব্দে: বুরহান, হুজ্জাহ ও বায়ান, অর্থাৎ প্রমাণ, যুক্তি আর স্পষ্ট করে দেখানো। এর বিষয় তার রবের আদেশ এবং তাঁর একত্বের জ্ঞান। তারপর তিনি বলেন, এ জ্ঞান মানুষটির জীবনে কী করে। সে আল্লাহর ইবাদত করে সেই জ্ঞান থেকে পাওয়া অন্তর্দৃষ্টি নিয়ে। সে জানে, তার এমন এক রব আছেন, যিনি আনুগত্যের প্রতিদানে জান্নাত দেবেন, আর অন্যায় ও নাফরমানির প্রতিফলে জাহান্নাম। তাবারীর পাঠে প্রমাণটা দূরে রাখা কোনো ধারণা নয়, তা মানুষটির ইবাদতের ধরন গড়ে দেয়।"
          },
          {
            "en": "Ibn Kathir gives the word two sources. The man is on basira and yaqin, clear sight and certainty, in the matter of Allah and His religion: first through what Allah sent down in His Book of guidance and knowledge, and then through the upright fitra, the sound natural disposition, on which Allah formed him. One source comes from outside the man, sent down to him; the other was placed within him at his making. In Ibn Kathir's wording the two work together, and the certainty rests on both of them.",
            "bn": "ইবন কাসীর এ শব্দের দুটি উৎস দেখান। মানুষটি আছে বাসীরাহ ও ইয়াকীনের উপর, অর্থাৎ স্বচ্ছ দৃষ্টি ও দৃঢ় বিশ্বাসের উপর, আল্লাহর বিষয়ে আর তাঁর দ্বীনের বিষয়ে। এর এক উৎস আল্লাহ তাঁর কিতাবে যে হিদায়াত ও জ্ঞান নাযিল করেছেন। আরেক উৎস সেই সঠিক ফিতরাত, অর্থাৎ সুস্থ স্বভাব, যার উপর আল্লাহ তাকে গড়েছেন। একটি এসেছে বাইরে থেকে, তার কাছে নাযিল হয়ে। অন্যটি তাকে বানানোর সময়ই তার ভেতরে রাখা হয়েছে। ইবন কাসীরের কথায় দুটি একসঙ্গে কাজ করে, আর নিশ্চয়তা দাঁড়িয়ে থাকে দুটির উপরই।"
          },
          {
            "en": "Al-Qurtubi gathers two shorter glosses. From Ibn 'Abbas (RA) he reports that 'ala bayyinatin means on firmness and certainty, thabat and yaqin. And he says plainly that al-bayyina here is al-wahy, the revelation. Al-Muyassar stays close to at-Tabari's wording: on a clear proof from his Lord and knowledge of His oneness. Al-Baghawi's gloss is the briefest of all, certainty in his religion. Read together, the commentators describe one ground from several sides: revelation, proof, knowledge of Allah's oneness, firmness, and the sight these give.",
            "bn": "কুরতুবী আরও দুটি সংক্ষিপ্ত ব্যাখ্যা এনেছেন। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন, আলা বাইয়িনাহ মানে স্থিরতা ও দৃঢ় বিশ্বাসের উপর, সাবাত ও ইয়াকীন। আর তিনি সোজাসুজি বলেন, এখানে বাইয়িনা মানে ওহী। মুয়াসসার তাবারীর ভাষার কাছাকাছি থাকে: রবের পক্ষ থেকে সুস্পষ্ট প্রমাণ এবং তাঁর একত্বের জ্ঞানের উপর। বাগাভীর ব্যাখ্যা সবচেয়ে ছোট: নিজের দ্বীনের ব্যাপারে দৃঢ় বিশ্বাস। একসঙ্গে পড়লে দেখা যায়, তাফসীরকারেরা একই ভিত্তিকে কয়েক দিক থেকে বর্ণনা করছেন: ওহী, প্রমাণ, আল্লাহর একত্বের জ্ঞান, স্থিরতা, আর এসব থেকে পাওয়া দৃষ্টি।"
          },
          {
            "en": "As-Sa'di puts the same idea in terms of a life. The first man, he says, is on insight in the matter of his religion, 'ilman wa 'amalan, in knowledge and in practice. He has known the truth and followed it, and he hopes for what Allah has promised the people of the truth. Three things are named in that one line: knowing, following, and hoping. On this reading a man is not on the bayyina because he can state it; he is on it when what he knows has become what he does.",
            "bn": "সা'দী একই কথা বলেন একটি জীবনের ভাষায়। তাঁর মতে প্রথম ব্যক্তি নিজের দ্বীনের ব্যাপারে অন্তর্দৃষ্টির উপর আছে, ইলমান ওয়া আমালান, জ্ঞানে ও আমলে। সে সত্যকে জেনেছে, তারপর তার অনুসরণ করেছে। আর সত্যপন্থীদের জন্য আল্লাহ যা প্রতিশ্রুতি দিয়েছেন, তার আশা রাখে। এক লাইনে তিনটি জিনিস এসেছে: জানা, মানা আর আশা রাখা। এ পাঠ অনুযায়ী বাইয়িনা মুখে বলতে পারলেই কেউ তার উপর দাঁড়িয়ে যায় না। দাঁড়ায় তখন, যখন তার জানাটা তার কাজে পরিণত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Figures, Open Description",
          "bn": "নির্দিষ্ট নাম, খোলা বর্ণনা"
        },
        "p": [
          {
            "en": "Some commentators give the two figures names. Al-Qurtubi reports from Abu l-'Aliya that the one on clear evidence is Muhammad ﷺ, and adds that the bayyina is the revelation. At-Tabari records the same view in a passive voice, wa-qila, it has been said: the one meant by the first half is our Prophet, and those meant by the second half are the idolaters. Al-Baghawi widens the first side to include the believers: Muhammad and the believers, on certainty in his religion. On the other side, al-Qurtubi and al-Baghawi both name Abu Jahl together with the idolaters.",
            "bn": "কোনো কোনো তাফসীরকার দুজনের নাম বলে দেন। কুরতুবী আবুল আলিয়া থেকে বর্ণনা করেন, সুস্পষ্ট প্রমাণের উপর যিনি আছেন তিনি মুহাম্মাদ ﷺ। সঙ্গে যোগ করেন, বাইয়িনা হলো ওহী। তাবারী একই মত উল্লেখ করেন ওয়া কীলা বলে, অর্থাৎ বলা হয়েছে: প্রথম অংশে উদ্দেশ্য আমাদের নবী, আর দ্বিতীয় অংশে উদ্দেশ্য মুশরিকরা। বাগাভী প্রথম পক্ষকে আরও বড় করে মু'মিনদেরও এর মধ্যে আনেন: মুহাম্মাদ ﷺ ও মু'মিনরা, যারা দ্বীনের ব্যাপারে দৃঢ় বিশ্বাসের উপর আছেন। অন্য পক্ষে কুরতুবী ও বাগাভী দুজনেই মুশরিকদের সঙ্গে আবু জাহলের নাম নেন।"
          },
          {
            "en": "Others keep to the description. At-Tabari's own paraphrase, before he records the naming, speaks of whoever is on proof from his Lord. Ibn Kathir's gloss names no one, and neither does as-Sa'di, who speaks of the people of truth and the people of error as two parties. The two kinds of reading sit together without strain: a first setting in Makkah, where the contrast had faces, and a description whose terms fit anyone who comes to the verse. This article keeps both, and reads the verse in its general sense without discarding the names.",
            "bn": "অন্যরা বর্ণনাতেই থেমে থাকেন। নাম উল্লেখের আগে তাবারীর নিজের ব্যাখ্যা কথা বলে এমন যে কারও সম্পর্কে, যে রবের পক্ষ থেকে প্রমাণের উপর আছে। ইবন কাসীরের ব্যাখ্যায় কারও নাম নেই। সা'দীর আলোচনাতেও নেই। তিনি সত্যপন্থী আর পথভ্রষ্টদের কথা বলেন দুটি দল হিসেবে। দুই ধরনের পাঠ পাশাপাশি থাকতে পারে, কোনো টানাপোড়েন ছাড়াই। একদিকে মক্কার প্রথম প্রেক্ষাপট, যেখানে এ তুলনার চেহারা ছিল চেনা। অন্যদিকে এমন বর্ণনা, যার শর্ত আয়াতের কাছে আসা যে কারও উপর খাটে। এ প্রবন্ধ দুটোই রাখে। নামগুলো বাদ না দিয়ে আয়াতকে তার সাধারণ অর্থে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Fair, but by Whom?",
          "bn": "সুন্দর দেখাল, কিন্তু কে দেখাল?"
        },
        "p": [
          {
            "en": "Zuyyina lahu su'u 'amalihi: the evil of his deed was made to seem fair to him. The verb is passive, and the verse does not say who did the adorning. At-Tabari fills the gap with Satan. Like the one, he writes, for whom Satan has made his ugly and evil deed seem good, showing it to him as beautiful, so that he remains fixed in doing it. Al-Muyassar repeats the same wording: the one for whom Satan has made his ugly deed seem good. In both, the adorner is an outside voice that dresses the deed up.",
            "bn": "যুইয়িনা লাহু সূউ আমালিহী: তার মন্দ আমলকে তার কাছে সুন্দর করে দেখানো হয়েছে। ক্রিয়াটি কর্মবাচ্যে, কে সাজিয়েছে আয়াত তা বলে না। তাবারী এ ফাঁকটা পূরণ করেন শয়তান দিয়ে। তাঁর ভাষায়: সেই লোকের মতো, যার কাছে শয়তান তার কুৎসিত ও মন্দ কাজকে ভালো করে দেখিয়েছে, তাকে সুন্দর হিসেবে দেখিয়েছে, ফলে সে সেই কাজে লেগেই থাকে। মুয়াসসারও একই কথা বলে: যার কাছে শয়তান তার কুৎসিত কাজকে ভালো করে দেখিয়েছে। দুজনের পাঠেই সাজানোর কাজটা করে বাইরের এক কণ্ঠ, যে কাজটাকে সাজিয়ে-গুছিয়ে সামনে আনে।"
          },
          {
            "en": "Al-Qurtubi lays out three possibilities and keeps all of them. This adorning, he says, is from Allah by way of creation. It may also be from Satan, by way of calling and whispering, du'a' wa waswasa. And it may be from the disbeliever himself: he made his evil deed fair to his own eyes and persisted in disbelief. Al-Qurtubi also says what the evil deed was in the verse's first setting, the worship of idols, and al-Baghawi says the same. The three answers to who adorned it stand side by side in al-Qurtubi's text.",
            "bn": "কুরতুবী তিনটি সম্ভাবনা সাজিয়ে দেন এবং তিনটিই রাখেন। তিনি বলেন, এ সাজানো আল্লাহর পক্ষ থেকে, সৃষ্টির দিক দিয়ে। আবার হতে পারে শয়তানের পক্ষ থেকে, ডাক ও কুমন্ত্রণার মাধ্যমে, দুআ ওয়া ওয়াসওয়াসা। আবার হতে পারে কাফির নিজেই করেছে: নিজের মন্দ কাজকে সে নিজের চোখে সুন্দর বানিয়েছে আর কুফরে অটল থেকেছে। আয়াতের প্রথম প্রেক্ষাপটে মন্দ কাজটা কী ছিল, তাও কুরতুবী বলেন: মূর্তিপূজা। বাগাভীও তাই বলেন। কে সাজাল, এর তিন উত্তর কুরতুবীর লেখায় পাশাপাশি দাঁড়িয়ে আছে।"
          },
          {
            "en": "How these three relate, the work of creating and the work of choosing, is a question on which theologians have long differed, and this article does not settle it. What all three readings leave untouched is the verse's own name for the deed. It is still su', evil, while it looks beautiful to the man doing it. The adorning changes how the deed appears to him, and the verse's word for it does not change. Whoever made it fair, the verse goes on calling the thing by what it is.",
            "bn": "এই তিনটি কীভাবে একসঙ্গে মেলে, সৃষ্টি করা আর বেছে নেওয়ার সম্পর্ক কী, এ নিয়ে আলেমদের একেক দলের মধ্যে বহু দিনের মতভেদ আছে। এ প্রবন্ধ সে মীমাংসায় যায় না। তবে তিন পাঠের কোনোটিই আয়াতের নিজের দেওয়া নামটা বদলায় না। যে কাজ করছে তার চোখে সুন্দর লাগার সময়ও কাজটা সূ, মন্দ। সাজানোর ফলে তার চোখে কাজের চেহারা বদলায়। আয়াতে তার নাম বদলায় না। যে-ই সাজিয়ে থাকুক, আয়াত জিনিসটাকে তার আসল নামেই ডেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From One Man to a Crowd",
          "bn": "একজন থেকে একটি দল"
        },
        "p": [
          {
            "en": "A small turn in the grammar is easy to miss in translation. The second half begins in the singular: man zuyyina lahu su'u 'amalihi, the one to whom the evil of his deed was made fair. Then, without a pause, it closes in the plural: wa-ttaba'u ahwa'ahum, and they followed their desires. Al-Qurtubi explains the shift in one line: su', in the singular, is said on the form of the word man, whoever, and ittaba'u on its meaning. Man is singular in shape, yet it can stand for many people. The sentence begins with one person and ends with a crowd.",
            "bn": "অনুবাদে সহজে চোখ এড়িয়ে যায় এমন একটি ছোট মোড় আছে ব্যাকরণে। দ্বিতীয় অংশ শুরু হয় একবচনে: মান যুইয়িনা লাহু সূউ আমালিহী, যার কাছে তার মন্দ আমলকে সুন্দর করে দেখানো হয়েছে। তারপর থামা ছাড়াই শেষ হয় বহুবচনে: ওয়াত্তাবাউ আহওয়াআহুম, আর তারা নিজেদের খেয়ালখুশির অনুসরণ করেছে। কুরতুবী এক লাইনে এ বদলের কারণ বলেন: একবচনের সূ এসেছে মান শব্দের, অর্থাৎ 'যে'-র, গঠন অনুযায়ী, আর ইত্তাবাউ এসেছে তার অর্থ অনুযায়ী। মান দেখতে একবচন, অথচ তা অনেক মানুষকে বোঝাতে পারে। বাক্যটা শুরু হয় একজন মানুষ দিয়ে, শেষ হয় একটি দল দিয়ে।"
          },
          {
            "en": "At-Tabari explains what the crowd followed. Wa-ttaba'u ahwa'ahum, he says, means that they followed what their own selves called them to: disobedience to Allah and the worship of idols, without having any proof or argument, burhan or hujja, for what they did. Al-Qurtubi gives the bare meaning of ahwa'ahum as what they craved. Al-Muyassar keeps at-Tabari's line: the man followed what his own self called him to, of disobedience to Allah and the worship of other than Him, with no argument and no proof.",
            "bn": "দলটি কিসের পেছনে চলেছে, তাবারী তা ব্যাখ্যা করেন। তাঁর মতে ওয়াত্তাবাউ আহওয়াআহুম মানে, তাদের নফস তাদের যে দিকে ডেকেছে তারা সেদিকেই চলেছে: আল্লাহর নাফরমানি আর মূর্তিপূজা। অথচ যা তারা করত, তার পক্ষে তাদের কাছে কোনো প্রমাণ বা যুক্তি ছিল না, না বুরহান, না হুজ্জাহ। কুরতুবী আহওয়াআহুমের সাদামাটা অর্থ দেন: যা তারা কামনা করেছে। মুয়াসসার তাবারীর পথই ধরে: তার নফস তাকে যে দিকে ডেকেছে সে তা-ই অনুসরণ করেছে, আল্লাহর নাফরমানি আর তিনি ছাড়া অন্যের ইবাদত, কোনো যুক্তি ও প্রমাণ ছাড়াই।"
          },
          {
            "en": "Set at-Tabari's two glosses beside each other and a symmetry appears. He opened the verse with burhan and hujja as the ground of the first man; he closes it by saying the followers of desire had no burhan and no hujja. The same two words mark both men, present in one and absent in the other. The phrase wa-ttaba'u ahwa'ahum returns two verses later, at the end of 47:16, about those who listened to the Prophet ﷺ and came away asking what he had just said.",
            "bn": "তাবারীর দুটি ব্যাখ্যা পাশাপাশি রাখলে একটা মিল চোখে পড়ে। আয়াতের শুরুতে প্রথম জনের ভিত্তি হিসেবে তিনি বুরহান ও হুজ্জাহর কথা বলেছিলেন। আয়াতের শেষে বলেন, খেয়ালখুশির অনুসারীদের কাছে না ছিল বুরহান, না হুজ্জাহ। একই দুটি শব্দ দুজনকে চিহ্নিত করে, একজনের কাছে তা আছে, অন্যজনের কাছে নেই। ওয়াত্তাবাউ আহওয়াআহুম কথাটি দুই আয়াত পরে, ৪৭:১৬-এর শেষে, আবার ফিরে আসে। সেখানে কথা তাদের নিয়ে, যারা নবী ﷺ-এর কথা শুনে বেরিয়ে এসে জিজ্ঞেস করত, এই মাত্র তিনি কী বললেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind, Yet Sure of Himself",
          "bn": "অন্ধ, তবু নিজের ব্যাপারে নিশ্চিত"
        },
        "p": [
          {
            "en": "As-Sa'di draws the second man with one detail the others leave out. He is a'ma al-qalb, blind of heart: he has rejected the truth and lost it, and followed his desire with no guidance from Allah. And with all that, as-Sa'di adds, he holds that what he is on is the truth. The adorning has done its work completely. The man does not experience himself as astray. Then as-Sa'di exclaims at the distance: how far apart the two parties are, and how great the gap between the people of truth and the people of error.",
            "bn": "দ্বিতীয় জনের ছবি আঁকতে গিয়ে সা'দী এমন একটি দিক যোগ করেন, যা অন্যরা বলেননি। সে আ'মাল কালব, অন্তরের দিক থেকে অন্ধ। সত্যকে সে প্রত্যাখ্যান করেছে, হারিয়ে ফেলেছে, আর আল্লাহর হিদায়াত ছাড়াই নিজের খেয়ালের পেছনে চলেছে। সা'দী বলেন, এত কিছুর পরও সে মনে করে, যে পথে সে আছে সেটাই সত্য। সাজানোর কাজ পুরোপুরি সফল হয়েছে। লোকটি নিজেকে পথহারা বলে টেরই পায় না। তারপর সা'দী বিস্ময় প্রকাশ করেন: দুই দলের মধ্যে ব্যবধান কত দূরের! সত্যপন্থী আর পথভ্রষ্টদের ফারাক কত বিশাল!"
          },
          {
            "en": "Ibn Kathir sets the verse beside two others that make the same comparison. The first is 13:19: is the one who knows that what was sent down to you from your Lord is the truth like one who is blind? The second is 59:20: not equal are the people of the Fire and the people of the Garden, and the people of the Garden are the ones who succeed. The first speaks of knowing against blindness, the second of two final homes. As-Sa'di's word for the second man here is the same word, a'ma, blind, that 13:19 uses.",
            "bn": "ইবন কাসীর এ আয়াতকে আরও দুটি আয়াতের পাশে রাখেন, যেখানে একই তুলনা এসেছে। প্রথমটি ১৩:১৯: তোমার রবের পক্ষ থেকে তোমার কাছে যা নাযিল হয়েছে তা সত্য, যে এ কথা জানে, সে কি অন্ধের মতো? দ্বিতীয়টি ৫৯:২০: জাহান্নামের অধিবাসী আর জান্নাতের অধিবাসী সমান নয়, জান্নাতের অধিবাসীরাই সফল। প্রথম আয়াতে তুলনা জানা আর অন্ধত্বের মধ্যে, দ্বিতীয়টিতে দুই শেষ ঠিকানার মধ্যে। এখানে দ্বিতীয় জনের জন্য সা'দী যে শব্দ ব্যবহার করেন, আ'মা বা অন্ধ, ১৩:১৯ আয়াতেও সেই শব্দই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of the Two Today",
          "bn": "আজ আমি দুজনের কোনজন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation beyond naming the figures meant. The comparison does not end here. The next verse, 47:15, carries it on, setting the Garden promised to the mindful against those who stay in the Fire, and the article on that verse treats it. A few verses later, 47:18 asks whether they are waiting for anything but the Hour. This verse is the hinge between the two: before the rewards are described, the two kinds of people are weighed.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। উদ্দিষ্ট ব্যক্তিদের নাম বলার বাইরে কোনো শানে নুযূলও কেউ দেয়নি। তুলনাটা এখানে শেষ হয় না। পরের আয়াত ৪৭:১৫ তা এগিয়ে নেয়। সেখানে মুত্তাকীদের প্রতিশ্রুত জান্নাতকে রাখা হয়েছে জাহান্নামে চিরকাল থাকা লোকদের বিপরীতে, আর সে আয়াতের প্রবন্ধে তার আলোচনা আছে। কয়েক আয়াত পরে ৪৭:১৮ জিজ্ঞেস করে, তারা কি কিয়ামত ছাড়া আর কিছুর অপেক্ষায় আছে? এ আয়াত দুটির মাঝখানের সংযোগ: প্রতিদানের বর্ণনার আগে দুই ধরনের মানুষকে ওজন করা হয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man on clear evidence from his Lord and a man whose evil deed was made fair to him, whom some commentators identify as the Prophet ﷺ and the idolaters of Makkah with Abu Jahl. It licenses nothing against any living person or community. It hands no one a list of who today stands on the bayyina and who follows his desires, and it gives no one leave to treat a neighbour as the second man. The verdict on hearts and deeds belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: একজন মানুষ রবের সুস্পষ্ট প্রমাণের উপর, আরেকজনের মন্দ কাজ তার চোখে সুন্দর করে দেখানো হয়েছে। কোনো কোনো তাফসীরকার এদের চিহ্নিত করেছেন নবী ﷺ এবং আবু জাহলসহ মক্কার মুশরিকদের সঙ্গে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। আজ কে বাইয়িনার উপর আর কে খেয়ালখুশির অনুসারী, এমন কোনো তালিকা আয়াত কারও হাতে তুলে দেয় না। প্রতিবেশীকে দ্বিতীয় জন হিসেবে দেখার অনুমতিও দেয় না। অন্তর আর আমলের বিচার কেবল আল্লাহর।"
          },
          {
            "en": "What the verse does give is a mirror. If, as as-Sa'di says, the second man is sure he is right, then no reader can trust the feeling of being right to tell him which man he is. The commentators offer better tests. Is my certainty drawn from what Allah sent down and from the sound nature He placed in me, as Ibn Kathir describes? Has my knowing become doing, as as-Sa'di asks? And when a deed looks beautiful to me, could I point to any proof for it, or only to my wanting it?",
            "bn": "আয়াত যা দেয়, তা একটি আয়না। সা'দীর কথামতো দ্বিতীয় লোকটি যদি নিজেকে সঠিক বলে নিশ্চিত থাকে, তাহলে সঠিক হওয়ার অনুভূতি দিয়ে কোনো পাঠক নিজের সম্পর্কে নিশ্চিত হতে পারে না, সে কোন জন। তাফসীরকারেরা এর চেয়ে ভালো মাপকাঠি দেন। আমার নিশ্চয়তা কি আল্লাহর নাযিল করা কিতাব আর তাঁর দেওয়া সুস্থ স্বভাব থেকে এসেছে, যেমনটা ইবন কাসীর বলেন? আমার জানা কি আমলে পরিণত হয়েছে, যেমনটা সা'দী জানতে চান? আর কোনো কাজ যখন আমার চোখে সুন্দর লাগে, তার পক্ষে কি কোনো প্রমাণ দেখাতে পারি, নাকি শুধু আমার চাওয়াটুকু?"
          }
        ]
      }
    ]
  },
  "47:15": {
    "sections": [
      {
        "h": {
          "en": "The Gardens of 47:12, Described",
          "bn": "৪৭:১২-এর বাগানের বিবরণ"
        },
        "p": [
          {
            "en": "Mathalu al-jannati allati wu'ida al-muttaqun: the description of the Garden promised to the God-fearing. Al-Qurtubi ties the verse to 47:12. When Allah said there that He admits those who believe and do righteous deeds to gardens beneath which rivers flow, He went on here, al-Qurtubi says, to describe those gardens. The same 47:12 says the disbelievers enjoy themselves and eat as livestock eat, with the Fire as their lodging. This verse opens out both halves of that contrast.",
            "bn": "মাসালুল জান্নাতিল্লাতী উইদাল মুত্তাকূন: মুত্তাকীদের যে জান্নাতের ওয়াদা দেওয়া হয়েছে, তার বর্ণনা। কুরতুবী আয়াতটিকে জুড়ে দেন ৪৭:১২-এর সঙ্গে। সেখানে আল্লাহ বলেছিলেন, যারা ঈমান আনে ও সৎকাজ করে, তাদের তিনি এমন বাগানে প্রবেশ করাবেন যার তলদেশে নদী বয়ে চলে। কুরতুবীর ভাষায়, এখানে এসে তিনি সেই বাগানগুলোর বিবরণ দিলেন। ওই ৪৭:১২ আয়াতেই আছে, কাফিররা ভোগে মেতে থাকে আর পশুর মতো খায়, আগুনই তাদের ঠিকানা। এ আয়াত সেই তুলনার দুই দিকই আরও খুলে দেখায়।"
          },
          {
            "en": "Directly before it, 47:14 asks whether he who stands on clear evidence from his Lord is like him whose evil deed has been made to look fair to him, while they follow their desires. Ibn Kathir explains the clear evidence as certainty about Allah's command and religion, drawn from the guidance in His Book and from the nature on which Allah created the person. They cannot be equal, he answers, and he sets beside it 13:19, the knower and the blind, and 59:20: the people of the Fire and the people of the Garden are not equal.",
            "bn": "ঠিক আগের আয়াত ৪৭:১৪ প্রশ্ন তোলে: যে তার রবের দেওয়া সুস্পষ্ট প্রমাণের উপর দাঁড়িয়ে আছে, সে কি তার মতো, যার কাছে তার মন্দ আমল সুন্দর করে দেখানো হয়েছে, আর যারা নিজেদের খেয়ালখুশির পেছনে চলে? ইবন কাসীরের ব্যাখ্যায় এই সুস্পষ্ট প্রমাণ হলো আল্লাহর হুকুম ও দ্বীন সম্পর্কে দৃঢ় বিশ্বাস। তার উৎস কিতাবের হিদায়াত, আর সেই স্বভাব যার উপর আল্লাহ মানুষকে সৃষ্টি করেছেন। তাঁর জবাব: এরা সমান হতে পারে না। পাশে তিনি রাখেন ১৩:১৯, জ্ঞানী আর অন্ধের তুলনা, এবং ৫৯:২০: জাহান্নামবাসী আর জান্নাতবাসী সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Comparison Missing Its First Half",
          "bn": "তুলনার প্রথম অর্ধেক অনুচ্চারিত"
        },
        "p": [
          {
            "en": "The commentators read mathal here as description. 'Ikrimah, as Ibn Kathir reports him, glosses it as na'tuha, its description; at-Tabari and al-Baghawi say sifatuha, its attributes; as-Sa'di joins the two, its description and its beautiful attributes. Al-Qurtubi records that 'Ali ibn Abi Talib read mithalu al-jannah. As for al-muttaqun, at-Tabari defines them as those who guarded in this world against Allah's punishment by doing what He made obligatory and avoiding disobedience to Him, and as-Sa'di as those who guarded against His displeasure and followed what pleases Him.",
            "bn": "তাফসীরকারেরা এখানে মাসাল শব্দটিকে বর্ণনা অর্থে পড়েন। ইবন কাসীর ইকরিমার ব্যাখ্যা আনেন: না'তুহা, অর্থাৎ তার বিবরণ। তাবারী ও বাগাভী বলেন সিফাতুহা, তার গুণাবলি। সা'দী দুটি ব্যাখ্যা মিলিয়ে বলেন, তার বিবরণ আর তার সুন্দর গুণাবলি। কুরতুবী জানান, আলী ইবন আবী তালিব (রাঃ) পড়েছিলেন মিসালুল জান্নাহ। আর মুত্তাকী কারা? তাবারীর সংজ্ঞায় তারা দুনিয়াতে আল্লাহর শাস্তি থেকে বেঁচে থেকেছে তাঁর ফরজ আদায় করে আর তাঁর নাফরমানি এড়িয়ে। সা'দীর ভাষায়, যারা তাঁর অসন্তুষ্টি থেকে বেঁচেছে আর তাঁর সন্তুষ্টির পথ ধরেছে।"
          },
          {
            "en": "After the rivers, the fruit and the forgiveness, the verse ends on ka-man huwa khalidun fi'n-nar, like him who abides forever in the Fire, and the first half of that comparison is never spoken. At-Tabari supplies it: is he who is in this Garden, whose description has been given, like him who abides forever in the Fire? The sentence opened with the Garden's description instead, he explains, because the hearer already knows what is meant, and because the closing words point back to the opening.",
            "bn": "নদী, ফল আর মাগফিরাতের পর আয়াতটি শেষ হয় কামান হুয়া খালিদুন ফিন নার দিয়ে: তার মতো, যে চিরকাল আগুনে থাকবে। অথচ তুলনার প্রথম অর্ধেক কোথাও উচ্চারিত হয়নি। তাবারী সেটা পূরণ করে দেন: যে এই জান্নাতে আছে, যার বর্ণনা দেওয়া হলো, সে কি তার মতো, যে চিরকাল আগুনে থাকবে? বাক্যটা কেন জান্নাতের বর্ণনা দিয়ে শুরু হলো, তারও ব্যাখ্যা তিনি দেন। শ্রোতা আগেই অর্থটা বোঝে। তা ছাড়া শেষের কথাটিই শুরুর দিকে ইশারা করে দেয়।"
          },
          {
            "en": "Al-Qurtubi gathers three readings of the join. Al-Farra': is he who abides forever in this bliss like him who abides forever in the Fire? Az-Zajjaj ties it to 47:14: is he who stands on clear evidence from his Lord, given these things, like him whose evil deed was made to look fair and who abides in the Fire? Ka-man, on his reading, stands in for that clause. Ibn Kaysan compares the abodes themselves: this Garden of fruit and rivers against the Fire of scalding water and zaqqum. Ibn Kathir sums up: those in the high ranks are not like those in the depths.",
            "bn": "জোড়াটা কীভাবে পড়া যায়, কুরতুবী তার তিনটি মত একত্র করেন। ফাররার মতে অর্থ: যে এই নিয়ামতে চিরকাল থাকবে, সে কি তার মতো, যে চিরকাল আগুনে থাকবে? যাজ্জাজ একে ৪৭:১৪-এর সঙ্গে বাঁধেন। রবের সুস্পষ্ট প্রমাণের উপর থাকা যে মানুষকে এসব দেওয়া হলো, সে কি তার মতো, যার মন্দ আমল সুন্দর করে দেখানো হয়েছে আর যে আগুনে চিরকাল থাকবে? তাঁর পাঠে এখানকার কামান শব্দটি ওই অংশের স্থলাভিষিক্ত। ইবন কায়সান তুলনা করেন দুই ঠিকানার: ফল ও নদীর এই জান্নাত বনাম ফুটন্ত পানি আর যাক্কূমের আগুন। ইবন কাসীরের সারকথা: উঁচু স্তরের মানুষ আর গভীর গহ্বরের মানুষ এক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Whose Smell Never Turns",
          "bn": "যে পানির গন্ধ কখনো বদলায় না"
        },
        "p": [
          {
            "en": "Fiha anharun min ma'in ghayri asin: in it are rivers of water not asin. Ibn Kathir reports that Ibn Abbas, al-Hasan and Qatadah said it means not changing, while Qatadah, ad-Dahhak and 'Ata' al-Khurasani said not foul-smelling; the Arabs, he adds, say asina al-ma' when the water's smell has changed. At-Tabari carries both glosses with their chains, and his own wording is water whose smell has not changed. Al-Qurtubi pairs asin with its synonym ajin.",
            "bn": "ফীহা আনহারুম মিম মাইন গাইরি আসিন: তাতে আছে এমন পানির নদী, যা আসিন নয়। ইবন কাসীর জানান, ইবন আব্বাস, হাসান ও কাতাদার মতে এর অর্থ অপরিবর্তিত। আবার কাতাদা, দাহহাক ও আতা আল-খুরাসানী বলেছেন, দুর্গন্ধহীন। তিনি যোগ করেন, পানির গন্ধ বদলে গেলে আরবরা বলে আসিনাল মা। তাবারীও সনদসহ দুই ব্যাখ্যাই আনেন। তাঁর নিজের ভাষায়, এমন পানি যার গন্ধ বদলায়নি। কুরতুবী আসিনকে মেলান তার সমার্থক শব্দ আজিনের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both record a difference in reading: most recite aasin with a long first vowel, while the reciter Ibn Kathir, a different man from the commentator, read asin short, joined in al-Qurtubi's account by Humayd. Both commentators call the two forms dialect variants, and al-Qurtubi adds al-Akhfash's distinction: the short form describes a present state, the long one looks ahead. As-Sa'di lists what this water is free of: unwholesomeness, foul smell, bitterness and murk. It is, he says, the sweetest and clearest of waters.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই একটি কিরাআতের পার্থক্য উল্লেখ করেন। অধিকাংশ কারী পড়েন আ-সিন, প্রথম স্বর দীর্ঘ করে। আর কারী ইবন কাসীর, যিনি তাফসীরকার ইবন কাসীর থেকে আলাদা মানুষ, পড়েছেন হ্রস্ব স্বরে আসিন। কুরতুবীর বর্ণনায় হুমাইদও তাঁর সঙ্গে আছেন। দুই তাফসীরকারই বলেন, এ দুটি আরবদের দুই উপভাষার রূপ। কুরতুবী আখফাশের একটি পার্থক্যও আনেন: হ্রস্ব রূপটি বর্তমান অবস্থা বোঝায়, দীর্ঘ রূপটি ভবিষ্যতের দিকে তাকায়। সা'দী গুনে দেখান এ পানি কী কী থেকে মুক্ত: অস্বাস্থ্য, দুর্গন্ধ, তিক্ততা আর ঘোলাটে ভাব। তাঁর ভাষায়, এ পানি সবচেয়ে মিষ্টি আর সবচেয়ে স্বচ্ছ।"
          }
        ]
      },
      {
        "h": {
          "en": "Milk Unmilked, Honey Without Wax",
          "bn": "বাঁটহীন দুধ, মোমহীন মধু"
        },
        "p": [
          {
            "en": "Wa anharun min labanin lam yataghayyar ta'muh: rivers of milk whose taste has not changed. At-Tabari looks to its origin: it was not drawn from an animal, which would change its taste as it left the udder, but Allah created it in the rivers from the start, so it stays as He made it. He reports the same from 'Ikrimah in two words, lam yuhlab, it was not milked. Al-Qurtubi reasons from time instead: it does not sour with long standing, as the milk of this world does. Ibn Kathir describes it as utterly white, sweet and rich.",
            "bn": "ওয়া আনহারুম মিল লাবানিল লাম ইয়াতাগাইয়ার তা'মুহু: আর দুধের নদী, যার স্বাদ বদলায়নি। তাবারী কারণ খোঁজেন তার উৎসে। এ দুধ কোনো পশুর বাঁট থেকে দোয়ানো নয়, দোয়ানো হলে বাঁট থেকে বের হওয়ার সঙ্গেই স্বাদ বদলাত। আল্লাহ একে শুরু থেকেই নদীর ভেতরে সৃষ্টি করেছেন, তাই যেমন বানানো হয়েছে তেমনই আছে। ইকরিমা থেকে তিনি একই কথা আনেন দুই শব্দে: লাম ইউহলাব, দোয়ানো হয়নি। কুরতুবী যুক্তি দেন সময় দিয়ে। দীর্ঘ সময় পড়ে থাকলেও এ দুধ টক হয় না, যেমন দুনিয়ার দুধ হয়ে যায়। ইবন কাসীর বলেন, তা পরম সাদা, মিষ্টি ও ঘন।"
          },
          {
            "en": "Wa anharun min 'asalin musaffa: rivers of purified honey. At-Tabari says it is cleared of the specks found in worldly honey before straining, because it was created flowing in the rivers, as the water and milk there flow, while worldly honey sits in wax and must be cleaned of it. Al-Qurtubi says this honey was created so, never cooked over a fire and never soiled by bees, and he reports Ibn Abbas: it did not come out of the bellies of bees.",
            "bn": "ওয়া আনহারুম মিন আসালিম মুসাফফা: আর পরিশোধিত মধুর নদী। তাবারী বলেন, দুনিয়ার মধুতে ছাঁকার আগে যে ময়লা-কণা থাকে, এ মধু তা থেকে মুক্ত। কারণ তা সৃষ্টি হয়েছে নদীতে বয়ে চলা অবস্থায়, সেখানকার পানি ও দুধের মতোই। দুনিয়ার মধু থাকে মোমের ভেতরে, তাই তা ছেঁকে পরিষ্কার করতে হয়। কুরতুবী বলেন, এ মধু এভাবেই সৃষ্টি, আগুনে জ্বাল দেওয়া হয়নি, মৌমাছিও তা নোংরা করেনি। তিনি ইবন আব্বাসের কথা আনেন: তা মৌমাছির পেট থেকে বের হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cup Without Its Harm",
          "bn": "ক্ষতি ছাড়া পানপাত্র"
        },
        "p": [
          {
            "en": "Wa anharun min khamrin ladhdhatin li'sh-sharibin: rivers of wine, a delight to those who drink. Ibn Kathir says it is not foul in taste and smell like the wine of this world, but good in appearance, taste, smell and effect, and he lines up three verses: 37:47, no ghawl is in it and they are not made drunk by it; 56:19, no headache from it and no drunkenness; and 37:46, white, a delight to the drinkers. As-Sa'di sets it against worldly wine, whose taste is disliked, which splits the head and seizes the mind.",
            "bn": "ওয়া আনহারুম মিন খামরিল লাযযাতিল লিশ শারিবীন: আর মদের নদী, যা পানকারীদের জন্য আনন্দদায়ক। ইবন কাসীর বলেন, দুনিয়ার মদের মতো এর স্বাদে বা গন্ধে কোনো বিতৃষ্ণা নেই। দেখতে, স্বাদে, গন্ধে আর প্রভাবে সবদিক থেকেই তা উত্তম। তিনি পরপর তিনটি আয়াত আনেন। ৩৭:৪৭: তাতে কোনো গাওল নেই, আর তা পান করে তারা মাতালও হবে না। ৫৬:১৯: তা থেকে মাথাব্যথা হবে না, মাতলামিও না। ৩৭:৪৬: শুভ্র, পানকারীদের জন্য সুস্বাদু। সা'দী একে দাঁড় করান দুনিয়ার মদের বিপরীতে, যার স্বাদ অপ্রিয়, যা মাথা ধরায় আর বুদ্ধি কেড়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi describe it as wine no feet have trodden and no hands have sullied, and al-Qurtubi adds that its drinkers find it delicious and never feel aversion to it; ladhdh and ladhidh, he notes, mean the same. At-Tabari pauses on the grammar. Ladhdhatin is genitive, describing the wine. The nominative, describing the rivers, or the accusative would be sound Arabic, he says, but he will not allow either as a reading, because the authoritative reciters agree on the genitive.",
            "bn": "কুরতুবী ও বাগাভী এ মদের বর্ণনা দেন এভাবে: কোনো পা একে মাড়ায়নি, কোনো হাত একে ঘোলা করেনি। কুরতুবী আরও বলেন, পানকারীরা একে সুস্বাদু পায়, কখনো বিরক্ত হয় না। তাঁর মতে লাযয আর লাযীয একই অর্থের শব্দ। তাবারী থামেন ব্যাকরণে। লাযযাতিন শব্দটি যেরযুক্ত, মদের বিশেষণ হিসেবে। নদীর বিশেষণ ধরে পেশ দিয়ে, কিংবা যবর দিয়ে পড়াও আরবিতে চলত। কিন্তু কিরাআত হিসেবে তিনি তা মানেন না, কারণ নির্ভরযোগ্য কারীরা যেরের উপর একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Seas Behind Four Rivers",
          "bn": "চার নদীর পেছনে চার সাগর"
        },
        "p": [
          {
            "en": "Two commentaries attach a hadith here. Al-Qurtubi and Ibn Kathir both cite at-Tirmidhi, and it stands in his Jami' as number 2571: Hakim ibn Mu'awiyah narrated from his father that the Prophet ﷺ said: \"Indeed in Paradise there is a sea of water, and a sea of honey, and a sea of milk, and a sea of wine, then the rivers shall split off afterwards.\" At-Tirmidhi said: this hadith is hasan sahih. Ibn Kathir notes that Imam Ahmad recorded it too. The four seas match the four rivers of the verse.",
            "bn": "দুটি তাফসীর এখানে একটি হাদীস জুড়ে দেয়। কুরতুবী ও ইবন কাসীর দুজনেই তিরমিযীর বরাত দেন, আর তাঁর জামি গ্রন্থে এটি ২৫৭১ নম্বর হাদীস। হাকীম ইবন মুআবিয়া তাঁর পিতা থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"নিশ্চয়ই জান্নাতে আছে পানির সাগর, মধুর সাগর, দুধের সাগর আর মদের সাগর। তারপর সেগুলো থেকে নদীগুলো বেরিয়ে যায়।\" তিরমিযী বলেছেন: এ হাদীস হাসান সহীহ। ইবন কাসীর জানান, ইমাম আহমাদও এটি বর্ণনা করেছেন। হাদীসের চারটি সাগর আর আয়াতের চারটি নদী একই চার জিনিস।"
          },
          {
            "en": "The glosses also show a pattern in the wording. Water whose smell does not turn, milk whose taste does not sour, wine that delights instead of harming, honey cleared of wax: each drink is named with the thing that spoils it here, and that thing is denied. Ma'arif al-Qur'an insists that all four rivers are meant in their primary senses, with no need to turn them into figures of speech. Yet it also says the bounties of Paradise cannot be compared with things of this world, and that their taste can only be known in its gardens.",
            "bn": "ব্যাখ্যাগুলো শব্দচয়নের একটি ধারাও দেখিয়ে দেয়। যে পানির গন্ধ বদলায় না, যে দুধের স্বাদ টক হয় না, যে মদ ক্ষতি না করে আনন্দ দেয়, মোম থেকে মুক্ত মধু। প্রতিটি পানীয়ের নামের সঙ্গে দুনিয়াতে তাকে যা নষ্ট করে, সেটার উল্লেখ আছে, আর সেটাকেই নাকচ করা হয়েছে। মাআরিফুল কুরআন জোর দিয়ে বলে, চারটি নদীই তাদের মূল অর্থে, রূপক বানানোর কোনো দরকার নেই। আবার সেখানেই বলা হয়, জান্নাতের নিয়ামতকে দুনিয়ার কোনো কিছুর সঙ্গে তুলনা চলে না। তার স্বাদ জানা যাবে কেবল জান্নাতের বাগানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "And Forgiveness From Their Lord",
          "bn": "আর তাদের রবের মাগফিরাত"
        },
        "p": [
          {
            "en": "Wa lahum fiha min kulli ath-thamarat: and for them in it is some of every fruit. At-Tabari takes it as all the fruits that grow on trees, and al-Qurtubi calls the min an added particle for emphasis. Ibn Kathir sets beside it 44:55 and 55:52. As-Sa'di names palms, grapes, apples, pomegranates, citron and figs, and others without parallel in this world, and adds: this is the beloved thing sought, and it has come to them.",
            "bn": "ওয়া লাহুম ফীহা মিন কুল্লিস সামারাত: আর সেখানে তাদের জন্য আছে সব রকম ফল। তাবারী একে নেন গাছে ধরা সব ফল অর্থে। কুরতুবী বলেন, এখানকার মিন অব্যয়টি বাড়তি, জোর দেওয়ার জন্য। ইবন কাসীর পাশে রাখেন ৪৪:৫৫ ও ৫৫:৫২। সা'দী নাম ধরে বলেন: খেজুর, আঙুর, আপেল, ডালিম, উতরুজ্জ নামের বড় লেবু আর ডুমুর, এবং আরও এমন সব ফল যার কোনো তুলনা দুনিয়াতে নেই। তারপর বলেন: প্রিয় যে জিনিস চাওয়া হতো, তা তাদের হাতে এসে গেছে।"
          },
          {
            "en": "Then comes wa maghfiratun min rabbihim, and forgiveness from their Lord, and the commentators weigh it differently. At-Tabari: Allah's pardon of the sins they committed in the world and then repented of, and His passing over the punishment for them. Al-Qurtubi: forgiveness of their sins. Ibn Kathir: meaning, together with all of that. The Muyassar goes furthest: greater than all of that is the covering of their sins and the passing over them. It is the one gift in the list that is not a pleasure to taste or eat.",
            "bn": "এরপর আসে ওয়া মাগফিরাতুম মির রাব্বিহিম: আর তাদের রবের পক্ষ থেকে মাগফিরাত। এর ওজন তাফসীরকারেরা মাপেন ভিন্ন ভিন্নভাবে। তাবারীর ব্যাখ্যায়, দুনিয়াতে যে গুনাহ তারা করেছিল আর পরে তওবা করেছিল, আল্লাহ তা মাফ করেন এবং তার শাস্তি থেকে তাদের রেহাই দেন। কুরতুবী বলেন, তাদের গুনাহের ক্ষমা। ইবন কাসীর বলেন, অর্থাৎ এসব কিছুর সঙ্গে। মুয়াসসার সবচেয়ে দূর পর্যন্ত যায়: এসবের চেয়েও বড় হলো তাদের গুনাহ ঢেকে দেওয়া আর তা মাফ করে দেওয়া। তালিকার মধ্যে এটিই একমাত্র দান, যা খাওয়া বা পান করার আনন্দ নয়।"
          },
          {
            "en": "As-Sa'di reads the last two gifts as a pair. The fruits stand for what is loved and sought, and it has been attained; with the forgiveness, he says, what is feared is taken away from them. On his reading the list closes on the removal of fear, not on one more pleasure. The verse names the Lord, min rabbihim, at this point alone in its description of the Garden: the rivers and the fruit are said to be in it, and the forgiveness is said to be from Him.",
            "bn": "সা'দী শেষ দুটি দানকে জোড়া হিসেবে পড়েন। ফল হলো প্রিয় ও কাঙ্ক্ষিত জিনিস, তা তারা পেয়ে গেছে। আর মাগফিরাতের মাধ্যমে, তাঁর ভাষায়, যা ভয়ের ছিল তা তাদের থেকে সরিয়ে নেওয়া হয়। তাঁর পাঠে তালিকা শেষ হয় ভয় দূর হওয়ায়, আরও একটি ভোগে নয়। জান্নাতের বর্ণনায় আয়াতটি রবের নাম নেয় কেবল এই জায়গায়, মির রাব্বিহিম। নদী আর ফলের বেলায় বলা হয়েছে সেগুলো জান্নাতে আছে। আর মাগফিরাতের বেলায় বলা হয়েছে, তা আসে তাঁর কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Drink Against Four Rivers",
          "bn": "চার নদীর বিপরীতে এক পানীয়"
        },
        "p": [
          {
            "en": "Ka-man huwa khalidun fi'n-nar wa suqu ma'an hamiman fa-qatta'a am'a'ahum: like him who abides forever in the Fire, and they are given scalding water to drink, so that it cuts their bowels. At-Tabari explains the drink as water whose heat has reached its limit, which cuts their intestines by the force of that heat; Ibn Kathir says extremely hot, beyond bearing, and adds a plea: we seek refuge in Allah from that. Against four rivers of drink, the verse sets a single drink.",
            "bn": "কামান হুয়া খালিদুন ফিন নারি ওয়া সুকূ মাআন হামীমান ফাকাত্তাআ আমআআহুম: তার মতো, যে চিরকাল আগুনে থাকবে, আর তাদের পান করানো হবে ফুটন্ত পানি, ফলে তা তাদের নাড়িভুঁড়ি ছিন্ন করে দেবে। তাবারীর ব্যাখ্যায় এ পানির উত্তাপ শেষ সীমায় পৌঁছেছে, সেই তীব্র উত্তাপেই তা তাদের নাড়িভুঁড়ি কেটে দেয়। ইবন কাসীর বলেন, প্রচণ্ড গরম, সহ্যের বাইরে। তারপর তিনি আশ্রয় চান: আমরা এ থেকে আল্লাহর আশ্রয় চাই। পানীয়ের চারটি নদীর বিপরীতে আয়াতটি রাখে একটিমাত্র পানীয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes the people of the Fire as the text describes them, a recompense Allah announces for the Hereafter, and it licenses nothing against any living person or community. The question it asks is put to whoever hears it. As-Sa'di closes his comment on the verse with praise: glory be to Him who made the two abodes differ, and the two recompenses, and the two kinds of doers, and the two kinds of deeds.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জাহান্নামবাসীর বর্ণনা দেয় ঠিক ততটুকু, যতটুকু কুরআনের শব্দ দেয়। এটি আখিরাতের একটি প্রতিদান, যার ঘোষণা আল্লাহ দিয়েছেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আয়াতের প্রশ্নটা করা হয়েছে যে শুনছে তাকেই। সা'দী তাঁর আলোচনা শেষ করেন আল্লাহর প্রশংসা দিয়ে: পবিত্র তিনি, যিনি দুই ঠিকানা, দুই প্রতিদান, দুই ধরনের আমলকারী আর দুই ধরনের আমলের মধ্যে পার্থক্য গড়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard, Then Asked, or Increased",
          "bn": "শুনে প্রশ্ন, নাকি শুনে বৃদ্ধি"
        },
        "p": [
          {
            "en": "The next verse turns from two abodes to two kinds of listener. 47:16 speaks of those who listen to the Prophet ﷺ and, once they leave, ask those given knowledge what he said just now. The Muyassar calls them hypocrites who listened without understanding and asked in mockery; Allah has sealed their hearts, so they do not grasp the truth. 47:17 answers: those who are guided, He increases them in guidance and gives them their taqwa.",
            "bn": "পরের আয়াত দুই ঠিকানা থেকে ফিরে যায় দুই ধরনের শ্রোতার দিকে। ৪৭:১৬ বলে তাদের কথা, যারা নবী ﷺ-এর কথা শোনে, তারপর বেরিয়ে গিয়ে জ্ঞানপ্রাপ্তদের জিজ্ঞেস করে, এই মাত্র তিনি কী বললেন? মুয়াসসারের ব্যাখ্যায় তারা মুনাফিক। তারা শুনত না বুঝে, আর প্রশ্নটা করত ঠাট্টা করে। আল্লাহ তাদের অন্তরে মোহর মেরে দিয়েছেন, তাই সত্য তারা বোঝে না। ৪৭:১৭ এর জবাব দেয়: যারা হিদায়াত পেয়েছে, আল্লাহ তাদের হিদায়াত বাড়িয়ে দেন আর তাদের তাকওয়া দান করেন।"
          },
          {
            "en": "Taqwa ties the passage together: this Garden is promised to al-muttaqun, and 47:17 says it is Allah who gives the guided their taqwa. Earlier, 47:4 to 47:6 promise those killed in Allah's way that their deeds will not be lost and the Garden He has made known to them, which the Muyassar explains as He described it to them. Later, 47:24 asks whether there are locks upon hearts, and 47:31 says the believers will be tested until the strivers and the patient are known. Whoever reads of the four rivers stands where 47:16 and 47:17 leave every listener.",
            "bn": "তাকওয়াই পুরো অংশটাকে বেঁধে রাখে। এ জান্নাতের ওয়াদা মুত্তাকীদের জন্য, আর ৪৭:১৭ বলে, হিদায়াতপ্রাপ্তদের তাকওয়া দেন আল্লাহই। আগে ৪৭:৪ থেকে ৪৭:৬ আয়াতে আল্লাহর পথে নিহতদের ওয়াদা দেওয়া হয়েছে: তাদের আমল বৃথা যাবে না, আর তারা পাবে সেই জান্নাত, যা আল্লাহ তাদের চিনিয়ে দিয়েছেন। মুয়াসসারের ব্যাখ্যায়, তিনি তাদের কাছে জান্নাতের বিবরণ দিয়েছেন। পরে ৪৭:২৪ প্রশ্ন করে, অন্তরে কি তালা লাগানো? আর ৪৭:৩১ বলে, মুমিনদের পরীক্ষা করা হবে, যতক্ষণ না জিহাদকারী ও ধৈর্যশীলদের চেনা যায়। চারটি নদীর বর্ণনা যে পড়ল, সে দাঁড়িয়ে আছে সেখানেই, যেখানে ৪৭:১৬ ও ৪৭:১৭ প্রত্যেক শ্রোতাকে দাঁড় করায়।"
          }
        ]
      }
    ]
  },
  "47:16": {
    "sections": [
      {
        "h": {
          "en": "Seated Close, Taking Nothing In",
          "bn": "কাছে বসেও কিছু না নেওয়া"
        },
        "p": [
          {
            "en": "Wa minhum man yastami'u ilayka: and among them are those who listen to you. After the two abodes of 47:15, the surah turns to people in the same room as the Prophet ﷺ. Who are the them? Al-Qurtubi reaches back over the passage: among these people who enjoy themselves and eat as livestock eat (47:12), and whose evil deed was made fair to them (47:14), there are some who listen to you. At-Tabari and al-Baghawi also begin from these disbelievers. Then all three say who the listener is: the hypocrite, whose place was inside the gathering and not outside it.",
            "bn": "ওয়া মিনহুম মান ইয়াসতামি'উ ইলাইকা: আর তাদের মধ্যে এমন লোকও আছে, যারা আপনার কথা শোনে। ৪৭:১৫ আয়াতের দুই ঠিকানার পর সূরা ফিরে তাকায় নবী ﷺ-এর সঙ্গে একই মজলিসে বসা কিছু মানুষের দিকে। 'তাদের' বলতে কারা? কুরতুবী আগের আয়াতগুলোতে ফিরে যান। যারা ভোগে মেতে থাকে আর পশুর মতো খায় (৪৭:১২), যাদের মন্দ কাজ তাদের চোখে সুন্দর করে দেখানো হয়েছে (৪৭:১৪), তাদেরই ভেতরে আছে এমন লোক, যারা আপনার কথা শোনে। তাবারী আর বাগাভীও শুরু করেন এই কাফিরদের দিয়ে। তারপর তিনজনই বলে দেন শ্রোতাটি কে: মুনাফিক, যার জায়গা ছিল মজলিসের ভেতরে, বাইরে নয়।"
          },
          {
            "en": "The others agree. At-Tabari carries it from Qatada and from Ibn Zayd: these are the hypocrites. Ibn Kathir, as-Sa'di and the Muyassar say the same. What sort of listening was it? At-Tabari says that such a man hears what the Prophet ﷺ says but neither retains nor understands it, because he makes light of the Book recited to him and is heedless of the faith he is called to. As-Sa'di puts the fault in the heart: they listened without acceptance or submission, while their hearts had turned away. 6:25 and 10:42 open with nearly the same words, about other listeners.",
            "bn": "বাকিরাও একমত। তাবারী কাতাদা ও ইবন যায়দ থেকে কথাটা বর্ণনা করেন: এরা মুনাফিক। ইবন কাসীর, সা'দী ও মুয়াসসারও তা-ই বলেন। কেমন ছিল সেই শোনা? তাবারী বলেন, এমন লোক নবী ﷺ-এর কথা শোনে, কিন্তু মনে রাখে না, বোঝেও না। কারণ তার সামনে যে কিতাব তিলাওয়াত করা হয় তাকে সে হালকা করে দেখে, আর যে ঈমানের দিকে ডাকা হয় তা থেকে গাফিল থাকে। সা'দী দোষটা দেখান অন্তরে। তারা শুনত, কিন্তু মেনে নেওয়ার বা অনুগত হওয়ার জন্য নয়, তাদের অন্তর তখন মুখ ফিরিয়ে আছে। ৬:২৫ ও ১০:৪২ প্রায় একই শব্দে শুরু হয়, তবে সেখানে শ্রোতারা অন্য লোক।"
          }
        ]
      },
      {
        "h": {
          "en": "With Him, Then Outside",
          "bn": "তাঁর কাছে, তারপর বাইরে"
        },
        "p": [
          {
            "en": "Where did this happen? The verse gives only a movement: they listened to the Prophet ﷺ, and then they went out from him. Al-Qurtubi and the Muyassar both explain the going out as leaving his gathering. Al-Qurtubi and al-Baghawi also pass on accounts of where these men used to sit and listen, but neither gives a chain for them. They are mentioned here by their subject only, nothing is built on them, and no occasion of revelation is claimed. What the verse itself says is enough: the listening took place in front of him, and the question came only once they were outside.",
            "bn": "ঘটনাটা কোথাকার? আয়াত দেয় শুধু একটা চলাচলের ছবি: তারা নবী ﷺ-এর কথা শুনল, তারপর তাঁর কাছ থেকে বেরিয়ে গেল। কুরতুবী ও মুয়াসসার, দুই তাফসীরেই এই বেরোনোর অর্থ তাঁর মজলিস ছেড়ে যাওয়া। এই লোকগুলো কোথায় বসে শুনত, তা নিয়ে কুরতুবী ও বাগাভী কিছু বর্ণনাও আনেন, তবে দুজনের কেউই সেগুলোর সনদ দেননি। তাই এখানে শুধু বিষয়টুকুর উল্লেখ থাকল। এর উপর কিছু দাঁড় করানো হয়নি, কোনো শানে নুযূলও দাবি করা হয়নি। আয়াতের নিজের কথাই যথেষ্ট: শোনাটা হয়েছিল তাঁর সামনে, আর প্রশ্নটা এল কেবল বাইরে আসার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Wants No Answer",
          "bn": "যে প্রশ্ন জবাব চায় না"
        },
        "p": [
          {
            "en": "Madha qala anifan: what did he say just now? The commentators have the same words before them and hear different voices in them. Al-Qurtubi hears mockery, and puts the meaning into the speaker's own mouth: I paid no attention to what he said. The Muyassar also says that they asked by way of mockery, after listening in a careless and dismissive spirit. On this reading the question is not a request at all. It is a way of making what was said look small.",
            "bn": "মাযা কালা আনিফান: এইমাত্র তিনি কী বললেন? তাফসীরকারদের সামনে একই শব্দ, কিন্তু তাতে তাঁরা শোনেন আলাদা আলাদা সুর। কুরতুবী শোনেন ঠাট্টা। অর্থটা তিনি বক্তার মুখেই বসিয়ে দেন: আমি তো তাঁর কথায় মনই দিইনি। মুয়াসসারও বলে, তারা প্রশ্নটা করেছিল বিদ্রূপ করে, আর তার আগের শোনাটাও ছিল হেলাফেলা আর তুচ্ছতাচ্ছিল্যের। এভাবে পড়লে এটা আদৌ জানতে চাওয়া নয়। যা বলা হলো, তাকে ছোট করে দেখানোর এক কায়দা।"
          },
          {
            "en": "Ibn Kathir does not mention mockery. He speaks of dullness and little understanding: they did not grasp what was said, and they did not care about it. As-Sa'di takes the question as a real one, about words for which they had no desire, and he calls this the utmost blame. Had they been eager for good, he says, they would have lent it their ears, their hearts would have retained it, and their limbs would have yielded to it. Their state was the reverse. In that sentence a word has three places to reach: the ear, the heart and the limbs.",
            "bn": "ইবন কাসীর ঠাট্টার কথা বলেন না। তিনি বলেন ভোঁতা বুদ্ধি আর কম বোঝার কথা। যা বলা হচ্ছিল তা তারা বুঝত না, তা নিয়ে তাদের মাথাব্যথাও ছিল না। সা'দী প্রশ্নটাকে সত্যিকারের প্রশ্নই ধরেন, তবে এমন কথা নিয়ে, যার প্রতি তাদের কোনো আগ্রহ ছিল না। আর একেই তিনি বলেন চূড়ান্ত নিন্দা। তাঁর কথায়, কল্যাণের প্রতি টান থাকলে তারা কান পেতে দিত, অন্তর তা ধরে রাখত, অঙ্গপ্রত্যঙ্গ তা মেনে চলত। তাদের অবস্থা ছিল ঠিক উল্টো। এই এক বাক্যে একটা কথার পৌঁছানোর জায়গা তিনটি: কান, অন্তর আর অঙ্গপ্রত্যঙ্গ।"
          },
          {
            "en": "At-Tabari gives the question a third turn. He calls it i'lam, an announcement. By asking it they were letting the people of knowledge who had sat in the gathering with them know that they would not lend their ears to his words or his recitation. The sentence has the form of a question and the sense of a refusal. Mockery, indifference, refusal: the commentaries do not settle on one, and this article does not choose between them. None of the three describes a person who wanted the answer.",
            "bn": "তাবারী প্রশ্নটাকে তৃতীয় একটা দিকে ঘোরান। তিনি একে বলেন ই'লাম, অর্থাৎ জানান দেওয়া। মজলিসে তাদের সঙ্গে যে জ্ঞানীরা বসেছিলেন, এ প্রশ্ন দিয়ে তারা তাঁদের জানিয়ে দিচ্ছিল: তাঁর কথায় বা তিলাওয়াতে আমরা কান দেব না। বাক্যের চেহারা প্রশ্নের, ভেতরটা অস্বীকারের। ঠাট্টা, উদাসীনতা, অস্বীকার: তাফসীরগুলো কোনো একটিতে এসে থামে না, এ প্রবন্ধও কোনোটি বেছে নেয় না। তবে তিনটির কোনোটিতেই এমন মানুষের ছবি নেই, যে সত্যিই জবাবটা চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meadow No One Has Grazed",
          "bn": "যে মাঠে কেউ পশু চরায়নি"
        },
        "p": [
          {
            "en": "The last word of the question says when: anifan. Ibn Kathir explains it as this very hour, al-Baghawi as now, as-Sa'di as a short while ago. Al-Qurtubi calls it the hour nearest to you and traces it to ista'nafta, said when you begin a thing. To the same origin he refers a meadow that is unuf, meaning that no one has grazed it, and a cup that is unuf, when nothing has yet been drunk from it. Al-Baghawi also ties the word to beginning, and both of them add that the anf of a thing is its first part.",
            "bn": "প্রশ্নের শেষ শব্দটা বলে দেয় কখনকার কথা: আনিফান। ইবন কাসীরের ব্যাখ্যায় এই মুহূর্ত, বাগাভীর কাছে এখন, সা'দীর কাছে একটু আগে। কুরতুবী বলেন, আপনার সবচেয়ে কাছের সময়টা। শব্দটাকে তিনি নিয়ে যান ইসতা'নাফতা ক্রিয়ায়, কোনো কিছু নতুন করে শুরু করলে যা বলা হয়। একই উৎস থেকে তিনি আনেন উনুফ মাঠের কথা, অর্থাৎ যেখানে কেউ পশু চরায়নি, আর উনুফ পেয়ালার কথা, যা থেকে এখনো কিছু পান করা হয়নি। বাগাভীও শব্দটাকে শুরুর অর্থের সঙ্গে জোড়েন। আর দুজনেই যোগ করেন, কোনো জিনিসের আনফ মানে তার প্রথম অংশ।"
          },
          {
            "en": "That origin makes the question sadder, though this is the article's own remark and not the commentators'. What they asked about had just been spoken, by the Messenger of Allah ﷺ himself. The word they chose for it carries the sense of something untouched, and so it had stayed with them: fresh speech lay open before them like a meadow, and they walked past it. Forgetting needs time. Here there had been no time, so the loss must have come earlier, while they were still sitting there.",
            "bn": "এই উৎস প্রশ্নটাকে আরও করুণ করে তোলে। তবে কথাটা এ প্রবন্ধের নিজের, তাফসীরকারদের নয়। যে কথার খোঁজ তারা করছিল, তা এইমাত্র বলা হয়েছে, বলেছেন স্বয়ং আল্লাহর রাসূল ﷺ। যে শব্দ তারা বেছে নিল, তাতেই লেগে আছে অস্পর্শিত থাকার ভাব। তাদের বেলায় হলোও তা-ই। টাটকা কথাগুলো সামনে খোলা মাঠের মতো পড়ে ছিল, তারা পাশ কাটিয়ে চলে গেল। ভুলে যেতে সময় লাগে। এখানে তো সময়ই যায়নি। তাহলে হারানোটা ঘটেছে আরও আগে, তারা যখন সেখানেই বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those They Turned to Ask",
          "bn": "যাদের কাছে তারা জানতে চাইল"
        },
        "p": [
          {
            "en": "They put the question to alladhina utu al-'ilm, those who were given knowledge. Ibn Zayd, Ibn Kathir and al-Baghawi say these are the Companions. Others name one man. 'Ikrima says he was 'Abdullah ibn 'Abbas (RA), and at-Tabari carries Ibn 'Abbas's own words: \"I am one of them, and I was asked among those who were asked\" (our translation). Another report from Ibn 'Abbas names 'Abdullah ibn Mas'ud (RA), and so does 'Abdullah ibn Burayda. Al-Qasim ibn 'Abd ar-Rahman names Abu ad-Darda' (RA). Al-Qurtubi sets most of these side by side and settles on none.",
            "bn": "প্রশ্নটা তারা করেছিল আল্লাযীনা ঊতুল ইলম, অর্থাৎ যাদের জ্ঞান দেওয়া হয়েছে তাদের। ইবন যায়দ, ইবন কাসীর ও বাগাভী বলেন, এঁরা সাহাবীগণ। কেউ কেউ একজনের নাম বলেন। ইকরিমার মতে তিনি আবদুল্লাহ ইবন আব্বাস (রাঃ)। তাবারী ইবন আব্বাসের নিজের কথাও বর্ণনা করেন: \"আমি তাদেরই একজন, যাদের জিজ্ঞেস করা হয়েছিল তাদের মধ্যে আমাকেও জিজ্ঞেস করা হয়েছিল\" (আমাদের অনুবাদ)। ইবন আব্বাস থেকে আরেক বর্ণনায় আছে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর নাম। আবদুল্লাহ ইবন বুরায়দাও তাঁর নামই বলেন। কাসিম ইবন আবদুর রহমান বলেন আবুদ দারদা (রাঃ)-এর নাম। কুরতুবী এর বেশির ভাগ পাশাপাশি রাখেন, কোনো একটিতে স্থির হন না।"
          },
          {
            "en": "The names need not compete, since Ibn 'Abbas counts himself as one among several. What the verse itself gives is a description. These people were given knowledge, so what they had was a gift. At-Tabari explains it as knowledge of the Book of Allah, and says that they had been present in the same gathering. Two kinds of listener, then, got up from one sitting. Some had taken in so much that others came to them to ask. Some had taken in nothing, and did the asking.",
            "bn": "নামগুলোর মধ্যে টানাটানির দরকার নেই, কারণ ইবন আব্বাস নিজেকে কয়েকজনের একজন হিসেবেই গোনেন। আয়াত নিজে দেয় একটা পরিচয়। এই মানুষগুলোকে জ্ঞান দেওয়া হয়েছিল, অর্থাৎ যা তাদের ছিল, তা ছিল দান। তাবারীর ব্যাখ্যায় এ হলো আল্লাহর কিতাবের জ্ঞান, আর তিনি বলেন, এঁরা সেই একই মজলিসে হাজির ছিলেন। তাহলে এক বৈঠক থেকে উঠল দুই ধরনের শ্রোতা। কেউ এতটা নিয়ে উঠল যে অন্যরা তার কাছে জানতে আসে। কেউ কিছুই নিল না, এসে শুধু প্রশ্ন করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed Hearts, Followed Desires",
          "bn": "অন্তরে মোহর, পেছনে খেয়ালখুশি"
        },
        "p": [
          {
            "en": "Then the verse turns from what they did to what they are: those are the ones whose hearts Allah has sealed and who followed their desires. At-Tabari explains the first half: people of this description are not guided to the truth with which Allah sent His Messenger ﷺ. On the second he says that they refused Allah's command and followed what their own selves called them to, and that what they hold to goes back to no truth and no proof. Ibn Kathir answers the two halves with two short phrases: no sound understanding, and no sound aim.",
            "bn": "এরপর আয়াত তাদের কাজ ছেড়ে তাদের পরিচয়ে আসে: এরাই তারা, যাদের অন্তরে আল্লাহ মোহর মেরে দিয়েছেন, আর যারা নিজেদের খেয়ালখুশির পেছনে চলেছে। প্রথম অংশের ব্যাখ্যায় তাবারী বলেন, আল্লাহ যে সত্য দিয়ে তাঁর রাসূল ﷺ-কে পাঠিয়েছেন, এমন লোক তার দিশা পায় না। দ্বিতীয় অংশে তিনি বলেন, তারা আল্লাহর আদেশ ফিরিয়ে দিয়েছে, নিজেদের নফস যেদিকে ডেকেছে সেদিকেই গেছে। তারা যা আঁকড়ে আছে, তার পেছনে কোনো সত্যও নেই, প্রমাণও নেই। ইবন কাসীর দুই অংশের জবাব দেন ছোট দুটি কথায়: সঠিক বুঝও নেই, সঠিক উদ্দেশ্যও নেই।"
          },
          {
            "en": "As-Sa'di joins the halves with a cause: the hearts were sealed, and the doors of good that lead to them were shut, because they followed desires that wanted nothing but falsehood. How the commentators explain a seal upon a heart is told at 2:7. At-Tabari notices something else. The closing words, and followed their desires, already stood at the end of 47:14, about the idolaters. Allah, he says, made the two alike in this, that each parted from His religion by following desire. One stood outside the gathering; the other sat inside it.",
            "bn": "সা'দী দুই অংশকে কারণ দিয়ে জোড়েন। তাদের অন্তরে মোহর পড়েছে, সেখানে পৌঁছানোর কল্যাণের দরজাগুলো বন্ধ হয়েছে, কারণ তারা চলেছে এমন খেয়ালখুশির পেছনে, যা বাতিল ছাড়া কিছু চায় না। অন্তরের মোহরকে তাফসীরকারেরা কীভাবে বোঝেন, তা ২:৭ আয়াতের আলোচনায় আছে। তাবারী খেয়াল করেন আরেকটা জিনিস। খেয়ালখুশির অনুসরণের এই শেষ কথাটা ৪৭:১৪ আয়াতের শেষেও ছিল, মুশরিকদের বেলায়। তাঁর মতে আল্লাহ এখানে দুই দলকে সমান করে দেখিয়েছেন, দুজনেই তাঁর দ্বীন ছেড়েছে খেয়ালখুশির টানে। একজন দাঁড়িয়ে ছিল মজলিসের বাইরে, অন্যজন বসে ছিল ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Given More, Not Less",
          "bn": "যাদের আরও দেওয়া হয়"
        },
        "p": [
          {
            "en": "The next verse sets the opposite listener beside this one. Those who are guided, says 47:17, He increases them in guidance and gives them their taqwa. The abridged English Ibn Kathir explains that when people seek guidance, Allah makes it easy for them, guides them to it, makes them firm on it and gives them more of it. From the same speech one listener goes home with nothing in his hands, though nothing was held back from him. Another goes home with more than he brought.",
            "bn": "পরের আয়াত এই শ্রোতার পাশে বসায় তার উল্টো জনকে। ৪৭:১৭ বলে, যারা হিদায়াতের পথে চলে, আল্লাহ তাদের হিদায়াত বাড়িয়ে দেন আর তাদের তাকওয়া দান করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে এর ব্যাখ্যা আছে। মানুষ হিদায়াত চাইলে আল্লাহ তা তার জন্য সহজ করে দেন, সেদিকে পথ দেখান, তাতে অটল রাখেন, আর আরও বাড়িয়ে দেন। একই কথা শুনে একজন ঘরে ফেরে খালি হাতে, অথচ তার কাছ থেকে কিছুই লুকানো হয়নি। আরেকজন ফেরে যা নিয়ে এসেছিল তার চেয়ে বেশি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Label the Prophet Stopped",
          "bn": "যে তকমা নবী ﷺ থামিয়ে দিলেন"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. One general hadith can guard its reader, though it is not about these listeners. In Sahih al-Bukhari (425), a Companion who fought at Badr tells how the Prophet ﷺ came and prayed in his house. People of the family gathered, one of them asked where a certain man was, and another called the absent man a hypocrite who did not love Allah and His Messenger. The Prophet ﷺ told the speaker not to say that, and pointed to what the man himself had professed: that none but Allah deserves worship, said for Allah's sake alone.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ হাদীস এর পাঠককে সামলে রাখতে পারে, যদিও তা এই শ্রোতাদের নিয়ে নয়। সহীহ বুখারীতে (৪২৫) বদরে অংশ নেওয়া এক সাহাবী জানান, নবী ﷺ তাঁর ঘরে এসে নামাজ পড়েছিলেন। পরে ঘরের লোকজন জড়ো হলো। একজন জানতে চাইল, অমুক কোথায়? আরেকজন সেই অনুপস্থিত মানুষটিকে বলল মুনাফিক, যে আল্লাহ ও তাঁর রাসূলকে ভালোবাসে না। নবী ﷺ তাকে এমন কথা বলতে মানা করলেন। দেখিয়ে দিলেন মানুষটির নিজের স্বীকারোক্তি: সে লা ইলাহা ইল্লাল্লাহ বলেছে, আর তা বলেছে শুধু আল্লাহর সন্তুষ্টি চেয়ে।"
          },
          {
            "en": "The speaker had his reasons: they had seen the man's goodwill going to the hypocrites. The Prophet ﷺ answered that Allah has forbidden the Fire to those who say these words for His sake. If people sitting with the Prophet ﷺ were stopped from giving an absent man this name because of what they had seen, nobody today has a better claim to give it. The hypocrisy in 47:16 lay in the heart, and it was Allah who told His Prophet ﷺ of it.",
            "bn": "যে কথাটা বলেছিল, তার যুক্তিও ছিল: মানুষটির টান তারা মুনাফিকদের দিকেই দেখেছে। নবী ﷺ জবাবে বললেন, আল্লাহর সন্তুষ্টি চেয়ে যে এ কালিমা বলে, আল্লাহ তার উপর জাহান্নাম হারাম করে দিয়েছেন। নবী ﷺ-এর সামনে বসা মানুষদেরও যদি নিজের চোখে দেখা জিনিসের জোরে একজন অনুপস্থিত লোককে এ নাম দিতে মানা করা হয়, তাহলে আজ কারও সে নাম দেওয়ার দাবি এর চেয়ে জোরালো হতে পারে না। ৪৭:১৬ আয়াতের নিফাক ছিল অন্তরের ভেতরে, আর তার খবর নবী ﷺ-কে দিয়েছেন স্বয়ং আল্লাহ।"
          },
          {
            "en": "So, plainly: the verse describes certain people around the Prophet ﷺ whose hearts Allah knew, and it licenses nothing against any living person, group or community. Nobody may be called a hypocrite for missing the point of a sermon or dozing through it. Nor is the verse about a student who asks the teacher to repeat, or a friend who says, I did not catch that, what did he say? The words may be the same. As-Sa'di found the blame in having no desire for good, and an honest question shows that desire.",
            "bn": "তাই সোজা কথায়, আয়াতটি নবী ﷺ-এর আশপাশের এমন কিছু লোকের বর্ণনা, যাদের অন্তরের খবর আল্লাহ জানতেন। জীবিত কোনো মানুষ, দল বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। খুতবার মূল কথা ধরতে না পারলে বা শুনতে শুনতে ঝিমিয়ে পড়লে কাউকে মুনাফিক বলা চলে না। যে ছাত্র উস্তাদকে আবার বলতে অনুরোধ করে, আয়াতটি তাকে নিয়েও নয়। যে বন্ধু বলে, 'কথাটা ধরতে পারিনি, উনি কী বললেন?', তাকে নিয়েও নয়। শব্দ হয়তো একই। কিন্তু সা'দী দোষ দেখেছেন কল্যাণের প্রতি টান না থাকায়, আর আন্তরিক প্রশ্ন তো সেই টানেরই চিহ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of the Three Hearers",
          "bn": "তিন শ্রোতার মধ্যে আমি কে"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari, sets two men side by side: one who understood what came from Allah and benefited from what he heard, and one who did neither. Then he passes on a saying: \"People are three: a hearer who acts, a hearer who is heedless, and a hearer who abandons\" (our translation). He introduces it with it used to be said, so it is a wise saying handed down and not a hadith. All three in it are hearers. Having heard does not separate them; what they do with it afterwards does.",
            "bn": "তাবারীর বর্ণনায় কাতাদা দুজন মানুষকে পাশাপাশি দাঁড় করান। একজন আল্লাহর কাছ থেকে আসা কথা বুঝেছে, যা শুনেছে তা থেকে ফায়দা নিয়েছে। অন্যজন বোঝেওনি, ফায়দাও পায়নি। তারপর তিনি একটি প্রবাদ শোনান: \"মানুষ তিন রকম: যে শোনে ও আমল করে, যে শোনে ও গাফিল থাকে, আর যে শোনে ও ছেড়ে দেয়\" (আমাদের অনুবাদ)। কথাটা তিনি আনেন 'বলা হতো' বলে। তাই এটা মুখে মুখে চলে আসা জ্ঞানের কথা, হাদীস নয়। এখানে তিনজনই শ্রোতা। শোনা তাদের আলাদা করে না, আলাদা করে শোনার পরে তারা কী করে, সেটা।"
          },
          {
            "en": "It is a saying to use on oneself. After the next Friday sermon, or the next page of Qur'an, stop at the door and ask this verse's question honestly: what was said just now? Name one thing, and act on it before the day ends. If nothing has stayed, ask someone who listened better, and ask because you want to know. Then ask Allah, who increases the guided in guidance, for an ear that is lent, a heart that keeps and limbs that obey.",
            "bn": "কথাটা নিজের উপর খাটানোর জন্য। পরের জুমার খুতবা শেষে, বা কুরআনের পরের পৃষ্ঠাটা পড়ে, দরজার কাছে একটু থামুন। এ আয়াতের প্রশ্নটাই নিজেকে করুন, তবে আন্তরিকভাবে: এইমাত্র কী বলা হলো? অন্তত একটা কথা মনে করুন, দিন ফুরানোর আগেই তার উপর আমল করুন। কিছুই যদি মনে না থাকে, যে ভালো করে শুনেছে তাকে জিজ্ঞেস করুন, জানতে চান বলেই জিজ্ঞেস করুন। তারপর আল্লাহর কাছে চান, যিনি হিদায়াতপ্রাপ্তদের হিদায়াত বাড়িয়ে দেন: পেতে দেওয়া কান, ধরে রাখা অন্তর, আর মেনে চলা অঙ্গপ্রত্যঙ্গ।"
          }
        ]
      }
    ]
  },
  "47:18": {
    "sections": [
      {
        "h": {
          "en": "Waiting on a Single Arrival",
          "bn": "একটিমাত্র আগমনের অপেক্ষা"
        },
        "p": [
          {
            "en": "Verse 47:16 shows people who listen to the Prophet ﷺ and, once outside, ask those given knowledge what he said just now; Allah has sealed their hearts. Verse 47:17 sets the other group beside them: those who are guided are given more guidance. Then 47:18 turns back to the first group: fa-hal yanzuruna illa as-sa'a, so are they waiting for anything but the Hour? As-Sa'di glosses the verb as yantazirun, they wait for. The question is not idle. It shuts every other door.",
            "bn": "৪৭:১৬ আয়াতে কিছু লোক নবী ﷺ-এর কথা শোনে, আর বাইরে এসে জ্ঞানপ্রাপ্তদের জিজ্ঞেস করে, এইমাত্র তিনি কী বললেন? আল্লাহ তাদের অন্তরে মোহর মেরে দিয়েছেন। ৪৭:১৭ আয়াত তাদের পাশে অন্য দলটিকে দাঁড় করায়: যারা হিদায়াত পেয়েছে, তাদের হিদায়াত আরও বাড়িয়ে দেওয়া হয়। এরপর ৪৭:১৮ আবার প্রথম দলের দিকে ফেরে: ফাহাল ইয়ানযুরূনা ইল্লাস সা'আহ, তবে কি তারা কিয়ামত ছাড়া আর কিছুর অপেক্ষায় আছে? সা'দী ক্রিয়াটির ব্যাখ্যা দেন ইয়ানতাযিরূন দিয়ে, অর্থাৎ অপেক্ষা করে। প্রশ্নটা কৌতূহলের নয়। এটা বাকি সব দরজা বন্ধ করে দেয়।"
          },
          {
            "en": "At-Tabari names who is meant: these deniers of Allah's signs, from the people of disbelief and hypocrisy. The Hour is the time when Allah promised His creation to raise them alive from their graves, and an ta'tiyahum baghtatan means that it comes upon them suddenly, without their sensing its approach. Ibn Kathir adds, while they are heedless of it; as-Sa'di, while they do not perceive. Al-Qurtubi calls the sentence a threat to the disbelievers. The Muyassar adds the sting: its signs have appeared, and they have drawn no benefit from them.",
            "bn": "কাদের কথা বলা হচ্ছে, তাবারী তা স্পষ্ট করেন: কুফর ও নিফাকের দলভুক্ত, আল্লাহর আয়াতকে মিথ্যা বলা এই লোকেরা। কিয়ামত সেই সময়, যখন আল্লাহ তাঁর সৃষ্টিকে কবর থেকে জীবিত করে ওঠানোর ওয়াদা দিয়েছেন। আন তা'তিয়াহুম বাগতাতান মানে, তা তাদের উপর আচমকা এসে পড়বে, আসার টেরও তারা পাবে না। ইবন কাসীর যোগ করেন, তারা তখন তা থেকে গাফিল। সা'দী বলেন, তারা বুঝতেও পারবে না। কুরতুবীর মতে বাক্যটি কাফিরদের প্রতি এক হুমকি। মুয়াসসার আসল খোঁচাটা যোগ করে: আলামত তো প্রকাশ পেয়েই গেছে, অথচ তারা তা থেকে কোনো ফায়দা নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Marks and Tokens",
          "bn": "চিহ্ন ও নিশানার শব্দ"
        },
        "p": [
          {
            "en": "Fa-qad ja'a ashratuha: and its ashrat have already come. At-Tabari, al-Baghawi and al-Qurtubi give the singular as sharat. Ibn Kathir explains the word as the indications of its nearing; as-Sa'di as its signs that point to its nearness; al-Baghawi and al-Qurtubi as its indications and signs. At-Tabari puts it more fully: the Hour has come to these disbelievers in its proofs and its forerunners.",
            "bn": "ফাকাদ জা'আ আশরাতুহা: তার আশরাত তো এসেই গেছে। তাবারী, বাগাভী ও কুরতুবী শব্দটির একবচন বলেন শারাত। ইবন কাসীরের ব্যাখ্যায় এর মানে কিয়ামত কাছে আসার আলামত। সা'দীর ভাষায়, তার নিদর্শন যা তার নৈকট্য জানিয়ে দেয়। বাগাভী ও কুরতুবী বলেন, তার আলামত ও নিদর্শন। তাবারী কথাটা আরও খুলে বলেন: কিয়ামত তার প্রমাণ আর পূর্বাভাস নিয়ে এই কাফিরদের কাছে এসে গেছে।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi reach for poetry. At-Tabari cites a line of Jarir using sharat, then explains that one says ashrata fulanun nafsahu when a man marks himself with a sign, citing Aws ibn Hajar. Al-Qurtubi quotes the same line of Aws and says the root sense is marks, a'lam: the police were called shurat because they gave themselves a mark to be known by, and a condition in a sale is a shart.",
            "bn": "তাবারী ও কুরতুবী দুজনেই কবিতার আশ্রয় নেন। তাবারী জারীরের একটি পঙক্তি আনেন, যেখানে শারাত শব্দটি আছে। তারপর বলেন, কেউ নিজের গায়ে কোনো চিহ্ন লাগালে আরবরা বলে, আশরাতা ফুলানুন নাফসাহু, আর এর সাক্ষী হিসেবে আওস ইবন হাজারের কবিতা আনেন। কুরতুবীও আওসের একই পঙক্তি উদ্ধৃত করেন। তাঁর মতে শব্দের মূল অর্থ আ'লাম, অর্থাৎ চিহ্ন। পাহারাদার বাহিনীকে শুরাত বলা হয়, কারণ তারা নিজেদের চেনার জন্য একটা চিহ্ন ধারণ করত। কেনাবেচার শর্তকেও তাই শার্ত বলা হয়।"
          },
          {
            "en": "A second sense runs beside the first. Al-Qurtubi gives it under qila, it is said: the ashrat are the Hour's causes that come before its main bulk, which is why the lowest of people are called sharat. So the word can name a mark that announces what is coming, or the first, smaller part of a thing that arrives ahead of the rest. The first sense points to marks, the second to lesser things arriving early. The commentators keep both, and so do we.",
            "bn": "প্রথম অর্থের পাশাপাশি দ্বিতীয় আরেকটি অর্থও চলে। কুরতুবী তা আনেন 'কীলা', অর্থাৎ 'বলা হয়' বলে: আশরাত মানে কিয়ামতের সেসব কারণ, যা তার মূল অংশের আগে আসে। এ থেকেই সমাজের নিচু স্তরের লোকদের শারাত বলা হয়। তাহলে শব্দটি বোঝাতে পারে এমন চিহ্ন, যা আগাম জানিয়ে দেয় কী আসছে, অথবা কোনো কিছুর সেই প্রথম ছোট অংশ, যা বাকিটার আগে এসে পৌঁছায়। প্রথম অর্থ ইশারা করে চিহ্নের দিকে, দ্বিতীয়টি আগেভাগে আসা ছোট জিনিসের দিকে। তাফসীরকারেরা দুটোই রেখেছেন, আমরাও রাখছি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Counted Among Them",
          "bn": "নিদর্শনের মধ্যে এক রাসূল"
        },
        "p": [
          {
            "en": "Which signs had come? Ibn Kathir answers first with the Prophet ﷺ himself: his sending is among the signs of the Hour, because he is the seal of the messengers, through whom Allah completed the religion and established the proof against all people. He quotes al-Hasan al-Basri, the sending of Muhammad ﷺ is among the signs of the Hour, and adds, it is as he said. Among the Prophet's names he lists al-'Aqib, the one after whom there is no prophet.",
            "bn": "কোন আলামত এসে গেছে? ইবন কাসীর প্রথম উত্তর দেন স্বয়ং নবী ﷺ-কে দিয়ে। তাঁর প্রেরণই কিয়ামতের আলামতের একটি, কারণ তিনি রাসূলদের শেষজন। তাঁর মাধ্যমে আল্লাহ দ্বীন পূর্ণ করেছেন আর সমগ্র মানুষের উপর প্রমাণ কায়েম করেছেন। তিনি হাসান বসরীর কথা উদ্ধৃত করেন, মুহাম্মাদ ﷺ-এর প্রেরণ কিয়ামতের আলামতের অন্তর্ভুক্ত, এবং যোগ করেন, কথাটা তিনি যেমন বলেছেন তেমনই। নবী ﷺ-এর নামগুলোর মধ্যে তিনি উল্লেখ করেন আল-আকিব, অর্থাৎ যাঁর পরে আর কোনো নবী নেই।"
          },
          {
            "en": "Al-Qurtubi gives the same point a setting: they had read in their books that Muhammad ﷺ is the last of the prophets, so his sending is among the Hour's signs and proofs. He attributes this to ad-Dahhak and al-Hasan. Al-Baghawi states it in a single line: the Prophet ﷺ was among the signs of the Hour. Ma'arif al-Qur'an makes it a starting point: the portents begin with the very coming of the Last of the Prophets, since the closing of prophethood itself announces that the Hour is near.",
            "bn": "কুরতুবী একই কথাকে একটা প্রেক্ষাপটে বসান: তারা নিজেদের কিতাবে পড়েছিল যে মুহাম্মাদ ﷺ নবীদের মধ্যে শেষজন, তাই তাঁর প্রেরণ কিয়ামতের আলামত ও প্রমাণের অংশ। এ মত তিনি দাহহাক ও হাসানের নামে উল্লেখ করেন। বাগাভী এক লাইনেই বলেন, নবী ﷺ ছিলেন কিয়ামতের আলামতের একটি। মাআরিফুল কুরআন এখান থেকেই গোনা শুরু করে। তার মতে আলামতের সূচনা শেষ নবীর আগমন দিয়েই, কারণ নবুওয়াতের সমাপ্তিই জানিয়ে দেয় যে কিয়ামত কাছে।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both bring the hadith through al-Bukhari's chain from Sahl ibn Sa'd (RA), which al-Bukhari records (Sahih al-Bukhari 4936): \"I saw Allah's Messenger (ﷺ) pointing with his index and middle fingers, saying. \"The time of my Advent and the Hour are like these two fingers.\"\" Al-Qurtubi gives the same saying from Anas (RA) in Muslim's wording, adding that al-Bukhari, at-Tirmidhi and Ibn Maja record it too. Two fingers side by side: the first notice of the Hour was a man people could see and hear.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই বুখারীর সনদে সাহল ইবন সা'দ (রাঃ)-এর হাদীসটি আনেন। বুখারী তা বর্ণনা করেছেন (সহীহ বুখারী ৪৯৩৬): \"আমি রাসূলুল্লাহ ﷺ-কে দেখেছি, তিনি মধ্যমা আর বৃদ্ধাঙ্গুলির পাশের আঙুলটি দিয়ে এভাবে ইশারা করে বললেন: আমাকে আর কিয়ামতকে পাঠানো হয়েছে এ দুটির মতো।\" (আমাদের অনুবাদ) কুরতুবী একই বাণী আনাস (রাঃ) থেকে মুসলিমের শব্দে আনেন, আর জানান যে বুখারী, তিরমিযী ও ইবন মাজাহও তা বর্ণনা করেছেন। পাশাপাশি দুটি আঙুল। কিয়ামতের প্রথম নোটিশ ছিলেন এমন একজন মানুষ, যাঁকে লোকেরা চোখে দেখেছে, কানে শুনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Moon, Smoke and Marketplace",
          "bn": "চাঁদ, ধোঁয়া আর বাজার"
        },
        "p": [
          {
            "en": "The commentators name other signs too, and they do not agree on a list. Al-Qurtubi relays from al-Hasan again that the signs meant are the splitting of the moon and the smoke. From al-Kalbi he relays a list of a different kind: abundance of wealth and trade, false testimony, the cutting of family ties, few people of honour and many who are base. In at-Tabari, Ibn 'Abbas says only that ashratuha means the signs of the Hour, and Ibn Zayd that its ashrat are its ayat, its signs.",
            "bn": "তাফসীরকারেরা আরও কিছু আলামতের নাম নেন, তবে তালিকা নিয়ে তাঁরা একমত নন। কুরতুবী আবার হাসান থেকে বর্ণনা করেন, এখানে আলামত বলতে চাঁদ দ্বিখণ্ডিত হওয়া আর ধোঁয়া বোঝানো হয়েছে। কালবী থেকে তিনি আনেন ভিন্ন ধরনের এক তালিকা: সম্পদ ও ব্যবসার প্রাচুর্য, মিথ্যা সাক্ষ্য, আত্মীয়তার বন্ধন ছিন্ন করা, সম্মানিত মানুষের সংখ্যা কমে যাওয়া আর হীন লোকের সংখ্যা বেড়ে যাওয়া। তাবারীতে ইবন আব্বাস (রাঃ) শুধু বলেন, আশরাতুহা মানে কিয়ামতের আলামত। ইবন যায়দ বলেন, তার আশরাত মানে তার আয়াত, অর্থাৎ নিদর্শন।"
          },
          {
            "en": "Qatada, in at-Tabari, reads the opening of the verse as nearness: the Hour has drawn close, and so has the time when Allah finishes with His servants. Ibn Kathir sets the verse among others that speak of the Hour as near and cites 53:56 and 53:57, 54:1, 16:1 and 21:1. Ma'arif al-Qur'an takes 54:1, where the moon's splitting comes with the nearing of the Hour, as a sign that appeared while the Qur'an was being revealed. The verse itself names no single sign, and the lists remain the commentators' own.",
            "bn": "তাবারীর বর্ণনায় কাতাদা আয়াতের শুরুটাকে নৈকট্যের অর্থে পড়েন: কিয়ামত কাছে এসে গেছে, আর বান্দাদের হিসাব চুকিয়ে ফেলার সময়ও আল্লাহর কাছে ঘনিয়ে এসেছে। ইবন কাসীর আয়াতটিকে সেসব আয়াতের পাশে রাখেন, যেখানে কিয়ামতকে নিকটবর্তী বলা হয়েছে। তিনি উল্লেখ করেন ৫৩:৫৬ ও ৫৩:৫৭, ৫৪:১, ১৬:১ এবং ২১:১। মাআরিফুল কুরআন ৫৪:১ আয়াতের কথা আনে, যেখানে চাঁদ দ্বিখণ্ডিত হওয়ার কথা এসেছে কিয়ামত ঘনিয়ে আসার সঙ্গে। তার মতে এটি এমন এক আলামত, যা কুরআন নাযিলের সময়েই দেখা দিয়েছিল। আয়াত নিজে কোনো একটি আলামতের নাম নেয় না। তালিকাগুলো তাফসীরকারদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked When, Answered What",
          "bn": "প্রশ্ন কখন, উত্তর কী"
        },
        "p": [
          {
            "en": "Al-Baghawi brings two narrations on this verse through al-Bukhari's own chain. In the first, Anas (RA) reports the Prophet ﷺ naming among the signs that knowledge is lifted and ignorance spreads, with fornication and wine-drinking widespread and women far outnumbering men; al-Bukhari records it (5231). In the second, from Abu Hurayra (RA), a Bedouin interrupts the Prophet ﷺ in a gathering to ask when the Hour will be. He finishes what he was saying, then asks where the questioner is.",
            "bn": "এ আয়াতে বাগাভী বুখারীর নিজস্ব সনদে দুটি বর্ণনা আনেন। প্রথমটিতে আনাস (রাঃ) জানান, নবী ﷺ আলামতের মধ্যে গুনেছেন ইলম উঠিয়ে নেওয়া আর অজ্ঞতা ছড়িয়ে পড়া, সঙ্গে ব্যভিচার ও মদপান বেড়ে যাওয়া আর পুরুষের তুলনায় নারীর সংখ্যা অনেক বেশি হয়ে যাওয়া। বুখারী তা বর্ণনা করেছেন (৫২৩১)। দ্বিতীয়টি আবু হুরায়রা (রাঃ) থেকে। এক মজলিসে নবী ﷺ কথা বলছিলেন, এমন সময় এক বেদুইন জিজ্ঞেস করে, কিয়ামত কবে? নবী ﷺ নিজের কথা শেষ করেন, তারপর জানতে চান, প্রশ্নকারী কোথায়।"
          },
          {
            "en": "Al-Bukhari also records the answer on its own, from the same chain (Sahih al-Bukhari 6496): \"When honesty is lost, then wait for the Hour.\" It was asked, \"How will honesty be lost, O Allah's Messenger (ﷺ)?\" He said, \"When authority is given to those who do not deserve it, then wait for the Hour.\" The Bedouin asked for a date. He was given a test. The answer moves the question from when the Hour will come to what has been placed in my hands, and whether I am keeping it.",
            "bn": "উত্তরটুকু বুখারী একই সনদে আলাদাভাবেও বর্ণনা করেছেন (সহীহ বুখারী ৬৪৯৬): \"যখন আমানত নষ্ট করা হবে, তখন কিয়ামতের অপেক্ষা করো।\" জিজ্ঞেস করা হলো, হে আল্লাহর রাসূল, তা নষ্ট হবে কীভাবে? তিনি বললেন, \"যখন দায়িত্ব অযোগ্য লোকের হাতে সোপর্দ করা হবে, তখন কিয়ামতের অপেক্ষা করো।\" (আমাদের অনুবাদ) বেদুইন চেয়েছিল একটা তারিখ। পেল একটা পরীক্ষা। উত্তরটা প্রশ্নকে সরিয়ে আনে 'কিয়ামত কবে' থেকে 'আমার হাতে কী তুলে দেওয়া হয়েছে, আর আমি তা রক্ষা করছি কি না' সেই দিকে।"
          },
          {
            "en": "Two other reports are mentioned here only. Al-Baghawi opens the verse with a narration from Abu Hurayra (RA) on what a person waits for in this world; its chain runs through an unnamed man who heard al-Maqburi, with no grading given. Ma'arif al-Qur'an cites a long list from at-Tirmidhi of corruptions that come before calamities; at-Tirmidhi himself calls it gharib, known only through that route. Neither is quoted, and nothing here is built on either.",
            "bn": "আরও দুটি বর্ণনার কথা এখানে শুধু উল্লেখ করা হলো। বাগাভী আয়াতের শুরুতে আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন, দুনিয়াতে মানুষ কিসের অপেক্ষা করে সে বিষয়ে। এর সনদে এমন এক ব্যক্তি আছে, যার নাম নেই, যে মাকবুরী থেকে শুনেছে, আর কোনো মানও উল্লেখ নেই। মাআরিফুল কুরআন তিরমিযী থেকে একটি দীর্ঘ তালিকা আনে, বিপর্যয়ের আগে কী কী নষ্টামি দেখা দেবে তা নিয়ে। তিরমিযী নিজেই একে গারীব বলেছেন, ওই সূত্র ছাড়া যা জানা যায় না। এ দুটির কোনোটিই উদ্ধৃত করা হয়নি, কোনোটির উপর কিছু দাঁড় করানোও হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence or Two",
          "bn": "এক বাক্য, নাকি দুই"
        },
        "p": [
          {
            "en": "At-Tabari explains that an in illa an ta'tiyahum stands in place of the Hour: they wait for nothing but the Hour, that is, for its coming upon them suddenly. He gives the opened an with ta'tiyahum as the reading of the people of Kufa. Al-Qurtubi calls it a substitution of inclusion, like an tata'uhum in 48:25. Read this way, the verse is one sentence: their waiting has one object, and it will arrive unannounced.",
            "bn": "তাবারী বলেন, ইল্লা আন তা'তিয়াহুম-এর 'আন' কিয়ামতের স্থলাভিষিক্ত। অর্থাৎ তারা কিয়ামত ছাড়া কিছুর অপেক্ষায় নেই, মানে তার আচমকা এসে পড়ার অপেক্ষায়। যবর দিয়ে 'আন' আর তা'তিয়াহুম, এটাকে তিনি কূফাবাসীর কিরাআত বলে উল্লেখ করেন। কুরতুবী একে বলেন বাদালুল ইশতিমাল, যেমন ৪৮:২৫ আয়াতে আন তাতাউহুম। এভাবে পড়লে আয়াতটি একটিই বাক্য: তাদের অপেক্ষার বিষয় একটাই, আর তা আসবে কোনো ঘোষণা ছাড়া।"
          },
          {
            "en": "At-Tabari also relays, through al-Farra', that Abu Ja'far ar-Ru'asi asked Abu 'Amr ibn al-'Ala' about the fa in fa-qad ja'a, and was told it answers a condition: Abu 'Amr read in ta'tihum, if it comes upon them. Al-Farra' found this in some Kufan copies, but none of them read it so. On that reading the question ends at the Hour, and a new sentence begins: if it comes upon them suddenly, its signs have already come. This is a note on language only; the text recited is an ta'tiyahum.",
            "bn": "তাবারী ফাররার সূত্রে আরও একটি বর্ণনা আনেন। আবু জা'ফর রুআসী আবু আমর ইবনুল আলাকে ফাকাদ জা'আ-এর 'ফা' সম্পর্কে জিজ্ঞেস করেন। আবু আমর বলেন, এটা শর্তের জবাব, কারণ তিনি পড়তেন ইন তা'তিহিম, অর্থাৎ যদি তা তাদের কাছে আসে। কূফার কিছু মুসহাফে ফাররা এমন লেখা পেয়েছিলেন, তবে তাদের কেউ এভাবে পড়েনি। এ পাঠে প্রশ্ন শেষ হয় কিয়ামতে গিয়ে, তারপর নতুন বাক্য: যদি তা আচমকা এসে পড়ে, তবে তার আলামত তো এসেই গেছে। এটা কেবল ভাষাগত টীকা। তিলাওয়াত করা হয় আন তা'তিয়াহুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering After Time Runs Out",
          "bn": "সময় ফুরোনোর পরের স্মরণ"
        },
        "p": [
          {
            "en": "Fa-anna lahum idha ja'at-hum dhikrahum: so how will they have their remembrance when it comes upon them? At-Tabari explains: from what direction could these deniers recall the obedience to Allah they wasted and neglected, once the Hour has come? It is no time in which remembering and regret avail, for it is a time of recompense, not of seeking to make amends or of doing deeds. Qatada, in at-Tabari, says: how could they remember or repent then?",
            "bn": "ফাআন্না লাহুম ইযা জা'আতহুম যিকরাহুম: তা এসে পড়লে তাদের উপদেশ গ্রহণ কোথা থেকে হবে? তাবারী ব্যাখ্যা দেন: কিয়ামত এসে গেলে আল্লাহর যে আনুগত্য তারা নষ্ট করেছে, অবহেলা করেছে, তার স্মরণ এই অস্বীকারকারীদের কোন পথে আসবে? তখন স্মরণ আর অনুশোচনা কাজে লাগার সময় নয়। সেটা প্রতিদানের সময়, মাফ চেয়ে খুশি করার সময় নয়, আমল করার সময়ও নয়। তাবারীর বর্ণনায় কাতাদা বলেন: তখন তারা কীভাবে স্মরণ করবে বা তওবা করবে?"
          },
          {
            "en": "Ibn Kathir reads it the same way: how would remembering benefit the disbelievers when the Resurrection comes upon them, and he cites 89:23 and 34:52. Al-Qurtubi records a second reading, from Ibn Zayd: how will they be saved when the reminder comes to them at the Hour's coming? On the first, there is no room for remembering then; on the second, the reminder does arrive, but it rescues no one. At-Tabari's own report from Ibn Zayd says only that their remembrance will not help them at the Hour.",
            "bn": "ইবন কাসীরও একই অর্থে পড়েন: কিয়ামত যখন কাফিরদের উপর এসে পড়বে, তখন স্মরণ তাদের কী উপকার করবে? সাক্ষী হিসেবে তিনি আনেন ৮৯:২৩ ও ৩৪:৫২। কুরতুবী ইবন যায়দ থেকে দ্বিতীয় একটি পাঠ আনেন: কিয়ামত আসার মুহূর্তে উপদেশ যখন তাদের কাছে আসবে, তখন তারা বাঁচবে কীভাবে? প্রথম পাঠে তখন স্মরণের কোনো সুযোগই থাকে না। দ্বিতীয় পাঠে উপদেশ ঠিকই আসে, কিন্তু কাউকে উদ্ধার করে না। তাবারীতে ইবন যায়দের যে বর্ণনা আছে, তাতে শুধু এটুকু: কিয়ামতের সময় তাদের স্মরণ তাদের কোনো কাজে আসবে না।"
          },
          {
            "en": "Al-Qurtubi then gives two senses of dhikra itself. They are reminded of what they did, good or evil; or they are called by their names, with good news or with warning. For the second he relays, through al-Mawardi, a narration from Aban from Anas, raised to the Prophet ﷺ, on names and the Day of Resurrection; no grading is given, so nothing is built on it. Either sense leaves the same weight: the reminder comes, but too late to act on.",
            "bn": "এরপর কুরতুবী যিকরা শব্দেরই দুটি অর্থ দেন। তারা ভালো-মন্দ যা করেছে, তা তাদের মনে করিয়ে দেওয়া হবে। অথবা তাদের নাম ধরে ডাকা হবে, সুসংবাদ বা সতর্কবাণী দিয়ে। দ্বিতীয় অর্থের পক্ষে তিনি মাওয়ার্দীর সূত্রে আবান থেকে, আনাস (রাঃ) থেকে, নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, নাম আর কিয়ামতের দিন বিষয়ে। এর কোনো মান উল্লেখ নেই, তাই এর উপর কিছু দাঁড় করানো হয়নি। যে অর্থই নিন, ভার একই থাকে: উপদেশ আসে, কিন্তু আমল করার সময় পেরিয়ে যাওয়ার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Life Has Its Hour",
          "bn": "প্রত্যেক জীবনের নিজস্ব কিয়ামত"
        },
        "p": [
          {
            "en": "As-Sa'di draws the verse into each life. When the Hour comes and their terms are cut off, from where will they remember and seek to make amends? That has passed, he says; the time for remembering is gone. They were given lives long enough for anyone who would remember to remember, and the warner came to them. Then he concludes: in this is an urging to prepare before death takes a person by surprise, for a person's death is the rising of his own Hour. Whenever the great Hour comes, death keeps no calendar.",
            "bn": "সা'দী আয়াতটিকে প্রত্যেকের জীবনে টেনে আনেন। কিয়ামত এসে গেলে আর তাদের আয়ু ফুরিয়ে গেলে, তারা কোথা থেকে স্মরণ করবে, কোথা থেকে মাফ চেয়ে নেবে? তিনি বলেন, সে সুযোগ চলে গেছে, স্মরণের সময় শেষ। তাদের এত দীর্ঘ জীবন দেওয়া হয়েছিল যে স্মরণ করতে চাইলে যে কেউ করতে পারত, আর সতর্ককারীও তাদের কাছে এসেছিলেন। তারপর তিনি টানেন উপসংহার: এতে আছে মৃত্যু আচমকা এসে পড়ার আগেই প্রস্তুতি নেওয়ার তাগিদ, কারণ মানুষের মৃত্যুই তার নিজের কিয়ামত কায়েম হওয়া। বড় কিয়ামত যখনই আসুক, মৃত্যু কোনো ক্যালেন্ডার মেনে আসে না।"
          },
          {
            "en": "This needs saying plainly. At-Tabari names those described as these deniers of Allah's signs, from the people of disbelief and hypocrisy. The verse describes them; it licenses nothing against any living person or community, and gives no warrant to count anyone among them. Nor does it invite anyone to match dates or present-day events to the signs. None of the commentators fetched for this verse fixes a date, and the Prophet ﷺ answered a question about when with a word about trust.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী যাদের বর্ণনা দেন, তারা কুফর ও নিফাকের দলভুক্ত সেই লোকেরা, যারা আল্লাহর আয়াতকে মিথ্যা বলত। আয়াত তাদের বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, কাউকে তাদের দলভুক্ত বলে দাগিয়ে দেওয়ার অধিকারও দেয় না। আলামতের সঙ্গে তারিখ বা বর্তমান ঘটনা মিলিয়ে দেখারও দাওয়াত এটা নয়। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি কোনো তারিখ বেঁধে দেয়নি। আর নবী ﷺ 'কবে' প্রশ্নের জবাব দিয়েছেন আমানতের কথা দিয়ে।"
          },
          {
            "en": "So the verse turns back on its reader. The listeners of 47:16 heard the Prophet ﷺ and left asking what he had said; 47:17 promises the guided more guidance. A reminder heard today can still be acted on today. The same reminder heard when the Hour arrives, the great Hour or a person's own death, can only be regretted. The verse asks what I am waiting for, and whether I have mistaken the signs already here for a delay I can rely on.",
            "bn": "তাই আয়াত শেষে পাঠকের দিকেই ফিরে আসে। ৪৭:১৬ আয়াতের শ্রোতারা নবী ﷺ-এর কথা শুনেছিল, তারপর বেরিয়ে গিয়ে জিজ্ঞেস করেছিল তিনি কী বললেন। ৪৭:১৭ আয়াত হিদায়াতপ্রাপ্তদের আরও হিদায়াতের ওয়াদা দেয়। আজ শোনা উপদেশ অনুযায়ী আজই আমল করা যায়। সেই একই উপদেশ যদি শোনা হয় কিয়ামত এসে পড়ার পর, বড় কিয়ামত হোক বা নিজের মৃত্যু, তখন কেবল আফসোসই করা যায়। আয়াত আমাকে জিজ্ঞেস করে, আমি কিসের অপেক্ষায় আছি? আর যে আলামত এসেই গেছে, তাকে কি আমি ভরসা করার মতো অবকাশ ভেবে ভুল করছি?"
          }
        ]
      }
    ]
  },
  "47:19-20": {
    "sections": [
      {
        "h": {
          "en": "After the Signs of the Hour",
          "bn": "কিয়ামতের আলামতের পরে"
        },
        "p": [
          {
            "en": "The verses just before these describe people who sit with the Prophet ﷺ and take nothing away. In 47:16 they leave his gathering and ask those who were given knowledge what he said just now. In 47:17 those who are guided are given more guidance. In 47:18 the Hour is said to have sent its signs already, with a question: when it comes, what use will their remembering be? Then the address narrows to one person, in the singular: fa'lam, so know.",
            "bn": "এর ঠিক আগের আয়াতগুলোতে এমন কিছু লোকের কথা আছে, যারা নবী ﷺ-এর মজলিসে বসে, অথচ কিছুই নিয়ে ওঠে না। ৪৭:১৬ আয়াতে তারা মজলিস থেকে বেরিয়ে জ্ঞানপ্রাপ্তদের জিজ্ঞেস করে, এইমাত্র তিনি কী বললেন? ৪৭:১৭ আয়াতে যারা হেদায়াত পেয়েছে, তাদের হেদায়াত আরও বাড়িয়ে দেওয়া হয়। ৪৭:১৮ আয়াত জানায়, কিয়ামতের আলামত তো এসেই গেছে। সঙ্গে প্রশ্ন: তা এসে পড়লে তখন উপদেশ নিয়ে তাদের কী লাভ? এরপর সম্বোধন এসে থামে একজন মানুষের উপর, একবচনে: ফা'লাম, অতএব জেনে রাখুন।"
          },
          {
            "en": "Al-Baghawi reports that Abu al-'Aliya and Ibn 'Uyayna read the command as joined to what came before: when the Hour comes upon them, know that there is then no refuge and no shelter except with Allah. Another view he gives, under qila, keeps the same scene: when the Hour arrives every kingdom comes to nothing, and no one holds rule or judgement but Allah. Read this way, the first word of verse 19 answers verse 18.",
            "bn": "বাগাভী জানান, আবুল আলিয়া ও ইবন উয়াইনা এ আদেশকে আগের কথার সঙ্গে জুড়ে পড়েছেন। অর্থ দাঁড়ায়: কিয়ামত যখন তাদের উপর এসে পড়বে, জেনে রাখুন, তখন আল্লাহ ছাড়া আর কোনো আশ্রয় নেই, কোনো পালানোর জায়গাও নেই। 'বলা হয়' বলে তিনি আরেকটি মত আনেন, সেটিও একই দৃশ্যের: কিয়ামত এলে সব রাজত্ব শেষ হয়ে যাবে, তখন আল্লাহ ছাড়া কারও রাজত্ব থাকবে না, কারও হুকুমও চলবে না। এভাবে পড়লে ১৯ নম্বর আয়াতের প্রথম শব্দটিই ১৮ নম্বর আয়াতের জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Telling the One Who Knows",
          "bn": "যিনি জানেন, তাঁকেই জানার আদেশ"
        },
        "p": [
          {
            "en": "At-Tabari glosses the command at length: know, O Muhammad, that there is no one worshipped who is fit for divinity, whose worship is allowed to you and to creation, except Allah, the Creator of creation and Owner of everything, to whose lordship all below Him submit. But the Prophet ﷺ already knew this, and the commentators ask what the command adds. Al-Qurtubi relays al-Mawardi's three answers.",
            "bn": "তাবারী আদেশটির ব্যাখ্যা দেন বিস্তারে: হে মুহাম্মাদ, জেনে রাখুন, ইলাহ হওয়ার যোগ্য, যাঁর ইবাদত আপনার ও সৃষ্টিজগতের জন্য বৈধ, এমন উপাস্য আল্লাহ ছাড়া কেউ নেই। তিনিই সৃষ্টির স্রষ্টা, সবকিছুর মালিক, তাঁর নিচের সবকিছু তাঁর রুবূবিয়্যাতের কাছে মাথা নত করে। কিন্তু নবী ﷺ তো এ কথা আগে থেকেই জানতেন। তাহলে এ আদেশ নতুন কী যোগ করল? এ প্রশ্নে কুরতুবী মাওয়ারদীর তিনটি জবাব উদ্ধৃত করেন।"
          },
          {
            "en": "First: know that Allah has informed you that there is no god but Allah. Second: what you knew by reasoning, now know as certain report. Third: remember that there is no god but Allah; the verse names remembrance by knowledge because remembrance arises from it. Al-Baghawi adds others: the address is to the Prophet ﷺ while others are meant; or, stay firm on it; or, in al-Husayn ibn al-Fadl's words, grow in knowledge upon your knowledge. Ma'arif al-Qur'an gives steadfastness, or acting on what the knowledge requires.",
            "bn": "প্রথম জবাব: জেনে রাখুন, আল্লাহ আপনাকে জানিয়েছেন যে, আল্লাহ ছাড়া কোনো ইলাহ নেই। দ্বিতীয়: যা আপনি যুক্তি দিয়ে জেনেছেন, এখন তা নিশ্চিত খবর হিসেবে জানুন। তৃতীয়: স্মরণ করুন যে, আল্লাহ ছাড়া কোনো ইলাহ নেই। জিকির জানা থেকেই জন্মায়, তাই আয়াত জিকিরকে 'জানা' বলে প্রকাশ করেছে। বাগাভী আরও কিছু মত যোগ করেন। কারও মতে সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য অন্যরা। কারও মতে অর্থ, এর উপর অটল থাকুন। হুসাইন ইবনুল ফাদলের ভাষায়, আপনার জ্ঞানের উপর জ্ঞান আরও বাড়ান। মাআরিফুল কুরআন দুটি অর্থ দেয়: অবিচল থাকা, নয়তো জ্ঞানের দাবি অনুযায়ী আমল করা।"
          }
        ]
      },
      {
        "h": {
          "en": "He Began With Knowledge",
          "bn": "শুরুটা জ্ঞান দিয়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that Sufyan ibn 'Uyayna was asked about the merit of knowledge, and answered with this verse: have you not heard how He began with it? Know that there is no god but Allah, and ask forgiveness for your dhanb. He commanded action after knowledge. Sufyan gives a second pair: know that the life of this world is play and diversion, in 57:20, and then, in 57:21, race to forgiveness from your Lord.",
            "bn": "কুরতুবী লিখেছেন, সুফইয়ান ইবন উয়াইনাকে জ্ঞানের ফজিলত সম্পর্কে জিজ্ঞেস করা হলে তিনি এ আয়াত দিয়েই জবাব দেন। তুমি কি শোনোনি, আল্লাহ কী দিয়ে শুরু করেছেন? জেনে রাখুন, আল্লাহ ছাড়া কোনো ইলাহ নেই, আর আপনার যাম্বের জন্য ক্ষমা চান। জ্ঞানের পরে তিনি আমলের হুকুম দিয়েছেন। সুফইয়ান আরেক জোড়া উদাহরণও দেন। ৫৭:২০ আয়াতে বলা হয়েছে, জেনে রাখো, দুনিয়ার জীবন খেলা আর তামাশা। তারপর ৫৭:২১ আয়াতে: তোমাদের রবের ক্ষমার দিকে প্রতিযোগিতা করে এগিয়ে যাও।"
          },
          {
            "en": "Al-Bukhari made the same reading into a chapter title in the Book of Knowledge of his Sahih: knowledge comes before speech and action. Under it he cites this verse, know that there is no god but Allah, and adds: so He began with knowledge. As-Sa'di explains what the knowing must contain. It needs the heart's acknowledgement and its recognition of what is meant, and it is complete only when one acts on what it requires. Knowledge of Allah's oneness, he adds, is an individual duty that falls from no one.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থের ইলম অধ্যায়ে এ বোঝাপড়াকেই একটি পরিচ্ছেদের শিরোনাম বানিয়েছেন: কথা ও কাজের আগে জ্ঞান। শিরোনামের নিচে তিনি এ আয়াত উল্লেখ করেন, জেনে রাখুন, আল্লাহ ছাড়া কোনো ইলাহ নেই। তারপর বলেন: অতএব তিনি শুরু করেছেন জ্ঞান দিয়ে। জানার ভেতরে কী কী থাকা চাই, সা'দী তা খুলে বলেন। অন্তরের স্বীকৃতি লাগবে, যা জানতে বলা হয়েছে তার অর্থ চেনা লাগবে। আর জ্ঞান পূর্ণ হয় তখনই, যখন মানুষ তার দাবি অনুযায়ী আমল করে। তিনি আরও বলেন, তাওহীদের জ্ঞান প্রত্যেক মানুষের উপর আলাদা আলাদা ফরজ, কারও উপর থেকেই তা মাফ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Roads to One Certainty",
          "bn": "এক বিশ্বাসে পৌঁছার আট পথ"
        },
        "p": [
          {
            "en": "As-Sa'di then lists the ways by which one comes to know that there is no god but Allah. He counts eight. First, and greatest, reflecting on His names, attributes and acts. Then knowing that He alone creates and governs, and alone gives every blessing, outward and inward. Then what is seen and heard of His help for those who hold to His oneness and His punishment of those who associate others with Him. Then knowing the idols and rivals for what they are: lacking, needy, owning no harm or benefit.",
            "bn": "এরপর সা'দী সেই পথগুলো গুনে দেখান, যেগুলো ধরে মানুষ জানতে পারে, আল্লাহ ছাড়া কোনো ইলাহ নেই। তাঁর হিসাবে পথ আটটি। প্রথম ও সবচেয়ে বড়টি হলো আল্লাহর নাম, গুণ আর কাজ নিয়ে গভীর চিন্তা। তারপর এই জানা যে, সৃষ্টি ও পরিচালনা একমাত্র তাঁরই, আর প্রকাশ্য-গোপন সব নিয়ামতও একমাত্র তিনিই দেন। তারপর তাওহীদে অটল বান্দাদের তিনি কীভাবে সাহায্য করেন আর শিরককারী শত্রুদের কীভাবে শাস্তি দেন, তার যা কিছু আমরা দেখি ও শুনি। তারপর মূর্তি আর অংশীদারদের আসল চেহারা চেনা: তারা অসম্পূর্ণ, নিজেরাই মুখাপেক্ষী, কারও লাভ-ক্ষতির মালিক নয়।"
          },
          {
            "en": "The last three are the agreement of Allah's books on it, the witness of the best of creation, the messengers, prophets and godly scholars, and the signs He has placed in the horizons and in the self. When these come together, he writes, faith settles in the heart like firm mountains that doubts cannot shake. Then he names the greatest door of all to knowing Allah's oneness: tadabbur of this Qur'an and reflection on its verses, which yields, in outline and in detail, what nothing else yields.",
            "bn": "বাকি তিনটি হলো: এ বিষয়ে আল্লাহর সব কিতাবের একমত হওয়া; সৃষ্টির সেরা মানুষদের সাক্ষ্য, অর্থাৎ রাসূল, নবী আর রব্বানী আলেমদের; আর দিগন্তে ও মানুষের নিজের ভেতরে আল্লাহর রাখা নিদর্শন। সা'দী লেখেন, এগুলো একসঙ্গে মিললে ঈমান অন্তরে বসে যায় মজবুত পাহাড়ের মতো, কোনো সন্দেহ তাকে নাড়াতে পারে না। তারপর তিনি তাওহীদের জ্ঞানের সবচেয়ে বড় দরজার নাম বলেন: এই কুরআন নিয়ে তাদাব্বুর, এর আয়াতগুলো নিয়ে গভীর ভাবনা। তাঁর মতে এর মধ্য দিয়ে তাওহীদের মোটা কথা আর খুঁটিনাটি দুটোই যেভাবে ধরা দেয়, অন্য কোনো পথে তা মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dhanb Clause, Read Here",
          "bn": "যাম্বের বাক্য, এ আয়াতে"
        },
        "p": [
          {
            "en": "Wa-staghfir li-dhanbika: and ask forgiveness for your dhanb. The words are addressed to the Prophet ﷺ, and this article does not speak in its own voice of any fault of his; it reports the commentators' explanations of this verse. At-Tabari restates the clause close to its own wording: ask your Lord to forgive your dhunub, the earlier and the recent, and those of the people who believe in you. Al-Baghawi gives one reason: he was commanded to seek forgiveness, though already forgiven, so that his Ummah would follow his practice.",
            "bn": "ওয়াসতাগফির লিযাম্বিকা: আর আপনার যাম্বের জন্য ক্ষমা চান। কথাগুলো নবী ﷺ-কে সম্বোধন করে বলা। এ লেখা নিজের ভাষায় তাঁর কোনো দোষের কথা বলে না, এ আয়াতে মুফাসসিরগণ যা ব্যাখ্যা দিয়েছেন শুধু তা-ই জানায়। তাবারী বাক্যটিকে প্রায় আয়াতের ভাষাতেই নতুন করে বলেন: আপনার রবের কাছে চান, তিনি যেন আপনার আগের ও সাম্প্রতিক যুনূব মাফ করেন, আর মাফ করেন আপনার প্রতি ঈমান আনা লোকদেরও। বাগাভী একটি কারণ দেন: তাঁকে তো আগেই ক্ষমা করা হয়েছে, তবু ইস্তিগফারের হুকুম দেওয়া হলো, যাতে তাঁর উম্মত এটাকে তাঁর সুন্নাত হিসেবে অনুসরণ করে।"
          },
          {
            "en": "Al-Qurtubi, on this verse, says the clause can bear two senses: ask Allah's forgiveness lest a dhanb occur from you, or ask it so that He guards you from dhunub. Then come views under qila. Having described the disbelievers and the believers, Allah commanded him to stay firm on tawhid and sincerity, wary of anything that would call for forgiveness. Or the address is to him and the Ummah is meant; on that view, the verse obliges a person to seek forgiveness for all Muslims.",
            "bn": "কুরতুবী এ আয়াতের আলোচনায় বলেন, বাক্যটির দুটি অর্থ হতে পারে। হয়তো: আল্লাহর কাছে ক্ষমা চান, যাতে আপনার থেকে কোনো যাম্ব না ঘটে। নয়তো: ক্ষমা চান, যাতে তিনি আপনাকে যুনূব থেকে রক্ষা করেন। এরপর তিনি 'বলা হয়' বলে আরও কিছু মত আনেন। এক মতে, কাফির ও মুমিনদের অবস্থা বর্ণনার পর আল্লাহ তাঁকে তাওহীদ ও ইখলাসের উপর অটল থাকতে বলেছেন, আর এমন সবকিছু থেকে সতর্ক থাকতে বলেছেন, যার জন্য ক্ষমা চাইতে হয়। আরেক মতে, সম্বোধন তাঁকে, উদ্দেশ্য উম্মত। এ মত ধরলে আয়াতটি প্রত্যেককে সব মুসলিমের জন্য ক্ষমা চাইতে বাধ্য করে।"
          },
          {
            "en": "Ma'arif al-Qur'an holds that the Prophet ﷺ was protected from sin, and that an error of judgement in ijtihad is not counted a sin and even earns reward, though, in view of a prophet's high station, it may be called dhanb; it points to Surah 'Abasa. As-Sa'di turns the clause into a method: seek forgiveness by doing what brings it, repentance, asking for it, good deeds that wipe out bad ones, leaving dhunub, and pardoning others' wrongs. The article on 40:55 sets out al-Qurtubi's different answers to the same clause there.",
            "bn": "মাআরিফুল কুরআনের মত হলো, নবী ﷺ গুনাহ থেকে সুরক্ষিত ছিলেন। ইজতিহাদে বিচারের ভুল শরিয়তে গুনাহ গণ্য হয় না, বরং তাতেও সওয়াব আছে। তবে নবীর উঁচু মর্যাদার দিকে তাকিয়ে কখনো তাকেও যাম্ব বলা হয়। এর উদাহরণ হিসেবে কিতাবটি সূরা আবাসার কথা বলে। সা'দী বাক্যটিকে দেখেন একটি পদ্ধতি হিসেবে: ক্ষমা পাওয়ার উপায়গুলো কাজে লাগিয়ে ক্ষমা চাও। যেমন তওবা, মাগফিরাতের দোয়া, গুনাহ মুছে দেওয়া নেক আমল, গুনাহ ছেড়ে দেওয়া আর মানুষের অন্যায় মাফ করে দেওয়া। একই বাক্যের বেলায় কুরতুবী সেখানে ভিন্ন যেসব জবাব দিয়েছেন, ৪০:৫৫ আয়াতের লেখায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Room in the Prayer for Others",
          "bn": "দোয়ায় অন্যদের জায়গা"
        },
        "p": [
          {
            "en": "Wa-lil-mu'minina wa-l-mu'minat: and for the believing men and the believing women. Al-Qurtubi reads it as for their dhunub, and calls it a command to intercede. Al-Baghawi calls it an honour from Allah to this Ummah: their Prophet was commanded to ask forgiveness for their dhunub, and he is the intercessor whose intercession is answered for them. The verse names the women beside the men, so no believer stands outside the prayer it commands.",
            "bn": "ওয়া লিল মু'মিনীনা ওয়াল মু'মিনাত: আর মুমিন পুরুষ ও মুমিন নারীদের জন্য। কুরতুবীর ব্যাখ্যায় এর অর্থ, তাদের যুনূবের জন্য, আর তিনি একে শাফাআতের হুকুম বলেন। বাগাভী একে বলেন এ উম্মতের প্রতি আল্লাহর এক সম্মান। তাদের নবীকে হুকুম দেওয়া হয়েছে তাদের যুনূবের জন্য ক্ষমা চাইতে, আর তাদের বেলায় তিনিই সেই সুপারিশকারী, যাঁর সুপারিশ কবুল হয়। আয়াতটি পুরুষদের পাশে নারীদের নামও আলাদা করে উল্লেখ করেছে। তাই যে দোয়ার হুকুম এখানে দেওয়া হলো, তার বাইরে কোনো মুমিন পড়ে থাকে না।"
          },
          {
            "en": "As-Sa'di draws the duty out for every Muslim. By their faith, the believers have a right over every Muslim man and woman, and part of that right is to pray for them and ask forgiveness for their dhunub. Whoever is commanded this, he says, is bound by what follows from it: to wish them well, to love for them the good one loves for oneself, to pardon their faults, and to keep their hearts together, so that the grudges that lead to enmity and multiply their sins fall away.",
            "bn": "সা'দী এ দায়িত্বকে প্রত্যেক মুসলিমের উপর টেনে আনেন। ঈমানের কারণেই প্রত্যেক মুসলিম নারী-পুরুষের উপর মুমিনদের একটা হক আছে। সেই হকের মধ্যে আছে তাদের জন্য দোয়া করা আর তাদের যুনূবের জন্য ক্ষমা চাওয়া। তিনি বলেন, যাকে এ হুকুম দেওয়া হলো, এর আনুষঙ্গিক দায়ও তার উপর বর্তায়। তাদের কল্যাণ কামনা করা, নিজের জন্য যে ভালো চাই তাদের জন্যও তা চাওয়া, তাদের দোষত্রুটি মাফ করা, আর তাদের অন্তরগুলো জুড়ে রাখা। তাহলে যে বিদ্বেষ শত্রুতার দিকে ঠেলে দেয় আর গুনাহ বাড়ায়, তা দূর হয়ে যায়।"
          },
          {
            "en": "One narration ties the clause to the Prophet's ﷺ own practice. In Sahih Muslim (2346), 'Abdullah ibn Sarjis is reported: \"I saw Allah's Apostle (ﷺ) and ate with him bread and meat, or he said Tharid (bread soaked in soup). I said to him: Did Allah's Apostle (ﷺ) seek forgiveness for you? He said: Yes, and for you, and he then recited this verse: Ask forgiveness for thy sin and for the believing men and believing women.\" Al-Qurtubi and Ibn Kathir both bring it under this verse.",
            "bn": "একটি বর্ণনা এ বাক্যকে নবী ﷺ-এর নিজের আমলের সঙ্গে জুড়ে দেয়। সহীহ মুসলিমে (২৩৪৬) আবদুল্লাহ ইবন সারজিস (রাঃ) থেকে বর্ণিত: আমি নবী ﷺ-কে দেখেছি এবং তাঁর সঙ্গে রুটি ও গোশত খেয়েছি, অথবা তিনি বলেছেন, সারীদ খেয়েছি। আমি তাঁকে বললাম: নবী ﷺ কি আপনার জন্য ক্ষমা চেয়েছেন? তিনি বললেন: হ্যাঁ, তোমার জন্যও। তারপর তিনি এ আয়াত তিলাওয়াত করলেন: আর আপনার যাম্বের জন্য এবং মুমিন পুরুষ ও মুমিন নারীদের জন্য ক্ষমা চান। কুরতুবী ও ইবন কাসীর দুজনেই এ বর্ণনা এ আয়াতের নিচে এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Going About, Your Lodging",
          "bn": "আপনাদের চলাফেরা, আপনাদের ঠিকানা"
        },
        "p": [
          {
            "en": "Wa-llahu ya'lamu mutaqallabakum wa-mathwakum: and Allah knows your going about and your lodging. At-Tabari reads it as the day and the night: your movements in the work you do while awake, and your lodging when you lie down to sleep. Nothing of it is hidden from Him, and He will repay you for all of it. The Muyassar says the same. Ibn Kathir notes that this was Ibn Jurayj's view and Ibn Jarir's choice.",
            "bn": "ওয়াল্লাহু ইয়া'লামু মুতাকাল্লাবাকুম ওয়া মাসওয়াকুম: আর আল্লাহ জানেন তোমাদের চলাফেরা আর তোমাদের ঠিকানা। তাবারী একে পড়েন দিন আর রাত হিসেবে। জেগে থেকে যেসব কাজে তোমরা ঘোরাফেরা করো, সেটা চলাফেরা। আর রাতে ঘুমাতে বিছানায় শুয়ে পড়লে সেটা ঠিকানা। এর কিছুই তাঁর কাছে গোপন নয়, আর সবকিছুর প্রতিদান তিনি দেবেন। মুয়াসসারও একই কথা বলে। ইবন কাসীর জানান, এটি ইবন জুরাইজের মত আর ইবন জারীরের পছন্দ।"
          },
          {
            "en": "Others widen it. Ibn Kathir cites Ibn 'Abbas: your going about in this world, your lodging in the Hereafter; and as-Suddi: in this world, and in your graves. Of all these, he judges the day-and-night reading more fitting and more apparent. Al-Baghawi adds 'Ikrima, from fathers' loins to mothers' wombs, and your stay on earth, and Ibn Kaysan, whose lodging is the grave. Al-Qurtubi lists the views and says the general wording covers them all.",
            "bn": "অন্যরা অর্থটি আরও ছড়িয়ে দেন। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর মত আনেন: চলাফেরা দুনিয়ায়, ঠিকানা আখিরাতে। সুদ্দীর মত: চলাফেরা দুনিয়ায়, ঠিকানা কবরে। তবে ইবন কাসীরের বিচারে দিন-রাতের ব্যাখ্যাটিই বেশি যুক্তিযুক্ত ও বেশি স্পষ্ট। বাগাভী যোগ করেন ইকরিমার মত: বাবাদের পিঠ থেকে মায়েদের গর্ভে যাওয়া হলো চলাফেরা, আর পৃথিবীতে অবস্থান হলো ঠিকানা। ইবন কাইসানের মতে ঠিকানা মানে কবর। কুরতুবী সব মত তুলে ধরে বলেন, আয়াতের ব্যাপক ভাষা এর সবগুলোকেই ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Surah Wished For",
          "bn": "যে সূরার জন্য অপেক্ষা"
        },
        "p": [
          {
            "en": "Wa-yaqulu alladhina amanu law-la nuzzilat surah: those who believe say, why has a surah not been sent down? At-Tabari explains: a surah from Allah commanding us to strive against His enemies. Al-Qurtubi says these were the sincere believers, asking out of longing for revelation and eagerness for jihad and its reward. As-Sa'di calls it haste to take on hard commands. Ibn Kathir says the believers wished for fighting to be prescribed, and when it was, many people drew back from it, and he sets 4:77 beside the verse.",
            "bn": "ওয়া ইয়াকূলুল্লাযীনা আমানূ লাওলা নুযযিলাত সূরাহ: মুমিনরা বলে, একটি সূরা নাজিল হয় না কেন? তাবারীর ব্যাখ্যা: আল্লাহর পক্ষ থেকে এমন সূরা, যা আমাদের তাঁর শত্রুদের বিরুদ্ধে জিহাদের হুকুম দেবে। কুরতুবী বলেন, এরা ছিলেন খাঁটি মুমিন। ওহির প্রতি আকুলতা আর জিহাদ ও তার সওয়াবের আগ্রহ থেকেই তাঁরা এ কথা বলেছিলেন। সা'দীর ভাষায়, কঠিন হুকুম নিজের কাঁধে নিতে এ ছিল তাড়াহুড়া। ইবন কাসীর বলেন, মুমিনরা কামনা করেছিলেন যুদ্ধের বিধান আসুক। কিন্তু বিধান যখন এল, অনেক লোক পিছিয়ে গেল। আয়াতের পাশে তিনি ৪:৭৭ আয়াত রাখেন।"
          },
          {
            "en": "Fa-idha unzilat suratun muhkamah: but when a muhkam surah is sent down. At-Tabari reads muhkam as firm in clarity and in the duties it lays down; al-Qurtubi and Ma'arif al-Qur'an read it as not abrogated. At-Tabari and al-Qurtubi both report that the reading of 'Abdullah had muhdathah, newly sent down. Qatada, cited by at-Tabari, al-Qurtubi and al-Baghawi, said that every surah in which jihad is mentioned is muhkam, and that it is the hardest part of the Qur'an on the hypocrites. As-Sa'di reads muhkam as binding to act on.",
            "bn": "ফা ইযা উনযিলাত সূরাতুম মুহকামাহ: কিন্তু যখন একটি মুহকাম সূরা নাজিল হয়। তাবারীর মতে মুহকাম মানে বক্তব্যে স্পষ্ট আর ফরজ বিধানে মজবুত। কুরতুবী ও মাআরিফুল কুরআন এর অর্থ করেন, যা রহিত নয়। তাবারী ও কুরতুবী দুজনেই উল্লেখ করেন, আবদুল্লাহ (রাঃ)-এর কিরাআতে শব্দটি ছিল মুহদাসাহ, অর্থাৎ নতুন নাজিল হওয়া। তাবারী, কুরতুবী ও বাগাভী কাতাদার উক্তি আনেন: যে সূরায় জিহাদের উল্লেখ আছে, তা-ই মুহকাম, আর মুনাফিকদের জন্য কুরআনের সবচেয়ে কঠিন অংশ এটাই। সা'দীর মতে মুহকাম মানে যার উপর আমল করা বাধ্যতামূলক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Stare of the Fainting",
          "bn": "মূর্ছিত মানুষের চাহনি"
        },
        "p": [
          {
            "en": "Then: you see those in whose hearts is a disease. At-Tabari glosses the disease as doubt about Allah's religion, and weakness; the Muyassar and al-Qurtubi as doubt and hypocrisy; al-Baghawi simply names the hypocrites. As-Sa'di speaks instead of those weak in faith, who did not hold firm. Their look is that of someone fainting at death. At-Tabari explains it as fear that the Prophet ﷺ would send them out to fight, and Ibn Zayd, whom he cites, says these were hypocrites whose hearts Allah had sealed.",
            "bn": "এরপর: যাদের অন্তরে রোগ আছে, আপনি তাদের দেখবেন। তাবারীর ব্যাখ্যায় এ রোগ হলো আল্লাহর দ্বীন সম্পর্কে সন্দেহ আর দুর্বলতা। মুয়াসসার ও কুরতুবীর ব্যাখ্যায় সন্দেহ আর নিফাক। বাগাভী সরাসরি বলেন, এরা মুনাফিক। সা'দী অবশ্য কথা বলেন ঈমানে দুর্বল লোকদের নিয়ে, যারা অটল থাকতে পারেনি। তাদের চাহনি মৃত্যুর ভয়ে মূর্ছা যাওয়া মানুষের মতো। তাবারী বলেন, নবী ﷺ তাদের যুদ্ধে পাঠাবেন, এ ভয়েই তাদের এ দশা। তিনি ইবন যায়দের উক্তি আনেন: এরা সেই মুনাফিক, যাদের অন্তরে আল্লাহ মোহর মেরে দিয়েছেন।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi describe a hard, fixed glare, like the eyes of the dying, from dislike of jihad and fear of meeting the enemy; al-Qurtubi adds a secret leaning towards the disbelievers. The verse ends fa-awla lahum, and here the commentators divide. Qatada, cited by at-Tabari, called it a threat, after which the sentence breaks off; al-Baghawi agrees, and al-Qurtubi cites al-Asma'i: what will destroy him has drawn near. Ibn Kathir and the Muyassar read it with 47:21 instead: better for them would be obedience and a fitting word.",
            "bn": "বাগাভী ও কুরতুবী বর্ণনা করেন এক কঠিন, স্থির চাহনির কথা, মুমূর্ষুর চোখ যেভাবে আটকে যায়। কারণ জিহাদের প্রতি অনীহা আর শত্রুর মুখোমুখি হওয়ার ভয়। কুরতুবী যোগ করেন, গোপনে কাফিরদের দিকে তাদের ঝোঁকও ছিল। আয়াত শেষ হয় ফা আওলা লাহুম দিয়ে, আর এখানে মুফাসসিরগণ দুই ভাগ। তাবারী কাতাদার উক্তি আনেন: এটি হুমকি, এখানেই কথা শেষ। বাগাভীও তা-ই বলেন। কুরতুবী আসমাঈর ব্যাখ্যা আনেন: যা তাকে ধ্বংস করবে, তা কাছে এসে গেছে। অন্যদিকে ইবন কাসীর ও মুয়াসসার একে ৪৭:২১ আয়াতের সঙ্গে মিলিয়ে পড়েন: আনুগত্য আর ভালো কথাই তাদের জন্য উত্তম ছিল।"
          },
          {
            "en": "The verse describes, as these commentators describe, people in the Prophet's ﷺ own time at the hour a command to fight came down. It licenses nothing against any living person or community, gives no one the right to call a frightened fellow Muslim a hypocrite, and is no call to arms for its reader. None of the commentaries fetched for these two verses attaches a hadith to 47:20. What it leaves is a question each reader can only put to himself: when the command I asked for arrives, will I meet it, or stare?",
            "bn": "এ মুফাসসিরগণ যেমন বলেছেন, আয়াতটিও তেমনি বর্ণনা করে নবী ﷺ-এর যুগের কিছু লোকের কথা, ঠিক যখন যুদ্ধের হুকুম নাজিল হয়েছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ভয় পাওয়া কোনো মুসলিম ভাইকে মুনাফিক বলার অধিকারও কাউকে দেয় না। পাঠকের জন্য এটি অস্ত্র ধরার ডাকও নয়। এ দুই আয়াতের জন্য আনা তাফসীরগুলোর কোনোটি ৪৭:২০ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। আয়াতটি রেখে যায় এমন এক প্রশ্ন, যা প্রত্যেক পাঠক কেবল নিজেকেই করতে পারেন: যে হুকুম আমি নিজে চেয়েছিলাম, তা এলে আমি কি তা পালন করব, নাকি ফ্যালফ্যাল করে তাকিয়ে থাকব?"
          }
        ]
      }
    ]
  },
  "47:22": {
    "sections": [
      {
        "h": {
          "en": "After the Look of Fainting",
          "bn": "বেহুঁশ চাহনির পরে"
        },
        "p": [
          {
            "en": "Fa-hal 'asaytum in tawallaytum an tufsidu fi al-ardi wa tuqatti'u arhamakum: so would you perhaps, if you turned away, spread corruption in the land and sever your ties of kinship? The verse does not open a new subject. In 47:20, when a surah is sent down in which fighting is mentioned, those with a disease in their hearts look at the Prophet ﷺ like someone fainting at death, and 47:21 tells them that obedience and a fitting word would have been better. At-Tabari says Allah is addressing exactly these people here.",
            "bn": "ফাহাল আসাইতুম ইন তাওয়াল্লাইতুম আন তুফসিদু ফিল আরদি ওয়া তুকাত্তিউ আরহামাকুম: মুখ ফিরিয়ে নিলে তোমরা কি তবে দেশে বিপর্যয় ছড়াবে আর আত্মীয়তার বন্ধন ছিন্ন করবে? আয়াতটি নতুন কোনো প্রসঙ্গ শুরু করছে না। ৪৭:২০ আয়াতে যুদ্ধের উল্লেখসহ সূরা নাজিল হলে যাদের অন্তরে রোগ, তারা নবী ﷺ-এর দিকে তাকায় মৃত্যুর ভয়ে বেহুঁশ মানুষের মতো। ৪৭:২১ আয়াত তাদের বলে, আনুগত্য আর ভালো কথাই তাদের জন্য উত্তম ছিল। তাবারী বলেন, আল্লাহ এখানে ঠিক এই লোকদেরই সম্বোধন করছেন।"
          },
          {
            "en": "The verb 'asa expresses expectation, and the commentators gloss it alike. At-Tabari, al-Baghawi and the Muyassar all render fa-hal 'asaytum as fa-la'allakum, then perhaps you. Al-Qurtubi relays from Qatadah and others a second gloss beside it: or, it is feared for you. The form is a question, but it does not ask for information. It holds a likely outcome up before the listener at the point where he can still choose otherwise, and it leaves the answer for him to give.",
            "bn": "আসা ক্রিয়াটি প্রত্যাশা বোঝায়, আর তাফসীরকারেরা এর ব্যাখ্যাও দেন একইভাবে। তাবারী, বাগাভী আর মুয়াসসার তিনজনই ফাহাল আসাইতুম-এর অর্থ করেন ফালাআল্লাকুম, অর্থাৎ তবে হয়তো তোমরা। কুরতুবী কাতাদা ও অন্যদের সূত্রে পাশে আরেকটি ব্যাখ্যা আনেন: অথবা, তোমাদের ব্যাপারে আশঙ্কা হয়। বাক্যটা প্রশ্নের আকারে, কিন্তু কোনো তথ্য জানতে চাওয়া হচ্ছে না। শ্রোতা যখনো অন্য পথ বেছে নিতে পারে, ঠিক তখনই একটা সম্ভাব্য পরিণতি তার চোখের সামনে তুলে ধরা হয়। উত্তরটা দেওয়ার ভার থাকে তারই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back From What?",
          "bn": "কিসের থেকে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Most of the fetched commentators read tawallaytum as turning away, and they differ on what is turned from. Ibn Kathir keeps to the passage: from jihad, and you held back from it, his word being nakaltum. At-Tabari widens it: if you turned from what Allah sent down, parted from the rulings of His Book, and turned your backs on Muhammad ﷺ and what he brought you. Al-Baghawi says from the Qur'an and its rulings, and the Muyassar from the Book of Allah and the Sunnah of His Prophet ﷺ.",
            "bn": "যেসব তাফসীর আনা হয়েছে, তার বেশির ভাগই তাওয়াল্লাইতুম-কে মুখ ফিরিয়ে নেওয়া অর্থে পড়ে। মতভেদ শুধু এ নিয়ে যে, মুখ ফেরানো কিসের থেকে। ইবন কাসীর প্রসঙ্গের ভেতরেই থাকেন: জিহাদ থেকে, আর তোমরা তা থেকে পিছিয়ে গেলে। তাঁর শব্দ নাকালতুম। তাবারী পরিধি বাড়ান: আল্লাহ যা নাজিল করেছেন তা থেকে সরে গেলে, তাঁর কিতাবের বিধান ছেড়ে দিলে, আর মুহাম্মাদ ﷺ ও তাঁর আনা দ্বীনের দিকে পিঠ ফেরালে। বাগাভী বলেন কুরআন ও তার বিধান থেকে, আর মুয়াসসার বলে আল্লাহর কিতাব ও তাঁর নবী ﷺ-এর সুন্নাহ থেকে।"
          },
          {
            "en": "As-Sa'di frames it as a fork with only two branches. Whoever turns from obedience to his Lord, he says, does not turn towards good but towards evil. There are two matters: either holding to obedience to Allah and carrying out His commands, and there lie good, right guidance and success; or turning away from that, and then there is nothing there but corruption in the land through acts of disobedience, and the cutting of ties. Al-Qurtubi records the same direction from Ibn Jurayj: if you turned away from obedience.",
            "bn": "সা'দী বিষয়টাকে দেখান এমন এক মোড় হিসেবে, যার রাস্তা মাত্র দুটি। তিনি বলেন, যে নিজের রবের আনুগত্য থেকে মুখ ফেরায়, সে কল্যাণের দিকে ফেরে না, ফেরে অকল্যাণের দিকে। ব্যাপার দুটিই। হয় আল্লাহর আনুগত্য আঁকড়ে থাকা আর তাঁর হুকুম পালন করা। সেখানেই কল্যাণ, সঠিক পথ আর সফলতা। নয়তো সেখান থেকে মুখ ফিরিয়ে নেওয়া। তখন আর কিছুই থাকে না, থাকে শুধু নাফরমানির মাধ্যমে দেশে বিপর্যয় আর আত্মীয়তার বন্ধন ছিন্ন করা। কুরতুবী ইবন জুরাইজের সূত্রে একই দিকের ব্যাখ্যা আনেন: যদি তোমরা আনুগত্য থেকে মুখ ফিরিয়ে নাও।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Reins Were Handed Over",
          "bn": "যদি হাতে ক্ষমতা আসত"
        },
        "p": [
          {
            "en": "The verb can also come from wilayah, being placed in charge, and here the commentators genuinely divide. Ma'arif al-Qur'an sets out both senses: tawalla can mean i'rad, turning away, or being put in authority over people. Some commentators take the first, it says, and others the second. On the second reading the verse runs: if affairs were entrusted to you while you are morally unwell, you would spread corruption and cut your ties. At-Tabari mentions this reading as the interpretation of some, but his own paraphrase follows turning away.",
            "bn": "ক্রিয়াটি বিলায়াহ থেকেও আসতে পারে, অর্থাৎ কর্তৃত্বে বসানো। এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। মাআরিফুল কুরআন দুটি অর্থই তুলে ধরে: তাওয়াল্লা মানে হতে পারে ই'রাদ, মানে মুখ ফিরিয়ে নেওয়া, আবার হতে পারে মানুষের উপর কর্তৃত্ব পাওয়া। কিছু তাফসীরকার প্রথমটি নেন, কেউ কেউ দ্বিতীয়টি। দ্বিতীয় পাঠে আয়াতের অর্থ দাঁড়ায়: নৈতিকভাবে অসুস্থ অবস্থায় তোমাদের হাতে কাজকর্মের ভার এলে তোমরা বিপর্যয় ছড়াবে আর আত্মীয়তার বন্ধন কাটবে। তাবারী এই ব্যাখ্যাকে কিছু লোকের মত হিসেবে উল্লেখ করেন, তবে তাঁর নিজের ব্যাখ্যা মুখ ফেরানোর অর্থকেই অনুসরণ করে।"
          },
          {
            "en": "Al-Qurtubi opens by saying that the meaning of in tawallaytum was disputed, and gives the authority side in three voices. Abu al-'Aliyah: if you were made judges, you would spread corruption by taking bribes. Al-Kalbi: if you took charge of the community's affairs, by injustice. Ka'b: if you held command, some of you would kill others. Then, under the turning-away side, he gives Qatadah and others.",
            "bn": "কুরতুবী শুরুতেই বলেন, ইন তাওয়াল্লাইতুম-এর অর্থ নিয়ে মতভেদ হয়েছে। কর্তৃত্বের পক্ষে তিনি তিনজনের কথা আনেন। আবুল আলিয়া বলেন: তোমাদের বিচারক বানানো হলে তোমরা ঘুষ নিয়ে দেশে বিপর্যয় ছড়াবে। কালবী বলেন: উম্মাহর কাজের দায়িত্ব পেলে জুলুম করে। কা'ব বলেন: ক্ষমতা হাতে এলে তোমরা একে অপরকে হত্যা করবে। এরপর মুখ ফেরানোর পক্ষে তিনি আনেন কাতাদা ও অন্যদের কথা।"
          },
          {
            "en": "A third angle comes from a variant reading. Al-Qurtubi and al-Baghawi both report that 'Ali ibn Abi Talib (RA) read the verb in the passive, tuwullitum, if you were placed under rule. Al-Qurtubi adds that this was also the reading of Ibn Abi Ishaq, transmitted by Ruways from Ya'qub. Its sense, as both give it: if tyrannical rulers were set over you, you went out with them into the strife. On this reading the warning falls also on those who follow corruption from below, not only on those who command it from above.",
            "bn": "তৃতীয় একটি দিক আসে ভিন্ন এক কিরাআত থেকে। কুরতুবী ও বাগাভী দুজনেই জানান, আলী ইবন আবি তালিব (রাঃ) ক্রিয়াটি কর্মবাচ্যে পড়তেন: তুউল্লিতুম, মানে যদি তোমাদের উপর শাসক বসানো হয়। কুরতুবী যোগ করেন, ইবন আবি ইসহাকেরও এই কিরাআত ছিল, আর রুওয়াইস তা ইয়াকুব থেকে বর্ণনা করেছেন। দুজনের দেওয়া অর্থ: জালিম শাসক তোমাদের উপর চাপানো হলে তোমরা তাদের সঙ্গে ফিতনায় বেরিয়ে পড়লে। এই পাঠে সতর্কবাণী শুধু উপর থেকে যারা হুকুম চালায় তাদের উপর নয়, নিচ থেকে যারা বিপর্যয়ের পেছনে চলে তাদের উপরও পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to the Days Before",
          "bn": "আগের দিনগুলোতে ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "What does the corruption consist of? The commentators answer with a memory. Ibn Kathir: you would go back to what you were in before, the jahiliyyah of utter ignorance, shedding blood and cutting ties. Al-Baghawi: you would return to what you were upon in the jahiliyyah, spreading corruption by disobedience, transgression and bloodshed, and go back to division after Allah had gathered you by Islam. At-Tabari draws the same contrast: back to the scattering and splitting of your jahiliyyah, after Allah had gathered you by Islam and joined your hearts by it.",
            "bn": "বিপর্যয়টা আসলে কী? তাফসীরকারেরা উত্তর দেন একটা স্মৃতি দিয়ে। ইবন কাসীর বলেন: তোমরা আবার ফিরে যাবে সেই ঘোর জাহিলিয়্যাতে, যেখানে আগে ছিলে, রক্ত ঝরাবে আর আত্মীয়তার বন্ধন কাটবে। বাগাভী বলেন: জাহিলিয়্যাতে যে অবস্থায় ছিলে সেখানে ফিরে গিয়ে নাফরমানি, সীমালঙ্ঘন আর রক্তপাতে দেশে বিপর্যয় ছড়াবে। ইসলাম দিয়ে আল্লাহ তোমাদের এক করার পরও আবার ভাগ হয়ে যাবে। তাবারীও একই তুলনা টানেন। আল্লাহ ইসলাম দিয়ে তোমাদের জড়ো করেছেন, এর মাধ্যমে তোমাদের অন্তর জুড়ে দিয়েছেন। তারপরও তোমরা ফিরে যাবে জাহিলিয়্যাতের সেই ছড়িয়ে-ছিটিয়ে থাকা, টুকরো টুকরো অবস্থায়।"
          },
          {
            "en": "At-Tabari also defines the corruption itself: that you disobey Allah in the land, disbelieve in Him and shed blood in it. Ma'arif al-Qur'an fills in the old order: injustice, tribe raiding tribe, killing, and people burying their own daughters alive with their own hands. Qatadah, in at-Tabari's report, asks his listeners: how did you see the people when they turned away from the Book of Allah? Did they not shed forbidden blood, cut ties and disobey the Most Merciful? In a second chain his whole comment is: fa'alu, they did.",
            "bn": "তাবারী বিপর্যয়েরও সংজ্ঞা দেন: দেশে আল্লাহর নাফরমানি করা, তাঁকে অস্বীকার করা আর সেখানে রক্ত ঝরানো। মাআরিফুল কুরআন সেই পুরোনো ব্যবস্থার ছবি আঁকে: জুলুম, এক গোত্রের উপর আরেক গোত্রের হামলা, খুনোখুনি, আর নিজের হাতে নিজের মেয়েকে জীবন্ত কবর দেওয়া। তাবারীর বর্ণনায় কাতাদা শ্রোতাদের জিজ্ঞেস করেন: যে লোকেরা আল্লাহর কিতাব থেকে মুখ ফিরিয়েছিল, তাদের কেমন দেখলে? তারা কি হারাম রক্ত ঝরায়নি, আত্মীয়তার বন্ধন কাটেনি, রহমানের নাফরমানি করেনি? আরেক সনদে তাঁর পুরো মন্তব্য কেবল একটি শব্দ: ফাআলু, তারা তা-ই করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Question Faces",
          "bn": "প্রশ্নটা কার মুখোমুখি"
        },
        "p": [
          {
            "en": "Who is being asked? At-Tabari ties the verse to the people of 47:20, and Ma'arif's bracketed translation addresses it to the hypocrites. Al-Qurtubi holds two statements side by side. On the addressees he says the more apparent view is that the hypocrites are meant; later, after the hadith, he says the outward sense of the verse is an address to all the disbelievers. He also records attempts to attach the verse to particular clans or to a later faction, and calls one of them far-fetched.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারী আয়াতটিকে ৪৭:২০ আয়াতের সেই লোকদের সঙ্গে যুক্ত করেন, আর মাআরিফের অনুবাদে বন্ধনীর ভেতরে সম্বোধন করা হয়েছে মুনাফিকদের। কুরতুবী দুটি কথা পাশাপাশি রাখেন। সম্বোধিত কারা, সে প্রসঙ্গে তিনি বলেন, বেশি স্পষ্ট মত হলো এখানে মুনাফিকরাই উদ্দেশ্য। পরে হাদীসের আলোচনার পর বলেন, আয়াতের বাহ্যিক অর্থে সম্বোধন সব কাফিরের প্রতি। আয়াতটিকে নির্দিষ্ট কিছু গোত্র বা পরবর্তী কালের একটি দলের সঙ্গে জুড়ে দেওয়ার চেষ্টাও তিনি উল্লেখ করেন, আর তার একটিকে দূরবর্তী ব্যাখ্যা বলেন।"
          },
          {
            "en": "The next verse makes the stakes plain: those are the ones whom Allah has cursed, so He made them deaf and blinded their sight. Because the passage moves from corruption to a curse, this must be said firmly: 47:22 and 47:23 describe what they describe, people of that hour who turned away, and they license nothing against any living person or community, nor against any ruler, family or party in later history. The question was put to its listeners so that they would not become what it describes. Aimed at a neighbour or a relative, it loses its point.",
            "bn": "পরের আয়াত বিষয়টার গুরুত্ব স্পষ্ট করে দেয়: এরাই তারা, যাদের আল্লাহ লানত করেছেন, ফলে তাদের বধির করেছেন আর তাদের দৃষ্টি অন্ধ করে দিয়েছেন। আলোচনা যেহেতু বিপর্যয় থেকে লানতের দিকে যায়, তাই কথাটা দৃঢ়ভাবে বলা দরকার। ৪৭:২২ আর ৪৭:২৩ আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: সেই সময়ের কিছু লোক, যারা মুখ ফিরিয়ে নিয়েছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। পরবর্তী ইতিহাসের কোনো শাসক, পরিবার বা দলের বিরুদ্ধেও নয়। প্রশ্নটা শ্রোতাদের করা হয়েছিল, যাতে তারা নিজেরাই বর্ণনার মানুষগুলো হয়ে না যায়। প্রতিবেশী বা আত্মীয়ের দিকে তাক করলে প্রশ্নটার আসল উদ্দেশ্যই হারিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Womb Seeks Refuge",
          "bn": "রেহেমের আশ্রয় চাওয়া"
        },
        "p": [
          {
            "en": "Al-Bukhari records, as hadith 4830, from Abu Hurayrah (RA) that the Prophet ﷺ said: Allah created the creation, and when He had finished it, the womb stood and took hold of the haqw of the Most Merciful. He said to it: Stop. It said: This is the stand of whoever seeks refuge with You from being cut. He said: Will you not be content that I join whoever joins you and cut whoever cuts you? It said: Indeed, my Lord. He said: Then that is yours. Abu Hurayrah said: Recite if you wish, and recited this verse.",
            "bn": "বুখারী ৪৮৩০ নম্বর হাদীসে আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আল্লাহ সৃষ্টিজগৎ সৃষ্টি করলেন। সৃষ্টি শেষ হলে রেহেম (আত্মীয়তার বন্ধন) উঠে দাঁড়াল আর রহমানের হাকও ধরে ফেলল। তিনি তাকে বললেন: থামো। সে বলল: এ হলো ছিন্ন হওয়া থেকে আপনার কাছে আশ্রয়প্রার্থীর অবস্থান। তিনি বললেন: তুমি কি এতে সন্তুষ্ট নও যে, যে তোমাকে জুড়বে আমি তাকে জুড়ব, আর যে তোমাকে ছিন্ন করবে আমি তাকে ছিন্ন করব? সে বলল: অবশ্যই, হে আমার রব। তিনি বললেন: তবে তা তোমারই। আবু হুরায়রা বললেন: চাইলে পড়ে দেখো, আর এই আয়াতটি তিলাওয়াত করলেন।"
          },
          {
            "en": "At-Tabari carries the same hadith with his own chain to Abu Hurayrah, and Ibn Kathir cites it from al-Bukhari under this passage. In the very next entry, hadith 4831, al-Bukhari gives a second chain in which it is the Messenger of Allah ﷺ himself who says: recite if you wish, fa-hal 'asaytum. Al-Qurtubi cites the hadith from Sahih Muslim as well.",
            "bn": "তাবারী নিজের সনদে আবু হুরায়রা পর্যন্ত একই হাদীস বর্ণনা করেন, আর ইবন কাসীর এ আলোচনায় হাদীসটি বুখারী থেকে উদ্ধৃত করেন। ঠিক পরের হাদীসে, ৪৮৩১ নম্বরে, বুখারী আরেকটি সনদ আনেন। সেখানে চাইলে পড়ে দেখো, ফাহাল আসাইতুম, কথাটা বলছেন রাসূলুল্লাহ ﷺ নিজে। কুরতুবী হাদীসটি সহীহ মুসলিম থেকেও উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Qurtubi pauses on the womb standing and speaking, and gives two ways to take it. Either Allah appointed one of the angels to speak for it, charged with defending it and recording the reward of whoever joins it and the burden of whoever cuts it. Or it is a likeness: had the womb been able to reason and speak, this is what it would have said, as in 59:21, had We sent this Qur'an down on a mountain. Either way, he says, the point is how firmly kinship is to be kept.",
            "bn": "রেহেমের দাঁড়ানো আর কথা বলার জায়গায় কুরতুবী থামেন, আর এর দুটি ব্যাখ্যা দেন। হয়তো আল্লাহ ফেরেশতাদের একজনকে রেহেমের পক্ষে কথা বলার দায়িত্ব দিয়েছেন। তিনি তার পক্ষে লড়েন, যে জোড়ে তার নেকি আর যে কাটে তার গুনাহ লিখে রাখেন। নয়তো এটা একটা দৃষ্টান্ত: রেহেম যদি বুঝতে আর বলতে পারত, তবে এ কথাই বলত। যেমন ৫৯:২১ আয়াতে আছে, এই কুরআন যদি আমি পাহাড়ের উপর নাজিল করতাম। কুরতুবী বলেন, যেভাবেই ধরা হোক, মূল কথা হলো আত্মীয়তার বন্ধন রক্ষা করা কতটা জরুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Tie",
          "bn": "দুই রকমের বন্ধন"
        },
        "p": [
          {
            "en": "Which ties does the verse mean? Ma'arif al-Qur'an explains arham as the plural of rahim, the womb; since it is the source of every relationship, the word came to mean kinship itself. Al-Qurtubi notes that on Qatadah's reading the tie is wider: the bond of the religion of Islam and of faith, which Allah named brotherhood in 49:10, the believers are but brothers. He then divides rahim into two: a general tie, that of religion, and a particular one, kinship through a man's father and mother.",
            "bn": "আয়াতে কোন বন্ধনের কথা বলা হচ্ছে? মাআরিফুল কুরআন বলে, আরহাম হলো রাহিম-এর বহুবচন, মানে মাতৃগর্ভ। সব সম্পর্কের উৎস সেখানেই, তাই শব্দটা আত্মীয়তার অর্থেই চালু হয়ে গেছে। কুরতুবী জানান, কাতাদার ব্যাখ্যা ধরলে বন্ধনটা আরও বড়: ইসলাম ও ঈমানের বন্ধন, যাকে আল্লাহ ৪৯:১০ আয়াতে ভ্রাতৃত্ব বলেছেন, মুমিনরা তো পরস্পর ভাই। এরপর তিনি রেহেমকে দুই ভাগে ভাগ করেন। একটি সাধারণ বন্ধন, দ্বীনের বন্ধন। অন্যটি বিশেষ বন্ধন, বাবা ও মা দুই দিক থেকে আসা রক্তের আত্মীয়তা।"
          },
          {
            "en": "The general tie, he says, is kept by holding to faith and loving its people, helping them, giving them sincere counsel, not harming them, being just among them and fair in dealing with them, nursing their sick, and washing, praying over and burying their dead. The particular tie carries all of this and more: spending on relatives, looking into their situation, and not ignoring them in their times of need. When the claims compete, the nearest comes first, then the next nearest. On which relatives must be joined, he records two narrower views.",
            "bn": "তিনি বলেন, সাধারণ বন্ধন রক্ষা হয় ঈমান আঁকড়ে থেকে, ঈমানদারদের ভালোবেসে, তাদের সাহায্য করে, আন্তরিক নসিহত করে, তাদের ক্ষতি না করে, তাদের মধ্যে ইনসাফ করে আর লেনদেনে ন্যায্য থেকে। তাদের অসুস্থদের সেবা করা, মৃতদের গোসল দেওয়া, জানাজা পড়া আর দাফন করাও এর অংশ। বিশেষ বন্ধনে এসবের সঙ্গে আরও কিছু যোগ হয়: আত্মীয়দের জন্য খরচ করা, তাদের খোঁজখবর রাখা, আর বিপদের সময় তাদের কথা ভুলে না থাকা। হকগুলো একসঙ্গে ভিড় করলে আগে নিকটতম জন, তারপর তার পরের জন। কোন আত্মীয়দের সঙ্গে সম্পর্ক রাখা আবশ্যক, এ নিয়ে তিনি দুটি সংকীর্ণ মত উল্লেখ করেন।"
          },
          {
            "en": "One view limited the duty to relatives within the forbidden degrees of marriage, which would leave out cousins; another tied it to those who inherit as kin, which would leave out the mother's relatives who do not. Al-Qurtubi answers that this is not correct: whatever the word rahim covers must be joined in every case. Ibn Kathir, under this passage, gives the verse its shape: a general prohibition of spreading corruption in the land and a particular prohibition of cutting ties, with a command to join them by kind speech, action and spending.",
            "bn": "একটি মত দায়িত্বটাকে সীমিত করেছে কেবল সেই আত্মীয়দের মধ্যে, যাদের সঙ্গে বিয়ে হারাম। তাতে চাচাতো, মামাতো ভাইবোনেরা বাদ পড়ে যায়। আরেকটি মত একে বেঁধেছে উত্তরাধিকারী আত্মীয়দের সঙ্গে, তাতে মায়ের দিকের যেসব আত্মীয় উত্তরাধিকার পান না, তাঁরা বাদ পড়েন। কুরতুবী জবাব দেন, এটা সঠিক নয়। রেহেম শব্দটা যাদের যাদের ঘিরে রাখে, সবার সঙ্গেই সম্পর্ক রাখা সব অবস্থায় জরুরি। ইবন কাসীর এ আলোচনায় আয়াতের কাঠামো দেখান: দেশে বিপর্যয় ছড়ানোর বিরুদ্ধে একটি সাধারণ নিষেধ, আর আত্মীয়তার বন্ধন কাটার বিরুদ্ধে একটি বিশেষ নিষেধ। সঙ্গে আছে ভালো কথা, ভালো কাজ আর খরচের মাধ্যমে সেই বন্ধন জুড়ে রাখার আদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Joining Those Who Cut You",
          "bn": "যে কাটে, তাকেও জোড়া"
        },
        "p": [
          {
            "en": "Al-Bukhari records, as hadith 5991, from 'Abdullah ibn 'Amr that the Prophet ﷺ said: The joiner of ties is not he who repays in kind; the joiner is he who, when his kin cut him off, joins them. Al-Bukhari's chain itself notes that al-A'mash did not raise it to the Prophet ﷺ, while al-Hasan ibn 'Amr and Fitr did. Ma'arif al-Qur'an cites it from al-Bukhari under this verse, and it answers what the verse leaves open: keeping ties is measured by the relative who has stopped answering.",
            "bn": "বুখারী ৫৯৯১ নম্বর হাদীসে আবদুল্লাহ ইবন আমর থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: যে বদলা হিসেবে সম্পর্ক রাখে, সে আসল সম্পর্ক রক্ষাকারী নয়। আসল সম্পর্ক রক্ষাকারী সে, যার সঙ্গে আত্মীয়রা সম্পর্ক ছিন্ন করলেও সে তা জুড়ে রাখে। বুখারীর সনদেই উল্লেখ আছে, আ'মাশ হাদীসটি নবী ﷺ পর্যন্ত পৌঁছাননি, তবে হাসান ইবন আমর ও ফিতর পৌঁছিয়েছেন। মাআরিফুল কুরআন এ আয়াতের আলোচনায় হাদীসটি বুখারী থেকে উদ্ধৃত করে। আয়াত যে কথাটা খোলা রেখে দেয়, হাদীসটি তার জবাব দেয়: সম্পর্ক রাখার আসল মাপ সেই আত্মীয়, যে আর সাড়া দেয় না।"
          },
          {
            "en": "Al-Bukhari also records, as hadith 5984, from Jubayr ibn Mut'im that he heard the Prophet ﷺ say: The cutter will not enter Paradise. Al-Qurtubi cites it under this verse. At-Tirmidhi records, as hadith 2511, a report from Abu Bakrah (RA) that sets oppression and the cutting of family ties together, as the two sins most deserving of a punishment hastened in this world, besides what is stored up in the Hereafter. He grades it hasan sahih, and it stands whole in the reflection on 10:23. It is a general narration, not attached to this verse, though Ibn Kathir cites it in this passage.",
            "bn": "বুখারী ৫৯৮৪ নম্বর হাদীসে জুবাইর ইবন মুতইম থেকে বর্ণনা করেন, তিনি নবী ﷺ-কে বলতে শুনেছেন: সম্পর্ক ছিন্নকারী জান্নাতে প্রবেশ করবে না। কুরতুবী এ আয়াতের আলোচনায় হাদীসটি আনেন। তিরমিযী ২৫১১ নম্বরে আবু বাকরা (রাঃ) থেকে একটি হাদীস এনেছেন, যেখানে জুলুম আর আত্মীয়তার বন্ধন ছিন্ন করা পাশাপাশি রাখা: আখিরাতে যা জমা থাকে তার সঙ্গে দুনিয়াতেও দ্রুত শাস্তি পাওয়ার সবচেয়ে উপযুক্ত দুই গুনাহ। তিনি একে হাসান সহীহ বলেছেন, আর হাদীসটি পুরো আছে ১০:২৩ আয়াতের আলোচনায়। এটি একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়, যদিও ইবন কাসীর এ আলোচনায় তা উল্লেখ করেন।"
          },
          {
            "en": "What the commentators hand the reader is a check rather than a verdict. As-Sa'di's two roads ask where my obedience has thinned. Abu al-'Aliyah's bribes and al-Kalbi's injustice ask what I do with the small authority I already hold, over a household, a team or an inheritance. Al-Qurtubi's two ties ask whom I have quietly stopped visiting. And the hadith of 'Abdullah ibn 'Amr asks the hardest thing of all: whether I will keep calling the relative who never calls me.",
            "bn": "তাফসীরকারেরা পাঠকের হাতে যা তুলে দেন, তা কারও বিরুদ্ধে রায় নয়, নিজেকে যাচাইয়ের উপায়। সা'দীর দুই রাস্তা জিজ্ঞেস করে, আমার আনুগত্য কোথায় পাতলা হয়ে এসেছে। আবুল আলিয়ার ঘুষ আর কালবীর জুলুমের কথা জিজ্ঞেস করে, সংসার, কাজের দল বা উত্তরাধিকারের উপর যে সামান্য কর্তৃত্ব আমার হাতে আছে, তা দিয়ে আমি কী করছি। কুরতুবীর দুই বন্ধন জিজ্ঞেস করে, কার কাছে আমি চুপচাপ যাওয়া বন্ধ করে দিয়েছি। আর আবদুল্লাহ ইবন আমরের হাদীস সবচেয়ে কঠিন প্রশ্নটা করে: যে আত্মীয় কখনো আমাকে ফোন করে না, তাকে কি আমি ফোন করে যাব?"
          }
        ]
      }
    ]
  },
  "47:23": {
    "sections": [
      {
        "h": {
          "en": "Who Are Those?",
          "bn": "'ওরাই' বলতে কারা"
        },
        "p": [
          {
            "en": "Ula'ika alladhina la'anahumu Allahu fa-asammahum wa-a'ma absarahum: those are the ones whom Allah has cursed, so He made them deaf and blinded their sight. The verse before it, 47:22, asked a question: if you turned away, would you perhaps spread corruption in the land and sever your ties of kinship? Here the asking pauses. A pointing word, those, is followed by three completed acts: He cursed, He made deaf, He blinded. Where is that word pointing?",
            "bn": "উলাইকাল্লাযীনা লাআনাহুমুল্লাহু ফাআসাম্মাহুম ওয়া আ'মা আবসারাহুম: ওরাই তারা, যাদের আল্লাহ লানত করেছেন, ফলে তাদের বধির করেছেন আর তাদের দৃষ্টি অন্ধ করে দিয়েছেন। আগের আয়াত ৪৭:২২ প্রশ্ন করেছিল: মুখ ফিরিয়ে নিলে তোমরা কি তবে জমিনে বিপর্যয় ছড়াবে আর আত্মীয়তার বন্ধন কাটবে? এখানে এসে প্রশ্ন থামে। 'ওরাই' বলে কারও দিকে ইশারা করা হয়, তারপর আসে ঘটে যাওয়া তিনটি কাজ: লানত করেছেন, বধির করেছেন, অন্ধ করেছেন। ইশারাটা কার দিকে?"
          },
          {
            "en": "Some commentators point it at the two deeds just named. At-Tabari writes: these who do this, meaning those who spread corruption and cut the ties of kinship. As-Sa'di describes them by the same two acts, and Ma'arif al-Qur'an speaks of people who cause corruption in the land and break bonds of kinship. Az-Zamakhshari, who also points back to those mentioned, states the reason outright: Allah cursed them for their corruption and for their cutting of kin. On this reading the curse answers conduct.",
            "bn": "কয়েকজন তাফসীরকারের মতে ইশারা সদ্য বলা দুটি কাজের দিকে। তাবারী লেখেন: এরা, যারা এ কাজ করে, অর্থাৎ যারা বিপর্যয় ছড়ায় আর আত্মীয়তার বন্ধন কাটে। সা'দী এদের পরিচয় দেন ওই দুই কাজ দিয়েই। মাআরিফুল কুরআনও বলে তাদের কথা, যারা জমিনে বিপর্যয় ঘটায় আর আত্মীয়তা ছিন্ন করে। যামাখশারীও ইশারাটা নেন আগে উল্লেখ করা লোকদের দিকে, আর কারণটা সোজাসুজি বলে দেন: তাদের বিপর্যয় আর আত্মীয়তা কাটার জন্যই আল্লাহ লানত করেছেন। এ পাঠে লানত এসেছে আচরণের জবাবে।"
          },
          {
            "en": "Others point it further back. Ibn 'Atiyyah says it refers to the sick of heart already mentioned, the people of 47:20, and ar-Razi says it refers to the hypocrites mentioned earlier. Ibn 'Ashur argues for this. The two deeds alone, he holds, do not bring on the curse or make a person like the deaf; besides, the three verbs are in the past, while 47:22 speaks of something only expected. He compares 47:16, where the same pointing word opens a sentence about sealed hearts.",
            "bn": "অন্যরা ইশারাটা নেন আরও পেছনে। ইবন আতিয়্যাহ বলেন, এর লক্ষ্য আগে উল্লেখ করা রোগগ্রস্ত অন্তরের লোকেরা, অর্থাৎ ৪৭:২০ আয়াতের মানুষগুলো। রাযী বলেন, আগে যে মুনাফিকদের কথা গেছে, তারাই। ইবন আশূর এর পক্ষে যুক্তি দেন। তাঁর মতে শুধু ওই দুই কাজে লানত অবধারিত হয় না, মানুষ বধিরের মতোও হয়ে যায় না। তাছাড়া তিনটি ক্রিয়াই অতীতের, অথচ ৪৭:২২ বলছে এমন কিছুর কথা যা কেবল আশঙ্কা। তিনি ৪৭:১৬ আয়াতের সঙ্গে মিলিয়ে দেখান, সেখানেও মোহর মারা অন্তরের কথা শুরু হয়েছে একই ইশারা দিয়ে।"
          },
          {
            "en": "We leave both readings standing. Yet they meet in practice: Ibn 'Ashur himself ends by calling the two deeds great crimes that believers must keep away from. We add an observation of our own: 13:25 states a curse for people who cut what Allah ordered to be joined and who spread corruption, though it names a third act first, breaking Allah's covenant. Whichever way the word those points, neither deed is made light.",
            "bn": "দুই পাঠই আমরা যেমন আছে তেমন রাখছি। তবে আমলের জায়গায় এসে দুটো মিলে যায়। ইবন আশূর নিজেই শেষে বলেন, কাজ দুটি বড় অপরাধ, মুমিনদের এ থেকে দূরে থাকতেই হবে। এর সঙ্গে আমাদের নিজেদের একটি পর্যবেক্ষণ যোগ করি। আল্লাহ যা জুড়ে রাখতে বলেছেন তা যারা কাটে আর জমিনে বিপর্যয় ছড়ায়, ১৩:২৫ আয়াতে তাদের জন্য লানতের কথা আছে। অবশ্য সেখানে সবার আগে আছে তৃতীয় আরেকটি কাজ, আল্লাহর অঙ্গীকার ভাঙা। ইশারা যেদিকেই হোক, কোনো কাজই হালকা হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From You to Them",
          "bn": "'তোমরা' থেকে 'তারা'"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices a turn in the grammar. Allah said, would you perhaps, and then He said, those are the ones whom Allah has cursed; the speech moved from addressing people to speaking about them in their absence, which he calls a habit of the Arabs. He says no more than that. The observation that follows is ours, not his: the question was put to listeners face to face, while the sentence about the curse is not spoken to anyone's face. Whoever hears the question still has room to answer it well.",
            "bn": "ভাষার একটা মোড় কুরতুবীর চোখে পড়ে। আল্লাহ প্রথমে বললেন, তোমরা কি তবে। তারপর বললেন, ওরাই তারা যাদের আল্লাহ লানত করেছেন। সামনাসামনি সম্বোধন থেকে কথা চলে গেল অনুপস্থিত মানুষের বর্ণনায়। কুরতুবী বলেন, এ হলো আরবদের কথা বলার রীতি। এর বেশি তিনি বলেন না। পরের কথাটা আমাদের নিজেদের পর্যবেক্ষণ, তাঁর নয়: প্রশ্নটা করা হয়েছে শ্রোতার মুখের উপর, কিন্তু লানতের বাক্যটা কারও মুখের উপর বলা হয়নি। যে প্রশ্নটা শুনছে, ভালো জবাব দেওয়ার সুযোগ তার এখনো আছে।"
          },
          {
            "en": "So the limit should be stated early and plainly. This verse describes the people it describes, and the sentence on them is Allah's alone. It licenses nothing against any living person or community, and it gives no one a curse to lay on the dead. It gives no leave to call a neighbour a hypocrite, to tell a relative that Allah has cursed them, or to fasten the words on a ruler or a party, past or present. The only answer a reader can give to the question is their own.",
            "bn": "তাই সীমাটা শুরুতেই সাফ বলে রাখা দরকার। আয়াতটি যাদের কথা বলছে, শুধু তাদেরই বর্ণনা দিচ্ছে, আর তাদের ব্যাপারে রায় একমাত্র আল্লাহর। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, মৃত কাউকে লানত করার অধিকারও কাউকে দেয় না। প্রতিবেশীকে মুনাফিক ডাকার অনুমতি এখানে নেই। কোনো আত্মীয়কে আল্লাহর লানতপ্রাপ্ত বলারও নয়। অতীতের বা আজকের কোনো শাসক বা দলের গায়ে কথাটা সেঁটে দেওয়ারও নয়। প্রশ্নটার জবাব পাঠক দিতে পারেন কেবল নিজের হয়ে।"
          },
          {
            "en": "One more reader should hear something before going on. If you have had to keep away from a relative who hurt you, frightened you or was violent, this article is not a curse on you. The next words are ours, not a commentator's: keeping yourself or your children safe is not the cutting of kin this passage blames, and nothing below asks you to go back to harm. The reflection on 13:25 says the same of a reader who keeps some distance.",
            "bn": "এগোনোর আগে আরেকজন পাঠককে একটা কথা বলা দরকার। যে আত্মীয় আপনাকে কষ্ট দিয়েছে, ভয় দেখিয়েছে বা মারধর করেছে, তার কাছ থেকে যদি আপনাকে দূরে থাকতে হয়, এই লেখা আপনার উপর কোনো লানত নয়। পরের কথাটা আমাদের নিজেদের, কোনো তাফসীরকারের নয়: নিজেকে বা সন্তানদের নিরাপদ রাখা আর এখানে নিন্দা করা আত্মীয়তা কাটা এক জিনিস নয়। নিচের কোনো কথাই আপনাকে ক্ষতির মধ্যে ফিরে যেতে বলে না। যে পাঠক কিছুটা দূরত্ব রাখেন, তাঁর ব্যাপারে ১৩:২৫ আয়াতের আলোচনাতেও একই কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Put at a Distance",
          "bn": "কাছ থেকে দূরে"
        },
        "p": [
          {
            "en": "What does la'anahum mean? The commentators explain it as distance. At-Tabari: He put them far from His mercy. Al-Qurtubi uses two verbs, He drove them off and put them far from His mercy, and Ma'arif al-Qur'an says He has driven them away from it. Ibn 'Atiyyah says simply ab'adahum, He put them far. Ar-Razi allows either: far from Himself, or far from good. As-Sa'di adds the other side of it: put far from His mercy, they drew near to His displeasure.",
            "bn": "লাআনাহুম মানে কী? তাফসীরকারেরা একে বোঝান দূরত্ব দিয়ে। তাবারী: তিনি তাদের নিজের রহমত থেকে দূরে সরিয়ে দিয়েছেন। কুরতুবী দুটি ক্রিয়া আনেন, তাড়িয়ে দিয়েছেন আর রহমত থেকে দূর করে দিয়েছেন। মাআরিফুল কুরআন বলে, রহমত থেকে তাড়িয়ে দিয়েছেন। ইবন আতিয়্যাহ শুধু বলেন আবআদাহুম, তাদের দূর করে দিয়েছেন। রাযী দূরত্বটা দুভাবে ভাবার সুযোগ রাখেন: আল্লাহর নিজের কাছ থেকে দূরে, অথবা কল্যাণ থেকে দূরে। সা'দী অন্য দিকটাও জানান: রহমত থেকে দূরে পড়ে তারা চলে গেছে আল্লাহর অসন্তোষের কাছে।"
          },
          {
            "en": "The next word begins with fa, so, and ties the deafness to that distance. Commentators explain the link in their own ways. Al-Qurtubi says Allah is telling us that on whoever does this His curse has come due, and that He strips him of any benefit from his hearing and sight, until he will not yield to the truth even when he hears it. At-Tantawi looks at the human side: it happened because they turned away from the truth. They left their ears and eyes idle, doing no pondering or reflecting, and so became like people who had lost those senses.",
            "bn": "পরের শব্দের শুরুতে আছে 'ফা', অর্থাৎ ফলে। দূরত্বের সঙ্গে বধিরতা এভাবেই জুড়ে যায়। সম্পর্কটা তাফসীরকারেরা যে যার মতো করে বোঝান। কুরতুবী বলেন, আল্লাহ জানাচ্ছেন, যে এ কাজ করে তার উপর তাঁর লানত সাব্যস্ত হয়ে যায়। নিজের শোনা ও দেখা থেকে উপকার নেওয়ার ক্ষমতা তিনি তার কাছ থেকে তুলে নেন, শেষে সত্য শুনলেও সে আর তা মানে না। তানতাবী দেখেন মানুষের দিকটা: এমন হয়েছে তারা সত্য থেকে মুখ ফিরিয়েছিল বলে। চিন্তাভাবনার কাজ থেকে তারা কান আর চোখকে ছুটি দিয়েছিল, তাই হয়ে গেল ইন্দ্রিয় হারানো মানুষের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Ears That Still Work",
          "bn": "কান আছে, শোনা নেই"
        },
        "p": [
          {
            "en": "None of the commentators read here takes the deafness as silence in the ear. At-Tabari says Allah stripped them of understanding what they hear with their ears of His admonitions in the revelation. Notice that the hearing remains in his sentence; what has gone is the grasp of it. Ibn 'Ashur says the deafness is borrowed as an image for drawing no benefit from what was heard, and he names what was being heard: the verses of the Qur'an and the admonitions of the Prophet ﷺ. Al-Baghawi needs only two words: from the truth.",
            "bn": "এখানে পড়া কোনো তাফসীরকারই বধিরতা বলতে কানে শব্দ না পৌঁছানো বোঝেননি। তাবারী বলেন, ওহীর মধ্যে আল্লাহর যেসব উপদেশ তারা কান দিয়ে শোনে, তা বোঝার শক্তি তিনি কেড়ে নিয়েছেন। খেয়াল করুন, তাঁর বাক্যে শোনাটা রয়ে গেছে, গেছে শুধু বুঝটা। ইবন আশূর বলেন, শোনা কথা থেকে কোনো ফায়দা না নেওয়াকেই এখানে রূপক করে বধিরতা বলা হয়েছে। কী শোনা হচ্ছিল তা-ও তিনি জানান: কুরআনের আয়াত আর নবী ﷺ-এর নসিহত। বাগাভীর লাগে মাত্র দুটি শব্দ: সত্যের ব্যাপারে।"
          },
          {
            "en": "As-Sa'di draws the finest line here. They have ears, he says, but the ears do not listen with the hearing of submission and acceptance; they listen only with a hearing by which Allah's proof stands against them. So there are two kinds of hearing in his comment. A hearer may yield, or may only lose the excuse of never having been told.",
            "bn": "সবচেয়ে সূক্ষ্ম পার্থক্যটা টানেন সা'দী। তিনি বলেন, তাদের কান আছে, কিন্তু সে কান মেনে নেওয়ার আর কবুল করার শোনা শোনে না। শোনে কেবল এমনভাবে, যাতে তাদের বিরুদ্ধে আল্লাহর প্রমাণ দাঁড়িয়ে যায়। তাঁর কথায় তাহলে শোনা দুই রকম। কেউ শুনে মাথা নত করে। কেউ শুধু এ অজুহাতটা হারায় যে তাকে কেউ জানায়নি।"
          },
          {
            "en": "On the eyes, the glosses move inward. At-Tabari explains blinded their sight as: He stripped them of their minds, so they do not make out Allah's proofs or take a reminder from the lessons and evidences they see. Al-Qurtubi glosses their sight as their hearts, blinded to what is good. As-Sa'di keeps to the word eyes: they have them, but do not see lessons and signs with them, nor turn them towards proofs. On every account the loss is inward.",
            "bn": "চোখের কথায় এসে ব্যাখ্যাগুলো ভেতরের দিকে যায়। 'দৃষ্টি অন্ধ করেছেন' কথার অর্থ তাবারী করেন: তিনি তাদের বিবেকবুদ্ধি কেড়ে নিয়েছেন। তাই আল্লাহর প্রমাণ তাদের কাছে স্পষ্ট হয় না, চোখে দেখা শিক্ষা আর নিদর্শন থেকেও তারা উপদেশ নেয় না। কুরতুবীর কাছে দৃষ্টি মানে এখানে অন্তর, যা কল্যাণের ব্যাপারে অন্ধ। সা'দী চোখের কথাই রাখেন: চোখ আছে, কিন্তু তা দিয়ে তারা শিক্ষা ও নিদর্শন দেখে না, প্রমাণের দিকে ফিরেও তাকায় না। সব ব্যাখ্যাতেই ক্ষতিটা ভেতরের।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Named, Ears Left Out",
          "bn": "চোখের নাম আছে, কানের নেই"
        },
        "p": [
          {
            "en": "The two halves of the sentence are not built alike. It says He made them deaf, without mentioning ears, but it says He blinded their sight, naming the organ. Ar-Razi explains that the eye is the very instrument of seeing, so that if it is damaged there is no sight, while a person whose outer ear is cut may still hear. He adds that where the Qur'an does name the ears, as in 41:5 and 31:7, it uses a milder word, waqr, a heaviness, which he ranks below deafness.",
            "bn": "বাক্যের দুই অংশ এক ছাঁচে গড়া নয়। বলা হয়েছে তিনি তাদের বধির করেছেন, কানের নাম নেই। অথচ বলা হয়েছে তিনি তাদের দৃষ্টি অন্ধ করেছেন, সেখানে অঙ্গের নাম আছে। রাযীর ব্যাখ্যা: চোখ হলো দেখার আসল যন্ত্র, তা নষ্ট হলে দেখা আর থাকে না। কিন্তু বাইরের কান কাটা গেলেও মানুষ শুনতে পারে। তিনি আরও বলেন, কুরআন যেখানে কানের নাম নেয়, যেমন ৪১:৫ ও ৩১:৭ আয়াতে, সেখানে শব্দটা হালকা: ওয়াকর, অর্থাৎ ভার। তাঁর হিসাবে তা বধিরতার চেয়ে কম।"
          },
          {
            "en": "Ibn 'Ashur gives a different reason, drawn from how people spoke. It was common, he says, to say that Allah blinded someone's sight and to mean by it that He did not guide him, and that is why the phrase takes this shape. On his account the wording is about guidance, not eyesight. The two reasons need not compete.",
            "bn": "ইবন আশূরের কারণটা আলাদা, তা এসেছে মানুষের কথা বলার ধরন থেকে। তিনি বলেন, 'আল্লাহ তার দৃষ্টি অন্ধ করেছেন' কথাটা লোকে প্রায়ই বলত, আর বোঝাত যে আল্লাহ তাকে হিদায়াত দেননি। বাক্যটি এ রূপ নিয়েছে সে কারণেই। তাঁর ব্যাখ্যায় কথাটা হিদায়াত নিয়ে, চোখের দৃষ্টি নিয়ে নয়। দুই কারণ পাশাপাশি থাকতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Said of Any Disability",
          "bn": "শারীরিক অক্ষমতার কথা নয়"
        },
        "p": [
          {
            "en": "A reader who is deaf or blind is not meant by this verse, and no lack of hearing or sight is a sign of Allah's displeasure. The commentators read the words as an image. Ibn 'Atiyyah calls them a metaphor for not listening, as though these people were blind and deaf, and at-Tantawi also makes it a comparison. The Qur'an says in 22:46 that it is not the eyes that go blind but the hearts within the breasts. What is blamed here is turning from the truth, not how anyone's ears or eyes work.",
            "bn": "যে পাঠক কানে শোনেন না বা চোখে দেখেন না, এ আয়াত তাঁর কথা বলছে না। শোনা বা দেখার শক্তি না থাকা আল্লাহর অসন্তোষের কোনো আলামতও নয়। তাফসীরকারেরা কথাগুলোকে রূপক হিসেবে পড়েন। ইবন আতিয়্যাহ বলেন, এ হলো না শোনার রূপক, যেন এ লোকেরা অন্ধ আর বধির। তানতাবীও একে তুলনা হিসেবেই দেখান। ২২:৪৬ আয়াতে কুরআন বলে, চোখ অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের অন্তর। এখানে নিন্দা করা হয়েছে সত্য থেকে মুখ ফেরানোকে। কার কান বা চোখ কেমন কাজ করে, তা নিয়ে কোনো নিন্দা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy in the Womb's Name",
          "bn": "রেহেমের নামে রহমত"
        },
        "p": [
          {
            "en": "Ibn Kathir draws from this verse a prohibition of corruption in general and of cutting kin in particular, and then says that Allah commanded the opposite: setting things right on earth, and joining kin through kindness in speech, in deeds and in giving. Then he lists hadiths. One of them reaches back to the meaning of the curse. He brings it from Ahmad, and notes that Abu Dawud and at-Tirmidhi also record it. It is a general narration about kinship and does not mention 47:23.",
            "bn": "এ আয়াত থেকে ইবন কাসীর বের করেন সাধারণভাবে বিপর্যয়ের নিষেধ আর বিশেষভাবে আত্মীয়তা কাটার নিষেধ। তারপর বলেন, আল্লাহ বরং উল্টোটার আদেশ দিয়েছেন: জমিনে সংশোধন, আর কথায়, কাজে ও দানে ভালো আচরণ করে আত্মীয়তা জুড়ে রাখা। এরপর তিনি অনেক হাদীস আনেন। তার একটি লানতের অর্থকে আবার মনে করিয়ে দেয়। তিনি তা আনেন আহমাদ থেকে, আর জানান আবু দাউদ ও তিরমিযীও তা বর্ণনা করেছেন। হাদীসটি আত্মীয়তা নিয়ে সাধারণ বর্ণনা, তাতে ৪৭:২৩ আয়াতের উল্লেখ নেই।"
          },
          {
            "en": "In at-Tirmidhi (1907), 'Abd ar-Rahman ibn 'Awf (RA), visiting a sick man, says he heard the Messenger of Allah ﷺ say: \"Allah, Most Blessed and Most High, said: 'I am Allah, and I am Ar-Rahman. I created the Rahim(womb), and named it after My Name. So whoever keeps good relations with it, I keep good relation with him, and whoever severs it, I am finished with him.'\" At-Tirmidhi calls this narration of Sufyan from az-Zuhri sahih. The last verb in the Arabic, batattuhu, means: I cut him off.",
            "bn": "তিরমিযীতে (১৯০৭) আছে, আবদুর রহমান ইবন আওফ (রাঃ) এক অসুস্থ ব্যক্তিকে দেখতে গিয়ে বলেন, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: \"বরকতময় ও সুমহান আল্লাহ বলেছেন: আমি আল্লাহ, আর আমি রহমান। আমি রেহেম (আত্মীয়তার বন্ধন) সৃষ্টি করেছি এবং আমার নাম থেকে তার নাম বের করেছি। যে তা জুড়ে রাখে, আমি তাকে জুড়ে রাখি। আর যে তা কাটে, আমি তাকে কেটে দিই।\" (আমাদের অনুবাদ) যুহরী থেকে সুফিয়ানের এই বর্ণনাকে তিরমিযী সহীহ বলেছেন। আরবির শেষ ক্রিয়াটি হলো বাতাত্তুহু, অর্থাৎ আমি তাকে কেটে দিই।"
          },
          {
            "en": "Set beside the verse, and this is our own reflection, the hadith shows why cutting kin and losing mercy belong together. The commentators said that the curse is being put far from mercy. Here kinship carries a name taken from Ar-Rahman, the All-Merciful, so to cut that tie for no cause is to step away from mercy. Keeping safe from someone who does harm is another matter. The reflection on 47:22 tells of the womb's own plea for refuge, and the reflection on 90:17 has another narration on its name.",
            "bn": "আয়াতের পাশে রাখলে হাদীসটি দেখিয়ে দেয়, আত্মীয়তা কাটা আর রহমত হারানো কেন একসঙ্গে আসে। এ আমাদের নিজেদের ভাবনা। তাফসীরকারেরা বলেছেন, লানত মানে রহমত থেকে দূরে পড়া। আর এখানে আত্মীয়তার নামটাই নেওয়া রহমান নাম থেকে। তাই বিনা কারণে সে বন্ধন কাটা মানে রহমত থেকে সরে আসা। যে ক্ষতি করে তার কাছ থেকে নিরাপদে থাকা আলাদা ব্যাপার। রেহেমের নিজের আশ্রয় চাওয়ার কথা আছে ৪৭:২২ আয়াতের আলোচনায়, আর তার নাম নিয়ে আরেকটি বর্ণনা আছে ৯০:১৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse Without an Address",
          "bn": "লানত আছে, নামধাম নেই"
        },
        "p": [
          {
            "en": "The verse names no one. Ma'arif al-Qur'an takes up here whether a particular person may be cursed. It records differing answers, and gives as the view of the majority that no particular person may be cursed unless it is known for certain that he died in disbelief. The reflection on 2:161 sets out the wider debate, and reminds us that no one can know such an end until a life has closed. Our own conclusion: no name, living or dead, is ours to write beside this verse.",
            "bn": "আয়াতে কারও নাম নেই। নির্দিষ্ট কোনো মানুষকে লানত করা যায় কি না, মাআরিফুল কুরআন সে প্রশ্ন এখানে তোলে। সেখানে ভিন্ন ভিন্ন জবাব আছে। অধিকাংশের মত হিসেবে বলা হয়েছে: কেউ কুফরের উপর মারা গেছে বলে নিশ্চিত জানা না থাকলে নির্দিষ্ট করে তাকে লানত করা জায়েজ নয়। বড় আলোচনাটা আছে ২:১৬১ আয়াতের আলোচনায়। সেখানে মনে করিয়ে দেওয়া হয়েছে, জীবন শেষ হওয়ার আগে কারও এমন পরিণতি জানা সম্ভব নয়। আমাদের নিজেদের সিদ্ধান্ত: জীবিত বা মৃত, কারও নামই এ আয়াতের পাশে লেখার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Question Is Open",
          "bn": "প্রশ্নটা যতক্ষণ খোলা"
        },
        "p": [
          {
            "en": "Is such a deafness final? The commentaries read here do not say so at this verse. We set two other passages beside it ourselves. In 5:71 another people went blind and deaf, and then Allah turned to them, though many of them went blind and deaf again. In 2:159 and 2:160 a curse is followed at once by an exception for those who repent, put things right and make the truth plain. So whoever is frightened by these words can still turn back: the door of repentance is open. The next verse, 47:24, asks about locks upon hearts, and its reflection takes up the hope that Allah opens them.",
            "bn": "এমন বধিরতা কি চিরদিনের? এখানে পড়া তাফসীরগুলো এ আয়াতে এমন কথা বলে না। পাশে আরও দুটি জায়গা রাখছি আমরা নিজেরাই। ৫:৭১ আয়াতে আরেক দল মানুষ অন্ধ ও বধির হয়েছিল, তারপর আল্লাহ তাদের দিকে ফিরলেন, যদিও তাদের অনেকে আবার অন্ধ ও বধির হয়ে যায়। আর ২:১৫৯ ও ২:১৬০ আয়াতে লানতের ঠিক পরেই বাদ রাখা হয়েছে তাদের, যারা তওবা করে, নিজেদের শুধরে নেয় আর সত্য স্পষ্ট করে বলে। তাই এ কথাগুলো শুনে যিনি ভয় পাচ্ছেন, তিনি এখনো ফিরতে পারেন: তওবার দরজা খোলা। পরের আয়াত ৪৭:২৪ প্রশ্ন করে অন্তরের উপর তালা নিয়ে। আল্লাহ সে তালা খুলে দেবেন, সেই আশার কথা আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "So the verse can be carried home as a way of listening. As-Sa'di's two kinds of hearing give a test for any reminder: after the sound stopped, did anything in me yield? At-Tabari's lessons that are seen and not taken give another: what passed in front of me today that I looked at and left? And the womb's name gives a third. If there is a relative I can safely greet, a short message sent today is a small step towards mercy, and nobody else needs to hear about it.",
            "bn": "আয়াতটিকে তাহলে ঘরে নিয়ে যাওয়া যায় শোনার এক অভ্যাস হিসেবে। সা'দীর দুই রকম শোনা যেকোনো নসিহতের পর নিজেকে যাচাই করতে শেখায়: শব্দ থামার পর আমার ভেতরে কিছু কি নত হলো? তাবারীর কথা থেকে আসে আরেক প্রশ্ন, কারণ শিক্ষা চোখে দেখেও না নেওয়া যায়: আজ সামনে দিয়ে কী গেল, যা দেখলাম আর ফেলে এলাম? রেহেমের নাম থেকে আসে তৃতীয়টি। যে আত্মীয়কে নিরাপদে সালাম দেওয়া যায়, আজ তাঁকে ছোট একটা বার্তা পাঠানো মানে রহমতের দিকে এক কদম এগোনো। আর কারও তা জানার দরকার নেই।"
          }
        ]
      }
    ]
  },
  "47:24": {
    "sections": [
      {
        "h": {
          "en": "After the Deaf and the Blind",
          "bn": "বধির আর অন্ধের পরে"
        },
        "p": [
          {
            "en": "Afala yatadabbaruna al-Qur'ana am 'ala qulubin aqfaluha: then do they not ponder the Qur'an, or are there locks upon hearts? The verse does not say who they are; the verses before it do. In 47:20, when a surah mentioning fighting is sent down, those in whose hearts is disease look at the Prophet ﷺ like someone fainting at death. 47:22 asks whether, if they turned away, they would spread corruption in the land and sever their ties of kinship, and 47:23 answers: those are the ones Allah has cursed, so He made them deaf and blinded their sight.",
            "bn": "আফালা ইয়াতাদাব্বারূনাল কুরআনা আম আলা কুলূবিন আকফালুহা: তারা কি কুরআন নিয়ে গভীরভাবে ভাবে না, নাকি অন্তরগুলোর উপর তালা লাগানো? 'তারা' কারা, আয়াতটি নিজে তা বলে না। সেটা বলে দেয় আগের আয়াতগুলো। ৪৭:২০ আয়াতে যুদ্ধের কথা আছে এমন সূরা নাযিল হলে যাদের অন্তরে রোগ, তারা নবী ﷺ-এর দিকে তাকায় মৃত্যুর ভয়ে বেহুঁশ মানুষের মতো। ৪৭:২২ আয়াত প্রশ্ন করে, মুখ ফিরিয়ে নিলে তোমরা কি দেশে বিপর্যয় ছড়াবে আর আত্মীয়তার বন্ধন ছিঁড়বে? ৪৭:২৩ আয়াত জবাব দেয়: এরাই তারা, যাদের উপর আল্লাহ লানত করেছেন, ফলে তিনি তাদের বধির করেছেন আর তাদের দৃষ্টি অন্ধ করে দিয়েছেন।"
          },
          {
            "en": "Earlier still, 47:16 describes listeners who sit with the Prophet ﷺ and, on leaving, ask those given knowledge what he said just now; the verse calls them the ones whose hearts Allah has sealed. So when 47:24 asks its question, its subject is already in view. At-Tabari names them: ha'ula'i al-munafiqun, these hypocrites, and the Muyassar uses the same words. After the verse, 47:25 turns to those who turned back after guidance had become clear to them; the abridged English Ibn Kathir explains that they left faith for disbelief, that Shaytan made it look fair to them, and that he deceived them.",
            "bn": "তারও আগে ৪৭:১৬ আয়াতে এমন শ্রোতাদের কথা আছে, যারা নবী ﷺ-এর কাছে বসে শোনে, আর বেরিয়ে গিয়ে জ্ঞানপ্রাপ্তদের জিজ্ঞেস করে, তিনি এইমাত্র কী বললেন? আয়াতটি বলে, এদের অন্তরে আল্লাহ মোহর মেরে দিয়েছেন। কাজেই ৪৭:২৪ আয়াত যখন প্রশ্নটি তোলে, কাদের নিয়ে প্রশ্ন তা আগেই স্পষ্ট। তাবারী সরাসরি নাম ধরে বলেন: হাউলাইল মুনাফিকূন, এই মুনাফিকরা। মুয়াসসারও ঠিক একই শব্দ ব্যবহার করে। পরের ৪৭:২৫ আয়াতে আসে তাদের কথা, যারা হিদায়াত স্পষ্ট হওয়ার পরও পিছনে ফিরে গেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ব্যাখ্যা করে, তারা ঈমান ছেড়ে কুফরে ফিরে গিয়েছিল, শয়তান কাজটাকে তাদের চোখে সুন্দর করে দেখিয়েছিল আর তাদের ধোঁকা দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Group, Then a Description",
          "bn": "একটি দল, তারপর একটি স্বভাব"
        },
        "p": [
          {
            "en": "Not every commentator frames the addressee the same way. As-Sa'di calls them ha'ula'i al-mu'ridun li-kitabillah, these who turn away from the Book of Allah, describing them by what they do rather than by the party they belong to. Ibn Kathir opens by reading the verse as Allah commanding that the Qur'an be pondered and understood, and forbidding people to turn away from it. So one verse carries two things at once: a rebuke aimed at a particular group, and a command whose reach is wider than that group.",
            "bn": "সম্বোধিত লোকদের সব তাফসীরকার একভাবে চিহ্নিত করেন না। সা'দী তাদের বলেন হাউলাইল মু'রিদূনা লিকিতাবিল্লাহ, আল্লাহর কিতাব থেকে মুখ ফিরিয়ে নেওয়া এই লোকেরা। অর্থাৎ তিনি তাদের চেনান কাজ দিয়ে, কোন দলের লোক তা দিয়ে নয়। ইবন কাসীর শুরুতেই আয়াতটিকে পড়েন আল্লাহর আদেশ হিসেবে: কুরআন নিয়ে ভাবো, তা বোঝো, আর তা থেকে মুখ ফিরিয়ে নিয়ো না। ফলে একটি আয়াতে দুটি জিনিস একসঙ্গে আছে। একদিকে একটি নির্দিষ্ট দলের প্রতি তিরস্কার, অন্যদিকে এমন এক আদেশ, যার নাগাল সেই দলের চেয়ে অনেক বড়।"
          },
          {
            "en": "Al-Qurtubi finds the widening in the grammar. The verse says 'ala qulubin, upon hearts, not 'ala qulubihim, upon their hearts. Had it said their hearts, he explains, no one else's heart would have entered the sentence; the meaning is upon the hearts of these and of whoever has the same description, their locks. The suffix in aqfaluha keeps the locks attached to those hearts, and the indefinite noun extends them to anyone who fits. The abridged English Ibn Kathir puts it as locks upon some hearts. Neither reading makes every heart a locked one.",
            "bn": "কুরতুবী এই প্রসারতা খুঁজে পান ব্যাকরণে। আয়াতে আছে আলা কুলূবিন, অন্তরগুলোর উপর; আলা কুলূবিহিম, তাদের অন্তরের উপর, নয়। তিনি ব্যাখ্যা করেন, 'তাদের অন্তর' বললে আর কারও অন্তর এ বাক্যে ঢুকত না। অর্থ দাঁড়ায়: এদের অন্তর এবং এই একই স্বভাবের যে কারও অন্তরের উপর তাদের তালা। আকফালুহা শব্দের শেষের সর্বনাম তালাগুলোকে ওই অন্তরের সঙ্গেই বেঁধে রাখে, আর অনির্দিষ্ট বিশেষ্যটি তা ছড়িয়ে দেয় এই বর্ণনায় যে-ই পড়ে তার দিকে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, কিছু অন্তরের উপর তালা আছে। কোনো ব্যাখ্যাই প্রতিটি অন্তরকে তালাবদ্ধ বলে না।"
          },
          {
            "en": "Because the passage names a condemned group, this must be said plainly: the verse describes the hypocrites it describes, people the text itself says Allah cursed, and it licenses nothing against any living person or community. Al-Qurtubi's widening runs to a description, and a description is something a reader checks against himself, not a label to fasten on a neighbour. The question was first asked about them. Whoever reads it now is asked it too, about his own heart.",
            "bn": "অংশটি যেহেতু একটি নিন্দিত দলের কথা বলে, তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই মুনাফিকদেরই বর্ণনা দেয়, যাদের কথা এখানে আছে এবং যাদের উপর আল্লাহর লানতের কথা আয়াত নিজেই বলেছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। কুরতুবীর প্রসারতা পৌঁছায় একটি স্বভাব পর্যন্ত। আর স্বভাব এমন জিনিস, যা পাঠক মিলিয়ে দেখবে নিজের সঙ্গে, প্রতিবেশীর গায়ে সাঁটার লেবেল হিসেবে নয়। প্রশ্নটি প্রথমে তোলা হয়েছিল তাদের নিয়ে। আজ যে পড়ছে, তাকেও একই প্রশ্ন করা হচ্ছে, তার নিজের অন্তর নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Pondering Would Have Yielded",
          "bn": "ভাবলে কী পাওয়া যেত"
        },
        "p": [
          {
            "en": "At-Tabari spells out what they were failing to ponder: the admonitions, mawa'iz, with which Allah warns them in the verses of the Qur'an He sent down to His Prophet ﷺ, and the proofs, hujaj, He made clear in His revelation. Had they thought on these, he says, they would have known by them the error of what they persist in. Pondering, in his paraphrase, ends in a verdict on oneself. Al-Qurtubi glosses yatadabbaruna as yatafahhamunahu, they work to understand it, and so would come to know what Allah has prepared for those who did not turn away from Islam.",
            "bn": "কী নিয়ে তারা ভাবছিল না, তাবারী তা খুলে বলেন। প্রথমত মাওয়াইয, অর্থাৎ সেই উপদেশ, যা দিয়ে আল্লাহ নবী ﷺ-এর উপর নাযিল করা কুরআনের আয়াতে তাদের সাবধান করেন। দ্বিতীয়ত হুজাজ, অর্থাৎ সেই প্রমাণ, যা তিনি তাঁর ওহিতে স্পষ্ট করে দিয়েছেন। তাবারী বলেন, এগুলো নিয়ে ভাবলে তারা বুঝতে পারত, যে পথে তারা অটল হয়ে আছে তা ভুল। তাঁর ব্যাখ্যায় ভাবনার শেষ গন্তব্য তাই নিজের সম্পর্কে একটা রায়। কুরতুবী ইয়াতাদাব্বারূন শব্দের অর্থ করেন ইয়াতাফাহহামূনাহু, অর্থাৎ বোঝার চেষ্টা করে। তাহলে তারা জানতে পারত, ইসলাম থেকে যারা মুখ ফেরায়নি, তাদের জন্য আল্লাহ কী তৈরি করে রেখেছেন।"
          },
          {
            "en": "As-Sa'di frames the verse as an appeal, why do they not ponder it as it deserves, and then lists what pondering would have done for them. It would have pointed them to every good and warned them from every evil; filled their hearts with faith and certainty; brought them to the highest aims; shown them the road to Allah and His Garden, what completes that road and what spoils it, and the road to punishment and how to guard against it; made their Lord known to them, with His names, attributes and kindness; and stirred longing for His reward and dread of His punishment.",
            "bn": "সা'দী আয়াতটিকে পড়েন একটা আক্ষেপ হিসেবে: যেভাবে ভাবা উচিত, সেভাবে তারা কেন ভাবে না? তারপর তিনি গুনে গুনে বলেন, ভাবলে কী হতো। কুরআন তাদের সব কল্যাণের পথ দেখাত, সব অনিষ্ট থেকে সাবধান করত। অন্তর ভরে দিত ঈমান আর ইয়াকীনে। পৌঁছে দিত সবচেয়ে উঁচু লক্ষ্যে। দেখিয়ে দিত আল্লাহ ও তাঁর জান্নাতের পথ, কিসে সে পথ পূর্ণ হয় আর কিসে নষ্ট হয়। দেখিয়ে দিত আযাবের পথও, আর তা থেকে বাঁচার উপায়। তাদের রবকে চিনিয়ে দিত, তাঁর নাম, গুণ আর অনুগ্রহসহ। আর তাঁর পুরস্কারের জন্য আকাঙ্ক্ষা ও তাঁর শাস্তির ভয় জাগিয়ে দিত।"
          },
          {
            "en": "At-Tabari then quotes Qatadah, who swears to it: by Allah, they would find in the Qur'an a restraint, zajir, from disobeying Allah, if the people pondered it and understood it; but they took hold of the ambiguous, al-mutashabih, and perished at that. Qatadah's line names a second failure beside not reading at all: reading selectively, fastening on what can be bent and passing over what restrains.",
            "bn": "এরপর তাবারী কাতাদার কথা আনেন, যিনি কসম করে বলেন: আল্লাহর কসম, লোকেরা যদি কুরআন নিয়ে ভাবত আর তা বুঝত, তবে এর মধ্যে আল্লাহর নাফরমানি থেকে ফিরিয়ে রাখার মতো যাজির, অর্থাৎ বাধা, খুঁজে পেত। কিন্তু তারা আঁকড়ে ধরেছিল মুতাশাবিহ, অর্থাৎ অস্পষ্ট অংশগুলো, আর তাতেই ধ্বংস হয়েছিল। কাতাদার কথায় একেবারে না পড়ার পাশাপাশি দ্বিতীয় আরেকটা ব্যর্থতা ধরা পড়ে: বেছে বেছে পড়া। যা বাঁকানো যায় তা ধরে রাখা, আর যা থামিয়ে দেয় তা পাশ কাটিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Or, Read as Rather",
          "bn": "'নাকি' যখন 'বরং'"
        },
        "p": [
          {
            "en": "The hinge of the verse is am, or. Several commentators read it as bal, rather, which turns the second half from an alternative into an answer. Ibn Kathir paraphrases: rather, there are locks upon hearts, so they are sealed shut and nothing of its meanings gets through to them. Al-Baghawi states it as a note on the sentence, am here in the sense of bal, and adds that such hearts do not grasp the Qur'an's admonitions and rulings. Al-Qurtubi's paraphrase also opens with bal, and the Muyassar writes: rather, these hearts are shut, and nothing of this Qur'an reaches them.",
            "bn": "আয়াতের কবজা হলো আম শব্দটি, অর্থাৎ 'নাকি'। কয়েকজন তাফসীরকার একে পড়েন বাল, অর্থাৎ 'বরং' অর্থে। তাতে দ্বিতীয় অংশটা আর বিকল্প থাকে না, হয়ে যায় জবাব। ইবন কাসীরের ভাষায়: বরং অন্তরগুলোর উপর তালা আছে, ফলে সেগুলো এঁটে বন্ধ, কুরআনের কোনো অর্থই সেখানে পৌঁছায় না। বাগাভী বাক্যের উপর টীকা হিসেবে বলেন, আম এখানে বাল অর্থে। তিনি যোগ করেন, এমন অন্তর কুরআনের উপদেশ আর বিধান বোঝে না। কুরতুবীর ব্যাখ্যাও শুরু হয় বাল দিয়ে। আর মুয়াসসার লেখে: বরং এই অন্তরগুলো বন্ধ, এই কুরআনের কিছুই সেখানে পৌঁছায় না।"
          },
          {
            "en": "At-Tabari's paraphrase keeps the question: or has Allah locked their hearts, so that they do not understand the admonitions and lessons He sent down in His Book? As-Sa'di, too, ends his gloss with a question, has it been bolted shut upon the evil in it, so that no good ever enters? and answers it himself: this is what is actually the case. Whether the second half is read as an answer or as a question, every fetched commentator arrives at the same place: the locks are there.",
            "bn": "তাবারীর ব্যাখ্যা অবশ্য প্রশ্নের রূপটাই রেখে দেয়: নাকি আল্লাহ তাদের অন্তরে তালা মেরে দিয়েছেন, ফলে তিনি তাঁর কিতাবে যে উপদেশ আর শিক্ষা নাযিল করেছেন তা তারা বোঝে না? সা'দীও তাঁর ব্যাখ্যা শেষ করেন একটা প্রশ্নে: ভেতরের অনিষ্টসহ কি অন্তরটা এঁটে বন্ধ করা হয়েছে, যাতে কোনো কল্যাণ আর কখনো ঢুকতে না পারে? তারপর নিজেই জবাব দেন: বাস্তবে এটাই ঘটেছে। দ্বিতীয় অংশকে জবাব ধরা হোক বা প্রশ্ন, যে তাফসীরগুলো দেখা হয়েছে তার সবগুলো একই জায়গায় পৌঁছায়: তালা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Dried Wood",
          "bn": "শুকনো কাঠের নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes to the word itself. The root of qafl, he says, is dryness and hardness: what has dried out on a tree is called qafl, and so is qafil. He cites al-Qushayri and al-Jawhari for the expression aqfalahu al-sawm, the fast dried him out. From the lexicon he draws the sense of the verse: the locks point to a heart closed up and empty of faith. Faith does not enter those hearts and disbelief does not leave them, because, he says, Allah has set a seal upon their hearts.",
            "bn": "কুরতুবী সরাসরি শব্দটির কাছে যান। তিনি বলেন, কাফল শব্দের মূলে আছে শুষ্কতা আর কাঠিন্য। গাছের যে অংশ শুকিয়ে যায়, তাকে বলা হয় কাফল, কাফীলও। কুশাইরী ও জাওহারীর সূত্রে তিনি একটি বাক্য আনেন: আকফালাহুস সাওম, রোযা তাকে শুকিয়ে দিয়েছে। শব্দের এই অর্থ থেকে তিনি আয়াতের মর্ম টানেন। তালা বলতে এখানে বোঝানো হয়েছে এমন অন্তর, যা বন্ধ হয়ে গেছে আর ঈমান থেকে খালি। সে অন্তরে ঈমান ঢোকে না, কুফরও বের হয় না। কারণ, তাঁর ভাষায়, আল্লাহ তাদের অন্তরে মোহর মেরে দিয়েছেন।"
          },
          {
            "en": "He reads the locks as fastened by Allah: aqfal aqfalaha Allah 'alayhim, locks that Allah locked upon them, so that they do not understand. At-Tabari's paraphrase says the same with a verb: or has Allah locked their hearts. In the passage itself the lock comes last, not first: listening without taking in, in 47:16; turning away, in 47:22; the curse with deafness and blindness, in 47:23; and only then the lock, in 47:24.",
            "bn": "তাঁর পাঠে তালাগুলো আল্লাহর লাগানো: আকফালুন আকফালাহাল্লাহু আলাইহিম, অর্থাৎ এমন তালা, যা আল্লাহ তাদের উপর লাগিয়েছেন, ফলে তারা বোঝে না। তাবারীর ব্যাখ্যাও একটি ক্রিয়া দিয়ে একই কথা বলে: নাকি আল্লাহ তাদের অন্তরে তালা মেরেছেন। লক্ষ করার মতো বিষয়, এই অংশে তালার কথা আসে সবার শেষে। ৪৭:১৬ আয়াতে শুনেও না নেওয়া, ৪৭:২২ আয়াতে মুখ ফিরিয়ে নেওয়া, ৪৭:২৩ আয়াতে লানত আর সঙ্গে বধিরতা ও অন্ধত্ব। তারপরই কেবল ৪৭:২৪ আয়াতে তালা।"
          },
          {
            "en": "As-Sa'di words the closure carefully: it has been locked upon what is in it of evil. The lock keeps the evil in as surely as it keeps the good out, which matches al-Qurtubi's pairing of faith that cannot enter and disbelief that cannot leave. Ma'arif al-Qur'an treats the phrase as equal in meaning to khatm and tab', the sealing named in other verses, describing disbelievers who refuse to use their hearts to understand the truth until, as a natural consequence, the capacity to tell right from wrong wastes away. It names the main cause bluntly: committing sins carelessly, all the time.",
            "bn": "সা'দী বন্ধ হওয়ার কথাটা বলেন খুব মেপে: ভেতরে যে অনিষ্ট আছে, তার উপরেই তালা মারা হয়েছে। তালা যেমন কল্যাণকে বাইরে রাখে, তেমনি অনিষ্টকে ভেতরে আটকে রাখে। কুরতুবীর জোড়া কথার সঙ্গে এটা মিলে যায়: ঈমান ঢুকতে পারে না, কুফর বেরোতে পারে না। মাআরিফুল কুরআন এই বাক্যাংশকে অন্য আয়াতের খাতম ও তাব', অর্থাৎ মোহর মারার সমার্থক ধরে। সেখানে বর্ণনা আছে এমন কাফিরদের, যারা সত্য বোঝার কাজে অন্তরকে লাগাতে রাজি হয় না। স্বাভাবিক পরিণতিতে একসময় তাদের ভালো-মন্দ চেনার ক্ষমতাই শুকিয়ে যায়। এর প্রধান কারণও মাআরিফ সোজাসুজি বলে দেয়: বেপরোয়াভাবে অনবরত গুনাহ করে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Eyes, Two Within",
          "bn": "চার চোখ, দুটি ভেতরে"
        },
        "p": [
          {
            "en": "At-Tabari records, through more than one chain, a saying of Khalid ibn Ma'dan that he places under this verse. Every human being, Khalid said, has four eyes: two in his head for his worldly life and what keeps his livelihood in order, and two in his heart for his religion and for the unseen that Allah has promised. When Allah wills good for a servant, the two eyes in his heart see. When He wills otherwise, He blots them out. That, Khalid said, is His saying: or are there locks upon hearts.",
            "bn": "তাবারী একাধিক সনদে খালিদ ইবন মা'দানের একটি কথা বর্ণনা করেন এবং তা এই আয়াতের অধীনে রাখেন। খালিদ বলেন, প্রত্যেক মানুষের চারটি চোখ। দুটি তার মাথায়, দুনিয়ার কাজ আর জীবিকা ঠিক রাখার জন্য। আর দুটি তার অন্তরে, দ্বীনের জন্য এবং আল্লাহ যে গায়েবের ওয়াদা দিয়েছেন তার জন্য। আল্লাহ কোনো বান্দার কল্যাণ চাইলে তার অন্তরের চোখ দুটো দেখতে পায়। অন্য কিছু চাইলে তিনি সে দুটোকে মুছে দেন। খালিদ বলেন, এটাই আল্লাহর বাণী: নাকি অন্তরগুলোর উপর তালা লাগানো।"
          },
          {
            "en": "Another chain adds an image: there is no one without a devil lodged along the vertebrae of his back, its neck bent over his neck, its mouth gaping toward the fruit of his heart. When Allah wills good for a servant, the eyes of his heart see what Allah has promised of the unseen, and he acts on it. When Allah wills evil for him, He leaves him. A third chain words that last clause as: He leaves the heart as it is. These are Khalid's own words as at-Tabari records them, a saying of his, not a hadith of the Prophet ﷺ.",
            "bn": "আরেক সনদে একটি ছবি যোগ হয়েছে। এমন কোনো মানুষ নেই, যার পিঠের মেরুদণ্ড বরাবর একটা শয়তান ঘাপটি মেরে নেই। তার ঘাড় মানুষের ঘাড়ের উপর বাঁকানো, আর মুখ হাঁ করা অন্তরের ফলের দিকে। আল্লাহ কোনো বান্দার কল্যাণ চাইলে তার অন্তরের চোখ দেখতে পায় গায়েবের যে ওয়াদা আল্লাহ দিয়েছেন। সে তার উপর আমল করে। আর আল্লাহ তার অকল্যাণ চাইলে তাকে ছেড়ে দেন। তৃতীয় এক সনদে শেষ কথাটা এভাবে আছে: অন্তর যেমন আছে, তেমনই ছেড়ে দেন। এগুলো খালিদের নিজের কথা, তাবারী যেভাবে বর্ণনা করেছেন। এটা তাঁর উক্তি, নবী ﷺ-এর হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Young Man From Yemen",
          "bn": "ইয়ামানের এক যুবক"
        },
        "p": [
          {
            "en": "At-Tabari also records, with his chain through Hammad ibn Zayd from Hisham ibn 'Urwah from his father, that the Messenger of Allah ﷺ once recited this verse, and a young man from the people of Yemen said: rather, upon them are their locks, until Allah, Mighty and Majestic, opens them or loosens them. The young man stayed on 'Umar's (RA) mind, the report goes on, until 'Umar took office and enlisted his help. Ibn Kathir relays the same report from at-Tabari, and al-Baghawi gives it through his own chain back to him.",
            "bn": "তাবারী আরও বর্ণনা করেন, হাম্মাদ ইবন যায়দ থেকে, হিশাম ইবন উরওয়া থেকে, তাঁর পিতার সূত্রে, তাঁর নিজের সনদে: একদিন আল্লাহর রাসূল ﷺ এই আয়াত তিলাওয়াত করলেন। তখন ইয়ামানের এক যুবক বলল, বরং সেগুলোর উপর তাদের তালা আছে, যতক্ষণ না মহান আল্লাহ সেগুলো খুলে দেন বা আলগা করে দেন। বর্ণনায় আছে, যুবকটির কথা উমর (রাঃ)-এর মনে গেঁথে ছিল। শেষে তিনি যখন শাসনভার পেলেন, তখন তার সাহায্য নিলেন। ইবন কাসীর এই বর্ণনা তাবারী থেকেই উদ্ধৃত করেন, আর বাগাভী তা আনেন নিজের সনদে, যা তাবারী পর্যন্ত গিয়ে পৌঁছায়।"
          },
          {
            "en": "The young man's answer turns the verse's am into bal, rather, and then adds what the verse leaves unsaid: the locks stay until Allah opens them. That is the report as these tafsirs carry it; none of them grades it, and it is offered here as their report. No fetched commentary attaches to this verse a hadith from a named collection with its grading. Al-Qurtubi mentions a saying ascribed to the Prophet ﷺ without saying where it is recorded; it could not be confirmed, so it is not quoted here.",
            "bn": "যুবকের জবাবে আয়াতের আম হয়ে যায় বাল, অর্থাৎ 'বরং'। তারপর সে এমন একটা কথা যোগ করে, যা আয়াতে বলা নেই: আল্লাহ না খোলা পর্যন্ত তালা থেকেই যায়। এই তাফসীরগুলো বর্ণনাটি যেভাবে এনেছে, এখানে সেভাবেই আছে। কোনো তাফসীর এর মান নির্ণয় করেনি, তাই এটা তাদেরই বর্ণনা হিসেবে রাখা হলো। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো নির্দিষ্ট হাদীসগ্রন্থের হাদীস তার মানসহ জুড়ে দেয়নি। কুরতুবী নবী ﷺ-এর নামে একটি কথা উল্লেখ করেন, কিন্তু কোথায় তা বর্ণিত তা বলেন না। সেটি যাচাই করা যায়নি, তাই এখানে উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Until He Opens Them",
          "bn": "যতক্ষণ না তিনি খোলেন"
        },
        "p": [
          {
            "en": "The same opening, afala yatadabbaruna al-Qur'an, begins 4:82, where it continues: had it been from other than Allah, they would have found much discrepancy in it. 38:29 states the purpose outright: a blessed Book sent down so that they ponder its verses and those of understanding take heed. Both have their own articles. Within this surah, 47:15 has just set the Garden's rivers and forgiveness against the Fire, and 47:31 will say that Allah tests the believers until He makes known those who strive and those who are patient. The question about locked hearts sits between promise and trial.",
            "bn": "একই সূচনা, আফালা ইয়াতাদাব্বারূনাল কুরআন, দিয়ে শুরু হয়েছে ৪:৮২ আয়াতও। সেখানে এরপর আছে: এটা আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হলে তারা এতে অনেক অসঙ্গতি পেত। ৩৮:২৯ আয়াত উদ্দেশ্যটা সরাসরি বলে দেয়: এক বরকতময় কিতাব, নাযিল করা হয়েছে যাতে মানুষ এর আয়াত নিয়ে ভাবে আর বোধসম্পন্নরা উপদেশ নেয়। দুটো আয়াতেরই আলাদা লেখা আছে। এই সূরার ভেতরে ৪৭:১৫ আয়াত একটু আগেই জান্নাতের নদী আর মাগফিরাতকে জাহান্নামের পাশে রেখে দেখিয়েছে। আর ৪৭:৩১ আয়াত বলবে, আল্লাহ মু'মিনদের পরীক্ষা করবেন, যতক্ষণ না প্রকাশ করে দেন কারা জিহাদ করে আর কারা সবর করে। তালাবদ্ধ অন্তরের প্রশ্নটি তাই ওয়াদা আর পরীক্ষার মাঝখানে।"
          },
          {
            "en": "What the commentators hand the reader is a check, not a verdict on anyone else. Qatadah's restraint is the test: does the reading stop me from something I was about to do? As-Sa'di's list is the yield a reader is meant to expect from the Book. Ma'arif names the road by which a heart closes, careless sin repeated until the sense of right and wrong dries out. And the young man from Yemen keeps the one hope the passage allows: the locks stay until Allah opens them, so the reader who fears them turns to the One who holds the key.",
            "bn": "তাফসীরকারেরা পাঠকের হাতে যা তুলে দেন, তা অন্য কারও বিরুদ্ধে রায় নয়, নিজেকে যাচাইয়ের উপায়। কাতাদার 'বাধা'-ই পরীক্ষা: তিলাওয়াত কি আমাকে এমন কিছু থেকে থামাচ্ছে, যা আমি করতে যাচ্ছিলাম? সা'দীর তালিকা বলে দেয়, এই কিতাব থেকে পাঠক কী পাওয়ার আশা করবে। মাআরিফ দেখিয়ে দেয় কোন পথে অন্তর বন্ধ হয়: বেপরোয়া গুনাহ, বারবার, যতক্ষণ না ভালো-মন্দের বোধ শুকিয়ে যায়। আর ইয়ামানের সেই যুবক ধরে রাখে এ অংশের একমাত্র আশাটুকু। আল্লাহ না খোলা পর্যন্ত তালা থাকে। তাই যে পাঠক এই তালার ভয় করে, সে ফেরে তাঁরই দিকে, চাবি যাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "47:25": {
    "sections": [
      {
        "h": {
          "en": "Right After the Locked Hearts",
          "bn": "তালাবদ্ধ অন্তরের ঠিক পরে"
        },
        "p": [
          {
            "en": "Inna alladhina irtaddu 'ala adbarihim: indeed, those who turned back on their backs. The verse comes directly after 47:24, which asked whether there are locks upon hearts, and it answers with a portrait rather than an argument. It has two halves. The first describes a movement: people went back the way they had come, and the verse fixes the moment, min ba'di ma tabayyana lahumu al-huda, after guidance had become clear to them. The second half names the cause: ash-shaytanu sawwala lahum, Satan made it seem fair to them, and then wa-amla lahum, a verb whose subject the commentators dispute.",
            "bn": "ইন্নাল্লাযীনার তাদ্দূ আলা আদবারিহিম: নিশ্চয় যারা পিঠ ফিরিয়ে পেছনে চলে গেছে। ৪৭:২৪ আয়াত জানতে চেয়েছিল, অন্তরে কি তালা লাগানো? তার ঠিক পরেই এ আয়াত, আর এর জবাব কোনো যুক্তি নয়, একটা ছবি। আয়াতের দুটি ভাগ। প্রথম ভাগে এক চলাচলের বর্ণনা: লোকগুলো যে পথে এসেছিল, সে পথেই ফিরে গেছে। সময়টাও আয়াত বেঁধে দেয়: মিন বা'দি মা তাবাইয়ানা লাহুমুল হুদা, অর্থাৎ হিদায়াত তাদের কাছে স্পষ্ট হয়ে যাওয়ার পর। দ্বিতীয় ভাগে কারণ: আশ-শাইতানু সাওওয়ালা লাহুম, শয়তান কাজটাকে তাদের চোখে সুন্দর করে দেখিয়েছে। তারপর ওয়া আমলা লাহুম। এই ক্রিয়ার কর্তা কে, তা নিয়ে তাফসীরকারেরা একমত নন।"
          },
          {
            "en": "The order matters for anyone reading slowly. Nothing in the verse says the guidance was dim or the proof weak. At-Tabari draws this out: they went back as disbelievers in Allah after the truth and the straight path had become plain to them, they recognised the clear proof, and then they preferred error to guidance, in obstinacy against the command of Allah, after knowledge. As-Sa'di makes the same point from the other side. Their turning, he says, came from no evidence that guided them and no proof, only from the enticement of their enemy Satan and his adorning.",
            "bn": "যে ধীরে পড়ে, তার কাছে এই ক্রমটা গুরুত্বপূর্ণ। হিদায়াত ঝাপসা ছিল বা প্রমাণ দুর্বল ছিল, এমন কোনো কথা আয়াতে নেই। তাবারী কথাটা খুলে বলেন। সত্য আর সোজা পথ তাদের সামনে পরিষ্কার হয়ে গিয়েছিল, স্পষ্ট প্রমাণ তারা চিনেছিল। তারপরও জেনেবুঝে, আল্লাহর হুকুমের বিরুদ্ধে জেদ ধরে, হিদায়াতের বদলে গোমরাহিকে বেছে নিয়েছে এবং আল্লাহকে অস্বীকার করে ফিরে গেছে। সা'দী একই কথা বলেন উল্টো দিক থেকে। তাঁর ভাষায়, এই ফিরে যাওয়ার পেছনে কোনো দলিল ছিল না, কোনো প্রমাণও ছিল না। ছিল কেবল তাদের শত্রু শয়তানের প্ররোচনা আর সাজিয়ে দেখানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Backwards on Their Heels",
          "bn": "গোড়ালির উপর পেছনে হাঁটা"
        },
        "p": [
          {
            "en": "'Ala adbarihim, on their backs, pictures a retreat along the road already travelled. At-Tabari glosses the phrase as raja'u al-qahqara 'ala a'qabihim, they went back walking backwards on their heels, disbelievers in Allah. The Muyassar uses almost the same words: they turned away from guidance and faith and went back on their heels, disbelieving in Allah, after the truth had become plain to them. Al-Baghawi is briefest of all: they went back as disbelievers. None of them softens the verb; each says the destination was disbelief.",
            "bn": "আলা আদবারিহিম, অর্থাৎ পিঠের দিকে। ছবিটা এমন, যেন কেউ যে পথ পেরিয়ে এসেছে, সে পথেই পিছু হটছে। তাবারী এর ব্যাখ্যা দেন: রাজাউল কাহকারা আলা আ'কাবিহিম, তারা গোড়ালির উপর ভর দিয়ে উল্টো পায়ে ফিরে গেছে, আল্লাহকে অস্বীকারকারী হয়ে। মুয়াসসারের ভাষাও প্রায় এক: হিদায়াত আর ঈমান থেকে তারা মুখ ফিরিয়েছে, সত্য পরিষ্কার হওয়ার পরও আল্লাহকে অস্বীকার করে গোড়ালির উপর ফিরে গেছে। বাগাভী সবচেয়ে সংক্ষেপে বলেন: তারা কাফির হয়ে ফিরে গেছে। এঁদের কেউই ক্রিয়াটিকে নরম করেননি। সবাই বলেছেন, শেষ ঠিকানা ছিল কুফর।"
          },
          {
            "en": "Ibn Kathir names both ends of the movement: they parted from faith and returned to disbelief. As-Sa'di describes them as those who turn back from guidance and faith, on their heels, to misguidance and ingratitude. Read together, the commentators agree on the shape of the act before they ask who did it. A way was known and its end was seen, and then the people who knew it faced about. The image is of direction rather than distance: what the verse records is which way they were facing when guidance stood plainly in front of them.",
            "bn": "ইবন কাসীর চলাচলের দুই প্রান্তই উল্লেখ করেন: তারা ঈমান ছেড়ে দিয়েছে আর কুফরে ফিরে গেছে। সা'দী তাদের বর্ণনা দেন এভাবে: যারা হিদায়াত ও ঈমান থেকে গোড়ালির উপর ফিরে গেছে গোমরাহি আর অকৃতজ্ঞতার দিকে। সবগুলো পাশাপাশি পড়লে দেখা যায়, কাজটা কারা করেছে সে প্রশ্নের আগেই কাজের ধরন নিয়ে তাফসীরকারেরা একমত। পথ জানা ছিল, তার শেষটাও দেখা গিয়েছিল। তারপর যারা জানত, তারাই উল্টো দিকে ঘুরে দাঁড়াল। ছবিটা দূরত্বের নয়, দিকের। হিদায়াত যখন চোখের সামনে স্পষ্ট দাঁড়িয়ে, তখন তারা কোন দিকে মুখ করে ছিল, আয়াত সেটাই লিখে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "People of the Book, or Hypocrites?",
          "bn": "আহলে কিতাব, নাকি মুনাফিক?"
        },
        "p": [
          {
            "en": "Who are they? At-Tabari reports Qatada by two chains. In the first, they are the People of the Book, who know of the sending of Muhammad ﷺ, the Prophet of Allah, and of his Companions, and then disbelieve in him. In the second, they find him written down with them. Al-Qurtubi gives Qatada's reading as the disbelievers among the People of the Book, who disbelieved in the Prophet ﷺ after they had recognised his description with them, and adds that Ibn Jurayj said it. Al-Baghawi reports Qatada likewise: they found his description in their book.",
            "bn": "এরা কারা? তাবারী কাতাদার মত দুটি সনদে বর্ণনা করেন। প্রথমটিতে আছে, এরা আহলে কিতাব। আল্লাহর নবী মুহাম্মাদ ﷺ-এর আগমন আর তাঁর সাহাবিদের কথা তারা জানে, তারপরও তাঁকে অস্বীকার করে। দ্বিতীয়টিতে আছে, তারা তাঁর কথা নিজেদের কাছে লেখা অবস্থায় পায়। কুরতুবী কাতাদার মত এভাবে দেন: এরা আহলে কিতাবের মধ্যে যারা কুফরি করেছে। নবী ﷺ-এর পরিচয়-বর্ণনা নিজেদের কাছে চিনে নেওয়ার পরও তারা তাঁকে অস্বীকার করেছে। তিনি যোগ করেন, ইবন জুরাইজও এ কথা বলেছেন। বাগাভীও কাতাদার মত একইভাবে আনেন: নিজেদের কিতাবে তারা তাঁর বর্ণনা পেয়েছিল।"
          },
          {
            "en": "The other side is reported by at-Tabari from ad-Dahhak and from Ibn 'Abbas (RA): they are the people of hypocrisy. Each of them reads the passage on to a later point, ad-Dahhak as far as fa-ahbata a'malahum in 47:28 and Ibn 'Abbas as far as israrahum in 47:26. Al-Qurtubi and al-Baghawi name Ibn 'Abbas, ad-Dahhak and as-Suddi together for this reading: they are the hypocrites. Al-Qurtubi also gives the content of their turning back: they held back from fighting after they had come to know of it in the Qur'an.",
            "bn": "অন্য মতটি তাবারী বর্ণনা করেন দাহহাক এবং ইবন আব্বাস (রাঃ) থেকে: এরা নিফাকের লোক, অর্থাৎ মুনাফিক। দুজনেই আয়াতটিকে পরের দিকে টেনে পড়েন। দাহহাক পড়েন ৪৭:২৮ আয়াতের ফাআহবাতা আ'মালাহুম পর্যন্ত, আর ইবন আব্বাস ৪৭:২৬ আয়াতের ইসরারাহুম পর্যন্ত। কুরতুবী আর বাগাভী এই মতের পক্ষে ইবন আব্বাস, দাহহাক ও সুদ্দীর নাম একসঙ্গে আনেন: এরা মুনাফিক। কুরতুবী তাদের ফিরে যাওয়ার বিষয়বস্তুও জানান। কুরআনে যুদ্ধের কথা জানার পরও তারা যুদ্ধ থেকে বসে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reason From the Next Verse",
          "bn": "পরের আয়াত থেকে যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the two readings level. To him the description resembles the people of hypocrisy more than the People of the Book, and he gives his reason. Allah has told us, he says, that their turning back came about through their saying to those who disliked what Allah sent down, 'We will obey you in part of the matter', which is 47:26. Had the verse described the People of the Book, their denial of Muhammad ﷺ would have been enough to report about them, without explaining their apostasy by something they said.",
            "bn": "তাবারী দুই মতকে সমান রেখে দেন না। তাঁর বিবেচনায় এই বর্ণনা আহলে কিতাবের চেয়ে মুনাফিকদের সঙ্গেই বেশি মেলে, আর কারণটাও তিনি বলেন। আল্লাহ জানিয়েছেন, তাদের ফিরে যাওয়া ঘটেছে একটি কথার কারণে। আল্লাহর নাযিল করা বিষয় যারা অপছন্দ করে, তাদের তারা বলেছিল: কোনো কোনো ব্যাপারে আমরা তোমাদের কথা মানব। এটি ৪৭:২৬ আয়াত। তাবারীর যুক্তি, আয়াতটি যদি আহলে কিতাবের বর্ণনা হতো, তবে মুহাম্মাদ ﷺ-কে অস্বীকার করার কথা বলাই যথেষ্ট ছিল। তাদের মুরতাদ হওয়াকে কোনো বলা কথার সঙ্গে জুড়ে ব্যাখ্যা করার দরকার পড়ত না।"
          },
          {
            "en": "That is at-Tabari's argument, and it rests on the link that dhalika, that is because, draws between the two verses. Ibn Kathir's abridged commentary, reading on into 47:26, calls the secret dealing 'the common practice of the hypocrites who declare the opposite of what they conceal'. Qatada's reading still stands in the sources: al-Qurtubi and al-Baghawi put it first and set the other beside it without choosing. Both readings remain in the commentaries, and this article settles neither. What the verse asks of its reader does not wait on the answer.",
            "bn": "এটি তাবারীর নিজের যুক্তি, আর তা দাঁড়িয়ে আছে যালিকা শব্দের উপর, অর্থাৎ এ কারণেই, যা দুই আয়াতকে জুড়ে দেয়। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ৪৭:২৬ আয়াতে গিয়ে এই গোপন আঁতাতকে বলে মুনাফিকদের চিরাচরিত স্বভাব: মনে যা লুকায়, মুখে বলে তার উল্টো। তবু কাতাদার মত উৎসগুলোতে টিকে আছে। কুরতুবী আর বাগাভী সেটিকে আগে রাখেন, আর অন্য মতটি পাশে রাখেন, কোনোটিকে বেছে না নিয়ে। দুই মতই তাফসীরে রয়ে গেছে, এই লেখা কোনোটির পক্ষে রায় দেয় না। আয়াতটি পাঠকের কাছে যা চায়, তা এ প্রশ্নের জবাবের অপেক্ষায় থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sawwala: Dressed Up as Fair",
          "bn": "সাওওয়ালা: সাজিয়ে সুন্দর দেখানো"
        },
        "p": [
          {
            "en": "Ash-shaytanu sawwala lahum: Satan made it seem fair to them. Qatada's gloss, by both of at-Tabari's chains, is a single verb, zayyana lahum, he adorned it for them, and at-Tabari takes the object to be the turning back itself: Satan adorned for them their retreat on their heels after guidance had become clear. Al-Qurtubi gives al-Hasan's wording, he adorned their sins for them, and the Muyassar says the same. Al-Baghawi has he adorned the ugly for them, and Ibn Kathir he adorned it and made it seem good.",
            "bn": "আশ-শাইতানু সাওওয়ালা লাহুম: শয়তান তাদের চোখে কাজটাকে সুন্দর করে দেখিয়েছে। তাবারীর দুই সনদেই কাতাদার ব্যাখ্যা একটিমাত্র ক্রিয়া: যাইয়ানা লাহুম, সে তাদের জন্য সাজিয়ে দিয়েছে। তাবারী বলেন, সাজানো জিনিসটা হলো খোদ ফিরে যাওয়া। হিদায়াত স্পষ্ট হওয়ার পর গোড়ালির উপর পিছু হটাকেই শয়তান তাদের কাছে সুন্দর করে তুলেছে। কুরতুবী হাসানের ভাষা আনেন: সে তাদের গুনাহগুলো তাদের চোখে সুন্দর করেছে। মুয়াসসারও তাই বলে। বাগাভীর কথায়, সে কুৎসিত জিনিসকে তাদের কাছে সুন্দর করে দেখিয়েছে। আর ইবন কাসীর বলেন, সে তা সাজিয়েছে আর ভালো বলে দেখিয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an calls taswil the act of decking out evil works as fair to some people. Notice what none of these glosses claims. Satan is not said to have refuted the guidance or brought a rival proof; he worked on how the turning looked. Adorning changes how a thing appears, not what it is: the wrong stays the wrong it was, only dressed. As-Sa'di closes his short comment by citing 4:120, which says of Satan: he promises them and arouses desire in them, but Satan does not promise them except delusion.",
            "bn": "মাআরিফুল কুরআন তাসউইলের ব্যাখ্যা দেয় এভাবে: মন্দ কাজকে কিছু মানুষের চোখে সুন্দর করে সাজিয়ে দেখানো। লক্ষ করুন, এসব ব্যাখ্যার কোনোটিই কী দাবি করে না। শয়তান হিদায়াতকে খণ্ডন করেছে বা পাল্টা কোনো প্রমাণ এনেছে, এমন কথা কেউ বলেননি। সে কাজ করেছে ফিরে যাওয়ার চেহারা নিয়ে। সাজালে কোনো জিনিসের চেহারা বদলায়, আসল রূপ বদলায় না। অন্যায় অন্যায়ই থাকে, শুধু তার গায়ে পোশাক ওঠে। সা'দী তাঁর ছোট্ট ব্যাখ্যা শেষ করেন ৪:১২০ আয়াত উল্লেখ করে, যেখানে শয়তান সম্পর্কে বলা হয়েছে: সে তাদের প্রতিশ্রুতি দেয় আর মনে আকাঙ্ক্ষা জাগায়, কিন্তু শয়তানের প্রতিশ্রুতি প্রতারণা ছাড়া কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Given by Whom?",
          "bn": "অবকাশ দিল কে?"
        },
        "p": [
          {
            "en": "Wa-amla lahum is where the commentators part. On one reading the subject is still Satan. Al-Qurtubi gives it from al-Hasan: Satan stretched out hope for them and promised them long life. Al-Baghawi, on the common reading, explains it as Satan giving them respite, stretching out hope for them, and the Muyassar, continuing its sentence about Satan, says he stretched out hope for them. As-Sa'di speaks of an imla' that comes from Satan. Ibn Kathir glosses it as gharrahum wa-khada'ahum: he deluded them and deceived them.",
            "bn": "ওয়া আমলা লাহুম, এখানে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। একটি ব্যাখ্যায় কর্তা এখনো শয়তান। কুরতুবী হাসান থেকে আনেন: শয়তান তাদের আশা লম্বা করে দিয়েছে আর দীর্ঘ জীবনের প্রতিশ্রুতি দিয়েছে। বাগাভী প্রচলিত কিরাআত ধরে বলেন, শয়তান তাদের অবকাশ দিয়েছে, তাদের আশা টেনে লম্বা করেছে। মুয়াসসার শয়তানকে নিয়েই বাক্যটি চালিয়ে যায়: সে তাদের আশা লম্বা করেছে। সা'দী এমন ইমলার কথা বলেন, যা শয়তানের দিক থেকে আসে। আর ইবন কাসীরের ব্যাখ্যা: গাররাহুম ওয়া খাদাআহুম, সে তাদের ধোঁকায় ফেলেছে আর প্রতারণা করেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an also ascribes both acts in the verse to the devil, explaining imla' as giving respite: first he made their evil works look good to them, and then he prolonged their false hopes, which will never be fulfilled. At-Tabari reads the clause the other way. Wa-amla lahum, he says, means that Allah extended their terms for a stretch of time, and he spells the sentence out as: Satan made it seem fair to them, and Allah gave them respite. On his reading the verse has two agents, not one.",
            "bn": "মাআরিফুল কুরআনও আয়াতের দুটি কাজই শয়তানের উপর আরোপ করে, আর ইমলা অর্থ করে অবকাশ দেওয়া। প্রথমে সে তাদের মন্দ কাজগুলো তাদের চোখে ভালো করে দেখিয়েছে, তারপর তাদের মিথ্যা আশা লম্বা করেছে, যে আশা কখনো পূরণ হবে না। তাবারী বাক্যাংশটি পড়েন অন্যভাবে। তাঁর মতে ওয়া আমলা লাহুম মানে, আল্লাহ তাদের আয়ু কিছুকালের জন্য বাড়িয়ে দিয়েছেন। পুরো বাক্যটা তিনি এভাবে খুলে বলেন: শয়তান তাদের চোখে সুন্দর করে দেখিয়েছে, আর আল্লাহ তাদের অবকাশ দিয়েছেন। তাঁর পাঠে আয়াতে কর্তা একজন নয়, দুজন।"
          },
          {
            "en": "Al-Qurtubi reports the same view from al-Farra' and al-Mufaddal: the one who gave them respite in hope and lengthened their terms is Allah. Al-Kalbi and Muqatil, in al-Qurtubi, gloss amla as amhalahum, He granted them a delay, so that Allah gave them respite by postponing their punishment. Al-Qurtubi also cites al-Mahdawi: whoever reads wa-amla lahum takes the subject to be Allah, though it has also been said, Satan. In one picture, Satan lengthens their hope; in the other, Allah grants the delay. Neither is settled here.",
            "bn": "কুরতুবী একই মত আনেন ফাররা ও মুফাদ্দাল থেকে: যিনি আশায় তাদের অবকাশ দিয়েছেন আর আয়ু বাড়িয়েছেন, তিনি আল্লাহ। কুরতুবীতে কালবী ও মুকাতিল আমলা শব্দের অর্থ করেন আমহালাহুম, তিনি তাদের সময় দিয়েছেন। সে হিসেবে আল্লাহ তাদের শাস্তি পিছিয়ে দিয়ে অবকাশ দিয়েছেন। কুরতুবী মাহদাবীর কথাও আনেন: যে ওয়া আমলা লাহুম পড়ে, তার কাছে কর্তা আল্লাহ। তবে এ কথাও বলা হয়েছে যে কর্তা শয়তান। এক ছবিতে শয়তান তাদের আশা লম্বা করে, অন্য ছবিতে আল্লাহ সময় দেন। এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Amla, Umliya, Umli",
          "bn": "আমলা, উমলিয়া, উমলী"
        },
        "p": [
          {
            "en": "The dispute over the subject runs through the readings as well. At-Tabari reports that most readers of the Hijaz and Kufa read wa-amla lahum, with an open alif, which he takes to mean that Allah gave them respite. Some readers of Medina and Basra read wa-umliya lahum, in the passive, naming no agent: respite was given to them. Al-Qurtubi names Abu 'Amr among those who read it so, and al-Baghawi attributes this reading to the people of Basra. The passive leaves the giver of respite unnamed.",
            "bn": "কর্তা নিয়ে মতভেদ কিরাআতের মধ্যেও ছড়িয়ে আছে। তাবারী জানান, হিজায আর কূফার অধিকাংশ কারী পড়েন ওয়া আমলা লাহুম, আলিফে যবর দিয়ে। তাঁর মতে এর অর্থ, আল্লাহ তাদের অবকাশ দিয়েছেন। মদীনা আর বসরার কিছু কারী পড়েন ওয়া উমলিয়া লাহুম, কর্মবাচ্যে, কর্তার নাম ছাড়া: তাদের অবকাশ দেওয়া হয়েছে। কুরতুবী এভাবে পড়েছেন এমন কারীদের মধ্যে আবু আমরের নাম নেন, আর বাগাভী এ কিরাআতকে বসরার লোকদের দিকে সম্পৃক্ত করেন। এই পাঠে অবকাশদাতার নাম অনুল্লেখিত থাকে।"
          },
          {
            "en": "A third reading, wa-umli lahum, makes Allah the speaker: and I give them respite. At-Tabari reports it from Mujahid; al-Qurtubi adds Ibn Hurmuz, al-Jahdari and Ya'qub, and al-Baghawi says it is also narrated from Ya'qub. Al-Qurtubi records that Abu Hatim preferred it, because the open alif could suggest that Satan grants the respite, and that, he said, is not so. Abu 'Ubayd chose the common reading instead, saying that the meaning is already known, and he gave an example from another sura.",
            "bn": "তৃতীয় কিরাআত ওয়া উমলী লাহুম, যেখানে বক্তা স্বয়ং আল্লাহ: আর আমি তাদের অবকাশ দিই। তাবারী এটি মুজাহিদ থেকে বর্ণনা করেন। কুরতুবী এর সঙ্গে ইবন হুরমুয, জাহদারী ও ইয়াকুবের নাম যোগ করেন, আর বাগাভী বলেন, ইয়াকুব থেকেও এটি বর্ণিত। কুরতুবী জানান, আবু হাতিম এ কিরাআতই পছন্দ করেছেন। কারণ আলিফে যবর দিলে মনে হতে পারে, অবকাশ দিচ্ছে শয়তান, অথচ তাঁর মতে ব্যাপারটা তেমন নয়। আবু উবাইদ অবশ্য বেছে নিয়েছেন সাধারণের কিরাআত, এই বলে যে অর্থ তো জানাই আছে। এর পক্ষে তিনি অন্য এক সূরা থেকে উদাহরণও দেন।"
          },
          {
            "en": "Abu 'Ubayd's evidence, as al-Qurtubi gives it, is 48:9, where the verbs of a single sentence turn to different persons: the glorifying goes back to Allah, and the honouring and respecting go back to the Messenger. The example implies that a reader can pass from Satan in sawwala to Allah in amla without confusion. At-Tabari, for his part, judges the open-alif reading the most correct, because it is the one widespread among the readers of the cities, though, he adds, the readings share a sense in which their meanings come close.",
            "bn": "আবু উবাইদের দলিল, কুরতুবী যেভাবে আনেন, ৪৮:৯ আয়াত। সেখানে একই বাক্যের ক্রিয়াগুলো ভিন্ন ভিন্ন জনের দিকে ফিরেছে: তাসবীহ ফিরেছে আল্লাহর দিকে, আর সম্মান ও মর্যাদা দেওয়া ফিরেছে রাসূলের দিকে। উদাহরণটি ইঙ্গিত দেয়, পাঠক সাওওয়ালার শয়তান থেকে আমলার আল্লাহতে চলে যেতে পারেন, কোনো বিভ্রান্তি ছাড়াই। তাবারী নিজে আলিফে যবরের কিরাআতকেই সবচেয়ে সঠিক মনে করেন, কারণ শহরগুলোর কারীদের মধ্যে এটিই ব্যাপকভাবে প্রচলিত। তবে তিনি যোগ করেন, সব কিরাআতের অর্থ একটা জায়গায় এসে কাছাকাছি হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Here Against Anyone",
          "bn": "এখানে কারও বিরুদ্ধে কিছু নেই"
        },
        "p": [
          {
            "en": "Because the verse speaks of turning back, it must be said plainly what it does not do. It describes the people it describes, whether the hypocrites, as Ibn 'Abbas (RA) and at-Tabari read it, or those of the People of the Book whom Qatada had in view. It licenses nothing against any living person or community: not against Jews or Christians today, and not against any Muslim whose heart someone claims to read. It sets out no ruling on anyone, and this article draws none from it.",
            "bn": "আয়াতটি পেছনে ফিরে যাওয়ার কথা বলে, তাই এটি কী করে না, তা স্পষ্ট করে বলা দরকার। আয়াত যাদের বর্ণনা দেয়, কেবল তাদেরই দেয়। তারা মুনাফিক হোক, যেমন ইবন আব্বাস (রাঃ) ও তাবারী পড়েছেন, কিংবা কাতাদার কথামতো আহলে কিতাবের সেই লোকেরা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের ইহুদি বা খ্রিস্টানদের বিরুদ্ধে নয়, আর এমন কোনো মুসলিমের বিরুদ্ধেও নয়, যার অন্তর পড়ে ফেলার দাবি কেউ করে। আয়াতটি কারও ব্যাপারে কোনো বিধান দেয় না, আর এই লেখাও এ থেকে কোনো বিধান বের করে না।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is offered here. The next verse gives the cause in their own words, 'We will obey you in part of the matter', and adds that Allah knows what they conceal; 47:27 then turns to the hour when the angels take them. Within 47:25 itself the sequence is the warning: guidance became clear, then the turning was made to look fair, then hope was stretched out. The place to look for that sequence is your own heart.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হয়নি। পরের আয়াত তাদের নিজেদের কথায় কারণটা জানায়: কোনো কোনো ব্যাপারে আমরা তোমাদের কথা মানব। সঙ্গে বলে, তারা যা লুকায় আল্লাহ তা জানেন। তারপর ৪৭:২৭ আয়াত চলে যায় সেই মুহূর্তে, যখন ফেরেশতারা তাদের জান কবজ করবে। ৪৭:২৫ আয়াতের ভেতরেই ক্রমটা সতর্কবাণী: হিদায়াত স্পষ্ট হলো, তারপর ফিরে যাওয়াকে সুন্দর করে দেখানো হলো, তারপর আশা লম্বা করা হলো। এই ক্রম খুঁজতে হবে নিজের অন্তরেই।"
          },
          {
            "en": "For a reader, the second verb is the harder to hear. Whoever is taken to give it, a lengthened hope is quiet. It does not argue against guidance; it only suggests that acting on it can wait. The verse does not name these people to satisfy curiosity about them. It sets their pattern beside the question of 47:24 about pondering the Qur'an, so that whoever reads can ask whether the adorning, or the stretched-out hope, has already begun in them.",
            "bn": "পাঠকের কাছে দ্বিতীয় ক্রিয়াটিই শুনতে বেশি কঠিন। কর্তা যাকেই ধরা হোক, লম্বা আশা চুপচাপ কাজ করে। সে হিদায়াতের বিরুদ্ধে তর্ক করে না, শুধু কানে কানে বলে, মানাটা পরে হলেও চলবে। এই লোকদের নিয়ে কৌতূহল মেটানোর জন্য আয়াত তাদের কথা বলেনি। ৪৭:২৪ আয়াতে কুরআন নিয়ে চিন্তা করার যে প্রশ্ন, তার পাশেই আয়াত তাদের ধরনটা রেখে দেয়। যাতে যে পড়ে, সে নিজেকে জিজ্ঞেস করতে পারে: সাজিয়ে দেখানো কিংবা লম্বা আশা কি আমার ভেতরেও শুরু হয়ে গেছে?"
          }
        ]
      }
    ]
  },
  "47:27": {
    "sections": [
      {
        "h": {
          "en": "From Secrets to the Last Breath",
          "bn": "গোপন সলা থেকে শেষ নিঃশ্বাসে"
        },
        "p": [
          {
            "en": "Verse 47:26 closes with a short sentence: wa-llahu ya'lamu israrahum, and Allah knows what they keep secret. The secret was an offer made to those who disliked what Allah had sent down: we will obey you in part of the matter. Verse 47:27 then opens with fa-kayfa, so how, and carries the reader from a private conversation to a deathbed. It is seven Arabic words long, a question and a scene, and no answer is written after it. The answer is left to the one who hears.",
            "bn": "৪৭:২৬ আয়াত শেষ হয় ছোট্ট একটা বাক্যে: ওয়াল্লাহু ইয়া'লামু ইসরারাহুম, আর তারা যা গোপন রাখে আল্লাহ তা জানেন। গোপন কথাটা ছিল এক প্রস্তাব। আল্লাহ যা নাযিল করেছেন তা যারা অপছন্দ করত, তাদের বলা হয়েছিল: কোনো কোনো ব্যাপারে আমরা তোমাদের কথা মানব। এরপর ৪৭:২৭ শুরু হয় ফা-কাইফা দিয়ে, তবে কেমন হবে। পাঠককে এক গোপন আলাপ থেকে নিয়ে যাওয়া হয় মৃত্যুশয্যার পাশে। আরবিতে মাত্র সাতটি শব্দ: একটা প্রশ্ন আর একটা দৃশ্য। পরে কোনো উত্তর লেখা নেই। উত্তরটা ছেড়ে দেওয়া হয়েছে শ্রোতার হাতে।"
          },
          {
            "en": "At-Tabari reads the join between the two verses as one argument. Allah knows the secrets of these hypocrites, he says; so how would He not know their state when the angels take them in death, striking their faces and their backs? Their state at that moment, he adds, is not hidden from Him either. His reading ties the two verses with a single thread, Allah's knowledge. The whisper of 47:26 and the hour of 47:27 are both before Him.",
            "bn": "দুই আয়াতের জোড়াটাকে তাবারী পড়েন একটাই যুক্তি হিসেবে। তিনি বলেন, এই মুনাফিকদের গোপন কথা আল্লাহ জানেন। তাহলে ফেরেশতারা যখন তাদের মুখে আর পিঠে মারতে মারতে জান কবজ করবে, তখনকার অবস্থা তিনি জানবেন না কেন? তিনি যোগ করেন, সেই মুহূর্তে তাদের অবস্থাও তাঁর কাছে গোপন থাকে না। তাঁর পাঠে দুই আয়াত বাঁধা পড়ে এক সুতোয়, আর সে সুতো হলো আল্লাহর জ্ঞান। ৪৭:২৬-এর ফিসফিসানি আর ৪৭:২৭-এর শেষ মুহূর্ত, দুটোই তাঁর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question With Its Answer Withheld",
          "bn": "যে প্রশ্নের উত্তর চেপে রাখা"
        },
        "p": [
          {
            "en": "The commentators supply the missing word in slightly different ways. Al-Qurtubi fills fa-kayfa as so how will their state be. He takes yadribuna, they strike, as a circumstantial clause, in the sense of daribina, striking: the angels take them while striking them, so the blows belong to the taking itself and are not a separate event. Al-Muyassar keeps to the same plain line: how will their state be when the angels seize their souls while they strike their faces and their backs?",
            "bn": "উহ্য শব্দটা তাফসীরকারেরা জুড়ে দেন একটু ভিন্ন ভিন্নভাবে। কুরতুবী ফা-কাইফার ব্যাখ্যা করেন: তবে তাদের অবস্থা কেমন হবে? ইয়াদরিবূনা, তারা মারে, শব্দটাকে তিনি ধরেন অবস্থাবাচক বাক্যাংশ হিসেবে, অর্থাৎ দারিবীনা, মারতে মারতে। মানে ফেরেশতারা তাদের জান কবজ করে মারতে মারতেই। আঘাতগুলো তাই কবজেরই অংশ, আলাদা কোনো ঘটনা নয়। মুয়াসসারও সেই সরল পথে থাকে: ফেরেশতারা যখন তাদের মুখে আর পিঠে মারতে মারতে তাদের রূহ কবজ করবে, তখন তাদের অবস্থা কেমন হবে?"
          },
          {
            "en": "Al-Qurtubi then names what the question is for. Its meaning, he says, is takhwif and tahdid, to make afraid and to threaten: if the punishment is held back from them, it is held back only until their lifespan runs out. The hypocrites could look at their days and see nothing happening to them. The verse answers that appearance. A delay is not a pardon, and the account has a date that no one can push past. The question is short because the hour it points to is certain.",
            "bn": "প্রশ্নটা কেন, কুরতুবী তাও বলে দেন। তাঁর মতে এর অর্থ তাখউইফ আর তাহদীদ, অর্থাৎ ভয় দেখানো আর হুমকি দেওয়া। শাস্তি যদি তাদের থেকে পিছিয়ে রাখা হয়, তবে তা পিছিয়ে রাখা হয় কেবল আয়ু ফুরানো পর্যন্ত। মুনাফিকরা নিজেদের দিনগুলোর দিকে তাকিয়ে দেখতে পেত, কিছুই তো হচ্ছে না। আয়াতটি সেই চেহারার জবাব দেয়। দেরি মানে মাফ নয়। হিসাবের একটা নির্দিষ্ট দিন আছে, যা কেউ ঠেলে সরাতে পারে না। প্রশ্নটা ছোট, কারণ যে মুহূর্তের দিকে সে ইশারা করে, তা নিশ্চিত।"
          },
          {
            "en": "As-Sa'di turns the question towards the onlooker. He fills it as: so how will you see their hideous state and their dreadful sight? In his wording the reader is made to stand at the bedside and look. The other commentators ask what the state of the dying will be; as-Sa'di asks what the watcher will see. Both readings keep the question open rather than closing it with a description, and that openness is itself a way of speaking.",
            "bn": "সা'দী প্রশ্নটাকে ঘুরিয়ে দেন দর্শকের দিকে। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায়: তাদের সেই বীভৎস অবস্থা আর ভয়ংকর দৃশ্য তুমি কেমন দেখবে? তাঁর ভাষায় পাঠককে দাঁড় করানো হয় মৃত্যুশয্যার পাশে, তাকিয়ে দেখার জন্য। অন্য তাফসীরকারেরা জিজ্ঞেস করেন, মুমূর্ষুদের অবস্থা কেমন হবে। সা'দী জিজ্ঞেস করেন, যে দেখছে সে কী দেখবে। দুই পাঠেই প্রশ্নটা খোলা থাকে, বর্ণনা দিয়ে তা বন্ধ করে দেওয়া হয় না। এই খোলা রাখাটাও বলার একটা ধরন।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Entrusted With the Taking",
          "bn": "জান কবজের ভারপ্রাপ্ত ফেরেশতারা"
        },
        "p": [
          {
            "en": "Tawaffathumu l-mala'ikatu: the angels take them in death. As-Sa'di describes them as the angels entrusted with seizing their souls. Ibn Kathir pictures the moment in more detail: the angels come to take their souls, the souls cling inside their bodies and resist, and the angels draw them out with violence, force and beating. That account of clinging and dragging is Ibn Kathir's explanation. The verse itself names two things only, the taking and the striking, and leaves the rest unsaid.",
            "bn": "তাওয়াফফাতহুমুল মালাইকাহ: ফেরেশতারা তাদের জান কবজ করবে। সা'দী এঁদের পরিচয় দেন এভাবে: যে ফেরেশতাদের উপর তাদের রূহ কবজের ভার দেওয়া আছে। ইবন কাসীর মুহূর্তটার ছবি আঁকেন আরও খুঁটিয়ে। ফেরেশতারা আসে তাদের রূহ নিতে, রূহগুলো দেহের ভেতর আঁকড়ে থাকে, বের হতে চায় না। তখন ফেরেশতারা জোর খাটিয়ে, কঠোরভাবে আর মেরে মেরে সেগুলো টেনে বের করে। আঁকড়ে থাকা আর টেনে বের করার এই বিবরণ ইবন কাসীরের ব্যাখ্যা। আয়াত নিজে বলে কেবল দুটি কথা: কবজ করা আর মারা। বাকিটা সে বলে না।"
          },
          {
            "en": "The same verb appears elsewhere for other deaths. In 16:28 the Qur'an speaks of those whom the angels take in death while wronging themselves; in 16:32, of those whom the angels take in death while they are good and pure, and to them the angels say: Peace be upon you, enter Paradise for what you used to do. The visitors and the verb are the same in each place. What differs is the state in which the angels find the one they come for, and so the welcome they give.",
            "bn": "একই ক্রিয়া কুরআনে অন্য মৃত্যুর বেলায়ও এসেছে। ১৬:২৮ আয়াতে বলা হয়েছে তাদের কথা, নিজেদের উপর যুলম করা অবস্থায় ফেরেশতারা যাদের জান কবজ করে। ১৬:৩২ আয়াতে আছে তাদের কথা, পবিত্র অবস্থায় ফেরেশতারা যাদের জান কবজ করে। তাদের ফেরেশতারা বলে: তোমাদের উপর শান্তি, তোমরা যে আমল করতে তার বিনিময়ে জান্নাতে প্রবেশ কর। প্রতিটি জায়গায় আগন্তুক একই, ক্রিয়াও একই। তফাত শুধু এক জায়গায়: যাকে নিতে তারা আসে, তাকে কোন অবস্থায় পায়। সেই অনুযায়ী বদলে যায় অভ্যর্থনাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck Before and Behind",
          "bn": "সামনে-পেছনে প্রহার"
        },
        "p": [
          {
            "en": "The verse names two places for the blows: wujuhahum, their faces, and adbarahum, their backs. At-Tabari explains al-adbar as al-a'jaz, the rumps, and notes that he has already cited the narrations on the word earlier in his commentary, so he does not repeat them here. Taken together, the two words reach a person from the front and from behind. Whichever way the dying man turns, the striking meets him; the pair leaves no side of him spared.",
            "bn": "আয়াত আঘাতের দুটি জায়গার নাম বলে: উজূহাহুম, তাদের মুখ, আর আদবারাহুম, তাদের পিঠ। তাবারী আল-আদবারের ব্যাখ্যা দেন আল-আ'জায, অর্থাৎ নিতম্ব। তিনি জানান, শব্দটি নিয়ে বর্ণনাগুলো তিনি তাফসীরের আগের অংশে উল্লেখ করেছেন, তাই এখানে আর পুনরাবৃত্তি করেন না। দুটি শব্দ একসঙ্গে মানুষকে ধরে সামনে থেকে আর পেছন থেকে। মৃত্যুপথযাত্রী যেদিকেই ফিরুক, আঘাত তাকে সেদিকেই পায়। এই জোড়া তার কোনো দিকই বাকি রাখে না।"
          },
          {
            "en": "As-Sa'di adds the instrument: they strike them bi-l-maqami' ash-shadida, with heavy maces. The word maqami' is a word the Qur'an itself uses in 22:21, where it speaks of maces of iron for the people of the Fire. Ibn Kathir's violence and force and as-Sa'di's heavy maces are each a commentator's description of the scene. Neither is a word of this verse, and they are given here under their own names so that the reader can tell the verse from its explanation.",
            "bn": "সা'দী যোগ করেন কী দিয়ে মারা হয়: বিল-মাকামি'ইশ শাদীদাহ, ভারী মুগুর দিয়ে। মাকামি' শব্দটা কুরআন নিজেও ব্যবহার করেছে ২২:২১ আয়াতে, যেখানে জাহান্নামিদের জন্য লোহার মুগুরের কথা এসেছে। ইবন কাসীরের জোর আর কঠোরতা, সা'দীর ভারী মুগুর, দুটোই তাফসীরকারের হাতে আঁকা দৃশ্যের বিবরণ। কোনোটাই এ আয়াতের শব্দ নয়। তাই এখানে দুটোকেই রাখা হলো যাঁর যাঁর নামে, যাতে পাঠক আয়াত আর তার ব্যাখ্যাকে আলাদা করে চিনতে পারেন।"
          },
          {
            "en": "Al-Qurtubi also relays, with no chain of narrators, a saying of Ibn 'Abbas that links a hard blow to the face and the back of the neck with dying in a state of disobedience. As al-Qurtubi gives it, it is a Companion's statement, not a word of the Prophet ﷺ, and nothing in this article is built on it. None of the commentaries consulted for this verse attaches a hadith to it, sound or otherwise, and none of them gives an occasion of revelation for it.",
            "bn": "কুরতুবী সনদ ছাড়া ইবন আব্বাস (রাঃ)-এর একটি উক্তিও উল্লেখ করেন, যাতে মুখে আর ঘাড়ের পেছনে কঠিন আঘাতকে গুনাহের অবস্থায় মৃত্যুর সঙ্গে জুড়ে দেওয়া হয়েছে। কুরতুবী যেভাবে এনেছেন, তাতে এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। এ লেখার কোনো কথাই এর উপর দাঁড় করানো হয়নি। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি, সহীহ বা অন্য কোনো মানের। আয়াতটি নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Deathbed, Battlefield or Resurrection",
          "bn": "মৃত্যুশয্যা, রণক্ষেত্র না পুনরুত্থান"
        },
        "p": [
          {
            "en": "When do the blows fall? Most of the commentators consulted place them at the moment of death. Ibn Kathir describes the angels coming to take the souls; at-Tabari speaks of the time when the angels take them in death; al-Muyassar and as-Sa'di both gloss the taking as the seizing of their souls. Al-Qurtubi's own explanation, that the punishment is delayed only until life ends, points the same way. This group stays with the verse's own clause, when the angels take them in death.",
            "bn": "আঘাত কখন পড়ে? যে তাফসীরগুলো দেখা হয়েছে, তার বেশিরভাগ এটাকে রাখে মৃত্যুর মুহূর্তে। ইবন কাসীর বলেন ফেরেশতাদের রূহ নিতে আসার কথা। তাবারী বলেন সেই সময়ের কথা, যখন ফেরেশতারা তাদের জান কবজ করে। মুয়াসসার আর সা'দী দুজনেই কবজ করার অর্থ করেন রূহ কবজ করা। কুরতুবীর নিজের ব্যাখ্যাও একই দিকে যায়: শাস্তি পিছিয়ে রাখা হয় কেবল জীবন ফুরানো পর্যন্ত। এই দল আয়াতের নিজের বাক্যাংশটাই আঁকড়ে থাকে: যখন ফেরেশতারা তাদের জান কবজ করবে।"
          },
          {
            "en": "Al-Qurtubi then records two further views, each introduced with qila, it is said. One places the striking in battle, as help given to the Messenger of Allah ﷺ: the angels strike their faces when they advance in pursuit and their backs when they turn to flee. The other places it on the Day of Resurrection, as they are driven towards the Fire. He reports both without naming who held them and without choosing between them, and this article leaves them where he left them.",
            "bn": "এরপর কুরতুবী আরও দুটি মত উল্লেখ করেন, দুটোই কীলা, অর্থাৎ বলা হয়, শব্দ দিয়ে শুরু। একটি মত আঘাতকে রাখে যুদ্ধের ময়দানে, রাসূলুল্লাহ ﷺ-এর সাহায্য হিসেবে। তারা ধাওয়া করে এগিয়ে এলে ফেরেশতারা তাদের মুখে মারে, আর পালাতে পিঠ ফেরালে মারে পিঠে। অন্য মতটি একে রাখে কিয়ামতের দিনে, যখন তাদের জাহান্নামের দিকে হাঁকিয়ে নেওয়া হবে। কারা এসব মত দিয়েছেন, কুরতুবী তা বলেন না, কোনোটিকে বেছেও নেন না। এ লেখাও মত দুটিকে সেখানেই রেখে দিল, যেখানে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Before, in Two Surahs",
          "bn": "আগেও বলা হয়েছে, দুই সূরায়"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside two others. The first is 8:50: if you could but see when the angels take the souls of those who disbelieved, striking their faces and their backs, and saying, Taste the punishment of the Burning Fire. The striking clause there, yadribuna wujuhahum wa-adbarahum, is word for word the clause of 47:27. Al-Anfal adds a spoken sentence and names its subjects as those who disbelieved; here the subjects are the people of the passage, and nothing is said aloud.",
            "bn": "ইবন কাসীর আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন। প্রথমটি ৮:৫০: তুমি যদি দেখতে, যখন ফেরেশতারা কাফিরদের জান কবজ করে, তাদের মুখে আর পিঠে মারতে মারতে, আর বলে, জ্বলন্ত আগুনের শাস্তি ভোগ কর। সেখানে মারার বাক্যাংশ, ইয়াদরিবূনা উজূহাহুম ওয়া আদবারাহুম, হুবহু ৪৭:২৭-এর বাক্যাংশ। আনফালের আয়াতে একটা কথাও যোগ হয়েছে, আর যাদের নেওয়া হচ্ছে তাদের বলা হয়েছে কাফির। এখানে তারা এই অংশেরই সেই লোকেরা, আর মুখে কোনো কথা বলা হয় না।"
          },
          {
            "en": "The second is 6:93, where the wrongdoers are in the overwhelming pangs of death and the angels extend their hands: Discharge your souls! Today you will be awarded the punishment of humiliation. Ibn Kathir explains the extended hands as extended to strike. Al-Qurtubi, for his part, does not repeat himself; he notes that the matter has already been treated under al-Anfal and an-Nahl. One difference in form stands out. Both 8:50 and 6:93 begin wa-law tara, if you could but see, while 47:27 begins fa-kayfa, so how.",
            "bn": "দ্বিতীয়টি ৬:৯৩। সেখানে যালিমরা মৃত্যুযন্ত্রণায় ছটফট করে, আর ফেরেশতারা হাত বাড়িয়ে বলে: বের করে দাও তোমাদের জান! আজ তোমাদের দেওয়া হবে অপমানের শাস্তি। ইবন কাসীর বলেন, হাত বাড়ানো মানে মারার জন্য হাত বাড়ানো। কুরতুবী অবশ্য এখানে নিজের কথা আবার বলেন না। তিনি শুধু জানিয়ে দেন, বিষয়টি আনফাল আর নাহল সূরায় আগেই আলোচিত হয়েছে। গঠনে একটা তফাত চোখে পড়ে। ৮:৫০ আর ৬:৯৩ দুটোই শুরু হয় ওয়া-লাও তারা দিয়ে, তুমি যদি দেখতে। আর ৪৭:২৭ শুরু হয় ফা-কাইফা দিয়ে, তবে কেমন হবে।"
          },
          {
            "en": "The two openings ask different things of the hearer. If you could but see invites him to look at a scene he cannot yet witness. So how asks him to weigh it, coming as it does straight after a verse about secrets. The surah has just said that Allah knows what these people conceal, and the question follows from that knowledge. It is not only a picture of an ending but a conclusion drawn: the One who knew the whisper will know the hour.",
            "bn": "দুই রকম শুরু শ্রোতার কাছে দুই রকম জিনিস চায়। তুমি যদি দেখতে, এ কথা তাকে ডাকে এমন এক দৃশ্যের দিকে তাকাতে, যা সে এখনো দেখতে পায় না। তবে কেমন হবে, এ কথা তাকে বলে দৃশ্যটা ওজন করতে। প্রশ্নটা আসে গোপন কথার আয়াতের ঠিক পরেই। সূরা এইমাত্র বলেছে, এরা যা লুকায় আল্লাহ তা জানেন, আর প্রশ্নটা জন্ম নেয় সেই জ্ঞান থেকেই। তাই এটা শুধু পরিণতির ছবি নয়, একটা সিদ্ধান্তও। যিনি ফিসফিসানি জানতেন, তিনি শেষ মুহূর্তটাও জানবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Angered Him, What Pleased Him",
          "bn": "যাতে তিনি অসন্তুষ্ট, যাতে সন্তুষ্ট"
        },
        "p": [
          {
            "en": "The reason comes in the next verse, 47:28: that is because they followed what angered Allah and disliked what earns His pleasure, so He rendered worthless their deeds. Ibn Kathir joins the two directly. After citing 8:50 and 6:93 he writes, and for this He said here, and quotes 47:28. On his reading the striking of 47:27 and the reason of 47:28 belong together: the scene first, then the cause. 47:28 is a verse of its own, and only its first clause is needed here.",
            "bn": "কারণটা আসে পরের আয়াতে, ৪৭:২৮: এর কারণ, আল্লাহ যাতে অসন্তুষ্ট হন তারা তার অনুসরণ করেছে, আর তাঁর সন্তুষ্টিকে অপছন্দ করেছে, ফলে তিনি তাদের আমল নিষ্ফল করে দিয়েছেন। ইবন কাসীর দুই আয়াতকে সরাসরি জুড়ে দেন। ৮:৫০ আর ৬:৯৩ উল্লেখের পর তিনি লেখেন, এজন্যই এখানে তিনি বলেছেন, তারপর ৪৭:২৮ উদ্ধৃত করেন। তাঁর পাঠে ৪৭:২৭-এর প্রহার আর ৪৭:২৮-এর কারণ একসঙ্গে চলে: আগে দৃশ্য, তারপর কারণ। ৪৭:২৮ আলাদা একটি আয়াত, এখানে দরকার কেবল তার প্রথম অংশটুকু।"
          },
          {
            "en": "That first clause describes two movements of the heart, not of the tongue. They followed, ittaba'u, what angered Allah; and they disliked, karihu, His good pleasure. The verb of dislike runs through the surah. In 47:9 those who disbelieve disliked what Allah sent down, and He rendered their deeds worthless. In 47:26 the secret offer was made to those who disliked what Allah sent down. Here, in 47:28, what is disliked is His pleasure itself.",
            "bn": "প্রথম অংশটা বলে অন্তরের দুটি গতির কথা, জিভের নয়। তারা অনুসরণ করেছে, ইত্তাবা'ঊ, যাতে আল্লাহ অসন্তুষ্ট হন। আর তারা অপছন্দ করেছে, কারিহূ, তাঁর সন্তুষ্টিকে। অপছন্দের এই ক্রিয়াটা গোটা সূরায় ঘুরে ঘুরে আসে। ৪৭:৯ আয়াতে কাফিররা আল্লাহর নাযিল করা বাণী অপছন্দ করেছে, আর তিনি তাদের আমল নিষ্ফল করে দিয়েছেন। ৪৭:২৬ আয়াতে গোপন প্রস্তাবটা দেওয়া হয়েছিল তাদেরই, যারা আল্লাহর নাযিল করা বাণী অপছন্দ করত। আর এখানে, ৪৭:২৮ আয়াতে, অপছন্দের বিষয় তাঁর সন্তুষ্টি নিজেই।"
          },
          {
            "en": "Another word recurs nearby. In 47:25 the passage speaks of those who turned back on their adbar, their backs, after guidance had become clear to them; in 47:27 the angels strike their adbar. That verse, with its account of Satan's enticing and of who turned back, has its own study, and the echo is only pointed to here. A reader may notice it without building on it: the same word names the way they turned and the place where they are struck.",
            "bn": "কাছাকাছি আরেকটি শব্দও ফিরে আসে। ৪৭:২৫ আয়াতে বলা হয়েছে তাদের কথা, হিদায়াত স্পষ্ট হওয়ার পরও যারা নিজেদের আদবারের উপর, অর্থাৎ পিঠ ফিরিয়ে, পেছনে ফিরে গেছে। আর ৪৭:২৭ আয়াতে ফেরেশতারা মারে তাদের আদবারেই। শয়তানের ফুসলানো আর কারা ফিরে গেল, সেই আলোচনা নিয়ে ওই আয়াতের আলাদা পাঠ আছে, তাই প্রতিধ্বনিটার দিকে এখানে শুধু ইশারা করা হলো। পাঠক এটা লক্ষ করতে পারেন, এর উপর কিছু না গড়েই। যে শব্দে বলা হয়েছে তারা কোন দিকে ফিরেছে, সেই শব্দেই বলা হয়েছে আঘাত কোথায় পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not a Death Notice",
          "bn": "সতর্কবাণী, মৃত্যুর খবর নয়"
        },
        "p": [
          {
            "en": "At-Tabari names those the verse concerns: these hypocrites. The passage that runs from 47:20 describes them as men who, when fighting was mentioned, looked at the Prophet ﷺ like someone fainting at death. The verse describes what it describes, about them. It licenses nothing against any living person or community. Nobody may say of a named person that the angels struck him at death, or read a hard or an easy death as a verdict on someone's faith. Allah alone knows what passes at that hour.",
            "bn": "আয়াতটি কাদের নিয়ে, তাবারী তা বলে দেন: এই মুনাফিকরা। ৪৭:২০ থেকে শুরু হওয়া অংশটি তাদের ছবি এঁকেছে এভাবে: যুদ্ধের কথা উঠলেই তারা নবী ﷺ-এর দিকে তাকাত মৃত্যুর ভয়ে বেহুঁশ হয়ে পড়া মানুষের মতো। আয়াত তাদের সম্পর্কে যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কেউ নাম ধরে বলতে পারে না যে মৃত্যুর সময় ফেরেশতারা অমুককে মেরেছে। কঠিন মৃত্যু বা সহজ মৃত্যু দেখে কারও ঈমানের রায় দেওয়াও চলে না। সেই মুহূর্তে কী ঘটে, তা জানেন শুধু আল্লাহ।"
          },
          {
            "en": "What the verse does license is a question asked of oneself. Al-Qurtubi called its purpose a threat: punishment held back is held back only until life ends. The other side of that sentence is that while life lasts, the matter is still open. The two movements of 47:28 can be tested today. What am I following that angers Allah? What that pleases Him do I find heavy or dislike? Have I offered obedience in part of the matter, like the whisper of 47:26, and kept the rest for myself?",
            "bn": "আয়াত যার অনুমতি দেয়, তা হলো নিজেকে প্রশ্ন করা। কুরতুবী এর উদ্দেশ্যকে বলেছেন হুমকি: শাস্তি পিছিয়ে রাখা হয় কেবল জীবন ফুরানো পর্যন্ত। কথাটার অন্য পিঠ হলো, জীবন যতক্ষণ আছে, বিষয়টা ততক্ষণ খোলা। ৪৭:২৮-এর দুই গতি আজই যাচাই করা যায়। আল্লাহ যাতে অসন্তুষ্ট হন, এমন কীসের পেছনে আমি চলছি? তিনি যাতে সন্তুষ্ট হন, এমন কোন কাজ আমার কাছে ভারী লাগে বা অপছন্দের? ৪৭:২৬-এর সেই ফিসফিসানির মতো আমি কি কোনো কোনো ব্যাপারে আনুগত্যের কথা দিয়ে বাকিটা নিজের জন্য রেখে দিয়েছি?"
          },
          {
            "en": "In 16:32 it is again the angels who take souls, and there they greet the good and pure with peace and tell them to enter Paradise for what they used to do. The question fa-kayfa, so how will it be, is left without an answer so that each hearer will supply an answer about himself. The answer that matters is still being written, in what a person follows and what he loves, before the visitors arrive.",
            "bn": "১৬:৩২ আয়াতেও জান কবজ করে ফেরেশতারাই। সেখানে তারা পবিত্র মানুষদের সালাম জানায়, বলে, তোমরা যে আমল করতে তার বিনিময়ে জান্নাতে প্রবেশ কর। ফা-কাইফা, তবে কেমন হবে, প্রশ্নটা উত্তর ছাড়া রাখা হয়েছে, যাতে প্রত্যেক শ্রোতা নিজের ব্যাপারে উত্তরটা নিজে খোঁজে। যে উত্তরটা আসলে গুরুত্বপূর্ণ, তা এখনো লেখা হচ্ছে: মানুষ কীসের পেছনে চলে আর কী ভালোবাসে, তাতে। আগন্তুকেরা আসার আগেই।"
          }
        ]
      }
    ]
  },
  "47:29": {
    "sections": [
      {
        "h": {
          "en": "A Question After Voided Deeds",
          "bn": "নষ্ট আমলের পরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The verses before this one have been describing a group: those who turned back after guidance had become clear to them (47:25), who told those who hated what Allah sent down, we will obey you in part of the matter (47:26), and whose deeds Allah rendered worthless (47:28). Then comes a question: am hasiba alladhina fi qulubihim maradun an lan yukhrija Allahu adghanahum. Or do those in whose hearts is disease think that Allah will never bring out their hatreds? Al-Baghawi and al-Qurtubi both gloss the subject in two words: meaning the hypocrites.",
            "bn": "এর আগের আয়াতগুলো একটি দলের কথা বলে আসছে। সঠিক পথ স্পষ্ট হওয়ার পরেও তারা পিছনে ফিরে গেছে (৪৭:২৫)। আল্লাহর নাযিল করা বাণী যারা অপছন্দ করে, তাদের তারা বলেছে, কিছু ব্যাপারে আমরা তোমাদের কথা মানব (৪৭:২৬)। আর আল্লাহ তাদের আমল নষ্ট করে দিয়েছেন (৪৭:২৮)। এরপর আসে একটি প্রশ্ন: আম হাসিবাল্লাযীনা ফী কুলূবিহিম মারাদুন আল্লান ইউখরিজাল্লাহু আদগানাহুম। যাদের অন্তরে রোগ আছে, তারা কি ভাবে যে আল্লাহ কখনো তাদের বিদ্বেষ বের করে আনবেন না? বাগাভী ও কুরতুবী দুজনেই দুই শব্দে বলে দেন এরা কারা: মুনাফিকরা।"
          },
          {
            "en": "What is the disease? At-Tabari describes it as doubt in their religion and weakness in their certainty, so that they are left bewildered in recognising the truth. Al-Qurtubi names it in two words, hypocrisy and doubt. As-Sa'di draws the circle wider: a disease of doubt (shubha) or of desire (shahwa), either of which takes the heart out of its health and balance. The first two describe a sickness of belief. As-Sa'di adds a sickness of wanting.",
            "bn": "রোগটা কী? তাবারীর বর্ণনায় এ হলো দীনের ব্যাপারে সন্দেহ আর বিশ্বাসের দুর্বলতা, যার ফলে সত্য চিনতে গিয়ে তারা দিশেহারা। কুরতুবী দুই শব্দে নাম দেন: নিফাক আর সংশয়। সা'দী পরিধিটা বাড়িয়ে দেন। তাঁর মতে রোগটা হতে পারে সংশয়ের (শুবহা), আবার হতে পারে কামনার (শাহওয়া)। দুটোর যে কোনোটাই অন্তরকে তার সুস্থতা আর ভারসাম্য থেকে বের করে দেয়। প্রথম দুজন বলছেন বিশ্বাসের অসুখের কথা। সা'দী যোগ করছেন চাওয়ার অসুখ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grudge Held Close",
          "bn": "বুকে চেপে রাখা ক্ষোভ"
        },
        "p": [
          {
            "en": "Adghan is the plural of dighn. Ibn Kathir defines it as what souls harbour of envy and rancour towards Islam, its people and those who stand up to support it. Ma'arif al-Qur'an gives secret enmity, rancour and malice. Al-Qurtubi's first definition is what is concealed of the hateful, and he then records that the precise sense was disputed: as-Suddi said their deceit, Ibn Abbas said their envy, Qutrub said their enmity, and others said their rancours. Al-Baghawi also cites Ibn Abbas for envy.",
            "bn": "আদগান শব্দটি দিগনের বহুবচন। ইবন কাসীরের সংজ্ঞায়, ইসলাম, মুসলমান আর ইসলামের সাহায্যে যারা দাঁড়ায় তাদের প্রতি মনের ভেতরে পুষে রাখা হিংসা ও আক্রোশ। মাআরিফুল কুরআন অর্থ দেয় গোপন শত্রুতা, আক্রোশ, বিদ্বেষ। কুরতুবীর প্রথম সংজ্ঞা: মনের ভেতরে লুকিয়ে রাখা অপ্রীতিকর জিনিস। এরপর তিনি জানান, সূক্ষ্ম অর্থ নিয়ে মতভেদ আছে। সুদ্দী বলেছেন তাদের প্রতারণা, ইবন আব্বাস (রাঃ) বলেছেন তাদের হিংসা, কুতরুব বলেছেন তাদের শত্রুতা, আর কেউ কেউ বলেছেন তাদের আক্রোশ। বাগাভীও ইবন আব্বাস (রাঃ) থেকে হিংসার অর্থটি আনেন।"
          },
          {
            "en": "Al-Qurtubi's word notes carry two pictures. To ittaghana a child is to hold him under one's arm, tucked against the side. And a daghin horse is one that will not give the running it has in it unless it is struck. He draws no lesson from either, but a reader can see the shape of the thing: a grudge is held close and out of sight, and it yields what it holds only under pressure. He also quotes a line of Amr ibn Kulthum: grudge upon grudge spreads against you and brings out the buried disease.",
            "bn": "শব্দের আলোচনায় কুরতুবী দুটি ছবি রেখে যান। ইদতাগানা মানে শিশুকে বগলের নিচে নিয়ে পাঁজরের সঙ্গে চেপে ধরা। আর দাগিন ঘোড়া সেটি, যার ভেতরে দৌড়ানোর শক্তি আছে, কিন্তু মার না খেলে তা দেয় না। এর কোনোটা থেকে তিনি কোনো শিক্ষা টানেন না। তবু পাঠক জিনিসটার আকার দেখতে পান। ক্ষোভ থাকে বুকের কাছে, চোখের আড়ালে। আর চাপ না এলে সে তার ভেতরের জিনিস বের করে না। কুরতুবী আমর ইবন কুলসুমের একটি পঙক্তিও উদ্ধৃত করেন: ক্ষোভের পর ক্ষোভ তোমার বিরুদ্ধে ছড়িয়ে পড়ে, আর বের করে আনে চাপা পড়া রোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Out, and Shown to Whom",
          "bn": "বের করে আনা, কার সামনে"
        },
        "p": [
          {
            "en": "At-Tabari reads the bringing out as a showing: will Allah not bring out what is in their hearts of grudges against the believers, and show it to them and make it plain, so that the believers come to know their hypocrisy and their bewilderment in their religion? Al-Baghawi says the same in fewer words. Ibn Kathir frames it as their belief that Allah would not uncover their affair to His believing servants, and answers that He will make it clear and plain, so that people of insight understand them.",
            "bn": "তাবারী বের করে আনাকে পড়েন দেখিয়ে দেওয়া হিসেবে। মুমিনদের বিরুদ্ধে তাদের অন্তরে যে ক্ষোভ, আল্লাহ কি তা বের করে মুমিনদের সামনে স্পষ্ট করে দেবেন না, যাতে মুমিনরা তাদের নিফাক আর দীন নিয়ে তাদের দিশেহারা অবস্থা চিনে ফেলে? বাগাভী একই কথা বলেন আরও সংক্ষেপে। ইবন কাসীর বিষয়টা সাজান তাদের ধারণা হিসেবে: আল্লাহ তাঁর মুমিন বান্দাদের সামনে তাদের ব্যাপারটা খুলে দেবেন না। তাঁর জবাব, অবশ্যই তিনি তা পরিষ্কার করে খুলে দেবেন, যাতে অন্তর্দৃষ্টিসম্পন্ন মানুষেরা তাদের বুঝে ফেলে।"
          },
          {
            "en": "Where did that happen? Ibn Kathir answers: Allah sent down Surat Bara'a about it, laying open their scandals and the acts that pointed to their hypocrisy, and for that reason the surah used to be called al-Fadiha, the Exposer. At-Tabari, commenting on the next verse, relays from Ibn Abbas and from ad-Dahhak that Allah made them known to the Prophet ﷺ in Bara'a, where He said: never pray over any of them who dies (9:84), and: you will never go out with me (9:83).",
            "bn": "এটা ঘটল কোথায়? ইবন কাসীরের উত্তর: আল্লাহ এ বিষয়ে সূরা বারাআত নাযিল করেন। সেখানে তিনি তাদের কেলেঙ্কারি আর নিফাকের প্রমাণ বহনকারী কাজগুলো খুলে দেখান। এ কারণেই সূরাটির আরেক নাম ছিল আল-ফাদিহা, অর্থাৎ যা মুখোশ খুলে দেয়। পরের আয়াতের আলোচনায় তাবারী ইবন আব্বাস (রাঃ) ও দাহহাক থেকে বর্ণনা আনেন যে আল্লাহ বারাআতেই নবী ﷺ-কে তাদের চিনিয়ে দিয়েছিলেন। সেখানে তিনি বলেন: তাদের কেউ মারা গেলে তুমি কখনো তার জানাযা পড়বে না (৯:৮৪)। আরও বলেন: তোমরা কখনো আমার সঙ্গে বের হবে না (৯:৮৩)।"
          },
          {
            "en": "Notice the form the exposure takes in these readings. In Ibn Kathir's words, what Bara'a lays open is their scandals and the acts they relied on that pointed to their hypocrisy. The grudge is not lifted out of a heart and put on display; it is shown through what its owners did. The knowledge of who held these grudges came from Allah, through the verses He sent, and not from anyone's guess about another person's heart.",
            "bn": "এই ব্যাখ্যাগুলোতে মুখোশ খোলার ধরনটা খেয়াল করার মতো। ইবন কাসীরের ভাষায়, বারাআত খুলে দেখায় তাদের কেলেঙ্কারি, আর তাদের সেই সব কাজ যা নিফাকের দিকে ইশারা করে। ক্ষোভটাকে অন্তর থেকে তুলে এনে প্রদর্শনীর মতো সাজিয়ে রাখা হয়নি। তা দেখানো হয়েছে তার মালিকদের কাজের মধ্য দিয়ে। কারা এই ক্ষোভ পুষে রাখত, সেই জ্ঞান এসেছিল আল্লাহর কাছ থেকে, তাঁর নাযিল করা আয়াতের মাধ্যমে। অন্যের অন্তর নিয়ে কারও অনুমান থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hardship Draws to the Surface",
          "bn": "কষ্টের সময় যা ভেসে ওঠে"
        },
        "p": [
          {
            "en": "As-Sa'di answers the question by appeal to Allah's wisdom. To think that Allah will not bring out what is in their hearts is, he says, a thought that does not befit His wisdom, because He must distinguish the truthful from the liar. The Muyassar closes on the same words: yes indeed, Allah distinguishes the truthful from the liar. As-Sa'di then names the means: trial by hardships. Whoever holds firm through them and whose faith endures is the believer in truth.",
            "bn": "সা'দী প্রশ্নটির জবাব দেন আল্লাহর হিকমতের দিক থেকে। তিনি বলেন, আল্লাহ তাদের অন্তরের জিনিস বের করে আনবেন না, এমন ধারণা তাঁর হিকমতের সঙ্গে মানায় না। কারণ সত্যবাদীকে মিথ্যাবাদী থেকে আলাদা করা তাঁর জন্য অবধারিত। মুয়াসসারও শেষ করে একই কথায়: অবশ্যই, আল্লাহ সত্যবাদীকে মিথ্যাবাদী থেকে আলাদা করেন। এরপর সা'দী উপায়টার নাম বলেন: বিপদ-আপদের পরীক্ষা। যে তাতে অটল থাকে, যার ঈমান তার মধ্যেও টিকে থাকে, সে-ই প্রকৃত মুমিন।"
          },
          {
            "en": "And the other? As-Sa'di describes one whom the trial turns back on his heels, who cannot bear it, and who, when the testing comes, panics and weakens in faith. Then what is in his heart of grudge comes out and his hypocrisy becomes plain. In his reading no one has to dig the grudge out. The person's own conduct under strain does it, which fits the restive horse in al-Qurtubi's word notes: what it holds comes out under pressure.",
            "bn": "আর অন্যজন? সা'দী এমন একজনের ছবি দেন, পরীক্ষা যাকে পেছনের দিকে ফিরিয়ে দেয়। সে সহ্য করতে পারে না। পরীক্ষা আসতেই সে অস্থির হয়ে পড়ে, তার ঈমান দুর্বল হয়ে যায়। তখন তার অন্তরের ক্ষোভ বেরিয়ে আসে, নিফাক স্পষ্ট হয়ে যায়। এই ব্যাখ্যায় কাউকে খুঁড়ে খুঁড়ে ক্ষোভটা বের করতে হয় না। চাপের মুখে মানুষের নিজের আচরণই তা করে দেয়। কুরতুবীর শব্দ-আলোচনার সেই একগুঁয়ে ঘোড়ার সঙ্গে এর মিল আছে: ভেতরে যা আছে, চাপ এলে তা বেরিয়ে আসে।"
          },
          {
            "en": "Two verses later, 47:31 says it outright: We will surely test you until We make evident those who strive among you and the patient. That verse has its own reflection here. The question of 47:29 is not answered by a sudden unveiling from outside. It is answered, again and again, by ordinary days that ask more of a person than words cost.",
            "bn": "দুই আয়াত পরে ৪৭:৩১ কথাটা সরাসরি বলে: আমি অবশ্যই তোমাদের পরীক্ষা করব, যতক্ষণ না তোমাদের মধ্যে যারা জিহাদ করে আর যারা ধৈর্য ধরে, তাদের প্রকাশ করে দিই। ওই আয়াত নিয়ে এই সংকলনে আলাদা আলোচনা আছে। ৪৭:২৯-এর প্রশ্নের উত্তর বাইরে থেকে হঠাৎ কোনো পর্দা সরিয়ে আসে না। উত্তর আসে বারবার, সাধারণ দিনগুলোর ভেতর দিয়ে, যখন মুখের কথার চেয়ে বেশি কিছু দিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Had We Willed, a Mark",
          "bn": "চাইলে চিহ্ন দিয়েই"
        },
        "p": [
          {
            "en": "The next verse continues the thought: wa-law nasha'u la-araynakahum fa-la-'araftahum bi-simahum. Had We willed, We would have shown them to you, and you would have known them by their mark. At-Tabari and al-Baghawi take show them to you as make them known to you, and at-Tabari cites the Arab idiom I will show you what I do, meaning I will let you know. Al-Baghawi relays from az-Zajjaj: had We willed, We would have set a sign on the hypocrites by which you would know them.",
            "bn": "পরের আয়াত ভাবনাটা এগিয়ে নেয়: ওয়ালাও নাশাউ লাআরাইনাকাহুম ফালাআরাফতাহুম বিসীমাহুম। আমি চাইলে তোমাকে তাদের দেখিয়ে দিতাম, আর তুমি তাদের চিহ্ন দেখেই চিনে ফেলতে। তাবারী ও বাগাভী দেখিয়ে দেওয়ার অর্থ নেন চিনিয়ে দেওয়া। তাবারী আরবদের একটি বাকরীতি উদ্ধৃত করেন: আমি কী করি তোমাকে দেখাব, মানে তোমাকে জানাব। বাগাভী যাজ্জাজ থেকে আনেন: আমি চাইলে মুনাফিকদের গায়ে এমন চিহ্ন দিয়ে দিতাম, যা দেখে তুমি তাদের চিনতে।"
          },
          {
            "en": "Ibn Kathir notes what did not happen. Allah did not do this with all the hypocrites, he says, out of a covering He keeps over His creation, carrying affairs on the outward presumption of soundness, and returning secrets to the One who knows them. Ma'arif al-Qur'an makes the same point from the grammar: law, if, signals a supposition that does not occur or is unlikely, so His wisdom and clemency kept the rule that worldly matters are decided by what appears and matters of the heart are left to Allah.",
            "bn": "যা ঘটেনি, ইবন কাসীর সেটার দিকে দৃষ্টি দেন। তিনি বলেন, আল্লাহ সব মুনাফিকের বেলায় এমনটা করেননি। এর কারণ, তিনি তাঁর সৃষ্টির উপর পর্দা রাখেন। বিষয়গুলোকে তিনি বাইরের নির্দোষ চেহারার উপর চলতে দেন, আর গোপন কথা ফিরিয়ে দেন তাঁর কাছে, যিনি তা জানেন। মাআরিফুল কুরআন একই কথা বলে ব্যাকরণ থেকে। লাও, অর্থাৎ যদি, এমন অনুমান বোঝায় যা ঘটে না বা ঘটার সম্ভাবনা কম। তাই আল্লাহর হিকমত ও সহনশীলতা এই নিয়ম বহাল রেখেছে: দুনিয়ার বিষয়ের ফয়সালা হবে বাইরের অবস্থা দেখে, আর অন্তরের ব্যাপার থাকবে আল্লাহর হাতে।"
          },
          {
            "en": "The commentators differ on how far the showing went. At-Tabari, on the mark, adds that Allah did then make them known to him. Ibn Kathir says He did not do it with all of them. Either way the knowing ran from Allah to His Messenger ﷺ, and on Ma'arif's reading of the if, the general rule for everyone else stayed with what appears.",
            "bn": "দেখিয়ে দেওয়া কতদূর গড়িয়েছিল, তা নিয়ে মুফাসসিরদের কথায় ফারাক আছে। চিহ্নের আলোচনায় তাবারী যোগ করেন, এরপর আল্লাহ সত্যিই নবী ﷺ-কে তাদের চিনিয়ে দিয়েছিলেন। ইবন কাসীর বলেন, সবার বেলায় তিনি এটা করেননি। যেভাবেই হোক, এই চেনা এসেছিল আল্লাহর কাছ থেকে তাঁর রাসূল ﷺ-এর কাছে। আর মাআরিফুল কুরআনের যদি-র ব্যাখ্যা অনুযায়ী, বাকি সবার জন্য সাধারণ নিয়ম রয়ে গেল বাইরের অবস্থার উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Turned From Its Course",
          "bn": "পথ বাঁকানো কথা"
        },
        "p": [
          {
            "en": "Wa-la-ta'rifannahum fi lahni l-qawl: and you will surely know them by the tone of their speech. Al-Qurtubi glosses lahn al-qawl as its drift and meaning. He traces the word to lahn in grammar, a departure from the correct form, and relays from Abu Zayd that lahantu lahu means I said something to him that he understood and that stayed hidden from others. Al-Baghawi says the root meaning is turning speech away from its direction.",
            "bn": "ওয়ালাতা'রিফান্নাহুম ফী লাহনিল কাওল: আর তুমি অবশ্যই তাদের চিনবে তাদের কথার ধরন থেকে। কুরতুবী লাহনুল কাওলের ব্যাখ্যা দেন কথার ভেতরের ইঙ্গিত আর অর্থ হিসেবে। শব্দটির মূল তিনি খুঁজে পান ব্যাকরণের লাহনে, যার মানে শুদ্ধ রূপ থেকে সরে যাওয়া। আবু যায়দ থেকে তিনি আনেন, লাহানতু লাহু মানে আমি তাকে এমন কথা বললাম যা সে বুঝল, অথচ অন্যদের কাছে তা গোপন রইল। বাগাভী বলেন, শব্দটির মূল অর্থ কথাকে তার নিজের দিক থেকে ঘুরিয়ে দেওয়া।"
          },
          {
            "en": "What did that sound like? Al-Baghawi says the Prophet ﷺ would know them by what they hinted at, belittling his affair and that of the Muslims and mocking them. Al-Qurtubi gives another view under it is said: the hypocrites addressed the Prophet ﷺ in words they had agreed on among themselves, and he took what he heard in its usual outward sense until Allah alerted him. Ibn Kathir relays a saying of Uthman (RA): no one hides a secret but Allah shows it on the pages of his face and the slips of his tongue.",
            "bn": "কথাগুলো শোনাত কেমন? বাগাভী বলেন, তারা যে ইঙ্গিত দিত, তা দিয়েই নবী ﷺ তাদের চিনতেন। সেই ইঙ্গিতে থাকত তাঁর আর মুসলমানদের ব্যাপারকে হেয় করা আর তাদের নিয়ে ঠাট্টা। কুরতুবী 'বলা হয়' কথাটি জুড়ে আরেকটি মত আনেন। মুনাফিকরা নিজেদের মধ্যে ঠিক করে রাখা শব্দে নবী ﷺ-এর সঙ্গে কথা বলত। তিনি শুনতেন আর প্রচলিত বাইরের অর্থেই তা গ্রহণ করতেন, যতক্ষণ না আল্লাহ তাঁকে সতর্ক করে দেন। ইবন কাসীর উসমান (রাঃ)-এর একটি উক্তি আনেন: কেউ কোনো গোপন কথা লুকালে আল্লাহ তা ফুটিয়ে তোলেন তার চেহারার পাতায় আর তার জিভের অসতর্ক কথায়।"
          },
          {
            "en": "As-Sa'di puts it in an image: tongues are the ladles of hearts, and what is in the heart, good or bad, comes up in them. Al-Baghawi and al-Qurtubi then relay from Anas (RA) that after this verse none of the hypocrites was hidden from the Messenger ﷺ, and al-Qurtubi adds from al-Kalbi that after it was revealed no hypocrite spoke in his presence without his knowing him. Al-Qurtubi adds that Allah made it known to him by revelation or by a sign He taught him. Both relay these without a chain or a grading.",
            "bn": "সা'দী কথাটা বলেন একটি ছবিতে: জিভ হলো অন্তরের হাতা। অন্তরে ভালো-মন্দ যা আছে, জিভ দিয়েই তা উঠে আসে। এরপর বাগাভী ও কুরতুবী আনাস (রাঃ) থেকে বর্ণনা করেন যে এ আয়াতের পর কোনো মুনাফিক রাসূল ﷺ-এর কাছে গোপন থাকেনি। কুরতুবী কালবী থেকে আরও আনেন, আয়াতটি নাযিল হওয়ার পর কোনো মুনাফিক তাঁর সামনে কথা বললেই তিনি তাকে চিনে ফেলতেন। কুরতুবী আরও বলেন, আল্লাহ তাঁকে তা জানিয়েছিলেন ওয়াহীর মাধ্যমে, অথবা এমন কোনো আলামতের মাধ্যমে যা আল্লাহ নিজেই তাঁকে চিনিয়েছিলেন। দুজনেই এসব আনেন কোনো সনদ বা মান উল্লেখ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Are Not Ours to Read",
          "bn": "অন্তর পড়ার ভার আমাদের নয়"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse describes the hypocrites of the Prophet's time as the text describes them, and it licenses nothing against any living Muslim or community. It gives no one the right to accuse others of hidden hatred. The knowing in 47:30 was given to the Messenger ﷺ by Allah, by revelation or a sign Allah taught him, in al-Qurtubi's words. No reader inherits it. Whoever uses this verse to brand a fellow Muslim a secret enemy claims for himself a knowing that came only from Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের মুনাফিকদের বর্ণনা দেয়, কুরআন যেভাবে দিয়েছে ঠিক সেভাবে। আজকের কোনো জীবিত মুসলিম বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। অন্যের বিরুদ্ধে লুকানো বিদ্বেষের অভিযোগ তোলার অধিকার এটি কাউকে দেয় না। ৪৭:৩০-এর সেই চেনা আল্লাহ দিয়েছিলেন তাঁর রাসূল ﷺ-কে। কুরতুবীর ভাষায় তা এসেছিল ওয়াহী বা আল্লাহর শেখানো আলামতের মাধ্যমে। কোনো পাঠক তার উত্তরাধিকারী নয়। এ আয়াত দিয়ে যে কোনো মুসলিম ভাইকে গোপন শত্রু বলে দাগ দেয়, সে এমন জ্ঞান নিজের বলে দাবি করে, যা কেবল আল্লাহর কাছ থেকে এসেছিল।"
          },
          {
            "en": "Even with that knowledge, the community dealt with what appeared. Ibn Zayd, relayed by at-Tabari and al-Qurtubi, says Allah showed them to the Prophet ﷺ and ordered that they be put out of the mosque, but they refused to let go of la ilaha illa Allah. Because they held to it, their blood was protected, and by it they married and were given in marriage. Ibn Kathir's phrase fits: affairs are carried on their outward soundness, and secrets are returned to Him who knows them.",
            "bn": "এই জ্ঞান থাকার পরেও মুসলিম সমাজ চলেছে বাইরের অবস্থা দেখে। তাবারী ও কুরতুবী ইবন যায়দ থেকে আনেন: আল্লাহ নবী ﷺ-কে তাদের দেখিয়ে দিয়েছিলেন এবং মসজিদ থেকে তাদের বের করে দেওয়ার আদেশ দিয়েছিলেন। কিন্তু তারা লা ইলাহা ইল্লাল্লাহ আঁকড়ে থাকল, ছাড়ল না। এই কালিমা ধরে রাখার কারণেই তাদের রক্ত নিরাপদ রইল। এরই ভিত্তিতে তারা বিয়ে করল, তাদের সঙ্গে বিয়েও হলো। ইবন কাসীরের কথাটা এখানে খাপ খায়: বিষয়গুলো চলে বাইরের নির্দোষ চেহারার উপর, আর গোপন কথা ফিরে যায় তাঁর কাছে, যিনি তা জানেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi cite a hadith for the word alhan; it is general and not attached to this verse. Al-Bukhari (7169) records from Umm Salama (RA) that the Messenger of Allah ﷺ said: \"I am only a human being, and you bring your disputes to me, and perhaps one of you is more eloquent in his case than another, so I judge according to what I hear. So whoever I give something of his brother's right, let him not take it, for I am only cutting off for him a piece of the Fire.\" (our translation) No sound hadith is attached to 47:29 itself in the commentaries read for it.",
            "bn": "আলহান শব্দের আলোচনায় কুরতুবী ও বাগাভী একটি হাদীস আনেন। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। বুখারী (৭১৬৯) উম্মে সালামা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আমি তো একজন মানুষমাত্র। তোমরা তোমাদের বিবাদ নিয়ে আমার কাছে আস। হতে পারে তোমাদের কেউ নিজের দাবি অন্যজনের চেয়ে বেশি গুছিয়ে বলতে পারে, আর আমি যা শুনি সে অনুযায়ী ফয়সালা করি। তাই আমি যাকে তার ভাইয়ের হক থেকে কিছু দিয়ে দিই, সে যেন তা না নেয়। কারণ আমি তো তাকে আগুনের একটা টুকরো কেটে দিচ্ছি।\" (আমাদের অনুবাদ) এই তাফসীরগুলোতে ৪৭:২৯-এর সঙ্গে কোনো সহীহ হাদীস যুক্ত পাওয়া যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "And Allah Knows Your Deeds",
          "bn": "আর আল্লাহ তোমাদের আমল জানেন"
        },
        "p": [
          {
            "en": "Verse 47:30 does not end with the hypocrites. Its last clause turns to everyone listening: wa-Allahu ya'lamu a'malakum, and Allah knows your deeds. At-Tabari explains that whoever among you acts in obedience to Him is not hidden from Him, nor whoever goes against it, and He will repay all of you for them. The address has widened from them to you.",
            "bn": "৪৭:৩০ আয়াত মুনাফিকদের কথায় শেষ হয় না। তার শেষ বাক্য ফিরে তাকায় শ্রোতাদের সবার দিকে: ওয়াল্লাহু ইয়া'লামু আ'মালাকুম, আর আল্লাহ তোমাদের আমল জানেন। তাবারী ব্যাখ্যা করেন, তোমাদের মধ্যে কে তাঁর আনুগত্যে আমল করে আর কে তার বিপরীত চলে, কেউই তাঁর কাছে গোপন নয়। আর তিনি তোমাদের সবাইকে সে অনুযায়ী প্রতিদান দেবেন। সম্বোধন এখন তাদের থেকে সরে এসেছে তোমাদের দিকে।"
          },
          {
            "en": "So the verse is a poor weapon and a good mirror. As-Sa'di's disease included desire as well as doubt, and a grudge against a brother can sit pressed down in a heart that has never doubted Islam. The question, did you think Allah would never bring it out, is best answered by whoever carries it, and early: not by hiding it more skilfully, but by letting it go. What is cleared out of the heart has nothing left to surface, on the tongue or anywhere else.",
            "bn": "তাই এ আয়াত অস্ত্র হিসেবে অচল, আয়না হিসেবে চমৎকার। সা'দীর বর্ণনায় রোগের মধ্যে সংশয়ের পাশাপাশি কামনাও ছিল। আর কোনো ভাইয়ের বিরুদ্ধে ক্ষোভ এমন অন্তরেও চেপে বসে থাকতে পারে, ইসলাম নিয়ে যার কখনো কোনো সন্দেহ জাগেনি। তোমরা কি ভেবেছিলে আল্লাহ এটা কখনো বের করে আনবেন না? এ প্রশ্নের সবচেয়ে ভালো জবাব দিতে পারে সে নিজেই, যে ক্ষোভটা বয়ে বেড়াচ্ছে, আর তা আগেভাগেই। আরও নিপুণভাবে লুকিয়ে নয়, বরং ক্ষোভটা ছেড়ে দিয়ে। অন্তর থেকে যা সাফ হয়ে গেছে, জিভে বা অন্য কোথাও তার ভেসে ওঠার আর কিছু থাকে না।"
          }
        ]
      }
    ]
  },
  "47:30": {
    "sections": [
      {
        "h": {
          "en": "By His Will Alone",
          "bn": "কেবল তাঁরই ইচ্ছায়"
        },
        "p": [
          {
            "en": "The question in 47:29 was whether these people thought their hidden grudges would never be brought out. Ar-Razi hears a second question behind this verse. If Allah brings out what they conceal, someone might say, why has He not done so already? The answer, as he reads it, is wa-law nasha'u: and if We willed. The delay is by His will alone and not from any fear of them, unlike the secrets of powerful men, which people do not spread because they fear them. La-araynakahum, We would have shown them to you, then means that nothing holds Us back.",
            "bn": "৪৭:২৯ আয়াতের প্রশ্ন ছিল, এই লোকেরা কি ভেবেছে তাদের লুকানো বিদ্বেষ কোনোদিন বের করে আনা হবে না? এ আয়াতের পেছনে রাযী আরেকটি প্রশ্ন শুনতে পান। আল্লাহ যদি তাদের গোপন কথা বের করেই আনেন, তবে এখনো আনলেন না কেন? তাঁর পাঠে জবাব হলো ওয়ালাও নাশাউ: আর আমি যদি চাইতাম। দেরিটা কেবল আল্লাহর ইচ্ছায়, তাদের ভয়ে নয়। ক্ষমতাবানদের গোপন কথা মানুষ ভয়ে ফাঁস করে না, এখানে ব্যাপারটা তেমন নয়। লাআরাইনাকাহুম, আমি অবশ্যই আপনাকে তাদের দেখিয়ে দিতাম, মানে দাঁড়ায়: আমাকে ঠেকানোর কিছু নেই।"
          },
          {
            "en": "Tantawi opens in a similar way: the verse makes plain some of the signs of Allah's power, and nothing defeats that power. The reflection on 47:29 has already told what the showing means, and the covering that Ibn Kathir sees in its being withheld. Here the attention stays on the rest of the wording, and finishes where the verse does, with deeds.",
            "bn": "তানতাবীর শুরুটাও কাছাকাছি: আয়াতটি আল্লাহর ক্ষমতার কিছু নিদর্শন স্পষ্ট করে, আর সে ক্ষমতাকে কোনো কিছুই হার মানাতে পারে না। দেখানোর অর্থ কী, আর না দেখানোর মধ্যে ইবন কাসীর কোন আড়াল দেখেন, ৪৭:২৯-এর আলোচনায় তা বলা হয়ে গেছে। এখানে নজর থাকবে বাকি শব্দগুলোয়। শেষ হবে আয়াত যেখানে শেষ হয়, আমলের কথায়।"
          },
          {
            "en": "The sentence could have stopped at We would have shown them to you. It goes on: fa-la-'araftahum, and you would have known them. Ar-Razi explains what this second verb adds. Making a thing known does not always end in knowing. People say, I informed him and he did not know; I explained it to him and he did not understand. So the verse speaks of a making-known that carries the knowledge with it, both arriving together. He takes that as a pointer to how strong this showing would have been.",
            "bn": "বাক্যটি 'আমি আপনাকে তাদের দেখিয়ে দিতাম' বলেই থামতে পারত। কিন্তু এগিয়ে গেল: ফালাআরাফতাহুম, ফলে আপনি তাদের চিনে ফেলতেন। দ্বিতীয় ক্রিয়াটি কী যোগ করল, রাযী তা বুঝিয়ে দেন। জানানো হলেই জানা হয়ে যায় না। লোকে বলে, ওকে জানালাম, তবু সে জানল না। ওকে বোঝালাম, তবু সে বুঝল না। আয়াতটি তাই এমন জানানোর কথা বলছে, যার ভেতরেই জানাটা থাকে। দুটো আসে একসঙ্গে। তাঁর মতে এতে ইশারা আছে, সেই চিনিয়ে দেওয়া কতটা জোরালো হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mark Like a Brand",
          "bn": "দাগানো ছাপের মতো চিহ্ন"
        },
        "p": [
          {
            "en": "What is a sima? Ibn 'Ashur calls it a mark that stays with its owner, and derives it from wasm, putting a mark on something. As-Sa'di is close to him: their marks, he says, which are like a brand on their faces. Ibn 'Ashur recalls the same word in 2:273, where it belongs to the needy who do not press people for help.",
            "bn": "সীমা কাকে বলে? ইবন আশূরের মতে এ এমন চিহ্ন, যা নিজের মালিকের সঙ্গে লেগেই থাকে। শব্দটি তিনি আনেন ওয়াসম থেকে, যার মানে কোনো কিছুতে চিহ্ন দেওয়া। সা'দীর কথাও কাছাকাছি: তাদের চিহ্ন, যা তাদের মুখে দাগানো ছাপের মতো। ইবন আশূর মনে করিয়ে দেন, ২:২৭৩ আয়াতেও শব্দটি আছে। সেখানে তা সেই অভাবীদের, যারা মানুষের কাছে নাছোড় হয়ে চায় না।"
          },
          {
            "en": "For ar-Razi the apparent sense is that Allah, had He willed, would have put a sign on their faces or changed their form, and he cites 36:67. In the verse itself that visible mark stands under an if, and no reader is told what it would look like. So, before going further: the verse describes hypocrites of the Prophet's ﷺ own time, names none of them, and licenses nothing against any living person or community.",
            "bn": "রাযীর কাছে বাহ্যিক অর্থ হলো, আল্লাহ চাইলে তাদের মুখে কোনো চিহ্ন দিয়ে দিতেন বা তাদের আকৃতি বদলে দিতেন। এর সঙ্গে তিনি ৩৬:৬৭ উদ্ধৃত করেন। আয়াতের নিজের ভাষায় চোখে দেখা সেই চিহ্নের কথা এসেছে 'যদি'-র অধীনে, আর তা দেখতে কেমন হতো, কোনো পাঠককে তা জানানো হয়নি। তাই এগোনোর আগেই বলে রাখা দরকার: আয়াতটি নবী ﷺ-এর নিজের যুগের মুনাফিকদের বর্ণনা দেয়, কারও নাম নেয় না, আর আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One If, One Oath",
          "bn": "এক যদি, এক কসম"
        },
        "p": [
          {
            "en": "Az-Zamakhshari asks what a careful reader would ask. There is a lam in fa-la-'araftahum and a lam in wa-la-ta'rifannahum, and you will surely know them; what is the difference? The first, he answers, belongs to the reply of law, if. It is the lam of la-araynakahum, repeated on the verb joined to it. The second comes with the nun, in reply to an oath that has been left out. Ar-Razi supplies the oath: you will know them, by Allah. Al-Jalalayn and al-Alusi read it the same way. One knowing hangs on an if. The other is sworn.",
            "bn": "মনোযোগী পাঠক যে প্রশ্ন করবেন, যামাখশারী সেটাই তোলেন। ফালাআরাফতাহুম শব্দে একটি লাম আছে, আবার ওয়ালাতা'রিফান্নাহুম, আর আপনি অবশ্যই তাদের চিনবেন, সেখানেও একটি লাম। ফারাকটা কোথায়? তাঁর জবাব: প্রথমটি এসেছে লাও, অর্থাৎ যদি-র জবাবে। এটি লাআরাইনাকাহুমের সেই লাম, পরের ক্রিয়ায় আবার এসেছে। দ্বিতীয়টি এসেছে নূনের সঙ্গে, উহ্য এক কসমের জবাবে। কসমটা রাযী মুখে এনে দেন: আল্লাহর কসম, আপনি তাদের চিনবেন। জালালাইন ও আলূসীও এভাবেই পড়েন। এক চেনা ঝুলে আছে যদি-র উপর, অন্য চেনার উপর কসম।"
          },
          {
            "en": "Ibn 'Ashur says why the second clause was needed. The if could leave the impression that no such knowledge would come, so the verse guards against it: if We do not show them to you by their marks, you will certainly come to know them from the lahn of their speech. He explains that knowing as inspiration, ilham, which Allah places in His Messenger's ﷺ knowledge. And why through speech and not a mark? To leave Allah's way in the order of creation standing as far as possible, he says, since that way arises from wisdom.",
            "bn": "দ্বিতীয় বাক্যের দরকার কেন হলো, ইবন আশূর তা বলেন। যদি শুনে মনে হতে পারত, চেনার ব্যাপারটা বুঝি ঘটবেই না। সেই ভুল ধারণা ঠেকাতেই কথাটা এসেছে: চিহ্ন দিয়ে যদি না-ও দেখাই, তাদের কথার লাহন থেকে আপনি তাদের নিশ্চয়ই চিনে নেবেন। এই চেনাকে তিনি ব্যাখ্যা করেন ইলহাম দিয়ে, যা আল্লাহ তাঁর রাসূল ﷺ-এর জ্ঞানে দিয়ে দেন। চিহ্ন না দিয়ে কথার পথ কেন? তাঁর উত্তর, সৃষ্টির শৃঙ্খলায় আল্লাহর যে নিয়ম, তা যতটা সম্ভব বহাল রাখতে। কারণ সে নিয়মের উৎস হিকমত।"
          },
          {
            "en": "Was the mark ever shown? Ibn 'Ashur allows both answers. Perhaps Allah willed it and showed them, for Anas (RA) is reported, without a chain, to have said that the Prophet ﷺ knew them by their mark. Or perhaps He said this to honour His Messenger ﷺ and did not show them. Al-Alusi finds a difficulty in that report, since if appears to mean that it did not happen; it is as though Anas took it as a promise, he says, one later kept. At-Tabari's view is in the reflection on 47:29. No side is taken here.",
            "bn": "চিহ্নটা কি শেষ পর্যন্ত দেখানো হয়েছিল? ইবন আশূর দুটো উত্তরেরই জায়গা রাখেন। হতে পারে আল্লাহ তা চেয়েছেন এবং দেখিয়েও দিয়েছেন, যেমন আনাস (রাঃ) থেকে সনদ ছাড়া বর্ণিত আছে যে নবী ﷺ তাদের চিহ্ন দেখে চিনতেন। আবার হতে পারে কথাটা বলা হয়েছে রাসূল ﷺ-এর সম্মানে, তাদের দেখানো হয়নি। আনাস (রাঃ)-এর বর্ণনায় আলূসী একটা জটিলতা দেখেন। যদি শব্দের বাহ্যিক ইঙ্গিত হলো, ব্যাপারটা ঘটেনি। তিনি বলেন, আনাস যেন একে ধরেছেন এমন ওয়াদা হিসেবে, যা পরে পূরণ হয়েছে। তাবারীর মত আছে ৪৭:২৯-এর আলোচনায়। এখানে কোনো পক্ষ নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lahn in Three Readings",
          "bn": "লাহন শব্দের তিন পাঠ"
        },
        "p": [
          {
            "en": "Ar-Razi lists three ways to take fi lahni l-qawl. First, lahn is the meaning of what is said, and then the question is whose speech. It may be theirs, words whose sense is hypocrisy, such as our houses are exposed (33:13), or what they said about returning to Madinah (63:8). Or it may be Allah's own speech: you will know them through the meaning of what He has said, in verses from which their state can be learned. His examples are 24:62 and 8:2, and both of these describe the believers.",
            "bn": "ফী লাহনিল কাওল বোঝার তিনটি পথ রাযী সাজিয়ে দেন। প্রথম পথে লাহন মানে কথার অর্থ। তখন প্রশ্ন ওঠে, কার কথা? হতে পারে তাদেরই কথা, যার অর্থ দাঁড়ায় নিফাক। যেমন, আমাদের ঘরবাড়ি অরক্ষিত (৩৩:১৩), কিংবা মদীনায় ফেরা নিয়ে তারা যা বলেছিল (৬৩:৮)। আবার হতে পারে আল্লাহর কথা। তখন মানে হবে, আল্লাহ যা বলেছেন তার অর্থ থেকে আপনি তাদের চিনবেন, কারণ সেসব আয়াতে তাদের অবস্থা জানা যায়। তাঁর উদাহরণ ২৪:৬২ ও ৮:২, আর দুটিতেই আছে মুমিনদের বর্ণনা।"
          },
          {
            "en": "Second, lahn is a leaning of speech away from what is right, because they said what they did not believe. One of his examples is 63:1. There they declare, we bear witness that you are the Messenger of Allah, and the verse replies that Allah knows he is His Messenger, and bears witness that the hypocrites are lying. By the verse's own words the statement is true; the lie is in their claim to mean it. Third, lahn is the hidden side of speech, which the Prophet ﷺ understands and others do not. Ar-Razi sets the three down without choosing one.",
            "bn": "দ্বিতীয় পথে লাহন মানে সঠিক থেকে কথার হেলে পড়া, কারণ তারা যা বিশ্বাস করত না তা-ই মুখে বলত। তাঁর একটি উদাহরণ ৬৩:১। সেখানে তারা বলে, আমরা সাক্ষ্য দিচ্ছি আপনি আল্লাহর রাসূল। আয়াত জবাব দেয়, আল্লাহ জানেন আপনি তাঁর রাসূল, আর আল্লাহ সাক্ষ্য দিচ্ছেন যে মুনাফিকরা মিথ্যাবাদী। আয়াতের নিজের ভাষাতেই কথাটা সত্য। মিথ্যা হলো মন থেকে বলার দাবিটা। তৃতীয় পথে লাহন হলো কথার আড়ালের দিক, যা নবী ﷺ বোঝেন, অন্যরা বোঝে না। তিনটি মতই রাযী পাশাপাশি রাখেন, কোনো একটি বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hinting Is Not the Crime",
          "bn": "ইশারায় বলা দোষের নয়"
        },
        "p": [
          {
            "en": "The word itself need not carry guilt. Al-Alusi quotes ar-Raghib: lahn is turning speech from its usual course, and it has two kinds. One spoils the grammar or garbles the word, and is blamed. The other moves from open statement to hint and implication, and as eloquence it is praised; this is the kind he says the verse means. Al-Qurtubi cites a poet for whom the best speech is lahn, known by its sense without being spelled out. Ibn 'Ashur counts among its forms even the technical words of a science.",
            "bn": "শব্দটা নিজে দোষের না-ও হতে পারে। আলূসী রাগিবের কথা আনেন: লাহন হলো কথাকে তার চেনা পথ থেকে সরিয়ে নেওয়া, আর তা দুই রকম। একটিতে ব্যাকরণ নষ্ট হয় বা শব্দ বিকৃত হয়, সেটা নিন্দার। অন্যটি সোজা কথা ছেড়ে ইশারা আর ইঙ্গিতে যায়, ভাষার সৌন্দর্যের দিক থেকে সেটা প্রশংসার। রাগিব বলেন, আয়াতে এই দ্বিতীয়টিই উদ্দেশ্য। কুরতুবী এক কবির কথা আনেন, যাঁর কাছে সেরা কথা হলো লাহন, যা খুলে না বললেও অর্থে ধরা পড়ে। কোনো শাস্ত্রের পরিভাষাকেও ইবন আশূর এর ভেতর ধরেন।"
          },
          {
            "en": "So a hint is a tool, and what counts is what it carries. Az-Zamakhshari and al-Alusi relay from Ibn 'Abbas (RA), without a chain, an example of how these people spoke. They would say: what reward is there for us if we obey? They would not say: what punishment is upon us if we disobey? To our ear the first question, taken alone, is neither false nor rude, and a believer may well ask it in hope. In their mouths, what tells is the half left out. Al-Jalalayn describe what they said in the Prophet's ﷺ presence as allusions that amounted to an attack on the Muslims.",
            "bn": "ইশারা তাই একটা হাতিয়ার মাত্র, আসল কথা হলো তা কী বয়ে আনে। এই লোকেরা কীভাবে কথা বলত, তার এক নমুনা যামাখশারী ও আলূসী ইবন আব্বাস (রাঃ) থেকে আনেন, সনদ ছাড়া। তারা বলত: আনুগত্য করলে আমাদের সওয়াব কী? বলত না: নাফরমানি করলে আমাদের শাস্তি কী? আমাদের কানে, আলাদা করে ধরলে প্রথম প্রশ্নে মিথ্যা নেই, বেয়াদবিও নেই। একজন মুমিনও আশা নিয়ে তা করতে পারেন। তাদের মুখে যা ধরিয়ে দেয়, তা হলো বাদ রাখা অর্ধেকটা। জালালাইনের বর্ণনায়, নবী ﷺ-এর সামনে তারা এমন ইঙ্গিত করত যা মুসলমানদের উপর আক্রমণেরই শামিল।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knew and Kept Quiet",
          "bn": "জেনেও প্রকাশ করেননি"
        },
        "p": [
          {
            "en": "What was done with such knowledge? Ar-Razi says the Prophet ﷺ knew the hypocrite and did not make his case public, until Allah gave him leave to do so and barred him from praying over their dead and standing at their graves (9:84). Ibn 'Ashur mentions what is related from Hudhayfa (RA), which suggests that the Prophet ﷺ had made the hypocrites, or some of them, known to him. If that is sound, Ibn 'Ashur adds, Allah still did not command that they be treated as anything other than Muslims.",
            "bn": "এই জ্ঞান দিয়ে কী করা হয়েছিল? রাযী বলেন, নবী ﷺ মুনাফিককে চিনতেন, কিন্তু তার ব্যাপার প্রকাশ করতেন না। পরে আল্লাহ প্রকাশের অনুমতি দিলেন, আর তাদের জানাযা পড়তে ও কবরের পাশে দাঁড়াতে নিষেধ করলেন (৯:৮৪)। হুযাইফা (রাঃ) থেকে যা বর্ণিত, ইবন আশূর তা উল্লেখ করেন। তা থেকে বোঝা যায়, নবী ﷺ তাঁকে মুনাফিকদের, অন্তত কয়েকজনের, পরিচয় জানিয়েছিলেন। ইবন আশূর যোগ করেন, এ কথা সহীহ হলেও আল্লাহ তাদের সঙ্গে মুসলমান ছাড়া অন্য কিছু হিসেবে আচরণ করার আদেশ দেননি।"
          },
          {
            "en": "In Sahih al-Bukhari (4658), a general narration no commentary read here attaches to this verse, Zayd ibn Wahb says: \"We were with Hudhayfa and he said: None remain of the people of this verse but three, and none of the hypocrites but four. A bedouin said: You, the Companions of Muhammad ﷺ, tell us things and we do not know. What, then, of these people who break into our houses and steal our valuables? He said: Those are the wrongdoers. Yes, none of them remain but four. One of them is an old man who, if he drank cold water, would not feel its coldness.\" (our translation)",
            "bn": "সহীহ বুখারীতে (৪৬৫৮) একটি সাধারণ বর্ণনা আছে। এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জুড়ে দেয়নি। যায়দ ইবন ওয়াহব বলেন: \"আমরা হুযাইফার কাছে ছিলাম। তিনি বললেন: এই আয়াতের লোকদের মধ্যে তিনজন ছাড়া কেউ বাকি নেই, আর মুনাফিকদের মধ্যে চারজন ছাড়া কেউ বাকি নেই। এক বেদুইন বলল: আপনারা, মুহাম্মাদ ﷺ-এর সাহাবীরা, আমাদের নানা কথা বলেন, আর আমরা জানি না। তাহলে এই যারা আমাদের ঘর ভেঙে ঢোকে আর দামি জিনিস চুরি করে, তাদের ব্যাপারটা কী? তিনি বললেন: ওরা ফাসেক। হ্যাঁ, তাদের চারজন ছাড়া কেউ বাকি নেই। তাদের একজন এমন বৃদ্ধ যে ঠান্ডা পানি খেলেও তার শীতলতা টের পায় না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The published English gives the verse he meant as 9:12. These are a Companion's words, not a saying of the Prophet ﷺ. What strikes us is how closely he guards the label. The bedouin has a real grievance. Hudhayfa (RA) gives the thieves a hard name, but he does not give them that one. Of the four, the hypocrites he began with, he names nobody, and his count belongs to his own day; it gives us nothing to count with. A man reported to have been told more than others was the slower to point.",
            "bn": "প্রকাশিত ইংরেজি অনুবাদে তাঁর বলা আয়াতটি ৯:১২। এগুলো একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। আমাদের চোখে পড়ে, মুনাফিক নামটা তিনি কত সাবধানে আগলে রাখেন। বেদুইনের অভিযোগটা সত্যিকারের। হুযাইফা (রাঃ) চোরদের কড়া নামই দেন, কিন্তু ওই নামটা দেন না। আর যে চারজন মুনাফিকের কথা দিয়ে শুরু করেছিলেন, তাদের কারও নাম নিলেন না। তাঁর গোনাটাও তাঁর নিজের সময়ের, তা দিয়ে আমাদের গোনার কিছু নেই। যাঁকে অন্যদের চেয়ে বেশি জানানো হয়েছিল বলে বর্ণনা আছে, আঙুল তুলতে তিনিই ছিলেন ধীর।"
          }
        ]
      },
      {
        "h": {
          "en": "No Listener Inherits That Ear",
          "bn": "সেই কান আর কারও নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. Nobody today may be called a hypocrite for a face, an accent, a clumsy sentence, a joke or a silence. In these commentaries the knowing belongs to the Prophet ﷺ: Ibn 'Ashur calls it inspiration placed in his knowledge, and Ma'arif al-Qur'an an insight Allah gave him. Matters of the heart, Ma'arif adds, are left to Allah, who knows all. The rest of us have what people say and do, and a duty to take it fairly.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। চেহারা, উচ্চারণ, এলোমেলো বাক্য, রসিকতা বা চুপ করে থাকা দেখে আজ কাউকে মুনাফিক বলা যাবে না। এই তাফসীরগুলোতে সেই চেনা নবী ﷺ-এরই। ইবন আশূর একে বলেন তাঁর জ্ঞানে দেওয়া ইলহাম, আর মাআরিফুল কুরআন বলে আল্লাহর দেওয়া অন্তর্দৃষ্টি। মাআরিফ আরও বলে, অন্তরের বিষয় সর্বজ্ঞ আল্লাহর হাতেই ছাড়া থাকে। আমাদের বাকিদের হাতে আছে মানুষের কথা আর কাজ, আর তা ইনসাফের সঙ্গে নেওয়ার দায়িত্ব।"
          },
          {
            "en": "Someone may turn the verse on themselves and worry over what their own words give away. In one of ar-Razi's readings, these people said what they did not believe. A stumbling sentence, or fear for one's own sincerity, is not that; this remark is ours. There is a gentler text to hold. In Sahih Muslim (2590) the servant whose fault Allah covers in this world is promised cover on the Day of Resurrection too. It is general and not tied to this verse; the wording is in the reflection on 2:72.",
            "bn": "কেউ হয়তো আয়াতটি নিজের দিকে ঘুরিয়ে ভাবতে বসেন, আমার কথায় কী ফাঁস হয়ে যাচ্ছে? রাযীর একটি পাঠে, এই লোকেরা যা বিশ্বাস করত না তা-ই মুখে বলত। কথায় হোঁচট খাওয়া, কিংবা নিজের ইখলাস নিয়ে ভয়, সে জিনিস নয়। এ মন্তব্য আমাদের। ধরে রাখার মতো আরও কোমল এক বাণী আছে। সহীহ মুসলিমে (২৫৯০) আছে, দুনিয়ায় আল্লাহ যে বান্দার দোষ ঢেকে রাখেন, কিয়ামতের দিনেও তার জন্য সেই আড়ালের ওয়াদা। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। এর পুরো কথা আছে ২:৭২-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Without Work, Work Without Words",
          "bn": "কাজহীন কথা, কথাহীন কাজ"
        },
        "p": [
          {
            "en": "Until here it was them. The last clause says your: wa-llahu ya'lamu a'malakum, and Allah knows your deeds. Ar-Razi takes it as a promise to the believers, and draws a contrast. The hypocrite had words without deeds. The believer had deeds and did not talk about them; his words were glorification, and pleas such as our Lord, do not take us to task if we forget or err (2:286), and our Lord, forgive us our sins (3:193). Allah hears their empty words, ar-Razi says, and knows your good deeds, and He will not let them be lost.",
            "bn": "এতক্ষণ ছিল 'তাদের'। শেষ বাক্যে এসে হলো 'তোমাদের': ওয়াল্লাহু ইয়া'লামু আ'মালাকুম, আর আল্লাহ তোমাদের আমল জানেন। রাযী একে মুমিনদের প্রতি ওয়াদা হিসেবে নেন, আর পাশাপাশি দুটো ছবি রাখেন। মুনাফিকের ছিল কথা, কাজ ছিল না। মুমিনের ছিল কাজ, তা নিয়ে সে কথা বলত না। তার মুখে থাকত তাসবীহ আর দোয়া: হে আমাদের রব, আমরা ভুলে গেলে বা ভুল করলে আমাদের পাকড়াও করবেন না (২:২৮৬), হে আমাদের রব, আমাদের গুনাহ মাফ করুন (৩:১৯৩)। রাযী বলেন, আল্লাহ তাদের ফাঁকা কথা শোনেন, তোমাদের নেক আমল জানেন, আর তা নষ্ট হতে দেবেন না।"
          },
          {
            "en": "Al-Alusi records that reading, and a second: a warning to the hypocrites that they will be repaid for what they intend, not for what they hint. He also gives the view that the address is general, promise and warning together. Ibn 'Ashur too hears the whole community addressed, in order to teach it, and notes the present tense: ya'lamu, He knows, because this knowing does not stop.",
            "bn": "আলূসী এ মতটি উল্লেখ করেন, সঙ্গে আরেকটিও: এটা মুনাফিকদের প্রতি সতর্কবাণী, তারা প্রতিফল পাবে মনের উদ্দেশ্যের, মুখের ইশারার নয়। সম্বোধনটা সবার জন্য, ওয়াদা আর সতর্কবাণী একসঙ্গে, এই মতও তিনি আনেন। ইবন আশূরও শোনেন, গোটা উম্মতকে ডাকা হচ্ছে, তাদের শেখানোর জন্য। ক্রিয়ার কালটাও তিনি খেয়াল করেন: ইয়া'লামু, তিনি জানেন। বর্তমানকাল, কারণ এই জানা কখনো থামে না।"
          },
          {
            "en": "This last step is ours. The ear in this verse was given to someone else, but its closing words, on the general reading, reach us too. So let other people's tone alone for a day and listen to your own. Is there a sentence you shape so that one person hears one thing and the next hears another? Finish it, and say the half you usually leave out. Then do one good deed this week that you mention to nobody. The One whose knowing matters already knows of it.",
            "bn": "শেষ কথাটুকু আমাদের নিজেদের। এ আয়াতের কান দেওয়া হয়েছিল অন্য একজনকে, কিন্তু সম্বোধনটা সবার জন্য ধরলে শেষ বাক্যটা আমাদের কাছেও পৌঁছায়। তাই একটা দিন অন্যের গলার সুর ছেড়ে নিজেরটা শুনুন। এমন কোনো বাক্য কি সাজিয়ে বলেন, যা একজন শোনে এক অর্থে আর পাশের জন অন্য অর্থে? বাক্যটা পুরো করুন, যে অর্ধেক সাধারণত চেপে যান তা-ও বলুন। তারপর এ সপ্তাহে এমন একটা নেক কাজ করুন, যার কথা কাউকে বলবেন না। যাঁর জানাটা আসল, তিনি তো জানেনই।"
          }
        ]
      }
    ]
  },
  "47:31": {
    "sections": [
      {
        "h": {
          "en": "From Them to You",
          "bn": "ওদের কথা থেকে আপনাদের কথায়"
        },
        "p": [
          {
            "en": "The verses just before this verse are about other people. Am hasiba lladhina fi qulubihim maradun, asks 47:29: do those in whose hearts is disease think that Allah will never bring out their hidden rancour? Ibn Kathir reads it of the hypocrites and says Allah did expose their affair, so that people of insight could understand it. Then 47:30: had Allah willed, He would have shown them to the Prophet ﷺ, who would know them by their marks, and he would surely know them by the tone of their speech.",
            "bn": "এর ঠিক আগের আয়াতগুলো অন্য লোকদের নিয়ে। ৪৭:২৯ প্রশ্ন তোলে: আম হাসিবাল্লাযীনা ফী কুলূবিহিম মারাদ, যাদের অন্তরে রোগ, তারা কি ভেবেছে আল্লাহ কখনো তাদের লুকানো বিদ্বেষ বের করে আনবেন না? ইবন কাসীর আয়াতটিকে মুনাফিকদের সম্পর্কে পড়েন। তিনি বলেন, আল্লাহ তাদের ব্যাপারটা সত্যিই ফাঁস করে দিয়েছিলেন, যাতে অন্তর্দৃষ্টিওয়ালারা তা বুঝতে পারে। তারপর ৪৭:৩০ বলে, আল্লাহ চাইলে তাদের নবী ﷺ-কে দেখিয়ে দিতেন, তিনি চেহারার চিহ্ন দেখেই তাদের চিনতেন। আর কথার ধরনেই তিনি তাদের অবশ্যই চিনে ফেলবেন।"
          },
          {
            "en": "47:30 closes on wa-llahu ya'lamu a'malakum, and Allah knows your deeds, and 47:31 keeps that second person: wa-la-nabluwannakum, and We will surely test you. At-Tabari says the words are addressed to the people of faith among the Companions of the Messenger of Allah ﷺ: you, O believers. The verb is sealed with emphasis, which is why translations reach for surely. In eight Arabic words the verse stops describing the hypocrites and turns to the people who are listening, the believers themselves.",
            "bn": "৪৭:৩০ শেষ হয় ওয়াল্লাহু ইয়া'লামু আ'মালাকুম দিয়ে: আল্লাহ তোমাদের আমল জানেন। ৪৭:৩১ সেই 'তোমাদের' ধরে রেখেই বলে: ওয়া লানাবলুওয়ান্নাকুম, আমি অবশ্যই তোমাদের পরীক্ষা করব। তাবারী বলেন, কথাগুলো রাসূলুল্লাহ ﷺ-এর সাহাবিদের মধ্যে যারা ঈমানদার, তাদের উদ্দেশে: হে মুমিনগণ, তোমাদের। ক্রিয়াটির শেষে জোরের চিহ্ন জুড়ে দেওয়া আছে, তাই অনুবাদে আসে 'অবশ্যই'। আরবিতে মাত্র ৮টি শব্দে আয়াতটি মুনাফিকদের বিবরণ থেকে সরে আসে। চোখ ফেরায় যারা শুনছে তাদের দিকে, অর্থাৎ মুমিনদের নিজেদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dealt With as a Tester Deals",
          "bn": "পরীক্ষকের মতো আচরণ"
        },
        "p": [
          {
            "en": "What does it mean for Allah to test? Ibn Zayd, in a report at-Tabari carries, answers in a phrase: We test you; al-balwa is al-ikhtibar, trial is testing. Al-Baghawi gives the shape of it: We will deal with you as a tester deals, by commanding you to strive and to fight. Al-Qurtubi offers that same wording too, but second, introduced with it is said. His first gloss is that Allah binds them in worship by the laws He gives, even though He knows how matters will end.",
            "bn": "আল্লাহ পরীক্ষা করেন, এর মানে কী? তাবারীর আনা এক বর্ণনায় ইবন যায়দ ছোট্ট কথায় জবাব দেন: আমি তোমাদের যাচাই করব। আল-বালওয়া মানে আল-ইখতিবার, অর্থাৎ পরীক্ষা মানে যাচাই। বাগাভী পরীক্ষার ধরনটা বলে দেন: পরীক্ষক যেমন আচরণ করে, আমি তোমাদের সঙ্গে তেমন আচরণ করব। আর তা হবে তোমাদের জিহাদ ও লড়াইয়ের হুকুম দিয়ে। কুরতুবীও এ কথাটা আনেন, তবে দ্বিতীয় মত হিসেবে, 'বলা হয়' কথাটি জুড়ে দিয়ে। তাঁর প্রথম ব্যাখ্যা হলো: আল্লাহ শরীয়তের বিধান দিয়ে তাদের ইবাদতে বাঁধেন, যদিও সব কিছুর পরিণাম তিনি জানেন।"
          },
          {
            "en": "Ibn Kathir's gloss is brief: We will test you with commands and prohibitions. As-Sa'di says We test your faith and your patience, and he introduces the verse with a sentence of his own: Allah then mentions the greatest trial by which He tries His servants, striving in His way. Al-Qurtubi's first wording already meets the question that the next words raise, because in it the test is set by One who already knows the outcomes. The commentators take that question up directly at hatta na'lama.",
            "bn": "ইবন কাসীরের ব্যাখ্যা সংক্ষিপ্ত: আদেশ আর নিষেধ দিয়ে আমি তোমাদের পরীক্ষা করব। সা'দী বলেন, আমি তোমাদের ঈমান আর ধৈর্য যাচাই করব। আয়াতের আগে তিনি নিজের একটি বাক্য জুড়ে দেন: এরপর আল্লাহ সেই সবচেয়ে বড় পরীক্ষার কথা বলছেন, যা দিয়ে তিনি বান্দাদের যাচাই করেন, আর তা হলো তাঁর পথে জিহাদ। পরের শব্দগুলো যে প্রশ্ন তোলে, কুরতুবীর প্রথম ব্যাখ্যা আগেই তার জবাব দিয়ে রাখে, কারণ সেখানে পরীক্ষা নিচ্ছেন এমন একজন, যিনি পরিণাম আগে থেকেই জানেন। হাত্তা না'লামা পর্যন্ত এসে তাফসীরকারেরা প্রশ্নটা সরাসরি তোলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the All-Knowing Says Until",
          "bn": "সর্বজ্ঞের মুখে 'যতক্ষণ না'"
        },
        "p": [
          {
            "en": "Hatta na'lama: until We know. The commentators pause here, because Allah's knowledge does not wait on events. Ibn Kathir says there is no doubt or uncertainty in Allah's prior knowledge that what will be shall be; what is meant is until We know it as having happened. He adds that Ibn Abbas (RA), on this and similar wordings, explained so that We may know as so that We may see. The Muyassar puts it another way: until what Allah knew from eternity becomes manifest.",
            "bn": "হাত্তা না'লামা: যতক্ষণ না আমি জানি। তাফসীরকারেরা এখানে থামেন, কারণ আল্লাহর জ্ঞান ঘটনার অপেক্ষায় থাকে না। ইবন কাসীর বলেন, যা হবে তা যে হবেই, এ বিষয়ে আল্লাহর আগের জ্ঞানে কোনো সন্দেহ বা দ্বিধা নেই। এখানে উদ্দেশ্য হলো: যতক্ষণ না আমি তা ঘটে যাওয়া অবস্থায় জানি। তিনি আরও বলেন, এ আয়াত আর এ ধরনের অন্য বাক্যের বেলায় ইবন আব্বাস (রাঃ) 'যাতে আমি জানি' কথাটির ব্যাখ্যা করতেন 'যাতে আমি দেখি' বলে। মুয়াসসার বলে অন্যভাবে: আল্লাহ অনাদিকাল থেকে যা জানেন, যতক্ষণ না তা প্রকাশ পায়।"
          },
          {
            "en": "Al-Qurtubi reports two Companions with two glosses: Ibn Abbas (RA), until We distinguish, and Ali (RA), until We see. So the word credited to Ibn Abbas (RA) is not the same in the two commentaries: seeing in Ibn Kathir, distinguishing in al-Qurtubi. Al-Qurtubi then names the kind of knowledge meant. It is the knowledge on which recompense falls, since Allah repays people for their deeds and not for His prior knowledge of them: knowledge of witnessing, 'ilm shahada, because once they are commanded to act, what they do is witnessed.",
            "bn": "কুরতুবী দুজন সাহাবির দুটি ব্যাখ্যা আনেন। ইবন আব্বাস (রাঃ) বলেন, যতক্ষণ না আমি আলাদা করে চিনে নিই। আলী (রাঃ) বলেন, যতক্ষণ না আমি দেখি। খেয়াল করার মতো ব্যাপার, ইবন আব্বাস (রাঃ)-এর নামে যে শব্দ আসে, দুই তাফসীরে তা এক নয়। ইবন কাসীরে তা দেখা, কুরতুবীতে আলাদা করা। এরপর কুরতুবী জ্ঞানের ধরনটা চিহ্নিত করেন। এ সেই জ্ঞান, যার উপর প্রতিদান নির্ভর করে, কারণ আল্লাহ মানুষকে প্রতিদান দেন তাদের আমলের জন্য, তাদের সম্পর্কে নিজের আগের জ্ঞানের জন্য নয়। তাই এ হলো 'ইলমু শাহাদাহ, প্রত্যক্ষ জ্ঞান। আমলের হুকুম পেলে তারা যা করে, তা প্রত্যক্ষ হয়ে যায়।"
          },
          {
            "en": "Al-Baghawi calls it knowledge of existence, 'ilm al-wujud: until whoever strives and whoever is patient in his religion are made clear from everyone else. Ma'arif al-Qur'an, with a reference to Ibn Kathir, divides knowledge into knowing a thing before it occurs and knowing it after it has occurred, and says the second is meant here. At-Tabari takes a different road: until My party and My allies among you know the people of striving and of patience, so that it becomes manifest to them. These readings are set side by side here, and none is chosen over the others.",
            "bn": "বাগাভী একে বলেন 'ইলমুল উজূদ, বাস্তবে ঘটে যাওয়ার জ্ঞান। অর্থাৎ যতক্ষণ না জিহাদকারী আর দীনের উপর ধৈর্যশীল মানুষটি বাকিদের থেকে স্পষ্ট হয়ে যায়। মাআরিফুল কুরআন ইবন কাসীরের বরাত দিয়ে জ্ঞানকে দুই ভাগ করে: কোনো কিছু ঘটার আগে তা জানা, আর ঘটে যাওয়ার পরে জানা। এখানে দ্বিতীয়টিই উদ্দেশ্য। তাবারী অন্য পথ ধরেন। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: যতক্ষণ না তোমাদের মধ্যে আমার দল ও আমার বন্ধুরা জিহাদ আর ধৈর্যের লোকদের চিনে নেয়, ফলে বিষয়টা তাদের সামনে প্রকাশ পায়। এ ব্যাখ্যাগুলো এখানে পাশাপাশি রাখা হলো, কোনোটিকে অন্যগুলোর উপর বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Strive, and the Patient",
          "bn": "জিহাদকারী আর ধৈর্যশীল"
        },
        "p": [
          {
            "en": "Al-mujahidina minkum wa-s-sabirin: those of you who strive, and the patient. Several commentators read the test as fighting. At-Tabari says Allah will test the believers with killing and with striving against His enemies, and he glosses the patient as the people of patience in fighting those enemies. The Muyassar says the same: with fighting and striving against Allah's enemies. Al-Baghawi says the test is that Allah commands them to strive and to fight, and as-Sa'di, as above, calls striving in Allah's way the greatest of His trials.",
            "bn": "আল-মুজাহিদীনা মিনকুম ওয়াস-সাবিরীন: তোমাদের মধ্যে যারা জিহাদ করে, আর যারা ধৈর্যশীল। কয়েকজন তাফসীরকার এ পরীক্ষাকে লড়াই অর্থে পড়েন। তাবারী বলেন, আল্লাহ মুমিনদের পরীক্ষা করবেন আল-কাতল, অর্থাৎ হত্যা দিয়ে, আর তাঁর শত্রুদের বিরুদ্ধে জিহাদ দিয়ে। ধৈর্যশীলদের ব্যাখ্যায় তিনি বলেন, যারা সেই শত্রুদের সঙ্গে লড়াইয়ে ধৈর্য ধরে। মুয়াসসারও একই কথা বলে: আল্লাহর শত্রুদের সঙ্গে লড়াই আর জিহাদ দিয়ে। বাগাভীর মতে পরীক্ষা হলো, আল্লাহ তাদের জিহাদ ও লড়াইয়ের হুকুম দেন। আর সা'দী, আগেই যেমন বলা হলো, আল্লাহর পথে জিহাদকে তাঁর সবচেয়ে বড় পরীক্ষা বলেন।"
          },
          {
            "en": "As-Sa'di then draws a line through the community. Whoever obeys Allah's command and strives in His way to support His religion and raise His word is the believer in truth, and whoever holds back out of sluggishness has a deficiency in his faith. Ma'arif al-Qur'an gives the purpose as distinguishing sincere believers from hypocrites who shrink at the very thought of fighting. At-Tabari speaks of telling apart those with insight into the religion from those of doubt and confusion, and the people of faith from the people of hypocrisy.",
            "bn": "এরপর সা'দী উম্মাহকে দুই ভাগে ভাগ করে দেখান। যে আল্লাহর হুকুম মানে, তাঁর দীনকে সাহায্য করতে আর তাঁর কালিমাকে উঁচু করতে তাঁর পথে জিহাদ করে, সে-ই সত্যিকারের মুমিন। আর যে অলসতা করে পিছিয়ে থাকে, তার ঈমানে ঘাটতি আছে। মাআরিফুল কুরআনের মতে এর উদ্দেশ্য হলো খাঁটি মুমিনদের সেই মুনাফিকদের থেকে আলাদা করা, যারা লড়াইয়ের কথা ভাবলেই কুঁকড়ে যায়। তাবারী বলেন, এতে দীনের ব্যাপারে যাদের অন্তর্দৃষ্টি আছে, তারা সন্দেহ আর দ্বিধায় পড়া লোকদের থেকে আলাদা হয়ে যায়। আর ঈমানদাররা আলাদা হয়ে যায় মুনাফিকদের থেকে।"
          },
          {
            "en": "Other glosses draw the circle wider. Ibn Kathir's test is commands and prohibitions, with no mention of battle. Al-Qurtubi's first gloss is binding people in worship by the laws. The report at-Tabari carries from Ibn Abbas (RA), taken up below, reads the verse alongside 2:155, with its fear and hunger, and calls this world an abode of trial. So the sources hold both readings: fighting named outright, and the whole of what Allah commands. The verse itself names only striving and patience.",
            "bn": "অন্য কিছু ব্যাখ্যা পরীক্ষার পরিধি আরও বাড়িয়ে দেয়। ইবন কাসীরের কাছে পরীক্ষা হলো আদেশ আর নিষেধ, যুদ্ধের কথা তিনি তোলেনই না। কুরতুবীর প্রথম ব্যাখ্যা হলো, শরীয়তের বিধান দিয়ে মানুষকে ইবাদতে বেঁধে দেওয়া। ইবন আব্বাস (রাঃ) থেকে তাবারী একটি বর্ণনা আনেন, যার কথা পরে আসছে। বর্ণনাটি এ আয়াতকে ২:১৫৫-এর সঙ্গে মিলিয়ে পড়ে, যে আয়াতে ভয় আর ক্ষুধার কথা আছে। দুনিয়াকে সে বলে পরীক্ষার ঘর। তাহলে উৎসগুলোতে দুটো পাঠই পাওয়া যায়: এক পাঠে সরাসরি লড়াইয়ের নাম, আরেক পাঠে আল্লাহর সব হুকুম। আয়াত নিজে অবশ্য শুধু জিহাদ আর ধৈর্যের কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Your News, Brought Into the Open",
          "bn": "আপনাদের খবর প্রকাশ্যে"
        },
        "p": [
          {
            "en": "Wa-nabluwa akhbarakum: and We will test your akhbar, your reports or news. The commentators say what that testing does. At-Tabari: so that We know the truthful among you from the liar. The Muyassar: We test your words and your deeds, so that the truthful among you shows apart from the liar. Al-Qurtubi: We test them and bring them out. Al-Baghawi: We make them manifest and uncover them, through the refusal of whoever refuses to fight and has no patience for striving. The English of Ibn Kathir renders it all your affairs.",
            "bn": "ওয়া নাবলুওয়া আখবারাকুম: আর আমি তোমাদের আখবার, অর্থাৎ তোমাদের খবর বা বিবরণ যাচাই করব। এ যাচাইয়ে কী হয়, তাফসীরকারেরা তা বলে দিয়েছেন। তাবারী বলেন, যাতে আমি তোমাদের মধ্যে সত্যবাদীকে মিথ্যাবাদী থেকে আলাদা করে চিনি। মুয়াসসার বলে, আমি তোমাদের কথা আর কাজ যাচাই করি, যাতে সত্যবাদী মিথ্যাবাদী থেকে আলাদা হয়ে প্রকাশ পায়। কুরতুবী বলেন, আমি সেগুলো যাচাই করি আর বের করে আনি। বাগাভী বলেন, আমি সেগুলো প্রকাশ করে দিই, খুলে দেখাই। যে লড়াই করতে অস্বীকার করে আর জিহাদে ধৈর্য রাখে না, তার সেই অস্বীকারই তাকে ধরিয়ে দেয়। ইবন কাসীরের ইংরেজি অনুবাদে কথাটা দাঁড়িয়েছে: তোমাদের সব কর্মকাণ্ড।"
          },
          {
            "en": "A report can be true or false, and in at-Tabari and the Muyassar alike the test is what sorts the true from the false. The passage around the verse keeps returning to what is concealed. 47:26 ends on Allah knowing what those who turned back keep secret, 47:29 asks whether the diseased in heart think their rancour will never be brought out, and 47:30 says that speech itself gives people away. Here the believers are told that their own accounts of themselves will be tried in the same way.",
            "bn": "খবর সত্যও হতে পারে, মিথ্যাও হতে পারে। তাবারী আর মুয়াসসার দুজনের কাছেই পরীক্ষার কাজ হলো সত্যকে মিথ্যা থেকে বাছাই করা। এ আয়াতের আশপাশের আয়াতগুলো বারবার গোপন বিষয়ের কথায় ফিরে আসে। ৪৭:২৬ শেষ হয় এ কথায় যে, যারা পিছনে ফিরে গেছে তাদের গোপন কথা আল্লাহ জানেন। ৪৭:২৯ জিজ্ঞেস করে, যাদের অন্তরে রোগ তারা কি ভেবেছে তাদের বিদ্বেষ কখনো বের হবে না? আর ৪৭:৩০ বলে, কথার ধরনই মানুষকে ধরিয়ে দেয়। এখানে মুমিনদের জানানো হচ্ছে, নিজেদের সম্পর্কে তাদের দেওয়া বিবরণও একইভাবে যাচাই হবে।"
          },
          {
            "en": "Ibn Kathir, on 47:30, explains the tone of speech as words that reveal a person's intentions, and cites a saying of the Commander of the Faithful, Uthman ibn Affan (RA): never would anyone conceal a secret but Allah would expose it in the look on his face and the slips of his tongue. That is the setting in which 47:31 tells the believers that their own news, too, will be tried.",
            "bn": "৪৭:৩০-এর আলোচনায় ইবন কাসীর কথার ধরন বলতে বোঝান এমন কথা, যা মানুষের নিয়ত ফাঁস করে দেয়। সেখানে তিনি আমীরুল মুমিনীন উসমান ইবন আফফান (রাঃ)-এর একটি উক্তি আনেন: কেউ কোনো গোপন কথা লুকিয়ে রাখলে আল্লাহ তা প্রকাশ করে দেন তার চেহারার ভাবে আর মুখ ফসকে বেরোনো কথায়। এই প্রেক্ষাপটেই ৪৭:৩১ মুমিনদের জানায়, তাদের নিজেদের খবরও যাচাই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter, Two Speakers",
          "bn": "এক হরফ, দুই বক্তা"
        },
        "p": [
          {
            "en": "The readers differed over the first letter of the three verbs. At-Tabari says the general readers of the cities read them with nun, nabluwannakum, na'lama, nabluwa, as Allah speaking of Himself, except 'Asim, who read all of them with ya': He will test you, until He knows. At-Tabari prefers the nun because the authoritative readers agree on it, while granting that the other reading has a sound sense. Al-Qurtubi and al-Baghawi credit the ya' reading more narrowly, to Abu Bakr transmitting from 'Asim. The Arabic shown with this verse reads with nun.",
            "bn": "তিনটি ক্রিয়ার প্রথম হরফ নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী বলেন, শহরগুলোর সাধারণ কারীরা তিনটিই নূন দিয়ে পড়েছেন: নাবলুওয়ান্নাকুম, না'লামা, নাবলুওয়া। অর্থাৎ আল্লাহ নিজের সম্পর্কে নিজে বলছেন। ব্যতিক্রম শুধু আসিম, তিনি সবগুলো পড়েছেন ইয়া দিয়ে: তিনি তোমাদের পরীক্ষা করবেন, যতক্ষণ না তিনি জানেন। তাবারী নূনের পাঠকেই প্রাধান্য দেন, কারণ নির্ভরযোগ্য কারীরা এর উপর একমত। তবে অন্য পাঠেরও যে সঠিক অর্থ হয়, তা তিনি স্বীকার করেন। কুরতুবী ও বাগাভী ইয়ার পাঠকে আরও নির্দিষ্ট করে আসিম থেকে আবু বকরের বর্ণনা বলে উল্লেখ করেন। এখানে দেখানো আরবী পাঠটি নূন দিয়ে।"
          },
          {
            "en": "Al-Baghawi finds a reason for each reading in 47:30: the ya' answers wa-llahu ya'lamu a'malakum, where Allah is spoken of, and the nun answers law nasha'u la-araynakahum, where Allah speaks. A second variant touches the last verb alone. Al-Qurtubi says Ruways transmitted from Ya'qub wa-nablu with the waw unvowelled, as a fresh start cut off from what precedes; al-Baghawi says Ya'qub read it so, taking it back to wa-la-nabluwannakum. The others read it with fatha, joined to hatta na'lama, so that the testing of your news falls under the until.",
            "bn": "বাগাভী প্রতিটি পাঠের কারণ খুঁজে পান ৪৭:৩০-এ। ইয়ার পাঠ মিলে যায় ওয়াল্লাহু ইয়া'লামু আ'মালাকুম কথার সঙ্গে, যেখানে আল্লাহর সম্পর্কে বলা হচ্ছে। নূনের পাঠ মিলে যায় লাও নাশাউ লাআরাইনাকাহুম কথার সঙ্গে, যেখানে আল্লাহ নিজে বলছেন। আরেকটি ভিন্নতা শুধু শেষ ক্রিয়াটিকে ঘিরে। কুরতুবী বলেন, রুওয়াইস ইয়াকুব থেকে বর্ণনা করেছেন ওয়া নাবলূ, ওয়াও সাকিন দিয়ে, আগের অংশ থেকে বিচ্ছিন্ন নতুন বাক্য হিসেবে। বাগাভী বলেন, ইয়াকুব এভাবে পড়েছেন, একে ওয়া লানাবলুওয়ান্নাকুম-এর সঙ্গে জুড়ে। বাকিরা পড়েছেন যবর দিয়ে, হাত্তা না'লামা-র সঙ্গে জুড়ে। তাতে খবরের যাচাইও 'যতক্ষণ না'-এর আওতায় পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Beside Earlier Trials",
          "bn": "আগের পরীক্ষাগুলোর পাশে রেখে"
        },
        "p": [
          {
            "en": "At-Tabari carries a report from Ibn Abbas (RA), through Ali ibn Abi Talha, that reads this verse together with 2:155: and We will surely test you with something of fear and hunger. Allah told the believers, the report says, that this world is an abode of trial and that He would test them in it. He commanded them to be patient and gave them good news: and give good news to the patient. Then He told them He had done the same with His prophets and His chosen ones, so that their hearts would be at ease.",
            "bn": "তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন। বর্ণনাটি এ আয়াতকে ২:১৫৫-এর সঙ্গে মিলিয়ে পড়ে: আমি অবশ্যই তোমাদের পরীক্ষা করব কিছু ভয় আর ক্ষুধা দিয়ে। বর্ণনায় আছে, আল্লাহ মুমিনদের জানিয়ে দিয়েছেন যে দুনিয়া পরীক্ষার ঘর, আর এখানে তিনি তাদের পরীক্ষা করবেন। তিনি তাদের ধৈর্যের হুকুম দিয়েছেন আর সুসংবাদ শুনিয়েছেন: ধৈর্যশীলদের সুসংবাদ দাও। তারপর জানিয়েছেন, তাঁর নবী আর বাছাই করা বান্দাদের সঙ্গেও তিনি এমনই করেছেন, যাতে তাদের মন প্রশান্ত থাকে।"
          },
          {
            "en": "The verse the report quotes for that is 2:214: affliction and hardship touched them, and they were shaken. In the report, al-ba'sa' is poverty, ad-darra' is sickness, and the shaking came through trials and the harm people did them. Ibn Zayd, also in at-Tabari, glossed the trial as testing and then recited 29:2, do people think they will be left to say we believe and not be tried, explaining not be tried as not be tested, and went on into 29:3: We certainly tried those before them. No commentary consulted for this verse attaches a hadith of the Prophet ﷺ to it, so none is quoted here.",
            "bn": "এর প্রমাণে বর্ণনাটি যে আয়াত আনে, তা ২:২১৪: অভাব আর কষ্ট তাদের ছুঁয়েছিল, আর তারা কেঁপে উঠেছিল। বর্ণনায় আল-বা'সা মানে দারিদ্র্য, আদ-দাররা মানে অসুখ। আর কেঁপে ওঠা ছিল ফিতনা আর মানুষের দেওয়া কষ্টের কারণে। তাবারীতেই ইবন যায়দ পরীক্ষার অর্থ বলেন যাচাই, তারপর তিলাওয়াত করেন ২৯:২: মানুষ কি ভেবেছে, 'আমরা ঈমান এনেছি' বললেই তাদের ছেড়ে দেওয়া হবে, আর তাদের ফিতনায় ফেলা হবে না? 'ফিতনায় ফেলা হবে না'-র ব্যাখ্যায় তিনি বলেন, যাচাই করা হবে না। এরপর তিনি পড়ে যান ২৯:৩: তাদের আগের লোকদেরও আমি পরীক্ষা করেছি। এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি। তাই এখানে কোনো হাদিস উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Test Aimed at Yourself",
          "bn": "এ পরীক্ষা আপনার নিজের"
        },
        "p": [
          {
            "en": "Because several commentators name the hypocrites here, this needs saying plainly. These verses describe a group in the Prophet's ﷺ own time, whose hidden state Allah Himself undertook to expose. They license nothing against any living person or community, and no one may judge what is in another person's heart. Ibn Kathir, on 47:30, says Allah did not show the Prophet ﷺ every hypocrite by name. He conceals His creation, lets their affairs run on what appears, and leaves inner secrets to the One who knows them.",
            "bn": "কয়েকজন তাফসীরকার এখানে মুনাফিকদের নাম নেন, তাই কথাটা সোজাসুজি বলা দরকার। এ আয়াতগুলো নবী ﷺ-এর নিজের যুগের একটি দলের কথা বলে, যাদের গোপন অবস্থা প্রকাশ করার দায়িত্ব আল্লাহ নিজেই নিয়েছিলেন। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার ছাড়পত্র এ আয়াত দেয় না। আর অন্য কারও অন্তরে কী আছে, তার বিচার করার অধিকার কারও নেই। ইবন কাসীর ৪৭:৩০-এর আলোচনায় বলেন, আল্লাহ নবী ﷺ-কে প্রত্যেক মুনাফিকের নাম ধরে দেখিয়ে দেননি। তিনি নিজের সৃষ্টিকে ঢেকে রাখেন, বাইরে যা দেখা যায় সে অনুযায়ী তাদের ব্যাপার চলতে দেন, আর ভেতরের রহস্য ছেড়ে দেন তাঁর কাছে, যিনি তা জানেন।"
          },
          {
            "en": "The verse itself points inward. It does not hand the reader a test to set for others; it tells the reader that he will be tested. Al-Qurtubi records that Ibrahim ibn al-Ash'ath said al-Fudayl ibn 'Iyad, when he recited this verse, would weep and say: O Allah, do not test us, for if You test us You expose us and tear away our coverings. His fear was for his own coverings, not anyone else's. The trial will come, and what it brings out will be the reader's own.",
            "bn": "আয়াতটি নিজে ইশারা করে ভেতরের দিকে। পাঠকের হাতে অন্যদের জন্য কোনো পরীক্ষা তুলে দেয় না, বরং পাঠককেই জানায় যে তার পরীক্ষা হবে। কুরতুবী উল্লেখ করেন, ইবরাহীম ইবনুল আশআস বলেছেন: ফুদাইল ইবন ইয়াদ এ আয়াত তিলাওয়াত করলে কেঁদে ফেলতেন আর বলতেন, হে আল্লাহ, আমাদের পরীক্ষায় ফেলবেন না। আপনি যদি আমাদের পরীক্ষা করেন, আমাদের দোষ ফাঁস করে দেবেন, আমাদের পর্দা ছিঁড়ে ফেলবেন। তাঁর ভয় ছিল নিজের পর্দা নিয়ে, অন্য কারও নয়। পরীক্ষা আসবেই, আর তা যা বের করে আনবে, তা হবে পাঠকের নিজের।"
          }
        ]
      }
    ]
  },
  "47:33": {
    "sections": [
      {
        "h": {
          "en": "The Address Turns to Believers",
          "bn": "এবার মুমিনদের দিকে মুখ"
        },
        "p": [
          {
            "en": "Ya ayyuha lladhina amanu, ati'u Allaha wa ati'u r-rasula wa la tubtilu a'malakum: O you who believe, obey Allah and obey the Messenger, and do not void your deeds. The verse before it ends on a sentence about others. Those who disbelieved, turned people from Allah's path and opposed the Messenger will not harm Allah at all, and He will void their deeds. Al-Qurtubi names the turn: having made plain the state of the disbelievers, Allah commands the believers to hold fast to obedience.",
            "bn": "ইয়া আইয়্যুহাল্লাযীনা আমানূ, আতীউল্লাহা ওয়া আতীউর রাসূলা ওয়া লা তুবতিলূ আ'মালাকুম: হে ঈমানদারগণ, আল্লাহর আনুগত্য কর, রসূলের আনুগত্য কর, আর নিজেদের আমল নষ্ট করো না। এর আগের আয়াত শেষ হয়েছে অন্যদের কথায়। যারা কুফরী করেছে, মানুষকে আল্লাহর পথ থেকে ফিরিয়েছে, আর রসূলের বিরোধিতা করেছে, তারা আল্লাহর কোনো ক্ষতিই করতে পারবে না, আর তিনি তাদের আমল নষ্ট করে দেবেন। তারপরই মোড় ঘোরে। কুরতুবী তা ধরিয়ে দেন: কাফিরদের অবস্থা স্পষ্ট করার পর আল্লাহ মুমিনদের হুকুম দিলেন আনুগত্যে অটল থাকতে।"
          },
          {
            "en": "The word a'mal, deeds, threads through this stretch of the surah. In 47:28 Allah voided the deeds of those who followed what angered Him. 47:32 says He will void the deeds of those who opposed the Messenger. Then this verse hands the believers the same word inside a command: do not void your own. Two verses later, 47:35 promises that Allah will never deprive them of their deeds, which Ibn Kathir explains as never invalidating or nullifying them, but giving their rewards in full.",
            "bn": "আ'মাল, অর্থাৎ আমল, শব্দটি সূরার এই অংশে সুতোর মতো গাঁথা। ৪৭:২৮ আয়াতে আল্লাহ তাদের আমল নষ্ট করেছেন, যারা তাঁর অসন্তুষ্টির পথ ধরেছিল। ৪৭:৩২ আয়াত বলে, রসূলের বিরোধীদের আমল তিনি নষ্ট করে দেবেন। এরপর এ আয়াত একই শব্দ মুমিনদের হাতে তুলে দেয় হুকুমের আকারে: নিজেদের আমল তোমরা নষ্ট করো না। দুই আয়াত পরে ৪৭:৩৫ প্রতিশ্রুতি দেয়, আল্লাহ তাদের আমল থেকে কখনো বঞ্চিত করবেন না। ইবন কাসীর এর ব্যাখ্যায় বলেন, তিনি তা বাতিল বা নিষ্ফল করবেন না, বরং পুরো প্রতিদান দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Obeying in Roots and Branches",
          "bn": "দীনের মূলে ও শাখায় আনুগত্য"
        },
        "p": [
          {
            "en": "At-Tabari glosses the call plainly: you who believe in Allah and His Messenger, obey Allah and obey the Messenger in what the two of them command and forbid. The Muyassar uses the same phrase, and describes those addressed as people who affirmed Allah and His Messenger and acted on His law. Al-Qurtubi divides the two obediences by their objects: obedience to Allah in His commands, and to the Messenger in his sunan, his practice.",
            "bn": "তাবারীর ব্যাখ্যা সোজাসাপ্টা: হে আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আনা লোকেরা, আল্লাহ ও রসূল যা আদেশ করেন আর যা নিষেধ করেন, তাতে তাঁদের আনুগত্য কর। মুয়াসসারও একই কথা বলে। আর সম্বোধিত লোকদের পরিচয় দেয় এভাবে: যারা আল্লাহ ও তাঁর রসূলকে সত্য বলে মেনেছে আর তাঁর শরীয়ত অনুযায়ী আমল করেছে। কুরতুবী দুই আনুগত্যকে ভাগ করেন বিষয় ধরে। আল্লাহর আনুগত্য তাঁর আদেশে, রসূলের আনুগত্য তাঁর সুন্নাহয়।"
          },
          {
            "en": "As-Sa'di widens the frame. Allah, he writes, commands the believers with a thing by which their affairs are made complete and their happiness in religion and in the world is gained: obedience to Him and to His Messenger, in the roots of the religion and in its branches. He then defines obedience itself: carrying out the command and keeping away from the prohibition, in the manner commanded, with sincerity and complete following.",
            "bn": "সা'দী পরিসরটা আরও বড় করেন। তাঁর ভাষায়, আল্লাহ মুমিনদের এমন এক জিনিসের হুকুম দিচ্ছেন যাতে তাদের সব কাজ পূর্ণতা পায়, আর দীন ও দুনিয়া দুই জায়গাতেই সৌভাগ্য আসে। সেটা হলো আল্লাহ ও তাঁর রসূলের আনুগত্য, দীনের মূল বিষয়ে এবং শাখা-প্রশাখায়ও। এরপর তিনি আনুগত্যের সংজ্ঞা দেন: হুকুম পালন করা আর নিষেধ থেকে দূরে থাকা, ঠিক যেভাবে বলা হয়েছে সেভাবে, ইখলাস আর পরিপূর্ণ অনুসরণের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wider Word Than Habt",
          "bn": "হাবতের চেয়ে প্রশস্ত শব্দ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notices the verb change between the two verses. Of the disbelievers, 47:32 says wa sa-yuhbitu, He will render their deeds void, from habt. To the believers this verse says la tubtilu, from ibtal. Ma'arif holds that ibtal was chosen here because its scope is much wider than habt, and that a deed can be voided in two ways. The first is disbelief, the case 47:32 described. If someone accepted Islam and later left it, his good works from those days are voided by that apostasy.",
            "bn": "মাআরিফুল কুরআন খেয়াল করে, দুই আয়াতে ক্রিয়া বদলে গেছে। কাফিরদের বেলায় ৪৭:৩২ বলে ওয়া সায়ুহবিতু, তিনি তাদের আমল নিষ্ফল করবেন। শব্দটি হাবত থেকে। আর মুমিনদের এ আয়াত বলে লা তুবতিলূ, যা ইবতাল থেকে। মাআরিফের মতে এখানে ইবতাল বেছে নেওয়ার কারণ, এর পরিসর হাবতের চেয়ে অনেক বড়। আমল নষ্ট হওয়ার পথ দুটি। প্রথমটি কুফর, যার কথা ৪৭:৩২ আয়াতে এসেছে। কেউ ইসলাম গ্রহণ করে পরে তা ছেড়ে দিলে, ইসলামে থাকার দিনগুলোর নেক আমলও পরবর্তী মুরতাদ হওয়ার কারণে নষ্ট হয়ে যায়।"
          },
          {
            "en": "The second way is subtler. The acceptance of some righteous deeds, Ma'arif explains, depends on conditions, and when a condition is missing the deed bears no fruit. Its chief example is sincerity: every righteous act must be done for Allah alone, not as a display for people. It cites 98:5, that they were commanded only to worship Allah, making the religion sincerely His, and 39:3. Its third witness is 2:264, where believers are told not to void their charity by reminders of favour and by hurt.",
            "bn": "দ্বিতীয় পথটি আরও সূক্ষ্ম। মাআরিফ বুঝিয়ে বলে, কিছু নেক আমল কবুল হওয়া কিছু শর্তের উপর নির্ভর করে। শর্ত না থাকলে আমল ফল দেয় না। এর প্রধান উদাহরণ ইখলাস। প্রতিটি নেক কাজ করতে হবে শুধু আল্লাহর জন্য, মানুষকে দেখানোর জন্য নয়। এর পক্ষে মাআরিফ আনে ৯৮:৫, যেখানে বলা হয়েছে তাদের শুধু এই হুকুমই দেওয়া হয়েছিল যে তারা দীনকে আল্লাহর জন্য খাঁটি করে তাঁর ইবাদত করবে। আনে ৩৯:৩ আয়াতও। তৃতীয় সাক্ষী ২:২৬৪, যেখানে মুমিনদের বলা হয়েছে খোঁটা দিয়ে আর কষ্ট দিয়ে নিজেদের দান নষ্ট করো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Voids a Deed",
          "bn": "কিসে আমল বরবাদ হয়"
        },
        "p": [
          {
            "en": "What, then, voids a deed? Al-Qurtubi gathers the early answers. Al-Hasan said: by sins. Az-Zuhri said: by major sins. Ibn Jurayj said: by showing off and seeking a name, riya' and sum'a. Muqatil and ath-Thumali said: by mann, reminding of a favour; on this reading, al-Qurtubi adds, the verse addresses people who presented their Islam to the Prophet ﷺ as a favour done to him. Al-Baghawi adds two more. 'Ata said: by doubt and hypocrisy. Al-Kalbi, like Ibn Jurayj, said: by showing off and seeking a name.",
            "bn": "তাহলে আমল নষ্ট হয় কিসে? কুরতুবী আগের যুগের উত্তরগুলো এক জায়গায় জড়ো করেন। হাসান বলেছেন: গুনাহ দিয়ে। যুহরী বলেছেন: কবীরা গুনাহ দিয়ে। ইবন জুরাইজ বলেছেন: লোক দেখানো আর নাম কামানোর চেষ্টা দিয়ে, অর্থাৎ রিয়া ও সুম'আ। মুকাতিল ও সুমালী বলেছেন: মান্ন দিয়ে, মানে অনুগ্রহের খোঁটা দিয়ে। কুরতুবী যোগ করেন, এ মত অনুযায়ী আয়াতটি সেই লোকদের উদ্দেশে, যারা নিজেদের ইসলাম গ্রহণকে নবী ﷺ-এর প্রতি অনুগ্রহ বলে জাহির করত। বাগাভী আরও দুটি মত যোগ করেন। আতা বলেছেন: সন্দেহ আর নিফাক দিয়ে। কালবী, ইবন জুরাইজের মতোই, বলেছেন: লোক দেখানো আর নাম কামানো দিয়ে।"
          },
          {
            "en": "Al-Qurtubi does not choose among them. All of it is close together, he says, and al-Hasan's saying gathers it all. At-Tabari answers: do not void the reward of your deeds by disobeying Allah and His Messenger and by disbelieving in your Lord, for disbelief in Allah voids the righteous deeds that went before. The Muyassar is shorter still: do not void the reward of your deeds by disbelief and sins. Both name the reward, thawab, as the thing that is lost.",
            "bn": "কুরতুবী এগুলোর মধ্যে কোনো একটিকে বেছে নেন না। তিনি বলেন, সবগুলো কাছাকাছি, আর হাসানের কথা সবকে ধারণ করে। তাবারীর উত্তর: আল্লাহ ও রসূলের নাফরমানি করে আর রবের সঙ্গে কুফরী করে নিজেদের আমলের সওয়াব নষ্ট করো না। কারণ আল্লাহর সঙ্গে কুফরী আগের সব নেক আমল মুছে দেয়। মুয়াসসার আরও সংক্ষেপে বলে: কুফর আর গুনাহ দিয়ে নিজেদের আমলের সওয়াব নষ্ট করো না। দুজনের কাছেই যা হারায়, তা আমলের সওয়াব।"
          },
          {
            "en": "Ibn Kathir reads the verse more narrowly. Do not void your deeds, he writes, means by apostasy, and that is why the next verse, 47:34, speaks of those who disbelieved, turned others from Allah's path and then died as disbelievers, whom Allah will never forgive. On Muqatil's reading, al-Baghawi says it came down about Banu Asad and defers the story to Surah al-Hujurat, the surah in which 49:17 rebukes those who counted their Islam a favour. That link rests on Muqatil's word and is not treated here as an established occasion.",
            "bn": "ইবন কাসীর আয়াতটিকে আরও সংকীর্ণ অর্থে পড়েন। তাঁর মতে আমল নষ্ট করো না মানে মুরতাদ হয়ে নষ্ট করো না। এ কারণেই পরের আয়াত ৪৭:৩৪ তাদের কথা বলে, যারা কুফরী করেছে, অন্যদের আল্লাহর পথ থেকে ফিরিয়েছে, তারপর কাফির অবস্থায় মারা গেছে। আল্লাহ তাদের কখনো ক্ষমা করবেন না। মুকাতিলের মত উল্লেখ করে বাগাভী বলেন, আয়াতটি বনু আসাদের ব্যাপারে নাযিল হয়েছে, আর ঘটনাটি তুলে রাখেন সূরা হুজুরাতের জন্য। সেই সূরারই ৪৯:১৭ আয়াত তাদের তিরস্কার করে, যারা নিজেদের ইসলামকে অনুগ্রহ বলে গণ্য করত। এই যোগসূত্রের ভিত্তি মুকাতিলের কথা। তাই এখানে একে নাযিলের প্রতিষ্ঠিত প্রেক্ষাপট হিসেবে ধরা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Confidence Turned to Fear",
          "bn": "নিশ্চিন্ত মনে নেমে এল ভয়"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment with a report he cites from Muhammad ibn Nasr al-Marwazi's Kitab as-Salah, from Abu l-'Aliya. The Companions of the Messenger of Allah ﷺ, Abu l-'Aliya said, used to think that no sin harms alongside la ilaha illa Allah, just as no deed benefits alongside shirk. Then this verse came down, and they feared that sin might void deeds. Al-Baghawi carries the same report with sincerity, ikhlas, in place of the testimony, and al-Qurtubi with Islam; both end it with a fear of the major sins.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শুরু করেন একটি বর্ণনা দিয়ে। তিনি তা নিয়েছেন মুহাম্মদ ইবন নাসর আল-মারওয়াযীর কিতাবুস সালাত থেকে, আবুল আলিয়ার বর্ণনা। আবুল আলিয়া বলেন, রসূলুল্লাহ ﷺ-এর সাহাবীরা মনে করতেন, লা ইলাহা ইল্লাল্লাহর সঙ্গে কোনো গুনাহ ক্ষতি করে না, যেমন শিরকের সঙ্গে কোনো আমল কাজে আসে না। তারপর এ আয়াত নাযিল হলো, আর তাঁরা ভয় পেলেন যে গুনাহ আমল নষ্ট করে দিতে পারে। বাগাভীর বর্ণনায় কালিমার জায়গায় আছে ইখলাস, আর কুরতুবীর বর্ণনায় ইসলাম। দুজনের বর্ণনাই শেষ হয় কবীরা গুনাহর ভয়ে।"
          },
          {
            "en": "Ibn Kathir then cites, by way of 'Abdullah ibn al-Mubarak, a report from Ibn 'Umar. We Companions, he said, held that every good deed was accepted, until this verse came down. So we asked one another what it was that voids our deeds, and we said: the major sins that make the Fire due, and the indecencies. Then 4:48 came down: Allah does not forgive that partners be ascribed to Him, and He forgives what is less than that for whom He wills. After that, Ibn 'Umar said, we stopped speaking of it.",
            "bn": "এরপর ইবন কাসীর আবদুল্লাহ ইবনুল মুবারকের সূত্রে ইবন উমর (রাঃ)-এর একটি বর্ণনা আনেন। তিনি বলেন, আমরা সাহাবীরা মনে করতাম, প্রতিটি নেক কাজই কবুল হয়। এ আয়াত নাযিল হওয়া পর্যন্ত এমনই ভাবতাম। তখন আমরা একে অপরকে জিজ্ঞেস করলাম, আমাদের আমল নষ্ট করে এমন জিনিস কী? আমরা বললাম: যেসব কবীরা গুনাহ জাহান্নাম অবধারিত করে, আর অশ্লীল কাজ। তারপর নাযিল হলো ৪:৪৮: আল্লাহ তাঁর সঙ্গে শরীক করা ক্ষমা করেন না, এর চেয়ে ছোট যা, তা যার জন্য ইচ্ছা ক্ষমা করেন। ইবন উমর (রাঃ) বলেন, এ আয়াত নাযিল হওয়ার পর আমরা ও বিষয়ে কথা বলা থেকে বিরত হলাম।"
          },
          {
            "en": "We used to fear for those who fell into major sins and indecencies, he went on, and to hope for those who did not. Ibn Kathir gives no grading for either report, so both stand here as reports, not as the verse's settled occasion. Together they trace a confidence turned to fear and, in Ibn 'Umar's telling, a settling between fear and hope.",
            "bn": "তিনি আরও বলেন, এরপর যারা কবীরা গুনাহ আর অশ্লীল কাজে জড়িয়েছে, তাদের নিয়ে আমরা ভয় করতাম। আর যারা জড়ায়নি, তাদের জন্য আশা রাখতাম। ইবন কাসীর এ দুই বর্ণনার কোনোটির মান উল্লেখ করেননি। তাই এখানে এগুলো শুধু বর্ণনা হিসেবেই এসেছে, আয়াতের নিশ্চিত শানে নুযূল হিসেবে নয়। দুই বর্ণনায় দেখা যায়, নিশ্চিন্ততা কীভাবে ভয়ে বদলে গেল, আর ইবন উমর (রাঃ)-এর বর্ণনামতে শেষে তাঁরা স্থির হলেন ভয় আর আশার মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Can a Sin Undo a Deed?",
          "bn": "গুনাহ কি নেকি মুছে দেয়?"
        },
        "p": [
          {
            "en": "Here the commentators differ, and the difference is kept. Al-Qurtubi, having gathered the sayings, writes that the verse holds an indication that major sins void acts of obedience. Qatada, in at-Tabari's chain, goes further: whoever of you is able not to void a righteous deed he has done with an evil deed, let him do so, and there is no strength except through Allah; for good cancels evil and evil cancels good, and what deeds turn on is their endings.",
            "bn": "এখানে তাফসীরকারদের মধ্যে মতভেদ আছে, আর সেই মতভেদ এখানে রেখে দেওয়া হলো। কুরতুবী মতগুলো জড়ো করার পর লেখেন, আয়াতে ইঙ্গিত আছে যে কবীরা গুনাহ ইবাদত-বন্দেগী নষ্ট করে দেয়। তাবারীর সনদে কাতাদা আরও ব্যাপক কথা বলেন। তিনি বলেন, তোমাদের মধ্যে যে পারে, সে যেন কোনো মন্দ কাজ দিয়ে নিজের করা নেক কাজ নষ্ট না করে। আর আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই। কারণ ভালো মন্দকে মুছে দেয়, মন্দও ভালোকে মুছে দেয়। আর আমলের আসল ফয়সালা হয় তার শেষ দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the other side. It calls it the agreed position that no sin short of disbelief or shirk, major or not, destroys a believer's righteous deeds; a believer who prays and fasts and then steals need not repeat them. So it reads al-Hasan's words, by sins, in either of two ways. Either they mean the sins whose avoidance is a condition of a particular deed, such as showing off, which voids the act it touches. Or they mean the loss of a deed's blessing when sins far outweigh it, not the deed's outright cancelling.",
            "bn": "মাআরিফুল কুরআন অন্য পক্ষে। তার মতে এ বিষয়ে আলেমরা একমত যে কুফর বা শিরক ছাড়া অন্য কোনো গুনাহ, কবীরা হলেও, মুমিনের নেক আমল ধ্বংস করে না। যে মুমিন নামায পড়ে, রোযা রাখে, তারপর চুরি করে, তাকে নামায-রোযা আবার আদায় করতে বলা হয় না। তাই মাআরিফ হাসানের কথা, গুনাহ দিয়ে, দুইভাবে পড়ে। হয় এর মানে সেসব গুনাহ, যা থেকে বেঁচে থাকা নির্দিষ্ট কোনো আমলের শর্ত। যেমন লোক দেখানো, যা যে আমলে ঢোকে সেটাকেই নষ্ট করে। নয়তো এর মানে, গুনাহ নেকির চেয়ে অনেক বেশি হলে নেকির বরকত চলে যায়। আমল পুরোপুরি বাতিল হয়ে যায় না।"
          },
          {
            "en": "These are readings by named scholars, and the article sides with neither. What they share is the verse's plain demand: a deed, once done, is still to be guarded. Neither reading lets a believer treat his record as closed. The first fears that major sins eat into it; the second, that showing off, reminders of favour and the sheer weight of sin strip it of what it should have brought.",
            "bn": "এগুলো নির্দিষ্ট আলেমদের মত, আর এ লেখা কোনো পক্ষ নিচ্ছে না। তবে দুই মতের মধ্যে মিল আছে আয়াতের সোজা দাবিতে: আমল করা হয়ে গেলেও তা পাহারা দিতে হয়। কোনো মতই মুমিনকে এ সুযোগ দেয় না যে সে নিজের আমলনামাকে বন্ধ খাতা ভাববে। এক মতের ভয়, কবীরা গুনাহ তা ক্ষয় করে ফেলবে। অন্য মতের ভয়, লোক দেখানো, খোঁটা দেওয়া আর গুনাহর ভার আমলকে তার প্রাপ্য ফল থেকে বঞ্চিত করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Breaking Off What Was Begun",
          "bn": "শুরু করা ইবাদত মাঝপথে ছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second question turns from belief to practice. Our scholars and others, he writes, argued from this verse that once a voluntary prayer or fast has been begun, leaving it unfinished is not allowed, since that voids a deed and Allah forbade it. Those who allowed it, ash-Shafi'i among them, said the verse means voiding the reward of an obligatory deed; a voluntary act is not owed, so it falls outside. If the wording is general, they said, a general wording may be specified, and what is voluntary by its nature leaves a choice.",
            "bn": "কুরতুবীর দ্বিতীয় আলোচনা আকীদা থেকে আমলের দিকে যায়। তিনি লেখেন, 'আমাদের আলেমরা' এবং অন্যরা এ আয়াত থেকে দলিল নিয়েছেন: নফল নামায বা রোযা একবার শুরু করলে তা অসম্পূর্ণ রেখে ছেড়ে দেওয়া জায়েয নয়। কারণ এতে আমল নষ্ট হয়, আর আল্লাহ তা নিষেধ করেছেন। যাঁরা ছেড়ে দেওয়া জায়েয বলেছেন, ইমাম শাফিঈ তাঁদের একজন। তাঁদের মতে আয়াতের উদ্দেশ্য ফরয আমলের সওয়াব নষ্ট করা। নফল তো কারও উপর পাওনা নয়, তাই তা এর আওতায় পড়ে না। তাঁরা বলেন, শব্দ ব্যাপক হলেও ব্যাপক শব্দকে নির্দিষ্ট করা যায়। আর নফলের স্বভাবই হলো ইচ্ছাধীন থাকা।"
          },
          {
            "en": "Ma'arif al-Qur'an sets Imam Abu Hanifah against ash-Shafi'i. For Abu Hanifah, breaking off a voluntary act once begun, without a valid reason, is not permissible, and a make-up, qada', becomes due, since the verse's wording covers every righteous act. For ash-Shafi'i there is neither sin nor make-up, because the act was never obligatory. As-Sa'di reports the jurists drawing from the verse that breaking off an obligatory act is forbidden and breaking off a voluntary act is disliked, in both cases when there is no cause for it.",
            "bn": "মাআরিফুল কুরআন এ মতভেদে ইমাম আবু হানিফা ও ইমাম শাফিঈকে মুখোমুখি রাখে। আবু হানিফার মতে শুরু করা নফল আমল যুক্তিসংগত কারণ ছাড়া ভেঙে ফেলা জায়েয নয়, আর তার কাযা আদায় করা জরুরি হয়ে যায়। কারণ আয়াতের শব্দ সব নেক আমলকেই শামিল করে। ইমাম শাফিঈর মতে এতে গুনাহও নেই, কাযাও নেই, কারণ আমলটি শুরু থেকেই ফরয ছিল না। সা'দী জানান, ফকীহরা এ আয়াত থেকে এই সিদ্ধান্ত নেন: কারণ ছাড়া ফরয আমল ভেঙে ফেলা হারাম, আর নফল ভেঙে ফেলা মাকরূহ।"
          },
          {
            "en": "As-Sa'di lets the verse cover both moments of a deed. After it is done, it can be spoiled by reminding of it, by self-admiration, by boasting and by seeking a name, and by sins with which deeds dwindle and their reward is voided. While it is being done, it can be spoiled by cutting it off or by doing something that invalidates it, so whatever invalidates prayer, fasting and Hajj falls under the prohibition. Forbidding the voiding of deeds, he concludes, is a command to set them right and complete them.",
            "bn": "সা'দী আয়াতটিকে আমলের দুই সময়ের উপরই প্রযোজ্য ধরেন। আমল করা হয়ে যাওয়ার পর তা নষ্ট হতে পারে খোঁটা দিলে, নিজের আমলে মুগ্ধ হলে, বড়াই করলে, নাম কামাতে চাইলে। আর এমন গুনাহ করলে, যার সঙ্গে আমল ক্ষয়ে যায়, তার সওয়াব মুছে যায়। আমল চলার সময়ও তা নষ্ট হতে পারে মাঝপথে থামিয়ে দিলে, বা এমন কিছু করলে যা আমলকে বাতিল করে দেয়। তাই নামায, রোযা, হজ্জ নষ্ট করে এমন সব কিছুই এ নিষেধের আওতায়। তাঁর উপসংহার: আমল নষ্ট করার নিষেধ মানেই আমলকে ঠিক রাখা আর পূর্ণ করার হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deed Kept to Its End",
          "bn": "শেষ পর্যন্ত আগলে রাখা আমল"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a sound hadith of the Prophet ﷺ to it. A sound narration not attached to it echoes Qatada's last phrase. Al-Bukhari's Sahih (6607) gives, from Sahl ibn Sa'd, the Prophet's ﷺ closing words after a brave fighter took his own life: \"A man may do the deeds of the people of the Fire while in fact he is one of the people of Paradise, and he may do the deeds of the people of Paradise while in fact he belongs to the people of Fire, and verily, (the rewards of) the deeds are decided by the last actions (deeds).\"",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি। তবে একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, কাতাদার শেষ কথার সঙ্গে মেলে। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৬৬০৭) সাহল ইবন সা'দ (রাঃ) থেকে বর্ণনা করেন: এক ব্যক্তি যুদ্ধে খুব বীরত্বের সঙ্গে লড়েছিল, পরে আহত হয়ে নিজেই নিজের প্রাণ নেয়। তখন নবী ﷺ শেষে বলেন: \"বান্দা জাহান্নামীদের আমল করে, অথচ সে জান্নাতী; আবার জান্নাতীদের আমল করে, অথচ সে জাহান্নামী। আর আমলের ফয়সালা হয় শেষ আমল দিয়েই।\""
          },
          {
            "en": "This needs saying plainly. 47:32 and 47:34 describe those who disbelieved, turned people from Allah's path and opposed the Messenger, and what the text says of them stays with those the text describes; it licenses nothing against any living person or community. Nor does this verse hand anyone the power to declare another person's deeds void, or to call a fellow Muslim an apostate. It is spoken to each believer about his own deeds, and the fears the commentators record are fears a believer holds for himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৪৭:৩২ ও ৪৭:৩৪ আয়াত তাদের বর্ণনা দেয়, যারা কুফরী করেছে, মানুষকে আল্লাহর পথ থেকে ফিরিয়েছে আর রসূলের বিরোধিতা করেছে। তাদের সম্পর্কে আয়াত যা বলে, তা আয়াতে বর্ণিত লোকদের বেলাতেই থাকে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আবার এ আয়াত কাউকে এ অধিকারও দেয় না যে সে অন্যের আমল বাতিল বলে ঘোষণা করবে, বা কোনো মুসলিম ভাইকে মুরতাদ বলবে। আয়াতটি প্রত্যেক মুমিনকে তার নিজের আমল নিয়ে বলছে। তাফসীরকারেরা যে ভয়ের কথা লিখেছেন, সে ভয় মুমিনের নিজের জন্য।"
          },
          {
            "en": "The verse is ten words in Arabic, and its order is its counsel. It begins with obedience, to Allah and to the Messenger, and only then warns against voiding. Beside 47:35's promise, it places the danger on the believer's own side: la tubtilu, do not void, is a verb whose subject is you. Guarding a deed begins before it is done, in the sincerity Ma'arif names as its condition, and goes on long after it is finished, for as long as its doer lives.",
            "bn": "আরবীতে আয়াতটি মাত্র দশটি শব্দের, আর এর বিন্যাসেই উপদেশ। শুরু আনুগত্য দিয়ে, আল্লাহর এবং রসূলের। তারপরই আমল নষ্ট করার বিরুদ্ধে সতর্কবাণী। ৪৭:৩৫ আয়াতের প্রতিশ্রুতির পাশে রেখে পড়লে দেখা যায়, বিপদটা মুমিনের নিজের দিকেই। লা তুবতিলূ, নষ্ট করো না, ক্রিয়াটির কর্তা আপনি নিজে। আমল পাহারা দেওয়া শুরু হয় কাজটা করার আগেই, ইখলাসে, যাকে মাআরিফ কবুলের শর্ত বলেছে। আর তা চলতে থাকে কাজ শেষ হওয়ার অনেক পরেও, যতদিন আমলকারী বেঁচে থাকে।"
          }
        ]
      }
    ]
  },
  "47:35": {
    "sections": [
      {
        "h": {
          "en": "Two Bans, Three Supports",
          "bn": "দুই নিষেধ, তিন ভরসা"
        },
        "p": [
          {
            "en": "Fa-la tahinu wa tad'u ila s-salm: so do not weaken and call for peace. The verse speaks to the believers of the Prophet's time, with an enemy in front of them. It licenses nothing against any living person or community, and it is no argument against peace today. The verse before it, 47:34, was about people who turned others from Allah's path and died in disbelief. With fa, so, the speech comes round to the believers, as it had in 47:33. Ibn Kathir marks the change of audience: then He said to His believing servants. Two things are forbidden together, a weakening and a call.",
            "bn": "ফালা তাহিনূ ওয়া তাদঊ ইলাস সালম: কাজেই তোমরা দুর্বল হয়ো না, আর সন্ধির ডাক দিয়ো না। কথাটা নবী ﷺ-এর যুগের মুমিনদের বলা, যাদের সামনে তখন শত্রু দাঁড়িয়ে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, আজ শান্তির বিরুদ্ধে দলিলও নয়। আগের আয়াত ৪৭:৩৪ ছিল তাদের নিয়ে, যারা মানুষকে আল্লাহর পথ থেকে ফিরিয়েছে আর কুফরের উপরই মারা গেছে। এবার 'ফা', অর্থাৎ 'কাজেই', বলে কথা ফিরে আসে মুমিনদের দিকে, যেমন এসেছিল ৪৭:৩৩ আয়াতে। শ্রোতা যে বদলে গেল, ইবন কাসীর তা ধরিয়ে দেন: তারপর তিনি তাঁর মুমিন বান্দাদের বললেন। দুটি জিনিস একসঙ্গে নিষেধ হলো, দুর্বল হওয়া আর ডাক দেওয়া।"
          },
          {
            "en": "Then come three short clauses: you are the higher, Allah is with you, and He will never deprive you of your deeds. As-Sa'di counts them. Each of these three matters, he says, calls for patience and for not weakening, so what must follow when all three are gathered together? He calls the passage Allah's encouragement of His servants and a strengthening of their souls.",
            "bn": "এরপর আসে ছোট ছোট তিনটি কথা: তোমরাই উঁচুতে, আল্লাহ তোমাদের সঙ্গে আছেন, আর তিনি তোমাদের আমল থেকে তোমাদের কখনো বঞ্চিত করবেন না। সা'দী এগুলো গুনে দেখান। তিনি বলেন, এ তিনটি বিষয়ের প্রতিটিই ধৈর্য ধরতে আর দুর্বল না হতে বলে। তাহলে তিনটি একসঙ্গে জড়ো হলে কী দাঁড়ায়? তাঁর চোখে এ হলো বান্দাদের প্রতি আল্লাহর উৎসাহ, তাদের মনের জোর বাড়ানো।"
          }
        ]
      },
      {
        "h": {
          "en": "When Fear Takes Over",
          "bn": "ভয় যখন পেয়ে বসে"
        },
        "p": [
          {
            "en": "Tahinu comes from wahn, which al-Qurtubi explains as weakness. The verb, he notes, works both ways: a person weakens, and something else weakens him. At-Tabari reads it as do not grow weak in striving against the idolaters and lose courage in fighting them, and carries the bare gloss, do not weaken, from Mujahid. The same verb was spoken to the wounded after Uhud in 3:139 and to those sent in pursuit in 4:104, and its everyday use is explained in the reflections there.",
            "bn": "তাহিনূ এসেছে ওয়াহন থেকে। কুরতুবী এর অর্থ করেন দুর্বলতা। তিনি লক্ষ করান, ক্রিয়াটি দুভাবেই চলে: মানুষ নিজে দুর্বল হয়, আবার অন্য কিছু তাকে দুর্বল করে দেয়। তাবারীর ব্যাখ্যা: মুশরিকদের বিরুদ্ধে জিহাদে দুর্বল হয়ো না, তাদের সঙ্গে লড়তে সাহস হারিয়ো না। মুজাহিদ থেকে তিনি শুধু এটুকু আনেন, দুর্বল হয়ো না। এই একই ক্রিয়া উহুদের পর আহতদের বলা হয়েছিল ৩:১৩৯ আয়াতে, আর পিছু ধাওয়া করতে পাঠানো দলকে ৪:১০৪ আয়াতে। রোজকার কথায় এর ব্যবহার সেখানকার লেখায় আছে।"
          },
          {
            "en": "As-Sa'di looks at what goes on inside the person. Do not weaken in fighting your enemy, he writes, so that fear takes possession of you; be patient, stand firm and settle yourselves to the fighting, seeking your Lord's pleasure. Later he adds an observation about people in general. A human being weakens only when he is lower than another and has less in numbers, equipment and strength. The next clauses of the verse answer that feeling.",
            "bn": "সা'দী তাকান মানুষের ভেতরে কী ঘটে সেদিকে। তিনি লেখেন, শত্রুর সঙ্গে লড়াইয়ে এমন দুর্বল হয়ো না যে ভয় তোমাদের উপর চেপে বসে। বরং ধৈর্য ধরো, অটল থাকো, লড়াইয়ের জন্য নিজেদের মনকে তৈরি করো, তোমাদের রবের সন্তুষ্টি চেয়ে। পরে তিনি সাধারণভাবে মানুষের একটা স্বভাবের কথা বলেন। মানুষ দুর্বল হয় তখনই, যখন সে অন্যের চেয়ে নিচু থাকে, আর সংখ্যা, সরঞ্জাম ও শক্তিতে কম থাকে। আয়াতের পরের কথাগুলো এই অনুভূতিরই জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Side to Bow",
          "bn": "আগে নত হওয়া পক্ষ"
        },
        "p": [
          {
            "en": "As-salm here is explained as sulh, reconciliation, by al-Qurtubi and al-Baghawi, and Ibn Kathir adds truce and the setting down of fighting. At-Tabari joins the two verbs: do not weaken before them and call them to peace while you are the ones prevailing. In grammar he allows two ways of parsing wa tad'u. One makes it a second ban, do not weaken and do not call. He names the other without spelling out its sense, so it is only mentioned here.",
            "bn": "কুরতুবী ও বাগাভী এখানে আস-সালমের অর্থ করেন সুলহ, অর্থাৎ মীমাংসা। ইবন কাসীর যোগ করেন যুদ্ধবিরতি আর লড়াই নামিয়ে রাখার কথা। তাবারী ক্রিয়া দুটিকে জুড়ে দেন: তাদের সামনে দুর্বল হয়ে সন্ধির দিকে ডেকো না, যখন তোমরাই প্রবল। ব্যাকরণে 'ওয়া তাদঊ' কথাটির দুটি বিশ্লেষণ তিনি মেনে নেন। একটিতে এটি দ্বিতীয় নিষেধ: দুর্বল হয়ো না, আর ডেকোও না। অন্যটির নাম তিনি করেন, কিন্তু অর্থ খুলে বলেন না। তাই এখানে সেটির শুধু উল্লেখ থাকল।"
          },
          {
            "en": "Qatada, in al-Qurtubi's text, says: do not be the first of the two parties to humble itself before the other. At-Tabari's text writes that verb differently, and his fuller report adds: and calls it to a truce, while you are nearer to Allah than they are. Al-Baghawi says, do not call for peace ibtida'an, as the ones who begin. He goes further: Allah barred the Muslims from inviting the disbelievers to peace and ordered war on them until they accept Islam. That is his view, reported here as history; others, below, read the verse differently. As-Sa'di names a motive: the call he forbids is made talaban li-r-raha, seeking rest.",
            "bn": "কুরতুবীর উদ্ধৃতিতে কাতাদার কথা: দুই দলের মধ্যে তোমরাই প্রথম হয়ো না, যে অন্যের সামনে নত হয়। তাবারীর বইয়ে ক্রিয়াটি লেখা আছে অন্যভাবে, আর তাঁর দীর্ঘতর বর্ণনায় আরও আছে: আর তাকে যুদ্ধবিরতির দিকে ডাকে, অথচ তাদের চেয়ে তোমরাই আল্লাহর বেশি কাছের। বাগাভী বলেন, ইবতিদাআন, অর্থাৎ নিজেরা শুরু করে, সন্ধির ডাক দিয়ো না। তিনি আরও এগিয়ে বলেন, কাফিরদের সন্ধির দিকে ডাকতে আল্লাহ মুসলিমদের নিষেধ করেছেন, আর তারা ইসলাম গ্রহণ না করা পর্যন্ত তাদের সঙ্গে যুদ্ধের আদেশ দিয়েছেন। এটি তাঁর মত, এখানে ইতিহাস হিসেবে তুলে ধরা হলো। অন্যরা আয়াতটি ভিন্নভাবে পড়েন, পরের অংশগুলোতে তা আসছে। সা'দী বলেন উদ্দেশ্যের কথা: নিষেধ সেই ডাক, যা দেওয়া হয় তালাবান লির-রাহাহ, আরাম খুঁজতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside the Verse of Leaning",
          "bn": "ঝুঁকে পড়ার আয়াতের পাশে"
        },
        "p": [
          {
            "en": "Another verse says: if they lean towards peace, then lean towards it (8:61). How do the two fit? Al-Qurtubi says the scholars differed, and lists answers without names. Some said 47:35 abrogates 8:61, since Allah barred leaning to peace when Muslims have no need of it. Some said the reverse. Some said 47:35 is muhkam, standing in force, and the two came down at two times whose circumstances differed. Others said 8:61 concerned a particular people, while this verse is general. He then writes: a truce with disbelievers is not allowed except in necessity, when Muslims are too weak to resist. That too is his view, reported as history.",
            "bn": "অন্য এক আয়াত বলে: তারা যদি সন্ধির দিকে ঝোঁকে, তবে আপনিও সেদিকে ঝুঁকুন (৮:৬১)। দুটি আয়াত পাশাপাশি দাঁড়ায় কীভাবে? কুরতুবী সোজাসুজি বলেন, আলিমরা এ নিয়ে একমত হননি। তারপর নাম না করে তাঁদের জবাবগুলো সাজান। কেউ বলেন, ৪৭:৩৫ রহিত করেছে ৮:৬১-কে, কারণ মুসলিমদের প্রয়োজন না থাকলে সন্ধির দিকে ঝুঁকতে আল্লাহ নিষেধ করেছেন। কেউ বলেন উল্টোটা। কারও মতে ৪৭:৩৫ মুহকাম, অর্থাৎ বহাল, আর আয়াত দুটি নেমেছে দুই সময়ে, যখন অবস্থা ছিল ভিন্ন। কেউ বলেন, ৮:৬১ ছিল নির্দিষ্ট এক দলের ব্যাপারে, আর এ আয়াত সাধারণ। এরপর তিনি লেখেন, কাফিরদের সঙ্গে যুদ্ধবিরতি জায়েয নয়, তবে নিরুপায় অবস্থায়, যখন মুসলিমরা দুর্বলতার কারণে প্রতিরোধে অক্ষম। এটিও তাঁর মত, ইতিহাস হিসেবে বলা হলো।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's report, holds yet another position. He places 47:35 in the days when there were treaties and a truce between the Prophet ﷺ and the idolaters, before the fighting, and says the later command to fight abrogated it. At-Tabari passes this on without comment. So the same verse is called abrogating, abrogated by one verse, abrogated by a later command, and not abrogated at all. This article reports the positions and chooses none. The parallel dispute over 8:61 is in the reflections on 8:61 and 8:62; the second names Ibn 'Abbas (RA) for the view that 47:35 abrogates it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দের অবস্থান আবার আলাদা। তিনি ৪৭:৩৫-কে রাখেন সেই দিনগুলোতে, যখন নবী ﷺ ও মুশরিকদের মধ্যে চুক্তি আর যুদ্ধবিরতি চলছিল, লড়াই শুরুর আগে। তাঁর কথা, পরে আসা লড়াইয়ের আদেশ একে রহিত করেছে। তাবারী কোনো মন্তব্য ছাড়াই কথাটা পৌঁছে দেন। তাহলে একই আয়াতকে কেউ বলছেন রহিতকারী, কেউ বলছেন অন্য আয়াতে রহিত, কেউ বলছেন পরের আদেশে রহিত, আর কেউ বলছেন মোটেই রহিত নয়। এ লেখা মতগুলো তুলে ধরে, কোনোটি বেছে নেয় না। ৮:৬১ নিয়ে একই রকম মতভেদের বিবরণ আছে ৮:৬১ ও ৮:৬২-এর লেখায়। ৪৭:৩৫ তাকে রহিত করেছে, এ মতটি যে ইবন আব্বাস (রাঃ)-এর নামে এসেছে, তা আছে দ্বিতীয়টিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength, or the Reason Behind It",
          "bn": "শক্তির হিসাব, নাকি মনের কারণ"
        },
        "p": [
          {
            "en": "Two commentators look for an answer inside the verse. Ibn Kathir leans on the clause while you are the higher. He reads it as a circumstance: the ban is for a time when the believers are strong and many. If the other side has the greater strength and numbers, and the leader sees a benefit in a treaty, he may make one. His proof is the Prophet ﷺ himself, whom Quraysh kept from Makkah and then invited to a peace of ten years, and who agreed. That treaty is told at 48:1, and other figures for its length at 8:61.",
            "bn": "দুজন তাফসীরকার জবাব খোঁজেন আয়াতের ভেতরেই। ইবন কাসীর ভর দেন 'যখন তোমরাই উঁচুতে' কথাটির উপর। তাঁর কাছে এটি একটি অবস্থার বর্ণনা: নিষেধটা সেই সময়ের, যখন মুমিনরা শক্তিশালী ও সংখ্যায় বেশি। অপর পক্ষের শক্তি ও সংখ্যা বেশি হলে, আর নেতা চুক্তিতে কল্যাণ দেখলে, তিনি চুক্তি করতে পারেন। তাঁর প্রমাণ স্বয়ং নবী ﷺ। কুরাইশ তাঁকে মক্কায় ঢুকতে দেয়নি, পরে ১০ বছরের সন্ধির দিকে ডেকেছে, আর তিনি রাজি হয়েছেন। সেই চুক্তির কথা আছে ৪৮:১-এর লেখায়, আর মেয়াদ নিয়ে অন্য হিসাবগুলো ৮:৬১-এর লেখায়।"
          },
          {
            "en": "Ma'arif al-Qur'an leans on the other clause, do not weaken. It first reports scholars who divide the verses by who begins: 8:61 permits peace when the other side asks, and 47:35 forbids being first to ask. Then it gives the ruling it considers authentic. Even taking the first step is permissible when it serves the good of the Muslims. What the opening words forbid is an appeal that comes from cowardice and a life of ease. In this reading too, it says, the two verses do not conflict.",
            "bn": "মাআরিফুল কুরআন ভর দেয় অন্য কথাটির উপর: দুর্বল হয়ো না। প্রথমে সে আনে সেই আলিমদের মত, যাঁরা আয়াত দুটিকে ভাগ করেন কে আগে বলছে তা দিয়ে। অপর পক্ষ চাইলে ৮:৬১ সন্ধির অনুমতি দেয়, আর নিজে আগে চাইতে নিষেধ করে ৪৭:৩৫। তারপর সে জানায় কোন বিধানটি তার কাছে সঠিক। মুসলিমদের কল্যাণ থাকলে প্রথম পা বাড়ানোও জায়েয। আয়াতের শুরুর কথা নিষেধ করে সেই আবেদন, যা আসে ভীরুতা আর আরামের জীবন থেকে। এভাবে পড়লেও, তার কথায়, দুই আয়াতে কোনো বিরোধ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Whom, and in What",
          "bn": "কার উপরে, কোন দিক থেকে"
        },
        "p": [
          {
            "en": "Wa antumu l-a'lawn: while you are the higher. At-Tabari says the early commentators differed here. Mujahid takes it as the ones who prevail; Ibn Zayd, as mightier than they are. Qatada takes it as nearer to Allah than they are. Al-Qurtubi adds more: you know Allah better than they do, or you are higher in argument, or you prevail because you believe, even if they defeat you outwardly in some situations. Al-Baghawi has al-Kalbi looking to the end: the last of the affair is yours, even if they overcome you at times.",
            "bn": "ওয়া আনতুমুল আ'লাওন: অথচ তোমরাই উঁচুতে। তাবারী বলেন, প্রথম যুগের তাফসীরকারেরা এখানে একমত হননি। মুজাহিদের কাছে এর অর্থ যারা বিজয়ী, ইবন যায়দের কাছে তাদের চেয়ে বেশি পরাক্রমশালী। কাতাদার কাছে অর্থ, তাদের চেয়ে আল্লাহর বেশি কাছের। কুরতুবী আরও কয়েকটি মত আনেন: তোমরা তাদের চেয়ে আল্লাহকে বেশি জানো, অথবা তোমরা যুক্তি-প্রমাণে উঁচুতে, অথবা মুমিন বলেই তোমরা বিজয়ী, বাইরে থেকে কোনো কোনো অবস্থায় তারা তোমাদের হারালেও। বাগাভী কালবীর কথা আনেন, যাঁর চোখ শেষের দিকে: মাঝে মাঝে তারা জিতলেও শেষ পরিণতি তোমাদেরই।"
          },
          {
            "en": "If the height is present strength, the clause describes a moment, and Ibn Kathir can ask what happens when the moment changes. If it is nearness to Allah or the final outcome, it can be said even to people who have just lost. 3:139 says the same words after Uhud. This comparison is the article's own. Under every reading, though, the clause is given as a reason not to lose heart. None of the commentaries read here turns it into permission to look down on anyone.",
            "bn": "উঁচুতে থাকা মানে যদি হাতের শক্তি হয়, তবে কথাটি একটি মুহূর্তের বর্ণনা। তখন ইবন কাসীর প্রশ্ন তুলতে পারেন, মুহূর্তটা বদলে গেলে কী হবে। আর মানে যদি হয় আল্লাহর নৈকট্য বা শেষ পরিণতি, তবে সদ্য হেরে আসা মানুষকেও তা বলা যায়। উহুদের পর ৩:১৩৯ আয়াতে ঠিক এই কথাই বলা হয়েছে। এ তুলনা এই লেখার নিজের। তবে যে অর্থই নেওয়া হোক, কথাটা এসেছে মনোবল না হারানোর কারণ হিসেবে। এখানে পড়া কোনো তাফসীর একে কাউকে ছোট করে দেখার অনুমতি বানায়নি।"
          },
          {
            "en": "Wa-llahu ma'akum: and Allah is with you. At-Tabari explains, with help for you against them. Al-Qurtubi says with help and support, and sets beside it 29:69, Allah is with those who do good. Ibn Kathir hears in it great good news of victory. As-Sa'di draws out what the words do to a listener: Allah is with the believers in aid, help and backing, and this must strengthen their hearts.",
            "bn": "ওয়াল্লাহু মাআকুম: আর আল্লাহ তোমাদের সঙ্গে আছেন। তাবারীর ব্যাখ্যা, তাদের বিরুদ্ধে তোমাদের সাহায্য করে। কুরতুবী বলেন সাহায্য ও সহায়তা দিয়ে, আর পাশে রাখেন ২৯:৬৯ আয়াতের কথা, আল্লাহ সৎকর্মশীলদের সঙ্গে আছেন। ইবন কাসীর এতে শোনেন বিজয়ের বিরাট সুসংবাদ। কথাটা শ্রোতার মনে কী করে, সা'দী তা বলেন: আল্লাহ সাহায্য, সহায়তা ও সমর্থন নিয়ে মুমিনদের সঙ্গে আছেন, আর এতে তাদের অন্তর শক্ত হওয়ারই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Robbed of a Deed",
          "bn": "কোনো আমল খোয়া যাবে না"
        },
        "p": [
          {
            "en": "Wa lan yatirakum a'malakum: and He will never deprive you of your deeds. At-Tabari gives Ibn 'Abbas (RA) saying, He will never wrong you of the wages of your deeds, and Mujahid saying, He will never reduce you. He also shows where the verb comes from. The Arabs say watartu r-rajul, he writes, of someone who has killed a man's relative and seized property from him by force. Al-Qurtubi adds the noun: the mawtur is a person whose kinsman was killed and who never obtained redress for the blood.",
            "bn": "ওয়া লাই ইয়াতিরাকুম আ'মালাকুম: আর তিনি তোমাদের আমল থেকে তোমাদের কখনো বঞ্চিত করবেন না। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন: তোমাদের আমলের প্রতিদান দিতে তিনি কখনো তোমাদের উপর জুলুম করবেন না। মুজাহিদ থেকে আনেন: তোমাদের কখনো কম দেবেন না। ক্রিয়াটি কোথা থেকে এল, তা-ও তিনি দেখান। আরবরা বলে ওয়াতারতুর রাজুল, যখন কেউ কারও আত্মীয়কে হত্যা করে আর জোর করে তার সম্পদ ছিনিয়ে নেয়। কুরতুবী বিশেষ্যটিও দেন: মাওতূর সেই মানুষ, যার আপনজন নিহত হয়েছে অথচ সেই রক্তের কোনো প্রতিকার মেলেনি।"
          },
          {
            "en": "Al-Qurtubi also passes on a different origin from al-Farra': the word is from witr, a single thing, so the sense is that He will not leave you alone, without reward. Ibn Kathir explains by opposites: He will not void your deeds or strip you of them, but will pay their reward in full. Two verses earlier, 47:33 told the believers not to void their own deeds; the reflection there sets the pair side by side. Here the opposite fear is answered: nothing is lost in Allah's keeping.",
            "bn": "কুরতুবী ফাররা থেকে অন্য এক উৎসের কথাও আনেন। শব্দটি এসেছে বিতর থেকে, মানে একা, বিজোড়। তাহলে অর্থ দাঁড়ায়, তিনি তোমাদের প্রতিদানহীন একলা ফেলে রাখবেন না। ইবন কাসীর বোঝান বিপরীত দিয়ে: তিনি তোমাদের আমল বাতিল করবেন না, কেড়েও নেবেন না, বরং পুরো সওয়াব বুঝিয়ে দেবেন। দুই আয়াত আগে ৪৭:৩৩ মুমিনদের বলেছিল নিজেদের আমল নষ্ট না করতে। সেখানকার লেখায় আয়াত দুটি পাশাপাশি রাখা আছে। এখানে উল্টো দিকের ভয়টার জবাব: আল্লাহর কাছে জমা থাকা কিছুই হারায় না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws comfort from this for believers who are hurt along the way. Pain or loss suffered in this world will meet a great reward in the next, so a believer is never unsuccessful, even in difficulty. As-Sa'di supports the promise with 9:120 and 9:121, where thirst, tiredness, hunger, a small expense and a valley crossed are all written down; those verses have their own reflections. A person who knows his work is not being lost, he says, finds energy for it.",
            "bn": "পথে যে মুমিন কষ্ট পেয়েছে, মাআরিফুল কুরআন এখান থেকে তার জন্য সান্ত্বনা খুঁজে আনে। দুনিয়ার ব্যথা বা ক্ষতির বদলে আখিরাতে আছে বিরাট প্রতিদান। তাই মুমিন কষ্টের ভেতরেও কখনো ব্যর্থ নয়। সা'দী এ প্রতিশ্রুতির পাশে আনেন ৯:১২০ ও ৯:১২১ আয়াত। সেখানে পিপাসা, ক্লান্তি, ক্ষুধা, ছোট একটা খরচ, একটা উপত্যকা পার হওয়া, সবই লিখে রাখা হয়। আয়াত দুটির আলাদা লেখা আছে। সা'দী বলেন, যে জানে তার কাজ বৃথা যাচ্ছে না, সে কাজে উদ্যম পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Verb at Asr",
          "bn": "আসরের হাদীসে একই ক্রিয়া"
        },
        "p": [
          {
            "en": "To explain the verb, al-Qurtubi cites a saying of the Prophet ﷺ about a missed prayer. It is not about this verse; it shares the verb. In Sahih Muslim (626), from Ibn 'Umar (RA), the Messenger of Allah ﷺ said: \"He who misses the afternoon prayer, it is as though he has been deprived of his family and his property.\" The Arabic for deprived is wutira, from the same root as yatirakum. Al-Qurtubi explains it as both of them being taken away.",
            "bn": "ক্রিয়াটি বোঝাতে কুরতুবী নবী ﷺ-এর একটি হাদীস আনেন, ছুটে যাওয়া নামায নিয়ে। হাদীসটি এ আয়াত সম্পর্কে নয়, মিল শুধু ক্রিয়ায়। সহীহ মুসলিমে (৬২৬) ইবন উমর (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন: \"যার আসরের নামায ছুটে যায়, তার যেন পরিবার আর সম্পদ কেড়ে নেওয়া হলো।\" (আমাদের অনুবাদ) 'কেড়ে নেওয়া হলো' কথাটির আরবি উতিরা, ইয়াতিরাকুমের সঙ্গে একই ধাতুর। কুরতুবী এর ব্যাখ্যা করেন, দুটোই তার হাত থেকে চলে গেল।"
          },
          {
            "en": "Set side by side, the two uses suggest a thought that no commentary read here states, so take it as this article's own. The verse promises believers that Allah will never do this to their deeds. The hadith shows how precious one hour of prayer is, by the size of the loss. It is set here to explain a word, not to pass a verdict on anyone who has missed a prayer. If that is you, let it be a reason to guard the next one, not to lose hope: 39:53 forbids despairing of Allah's mercy.",
            "bn": "দুটি ব্যবহার পাশাপাশি রাখলে একটা কথা মনে আসে। এখানে পড়া কোনো তাফসীর তা বলেনি, তাই একে এ লেখার নিজের ভাবনা বলেই ধরুন। আয়াত মুমিনদের কথা দেয়, তাদের আমলের বেলায় আল্লাহ কখনো এমন করবেন না। হাদীস ক্ষতির মাপ দিয়ে দেখায়, এক ওয়াক্ত নামায কত দামি। এখানে হাদীসটি আনা হয়েছে একটি শব্দ বোঝাতে, যার নামায ছুটেছে তার উপর রায় দিতে নয়। আপনার যদি এমন হয়ে থাকে, তবে এ কথা পরের নামাযটি আগলে রাখার কারণ হোক, আশা হারানোর নয়। আল্লাহর রহমত থেকে নিরাশ হতে ৩৯:৫৩ নিষেধ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Argument Against Peace",
          "bn": "শান্তির বিরুদ্ধে দলিল নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse spoke to the believers of the Prophet's time about an enemy they were facing. It licenses nothing against any living person or community. It is no call to fight today, no verdict on any treaty or truce, and no reason to refuse a neighbour who wants peace. The same Qur'an holds 8:61, and the commentators who read the two together disagreed about how, as shown above. Rulings for states and wars are not drawn here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের মুমিনদের বলা, তাদের সামনে থাকা এক শত্রুর ব্যাপারে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এটি আজ কারও সঙ্গে লড়াইয়ের ডাক নয়, কোনো চুক্তি বা যুদ্ধবিরতির উপর রায় নয়, শান্তি চাওয়া প্রতিবেশীকে ফিরিয়ে দেওয়ার কারণও নয়। এই কুরআনেই ৮:৬১ আছে। আয়াত দুটি একসঙ্গে কীভাবে পড়তে হবে, তা নিয়ে তাফসীরকারদের মতভেদ উপরে দেখানো হয়েছে। রাষ্ট্র বা যুদ্ধের কোনো বিধান এখানে টানা হচ্ছে না।"
          },
          {
            "en": "What an ordinary reader can carry away is smaller, and it is this article's own suggestion. Before giving up something good, ask what is speaking: judgement, or only tiredness. Getting away from harm is not the giving up meant here, and fear can be a true warning. A parent still patient with a difficult child, or someone keeping up a charity nobody thanks them for, may need the verse's last two clauses more than any advice. Allah is with you; your deeds will not be taken. And making up after an ordinary quarrel, for Allah's sake, is no weakness at all.",
            "bn": "সাধারণ পাঠক যা নিয়ে যেতে পারেন তা এর চেয়ে ছোট, আর পরামর্শটা এ লেখার নিজের। কোনো ভালো কাজ ছেড়ে দেওয়ার আগে নিজেকে জিজ্ঞেস করুন, ভেতর থেকে কথা বলছে কে: বিবেচনা, নাকি শুধু ক্লান্তি? ক্ষতি থেকে সরে আসা এখানে বলা ছেড়ে দেওয়া নয়, আর ভয় কখনো সত্যিকারের সতর্কবার্তাও হতে পারে। জেদি সন্তানের সঙ্গে আজও ধৈর্য ধরে আছেন যে মা-বাবা, কিংবা ধন্যবাদ না পেয়েও যিনি দান চালিয়ে যাচ্ছেন, তাঁদের হয়তো উপদেশের চেয়ে বেশি দরকার আয়াতের শেষ দুটি কথা। আল্লাহ আপনার সঙ্গে আছেন, আপনার আমল কেড়ে নেওয়া হবে না। আর সাধারণ ঝগড়ার পর আল্লাহর জন্য মিটমাট করা মোটেই দুর্বলতা নয়।"
          }
        ]
      }
    ]
  },
  "47:36": {
    "sections": [
      {
        "h": {
          "en": "After the Call Not to Weaken",
          "bn": "দুর্বল না হওয়ার ডাকের পরেই"
        },
        "p": [
          {
            "en": "Innama l-hayatu d-dunya la'ibun wa lahw: the life of this world is only play and diversion. The sentence comes straight after 47:35, which told the believers not to weaken and not to call for peace while they had the upper hand, and assured them that Allah is with them and will never deprive them of their deeds. At-Tabari reads 47:36 as the same address continuing. Allah, he says, is urging His believing servants on to jihad, to spending in His way and to giving their lives in the fighting, and telling them not to let desire for life lead them to abandon it.",
            "bn": "ইন্নামাল হায়াতুদ দুনইয়া লা'ইবুন ওয়া লাহউ: দুনিয়ার জীবন তো খেলা আর তামাশা মাত্র। বাক্যটি আসে ঠিক ৪৭:৩৫ আয়াতের পরে। সেখানে মুমিনদের বলা হয়েছিল, তোমরা দুর্বল হয়ো না, প্রবল থাকা অবস্থায় সন্ধির ডাক দিয়ো না। সঙ্গে আশ্বাস ছিল, আল্লাহ তোমাদের সঙ্গে আছেন, তোমাদের আমল তিনি কখনো নষ্ট করবেন না। তাবারীর মতে ৪৭:৩৬ সেই একই কথারই ধারাবাহিকতা। তাঁর ভাষায়, আল্লাহ এখানে তাঁর মুমিন বান্দাদের জিহাদে, তাঁর পথে খরচে আর লড়াইয়ে প্রাণ দেওয়ায় উৎসাহ দিচ্ছেন। বলছেন, বেঁচে থাকার আকাঙ্ক্ষা যেন তোমাদের লড়াই ছেড়ে দিতে না টানে।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the same connection in plainer terms. Fighting in Allah's cause demands sacrifices of life and money, and the love of this world is what holds a person back; the verse answers that neither is permanent, and even what is saved now will be lost another time. Ibn Kathir names the purpose of the sentence in two words, tahqiran and tahwinan: Allah says it to belittle the matter of this world and make light of its standing. As-Sa'di calls it tazhid, Allah making His servants unattached to worldly life by telling them the truth of what it is.",
            "bn": "মাআরিফুল কুরআনও একই যোগসূত্র টানে, আরও সহজ ভাষায়। আল্লাহর পথে লড়াই চায় জান আর মালের কুরবানি, আর মানুষকে পিছু টেনে ধরে দুনিয়ার ভালোবাসা। আয়াত তার জবাবে জানায়, এ দুটির কোনোটাই স্থায়ী নয়। আজ বাঁচিয়ে রাখা গেলেও অন্য কোনো সময় তা হারিয়েই যাবে। ইবন কাসীর বাক্যটির উদ্দেশ্য বলেন দুটি শব্দে, তাহকীরান আর তাহউইনান। অর্থাৎ দুনিয়ার ব্যাপারটাকে ছোট করে দেখানো আর তার মর্যাদাকে হালকা করে দেওয়া। সা'দী একে বলেন তাযহীদ। দুনিয়ার আসল পরিচয় জানিয়ে আল্লাহ তাঁর বান্দাদের মনকে দুনিয়া থেকে বিমুখ করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Play in Limbs, Diversion in Hearts",
          "bn": "শরীরে খেলা, অন্তরে মত্ততা"
        },
        "p": [
          {
            "en": "As-Sa'di separates the two words. La'ib is play in the bodies; lahw is diversion in the hearts. The servant, he says, stays diverted in his wealth and his children, his adornment and his pleasures, in women, food and drink, dwellings and gatherings, sights and positions of leadership, and stays playing in every deed that brings no benefit. His life turns between idleness, heedlessness and sins until his worldly share is complete and his appointed term arrives.",
            "bn": "সা'দী শব্দ দুটিকে আলাদা করে দেখান। লা'ইব হলো শরীরের খেলা, আর লাহউ অন্তরের মত্ততা। তাঁর ভাষায়, বান্দা মগ্ন থাকে তার সম্পদে, সন্তানে, সাজসজ্জায় আর ভোগে। নারী, খাবার-পানীয়, ঘরবাড়ি, মজলিস, দেখার জিনিস, নেতৃত্বের পদ, সবকিছুতে সে মজে থাকে। আর যে কাজে কোনো ফায়দা নেই, তাতে খেলে বেড়ায়। তার জীবন ঘুরপাক খায় অলসতা, গাফলতি আর গুনাহের মধ্যে। এভাবেই তার দুনিয়ার ভাগ পূর্ণ হয়, আর নির্ধারিত সময় এসে হাজির হয়।"
          },
          {
            "en": "Others gloss the pair by what the world is rather than by what people do in it. Al-Baghawi gives batil wa ghurur, falsehood and deception. The Muyassar keeps la'ib and puts ghurur, deception, where the verse has lahw. Al-Qurtubi says only that the phrase has already been discussed in al-An'am, the surah in which 6:32 says the same of the worldly life and adds that the abode of the Hereafter is better for those who are mindful. So the glosses run in two directions: as-Sa'di describes the person absorbed, the others the thing that absorbs.",
            "bn": "অন্যরা শব্দজোড়ার ব্যাখ্যা দেন দুনিয়ার স্বরূপ দিয়ে, মানুষ দুনিয়ায় কী করে তা দিয়ে নয়। বাগাভী বলেন বাতিল ওয়া গুরূর, অসার আর প্রতারণা। মুয়াসসার লা'ইব শব্দটি রাখে, কিন্তু যেখানে আয়াতে লাহউ, সেখানে বসায় গুরূর, অর্থাৎ ধোঁকা। কুরতুবী শুধু বলেন, কথাটির আলোচনা আগেই সূরা আনআমে হয়ে গেছে। ওই সূরার ৬:৩২ আয়াত দুনিয়ার জীবন সম্পর্কে একই কথা বলে, সঙ্গে যোগ করে যে মুত্তাকীদের জন্য আখিরাতের ঘরই উত্তম। ব্যাখ্যাগুলো তাই দুই দিকে যায়। সা'দী বর্ণনা করেন মগ্ন মানুষটিকে, অন্যরা সেই জিনিসটিকে, যা মানুষকে মগ্ন করে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Part That Stays",
          "bn": "যে অংশটুকু থেকে যায়"
        },
        "p": [
          {
            "en": "Two commentators add an exception the verse does not spell out. Ibn Kathir: hasiluha dhalik, illa ma kana minha lillah, that is what it amounts to, except whatever in it was for Allah. At-Tabari draws the same line in more detail. The worldly life is play and diversion except what in it was for Allah, deeds in His way and the seeking of His pleasure. Everything besides that is play and diversion that dwindles and goes, fades and passes, or else a sin whose shame and disgrace remain on the one who did it.",
            "bn": "দুজন মুফাসসির এখানে একটি ব্যতিক্রম জুড়ে দেন, যা আয়াতে খোলাখুলি বলা নেই। ইবন কাসীর বলেন: হাসিলুহা যালিকা, ইল্লা মা কানা মিনহা লিল্লাহ। অর্থাৎ শেষ হিসাবে দুনিয়া এটুকুই, তবে এর ভেতরে যা আল্লাহর জন্য ছিল, তা বাদে। তাবারী একই কথা বলেন আরও বিস্তারিতভাবে। দুনিয়ার জীবন খেলা আর তামাশা, কেবল এর ভেতরে আল্লাহর জন্য যা ছিল তা ছাড়া, অর্থাৎ তাঁর পথে করা আমল আর তাঁর সন্তুষ্টির সন্ধান। এর বাইরে সবই খেলা আর তামাশা, যা ক্ষয়ে যায়, ফুরিয়ে যায়, ম্লান হয়ে মিলিয়ে যায়। নয়তো তা এমন গুনাহ, যার লজ্জা আর অপমান যে করেছে তার ঘাড়েই থেকে যায়।"
          },
          {
            "en": "As-Sa'di looks at the same truth from the end of a life. When the term arrives, the things a person was absorbed in have turned their backs and parted from him, and he has gained nothing of worth from them; rather his loss and deprivation have become clear to him. That, he says, is what should move a person of sense to hold the world lightly, not to crave it and not to make it his concern. Ibn Kathir then ties the exception to the verse's second half with wa li-hadha qala: and for this reason He said what follows.",
            "bn": "সা'দী একই সত্যকে দেখেন জীবনের শেষ প্রান্ত থেকে। নির্ধারিত সময় এলে যে জিনিসগুলোয় মানুষ মগ্ন ছিল, সেগুলো মুখ ফিরিয়ে চলে যায়, তাকে ছেড়ে যায়। সেগুলো থেকে মূল্যবান কিছুই তার হাতে আসেনি, বরং তার ক্ষতি আর বঞ্চনা তখন তার সামনে স্পষ্ট হয়ে ওঠে। তাঁর মতে, এ কথা ভেবেই বুদ্ধিমান মানুষের দুনিয়াকে হালকা চোখে দেখা উচিত। সে দুনিয়ার লোভ করবে না, দুনিয়াকে নিজের চিন্তার কেন্দ্র বানাবে না। এরপর ইবন কাসীর ব্যতিক্রমটিকে আয়াতের দ্বিতীয় অংশের সঙ্গে জুড়ে দেন ওয়া লিহাযা কালা বলে, অর্থাৎ এ কারণেই তিনি পরের কথাটি বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition With Two Parts",
          "bn": "দুই অংশের এক শর্ত"
        },
        "p": [
          {
            "en": "Wa in tu'minu wa tattaqu yu'tikum ujurakum: and if you believe and are mindful, He will give you your wages. Al-Qurtubi notes only the grammar, a condition and its answer. The condition has two parts. As-Sa'di fills out the first as faith in Allah, His angels, His books, His messengers and the Last Day. The second he calls the taqwa that is among the requirements and consequences of faith: acting by what pleases Him at all times while leaving what He has forbidden. This, he says, is what benefits the servant, what people should compete for, and where effort and deeds should be spent.",
            "bn": "ওয়া ইন তু'মিনূ ওয়া তাত্তাকূ ইউ'তিকুম উজূরাকুম: তোমরা যদি ঈমান আন আর তাকওয়া অবলম্বন কর, তিনি তোমাদের প্রতিদান দেবেন। কুরতুবী শুধু ব্যাকরণটুকু বলেন: এ একটি শর্ত, আর তার জবাব। শর্তের দুটি অংশ। সা'দী প্রথম অংশকে খুলে বলেন এভাবে: আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাব, তাঁর রাসূল আর শেষ দিনের প্রতি ঈমান। দ্বিতীয় অংশকে তিনি বলেন সেই তাকওয়া, যা ঈমানের অপরিহার্য দাবি আর ফল। তা হলো সব সময় তাঁর সন্তুষ্টি অনুযায়ী আমল করা, সঙ্গে তাঁর নাফরমানি ছেড়ে দেওয়া। তাঁর মতে, এটাই বান্দার কাজে আসে। প্রতিযোগিতা হওয়া উচিত এরই জন্য, আর শ্রম ও আমল ঢালা উচিত এরই সন্ধানে।"
          },
          {
            "en": "At-Tabari and the Muyassar define the mindfulness the same way, by fulfilling Allah's obligations and avoiding acts of disobedience to Him; the Muyassar names the object of faith as Allah and His Messenger. Al-Baghawi gives taqwa a narrower object, tattaqu l-fawahish, guarding against indecencies. At-Tabari then links the condition back to the first half. Faith and mindfulness, practised in this world whose own things are only play, are what remains for you from it, and they are not voided however long the play and diversion go on. The same world holds both the play and what outlasts it.",
            "bn": "তাবারী আর মুয়াসসার তাকওয়ার সংজ্ঞা দেন একইভাবে: আল্লাহর ফরজগুলো আদায় করা আর তাঁর নাফরমানি থেকে বেঁচে থাকা। মুয়াসসারের মতে ঈমান আনতে হবে আল্লাহ আর তাঁর রাসূলের প্রতি। বাগাভী তাকওয়াকে আরও নির্দিষ্ট করে বলেন: তাত্তাকুল ফাওয়াহিশ, অশ্লীল কাজ থেকে বেঁচে থাকা। এরপর তাবারী শর্তটিকে আয়াতের প্রথম অংশের সঙ্গে জুড়ে দেন। যে দুনিয়ার নিজস্ব জিনিস কেবল খেলা, সেখানেই ঈমান আর তাকওয়ার চর্চা হয়। দুনিয়া থেকে তোমাদের জন্য টিকে থাকে এটুকুই। খেলা আর তামাশা যত দীর্ঘই হোক, তা একে বাতিল করতে পারে না। একই দুনিয়ার ভেতরে খেলাও আছে, আবার তার চেয়ে টেকসই জিনিসও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wages for the Day of Need",
          "bn": "অভাবের দিনের পারিশ্রমিক"
        },
        "p": [
          {
            "en": "Ujurakum is the plural of ajr, a wage, and each commentator says where and how it is paid. At-Tabari: your Lord will give you your wages for it and compensate you with what is better for you than it, yawma faqrikum, on the day of your poverty and your need of your deeds. Al-Baghawi places the payment in the Hereafter, as the recompense of your deeds there. The Muyassar calls it the reward of your deeds. In at-Tabari's phrasing the wage is timed for the moment a person has nothing else, when only what was done for Allah is left.",
            "bn": "উজূর শব্দটি আজরের বহুবচন, আজর মানে পারিশ্রমিক। প্রত্যেক মুফাসসির বলেন তা কোথায়, কীভাবে দেওয়া হবে। তাবারী বলেন: তোমাদের রব এর বিনিময়ে তোমাদের পারিশ্রমিক দেবেন, আর এর চেয়ে যা তোমাদের জন্য উত্তম তা দিয়ে পুষিয়ে দেবেন, ইয়াওমা ফাকরিকুম, তোমাদের অভাবের দিনে, যেদিন তোমরা নিজেদের আমলের মুখাপেক্ষী হবে। বাগাভী এই পরিশোধের স্থান রাখেন আখিরাতে, সেখানে তোমাদের আমলের প্রতিফল হিসেবে। মুয়াসসার একে বলে তোমাদের আমলের সওয়াব। তাবারীর কথায় পারিশ্রমিকের সময়টা এমন এক মুহূর্ত, যখন মানুষের হাতে আর কিছুই থাকে না। থাকে শুধু আল্লাহর জন্য করা কাজটুকু।"
          },
          {
            "en": "As-Sa'di turns from the wage to its Giver. Faith and taqwa, he says, are what Allah intends from His servants, out of mercy and kindness towards them, so that He may give them al-thawab al-jazil, an abundant reward. Ma'arif al-Qur'an reads the promise the same way: the believers are asked to spend in Allah's way because it will help them in the Hereafter, where they will need their righteous works most pressingly, and that is where they will be rewarded. In both readings the wage is not a price Allah pays for something He needed. It is the reason He asked.",
            "bn": "সা'দী পারিশ্রমিক থেকে দৃষ্টি ফেরান যিনি তা দেন, তাঁর দিকে। তাঁর মতে, ঈমান আর তাকওয়াই বান্দাদের কাছে আল্লাহর চাওয়া, আর সে চাওয়া তাদের প্রতি দয়া আর মমতা থেকে, যাতে তিনি তাদের দিতে পারেন আস-সাওয়াব আল-জাযীল, অঢেল প্রতিদান। মাআরিফুল কুরআনও প্রতিশ্রুতিটি এভাবেই পড়ে। মুমিনদের আল্লাহর পথে খরচ করতে বলা হয়, কারণ তা আখিরাতে তাদের কাজে আসবে। সেখানে নেক আমলের প্রয়োজন হবে সবচেয়ে তীব্র, আর প্রতিদানও মিলবে সেখানেই। দুই ব্যাখ্যাতেই পারিশ্রমিক এমন কোনো দাম নয়, যা আল্লাহ নিজের কোনো প্রয়োজন মেটানোর বদলে দিচ্ছেন। বরং এ প্রতিদান দেবেন বলেই তিনি চেয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not All of It",
          "bn": "সবটুকু নয়"
        },
        "p": [
          {
            "en": "Wa la yas'alkum amwalakum: and He will not ask you for your wealth. Ma'arif al-Qur'an states the difficulty openly. The plain sense is that Allah does not demand your wealth, yet the Qur'an is full of verses on zakah, charity and spending in Allah's way, and the very next passage calls on the reader to spend. The commentators answer in several ways without settling on one. The first reading takes amwalakum to mean all of your wealth: He does not ask for the whole of it, only for a part.",
            "bn": "ওয়া লা ইয়াস'আলকুম আমওয়ালাকুম: আর তিনি তোমাদের কাছে তোমাদের সম্পদ চাইবেন না। মাআরিফুল কুরআন সমস্যাটি খোলাখুলি তুলে ধরে। বাহ্যিক অর্থ হলো, আল্লাহ তোমাদের সম্পদ দাবি করেন না। অথচ যাকাত, সদকা আর আল্লাহর পথে খরচের আয়াতে কুরআন ভরা, আর ঠিক পরের আয়াতগুলোও পাঠককে খরচের ডাক দেয়। মুফাসসিররা এর জবাব দিয়েছেন কয়েকভাবে, কোনো একটিতে স্থির হননি। প্রথম পাঠে আমওয়ালাকুম মানে তোমাদের গোটা সম্পদ। তিনি সবটুকু চান না, চান কেবল এক অংশ।"
          },
          {
            "en": "Al-Qurtubi gives this reading first, with its holder: He does not command you to give all of it in zakah, only part of it, as Ibn 'Uyaynah and others said. The Muyassar adopts it without a name. Al-Baghawi reports it under qila and also names Ibn 'Uyaynah: Allah and His Messenger do not ask for all your wealth in charities, only ghaydan min faydin, a trickle from a flood, a quarter of a tenth, so give it gladly. He adds that the verse's context points to this.",
            "bn": "কুরতুবী এ ব্যাখ্যা সবার আগে আনেন, আর কে বলেছেন তাও জানান: তিনি তোমাদের সবটুকু যাকাতে দিতে আদেশ করেন না, আদেশ করেন কিছু অংশ দিতে। কথাটি ইবন উয়াইনা ও অন্যদের। মুয়াসসার কারও নাম না নিয়ে এই ব্যাখ্যাই গ্রহণ করে। বাগাভী একে আনেন কীলা (বলা হয়) দিয়ে, আর তিনিও ইবন উয়াইনার নাম নেন। আল্লাহ ও তাঁর রাসূল সদকায় তোমাদের সব সম্পদ চান না, চান গাইদান মিন ফাইদ, প্লাবনের ভেতর থেকে এক ফোঁটা, দশ ভাগের এক ভাগের চার ভাগের এক ভাগ। তাই খুশি মনে তা দাও। তিনি যোগ করেন, আয়াতের প্রসঙ্গ এ দিকেই ইঙ্গিত করে।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out the same view as that of other scholars and argues it from the next verse. If He were to ask for it and press you, yuhfikum, from ihfa', pursuing a demand persistently until it is met, you would withhold. Read together, the general words of 47:36 are restricted by 47:37: Allah has not demanded all of a person's wealth, which would weigh heavily, but has set a small share, such as a fortieth for zakah, so that the obligation can be met readily and gladly.",
            "bn": "মাআরিফুল কুরআন এই মতটিকে অন্য আলেমদের মত হিসেবে তুলে ধরে, আর এর পক্ষে যুক্তি টানে পরের আয়াত থেকে। তিনি যদি তা চাইতেন আর তোমাদের চাপ দিতেন, ইউহফিকুম, তাহলে তোমরা হাত গুটিয়ে নিতে। ইউহফি এসেছে ইহফা থেকে, অর্থাৎ কোনো দাবি পূরণ না হওয়া পর্যন্ত নাছোড়ভাবে লেগে থাকা। দুই আয়াত একসঙ্গে পড়লে ৪৭:৩৬ আয়াতের ব্যাপক কথাকে ৪৭:৩৭ সীমিত করে দেয়। আল্লাহ মানুষের সব সম্পদ দাবি করেননি, তা হলে বোঝা ভারী হয়ে যেত। তিনি ঠিক করেছেন ছোট্ট এক অংশ, যেমন যাকাতে চল্লিশ ভাগের এক ভাগ, যাতে দায়িত্বটা সহজে আর খুশি মনে আদায় করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not for His Own Need",
          "bn": "তাঁর নিজের প্রয়োজনে নয়"
        },
        "p": [
          {
            "en": "The second reading keeps the words whole and changes the purpose. Ibn Kathir: He is in no need of you and asks nothing of you; He only made charity from wealth obligatory as mawasah, help and comfort for your poor brothers, so that its benefit and its reward return to you. Al-Qurtubi gives it under qila: He does not ask your wealth for Himself or from any need of it, and commands spending in His way only so that the reward comes back to you. The abridged English of Ibn Kathir inserts to sacrifice all of in brackets, leaning towards the first reading where the Arabic gloss does not.",
            "bn": "দ্বিতীয় পাঠ শব্দগুলোকে পুরোপুরি রেখে উদ্দেশ্যটা বদলে দেয়। ইবন কাসীর বলেন: তিনি তোমাদের মুখাপেক্ষী নন, তোমাদের কাছে কিছুই চান না। সম্পদ থেকে সদকা তিনি ফরজ করেছেন মুওয়াসাত হিসেবে, অর্থাৎ তোমাদের অভাবী ভাইদের সহায়তা আর সান্ত্বনার জন্য, যাতে তার উপকার আর সওয়াব তোমাদের কাছেই ফিরে আসে। কুরতুবী একে আনেন কীলা দিয়ে: তিনি তোমাদের সম্পদ নিজের জন্য চান না, এর কোনো প্রয়োজনও তাঁর নেই। তাঁর পথে খরচের আদেশ দেন শুধু এ জন্য, যাতে সওয়াব তোমাদের কাছে ফেরে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বন্ধনীতে জুড়ে দেয় 'সবটুকু উৎসর্গ করতে' কথাটি। ফলে তা ঝুঁকে পড়ে প্রথম পাঠের দিকে, অথচ আরবি ব্যাখ্যায় সে কথা নেই।"
          },
          {
            "en": "Al-Baghawi's own gloss runs close to this. Your Lord does not ask your wealth in return for giving the wage; He commands faith and obedience so as to reward you for them with Paradise, and he sets beside it 51:57, I want no provision from them, nor do I want them to feed Me. Ma'arif al-Qur'an cites the same verse for the view that Allah does not need their money, and records that Maulana Thanawi preferred it. At-Tabari goes another way: He does not ask your wealth, but charges you with His oneness, with casting off every rival and with devoting divinity and obedience to Him alone.",
            "bn": "বাগাভীর নিজের ব্যাখ্যা এর খুব কাছাকাছি। তোমাদের রব প্রতিদান দেওয়ার বিনিময়ে তোমাদের সম্পদ চান না। তিনি আদেশ করেন ঈমান আর আনুগত্যের, যাতে এর বিনিময়ে তোমাদের জান্নাত দিতে পারেন। পাশে তিনি রাখেন ৫১:৫৭ আয়াত: আমি তাদের কাছে কোনো রিযিক চাই না, আর চাই না যে তারা আমাকে খাওয়াক। মাআরিফুল কুরআন একই আয়াত আনে এই মতের পক্ষে যে, তাদের অর্থের কোনো প্রয়োজন আল্লাহর নেই। সঙ্গে জানায়, মাওলানা থানভী এই মতটিকেই অগ্রাধিকার দিয়েছেন। তাবারী যান অন্য পথে। তিনি তোমাদের সম্পদ চান না, তিনি তোমাদের উপর দায়িত্ব দেন তাঁর তাওহিদের, সব শরিক ছুড়ে ফেলার, আর উলূহিয়্যাত ও আনুগত্য কেবল তাঁর জন্য নির্দিষ্ট করার।"
          },
          {
            "en": "Al-Qurtubi records two more views, each under qila. One: He does not ask you for your wealth, He asks you for His wealth, because He is its owner and the One who bestowed it. The other changes who is asking: Muhammad ﷺ does not ask your wealth as a wage for conveying the message. Al-Baghawi gives this too and pairs it with 25:57, say: I ask no wage of you for it. As-Sa'di reads the clause as mercy: Allah does not want to burden you with what is hard, taking your wealth and leaving you without, or diminishing it in a way that harms you.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন, দুটিই কীলা দিয়ে। একটি হলো, তিনি তোমাদের সম্পদ চান না, চান তাঁর নিজের সম্পদ। কারণ তিনিই এর মালিক, আর তিনিই তা দান করেছেন। অন্য মতে এখানে চাইছেন অন্য কেউ: মুহাম্মাদ ﷺ রিসালাত পৌঁছে দেওয়ার পারিশ্রমিক হিসেবে তোমাদের সম্পদ চান না। বাগাভীও এ মত আনেন, আর পাশে রাখেন ২৫:৫৭ আয়াত: বলো, এর জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না। সা'দী বাক্যটিকে পড়েন রহমত হিসেবে। আল্লাহ তোমাদের উপর কষ্টকর বোঝা চাপাতে চান না। তোমাদের সম্পদ নিয়ে নিয়ে তোমাদের নিঃস্ব করে দিতে চান না, কিংবা এমনভাবে কমাতে চান না যাতে তোমাদের ক্ষতি হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Next Verse Begins",
          "bn": "পরের আয়াত যেখানে শুরু"
        },
        "p": [
          {
            "en": "The verse is left open on purpose at its edge. In yas'alkumuha fa-yuhfikum tabkhalu, 47:37 begins: if He were to ask you for it and press you, you would withhold. The Muyassar, which comments on the two verses together, reads it as: if He asked you for your wealth and insisted and wore you down, you would be stingy with it, and what your hearts hold of resentment would show. Ibn Kathir's abridged English cites Qatadah: Allah knows that extracting wealth brings out ill will. What that verse and 47:38 go on to say belongs to them.",
            "bn": "আয়াতটির কিনারা ইচ্ছা করেই খোলা রাখা। ৪৭:৩৭ আয়াত শুরু হয় এভাবে: ইন ইয়াস'আলকুমূহা ফা ইউহফিকুম তাবখালূ, তিনি যদি তা চাইতেন আর তোমাদের চাপ দিতেন, তোমরা হাত গুটিয়ে নিতে। মুয়াসসার দুই আয়াতের ব্যাখ্যা একসঙ্গে দেয়। তার পাঠে, তিনি যদি তোমাদের সম্পদ চাইতেন, পীড়াপীড়ি করতেন আর তোমাদের কষ্টে ফেলতেন, তোমরা তাতে কৃপণতা করতে, আর তোমাদের অন্তরে জমে থাকা বিদ্বেষ বেরিয়ে পড়ত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কাতাদার কথা আনে: আল্লাহ জানেন, মানুষের কাছ থেকে সম্পদ বের করে নিলে মনের বিদ্বেষ বেরিয়ে আসে। ওই আয়াত আর ৪৭:৩৮ আয়াত এরপর যা বলে, সে আলোচনা তাদের নিজেদের জায়গায়।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here. The readings of the last clause stand side by side as the commentators left them, and this article chooses none. 47:12 described the deniers' enjoyment of this world; this verse speaks to the believers about the same world and what in it will last. The verse itself holds the two sides together: on one, the play and diversion that pass; on the other, faith and mindfulness, and a wage that Allah gives rather than one He takes.",
            "bn": "এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস উদ্ধৃত করা হলো না। শেষ বাক্যের পাঠগুলো পাশাপাশি থাকছে, মুফাসসিররা যেভাবে রেখে গেছেন। এ প্রবন্ধ কোনোটিকেই বেছে নেয় না। ৪৭:১২ আয়াতে ছিল দুনিয়া নিয়ে অস্বীকারকারীদের ভোগের বর্ণনা। আর এ আয়াত একই দুনিয়া নিয়ে মুমিনদের সঙ্গে কথা বলে, জানায় এর ভেতরে কী টিকে থাকবে। আয়াতটি নিজেই দুই দিককে একসঙ্গে ধরে রাখে। একদিকে খেলা আর তামাশা, যা চলে যায়। অন্যদিকে ঈমান আর তাকওয়া, আর এমন এক প্রতিদান, যা আল্লাহ নেন না, বরং দেন।"
          }
        ]
      }
    ]
  },
  "47:38": {
    "sections": [
      {
        "h": {
          "en": "The Ones Being Called",
          "bn": "ডাক পড়েছে যাদের"
        },
        "p": [
          {
            "en": "Ha antum ha'ula'i tud'awna li-tunfiqu fi sabili-llah: here you are, these, being called to spend in Allah's way. The verse follows directly on 47:37, if He were to ask you for it and press you, you would withhold. That was a supposition; this is the call as it actually stands. At-Tabari reads the address as Allah speaking to the believers, and the Muyassar and al-Qurtubi both set the vocative, O believers, inside their paraphrase. It is the last verse of the surah.",
            "bn": "হা-আনতুম হা-উলা-ই তুদ'আওনা লিতুনফিকূ ফী সাবীলিল্লাহ: দেখো, তোমরাই তো তারা, যাদের আল্লাহর পথে খরচ করতে ডাকা হচ্ছে। আয়াতটি এসেছে ৪৭:৩৭-এর ঠিক পরে, যেখানে বলা হয়েছিল: তিনি যদি তা চাইতেন আর চাপ দিতেন, তোমরা কৃপণতা করতে। সেটা ছিল একটা অনুমানের কথা। এখানে ডাকটা আসল, যেমন আছে তেমন। তাবারী সম্বোধনটিকে মুমিনদের প্রতি আল্লাহর কথা হিসেবে পড়েন। মুয়াসসার আর কুরতুবী দুজনেই নিজেদের ব্যাখ্যার ভেতরে 'হে মুমিনগণ' ডাকটা বসিয়ে দেন। এটিই সূরার শেষ আয়াত।"
          },
          {
            "en": "The pointing word ha comes twice, in ha antum and again in ha'ula'i, and at-Tabari stops to say why. When the Arabs wanted to bring something near and point to it, he explains, they set the pronoun between ha and dha, as in ha anta dha qa'iman, here you are, standing; sometimes they repeated ha with dha, sometimes the first sufficed. He then gives a second view from some grammarians of Basra: the call to attention was placed in two spots for emphasis. Either way, the sentence points at its hearers before it asks them anything.",
            "bn": "ইঙ্গিতের শব্দ 'হা' এসেছে দুবার, একবার হা-আনতুম-এ, আবার হা-উলা-ই-তে। কেন, তা বলতে তাবারী একটু থামেন। তাঁর ব্যাখ্যা: আরবরা কাউকে কাছে টেনে দেখিয়ে দিতে চাইলে সর্বনামটা বসাত 'হা' আর 'যা'-এর মাঝখানে, যেমন হা-আনতা যা কা-ইমান, এই তো তুমি দাঁড়িয়ে। কখনো 'যা'-এর সঙ্গে 'হা' আবার আনত, কখনো প্রথমটাতেই কাজ চলে যেত। এরপর তিনি বসরার কয়েকজন ব্যাকরণবিদের আরেকটি মত আনেন: সতর্ক করার শব্দটি দুই জায়গায় বসেছে জোর দেওয়ার জন্য। যেভাবেই পড়ি, কিছু চাওয়ার আগে বাক্যটি শ্রোতাদের দিকে আঙুল তুলে দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Way the Spending Goes",
          "bn": "খরচের পথ কোনটি"
        },
        "p": [
          {
            "en": "Fi sabili-llah, in Allah's way, is read at more than one width. At-Tabari glosses the call as being called to spend on jihad against Allah's enemies and on support of His religion, and the Muyassar repeats his words almost exactly. Al-Qurtubi keeps jihad and sets a wider path beside it: in jihad and the way of good. Al-Baghawi reads it otherwise. For him the call is to give out what Allah has made obligatory on you, and the one who withholds is stingy with the zakat binding on him.",
            "bn": "ফী সাবীলিল্লাহ, আল্লাহর পথে: কথাটা কতটা চওড়া, তাফসীরকারেরা তা একভাবে মাপেন না। তাবারীর ব্যাখ্যায় ডাকটা হলো আল্লাহর শত্রুদের বিরুদ্ধে জিহাদে আর তাঁর দীনের সাহায্যে খরচ করার। মুয়াসসার প্রায় হুবহু তাঁর কথাই বলে। কুরতুবী জিহাদ রাখেন, পাশে আরও চওড়া একটা পথ জুড়ে দেন: জিহাদে আর কল্যাণের পথে। বাগাভী পড়েন অন্যভাবে। তাঁর মতে ডাকটা হলো আল্লাহ যা ফরজ করেছেন তা বের করে দেওয়ার। আর যে আটকে রাখে, সে কৃপণতা করে নিজের উপর ফরজ জাকাত নিয়ে।"
          },
          {
            "en": "As-Sa'di names the nature of the spending more than its channel. You are called to spend, he says, in this manner, the one that holds your benefit in religion and in this world. The readings differ over which spending the verse has in view, war, the obligatory alms, or every good path, and the commentators leave them side by side without one cancelling another. This article leaves them so too.",
            "bn": "সা'দী খরচের খাত যতটা বলেন, তার চেয়ে বেশি বলেন খরচটা কেমন। তাঁর কথায়, তোমাদের ডাকা হচ্ছে এমনভাবে খরচ করতে, যাতে তোমাদের দীন আর দুনিয়া দুয়েরই কল্যাণ আছে। কোন খরচের কথা আয়াত বলছে, এ নিয়েই মতগুলোর পার্থক্য: যুদ্ধের খরচ, ফরজ জাকাত, নাকি কল্যাণের সব পথ। তাফসীরকারেরা মতগুলো পাশাপাশি রেখে দিয়েছেন, একটা দিয়ে আরেকটা বাতিল করেননি। এ লেখাও সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Some Among You Hold Back",
          "bn": "তোমাদের কেউ কেউ হাত গুটায়"
        },
        "p": [
          {
            "en": "Fa-minkum man yabkhal: yet among you is one who withholds. The verb is from bukhl, stinginess, and min marks a part of the group, not the whole of it. Ibn Kathir's gloss is brief: he does not respond to the call. At-Tabari names the object: stingy with spending in it, in Allah's way. Al-Baghawi, keeping to his own reading of the call, makes it stingy with the zakat obligatory on him. The verse names no one; it records a fact about the community it addressed, in the middle of the call itself.",
            "bn": "ফামিনকুম মান ইয়াবখাল: অথচ তোমাদের মধ্যে কেউ কেউ কৃপণতা করে। ক্রিয়াটি এসেছে বুখল, অর্থাৎ কৃপণতা থেকে। আর 'মিন' বোঝায় দলের একটা অংশ, পুরো দল নয়। ইবন কাসীরের ব্যাখ্যা ছোট: সে ডাকে সাড়া দেয় না। তাবারী বলে দেন কিসে কৃপণতা: আল্লাহর পথে খরচে। বাগাভী নিজের পড়া ধরে রেখে বলেন, নিজের উপর ফরজ জাকাতে সে কৃপণতা করে। আয়াত কারও নাম নেয় না। যাদের সম্বোধন করছে, সেই সমাজের একটা বাস্তবতা ডাকের মাঝখানেই তুলে ধরে।"
          },
          {
            "en": "As-Sa'di draws an argument from the order of the two verses. You are being called to spend in a way that serves your own good, and still some of you hold back. How then would it be if He asked you and sought your wealth for something you did not see as an immediate benefit? Would you not refuse that all the more? Read this way, the present holding back is the evidence for 47:37: the request that already meets resistance shows what a heavier one would have drawn out.",
            "bn": "দুই আয়াতের ক্রম থেকে সা'দী একটা যুক্তি দাঁড় করান। তোমাদের ডাকা হচ্ছে এমন খরচে, যাতে তোমাদেরই ভালো, তবুও কেউ কেউ হাত গুটিয়ে নিচ্ছে। তাহলে তিনি যদি এমন কাজে তোমাদের সম্পদ চাইতেন, যাতে তোমরা তাৎক্ষণিক কোনো লাভ দেখো না, তখন কী হতো? তখন তো অস্বীকার করার কথা আরও বেশি। এভাবে পড়লে আজকের এই কৃপণতাই ৪৭:৩৭-এর প্রমাণ। যে চাওয়াতেই বাধা আসছে, তা দেখিয়ে দেয় আরও ভারী চাওয়া কী বের করে আনত।"
          },
          {
            "en": "One caution belongs here. The verse reports that some of those addressed held back; it gives no reader a label to fix on a neighbour, a relative or a fellow worshipper who gave less than expected. No commentator consulted names the ones who withheld, and the verse turns at once to the withholder's own loss, not to his exposure. The question it leaves is for the one reading: when the call reached me, which kind of hearer was I?",
            "bn": "এখানে একটা সতর্কতা দরকার। আয়াত জানায়, যাদের সম্বোধন করা হয়েছিল তাদের কেউ কেউ হাত গুটিয়েছিল। প্রতিবেশী, আত্মীয় বা মসজিদের কোনো সাথী আশার চেয়ে কম দিলে তার গায়ে তকমা লাগানোর অনুমতি এ আয়াত কাউকে দেয় না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই কৃপণদের নাম বলে না। আয়াতও সঙ্গে সঙ্গে চলে যায় কৃপণের নিজের ক্ষতির দিকে, তাকে লোকসমাজে খাটো করার দিকে নয়। যে প্রশ্নটা থেকে যায়, তা পাঠকের নিজের জন্য: ডাক যখন আমার কাছে এলো, আমি কেমন শ্রোতা ছিলাম?"
          }
        ]
      },
      {
        "h": {
          "en": "A Miser Against Himself",
          "bn": "কৃপণতা নিজেরই বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Wa man yabkhal fa-innama yabkhalu 'an nafsihi: and whoever withholds, withholds only from himself. Most of the commentators read 'an as marking where the loss lands. Ibn Kathir: he has only cut short his own reward, and the ill result of it comes back on him. Al-Qurtubi takes 'an in the sense of 'ala, against himself: he denies his own soul the reward and the recompense. As-Sa'di: he has deprived himself of Allah's reward, much good has passed him by, and he does Allah no harm at all by not spending.",
            "bn": "ওয়ামান ইয়াবখাল ফাইন্নামা ইয়াবখালু 'আন নাফসিহী: আর যে কৃপণতা করে, সে কৃপণতা করে কেবল নিজের থেকেই। বেশিরভাগ তাফসীরকার 'আন' শব্দটি পড়েন ক্ষতিটা কোথায় গিয়ে পড়ে তার চিহ্ন হিসেবে। ইবন কাসীর: সে কেবল নিজের সওয়াবই কমিয়েছে, আর এর মন্দ ফল ফিরে আসে তার নিজের ঘাড়ে। কুরতুবী 'আন'-কে নেন 'আলা অর্থে, অর্থাৎ নিজের বিরুদ্ধে: সে নিজের নফসকে সওয়াব আর প্রতিদান থেকে বঞ্চিত করে। সা'দী: সে নিজেকে আল্লাহর সওয়াব থেকে বঞ্চিত করেছে, অনেক কল্যাণ তার হাতছাড়া হয়েছে, আর খরচ না করে সে আল্লাহর এতটুকু ক্ষতিও করতে পারবে না।"
          },
          {
            "en": "Ma'arif al-Qur'an follows the same line in its own words. The miser himself suffers the loss, because he carries the burden of failing an obligation and is deprived of reward in the Hereafter. On this reading the sentence is a piece of accounting. The money stays in the purse, yet the column it was meant for, the one that lasts, is left empty, and the empty column belongs to the one who kept the money, not to anyone else.",
            "bn": "মাআরিফুল কুরআনও নিজের ভাষায় একই পথে চলে। ক্ষতিটা কৃপণের নিজেরই, কারণ দায়িত্ব পালন না করার বোঝা তাকেই বইতে হবে, আর আখিরাতের সওয়াব থেকে সে বঞ্চিত হবে। এভাবে পড়লে বাক্যটা যেন একটা হিসাবের খাতা। টাকা থলেতেই থেকে যায়, কিন্তু যে ঘরে তা জমা হওয়ার কথা ছিল, যে ঘর টিকে থাকে, সেটা খালি পড়ে থাকে। আর সেই খালি ঘর অন্য কারও নয়, টাকাটা যে আটকে রেখেছে তারই।"
          },
          {
            "en": "At-Tabari reads the same words from the other end. Whoever is stingy with spending in Allah's way, he says, is stingy out of his own soul's stinginess, because if his soul were generous it would not hold back; it would give freely. Here 'an points to the source of the withholding rather than to where the loss falls: the cause lies inside the man. The two readings answer different questions, one asking who pays for stinginess and the other where it comes from, and the commentators leave both standing.",
            "bn": "তাবারী একই শব্দ পড়েন উল্টো দিক থেকে। তাঁর কথায়, আল্লাহর পথে খরচে যে কৃপণতা করে, সে কৃপণতা করে নিজের নফসের কৃপণতা থেকে। কারণ তার নফস দানশীল হলে আটকে রাখত না, খুশিমনে দিয়ে দিত। এখানে 'আন' দেখায় কৃপণতার উৎস, ক্ষতি কোথায় পড়ে তা নয়। কারণটা লুকিয়ে আছে মানুষটার ভেতরেই। দুই পড়া দুই প্রশ্নের জবাব দেয়। একটা জিজ্ঞেস করে কৃপণতার দাম কে দেয়, অন্যটা জিজ্ঞেস করে কৃপণতা আসে কোথা থেকে। তাফসীরকারেরা দুটোই রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rich by Nature, Needy by Nature",
          "bn": "তিনি চিরধনী, আমরা চিরঅভাবী"
        },
        "p": [
          {
            "en": "Wa-llahu al-ghaniyyu wa antumu al-fuqara': and Allah is the Rich, and you are the poor. Ibn Kathir reads the pair at its widest. Allah is rich beyond everything besides Him, and everything is always in need of Him; you are poor to Him in your very being. Then he names the kind of description each is. Richness is a description bound to Allah, and poverty is a description bound to creation, from which they are never parted. The need is not a phase that wealth can end.",
            "bn": "ওয়াল্লাহুল গানিয়্যু ওয়া আনতুমুল ফুকারা: আল্লাহ ধনী, আর তোমরা অভাবী। ইবন কাসীর জোড়াটিকে পড়েন সবচেয়ে চওড়া অর্থে। আল্লাহ তিনি ছাড়া আর সবকিছু থেকে অমুখাপেক্ষী, আর সবকিছু সবসময় তাঁর মুখাপেক্ষী। তোমাদের সত্তাই তাঁর কাছে অভাবী। তারপর তিনি বলে দেন দুটো গুণ কোন জাতের। ধনী হওয়া আল্লাহর এমন গুণ, যা তাঁর সঙ্গে লেগেই আছে। আর অভাব সৃষ্টির এমন গুণ, যা থেকে তারা কখনো আলাদা হয় না। এই অভাব এমন কোনো পর্ব নয়, যা টাকা এসে শেষ করে দেবে।"
          },
          {
            "en": "At-Tabari keeps the pair close to the matter at hand. Allah has no need of your wealth or your spending, because He is rich beyond His creation and the creation needs Him, and you are of His creation; He urged you to spend in His way only to earn you a large share of His reward. He supports it with Ibn Zayd: Allah has no need of you, and you are the more in need of Him. Al-Baghawi: rich beyond your charities and your obedience, while you need Him and the good that is with Him.",
            "bn": "তাবারী জোড়াটিকে রাখেন সামনের প্রসঙ্গের কাছাকাছি। তোমাদের সম্পদ বা খরচের কোনো দরকার আল্লাহর নেই। কারণ তিনি তাঁর সৃষ্টি থেকে অমুখাপেক্ষী, আর সৃষ্টি তাঁর মুখাপেক্ষী, তোমরাও তাঁর সৃষ্টি। তিনি তোমাদের তাঁর পথে খরচে উৎসাহ দিয়েছেন কেবল এজন্য যে এতে তোমরা তাঁর বিপুল সওয়াব পাবে। এর সমর্থনে তিনি ইবন যায়দের কথা আনেন: তোমাদের কাছে আল্লাহর কোনো প্রয়োজন নেই, তোমরাই বরং তাঁর বেশি মুখাপেক্ষী। বাগাভী: তিনি তোমাদের সদকা আর আনুগত্য থেকে অমুখাপেক্ষী, আর তোমরা তাঁর এবং তাঁর কাছে যে কল্যাণ আছে তার মুখাপেক্ষী।"
          },
          {
            "en": "As-Sa'di stretches the need across every moment: you need Him at all your times, for all your affairs. Al-Qurtubi gives the clause a narrower turn that is easy to miss. He is not in need of your wealth, he writes, and you are the ones who need it. Ma'arif al-Qur'an reads it in the same practical way: Allah is beyond any want, while people need the means of living, so spending in Allah's way is for their own good and meets their own needs.",
            "bn": "সা'দী এই অভাবকে ছড়িয়ে দেন প্রতিটি মুহূর্তে: তোমাদের সব সময়ে, তোমাদের সব কাজে তাঁকে দরকার। কুরতুবী বাক্যটিকে একটু সরু অর্থে নেন, যা সহজে চোখ এড়িয়ে যায়। তাঁর কথায়, আল্লাহর তোমাদের সম্পদের দরকার নেই, দরকার তোমাদেরই। মাআরিফুল কুরআনও একই বাস্তব দিক থেকে পড়ে। আল্লাহ সব অভাবের ঊর্ধ্বে, অথচ মানুষের দরকার বেঁচে থাকার উপকরণ। তাই আল্লাহর পথে খরচ মানুষের নিজেরই কল্যাণের জন্য, তার নিজেরই প্রয়োজন মেটায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turn Away, and Be Replaced",
          "bn": "মুখ ফেরালে বদলে দেওয়া"
        },
        "p": [
          {
            "en": "Wa in tatawallaw yastabdil qawman ghayrakum: and if you turn away, He will replace you with a people other than you. Turn from what? Ibn Kathir: from obeying Him and following His law. Qatada, in at-Tabari: from My Book and from obeying Me. The Muyassar and as-Sa'di: from faith in Allah and doing what He commands. At-Tabari himself reads it at its strongest, turning back from the religion Muhammad ﷺ brought; He would then destroy you and bring others in your place. Qatada adds: our Lord, by Allah, is able to do that.",
            "bn": "ওয়া ইন তাতাওয়াল্লাও ইয়াসতাবদিল কাওমান গাইরাকুম: আর যদি তোমরা মুখ ফিরিয়ে নাও, তিনি তোমাদের বদলে অন্য এক জাতিকে আনবেন। মুখ ফেরানো কিসের থেকে? ইবন কাসীর: তাঁর আনুগত্য আর তাঁর শরীয়তের অনুসরণ থেকে। তাবারীর বর্ণনায় কাতাদা: আমার কিতাব আর আমার আনুগত্য থেকে। মুয়াসসার আর সা'দী: আল্লাহর প্রতি ঈমান আর তাঁর আদেশ মানা থেকে। তাবারী নিজে পড়েন সবচেয়ে কঠিন অর্থে: মুহাম্মাদ ﷺ যে দীন এনেছেন, তা থেকে ফিরে যাওয়া। তখন তিনি তোমাদের ধ্বংস করে তোমাদের জায়গায় অন্যদের আনবেন। কাতাদা যোগ করেন: আল্লাহর কসম, আমাদের রব তা করতে সক্ষম।"
          },
          {
            "en": "Thumma la yakunu amthalakum: then they will not be like you. Like you in what? At-Tabari: they will not be stingy with the spending commanded of them, nor neglect any limit of their religion. The Muyassar and as-Sa'di: not like you in turning away; they will obey Allah and His Messenger, and as-Sa'di adds that they will love Allah and His Messenger, citing 5:54. Al-Baghawi: rather better than you and more obedient to Allah. Ibn Kathir: listening and obeying. Ma'arif al-Qur'an sees here how free of need Allah is: not of their wealth only, but of their very existence.",
            "bn": "সুম্মা লা ইয়াকূনূ আমসালাকুম: তারপর তারা তোমাদের মতো হবে না। কোন দিক থেকে তোমাদের মতো নয়? তাবারী: যে খরচের আদেশ তাদের দেওয়া হবে, তাতে তারা কৃপণতা করবে না, দীনের কোনো সীমাও নষ্ট করবে না। মুয়াসসার আর সা'দী: মুখ ফেরানোর দিক থেকে তারা তোমাদের মতো হবে না, বরং আল্লাহ আর তাঁর রসূলের আনুগত্য করবে। সা'দী যোগ করেন, তারা আল্লাহ আর তাঁর রসূলকে ভালোবাসবে, আর এখানে তিনি ৫:৫৪ উদ্ধৃত করেন। বাগাভী: বরং তারা তোমাদের চেয়ে উত্তম আর আল্লাহর বেশি অনুগত হবে। ইবন কাসীর: তারা শুনবে আর মানবে। মাআরিফুল কুরআন এখানে দেখে আল্লাহ কতটা অমুখাপেক্ষী: শুধু মানুষের সম্পদ নয়, তাদের অস্তিত্বেরও তাঁর দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Others Might Be",
          "bn": "সেই অন্য জাতি কারা"
        },
        "p": [
          {
            "en": "Who the other people are, the commentators do not agree, and their answers are reported here, not ranked. Al-Hasan: the non-Arabs. 'Ikrima: Persia and Rome. Al-Kalbi, in al-Baghawi: Kinda and an-Nakha'. At-Tabari reports from Rashid ibn Sa'd, 'Abd ar-Rahman ibn Jubayr and Shurayh ibn 'Ubayd: the people of Yemen; al-Qurtubi adds that these are the Ansar, and gives that too from Ibn 'Abbas, with two more answers from him, the angels and the Followers. Mujahid: whomever He wills, from all the rest of mankind.",
            "bn": "অন্য জাতিটি কারা, এ নিয়ে তাফসীরকারেরা একমত নন। তাঁদের মতগুলো এখানে শুধু উল্লেখ করা হচ্ছে, কোনোটিকে এগিয়ে রাখা হচ্ছে না। হাসান বসরী: অনারবরা। ইকরিমা: পারস্য আর রোম। বাগাভীর বর্ণনায় কালবী: কিন্দা আর নাখা গোত্র। তাবারী রাশিদ ইবন সা'দ, আবদুর রহমান ইবন জুবাইর আর শুরাইহ ইবন উবাইদের সূত্রে আনেন: ইয়েমেনবাসী। কুরতুবী যোগ করেন, এরাই আনসার, আর ইবন আব্বাস (রাঃ) থেকেও এ মত আনেন। তাঁর কাছ থেকে আরও দুটি জবাব আছে: ফেরেশতারা, আর তাবিঈরা। মুজাহিদ: বাকি সব মানুষের মধ্য থেকে যাদের তিনি চান।"
          },
          {
            "en": "At-Tabari also records, under the words it was mentioned, that the Persians were meant, and he, Ibn Kathir and al-Baghawi relay a report from Abu Hurayra naming Salman al-Farisi's people. Their chains all run through Muslim ibn Khalid az-Zanji; Ibn Kathir notes that he alone narrates it and that some imams spoke against him. Al-Qurtubi cites at-Tirmidhi, whose entry (Tirmidhi 3260) calls it gharib, with criticism in its chain. It is mentioned here only, not quoted, and nothing is built on it.",
            "bn": "তাবারী 'উল্লেখ করা হয়েছে' কথাটি দিয়ে এ মতও লিখে রাখেন যে এখানে পারসিকদের বোঝানো হয়েছে। তিনি, ইবন কাসীর আর বাগাভী আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন, যাতে সালমান ফারসী (রাঃ)-এর জাতির নাম আছে। তাঁদের সব সূত্রই গেছে মুসলিম ইবন খালিদ আয-যানজীর মাধ্যমে। ইবন কাসীর জানান, এটি কেবল তিনিই বর্ণনা করেছেন, আর কয়েকজন ইমাম তাঁর সমালোচনা করেছেন। কুরতুবী তিরমিযীর উদ্ধৃতি দেন। তিরমিযীর বর্ণনাটি (তিরমিযী ৩২৬০) তিনি নিজেই গরীব বলেছেন, আর বলেছেন এর সনদে আপত্তি আছে। তাই এখানে বর্ণনাটির শুধু উল্লেখ থাকল, উদ্ধৃতি নয়, আর এর উপর কিছুই দাঁড় করানো হলো না।"
          },
          {
            "en": "A report about Salman and Persia with similar wording does stand in al-Bukhari (4897) and Muslim (2546), but tied to 62:3, not to this verse. Al-Qurtubi also relays, under it is related, a report from Abu Musa al-Ash'ari about the Prophet's ﷺ joy at this verse, with no chain; it is mentioned only. No commentary consulted attaches a sound hadith to this verse. The verse names no nation, and it licenses nothing for or against any people living now: no ranking of one race above another, and no verdict that any community has been replaced.",
            "bn": "সালমান (রাঃ) আর পারস্য নিয়ে কাছাকাছি শব্দের একটি বর্ণনা বুখারী (৪৮৯৭) আর মুসলিমে (২৫৪৬) আছে ঠিকই, তবে তা ৬২:৩ আয়াতের সঙ্গে যুক্ত, এ আয়াতের সঙ্গে নয়। কুরতুবী 'বর্ণিত আছে' বলে আবু মূসা আশ'আরী (রাঃ) থেকে একটি বর্ণনা আনেন, যার বিষয় এ আয়াতে নবী ﷺ-এর আনন্দ। এর কোনো সনদ নেই, তাই এখানে শুধু উল্লেখ থাকল। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। আয়াত কোনো জাতির নাম নেয় না। আজকের কোনো জনগোষ্ঠীর পক্ষে বা বিপক্ষে এটি কিছুরই অনুমতি দেয় না। এক জাতিকে আরেক জাতির উপরে বসানোর সুযোগ এতে নেই, কোনো সমাজকে 'বদলে দেওয়া হয়েছে' বলে রায় দেওয়ারও সুযোগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Close Addressed to Believers",
          "bn": "মুমিনদের দিয়ে সূরার সমাপ্তি"
        },
        "p": [
          {
            "en": "With this verse the surah ends. At-Tabari closes with the end of the commentary on Surah Muhammad ﷺ; Ibn Kathir and as-Sa'di close it under its other name, Surat al-Qital, the surah of fighting. It opened in 47:1 with those who disbelieve and bar others from Allah's way, whose deeds He has sent astray, and it returned to them in 47:32 and 47:34. It ends not on them but on the believers: a call to spend in that same way, and a warning about turning from it.",
            "bn": "এ আয়াতেই সূরা শেষ। তাবারী শেষ করেন সূরা মুহাম্মাদ ﷺ-এর তাফসীরের সমাপ্তি বলে। ইবন কাসীর আর সা'দী সূরাটিকে শেষ করেন এর অন্য নামে, সূরাতুল কিতাল, যুদ্ধের সূরা। সূরার শুরু ৪৭:১ আয়াতে, তাদের কথা দিয়ে যারা কুফরী করে আর মানুষকে আল্লাহর পথ থেকে ফেরায়, যাদের আমল তিনি বিফল করে দিয়েছেন। ৪৭:৩২ আর ৪৭:৩৪ আয়াতে আবার তাদের কথা আসে। কিন্তু সূরা শেষ হয় তাদের দিয়ে নয়, মুমিনদের দিয়ে: সেই একই পথে খরচের ডাক, আর তা থেকে মুখ ফেরানোর ব্যাপারে সতর্কবাণী।"
          },
          {
            "en": "The closing sequence makes the turn personal. 47:33 told the believers not to make their deeds void; 47:36 promised them their wages; 47:37 named the stinginess a pressing demand would draw out. Here the call is real, and the verse sets three facts beside it: the loss from holding back falls on whoever holds back; Allah is rich, and whoever is asked is needy without end; and a people who turn away can be replaced. Whether the reader hears this as threat or as mercy shows in what he does next.",
            "bn": "শেষের এই ধারাবাহিকতা কথাটাকে ব্যক্তিগত করে তোলে। ৪৭:৩৩ মুমিনদের বলেছিল নিজেদের আমল নষ্ট না করতে। ৪৭:৩৬ তাদের প্রতিদানের কথা দিয়েছিল। ৪৭:৩৭ বলেছিল, চাপ দিয়ে চাইলে কোন কৃপণতা বেরিয়ে আসত। এখানে ডাকটা বাস্তব, আর আয়াত তার পাশে তিনটি সত্য রেখে দেয়। আটকে রাখার ক্ষতি পড়ে যে আটকায় তার উপরেই। আল্লাহ ধনী, আর যার কাছে চাওয়া হচ্ছে তার অভাবের শেষ নেই। আর যে জাতি মুখ ফেরায়, তাদের বদলে দেওয়া যায়। পাঠক একে হুমকি হিসেবে শোনে নাকি রহমত হিসেবে, তা বোঝা যাবে এরপর সে কী করে তা দেখে।"
          }
        ]
      }
    ]
  }
});
