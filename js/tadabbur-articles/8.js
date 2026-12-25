/**
 * Tadabbur long-form articles — surah 8.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "8:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opening After Victory",
          "bn": "বিজয়ের পরে শুরু যে সূরা"
        },
        "p": [
          {
            "en": "Surah al-Anfal does not open with the battle. It opens with what came after it: yas'alunaka 'ani l-anfal, they ask you about the anfal. Ibn Kathir reports from al-Bukhari that Sa'id ibn Jubayr asked Ibn 'Abbas about this surah, and he said it was revealed about Badr. Al-Qurtubi calls it Madinan and Badri on the word of al-Hasan, 'Ikrima, Jabir and 'Ata', and gives Ibn 'Abbas's view that seven verses from 8:30 are Makkan.",
            "bn": "সূরা আনফাল যুদ্ধের বর্ণনা দিয়ে শুরু হয়নি। শুরু হয়েছে যুদ্ধের পরের ঘটনা দিয়ে: ইয়াসআলূনাকা আনিল আনফাল, তারা তোমাকে আনফাল সম্পর্কে জিজ্ঞেস করছে। ইবন কাসীর বুখারী থেকে বর্ণনা করেন, সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ)-কে এ সূরা সম্পর্কে জিজ্ঞেস করলে তিনি বলেন, এটি বদর নিয়ে নাযিল হয়েছে। কুরতুবী হাসান, ইকরিমা, জাবির ও আতার কথা অনুযায়ী একে মাদানী ও বদরী সূরা বলেন। সেই সঙ্গে ইবন আব্বাসের মতও আনেন: ৮:৩০ থেকে সাতটি আয়াত মক্কী।"
          },
          {
            "en": "As-Sa'di explains why the surah begins here. Badr brought the first large spoils the Muslims ever took from the idolaters, and some of them fell into a dispute over it. They asked the Messenger ﷺ how it would be divided and to whom, and the verse came down. Al-Muyassar puts the same question in their mouths and answers: the matter belongs to Allah and His Messenger, and the Messenger divides it by his Lord's command. Notice that the verse itself names no shares. That waits for 8:41.",
            "bn": "সূরা কেন এখান থেকে শুরু, সা'দী তা খুলে বলেন। বদরেই মুসলিমরা প্রথমবার মুশরিকদের কাছ থেকে বড় আকারের গনিমত পেয়েছিল, আর তা নিয়ে কিছু মুসলিমের মধ্যে বিবাদ বাধে। তারা রসূলুল্লাহ ﷺ-কে জিজ্ঞেস করে, এ মাল কীভাবে আর কাদের মধ্যে ভাগ হবে। তখন আয়াতটি নাযিল হয়। মুয়াসসারও প্রশ্নটা এভাবেই সাজায়, আর জবাবটা বোঝায় এভাবে: বিষয়টা আল্লাহ ও তাঁর রসূলের হাতে, রসূল তাঁর রবের হুকুমে তা ভাগ করবেন। খেয়াল করার মতো ব্যাপার, আয়াত নিজে কোনো ভাগের হিসাব দেয়নি। সেটা আসবে ৮:৪১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nafl: Given Beyond the Due",
          "bn": "নফল: পাওনার চেয়ে বাড়তি"
        },
        "p": [
          {
            "en": "Anfal is the plural of nafl, and at-Tabari defines the word plainly: in the speech of the Arabs a nafl is an increase over something. He cites a line of the poet Labid: in taqwa rabbina khayru nafal, the fear of our Lord is the best nafl. Al-Qurtubi quotes the same line and glosses nafl in it as the best of spoils. The line sits well beside a verse that begins with spoils and moves within a few words to fattaqu Allah, so fear Allah.",
            "bn": "আনফাল শব্দটি নফলের বহুবচন। তাবারী এর অর্থ সোজা ভাষায় বলেন: আরবদের কথায় নফল মানে কোনো কিছুর উপর বাড়তি। তিনি কবি লাবীদের একটি পঙক্তি আনেন: ইন্না তাকওয়া রব্বিনা খাইরু নাফাল, আমাদের রবের ভয়ই সেরা নফল। কুরতুবীও একই পঙক্তি উদ্ধৃত করেন, আর সেখানে নফলের ব্যাখ্যা দেন সেরা গনিমত। পঙক্তিটি এ আয়াতের পাশে বেশ মানায়। আয়াত শুরু হয় গনিমত দিয়ে, আর কয়েক শব্দের মধ্যেই পৌঁছে যায় ফাত্তাকুল্লাহ-তে: কাজেই আল্লাহকে ভয় করো।"
          },
          {
            "en": "Al-Qurtubi widens the root. Nafl is what goes beyond the obligatory, the voluntary act; a grandchild is called nafila because he is an addition to the child. Spoils are nafila, he says, because they are an addition in what Allah made lawful for this community after it had been forbidden to others. Al-Baghawi gives the same reason. Ibn Kathir points to Jabir's hadith, which al-Bukhari records (335): among five things the Prophet ﷺ said he was given that no one before him had been, booty was made lawful for him.",
            "bn": "কুরতুবী ধাতুটার পরিসর আরও বাড়ান। নফল হলো ফরজের অতিরিক্ত, স্বেচ্ছায় করা আমল। নাতিকে বলা হয় নাফিলা, কারণ সন্তানের উপর সে বাড়তি পাওয়া। তাঁর মতে গনিমতও নাফিলা, কেননা অন্য উম্মতের জন্য যা হারাম ছিল, আল্লাহ এ উম্মতের জন্য তা হালাল করে বাড়তি দিয়েছেন। বাগাভীও একই কারণ বলেন। ইবন কাসীর জাবির (রাঃ)-এর হাদীসের দিকে ইঙ্গিত করেন, যা বুখারী বর্ণনা করেছেন (৩৩৫): নবী ﷺ বলেছেন, তাঁকে এমন পাঁচটি জিনিস দেওয়া হয়েছে যা তাঁর আগে কাউকে দেওয়া হয়নি, তার একটি হলো গনিমত তাঁর জন্য হালাল করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoils, Strays, or the Fifth",
          "bn": "গনিমত, ছিটকে আসা মাল, না খুমুস"
        },
        "p": [
          {
            "en": "What are the anfal here? At-Tabari opens with a disagreement. Most say the spoils; he names 'Ikrima, Mujahid, ad-Dahhak, Ibn 'Abbas, Qatada, Ibn Zayd and 'Ata'; al-Baghawi adds that most commentators take the verse to be about the spoils of Badr. Others said the extras of the raiding parties, which 'Ali ibn Salih ibn Hayy gives only as something that reached him. 'Ata' said the anfal are whatever strays from the idolaters to the Muslims without fighting, a slave, a mount or goods, and that this was the Prophet's ﷺ to dispose of as he wished. Ibn Kathir notes that this makes them fay'.",
            "bn": "এখানে আনফাল বলতে কী বোঝায়? তাবারী শুরুই করেন মতভেদ দিয়ে। বেশির ভাগের মতে সোজাসুজি গনিমত। তিনি নাম দেন ইকরিমা, মুজাহিদ, দাহহাক, ইবন আব্বাস, কাতাদা, ইবন যায়দ ও আতার। বাগাভী যোগ করেন, অধিকাংশ মুফাসসিরের মতে আয়াতটি বদরের গনিমত নিয়ে। কেউ কেউ বলেছেন, এটা ছোট অভিযাত্রী দলের বাড়তি পাওনা। আলী ইবন সালিহ ইবন হাই এ মত শুধু 'আমার কাছে পৌঁছেছে' বলে বর্ণনা করেন। আতা বলেন, আনফাল হলো যুদ্ধ ছাড়াই মুশরিকদের দিক থেকে মুসলিমদের হাতে ছিটকে আসা দাস, বাহন বা মালপত্র। এগুলো নবী ﷺ-এর, তিনি যেভাবে চান খরচ করবেন। ইবন কাসীর বলেন, এ ব্যাখ্যায় আনফাল দাঁড়ায় ফাই-এর অর্থে।"
          },
          {
            "en": "Ibn 'Abbas, asked again and again by one man, kept saying: the horse is of the nafl, and the gear stripped from a slain enemy is of the nafl. Ibn Kathir calls the chain sound and reads him as meaning what the imam gives certain people, such as a slain man's gear, once the main spoils are divided. Mujahid said the anfal are the fifth: the Emigrants asked why the fifth was taken out of their hands. Al-Qurtubi lists four places scholars give for the nafl: what strays or comes without war, the fifth, a fifth of the fifth, or the whole spoils as the imam sees fit.",
            "bn": "এক লোক ইবন আব্বাস (রাঃ)-কে বারবার একই প্রশ্ন করছিল, আর তিনি বারবার বলছিলেন: ঘোড়া নফলের অন্তর্ভুক্ত, নিহত শত্রুর গা থেকে খুলে নেওয়া সরঞ্জামও নফলের অন্তর্ভুক্ত। ইবন কাসীর এ সনদকে সহীহ বলেন। তাঁর বুঝ অনুযায়ী ইবন আব্বাসের উদ্দেশ্য সেই জিনিস, যেমন নিহতের সরঞ্জাম, যা মূল গনিমত বণ্টনের পর ইমাম বিশেষ কাউকে দেন। মুজাহিদের মতে আনফাল হলো খুমুস, অর্থাৎ এক-পঞ্চমাংশ। মুহাজিররা জানতে চেয়েছিলেন, এই পঞ্চমাংশ তাদের হাত থেকে কেন সরিয়ে নেওয়া হলো। কুরতুবী আলিমদের মতে নফলের চারটি উৎস গুনিয়েছেন: যা ছিটকে আসে বা বিনা যুদ্ধে পাওয়া যায়, খুমুস, খুমুসের খুমুস, অথবা ইমামের বিবেচনায় পুরো গনিমত থেকে।"
          },
          {
            "en": "At-Tabari then settles it: the anfal are additions the imam grants to part of the army or all of it, over their rights in the division, to encourage them and spur the force toward what serves them and the Muslims. His reason is the word itself: nafl is increase. Ghanima is what Allah gives the Muslims from the idolaters' wealth by force; nafl is what a man is given for his trial and service, apart from the division. Ma'arif al-Qur'an takes a gentler route: the word carries both the general and the narrow sense, so no real difference stands here.",
            "bn": "এরপর তাবারী নিজের রায় দেন: আনফাল সেই বাড়তি, যা ইমাম বাহিনীর কিছু অংশকে বা সবাইকে বণ্টনের প্রাপ্য অংশের উপরে দেন, তাদের উৎসাহ দিতে আর গোটা বাহিনীকে এমন কাজে আগ্রহী করতে, যাতে তাদের ও মুসলিমদের কল্যাণ আছে। কারণটা শব্দের মধ্যেই: নফল মানে বাড়তি। গনিমত হলো যা আল্লাহ মুশরিকদের সম্পদ থেকে শক্তির জোরে মুসলিমদের দেন। আর নফল হলো যা একজন মানুষ তার কষ্ট ও বাহিনীর জন্য অবদানের বিনিময়ে বণ্টনের বাইরে পায়। মাআরিফুল কুরআন নরম পথ ধরে: শব্দটি সাধারণ ও বিশেষ দুই অর্থই বহন করে, তাই এখানে আসলে কোনো মতভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'd and the Sword",
          "bn": "সা'দ ও একটি তলোয়ার"
        },
        "p": [
          {
            "en": "Of the reports on the occasion, the one confirmed in the collections concerns a sword. Muslim records it (1748) from Mus'ab ibn Sa'd, most briefly: \"My father took a sword from Khums and brought it to the Prophet (ﷺ) and said: Grant it to me. He refused. At this Allah revealed (the Qur'anic verse): 'They ask thee concerning the spoils of war. Say: The spoils of war are for Allah and the Apostle' (viii. 1).\" In a longer wording there, Sa'd asks repeatedly and is told each time to put it back where he took it.",
            "bn": "আয়াতটি কেন নাযিল হলো, সে বিষয়ের বর্ণনাগুলোর মধ্যে হাদীসগ্রন্থে যেটি নিশ্চিতভাবে পাওয়া যায়, তা একটিমাত্র তলোয়ার নিয়ে। মুসলিম (১৭৪৮) মুসআব ইবন সা'দ থেকে সবচেয়ে সংক্ষিপ্ত ভাষ্যে এটি বর্ণনা করেছেন: \"আমার পিতা খুমুস থেকে একটি তলোয়ার নিয়ে নবী ﷺ-এর কাছে এলেন এবং বললেন, এটা আমাকে দিয়ে দিন। তিনি রাজি হলেন না। তখন আল্লাহ নাযিল করলেন: তারা তোমাকে আনফাল সম্পর্কে জিজ্ঞেস করে, বলো, আনফাল আল্লাহ ও রসূলের\" (আমাদের অনুবাদ)। একই জায়গায় দীর্ঘ এক ভাষ্যে সা'দ (রাঃ) বারবার চান, প্রতিবারই তাঁকে বলা হয় যেখান থেকে এনেছ সেখানে রেখে দাও।"
          },
          {
            "en": "At-Tirmidhi records the fuller story (3079) and grades it hasan sahih. At Badr, Sa'd said Allah had healed his breast against the idolaters, and asked for the sword. The Prophet ﷺ answered that it was not his, nor Sa'd's. Sa'd walked off thinking it might go to someone who had not been tried as he had. Then he was called back, and the Prophet ﷺ told him he had asked when it was not his to give; now it had become his, and it was Sa'd's. The verse came down. In Abu Dawud's wording (2740), Sa'd feared, when summoned, that something had been revealed about him for his words.",
            "bn": "তিরমিযী (৩০৭৯) পুরো ঘটনাটা বর্ণনা করেছেন এবং একে হাসান সহীহ বলেছেন। বদরের দিন সা'দ (রাঃ) বললেন, আল্লাহ মুশরিকদের বিরুদ্ধে তাঁর বুকের জ্বালা মিটিয়ে দিয়েছেন। তারপর তলোয়ারটা চাইলেন। নবী ﷺ জবাব দিলেন, এটা আমারও নয়, তোমারও নয়। সা'দ ফিরে যেতে যেতে ভাবছিলেন, হয়তো এটা এমন কেউ পাবে, যে তাঁর মতো কঠিন পরীক্ষা দেয়নি। এমন সময় তাঁকে ডেকে আনা হলো। নবী ﷺ বললেন, তুমি যখন চেয়েছিলে তখন এটা আমার ছিল না, এখন আমার হয়েছে, আর এটা তোমার। এরপর আয়াতটি নাযিল হয়। আবু দাউদের (২৭৪০) ভাষ্যে আছে, ডাক পেয়ে সা'দ ভয় পেয়েছিলেন, নিজের কথার কারণে তাঁর ব্যাপারে হয়তো কিছু নাযিল হয়েছে।"
          },
          {
            "en": "Read slowly, the story holds no fault in the refusal. By the Prophet's ﷺ own word the sword was not his to give, and the moment it became his, he gave it to the man who had asked. A version at-Tabari carries, which Ibn Kathir relays from Ahmad, has Sa'd say that his brother 'Umayr was killed that day, and that he walked back with a grief only Allah knew. Ma'arif al-Qur'an thinks it not unlikely that this and the army's dispute both happened, and the verse answered both.",
            "bn": "ধীরে পড়লে বোঝা যায়, প্রথমবার না দেওয়ার মধ্যে কোনো দোষ নেই। নবী ﷺ নিজেই বলেছেন, তলোয়ারটা দেওয়ার অধিকার তখন তাঁর ছিল না। আর যে মুহূর্তে তা তাঁর হলো, তিনি যে চেয়েছিল তাকেই দিয়ে দিলেন। তাবারী একটি বর্ণনা এনেছেন, ইবন কাসীরও তা আহমাদ থেকে উদ্ধৃত করেন। তাতে সা'দ বলেন, সেদিন তাঁর ভাই উমাইর শহীদ হয়েছিলেন, আর তিনি এমন কষ্ট নিয়ে ফিরেছিলেন যা আল্লাহ ছাড়া কেউ জানে না। মাআরিফুল কুরআনের মতে এ ঘটনা আর বাহিনীর বিবাদ, দুটোই ঘটে থাকা অসম্ভব নয়, আর আয়াত দুটোরই জবাব দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking About, or Asking For",
          "bn": "জানতে চাওয়া, না পেতে চাওয়া"
        },
        "p": [
          {
            "en": "Other occasions are given. A report from 'Ubada ibn as-Samit about the people of Badr falling out over the spoils is relayed by Ibn Kathir from Ahmad's Musnad and carried by at-Tabari, al-Qurtubi and al-Baghawi; the at-Tirmidhi page we checked grades only a short line from the same chain, on the quarter and the third, as hasan. A report from Ibn 'Abbas about young men who rushed ahead and elders who stayed by the banners appears in at-Tabari, al-Baghawi and al-Qurtubi; we did not confirm it in a graded collection.",
            "bn": "আরও কিছু উপলক্ষের কথা এসেছে। বদরের লোকেরা গনিমত নিয়ে নিজেদের মধ্যে বিবাদে জড়িয়েছিলেন, এ নিয়ে উবাদা ইবন সামিত (রাঃ)-এর একটি বর্ণনা ইবন কাসীর আহমাদের মুসনাদ থেকে উদ্ধৃত করেন। তাবারী, কুরতুবী ও বাগাভীও তা এনেছেন। তিরমিযীর যে পাতা আমরা দেখেছি, সেখানে একই সনদের শুধু একটি ছোট অংশকে হাসান বলা হয়েছে, যা এক-চতুর্থাংশ ও এক-তৃতীয়াংশ নিয়ে। যুবকেরা সামনে ছুটে গিয়েছিল আর প্রবীণেরা পতাকার কাছে থেকে গিয়েছিলেন, ইবন আব্বাস (রাঃ)-এর এমন একটি বর্ণনা তাবারী, বাগাভী ও কুরতুবীতে আছে। কোনো মান-নির্ধারিত হাদীসগ্রন্থে আমরা তা যাচাই করতে পারিনি।"
          },
          {
            "en": "At-Tabari does not choose among the occasions. Allah, he says, tells of people who asked the Messenger ﷺ to give them the anfal, and informs them that it is His and that He has given it to His Messenger. So the verse may have come for the Companions' disagreement, for Sa'd's request, or for someone asking that the spoils be shared out among the army; each is possible. Al-Baghawi reads it as a question seeking information about the ruling; ad-Dahhak and 'Ikrima, he notes, took it as a request. At-Tabari reports that Ibn Mas'ud's companions read it without 'an: yas'alunaka l-anfal, they ask you for the anfal.",
            "bn": "উপলক্ষগুলোর মধ্যে তাবারী কোনো একটিকে বেছে নেন না। তাঁর ভাষায়, আল্লাহ এমন কিছু লোকের খবর দিচ্ছেন, যারা রসূল ﷺ-এর কাছে আনফাল চেয়েছিল, আর আল্লাহ তাদের জানিয়ে দেন, এটা তাঁর, এবং তিনি তা তাঁর রসূলকে দিয়েছেন। তাই আয়াতটি সাহাবীদের মতভেদের কারণে নাযিল হতে পারে, সা'দের অনুরোধের কারণে হতে পারে, আবার বাহিনীর মধ্যে গনিমত ভাগ করে দেওয়ার কারও আবেদনের কারণেও হতে পারে। প্রতিটিই সম্ভব। বাগাভীর মতে এটা হুকুম জানতে চাওয়ার প্রশ্ন, কিছু চেয়ে নেওয়ার নয়। তবে তিনি জানান, দাহহাক ও ইকরিমা একে চাওয়া হিসেবেই বুঝেছেন। তাবারী জানান, ইবন মাসউদ (রাঃ)-এর শিষ্যরা 'আন' ছাড়া পড়তেন: ইয়াসআলূনাকাল আনফাল, তারা তোমার কাছে আনফাল চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaced by the Fifth?",
          "bn": "পঞ্চমাংশে কি রহিত?"
        },
        "p": [
          {
            "en": "Does the ruling still stand? Mujahid, 'Ikrima and as-Suddi, in at-Tabari, say the verse was abrogated by 8:41, which sets aside a fifth. As-Suddi puts it simply: the spoils that day were the Prophet's ﷺ alone, and Allah abrogated that with the fifth. Al-Baghawi and Ibn Kathir report the same names. Ibn Zayd took the other side: the verse is firm. The anfal belong to Allah, as this world and the next do, and the Messenger places them where Allah commands; 8:41 later showed where.",
            "bn": "হুকুমটা কি এখনো বহাল? তাবারীতে মুজাহিদ, ইকরিমা ও সুদ্দী বলেন, ৮:৪১ আয়াত, যা এক-পঞ্চমাংশ আলাদা করে, এ আয়াতকে রহিত করেছে। সুদ্দী কথাটা সহজ করে বলেন: সেদিন গনিমত ছিল শুধু নবী ﷺ-এর, পরে আল্লাহ পঞ্চমাংশের বিধান দিয়ে তা রহিত করেন। বাগাভী ও ইবন কাসীরও এই নামগুলোই উল্লেখ করেন। ইবন যায়দ উল্টো পক্ষে: আয়াতটি বহাল। আনফাল আল্লাহর, যেমন দুনিয়া ও আখিরাত তাঁর। রসূল তা রাখবেন সেখানে, যেখানে আল্লাহ হুকুম করেন। কোথায়, তা পরে ৮:৪১ জানিয়ে দিয়েছে।"
          },
          {
            "en": "At-Tabari also holds it standing, and says why. Allah placed the anfal with His Prophet ﷺ to grant as he saw fit: he gave a slayer the slain man's gear, gave the army a quarter going out and a third returning, after the fifth, and in some raids a camel each over their shares. The imams after him follow that practice. Nothing in the verse proves abrogation, he says, and no Qur'anic ruling may be called abrogated without compelling proof. He notes Sa'id ibn al-Musayyab's view that there is no nafl after the Messenger ﷺ, and answers that imams may follow his example where it serves the Muslims.",
            "bn": "তাবারীও আয়াতটিকে বহাল মনে করেন, কারণও দেখান। আল্লাহ আনফালের ভার তাঁর নবী ﷺ-কে দিয়েছিলেন, যাতে তিনি নিজের বিবেচনায় দেন। তিনি হত্যাকারীকে নিহতের সরঞ্জাম দিয়েছেন, বাহিনীকে যাত্রার সময় এক-চতুর্থাংশ আর ফেরার সময় এক-তৃতীয়াংশ দিয়েছেন পঞ্চমাংশ বের করার পর, আর কোনো কোনো অভিযানে লোকদের প্রাপ্য অংশের উপর একটি করে উট দিয়েছেন। তাঁর পরের ইমামরাও এ সুন্নাহ অনুসরণ করবেন। তাবারীর মতে আয়াতে রহিত হওয়ার কোনো প্রমাণ নেই, আর কুরআন যে বিধান এনেছে, অকাট্য দলিল ছাড়া তাকে রহিত বলা যায় না। তিনি জানান, সাঈদ ইবনুল মুসাইয়িবের মতে রসূলুল্লাহ ﷺ-এর পরে আর কোনো নফল নেই। জবাবে তিনি বলেন, মুসলিমদের কল্যাণ থাকলে ইমামরা তাঁর দৃষ্টান্ত অনুসরণ করতে পারেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reports both sides: leading commentators who tied the ruling to the period before 8:41, and respected elders who see no abrogation here, only a brief statement and its detail. The question stays open between them. Al-Qurtubi records the jurists' rows that grew from the verse: how large a nafl may be, where Makhul and al-Awza'i set a third as the limit and ash-Shafi'i set none; and whether an imam may promise rewards before battle, which Malik disliked and ath-Thawri allowed.",
            "bn": "মাআরিফুল কুরআন দুই মতই উল্লেখ করে। শীর্ষস্থানীয় একদল মুফাসসিরের মতে এ হুকুম ছিল ৮:৪১ নাযিলের আগের প্রাথমিক যুগের জন্য। আবার কিছু সম্মানিত মুরব্বির মতে এখানে কিছুই রহিত হয়নি। পার্থক্যটা শুধু সংক্ষেপ আর বিস্তারের। প্রশ্নটা তাঁদের মাঝে খোলাই থেকে যায়। কুরতুবী এ আয়াত থেকে জন্ম নেওয়া ফিকহি আলোচনাও লিপিবদ্ধ করেছেন। যেমন নফল কতটা পর্যন্ত দেওয়া যায়: মাকহুল ও আওযাঈ এক-তৃতীয়াংশকে সীমা ধরেছেন, শাফিঈ কোনো সীমা দেননি। আবার যুদ্ধের আগে ইমাম পুরস্কারের ঘোষণা দিতে পারেন কি না: মালিক তা অপছন্দ করেছেন, সাওরী জায়েয বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The State Between You",
          "bn": "তোমাদের মাঝের অবস্থা"
        },
        "p": [
          {
            "en": "Fattaqu Allah: at-Tabari reads it as fear Allah, guarding against Him by obedience and by avoiding sin. Wa-aslihu dhata baynikum: set right what is between you. Dhat al-bayn, in the reading at-Tabari prefers, is the state that holds between people, as dhat al-'isha' is the hour of the evening meal. Al-Qurtubi cites the prayer allahumma aslih dhat al-bayn, meaning the state by which people come together, and says the command shows plainly that a dispute had broken out among them, or that souls had leaned toward grasping.",
            "bn": "ফাত্তাকুল্লাহ: তাবারী এর অর্থ করেন, আল্লাহকে ভয় করো, তাঁর আনুগত্য করে আর গুনাহ এড়িয়ে নিজেকে বাঁচাও। ওয়া আসলিহূ যাতা বাইনিকুম: তোমাদের মাঝে যা আছে তা ঠিক করে নাও। তাবারী যে ব্যাখ্যা পছন্দ করেন, সে অনুযায়ী যাতুল বাইন মানে মানুষের মধ্যকার অবস্থা, যেমন যাতুল ইশা মানে রাতের খাবারের সময়টা। কুরতুবী একটি দুআ উদ্ধৃত করেন: আল্লাহুম্মা আসলিহ যাতাল বাইন, অর্থাৎ যে অবস্থায় মানুষ একসঙ্গে জোড়া লাগে। তাঁর মতে এ হুকুম থেকেই স্পষ্ট, তাদের মধ্যে মতভেদ দেখা দিয়েছিল, কিংবা মন ঝুঁকে পড়েছিল বেশি পাওয়ার দিকে।"
          },
          {
            "en": "At-Tabari gives two sides on what is to be set right. The first makes it a command to the Badr fighters to hand back to each other what they had taken. Qatada says so, and Ibn Jurayj reports that the weaker men complained the strong had carried off the spoils, so the verse came for the strong to return them to the weak. The second makes it a charge from Allah against quarrelling over the spoils or anything else. Mujahid says so, Ibn 'Abbas says so in Mujahid's report, and as-Suddi says: do not revile each other.",
            "bn": "কী ঠিক করতে হবে, সে বিষয়ে তাবারী দুটি মত আনেন। প্রথম মতে এটা বদরের যোদ্ধাদের প্রতি হুকুম, যার হাতে যা এসেছে তা যেন একে অপরকে ফিরিয়ে দেয়। কাতাদা এমনটাই বলেন। ইবন জুরাইজ জানান, দুর্বল লোকেরা অভিযোগ করেছিল যে শক্তিশালীরা সব গনিমত নিয়ে গেছে। তখন আয়াত নাযিল হলো, যাতে শক্তিশালীরা দুর্বলদের ফিরিয়ে দেয়। দ্বিতীয় মতে এটা আল্লাহর পক্ষ থেকে কঠোর তাগিদ, গনিমত হোক বা অন্য কিছু, তা নিয়ে ঝগড়া করা চলবে না। মুজাহিদ এ কথা বলেন, মুজাহিদের বর্ণনায় ইবন আব্বাস (রাঃ)-ও বলেন। আর সুদ্দী বলেন: একে অপরকে গালি দিয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mending Before Measuring Shares",
          "bn": "ভাগের হিসাবের আগে মেরামত"
        },
        "p": [
          {
            "en": "As-Sa'di carries the command past Badr. Set right, he says, the rancour, the cutting off and the turned backs among you, with affection, love and keeping ties; it includes good character toward each other and pardoning those who wrong you, which clears much of the hatred in hearts. Ibn Kathir: do not wrong one another or quarrel, for the guidance and knowledge Allah gave you is better than what you quarrel over. He also relays from Abu Ya'la's Musnad a narration on reconciliation on the Day of Resurrection, without grading it.",
            "bn": "সা'দী হুকুমটাকে বদরের বাইরেও নিয়ে যান। তাঁর কথায়, তোমাদের মধ্যে যে বিদ্বেষ, সম্পর্কচ্ছেদ আর মুখ ফিরিয়ে নেওয়া আছে, তা ভালোবাসা, মমতা আর সম্পর্ক জোড়ার মাধ্যমে ঠিক করো। এর মধ্যে পড়ে পরস্পরের সঙ্গে সুন্দর আচরণ আর যারা অন্যায় করেছে তাদের মাফ করে দেওয়া। এতে মনের অনেক ঘৃণা দূর হয়ে যায়। ইবন কাসীর বলেন, একে অপরের উপর জুলুম কোরো না, ঝগড়া কোরো না। আল্লাহ তোমাদের যে হিদায়াত ও ইলম দিয়েছেন, তা সেই জিনিসের চেয়ে উত্তম যা নিয়ে তোমরা ঝগড়া করছ। তিনি আবু ইয়ালার মুসনাদ থেকে কিয়ামতের দিনের মীমাংসা বিষয়ে একটি বর্ণনাও উদ্ধৃত করেন, তবে তার মান নিয়ে কিছু বলেননি।"
          },
          {
            "en": "Then: obey Allah and His Messenger, if you are believers. At-Tabari reads it as an order to those seeking the anfal to stop at what Allah and His Messenger command, if they believe the Messenger in what he brought. As-Sa'di calls obedience the command that gathers all the rest, since faith calls to it. The order of the verse carries its own lesson: the goods are settled in one clause, and every clause after it is about the people. The next verse, 8:2, then says who the believers are.",
            "bn": "তারপর: আল্লাহ ও তাঁর রসূলের আনুগত্য করো, যদি তোমরা মু'মিন হও। তাবারী একে আনফাল-প্রার্থীদের প্রতি হুকুম হিসেবে পড়েন: আল্লাহ ও তাঁর রসূলের নির্দেশে থেমে যাও, যদি রসূল যা এনেছেন তাতে তোমরা বিশ্বাস করো। সা'দী আনুগত্যকে বলেন এমন হুকুম, যা বাকি সবকিছুকে ধারণ করে, কারণ ঈমানই মানুষকে আনুগত্যের দিকে ডাকে। আয়াতের সাজানোটাই একটা শিক্ষা: মালের ফয়সালা হয়ে যায় এক বাক্যে, আর তার পরের প্রতিটি বাক্য মানুষকে নিয়ে। পরের আয়াত, ৮:২, বলে দেয় মু'মিন কারা।"
          }
        ]
      }
    ]
  },
  "8:2-4": {
    "sections": [
      {
        "h": {
          "en": "Five Marks After a Quarrel",
          "bn": "বিবাদের পরে পাঁচটি চিহ্ন"
        },
        "p": [
          {
            "en": "Surah al-Anfal opens with a question: they ask you about the spoils. Al-Muyassar, on 8:1, names them as the spoils of the day of Badr and has the Companions asking how they would be divided; the answer tells them to leave the quarrelling, set right what is between them, and obey Allah and His Messenger if they are believers. The very next verse begins innama al-mu'minuna, the believers are only, and says who they are.",
            "bn": "সূরা আনফাল শুরু হয় একটি প্রশ্ন দিয়ে: তারা তোমাকে গনিমত সম্পর্কে জিজ্ঞেস করে। মুয়াসসার ৮:১ আয়াতের ব্যাখ্যায় বলেন, এ ছিল বদরের দিনের গনিমত, আর সাহাবিরা জানতে চাইছিলেন তা কীভাবে ভাগ হবে। জবাবে বলা হলো ঝগড়া ছেড়ে দিতে, নিজেদের সম্পর্ক ঠিক করে নিতে, আর মুমিন হলে আল্লাহ ও তাঁর রাসূলের আনুগত্য করতে। ঠিক পরের আয়াত শুরু হয় ইন্নামাল মু'মিনূন দিয়ে, মুমিন তো কেবল তারাই, আর বলে দেয় তারা কারা।"
          },
          {
            "en": "Al-Qurtubi reports, in the name of the scholars, that this verse urges holding fast to obedience to the Messenger ﷺ in what he commanded about dividing that booty. At-Tabari and al-Baghawi open their comments in the same direction: the believer is not the one who opposes Allah and His Messenger. As-Sa'di begins by saying that any shortfall in obeying Allah and His Messenger comes from a shortfall in faith, and that the verse describes complete faith, the kind that earns praise.",
            "bn": "কুরতুবী আলেমদের বরাতে বলেন, গনিমত বণ্টনে রাসূল ﷺ যা আদেশ করেছিলেন, তাতে তাঁর আনুগত্য আঁকড়ে থাকার তাগিদ এ আয়াত। তাবারী ও বাগাভীও ব্যাখ্যা শুরু করেন একই দিক থেকে: যে আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যায়, সে মুমিন নয়। সা'দী শুরু করেন এ কথায়: আল্লাহ ও রাসূলের আনুগত্যে যার ঘাটতি, তার ঘাটতি আসলে ঈমানে। আর আয়াতটি বলছে পূর্ণ ঈমানের কথা, যে ঈমান প্রশংসা পায়।"
          },
          {
            "en": "Ibn Kathir and at-Tabari both carry a reading from Ibn Abbas that sets the verse against its opposite. The hypocrites, he says, take nothing of the remembrance of Allah into their hearts when they carry out what He has made obligatory; they believe in none of His verses, do not rely on Him, do not pray when they are out of sight, and do not pay the zakah on their wealth. Allah declared that they are not believers, and then described the believers.",
            "bn": "ইবন কাসীর ও তাবারী দুজনেই ইবন আব্বাস (রাঃ)-এর একটি ব্যাখ্যা আনেন, যা আয়াতটিকে তার বিপরীতের পাশে দাঁড় করায়। তিনি বলেন, মুনাফিকরা আল্লাহর ফরজ আদায়ের সময় তাঁর জিকিরের কিছুই অন্তরে নেয় না। তাঁর কোনো আয়াতে তারা ঈমান আনে না, তাঁর ওপর ভরসা করে না, লোকচক্ষুর আড়ালে গেলে নামাজ পড়ে না, সম্পদের জাকাতও দেয় না। আল্লাহ জানিয়ে দিলেন, তারা মুমিন নয়। তারপর তিনি মুমিনদের পরিচয় দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Wajal",
          "bn": "ওয়াজাল শব্দটি"
        },
        "p": [
          {
            "en": "Idha dhukira Allahu wajilat qulubuhum: when Allah is mentioned, their hearts wajilat. Mujahid, in several chains at-Tabari gives, says fariqat, they took fright; Ibn Kathir adds fazi'at and khafat, they were alarmed and afraid, and says as-Suddi and others said the same. Qatadah stacks three words: out of dread of Allah, wajal of Allah, fear of Allah. Al-Muyassar uses fazi'at, and al-Qurtubi defines al-wajal simply as al-khawf, fear.",
            "bn": "ইযা যুকিরাল্লাহু ওয়াজিলাত কুলূবুহুম: আল্লাহর কথা উঠলে তাদের অন্তর ওয়াজিলাত হয়। তাবারী কয়েকটি সূত্রে মুজাহিদের কথা আনেন: ফারিকাত, ভয়ে আঁতকে উঠল। ইবন কাসীর যোগ করেন ফাযিআত ও খাফাত, অর্থাৎ শঙ্কিত হলো, ভয় পেল। তিনি বলেন, সুদ্দী ও আরও অনেকে একই কথা বলেছেন। কাতাদা তিনটি শব্দ পাশাপাশি রাখেন: আল্লাহর ভয়ে আঁতকে ওঠা, আল্লাহর ওয়াজাল, আল্লাহর খাওফ। মুয়াসসার লেখেন ফাযিআত। আর কুরতুবী সোজা বলেন, ওয়াজাল মানে খাওফ, ভয়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a finer line. Wajal, it says, is not fear in the absolute sense, the fear felt before a beast or an enemy, which unsettles the heart. It is awe, a respectful fear that rises in the heart from the majesty of the Most High. As-Sa'di, glossing it as khafat wa-rahibat, gives its test: the fear of Allah obliges a person to hold back from what is forbidden, and the greatest sign of that fear is that it bars its owner from sins.",
            "bn": "মাআরিফুল কুরআন এখানে আরেকটু সূক্ষ্ম পার্থক্য টানে। তার মতে ওয়াজাল সাধারণ ভয় নয়। হিংস্র পশু বা শত্রুর সামনে মানুষ যে ভয় পায়, তা মনের শান্তি নষ্ট করে। ওয়াজাল হলো সমীহ, মহান আল্লাহর মহিমা থেকে অন্তরে জেগে ওঠা শ্রদ্ধামেশানো ভয়। সা'দী এর অর্থ করেন খাফাত ওয়া রাহিবাত, ভয় পেল ও শঙ্কিত হলো। তারপর এর পরীক্ষাটা বলে দেন: আল্লাহর ভয় মানুষকে হারাম থেকে বিরত থাকতে বাধ্য করে। এই ভয়ের সবচেয়ে বড় আলামত হলো, তা মানুষকে গুনাহ থেকে আটকে রাখে।"
          },
          {
            "en": "As-Suddi gives the scene in which the verse comes alive, in a report that at-Tabari, Ibn Kathir and al-Qurtubi all carry from Sufyan ath-Thawri. It is the man who wants to commit a wrong, or intends a sin, and someone says to him: fear Allah. His heart trembles, and in at-Tabari's wording he pulls back from it. Ibn Kathir draws the same conclusion in general terms: the one whose heart fears Allah at His mention does what He commands and leaves what He forbids.",
            "bn": "আয়াতটি কোন মুহূর্তে জীবন্ত হয়ে ওঠে, সুদ্দী তার একটা ছবি দেন। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনেই সুফিয়ান সাওরীর সূত্রে কথাটি আনেন। একজন মানুষ কারও ওপর জুলুম করতে চাইছে, কিংবা কোনো গুনাহের ইচ্ছা করেছে। কেউ তাকে বলল: আল্লাহকে ভয় করো। অমনি তার অন্তর কেঁপে উঠল। তাবারীর বর্ণনায়, সে কাজটি থেকে সরে আসে। ইবন কাসীরও সাধারণভাবে একই কথা বলেন: আল্লাহর কথা উঠলে যার অন্তর তাঁকে ভয় করে, সে তাঁর আদেশ মানে আর নিষেধ ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Beside Rest",
          "bn": "ভয়ের পাশেই প্রশান্তি"
        },
        "p": [
          {
            "en": "A reader may object that 13:28 says hearts find rest in the remembrance of Allah. Al-Qurtubi meets this directly and finds no contradiction. The rest, he says, comes from completeness of knowledge and the heart's confidence; the wajal is alarm at Allah's punishment. He then points to 39:23, where the two meet together: the skins of those who fear their Lord shiver at the Book, then their skins and hearts soften to the remembrance of Allah. Their souls settle in certainty, he explains, even while they fear Him.",
            "bn": "কেউ প্রশ্ন তুলতে পারেন: ১৩:২৮ আয়াতে তো বলা হয়েছে, আল্লাহর জিকিরে অন্তর প্রশান্তি পায়। কুরতুবী সরাসরি এ প্রশ্নের জবাব দেন। তাঁর মতে এখানে কোনো বৈপরীত্য নেই। প্রশান্তি আসে পূর্ণ মারিফাত আর অন্তরের আস্থা থেকে। আর ওয়াজাল হলো আল্লাহর শাস্তির ভয়। তারপর তিনি দেখান ৩৯:২৩ আয়াত, যেখানে দুটি একসঙ্গে এসেছে। রবকে যারা ভয় করে, কিতাব শুনে তাদের গা শিউরে ওঠে, তারপর তাদের দেহ ও মন আল্লাহর জিকিরের দিকে নরম হয়ে আসে। তিনি বলেন, ভয় থাকা সত্ত্বেও ইয়াকিনের কারণে তাদের মন স্থির থাকে।"
          },
          {
            "en": "Ibn Kathir and at-Tabari add a report about the bodily sign, though they name its speaker differently: at-Tabari gives it from Abu ad-Darda', while Ibn Kathir's text gives it from Umm ad-Darda'. Wajal in the heart, the report says, is like the burning of a dry palm frond; do you not feel a shiver from it? The listener says he does. Then when you feel it, make du'a, for du'a takes it away.",
            "bn": "শরীরের আলামত নিয়ে ইবন কাসীর ও তাবারী একটি বর্ণনা আনেন, তবে বক্তার নাম দুজন দুইভাবে বলেন। তাবারী তা আনেন আবুদ দারদা (রাঃ) থেকে, আর ইবন কাসীরের পাঠে তা উম্মুদ দারদা থেকে। বর্ণনাটি বলে, অন্তরের ওয়াজাল যেন শুকনো খেজুরপাতা পোড়ার মতো। তুমি কি তাতে শিহরণ টের পাও না? শ্রোতা বলেন, হ্যাঁ পাই। তাহলে যখন টের পাবে, দোয়া করবে, কারণ দোয়া তা দূর করে দেয়।"
          },
          {
            "en": "Al-Qurtubi is blunt about what wajal is not. He rejects the shrieking and braying that some put on in gatherings and call ecstasy and humility, and says those who do it have not reached the state of the Messenger ﷺ and his Companions, whose state at an admonition was understanding from Allah and weeping out of fear of Him. His proof is a hadith that at-Tirmidhi records (Hadith 2676) and grades hasan sahih, in which the narrator says the hearts trembled with the verse's own verb, and, as al-Qurtubi notes, did not say that they shrieked or danced.",
            "bn": "ওয়াজাল কী নয়, কুরতুবী তা খোলাখুলি বলেন। কেউ কেউ মজলিসে চিৎকার আর গর্জন করে, তাকে বলে ভাবাবেশ আর খুশু। তিনি তা প্রত্যাখ্যান করেন। তাঁর কথা, যারা এমন করে, তারা রাসূল ﷺ ও সাহাবিদের অবস্থায় পৌঁছায়নি। ওয়াজের সময় তাঁদের অবস্থা ছিল আল্লাহর কথা বোঝা আর তাঁর ভয়ে কাঁদা। প্রমাণ হিসেবে তিনি আনেন একটি হাদিস, যা তিরমিযী বর্ণনা করেছেন (হাদিস 2676) এবং হাসান সহিহ বলেছেন। সেখানে বর্ণনাকারী অন্তর কেঁপে ওঠার কথা বলেছেন আয়াতের ক্রিয়াটি দিয়েই। কুরতুবী খেয়াল করিয়ে দেন, তিনি বলেননি যে তাঁরা চিৎকার করেছিলেন বা নেচেছিলেন।"
          },
          {
            "en": "Al-Irbad ibn Sariyah said: \"The Messenger of Allah ﷺ admonished us one day after the dawn prayer with a moving admonition from which eyes wept and hearts trembled. A man said: This is a farewell admonition, so what do you charge us with, Messenger of Allah? He said: I counsel you to fear Allah, and to hear and obey, even to an Abyssinian slave. Whoever of you lives will see much disagreement. Beware of newly invented matters, for they are misguidance. Whoever of you reaches that, let him hold to my Sunnah and the Sunnah of the rightly guided caliphs; bite on it with your molars.\"",
            "bn": "ইরবায ইবন সারিয়া (রাঃ) বলেন: “একদিন ফজরের নামাজের পর রাসূলুল্লাহ ﷺ আমাদের এমন মর্মস্পর্শী ওয়াজ করলেন যে চোখ থেকে অশ্রু ঝরল আর অন্তর ভয়ে কেঁপে উঠল। একজন বললেন: এ তো বিদায়ী ব্যক্তির ওয়াজ। হে আল্লাহর রাসূল, তাহলে আপনি আমাদের কী নির্দেশ দেন? তিনি বললেন: আমি তোমাদের আল্লাহকে ভয় করার এবং শোনা ও মানার নির্দেশ দিচ্ছি, যদিও সে হাবশি দাস হয়। তোমাদের মধ্যে যে বেঁচে থাকবে, সে অনেক মতভেদ দেখবে। নতুন উদ্ভাবিত বিষয় থেকে সাবধান থেকো, কারণ তা গোমরাহি। তোমাদের কেউ সে সময় পেলে সে যেন আমার সুন্নাত এবং হেদায়েতপ্রাপ্ত খুলাফায়ে রাশেদিনের সুন্নাত আঁকড়ে ধরে, মাড়ির দাঁত দিয়ে কামড়ে ধরে।”"
          }
        ]
      },
      {
        "h": {
          "en": "Recitation That Adds",
          "bn": "তিলাওয়াত যা বাড়িয়ে দেয়"
        },
        "p": [
          {
            "en": "Wa-idha tuliyat alayhim ayatuhu zadathum imanan: and when His verses are recited to them, they increase them in faith. Ibn Abbas glosses the increase as tasdiq, affirmation. At-Tabari: hearing the verses, the believer affirms them and is certain they are from Allah, and that affirmation is added to what he had affirmed before. Al-Qurtubi: the faith of this hour is an increase on the faith of yesterday. He adds, with it is said, that the increase is a widening of the chest through many signs. Al-Baghawi says affirmation and certainty; ar-Rabi', in at-Tabari, says khashyah, reverent fear.",
            "bn": "ওয়া ইযা তুলিয়াত আলাইহিম আয়াতুহু যাদাতহুম ঈমানা: আর যখন তাদের কাছে তাঁর আয়াত তিলাওয়াত করা হয়, তা তাদের ঈমান বাড়িয়ে দেয়। ইবন আব্বাস (রাঃ) এই বৃদ্ধিকে বলেন তাসদীক, সত্য বলে মেনে নেওয়া। কীভাবে, তাবারী তা বুঝিয়ে দেন। আয়াত শুনে মুমিন তা সত্য বলে মানে, নিশ্চিত হয় যে তা আল্লাহর কাছ থেকে এসেছে। আগে যা মেনেছিল, তার সঙ্গে এই মেনে নেওয়াটা যোগ হয়। কুরতুবী কথাটা বলেন সময়ের ভাষায়: এই মুহূর্তের ঈমান গতকালের ঈমানের ওপর বাড়তি। 'বলা হয়' কথাটি জুড়ে তিনি আরেকটি মত আনেন: অনেক আয়াত ও প্রমাণে বুক প্রশস্ত হওয়াই এই বৃদ্ধি। বাগাভী বলেন তাসদীক ও ইয়াকিন। তাবারীর বর্ণনায় রাবী বলেন খাশইয়াত, সমীহমেশানো ভয়।"
          },
          {
            "en": "As-Sa'di explains the mechanism. They lend the recitation their hearing and bring their hearts to reflect on it, and reflection is itself a deed of the heart. It must then show them a meaning they did not know, remind them of what they had forgotten, stir a longing for good and for their Lord's honour, or bring fear of punishment and a check on sin, and each of these increases faith. Al-Muyassar names the same cause in a phrase: their faith grows through their tadabbur of its meanings.",
            "bn": "এটা কীভাবে ঘটে, সা'দী তা খুলে বলেন। তারা তিলাওয়াতে কান পেতে দেয়, অন্তরকে হাজির করে তা নিয়ে ভাবতে। আর এই ভাবনাই অন্তরের একটি আমল। তখন কিছু না কিছু ঘটবেই। হয়তো অজানা কোনো অর্থ তাদের সামনে খুলে যায়, হয়তো ভুলে যাওয়া কথা মনে পড়ে। হয়তো কল্যাণের প্রতি আগ্রহ আর রবের সম্মানের জন্য ব্যাকুলতা জাগে, কিংবা শাস্তির ভয় এসে গুনাহ থেকে থামিয়ে দেয়। এর প্রতিটিই ঈমান বাড়ায়। মুয়াসসার একই কারণ বলেন এক কথায়: অর্থ নিয়ে তাদাব্বুরের ফলে তাদের ঈমান বাড়ে।"
          },
          {
            "en": "Ibn Kathir pairs it with 9:124 and says al-Bukhari and other imams took this verse and those like it as proof that faith increases and differs in hearts. That, he says, is the position of the majority of the Ummah, and several imams, among them ash-Shafi'i, Ahmad ibn Hanbal and Abu Ubayd, reported consensus on it. Al-Baghawi quotes Umayr ibn Habib, a Companion: when we remember Allah and praise Him, that is its increase; when we are heedless and forget, that is its decrease. As-Sa'di says plainly that faith rises with obedience and falls with its opposite.",
            "bn": "ইবন কাসীর এর সঙ্গে মিলিয়ে দেখান ৯:১২৪ আয়াত। তিনি বলেন, বুখারী ও অন্য ইমামরা এ আয়াত ও এর মতো আয়াতগুলোকে প্রমাণ হিসেবে নিয়েছেন যে ঈমান বাড়ে এবং অন্তরে অন্তরে তার তারতম্য হয়। তাঁর ভাষায়, এটাই উম্মাহর অধিকাংশের মত। শাফেয়ী, আহমদ ইবন হাম্বল ও আবু উবাইদসহ কয়েকজন ইমাম এ বিষয়ে ইজমার কথাও বলেছেন। বাগাভী উমাইর ইবন হাবীব (রাঃ)-এর কথা আনেন, যিনি সাহাবি ছিলেন: আমরা যখন আল্লাহকে স্মরণ করি ও তাঁর প্রশংসা করি, তখন ঈমান বাড়ে। যখন উদাসীন হই, ভুলে যাই, তখন কমে। সা'দী সোজাসুজি বলেন, আনুগত্যে ঈমান বাড়ে, আর তার উল্টো কাজে কমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon Their Lord Alone",
          "bn": "কেবল নিজের রবের ওপর"
        },
        "p": [
          {
            "en": "Wa-ala rabbihim yatawakkalun: and upon their Lord they rely. The commentators read it as reliance on Him alone. At-Tabari: they are certain His decree is carried out in them, so they hope in none but Him and dread none besides Him. Ibn Kathir: they ask their needs of Him alone; and he quotes Sa'id ibn Jubayr: reliance on Allah is the gathering-point of faith. As-Sa'di calls it what carries every deed. Reliance as a theme of its own belongs to 3:160.",
            "bn": "ওয়া আলা রাব্বিহিম ইয়াতাওয়াক্কালূন: আর তারা তাদের রবের ওপরই ভরসা করে। তাফসীরকারেরা এর অর্থ করেন কেবল তাঁরই ওপর ভরসা। তাবারী বলেন, তারা নিশ্চিত যে তাদের ব্যাপারে তাঁর ফয়সালাই কার্যকর হবে, তাই তাঁকে ছাড়া কারও কাছে আশা রাখে না, তাঁকে ছাড়া কাউকে ভয় করে না। ইবন কাসীর বলেন, তারা প্রয়োজন চায় কেবল তাঁরই কাছে। তিনি সাঈদ ইবন জুবাইরের কথা আনেন: আল্লাহর ওপর তাওয়াক্কুলই ঈমানের মূল সমষ্টি। সা'দীর ভাষায়, তাওয়াক্কুলই সব আমলের বাহক। তাওয়াক্কুলের নিজস্ব আলোচনা ৩:১৬০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Upright, Wealth Passed On",
          "bn": "সোজা নামাজ, হাতবদলের সম্পদ"
        },
        "p": [
          {
            "en": "Then 8:3 turns outward: those who establish the prayer and spend from what We have provided them. Ibn Kathir: after their belief come their deeds, and the prayer is the right of Allah; Qatadah defines establishing it as guarding its times, its ablution, its bowing and its prostration. As-Sa'di includes its inner work, presence of heart, which he calls its soul. On spending, at-Tabari lists zakah, jihad, hajj, umrah and keeping dependants. Qatadah, in Ibn Kathir, says: this wealth is a loan and a trust with you, son of Adam, and soon you will part from it.",
            "bn": "এরপর ৮:৩ আয়াত বাইরের আমলের দিকে ফেরে: যারা নামাজ কায়েম করে, আর আমি যা দিয়েছি তা থেকে খরচ করে। ইবন কাসীর বলেন, বিশ্বাসের পরে এবার আমলের কথা, আর নামাজ আল্লাহর হক। কাতাদার সংজ্ঞায় নামাজ কায়েম মানে এর সময়, অজু, রুকু ও সিজদার হেফাজত। সা'দী এর ভেতরের আমলটাও ধরেন: অন্তরের উপস্থিতি, যাকে তিনি বলেন নামাজের প্রাণ। খরচের খাত হিসেবে তাবারী গোনেন জাকাত, জিহাদ, হজ, উমরা আর পরিবারের ভরণপোষণ। ইবন কাসীরের বর্ণনায় কাতাদা বলেন: হে আদমসন্তান, এই সম্পদ তোমার কাছে ধার আর আমানত। শিগগিরই তুমি তা ছেড়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Haqqan Adds",
          "bn": "হাক্কান শব্দের ভার"
        },
        "p": [
          {
            "en": "Ula'ika humu al-mu'minuna haqqan: those are the believers, truly. Ibn Abbas, in at-Tabari and al-Baghawi, says they are free of disbelief, and at-Tabari's report sets it beside 4:151, those are the disbelievers, truly. Qatadah says they earned faith by right and Allah made it true for them. Al-Baghawi glosses haqqan as certainly; Muqatil, as no doubt in their faith. Al-Qurtubi and al-Muyassar say their outward and inward are alike in faith. As-Sa'di says they joined inner and outer deeds, knowledge and action, and the rights of Allah and of His servants.",
            "bn": "উলাইকা হুমুল মু'মিনূনা হাক্কা: তারাই সত্যিকারের মুমিন। তাবারী ও বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, তারা কুফর থেকে মুক্ত। তাবারীর বর্ণনায় এর পাশে আসে ৪:১৫১ আয়াত: তারাই সত্যিকারের কাফির। কাতাদা বলেন, তারা ন্যায্যভাবে ঈমানের যোগ্য হয়েছে, আর আল্লাহ তা তাদের জন্য সত্য করে দিয়েছেন। বাগাভী হাক্কান-এর অর্থ করেন নিশ্চিতভাবে, মুকাতিল করেন: তাদের ঈমানে কোনো সন্দেহ নেই। কুরতুবী ও মুয়াসসারের মতে ঈমানে তাদের বাহির আর ভেতর এক। সা'দী বলেন, তারা ভেতরের ও বাইরের আমল, জ্ঞান ও কাজ, আল্লাহর হক ও বান্দার হক সব একসঙ্গে ধরেছে।"
          },
          {
            "en": "Can a person then call himself a true believer? Al-Baghawi infers from the verse that not everyone may, since it describes particular people with particular qualities, and not everyone can be shown to have them. He, al-Qurtubi and Ma'arif report al-Hasan's answer to a man who asked whether he was a believer: if you mean faith in Allah, His angels, Books, messengers and the reckoning, then yes; if you mean the believers of this passage, by Allah I do not know whether I am one of them.",
            "bn": "তাহলে কেউ কি নিজেকে সত্যিকারের মুমিন বলতে পারে? বাগাভী আয়াত থেকে এই সিদ্ধান্ত টানেন যে সবাই তা পারে না। কারণ আয়াতটি নির্দিষ্ট গুণের নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়, আর সবার মধ্যে সে গুণগুলো আছে বলে নিশ্চিত হওয়া যায় না। বাগাভী, কুরতুবী ও মাআরিফুল কুরআন হাসান বসরীর একটি জবাব আনেন। একজন তাঁকে জিজ্ঞেস করেছিল, আপনি কি মুমিন? তিনি বললেন: যদি আল্লাহ, ফেরেশতা, কিতাব, রাসূল আর হিসাবের ওপর ঈমানের কথা জানতে চাও, তবে হ্যাঁ। আর যদি এই আয়াতগুলোর মুমিনদের কথা জানতে চাও, আল্লাহর কসম, আমি জানি না আমি তাদের একজন কি না।"
          },
          {
            "en": "Ibn Kathir records two further lines. Amr ibn Murrah reads haqqan as ordinary Arabic: one says so-and-so is truly a chief, though there are other chiefs among the people. And Ibn Kathir quotes at-Tabarani's report that al-Harith ibn Malik al-Ansari told the Prophet ﷺ he had become truly a believer, was asked what the reality of his faith was, since everything has a reality, described a soul turned from the world, wakeful nights and thirsty days, and was told three times: you have known, so hold to it. Al-Qurtubi alludes to the same report. Neither text grades it.",
            "bn": "ইবন কাসীর আরও দুটি কথা আনেন। আমর ইবন মুররা হাক্কান-কে পড়েন সাধারণ আরবি বাকরীতির মতো: বলা হয়, অমুক সত্যিকারের সরদার, যদিও গোত্রে আরও সরদার আছে। আর ইবন কাসীর তাবারানীর একটি বর্ণনা উদ্ধৃত করেন। হারিস ইবন মালিক আনসারী (রাঃ) নবী ﷺ-কে বলেছিলেন, আমি সত্যিকারের মুমিন হয়ে সকাল করেছি। তাঁকে জিজ্ঞেস করা হলো, প্রত্যেক জিনিসের একটা হাকিকত আছে, তোমার ঈমানের হাকিকত কী? তিনি বললেন, দুনিয়া থেকে মন উঠে গেছে, রাত জেগে কাটাই, দিন কাটাই তৃষ্ণার্ত থেকে। তাঁকে তিনবার বলা হলো: তুমি চিনেছ, এখন এটা আঁকড়ে থাকো। কুরতুবীও এ বর্ণনার দিকে ইঙ্গিত করেন। দুজনের কেউই এর মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ranks, Pardon, Noble Provision",
          "bn": "মর্যাদা, ক্ষমা, সম্মানের রিজিক"
        },
        "p": [
          {
            "en": "Lahum darajatun inda rabbihim wa-maghfiratun wa-rizqun karim: for them are ranks with their Lord, forgiveness and a noble provision. At-Tabari records a difference over the ranks. Mujahid says they are lofty deeds sent ahead in their lifetime; others say they are stations in Paradise, and Ibn Muhayriz counts seventy, each a race horse's run of seventy years, which al-Baghawi gives from ar-Rabi' ibn Anas. Ad-Dahhak, in Ibn Kathir, says those above see their excess, while those below do not feel that anyone has been preferred over them.",
            "bn": "লাহুম দারাজাতুন ইনদা রাব্বিহিম ওয়া মাগফিরাতুন ওয়া রিযকুন কারীম: তাদের জন্য রবের কাছে আছে নানা মর্যাদা, ক্ষমা আর সম্মানের রিজিক। দারাজাত নিয়ে তাবারী একটি মতভেদ উল্লেখ করেন। মুজাহিদের মতে এ হলো উঁচু আমল, যা তারা জীবদ্দশায় আগে পাঠিয়েছে। অন্যদের মতে জান্নাতের স্তর। ইবন মুহাইরিয বলেন, স্তর সত্তরটি, প্রতিটির ব্যবধান দ্রুতগামী ঘোড়ার সত্তর বছরের দৌড়। বাগাভী একই কথা আনেন রাবী ইবন আনাসের সূত্রে। ইবন কাসীরের বর্ণনায় দাহহাক বলেন, যে ওপরে, সে নিচের জনের ওপর নিজের শ্রেষ্ঠত্ব দেখে। আর যে নিচে, সে মনে করে না যে কাউকে তার ওপর প্রাধান্য দেওয়া হয়েছে।"
          },
          {
            "en": "Maghfirah, at-Tabari says, is pardon for their sins and a covering over them. Rizq karim, it was said, is Paradise; his own view is that it is what Allah has prepared for them there of food, drink and ease. Ma'arif al-Qur'an, from al-Bahr al-Muhit, pairs the three rewards with three kinds of marks: ranks for the heart's qualities, forgiveness for bodily worship such as prayer, and the noble provision for spending. Then 8:5 opens with kama, just as your Lord brought you out of your home in truth, which al-Muyassar reads as the march out of Medina toward the Quraysh caravan.",
            "bn": "তাবারী বলেন, মাগফিরাত মানে তাদের গুনাহ মাফ করা, তার ওপর পর্দা টেনে দেওয়া। রিযকুন কারীম সম্পর্কে বলা হয়েছে, তা জান্নাত। তবে তাবারীর নিজের মত, জান্নাতে আল্লাহ তাদের জন্য যে খাদ্য, পানীয় আর সুখের জীবন প্রস্তুত রেখেছেন, সেটাই এর অর্থ। মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে তিনটি পুরস্কারকে তিন ধরনের গুণের সঙ্গে মেলায়। অন্তরের গুণের বিপরীতে মর্যাদা, নামাজের মতো শারীরিক ইবাদতের বিপরীতে ক্ষমা, আর খরচের বিপরীতে সম্মানের রিজিক। এরপর ৮:৫ আয়াত শুরু হয় কামা দিয়ে: যেমন তোমার রব তোমাকে ন্যায়সঙ্গতভাবে তোমার ঘর থেকে বের করেছিলেন। মুয়াসসারের ব্যাখ্যায় এ হলো কুরাইশের কাফেলার দিকে মদিনা থেকে বেরিয়ে পড়ার কথা।"
          }
        ]
      }
    ]
  },
  "8:6": {
    "sections": [
      {
        "h": {
          "en": "Finishing the Sentence of 8:5",
          "bn": "৮:৫ আয়াতের বাক্যের শেষাংশ"
        },
        "p": [
          {
            "en": "Yujadilunaka fi l-haqqi ba'da ma tabayyana: they argue with you about the truth after it had become clear. The verse is 11 Arabic words in three movements: the argument, the moment it came, and a picture of how it felt. It completes a sentence that 8:5 begins. After 8:2 to 8:4 portray the believers who are believers in truth, 8:5 opens with kama, just as: your Lord brought you out of your home with the truth, while a party of the believers disliked it.",
            "bn": "ইউজাদিলূনাকা ফিল হাক্কি বা'দা মা তাবাইয়ানা: সত্য স্পষ্ট হয়ে যাওয়ার পরও তারা সে বিষয়ে তোমার সঙ্গে তর্ক করে। আরবিতে আয়াতটি ১১ শব্দের, আর তাতে তিনটি ধাপ: তর্ক, তর্কের সময়টা, আর সে মুহূর্তে মনের অবস্থার একটি ছবি। যে বাক্যের শুরু ৮:৫ আয়াতে, তার শেষ এখানে। ৮:২ থেকে ৮:৪ আয়াতে প্রকৃত মুমিনদের পরিচয় দেওয়ার পর ৮:৫ শুরু হয় 'কামা' দিয়ে, মানে ঠিক যেমন: তোমার রব তোমাকে সত্যসহ তোমার ঘর থেকে বের করে এনেছিলেন, অথচ মুমিনদের একটি দল তা পছন্দ করেনি।"
          },
          {
            "en": "The setting is Badr. Ibn Ishaq's account, which at-Tabari and Ibn Kathir both carry from Ibn 'Abbas, has the Prophet ﷺ calling the Muslims out to a Quraysh trading caravan on its way back from Syria. Some answered readily and some held back, because, the report says, they did not think he would meet a war. This is a sira report that none of the commentators grades, and the words it gives him are not quoted here. Our verse belongs to a later moment, when the people learned that Quraysh had marched out against them.",
            "bn": "ঘটনাস্থল বদর। ইবন ইসহাকের বর্ণনা, যা তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ) থেকে এনেছেন, বলে: সিরিয়া থেকে ফেরা কুরাইশের এক বাণিজ্য কাফেলার দিকে নবী ﷺ মুসলমানদের বেরোতে ডাক দিলেন। কেউ তাড়াতাড়ি সাড়া দিলেন, কেউ পিছিয়ে রইলেন। বর্ণনার ভাষায়, তাঁরা ভাবেননি যে তিনি যুদ্ধের মুখোমুখি হবেন। এটি সীরাতের বর্ণনা, কোনো তাফসীরকার এর মান নির্ণয় করেননি। তাই এতে তাঁর মুখে যে কথা দেওয়া আছে, তা এখানে উদ্ধৃত করা হলো না। আমাদের আয়াতটি পরের এক মুহূর্তের, যখন লোকেরা জানতে পারলেন যে কুরাইশ তাঁদের বিরুদ্ধে বেরিয়ে পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Arguing Over the Fighting",
          "bn": "তর্কটা ছিল লড়াই নিয়ে"
        },
        "p": [
          {
            "en": "What did they argue about? Mujahid, by three chains in at-Tabari, answers in a single word: al-haqq here is al-qital, the fighting. Al-Qurtubi, al-Baghawi and the Muyassar take the same line. The truth in question was not a doctrine anyone doubted; it was a battle they had not expected. Al-Qurtubi sets the scene: he had called them out for the caravan, the caravan slipped past, he ordered them to fight, and they had little equipment with them, so the order weighed on them.",
            "bn": "তর্কটা কী নিয়ে? তাবারীতে তিনটি সূত্রে মুজাহিদের জবাব মাত্র একটি শব্দে: এখানে আল-হাক্ক মানে আল-কিতাল, অর্থাৎ লড়াই। কুরতুবী, বাগাভী ও মুয়াসসারও একই পথে গেছেন। তাহলে যে সত্য নিয়ে তর্ক, তা কোনো আকীদার প্রশ্ন নয়, যাতে কারও সন্দেহ ছিল। তা ছিল এমন এক যুদ্ধ, যার কথা তাঁরা ভাবেননি। কুরতুবী দৃশ্যটা এঁকে দেন: তিনি তাঁদের ডেকেছিলেন কাফেলার জন্য, কাফেলা হাতছাড়া হয়ে গেল, তিনি লড়াইয়ের আদেশ দিলেন, অথচ তাঁদের সঙ্গে প্রস্তুতি সামান্য। ফলে আদেশটা তাঁদের কাছে ভারী ঠেকল।"
          },
          {
            "en": "Their protest survives in nearly the same words in each source. In al-Qurtubi they said: had you told us of fighting, we would have taken up our gear. In al-Baghawi: you did not let us know we would meet the enemy so that we could prepare; we came out only for the caravan. At-Tabari, stating his own conclusion, words it almost identically. Al-Baghawi places the protest after they had become certain the fighting would come.",
            "bn": "তাঁদের আপত্তির ভাষা প্রায় প্রতিটি সূত্রে একই রকম। কুরতুবীতে তাঁরা বলছেন: লড়াইয়ের কথা আগে জানালে আমরা অস্ত্রশস্ত্র নিয়ে আসতাম। বাগাভীতে: শত্রুর মুখোমুখি হব, এ কথা আপনি আমাদের জানাননি, জানালে প্রস্তুতি নিতাম। আমরা তো বেরিয়েছি শুধু কাফেলার জন্য। তাবারী নিজের সিদ্ধান্ত জানাতে গিয়ে প্রায় হুবহু একই কথা লেখেন। বাগাভীর মতে আপত্তিটা উঠেছিল লড়াই যে হবেই, এ বিষয়ে নিশ্চিত হওয়ার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers, or Those Called to Islam",
          "bn": "মুমিনরা, নাকি দাওয়াত পাওয়া মুশরিকরা"
        },
        "p": [
          {
            "en": "Who was arguing? At-Tabari records two answers. The first is that they were a party of the believers with the Prophet ﷺ on the way to Badr. He gives it from Ibn 'Abbas in a report that after the consultation that day the people were ordered to make ready for battle, and the people of faith disliked it; he gives that chain no grading. Ibn Ishaq says the same: dislike of meeting the enemy, and dismay at the news that Quraysh had marched.",
            "bn": "তর্ক করছিলেন কারা? তাবারী দুটি জবাব লিপিবদ্ধ করেছেন। প্রথম জবাব: বদরের পথে নবী ﷺ-এর সঙ্গে থাকা মুমিনদের একটি দল। ইবন আব্বাস (রাঃ) থেকে তিনি একটি বর্ণনা আনেন: সেদিন পরামর্শের পর লোকদের যুদ্ধের জন্য প্রস্তুত হতে বলা হলো, আর ঈমানদারেরা তা অপছন্দ করলেন। এ সূত্রের মান তিনি জানাননি। ইবন ইসহাকও একই কথা বলেন: শত্রুর মুখোমুখি হতে অনীহা, আর কুরাইশের বেরিয়ে পড়ার খবরে অস্বস্তি।"
          },
          {
            "en": "The other answer is Ibn Zayd's. For him the arguers are the idolaters: they disputed the truth with the Prophet ﷺ, and they felt driven toward death whenever they were called to Islam. This, he says, is not a description of the others mentioned before; it is a fresh description of the people of unbelief. Al-Baghawi reports Ibn Zayd's view after giving his own explanation and adds no judgement of it. At-Tabari, however, does not leave the question open.",
            "bn": "দ্বিতীয় জবাব ইবন যায়দের। তাঁর মতে তর্ককারীরা মুশরিক। সত্য নিয়ে তারা নবী ﷺ-এর সঙ্গে বিতণ্ডা করত, আর ইসলামের দিকে ডাকা হলেই তাদের মনে হতো, যেন মৃত্যুর দিকে হাঁকিয়ে নেওয়া হচ্ছে। তিনি বলেন, এ আগের লোকদের বর্ণনা নয়, কুফরের লোকদের নিয়ে নতুন করে শুরু হওয়া এক বর্ণনা। বাগাভী নিজের ব্যাখ্যা দেওয়ার পর ইবন যায়দের মতটি উল্লেখ করেন, কিন্তু তার উপর কোনো রায় দেন না। তাবারী অবশ্য প্রশ্নটা খোলা রাখেন না।"
          },
          {
            "en": "At-Tabari judges the correct view to be that of Ibn 'Abbas and Ibn Ishaq, and gives two reasons. The first is 8:7: and you wished that the unarmed party, ghayra dhati sh-shawka, would be yours. That, he says, is clear proof that the people disliked the armed party and that their argument was about the fighting. The second is context: what precedes the verse speaks of the believers and what follows speaks of them, so it is better read as about them than about people not yet mentioned. Ibn Kathir, quoting him, calls this the truth that the context points to.",
            "bn": "তাবারীর রায়: সঠিক মত ইবন আব্বাস (রাঃ) ও ইবন ইসহাকের। কারণ তিনি দেখান দুটি। প্রথমটি ৮:৭ আয়াত: আর তোমরা চাইছিলে, অস্ত্রহীন দলটি, গাইরা যাতিশ শাওকা, যেন তোমাদের ভাগে আসে। তাঁর মতে এতেই পরিষ্কার প্রমাণ যে লোকেরা সশস্ত্র দলটিকে অপছন্দ করছিলেন, আর তাঁদের তর্ক ছিল লড়াই নিয়েই। দ্বিতীয় কারণ প্রসঙ্গ। আয়াতের আগের কথা মুমিনদের নিয়ে, পরের কথাও তাঁদের নিয়ে। তাই যাদের কথা এখনো ওঠেইনি, তাদের চেয়ে মুমিনদের প্রসঙ্গে পড়াই উত্তম। ইবন কাসীর তাঁকে উদ্ধৃত করে বলেন, এটাই সত্য, প্রসঙ্গ এদিকেই ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kama Is Tied To",
          "bn": "কামা শব্দের বাঁধন কোথায়"
        },
        "p": [
          {
            "en": "At-Tabari sets out the grammarians' views on the kama of 8:5. Some Kufan grammarians read it as a command to the Prophet ﷺ to carry out his decision on the spoils despite his Companions' dislike, just as he carried out his going from home. Others tied it to the spoils dispute: they ask you about the anfal in argument, as they argued with you at Badr. A Basran grammarian linked it to the believers in truth of 8:4; others made it an oath.",
            "bn": "৮:৫ আয়াতের 'কামা' নিয়ে ব্যাকরণবিদদের মতগুলো তাবারী সাজিয়ে দিয়েছেন। কূফার কিছু ব্যাকরণবিদের মতে এটি নবী ﷺ-এর প্রতি আদেশ: সাহাবীদের অপছন্দ সত্ত্বেও গনীমতের বিষয়ে নিজের সিদ্ধান্ত কার্যকর করো, যেমন ঘর থেকে বেরোনোর সময় করেছিলে। তাঁদের অন্যরা একে জুড়েছেন আনফালের বিতর্কের সঙ্গে: তারা আনফাল নিয়ে তর্ক করে তোমাকে প্রশ্ন করে, যেমন বদরের দিন তোমার সঙ্গে তর্ক করেছিল। বসরার এক ব্যাকরণবিদ একে জুড়েছেন ৮:৪ আয়াতের প্রকৃত মুমিনদের সঙ্গে। কেউ কেউ একে শপথ ধরেছেন।"
          },
          {
            "en": "At-Tabari prefers the reading that follows Mujahid: as your Lord brought you out with the truth while a party of the believers disliked it, so they argue with you about the truth after it had become clear. His reason is that both things really happened, the reluctant departure from Madinah and the argument about meeting the enemy as the two forces drew near, and comparing events so close together is better than comparing either with something further off. The spoils question belongs to 8:1.",
            "bn": "তাবারী পছন্দ করেন মুজাহিদের পথ ধরে আসা ব্যাখ্যা: যেমন তোমার রব তোমাকে সত্যসহ বের করে এনেছিলেন, অথচ মুমিনদের একটি দল তা অপছন্দ করছিল, তেমনি সত্য স্পষ্ট হওয়ার পরও তারা সে বিষয়ে তোমার সঙ্গে তর্ক করে। তাঁর যুক্তি, দুটো ঘটনাই সত্যি ঘটেছিল। মদীনা থেকে অনিচ্ছা নিয়ে বেরোনো, আর দুই বাহিনী কাছাকাছি আসার সময় শত্রুর মুখোমুখি হওয়া নিয়ে তর্ক। এত কাছাকাছি দুটি ঘটনার একটিকে অন্যটির সঙ্গে তুলনা করা দূরের কোনো কিছুর সঙ্গে তুলনার চেয়ে উত্তম। গনীমতের প্রশ্নটা ৮:১ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Once the Matter Was Plain",
          "bn": "বিষয়টা পরিষ্কার হওয়ার পর"
        },
        "p": [
          {
            "en": "Ba'da ma tabayyana: after it had become clear. Clear what? As-Suddi, in at-Tabari and Ibn Kathir, says: after it had become clear to them that you do nothing except what Allah commands you. Al-Qurtubi gives the same sense, that you command nothing except by Allah's leave, and al-Baghawi adds a second half: and your truthfulness in the promise had become clear. The Muyassar reads it more simply: after it had become clear to them that the fighting would take place.",
            "bn": "বা'দা মা তাবাইয়ানা: স্পষ্ট হয়ে যাওয়ার পর। কী স্পষ্ট হয়েছিল? তাবারী ও ইবন কাসীরে সুদ্দীর জবাব: তাঁদের কাছে স্পষ্ট হয়ে গিয়েছিল যে আল্লাহ যা আদেশ করেন, তুমি তা ছাড়া কিছুই করো না। কুরতুবীও একই অর্থ দেন: আল্লাহর অনুমতি ছাড়া তুমি কোনো কিছুর আদেশ দাও না। বাগাভী এর সঙ্গে আরেকটি অংশ যোগ করেন: আর প্রতিশ্রুতির ব্যাপারে তোমার সত্যবাদিতাও স্পষ্ট হয়ে গিয়েছিল। মুয়াসসার আরও সহজ করে পড়ে: লড়াই যে হবেই, এ কথা তাঁদের কাছে স্পষ্ট হয়ে যাওয়ার পর।"
          },
          {
            "en": "Al-Qurtubi also records, introduced with 'it is said', a reading drawn from 8:7: Allah had promised them either the caravan or victory over the people of Makkah, and once the caravan had gone, it had to be the people of Makkah. He then names the verse's tone: the sense of the speech is disapproval of their arguing. At-Tabari lists a further reading, after you had been commanded to fight, under the chain of al-Kalbi from Abu Salih from Ibn 'Abbas, but he gives the chain alone without its wording, so it is only mentioned here.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে ৮:৭ আয়াত থেকে নেওয়া আরেকটি ব্যাখ্যাও আনেন: আল্লাহ তাঁদের প্রতিশ্রুতি দিয়েছিলেন, হয় কাফেলা, নয়তো মক্কাবাসীর উপর বিজয়। কাফেলা যখন চলে গেল, তখন মক্কাবাসী ছাড়া আর কিছু বাকি থাকল না। এরপর তিনি আয়াতের সুরটা চিনিয়ে দেন: কথাটার মর্ম তাঁদের তর্কের প্রতি অসন্তোষ। তাবারী আরেকটি ব্যাখ্যার উল্লেখ করেন, তোমাকে লড়াইয়ের আদেশ দেওয়ার পর। সেটি কালবী থেকে, আবূ সালিহ হয়ে, ইবন আব্বাস (রাঃ) পর্যন্ত সূত্রে। কিন্তু তিনি শুধু সূত্রটা দিয়েছেন, মূল কথাগুলো দেননি। তাই এখানে কেবল উল্লেখেই থামা হলো।"
          },
          {
            "en": "As-Sa'di draws a principle out of the phrase. Argument, he writes, has its place and its use when the truth is obscure and the matter confused; once it is plain and evident, there is nothing but compliance and submission. Their going out, he says, had been shown to be with the truth, something Allah commanded and was pleased with, so argument had no room in that situation. On his reading, the fault the verse names is not asking a question. It is arguing with an answer that has already been given.",
            "bn": "এ বাক্যাংশ থেকে সা'দী একটি নীতি বের করে আনেন। তিনি লেখেন, তর্কের জায়গা আর উপকারিতা তখনই, যখন সত্য অস্পষ্ট আর বিষয়টা জট পাকানো। সত্য যখন পরিষ্কার ও প্রকাশ্য, তখন মেনে নেওয়া আর মাথা নোয়ানো ছাড়া কিছু থাকে না। তাঁর কথায়, তাঁদের বের হওয়াটা যে সত্যসহ, আল্লাহর আদেশে ও তাঁর সন্তুষ্টিতে, তা ততক্ষণে স্পষ্ট হয়ে গিয়েছিল। তাই সে অবস্থায় তর্কের কোনো অবকাশ ছিল না। তাঁর পাঠ অনুযায়ী আয়াত যে দোষ ধরিয়ে দেয়, তা প্রশ্ন করা নয়। দোষটা হলো, যে জবাব আগেই এসে গেছে, তার সঙ্গে তর্ক করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Driven, With Eyes Open",
          "bn": "খোলা চোখে মৃত্যুর পথে"
        },
        "p": [
          {
            "en": "Ka'annama yusaquna ila l-mawti wa hum yanzurun: as if they were being driven to death while they looked on. Yusaquna is passive: they are herded along, not walking of their own accord. At-Tabari explains the picture from inside them: those who argued about meeting the enemy, out of their dislike of meeting them when called to fight, were as if being driven to death. Al-Baghawi speaks of the intensity of their dislike for the fighting.",
            "bn": "কাআন্নামা ইউসাকূনা ইলাল মাওতি ওয়া হুম ইয়ানযুরূন: যেন তাদের মৃত্যুর দিকে হাঁকিয়ে নেওয়া হচ্ছে, আর তারা তা চেয়ে চেয়ে দেখছে। ইউসাকূনা কর্মবাচ্য, অর্থাৎ তারা নিজের পায়ে হাঁটছে না, তাদের তাড়িয়ে নেওয়া হচ্ছে। তাবারী ছবিটা ব্যাখ্যা করেন তাঁদের ভেতরের দিক থেকে। লড়াইয়ের ডাক এলে শত্রুর মুখোমুখি হওয়ার প্রতি অনীহার কারণে যাঁরা তর্ক করছিলেন, তাঁদের অবস্থা ছিল যেন মৃত্যুর দিকে হাঁকিয়ে নেওয়া মানুষের মতো। বাগাভী বলেন লড়াইয়ের প্রতি তাঁদের তীব্র অপছন্দের কথা।"
          },
          {
            "en": "The last clause, wa hum yanzurun, is read two ways. Al-Qurtubi takes the looking as knowing: they knew it would befall them, and he cites 78:40, the day a man will look on what his hands have sent ahead, as an instance of looking that means knowing. The Muyassar keeps the eyes: they were looking at it plainly, 'iyanan. Al-Baghawi notes a transposition, reading the verse with 8:5's karihun. Either way, the death is what they felt; 8:7 says what Allah willed.",
            "bn": "শেষ অংশ ওয়া হুম ইয়ানযুরূন দুইভাবে পড়া হয়েছে। কুরতুবী এখানে দেখা মানে জানা ধরেছেন: তারা জানত যে তা তাদের উপর ঘটবেই। প্রমাণ হিসেবে তিনি ৭৮:৪০ আয়াত আনেন, যেদিন মানুষ দেখবে নিজের হাতে আগে পাঠানো আমল, যেখানে দেখা মানে জানা। মুয়াসসার চোখের দেখাই রাখে: তারা তা স্পষ্ট চোখে দেখছিল, ইয়ানান। বাগাভী এখানে আগে-পরে সাজানোর কথা বলেন, আয়াতটিকে ৮:৫ আয়াতের 'কারিহূন' শব্দের সঙ্গে মিলিয়ে পড়েন। যেভাবেই পড়ুন, মৃত্যুটা ছিল তাঁদের অনুভূতিতে। আল্লাহ আসলে কী চেয়েছিলেন, তা বলে ৮:৭ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reproach, Not a Verdict",
          "bn": "তিরস্কার, চূড়ান্ত রায় নয়"
        },
        "p": [
          {
            "en": "How should a reader hold this verse about the Companions? Many of the believers, as-Sa'di writes, had no part in this arguing and did not dislike meeting their enemy. And those whom Allah reproached submitted to the fighting with the fullest submission; Allah made them firm and gave them means by which their hearts were set at rest. Ma'arif al-Qur'an adds that the Companions had disobeyed no command given to them; what they said was weakness voiced when they were consulted.",
            "bn": "সাহাবীদের নিয়ে এ আয়াত পাঠক কীভাবে গ্রহণ করবেন? সা'দী লেখেন, মুমিনদের অনেকেই এ তর্কে মোটেই শরিক ছিলেন না, শত্রুর মুখোমুখি হতেও তাঁদের অনীহা ছিল না। আর যাঁদের আল্লাহ তিরস্কার করেছেন, তাঁরাও পরে পুরোপুরি জিহাদের আনুগত্য করেছেন। আল্লাহ তাঁদের অবিচল রেখেছেন, আর এমন সব উপায় জুগিয়েছেন, যাতে তাঁদের অন্তর প্রশান্ত হয়। মাআরিফুল কুরআন যোগ করে, সাহাবীরা তাঁদের দেওয়া কোনো আদেশ অমান্য করেননি। পরামর্শ চাওয়ার সময় তাঁদের কথায় দুর্বলতা প্রকাশ পেয়েছিল মাত্র।"
          },
          {
            "en": "Ma'arif explains why even that drew a reproach: from people of the Companions' high station, such an opinion was unwelcome in the sight of Allah, and so it was set out in words of displeasure. The verse describes a moment of hesitation in some of them, at one stage of a single march. It does not make them cowards or rebels, and it licenses no contempt for the Companions, nor any charge against any living person or community. The reproach was spoken, and their obedience followed it.",
            "bn": "তবু তিরস্কার কেন, মাআরিফ তা-ও ব্যাখ্যা করে। সাহাবীদের মর্যাদা যত উঁচু, তাঁদের মুখ থেকে এমন মত আল্লাহর কাছে ততটাই অপছন্দনীয় ছিল। তাই অসন্তোষের ভাষায় তা বলা হয়েছে। আয়াতটি একটিমাত্র অভিযানের একটি পর্যায়ে তাঁদের কয়েকজনের দ্বিধার মুহূর্ত বর্ণনা করে। এতে তাঁরা ভীরু বা বিদ্রোহী হয়ে যান না। সাহাবীদের প্রতি অবজ্ঞার কোনো অনুমতি এ আয়াত দেয় না, আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে অভিযোগ তোলারও না। তিরস্কার এসেছিল, আর তার পরেই এসেছিল তাঁদের আনুগত্য।"
          },
          {
            "en": "None of the commentators fetched here attaches a sound hadith to this verse itself. Two sound narrations about the same days, neither attached to the verse, show the rest of the camp. Muslim (1779) records from Anas that the Prophet ﷺ consulted his Companions when news of Abu Sufyan's advance reached him, and Sa'd b. 'Ubada stood and said: \"if you order us to plunge our horses into the sea, we would do so.\" Ibn Ishaq's longer account, summarised by Ibn Kathir, gives a similar answer to Sa'd b. Mu'adh; the sources differ on the name.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস জোড়েনি। ওই দিনগুলো নিয়ে দুটি সহীহ বর্ণনা আছে, যা আয়াতের সঙ্গে যুক্ত নয়, তবে শিবিরের বাকি ছবিটা দেখায়। মুসলিম (১৭৭৯) আনাস (রাঃ) থেকে বর্ণনা করেন, আবূ সুফিয়ানের এগিয়ে আসার খবর পৌঁছালে নবী ﷺ সাহাবীদের সঙ্গে পরামর্শ করলেন। তখন সা'দ ইবন উবাদা (রাঃ) দাঁড়িয়ে বললেন: \"আপনি যদি আমাদের ঘোড়া নিয়ে সাগরে নেমে পড়তে বলেন, আমরা তা-ই করব।\" ইবন কাসীরের সংক্ষেপে ইবন ইসহাকের দীর্ঘ বিবরণে এমন জবাব এসেছে সা'দ ইবন মুআয (রাঃ)-এর মুখে। নামের ব্যাপারে সূত্রগুলো ভিন্ন।"
          },
          {
            "en": "Bukhari (3952) records Ibn Mas'ud recalling a scene he wished had been his own. Al-Miqdad came while the Prophet ﷺ was urging the Muslims to fight the pagans and said, \"We will not say as the People of Moses said: Go you and your Lord and fight you two. But we shall fight on your right and on your left and in front of you and behind you.\" Ibn Mas'ud adds: \"I saw the face of the Prophet (ﷺ) getting bright with happiness, for that saying delighted him.\" The words al-Miqdad refused are those of 5:24.",
            "bn": "বুখারী (৩৯৫২) ইবন মাসঊদ (রাঃ)-এর এমন এক দৃশ্যের স্মৃতি এনেছেন, যার নায়ক নিজে হতে পারলে তিনি খুশি হতেন। নবী ﷺ যখন মুসলমানদের মুশরিকদের বিরুদ্ধে লড়তে উৎসাহ দিচ্ছিলেন, তখন মিকদাদ (রাঃ) এসে বললেন: \"মূসা (আঃ)-এর কওম যেমন বলেছিল, তুমি আর তোমার রব গিয়ে দুজনে লড়াই করো, আমরা তেমন বলব না। বরং আমরা লড়ব আপনার ডানে, বামে, সামনে ও পেছনে।\" ইবন মাসঊদ (রাঃ) বলেন: \"আমি দেখলাম, নবী ﷺ-এর চেহারা আনন্দে উজ্জ্বল হয়ে উঠল, কথাটা তাঁকে খুশি করেছিল।\" মিকদাদ (রাঃ) যে কথা বলতে অস্বীকার করলেন, তা ৫:২৪ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Before Arguing Back",
          "bn": "পাল্টা তর্কের আগে কয়েকটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir, on this passage, cites 2:216, where fighting is prescribed though it is hateful to the believers, and they may hate a thing that is good for them. It names the gap this verse shows, between what a heart dislikes and what proves good. Badr is the Qur'an's own instance of it: the armed force they dreaded became the occasion of 8:7, when Allah willed to establish the truth by His words.",
            "bn": "এ অংশের আলোচনায় ইবন কাসীর ২:২১৬ আয়াত উল্লেখ করেন। সেখানে বলা হয়েছে, লড়াই অপছন্দনীয় হলেও তা মুমিনদের উপর ফরজ করা হয়েছে, আর এমন হতে পারে যে তারা কোনো কিছু অপছন্দ করে, অথচ তা তাদের জন্য কল্যাণকর। এ আয়াতে যে ফাঁকটা দেখা যায়, সে আয়াতও সেটাকেই নাম দেয়: মন যা অপছন্দ করে আর শেষে যা কল্যাণ বলে প্রমাণিত হয়, তার মাঝের ফাঁক। বদর এর কুরআনী দৃষ্টান্ত। যে সশস্ত্র বাহিনীকে তাঁরা ভয় পাচ্ছিলেন, তা-ই হয়ে উঠল ৮:৭ আয়াতের উপলক্ষ, যেখানে আল্লাহ তাঁর বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করতে চেয়েছেন।"
          },
          {
            "en": "For a reader today, the verse separates two things that feel alike from inside. One is the honest question asked while the way is still unclear, which as-Sa'di gives its place. The other is the argument that begins after the answer has arrived and is driven less by doubt than by dread. A fair test is to ask whether the arguing would stop if the hard part were removed. If it would, the question was never really about the truth.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি এমন দুটি জিনিস আলাদা করে দেয়, যা ভেতর থেকে একই রকম লাগে। একটি হলো পথ অস্পষ্ট থাকতে সৎভাবে করা প্রশ্ন, সা'দী যার জায়গা স্বীকার করেন। অন্যটি সেই তর্ক, যা জবাব এসে যাওয়ার পর শুরু হয়, আর যার পেছনে সন্দেহের চেয়ে ভয়ই বেশি। যাচাইয়ের একটা সহজ উপায় আছে: কঠিন অংশটা সরিয়ে নিলে কি তর্ক থেমে যেত? যদি থেমে যায়, তাহলে প্রশ্নটা আসলে কখনো সত্য নিয়ে ছিল না।"
          },
          {
            "en": "What have I already been shown to be right, yet still debate because it costs me something? When fear makes a duty look like a death I can see coming, do I check that picture against what Allah has promised? And when I read that some of the Companions hesitated and were reproached, do I remember the rest of as-Sa'di's sentence, that they then obeyed in full and were made firm?",
            "bn": "কোন কাজটা ঠিক বলে আমাকে আগেই দেখিয়ে দেওয়া হয়েছে, অথচ তাতে কিছু খোয়াতে হয় বলে আমি এখনো তর্ক করি? ভয় যখন কোনো দায়িত্বকে চোখের সামনে দেখা মৃত্যুর মতো করে তোলে, তখন কি সে ছবিটা আল্লাহর প্রতিশ্রুতির সঙ্গে মিলিয়ে দেখি? আর যখন পড়ি যে সাহাবীদের কেউ কেউ দ্বিধা করেছিলেন এবং তিরস্কৃত হয়েছিলেন, তখন কি সা'দীর কথার বাকি অংশটুকু মনে রাখি, যে তাঁরা পরে পুরোপুরি মেনে নিয়েছিলেন আর আল্লাহ তাঁদের অবিচল রেখেছিলেন?"
          }
        ]
      }
    ]
  },
  "8:7": {
    "sections": [
      {
        "h": {
          "en": "A Wish Beside a Will",
          "bn": "এক চাওয়ার পাশে আরেক চাওয়া"
        },
        "p": [
          {
            "en": "Wa-idh ya'idukumu Allahu ihda t-ta'ifatayni annaha lakum: and when Allah promised you one of the two parties, that it would be yours. At-Tabari supplies the verb that the opening idh, when, leaves unsaid: remember, O people. The Muyassar addresses it to those who had been arguing, so the verse follows straight on from 8:6, where some disputed over the march to Badr. The reflection on 8:6 tells that part of the story. This verse steps back from the argument and recalls what they had been promised.",
            "bn": "ওয়া ইয ইয়াইদুকুমুল্লাহু ইহদাত তাইফাতাইনি আন্নাহা লাকুম: আর যখন আল্লাহ তোমাদের কথা দিলেন যে দুই দলের একটি তোমাদের হবে। শুরুর 'ইয' মানে যখন। এর আগে যে ক্রিয়াটি মুখে বলা হয়নি, তাবারী তা ধরিয়ে দেন: স্মরণ করো, হে লোকেরা। মুয়াসসারের মতে ডাকটা তাঁদের প্রতি, যাঁরা তর্ক করছিলেন। আয়াতটি তাই ৮:৬ আয়াতেরই পরের কথা, যেখানে বদরের পথে যাওয়া নিয়ে কেউ কেউ তর্ক করেছিলেন। সে অংশের আলোচনা ৮:৬ আয়াতের পাতায় আছে। এ আয়াত তর্ক থেকে এক পা পিছিয়ে মনে করিয়ে দেয়, তাঁদের কী কথা দেওয়া হয়েছিল।"
          },
          {
            "en": "Its 23 Arabic words fall into two halves, and each half has its own verb of wanting. In the first, tawadduna, you wished: the believers hoped that the party without shawka would be theirs. In the second, yuridu, Allah willed: to establish the truth by His words and to cut off the root of the disbelievers. The two stand side by side, joined by a plain and. The verse puts no word of blame on the wish itself. 8:8 goes on to state the purpose of what Allah willed.",
            "bn": "আরবিতে আয়াতটি ২৩ শব্দের। এর দুটি ভাগ, আর দুই ভাগেই আছে চাওয়ার একটি করে ক্রিয়া। প্রথম ভাগে তাওয়াদ্দূনা, তোমরা চাইছিলে: মুমিনদের আশা ছিল, শাওকাহীন দলটিই যেন তাঁদের হয়। দ্বিতীয় ভাগে ইউরীদু, আল্লাহ চাইলেন: নিজের বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করতে, আর কাফিরদের মূল কেটে দিতে। দুটো কথা পাশাপাশি, মাঝখানে শুধু একটি 'আর'। সেই চাওয়ার উপর আয়াত কোনো দোষ চাপায়নি। আল্লাহ যা চাইলেন তার উদ্দেশ্য কী ছিল, তা বলে পরের আয়াত ৮:৮।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Two Parties Were Meant",
          "bn": "দুই দল বলতে কারা"
        },
        "p": [
          {
            "en": "Ta'ifa is a group or party; at-Tabari glosses it with firqa. The commentaries read here agree on who the two were. At-Tabari describes them as the party of Abu Sufyan ibn Harb with the trading caravan, and the party of idolaters who set out from Makkah to protect it. Qatada, whom he quotes, and al-Baghawi put a leader's name to each: Abu Sufyan with the caravan, Abu Jahl with the force from Quraysh. The Muyassar tells them apart by what each held out: the caravan and the provisions it carried, or the fighting force, which meant battle and victory over the enemy.",
            "bn": "তাইফা মানে দল বা গোষ্ঠী। তাবারী এর অর্থ করেন ফিরকা। দুই দল কারা, এ নিয়ে এখানে দেখা তাফসীরগুলো একমত। তাবারীর বর্ণনায় একটি আবু সুফিয়ান ইবন হারব আর তাঁর বাণিজ্য কাফেলার দল। অন্যটি মুশরিকদের সেই দল, যারা কাফেলা বাঁচাতে মক্কা থেকে বেরিয়েছিল। তাবারীর উদ্ধৃত কাতাদা, আর বাগাভী নিজেও, দুই দলের নেতার নাম বলে দেন: কাফেলার সঙ্গে আবু সুফিয়ান, কুরাইশের বাহিনীর সঙ্গে আবু জাহল। মুয়াসসার দুটিকে আলাদা করে কোনটিতে কী মিলত তা দিয়ে: একদিকে কাফেলা আর তার বয়ে আনা জীবিকা, অন্যদিকে যোদ্ধার দল, অর্থাৎ শত্রুর সঙ্গে লড়াই ও বিজয়।"
          },
          {
            "en": "Al-Baghawi counts forty riders with the caravan, which was carrying a great deal of trade. As-Sa'di puts the force from Makkah at nearly a thousand, with abundant weapons, horses and men. Then annaha lakum, that it is yours, says what the promise was. At-Tabari explains it: what is with them is booty for you. The promise is for one party, and as the verse words it, it does not say which.",
            "bn": "বাগাভীর হিসাবে কাফেলার সঙ্গে ছিল চল্লিশজন আরোহী, আর তাতে ছিল প্রচুর বাণিজ্যের মাল। সা'দীর হিসাবে মক্কার বাহিনী প্রায় এক হাজারের, সঙ্গে অঢেল অস্ত্র, ঘোড়া আর লোকবল। এরপর আন্নাহা লাকুম, তা তোমাদের, জানিয়ে দেয় কথাটা কী ছিল। তাবারীর ব্যাখ্যায়: তাদের সঙ্গে যা আছে, তা তোমাদের জন্য গনীমত। প্রতিশ্রুতি একটি দলের। কোনটি, আয়াতের ভাষায় তা বলা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Promise Reached Them",
          "bn": "প্রতিশ্রুতি কখন এসে পৌঁছাল"
        },
        "p": [
          {
            "en": "When did it come? The accounts differ, and at-Tabari, who carries several of them, does not choose. In al-'Awfi's report from Ibn 'Abbas, Jibril brought this very verse before they left Madinah, when the caravan was nearing Badr. In Ibn Ishaq's, the Prophet ﷺ speaks of the promise on the road, after news came that Quraysh had marched. Ibn Jurayj places it at Badr. Al-Baghawi has it come once the caravan had already got ahead of them. The difference is left as it stands here; all four put the promise before the battle.",
            "bn": "কখন এসেছিল এ কথা? বর্ণনাগুলো একরকম নয়। তাবারী এর কয়েকটি এনেছেন, কিন্তু কোনোটি বেছে নেননি। ইবন আব্বাস (রাঃ) থেকে আওফীর বর্ণনায় কাফেলা যখন বদরের কাছাকাছি, তখন মদীনা থেকে বেরোনোর আগেই জিবরীল (আঃ) এই আয়াতটি নিয়ে আসেন। ইবন ইসহাকের বর্ণনায় নবী ﷺ এ প্রতিশ্রুতির কথা বলেন পথে, কুরাইশের বেরিয়ে পড়ার খবর আসার পর। ইবন জুরাইজ ঘটনাটি রাখেন বদরে। বাগাভীর বিবরণে তা আসে কাফেলা তাঁদের পেছনে ফেলে এগিয়ে যাওয়ার পর। এ মতভেদ এখানে যেমন আছে তেমনই রাখা হলো। তবে চারটি বর্ণনাতেই প্রতিশ্রুতি এসেছে যুদ্ধের আগে।"
          },
          {
            "en": "What it did to those who heard it is remembered by one of them. At-Tabari carries through two chains, with no grading of his own, the words of Abu Ayyub (RA): when Allah promised us one of the two parties, either the caravan or the army, our hearts were at ease. In his telling the ease comes with the promise, while both possibilities are still open. 8:6 shows a harder moment of the same march; this report keeps another one.",
            "bn": "কথাটা শুনে মনের অবস্থা কী হয়েছিল, তা বলেছেন তাঁদেরই একজন। তাবারী দুটি সূত্রে আবু আইয়ুব (রাঃ)-এর কথা এনেছেন, নিজে কোনো মান উল্লেখ করেননি: আল্লাহ যখন আমাদের দুই দলের একটির কথা দিলেন, হয় কাফেলা নয়তো বাহিনী, তখন আমাদের মন শান্ত হয়ে গেল। তাঁর বর্ণনায় এ প্রশান্তি আসে প্রতিশ্রুতির সঙ্গেই, যখন দুটো সম্ভাবনাই খোলা। একই পথচলার কঠিনতর একটি মুহূর্ত দেখায় ৮:৬ আয়াত। এ বর্ণনা ধরে রেখেছে আরেকটি মুহূর্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Thorn Inside Shawka",
          "bn": "শাওকা শব্দের ভেতরের কাঁটা"
        },
        "p": [
          {
            "en": "Ghayra dhati sh-shawka, the party without shawka, is the most vivid phrase in the verse. At-Tabari says that shawka comes originally from shawk, thorns. Al-Qurtubi fills in the picture: shawk is the plant that has a sharp point, and from it Arabic says rajulun sha'iku s-silah, a man whose weapon is sharp, a phrase also turned round into shaki s-silah. Abu 'Ubayda, whom he quotes, explains the party without shawka as having no hadd, no edge to it.",
            "bn": "গাইরা যাতিশ শাওকা, যার শাওকা নেই, আয়াতের সবচেয়ে জীবন্ত কথা এটিই। তাবারী বলেন, শাওকা শব্দটির মূলে আছে শাওক, অর্থাৎ কাঁটা। কুরতুবী ছবিটা পুরো করেন: শাওক হলো ধারালো ডগাওয়ালা গাছ। সেখান থেকেই আরবিতে বলা হয় রাজুলুন শাইকুস সিলাহ, যার অস্ত্র ধারালো। কথাটি উল্টে নিয়ে শাকিস সিলাহও বলা হয়। তিনি আবু উবাইদার উদ্ধৃতি দেন, যাঁর মতে শাওকাহীন দল মানে যার কোনো হাদ্দ বা ধার নেই।"
          },
          {
            "en": "From there the glosses spread a little. In al-Qurtubi shawka is weapons, and he takes from az-Zajjaj the sense of the wish: to win the party that has no weapons with it and no war in it. Al-Baghawi says it is severity and strength, then adds that it is also said to mean weapons. Ibn Zayd, in at-Tabari, says it is the fighting itself. At-Tabari joins two of these: no edge, and no fighting. The verse could have said the caravan; it names it by what it lacked, so the wish is told through the thing they hoped to be spared.",
            "bn": "সেখান থেকে ব্যাখ্যাগুলো একটু একটু করে ছড়িয়ে যায়। কুরতুবীতে শাওকা মানে অস্ত্র। চাওয়াটার অর্থ তিনি নেন যাজ্জাজ থেকে: যে দলের সঙ্গে অস্ত্র নেই, যার মধ্যে যুদ্ধ নেই, সেটি জিতে নেওয়া। বাগাভী বলেন, শাওকা মানে কঠোরতা ও শক্তি। তারপর যোগ করেন, এর অর্থ অস্ত্রও বলা হয়। তাবারীতে ইবন যায়দের মতে শাওকা হলো খোদ লড়াই। তাবারীর নিজের কথায় এর দুটি মিলে যায়: যার ধার নেই, যার মধ্যে লড়াইও নেই। আয়াত সোজাসুজি 'কাফেলা' বলতে পারত। তা না বলে কাফেলার পরিচয় দিয়েছে তাতে কী নেই, তা দিয়ে। ফলে তাঁরা যা থেকে রেহাই চাইছিলেন, সেটার ভেতর দিয়েই তাঁদের চাওয়াটা বলা হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "People With Little in Hand",
          "bn": "হাতে যাদের সম্বল সামান্য"
        },
        "p": [
          {
            "en": "As-Sa'di gives the reason for the wish, and gives it gently. They loved the caravan, he writes, because the Muslims had little in hand, and because it was without shawka. He has just described how little: a little over 310 men, with seventy camels among them, which they rode by turns and on which they carried their belongings. Al-'Awfi's report gives the number as 313. Need, and the hope of being spared a battle: he sets the two side by side and calls neither a fault.",
            "bn": "এ চাওয়ার কারণ সা'দী বলেছেন কোমল ভাষায়। তিনি লেখেন, তাঁরা কাফেলাটাই পছন্দ করেছিলেন, কারণ মুসলমানদের হাতে সম্বল ছিল সামান্য, আর কাফেলা ছিল শাওকাহীন। কতটা সামান্য, একটু আগেই তিনি তা দেখিয়েছেন: ৩১০ জনের কিছু বেশি মানুষ, সবার মিলে সত্তরটি উট। সেগুলোতে তাঁরা পালা করে চড়তেন, মালপত্রও বইতেন তাতেই। আওফীর বর্ণনায় সংখ্যাটি ৩১৩। একদিকে অভাব, অন্যদিকে যুদ্ধ থেকে রেহাইয়ের আশা। সা'দী দুটি কারণ পাশাপাশি রাখেন, কোনোটিকেই দোষ বলেন না।"
          },
          {
            "en": "Others say it in fewer words. Ad-Dahhak: they would have loved the caravan to be theirs and the fighting to be turned away from them. Ibn Ishaq: the gain without the war. Through 'Ali ibn Abi Talha, Ibn 'Abbas says the caravan was dearer to them, lighter in shawka and readier as gain. 'Urwa explains how things looked at the start: they set out wanting only Abu Sufyan and the riders with him, and did not think there would be much fighting.",
            "bn": "অন্যরা একই কথা বলেন আরও অল্প কথায়। দাহহাক: তাঁরা চাইতেন কাফেলাটা তাঁদের হোক, আর লড়াইটা তাঁদের উপর থেকে সরে যাক। ইবন ইসহাক: যুদ্ধ ছাড়াই গনীমত। আলী ইবন আবি তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, কাফেলাই ছিল তাঁদের কাছে বেশি প্রিয়, তাতে শাওকা কম, আর প্রাপ্তিটাও হাতের কাছে। শুরুতে ব্যাপারটা কেমন লাগছিল, তা বোঝান উরওয়া: তাঁরা বেরিয়েছিলেন শুধু আবু সুফিয়ান আর তাঁর সঙ্গের আরোহীদের উদ্দেশ্যে, বড় কোনো লড়াই হবে বলে ভাবেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Captive Recalls the Promise",
          "bn": "বন্দির মুখে সেই প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "After the battle the same promise was recalled from an unexpected side. Ibn Kathir opens his comment on this verse with the report, from Ahmad; at-Tirmidhi (3080) records it too and calls it hasan sahih: Narrated Ibn 'Abbas: \"When the Messenger of Allah (ﷺ) was finished at Badr, it was said to him: 'You have to get the caravan, you can not settle for less than that.' Al-'Abbas called out while he was bound up: 'There is no use.' He said: 'For Allah, Most High, has promised you one of the two parties, and He gave you what He promised you.' He said: 'He has said the truth.'\"",
            "bn": "যুদ্ধের পর সেই প্রতিশ্রুতির কথাই আবার উঠল এমন এক দিক থেকে, যেখান থেকে কেউ আশা করেনি। ইবন কাসীর এ আয়াতের আলোচনা শুরু করেন আহমাদ থেকে আনা এ বর্ণনা দিয়ে। তিরমিযীও (৩০৮০) এটি বর্ণনা করেছেন, আর বলেছেন হাসান সহীহ। ইবন আব্বাস (রাঃ) বলেন: \"রাসূলুল্লাহ ﷺ যখন বদর শেষ করলেন, তাঁকে বলা হলো: 'এবার কাফেলাটা ধরুন, তার আগে আর কোনো বাধা নেই।' তখন আব্বাস বাঁধা অবস্থায় তাঁকে ডেকে বললেন: 'তা ঠিক হবে না।' তিনি বললেন: 'কারণ আল্লাহ আপনাকে দুই দলের একটির কথা দিয়েছিলেন, আর যা কথা দিয়েছিলেন তা আপনাকে দিয়ে দিয়েছেন।' তিনি বললেন: 'তুমি সত্য বলেছ।'\" (আমাদের অনুবাদ)"
          },
          {
            "en": "In the Arabic, al-'Abbas says la yasluhu, it would not be right, and the reply he receives is sadaqta, you have spoken the truth (our translation). He had understood ihda t-ta'ifatayn exactly: one of the two, not both. The armed party had been given, so the promise was already kept, and nothing was left of it to claim against the caravan. The man who pointed this out was, in Ibn Kathir's version, a captive in his bonds, and he was told that he was right.",
            "bn": "আরবিতে আব্বাস (রাঃ)-এর কথাটি হলো লা ইয়াসলুহু, তা ঠিক হবে না। আর জবাবে তিনি শোনেন সাদাকতা, তুমি সত্য বলেছ (আমাদের অনুবাদ)। ইহদাত তাইফাতাইন কথাটি তিনি ঠিকঠাক বুঝেছিলেন: দুইয়ের একটি, দুটিই নয়। সশস্ত্র দলটি দেওয়া হয়ে গেছে, তাই প্রতিশ্রুতিও পূরণ হয়ে গেছে। সেই কথার জোরে কাফেলার উপর আর কোনো দাবি থাকে না। ইবন কাসীরের আনা বর্ণনায় আছে, যিনি কথাটা ধরিয়ে দিলেন তিনি তখন বাঁধন পরা বন্দি। আর তাঁকে জানানো হলো যে তিনি ঠিকই বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Is Always Truth",
          "bn": "সত্য তো সবসময়ই সত্য"
        },
        "p": [
          {
            "en": "Wa-yuridu Allahu an yuhiqqa l-haqqa bi-kalimatih: and Allah willed to establish the truth by His words. The verb yuhiqqa and its object al-haqq echo each other, as if to say, to make the truth true. How can that be, when it is true already? Al-Qurtubi answers: the truth is always truth, but making it appear is its establishing, since when it does not appear it resembles falsehood. He takes the clause to mean making Islam manifest. Al-Baghawi says He makes it appear and raises it high; at-Tabari and the Muyassar also name Islam here.",
            "bn": "ওয়া ইউরীদুল্লাহু আন ইউহিক্কাল হাক্কা বিকালিমাতিহি: আর আল্লাহ চাইলেন নিজের বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করতে। ইউহিক্কা ক্রিয়াটি আর তার পরের আল-হাক্ক একে অন্যের প্রতিধ্বনি, যেন বলা হচ্ছে, সত্যকে সত্য করে তোলা। যা এমনিতেই সত্য, তা আবার সত্য হয় কীভাবে? কুরতুবী জবাব দেন: সত্য সবসময়ই সত্য, তবে তাকে প্রকাশ করাই তাকে প্রতিষ্ঠিত করা, কারণ প্রকাশ না পেলে তা দেখতে মিথ্যার মতো লাগে। তাঁর কাছে কথাটির অর্থ ইসলামকে প্রকাশ্য করে তোলা। বাগাভী বলেন, তিনি সত্যকে প্রকাশ করেন, উঁচু করেন। তাবারী ও মুয়াসসারও এখানে ইসলামের নাম নেন।"
          },
          {
            "en": "By which words? Two answers are given. At-Tabari reads them as His command to the believers to fight, and the Muyassar takes the same line. Al-Qurtubi puts His promise first and points to where he hears it: the greatest blow of 44:16, which he takes here to mean Abu Jahl and his companions, and the words found in 9:33, to make it prevail over all religion. The command he adds second, as something that is said. Al-Baghawi has the same two in the opposite order, the command first and then the promises that had gone before.",
            "bn": "কোন বাণী দিয়ে? জবাব দুটি। তাবারীর মতে এ বাণী হলো মুমিনদের প্রতি তাঁর লড়াইয়ের আদেশ, মুয়াসসারও একই পথে যায়। কুরতুবী আগে রাখেন তাঁর প্রতিশ্রুতিকে, আর কোথায় তা শোনা যায় তা-ও দেখান। একটি ৪৪:১৬ আয়াতের সবচেয়ে বড় পাকড়াও, এখানে যার অর্থ তিনি ধরেন আবু জাহল ও তার সঙ্গীরা। অন্যটি ৯:৩৩ আয়াতের কথা, যেন তিনি একে সব দীনের উপর বিজয়ী করেন। আদেশের অর্থটি তিনি আনেন পরে, 'বলা হয়' বলে। বাগাভীতেও এই দুটিই আছে, তবে উল্টো ক্রমে: আগে আদেশ, পরে আগেকার প্রতিশ্রুতিগুলো।"
          },
          {
            "en": "On the first answer the truth comes into view through something the believers are told to do; on the second, through something Allah had already said He would do. Both stay open. Either way, the clause sits beside the wish and shows its measure. The caravan would have met a need. As-Sa'di writes that Allah loved for them, and willed, a matter higher than what they loved: that they should win against the force in which the chiefs of the idolaters had marched.",
            "bn": "প্রথম জবাবে সত্য চোখের সামনে আসে মুমিনদের যা করতে বলা হয়েছে তার ভেতর দিয়ে। দ্বিতীয় জবাবে আসে আল্লাহ যা করবেন বলে আগেই জানিয়েছিলেন, তার ভেতর দিয়ে। দুটোই খোলা থাকল। যেভাবেই পড়ুন, বাক্যটি সেই চাওয়ার পাশে বসে তার মাপটা দেখিয়ে দেয়। কাফেলা পেলে একটা অভাব মিটত। সা'দী লেখেন, তাঁরা যা ভালোবেসেছিলেন, আল্লাহ তাঁদের জন্য ভালোবাসলেন ও চাইলেন তার চেয়ে উঁচু কিছু: যে বাহিনীতে মুশরিকদের বড় বড় নেতা বেরিয়েছিল, তার উপর বিজয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Root, and Whose It Was",
          "bn": "কাদের মূল, কোন দিনের কথা"
        },
        "p": [
          {
            "en": "Wa-yaqta'a dabira l-kafirin: and to cut off the root of the disbelievers. What dabir means, the last of a people or their root, is explained in the reflections on 6:45 and 15:66. The question here is who is meant. Ibn Ishaq, in at-Tabari, ties the clause to one event, the blow that fell on the chiefs and leaders of Quraysh on the day of Badr. Al-Baghawi says the disbelievers of the Arabs. At-Tabari's own wording is broader, the root of those who deny Allah's oneness. Ibn Zayd takes it of those killed then, and adds: this was better for you than the caravan.",
            "bn": "ওয়া ইয়াকতাআ দাবিরাল কাফিরীন: আর কাফিরদের মূল কেটে দিতে। দাবির মানে কোনো দলের শেষজন, নাকি তাদের মূল, সে আলোচনা ৬:৪৫ ও ১৫:৬৬ আয়াতের পাতায় আছে। এখানে প্রশ্ন হলো, কারা উদ্দেশ্য। তাবারীতে ইবন ইসহাক কথাটি একটিমাত্র ঘটনার সঙ্গে জোড়েন: বদরের দিন কুরাইশের সর্দার ও নেতাদের উপর যে আঘাত নেমে এসেছিল। বাগাভী বলেন, আরবের কাফিররা। তাবারীর নিজের ভাষা আরও বিস্তৃত: যারা আল্লাহর একত্ব অস্বীকার করে, তাদের মূল। ইবন যায়দ কথাটি ধরেন সেখানে যারা নিহত হয়েছিল তাদের ব্যাপারে, আর যোগ করেন: তোমাদের জন্য এটা কাফেলার চেয়ে উত্তম ছিল।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of one war with Quraysh, and of two parties on one road. The emigrants had by then been expelled from their homes and their properties; that link to 59:8 is this article's own. The verse tells what Allah willed for them then. It licenses no one to attack, rob or threaten any living person or community, whatever they believe, nor to treat anyone's goods, transport or trade as fair to take. The one who establishes and the one who cuts off, in both verbs, is Allah. Nothing here hands that to a reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুরাইশের সঙ্গে একটি যুদ্ধের কথা বলে, আর একই পথের দুটি দলের কথা। তার আগেই মুহাজিরদের ঘরবাড়ি ও সম্পদ থেকে বের করে দেওয়া হয়েছিল। ৫৯:৮ আয়াতের সঙ্গে এই যোগ এ লেখার নিজের। তখন আল্লাহ তাঁদের জন্য কী চেয়েছিলেন, আয়াত সে কথাই বলে। আজকের কোনো মানুষ বা সম্প্রদায়ের উপর, তাদের বিশ্বাস যা-ই হোক, হামলা, লুট বা হুমকির কোনো অনুমতি এ আয়াত কাউকে দেয় না। কারও মালামাল, পরিবহন বা ব্যবসা কেড়ে নেওয়াকে বৈধ ভাবার অনুমতিও দেয় না। প্রতিষ্ঠিত করা আর কেটে দেওয়া, দুটি ক্রিয়ারই কর্তা আল্লাহ। পাঠকের হাতে এর কিছুই তুলে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Shape to Him",
          "bn": "চেহারাটা তাঁর হাতে ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di ends on the surprise of it: Allah showed His servants, in the help He gave the truth, something that had not crossed their minds. Ibn Kathir says that He knows best how matters end, and that He arranged their affair with His good planning even where people love something else in what appears to them. Later in the surah, 8:42 says of the same day that had they made an appointment they would have missed it, but Allah was accomplishing a matter already destined. Setting it beside this verse is this article's own step and does not come from the commentaries read here.",
            "bn": "সা'দী শেষ করেন এর বিস্ময়টুকু দিয়ে: সত্যকে সাহায্য করে আল্লাহ তাঁর বান্দাদের এমন কিছু দেখালেন, যা তাদের মনেও আসেনি। ইবন কাসীর বলেন, কোন কাজের পরিণাম কী, তা তিনিই সবচেয়ে ভালো জানেন। বান্দারা বাইরে থেকে দেখে অন্য কিছু ভালোবাসলেও তিনিই নিজের সুন্দর ব্যবস্থাপনায় তাঁদের বিষয়টি গুছিয়ে দিয়েছেন। সূরার আরেকটু পরে ৮:৪২ আয়াত সেই দিনের কথাই বলে: আগে থেকে সময় ঠিক করলেও তাঁরা তা রাখতে পারতেন না। কিন্তু আল্লাহ এমন এক কাজ পূর্ণ করছিলেন, যা আগেই স্থির হয়ে ছিল। আয়াত দুটি পাশাপাশি রাখা এ লেখার নিজের কাজ, এখানে দেখা তাফসীরগুলোর নয়।"
          },
          {
            "en": "A person in need, then, may hope for the easier way. The Companions did, and the verse records their hope without a harsh word for it. And a promise of Allah can be kept in a form nobody would have chosen. The practice is easy to state: ask Him for what you need, by its name, and then leave the form with Him. If the answer turns out heavier than the request, look for what it is making plain before deciding that nothing came.",
            "bn": "অভাবী মানুষ তাই সহজ পথের আশা করতেই পারে। সাহাবীরাও করেছিলেন, আর আয়াতটি তাঁদের সে আশার কথা জানায় কোনো কড়া কথা ছাড়াই। আবার আল্লাহর প্রতিশ্রুতি এমন চেহারায় পূরণ হতে পারে, যা কেউ নিজে থেকে বেছে নিত না। অভ্যাসটা মুখে বলা সহজ: যা দরকার, নাম ধরে তাঁর কাছে চান, তারপর সেটা কোন চেহারায় আসবে তা তাঁর উপর ছেড়ে দিন। জবাবটা চাওয়ার চেয়ে ভারী হলে আগে খুঁজে দেখুন তা কোন সত্য পরিষ্কার করছে। কিছুই আসেনি, এ রায় তার আগে দেবেন না।"
          },
          {
            "en": "What am I hoping for so narrowly that I would not recognise it in another form? When something harder came in place of what I asked, did I stop to see what it had made clear, or only count what I had missed? And is there a promise already kept in my life that I need someone to point out to me, as a bound man once did at Badr?",
            "bn": "কোন জিনিসের আশা আমি এত সরু করে ধরে রেখেছি যে অন্য চেহারায় এলে চিনতেই পারব না? যা চেয়েছিলাম তার জায়গায় যখন কঠিন কিছু এসেছে, তখন কি থেমে দেখেছি তা কী পরিষ্কার করে দিল, নাকি শুধু হিসাব করেছি কী হাতছাড়া হলো? আর আমার জীবনে কি এমন কোনো পূরণ হওয়া প্রতিশ্রুতি আছে, যা কারও ধরিয়ে দেওয়া দরকার, যেমন বদরে একদিন ধরিয়ে দিয়েছিলেন বাঁধন পরা এক মানুষ?"
          }
        ]
      }
    ]
  },
  "8:9": {
    "sections": [
      {
        "h": {
          "en": "Asking at the Hinge of Badr",
          "bn": "বদরের মোড়ে দাঁড়িয়ে চাওয়া"
        },
        "p": [
          {
            "en": "Al-Anfal opens its account of Badr by admitting what the believers wanted. 8:5 and 8:6 describe a party of them unwilling to march, as though driven towards death, and 8:7 says they wished the unarmed group would be theirs, while Allah willed to establish the truth by His words and cut off the root of the disbelievers. 8:8 names the purpose: to establish the truth and abolish falsehood. Then 8:9 turns from what they wanted to what they did once the armies faced each other. They asked.",
            "bn": "বদরের বিবরণ শুরু করতে গিয়ে সূরা আনফাল প্রথমেই মেনে নেয়, মু'মিনরা আসলে কী চেয়েছিল। ৮:৫ ও ৮:৬ আয়াতে আছে, তাদের একদল বের হতে রাজি ছিল না। যেন তাদের মৃত্যুর দিকে তাড়িয়ে নেওয়া হচ্ছে। ৮:৭ বলে, তারা চেয়েছিল নিরস্ত্র দলটাই তাদের ভাগে আসুক। অথচ আল্লাহ চাইছিলেন তাঁর বাণী দিয়ে সত্যকে প্রতিষ্ঠা করতে আর কাফিরদের মূল কেটে দিতে। ৮:৮ উদ্দেশ্যটা স্পষ্ট করে: সত্যকে সত্য প্রমাণ করা, মিথ্যাকে মিথ্যা। এরপর ৮:৯ তাদের চাওয়া থেকে চোখ ফেরায় তাদের কাজের দিকে, দুই বাহিনী মুখোমুখি হওয়ার পর তারা যা করেছিল। তারা চেয়েছিল, আল্লাহর কাছে।"
          },
          {
            "en": "At-Tabari reads the link through the grammar. For him idh, when, is attached to yubtil in 8:8: Allah abolishes falsehood at the time you were seeking help from your Lord. The cry for help is then the very moment the promise of 8:7 was being kept. As-Sa'di and al-Muyassar read idh as a call to remember: recall Allah's favour on you on the day of Badr, when the meeting with your enemy drew near. Either way, the asking sits at the hinge of the story.",
            "bn": "তাবারী যোগসূত্রটা খোঁজেন ব্যাকরণে। তাঁর মতে ইয, অর্থাৎ যখন, শব্দটি ৮:৮ আয়াতের ইউবতিল ক্রিয়ার সঙ্গে যুক্ত। মানে দাঁড়ায়: তোমরা যখন তোমাদের রবের কাছে সাহায্য চাইছিলে, ঠিক তখনই আল্লাহ মিথ্যাকে মিথ্যা করে দিচ্ছিলেন। তাহলে সাহায্যের ফরিয়াদটাই সেই মুহূর্ত, যখন ৮:৭ আয়াতের প্রতিশ্রুতি পূরণ হচ্ছিল। সা'দী আর মুয়াসসার ইযকে পড়েন স্মরণ করার আহ্বান হিসেবে: বদরের দিন তোমাদের উপর আল্লাহর অনুগ্রহের কথা মনে করো, যখন শত্রুর সঙ্গে মোকাবিলা ঘনিয়ে এসেছিল। যেভাবেই পড়ুন, চাওয়াটাই কাহিনির মোড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Tastaghithun: Calling for Rescue",
          "bn": "তাসতাগীসূন: উদ্ধারের ফরিয়াদ"
        },
        "p": [
          {
            "en": "Tastaghithuna comes from the root gh-w-th, rescue. Al-Qurtubi, citing the lexicographer al-Jawhari, defines istighatha as seeking ghawth and victory, and gives the cry the word grows from: a man in trouble calls out wa-ghawthah, help! At-Tabari explains it as seeking Allah's protection from the enemy and calling on Him for victory over them, and al-Baghawi uses almost the same words. As-Sa'di adds the moment: as the meeting with the enemy drew near, they called on their Lord and asked Him to aid them and grant them victory.",
            "bn": "তাসতাগীসূন শব্দের মূল গ-ও-স, যার অর্থ উদ্ধার। কুরতুবী অভিধানকার জাওহারীর বরাতে ইস্তিগাসার সংজ্ঞা দেন: গাওস আর বিজয় চাওয়া। শব্দটা যে ডাক থেকে এসেছে, সেটাও তিনি দেখান। বিপদে পড়া মানুষ চিৎকার করে বলে, ওয়া গাওসাহ, কে আছ বাঁচাও! তাবারীর ব্যাখ্যায় এর মানে শত্রুর হাত থেকে আল্লাহর আশ্রয় চাওয়া আর তাদের বিরুদ্ধে বিজয়ের জন্য তাঁকে ডাকা। বাগাভীও প্রায় একই কথা বলেন। সা'দী সময়টা যোগ করেন। শত্রুর সঙ্গে দেখা হওয়ার ক্ষণ যখন কাছে এসে গেল, তখন তারা রবকে ডাকল, তাঁর কাছে সাহায্য আর বিজয় চাইল।"
          },
          {
            "en": "The verb of asking is imperfect, you were seeking help, and the verb of answering is past, fa-stajaba, and He answered. The fa that joins them sets the answer straight after the asking. At-Tabari glosses it plainly: He answered your prayer. As-Sa'di notes that the answer was more than one thing: Allah rescued them by several means, and the first of them was that He reinforced them with a thousand angels. 8:11 goes on to name drowsiness and rain. The angels head a longer list of rescue.",
            "bn": "চাওয়ার ক্রিয়াটি চলমান অতীতে: তোমরা সাহায্য চাইছিলে। আর সাড়া দেওয়ার ক্রিয়াটি সাধারণ অতীতে: ফাস্তাজাবা, তিনি সাড়া দিলেন। দুটোকে জুড়েছে যে ফা অক্ষর, সেটা সাড়াকে বসিয়ে দেয় চাওয়ার ঠিক পরেই। তাবারী সোজা কথায় ব্যাখ্যা করেন: তিনি তোমাদের দোয়া কবুল করলেন। সা'দী খেয়াল করিয়ে দেন, সাড়া একটিমাত্র জিনিসে সীমিত ছিল না। আল্লাহ কয়েকভাবে তাদের উদ্ধার করেছিলেন, আর তার প্রথমটি হলো এক হাজার ফেরেশতা দিয়ে সাহায্য। ৮:১১ আয়াত এরপর তন্দ্রা আর বৃষ্টির কথা বলে। উদ্ধারের এক লম্বা তালিকার শুরুতে আছেন ফেরেশতারা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Voice, a Plural Verb",
          "bn": "এক কণ্ঠ, বহুবচনের ক্রিয়া"
        },
        "p": [
          {
            "en": "Who was asking? The verb is plural, yet the reports at-Tabari gathers centre on one person. Ibn Jurayj says the words refer to the prayer of the Prophet ﷺ, and as-Suddi describes him turning to Allah, calling on Him and asking Him for help and victory, after which Allah sent down the angels. Ibn Kathir records the same reading, that the verse concerns the Prophet's ﷺ prayer, from Ibn Abbas (RA) through two chains, and from Yazid ibn Yuthay'.",
            "bn": "চাইছিল কে? ক্রিয়াটি বহুবচন, অথচ তাবারী যে বর্ণনাগুলো জড়ো করেন, সেগুলো ঘুরে আসে একজন মানুষকে ঘিরেই। ইবন জুরাইজ বলেন, কথাটি নবী ﷺ-এর দোয়া সম্পর্কে। সুদ্দীর বর্ণনায় তিনি আল্লাহর দিকে ফিরলেন, তাঁকে ডাকলেন, তাঁর কাছে সাহায্য ও বিজয় চাইলেন, তারপর আল্লাহ ফেরেশতা নাযিল করলেন। আয়াতটি নবী ﷺ-এর দোয়া নিয়ে, এই ব্যাখ্যাই ইবন কাসীর আনেন ইবন আব্বাস (রাঃ) থেকে দুটি সূত্রে, আর ইয়াযীদ ইবন ইউসাই' থেকেও।"
          },
          {
            "en": "Ibn Ishaq, in at-Tabari, keeps the plural: you were seeking help by your prayer, when they looked at the number of their enemy and the fewness of their own; and He answered you through the prayer of the Messenger of Allah ﷺ and your prayer with him. Ma'arif al-Qur'an says the appeal came from the Prophet ﷺ, but the Companions around him were saying amin, so the cry is attributed to the whole group. One man's prayer, joined by others, became the prayer of an army.",
            "bn": "তাবারীর বর্ণনায় ইবন ইসহাক বহুবচনটাই ধরে রাখেন: তোমরা দোয়ার মাধ্যমে সাহায্য চাইছিলে, যখন তারা দেখল শত্রু অনেক আর নিজেরা অল্প। আর আল্লাহ সাড়া দিলেন রাসূলুল্লাহ ﷺ-এর দোয়ার মাধ্যমে, সঙ্গে তোমাদের দোয়ার মাধ্যমেও। মাআরিফুল কুরআন বলে, ফরিয়াদটা আসলে করছিলেন নবী ﷺ, কিন্তু আশপাশের সাহাবীরা বলছিলেন আমীন। তাই ডাকটাকে পুরো দলের ডাক বলা হয়েছে। একজনের দোয়া, অন্যদের আমীনে মিশে, হয়ে উঠল গোটা বাহিনীর দোয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Until His Cloak Slipped",
          "bn": "কাঁধ থেকে চাদর খসে পড়া পর্যন্ত"
        },
        "p": [
          {
            "en": "Sahih Muslim 1763 preserves the scene through Ibn Abbas (RA) from Umar ibn al-Khattab (RA). On the day of Badr the Messenger of Allah ﷺ looked at the idolaters, who were a thousand, and at his companions, who were 319. He faced the qiblah, stretched out his hands and began calling aloud on his Lord: 'O Allah, fulfil for me what You promised me. O Allah, bring what You promised me. O Allah, if this band of the people of Islam perishes, You will not be worshipped on the earth.'",
            "bn": "সহীহ মুসলিম ১৭৬৩ দৃশ্যটি ধরে রেখেছে ইবন আব্বাস (রাঃ)-এর মাধ্যমে, উমর ইবনুল খাত্তাব (রাঃ) থেকে। বদরের দিন রাসূলুল্লাহ ﷺ মুশরিকদের দিকে তাকালেন, তারা এক হাজার। তারপর তাকালেন নিজের সাহাবীদের দিকে, তাঁরা ৩১৯ জন। তিনি কিবলামুখী হলেন, দুই হাত প্রসারিত করলেন, আর উচ্চস্বরে রবকে ডাকতে লাগলেন: 'হে আল্লাহ, আমাকে যে প্রতিশ্রুতি দিয়েছেন তা পূরণ করুন। হে আল্লাহ, আমাকে যার প্রতিশ্রুতি দিয়েছেন তা দিন। হে আল্লাহ, ইসলামের অনুসারীদের এই ছোট্ট দলটি যদি ধ্বংস হয়ে যায়, তাহলে পৃথিবীতে আপনার ইবাদত করা হবে না।'"
          },
          {
            "en": "He kept calling, hands stretched out and face to the qiblah, until his cloak fell from his shoulders. Abu Bakr (RA) came, took the cloak, put it back on his shoulders and held him from behind, saying: 'Prophet of Allah, this appeal of yours to your Lord is enough, for He will fulfil for you what He promised you.' Then Allah revealed this verse, and reinforced him with angels. The report goes on to a Muslim who heard a whip crack above him, which the Prophet ﷺ called help from the third heaven.",
            "bn": "তিনি ডাকতেই থাকলেন, হাত প্রসারিত, মুখ কিবলার দিকে, শেষে তাঁর কাঁধ থেকে চাদর খসে পড়ল। আবু বকর (রাঃ) এসে চাদরটা তুলে আবার তাঁর কাঁধে রাখলেন, তারপর পেছন থেকে তাঁকে জড়িয়ে ধরে বললেন: 'হে আল্লাহর নবী, রবের কাছে আপনার এই মিনতিই যথেষ্ট। তিনি আপনাকে দেওয়া প্রতিশ্রুতি অবশ্যই পূরণ করবেন।' তখন আল্লাহ এই আয়াত নাযিল করলেন, আর ফেরেশতা দিয়ে তাঁকে সাহায্য করলেন। বর্ণনাটি আরও এগোয়। এক মুসলিম মাথার উপরে চাবুকের শব্দ শুনেছিলেন, আর নবী ﷺ সেটাকে বলেছিলেন তৃতীয় আসমানের সাহায্য।"
          },
          {
            "en": "Al-Bukhari has a shorter report from Ibn Abbas (RA), Sahih al-Bukhari 3953: on the day of Badr the Prophet ﷺ said, 'O Allah, I ask You by Your covenant and Your promise. O Allah, if You will, You will not be worshipped.' Abu Bakr took his hand and said, 'Enough.' He went out saying: the gathering will be routed and they will turn their backs (54:45). The asking did not keep him from the field; he walked out of it reciting a promise.",
            "bn": "বুখারীতে ইবন আব্বাস (রাঃ) থেকে আরও সংক্ষিপ্ত একটি বর্ণনা আছে, সহীহ বুখারী ৩৯৫৩। বদরের দিন নবী ﷺ বললেন: 'হে আল্লাহ, আমি আপনাকে আপনার অঙ্গীকার আর প্রতিশ্রুতির দোহাই দিচ্ছি। হে আল্লাহ, আপনি চাইলে আপনার ইবাদত আর হবে না।' আবু বকর (রাঃ) তাঁর হাত ধরে বললেন, 'যথেষ্ট হয়েছে।' তিনি বেরিয়ে এলেন এই কথা বলতে বলতে: এই দল শিগগিরই পরাজিত হবে আর পৃষ্ঠ প্রদর্শন করবে (৫৪:৪৫)। দোয়া তাঁকে ময়দান থেকে দূরে রাখেনি। দোয়া শেষে তিনি এক প্রতিশ্রুতি পড়তে পড়তে বেরিয়ে এলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Murdifin or Murdafin",
          "bn": "মুরদিফীন, না মুরদাফীন"
        },
        "p": [
          {
            "en": "The verse's last word is read two ways. At-Tabari reports that the general body of Medinan readers read murdafin, with the dal vowelled a, while some Makkans and most readers of Kufa and Basra read murdifin, with i. Al-Qurtubi names Nafi' for murdafin and says the rest read murdifin; al-Baghawi names the people of Madinah and Ya'qub. With i, the angels do the following; with a, they are made to follow.",
            "bn": "আয়াতের শেষ শব্দটি দুইভাবে পড়া হয়। তাবারী জানান, মদীনার কারীদের বেশিরভাগ পড়েছেন মুরদাফীন, দালে যবর দিয়ে। আর মক্কার কয়েকজন এবং কূফা ও বসরার অধিকাংশ কারী পড়েছেন মুরদিফীন, দালে যের দিয়ে। কুরতুবী মুরদাফীন কিরাআতের জন্য নাফি'-র নাম নেন, আর বলেন বাকিরা পড়েছেন মুরদিফীন। বাগাভী নাম নেন মদীনাবাসী ও ইয়াকুবের। যের দিয়ে পড়লে ফেরেশতারা নিজেরাই একের পর এক আসছেন, আর যবর দিয়ে পড়লে তাঁদের পরপর পাঠানো হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi gives both senses. Murdifin means the angels came in succession, one company after another, and he remarks that this is more awe-inspiring to the eye. Murdafin can mean that the people who fought at Badr were followed up with a thousand angels sent down to help them against the disbelievers. Some, he adds, make the word describe the believers being reinforced rather than the angels, and he calls this the view of Mujahid. Al-Baghawi reads murdafin the same way: Allah followed up the Muslims with the angels and brought them as reinforcement.",
            "bn": "কুরতুবী দুটো অর্থই দেন। মুরদিফীন মানে ফেরেশতারা একটানা এসেছিলেন, এক দলের পর আরেক দল। তিনি মন্তব্য করেন, চোখে এটা বেশি ভয় জাগানো দৃশ্য। মুরদাফীনের অর্থ হতে পারে, বদরে যাঁরা লড়েছিলেন, কাফিরদের বিরুদ্ধে তাঁদের সাহায্যে পরপর এক হাজার ফেরেশতা নামিয়ে দেওয়া হয়েছিল। তিনি আরও বলেন, কেউ কেউ শব্দটাকে ফেরেশতাদের নয়, সাহায্যপ্রাপ্ত মু'মিনদের বিশেষণ ধরেন, আর এটাকে তিনি মুজাহিদের মত বলে উল্লেখ করেন। বাগাভীও মুরদাফীনকে একইভাবে পড়েন: আল্লাহ মুসলিমদের পেছনে ফেরেশতাদের পাঠিয়ে তাঁদের সাহায্য হিসেবে এনেছিলেন।"
          },
          {
            "en": "At-Tabari prefers murdifin, with i, because the interpreters agree that the word means coming in succession, and that agreement, he says, is clear evidence for the reading. He reports an objection from a scholar of Arabic that irdaf means carrying someone behind you on a mount. He also reports others who cite an old line of verse in which the Twins ardafat the Pleiades, rising after them. He rejects the claim that murdafin means Allah followed the Muslims up with angels, since the word speaks of the angels, not the believers.",
            "bn": "তাবারী পছন্দ করেন যের দিয়ে মুরদিফীন। কারণ, মুফাসসিররা একমত যে শব্দটির অর্থ একের পর এক আসা। তাঁর মতে এই ঐকমত্যই কিরাআতটির পক্ষে স্পষ্ট দলিল। আরবি ভাষার এক বিশেষজ্ঞের আপত্তিও তিনি উল্লেখ করেন: ইরদাফ মানে বাহনে কাউকে নিজের পেছনে বসানো। আবার অন্য কয়েকজন প্রাচীন এক কবিতার পঙক্তিকে দলিল হিসেবে আনেন, সেটাও তিনি জানান। সেখানে মিথুন নক্ষত্রপুঞ্জ কৃত্তিকার পরে ওঠে, আর কবি বলেন সে কৃত্তিকাকে আরদাফাত করল। যারা বলেন মুরদাফীন মানে আল্লাহ মুসলিমদের পেছনে ফেরেশতা জুড়ে দিলেন, তাবারী সে কথা নাকচ করেন। কারণ শব্দটা ফেরেশতাদের কথা বলছে, মু'মিনদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand, Then Thousands",
          "bn": "এক হাজার, তারপর আরও হাজার"
        },
        "p": [
          {
            "en": "3:124 and 3:125 speak of 3,000 angels and then 5,000, which raises a question beside the thousand here. Ibn Kathir, on 3:124, poses it for those who place that promise at Badr, and answers that naming a thousand in al-Anfal does not exclude 3,000 or more, because murdifin means that further thousands followed after them. The two passages read alike, he says, and the apparent sense is that both concern Badr. He also records ar-Rabi' ibn Anas: Allah reinforced the Muslims with a thousand, then they became 3,000, then 5,000.",
            "bn": "৩:১২৪ ও ৩:১২৫ আয়াতে আছে ৩,০০০, তারপর ৫,০০০ ফেরেশতার কথা। এখানকার এক হাজারের পাশে রাখলে তাই প্রশ্ন জাগে। যাঁরা ওই প্রতিশ্রুতিকে বদরের সঙ্গে যুক্ত করেন, তাঁদের দিক থেকে ইবন কাসীর ৩:১২৪ আয়াতের আলোচনায় প্রশ্নটা তোলেন, আর জবাব দেন: আনফালে এক হাজারের উল্লেখ ৩,০০০ বা তার বেশিকে বাদ দেয় না। কারণ মুরদিফীন মানে তাঁদের পেছনে আরও হাজার হাজার আসছিল। তাঁর মতে দুই জায়গার বর্ণনাভঙ্গি একই রকম, আর বাহ্যিক অর্থ হলো দুটোই বদরের কথা। তিনি রবী' ইবন আনাসের কথাও আনেন: আল্লাহ মুসলিমদের প্রথমে এক হাজার দিয়ে সাহায্য করলেন, তারপর তা হলো ৩,০০০, তারপর ৫,০০০।"
          },
          {
            "en": "At 8:9 Ibn Kathir records a report from Ali (RA) that Jibril came down with a thousand angels on the Prophet's ﷺ right and Mika'il with a thousand on his left. He hedges: if its chain were sound, it would mean the thousand was followed by another like it, which is why some read murdafin, and Allah knows best. What he calls well known is the report of Ali ibn Abi Talha from Ibn Abbas (RA): a thousand angels, Jibril with five hundred on one flank and Mika'il with five hundred on the other.",
            "bn": "৮:৯ আয়াতে ইবন কাসীর আলী (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে আছে, জিবরীল (আঃ) এক হাজার ফেরেশতা নিয়ে নবী ﷺ-এর ডান দিকে নেমেছিলেন, আর মীকাঈল (আঃ) এক হাজার নিয়ে বাঁ দিকে। তবে তিনি শর্ত জুড়ে দেন: এর সনদ যদি সহীহ হতো, তবে বোঝা যেত এক হাজারের পেছনে আরেক হাজার এসেছিল। এ কারণেই কেউ কেউ মুরদাফীন পড়েছেন। আর আল্লাহই ভালো জানেন। যে বর্ণনাকে তিনি সুপরিচিত বলেন, সেটা ইবন আব্বাস (রাঃ) থেকে আলী ইবন আবী তালহার সূত্রে: ফেরেশতা মোট এক হাজার, এক পাশে পাঁচশ নিয়ে জিবরীল (আঃ), অন্য পাশে পাঁচশ নিয়ে মীকাঈল (আঃ)।"
          },
          {
            "en": "Ma'arif al-Qur'an gives another kind of reason: one angel would have been more than enough, but Allah knows that His servants are impressed by numbers, so the promise was matched to the enemy, a thousand strong, that their hearts might be at rest. Ibn Kathir reports that the commentators differ over whether 3:124 and 3:125 belong to Badr or to Uhud; that disagreement belongs with those verses and is not settled here.",
            "bn": "মাআরিফুল কুরআন ভিন্ন ধরনের এক কারণ দেখায়। একজন ফেরেশতাই যথেষ্টর চেয়ে বেশি ছিলেন। কিন্তু আল্লাহ জানেন, তাঁর বান্দারা সংখ্যা দেখে প্রভাবিত হয়। তাই প্রতিশ্রুতিটা মিলিয়ে দেওয়া হলো শত্রুর সংখ্যার সঙ্গে, তারা ছিল এক হাজার, যাতে মু'মিনদের অন্তর শান্ত হয়। ইবন কাসীর জানান, ৩:১২৪ ও ৩:১২৫ আয়াত বদরের, নাকি উহুদের, এ নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। সে আলোচনা ওই আয়াতগুলোর জায়গায়, এখানে তার মীমাংসা করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Tidings, Not the Source",
          "bn": "সুসংবাদ, উৎস নয়"
        },
        "p": [
          {
            "en": "8:10 then puts the thousand in its place: Allah made it only good tidings, and so that your hearts would be assured by it, and victory is only from Allah. Ibn Kathir, reading the two verses together, explains that Allah made the sending of the angels, and His telling the believers of it, good tidings, while He was able to give them victory without sending angels at all. The help named in 8:9 was real, and 8:10 forbids treating it as the source.",
            "bn": "এরপর ৮:১০ এক হাজারকে তার জায়গায় বসিয়ে দেয়: আল্লাহ এটাকে করেছেন শুধু সুসংবাদ, আর যাতে এতে তোমাদের অন্তর প্রশান্ত হয়। বিজয় তো কেবল আল্লাহরই কাছ থেকে। ইবন কাসীর দুই আয়াত একসঙ্গে পড়ে ব্যাখ্যা করেন, ফেরেশতা পাঠানো আর মু'মিনদের সে খবর জানানো, দুটোকেই আল্লাহ সুসংবাদ বানিয়েছেন। অথচ ফেরেশতা না পাঠিয়েও তিনি তাদের বিজয় দিতে পারতেন। ৮:৯ আয়াতে যে সাহায্যের নাম আছে, তা ছিল সত্যিকারের সাহায্য। কিন্তু ৮:১০ সেটাকে উৎস ভাবতে নিষেধ করে।"
          },
          {
            "en": "The angels who came were honoured for it. Sahih al-Bukhari 3992 reports from Rifa'a (RA), who fought at Badr, that Jibril came to the Prophet ﷺ and said, 'How do you count the people of Badr among you?' He said, 'Among the best of the Muslims,' or words to that effect. Jibril said, 'And so are those of the angels who were present at Badr.'",
            "bn": "যে ফেরেশতারা এসেছিলেন, তাঁরা এর জন্য সম্মান পেয়েছেন। সহীহ বুখারী ৩৯৯২-এ বদরযোদ্ধা রিফাআ (রাঃ) থেকে বর্ণিত: জিবরীল (আঃ) নবী ﷺ-এর কাছে এসে বললেন, 'আপনাদের মধ্যে বদরের লোকদের আপনারা কোন মর্যাদায় গণ্য করেন?' তিনি বললেন, 'শ্রেষ্ঠ মুসলিমদের মধ্যে', কিংবা এমনই কোনো কথা। জিবরীল (আঃ) বললেন, 'ফেরেশতাদের মধ্যে যাঁরা বদরে উপস্থিত ছিলেন, তাঁরাও তেমনই।'"
          },
          {
            "en": "This needs saying plainly. The verse describes one battle, fought at Badr under the Prophet's ﷺ command, and a help promised and given for that day. It licenses nothing against any living person or community, gives no one today a warrant for violence, and gives no group the right to claim that angels march on its side. What it leaves to every believer, in any place and time, is the asking.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটিমাত্র যুদ্ধের বর্ণনা দেয়, যা বদরে নবী ﷺ-এর নেতৃত্বে হয়েছিল, আর সেই দিনের জন্য প্রতিশ্রুত ও প্রদত্ত এক সাহায্যের কথা বলে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে সহিংসতার সনদ দেয় না, আর কোনো দলকে এ দাবির অধিকারও দেয় না যে ফেরেশতারা তাদের পক্ষে নেমে আসছেন। প্রতিটি মু'মিনের জন্য, যে কোনো কালে, যে কোনো জায়গায়, এ আয়াত রেখে যায় শুধু চাওয়াটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Before Everything Else",
          "bn": "সবকিছুর আগে চাওয়া"
        },
        "p": [
          {
            "en": "The order of the verse teaches by itself. The ranks had formed and the companions had marched, yet the verse recalls none of that. It recalls the asking, and then the answer. A believer facing an operation, a hearing or a debt can do every lawful thing the situation calls for and still know that the outcome lies with Allah. The preparations are part of a believer's work, and so is the cry for help; the verse names the cry first.",
            "bn": "আয়াতের ক্রম নিজেই এক শিক্ষা। সারি তৈরি হয়ে গিয়েছিল, সাহাবীরা পথ পাড়ি দিয়ে এসেছিলেন, অথচ আয়াত এসবের কিছুই মনে করায় না। মনে করায় শুধু চাওয়া, তারপর জবাব। অপারেশনের মুখোমুখি কোনো মু'মিন, কিংবা মামলার শুনানি বা ঋণের বোঝা মাথায় নিয়ে থাকা কেউ, পরিস্থিতির দাবি মেনে সব হালাল চেষ্টাই করতে পারেন। তবু তিনি জানেন, ফলাফল আল্লাহর হাতে। প্রস্তুতি মু'মিনের কাজের অংশ, ফরিয়াদও তাই। আয়াত অবশ্য ফরিয়াদের নামটাই আগে নিয়েছে।"
          },
          {
            "en": "The du'a at Badr also shows that certainty and asking are not rivals. The believers had been promised one of the two groups (8:7), yet the Prophet ﷺ asked until his cloak fell, and Abu Bakr (RA) comforted him with that very promise. A believer can ask in the same spirit, holding Allah to His own promise rather than to any claim of having earned it. And when help arrives through ordinary means, 8:10 asks that it be received as good tidings, with the heart at rest.",
            "bn": "বদরের দোয়া আরও দেখায়, নিশ্চিত বিশ্বাস আর চাওয়া পরস্পরের প্রতিদ্বন্দ্বী নয়। মু'মিনদের দুই দলের একটির প্রতিশ্রুতি দেওয়া হয়েছিল (৮:৭)। তবু নবী ﷺ এমনভাবে চাইলেন যে কাঁধের চাদর খসে পড়ল, আর আবু বকর (রাঃ) তাঁকে সান্ত্বনা দিলেন সেই প্রতিশ্রুতির কথা বলেই। একজন মু'মিনও একইভাবে চাইতে পারেন। তিনি আল্লাহকে তাঁর নিজের প্রতিশ্রুতির দোহাই দেবেন, নিজের অর্জনের দাবিতে নয়। আর সাহায্য যখন সাধারণ উপায়ের পথ ধরে আসে, ৮:১০ চায় তাকে সুসংবাদ হিসেবে গ্রহণ করা হোক, প্রশান্ত অন্তরে।"
          },
          {
            "en": "A few small practices follow. Before a hard thing, name it to Allah plainly and in your own words, as one who needs Him, before you tell anyone else about it. When others pray in fear, say amin to their prayer as readily as to your own; at Badr, one person's cry became the prayer of many. Then keep a record of the answers, so that the next time you call, you remember that He answered before.",
            "bn": "এখান থেকে কয়েকটা ছোট অভ্যাস নেওয়া যায়। কঠিন কোনো কাজের আগে, অন্য কাউকে জানানোর আগেই, নিজের ভাষায় সোজাসুজি বিষয়টা আল্লাহকে বলুন, যেমন বলে তাঁর মুখাপেক্ষী মানুষ। আর অন্যরা যখন ভয়ের মধ্যে দোয়া করে, নিজের দোয়ার মতোই তাদের দোয়াতেও আমীন বলুন। বদরে একজনের ফরিয়াদই অনেকের দোয়া হয়ে উঠেছিল। তারপর জবাবগুলোর একটা হিসাব রাখুন। পরের বার ডাকার সময় যেন মনে থাকে, তিনি আগেও সাড়া দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "8:11": {
    "sections": [
      {
        "h": {
          "en": "Between the Angels and the Order",
          "bn": "ফেরেশতা আর হুকুমের মাঝখানে"
        },
        "p": [
          {
            "en": "Surah al-Anfal is Madinan and came down about the battle at Badr, in Ramadan of the second year after the Hijra. The surah opens on a dispute about the spoils, 8:1, and then defines the believers in 8:2-4 before settling who gets what. From 8:5 it turns back to the march out. So the recital that 8:11 belongs to is addressed to people who had just been quarrelling over what they had gained.",
            "bn": "সূরা আল-আনফাল মাদানী, আর নেমেছে বদরের যুদ্ধ নিয়ে, হিজরতের দ্বিতীয় বছরের রমজানে। সূরা শুরু হয় যুদ্ধলব্ধ সম্পদ নিয়ে মতবিরোধ দিয়ে, ৮:১ আয়াতে; এরপর কে কী পাবে সে হিসাব করার আগে ৮:২-৪ আয়াত মু'মিন কারা তা ঠিক করে দেয়। ৮:৫ থেকে আবার ফেরে বেরিয়ে পড়ার ঘটনায়। তাই ৮:১১ যে বর্ণনার অংশ, তা এমন লোকদের উদ্দেশ্যে বলা, যারা সদ্য নিজেদের প্রাপ্তি নিয়ে ঝগড়া করছিল।"
          },
          {
            "en": "The immediate neighbours matter. 8:9 recalls them calling on their Lord for help and the answer that a thousand angels would be sent, one following another. 8:10 says the reinforcement was only good tidings and a means of settling their hearts, and that victory comes from nowhere but Allah. 8:11 continues the same chain of idh clauses, remember when, with a help of a completely different kind. Then 8:12 returns to the angels and the command given to them.",
            "bn": "পাশের আয়াতগুলো গুরুত্বপূর্ণ। ৮:৯ স্মরণ করায় যে তারা প্রতিপালকের কাছে সাহায্য চাইছিল, আর জবাব এল এক হাজার ফেরেশতা পাঠানোর, যারা পর পর আসবে। ৮:১০ বলে, এ সাহায্য ছিল কেবল সুসংবাদ আর দিল শান্ত করার উপায়, আর জয় আল্লাহ ছাড়া কোথাও থেকে আসে না। ৮:১১ একই ইয 'স্মরণ কর' ধারায় চলতে থাকে, তবে একেবারে অন্য ধরনের সাহায্য নিয়ে। এরপর ৮:১২ আবার ফেরেশতাদের কথায় ফেরে আর তাঁদের দেওয়া হুকুম শোনায়।"
          },
          {
            "en": "The occasion is established rather than guessed. The tafsir and the sirah agree that the verse describes the night before the fighting. al-Qurtubi transmits from az-Zajjaj that the rain fell on the night of Badr, named there as the seventeenth of Ramadan, until the valleys ran; and he reports the further view that these events happened before the Muslims reached Badr itself, calling that more correct and crediting it to what Ibn Ishaq recorded in his Sirah.",
            "bn": "শানে নুযূল এখানে অনুমান নয়, প্রমাণিত। তাফসীর আর সীরাত একমত যে আয়াতটি যুদ্ধের আগের রাতের বর্ণনা। কুরতুবী যাজ্জাজ থেকে আনেন যে বৃষ্টি নেমেছিল বদরের রাতে, সেখানে সে রাতকে রমজানের সতেরো তারিখ বলা হয়েছে, আর বৃষ্টি এমন হয়েছিল যে উপত্যকা দিয়ে পানি বয়ে গিয়েছিল। তিনি আরেকটি মতও জানান, এ ঘটনাগুলো ঘটেছিল মুসলিমরা বদরে পৌঁছার আগেই; এ মতকেই তিনি বেশি সঠিক বলেন আর ইবনু ইসহাকের সীরাতের বর্ণনার সাথে মেলান।"
          }
        ]
      },
      {
        "h": {
          "en": "Nu'as, Amanah, Rijz",
          "bn": "নু'আস, আমানাহ, রিজয"
        },
        "p": [
          {
            "en": "The word for the sleep is nu'as, the first heaviness that comes over the eyes, not nawm, full sleep. It is described as amanatan minhu, a security from Him. at-Tabari glosses the phrase as a safety from Allah for you, that your enemy should not overcome you, and adds a general remark: drowsiness in war is a security from Allah. al-Qurtubi puts it from the other side, saying that nu'as is the condition of one who is safe and not afraid.",
            "bn": "ঘুমের জন্য ব্যবহৃত শব্দ নু'আস, অর্থাৎ চোখে নেমে আসা প্রথম ভার, পুরো ঘুম বোঝানো নাওম নয়। এটাকে বলা হয়েছে আমানাতাম মিনহু, তাঁর কাছ থেকে আসা নিরাপত্তা। তাবারীর ব্যাখ্যা, এ হল আল্লাহর কাছ থেকে তোমাদের জন্য নিরাপত্তা, যাতে শত্রু তোমাদের উপর জয়ী না হয়; আর তিনি একটা সাধারণ কথাও যোগ করেন, যুদ্ধের মধ্যে তন্দ্রা আল্লাহর কাছ থেকে আসা নিরাপত্তা। কুরতুবী কথাটা অন্য দিক থেকে বলেন, নু'আস হল সেই লোকের অবস্থা যে নিরাপদ আর ভয় পাচ্ছে না।"
          },
          {
            "en": "The verb has recognised variant readings, and both commentators reason about them the same way. The Madinans read yughshikum, the Kufans yughashshikum with the doubled shin, and some readers of Makkah and Basra read yaghshakum an-nu'asu, with the drowsiness as the subject. at-Tabari prefers the Kufan form because every reader agrees that and He sent down upon you water is Allah's own act, so the verb coupled to it should be Allah's act too and the sentence run evenly.",
            "bn": "ক্রিয়াপদটির স্বীকৃত কিরাআতভেদ আছে, আর দুই মুফাসসিরই সেগুলো নিয়ে একই ধরনের যুক্তি দেন। মাদীনাবাসীরা পড়েন ইউগশীকুম, কূফাবাসীরা শীন অক্ষরে তাশদীদ দিয়ে ইউগাশশীকুম, আর মাক্কা ও বাসরার কিছু কারী পড়েন ইয়াগশাকুমুন নু'আসু, যেখানে তন্দ্রাই কর্তা। তাবারী কূফী পাঠটি বেছে নেন, কারণ 'আর তিনি তোমাদের উপর পানি নামালেন' অংশটি আল্লাহরই কাজ, এ নিয়ে সব কারী একমত; তাই তার সাথে জোড়া ক্রিয়াপদটিও আল্লাহর কাজ হওয়াই উচিত, যাতে বাক্য একই তালে চলে।"
          },
          {
            "en": "al-Qurtubi calls the Madinan reading a good one on exactly that ground, that the act should be attributed to Allah because what follows is and He sends down upon you, and he cites Makki as choosing the doubled form for the same reason. The disagreement is about vocalisation; the reasoning on both sides is identical, and it puts the sleep firmly in the hand of the One who sent the rain.",
            "bn": "কুরতুবী মাদীনী পাঠটিকে উত্তম বলেন ঠিক এই কারণেই, যে কাজটি আল্লাহর দিকেই সম্বন্ধ করা উচিত, কারণ পরেই আসছে 'আর তিনি তোমাদের উপর নামান'; আর তিনি জানান, মাক্কী একই কারণে তাশদীদযুক্ত রূপটি বেছেছেন। মতভেদটা কেবল হরকত নিয়ে; দুই পক্ষের যুক্তি অবিকল একই, আর সে যুক্তি ঘুমটাকেও সেই সত্তার হাতেই তুলে দেয়, যিনি বৃষ্টি পাঠিয়েছেন।"
          },
          {
            "en": "Then rijz ash-shaytan. The word rijz carries filth, punishment and agitation together, and the two app translations reach for different halves of it, the English for the evil suggestions of Satan and the Bengali for satanic defilement. Both senses are in the tafsir, because the rain both washed them and silenced a whisper. After that comes liyarbita ala qulubikum, from rabt, to tie something fast; as-Sa'di says it means He steadies the hearts, since the firmness of the heart is the root of the firmness of the body.",
            "bn": "এরপর আসে রিজযুশ শায়তান। রিজয শব্দটি একসাথে বহন করে নাপাকি, শাস্তি আর অস্থিরতা; আর অ্যাপের দুই অনুবাদ এর দুই দিক ধরেছে, ইংরেজিটি শয়তানের কুমন্ত্রণা আর বাংলাটি শয়তানী পংকিলতা। দুটো অর্থই তাফসীরে আছে, কারণ বৃষ্টি তাদের ধুয়েও দিয়েছে আর একটা কুমন্ত্রণাও থামিয়ে দিয়েছে। তারপর আসে লিইয়ারবিতা আলা কুলূবিকুম, রাবত মূল থেকে, যার অর্থ শক্ত করে বেঁধে দেওয়া; সা'দী বলেন এর মানে তিনি দিলগুলো মজবুত করে দেন, কারণ দিলের দৃঢ়তাই শরীরের দৃঢ়তার গোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Came First, Sleep or Rain",
          "bn": "আগে তন্দ্রা নাকি বৃষ্টি"
        },
        "p": [
          {
            "en": "al-Qurtubi records a genuine disagreement about the order of the two gifts and does not force it shut. The apparent sense of the Quran, he says, indicates that the drowsiness came before the rain, since the verse mentions it first. But Ibn Abi Najih held that the rain came before the drowsiness. Nothing in the verse settles it, and al-Qurtubi leaves both on the page, which is how a careful commentator handles a detail that the wording does not decide.",
            "bn": "দুই দানের ক্রম নিয়ে কুরতুবী সত্যিকারের একটা মতভেদ লিখে রাখেন, আর জোর করে তা মিটিয়ে দেন না। তিনি বলেন, কুরআনের বাহ্যিক ভাষা বলছে তন্দ্রা এসেছিল বৃষ্টির আগে, কারণ আয়াত আগে তারই উল্লেখ করে। কিন্তু ইবনু আবী নাজীহের মত ছিল, বৃষ্টি এসেছিল তন্দ্রার আগে। আয়াতের ভাষায় বিষয়টা মীমাংসা হয় না, আর কুরতুবী দুটো মতই রেখে দেন। শব্দে যা মীমাংসা হয় না, সতর্ক মুফাসসির তা এভাবেই সামলান।"
          },
          {
            "en": "al-Qurtubi also quotes al-Mawardi on why sleep was a favour that night, and he gives two aspects of it. The first is that rest strengthened them for the fighting the next day. The second is that it made them safe by taking dread out of their hearts, for as the saying goes, safety puts a man to sleep and fear keeps him awake. A third view that al-Qurtubi mentions is that the drowsiness came over them at the moment the two lines met, as at Uhud.",
            "bn": "সেই রাতে ঘুম কেন অনুগ্রহ ছিল, তা নিয়ে কুরতুবী মাওয়ারদীর কথাও তুলে আনেন, আর দুটি দিক দেখান। প্রথম দিক, বিশ্রাম তাদের পরদিনের লড়াইয়ের জন্য শক্তি জুগিয়েছে। দ্বিতীয় দিক, ঘুম তাদের দিল থেকে আতঙ্ক সরিয়ে নিরাপদ করেছে; কথায় আছে, নিরাপত্তা ঘুম আনে আর ভয় জাগিয়ে রাখে। কুরতুবী তৃতীয় একটা মতও উল্লেখ করেন, তন্দ্রা তাদের উপর নেমেছিল দুই সারি মুখোমুখি হওয়ার মুহূর্তে, যেমন উহুদের দিন হয়েছিল।"
          },
          {
            "en": "at-Tabari explains the water with the same care. It was rain Allah sent down that the believers might purify themselves for their prayer, because they had risen that morning in a state of major impurity with no water. Satan had whispered to them about exactly that and left them grieving, and Allah took it away from their hearts with the rain. That, at-Tabari says, is His binding of their hearts; and the feet held because the sand they had met the enemy on was soft, and the rain packed it so that feet no longer sank.",
            "bn": "পানির ব্যাখ্যায় তাবারী একই সতর্কতা রাখেন। এ ছিল আল্লাহর নামানো বৃষ্টি, যাতে মু'মিনরা নামাজের জন্য পাক হতে পারে; কারণ সেদিন সকালে তারা জেগেছিল বড় নাপাকির অবস্থায়, আর পানি ছিল না। শয়তান ঠিক এ কথাটাই তাদের কানে দিয়েছিল আর তাদের মন ভারী করে রেখেছিল, আর আল্লাহ বৃষ্টি দিয়ে তা তাদের দিল থেকে সরিয়ে দিলেন। তাবারীর ভাষায় এটাই তাদের দিল বেঁধে দেওয়া; আর পা টিকে গিয়েছিল কারণ শত্রুর মুখোমুখি হওয়া জায়গাটার বালু ছিল নরম, আর বৃষ্টি তা চেপে দিয়েছিল, ফলে পা আর দেবে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night Under the Trees",
          "bn": "গাছের নিচে সেই রাত"
        },
        "p": [
          {
            "en": "at-Tabari transmits the scene from Ali (RA), through Abu Ishaq from Harithah. A light rain fell on us in the night, he said, meaning the night whose morning was Badr, so we went under the trees and the shields to shelter from it. And the Messenger of Allah ﷺ spent the night calling on his Lord: O Allah, if You destroy this band, You will not be worshipped on the earth. When the dawn rose he called out, the prayer, servants of Allah, and the people came out from under the trees and the shields, and he ﷺ prayed with us and urged them to the fighting.",
            "bn": "তাবারী দৃশ্যটি এনেছেন আলী (রাঃ) থেকে, আবূ ইসহাক হারিসা থেকে যেভাবে বর্ণনা করেছেন। তিনি বলেন, রাতে আমাদের উপর হালকা বৃষ্টি পড়ল, অর্থাৎ যে রাতের সকালেই ছিল বদর; তাই আমরা বৃষ্টি থেকে বাঁচতে গাছ আর ঢালের নিচে গিয়ে বসলাম। আর আল্লাহর রাসূল ﷺ সারা রাত তাঁর প্রতিপালককে ডেকে কাটালেন: হে আল্লাহ, আপনি যদি এ দলটিকে ধ্বংস করে দেন, তবে যমীনে আপনার ইবাদাত করা হবে না। ভোর হতেই তিনি ডাক দিলেন, নামাজ, হে আল্লাহর বান্দারা; লোকেরা গাছ আর ঢালের নিচ থেকে বেরিয়ে এল, আর তিনি ﷺ আমাদের নিয়ে নামাজ পড়লেন আর যুদ্ধে উৎসাহ দিলেন।"
          },
          {
            "en": "A du'a of that day is in the Sahih with its own wording, which should not be mixed with the wording above. Sahih al-Bukhari 3953, from Ibn Abbas (RA): on the day of Badr the Prophet ﷺ said, O Allah, I appeal to You by Your covenant and Your promise; O Allah, if You will, You will not be worshipped. Abu Bakr (RA) took him by the hand and said, this is enough for you. Then he ﷺ came out saying the words of 54:45, their assembly will be defeated and they will turn their backs.",
            "bn": "সেদিনের একটি দোয়া সহীহ গ্রন্থে নিজের আলাদা শব্দে আছে, আর তা উপরের বর্ণনার শব্দের সাথে মিশিয়ে ফেলা চলবে না। সহীহ বুখারী ৩৯৫৩, ইবনু আব্বাস (রাঃ) থেকে: বদরের দিন নবী ﷺ বললেন, হে আল্লাহ, আপনার অঙ্গীকার আর আপনার ওয়াদার দোহাই দিয়ে চাইছি; হে আল্লাহ, আপনি চাইলে আপনার ইবাদাত করা হবে না। আবূ বাকর (রাঃ) তাঁর হাত ধরে বললেন, আপনার জন্য এতটুকুই যথেষ্ট। এরপর তিনি ﷺ বেরিয়ে এলেন এবং ৫৪:৪৫ আয়াতের কথা বলতে বলতে এলেন, এ দল পরাজিত হবে আর তারা পিঠ ফিরিয়ে পালাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Feet Planted in Other Battles",
          "bn": "অন্য যুদ্ধেও পা শক্ত"
        },
        "p": [
          {
            "en": "3:154 uses the very same pair of words about Uhud: then after distress He sent down upon you security in the form of drowsiness. That verse adds something 8:11 does not, that the gift reached one faction while another lay awake worrying about themselves, so the same mercy was not distributed evenly. at-Tabari records Ibn Zayd reading the drowsiness of this verse against that one, and it is worth hearing the two together.",
            "bn": "৩:১৫৪ আয়াত উহুদ নিয়ে ঠিক একই শব্দজোড়া ব্যবহার করে: এরপর দুশ্চিন্তার পর তিনি তোমাদের উপর প্রশান্তি হিসেবে তন্দ্রা নামিয়ে দিলেন। সেখানে এমন একটা কথাও আছে যা ৮:১১ আয়াতে নেই, দানটা এক দলের কাছে পৌঁছেছিল, আর অন্য দল জেগে থেকে নিজেদের নিয়ে দুশ্চিন্তায় কাটাচ্ছিল; একই রহমত সবার ভাগে সমানভাবে পড়েনি। তাবারী জানাচ্ছেন, ইবনু যায়দ এ আয়াতের তন্দ্রাকে সেই আয়াতের পাশে রেখেই পড়েছেন, আর দুটো একসাথে শোনাই ভালো।"
          },
          {
            "en": "2:250 is the prayer of Talut's soldiers as they went out: our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people. The planting of feet is asked for there and granted here, by rain. al-Qurtubi notices the link from the other end, citing a report of al-Bara ibn Azib (RA) in which the Companions at Badr were compared in number to Talut's men who crossed the river with him.",
            "bn": "২:২৫০ হল তালুতের সৈনিকদের দোয়া, বেরোনোর সময় তারা বলেছিল: হে আমাদের প্রতিপালক, আমাদের উপর ধৈর্য ঢেলে দিন, আমাদের পা মজবুত করুন আর কাফির সম্প্রদায়ের উপর আমাদের জয় দিন। পা মজবুত করার আবেদন সেখানে, আর এখানে সেটাই দেওয়া হচ্ছে, বৃষ্টি দিয়ে। কুরতুবী সম্পর্কটা অন্য প্রান্ত থেকে ধরেন, বারা ইবনু আযিব (রাঃ)-এর বর্ণনা এনে, যেখানে বদরের সাহাবীদের সংখ্যাকে তালুতের সেই লোকদের সংখ্যার সাথে মেলানো হয়েছে যারা তাঁর সাথে নদী পার হয়েছিল।"
          },
          {
            "en": "The same gift appears elsewhere under another name. 9:40 and 48:4 both speak of sakinah, tranquility sent down into the heart, once into the heart of the Prophet ﷺ in the cave and once into the hearts of the believers so that their faith would increase. 33:9 recalls a wind and unseen armies at a later siege. And 3:126 repeats 8:10 almost word for word, that the reinforcement was good tidings and a settling of hearts, and that victory is from Allah alone.",
            "bn": "একই দান অন্য নামেও অন্যত্র আসে। ৯:৪০ আর ৪৮:৪ দুটোতেই সাকীনার কথা, দিলের ভেতরে নামানো প্রশান্তি; একবার গুহায় নবী ﷺ-এর দিলে, আরেকবার মু'মিনদের দিলে, যাতে তাদের ঈমান বাড়ে। ৩৩:৯ পরের এক অবরোধে বাতাস আর অদৃশ্য বাহিনীর কথা স্মরণ করায়। আর ৩:১২৬ প্রায় হুবহু ৮:১০ আয়াতের কথাই বলে, এ সাহায্য ছিল সুসংবাদ আর দিল শান্ত করার জন্য, আর জয় কেবল আল্লাহর কাছ থেকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Mercies in a Hard Season",
          "bn": "কঠিন সময়ের ছোট রহমত"
        },
        "p": [
          {
            "en": "Notice how unimpressive the help in this verse is. A nap and a shower of rain. No wall came down and no enemy was struck; that comes a verse later. What the believers were given on the worst night of their lives so far was rest and water, and the Quran preserves both in the record of the battle as though they were the decisive thing. Much of what actually holds a person up looks like this.",
            "bn": "খেয়াল করুন, এ আয়াতের সাহায্যটা দেখতে কত সাধারণ। একটুখানি ঘুম আর এক পশলা বৃষ্টি। কোনো দেয়াল ভাঙেনি, কোনো শত্রুও আঘাত পায়নি; সে কথা আসে পরের আয়াতে। জীবনের সবচেয়ে কঠিন রাতে তাদেরকে দেওয়া হল বিশ্রাম আর পানি, আর কুরআন যুদ্ধের বিবরণে দুটোকেই এমনভাবে রেখে দিল যেন এগুলোই আসল নির্ণায়ক। মানুষকে সত্যিই যা দাঁড় করিয়ে রাখে, তার অনেকটাই এমন চেহারার।"
          },
          {
            "en": "The rain did several jobs at once, and the verse names them in order: it washed them, it took the evil of Satan from them, it bound their hearts, and it steadied their feet. One small mercy can be carrying four loads. That is worth turning into a habit at the end of a hard day: not a general thanks, but a list of what actually held you up, named one by one the way the verse names its four purposes.",
            "bn": "বৃষ্টি একসাথে কয়েকটা কাজ করেছে, আর আয়াত সেগুলো ক্রমে নাম ধরে বলে: তাদের ধুয়ে দিল, শয়তানের কুপ্রভাব সরিয়ে দিল, দিল বেঁধে দিল আর পা মজবুত করল। ছোট একটা রহমত চারটে বোঝা একসাথে বইতে পারে। কঠিন কোনো দিনের শেষে এটাকে অভ্যাসে বদলে নেওয়া যায়: ঢালাও শুকরিয়া নয়, বরং আজ সত্যিই কী আপনাকে ধরে রেখেছিল তার তালিকা, আয়াত যেভাবে চারটি উদ্দেশ্য নাম ধরে বলে সেভাবে একটা একটা করে।"
          },
          {
            "en": "The clause about the whisper is the most practical of the four. Some of what presses on a believer in a hard season is not a fact at all but a suggestion, and at Badr the suggestion attacked their standing with Allah: you claim to be His allies and here you are, praying in this state. The answer was not a debate. It was water, a wash, and a prayer at dawn. When a whisper goes for your standing, purify yourself and pray, and do not argue with it.",
            "bn": "চারটির মধ্যে কুমন্ত্রণার কথাটাই সবচেয়ে কাজের। কঠিন সময়ে মু'মিনের উপর যা চাপ দেয়, তার কিছু আসলে কোনো ঘটনাই নয়, নিছক প্ররোচনা; আর বদরে সেই প্ররোচনা হামলা করেছিল আল্লাহর সাথে তাদের সম্পর্কের উপর: দাবি কর তাঁর বন্ধু, অথচ এই অবস্থায় নামাজ পড়ছ। জবাবটা কোনো তর্ক ছিল না। জবাব ছিল পানি, গোসল আর ভোরের নামাজ। কুমন্ত্রণা যখন আপনার সম্পর্কের উপর হাত দেয়, পাক হয়ে নামাজে দাঁড়ান, তার সাথে তর্কে নামবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for Steady Feet",
          "bn": "পা মজবুত রাখার দোয়া"
        },
        "p": [
          {
            "en": "The Quran has already put this verse's content into a supplication, so the shortest route is to borrow it. 2:250: our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people. 8:11 is that request answered from an unexpected direction, and saying the words of 2:250 on a night you cannot sleep puts you in the same posture as the men who said them first.",
            "bn": "এ আয়াতের বিষয়বস্তু কুরআন আগেই একটা দোয়ায় বসিয়ে দিয়েছে, তাই সবচেয়ে সহজ পথ সেটাই ধার করা। ২:২৫০: হে আমাদের প্রতিপালক, আমাদের উপর ধৈর্য ঢেলে দিন, আমাদের পা মজবুত করুন আর কাফির সম্প্রদায়ের উপর আমাদের জয় দিন। ৮:১১ হল সেই আবেদনের জবাব, আসছে অপ্রত্যাশিত দিক থেকে। যে রাতে ঘুম আসে না, সে রাতে ২:২৫০ আয়াতের কথাগুলো বলা আপনাকে ঠিক তাঁদের অবস্থানেই দাঁড় করিয়ে দেয়, যাঁরা প্রথমে এ কথা বলেছিলেন।"
          },
          {
            "en": "Or ask for the verse's own four things in their own order, clearly as words of your own and not as a narration: O Allah, purify me, take the enemy's whisper away from me, bind my heart firm, and plant my feet. Then give me from Yourself a security that lets me sleep tonight. Four requests, and the verse has already shown that He answers them with things a person might otherwise walk past without noticing.",
            "bn": "কিংবা আয়াতের নিজের চারটি বিষয়ই নিজের ক্রমে চেয়ে নিন, আর পরিষ্কারভাবেই নিজের কথা হিসেবে, কোনো বর্ণনা হিসেবে নয়: হে আল্লাহ, আমাকে পাক করুন, শত্রুর কুমন্ত্রণা আমার থেকে সরিয়ে দিন, আমার দিল মজবুত করে বেঁধে দিন আর আমার পা শক্ত করুন। এরপর আপনার কাছ থেকে এমন নিরাপত্তা দিন, যা আজ রাতে আমাকে ঘুমাতে দেয়। চারটি আবেদন; আর আয়াত আগেই দেখিয়ে দিয়েছে যে তিনি এগুলোর জবাব দেন এমন জিনিস দিয়ে, যা মানুষ খেয়ালই না করে পাশ কাটিয়ে চলে যেতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions for a Sleepless Night",
          "bn": "নিদ্রাহীন রাতের কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "What did you get through last month on, if you list it honestly? How much of that list would you have called help at the time? And on the night before something you were dreading, did you let yourself sleep, or did you treat being awake as a form of loyalty that the Quran does not seem to ask for?",
            "bn": "গত মাসটা আপনি কী দিয়ে পার করলেন, সৎভাবে তালিকা করলে কী দাঁড়ায়? সেই তালিকার কতটুকুকে আপনি সেই সময় সাহায্য বলে ডেকেছিলেন? আর যে জিনিসটা নিয়ে আপনার ভয় ছিল, তার আগের রাতে কি নিজেকে ঘুমাতে দিয়েছিলেন, নাকি জেগে থাকাটাকেই এক ধরনের বিশ্বস্ততা ধরে নিয়েছিলেন, যা কুরআন চাইছে বলে মনে হয় না?"
          },
          {
            "en": "Which of the worries you are carrying right now would collapse if you asked whether it is a fact or a whisper? And when a whisper reaches for your standing with Allah, what do you usually do first, argue or wash and pray? The believers at Badr were handed water. What has He handed you that you have been using without calling it by its name?",
            "bn": "এখন যে দুশ্চিন্তাগুলো বয়ে বেড়াচ্ছেন, তার কোনটা ভেঙে পড়বে যদি জিজ্ঞেস করেন, এটা আসল ঘটনা নাকি কুমন্ত্রণা? আর কুমন্ত্রণা যখন আল্লাহর সাথে আপনার সম্পর্কের দিকে হাত বাড়ায়, আপনি সাধারণত আগে কী করেন, তর্ক করেন নাকি পাক হয়ে নামাজে দাঁড়ান? বদরের মু'মিনদের হাতে পানি তুলে দেওয়া হয়েছিল। তিনি আপনার হাতে কী তুলে দিয়েছেন, যা আপনি ব্যবহার করে যাচ্ছেন কিন্তু নাম ধরে ডাকেননি?"
          }
        ]
      }
    ]
  },
  "8:12": {
    "sections": [
      {
        "h": {
          "en": "A Favour Disclosed Afterwards",
          "bn": "পরে জানানো এক অনুগ্রহ"
        },
        "p": [
          {
            "en": "Idh yuhi rabbuka ila l-mala'ikati: when your Lord was inspiring the angels. Surah al-Anfal walks back through Badr moment by moment: the promise of 8:7, the cry for help and the thousand angels of 8:9, the sleep and the rain of 8:11. Here the recall turns from what the believers felt to what passed above them. The verse reports words they could not have heard, spoken by Allah to the angels, and hands them to the believers.",
            "bn": "ইয ইউহী রাব্বুকা ইলাল মালাইকাহ: যখন আপনার রব ফেরেশতাদের প্রতি ওহী পাঠাচ্ছিলেন। সূরা আনফাল বদরের দিনটিকে ফিরে দেখে মুহূর্ত ধরে ধরে। ৮:৭ আয়াতে প্রতিশ্রুতি, ৮:৯ আয়াতে সাহায্যের আকুতি আর হাজার ফেরেশতা, ৮:১১ আয়াতে তন্দ্রা আর বৃষ্টি। এবার স্মৃতি সরে যায় মুমিনদের অনুভূতি থেকে তাদের মাথার উপরে যা ঘটছিল সেদিকে। আল্লাহ ফেরেশতাদের যা বলেছিলেন, মুমিনরা তা নিজ কানে শোনার উপায় ছিল না। আয়াতটি সেই কথাই তাদের হাতে তুলে দেয়।"
          },
          {
            "en": "Ibn Kathir calls it a hidden favour that Allah made plain to them so that they would thank Him for it. He inspired the angels He had sent down to support His Prophet, His religion and the believing party, in a communication between Him and them, to make the believers firm. Al-Qurtubi asks what governs the opening idh: the verb yuthabbit at the close of 8:11, so that the feet were made firm at that very time; or li-yarbit before it; or an implied remember.",
            "bn": "ইবন কাসীর একে বলেন গোপন এক নিয়ামত, যা আল্লাহ তাদের সামনে খুলে দিয়েছেন যাতে তারা এর শোকর আদায় করে। নিজের নবী, নিজের দ্বীন আর মুমিনদের দলকে সাহায্য করতে যে ফেরেশতাদের তিনি নামিয়েছিলেন, তাদের সঙ্গে নিজের একান্ত কথায় তিনি হুকুম দিলেন মুমিনদের দৃঢ় রাখতে। কুরতুবী প্রশ্ন তোলেন, শুরুর 'ইয' শব্দটি কোন ক্রিয়ার সঙ্গে বাঁধা। হতে পারে ৮:১১ আয়াতের শেষের 'ইউসাব্বিত', অর্থাৎ ঠিক সেই সময়েই পা দৃঢ় করা হয়েছিল। হতে পারে তার আগের 'লি-ইয়ারবিত'। আবার হতে পারে উহ্য একটি 'স্মরণ করো'।"
          }
        ]
      },
      {
        "h": {
          "en": "With You, and Therefore",
          "bn": "সঙ্গে আছি, তাই"
        },
        "p": [
          {
            "en": "Anni ma'akum: I am with you. At-Tabari glosses it in a single word, I help you. Al-Baghawi says with aid and victory, al-Qurtubi with victory and help, and as-Sa'di adds support to the pair. The Muyassar, glossing the clause, has Allah tell the angels He had sent to the Muslims at Badr that He was with them, aiding them and giving them victory.",
            "bn": "আন্নী মাআকুম: আমি তোমাদের সঙ্গে আছি। তাবারী এক শব্দে এর ব্যাখ্যা দেন: আমি তোমাদের সাহায্য করব। বাগাভী বলেন, সহায়তা আর বিজয় দিয়ে সঙ্গে আছি। কুরতুবী বলেন বিজয় আর সাহায্যের কথা, আর সা'দী এ দুটির সঙ্গে জোড়েন সমর্থন। মুয়াসসারের ব্যাখ্যায় আল্লাহ বদরে মুসলিমদের সাহায্যে পাঠানো ফেরেশতাদের জানাচ্ছেন, তিনি তাদের সঙ্গে আছেন, তাদের সহায়তা করছেন, বিজয় দিচ্ছেন।"
          },
          {
            "en": "The assurance comes first and the task second, joined by fa: I am with you, so make firm those who believe. The angels are not asked to give footing to others before they have been told where their own comes from. The same shape runs on through the verse. Allah announces what He Himself will do, sa-ulqi, I will cast, and only after that comes a second fa and a second command. Whatever the verse asks of its agents rests on what Allah has first said He will do.",
            "bn": "আগে আশ্বাস, পরে দায়িত্ব, মাঝখানে 'ফা' দিয়ে জোড়া: আমি তোমাদের সঙ্গে আছি, অতএব মুমিনদের দৃঢ় রাখো। অন্যকে পায়ের ভিত দিতে বলার আগে ফেরেশতাদের জানিয়ে দেওয়া হয়, তাদের নিজেদের ভিত কোথা থেকে আসে। আয়াতের বাকি অংশেও একই গড়ন। আল্লাহ প্রথমে জানান তিনি নিজে কী করবেন: সা-উলকী, আমি ঢেলে দেব। তার পরেই আসে দ্বিতীয় 'ফা', দ্বিতীয় হুকুম। আয়াত যাদের কাছে যা চায়, তার সবটাই দাঁড়িয়ে আছে আল্লাহ আগে নিজে যা করবেন বলে ঘোষণা দিয়েছেন তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Thabbitu, Read Several Ways",
          "bn": "সাব্বিতু: নানা পাঠ"
        },
        "p": [
          {
            "en": "Fa-thabbitu lladhina amanu: so make firm those who believe. At-Tabari's own gloss is inward: strengthen their resolve and set right their intentions in fighting their enemy. Some held that the angels' firming was their presence with the believers in the fight; others, that it was their help in fighting the enemy. Ibn Ishaq, in a report at-Tabari carries, said it means back them up. Ibn Kathir repeats Ibn Ishaq and adds two further sayings: fight alongside them, and swell their numbers.",
            "bn": "ফা-সাব্বিতুল্লাযীনা আমানূ: অতএব মুমিনদের দৃঢ় রাখো। তাবারীর নিজের ব্যাখ্যা ভেতরের দিকে: তাদের মনোবল শক্ত করো, শত্রুর বিরুদ্ধে লড়াইয়ে তাদের নিয়ত ঠিক করে দাও। কারও মতে ফেরেশতাদের দৃঢ় রাখা মানে যুদ্ধে মুমিনদের সঙ্গে তাদের উপস্থিতি। কারও মতে শত্রুর সঙ্গে লড়াইয়ে তাদের সাহায্য। তাবারীর আনা এক বর্ণনায় ইবন ইসহাক বলেন, এর অর্থ তাদের পাশে দাঁড়িয়ে শক্তি জোগাও। ইবন কাসীর ইবন ইসহাকের কথা আবার আনেন, সঙ্গে আরও দুটি মত: তাদের সঙ্গে মিলে লড়ো, আর তাদের দল ভারী করো।"
          },
          {
            "en": "One report, given by at-Tabari and copied by Ibn Kathir, he says, letter for letter, has an angel come to a man among the Companions and say: I heard these people, meaning the idolaters, saying, By Allah, if they charge us we will be routed. The Muslims passed it among themselves, and their spirits grew strong; that, its tellers said, was Allah's inspiration to His angels. Al-Baghawi, from Muqatil, reads the firming as glad tidings of victory: an angel walked ahead of the rank in the form of a man, saying, Rejoice, for Allah will help you.",
            "bn": "তাবারীর আনা একটি বর্ণনা ইবন কাসীর হুবহু তুলে দেন, নিজেই সে কথা বলে। তাতে আছে, একজন ফেরেশতা সাহাবিদের একজনের কাছে এসে বলতেন: আমি এদের, মানে মুশরিকদের, বলতে শুনেছি, আল্লাহর কসম, ওরা যদি আমাদের উপর হামলা করে, আমরা ছত্রভঙ্গ হয়ে যাব। মুসলিমরা কথাটা একে অন্যকে বলাবলি করত, আর তাদের মন শক্ত হতো। বর্ণনাকারীরা বলেন, এটাই ছিল ফেরেশতাদের প্রতি আল্লাহর ওহী। বাগাভী মুকাতিলের সূত্রে দৃঢ় রাখাকে পড়েন বিজয়ের সুসংবাদ হিসেবে। একজন ফেরেশতা মানুষের রূপে কাতারের সামনে হেঁটে বলতেন: সুসংবাদ নাও, আল্লাহ তোমাদের সাহায্য করবেন।"
          },
          {
            "en": "Al-Qurtubi gathers several of these: give them news of victory, or fight with them, or be present with them without fighting. In his account the angel in a man's shape before the rank says, March on, for Allah will help you, and the Muslims took him for one of their own. He records too, as a further view, that the firming was the Prophet ﷺ telling the believers that the angels had come down as reinforcement. As-Sa'di reads it as work on the heart: cast into their hearts boldness against their enemy, and make them want jihad and its merit.",
            "bn": "কুরতুবী এর কয়েকটিকে এক জায়গায় আনেন: তাদের বিজয়ের সুসংবাদ দাও, অথবা তাদের সঙ্গে লড়ো, অথবা না লড়ে শুধু তাদের সঙ্গে হাজির থাকো। তিনিও সেই ফেরেশতার কথা বলেন, যিনি মানুষের রূপে কাতারের সামনে চলতেন আর বলতেন: এগিয়ে চলো, আল্লাহ তোমাদের সাহায্য করবেন। মুসলিমরা ভাবত, তিনি তাদেরই একজন। আরেকটি মত হিসেবে তিনি লেখেন, এই দৃঢ় রাখা ছিল নবী ﷺ-এর মুখে মুমিনদের জানানো যে ফেরেশতারা সাহায্য হয়ে নেমেছেন। সা'দী একে দেখেন অন্তরের কাজ হিসেবে: তাদের অন্তরে শত্রুর বিরুদ্ধে সাহস ঢেলে দাও, আর জিহাদ ও তার মর্যাদার প্রতি আগ্রহ জাগাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Dread as the Larger Army",
          "bn": "ভয়ই সবচেয়ে বড় বাহিনী"
        },
        "p": [
          {
            "en": "Sa-ulqi fi qulubi lladhina kafaru r-ru'b: I will cast terror into the hearts of those who disbelieved. The verb is in the first person singular; the casting is Allah's own act. At-Tabari explains: I will fill the hearts of those who disbelieved in Me with dread of you, O believers, until they flee from you. The Muyassar names intense fear, abasement and humiliation. Ibn Kathir has the same three fall on whoever opposed My command and denied My Messenger. Al-Baghawi relays 'Ata': He means fear of My allies.",
            "bn": "সা-উলকী ফী কুলূবিল্লাযীনা কাফারুর রু'ব: যারা কুফরি করেছে, তাদের অন্তরে আমি ভীতি ঢেলে দেব। এখানে আল্লাহ বলছেন 'আমি', একা নিজের কথা। ঢেলে দেওয়ার কাজটি তাঁর নিজের। তাবারী ব্যাখ্যা করেন: যারা আমাকে অস্বীকার করেছে, হে মুমিনগণ, তাদের অন্তর আমি তোমাদের ভয়ে ভরে দেব, যতক্ষণ না তারা তোমাদের সামনে থেকে পালায়। মুয়াসসার বলে তীব্র ভয়, লাঞ্ছনা আর অপমানের কথা। ইবন কাসীরের ব্যাখ্যায় এই তিনটিই নেমে আসে তাদের উপর, যারা আমার হুকুমের বিরোধিতা করেছে আর আমার রসূলকে মিথ্যা বলেছে। বাগাভী আতার কথা আনেন: এখানে উদ্দেশ্য আমার বন্ধুদের প্রতি ভয়।"
          },
          {
            "en": "As-Sa'di calls this terror the greatest army the believers had against their enemy. When Allah makes the believers firm and casts terror into the disbelievers' hearts, he says, the disbelievers cannot hold their ground, and Allah gives the believers their shoulders, that is, their backs in flight. The same words in the plural of majesty, sanulqi, stand at 3:151, after Uhud, and al-Qurtubi refers the reader to his discussion in Al 'Imran.",
            "bn": "সা'দী এই ভীতিকে বলেন শত্রুর বিরুদ্ধে মুমিনদের সবচেয়ে বড় বাহিনী। তাঁর কথায়, আল্লাহ যখন মুমিনদের দৃঢ় রাখেন আর কাফিরদের অন্তরে ভীতি ঢেলে দেন, তখন কাফিররা আর টিকে থাকতে পারে না। আল্লাহ মুমিনদের হাতে তুলে দেন তাদের কাঁধ, মানে পালানোর সময় তাদের পিঠ। প্রায় একই শব্দ, তবে 'আমরা' রূপে, 'সানুলকী', এসেছে উহুদের পরে ৩:১৫১ আয়াতে। কুরতুবী পাঠককে সূরা আলে ইমরানে তাঁর আলোচনার দিকে ফিরিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Told to Strike",
          "bn": "আঘাতের হুকুম কাকে"
        },
        "p": [
          {
            "en": "Fa-dribu fawqa l-a'naq: so strike above the necks. Al-Qurtubi says first that it is a command to the angels, then records the view that it is to the believers. Al-Baghawi gives both as reports and explains the angels' side: the command is joined to fa-thabbitu, so it continues the speech to the angels. He also relays Ibn al-Anbari, that the angels did not know how human beings are killed, so Allah taught them. As-Sa'di holds both open, adding that if the angels are meant, the verse is evidence they fought at Badr.",
            "bn": "ফাদরিবূ ফাওকাল আ'নাক: অতএব ঘাড়ের উপরে আঘাত করো। কুরতুবী প্রথমে বলেন, এটি ফেরেশতাদের প্রতি হুকুম। তারপর লেখেন আরেকটি মত, যে হুকুমটা মুমিনদের প্রতি। বাগাভী দুটিকেই বর্ণনা হিসেবে আনেন, আর ফেরেশতাদের পক্ষের যুক্তিটা খুলে বলেন। হুকুমটি 'ফা-সাব্বিতু'র সঙ্গে যুক্ত, তাই ফেরেশতাদের প্রতি কথাই এখানে চলছে। তিনি ইবনুল আনবারীর কথাও আনেন: মানুষকে কীভাবে হত্যা করা হয়, ফেরেশতারা তা জানতেন না, তাই আল্লাহ তাদের শিখিয়ে দিলেন। সা'দী দুটি পথই খোলা রাখেন। তিনি যোগ করেন, ফেরেশতারা উদ্দেশ্য হলে আয়াতটি প্রমাণ যে বদরে তারা নিজেরা লড়েছিলেন।"
          },
          {
            "en": "On the other side stands at-Tabari. His conclusion is that Allah commanded the believers, teaching them how to kill the idolaters and strike them with the sword, and he names who they were: the Companions of His Prophet ﷺ who were with him at Badr. The Muyassar writes O believers into the command itself. On this reading, the speech turns at fa-dribu from the angels to the people standing in the ranks.",
            "bn": "অন্য দিকে আছেন তাবারী। তাঁর সিদ্ধান্ত, আল্লাহ হুকুম দিয়েছিলেন মুমিনদের। মুশরিকদের কীভাবে হত্যা করতে হয়, তলোয়ারে কীভাবে আঘাত করতে হয়, তা তিনি তাদের শিখিয়ে দিচ্ছিলেন। কারা ছিলেন তারা, তাবারী তাও বলে দেন: নবী ﷺ-এর সেই সাহাবিরা, যারা বদরে তাঁর সঙ্গে ছিলেন। মুয়াসসার হুকুমের ভেতরেই 'হে মুমিনগণ' কথাটি বসিয়ে দেয়। এই পাঠে 'ফাদরিবূ' শব্দে এসে কথা ফেরেশতাদের থেকে ঘুরে যায় কাতারে দাঁড়ানো মানুষদের দিকে।"
          },
          {
            "en": "Ma'arif al-Qur'an does not choose between addressees. It reads the verse as giving the angels two duties: to strengthen the Muslims, whether by appearing, adding to their numbers and fighting beside them or by unseen influence on their hearts; and to fight the disbelievers themselves. It concludes that the angels apparently did both. One line reads an order given to angels; the other reads a lesson given to men. The words of the verse carry either, and this article does not choose.",
            "bn": "মাআরিফুল কুরআন কোনো একজন সম্বোধিতকে বেছে নেয় না। তার পাঠে আয়াতটি ফেরেশতাদের দুটি দায়িত্ব দেয়। প্রথমটি মুসলিমদের শক্তি জোগানো, হয় সামনে এসে, দল ভারী করে আর পাশে লড়ে, নয়তো অদৃশ্যভাবে তাদের অন্তরে প্রভাব ফেলে। দ্বিতীয়টি নিজেরা কাফিরদের সঙ্গে লড়াই করা। মাআরিফুল কুরআনের উপসংহার, বাহ্যত ফেরেশতারা দুটিই করেছিলেন। এক পাঠে এটি ফেরেশতাদের প্রতি আদেশ, অন্য পাঠে মানুষের প্রতি শিক্ষা। আয়াতের শব্দ দুটিই বহন করে, আর এই লেখা কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heads, Necks and Fingertips",
          "bn": "মাথা, ঘাড় আর আঙুলের ডগা"
        },
        "p": [
          {
            "en": "Fawqa l-a'naq, above the necks, divided the early authorities. 'Ikrima said it means the heads, since the head is what sits above the neck, and al-Qurtubi has Ibn Abbas (RA) say every head and skull. Those who held this, at-Tabari reports, argued that above the necks cannot simply mean the necks: if it could, a speaker might say below the necks and mean the necks too, which would turn speech upside down.",
            "bn": "ফাওকাল আ'নাক, অর্থাৎ ঘাড়ের উপরে। এর অর্থ নিয়ে পূর্বসূরিরা একমত নন। ইকরিমা বলেন, এর মানে মাথা, কারণ ঘাড়ের উপরে তো মাথাই থাকে। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, প্রতিটি মাথা ও খুলি। তাবারী জানান, এ মতের লোকেরা যুক্তি দিতেন: ঘাড়ের উপরে বলে শুধু ঘাড় বোঝানো যায় না। তা যদি যেত, তবে ঘাড়ের নিচে বলেও ঘাড় বোঝানো যেত, আর তাতে কথার অর্থই উল্টে যায়।"
          },
          {
            "en": "'Atiyya and ad-Dahhak said it means the necks themselves, with fawqa as an added word; al-Qurtubi names al-Akhfash with them, and al-Baghawi and Ibn Kathir point to 47:4, which speaks of striking the necks. A third view takes fawqa in the sense of 'ala, on the necks. Against the added-word reading, al-Qurtubi quotes Muhammad ibn Yazid: that is a mistake, since fawqa carries a meaning and cannot be redundant; the sense is that striking the faces and what is near them was made permissible. At-Tabari declines to narrow it at all.",
            "bn": "আতিয়্যা আর দাহহাক বলেন, এর মানে খোদ ঘাড়, আর 'ফাওকা' এখানে বাড়তি শব্দ। কুরতুবী তাদের সঙ্গে আখফাশের নামও নেন। বাগাভী আর ইবন কাসীর এর সমর্থনে দেখান ৪৭:৪ আয়াত, যেখানে ঘাড়ে আঘাতের কথা আছে। তৃতীয় মতে 'ফাওকা' এখানে 'আলা'র অর্থে, মানে ঘাড়ের উপর। বাড়তি শব্দের মতের বিরুদ্ধে কুরতুবী মুহাম্মাদ ইবন ইয়াযীদের কথা আনেন: এটা ভুল, কারণ 'ফাওকা' অর্থ বহন করে, তাকে বাড়তি বলা চলে না। তাঁর মতে অর্থ হলো, মুখ আর তার কাছের অংশে আঘাত করা বৈধ করা হয়েছিল। তাবারী অর্থটিকে কোনো দিকে সংকুচিত করতে রাজি নন।"
          },
          {
            "en": "In at-Tabari's words, both heads and necks are possible, and with no proof to restrict it the command covers heads, necks, hands and feet. Kulla banan he explains as the plural of bananah, the tips of the fingers and toes. Ibn Abbas, through 'Ali ibn Abi Talha, and Ibn Jurayj and ad-Dahhak said the extremities. 'Atiyya said every joint, as did ad-Dahhak in a second report; 'Ikrima and as-Suddi are reported with both. Al-Qurtubi gives a reason: strike a man's fingers and he can no longer fight, unlike a blow to other limbs.",
            "bn": "তাবারীর ভাষায়, মাথা আর ঘাড় দুটিই সম্ভব। সংকুচিত করার মতো কোনো প্রমাণ নেই বলে হুকুমে মাথা, ঘাড়, হাত আর পা সবই পড়ে। 'কুল্লা বানান' প্রসঙ্গে তিনি বলেন, বানান হলো বানানাহ শব্দের বহুবচন, অর্থাৎ হাত-পায়ের আঙুলের ডগা। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ), আর ইবন জুরাইজ ও দাহহাক বলেন, অঙ্গপ্রান্ত। আতিয়্যা বলেন প্রতিটি গিঁট, আর দাহহাকের আরেক বর্ণনাতেও তাই। ইকরিমা আর সুদ্দী থেকে দুটি কথাই এসেছে। কুরতুবী একটি কারণ দেখান: আঙুলে আঘাত লাগলে মানুষ আর লড়তে পারে না, অন্য অঙ্গে আঘাতে যা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Whip Heard Over Badr",
          "bn": "বদরের আকাশে চাবুকের শব্দ"
        },
        "p": [
          {
            "en": "Al-Baghawi cites one report through his chain to Muslim, and it stands in Sahih Muslim 1763, inside a longer narration whose opening, on the Prophet's ﷺ prayer at Badr, belongs to 8:9. Abu Zumail says Ibn Abbas (RA) told him: 'While on that day a Muslim was chasing a disbeliever who was going ahead of him, he heard over him the swishing of the whip and the voice of the rider saying: Go ahead, Haizum! He glanced at the polytheist who had (now) fallen down on his back.'",
            "bn": "বাগাভী একটি বর্ণনা আনেন নিজের সনদে, যা মুসলিম পর্যন্ত পৌঁছায়। বর্ণনাটি আছে সহীহ মুসলিম ১৭৬৩-তে, একটি দীর্ঘ হাদীসের ভেতরে, যার শুরুর অংশ বদরে নবী ﷺ-এর দোয়া নিয়ে, আর সে অংশ ৮:৯ আয়াতের প্রসঙ্গ। আবু যুমাইল বলেন, ইবন আব্বাস (রাঃ) তাঁকে বলেছেন: 'সেদিন একজন মুসলিম তার সামনে ছুটে চলা এক মুশরিকের পিছু ধাওয়া করছিলেন। হঠাৎ তিনি মাথার উপরে চাবুকের আঘাতের শব্দ আর এক ঘোড়সওয়ারের কণ্ঠ শুনলেন: এগিয়ে চলো, হাইযূম! তিনি সামনের মুশরিকের দিকে তাকিয়ে দেখলেন, সে চিত হয়ে পড়ে গেছে।' (আমাদের অনুবাদ)"
          },
          {
            "en": "The report goes on: 'When he looked at him (carefully he found that) there was a scar on his nose and his face was torn as if it had been lashed with a whip, and had turned green with its poison. An Ansari came to the Messenger of Allah (ﷺ) and related this (event) to him. He said: You have told the truth. This was the help from the third heaven. The Muslims that day (i.e. the day of the Battle of Badr) killed seventy persons and captured seventy.' Al-Baghawi places it under this verse; the narration itself names no verse.",
            "bn": "বর্ণনাটি চলতে থাকে: 'ভালো করে তাকিয়ে তিনি দেখলেন, তার নাকে দাগ পড়েছে, আর চাবুকের আঘাতের মতো তার মুখ ফেটে গেছে, পুরো জায়গাটা সবুজ হয়ে গেছে। সেই আনসারী রসূলুল্লাহ ﷺ-এর কাছে এসে ঘটনাটি জানালেন। তিনি বললেন: তুমি সত্য বলেছ। এ ছিল তৃতীয় আসমানের সাহায্য। সেদিন মুসলিমরা সত্তরজনকে হত্যা করেছিলেন আর সত্তরজনকে বন্দি করেছিলেন।' (আমাদের অনুবাদ) বাগাভী বর্ণনাটি এই আয়াতের অধীনে এনেছেন, তবে বর্ণনার ভেতরে কোনো আয়াতের নাম নেই।"
          },
          {
            "en": "Other reports here are only mentioned. Al-Baghawi gives, without a chain, accounts from two Companions who fought at Badr, Abu Dawud al-Mazini and Sahl ibn Hunayf, about enemies falling to blows no Muslim had struck, and from Abu l-Yusr on how he captured al-'Abbas (RA). At-Tabari and Ibn Kathir carry, through al-Mas'udi from al-Qasim, a saying ascribed to the Prophet ﷺ about the purpose of his mission. It names no Companion between al-Qasim and the Prophet ﷺ, it is not graded, and nothing here is built on it.",
            "bn": "এখানে আরও কিছু বর্ণনা আসে, সেগুলোর শুধু উল্লেখ থাকল। বাগাভী সনদ ছাড়াই আনেন বদরে লড়া দুই সাহাবি, আবু দাউদ আল-মাযিনী আর সাহল ইবন হুনাইফের বিবরণ, এমন শত্রুদের নিয়ে যারা কোনো মুসলিমের আঘাত ছাড়াই লুটিয়ে পড়েছিল। আবুল ইয়াসার কীভাবে আব্বাস (রাঃ)-কে বন্দি করেছিলেন, সে বিবরণও তিনি আনেন। তাবারী আর ইবন কাসীর মাসউদীর সূত্রে কাসিম থেকে এমন একটি কথা আনেন, যা নবী ﷺ-এর দিকে সম্পৃক্ত, তাঁর প্রেরণের উদ্দেশ্য নিয়ে। কাসিম আর নবী ﷺ-এর মাঝে কোনো সাহাবির নাম তাতে নেই, এর কোনো মান নির্ণয় করা হয়নি, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Inside Its Own Day",
          "bn": "সেদিনের ভেতরেই রাখা"
        },
        "p": [
          {
            "en": "The next verse gives the reason in its own words: that is because they opposed Allah and His Messenger, 8:13. As-Sa'di glosses the opposition as making war on Allah and His Messenger and coming out against them openly in enmity. At-Tabari places the command with the Companions who fought at Badr. Ma'arif al-Qur'an calls what befell the Makkan army there a small part of the punishment due to people hostile to Allah and His Messenger, with the heavier part in the Hereafter.",
            "bn": "পরের আয়াত নিজের ভাষাতেই কারণ জানায়: এর কারণ, তারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করেছিল (৮:১৩)। সা'দী এই বিরোধিতার ব্যাখ্যা দেন: আল্লাহ ও তাঁর রসূলের বিরুদ্ধে যুদ্ধ করা আর প্রকাশ্যে শত্রুতা নিয়ে তাদের মুখোমুখি দাঁড়ানো। তাবারী হুকুমটিকে রাখেন বদরে লড়া সাহাবিদের সঙ্গে। মাআরিফুল কুরআন বলে, সেখানে মক্কার বাহিনীর উপর যা নেমেছিল, তা আল্লাহ ও রসূলের শত্রুদের প্রাপ্য শাস্তির সামান্য অংশ, আর ভারী অংশটি আখিরাতে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: help given at Badr, on a day the Qur'an names, against an army that had come out to fight. It licenses nothing against any living person or community. No reader may lift the words strike above the necks out of that day and turn them on a neighbour, a stranger or a people. The questions it puts to a reader now concern where steadiness comes from, not whom to strike.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক তা-ই বর্ণনা করে, যা তার শব্দে আছে: বদরের দিনে দেওয়া সাহায্য, এমন এক দিনে যার নাম কুরআন নিজেই নিয়েছে, লড়তে বেরিয়ে আসা এক বাহিনীর বিরুদ্ধে। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। 'ঘাড়ের উপরে আঘাত করো' কথাটি সেই দিন থেকে তুলে এনে প্রতিবেশী, অচেনা কেউ বা কোনো জাতির দিকে তাক করার অধিকার কোনো পাঠকের নেই। আজকের পাঠকের সামনে এর প্রশ্ন হলো দৃঢ়তা কোথা থেকে আসে, কাকে আঘাত করতে হবে তা নয়।"
          },
          {
            "en": "What remains for the reader is the shape of the verse. The help began before anyone saw it: words passed between Allah and the angels, and the believers learned of them only when the verse came down. In the reports, steadiness reached them through others, a word in a man's ear, news passed along the rank, a figure walking ahead. A believer under strain today can ask Allah for firm footing first, look for the people He sends to give it, and pass a true word of strength further down the line.",
            "bn": "পাঠকের জন্য থেকে যায় আয়াতের গড়নটা। সাহায্য শুরু হয়েছিল কেউ তা দেখার আগেই। আল্লাহ আর ফেরেশতাদের মধ্যে কথা হয়েছিল, আর মুমিনরা তা জানলেন আয়াত নাজিল হওয়ার পরে। বর্ণনাগুলোতে দৃঢ়তা তাদের কাছে পৌঁছেছিল অন্যদের হাত ধরে: কারও কানে বলা একটি কথা, কাতারে কাতারে ছড়িয়ে পড়া একটি খবর, সামনে হেঁটে চলা একটি অবয়ব। আজ চাপের মধ্যে থাকা একজন মুমিন প্রথমে আল্লাহর কাছে পায়ের ভিত চাইতে পারেন। তারপর খুঁজে নিতে পারেন সেই মানুষদের, যাদের আল্লাহ সেই ভিত দিতে পাঠান। আর সাহসের একটি সত্য কথা পৌঁছে দিতে পারেন পাশের জনের কাছে।"
          }
        ]
      }
    ]
  },
  "8:15": {
    "sections": [
      {
        "h": {
          "en": "After the Angels Were Sent",
          "bn": "ফেরেশতা পাঠানোর পরের হুকুম"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan and came down about Badr. The verses just before this one are pure narration: 8:12 records what the Lord inspired to the angels, 8:13 gives the reason for it, and 8:14 closes that passage. Then 8:15 changes register entirely. It stops recounting and starts commanding, opening with the address to those who have believed, and 8:16 follows at once with the exception and the consequence before 8:17 returns to the account of the day.",
            "bn": "সূরা আল-আনফাল মাদানী, আর নেমেছে বদর নিয়ে। এর ঠিক আগের আয়াতগুলো নিখাদ বর্ণনা: ৮:১২ জানায় প্রতিপালক ফেরেশতাদের কী ওয়াহী করলেন, ৮:১৩ তার কারণ বলে, আর ৮:১৪ সেই অংশ শেষ করে। এরপর ৮:১৫ একেবারে সুর বদলে ফেলে। বর্ণনা থামিয়ে হুকুম শুরু হয়, আর শুরুটা হয় ঈমানদারদের সম্বোধন দিয়ে। তারপরই ৮:১৬ আসে ব্যতিক্রম আর পরিণাম নিয়ে, আর ৮:১৭ আবার সেদিনের বিবরণে ফিরে যায়।"
          },
          {
            "en": "al-Qurtubi makes a point of when the verse arrived, and it turns out to matter for the law. The majority of scholars, he reports, argued that the verse came down after the fighting, after the war had ended and the day itself had passed. That timing is part of their case that the ruling is not tied to Badr alone, and it is one of the places where a question about chronology decides a question about obligation.",
            "bn": "আয়াতটি কখন নেমেছে, কুরতুবী সে কথায় জোর দেন, আর দেখা যায় বিষয়টা ফিকহের জন্যও গুরুত্বপূর্ণ। তিনি জানান, অধিকাংশ আলিম বলেছেন আয়াতটি নেমেছে যুদ্ধ শেষ হওয়ার পর, লড়াই মিটে যাওয়ার এবং সেই দিনটা পার হয়ে যাওয়ার পর। এ সময়টাই তাঁদের যুক্তির অংশ যে হুকুমটি কেবল বদরের সাথে বাঁধা নয়। কখন নেমেছে সেই প্রশ্নই এখানে দায়িত্বের প্রশ্নটার মীমাংসা করে দেয়।"
          },
          {
            "en": "Later in the same surah the positive form of the same instruction arrives. 8:45 says that when you encounter a company, stand firm and remember Allah much, and 8:46 adds obedience and the warning that disputing will cost you your courage and your strength will depart. The existing reflection on 8:46 reads it exactly that way, tying internal quarrels to lost nerve. 8:15 states the prohibition; 8:45-46 name the means by which it is kept.",
            "bn": "একই সূরার পরের দিকে এসে একই নির্দেশের সদর্থক রূপটিও আসে। ৮:৪৫ বলে, কোনো দলের মুখোমুখি হলে অবিচল থাক আর আল্লাহকে বেশি বেশি স্মরণ কর; আর ৮:৪৬ তার সাথে যোগ করে আনুগত্য এবং এই সতর্কবাণী যে বাদানুবাদ করলে সাহস ফুরিয়ে যাবে আর শক্তি চলে যাবে। ৮:৪৬ আয়াতের উপর যে ভাবনাটি আগেই আছে, সেটিও ঠিক এভাবেই পড়ে, ঘরের ঝগড়াকে মনোবল হারানোর সাথে বেঁধে দেয়। ৮:১৫ নিষেধটা বলে; ৮:৪৫-৪৬ বলে সে নিষেধ রক্ষার উপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Zahf: Closing the Distance",
          "bn": "যাহফ: দূরত্ব কমে আসা"
        },
        "p": [
          {
            "en": "The word that fixes the situation is zahfan. al-Qurtubi traces it: az-zahf is drawing near little by little, and its original sense is dragging oneself along on the ground, after which anyone walking in war toward another came to be called zahif. At-tazahuf is two sides approaching each other. at-Tabari glosses the word the same way, as some of you advancing toward others, and defines at-tazahuf as drawing close and coming near.",
            "bn": "পরিস্থিতিটা যে শব্দ নির্দিষ্ট করে দেয়, তা হলো যাহফান। কুরতুবী শব্দটির শিকড় দেখান: যাহফ মানে অল্প অল্প করে এগিয়ে আসা, আর মূল অর্থ মাটিতে নিজেকে টেনে টেনে চলা; পরে যুদ্ধে প্রতিপক্ষের দিকে যে-ই হেঁটে এগোয়, তাকেই যাহিফ বলা হতে থাকে। তাযাহুফ মানে দুই পক্ষের পরস্পরের দিকে এগোনো। তাবারীও শব্দটির একই ব্যাখ্যা দেন, তোমাদের কেউ কারও দিকে এগিয়ে আসা, আর তাযাহুফের অর্থ বলেন কাছে আসা ও নিকটবর্তী হওয়া।"
          },
          {
            "en": "So the word narrows the verse to a moment. This is not any meeting with people who disbelieve; it is the point at which two lines are closing on one another. al-Qurtubi's own paraphrase makes it plain: when you have drawn near and come within sight of each other, do not flee from them and do not give them your backs. Take the word away and the prohibition would float free of the situation it was given for.",
            "bn": "শব্দটি তাই আয়াতটিকে এক মুহূর্তে সীমিত করে দেয়। এটা কাফিরদের সাথে যেকোনো সাক্ষাৎ নয়; এটা সেই বিন্দু, যেখানে দুই সারি পরস্পরের দিকে এগিয়ে আসছে। কুরতুবীর নিজের ব্যাখ্যাই কথাটা পরিষ্কার করে: যখন কাছাকাছি এসে গেছ আর একে অন্যকে দেখতে পাচ্ছ, তখন তাদের থেকে পালাবে না আর তাদের দিকে পিঠ দেখাবে না। শব্দটা সরিয়ে দিলে নিষেধটা তার নির্দিষ্ট অবস্থা থেকে ছুটে গিয়ে ভেসে বেড়াবে।"
          },
          {
            "en": "The object of the prohibition is chosen as carefully. al-Qurtubi quotes Ibn Atiyyah, who notes that al-adbar is the plural of dubur and that naming the back in this verse is eloquently placed, because the word is ugly for the one who flees and carries blame against him. The Quran does not merely say do not flee. It names the part of a man that would be presented, which is why the phrase still stings when it is read aloud.",
            "bn": "নিষেধে কোন শব্দ বসবে, তাও সমান যত্নে বাছা। কুরতুবী ইবনু আতিয়্যার কথা তুলে আনেন। তিনি বলেন, আল-আদবার হলো দুবুর শব্দের বহুবচন, আর এ আয়াতে পিঠের নাম নেওয়াটা ভাষার দিক থেকে একেবারে মোক্ষম জায়গায় বসেছে; কারণ শব্দটা পলাতকের জন্য লজ্জার, আর তাতে তার প্রতি তিরস্কার মিশে আছে। কুরআন শুধু 'পালিও না' বলে থেমে যায় না। পালানোর সময় মানুষ শরীরের যে অংশটা শত্রুর দিকে ফিরিয়ে দেয়, সেটারই নাম নেয়। তাই জোরে পড়লে কথাটা আজও গায়ে বিঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr Only, or Every Battle",
          "bn": "শুধু বদর, নাকি সব যুদ্ধ"
        },
        "p": [
          {
            "en": "al-Qurtubi lays out a real disagreement here and names both sides. It is reported from Abu Sa'id al-Khudri (RA) that the prohibition was specific to the day of Badr, and Nafi', al-Hasan, Qatadah, Yazid ibn Abi Habib and ad-Dahhak said the same, and Abu Hanifah held it. Their reasoning is historical: the people of Badr had no company to withdraw to, there were no other Muslims on the earth that day, and the Muslims had no band except the Prophet ﷺ himself.",
            "bn": "কুরতুবী এখানে সত্যিকারের এক মতভেদ সাজিয়ে দেন আর দুই পক্ষের নামই বলেন। আবূ সাঈদ খুদরী (রাঃ) থেকে বর্ণিত যে নিষেধটি ছিল কেবল বদরের দিনের জন্য; নাফি', হাসান, কাতাদা, ইয়াযীদ ইবনু আবী হাবীব ও দাহহাকও একই কথা বলেছেন, আর আবূ হানীফা এ মতই নিয়েছেন। তাঁদের যুক্তিটা ঐতিহাসিক: বদরের লোকদের ফিরে যাওয়ার মতো কোনো দল ছিল না, সেদিন যমীনে আর কোনো মুসলিম ছিল না, আর মুসলিমদের কোনো বাহিনীই ছিল না, ছিলেন কেবল নবী ﷺ নিজে।"
          },
          {
            "en": "Their textual argument is the word yawma'idhin, on such a day, in 8:16, which they read as pointing at Badr, and they hold that the ruling was afterwards lightened by the verse of weakness. al-Qurtubi records an objection from al-Kiya to the historical premise: there were many of the Ansar still in Madinah whom the Prophet ﷺ had not ordered out, since the people did not think there would be a battle and believed it was the caravan.",
            "bn": "তাঁদের শাব্দিক যুক্তি ৮:১৬ আয়াতের ইয়াওমায়িযিন শব্দ, অর্থাৎ 'এমন দিনে', যাকে তাঁরা বদরের দিকে ইশারা হিসেবে পড়েন; আর তাঁদের মত, পরে দুর্বলতার আয়াত এসে হুকুমটি হালকা করে দিয়েছে। কুরতুবী এ ঐতিহাসিক ভিত্তির বিরুদ্ধে কিয়ার আপত্তিটিও লিখে রাখেন: মাদীনায় আনসারদের অনেকেই তখনো রয়ে গিয়েছিলেন, যাঁদের নবী ﷺ বেরোনোর আদেশ দেননি; কারণ লোকেরা ভাবেনি যুদ্ধ হবে, তারা ধরে নিয়েছিল ব্যাপারটা বাণিজ্য কাফেলার।"
          },
          {
            "en": "The other position is reported from Ibn Abbas (RA) and, al-Qurtubi says, from the rest of the scholars: the verse stands until the Day of Resurrection, subject to the condition of numbers that Allah set out in another verse, and there is no abrogation in it at all. Their proof is the one about timing, that the verse came down after the war was over. Malik, ash-Shafi'i and most of the scholars held this, and al-Qurtubi treats the hadith of the seven destructive sins as decisive for it.",
            "bn": "অন্য মতটি বর্ণিত ইবনু আব্বাস (রাঃ) থেকে, আর কুরতুবীর ভাষায় বাকি আলিমদের থেকেও: আয়াতের হুকুম ক্বিয়ামাত পর্যন্ত বহাল, তবে সংখ্যার সেই শর্ত মেনে যা আল্লাহ অন্য আয়াতে বলে দিয়েছেন; আর এতে কোনো নাসখ নেই। তাঁদের দলিল সেই সময়ের কথাটাই, আয়াতটি নেমেছে যুদ্ধ শেষ হওয়ার পর। মালিক, শাফিঈ ও অধিকাংশ আলিম এ মতেই ছিলেন, আর কুরতুবী সাত ধ্বংসকারী গুনাহের হাদিসটিকে এ পক্ষে চূড়ান্ত দলিল ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sixth in a List of Seven",
          "bn": "সাত গুনাহের ষষ্ঠটি"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari 2766, from Abu Hurayrah (RA): the Prophet ﷺ said, avoid the seven great destructive sins. The people asked, Messenger of Allah, what are they? He said: associating others with Allah, sorcery, killing the soul Allah has forbidden except by right, consuming interest, consuming an orphan's wealth, fleeing on the day of battle, and slandering chaste believing women. Fleeing is the sixth of the seven. al-Qurtubi cites the same hadith from Sahih Muslim, also through Abu Hurayrah (RA), and calls it decisive.",
            "bn": "সহীহ বুখারী ২৭৬৬, আবূ হুরাইরা (রাঃ) থেকে: নবী ﷺ বললেন, সাতটি ধ্বংসকারী গুনাহ থেকে বেঁচে থাক। লোকেরা জিজ্ঞেস করল, হে আল্লাহর রাসূল, সেগুলো কী? তিনি বললেন: আল্লাহর সাথে শরীক করা, জাদু, আল্লাহ যে প্রাণ হত্যা হারাম করেছেন তাকে অন্যায়ভাবে হত্যা করা, সুদ খাওয়া, এতীমের মাল খাওয়া, যুদ্ধের দিনে পিঠ ফিরিয়ে পালানো, আর সচ্চরিত্রা মু'মিন নারীদের প্রতি অপবাদ দেওয়া। সাতটির মধ্যে পালানোটা ষষ্ঠ। কুরতুবী একই হাদিস সহীহ মুসলিম থেকে আনেন, আবূ হুরাইরা (রাঃ)-এর সূত্রেই, আর তাকে চূড়ান্ত দলিল বলেন।"
          },
          {
            "en": "Notice what the hadith settles and what it leaves alone. It places the act among the gravest of sins, and al-Qurtubi reports that fleeing is a destructive major sin by the apparent sense of the Quran and the agreement of most of the imams. What the hadith does not do is define the situation. 8:15 does that with one word, 8:16 supplies the two exceptions, and 8:66 sets the numbers. A ruling this heavy is the one a reader is least entitled to handle loosely.",
            "bn": "খেয়াল করুন হাদিসটি কী মীমাংসা করে আর কী ছেড়ে দেয়। হাদিসটি কাজটিকে সবচেয়ে বড় গুনাহের কাতারে বসায়, আর কুরতুবী জানান, কুরআনের বাহ্যিক অর্থ আর অধিকাংশ ইমামের একমত অনুসারে যুদ্ধ থেকে পালানো ধ্বংসকারী কবীরা গুনাহ। কিন্তু হাদিসটি অবস্থার সীমা বেঁধে দেয় না। সেটা ৮:১৫ করে একটি শব্দ দিয়ে, ৮:১৬ দুটো ব্যতিক্রম জোগায়, আর ৮:৬৬ সংখ্যা ঠিক করে দেয়। এত ভারী হুকুম নিয়েই পাঠকের ঢিলেঢালা কথা বলার অধিকার সবচেয়ে কম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse That Lightened It",
          "bn": "যে আয়াত ভার হালকা করল"
        },
        "p": [
          {
            "en": "Fifty verses on, in the same surah, the numbers are set. 8:65 gives the first standard: twenty steadfast among you will overcome two hundred, and a hundred will overcome a thousand of those who disbelieve, because they are a people who do not understand. That is a ratio of ten to one, and it is stated as an instruction to urge the believers rather than as a description of what any group happens to feel capable of.",
            "bn": "একই সূরায় আরও পঞ্চাশ আয়াত পরে সংখ্যাগুলো ঠিক করে দেওয়া হয়। ৮:৬৫ প্রথম মাপটা দেয়: তোমাদের মধ্যে কুড়িজন অবিচল থাকলে তারা দুইশ জনের উপর জয়ী হবে, আর একশ জন জয়ী হবে কাফিরদের এক হাজারের উপর, কারণ তারা এমন সম্প্রদায় যারা বোঝে না। অর্থাৎ একজনের বিপরীতে দশজন। আর কথাটা এসেছে মু'মিনদের উৎসাহ দেওয়ার নির্দেশ হিসেবে, কোনো দল নিজেকে কতটা সক্ষম মনে করে তার বর্ণনা হিসেবে নয়।"
          },
          {
            "en": "8:66 then lowers it. Now Allah has lightened it for you, and He knows that among you is weakness; so a hundred steadfast will overcome two hundred, and a thousand will overcome two thousand by the permission of Allah, and Allah is with the steadfast. al-Qurtubi calls this the verse of weakness, and it is the condition he attaches to 8:15. The prohibition on turning back is read against a stated ratio, not against any odds whatever.",
            "bn": "এরপর ৮:৬৬ সেটা নামিয়ে আনে। এখন আল্লাহ তোমাদের ভার হালকা করেছেন, আর তিনি জানেন তোমাদের মধ্যে দুর্বলতা আছে; তাই একশ জন অবিচল থাকলে তারা দুইশ জনের উপর জয়ী হবে, আর এক হাজার আল্লাহর অনুমতিতে দুই হাজারের উপর জয়ী হবে; আর আল্লাহ অবিচলদের সাথেই আছেন। কুরতুবী এ আয়াতকে দুর্বলতার আয়াত বলেন, আর এটাই সেই শর্ত যা তিনি ৮:১৫ আয়াতের সাথে জুড়ে দেন। তাই পিঠ না ফেরানোর নিষেধটা একটা বলে দেওয়া অনুপাতের সাথে বাঁধা; শত্রু যত বেশিই হোক তবু দাঁড়িয়ে থাকতে হবে, এমন নয়।"
          },
          {
            "en": "From that al-Qurtubi derives the working rule. Whoever flees from two is a fleer from the zahf; whoever flees from three is not, and the threat does not fall on him. On the view of the majority it is not lawful for a hundred to flee except from more than two hundred, and wherever more than two stand against one Muslim, withdrawal is permitted, though patience is better. He also records a minority, among them Ibn al-Majishun in al-Wadihah, who weigh equipment and strength rather than headcount alone.",
            "bn": "এ থেকেই কুরতুবী কাজের নিয়মটা বের করেন। যে দুইজনের সামনে থেকে পালায় সে যাহফ থেকে পলাতক; যে তিনজনের সামনে থেকে পালায় সে নয়, আর তার উপর ধমকিটা পড়ে না। অধিকাংশের মতে একশ জনের পালানো বৈধ নয়, কেবল দুইশর বেশি সংখ্যার সামনে থেকে ছাড়া; আর একজন মুসলিমের বিপরীতে দুইয়ের বেশি দাঁড়ালে সরে আসা জায়েয, যদিও ধৈর্যই উত্তম। তিনি অল্প কয়েকজনের একটি মতও লিখে রাখেন; তাঁদের একজন ইবনুল মাজিশূন, আল-ওয়াদিহা গ্রন্থে। তাঁরা কেবল মাথা না গুনে সরঞ্জাম আর শক্তিও হিসাবে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding a Post You Took",
          "bn": "নেওয়া দায়িত্বে টিকে থাকা"
        },
        "p": [
          {
            "en": "The first thing this verse asks of a reader who is not standing in a battle line is restraint. It is a ruling of war with a defined moment, two named exceptions and a numerical condition set in another verse, and the people entitled to apply it are the people in that situation with knowledge of the law. Learning it as law, in the shape the commentators give it, and not lifting it out as a slogan, is itself part of obeying it.",
            "bn": "যুদ্ধের সারিতে দাঁড়িয়ে নেই এমন পাঠকের কাছে এ আয়াত প্রথমে যা চায় তা হল সংযম। এ হুকুম যুদ্ধের হুকুম, যার নির্দিষ্ট এক মুহূর্ত আছে, দুটি বলে দেওয়া ব্যতিক্রম আছে, আর অন্য আয়াতে বসানো সংখ্যার শর্ত আছে; আর তা প্রয়োগ করার অধিকার সেই লোকদের, যাঁরা সেই অবস্থায় আছেন আর শরীয়তের জ্ঞান রাখেন। মুফাসসিরগণ যে আকারে দিয়েছেন সেভাবেই একে হুকুম হিসেবে শেখা, আর স্লোগান বানিয়ে তুলে না নেওয়া, এ আয়াত মানারই একটা অংশ।"
          },
          {
            "en": "What does carry across is the thing the verse protects: the trust of a man who is standing where he agreed to stand, and who knows that others are counting on his standing there. as-Sa'di reads the prohibition as a command to a courage that comes from faith, and to seeking out the means that strengthen hearts and bodies, since standing firm is help given to the religion of Allah. 8:46 in this same surah shows the mechanism from the other end, quarrelling first and courage leaving afterwards, so unity and patience and discipline arrive as one package rather than three separate virtues.",
            "bn": "সাধারণ পাঠকের জীবনেও যা খাটে, তা হলো সেই জিনিস যাকে এ আয়াত পাহারা দেয়: আমানত। একজন মানুষ যেখানে দাঁড়াবে বলে কথা দিয়েছিল, সেখানেই দাঁড়িয়ে আছে, আর জানে অন্যরা তার সেখানে থাকার উপর ভরসা করে আছে। সা'দী এ নিষেধকে পড়েন ঈমান থেকে আসা সাহসের হুকুম হিসেবে, আর দিল ও শরীর মজবুত করে এমন উপায় খুঁজে নেওয়ার হুকুম হিসেবে; কারণ অবিচল থাকাটাই আল্লাহর দীনের সাহায্য। একই সূরার ৮:৪৬ আয়াত ব্যাপারটা অন্য প্রান্ত থেকে দেখায়: আগে ঝগড়া, তারপর সাহস চলে যাওয়া। ফলে ঐক্য, ধৈর্য আর শৃঙ্খলা তিনটি আলাদা গুণ হিসেবে আসে না, একসাথেই আসে।"
          },
          {
            "en": "And notice that the two exceptions in 8:16 are not escapes. Swerving as a manoeuvre for the fighting, and moving to join another company: both of them leave a man facing the same fight, and both of them are about getting back into it. Where stepping back is allowed at all, it is a step toward the work and not away from it. A pause to regroup and a departure are two different acts, whatever a man tells himself.",
            "bn": "আর খেয়াল করুন, ৮:১৬ আয়াতের দুটি ব্যতিক্রম পালানোর পথ নয়। লড়াইয়ের কৌশল হিসেবে সরে যাওয়া, আর নিজের দলের সাথে গিয়ে মেশা; দুটোতেই মানুষের মুখ একই লড়াইয়ের দিকেই থাকে, আর দুটোই সেই লড়াইয়ে ফিরে আসার জন্য। পিছিয়ে আসা যেখানে আদৌ জায়েয, সেখানেও পা পড়ে কাজের দিকেই, কাজ থেকে দূরে নয়। গুছিয়ে নেওয়ার জন্য থামা আর ছেড়ে চলে যাওয়া দুটো আলাদা কাজ, মানুষ নিজেকে যা-ই বোঝাক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Du'a Against Turning Back",
          "bn": "পিঠ না ফেরানোর দোয়া"
        },
        "p": [
          {
            "en": "The Quran has already supplied the prayer for the moment this verse legislates. 2:250 is what Talut's soldiers said as they went out: our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people. And 8:45 gives the practice to go with it, inside the encounter itself: stand firm, and remember Allah much, that you may be successful. Patience asked for, and remembrance as the thing that carries it.",
            "bn": "এ আয়াত যে মুহূর্তের হুকুম দিচ্ছে, সে মুহূর্তের দোয়াও কুরআন আগেই জোগাড় করে দিয়েছে। ২:২৫০ হল তালুতের সৈনিকদের বেরোনোর সময়ের কথা: হে আমাদের প্রতিপালক, আমাদের উপর ধৈর্য ঢেলে দিন, আমাদের পা মজবুত করুন আর কাফির সম্প্রদায়ের উপর আমাদের জয় দিন। আর ৮:৪৫ তার সাথে মুখোমুখি হওয়ার ভেতরের আমলটা দেয়: অবিচল থাক আর আল্লাহকে বেশি বেশি স্মরণ কর, যাতে তোমরা সফল হও। ধৈর্য চাওয়া হল, আর জিকিরই সে ধৈর্য বহন করে।"
          },
          {
            "en": "A supplication in this verse's own vocabulary, offered as words of your own and not as a narration, would run: O Allah, do not let me show my back to what You have put in front of me, and do not let me leave a place You stood me in. Make me firm where I am, and if I must move, let it be toward the work and not away from it. Allah is with the steadfast, as 8:66 ends.",
            "bn": "এ আয়াতের শব্দ দিয়েই একটা দোয়া করা যায়। বলবেন নিজের কথা হিসেবে, কোনো বর্ণিত দোয়া হিসেবে নয়: হে আল্লাহ, আপনি আমার সামনে যা রেখেছেন, তার দিকে আমাকে পিঠ দেখাতে দেবেন না; আর আপনি যেখানে আমাকে দাঁড় করিয়েছেন, সে জায়গা ছাড়তে দেবেন না। যেখানে আছি সেখানেই আমাকে মজবুত রাখুন; আর সরতে হলে যেন কাজের দিকেই সরি, কাজ ছেড়ে নয়। ৮:৬৬ আয়াত যেমন শেষ হয়: আল্লাহ অবিচলদের সাথেই আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Ground",
          "bn": "নিজের জায়গা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Where did you agree to stand, and are you still there? Think of the places nobody is watching: a responsibility you took on quietly, a person who depends on you, a duty that has stopped being interesting. And when you last stepped back from one of them, which of the two exceptions did you tell yourself you were using?",
            "bn": "কোথায় দাঁড়াবেন বলে কথা দিয়েছিলেন, আর এখনো সেখানে আছেন কি? সেই জায়গাগুলোর কথা ভাবুন যেগুলোর দিকে কেউ তাকিয়ে নেই: চুপচাপ কাঁধে তুলে নেওয়া কোনো দায়িত্ব, আপনার উপর নির্ভর করে থাকা কোনো মানুষ, কিংবা এমন কোনো কাজ যা আর আকর্ষণীয় লাগে না। আর শেষবার যখন এর কোনোটা থেকে পিছিয়ে এসেছিলেন, নিজেকে বলেছিলেন দুটো ব্যতিক্রমের কোনটা ব্যবহার করছেন?"
          },
          {
            "en": "This verse comes with named exceptions rather than none at all. What does that tell you about how commands are given to people whom Allah knows to be weak, and does 8:66 change how you hear the demand in 8:15? And when you next read a ruling of the Quran that you are not in a position to be asked to carry out, what will you do with it?",
            "bn": "এ আয়াতে ব্যতিক্রম একেবারে নেই, তা নয়; দুটো ব্যতিক্রম নাম ধরে বলে দেওয়া আছে। আল্লাহ যাদের দুর্বলতা জানেন, তাদের তিনি কীভাবে হুকুম দেন, এ থেকে আপনি কী বোঝেন? ৮:৬৬ আয়াত পড়ার পর ৮:১৫ আয়াতের দাবিটা কি আপনার কানে অন্যভাবে বাজে? আর এরপর কুরআনের এমন কোনো হুকুম পড়লে, যা পালন করার অবস্থাতেই আপনি নেই, তা নিয়ে কী করবেন?"
          }
        ]
      }
    ]
  },
  "8:16": {
    "sections": [
      {
        "h": {
          "en": "The Exception Follows the Command",
          "bn": "হুকুমের পরেই ব্যতিক্রম"
        },
        "p": [
          {
            "en": "8:15 gave the command: when you meet those who disbelieve advancing in battle, do not turn your backs to them. 8:16 completes it in one sentence that does three things. It names the act, turning one's back on that day. It cuts two exceptions out of it with illa, unless. And it states what falls on whoever turns without either: he has returned with anger from Allah, his abode is Jahannam, and wretched is the destination. Then 8:17 goes back to the story of Badr.",
            "bn": "৮:১৫ হুকুম দিয়েছে: যুদ্ধের ময়দানে কাফিরদের বাহিনী এগিয়ে এলে তাদের দিকে পিঠ ফিরিয়ো না। ৮:১৬ একটি বাক্যেই সেই হুকুম পূর্ণ করে, আর তাতে তিনটি কাজ হয়। প্রথমে কাজটির নাম: সেদিন পিঠ ফেরানো। তারপর ইল্লা, মানে 'তবে', শব্দ দিয়ে তা থেকে দুটি ব্যতিক্রম আলাদা করা। শেষে জানানো, এ দুটোর কোনোটি ছাড়া যে পিঠ ফেরায় তার কী হবে: সে আল্লাহর গজব নিয়ে ফিরল, জাহান্নাম তার ঠিকানা, আর তা কতই না মন্দ গন্তব্য। এরপর ৮:১৭ আবার বদরের কাহিনিতে ফিরে যায়।"
          },
          {
            "en": "The placement matters. A command with no exception would have forbidden every backward movement, including the ones an army needs in order to win. Here the exception arrives in the same breath as the threat, so no one hears the warning without hearing where it stops. The Muyassar keeps both halves together: whoever turns his back at the time of the advance has earned anger from Allah, unless he is turning aside to outwit the disbelievers, or moving to join the body of Muslims present at the fighting.",
            "bn": "আয়াতের এই বিন্যাস গুরুত্বপূর্ণ। ব্যতিক্রম না থাকলে পেছনের দিকে যেকোনো নড়াচড়াই নিষিদ্ধ হয়ে যেত, এমনকি জয়ের জন্য বাহিনীর যে নড়াচড়া দরকার, সেটাও। কিন্তু ব্যতিক্রম এসেছে হুমকির সঙ্গে একই নিঃশ্বাসে। তাই সতর্কবাণী যে শোনে, সে এটাও শোনে যে তা কোথায় গিয়ে থামে। মুয়াসসার দুটো অংশকে একসঙ্গেই রাখে: যুদ্ধে অগ্রসর হওয়ার সময় যে পিঠ ফেরায়, সে আল্লাহর গজবের যোগ্য হলো। তবে কাফিরদের বিরুদ্ধে কৌশল খাটাতে যে পাশ ফেরে, কিংবা যুদ্ধে উপস্থিত মুসলিমদের দলের সঙ্গে মিলতে যে সরে যায়, সে এর বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Swerving, Then Wheeling Back",
          "bn": "সরে গিয়ে আবার ঘুরে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Mutaharrifan li-qital. At-Tabari glosses it as mustatrid: a fighter who draws off in feigned flight while looking for an exposed point in the enemy he can strike, and then wheels back on him. Ibn Kathir describes the ruse more fully, a man running before his opponent so that the other thinks he is afraid and follows, then turning to kill him; he names Sa'id ibn Jubayr and as-Suddi for it. Al-Qurtubi gives the root sense: taharruf is moving off the straight line, side to side, for the stratagems of war.",
            "bn": "মুতাহাররিফান লিকিতাল। তাবারী এর ব্যাখ্যা দেন মুসতাতরিদ শব্দে: এমন যোদ্ধা, যে পালানোর ভান করে সরে যায় আর শত্রুর এমন দুর্বল ফাঁক খোঁজে যেখানে আঘাত হানা যায়, তারপর ঘুরে তার উপর ঝাঁপিয়ে পড়ে। ইবন কাসীর কৌশলটা আরও খুলে বলেন। প্রতিপক্ষের সামনে থেকে লোকটা দৌড়ায়, যাতে সে ভাবে লোকটা ভয় পেয়েছে আর পিছু নেয়। তারপর ঘুরে দাঁড়িয়ে তাকে হত্যা করে। এ ব্যাখ্যা তিনি সাঈদ ইবন জুবাইর ও সুদ্দীর বলে জানান। কুরতুবী দেন মূল অর্থ: তাহাররুফ মানে সোজা রেখা থেকে সরে যাওয়া, যুদ্ধের কৌশলে এক পাশ থেকে আরেক পাশে।"
          },
          {
            "en": "Not everyone pictures the manoeuvre as a step backwards. Ad-Dahhak, in reports carried by both at-Tabari and Ibn Kathir, makes the mutaharrif a man who goes forward ahead of his companions to spot an opening in the enemy and take it. As-Sa'di widens the purposes: to gain higher ground over the enemy, to come at him from where he is off guard, to deceive him, or any other aim fighters have. His summary joins them all: such a man turned his back, but not in flight.",
            "bn": "এই কৌশলকে সবাই পিছিয়ে যাওয়া হিসেবে দেখেন না। তাবারী ও ইবন কাসীর দুজনেই দাহহাকের যে বর্ণনা আনেন, তাতে মুতাহাররিফ সেই যোদ্ধা, যে সঙ্গীদের আগে এগিয়ে যায় শত্রুর কোনো ফাঁক দেখে তা কাজে লাগাতে। সা'দী উদ্দেশ্যের তালিকা আরও বড় করেন: শত্রুর চেয়ে উঁচু জায়গা নেওয়া, যেদিকে সে অসতর্ক সেদিক থেকে আসা, তাকে ধোঁকা দেওয়া, কিংবা যোদ্ধাদের অন্য যেকোনো লক্ষ্য। সবগুলোকে তিনি এক কথায় বাঁধেন: এমন লোক পিঠ ফিরিয়েছে ঠিকই, কিন্তু পালানোর জন্য নয়।"
          },
          {
            "en": "Aw mutahayyizan ila fi'ah, or joining a company. A fi'ah is a group, and at-Tabari reads the phrase as moving into the believers' own ground, to those with whom he will go back to the fight. Al-Baghawi makes the intention explicit in both cases: the swerver means to return to the charge, the joiner means to draw strength from his fellows and return with them. Whoever turns without either intention, he says, is reached by the warning. The exception lives in the purpose, not the footsteps.",
            "bn": "আও মুতাহাইয়িযান ইলা ফিআহ: অথবা কোনো দলের সঙ্গে মিলিত হতে। ফিআহ মানে দল। তাবারীর ব্যাখ্যায় লোকটা সরে যায় মুমিনদের নিজেদের অবস্থানে, যাদের সঙ্গে নিয়ে সে আবার লড়াইয়ে ফিরবে। বাগাভী দুই ক্ষেত্রেই নিয়তকে স্পষ্ট করেন। কৌশলে সরে যাওয়া লোকটি আবার হামলায় ফিরতে চায়। দলের দিকে যে যায়, সে সঙ্গীদের কাছ থেকে শক্তি নিয়ে তাদের সঙ্গেই ফিরতে চায়। তাঁর কথায়, এ দুই নিয়তের কোনোটি ছাড়া যে পিঠ ফেরায়, সতর্কবাণী তার উপরই পড়ে। ব্যতিক্রমটা তাই পায়ের চলায় নয়, উদ্দেশ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Company Reaches",
          "bn": "দল কত দূর পর্যন্ত"
        },
        "p": [
          {
            "en": "How far away may the company be? The answers differ. The Muyassar says the body of Muslims present at the fighting, wherever they are. As-Suddi, in at-Tabari, says the imam and his troops, and adds that people are not excused, however many they are, for turning away from the imam. Ibn Kathir goes further: even a man in a small detachment who falls back to his commander, or to the supreme imam, comes under this concession.",
            "bn": "দলটা কত দূরে থাকতে পারে? উত্তর এক নয়। মুয়াসসার বলে, যুদ্ধে উপস্থিত মুসলিমদের দল, তারা যেখানেই থাকুক। তাবারীর বর্ণনায় সুদ্দী বলেন, ইমাম ও তাঁর বাহিনী। তিনি আরও বলেন, লোক যত বেশিই হোক, ইমামকে ফেলে পিঠ ফেরানোর কোনো ওজর তাদের নেই। ইবন কাসীর আরও এগিয়ে যান: ছোট কোনো অভিযানে থাকা লোকও যদি নিজের আমির বা প্রধান ইমামের কাছে ফিরে আসে, সেও এ ছাড়ের আওতায় পড়ে।"
          },
          {
            "en": "Umar ibn al-Khattab (RA) gave the widest answer. Ibn Kathir reports through Muhammad ibn Sirin that when Abu 'Ubayd was killed at the Bridge in Persia, Umar said: had he fallen back to me, I would have been a company for him. In Mujahid's report Umar said: I am the company of every Muslim. Al-Qurtubi adds a man who fled from al-Qadisiyyah, came to Umar in Madinah and said he was ruined, for he had fled the advance. Umar answered: I am your company.",
            "bn": "সবচেয়ে প্রশস্ত উত্তর দিয়েছেন উমর ইবনুল খাত্তাব (রাঃ)। ইবন কাসীর মুহাম্মাদ ইবন সীরীনের সূত্রে জানান, পারস্যের সেতুর যুদ্ধে আবু উবাইদ নিহত হলে উমর বলেন: সে যদি আমার দিকে সরে আসত, আমিই তার দল হতাম। মুজাহিদের বর্ণনায় উমর বলেছেন: আমি প্রত্যেক মুসলিমের দল। কুরতুবী আরেকটি ঘটনা আনেন। কাদিসিয়া থেকে পালিয়ে এক লোক মদিনায় উমরের কাছে এসে বলল, আমি ধ্বংস হয়ে গেছি, যুদ্ধ থেকে পালিয়ে এসেছি। উমর জবাব দিলেন: আমিই তোমার দল।"
          },
          {
            "en": "Al-Qurtubi sees what hangs on this. On these reports, he writes, such a flight is no major sin, since the company is Madinah, the imam and the Muslims wherever they are; on the other view it is major, since the company is those present at the fighting. The majority, who count fleeing the advance a major sin, explained the Prophet's ﷺ word and Umar's as protective care for believers who in that age stood again and again against many times their number.",
            "bn": "এর উপর কী নির্ভর করে, কুরতুবী তা দেখান। তাঁর কথায়, এসব বর্ণনা ধরলে এমন পালানো কবিরা গুনাহ নয়, কারণ তখন দল মানে মদিনা, ইমাম আর মুসলিমদের জামাআত, তারা যেখানেই থাকুক। অন্য মত ধরলে তা কবিরা গুনাহ, কারণ সেখানে দল মানে যুদ্ধক্ষেত্রে উপস্থিত লোকজন। তারপর তিনি জানান, যুদ্ধ থেকে পালানোকে যাঁরা কবিরা গুনাহ গণ্য করেন, সেই সংখ্যাগরিষ্ঠ আলেমরা নবী ﷺ ও উমরের কথার কী ব্যাখ্যা দিয়েছেন। তাঁদের মতে এটা ছিল মুমিনদের প্রতি সযত্ন সাবধানতা, কারণ সে যুগে তাঁরা বারবার নিজেদের কয়েক গুণ বড় বাহিনীর সামনে অটল থেকেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Runaways but Returners",
          "bn": "পলাতক নয়, ফিরে আসার দল"
        },
        "p": [
          {
            "en": "The Prophet's ﷺ word comes in a report from Abdullah ibn Umar (RA). Jami' at-Tirmidhi 1716 gives it so: The Messenger of Allah ﷺ sent us on an expedition, and the people wheeled away in flight. We came to Madinah, hid ourselves there and said, we are ruined. Then we came to the Messenger of Allah ﷺ and said, Messenger of Allah, we are the ones who fled. He said: rather, you are the 'akkarun, and I am your company. At-Tirmidhi grades it hasan and says it is known only through Yazid ibn Abi Ziyad.",
            "bn": "নবী ﷺ-এর যে কথার প্রসঙ্গ এখানে, তা এসেছে আবদুল্লাহ ইবন উমর (রাঃ)-এর এক বর্ণনায়। জামে তিরমিযী ১৭১৬-এ তা এভাবে আছে: রাসূলুল্লাহ ﷺ আমাদের এক অভিযানে পাঠালেন। লোকজন পিছু হটে পালাল। আমরা মদিনায় এসে সেখানে লুকিয়ে রইলাম আর বললাম, আমরা ধ্বংস হয়ে গেছি। তারপর রাসূলুল্লাহ ﷺ-এর কাছে এসে বললাম, হে আল্লাহর রাসূল, আমরা পলাতক। তিনি বললেন: বরং তোমরা আক্কারূন, আর আমি তোমাদের দল। তিরমিযী একে হাসান বলেছেন, আর জানিয়েছেন যে ইয়াযীদ ইবন আবী যিয়াদের সূত্র ছাড়া এটি তাঁদের জানা নেই।"
          },
          {
            "en": "Sunan Abu Dawud 2647 carries a longer form through the same Yazid, and Abu Dawud gives it no grading. In his wording the men asked one another, once clear of the field, how they should act when they had fled the advance and returned with anger, using the verse's own verb about themselves. They thought of slipping into Madinah unseen, then chose to present themselves: if there was repentance for them they would stay. They kissed his hand after his answer, and he said: I am the company of the Muslims.",
            "bn": "সুনান আবু দাউদ ২৬৪৭-এ একই ইয়াযীদের সূত্রে বর্ণনাটি আরও বিস্তারিত এসেছে, আর আবু দাউদ এর কোনো মান উল্লেখ করেননি। তাঁর বর্ণনায় ময়দান থেকে সরে আসার পর তাঁরা নিজেদের মধ্যে বলাবলি করলেন: এখন কী করব? আমরা তো যুদ্ধ থেকে পালিয়েছি আর গজব নিয়ে ফিরেছি। নিজেদের ব্যাপারে তাঁরা আয়াতের ক্রিয়াটিই ব্যবহার করলেন। প্রথমে ভাবলেন, চুপিচুপি মদিনায় ঢুকে পড়বেন, কেউ দেখবে না। পরে ঠিক করলেন, নিজেদের রাসূল ﷺ-এর সামনে হাজির করবেন। তওবার সুযোগ থাকলে থাকবেন। জবাব পেয়ে তাঁরা তাঁর হাতে চুমু খেলেন, আর তিনি বললেন: আমি মুসলিমদের দল।"
          },
          {
            "en": "What is an 'akkar? Al-Qurtubi relays from Tha'lab that al-'akkarun are al-'attafun, those who turn back round, and from another scholar that a man who turns away in battle and then wheels back on the enemy is said to have 'akara. At-Tirmidhi's own note is that the 'akkar is someone who flees to his imam to support him, not someone fleeing the advance. Ma'arif al-Qur'an reads the report the same way: the Prophet ﷺ placed their withdrawal to Madinah inside the verse's second exception.",
            "bn": "আক্কার কাকে বলে? কুরতুবী সা'লাবের কথা আনেন: আক্কারূন মানে আত্তাফূন, যারা ঘুরে আবার ফিরে আসে। আরেকজন আলেমের কথাও আনেন: যে লোক যুদ্ধে পিঠ ফিরিয়ে আবার শত্রুর দিকে ঘুরে ঝাঁপিয়ে পড়ে, তার বেলায় বলা হয় আকারা। তিরমিযীর নিজের ব্যাখ্যা হলো, আক্কার সে, যে নিজের ইমামকে সাহায্য করতে তাঁর কাছে ছুটে যায়। যুদ্ধ থেকে পালানো তার উদ্দেশ্য নয়। মাআরিফুল কুরআনও বর্ণনাটি এভাবেই পড়ে: মদিনায় তাঁদের ফিরে আসাকে নবী ﷺ আয়াতের দ্বিতীয় ব্যতিক্রমের ভেতরেই গণ্য করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed at Badr, Binding After?",
          "bn": "বদরে নাযিল, পরেও বহাল?"
        },
        "p": [
          {
            "en": "Was the threat for Badr alone? At-Tabari records a real disagreement. Some said it was for the people of Badr alone. Abu Sa'id al-Khudri (RA) said that on that day the Muslims had no company but the Messenger ﷺ, and afterwards Muslims are a company for each other; Abu Nadrah, Nafi', ad-Dahhak, al-Hasan and Qatadah are cited on this side, al-Hasan adding that fleeing the advance is not among the major sins. Abu Dawud 2648 has Abu Sa'id's short form, ungraded: it came down on the day of Badr.",
            "bn": "সতর্কবাণী কি শুধু বদরের জন্য ছিল? তাবারী একে প্রকৃত মতভেদ হিসেবেই লিপিবদ্ধ করেন। কেউ কেউ বলেছেন, এটা কেবল বদরের যোদ্ধাদের জন্য। আবু সাঈদ খুদরী (রাঃ) বলেন, সেদিন রাসূল ﷺ ছাড়া মুসলিমদের আর কোনো দল ছিল না, আর তার পরে মুসলিমরা একে অন্যের দল। এ পক্ষে আবু নাদরা, নাফে, দাহহাক, হাসান ও কাতাদার নাম আসে। হাসান আরও বলেন, যুদ্ধ থেকে পালানো কবিরা গুনাহের মধ্যে পড়ে না। আবু সাঈদের সংক্ষিপ্ত কথা, আয়াতটি বদরের দিন নাযিল হয়েছে, আবু দাউদ ২৬৪৮-এ আছে, কোনো মান উল্লেখ ছাড়া।"
          },
          {
            "en": "Others held the ruling general, for anyone who turns his back on the enemy in defeat, and at-Tabari cites Ibn Abbas (RA): the greatest of the major sins are associating partners with Allah and fleeing from the advance, because Allah says this verse. Ata' ibn Abi Rabah said 8:66 abrogated it. At-Tabari's own judgement: the verse came down about Badr, its ruling holds for all believers, and it is not abrogated, since abrogation needs a decisive proof and there is none. As-Sa'di calls it unrestricted here, restricted by number at the surah's end.",
            "bn": "অন্য দল বলেছেন, শত্রুর সামনে পরাজিত হয়ে যে-ই পিঠ ফেরায়, বিধানটি তার জন্য। তাবারী এখানে ইবন আব্বাস (রাঃ)-এর কথা আনেন: সবচেয়ে বড় কবিরা গুনাহ আল্লাহর সঙ্গে শিরক আর যুদ্ধ থেকে পালানো, কারণ আল্লাহ এ আয়াত বলেছেন। আতা ইবন আবী রাবাহ বলেছেন, ৮:৬৬ আয়াত এটিকে রহিত করেছে। তাবারীর নিজের সিদ্ধান্ত: আয়াতটি বদর নিয়ে নাযিল হলেও এর বিধান সব মুমিনের জন্য বহাল, আর তা রহিতও নয়। কারণ রহিত বলতে অকাট্য প্রমাণ লাগে, যা এখানে নেই। সা'দী বলেন, এখানে আয়াতটি শর্তহীন, আর সূরার শেষ দিকে সংখ্যার শর্তে তা সীমিত হয়েছে।"
          },
          {
            "en": "Ibn Kathir reports the Badr-only view from a long list that even includes Umar, Ibn Umar and Ibn Abbas, yet concludes that none of it lifts the prohibition from those after Badr, as the great majority hold. His proof is Sahih al-Bukhari 2766, from Abu Hurayrah (RA): Avoid the seven ruinous sins. They said: Messenger of Allah, what are they? He said: associating partners with Allah, sorcery, killing a soul Allah has made sacred except by right, consuming usury, consuming an orphan's wealth, turning away on the day of the advance, and slandering chaste, unaware believing women.",
            "bn": "ইবন কাসীর জানান, শুধু বদরের মতটি অনেকের কাছ থেকে বর্ণিত, যাঁদের মধ্যে উমর, ইবন উমর আর ইবন আব্বাসের নামও আছে। তবু তাঁর উপসংহার, এসবের কিছুই বদরের পরের লোকদের উপর থেকে নিষেধ তুলে নেয় না, আর বেশিরভাগ আলেমের মতও এটাই। তাঁর দলিল সহীহ বুখারী ২৭৬৬, আবু হুরায়রা (রাঃ) থেকে: সাতটি ধ্বংসকারী গুনাহ থেকে বেঁচে থাকো। তাঁরা বললেন, হে আল্লাহর রাসূল, সেগুলো কী? তিনি বললেন: আল্লাহর সঙ্গে শিরক, জাদু, আল্লাহ যে প্রাণ হারাম করেছেন তা ন্যায্য কারণ ছাড়া হত্যা করা, সুদ খাওয়া, এতিমের সম্পদ খাওয়া, যুদ্ধের দিন পিঠ ফেরানো, আর সরলমনা সচ্চরিত্রা মুমিন নারীদের অপবাদ দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger, Abode, and Pardon",
          "bn": "গজব, ঠিকানা ও ক্ষমা"
        },
        "p": [
          {
            "en": "Fa-qad ba'a bi-ghadabin min Allah. At-Tabari, as-Sa'di and Ibn Kathir all gloss ba'a as raja'a, he returned, as if he came home carrying anger. Al-Qurtubi gives the sense as deserving the anger and notes that the root means return. Ma'wahu is his abode; at-Tabari makes it the place he comes to at his return on the Day of Resurrection. The same frame closes 3:162, one who has returned with displeasure from Allah, whose abode is Jahannam, and wretched is the destination.",
            "bn": "ফাকাদ বাআ বিগাদাবিম মিনাল্লাহ। তাবারী, সা'দী ও ইবন কাসীর তিনজনেই বাআ-র অর্থ করেন রাজাআ, অর্থাৎ ফিরে এল, যেন সে ঘরে ফিরল গজবের বোঝা নিয়ে। কুরতুবী অর্থ করেন গজবের যোগ্য হওয়া, আর মনে করিয়ে দেন যে শব্দটির মূল অর্থ ফিরে আসা। মা'ওয়াহু মানে তার ঠিকানা। তাবারীর ব্যাখ্যায় কিয়ামতের দিন ফিরে গিয়ে সে যেখানে পৌঁছবে, সেটাই জাহান্নাম। ৩:১৬২ আয়াতেও একই কাঠামো: যে আল্লাহর অসন্তোষ নিয়ে ফিরল, জাহান্নাম যার ঠিকানা, আর তা কতই না মন্দ গন্তব্য।"
          },
          {
            "en": "Two commentators guard the edge of the warning. At-Tabari says the one who turns in defeat without either intention has earned Allah's threat, unless Allah favours him with His pardon. Al-Qurtubi says the words his abode is Jahannam do not indicate remaining there for ever. As-Sa'di keeps the weight in place: fleeing the advance without excuse is among the greatest of the major sins, as sound hadiths state and as this severe threat makes plain.",
            "bn": "দুজন তাফসীরকার সতর্কবাণীর সীমানা পাহারা দেন। তাবারী জানান, দুই নিয়তের কোনোটি ছাড়া যে পরাজিত হয়ে পিঠ ফেরায়, সে আল্লাহর শাস্তির হুমকির উপযুক্ত হলো, যদি না আল্লাহ দয়া করে তাকে ক্ষমা করেন। কুরতুবী বলেন, 'তার ঠিকানা জাহান্নাম' কথাটি সেখানে চিরকাল থাকার অর্থ দেয় না। সা'দী অবশ্য ভারটা কমতে দেন না। তাঁর কথায়, ওজর ছাড়া যুদ্ধ থেকে পালানো সবচেয়ে বড় কবিরা গুনাহগুলোর একটি। সহীহ হাদিসে তা এসেছে, আর এত কঠোর হুমকি দিয়ে আয়াতটিও তা স্পষ্ট করেছে।"
          },
          {
            "en": "Yazid ibn Abi Habib, in reports carried by at-Tabari and Ibn Kathir, traced the warning across three battles. For Badr, he said, Allah made the Fire binding on whoever fled. At Uhud He said Satan made them slip for some of what they had earned, and Allah has pardoned them (3:155). At Hunayn He said you turned back fleeing (9:25), then Allah turns in mercy after that to whom He wills (9:27). Both later verses end on pardon. A narration on seeking forgiveness after fleeing, which at-Tirmidhi himself grades gharib, is only mentioned here.",
            "bn": "তাবারী ও ইবন কাসীরের আনা বর্ণনায় ইয়াযীদ ইবন আবী হাবীব এ সতর্কবাণীকে তিনটি যুদ্ধের ভেতর দিয়ে দেখেছেন। তিনি বলেন, বদরে যে পালাত, আল্লাহ তার জন্য আগুন অবধারিত করেছিলেন। উহুদে বললেন, তাদের কিছু কৃতকর্মের কারণে শয়তান তাদের পদস্খলন ঘটিয়েছিল, আর আল্লাহ তাদের ক্ষমা করেছেন (৩:১৫৫)। হুনাইনে বললেন, তোমরা পিঠ ফিরিয়ে পালালে (৯:২৫), তারপর আল্লাহ যাকে চান তার তওবা কবুল করেন (৯:২৭)। পরের দুটি আয়াতই শেষ হয়েছে ক্ষমায়। পালানোর পর ইস্তিগফার নিয়ে একটি বর্ণনা আছে, যাকে তিরমিযী নিজেই গরীব বলেছেন। তাই এখানে কেবল তার উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling Kept in Its Place",
          "bn": "বিধান থাকুক নিজের জায়গায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse is a battlefield ruling given to an army of its own time under its leader, and the commentators explain it in those terms: a commander, an imam, a company, and the numbers set in 8:66. It licenses no violence by anyone today, and it gives no person or group the right to brand others deserters or to take up arms. Even as-Sa'di, allowing a fall-back to another Muslim force, suggests with a perhaps that it holds only when the Muslims judge that withdrawing will end better.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যুদ্ধক্ষেত্রের এক বিধান, যা সে যুগের একটি বাহিনীকে তার নেতার অধীনে দেওয়া হয়েছিল। তাফসীরকারেরাও একে সেভাবেই ব্যাখ্যা করেছেন: সেনাপতি, ইমাম, দল আর ৮:৬৬ আয়াতে নির্ধারিত সংখ্যার হিসাবে। আজ কারও জন্য এতে কোনো সহিংসতার অনুমতি নেই। কোনো ব্যক্তি বা গোষ্ঠী এ আয়াত দেখিয়ে অন্যকে পলাতক ঘোষণা করতে বা অস্ত্র হাতে নিতে পারে না। এমনকি সা'দী যখন মুসলিমদের অন্য বাহিনীর কাছে সরে যাওয়ার অনুমতি দেন, তখনও 'সম্ভবত' বলে শর্ত জুড়ে দেন: মুসলিমরা যদি মনে করে, সরে যাওয়াতেই পরিণাম ভালো।"
          },
          {
            "en": "What does carry across is a distinction the verse draws with care. The same movement, a back turned to the enemy, is either a manoeuvre or a flight, and the difference lies in where the man means to go next. Ibn Umar's party show the other half. They had already turned. What they did next was stop hiding, present themselves to the one they had left, and accept his answer. The road back began with that honesty, and it was met with I am your company.",
            "bn": "যা আজও আমাদের কাছে পৌঁছায়, তা আয়াতের একটি যত্নে টানা পার্থক্য। শত্রুর দিকে পিঠ ফেরানো একই নড়াচড়া, অথচ তা হতে পারে কৌশল, হতে পারে পলায়ন। পার্থক্যটা এখানে: লোকটা এরপর কোথায় যেতে চায়। ইবন উমরের দল দেখায় বাকি অর্ধেকটা। তাঁরা তো পিঠ ফিরিয়েই ফেলেছিলেন। এরপর তাঁরা লুকোনো বন্ধ করলেন, যাঁকে ছেড়ে এসেছিলেন তাঁর সামনে নিজেদের হাজির করলেন, আর তাঁর জবাব মেনে নিতে প্রস্তুত হলেন। ফেরার পথ শুরু হয়েছিল এই সততা দিয়ে, আর তার জবাব এসেছিল: আমি তোমাদের দল।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Before Stepping Back",
          "bn": "পিছু হটার আগে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "Think of a hard place you agreed to stand: a duty at home, work others rely on, a promise to someone who cannot carry it alone. When you last stepped back from it, were you swerving to come at it better, or joining people who would send you back stronger? Or were you leaving, and calling it strategy so you would not have to call it flight?",
            "bn": "এমন একটা কঠিন জায়গার কথা ভাবুন, যেখানে দাঁড়াবেন বলে আপনি কথা দিয়েছিলেন: ঘরের কোনো দায়িত্ব, অন্যরা ভরসা করে থাকে এমন কোনো কাজ, কিংবা এমন কারও কাছে দেওয়া কথা, যে একা বোঝাটা বইতে পারে না। শেষবার সেখান থেকে যখন পিছিয়ে এলেন, তখন কি আরও ভালোভাবে ফিরে ধরার জন্য সরেছিলেন? নাকি এমন মানুষের কাছে গিয়েছিলেন, যারা আপনাকে আরও শক্ত করে ফেরত পাঠাবে? নাকি আসলে চলে যাচ্ছিলেন, আর পলায়ন বলতে হবে না বলে তার নাম দিয়েছিলেন কৌশল?"
          },
          {
            "en": "Who is your company, the people you fall back to and who return you to the work? Are you that company for anyone else? And if you have already turned away from something, will you hide as those men first meant to, or go and stand before the person you let down, as they did in the end?",
            "bn": "আপনার দল কারা, যাদের কাছে পিছিয়ে গেলে তারা আপনাকে আবার কাজে ফিরিয়ে দেয়? আপনি নিজে কি অন্য কারও জন্য তেমন দল? আর কোনো কিছু থেকে যদি ইতিমধ্যেই মুখ ফিরিয়ে থাকেন, তবে কি সেই লোকদের প্রথম ভাবনার মতো লুকিয়ে থাকবেন? নাকি শেষে তাঁরা যা করেছিলেন, তা-ই করবেন: যাকে হতাশ করেছেন, তার সামনে গিয়ে দাঁড়াবেন?"
          }
        ]
      }
    ]
  },
  "8:17": {
    "sections": [
      {
        "h": {
          "en": "What Was Said on the Way",
          "bn": "ফেরার পথের কথাবার্তা"
        },
        "p": [
          {
            "en": "8:15 told the believers to stand firm when an army closes in, and 8:16 set out the exceptions. Now the battle is behind them. Fa-lam taqtuluhum wa-lakinna llaha qatalahum: you did not kill them, but Allah killed them. At-Tabari names the people addressed, the believers who were at Badr with the Messenger of Allah ﷺ and fought the disbelievers of Quraysh beside him. Mujahid, in his report, ties the words to something being said at the time: this Companion was saying 'I killed', and that Companion 'I killed'.",
            "bn": "৮:১৫ মুমিনদের বলেছিল, বাহিনী এগিয়ে এলে অটল থাকো। ৮:১৬ জানিয়েছিল এর ব্যতিক্রমগুলো। এখন যুদ্ধ শেষ। ফালাম তাকতুলূহুম ওয়ালাকিন্নাল্লাহা কাতালাহুম: তোমরা তাদের হত্যা করনি, বরং আল্লাহই তাদের হত্যা করেছেন। কাদের বলা হচ্ছে, তাবারী তা জানিয়ে দেন: যে মুমিনরা রাসূলুল্লাহ ﷺ-এর সঙ্গে বদরে ছিলেন আর তাঁর পাশে দাঁড়িয়ে কুরাইশের কাফিরদের সঙ্গে লড়েছিলেন। তাঁর আনা বর্ণনায় মুজাহিদ আয়াতটিকে তখনকার কিছু কথার সঙ্গে জুড়ে দেন। এক সাহাবী বলছিলেন, 'আমি হত্যা করেছি', আরেকজনও বলছিলেন, 'আমি হত্যা করেছি'।"
          },
          {
            "en": "Al-Baghawi gives this from Mujahid as the occasion of the verse, and places the talk on the way back from the fighting. Al-Qurtubi relays it without naming a source and adds that some boasting came of it. None of them grades the report. Ma'arif al-Qur'an draws the lesson: the Companions were being taught not to grow proud over their effort. It counts this instruction as worth more to them than the victory, because it turned their minds from the means to the One who provides them, and saved them from the pride that intoxicates the victorious.",
            "bn": "বাগাভী মুজাহিদের এ কথাকেই আয়াত নাযিলের কারণ হিসেবে আনেন, আর জানান কথাগুলো হচ্ছিল যুদ্ধ থেকে ফেরার সময়। কুরতুবী কারও নাম না নিয়ে একই বর্ণনা আনেন, সঙ্গে যোগ করেন যে তা থেকে কিছুটা গর্ব করাও শুরু হয়েছিল। বর্ণনাটির মান তাঁরা কেউ বলেননি। মাআরিফুল কুরআন শিক্ষাটা তুলে ধরে: সাহাবীদের শেখানো হচ্ছিল, নিজেদের চেষ্টা নিয়ে যেন অহংকার না আসে। তাঁদের কাছে এ শিক্ষার দাম বিজয়ের চেয়েও বেশি। কারণ তা মনকে উপায়-উপকরণ থেকে সরিয়ে উপকরণের মালিকের দিকে নিয়ে গেছে, আর বাঁচিয়েছে সেই অহংকার থেকে যা বিজয়ীদের মাতাল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Denial Denies",
          "bn": "কোন কথাটা নাকচ হলো"
        },
        "p": [
          {
            "en": "The believers had fought, and no commentator read here says otherwise. So what is being denied? At-Tabari answers that Allah ascribed the killing to Himself because He brought it about, and because the believers fought by His command. Others speak of strength. As-Sa'di: you did not kill them by your own power and might, but Allah killed them, in that He helped you to it. Al-Baghawi says it was by His support and His strengthening of them. Al-Qurtubi adds two views: Allah drove the enemy towards them until they were within reach, or He killed them through the angels, whose part is told at 8:12.",
            "bn": "মুমিনরা যে লড়েছিলেন, এখানে পড়া কোনো তাফসীরই তা অস্বীকার করে না। তাহলে নাকচ হচ্ছে কী? তাবারীর জবাব: আল্লাহ হত্যাকে নিজের কাজ বলেছেন, কারণ তিনিই তা ঘটিয়েছেন, আর মুমিনরা লড়েছেন তাঁরই হুকুমে। অন্যরা বলেন শক্তির কথা। সা'দীর ভাষায়, তোমরা নিজেদের শক্তি-সামর্থ্যে তাদের হত্যা করনি, আল্লাহই করেছেন, কারণ তিনি তোমাদের এতে সাহায্য করেছেন। বাগাভী বলেন, তা হয়েছে তাঁর সাহায্যে, আর তিনি তাদের শক্তি জুগিয়েছেন বলে। কুরতুবী আরও দুটি মত আনেন। আল্লাহ শত্রুকে তাদের দিকে ঠেলে এনে একেবারে নাগালে পৌঁছে দিয়েছেন। অথবা তিনি তাদের হত্যা করেছেন ফেরেশতাদের দিয়ে, যাদের কথা ৮:১২-এর আলোচনায় আছে।"
          },
          {
            "en": "Ibn Kathir sets other verses beside it. 3:123 says that Allah helped the believers at Badr when they were weak. 9:25 shows the reverse at Hunayn, where their great number pleased them and availed them nothing. 2:249 gives the rule in the words of Talut's companions: how often a small company has overcome a large company by Allah's leave. Victory, he concludes, does not come from numbers or from armour. It comes from Allah.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও কয়েকটি আয়াত রাখেন। ৩:১২৩ বলে, বদরে মুমিনরা যখন দুর্বল, আল্লাহ তখন তাদের সাহায্য করেছেন। ৯:২৫ দেখায় হুনাইনের উল্টো ছবি: সেখানে নিজেদের বিপুল সংখ্যা দেখে তারা খুশি হয়েছিল, অথচ তা কোনো কাজে আসেনি। আর ২:২৪৯-এ তালূতের সঙ্গীদের মুখে আছে মূল কথাটা: কত ছোট দল আল্লাহর হুকুমে কত বড় দলকে হারিয়ে দিয়েছে! শেষে তিনি বলেন, বিজয় সংখ্যা থেকে আসে না, বর্ম থেকেও না। বিজয় আসে আল্লাহর কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "You Threw, and You Did Not",
          "bn": "ছুঁড়েছিলে, আবার ছোঁড়নি"
        },
        "p": [
          {
            "en": "The second clause turns from the fighters to the Prophet ﷺ alone, and its wording is stranger. Wa-ma ramayta idh ramayta: you did not throw when you threw. The first clause only denied. This one denies and affirms the same act within four Arabic words, and then the verb comes a third time, wa-lakinna llaha rama, but Allah threw. His hand really did throw something, and something about that throw was not his.",
            "bn": "দ্বিতীয় বাক্যটি যোদ্ধাদের ছেড়ে শুধু নবী ﷺ-এর দিকে ফেরে, আর এর গড়ন আরও আশ্চর্য। ওয়ামা রামাইতা ইয রামাইতা: তুমি ছোঁড়নি, যখন তুমি ছুঁড়েছিলে। প্রথম বাক্যে ছিল শুধু 'না'। এখানে চারটি আরবি শব্দের ভেতরে একই কাজ নিয়ে 'না' আর 'হ্যাঁ' দুটোই আছে। তারপর ক্রিয়াটি তৃতীয়বার আসে, ওয়ালাকিন্নাল্লাহা রামা: বরং আল্লাহই ছুঁড়েছেন। তাঁর হাত সত্যিই কিছু ছুঁড়েছিল, আবার সেই ছোঁড়ার মধ্যে এমন কিছু ছিল যা তাঁর নয়।"
          },
          {
            "en": "At-Tabari draws the line most exactly. It was one act: from the Messenger of Allah ﷺ came the tossing and the letting go, and from Allah the causing of it, the aiming of it, and its arrival at those it struck. The Muyassar says Allah carried the throw to the idolaters' faces. As-Sa'di words it as an address to the Prophet ﷺ: it was not by your strength that the dust reached their eyes; We brought it there by Our strength and power.",
            "bn": "সীমারেখাটা সবচেয়ে সূক্ষ্মভাবে টানেন তাবারী। কাজ একটিই। রাসূলুল্লাহ ﷺ-এর দিক থেকে ছিল হাত থেকে ছুঁড়ে দেওয়া। আর আল্লাহর দিক থেকে ছিল তা ঘটানো, নিশানা ঠিক রাখা, আর যাদের গায়ে লাগার কথা তাদের কাছে পৌঁছে দেওয়া। মুয়াসসার বলে, আল্লাহই সেই নিক্ষেপ মুশরিকদের মুখ পর্যন্ত পৌঁছে দিয়েছেন। সা'দী কথাটা সাজান নবী ﷺ-কে সম্বোধন করে: ধুলো তাদের চোখে তোমার শক্তিতে পৌঁছায়নি, আমিই আমার শক্তি ও ক্ষমতায় তা পৌঁছে দিয়েছি।"
          },
          {
            "en": "Al-Qurtubi collects more. Tha'lab takes the thing not thrown to be fear: you did not throw terror into their hearts when you threw the pebbles. Muhammad ibn Yazid says: not by your own strength did you throw, but by Allah's. Abu 'Ubayda is cited for an expression of the Arabs, 'Allah threw for you', meaning He helped you and gave you the upper hand. Some commentators go on from here to people's deeds in general. This article stays with what the verse keeps together: the act, and the One who gave it its reach.",
            "bn": "কুরতুবী আরও কয়েকটি ব্যাখ্যা জড়ো করেন। সা'লাবের মতে যা ছোঁড়া হয়নি তা হলো ভয়: কাঁকর যখন ছুঁড়েছিলে, তাদের অন্তরে আতঙ্ক তুমি ছুঁড়ে দাওনি। মুহাম্মাদ ইবন ইয়াযীদ বলেন, তুমি নিজের শক্তিতে ছোঁড়নি, ছুঁড়েছ আল্লাহর শক্তিতে। আবু উবাইদার সূত্রে আসে আরবদের একটি বাগধারা, 'আল্লাহ তোমার হয়ে ছুঁড়েছেন', মানে তিনি তোমাকে সাহায্য করেছেন, জিতিয়ে দিয়েছেন। কোনো কোনো তাফসীরকার এখান থেকে মানুষের সব কাজের আলোচনায় চলে যান। এ লেখা থাকছে আয়াত যে দুটি কথা একসঙ্গে ধরে রেখেছে সেখানেই: কাজটি, আর যিনি কাজটিকে গন্তব্যে পৌঁছে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Throws, One Verdict",
          "bn": "চার নিক্ষেপ, এক রায়"
        },
        "p": [
          {
            "en": "Which throw is meant? Al-Qurtubi lists four answers. The first is the pebbles thrown at Hunayn, related from Malik. The second is the spear the Prophet ﷺ threw at Ubayy ibn Khalaf at Uhud, from Ibn al-Musayyab; al-Qurtubi calls this weak, because the verse came down straight after Badr. The third is an arrow at Khaybar that flew until it struck Ibn Abi l-Huqayq on his bed. He rejects that too, since Khaybar came long after Uhud, and says the sound account of that death is different.",
            "bn": "কোন নিক্ষেপের কথা এখানে? কুরতুবী চারটি উত্তর তুলে ধরেন। প্রথমটি হুনাইনে ছোঁড়া কাঁকর, এ মত এসেছে মালিক থেকে। দ্বিতীয়টি উহুদে উবাই ইবন খালাফের দিকে নবী ﷺ-এর ছোঁড়া বর্শা, এসেছে ইবনুল মুসাইয়িব থেকে। কুরতুবী একে দুর্বল বলেন, কারণ আয়াতটি নাযিল হয়েছে বদরের ঠিক পরেই। তৃতীয়টি খাইবারের এক তীর, যা উড়ে গিয়ে নিজের বিছানায় থাকা ইবন আবিল হুকাইকের গায়ে লাগে। এটিও তিনি মানেন না, কারণ খাইবার উহুদেরও অনেক পরের ঘটনা। তিনি আরও বলেন, ওই মৃত্যুর সহীহ বিবরণ অন্যরকম।"
          },
          {
            "en": "The fourth is Badr, and he calls it the soundest, because the surah belongs to Badr. Ibn Kathir holds the same, and says it is related from 'Urwa ibn az-Zubayr, Mujahid, 'Ikrima, Qatada and other leading scholars, though the Prophet ﷺ did the like at Hunayn as well. The views about Uhud and Khaybar he finds very strange. Yet he looks for a fair reading: perhaps those who held them meant that the verse covers such throws by its general wording, not that it was revealed about them.",
            "bn": "চতুর্থটি বদর। কুরতুবীর কাছে এটিই সবচেয়ে সহীহ, কারণ সূরাটিই বদরের। ইবন কাসীরও এ মতে। তিনি জানান, উরওয়া ইবনুয যুবাইর, মুজাহিদ, ইকরিমা, কাতাদা ও আরও অনেক ইমাম থেকে এ কথা বর্ণিত, যদিও হুনাইনেও নবী ﷺ একই কাজ করেছিলেন। উহুদ আর খাইবারের মত দুটি তাঁর কাছে খুবই অদ্ভুত। তবু তিনি সেগুলোর একটা ভালো অর্থ খোঁজেন। হয়তো যাঁরা এ কথা বলেছেন তাঁরা বোঝাতে চেয়েছেন, আয়াতের ব্যাপক শব্দ এমন নিক্ষেপকেও শামিল করে, আয়াতটি তা নিয়েই নাযিল হয়েছে এমন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Fistful Against an Army",
          "bn": "এক বাহিনীর সামনে এক মুঠো"
        },
        "p": [
          {
            "en": "At-Tabari gathers the reports on Badr, and they agree on the event more than on its details. Through 'Ali ibn Abi Talha, Ibn 'Abbas (RA) has the Prophet ﷺ take a handful of dust, at the word of Jibril (AS), and throw it in the enemy's faces. Qatada speaks of three stones; Ibn Zayd of three pebbles, to the right, the left and the middle of the army. As-Suddi has 'Ali (RA) hand him pebbles with dust on them. At-Tabari gives the chains and no verdict, so these stand here as reports. The prayer that came before belongs to 8:9.",
            "bn": "বদরের বর্ণনাগুলো তাবারী এক জায়গায় জড়ো করেন। মূল ঘটনায় সেগুলো যতটা মেলে, খুঁটিনাটিতে ততটা নয়। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, জিবরীল (আঃ)-এর কথায় নবী ﷺ এক মুঠো ধুলো নিয়ে শত্রুর মুখের দিকে ছুঁড়ে দেন। কাতাদা বলেন তিনটি পাথরের কথা। ইবন যায়দ বলেন তিনটি কাঁকর: একটি বাহিনীর ডানে, একটি বাঁয়ে, একটি মাঝখানে। সুদ্দীর বর্ণনায় আলী (রাঃ) তাঁর হাতে ধুলোমাখা কাঁকর তুলে দেন। তাবারী সনদ দিয়েছেন, কিন্তু কোনো রায় দেননি। তাই এখানেও এগুলো থাকছে বর্ণনা হিসেবেই। এর আগের দোয়ার কথা আছে ৮:৯-এর আলোচনায়।"
          },
          {
            "en": "What the reports share is a disproportion, and al-Baghawi rests the verse on it. It is in no human being's capacity, he says, to throw a handful of pebbles at the faces of an army so that not an eye among them is left without some of it. Ma'arif al-Qur'an says likewise that such a result was not the direct effect of the throwing but the perfect power of Allah. The hand did what a hand can do. The rest was given.",
            "bn": "সব বর্ণনায় একটা জিনিস এক: এইটুকু মুঠো, আর সামনে গোটা এক বাহিনী। বাগাভী আয়াতের অর্থ দাঁড় করান ঠিক এর উপর। তিনি বলেন, কোনো মানুষের সাধ্য নেই এক মুঠো কাঁকর একটা বাহিনীর মুখের দিকে এমনভাবে ছোঁড়ার, যাতে একটা চোখও বাদ না পড়ে। মাআরিফুল কুরআনও বলে, এমন ফল সরাসরি ছোঁড়া থেকে আসেনি, এসেছে আল্লাহর পূর্ণ কুদরত থেকে। হাত যা পারে, হাত তা করেছে। বাকিটা ছিল দান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Throw Was a Beginning",
          "bn": "ছোঁড়া ছিল শুধু শুরু"
        },
        "p": [
          {
            "en": "What did the handful do when it landed? Ibn Ishaq, in at-Tabari's report, says it was not the throw by itself: there was the help Allah had placed in it for the Prophet ﷺ, and what He cast through it into the enemy's hearts when He defeated them. As-Sa'di describes what followed. The dust reached faces, mouths and eyes, and then the enemy's edge was broken, their strength flagged, and weakness showed among them. Al-Baghawi records another reading, without naming who held it: you did not make it reach them when you threw; Allah made it reach.",
            "bn": "মুঠোটা গিয়ে লাগার পর কী হলো? তাবারীর আনা বর্ণনায় ইবন ইসহাক বলেন, শুধু ছোঁড়াতেই তা হয়নি। আল্লাহ ওই নিক্ষেপে নবী ﷺ-এর জন্য সাহায্য রেখেছিলেন, আর শত্রুদের পরাজিত করার সময় এরই মধ্য দিয়ে তাদের অন্তরে যা ঢালার তা ঢেলে দিয়েছিলেন। এরপর কী ঘটল, তা জানান সা'দী। ধুলো পৌঁছাল তাদের চেহারায়, মুখে আর চোখে। তারপর তাদের ধার ভেঙে গেল, হাতের জোর কমে এল, দুর্বলতা প্রকাশ পেল। বাগাভী আরেকটি ব্যাখ্যা আনেন, কার কথা তা না জানিয়ে: যখন ছুঁড়েছিলে, তুমি তা পৌঁছে দাওনি, পৌঁছে দিয়েছেন আল্লাহ।"
          },
          {
            "en": "Ibn Kathir keeps another detail. In his telling, which comes without a chain, the Prophet ﷺ then ordered the Companions to press the charge in earnest behind the handful, and they did. The gift came first and their effort followed it; it did not take the place of their effort. That sits well with the verse, which denies that the victory was the work of their own strength and never says they stood idle. They still had to go forward, and they still could not call the outcome theirs.",
            "bn": "ইবন কাসীর আরেকটি কথা ধরে রাখেন। তাঁর বিবরণে, যেখানে কোনো সনদ দেওয়া নেই, নবী ﷺ এরপর সাহাবীদের হুকুম দিলেন সেই মুঠোর পেছনে পূর্ণ উদ্যমে এগিয়ে যেতে, আর তাঁরা তা-ই করলেন। দান এসেছে আগে, তাঁদের চেষ্টা এসেছে তার পরে। দান চেষ্টার জায়গা নিয়ে নেয়নি। আয়াতের সঙ্গেও এটা মেলে। আয়াত বলে, বিজয় তাঁদের নিজেদের শক্তির ফল নয়, কিন্তু কোথাও বলে না যে তাঁরা হাত গুটিয়ে বসে ছিলেন। তাঁদের এগোতে হয়েছিল, তবু ফলটাকে নিজেদের বলার উপায় ছিল না।"
          },
          {
            "en": "Sahih Muslim 1777 tells of a handful like it on another day, at Hunayn, and names no verse. Salama (RA) relates that the Prophet ﷺ took a handful of dust from the ground and turned with it to the faces of the enemy, and that Allah filled the eyes of them all from it. That day was not Badr, and the hadith does not tie itself to 8:17. Even so, Salama tells it in the verse's two halves: the Prophet ﷺ takes the handful, and Allah fills the eyes.",
            "bn": "সহীহ মুসলিম ১৭৭৭-এ এমন এক মুঠোর কথা আছে, তবে তা আরেক দিনের, হুনাইনের। সেখানে কোনো আয়াতের উল্লেখ নেই। সালামা (রাঃ) বলেন, নবী ﷺ মাটি থেকে এক মুঠো ধুলো নিয়ে শত্রুদের মুখের দিকে ফিরলেন, আর আল্লাহ তা দিয়ে তাদের প্রত্যেকের দুই চোখ ভরে দিলেন। দিনটি বদরের নয়, আর হাদীসটি নিজেকে ৮:১৭-এর সঙ্গে জোড়ে না। তবু সালামার কথাতেও আয়াতের সেই দুই দিক: মুঠো নেন নবী ﷺ, চোখ ভরে দেন আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bala' That Is Good",
          "bn": "যে বালা আসলে সুন্দর"
        },
        "p": [
          {
            "en": "Then comes the purpose: wa-li-yubliya l-mu'minina minhu bala'an hasana. At-Tabari reads it as favour: so that He may bless the believers with victory over their enemies, with spoils, and with the reward written for their striving. The good bala', he says, is the good and beautiful favour. Al-Qurtubi also says the word means favour here, and al-Baghawi has a great favour, in victory and spoils. Ibn Ishaq adds what the favour is for: that they may know His right by it, and thank Him.",
            "bn": "এরপর আসে উদ্দেশ্যের কথা: ওয়া লিইউবলিয়াল মু'মিনীনা মিনহু বালাআন হাসানা। তাবারী একে পড়েন নিয়ামত হিসেবে: যাতে তিনি মুমিনদের শত্রুর উপর বিজয় দেন, গনীমত দেন, আর তাদের জিহাদের সওয়াব লিখে দেন। তাঁর কথায়, 'সুন্দর বালা' মানে সুন্দর নিয়ামত। কুরতুবীও বলেন, এখানে শব্দটির অর্থ নিয়ামত। বাগাভীর ব্যাখ্যায় তা বিজয় আর গনীমতের বিরাট নিয়ামত। নিয়ামতটা কিসের জন্য, ইবন ইসহাক তা-ও বলে দেন: যাতে তারা এর মধ্য দিয়ে আল্লাহর হক চিনতে পারে, আর তাঁর শোকর করে।"
          },
          {
            "en": "Others keep the word's sense of a test. Ma'arif al-Qur'an explains that Allah tests at times by hardship and at times by comfort, and that this is the second kind: victory is given to see who takes it as His favour and who takes it as his own excellence. As-Sa'di says Allah could have given the believers victory with no fighting at all, but willed to test them and raise them to the highest ranks. The Muyassar joins the two readings, a test and a favour made known. 44:33 uses the same word, and 21:35 and 7:168 speak of testing by good as well as ill.",
            "bn": "অন্যরা শব্দটির পরীক্ষা অর্থই ধরে রাখেন। মাআরিফুল কুরআন বোঝায়, আল্লাহ কখনো পরীক্ষা করেন কষ্ট দিয়ে, কখনো আরাম দিয়ে। এখানে দ্বিতীয়টি। বিজয় দেওয়া হয়েছে এটা দেখতে যে, কে তাকে আল্লাহর দান মনে করে আর কে মনে করে নিজের কৃতিত্ব। সা'দী বলেন, কোনো লড়াই ছাড়াই আল্লাহ মুমিনদের বিজয় দিতে পারতেন। কিন্তু তিনি চেয়েছেন তাদের পরীক্ষা করতে, আর সবচেয়ে উঁচু মর্যাদায় তুলতে। মুয়াসসার দুটি অর্থকেই মেলায়: পরীক্ষাও, আবার নিয়ামত চিনিয়ে দেওয়াও। ৪৪:৩৩-এ একই শব্দ আছে। আর ২১:৩৫ ও ৭:১৬৮ বলে, পরীক্ষা মন্দ দিয়ে যেমন হয়, ভালো দিয়েও হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Heard the Telling Too",
          "bn": "গল্পগুলোও তিনি শুনেছেন"
        },
        "p": [
          {
            "en": "The verse closes on two names: Allah is Hearing, Knowing. At-Tabari applies the first to the Prophet's ﷺ prayer for help, and also to what the believers say and what all creation says. Al-Baghawi: He hears your supplication and knows your intentions. As-Sa'di: He hears what a servant hides and what he declares, and knows the good intentions in his heart and their opposite. If Mujahid's report gives the setting, the names fit it closely. The 'I killed' of the road was heard as surely as the prayer before the battle, and what lay under each was known.",
            "bn": "আয়াত শেষ হয় দুটি নামে: আল্লাহ সব শোনেন, সব জানেন। তাবারীর মতে তিনি শোনেন নবী ﷺ-এর সাহায্য চাওয়ার দোয়া, শোনেন মুমিনদের কথা, শোনেন সমস্ত সৃষ্টির কথাও। বাগাভী বলেন, তিনি তোমাদের দোয়া শোনেন আর তোমাদের নিয়ত জানেন। সা'দী বলেন, বান্দা যা গোপন রাখে আর যা প্রকাশ করে, তিনি দুটোই শোনেন। তার অন্তরের ভালো নিয়ত আর তার উল্টোটাও জানেন। মুজাহিদের বর্ণনা যদি এ আয়াতের পটভূমি হয়, তবে নাম দুটি একেবারে জায়গামতো বসেছে। যুদ্ধের আগের দোয়া যেমন তিনি শুনেছেন, ফেরার পথের 'আমি হত্যা করেছি' কথাটাও তেমনি শুনেছেন। কোন কথার নিচে কী ছিল, তা-ও জেনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Name the Giver Before the Doer",
          "bn": "আগে দাতার নাম, পরে নিজের"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a battle under the Prophet's ﷺ own command and a throw from his own hand, spoken of by Allah, who alone can say what He did there. It licenses nothing against any living person or community. No one may harm another and call it Allah's act, or take for himself words said to the Prophet ﷺ. Used that way, the verse would feed the very pride it came to correct.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: নবী ﷺ-এর নিজের হুকুমে হওয়া এক যুদ্ধ, আর তাঁর নিজের হাতের এক নিক্ষেপ। বলছেন আল্লাহ, আর সেখানে তিনি কী করেছেন তা বলার অধিকার শুধু তাঁরই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও ক্ষতি করে তাকে আল্লাহর কাজ বলার অধিকার কারও নেই। নবী ﷺ-কে বলা কথা নিজের জন্য টেনে নেওয়ার অধিকারও নেই। সেভাবে ব্যবহার করলে, যে অহংকার শোধরাতে আয়াতটি এসেছে, সেটাই আরও বাড়বে।"
          },
          {
            "en": "What does carry over is a way of speaking about good. Ibn Kathir opens his comment by saying that Allah is the One to be praised for whatever good comes from people, since He enabled them and helped them to it. So try the verse on ordinary things: a child taught to read, a debt lifted from someone, a quarrel mended. You did it, and 'when you threw' lets you say so. But how far it reached was given to you. Next time you tell such a story, put the Giver's name before your own, and notice what happens to the rest of it.",
            "bn": "আমাদের জীবনে যা আসে, তা হলো ভালো কাজের কথা বলার একটা ধরন। ইবন কাসীর আলোচনা শুরুই করেন এ কথা দিয়ে: মানুষের কাছ থেকে যত ভালো কাজ আসে, তার সব প্রশংসা আল্লাহর, কারণ তিনিই তাওফীক দিয়েছেন, তিনিই সাহায্য করেছেন। তাই রোজকার জিনিসে আয়াতটি মিলিয়ে দেখুন। কোনো শিশুকে পড়তে শেখালেন, কারও ঘাড় থেকে ঋণের বোঝা নামালেন, কোনো ঝগড়া মিটিয়ে দিলেন। কাজটা আপনিই করেছেন, 'যখন ছুঁড়েছিলে' কথাটা আপনাকে তা বলতেও দেয়। কিন্তু তা কত দূর পৌঁছাল, সেটা আপনাকে দেওয়া হয়েছে। পরের বার এমন গল্প বলার সময় নিজের নামের আগে দাতার নামটা বলুন। দেখুন, বাকি গল্পটা কেমন বদলে যায়।"
          }
        ]
      }
    ]
  },
  "8:19": {
    "sections": [
      {
        "h": {
          "en": "The Last Word to the Beaten",
          "bn": "পরাজিতদের উদ্দেশে শেষ কথা"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and this stretch of it is the debriefing of Badr. Two verses earlier the believers are told that they did not kill the enemy, Allah did, and that the throw was not the Prophet's own throw; 8:18 adds that Allah weakens the plot of those who disbelieve. Then the surah turns its face and speaks to the defeated side directly. This is the last thing said to them before 8:20 turns back to the believers with a command to obey.",
            "bn": "সূরা আনফাল মাদানী, আর এর এই অংশটা বদরের পর্যালোচনা। দুই আয়াত আগে মু'মিনদের বলা হয়েছে, তারা শত্রুকে হত্যা করেনি, আল্লাহই করেছেন, আর নিক্ষেপটাও নবীর ﷺ নিজের নিক্ষেপ ছিল না। ৮:১৮ আয়াত যোগ করে, আল্লাহ কাফিরদের ষড়যন্ত্র অকেজো করে দেন। এরপর সূরা মুখ ফিরিয়ে সরাসরি পরাজিত পক্ষের সঙ্গে কথা বলে। ৮:২০ আয়াতে আবার মু'মিনদের দিকে ফিরে আনুগত্যের হুকুম আসার আগে এটাই তাদের উদ্দেশে শেষ কথা।"
          },
          {
            "en": "The occasion is established and it is unusual, because the verse answers a prayer that the losing side had made. Ibn Kathir traces it through az-Zuhri from Abdullah ibn Tha'laba ibn Su'ayr: on the day of Badr Abu Jahl said, O Allah, whichever of us severed the ties of the womb and brought what is not known, destroy him this day. As-Suddi adds an earlier scene. Before leaving Makkah the idolaters held the coverings of the Ka'ba and asked Allah to give victory to the mightier of the two armies.",
            "bn": "এ আয়াতের শানে নুযূল প্রমাণিত, আর ব্যাপারটা একটু অন্যরকম: আয়াতটি জবাব দিচ্ছে পরাজিত পক্ষেরই করা এক দোয়ার। ইবনু কাসীর এর সূত্র টানেন যুহরী থেকে, আবদুল্লাহ ইবনু সা'লাবা ইবনু সুআইর থেকে: বদরের দিন আবূ জাহল বলেছিল, হে আল্লাহ, আমাদের মধ্যে যে আত্মীয়তার বন্ধন ছিঁড়েছে আর অচেনা জিনিস নিয়ে এসেছে, আজ তাকেই ধ্বংস করুন। সুদ্দী এর আগের আরেকটি দৃশ্য যোগ করেন। মক্কা ছাড়ার আগে মুশরিকরা কা'বার গিলাফ ধরে আল্লাহর কাছে চেয়েছিল, দুই বাহিনীর মধ্যে যেটি বেশি শক্তিশালী, তাকেই জয় দিন।"
          },
          {
            "en": "Al-Qurtubi records both accounts and declines to choose between them, writing that there is no contradiction, since they may have done both. That is the state of the evidence and this article leaves it there. What matters for reading the verse is the shape of what they asked for. It was not a request for their own side to win. It was a request for judgment, staked on the confidence that the other man was the wrongdoer and that heaven would say so.",
            "bn": "কুরতুবী দুটি বর্ণনাই রাখেন, আর কোনোটি বাছাই করতে যান না। তিনি লেখেন, এতে বিরোধ নেই, কারণ তারা দুটোই করে থাকতে পারে। দলিলের অবস্থা এটাই, আর এ লেখাও সেখানেই রেখে দিচ্ছে। আয়াত বুঝতে আসল কথা হলো তারা কী চেয়েছিল তার ধরনটা। এটা নিজের পক্ষের জয় চাওয়া ছিল না। এটা ছিল রায় চাওয়া, আর সেই চাওয়ার ভরসা ছিল এই বিশ্বাসে যে অন্যায়টা অন্য লোকটার, আর আসমান সেটাই বলে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root, Two Outcomes",
          "bn": "এক ধাতু, দুই পরিণতি"
        },
        "p": [
          {
            "en": "The verb and the noun are cut from one root. Istaftahu and al-fath both come from f-t-h, to open, and in this vocabulary the opening runs two ways at once: a verdict handed down and a victory handed over. English cannot hold both in one word, so the translation says decision twice and lets the brackets carry the difference between the decision they wanted and the decision that came. Ad-Dahhak and Ikrimah gloss the clause by swapping in another root altogether: if you sought a judgment, the judgment has come to you.",
            "bn": "ক্রিয়া আর বিশেষ্য দুটোই এক ধাতু থেকে কাটা। ইসতাফতিহূ আর আল-ফাত্হ, দুটোরই মূল ফ-ত-হ, অর্থ খোলা। এ শব্দভাণ্ডারে সেই খোলা একসঙ্গে দুদিকে যায়: এক দিকে নেমে আসা রায়, অন্য দিকে হাতে তুলে দেওয়া জয়। ইংরেজি এক শব্দে দুটো ধরে রাখতে পারে না, তাই সেখানে দুবার মীমাংসা শব্দটি আসে, আর তারা যে মীমাংসা চেয়েছিল আর যে মীমাংসা এসেছে, এ দুইয়ের ফারাক বোঝাতে বন্ধনী লাগে। দাহহাক আর ইকরিমা এ অংশটির ব্যাখ্যায় একেবারে অন্য ধাতু বসিয়ে দেন: তোমরা ফয়সালা চেয়েছিলে, ফয়সালা তোমাদের কাছে এসে গেছে।"
          },
          {
            "en": "Then fi'atukum, your company. A fi'ah is a band, a body of men who stand together, and the word itself says nothing about size; the verse has to add wa law kathurat, even if it should grow numerous, to cover the thing they had been relying on. The clause does not claim their numbers were small, and it does not deny that numbers matter in a fight. It says the numbers will not make them independent of Allah, which is what the verb tughni carries.",
            "bn": "এরপর ফিআতুকুম, তোমাদের দল। ফিআ মানে একদল লোক যারা একসঙ্গে দাঁড়ায়, আর শব্দটি নিজে সংখ্যার কথা কিছুই বলে না। তাই আয়াতকে যোগ করতে হয় ওয়া লাও কাসুরাত, সংখ্যায় বেড়ে গেলেও, যাতে তারা যার উপর ভরসা করছিল সেটাও ধরা পড়ে। এ অংশ বলছে না যে তাদের সংখ্যা কম ছিল, আর যুদ্ধে সংখ্যার কোনো দাম নেই তাও অস্বীকার করছে না। এটা বলছে, সংখ্যা তাদের আল্লাহর মুখাপেক্ষিতা থেকে মুক্ত করবে না। তুগনী ক্রিয়াটি এ কথাই বহন করে।"
          },
          {
            "en": "The condition and its answer are built to mirror each other. In ta'udu na'ud, if you return We return, the same verb twice, the second in the form that answers a condition, and neither one is given an object. Whatever they come back to, He comes back to. Al-Qurtubi also notes the two readings of the closing clause: with a fatha it reads as a reason and hangs on what 8:18 says about the plot being weakened, and with a kasra it begins a fresh sentence.",
            "bn": "শর্ত আর তার জবাব একে অন্যের আয়নার মতো গড়া। ইন তাঊদূ নাউদ, তোমরা ফিরে এলে আমিও ফিরে আসব। একই ক্রিয়া দুবার, দ্বিতীয়টি শর্তের জবাবের রূপে, আর কোনোটির সঙ্গেই কোনো কর্ম বসানো হয়নি। তারা যার দিকে ফিরবে, তিনিও তার দিকেই ফিরবেন। কুরতুবী শেষ অংশটির দুটি কিরাআতও তুলে ধরেন: যবরসহ পড়লে এটা কারণ বোঝায় আর ৮:১৮ আয়াতের ষড়যন্ত্র অকেজো করার কথার সঙ্গে ঝুলে থাকে, আর যেরসহ পড়লে এটা নতুন বাক্য শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Being Addressed",
          "bn": "কথাটা কাকে বলা হচ্ছে"
        },
        "p": [
          {
            "en": "At-Tabari reads the address as spoken to the idolaters who fought at Badr, and he unpacks the request they had made: if you seek Allah's ruling against whichever of the two parties is more severing of kinship and more unjust, then Allah's ruling has come, His giving victory to the wronged over the wronger and to the truthful over the false. He transmits the same reading from ad-Dahhak, Ikrimah, Mujahid and Qatadah, and Qatadah's sentence is the shortest of them: Badr was a verdict, and a lesson for whoever takes lessons.",
            "bn": "তাবারী এ সম্বোধনকে পড়েন বদরে যুদ্ধ করা মুশরিকদের উদ্দেশে বলা কথা হিসেবে, আর তারা কী চেয়েছিল সেটা তিনি খুলে দেন: দুই দলের মধ্যে যে বেশি আত্মীয়তা ছিন্নকারী আর বেশি জালিম, তার বিরুদ্ধে যদি তোমরা আল্লাহর রায় চাও, তবে আল্লাহর রায় এসে গেছে, মজলুমকে জালিমের উপর আর সত্যপন্থীকে মিথ্যাপন্থীর উপর তাঁর জয় দেওয়া। এই একই পাঠ তিনি দাহহাক, ইকরিমা, মুজাহিদ ও কাতাদা থেকে বর্ণনা করেন, আর কাতাদার কথাটাই সবচেয়ে ছোট: বদর ছিল এক ফয়সালা, আর যে শিক্ষা নেয় তার জন্য শিক্ষা।"
          },
          {
            "en": "From Ibn Abbas (RA) at-Tabari carries two glosses, one taking the clause as a request for a verdict and the other as a request for reinforcement, and he records that when Ibn Abbas (RA) was asked whether the address was to the idolaters he answered that he knew it only as that. As-Sa'di works in the same direction and states the irony plainly: they asked Allah to bring His might and His punishment down on the transgressing wrongdoers, and it came down on them.",
            "bn": "ইবনু আব্বাস (রাঃ) থেকে তাবারী দুটি ব্যাখ্যা আনেন। একটিতে এ অংশ রায় চাওয়া, অন্যটিতে সাহায্য চাওয়া। তিনি এটাও লিখে রাখেন, ইবনু আব্বাসকে (রাঃ) যখন জিজ্ঞেস করা হলো সম্বোধনটা মুশরিকদের কি না, তিনি বলেছিলেন, এ ছাড়া অন্য কিছু আমার জানা নেই। সা'দী একই দিকে এগোন, আর ব্যাপারটার মোচড় সোজা কথায় বলে দেন: তারা আল্লাহর কাছে চেয়েছিল সীমালঙ্ঘনকারী জালিমদের উপর তাঁর শক্তি আর শাস্তি নেমে আসুক, আর সেটা নেমে এসেছিল তাদেরই উপর।"
          },
          {
            "en": "Al-Qurtubi is the one who lays out a real disagreement, and he gives three positions. That the address is to the disbelievers, which he attributes to al-Hasan, Mujahid and others. That it is to the believers, so that desisting means desisting from what some of them did in taking spoils and captives before permission, and We will return means We will return to rebuking you. And that the opening clause speaks to the believers while the rest speaks to the disbelievers. He then quotes al-Qushayri: the correct view is that it addresses the disbelievers.",
            "bn": "আসল মতভেদটা সাজিয়ে দেন কুরতুবী, আর তিনি তিনটি মত দেন। এক, সম্বোধন কাফিরদের; এ মত তিনি হাসান, মুজাহিদ ও অন্যদের দিকে নিসবত করেন। দুই, সম্বোধন মু'মিনদের, তাহলে বিরত হওয়া মানে অনুমতির আগে গনীমত আর বন্দী নেওয়ার যে কাজ তাদের কেউ করেছিল তা থেকে বিরত হওয়া, আর আমিও ফিরে আসব মানে তোমাদের ধমক দেওয়ায় ফিরে আসব। তিন, শুরুর অংশ মু'মিনদের উদ্দেশে আর বাকিটা কাফিরদের উদ্দেশে। এরপর তিনি কুশাইরীর কথা তুলে দেন: সহীহ মত হলো, এটা কাফিরদের উদ্দেশেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Report Actually Is",
          "bn": "বর্ণনাটি আসলে কী"
        },
        "p": [
          {
            "en": "The four tafsirs consulted for this verse attach no saying of the Prophet ﷺ to it, and that is worth stating rather than filling with something borrowed. What they do attach is a report about a man's speech. Ibn Kathir names the chain, Ibn Ishaq and others through az-Zuhri from Abdullah ibn Tha'laba ibn Su'ayr, and then says where it is collected: Imam Ahmad recorded it in his Musnad, an-Nasa'i in the tafsir section of his Sunan, and al-Hakim brought it in the Mustadrak.",
            "bn": "এ আয়াতের জন্য যে চারটি তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবীর ﷺ কোনো বাণী জুড়ে দেয়নি। বাইরে থেকে কিছু ধার করে ফাঁক ভরানোর চেয়ে কথাটা খোলাখুলি বলে দেওয়াই ভালো। তাঁরা যা জুড়ে দেন, তা একজন মানুষের কথার বর্ণনা। ইবনু কাসীর সনদটি বলে দেন: ইবনু ইসহাক ও অন্যরা যুহরী থেকে, আবদুল্লাহ ইবনু সা'লাবা ইবনু সুআইর থেকে। তারপর জানান কোথায় এটি সংকলিত: ইমাম আহমাদ তাঁর মুসনাদে, নাসাঈ তাঁর সুনানের তাফসীর অংশে, আর হাকিম তাঁর মুসতাদরাকে।"
          },
          {
            "en": "Al-Hakim's verdict is worth quoting as his own and not as anyone else's: sahih by the criteria of the two Shaykhs, though the two of them did not record it. That second half is the part a reader should keep, because it says exactly where the report stands. It is in neither Sahih, it is graded by a later collector, and what it preserves is not a ruling or a promise but the sentence a man shouted in a battle line. The weight of the verse does not rest on it.",
            "bn": "হাকিমের রায়টি তাঁরই রায় হিসেবে তুলে ধরাই ঠিক, অন্য কারও হিসেবে নয়: দুই শাইখের শর্ত অনুযায়ী সহীহ, যদিও তাঁরা দুজন এটি সংকলন করেননি। শেষ অর্ধেকটাই পাঠকের মনে রাখার মতো, কারণ ওটাই বলে দেয় বর্ণনাটির অবস্থান ঠিক কোথায়। এটি কোনো সহীহ গ্রন্থে নেই, এর মান দিয়েছেন পরের যুগের এক সংকলক, আর এতে যা রক্ষা পেয়েছে তা কোনো বিধান বা ওয়াদা নয়, যুদ্ধের কাতারে দাঁড়িয়ে এক লোকের চিৎকার করে বলা একটি বাক্য। আয়াতের ভার এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses That Answer Back",
          "bn": "যে আয়াতগুলো জবাব দেয়"
        },
        "p": [
          {
            "en": "8:32 belongs beside this verse and the commentators put it there. It records another of their prayers: O Allah, if this should be the truth from You, then rain down upon us stones from the sky. Set next to our verse it turns an incident into a habit, a settled readiness to dare Allah to close the matter. 8:36 shows the same confidence spent in another currency, wealth poured out to turn people from the way of Allah, and ending in regret.",
            "bn": "৮:৩২ আয়াতের জায়গা এ আয়াতের পাশেই, আর মুফাসসিরগণ সেখানেই রেখেছেন। সেখানে তাদের আরেকটি দোয়ার কথা আছে: হে আল্লাহ, এটা যদি আপনার কাছ থেকে আসা সত্য হয়, তবে আমাদের উপর আসমান থেকে পাথর বর্ষণ করুন। আমাদের আয়াতের পাশে রাখলে বোঝা যায়, এটা একবারের ঘটনা ছিল না, ছিল তাদের স্বভাব: আল্লাহকে চ্যালেঞ্জ করে বিষয়টা মিটিয়ে ফেলতে বলার পাকা অভ্যাস। ৮:৩৬ আয়াত দেখায়, সেই একই আত্মবিশ্বাস তারা অন্যভাবেও খরচ করেছে: আল্লাহর পথ থেকে মানুষ ফেরাতে সম্পদ ঢেলেছে, আর শেষে পেয়েছে আফসোস।"
          },
          {
            "en": "17:8 carries the same clause almost word for word, spoken about the Children of Israel: but if you return, We will return. That makes the sentence a standing rule rather than a threat aimed at Quraysh alone. 9:25 is the sharpest of the sisters, because it turns the warning toward the believers themselves: on the day of Hunayn your great numbers pleased you, and they did not avail you at all. The verb about availing is the one our verse uses.",
            "bn": "১৭:৮ আয়াতে প্রায় হুবহু একই কথা আছে, তবে বলা হয়েছে বানী ইসরাঈল সম্পর্কে: তোমরা যদি আবার কর, আমিও আবার করব। ফলে বাক্যটি শুধু কুরাইশকে লক্ষ্য করে দেওয়া হুমকি থাকে না, হয়ে যায় একটা স্থায়ী নিয়ম। এ ধরনের আয়াতগুলোর মধ্যে সবচেয়ে ধারালো ৯:২৫, কারণ সেখানে হুঁশিয়ারিটা মু'মিনদের নিজেদের দিকেই ঘুরে যায়: হুনায়নের দিন তোমাদের সংখ্যাধিক্য তোমাদের মুগ্ধ করেছিল, অথচ তা তোমাদের কোনো কাজেই আসেনি। 'কাজে আসা' বোঝাতে সেখানে যে ক্রিয়া, আমাদের আয়াতেও সেটাই।"
          },
          {
            "en": "8:12 supplies the closing clause from the other side, where Allah tells the angels I am with you, so strengthen those who have believed; al-Qurtubi's reading with a fatha ties our clause into that neighbourhood. 3:13 stands a little further off and looks back at the same field, calling the two armies a sign for those with eyes, one fighting in the cause of Allah and the other of disbelievers, with the count looking one way and the outcome going the other.",
            "bn": "৮:১২ আয়াত শেষ অংশটাকে অন্য দিক থেকে পূর্ণ করে। সেখানে আল্লাহ ফেরেশতাদের বলেন, আমি তোমাদের সঙ্গে আছি, সুতরাং মু'মিনদের দৃঢ় রাখ। কুরতুবীর যবরসহ পাঠ আমাদের অংশটিকে আশপাশের ওই আয়াতগুলোর সঙ্গেই বেঁধে দেয়। ৩:১৩ আয়াত একটু দূরে দাঁড়িয়ে একই রণক্ষেত্রের দিকে ফিরে তাকায়। সেখানে দুই বাহিনীকে বলা হয়েছে চোখওয়ালাদের জন্য নিদর্শন: এক দল লড়ছে আল্লাহর পথে, অন্য দল কাফির। সংখ্যা দেখে মনে হয় এক রকম, আর ফল হয় উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Door in the Middle",
          "bn": "মাঝখানের দরজা"
        },
        "p": [
          {
            "en": "The first thing to take from the verse is a caution about the prayer itself. Asking for a matter to be settled sounds pious and can be the least examined thing a person does all year. They asked for the more kin-severing of the two parties to be destroyed, and the request was granted precisely, which is the risk built into that kind of asking. Before praying for a settlement, it is worth saying out loud which side of the settlement you expect to be standing on.",
            "bn": "এ আয়াত থেকে প্রথম যা নেওয়ার, তা এই দোয়া নিয়েই একটা সতর্কতা। কোনো বিষয়ের ফয়সালা চাওয়া শুনতে দীনদারির মতো লাগে, অথচ সারা বছরে মানুষ যা যা করে তার মধ্যে এটাই হতে পারে সবচেয়ে কম যাচাই করা কাজ। তারা চেয়েছিল দুই দলের মধ্যে যে বেশি আত্মীয়তা ছিন্নকারী সে ধ্বংস হোক, আর চাওয়াটা অক্ষরে অক্ষরে কবুল হয়েছিল। এ ধরনের চাওয়ার ভেতরেই ঝুঁকিটা গাঁথা। ফয়সালা চাওয়ার আগে মুখে বলে নেওয়া ভালো, সেই ফয়সালায় আপনি কোন পাশে থাকার আশা করছেন।"
          },
          {
            "en": "The second is the door standing in the middle of the verse. And if you desist, it is best for you, spoken to men who had just been beaten in the field, and worded as their benefit rather than as terms handed to a loser. The Quran does not close the account here. It names an exit and recommends it in the same breath as the warning. Anyone carrying a grievance against people who tried to harm them has a model in that clause.",
            "bn": "দ্বিতীয়টি আয়াতের মাঝখানে দাঁড়িয়ে থাকা দরজা। আর যদি তোমরা বিরত হও, তবে তা তোমাদের জন্যই ভালো। কথাটা বলা হচ্ছে সদ্য মাঠে মার খাওয়া লোকদের, আর বলা হচ্ছে তাদের লাভ হিসেবে, পরাজিতের হাতে ধরিয়ে দেওয়া শর্ত হিসেবে নয়। কুরআন এখানে হিসাব বন্ধ করে দেয় না। হুঁশিয়ারির সঙ্গে একই শ্বাসে সে বেরিয়ে আসার পথ দেখায় আর সেটারই পরামর্শ দেয়। যারা ক্ষতি করতে চেয়েছিল, তাদের বিরুদ্ধে মনে ক্ষোভ পুষে রাখা যে কারও জন্য এ অংশে একটা নমুনা আছে।"
          },
          {
            "en": "The third comes from as-Sa'di and it changes how the last clause is heard. Whoever has Allah with him is the one given victory, he writes, even if he is weak and few in number; then he adds that this accompaniment is according to the deeds of faith the believers actually carry out. So when an enemy prevails over them at some times, that is from their own shortcoming and not a failure in the promise. Read that way the clause is a standard to be met rather than a guarantee to be held.",
            "bn": "তৃতীয়টি আসে সা'দীর কাছ থেকে, আর তা শেষ অংশটা শোনার ধরনই বদলে দেয়। তিনি লেখেন, আল্লাহ যার সঙ্গে আছেন সে-ই জয়ী, সে দুর্বল হোক আর সংখ্যায় কম হোক। এরপর তিনি যোগ করেন, এই সঙ্গে থাকাটা মু'মিনরা ঈমানের যেসব আমল সত্যিই আদায় করে তার মাপেই হয়। তাই কোনো সময় শত্রু তাদের উপর প্রবল হলে সেটা তাদের নিজেদের ঘাটতি থেকেই, ওয়াদার কোনো ত্রুটি থেকে নয়। এভাবে পড়লে এ অংশ হাতে ধরে রাখার নিশ্চয়তা নয়, পূরণ করার মতো এক মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Without Daring",
          "bn": "চাওয়া, তবে চ্যালেঞ্জ নয়"
        },
        "p": [
          {
            "en": "This verse is not a supplication and will not become one; it is a warning with an opening left inside it. The Quran supplies the prayer that belongs on the other side of this scene at 3:147, where the people who held their ground are quoted as saying only this: our Lord, forgive us our sins and the excess committed in our affairs, and plant our feet firmly, and give us victory over the disbelieving people. The order of the three requests is the lesson.",
            "bn": "এ আয়াত দোয়া নয়, দোয়া হয়েও উঠবে না। এটা হুঁশিয়ারি, তবে তার ভেতরে একটা পথ খোলা রাখা আছে। এ দৃশ্যের উল্টো দিকে যে দোয়া মানায়, কুরআন তা দিয়েছে ৩:১৪৭ আয়াতে। যারা নিজেদের জায়গায় অটল ছিল, কুরআন তাদের মুখে কেবল এই কথাটুকুই তুলে ধরেছে: হে আমাদের রব, আমাদের গুনাহ আর আমাদের কাজে আমাদের বাড়াবাড়ি মাফ করে দিন, আমাদের পা মজবুত রাখুন, আর কাফির সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন। তিনটি চাওয়া কোন ক্রমে এসেছে, সেটাই এখানে শিক্ষা।"
          },
          {
            "en": "If you want this verse's caution in a sentence of your own, it can be said in the verse's own vocabulary and offered as nothing more than that: O Allah, do not let me ask You for a verdict I have not first weighed against myself, and if a verdict falls against me, make me one who desists rather than one who returns. That is a supplication put together from the words of the verse. It is not a Sunnah du'a and must not be passed on as one.",
            "bn": "এ আয়াতের সতর্কবার্তা যদি নিজের একটি বাক্যে বলতে চান, তবে আয়াতের শব্দ দিয়েই বলা যায়, এর বেশি কিছু দাবি না করে: হে আল্লাহ, যে ফয়সালা আগে নিজের ওপর মেপে দেখিনি, তা আপনার কাছে চাইতে দেবেন না। আর ফয়সালা যদি আমার বিপক্ষে যায়, আমাকে তাদের দলে রাখুন যারা থেমে যায়, তাদের দলে নয় যারা আবার ফিরে আসে। এটা আয়াতের শব্দ জুড়ে বানানো দোয়া মাত্র। এটা সুন্নাহর দোয়া নয়, সুন্নাহর দোয়া বলে চালানোও যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Asking",
          "bn": "নিজের চাওয়া নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "When did I last ask for a matter to be settled without first asking myself which side of the settlement I would be standing on? If something I pushed hard for turned out badly, did I read that outcome as an answer, or file it away as bad luck and keep pushing? And is there anything in my life right now that I have been calling a defeat, when this verse would call it an opening and tell me to take it?",
            "bn": "শেষ কবে আমি কোনো বিষয়ের ফয়সালা চেয়েছি, অথচ আগে নিজেকে জিজ্ঞেস করিনি সেই ফয়সালায় আমি কোন পাশে দাঁড়িয়ে থাকব? যে কাজের পেছনে জোর দিয়ে লেগে ছিলাম সেটা খারাপ হলে আমি কি সেই পরিণামকে জবাব হিসেবে পড়েছি, নাকি কপাল বলে সরিয়ে রেখে আবার একই জোর দিয়েছি? আর আমার জীবনে এখন এমন কিছু আছে কি, যাকে আমি হার বলে ডাকছি, অথচ এ আয়াত তাকে বলত খোলা পথ আর বলত সেটা ধরে নাও?"
          },
          {
            "en": "Two more, closer to the bone. What is the company I am actually leaning on, the backing or the group or the numbers whose size quietly settles my nerves, and what would be left standing if it were taken away tomorrow? And if Allah's being with the believers is measured by what they actually do, then what in this week of mine would be counted on that side of it?",
            "bn": "আরও দুটি, একটু বেশি গায়ে লাগার মতো। আমি আসলে কোন দলের উপর হেলান দিয়ে আছি? সেই সমর্থন, সেই জমায়েত, সেই সংখ্যা, যার আকার চুপচাপ আমার স্নায়ু ঠান্ডা রাখে। কাল যদি ওটা সরে যায়, দাঁড়িয়ে থাকবে কী? আর মু'মিনদের সঙ্গে আল্লাহর থাকার মাপ যদি তাদের আমলই হয়, তবে আমার এই সপ্তাহের কোন কাজটা ওই পাশে গোনা হবে?"
          }
        ]
      }
    ]
  },
  "8:20": {
    "sections": [
      {
        "h": {
          "en": "Orders Straight After Badr",
          "bn": "বদরের পরপরই হুকুম"
        },
        "p": [
          {
            "en": "The preceding verses are a debriefing of Badr. They tell the believers that Allah, not they, killed the enemy (8:17), that He weakens the plot of the disbelievers (8:18), and, at the close of 8:19, that He is with the believers. Then the address turns: O you who have believed, obey Allah and His Messenger, and do not turn away from him while you hear. The victory has been described; now comes what it asks of those who won it.",
            "bn": "এর আগের আয়াতগুলো বদরের হিসাব-নিকাশ। মুমিনদের বলা হয়েছে, শত্রুকে তারা নয়, আল্লাহই হত্যা করেছেন (৮:১৭)। কাফিরদের চক্রান্ত তিনিই দুর্বল করে দেন (৮:১৮)। আর ৮:১৯ আয়াতের শেষে বলা হয়েছে, আল্লাহ মুমিনদের সঙ্গে আছেন। এরপর সম্বোধন ঘুরে যায়: হে মুমিনগণ, আল্লাহ ও তাঁর রসূলের আনুগত্য কর, আর শুনতে থাকা অবস্থায় তাঁর থেকে মুখ ফিরিয়ে নিয়ো না। জয়ের কথা বলা শেষ। এবার পালা সেই জয় বিজয়ীদের কাছে কী দাবি করে, তার।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as the other half of a lesson begun at 8:13, where the Makkans' defeat is explained: they were hostile to Allah and His Messenger, and their numbers and equipment did not save them. Here, it says, the same matter is taken up from the Muslims' side. Small and poorly equipped, they won only through Allah's help, and that help, in Ma'arif's words, is the outcome of their obedience. So obedience is what they must hold to firmly.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে দেখে এমন এক শিক্ষার অপর অর্ধেক হিসেবে, যার শুরু ৮:১৩ আয়াতে। সেখানে মক্কাবাসীদের পরাজয়ের কারণ বলা হয়েছে: তারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করেছিল, আর সংখ্যা ও অস্ত্রশস্ত্র তাদের বাঁচাতে পারেনি। মাআরিফের মতে এখানে একই বিষয় দেখা হচ্ছে মুসলমানদের দিক থেকে। সংখ্যায় কম, সরঞ্জামে দুর্বল একটি বাহিনী জিতেছিল কেবল আল্লাহর সাহায্যে। আর মাআরিফের ভাষায়, সেই সাহায্য তাদের আনুগত্যেরই ফল। তাই আনুগত্যই সেই জিনিস, যা তাদের শক্ত করে আঁকড়ে থাকতে হবে।"
          },
          {
            "en": "As-Sa'di draws the link from the verse just before. Having told them that He is with the believers, Allah commands them to carry out what faith requires, the faith through which they come to have His being with them. On this reading the command is not a new subject but follows from the promise that closed 8:19, and the verse itself names what faith requires: obedience to Allah and His Messenger.",
            "bn": "সা'দী যোগসূত্রটা টানেন ঠিক আগের আয়াত থেকে। আল্লাহ জানিয়েছেন যে তিনি মুমিনদের সঙ্গে আছেন। তারপর তাদের হুকুম দিয়েছেন ঈমানের দাবি পূরণ করতে, যে ঈমানের মাধ্যমে তারা আল্লাহর সঙ্গ লাভ করে। এভাবে পড়লে হুকুমটা নতুন কোনো প্রসঙ্গ নয়। ৮:১৯ আয়াত যে প্রতিশ্রুতি দিয়ে শেষ হয়েছে, এটা তারই ধারাবাহিকতা। আর ঈমানের সেই দাবি কী, আয়াত নিজেই বলে দেয়: আল্লাহ ও তাঁর রসূলের আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers, or Believers by Tongue",
          "bn": "মুমিন, নাকি কেবল মুখের মুমিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with the question of who is being spoken to. The address, he says, is to the believers who affirm the truth. Allah singles them out with it, leaving the hypocrites aside, as a mark of honour, and renews for them the command to obey Allah and the Messenger and the prohibition on turning away from him. This, he records, is the view of the majority. At-Tabari's paraphrase of the opening points the same way: O you who have affirmed Allah and His Messenger as true.",
            "bn": "কুরতুবী শুরু করেন এই প্রশ্ন দিয়ে: কাদের সম্বোধন করা হচ্ছে? তাঁর মতে সম্বোধন সেই মুমিনদের প্রতি, যারা সত্যকে সত্য বলে মেনে নিয়েছে। মুনাফিকদের বাদ রেখে আল্লাহ তাদের আলাদা করে ডেকেছেন সম্মান দেখাতে। আল্লাহ ও রসূলের আনুগত্যের আদেশ তাদের জন্য নতুন করে দিয়েছেন, আর তাঁর থেকে মুখ ফেরাতে নিষেধ করেছেন। কুরতুবী বলেন, এটাই অধিকাংশ আলেমের মত। তাবারীর ব্যাখ্যাও একই দিকে যায়। আয়াতের শুরুটা তিনি খুলে বলেন এভাবে: হে তোমরা যারা আল্লাহ ও তাঁর রসূলকে সত্য বলে মেনেছ।"
          },
          {
            "en": "A group took the other side: the address is to the hypocrites, meaning, O you who have believed with your tongues only. Al-Qurtubi quotes Ibn 'Atiyya's answer: possible, though remote, and very weak, because Allah describes those He addresses here with iman, and iman is affirmation, of which the hypocrites have no share. Further off still, al-Qurtubi adds, is the view that the address is to the Children of Israel, which he calls foreign to the verse.",
            "bn": "একদল আলেম উল্টো কথা বলেছেন: এখানে সম্বোধন মুনাফিকদের প্রতি, আর অর্থ হলো, হে তোমরা যারা শুধু মুখে ঈমান এনেছ। কুরতুবী এর জবাবে ইবন আতিয়্যার কথা উদ্ধৃত করেন। এমন পড়া দূরবর্তী হলেও সম্ভব, তবে খুবই দুর্বল। কারণ আল্লাহ এখানে যাদের ডেকেছেন, তাদের পরিচয় দিয়েছেন ঈমান দিয়ে। আর ঈমান মানে সত্য বলে মেনে নেওয়া, যার ছিটেফোঁটাও মুনাফিকদের মধ্যে নেই। কুরতুবী যোগ করেন, এর চেয়েও দূরের মত হলো সম্বোধনটা বনী ইসরাইলের প্রতি। এ মতকে তিনি আয়াতের সঙ্গে সম্পর্কহীন বলেছেন।"
          },
          {
            "en": "Ibn Ishaq's gloss, which at-Tabari carries (no. 15852), sharpens the command without taking up who is addressed: do not oppose his command while you are hearing his word and you claim to be of him. The hearer is measured against what he says of himself: he claims to belong to the Messenger, and he hears him. Ibn Kathir reports that Ibn Ishaq took the next verse, 8:21, to be about the hypocrites, who pretend to hear and obey and do neither.",
            "bn": "তাবারী ইবন ইসহাকের যে ব্যাখ্যা বর্ণনা করেছেন (নং ১৫৮৫২), তা কাদের সম্বোধন করা হয়েছে সে প্রশ্নে যায় না, তবে আদেশটাকে আরও ধারালো করে: তাঁর আদেশের বিরোধিতা কোরো না, যখন তোমরা তাঁর কথা শুনছ, আর দাবি করছ যে তোমরা তাঁরই লোক। শ্রোতাকে মাপা হচ্ছে তার নিজের দাবি দিয়েই। সে বলে সে রসূলের লোক, আর রসূলের কথা সে শুনছেও। ইবন কাসীর জানান, ইবন ইসহাক পরের আয়াত ৮:২১-কে মুনাফিকদের সম্পর্কে বলে মনে করতেন, যারা শোনার আর মানার ভান করে, অথচ কোনোটাই করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Back Turned Off the Field",
          "bn": "ময়দানের বাইরেও পিঠ ফেরানো"
        },
        "p": [
          {
            "en": "Ati'u Allaha wa rasulah: obey Allah and His Messenger. At-Tabari gives the command two sides: obey in what He has commanded you and in what He has forbidden you. As-Sa'di and the Muyassar say the same. Ibn Kathir adds a second edge: Allah commands His believing servants to obey Him and His Messenger, and rebukes them for opposing him and for imitating the disbelievers who reject him and set themselves against him.",
            "bn": "আতীউল্লাহা ওয়া রসূলাহু: আল্লাহ ও তাঁর রসূলের আনুগত্য কর। তাবারী আদেশটির দুটি দিক খুলে দেখান: তিনি যা করতে বলেছেন তাতে আনুগত্য, আর যা থেকে নিষেধ করেছেন তাতেও আনুগত্য। সা'দী ও মুয়াসসারও একই কথা বলেন। ইবন কাসীর আরেকটা দিক যোগ করেন। আল্লাহ তাঁর মুমিন বান্দাদের নিজের ও রসূলের আনুগত্যের আদেশ দিচ্ছেন। সেই সঙ্গে ধমক দিচ্ছেন রসূলের বিরোধিতা করার জন্য, আর সেই কাফিরদের অনুকরণ করার জন্য, যারা তাঁকে অস্বীকার করে এবং জেদ ধরে তাঁর বিরুদ্ধে দাঁড়ায়।"
          },
          {
            "en": "Wa la tawallaw 'anhu: and do not turn away from him. Al-Qurtubi defines tawalli as i'rad, turning aside; al-Baghawi glosses it the same way. At-Tabari's paraphrase is more bodily: do not turn your backs on the Messenger of Allah ﷺ, opposing his command and his prohibition. His verb, tudbiru, shares a root with al-adbar, the backs, in 8:15, where a verb from the root of tawallaw is used for turning one's back in flight. The battle verses forbade a back turned to the enemy; this one forbids a back turned to the Messenger.",
            "bn": "ওয়া লা তাওয়াল্লাও আনহু: আর তাঁর থেকে মুখ ফিরিয়ে নিয়ো না। কুরতুবী তাওয়াল্লির অর্থ করেন ই'রাদ, অর্থাৎ পাশ কাটিয়ে সরে যাওয়া। বাগাভীর ব্যাখ্যাও তাই: তাঁকে উপেক্ষা কোরো না। তাবারীর ভাষা আরও শরীরী। তাঁর ব্যাখ্যায়: রসূলুল্লাহ ﷺ-এর দিকে পিঠ ফিরিয়ো না, তাঁর আদেশ-নিষেধের বিরুদ্ধে গিয়ে। তাবারী যে ক্রিয়া ব্যবহার করেছেন, তুদবিরূ, তার ধাতু আর ৮:১৫ আয়াতের আল-আদবার (পিঠ) শব্দের ধাতু একই। ওই আয়াতে শত্রুর সামনে থেকে পিঠ ফিরিয়ে পালানোর জন্য যে ক্রিয়া এসেছে, তা আর তাওয়াল্লাও একই ধাতুর। যুদ্ধের আয়াতগুলো শত্রুর দিকে পিঠ ফেরাতে নিষেধ করেছিল। এ আয়াত নিষেধ করছে রসূলের দিকে পিঠ ফেরাতে।"
          },
          {
            "en": "Ibn Kathir spells out what turning away covers: leaving off obedience to him, leaving off carrying out his commands, and leaving off keeping away from what he forbade. On this gloss, turning away is not only a dramatic exit from the faith. A duty quietly left undone and a prohibition quietly crossed are both inside it, and both happen to people who would never call what they are doing turning away.",
            "bn": "মুখ ফেরানোর মধ্যে কী কী পড়ে, ইবন কাসীর তা খুলে বলেন: তাঁর আনুগত্য ছেড়ে দেওয়া, তাঁর আদেশ পালন ছেড়ে দেওয়া, আর তিনি যা নিষেধ করেছেন তা থেকে বিরত থাকা ছেড়ে দেওয়া। এ ব্যাখ্যায় মুখ ফেরানো মানে কেবল দ্বীন ছেড়ে নাটকীয়ভাবে বেরিয়ে যাওয়া নয়। চুপচাপ বাদ পড়ে যাওয়া একটা ফরজ, চুপচাপ পেরিয়ে যাওয়া একটা নিষেধের সীমা, দুটোই এর ভেতরে পড়ে। আর দুটোই ঘটে এমন মানুষের জীবনে, যারা নিজের কাজকে কখনো মুখ ফেরানো বলে ভাববে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names, One Pronoun",
          "bn": "দুই নাম, এক সর্বনাম"
        },
        "p": [
          {
            "en": "The command names two, Allah and His Messenger, but the pronoun that follows is singular: 'anhu, from him, and not 'anhuma, from the two of them. Al-Qurtubi asks why and answers in a line: because obedience to the Messenger is obedience to Him. He sets beside it 9:62, where the Qur'an says that Allah and His Messenger are more worthy that they should please Him, again two names carried by one pronoun. The Qur'an's own wording at 4:80 states the equation outright: whoever obeys the Messenger has obeyed Allah.",
            "bn": "আদেশে নাম দুটি, আল্লাহ ও তাঁর রসূল। কিন্তু পরে যে সর্বনাম এসেছে, তা একবচন: আনহু, তাঁর থেকে। আনহুমা, অর্থাৎ তাঁদের দুজনের থেকে, বলা হয়নি। কুরতুবী প্রশ্নটা তোলেন, আর এক বাক্যে উত্তর দেন: কারণ রসূলের আনুগত্যই আল্লাহর আনুগত্য। এর পাশে তিনি রাখেন ৯:৬২ আয়াত, যেখানে কুরআন বলছে, আল্লাহ ও তাঁর রসূলই সন্তুষ্ট করার বেশি হকদার। সেখানেও দুই নাম, সর্বনাম একটি। ৪:৮০ আয়াতে কুরআন কথাটা সরাসরিই বলে দিয়েছে: যে রসূলের আনুগত্য করল, সে আল্লাহরই আনুগত্য করল।"
          },
          {
            "en": "The other commentators point the singular elsewhere. At-Tabari takes it to mean the Messenger. As-Sa'di takes it to mean the command itself: do not turn away from this matter, which is obedience to Allah and to His Messenger. The readings differ over what the pronoun refers to. On al-Qurtubi's reasoning and as-Sa'di's alike, what the believers may not leave is one obedience, not two to be weighed against each other; at-Tabari's gloss keeps the eye on the Messenger, through whom it is given.",
            "bn": "অন্য তাফসীরকারেরা একবচন সর্বনামটিকে অন্য দিকে নিয়ে যান। তাবারীর মতে এর অর্থ রসূল। সা'দীর মতে এটি কোনো ব্যক্তিকে নয়, আদেশটিকেই বোঝায়: এই বিষয় থেকে মুখ ফিরিয়ো না, যা হলো আল্লাহর আনুগত্য ও তাঁর রসূলের আনুগত্য। সর্বনামটি কার দিকে ফিরছে, তা নিয়ে মতগুলো আলাদা। কুরতুবীর যুক্তিতে আর সা'দীর ব্যাখ্যায়, দুই জায়গাতেই মুমিনদের যা ছাড়তে নিষেধ করা হচ্ছে তা একটিই আনুগত্য, দুটি আলাদা আনুগত্য নয় যে একটাকে অন্যটার বিপরীতে মাপা যাবে। তাবারীর ব্যাখ্যা নজর রাখে রসূলের উপর, যাঁর মাধ্যমে সেই আনুগত্য আদায় হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Words Still Sound",
          "bn": "কথা যখন কানে বাজছে"
        },
        "p": [
          {
            "en": "Wa antum tasma'un: while you hear. Al-Qurtubi parses it as a subject and predicate standing in the place of a hal, a clause describing the state in which an act is done. So the verse forbids turning away in a particular condition, with the words reaching the ears of the one who turns. What exactly is heard, the commentators answer in several ways.",
            "bn": "ওয়া আনতুম তাসমাঊন: যখন তোমরা শুনছ। কুরতুবীর ব্যাকরণ-বিশ্লেষণে এটি উদ্দেশ্য-বিধেয় মিলে একটি বাক্য, যা হাল-এর জায়গায় বসেছে। হাল মানে এমন অংশ, যা বলে দেয় কাজটা কোন অবস্থায় হচ্ছে। তাই আয়াত নিষেধ করছে একটা বিশেষ অবস্থায় মুখ ফেরাতে, যখন যে মুখ ফেরাচ্ছে তার কানে কথাগুলো পৌঁছাচ্ছে। ঠিক কী শোনা হচ্ছে, তাফসীরকারেরা তার উত্তর দেন কয়েক রকমে।"
          },
          {
            "en": "At-Tabari: you hear his command to you and his prohibition, and you believe in it. Al-Qurtubi and the Muyassar: you hear the proofs and clear evidences of the Qur'an recited to you; al-Baghawi: the Qur'an and its admonitions. As-Sa'di gathers the Qur'an's contents: what is recited to you from Allah's Book, its commands, its charges and its counsels. Ibn Kathir puts it in terms of knowledge rather than sound: after you have come to know what he called you to. On every reading, the people addressed are people the message has already reached.",
            "bn": "তাবারী বলেন: তোমরা শুনছ তোমাদের প্রতি তাঁর আদেশ ও নিষেধ, আর তাতে তোমরা ঈমানও রাখ। কুরতুবী ও মুয়াসসারের মতে: কুরআনের যে দলিল-প্রমাণ তোমাদের তিলাওয়াত করে শোনানো হচ্ছে, তা তোমরা শুনছ। বাগাভীর ভাষায়: কুরআন ও তার নসিহত। সা'দী কুরআনের ভেতরের সবকিছু একসঙ্গে ধরেন: আল্লাহর কিতাব থেকে যা তোমাদের পড়ে শোনানো হয়, তার আদেশ, তার অসিয়ত আর তার উপদেশ। ইবন কাসীর কথাটা বলেন আওয়াজের বদলে জ্ঞানের ভাষায়: তিনি তোমাদের কিসের দিকে ডেকেছেন, তা জেনে যাওয়ার পর। যে ব্যাখ্যাই ধরা হোক, সম্বোধিত মানুষেরা এমন লোক, যাদের কাছে বার্তা আগেই পৌঁছে গেছে।"
          },
          {
            "en": "As-Sa'di then gives the clause its weight: to turn away in this state, he writes, is among the ugliest of states. The reason is plain once said. Someone who turns from a thing he never heard can plead that he did not know it. Someone who turns while hearing has no such plea left. As-Sa'di's judgement falls on the timing as much as on the act: it is the turning away with the words still in the ear that he calls ugly.",
            "bn": "এরপর সা'দী অংশটির ভার বুঝিয়ে দেন। তাঁর ভাষায়, এই অবস্থায় মুখ ফেরানো সবচেয়ে কুৎসিত অবস্থাগুলোর একটি। কারণটা বলে দিলেই পরিষ্কার। যে কথা কেউ কখনো শোনেনি, তা থেকে মুখ ফেরালে সে বলতে পারে, আমি জানতাম না। কিন্তু শুনতে শুনতে যে মুখ ফেরায়, তার হাতে এ অজুহাত আর থাকে না। সা'দীর রায় যতটা কাজের উপর, ততটাই সময়ের উপর। কথা যখন এখনো কানে, তখনকার মুখ ফেরানোকেই তিনি কুৎসিত বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Degrees of Listening",
          "bn": "শোনার চার স্তর"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an offers its own frame for the clause, best read as Ma'arif's frame rather than a settled classical position. Listening to the truth, it says, has four degrees of effective response. In the first, a person hears a voice but neither tries to understand it, nor believes it, nor acts on it. In the second he hears and understands, but neither believes nor acts. In the third he hears, understands and believes, but does not act. In the fourth he hears, understands, believes and acts.",
            "bn": "মাআরিফুল কুরআন এ অংশের জন্য নিজস্ব একটা কাঠামো দেয়। একে পুরোনো আলেমদের সর্বসম্মত মত না ভেবে মাআরিফের নিজের কাঠামো হিসেবে পড়াই ঠিক। সেখানে বলা হয়েছে, সত্য কথা শোনার পর সাড়া দেওয়ার চারটি স্তর আছে। প্রথম স্তরে মানুষ কানে আওয়াজ শোনে, কিন্তু বোঝার চেষ্টা করে না, বিশ্বাস করে না, আমলও করে না। দ্বিতীয় স্তরে সে শোনে, বোঝেও, কিন্তু বিশ্বাস করে না, আমলও করে না। তৃতীয় স্তরে সে শোনে, বোঝে, বিশ্বাসও করে, কিন্তু আমল করে না। চতুর্থ স্তরে সে শোনে, বোঝে, বিশ্বাস করে, আর সে অনুযায়ী আমলও করে।"
          },
          {
            "en": "Only the fourth, Ma'arif says, fully realises the purpose of listening; it is the station of perfect believers. The listening of the other three is incomplete and could, in a manner of speaking, be set aside as not listening, as the verses that follow indicate. The first degree it gives to polytheists and disbelievers, who heard and were never moved to think; the second to the hypocrites; the third to sinning Muslims, adding that belief there has its own importance and cannot be dismissed as useless.",
            "bn": "মাআরিফ বলে, শোনার উদ্দেশ্য পুরোপুরি পূরণ হয় কেবল চতুর্থ স্তরে, আর এটাই পরিপূর্ণ মুমিনদের মর্যাদা। বাকি তিনটি স্তরের শোনা অসম্পূর্ণ। এক অর্থে তাকে না-শোনা বলেই বাদ দেওয়া যায়, পরের আয়াতগুলো যেদিকে ইঙ্গিত করে। প্রথম স্তরটি মাআরিফ দেয় মুশরিক ও কাফিরদের, যারা শুনেছে কিন্তু ভেবে দেখার তাগিদ কখনো পায়নি। দ্বিতীয়টি মুনাফিকদের। তৃতীয়টি গুনাহগার মুসলমানদের। সঙ্গে মাআরিফ যোগ করে, এই স্তরের ঈমানেরও নিজস্ব গুরুত্ব আছে, একে অকেজো বলে ফেলে দেওয়া যায় না।"
          },
          {
            "en": "The address of 8:20, on Ma'arif's reading, is to Muslims who already hear, understand and believe, and who are told to do more: to act, fully and faithfully, and to do nothing that takes them off the path of obedience. Used as it is offered, the frame does not tell a reader where anyone else stands. It is a ladder for measuring one's own listening, and the verse's demand sits on its top rung.",
            "bn": "মাআরিফের পাঠে ৮:২০ আয়াতের সম্বোধন সেই মুসলমানদের প্রতি, যারা আগে থেকেই শোনে, বোঝে আর বিশ্বাস করে। তাদের বলা হচ্ছে আরও এগোতে: পুরোপুরি ও বিশ্বস্তভাবে আমল করতে, আর এমন কিছু না করতে যা তাদের আনুগত্যের পথ থেকে সরিয়ে দেয়। কাঠামোটা যেভাবে দেওয়া হয়েছে সেভাবে ব্যবহার করলে, অন্য কে কোথায় দাঁড়িয়ে আছে তা এ দিয়ে মাপা যায় না। এটা একটা সিঁড়ি, যাতে মানুষ নিজের শোনাটা মেপে দেখে। আর আয়াতের দাবি দাঁড়িয়ে আছে তার সবচেয়ে উঁচু ধাপে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim of Hearing Next Door",
          "bn": "পাশের আয়াতে শোনার দাবি"
        },
        "p": [
          {
            "en": "The next verse completes the command with a picture: and do not be like those who say, we have heard, while they do not hear (8:21). Ibn Kathir reads the two together as a warning against defying the Messenger and imitating the disbelievers who reject him, and reports that Ibn Ishaq took 8:21 to mean the hypocrites. The deaf and the dumb of the following verses, with Ibn Kathir's parallels at 2:171 and 7:179, have their own article at 8:22.",
            "bn": "পরের আয়াত একটা ছবি দিয়ে আদেশটা পূর্ণ করে: তোমরা তাদের মতো হয়ো না, যারা বলে আমরা শুনেছি, অথচ তারা শোনে না (৮:২১)। ইবন কাসীর দুটি আয়াত একসঙ্গে পড়েন, রসূলের বিরোধিতা আর তাঁকে অস্বীকারকারী কাফিরদের অনুকরণের বিরুদ্ধে সতর্কবাণী হিসেবে। তিনি জানান, ইবন ইসহাকের মতে ৮:২১ আয়াতে মুনাফিকদের কথা বলা হয়েছে। পরের আয়াতগুলোর বধির ও বোবাদের কথা, ২:১৭১ ও ৭:১৭৯ আয়াত থেকে ইবন কাসীরের তুলনাসহ, আলাদা লেখায় আছে ৮:২২ আয়াতে।"
          },
          {
            "en": "This needs saying plainly. The verses describe what the text describes: people of the Prophet's ﷺ own time who claimed a hearing they did not give, the hypocrites or the disbelievers who rejected the Messenger, as the commentators name them. They license nothing against any living person or community, and give no reader the right to label anyone else as having said we heard without hearing. The warning of 8:21 sits inside a call to believers; its first target is the person reading it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো তা-ই বর্ণনা করে, যা তাদের পাঠে আছে: এমন কিছু মানুষ, যারা শোনার দাবি করেছিল কিন্তু আসলে শোনেনি। তাফসীরকারদের বর্ণনায় তারা নবী ﷺ-এর সময়ের মুনাফিক, অথবা রসূলকে অস্বীকারকারী সেকালের কাফিররা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কাউকে 'শুনেছি বলেছে, অথচ শোনেনি' বলে দাগিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। ৮:২১ আয়াতের সতর্কবাণী এসেছে মুমিনদের প্রতি এক ডাকের ভেতরে। তার প্রথম লক্ষ্য সেই মানুষটিই, যে এখন এটা পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing That Reaches the Hands",
          "bn": "যে শোনা হাত পর্যন্ত পৌঁছায়"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith or an occasion of revelation to it, and none is brought in here. The commentators' glosses are enough to carry the command into practice, and three uses follow, each tied to a word of the verse. The call of 8:24, to respond when the Messenger calls to what gives life, has its own article and is not retold here.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদিস বা শানে নুযূল যুক্ত করেনি, তাই এখানেও কিছু আনা হয়নি। আদেশটাকে আমলে নামিয়ে আনতে তাফসীরকারদের ব্যাখ্যাই যথেষ্ট। নিচে তিনটি ব্যবহার, প্রতিটি আয়াতের একেকটি শব্দের সঙ্গে বাঁধা। রসূল যখন জীবনদায়ী বিষয়ের দিকে ডাকেন, তখন সাড়া দেওয়ার যে ডাক ৮:২৪ আয়াতে এসেছে, তা নিয়ে আলাদা লেখা আছে। এখানে সে কথা আর বলা হচ্ছে না।"
          },
          {
            "en": "Ati'u, obey. At-Tabari and as-Sa'di give it two sides, doing what is commanded and keeping off what is forbidden. Someone who prays while still crossing a known line, or avoids the forbidden while a duty sits undone, has obeyed half of what the verb asks. Ibn Kathir's account of turning away makes a fair list to check against: obedience left off, a command not carried out, a prohibition not kept. Choose one item from it and close it this week.",
            "bn": "আতীঊ, আনুগত্য কর। তাবারী ও সা'দী এর দুটি দিক দেখান: যা আদেশ করা হয়েছে তা করা, আর যা নিষেধ করা হয়েছে তা থেকে দূরে থাকা। যে মুমিন একটা দিক ধরে রাখে, অন্যটা ছেড়ে দেয়, সে ক্রিয়াটির দাবির অর্ধেক পূরণ করেছে। যেমন, নামাজ পড়ছে অথচ জানা একটা সীমা পার হচ্ছে। কিংবা হারাম থেকে বাঁচছে অথচ একটা ফরজ পড়ে আছে। মুখ ফেরানোর মধ্যে কী কী পড়ে, ইবন কাসীরের সে তালিকা মিলিয়ে দেখার জন্য ভালো: আনুগত্য ছেড়ে দেওয়া, আদেশ পালন না করা, নিষেধ না মানা। তালিকা থেকে একটা বেছে নিন, আর এ সপ্তাহেই সেই ফাঁকটা বন্ধ করুন।"
          },
          {
            "en": "Wa antum tasma'un, while you hear. The moments the clause describes are ordinary ones: a verse heard in prayer, a Friday sermon, a reminder from someone who knows. As-Sa'di calls turning away at such a time the ugliest of states, so the minutes after a reminder deserve some care. Ma'arif's ladder offers the last use. After hearing something true, ask which rung it reached: the ear, the understanding, belief, or the hands. Only the last finishes the hearing this verse asks for.",
            "bn": "ওয়া আনতুম তাসমাঊন, যখন তোমরা শুনছ। এ অংশ যে মুহূর্তগুলোর কথা বলে, সেগুলো খুবই সাধারণ: নামাজে শোনা একটা আয়াত, জুমার খুতবা, জানাশোনা কারও দেওয়া একটা নসিহত। এমন সময়ে মুখ ফেরানোকে সা'দী সবচেয়ে কুৎসিত অবস্থাগুলোর একটি বলেছেন। তাই নসিহত শোনার পরের মিনিটগুলো একটু যত্ন দাবি করে। শেষ ব্যবহারটা মাআরিফের সিঁড়ি থেকে। সত্য কোনো কথা শোনার পর নিজেকে জিজ্ঞেস করুন, তা কোন ধাপ পর্যন্ত পৌঁছেছে: কান, বোঝা, বিশ্বাস, নাকি হাতের কাজ। এ আয়াত যে শোনা চায়, তা পূর্ণ হয় কেবল শেষ ধাপে গিয়ে।"
          }
        ]
      }
    ]
  },
  "8:22": {
    "sections": [
      {
        "h": {
          "en": "After Those Who Said We Heard",
          "bn": "যারা বলেছিল আমরা শুনলাম"
        },
        "p": [
          {
            "en": "The verse follows a warning. In 8:20 the believers are told to obey Allah and His Messenger and not to turn away from him while they hear; in 8:21, not to be like those who said, we have heard, while they do not hear. Our verse now says how such people stand: indeed, the worst of creatures that walk, in the sight of Allah, are the deaf, the dumb, who do not reason.",
            "bn": "আয়াতটি এসেছে একটি সতর্কবাণীর পরে। ৮:২০ আয়াতে মুমিনদের বলা হয়েছে আল্লাহ ও তাঁর রাসূলের আনুগত্য করতে, আর শুনতে থাকা অবস্থায় তাঁর কাছ থেকে মুখ না ফেরাতে। ৮:২১ আয়াতে বলা হয়েছে, তাদের মতো হয়ো না যারা বলেছিল আমরা শুনলাম, অথচ তারা শোনে না। এবার আমাদের আয়াত জানাচ্ছে আল্লাহর কাছে এমন লোকদের অবস্থান কোথায়: পৃথিবীতে চলাফেরা করা প্রাণীদের মধ্যে নিকৃষ্টতম তারা, যারা বধির, বোবা, যারা বুদ্ধি খাটায় না।"
          },
          {
            "en": "Ibn Kathir reads the link this way: having told the believers not to imitate those who reject the Messenger, Allah reports that this kind among the children of Adam are the worst of creation. Ibn Ishaq, in a gloss at-Tabari carries, ties the verse to 8:21 from the other side: these are the hypocrites whom I forbade you to resemble, dumb to good, deaf to the truth, unaware of the punishment and the reckoning held against them for it. The words naming the hypocrites are missing from the manuscript; at-Tabari's editor restored them from Ibn Hisham's Sirah.",
            "bn": "ইবন কাসীর যোগসূত্রটা এভাবে পড়েন। রাসূলকে যারা প্রত্যাখ্যান করে, মুমিনদের তাদের অনুকরণ করতে নিষেধ করার পর আল্লাহ জানিয়ে দিলেন, আদমসন্তানের এই শ্রেণিটিই সৃষ্টির মধ্যে নিকৃষ্টতম। তাবারী ইবন ইসহাকের একটি ব্যাখ্যা উদ্ধৃত করেন, যা আয়াতটিকে অন্য দিক থেকে ৮:২১-এর সঙ্গে বেঁধে দেয়। তাঁর কথায়, এরা সেই মুনাফিক, যাদের মতো হতে আমি তোমাদের নিষেধ করেছি। কল্যাণের কথায় তারা বোবা, সত্যের বেলায় বধির। এর জন্য কী শাস্তি আর কী জবাবদিহি তাদের অপেক্ষায়, তা তারা জানে না। মুনাফিকদের নাম-উল্লেখকারী শব্দগুলো পাণ্ডুলিপিতে নেই; তাবারীর সম্পাদক সেগুলো ইবন হিশামের সীরাত থেকে পুনঃস্থাপন করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything That Walks the Earth",
          "bn": "মাটিতে যা কিছু হেঁটে বেড়ায়"
        },
        "p": [
          {
            "en": "Ad-dawabb is the plural of dabbah, a thing that walks. At-Tabari glosses the phrase as the worst of what walks upon the earth of Allah's creation, and al-Baghawi and the Muyassar say nearly the same. At-Tabari then gives Ibn Zayd's one-word gloss: ad-dawabb, the creation. Ma'arif al-Qur'an adds a distinction. Literally, it says, everything that walks on the earth is a dabbah, but in common usage the word is kept for four-footed animals, so the verse's sense is that these men are the worst of beasts in Allah's sight.",
            "bn": "আদ-দাওয়াব্ব শব্দটি দাব্বাহ-এর বহুবচন, অর্থাৎ যা হেঁটে চলে। তাবারী ব্যাখ্যা করেন, আল্লাহর সৃষ্টির মধ্যে পৃথিবীর বুকে যা কিছু চলে বেড়ায়, তার মধ্যে নিকৃষ্টতম। বাগাভী আর মুয়াসসারও প্রায় একই কথা বলেন। এরপর তাবারী ইবন যায়দের এক শব্দের ব্যাখ্যা আনেন: আদ-দাওয়াব্ব মানে সৃষ্টি। মাআরিফুল কুরআন একটি পার্থক্য দেখায়। আভিধানিক অর্থে মাটিতে যা কিছু হাঁটে সবই দাব্বাহ, কিন্তু প্রচলিত ব্যবহারে শব্দটি চারপেয়ে জন্তুর জন্যই রাখা হয়। তাই আয়াতের মর্ম দাঁড়ায়, আল্লাহর কাছে এরা পশুদের মধ্যেও নিকৃষ্টতম।"
          },
          {
            "en": "Al-Qurtubi's note on the opening word is grammatical. Sharr, worst, was originally ashar, and the hamza fell away through frequent use, as khayr, best, was originally akhyar. So the verse uses a full superlative and places it 'inda Allah, in the sight of Allah. The same opening returns in 8:55, the worst of creatures in the sight of Allah are those who disbelieved; there the ranking is tied to a state, while here it is tied to three failed faculties: the deaf, the dumb, those who do not reason.",
            "bn": "প্রথম শব্দটি নিয়ে কুরতুবীর মন্তব্য ব্যাকরণগত। শাররুন, অর্থাৎ নিকৃষ্টতম, মূলে ছিল আশাররু। বেশি ব্যবহারের কারণে হামযা ঝরে গেছে, ঠিক যেমন খায়রুন, অর্থাৎ উত্তম, মূলে ছিল আখইয়ারু। কাজেই আয়াতে আছে পূর্ণ শ্রেষ্ঠত্ববাচক রূপ, আর তুলনাটি রাখা হয়েছে ইনদাল্লাহ, আল্লাহর দৃষ্টিতে। একই সূচনা আবার ফিরে আসে ৮:৫৫ আয়াতে: আল্লাহর কাছে নিকৃষ্টতম প্রাণী তারা, যারা কুফরি করেছে। সেখানে মাপকাঠি একটি অবস্থা। এখানে মাপকাঠি তিনটি অকেজো ক্ষমতা: বধির, বোবা, আর যারা বুদ্ধি খাটায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Deaf in the Heart Alone",
          "bn": "কানে নয়, অন্তরে বধির"
        },
        "p": [
          {
            "en": "At-Tabari carries a sentence from Ibn Zayd that settles what kind of deafness is meant: not the deaf in this world, nor the dumb, but the deaf of the hearts, their dumb and their blind. Ibn Zayd then recited 22:46: it is not the eyes that are blinded, but blinded are the hearts within the breasts. At-Tabari's own gloss says the same in other words. These are people who make themselves deaf to the truth so as not to listen to it, take a lesson from it and be admonished by it.",
            "bn": "তাবারী ইবন যায়দের একটি বাক্য উদ্ধৃত করেন, যা পরিষ্কার করে দেয় এখানে কোন বধিরতার কথা। তাঁর কথায়, এরা দুনিয়ার অর্থে বধির নয়, বোবাও নয়। এরা অন্তরের দিক থেকে বধির, অন্তরের দিক থেকে বোবা, অন্তরের দিক থেকে অন্ধ। তারপর ইবন যায়দ ২২:৪৬ আয়াত পড়েন: চোখ তো অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের অন্তর। তাবারীর নিজের ব্যাখ্যাও একই কথা বলে, ভিন্ন শব্দে। এরা ইচ্ছা করেই সত্যের বেলায় কান বন্ধ রাখে, যাতে তা শুনতে না হয়, তা থেকে শিক্ষা নিতে না হয়, উপদেশ গ্রহণ করতে না হয়।"
          },
          {
            "en": "This needs saying plainly. The deaf and the dumb of this verse are people whose ears and tongues worked. What it describes is a refusal to hear the truth and a refusal to speak it, and the Muyassar puts it exactly so: ears closed against hearing the truth, tongues mute from uttering it. Nothing here is said against anyone born without hearing or speech, or who lost them. A person who cannot hear a sound and takes the truth to heart is outside the verse; a person with perfect hearing who refuses it is the person it describes.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতের বধির ও বোবা লোকদের কান ঠিকই কাজ করত, জিহ্বাও ঠিকই চলত। আয়াত যা বর্ণনা করে তা হলো সত্য শুনতে অস্বীকার করা আর সত্য বলতে অস্বীকার করা। মুয়াসসার ঠিক এভাবেই বলে: সত্য শোনার পথে তাদের কান বন্ধ, সত্য উচ্চারণের বেলায় তাদের জিহ্বা বোবা। যে মানুষ জন্ম থেকেই শুনতে বা বলতে পারে না, কিংবা পরে সে ক্ষমতা হারিয়েছে, তার বিরুদ্ধে এখানে কোনো কথা নেই। যে কোনো শব্দই শুনতে পায় না, অথচ সত্যকে অন্তরে গ্রহণ করে, সে এ আয়াতের বাইরে। আর যার শ্রবণশক্তি নিখুঁত, অথচ সত্য প্রত্যাখ্যান করে, আয়াতের বর্ণনা তারই।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same line from the other side. Even someone who is deaf and dumb, it says, can make himself understood through simple gestures in a two-way exchange, if he has the least share of reason. The people of this verse are not only deaf and dumb; they are short of reason as well, so every line of communication stays blocked and there is no way for them to understand or be made to understand. On this reading, the barrier is the want of reason, not the want of hearing.",
            "bn": "মাআরিফুল কুরআন একই সীমারেখা টানে অন্য দিক থেকে। সেখানে বলা হয়েছে, যে মানুষ বধির ও বোবা, তার মধ্যে যদি সামান্য বুদ্ধিও থাকে, সহজ ইশারা দিয়েই সে আদানপ্রদানে নিজের কথা বুঝিয়ে দিতে পারে। এ আয়াতের লোকেরা শুধু বধির ও বোবা নয়, তাদের বুদ্ধিরও ঘাটতি। ফলে যোগাযোগের সব পথ বন্ধ থাকে। তারা নিজেরা বোঝে না, তাদের বোঝানোরও কোনো উপায় থাকে না। এ পাঠ অনুযায়ী আসল বাধা শ্রবণশক্তির অভাব নয়, বুদ্ধি খাটানোর অভাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Dumb to Speak, or to Grasp",
          "bn": "বলায় বোবা, নাকি বোঝায়"
        },
        "p": [
          {
            "en": "Most of the commentators read the pair as hearing and speaking. As-Sa'di has them deaf to listening to the truth and dumb from uttering it; al-Baghawi, that they neither hear it nor say it. At-Tabari's gloss on al-bukm adds a turn: they draw back from the truth even if they utter it. Ibn Kathir reads the second word differently. They are deaf to hearing the truth and dumb to understanding it, he says, and that is why the verse goes on, who do not reason.",
            "bn": "বেশির ভাগ তাফসীরকার শব্দজোড়াকে পড়েন শোনা আর বলার অর্থে। সা'দীর মতে তারা সত্য শোনার বেলায় বধির, সত্য উচ্চারণের বেলায় বোবা। বাগাভী বলেন, তারা সত্য শোনেও না, বলেও না। আল-বুকম শব্দের ব্যাখ্যায় তাবারী আরেকটু যোগ করেন: মুখে উচ্চারণ করলেও তারা সত্য থেকে পিছিয়ে যায়। ইবন কাসীর দ্বিতীয় শব্দটিকে পড়েন ভিন্নভাবে। তাঁর মতে তারা সত্য শোনায় বধির, আর সত্য বোঝায় বোবা। এ কারণেই আয়াত এরপর বলে, যারা বুদ্ধি খাটায় না।"
          },
          {
            "en": "The closing clause, alladhina la ya'qilun, is glossed in three ways. At-Tabari: they do not understand from Allah His command and His prohibition, so as to put their bodies to work by them. As-Sa'di: they do not understand what benefits them and prefer it to what harms them. Mujahid, in at-Tabari's chain, says only: those who do not follow the truth. The three readings converge. Reason is measured by what it leads a person to do. Ibn Kathir says as much: such people may have some kind of reason, but neither sound understanding nor a good aim.",
            "bn": "শেষ অংশ, আল্লাযীনা লা ইয়া'কিলূন, তিনভাবে ব্যাখ্যা করা হয়েছে। তাবারী বলেন, আল্লাহর আদেশ ও নিষেধ তারা বোঝে না, যাতে সে অনুযায়ী নিজেদের শরীরকে কাজে লাগাতে পারত। সা'দী বলেন, কিসে তাদের লাভ তা তারা বোঝে না, আর ক্ষতিকর জিনিসের ওপর লাভজনক জিনিসকে প্রাধান্য দেয় না। তাবারীর সনদে মুজাহিদ শুধু বলেন: যারা সত্যের অনুসরণ করে না। তিনটি ব্যাখ্যা এক জায়গায় গিয়ে মেলে। বুদ্ধির মাপ হয় মানুষ তা দিয়ে কী করে তা দেখে। ইবন কাসীরও তা-ই বলেন: এদের হয়তো একরকম বুদ্ধি আছে, কিন্তু সঠিক বোঝাও নেই, ভালো উদ্দেশ্যও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Below the Cattle, and Why",
          "bn": "গবাদি পশুরও নিচে কেন"
        },
        "p": [
          {
            "en": "Why should a person rank beneath an animal? Ibn Kathir's answer is short: every creature other than these obeys Allah in what He created it for, while these were created for worship and disbelieved. That is why, he says, Allah likened them to cattle in 2:171, him who shouts at what hears nothing but a call and a cry, deaf, dumb and blind, so they do not reason; and in 7:179: they are like cattle, rather they are more astray.",
            "bn": "মানুষ কেন পশুরও নিচে নামবে? ইবন কাসীরের উত্তর সংক্ষিপ্ত। এরা ছাড়া বাকি প্রতিটি প্রাণী আল্লাহর আনুগত্য করে সেই কাজে, যার জন্য তিনি তাকে সৃষ্টি করেছেন। আর এদের সৃষ্টি করা হয়েছিল ইবাদতের জন্য, অথচ এরা কুফরি করেছে। তাঁর মতে এ কারণেই আল্লাহ এদের গবাদি পশুর সঙ্গে তুলনা করেছেন। ২:১৭১ আয়াতে আছে সেই লোকের উপমা, যে এমন কিছুকে ডাকে যা হাঁকডাক ছাড়া কিছুই শোনে না: বধির, বোবা, অন্ধ, তাই তারা বোঝে না। আর ৭:১৭৯ আয়াতে: তারা গবাদি পশুর মতো, বরং তার চেয়েও বেশি পথভ্রষ্ট।"
          },
          {
            "en": "Al-Baghawi gives the reason in the word itself: He called them dawabb because of how little they benefit from their minds, and he too cites 7:179. As-Sa'di sets the loss against what was given. Allah gave them hearing, sight and hearts to use in His obedience, and they used them in disobeying Him, and so lost a great deal of good. They were placed to become among the best of creatures, he says. They refused that road and chose for themselves to be among the worst.",
            "bn": "বাগাভী কারণটা খুঁজে পান শব্দের ভেতরেই। নিজেদের বুদ্ধি থেকে তারা এত কম উপকার নেয় বলেই আল্লাহ তাদের দাওয়াব্ব বলেছেন। তিনিও ৭:১৭৯ আয়াত উদ্ধৃত করেন। সা'দী ক্ষতির হিসাব মেলান যা দেওয়া হয়েছিল তার সঙ্গে। আল্লাহ তাদের কান, চোখ আর অন্তর দিয়েছিলেন তাঁর আনুগত্যে কাজে লাগানোর জন্য। তারা সেগুলো লাগিয়েছে তাঁর নাফরমানিতে, আর এভাবে বিপুল কল্যাণ হারিয়েছে। সা'দীর ভাষায়, তারা সৃষ্টির সেরাদের দলে যাওয়ার পথেই ছিল। সে পথ তারা প্রত্যাখ্যান করেছে, আর নিজেরাই বেছে নিয়েছে নিকৃষ্টদের দল।"
          },
          {
            "en": "Ma'arif al-Qur'an measures the fall by the height on offer. Human beings were made the most honoured of creation, and these blessings depend on listening to the truth and obeying it. It cites Tafsir Ruh al-Bayan: by original creation a human being stands above the animals and below the angels; striving in obedience raises him above the angels too, and turning from it brings him lower than the animals. The verse ranks what was done with the faculties, not the faculties themselves.",
            "bn": "মাআরিফুল কুরআন পতন মাপে যে উচ্চতা দেওয়া হয়েছিল তা দিয়ে। মানুষকে করা হয়েছে সৃষ্টির মধ্যে সবচেয়ে সম্মানিত, আর এসব নিয়ামত নির্ভর করে সত্য শোনা ও তা মেনে চলার ওপর। সেখানে তাফসীরে রূহুল বায়ান থেকে উদ্ধৃতি আছে। মূল সৃষ্টিতে মানুষ পশুর ওপরে, ফেরেশতার নিচে। আল্লাহর আনুগত্যে চেষ্টা করলে সে ফেরেশতাদেরও ছাড়িয়ে যায়, আর আনুগত্য থেকে মুখ ফেরালে নেমে যায় পশুরও নিচে। আয়াত তাই ক্ষমতাগুলোর বিচার করে না, বিচার করে সেগুলো দিয়ে কী করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clan of Quraysh, or Hypocrites",
          "bn": "কুরাইশের এক গোত্র, নাকি মুনাফিক"
        },
        "p": [
          {
            "en": "Al-Bukhari records in his Sahih (4646): Narrated Ibn 'Abbas: Regarding the Verse: \"Verily! The worst of beasts in the Sight of Allah are the deaf and the dumb, those who understand not.\" (8.22) (The people referred to here) were some persons from the tribe of Bani 'Abd-Addar. It is Ibn 'Abbas (RA) explaining whom the verse means, not a saying of the Prophet ﷺ, and none of the tafsirs read for this verse attaches a hadith of the Prophet ﷺ to it.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৪৬৪৬) বর্ণনা করেন: ইবন আব্বাস (রাঃ) আয়াতটি সম্পর্কে, ‘আল্লাহর কাছে নিকৃষ্টতম প্রাণী তারা, যারা বধির, বোবা, যারা বোঝে না’ (৮.২২), বলেন: এরা বনু আবদিদ দার গোত্রের কিছু লোক। এখানে ইবন আব্বাস (রাঃ) নিজে ব্যাখ্যা করছেন আয়াত কাদের কথা বলছে। এটি নবী ﷺ-এর বাণী নয়। আর এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করেনি।"
          },
          {
            "en": "At-Tabari says the scholars differed over whom the verse means. Some said a group of the idolaters: he gives it from Mujahid, from Ibn 'Abbas, a group of Banu 'Abd ad-Dar who do not follow the truth. Others said the hypocrites, and he gives that from Ibn Ishaq. His own judgement is that the sounder view is Ibn 'Abbas's: the verse means the idolaters of Quraysh, because it sits in the course of the account about them. Ibn Kathir names both views and declines to choose, saying there is no contradiction between them.",
            "bn": "তাবারী বলেন, আয়াত কাদের উদ্দেশ করেছে তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। কেউ বলেছেন মুশরিকদের একটি দল। তিনি তা আনেন মুজাহিদের সূত্রে ইবন আব্বাস থেকে: বনু আবদিদ দারের কিছু লোক, যারা সত্যের অনুসরণ করে না। অন্যরা বলেছেন মুনাফিকরা, আর তা তিনি আনেন ইবন ইসহাক থেকে। তাবারীর নিজের রায়, ইবন আব্বাসের মতটিই অধিক সঠিক। আয়াতের উদ্দেশ্য কুরাইশের মুশরিকরা, কারণ আয়াতটি তাদের সম্পর্কে চলমান বর্ণনার ধারাতেই এসেছে। ইবন কাসীর দুটি মতই উল্লেখ করেন, কিন্তু কোনোটিকে বেছে নেন না। তাঁর মতে দুইয়ের মধ্যে কোনো বিরোধ নেই।"
          },
          {
            "en": "Ibn Kathir's reason is that idolater and hypocrite alike are stripped of sound understanding and of the aim to do righteous work. Two further reports fill in the clan. At-Tabari carries from 'Ikrimah, through Ibn Jurayj, that they used to say: we are deaf and dumb to what Muhammad calls to, we do not hear it from him nor answer him with belief; and that they were all killed at Uhud, being the bearers of the banner. Al-Baghawi gives a similar account in Ibn 'Abbas's name without a chain, and neither report is graded in the sources read.",
            "bn": "ইবন কাসীরের যুক্তি হলো, মুশরিক আর মুনাফিক দুজনেই সঠিক বোঝা থেকে বঞ্চিত, নেক আমলের ইচ্ছা থেকেও বঞ্চিত। গোত্রটির কথা আরও দুটি বর্ণনায় পাওয়া যায়। তাবারী ইবন জুরাইজের সূত্রে ইকরিমা থেকে আনেন, তারা বলত: মুহাম্মাদ যেদিকে ডাকে, সে ব্যাপারে আমরা বধির ও বোবা। আমরা তার কাছ থেকে তা শুনি না, বিশ্বাস করে তার ডাকে সাড়াও দিই না। আর তারা সবাই উহুদে নিহত হয়, কারণ তারাই ছিল পতাকাবাহী। বাগাভী প্রায় একই বর্ণনা আনেন ইবন আব্বাসের নামে, কোনো সনদ ছাড়া। যে উৎসগুলো পড়া হয়েছে, তার কোথাও এ দুটি বর্ণনার মান নির্ণয় করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Enough to Answer For",
          "bn": "জবাবদিহির জন্য যথেষ্ট শোনা"
        },
        "p": [
          {
            "en": "Calling them deaf does not excuse them, and as-Sa'di closes that door. The hearing Allah denies them, he says, is the hearing of meaning that works upon the heart. As for hearing the proof, Allah's proof was established against them by what they heard of His verses. They heard enough to be answerable; what they lacked was the hearing that changes a person. 67:10 gives the same two faculties in the mouths of the people of the Fire: had we been listening or reasoning, we would not be among the companions of the Blaze.",
            "bn": "বধির বললেই তাদের অজুহাত তৈরি হয় না, আর সা'দী সে পথ বন্ধ করে দেন। তাঁর মতে আল্লাহ তাদের যে শোনা অস্বীকার করেছেন, তা হলো এমন অর্থ শোনা যা অন্তরে প্রভাব ফেলে। আর প্রমাণ শোনার কথা যদি বলা হয়, আল্লাহর আয়াত থেকে তারা যা শুনেছে, তাতেই তাদের বিরুদ্ধে আল্লাহর প্রমাণ প্রতিষ্ঠিত হয়ে গেছে। জবাবদিহির জন্য যতটুকু শোনা দরকার, তারা শুনেছিল। তাদের ছিল না সেই শোনা, যা মানুষকে বদলে দেয়। ৬৭:১০ আয়াতে জাহান্নামীদের মুখে এই দুই ক্ষমতারই উল্লেখ: আমরা যদি শুনতাম বা বুদ্ধি খাটাতাম, তাহলে জ্বলন্ত আগুনের বাসিন্দাদের দলে থাকতাম না।"
          },
          {
            "en": "8:23 gives the cause. As-Sa'di says Allah did not let them hear with a beneficial hearing because He knew no good in them that would make them fit to hear His verses. Ibn Kathir has it that, had Allah known any good in them, He would have helped them understand; and had He let them hear and understand, they would still have turned away, deliberately and out of stubbornness, even after they had comprehended. The call that follows in 8:24 turns back to the believers.",
            "bn": "৮:২৩ আয়াত এর কারণ বলে দেয়। সা'দী বলেন, আল্লাহ তাদের উপকারী শোনা শুনতে দেননি, কারণ তিনি জানতেন, তাদের মধ্যে এমন কোনো কল্যাণ নেই যা তাদের তাঁর আয়াত শোনার উপযুক্ত করে তোলে। ইবন কাসীরের ব্যাখ্যা, আল্লাহ যদি জানতেন যে তাদের মধ্যে কোনো ভালো আছে, তাহলে তাদের বোঝার তাওফীক দিতেন। আর শুনতে ও বুঝতে দিলেও তারা মুখ ফিরিয়ে নিত, জেনেবুঝে, জেদের বশে, বোঝার পরেও। এরপর ৮:২৪ আয়াতের ডাক আবার ফিরে যায় মুমিনদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ranking Stays With Allah",
          "bn": "মূল্যায়নের অধিকার কেবল আল্লাহর"
        },
        "p": [
          {
            "en": "The verse describes those it describes: on at-Tabari's reading, a group of the idolaters of Quraysh in the Prophet's ﷺ own time; on Ibn Ishaq's, the hypocrites of that time. It licenses nothing against any living person or community. No one may point at a clan, a people or a neighbour and call them the worst of creatures; the ranking is 'inda Allah, in His sight, and it is His. Even in the clan the reports name, al-Baghawi's account says two men accepted Islam: Mus'ab ibn 'Umayr and Suwaybit ibn Harmala.",
            "bn": "আয়াতটি যাদের বর্ণনা দেয়, শুধু তাদেরই। তাবারীর পাঠে তারা নবী ﷺ-এর নিজের সময়ের কুরাইশ মুশরিকদের একটি দল, ইবন ইসহাকের পাঠে সে সময়ের মুনাফিকরা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো গোত্র, কোনো জাতি, কিংবা কোনো প্রতিবেশীর দিকে আঙুল তুলে কেউ তাদের নিকৃষ্টতম সৃষ্টি বলতে পারে না। এই মূল্যায়ন ইনদাল্লাহ, আল্লাহর কাছে, আর তা কেবল তাঁরই। বর্ণনাগুলো যে গোত্রের নাম নেয়, বাগাভীর বর্ণনা অনুযায়ী তার মধ্য থেকেও দুজন ইসলাম গ্রহণ করেছিলেন: মুসআব ইবন উমাইর আর সুওয়াইবিত ইবন হারমালা।"
          },
          {
            "en": "The passage itself points the warning inward. It was spoken to believers, in 8:20 and 8:21, as a picture of what not to become. On Ibn Zayd's reading, deafness of the heart is a condition and not a fixed class of people, and a hearer can drift into it one ignored reminder at a time. At-Tabari's gloss supplies the test: whether what is heard of Allah's command and His prohibition reaches the body and is put to work, or stays a sound that passed through the ear.",
            "bn": "এ অংশটি নিজেই সতর্কবাণীর মুখ ভেতরের দিকে ফিরিয়ে দেয়। ৮:২০ ও ৮:২১ আয়াতে কথাগুলো বলা হয়েছিল মুমিনদের, কী হওয়া চলবে না তার ছবি হিসেবে। ইবন যায়দের ব্যাখ্যায় অন্তরের বধিরতা একটা অবস্থা, নির্দিষ্ট কোনো শ্রেণির মানুষ নয়। যে শোনে, সে-ও একটার পর একটা উপদেশ এড়িয়ে যেতে যেতে ধীরে ধীরে সেদিকে সরে যেতে পারে। পরীক্ষাটা দেয় তাবারীর ব্যাখ্যা। আল্লাহর আদেশ ও নিষেধ যা শোনা হলো, তা কি শরীর পর্যন্ত পৌঁছে কাজে রূপ নিল, নাকি কান ছুঁয়ে চলে যাওয়া শব্দ হয়েই রইল?"
          },
          {
            "en": "Three small checks follow from the verse's three words. For the ear: hear a reminder, or a criticism, through to its end before answering it. For the tongue: when a truth is known, say it where it is needed, even in company that will not welcome it. For the mind: ask, as as-Sa'di frames it, what benefits and what harms, and prefer the first. And a reader who turns these words on others, to mock the deaf or to brand an enemy, has missed the verse twice.",
            "bn": "আয়াতের তিনটি শব্দ থেকে তিনটি ছোট পরীক্ষা বেরিয়ে আসে। কানের জন্য: উপদেশ হোক বা সমালোচনা, জবাব দেওয়ার আগে শেষ পর্যন্ত শুনুন। জিহ্বার জন্য: কোনো সত্য জানা থাকলে যেখানে দরকার সেখানে তা বলুন, শ্রোতারা পছন্দ না করলেও। বুদ্ধির জন্য: সা'দী যেভাবে বলেন, ভাবুন কিসে লাভ আর কিসে ক্ষতি, আর লাভেরটাকে আগে রাখুন। আর যে পাঠক এ শব্দগুলো অন্যের দিকে ছুঁড়ে দেয়, বধিরকে ঠাট্টা করতে বা শত্রুর গায়ে তকমা লাগাতে, সে আয়াতটিকে দুবার হারিয়ে ফেলল।"
          }
        ]
      }
    ]
  },
  "8:24": {
    "sections": [
      {
        "h": {
          "en": "Called Again, After a Warning",
          "bn": "সতর্কবাণীর পর আবার ডাক"
        },
        "p": [
          {
            "en": "This is the second call to the believers in a short passage. In 8:20 they are told to obey Allah and His Messenger and not to turn away from him while they hear. In 8:21, not to be like those who said, we have heard, while they do not hear. Then 8:22 and 8:23 speak of the worst of creatures in Allah's sight, the deaf and dumb who do not reason, and say that had Allah known any good in them He would have made them hear.",
            "bn": "অল্প কয়েকটি আয়াতের ভেতরে মুমিনদের এটা দ্বিতীয় ডাক। ৮:২০ আয়াতে তাদের বলা হয়েছে আল্লাহ ও তাঁর রাসূলের আনুগত্য করতে, আর শুনতে শুনতেই তাঁর থেকে মুখ ফিরিয়ে না নিতে। ৮:২১ আয়াতে বলা হয়েছে, তাদের মতো হয়ো না যারা বলে আমরা শুনলাম, অথচ তারা শোনে না। এরপর ৮:২২ ও ৮:২৩ আয়াত আল্লাহর কাছে নিকৃষ্টতম জীবের কথা বলে: যারা বধির, বোবা, বিবেক খাটায় না। আল্লাহ তাদের মধ্যে কোনো কল্যাণ দেখলে তাদের শোনার তাওফীক দিতেন।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the believers are addressed again, and that what they are called to brings no benefit to Allah and His Messenger: every injunction serves those called. The verses before describe what the text describes, a refusal to hear in the people they name, and license nothing against any living person or community. Hearing that never becomes answering is the danger; 8:24 names the remedy.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, এখানে মুমিনদের আবার সম্বোধন করা হলো। যেদিকে ডাকা হচ্ছে, তাতে আল্লাহ ও তাঁর রাসূলের নিজেদের কোনো লাভ নেই। প্রতিটি বিধান যাদের ডাকা হচ্ছে তাদেরই কল্যাণে। আগের আয়াতগুলো কেবল তা-ই বর্ণনা করে যা পাঠে আছে, অর্থাৎ সেখানে উল্লিখিত লোকদের না-শোনার অবস্থা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। শোনা যদি কখনো সাড়ায় না গড়ায়, বিপদ সেখানেই। ৮:২৪ আয়াত তার প্রতিকার বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Istajibu Means Answer",
          "bn": "ইসতাজীবু মানে সাড়া দাও"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins: the address is to believers who affirm the truth, without disagreement. Istijabah, he says, is ijabah, answering. He quotes Abu 'Ubaydah that istajibu means ajibu, answer, the verb of ya qawmana ajibu da'iya Allah, our people, answer the caller of Allah, in 46:31. Ibn Kathir opens with al-Bukhari's own gloss: istajibu, answer; lima yuhyikum, to what sets you right.",
            "bn": "কুরতুবী শুরুতেই বলেন, এ সম্বোধন সত্যে বিশ্বাসী মুমিনদের প্রতি, এতে কোনো দ্বিমত নেই। তাঁর ব্যাখ্যায় ইসতিজাবা মানে ইজাবা, অর্থাৎ জবাব দেওয়া। আবু উবাইদার কথা তিনি উদ্ধৃত করেন: ইসতাজীবু মানে আজীবু, সাড়া দাও। এই আজীবু ক্রিয়াই আছে ৪৬:৩১ আয়াতে: ইয়া কাওমানা আজীবু দাইয়াল্লাহ, হে আমাদের সম্প্রদায়, আল্লাহর আহ্বানকারীর ডাকে সাড়া দাও। ইবন কাসীর শুরু করেন ইমাম বুখারীর নিজের ব্যাখ্যা দিয়ে: ইসতাজীবু মানে সাড়া দাও, আর লিমা ইউহঈকুম মানে যা তোমাদের ঠিক পথে রাখে।"
          },
          {
            "en": "As-Sa'di fills the verb with its content. To respond to Allah and the Messenger is to yield to what the two command, to hasten to it and to call others to it, and to keep away from what the two forbid, to hold back from it and to forbid it. Al-Baghawi reads it as answer the two with obedience. The Muyassar adds that in that response lies the setting right of your life in this world and the next.",
            "bn": "সা'দী ক্রিয়াটির ভেতরের কথা খুলে বলেন। আল্লাহ ও রাসূলের ডাকে সাড়া দেওয়া মানে তাঁরা যা আদেশ করেন তা মেনে নেওয়া, তার দিকে ছুটে যাওয়া, অন্যকেও সেদিকে ডাকা। আর তাঁরা যা নিষেধ করেন তা থেকে দূরে থাকা, নিজেকে সংযত রাখা, অন্যকেও বারণ করা। বাগাভীর ব্যাখ্যা সংক্ষিপ্ত: আনুগত্য দিয়ে দুজনের ডাকে সাড়া দাও। মুয়াসসার যোগ করে, এই সাড়ার মধ্যেই দুনিয়া ও আখিরাতে তোমাদের জীবনের সংশোধন।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Names for the Life",
          "bn": "জীবনের পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Lima yuhyikum, to that which gives you life. At-Tabari says the people of interpretation differed over it, and lays out four positions. As-Suddi said it is Islam: He gave them life after their death, after their disbelief. Mujahid said it is the truth. Qatada said it is this Qur'an, in which there is life, trust, rescue and protection in this world and the next. Ibn Ishaq said it is the call to war, by which Allah honoured you after humiliation.",
            "bn": "লিমা ইউহঈকুম: যা তোমাদের জীবন দেয়। তাবারী বলেন, এর ব্যাখ্যায় মুফাসসিরদের মত ভিন্ন। তিনি চারটি মত সাজিয়ে দেন। সুদ্দী বলেন, তা ইসলাম: কুফরির মৃত্যুর পর আল্লাহ তাদের জীবন দিলেন। মুজাহিদ বলেন, তা হক। কাতাদা বলেন, তা এই কুরআন, যাতে আছে জীবন, ভরসা, মুক্তি আর দুনিয়া ও আখিরাতের সুরক্ষা। ইবন ইসহাক বলেন, তা যুদ্ধের ডাক, যার মাধ্যমে আল্লাহ লাঞ্ছনার পর তোমাদের সম্মান দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir traces Ibn Ishaq's line to 'Urwah ibn az-Zubayr, and he and at-Tabari both give it in full: the war that strengthened you after weakness and shielded you from an enemy who had overpowered you. Al-Baghawi and Ma'arif al-Qur'an report as-Suddi with faith in place of Islam, and his reason: the disbeliever is dead and is brought to life by faith. Al-Baghawi adds a fifth, from al-Qutaybi: martyrdom, since Allah says of the martyrs in 3:169 that they are alive with their Lord.",
            "bn": "ইবন কাসীর ইবন ইসহাকের ব্যাখ্যাটি উরওয়া ইবনুয যুবাইর পর্যন্ত পৌঁছে দেন। তাঁর ও তাবারীর দুজনের কাছেই পুরো কথাটি আছে: সেই যুদ্ধ, যা দুর্বলতার পর তোমাদের শক্তি দিয়েছে, আর যে শত্রু তোমাদের দাবিয়ে রেখেছিল তার হাত থেকে রক্ষা করেছে। বাগাভী ও মাআরিফুল কুরআন সুদ্দীর কথাটি আনে ইসলামের বদলে ঈমান শব্দে, সঙ্গে তাঁর যুক্তিও: কাফির মৃত, ঈমান দিয়ে সে জীবিত হয়। বাগাভী পঞ্চম একটি মত যোগ করেন কুতাইবী থেকে: শাহাদাত। কারণ ৩:১৬৯ আয়াতে আল্লাহ শহীদদের বলেছেন, তারা রবের কাছে জীবিত।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Settles on the Truth",
          "bn": "তাবারীর বাছাই: হক"
        },
        "p": [
          {
            "en": "At-Tabari judges the soundest reading to be: respond to Allah and the Messenger with obedience when the Messenger calls you to the truth that gives you life. That takes in the others: answering him when he calls you to fight the enemy, or to the ruling of the Qur'an. In answering any of it lies the answerer's life: in this world a good name that lasts, and in the next the everlasting life of the Gardens.",
            "bn": "তাবারীর বিচারে সবচেয়ে সঠিক ব্যাখ্যা হলো: রাসূল যখন তোমাদের সেই হকের দিকে ডাকেন যা তোমাদের জীবন দেয়, তখন আনুগত্য দিয়ে আল্লাহ ও রাসূলের ডাকে সাড়া দাও। এ ব্যাখ্যার ভেতরে বাকিগুলোও ঢুকে যায়। শত্রুর বিরুদ্ধে লড়াইয়ে ডাকলে সাড়া দেওয়া, কুরআনের ফয়সালার দিকে ডাকলে সাড়া দেওয়া, সবই এর অংশ। আর এসবের যেকোনোটিতে সাড়া দেওয়ার মধ্যে আছে সাড়াদাতার জীবন। দুনিয়াতে টিকে থাকা সুনাম, আখিরাতে জান্নাতের চিরস্থায়ী জীবন।"
          },
          {
            "en": "Here a real disagreement stays open. At-Tabari dismisses as-Suddi's reading of Islam as a statement with no sense to it, because the verse addresses people Allah has already called believers, and there is no point in telling a believer to answer when called to Islam and faith. Yet at-Tabari, Ibn Kathir and al-Baghawi all report as-Suddi, for whom the life is rising from the death of disbelief. Ma'arif al-Qur'an holds all the readings sound, with no contradiction between them.",
            "bn": "এখানে একটা সত্যিকারের মতভেদ খোলা থাকে। সুদ্দীর 'ইসলাম' ব্যাখ্যাকে তাবারী অর্থহীন বলে নাকচ করেন। কারণ আয়াতটি তাদেরই সম্বোধন করছে যাদের আল্লাহ আগেই মুমিন বলে ডেকেছেন। একজন মুমিনকে ইসলাম ও ঈমানের ডাকে সাড়া দিতে বলার কোনো মানে হয় না। অথচ সুদ্দীর ব্যাখ্যা তাবারী নিজে, ইবন কাসীর ও বাগাভী সবাই এনেছেন, আর তাতে জীবন মানে কুফরির মৃত্যু থেকে জেগে ওঠা। মাআরিফুল কুরআন আবার বলে, সবগুলো ব্যাখ্যাই সঠিক, এদের মধ্যে কোনো বিরোধ নেই।"
          },
          {
            "en": "Al-Qurtubi reports Mujahid and the majority as saying it means obedience and the commands and prohibitions the Qur'an contains, in which is everlasting life and unending blessing. He also gives a jihad reading, unnamed, and concludes that the general sense, the majority's, is the sound one. As-Sa'di states it as a rule: the phrase is a description that belongs to everything Allah and His Messenger call to, and an account of its benefit, because the life of the heart and the soul lies in servanthood to Allah and constant obedience.",
            "bn": "কুরতুবী মুজাহিদ ও অধিকাংশ আলিমের মত বর্ণনা করেন: এর মানে আনুগত্য, আর কুরআনের আদেশ-নিষেধ, যাতে আছে চিরস্থায়ী জীবন ও অফুরান নিয়ামত। নাম ছাড়া জিহাদের ব্যাখ্যাটিও তিনি আনেন। তারপর সিদ্ধান্ত দেন, সঠিক মত হলো ব্যাপক অর্থ, যেমনটা অধিকাংশ বলেছেন। সা'দী একই কথা বলেন নিয়মের আকারে। তাঁর মতে এ বাক্যাংশ এমন এক গুণ, যা আল্লাহ ও রাসূলের প্রতিটি ডাকের সঙ্গে লেগে থাকে, আর ডাকের উপকারিতাও বুঝিয়ে দেয়। কারণ অন্তর ও রূহের জীবন আল্লাহর ইবাদত আর তাঁর ও রাসূলের অবিরাম আনুগত্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called While He Was Praying",
          "bn": "নামাজের মধ্যে ডাক এল"
        },
        "p": [
          {
            "en": "In his Sahih (4647), under this surah, al-Bukhari records from Abu Sa'id ibn al-Mu'alla (RA): I was praying, and the Messenger of Allah ﷺ passed by me and called me, and I did not come to him until I had prayed. Then I came to him, and he said: What kept you from coming? Did Allah not say, O you who believe, respond to Allah and to the Messenger when he calls you? Then he said: I will teach you the greatest surah in the Qur'an before I leave. The Messenger of Allah ﷺ went to leave, and I reminded him.",
            "bn": "ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৪৬৪৭) এ সূরার তাফসীর অংশে আবু সাঈদ ইবনুল মুআল্লা (রাঃ)-এর বর্ণনা এনেছেন। তিনি বলেন: আমি নামাজ পড়ছিলাম। আল্লাহর রাসূল ﷺ আমার পাশ দিয়ে যাচ্ছিলেন, তিনি আমাকে ডাকলেন। নামাজ শেষ না করে আমি তাঁর কাছে যাইনি। তারপর গেলাম। তিনি বললেন: আসতে তোমাকে কিসে বাধা দিল? আল্লাহ কি বলেননি, হে মুমিনগণ, আল্লাহ ও রাসূলের ডাকে সাড়া দাও যখন তিনি তোমাদের ডাকেন? তারপর বললেন: বের হওয়ার আগেই তোমাকে কুরআনের সবচেয়ে মহান সূরাটি শিখিয়ে দেব। আল্লাহর রাসূল ﷺ বের হতে যাচ্ছিলেন, তখন আমি তাঁকে মনে করিয়ে দিলাম।"
          },
          {
            "en": "A second chain gives the answer: it is al-hamdu lillahi rabbil-'alamin, the seven oft-repeated. Its place in the Sahih is al-Bukhari's own grading. In this wording the Prophet ﷺ quotes the verse only as far as when he calls you, and the greatest-surah half belongs to 1:1 to 1:5. Here the point is the delay. Abu Sa'id did not refuse; he finished praying first, and that was what he was asked about. At-Tirmidhi (2875) has a parallel about Ubayy ibn Ka'b (RA), graded hasan sahih.",
            "bn": "বুখারীর দ্বিতীয় এক সনদে উত্তরটি আসে: তা হলো আলহামদু লিল্লাহি রাব্বিল আলামীন, বারবার পড়া সাতটি আয়াত। বর্ণনাটি তাঁর সহীহ গ্রন্থে আছে, আর সেটাই এ হাদিসের ব্যাপারে তাঁর নিজের মূল্যায়ন। এ বর্ণনায় নবী ﷺ আয়াতটি উদ্ধৃত করেছেন 'যখন তিনি তোমাদের ডাকেন' পর্যন্ত। মহান সূরার অংশটি নিয়ে আলোচনা আছে ১:১ থেকে ১:৫ আয়াতের প্রবন্ধে। এখানে আসল কথা দেরিটুকু। আবু সাঈদ (রাঃ) অস্বীকার করেননি। নামাজ শেষ করে এসেছিলেন, আর প্রশ্নটা হয়েছিল ঠিক সেই দেরি নিয়েই। তিরমিযীতে (২৮৭৫) উবাই ইবন কা'ব (রাঃ)-কে নিয়ে একই রকম ঘটনা আছে। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "At-Tabari cites the Ubayy report to show that the verse addresses people already Muslim, since Ubayy was beyond doubt a Muslim when he was called. The scene also raised a question of law, answered differently. Al-Qurtubi reports ash-Shafi'i: an obligatory act or word done within prayer does not invalidate it, since the Messenger ﷺ ordered the answer even in prayer. Ma'arif al-Qur'an reports other jurists who hold that the prayer is broken and must be made up, and adds that this form of obedience is exclusive to the Messenger of Allah.",
            "bn": "উবাই (রাঃ)-এর ঘটনাটি তাবারী আনেন এটা দেখাতে যে, আয়াতটি আগে থেকেই মুসলিম লোকদের সম্বোধন করছে। ডাক পাওয়ার সময় উবাই যে মুসলিম ছিলেন, তাতে কোনো সন্দেহ নেই। ঘটনাটি একটি ফিকহি প্রশ্নও তুলেছে, আর তার উত্তর এক রকম নয়। কুরতুবী শাফিঈর মত বর্ণনা করেন: নামাজের ভেতরে কোনো ফরজ কাজ বা ফরজ কথা করলে নামাজ বাতিল হয় না। কারণ রাসূল ﷺ নামাজের মধ্যেও সাড়া দিতে আদেশ করেছেন। মাআরিফুল কুরআন অন্য একদল ফকীহর মত আনে, যাঁদের মতে নামাজ ভেঙে যায় এবং পরে কাযা করতে হয়। সঙ্গে বলে, আনুগত্যের এই রূপ কেবল আল্লাহর রাসূলের জন্যই নির্দিষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Between a Person and His Heart",
          "bn": "মানুষ আর তার অন্তরের মাঝে"
        },
        "p": [
          {
            "en": "Wa'lamu anna Allaha yahulu bayna al-mar'i wa qalbih: and know that Allah comes between a person and his heart. At-Tabari again opens with a difference. The first group read it as: He comes between the disbeliever and faith, and between the believer and disbelief. He gives it from Sa'id ibn Jubayr, Ibn 'Abbas and Mujahid; Abu Salih said: He comes between him and sins. Ad-Dahhak put it as between the disbeliever and obedience to Allah, and between the believer and disobeying Him.",
            "bn": "ওয়া'লামূ আন্নাল্লাহা ইয়াহূলু বাইনাল মারই ওয়া কালবিহ: আর জেনে রাখো, আল্লাহ মানুষ ও তার অন্তরের মাঝে অন্তরায় হন। তাবারী এখানেও মতভেদ দিয়ে শুরু করেন। প্রথম দলের ব্যাখ্যা: তিনি কাফির ও ঈমানের মাঝে অন্তরায় হন, আর মুমিন ও কুফরির মাঝে। এ মত তিনি আনেন সাঈদ ইবন জুবাইর, ইবন আব্বাস ও মুজাহিদ থেকে। আবু সালিহ বলেন: তিনি তার আর গুনাহের মাঝে অন্তরায় হন। দাহহাকের ভাষায়: কাফির আর আল্লাহর আনুগত্যের মাঝে, মুমিন আর আল্লাহর নাফরমানির মাঝে।"
          },
          {
            "en": "Ibn Kathir gives the line from Ibn 'Abbas and records that al-Hakim narrated it in his Mustadrak as Ibn 'Abbas's own words and called it sahih. Ibn Mardawayh narrated it by another route as the Prophet's ﷺ words, and Ibn Kathir says that version is not sound because its chain is weak; the one stopping at Ibn 'Abbas is the sounder. So it is a companion's explanation, not a hadith. Ibn Kathir adds that Mujahid, Sa'id, 'Ikrimah, ad-Dahhak, as-Suddi and others said the same.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাটি আনেন। তিনি জানান, হাকিম তাঁর মুস্তাদরাকে এটি ইবন আব্বাসের নিজের কথা হিসেবে বর্ণনা করে সহীহ বলেছেন। ইবন মারদাওয়াইহ অন্য এক সূত্রে এটিকে নবী ﷺ-এর বাণী হিসেবে এনেছেন। ইবন কাসীরের মতে সে বর্ণনা ঠিক নয়, কারণ তার সনদ দুর্বল। ইবন আব্বাস পর্যন্ত থেমে যাওয়া বর্ণনাটিই বেশি নির্ভরযোগ্য। অর্থাৎ এটি একজন সাহাবীর ব্যাখ্যা, নবী ﷺ-এর হাদিস নয়। ইবন কাসীর আরও বলেন, মুজাহিদ, সাঈদ, ইকরিমা, দাহহাক, সুদ্দী প্রমুখও একই কথা বলেছেন।"
          },
          {
            "en": "Three more readings follow in at-Tabari. Mujahid, in other chains: He comes between a person and his intellect, so that He leaves him not reasoning, not knowing what he does. As-Suddi: He comes between a person and his heart, so that he cannot believe or disbelieve except by His leave. Qatada: it is like His saying, We are nearer to him than his jugular vein, in 50:16; at-Tabari heads this group: He is near to his heart, and nothing he shows or hides is hidden from Him.",
            "bn": "তাবারীতে এরপর আরও তিনটি ব্যাখ্যা আসে। মুজাহিদ, অন্য কয়েকটি সনদে: তিনি মানুষ আর তার বুদ্ধির মাঝে অন্তরায় হন, ফলে সে আর বুঝতে পারে না, কী করছে তাও জানে না। সুদ্দী: তিনি মানুষ আর তার অন্তরের মাঝে অন্তরায় হন, ফলে তাঁর অনুমতি ছাড়া সে ঈমানও আনতে পারে না, কুফরিও করতে পারে না। কাতাদা বলেন, এটা ৫০:১৬ আয়াতের মতো: আমি তার গলার শিরার চেয়েও তার বেশি নিকটে। এই দলের পরিচয় তাবারী দেন এভাবে: তিনি তার অন্তরের নিকটে, সে যা প্রকাশ করে বা গোপন রাখে কিছুই তাঁর কাছে লুকানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Owns the Heart",
          "bn": "অন্তরের মালিক কে"
        },
        "p": [
          {
            "en": "At-Tabari's own choice is the widest. The clause, he says, tells that Allah owns His servants' hearts more than they do, and comes between them and their hearts when He wills, so that no one with a heart grasps any faith or disbelief, retains anything or understands, except by His leave and will. To come between two things is to bar one from the other. So the readings about faith and disbelief, about the intellect and about His leave all fall within it, and the statement stays general, since nothing binding has narrowed it.",
            "bn": "তাবারীর নিজের বাছাই সবচেয়ে ব্যাপক। তাঁর মতে বাক্যটি আল্লাহর এই ঘোষণা যে, বান্দার অন্তরের ওপর বান্দার চেয়ে তাঁর অধিকার বেশি। তিনি চাইলে তাদের আর তাদের অন্তরের মাঝে অন্তরায় হন। তখন অন্তরওয়ালা কেউ তাঁর অনুমতি ও ইচ্ছা ছাড়া ঈমান বা কুফরি কিছুই ধরতে পারে না, কিছু মনে রাখতে বা বুঝতেও পারে না। দুই জিনিসের মাঝে অন্তরায় হওয়া মানে একটিকে অন্যটি থেকে আটকে দেওয়া। তাই ঈমান-কুফরির ব্যাখ্যা, বুদ্ধির ব্যাখ্যা, অনুমতির ব্যাখ্যা সবই এর মধ্যে পড়ে। আর মানতে বাধ্য এমন কোনো দলিল একে সীমিত করেনি বলে কথাটি ব্যাপকই থাকে।"
          },
          {
            "en": "Al-Qurtubi gathers further lines. The heart, the seat of thought, is in Allah's hand, and when He wills He comes between a servant and it through illness or affliction, so that he cannot reason; so hasten to respond before losing your reason. It was said: by death, so that he cannot make up what has passed. It was said: the Muslims feared the enemy's numbers at Badr, and Allah told them He would exchange their fear for security, and their enemy's security for fear. Of a last reading, that He turns affairs from state to state, al-Qurtubi says: this is comprehensive.",
            "bn": "কুরতুবী আরও কয়েকটি ব্যাখ্যা জড়ো করেন। অন্তর চিন্তার জায়গা, আর তা আল্লাহর হাতে। তিনি চাইলে অসুখ বা কোনো বিপদ দিয়ে বান্দা আর তার অন্তরের মাঝে অন্তরায় হন, তখন সে আর বুঝতে পারে না। কাজেই বুদ্ধি হারিয়ে সাড়া দেওয়ার শক্তি চলে যাওয়ার আগেই সাড়া দাও। কেউ বলেছেন, অন্তরায় হয় মৃত্যু দিয়ে, যাতে হারানো সুযোগ আর পূরণ করা না যায়। কেউ বলেছেন, বদরের দিন শত্রুর সংখ্যা দেখে মুসলিমরা ভয় পেয়েছিলেন। আল্লাহ জানালেন, তিনি তাদের ভয়কে নিরাপত্তায় আর শত্রুর নিরাপত্তাকে ভয়ে বদলে দেবেন। শেষ ব্যাখ্যাটি হলো, তিনি অবস্থাকে এক দশা থেকে আরেক দশায় ঘোরান। কুরতুবী বলেন: এটাই সবকিছুকে ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Willing Moment Passes",
          "bn": "আগ্রহের মুহূর্ত ফুরোনোর আগে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws two meanings and the same counsel from both. In the first, when a chance for good or for staying clear of a sin is given, take it at once, because at times the divine decree comes between a person and his intention: an illness, death itself, or a sudden preoccupation, and the good is never done. In the second, Allah is very near His servant, as 50:16 says, and the heart is always at His disposal, guarded by Him from sins or barred from good deeds.",
            "bn": "মাআরিফুল কুরআন দুটি অর্থ বের করে, আর দুটি থেকেই একই উপদেশ। প্রথম অর্থে, ভালো কাজের বা গুনাহ থেকে বাঁচার সুযোগ এলে সঙ্গে সঙ্গে তা কাজে লাগাও। কারণ কখনো কখনো আল্লাহর ফয়সালা মানুষ আর তার নিয়তের মাঝে এসে দাঁড়ায়। অসুখ আসে, মৃত্যু আসে, বা হঠাৎ কোনো ব্যস্ততা, আর ভালো কাজটা আর করা হয় না। দ্বিতীয় অর্থে, আল্লাহ বান্দার খুব নিকটে, যেমন ৫০:১৬ আয়াত বলে। অন্তর সবসময় তাঁর এখতিয়ারে। তিনি একে গুনাহ থেকে আগলে রাখেন, অথবা নেক আমল থেকে আটকে দেন।"
          },
          {
            "en": "As-Sa'di turns the clause into a warning about the first moment. Beware of turning back Allah's command when it first comes to you, he writes, lest you be barred from it when you want it afterwards and your hearts change; for Allah turns hearts wherever He wills. He then advises the servant to say often: O Turner of hearts, make my heart firm upon Your religion; O Director of hearts, direct my heart to Your obedience. The advice is the commentator's own.",
            "bn": "সা'দী বাক্যটিকে প্রথম মুহূর্তের ব্যাপারে সতর্কবাণী বানিয়ে দেন। তিনি লেখেন, আল্লাহর আদেশ প্রথম যখন আসে, তখন তা ফিরিয়ে দিয়ো না। নইলে পরে যখন চাইবে, তখন তোমাদের আর তার মাঝে আড়াল পড়ে যেতে পারে, অন্তরও বদলে যেতে পারে। কারণ আল্লাহ যেদিকে চান অন্তরকে ঘোরান। তারপর তিনি বান্দাকে বেশি বেশি বলতে উপদেশ দেন: হে অন্তরের পরিবর্তনকারী, আমার অন্তরকে তোমার দ্বীনের ওপর অটল রাখো। হে অন্তরের নিয়ন্তা, আমার অন্তরকে তোমার আনুগত্যের দিকে ফিরিয়ে দাও। এ উপদেশ মুফাসসিরের নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered to the Owner of Hearts",
          "bn": "যাঁর হাতে অন্তর, তাঁরই কাছে সমবেত"
        },
        "p": [
          {
            "en": "The verse closes: and that to Him you will be gathered. At-Tabari ties it to what came before: know, believers, that He who has power over your hearts and owns them more than you do is He to whom you return at the Resurrection, to repay good with good and ill with ill. So fear Him, he says, and do not neglect His command or fail to answer His Messenger's call.",
            "bn": "আয়াতের শেষ কথা: আর তাঁরই কাছে তোমাদের সমবেত করা হবে। তাবারী এটিকে আগের কথার সঙ্গে জুড়ে দেন। হে মুমিনগণ, জেনে রাখো: যিনি তোমাদের অন্তরের ওপর ক্ষমতাবান, তোমাদের চেয়েও যিনি এর বেশি মালিক, কিয়ামতে তাঁরই কাছে তোমাদের ফিরে যাওয়া। সেখানে তিনি ভালো কাজের বদলা দেবেন ভালো দিয়ে, মন্দের বদলা মন্দ দিয়ে। তাই তাঁকে ভয় করো, বলেন তাবারী। তাঁর আদেশ নষ্ট কোরো না, আর রাসূল ডাকলে সাড়া দিতে পিছিয়ে থেকো না।"
          },
          {
            "en": "As-Sa'di and the Muyassar read the gathering as a Day about which there is no doubt, on which each is repaid as he deserves. The next verse widens the warning from the single heart to the community: guard against a trial that will not strike only those of you who did wrong, in 8:25. For the reader it asks for a short distance between hearing and answering: when a command reaches you, treat that hour as the call, because today's willing heart is not in your hand tomorrow.",
            "bn": "সা'দী ও মুয়াসসার এই সমবেত হওয়াকে বোঝেন এমন এক দিন হিসেবে, যাতে কোনো সন্দেহ নেই, আর যেদিন প্রত্যেকে তার প্রাপ্য বদলা পাবে। পরের আয়াত সতর্কবাণীকে একজনের অন্তর থেকে গোটা সমাজে ছড়িয়ে দেয়। ৮:২৫ আয়াতে বলা হয়েছে: সেই ফিতনা থেকে বাঁচো, যা কেবল তোমাদের মধ্যকার জালিমদের ওপরই পড়বে না। পাঠকের কাছে আয়াতটির চাওয়া: শোনা আর সাড়া দেওয়ার মাঝের দূরত্ব ছোট রাখা। কোনো আদেশ কানে এলে সেই সময়টাকেই ডাক আসার মুহূর্ত ধরে নিন। কারণ আজ যে অন্তর রাজি, কাল তা আপনার হাতে থাকবে কি না, জানা নেই।"
          }
        ]
      }
    ]
  },
  "8:25": {
    "sections": [
      {
        "h": {
          "en": "A Warning to the Whole Company",
          "bn": "গোটা সমাজের জন্য সতর্কতা"
        },
        "p": [
          {
            "en": "The verse before this one spoke of something nobody else can see: Allah comes between a person and his own heart, and to Him all will be gathered (8:24). This one looks outward. Wa-ttaqu fitnatan: and guard yourselves against a trial. At-Tabari reads it as spoken to those who believe in Allah and His Messenger. Ma'arif al-Qur'an places both verses in one run of good counsel, given to the Muslims after the events of Badr had been described.",
            "bn": "আগের আয়াতে ছিল এমন এক কথা, যা বাইরে থেকে কেউ দেখতে পায় না: মানুষ আর তার অন্তরের মাঝে আল্লাহ অন্তরায় হন, আর সবাইকে তাঁরই কাছে সমবেত হতে হবে (৮:২৪)। এ আয়াতের দৃষ্টি বাইরের দিকে। ওয়াত্তাকূ ফিতনাতান: আর তোমরা এক ফিতনা থেকে নিজেদের বাঁচাও। তাবারীর পাঠে কথাটা বলা হচ্ছে তাঁদের, যাঁরা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছেন। মাআরিফুল কুরআন দুটি আয়াতকেই একই উপদেশমালার মধ্যে রাখে। বদরের ঘটনার বর্ণনা শেষে মুসলিমদের এই উপদেশগুলো দেওয়া হয়েছে।"
          },
          {
            "en": "The sentence has three parts. An order: be on your guard. A description: it will not strike only those among you who did wrong. And something to keep in mind: wa'lamu, and know, that Allah is severe in penalty. The same word opened the last part of 8:24, about Allah coming between a person and his heart. The next verse turns from warning to memory: recall when you were few (8:26).",
            "bn": "বাক্যটির তিনটি অংশ। প্রথমে হুকুম: সাবধান থাকো। তারপর বিবরণ: এই ফিতনা তোমাদের মধ্যে শুধু জালিমদের উপরই পড়বে না। শেষে মনে রাখার কথা: ওয়ালামূ, আর জেনে রাখো, আল্লাহ শাস্তিদানে কঠোর। ৮:২৪ আয়াতের শেষ অংশও শুরু হয়েছিল এই একই শব্দে, যেখানে আল্লাহ মানুষ ও তার অন্তরের মাঝে অন্তরায় হওয়ার কথা বলেছেন। পরের আয়াত সতর্কতা থেকে স্মৃতির দিকে ফেরে: মনে করো সেই সময়ের কথা, যখন তোমরা ছিলে অল্প কজন (৮:২৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Fitna Covers",
          "bn": "ফিতনা শব্দে কী কী আসে"
        },
        "p": [
          {
            "en": "What is this fitna? The commentaries read here do not give one answer. The first is a test. At-Tabari explains it as a trial by which Allah tries you and an affliction by which He afflicts you. Al-Baghawi uses nearly the same pair of words. Ibn Kathir says a test and an ordeal, one that takes in the person who did wrong and others besides, and al-Muyassar follows him closely. Read so, the fitna is something a whole company has to live through.",
            "bn": "এই ফিতনা আসলে কী? এখানে পড়া তাফসীরগুলো এক জবাব দেয় না। প্রথম জবাব হলো পরীক্ষা। তাবারী বলেন, এ আল্লাহর পক্ষ থেকে এক যাচাই, যা দিয়ে তিনি তোমাদের পরখ করেন, আর এক বিপদ, যা দিয়ে তিনি তোমাদের পরীক্ষায় ফেলেন। বাগাভীর শব্দ দুটিও প্রায় একই। ইবন কাসীর বলেন যাচাই ও কঠিন পরীক্ষা, যা অন্যায়কারীকেও ধরে, অন্যদেরও ধরে। মুয়াসসার প্রায় হুবহু তাঁর পথেই চলে। এভাবে পড়লে ফিতনা এমন কিছু, যার ভেতর দিয়ে গোটা একটা সমাজকে যেতে হয়।"
          },
          {
            "en": "The second answer is the punishment itself. As-Sa'di says that when wrongdoing becomes open and is not changed, its penalty covers the one who did it and others too. Al-Baghawi, having first said a test, also glosses the striking as the punishment. The third answer goes back a step, from the result to its cause. Ma'arif al-Qur'an reports that many commentators take the fitna here to be a sin: giving up the duty of bidding the fair and forbidding the unfair. Then what must be guarded against is the silence.",
            "bn": "দ্বিতীয় জবাব, ফিতনা মানে খোদ শাস্তি। সা'দী বলেন, জুলুম যখন প্রকাশ্য হয়ে যায় অথচ কেউ তা বদলায় না, তখন তার শাস্তি জালিমকেও ঘিরে ফেলে, অন্যদেরও। বাগাভী প্রথমে পরীক্ষা বলেছেন, পরে আয়াতে যা আঘাত করার কথা, তার ব্যাখ্যা দিয়েছেন আযাব শব্দে। তৃতীয় জবাব ফল ছেড়ে কারণে যায়। মাআরিফুল কুরআন জানায়, অনেক তাফসীরকার এখানে ফিতনা বলতে একটি গুনাহ বোঝেন: সৎকাজের আদেশ আর অসৎকাজে নিষেধের দায়িত্ব ছেড়ে দেওয়া। তাহলে যা থেকে বাঁচতে হবে, তা হলো ওই চুপ থাকা।"
          },
          {
            "en": "Ibn Zayd's view comes down in two forms. In at-Tabari he says one word, ad-dalala, going astray. In al-Baghawi he means that a people's word is split and they oppose one another. Ibn Mas'ud (RA), in the report as Ibn Kathir gives it, applies the word to everybody: there is not one of you who does not have some fitna about him, since wealth and children are called a fitna (8:28 and 64:15), so seek refuge with Allah from the trials that lead astray.",
            "bn": "ইবন যায়েদের মত এসেছে দুই রূপে। তাবারীর কিতাবে তিনি বলেছেন একটি মাত্র শব্দ: দালালাহ, পথ হারানো। বাগাভীর কিতাবে তিনি বোঝান মানুষের ঐক্য ভেঙে যাওয়া আর একে অন্যের বিরোধিতা করা। ইবন মাসউদ (রাঃ)-এর কথা ইবন কাসীর যেভাবে এনেছেন, তাতে শব্দটি সবার বেলায় খাটে: তোমাদের এমন কেউ নেই যার সঙ্গে কোনো না কোনো ফিতনা জড়িয়ে নেই, কারণ ধন-সম্পদ আর সন্তানকেও ফিতনা বলা হয়েছে (৮:২৮ ও ৬৪:১৫)। তাই আল্লাহর কাছে আশ্রয় চাও সেই ফিতনা থেকে, যা পথ ভুলিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Wrongdoers Alone",
          "bn": "শুধু জালিমদের উপর নয়"
        },
        "p": [
          {
            "en": "Alladhina zalamu: those who did wrong. At-Tabari describes them as people who did what was not theirs to do, whether crimes or sins between themselves and Allah. He hears in the verse a caution against the deed itself, against any disobedience that would earn a penalty. Minkum, among you, keeps the wrongdoers inside the community being addressed. The last word, khassatan, exclusively, carries the warning further: this trial does not single out the people who did the deed.",
            "bn": "আল্লাযীনা যালামূ: যারা জুলুম করেছে। তাবারী এদের চেনান এভাবে: যা করার অধিকার তাদের ছিল না, তারা তা-ই করেছে, হোক তা কোনো অপরাধ, হোক আল্লাহ আর তাদের মধ্যকার কোনো গুনাহ। তিনি আয়াতে শোনেন খোদ কাজটার বিরুদ্ধেই সতর্কতা, এমন যেকোনো নাফরমানির বিরুদ্ধে যা শাস্তি ডেকে আনে। মিনকুম, তোমাদের মধ্য থেকে: জালিমরা এই সমাজেরই লোক, বাইরের কেউ নয়। শেষ শব্দ খাসসাতান, বিশেষভাবে, সতর্কতাকে আরও দূরে নিয়ে যায়: এ ফিতনা বেছে বেছে শুধু অপরাধীদের ধরে না।"
          },
          {
            "en": "The trial, Ibn Kathir says, is not kept for people of sin, nor for whoever committed the act himself; it covers both, wherever it is not repelled and removed. Al-Qurtubi gives the aim of the verse in a line: guard against a trial that passes beyond the wrongdoer and strikes the upright and the corrupt. As-Sa'di names the safeguards: forbidding what is wrong, restraining those who do harm, and, as far as possible, not leaving them able to sin and oppress.",
            "bn": "ইবন কাসীর বলেন, এ ফিতনা কেবল গুনাহগারদের জন্য তোলা থাকে না, যে নিজের হাতে গুনাহ করেছে কেবল তার জন্যও না। যেখানে তা ঠেকানো ও দূর করা হয় না, সেখানে দুই পক্ষকেই ঘিরে ফেলে। আয়াতের উদ্দেশ্য কুরতুবী এক কথায় বলেন: এমন ফিতনা থেকে বাঁচো যা জালিমকে ছাড়িয়ে যায়, ভালো-মন্দ সবার গায়ে লাগে। বাঁচার উপায় বলেন সা'দী: অন্যায়ে নিষেধ করা, যারা মন্দ ও ফাসাদ করে তাদের থামানো, আর যতটা সম্ভব গুনাহ ও জুলুমের সুযোগ তাদের হাতে না ছাড়া।"
          },
          {
            "en": "The verb, la tusibanna, drew the grammarians. In at-Tabari, some from Basra call it a prohibition coming after a command, not its result, or the nun would not be there. Some from Kufa hear a result inside the prohibition, and compare the ant's words in 27:18: enter your homes, let Sulayman (AS) not crush you. Al-Qurtubi has al-Farra's everyday example: get down from the animal, it will not throw you. At-Tabari sums up that sense: if you do not guard against it, it will strike you.",
            "bn": "লা তুসীবান্না ক্রিয়াটির গড়ন ব্যাকরণবিদদের ভাবিয়েছে। তাবারী জানান, বসরার কেউ কেউ একে বলেন হুকুমের পরে আসা এক নিষেধ, হুকুমের ফল নয়; ফল হলে এর নুন অক্ষরটি আসত না। কুফার কেউ কেউ নিষেধের ভেতরেই ফলের আভাস পান, আর মিলিয়ে দেখেন ২৭:১৮ আয়াতে পিঁপড়ার কথার সঙ্গে: তোমরা ঘরে ঢুকে পড়ো, সুলায়মান (আঃ) যেন তোমাদের পিষে না ফেলেন। কুরতুবী আনেন ফাররার ঘরোয়া উদাহরণ: বাহন থেকে নেমে পড়ো, সে তোমাকে ফেলে দেবে না। তাবারীর ভাষায় এ মতের সারকথা: না বাঁচলে ফিতনা তোমাদের ধরবে।"
          }
        ]
      },
      {
        "h": {
          "en": "First Hearers, Then Everyone",
          "bn": "আগে প্রথম শ্রোতারা, তারপর সবাই"
        },
        "p": [
          {
            "en": "Who is being spoken to? Ibn Kathir gives two reports from Ibn 'Abbas (RA). In one, the words mean the Companions of the Prophet ﷺ in particular. In the other, Allah commanded the believers not to let what is wrong settle among them, or He would cover them all with the punishment. At-Tabari, al-Qurtubi and al-Baghawi carry this second report too. Ibn Kathir calls it a very good explanation, and says that this is why Mujahid remarked: it is also for you. Ad-Dahhak and others said the same.",
            "bn": "কথাটা কাকে বলা হচ্ছে? ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে দুটি বর্ণনা আনেন। একটিতে এখানে উদ্দেশ্য বিশেষভাবে নবী ﷺ-এর সাহাবীরা। অন্যটিতে আল্লাহ মুমিনদের হুকুম দিয়েছেন, নিজেদের মধ্যে অন্যায়কে যেন তারা টিকতে না দেয়, নইলে তিনি সবাইকে আযাবে ঘিরে ফেলবেন। দ্বিতীয় বর্ণনাটি তাবারী, কুরতুবী আর বাগাভীও এনেছেন। ইবন কাসীর একে বলেন খুবই সুন্দর ব্যাখ্যা। তাঁর মতে এ কারণেই মুজাহিদ আয়াতটি সম্পর্কে বলেছিলেন: এ তোমাদের জন্যও। দাহহাক এবং আরও অনেকে একই কথা বলেছেন।"
          },
          {
            "en": "Ibn Kathir then gives his own judgement. The view that the warning takes in the Companions and others besides, though the words were addressed to them, is correct, he says, and the hadiths that warn against trials point to it. The verse was first recited to people who prayed behind the Prophet ﷺ, and it was not softened for them. No later generation can call itself too devout, or too distant from that time, to be included.",
            "bn": "এরপর ইবন কাসীর নিজের রায় দেন। সম্বোধন সাহাবীদের প্রতি হলেও সতর্কতাটি তাঁদের আর অন্য সবার জন্য, এ মতই সঠিক। ফিতনা থেকে সাবধান করা হাদীসগুলো তাঁর কাছে এর প্রমাণ। আয়াতটি প্রথম তিলাওয়াত হয়েছিল তাঁদের সামনে, যাঁরা নবী ﷺ-এর পেছনে সালাত পড়তেন, আর তাঁদের জন্যও কথাটা নরম করা হয়নি। তাই পরের কোনো যুগের মানুষ বলতে পারে না, আমরা এত দ্বীনদার, কিংবা সেই সময় থেকে এত দূরে, যে এ কথা আমাদের জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held for His Own Silence",
          "bn": "নিজের চুপ থাকার দায়"
        },
        "p": [
          {
            "en": "A fair question follows, and al-Qurtubi raises it himself. Allah says that no bearer of burdens bears the burden of another, that every soul is held for what it earned (74:38), and that it has what it earned and answers for what it earned (2:286). How, then, can a penalty reach someone who did not do the deed? The first of these phrases is the subject of the reflections on 6:164 and 35:18. What belongs here is the answer the commentators give.",
            "bn": "এখানে একটা ন্যায্য প্রশ্ন ওঠে, কুরতুবী নিজেই তা তোলেন। আল্লাহ তো বলেছেন, কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না, প্রত্যেক প্রাণ নিজের কামাইয়ের দায়ে আটক (৭৪:৩৮), সে যা কামাই করে তা তারই, আর তার দায়ও তারই (২:২৮৬)। তাহলে যে কাজটা করেনি, শাস্তি তার গায়ে লাগে কীভাবে? প্রথম বাক্যটি নিয়ে আলাদা আলোচনা আছে ৬:১৬৪ ও ৩৫:১৮ আয়াতের লেখায়। এ আয়াতের নিজস্ব অংশ হলো তাফসীরকারদের জবাব।"
          },
          {
            "en": "Al-Qurtubi takes his answer from Ibn al-'Arabi. When people commit wrong openly, everyone who sees it has a duty to change it. If he keeps silent, all of them are disobedient, one by his act and the other by his approval, for Allah has counted the one who approves with the one who acts. Ma'arif al-Qur'an puts it another way. The doers are seized for the sin they did, the others for the sin of leaving their own duty, so nobody's sin has been placed on another's shoulders.",
            "bn": "কুরতুবী জবাবটা নেন ইবনুল আরাবী থেকে। মানুষ যখন প্রকাশ্যে অন্যায় করে, যে-ই তা দেখে তার উপর তা বদলানো ফরজ। সে চুপ থাকলে সবাই নাফরমান: একজন নিজের কাজে, অন্যজন তাতে রাজি থেকে। কারণ যে রাজি থাকে, আল্লাহ তাকে যে করে তার কাতারেই রেখেছেন। মাআরিফুল কুরআন কথাটা বলে অন্যভাবে। যারা গুনাহ করেছে তারা ধরা পড়েছে নিজেদের গুনাহে, আর বাকিরা ধরা পড়েছে নিজেদের দায়িত্ব ছাড়ার গুনাহে। কারও গুনাহ তাই অন্যের কাঁধে চাপেনি।"
          },
          {
            "en": "That answer has a condition. Al-Muyassar says the trial strikes the righteous too when they were able to object to the wrong and did not. Ma'arif likewise speaks of people who had the ability to stop it. When a calamity sweeps up people who carry no such blame, al-Qurtubi says that a general ruin can be a cleansing for believers and a retribution for the defiantly disobedient. The hadith told at 7:91 adds that all are then raised according to their deeds.",
            "bn": "এ জবাবের একটা শর্ত আছে। মুয়াসসার বলে, এ ফিতনা নেককারদেরও ধরে, যদি তাঁরা জুলুমের প্রতিবাদ করতে পারতেন অথচ করেননি। মাআরিফুল কুরআনও বলে তাদের কথা, যাদের থামানোর সাধ্য ছিল। আর যাদের এমন কোনো দায় নেই, তারাও যখন কোনো বিপদে পড়ে যায়? কুরতুবী বলেন, ব্যাপক ধ্বংস কখনো মুমিনদের জন্য পবিত্রতা, কখনো ফাসিকদের জন্য শাস্তি। ৭:৯১ আয়াতের লেখায় বলা হাদীসটি আরও জানায়, পরে সবাইকে ওঠানো হবে যার যার আমল অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call That Meets No Answer",
          "bn": "যে ডাকের জবাব আসে না"
        },
        "p": [
          {
            "en": "The commentators gather hadiths about speaking up around this verse. One of them Ibn Kathir takes from Ahmad, from Hudhayfa ibn al-Yaman (RA). At-Tirmidhi records it too (2169) and grades it hasan. In his wording the Prophet ﷺ said: \"By the One in Whose Hand is my soul! Either you command good and forbid evil, or Allah will soon send upon you a punishment from Him, then you will call upon Him, but He will not respond to you.\" It is a general narration. Ibn Kathir sets it beside the verse, though the hadith does not mention it.",
            "bn": "এ আয়াতের পাশে তাফসীরকারেরা মুখ খোলার হাদীসগুলো জড়ো করেন। তার একটি ইবন কাসীর এনেছেন আহমাদ থেকে, হুযাইফা ইবনুল ইয়ামান (রাঃ)-এর সূত্রে। তিরমিযীও তা বর্ণনা করেছেন (২১৬৯) এবং হাসান বলেছেন। তাঁর শব্দে নবী ﷺ বলেন: \"যাঁর হাতে আমার প্রাণ, তাঁর শপথ! তোমরা অবশ্যই সৎকাজের আদেশ দেবে আর অসৎকাজে নিষেধ করবে, নইলে অচিরেই আল্লাহ তোমাদের উপর তাঁর পক্ষ থেকে শাস্তি পাঠাবেন, তারপর তোমরা তাঁকে ডাকবে, কিন্তু তোমাদের ডাকে সাড়া দেওয়া হবে না।\" (আমাদের অনুবাদ) এটি সাধারণ বর্ণনা। ইবন কাসীর একে আয়াতের পাশে রাখেন, হাদীসে আয়াতটির উল্লেখ নেই।"
          },
          {
            "en": "Its last part adds something this verse does not say: after the punishment comes a call that meets no answer. Look at the order: first people stop speaking to each other about right and wrong, then the penalty comes, and only then do they speak, to Allah. The time for words was earlier, when a neighbour could still have heard them. This is our own reading of the order, not a commentator's.",
            "bn": "হাদীসের শেষ অংশে এমন কথা আছে যা এ আয়াতে নেই: শাস্তির পরে এমন ডাক, যার জবাব আসে না। ধারাটা খেয়াল করুন। প্রথমে মানুষ ভালো-মন্দ নিয়ে একে অন্যের সঙ্গে কথা বলা বন্ধ করে, তারপর শাস্তি আসে, আর তখন গিয়ে তারা মুখ খোলে, আল্লাহর কাছে। কথা বলার সময় ছিল আরও আগে, যখন পাশের মানুষটা তা শুনতে পেত। ধারাটা এভাবে পড়া আমাদের নিজেদের, কোনো তাফসীরকারের নয়।"
          },
          {
            "en": "Three more narrations brought here are told elsewhere: the passengers and the hole in the ship at 7:166, the question of Zaynab (RA) about perishing with the righteous present at 6:164, and the sermon of Abu Bakr (RA) on a wrongdoer whom no one stops at 11:116. Al-Baghawi and Ibn Kathir also carry a report, from the grandfather of 'Adi ibn 'Adi, on when the many are punished for the few. Ibn Kathir notes an unnamed narrator in it and that none of the six books has it, so nothing is built on it here.",
            "bn": "এখানে আনা আরও তিনটি বর্ণনার কথা অন্য আয়াতের লেখায় বলা আছে: জাহাজের যাত্রী আর তলার ছিদ্র ৭:১৬৬ আয়াতে, নেককাররা থাকতেও ধ্বংস হওয়া নিয়ে যায়নাব (রাঃ)-এর প্রশ্ন ৬:১৬৪ আয়াতে, আর যে জালিমকে কেউ থামায় না তাকে নিয়ে আবু বকর (রাঃ)-এর খুতবা ১১:১১৬ আয়াতে। বাগাভী ও ইবন কাসীর আদী ইবন আদীর দাদা থেকেও একটি বর্ণনা আনেন, অল্প কজনের কাজে সবাই কখন শাস্তি পায় তা নিয়ে। ইবন কাসীর জানান, এতে একজন বর্ণনাকারীর নাম নেই, আর প্রসিদ্ধ ছয়টি কিতাবের কোনোটিতেই এটি নেই। তাই এর উপর এখানে কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Stays Seated",
          "bn": "ফিতনার দিনে যিনি বসে থাকেন"
        },
        "p": [
          {
            "en": "Al-Baghawi adds a hadith of another kind, through al-Bukhari's own chain. Al-Bukhari (7082) has it from Abu Hurayra (RA), that Allah's Messenger ﷺ said: \"There will be afflictions (in the near future) during which a sitting person will be better than a standing one, and the standing one will be better than a walking one, and the walking one will be better than a running one, and whoever will expose himself to these afflictions, they will destroy him. So whoever can find a place of protection or refuge from them, should take shelter in it.\" The bracketed words are the translator's.",
            "bn": "বাগাভী আনেন অন্য ধরনের একটি হাদীস, খোদ বুখারীর সনদে। বুখারী (৭০৮২) তা বর্ণনা করেছেন আবু হুরাইরা (রাঃ) থেকে। আল্লাহর রাসূল ﷺ বলেছেন: \"সামনে অনেক ফিতনা আসবে। তাতে বসে থাকা মানুষ দাঁড়ানো মানুষের চেয়ে ভালো, দাঁড়ানো মানুষ হেঁটে চলা মানুষের চেয়ে ভালো, আর হেঁটে চলা মানুষ দৌড়ে চলা মানুষের চেয়ে ভালো। যে তার দিকে উঁকি দেবে, ফিতনা তাকে টেনে নেবে। তাই যে কোনো আশ্রয় বা ঠাঁই পায়, সে যেন সেখানে আশ্রয় নেয়।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The Arabic word for those afflictions is fitan, the plural of the word in this verse. The two hadiths can seem to pull apart, one saying speak, the other sit still. The commentaries do not discuss the pair, so this is only our way of holding them together. The first concerns a wrong that is plain and that you are able to object to. The second concerns turmoil, where hurrying in brings ruin and keeping away is better. Not every silence is guilty, and not every step forward is brave.",
            "bn": "হাদীসে শব্দটি ফিতান, এ আয়াতের ফিতনা শব্দেরই বহুবচন। দুটি হাদীসকে প্রথমে উল্টো মনে হতে পারে: একটি বলে মুখ খোলো, অন্যটি বলে বসে থাকো। তাফসীরগুলো এ দুটিকে পাশাপাশি রেখে আলোচনা করে না, তাই মেলানোর এই চেষ্টা কেবল আমাদের। প্রথমটি এমন অন্যায় নিয়ে, যা স্পষ্ট আর যার প্রতিবাদ আপনার সাধ্যে আছে। দ্বিতীয়টি গোলযোগ নিয়ে, যেখানে ছুটে ঢুকলে সর্বনাশ, দূরে থাকাই ভালো। সব চুপ থাকা অপরাধ নয়, আবার সব এগিয়ে যাওয়াও সাহস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Severe, and Read Inward",
          "bn": "কঠোর শাস্তির কথা, নিজের জন্য"
        },
        "p": [
          {
            "en": "The verse ends: and know that Allah is severe in penalty. At-Tabari calls it a warning and a threat to whoever falls into the trial he was cautioned against: Allah's penalty is severe for whoever is tried through wronging himself and goes against His command. As-Sa'di says it is for whoever exposes himself to Allah's anger and turns aside from His pleasure; al-Muyassar, for whoever goes against His command and prohibition. None of the three aims these words at someone who carries no blame in the matter.",
            "bn": "আয়াত শেষ হয় এই কথায়: আর জেনে রাখো, আল্লাহ শাস্তিদানে কঠোর। তাবারীর কাছে এ এক সতর্কতা ও হুমকি তার জন্য, যে ওই ফিতনায় গিয়ে পড়ে যা থেকে তাকে সাবধান করা হয়েছিল। নিজের উপর জুলুম করে যে ফিতনায় পড়ে আর আল্লাহর হুকুম অমান্য করে, তার জন্য তাঁর শাস্তি কঠোর। সা'দী বলেন, এ তার জন্য যে আল্লাহর অসন্তোষ ডেকে আনে আর তাঁর সন্তুষ্টি থেকে সরে থাকে। মুয়াসসার বলে, যে তাঁর আদেশ-নিষেধের বিরুদ্ধে যায় তার জন্য। এতে যার কোনো দায় নেই, তিনজনের কেউই কথাটা তার দিকে তাক করেন না।"
          },
          {
            "en": "One thing needs saying plainly. This verse is a warning to oneself and one's own circle. It never allows anyone to say that people struck by a flood, an illness or any other disaster deserved it, for it does not tell us why a particular calamity came. Nor is it a warrant to use force on others in the name of stopping wrong. It describes a danger that follows open wrong left alone. It licenses nothing against any living person or community, and passes no verdict on them.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াত সতর্কতা নিজের জন্য, নিজের চারপাশের মানুষের জন্য। বন্যা, অসুখ বা অন্য কোনো বিপদে পড়া মানুষ সম্পর্কে 'এটা তাদের পাওনা ছিল' বলার অনুমতি এ আয়াত কাউকে দেয় না, কারণ কোন বিপদ কেন এল তা এখানে বলা নেই। অন্যায় থামানোর নামে কারও উপর জোর খাটানোর ছাড়পত্রও এ নয়। প্রকাশ্য অন্যায়কে ছেড়ে দিলে যে বিপদ আসে, আয়াত তার কথা বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না, তাদের সম্পর্কে কোনো রায়ও দেয় না।"
          },
          {
            "en": "So the work is near and modest. In one family, the same person is mocked at every meal while the rest look at their plates. In one office, a small dishonesty is known to all and named by none. The words needed may be few, spoken gently and in private, and may have to begin with a fault of your own. This week, choose one wrong you are truly able to speak about, and ask Allah for the right words first.",
            "bn": "কাজটা তাই কাছের, আর সাদামাটা। কোনো পরিবারে রোজ খাবার টেবিলে একই মানুষকে নিয়ে ঠাট্টা হয়, বাকিরা নিজের থালার দিকে তাকিয়ে থাকে। কোনো অফিসে ছোট একটা অসততার কথা সবাই জানে, কেউ মুখে আনে না। দরকার হয়তো অল্প কটা কথা, নরম গলায়, আড়ালে, আর শুরুটা হয়তো নিজের দোষ দিয়ে। এ সপ্তাহে এমন একটা অন্যায় বেছে নিন, যা নিয়ে কথা বলা সত্যিই আপনার সাধ্যে আছে। তার আগে আল্লাহর কাছে সঠিক কথাটা চেয়ে নিন।"
          }
        ]
      }
    ]
  },
  "8:27": {
    "sections": [
      {
        "h": {
          "en": "After Shelter, a Warning",
          "bn": "আশ্রয়ের পরে সতর্কবাণী"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu: O you who have believed. The same address opens 8:24, where the believers are told to answer Allah and the Messenger, and 8:29, where they are promised a furqan, a criterion, if they fear Allah. Between those two calls this verse sets a prohibition: la takhunu, do not betray. Of the three, only this one forbids, where the others call and promise.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ: হে ঈমানদারগণ। একই ডাক দিয়ে শুরু হয়েছে ৮:২৪, যেখানে মুমিনদের বলা হয়েছে আল্লাহ ও রাসূলের ডাকে সাড়া দিতে। ৮:২৯-ও শুরু হয়েছে এভাবে, সেখানে প্রতিশ্রুতি: আল্লাহকে ভয় করলে তিনি দেবেন ফুরকান, ভালো-মন্দ চেনার মানদণ্ড। এ দুই ডাকের মাঝখানে এই আয়াত রেখেছে একটি নিষেধ: লা তাখূনূ, বিশ্বাসঘাতকতা কোরো না। তিনটির মধ্যে কেবল এটিই নিষেধ, বাকি দুটি ডাক আর প্রতিশ্রুতি।"
          },
          {
            "en": "The verse before it, 8:26, tells the believers to remember when they were few and oppressed in the land, afraid that people would snatch them away, and how Allah sheltered them, strengthened them and provided for them. The verse after it, 8:28, names wealth and children as a trial, and Ma'arif al-Qur'an reads that as the other half of this warning: attachment to property and children is usually what makes a person fall short in the rights owed to others.",
            "bn": "আগের আয়াত ৮:২৬ মুমিনদের মনে করিয়ে দেয় সেই সময়ের কথা, যখন তারা ছিল সংখ্যায় অল্প, দেশে দুর্বল, ভয় পেত কখন লোকে তাদের ছোঁ মেরে তুলে নিয়ে যায়। তারপর আল্লাহ তাদের আশ্রয় দিলেন, শক্তি দিলেন, রিজিক দিলেন। পরের আয়াত ৮:২৮ সম্পদ ও সন্তানকে বলেছে পরীক্ষা। মাআরিফুল কুরআন এটাকে এই সতর্কবাণীর বাকি অর্ধেক হিসেবে পড়ে। তার কথায়, মানুষের হক আদায়ে কমতির পেছনে সাধারণত থাকে সম্পদ আর সন্তানের প্রতি টান।"
          }
        ]
      },
      {
        "h": {
          "en": "Khiyanah Works Under Cover",
          "bn": "খিয়ানত চলে আড়ালে"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines khiyanah in two terms: al-ghadr, treachery, and ikhfa' ash-shay', the hiding of a thing. For the second he points to 40:19, where Allah knows kha'inat al-a'yun, the treachery of the eyes, a betrayal done where no one sees it. On that definition betrayal is more than harm. It is harm done under cover, by someone already trusted.",
            "bn": "কুরতুবী খিয়ানতের সংজ্ঞা দেন দুই শব্দে: আল-গাদর, অর্থাৎ বিশ্বাস ভেঙে প্রতারণা, আর ইখফাউশ শাই, কোনো কিছু লুকিয়ে রাখা। দ্বিতীয় অর্থের দৃষ্টান্ত হিসেবে তিনি ৪০:১৯ আয়াতের দিকে ইঙ্গিত করেন, যেখানে আল্লাহ জানেন খাইনাতাল আ'য়ুন, চোখের খিয়ানত। এমন খিয়ানত, যা কেউ দেখে না। এ সংজ্ঞায় বিশ্বাসঘাতকতা কেবল ক্ষতি করা নয়। এ হলো আড়ালে থেকে ক্ষতি করা, আর তা করে এমন কেউ, যাকে আগেই বিশ্বাস করা হয়েছে।"
          },
          {
            "en": "Its opposite in the verse is amanah, trust, here in the plural amanat. Al-Qurtubi says a trust is so called because with it a person is safe from having his due withheld; the word comes from amn, safety. As-Sa'di sets the two qualities against each other. Whoever betrays the trust, he says, has marked himself with the basest of qualities and the ugliest of traits, which is khiyanah, and has lost the most complete and perfect of them, which is amanah.",
            "bn": "আয়াতে এর বিপরীত শব্দ আমানত, এখানে বহুবচনে। কুরতুবী বলেন, আমানতকে আমানত বলা হয় কারণ এর সঙ্গে থাকলে মানুষ নিরাপদ থাকে, তার পাওনা আটকে যাওয়ার ভয় থাকে না। শব্দটি এসেছে আমন থেকে, যার অর্থ নিরাপত্তা। সা'দী দুই গুণকে মুখোমুখি দাঁড় করান। তাঁর ভাষায়, যে আমানতে খিয়ানত করল, সে নিজের গায়ে লাগাল সবচেয়ে হীন গুণ আর সবচেয়ে কুৎসিত দাগ, আর তা হলো খিয়ানত। আর হারাল সবচেয়ে পূর্ণ ও নিখুঁত গুণটি, অর্থাৎ আমানতদারি।"
          }
        ]
      },
      {
        "h": {
          "en": "How One Betrays Allah",
          "bn": "আল্লাহর সঙ্গে খিয়ানত কেমন করে"
        },
        "p": [
          {
            "en": "How can anyone betray Allah? At-Tabari describes the betrayal of people who showed the Messenger ﷺ and the believers faith and sincere counsel outwardly while hiding disbelief and deceit inside, pointing the polytheists to the believers' weak points and passing them news that had been kept from them. The Muyassar puts it in words that reach every believer: a person betrays Allah and His Messenger by leaving what Allah made obligatory and doing what He forbade.",
            "bn": "আল্লাহর সঙ্গে কেউ বিশ্বাসঘাতকতা করে কীভাবে? তাবারী যে খিয়ানতের বর্ণনা দেন, তা ছিল এমন লোকদের কাজ, যারা রাসূল ﷺ ও মুমিনদের সামনে ঈমান আর আন্তরিকতা দেখাত, কিন্তু ভেতরে লুকিয়ে রাখত কুফর আর প্রতারণা। তারা মুশরিকদের দেখিয়ে দিত মুমিনদের দুর্বল জায়গা, জানিয়ে দিত এমন খবর যা তাদের কাছ থেকে গোপন রাখা হয়েছিল। মুয়াসসার কথাটা বলে এমনভাবে, যা প্রত্যেক মুমিনের গায়ে লাগে: আল্লাহ যা ফরজ করেছেন তা ছেড়ে দেওয়া আর যা নিষেধ করেছেন তা করা, এটাই আল্লাহ ও তাঁর রাসূলের সঙ্গে খিয়ানত।"
          },
          {
            "en": "Ibn Abbas, through Ali ibn Abi Talhah in at-Tabari, says a person betrays Allah by abandoning His obligations, and the Messenger by abandoning his sunnah and committing disobedience to him. As-Suddi, quoted by at-Tabari, Ibn Kathir and al-Baghawi, describes people who heard talk from the Prophet ﷺ and spread it until it reached the polytheists. Ibn Zayd, in at-Tabari and Ibn Kathir, puts it briefly: He forbade you to betray Allah and the Messenger as the hypocrites did.",
            "bn": "আলী ইবন আবী তালহার সূত্রে তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহর ফরজগুলো ছেড়ে দেওয়া হলো আল্লাহর সঙ্গে খিয়ানত। আর রাসূলের সুন্নাত ছেড়ে দেওয়া ও তাঁর নাফরমানি করা হলো রাসূলের সঙ্গে খিয়ানত। সুদ্দীর কথা এনেছেন তাবারী, ইবন কাসীর ও বাগাভী। তিনি এমন লোকদের কথা বলেন, যারা নবী ﷺ-এর কাছে কোনো কথা শুনত, তারপর তা ছড়িয়ে দিত, শেষে তা মুশরিকদের কানে পৌঁছে যেত। ইবন যায়দ সংক্ষেপে বলেন, তাবারী ও ইবন কাসীরে যেমন আছে: মুনাফিকরা যেভাবে আল্লাহ ও রাসূলের সঙ্গে খিয়ানত করেছিল, তোমাদের তেমন করতে নিষেধ করা হয়েছে।"
          },
          {
            "en": "Urwah ibn az-Zubayr, through Ibn Ishaq in Ibn Kathir (at-Tabari has the same words from Ibn Ishaq), reads the verse as a warning against showing Allah outwardly the truth He is pleased with and then opposing Him in secret for something else, which he calls the ruin of one's trusts and a betrayal of oneself. Al-Qurtubi records, with qila, that the verse means stealing from the spoils. It is ascribed to Allah because He commanded how they are divided, and to the Messenger ﷺ because he conveyed that command and administered it.",
            "bn": "ইবন কাসীর ইবন ইসহাকের সূত্রে উরওয়া ইবনুয যুবাইরের কথা আনেন, আর তাবারী একই কথা আনেন ইবন ইসহাক থেকে। উরওয়া আয়াতটিকে পড়েন এক সতর্কবাণী হিসেবে। বাইরে আল্লাহকে সেই সত্য দেখানো, যাতে তিনি খুশি হন, তারপর গোপনে অন্য কিছুর জন্য তাঁর বিরুদ্ধে চলা। উরওয়ার ভাষায় এ হলো নিজের আমানত ধ্বংস করা আর নিজের সঙ্গেই খিয়ানত। কুরতুবী 'কীলা' বলে আরেকটি মত আনেন: এখানে উদ্দেশ্য গনিমতের মাল চুরি। এর সম্পর্ক আল্লাহর সঙ্গে, কারণ বণ্টনের হুকুম তিনিই দিয়েছেন। আর রাসূল ﷺ-এর সঙ্গে, কারণ তিনিই আল্লাহর পক্ষ থেকে সে হুকুম পৌঁছে দেন এবং বণ্টনের দায়িত্বে থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Prohibition, or a Pairing",
          "bn": "এক নিষেধ, নাকি জোড়া নিষেধ"
        },
        "p": [
          {
            "en": "Wa-takhunu amanatikum: and betray your trusts. The commentators ask whether this is a fresh prohibition or part of the first. At-Tabari reports one reading from as-Suddi and Ibn Ishaq: if you betray Allah and the Messenger, you have by that betrayed your trusts. On this view the second verb stands in the accusative 'ala as-sarf, a construction that forbids two things together, and he cites the line of verse: do not forbid a habit and then practise its like; great is the shame on you if you do.",
            "bn": "ওয়া তাখূনূ আমানাতিকুম: আর তোমাদের আমানতে খিয়ানত কোরো না। তাফসীরকারেরা প্রশ্ন তোলেন, এটা কি নতুন একটা নিষেধ, নাকি প্রথম নিষেধেরই অংশ? তাবারী সুদ্দী ও ইবন ইসহাক থেকে একটি পাঠ আনেন: আল্লাহ ও রাসূলের সঙ্গে খিয়ানত করলে সেটাই তোমাদের আমানতের সঙ্গে খিয়ানত। এ পাঠে দ্বিতীয় ক্রিয়াটি নসব অবস্থায়, যাকে বলা হয় 'আলাস সারফ'। এ গঠন দুটি কাজকে একসঙ্গে করতে নিষেধ করে। তাবারী এর সাক্ষী হিসেবে একটি কবিতার চরণ আনেন: যে স্বভাব থেকে অন্যকে নিষেধ করো, নিজে তেমন কাজ কোরো না। করলে তোমার লজ্জা হবে বড়।"
          },
          {
            "en": "The other reading is Ibn Abbas's in at-Tabari: do not betray Allah and the Messenger, and do not betray your trusts, two prohibitions side by side. Al-Qurtubi gives this first, taking the verb as jussive and joined to the first. He allows the other too, comparing the saying: do not eat fish and drink milk, which forbids the pairing rather than each thing alone.",
            "bn": "অন্য পাঠটি ইবন আব্বাসের, তাবারীতে যেমন আছে: আল্লাহ ও রাসূলের সঙ্গে খিয়ানত কোরো না, আর তোমাদের আমানতেও খিয়ানত কোরো না। অর্থাৎ পাশাপাশি দুটি আলাদা নিষেধ। কুরতুবী এটিকেই আগে আনেন। তাঁর মতে ক্রিয়াটি জযম অবস্থায়, প্রথম নিষেধের সঙ্গে যুক্ত। তবে অন্য পাঠটিও তিনি সম্ভব মনে করেন, আর তুলনা দেন আরবদের একটি বাক্যের: মাছ খেয়ো না আর দুধ পান কোরো না। এখানে নিষেধ দুটিকে একসঙ্গে মেলানোর, আলাদা আলাদা প্রতিটির নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Duties Kept Out of Sight",
          "bn": "চোখের আড়ালের ফরজ"
        },
        "p": [
          {
            "en": "What are the amanat? Ibn Abbas, in at-Tabari and Ibn Kathir, says they are the deeds Allah has entrusted to His servants, meaning the obligations, and that betraying them means la tanqusuha, do not diminish them; Ibn Kathir's text reads la tanqaduha, do not break them. At-Tabari also lists, as the view of some, that the trusts are those of Allah's obligations that are hidden from people's eyes, and al-Baghawi gives the same in Ibn Abbas's name. For Ibn Zayd, in at-Tabari, they are your religion.",
            "bn": "আমানত বলতে কী বোঝায়? তাবারী ও ইবন কাসীরে ইবন আব্বাস (রাঃ) বলেন, এ হলো সেই আমল, যা আল্লাহ বান্দাদের হাতে আমানত হিসেবে দিয়েছেন, অর্থাৎ ফরজসমূহ। আর এতে খিয়ানতের মানে লা তানকুসূহা, এগুলোতে কমতি কোরো না। ইবন কাসীরের পাঠে আছে লা তানকুদূহা, এগুলো ভেঙো না। তাবারী কারও কারও মত হিসেবে আরেকটি কথাও আনেন: আমানত হলো আল্লাহর সেই ফরজগুলো, যা মানুষের চোখের আড়ালে থাকে। বাগাভী একই কথা আনেন ইবন আব্বাসের নামে। আর তাবারীতে ইবন যায়দের মতে, আমানত মানে তোমাদের দ্বীন।"
          },
          {
            "en": "Qatada, in al-Baghawi, joins the two sides of the word: know that the religion of Allah is a trust, so render to Allah what He entrusted you with of His obligations and limits, and whoever holds a trust, let him render it to whoever entrusted him. Ma'arif al-Qur'an speaks of rights owed to Allah and rights owed to His servants, and of two ways to breach them: failing to fulfil them at all, or fulfilling them defectively. Ibn Kathir says betrayal takes in sins small and great, those that stay with the doer and those that pass on to others.",
            "bn": "বাগাভীতে কাতাদা শব্দটির দুই দিক একসঙ্গে ধরেন: জেনে রেখো, আল্লাহর দ্বীন এক আমানত। তাই আল্লাহ তোমাদের হাতে তাঁর যে ফরজ ও সীমারেখা আমানত রেখেছেন, তা তাঁকে বুঝিয়ে দাও। আর যার কাছে কারও আমানত আছে, সে যেন যে রেখেছে তাকে তা ফিরিয়ে দেয়। মাআরিফুল কুরআন বলে দুই রকম হকের কথা, আল্লাহর হক আর বান্দার হক। এগুলোতে খিয়ানত হয় দুইভাবে: একেবারেই আদায় না করে, অথবা ত্রুটি রেখে আদায় করে। ইবন কাসীর বলেন, খিয়ানতের মধ্যে পড়ে ছোট-বড় সব গুনাহ, যার ক্ষতি নিজের মধ্যে থাকে সেগুলোও, আর যার ক্ষতি অন্যের কাছে পৌঁছায় সেগুলোও।"
          },
          {
            "en": "As-Sa'di reads the trust as everything Allah has entrusted of His commands and prohibitions, and ties it to 33:72: the trust offered to the heavens, the earth and the mountains, which they declined in fear and which man took up. At-Tabari's paraphrase sums it up. Do not shortchange Allah in His rights over you, nor His Messenger in the obedience you owe him, and do not shortchange your religion and the deeds that are binding on you, while you know that they are binding.",
            "bn": "সা'দী আমানত বলতে বোঝেন আল্লাহর সব আদেশ ও নিষেধ, যা তিনি বান্দার কাছে গচ্ছিত রেখেছেন। তিনি এটাকে জুড়ে দেন ৩৩:৭২ আয়াতের সঙ্গে: যে আমানত আসমান, জমিন আর পাহাড়ের সামনে পেশ করা হয়েছিল, তারা ভয়ে তা বইতে অস্বীকার করেছিল, আর মানুষ তা তুলে নিয়েছিল। তাবারীর ব্যাখ্যায় পুরো কথাটা সংক্ষেপে আছে। আল্লাহর যে হক তোমাদের উপর, তাতে কমতি কোরো না। রাসূলের যে আনুগত্য তোমাদের উপর ওয়াজিব, তাতেও না। আর তোমাদের দ্বীন ও যে আমল তোমাদের উপর জরুরি, তাতেও কমতি কোরো না, যখন তোমরা জানো যে এগুলো তোমাদের উপর জরুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, and Going Ahead",
          "bn": "জেনেও এগিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "The verse closes wa-antum ta'lamun: while you know. Knowing what? Al-Qurtubi says you know the ugliness and the shame that lie in betrayal, and adds, with qila, that you know it is a trust. Al-Baghawi says you know that it is a trust, and gives a second reading in which you know that what you did, the pointing to the throat, was a betrayal; that ties the clause to the report about Abu Lubabah. At-Tabari says you know these duties bind you, by proofs Allah has established against you.",
            "bn": "আয়াত শেষ হয় ওয়া আনতুম তা'লামূন দিয়ে: অথচ তোমরা জানো। কী জানো? কুরতুবী বলেন, তোমরা জানো খিয়ানতের মধ্যে কত কদর্যতা আর লজ্জা আছে। 'কীলা' বলে তিনি যোগ করেন, তোমরা জানো যে এটা আমানত। বাগাভী বলেন, তোমরা জানো যে এটা আমানত। তাঁর দ্বিতীয় ব্যাখ্যায়, তোমরা জানো যে তোমরা যা করেছ, গলার দিকে ইশারা করা, তা খিয়ানত ছিল। এ ব্যাখ্যা বাক্যটিকে আবু লুবাবার ঘটনার সঙ্গে জুড়ে দেয়। তাবারী বলেন, তোমরা জানো এ দায়িত্বগুলো তোমাদের উপর বাধ্যতামূলক, আল্লাহ সে বিষয়ে তোমাদের সামনে প্রমাণ দাঁড় করিয়েছেন।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, reads the clause against the hypocrites: they did it while knowing that they were disbelievers who showed faith, and he recited 4:142, which says that when they stand for prayer they stand lazily. Ma'arif al-Qur'an turns the clause into an appeal to sense: they already knew that breach of trust is an evil deed, so to go ahead with it is not what an intelligent person would choose. Read together, the clause leaves no room for the plea of ignorance. What remains is the choice.",
            "bn": "তাবারীতে ইবন যায়দ বাক্যটিকে পড়েন মুনাফিকদের প্রসঙ্গে। তারা জানত যে তারা কাফির, তবু বাইরে ঈমান দেখাত। এর প্রমাণে তিনি তিলাওয়াত করেন ৪:১৪২, যেখানে বলা হয়েছে, তারা নামাজে দাঁড়ালে দাঁড়ায় অলস ভঙ্গিতে। মাআরিফুল কুরআন বাক্যটিকে বিবেকের কাছে আবেদন হিসেবে পড়ে। তারা তো আগেই জানত, আমানতে খিয়ানত মন্দ কাজ। কাজেই জেনেশুনে তা করা কোনো বুদ্ধিমান মানুষের পছন্দ হতে পারে না। ব্যাখ্যাগুলো একসঙ্গে পড়লে 'জানতাম না' বলার সুযোগ আর থাকে না। বাকি থাকে শুধু বেছে নেওয়ার দায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Stay Reports",
          "bn": "বর্ণনা, যা বর্ণনাই থাকে"
        },
        "p": [
          {
            "en": "At-Tabari says the commentators differed over whom the verse came down about. Some said a hypocrite who wrote to Abu Sufyan with the Muslims' secret; at-Tabari carries it through Jabir ibn Abdullah, and Ibn Kathir calls it very gharib, open to question in its chain and its narrative. Others said Abu Lubabah, over Banu Qurayzah: at-Tabari has it from az-Zuhri and Abdullah ibn Abi Qatada, al-Baghawi from az-Zuhri and al-Kalbi. A report from al-Mughirah ibn Shu'bah, in at-Tabari and Ibn Kathir, names the killing of Uthman (RA).",
            "bn": "তাবারী বলেন, আয়াতটি কার ব্যাপারে নাযিল হয়েছে, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কেউ বলেন, এক মুনাফিকের ব্যাপারে, যে আবূ সুফিয়ানকে চিঠি লিখে মুসলমানদের গোপন খবর জানিয়েছিল। তাবারী এটি আনেন জাবির ইবন আবদুল্লাহ (রাঃ)-এর সূত্রে। ইবন কাসীর একে বলেন অত্যন্ত গরীব, আর বলেন এর সনদ ও বর্ণনাধারা দুটোই প্রশ্নসাপেক্ষ। অন্যরা বলেন, আবু লুবাবার ব্যাপারে, বনু কুরাইযার ঘটনায়। তাবারী এটি আনেন যুহরী ও আবদুল্লাহ ইবন আবী কাতাদা থেকে, বাগাভী আনেন যুহরী ও কালবী থেকে। মুগীরা ইবন শু'বা (রাঃ)-এর একটি বর্ণনা, তাবারী ও ইবন কাসীর দুজনেই যা এনেছেন, এর সঙ্গে উসমান (রাঃ)-এর হত্যার কথা জোড়ে।"
          },
          {
            "en": "Al-Qurtubi adds, with qila, those who passed the Prophet's ﷺ words on to the polytheists, and Ibn Kathir adds the story of Hatib ibn Abi Balta'ah from the two Sahihs. At-Tabari's verdict: the soundest thing to say is that Allah forbade the believers to betray Him, His Messenger and their trust; it may have come down about Abu Lubabah or about someone else, and we have no report on which it was that must be accepted as sound. Ibn Kathir agrees: the verse is general, and most scholars follow the generality of its wording, not its particular cause.",
            "bn": "কুরতুবী 'কীলা' বলে আরেকটি মত যোগ করেন: যারা নবী ﷺ-এর কথা শুনে মুশরিকদের কাছে পৌঁছে দিত, আয়াত তাদের ব্যাপারে। আর ইবন কাসীর যোগ করেন দুই সহীহ গ্রন্থে, বুখারী ও মুসলিমে বর্ণিত হাতিব ইবন আবী বালতাআ (রাঃ)-এর ঘটনা। তাবারীর সিদ্ধান্ত: সবচেয়ে সঠিক কথা হলো, আল্লাহ মুমিনদের নিষেধ করেছেন তাঁর সঙ্গে, তাঁর রাসূলের সঙ্গে আর তাদের আমানতের সঙ্গে খিয়ানত করতে। আয়াতটি আবু লুবাবার ব্যাপারে নাযিল হতে পারে, অন্য কারও ব্যাপারেও হতে পারে। কোনটা ঠিক, সে বিষয়ে এমন কোনো বর্ণনা আমাদের কাছে নেই, যাকে সহীহ বলে মেনে নিতেই হয়। ইবন কাসীরও একমত: আয়াতটি ব্যাপক, আর অধিকাংশ আলিম শব্দের ব্যাপকতা ধরেন, নির্দিষ্ট উপলক্ষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Feet That Would Not Move",
          "bn": "যে পা নড়েনি"
        },
        "p": [
          {
            "en": "Al-Baghawi's account, from az-Zuhri and al-Kalbi, gives the detail. Banu Qurayzah, under siege, asked for Abu Lubabah ibn Abd al-Mundhir (RA), who was well disposed to them because his wealth, his children and his family were among them, and asked him whether to submit to the judgement of Sa'd ibn Mu'adh. He pointed to his throat: it means slaughter. Then, as al-Baghawi and al-Qurtubi relay his words: by Allah, my feet had not moved from their place before I knew that I had betrayed Allah and His Messenger.",
            "bn": "বাগাভী যুহরী ও কালবীর সূত্রে ঘটনার বিস্তারিত দেন। অবরুদ্ধ বনু কুরাইযা আবু লুবাবা ইবন আবদিল মুনযির (রাঃ)-কে পাঠাতে বলে। তিনি তাদের প্রতি সহানুভূতিশীল ছিলেন, কারণ তাঁর সম্পদ, সন্তান আর পরিবার ছিল তাদের মাঝে। তারা তাঁকে জিজ্ঞেস করে, সা'দ ইবন মুআয (রাঃ)-এর ফয়সালা মেনে কি তারা নেমে আসবে? তিনি হাত দিয়ে নিজের গলার দিকে ইশারা করেন: এর মানে জবাই। তারপর তাঁর নিজের কথা, বাগাভী ও কুরতুবী যেমন এনেছেন: আল্লাহর কসম, আমার পা দুটো জায়গা থেকে নড়ার আগেই আমি বুঝে গেলাম, আমি আল্লাহ ও তাঁর রাসূলের সঙ্গে খিয়ানত করে ফেলেছি।"
          },
          {
            "en": "He went to the mosque instead of to the Prophet ﷺ, bound himself to one of its pillars, and swore to taste neither food nor drink until he died or Allah turned to him. At-Tabari's report and al-Baghawi give seven days, Ibn Kathir nine, until he fell unconscious; then his repentance came. He let no one untie him but the Messenger ﷺ, who did it with his own hand. His later offer of his wealth, and the reply it received, reach us only through these reports and are not quoted here. Al-Qurtubi calls the account well known.",
            "bn": "তিনি নবী ﷺ-এর কাছে না গিয়ে গেলেন মসজিদে। একটি খুঁটির সঙ্গে নিজেকে বেঁধে কসম খেলেন, মৃত্যু পর্যন্ত বা আল্লাহ তাঁর তওবা কবুল না করা পর্যন্ত কোনো খাবার বা পানীয় মুখে দেবেন না। তাবারীর বর্ণনা আর বাগাভীতে আছে ৭ দিন, ইবন কাসীরে ৯ দিন। শেষে তিনি অজ্ঞান হয়ে পড়েন, তারপর তওবা কবুল হয়। রাসূল ﷺ ছাড়া আর কাউকে তিনি বাঁধন খুলতে দেননি, আর রাসূল ﷺ নিজ হাতে তা খুলে দেন। এরপর তিনি নিজের সম্পদ দান করে দিতে চেয়েছিলেন। সে প্রস্তাব আর তার যে জবাব এসেছিল, তা আমাদের কাছে পৌঁছেছে কেবল এই বর্ণনাগুলোর মাধ্যমে, তাই এখানে উদ্ধৃত করা হলো না। কুরতুবী পুরো ঘটনাকে বলেন সুপরিচিত বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Pulled by What One Loves",
          "bn": "ভালোবাসার টানে"
        },
        "p": [
          {
            "en": "Ibn Kathir's other story is in Sahih al-Bukhari (3983), narrated by Ali (RA). When Hatib's letter to the polytheists was intercepted, Umar (RA) said: O Messenger of Allah, he has betrayed Allah, His Messenger and the believers, so let me strike his neck. Asked what had made him do it, Hatib said: by Allah, it is not that I am not a believer in Allah and His Messenger; I wanted to have a favour with the people by which Allah would protect my family and my property. The Prophet ﷺ said: He has spoken the truth, so say nothing to him but good.",
            "bn": "ইবন কাসীরের অন্য ঘটনাটি আছে সহীহ বুখারীতে (৩৯৮৩), আলী (রাঃ)-এর বর্ণনায়। মুশরিকদের কাছে লেখা হাতিবের চিঠি যখন ধরা পড়ল, উমর (রাঃ) বললেন: হে আল্লাহর রাসূল, সে আল্লাহ, তাঁর রাসূল ও মুমিনদের সঙ্গে খিয়ানত করেছে, আমাকে অনুমতি দিন, তার গর্দান উড়িয়ে দিই। কেন এমন করলেন, জিজ্ঞেস করা হলে হাতিব বললেন: আল্লাহর কসম, আল্লাহ ও তাঁর রাসূলের উপর আমার ঈমান নেই, ব্যাপারটা তা নয়। আমি চেয়েছিলাম ওই লোকদের উপর আমার একটা অনুগ্রহ থাকুক, যার মাধ্যমে আল্লাহ আমার পরিবার আর সম্পদ রক্ষা করবেন। নবী ﷺ বললেন: সে সত্য বলেছে, তাকে ভালো ছাড়া আর কিছু বোলো না।"
          },
          {
            "en": "Two details repeat. Al-Baghawi says Abu Lubabah leaned toward Qurayzah because his wealth and children were there; Hatib wrote to protect his family and property. The next verse, 8:28, says that your wealth and your children are only a trial. These are reports about named people long past; the verse licenses no charge of treachery against any living person or community: when Umar called Hatib a betrayer, the Prophet ﷺ answered that he had told the truth. What the verse reaches today is the reader's own keeping of trusts.",
            "bn": "দুটি ঘটনায় একটা জিনিস ফিরে ফিরে আসে। বাগাভী বলেন, আবু লুবাবার টান ছিল কুরাইযার দিকে, কারণ সেখানে ছিল তাঁর সম্পদ আর সন্তান। হাতিব চিঠি লিখেছিলেন পরিবার আর সম্পদ বাঁচাতে। আর পরের আয়াত ৮:২৮ বলে, তোমাদের সম্পদ ও সন্তান তো কেবলই পরীক্ষা। এগুলো বহু আগের নির্দিষ্ট কয়েকজন মানুষের বর্ণনা। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে বিশ্বাসঘাতকতার অভিযোগ তোলার অনুমতি এ আয়াত দেয় না। উমর (রাঃ) যখন হাতিবকে খিয়ানতকারী বললেন, নবী ﷺ জবাব দিলেন, সে সত্য বলেছে। আজ এ আয়াত যার কাছে পৌঁছায়, তা পাঠকের নিজের আমানত রক্ষা।"
          },
          {
            "en": "Under the word khiyanah, al-Qurtubi cites a supplication. An-Nasa'i records it (5469) from Abu Hurayrah: the Messenger of Allah ﷺ used to say, O Allah, I seek refuge in You from hunger, for it is an evil bedfellow, and from treachery, for it is an evil inner companion. It is a general narration, not about this verse's revelation, and an-Nasa'i gives no grading of it.",
            "bn": "খিয়ানত শব্দের আলোচনায় কুরতুবী একটি দোয়া উদ্ধৃত করেন। নাসাঈ আবূ হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন (৫৪৬৯): আল্লাহর রাসূল ﷺ বলতেন, হে আল্লাহ, আমি তোমার কাছে আশ্রয় চাই ক্ষুধা থেকে, কারণ তা নিকৃষ্ট শয্যাসঙ্গী, আর খিয়ানত থেকে, কারণ তা নিকৃষ্ট অন্তরঙ্গ সঙ্গী। এটি সাধারণ একটি হাদীস, এ আয়াত নাযিলের সঙ্গে এর সম্পর্ক নেই, আর নাসাঈ এর কোনো মান উল্লেখ করেননি।"
          }
        ]
      }
    ]
  },
  "8:29": {
    "sections": [
      {
        "h": {
          "en": "Where the Promise Sits",
          "bn": "ওয়াদাটির অবস্থান"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan and this passage is still the debriefing of Badr, but it has turned inward. 8:27 forbids the believers to betray Allah and the Messenger or to betray their trusts; 8:28 warns that their wealth and their children are a trial. Then comes this offer. At-Tabari reads the taqwa of our verse as including exactly what was just forbidden: obeying Him, discharging His obligations, avoiding His disobedience, and leaving off betraying Him, His Messenger and your trusts. The verse is the other side of the warning, not a general exhortation dropped into the surah.",
            "bn": "সূরা আনফাল মাদানী। এ অংশেও চলছে বদরের পর্যালোচনা, তবে এবার নজর ভেতরের দিকে। ৮:২৭ আয়াত মু'মিনদের নিষেধ করে আল্লাহ ও রাসূলের ﷺ সঙ্গে খিয়ানত করতে, নিজেদের আমানতে খিয়ানত করতে; ৮:২৮ আয়াত সতর্ক করে, তাদের সম্পদ আর সন্তান পরীক্ষা। এরপরই আসে এই প্রস্তাব। তাবারীর মতে এ আয়াতের তাকওয়ার ভেতরে ঠিক সেগুলোই আছে, যা এইমাত্র নিষেধ করা হলো: তাঁর আনুগত্য করা, তাঁর ফরজগুলো আদায় করা, তাঁর নাফরমানি থেকে দূরে থাকা, আর তাঁর সঙ্গে, তাঁর রাসূলের ﷺ সঙ্গে ও নিজেদের আমানতে খিয়ানত ছেড়ে দেওয়া। কাজেই আয়াতটি সূরার মাঝে হঠাৎ বসিয়ে দেওয়া সাধারণ কোনো নসীহত নয়; এ হলো ওই হুঁশিয়ারিরই অপর পিঠ।"
          },
          {
            "en": "No occasion of revelation is established for the verse, so its placement is what tells you how to read it: a warning about betrayal, a warning about wealth and children, and then wages named for the opposite conduct. 8:30 turns away again to the plot that was laid against the Prophet ﷺ in Makkah. Al-Qurtubi adds a note about the grammar that is easy to miss. Allah knew whether they would fear Him or not, and He put it as a condition because He addresses His servants in the way they address one another.",
            "bn": "এ আয়াতের কোনো প্রমাণিত শানে নুযূল নেই। তাই একে কীভাবে পড়তে হবে, তা বলে দেয় এর অবস্থান: আগে খিয়ানত নিয়ে হুঁশিয়ারি, তারপর সম্পদ আর সন্তান নিয়ে হুঁশিয়ারি, তারপর উল্টো আচরণের জন্য ঘোষিত প্রতিদান। ৮:৩০ আয়াতে আলোচনা আবার মোড় নেয় মক্কায় নবীর ﷺ বিরুদ্ধে পাতা ষড়যন্ত্রের দিকে। কুরতুবী ব্যাকরণের একটা সূক্ষ্ম দিক ধরিয়ে দেন, যা সহজেই চোখ এড়িয়ে যায়। তারা তাঁকে ভয় করবে কি না, আল্লাহ তা আগে থেকেই জানতেন; তবু কথাটা শর্তের আকারে বলেছেন, কারণ বান্দাদের সঙ্গে তিনি সেভাবেই কথা বলেন, যেভাবে তারা একে অন্যের সঙ্গে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Furqan and Its Range",
          "bn": "ফুরকান আর তার পরিসর"
        },
        "p": [
          {
            "en": "Furqan comes from f-r-q, to separate, and the form carries both the act of separating and the thing that does it. The apodosis holds three verbs, not one: yaj'al, He makes; yukaffir, He effaces; yaghfir, He forgives. At-Tabari keeps the last two apart rather than treating them as a pair of synonyms. Yukaffir, he says, means He wipes away what has already passed of your sins between you and Him; yaghfir means He covers them over and veils them, so that He does not take you to task for them.",
            "bn": "ফুরকান শব্দটি এসেছে ফ-র-ক ধাতু থেকে, যার অর্থ আলাদা করা। শব্দটির এই রূপে দুটো অর্থই আছে: আলাদা করার কাজ, আর যা দিয়ে আলাদা করা হয় সেটা। শর্তের জবাবে ক্রিয়া একটি নয়, তিনটি: ইয়াজআল, তিনি করে দেন; ইউকাফফির, তিনি মুছে দেন; ইয়াগফির, তিনি মাফ করেন। তাবারী শেষ দুটিকে সমার্থক জোড়া না ধরে আলাদা রাখেন। তাঁর মতে ইউকাফফির মানে, তোমাদের ও তাঁর মাঝে আগে যে গুনাহ হয়ে গেছে, তা তিনি মুছে দেন। ইয়াগফির মানে, তিনি সেগুলো ঢেকে দেন, পর্দা টেনে দেন, যাতে সেগুলোর জন্য তোমাদের পাকড়াও না করেন।"
          },
          {
            "en": "The same surah uses the word again twelve verses later. 8:41 dates the ruling on spoils to the day of the furqan, the day when the two armies met, which the app renders as the day of criterion and the day of decisive decision. So inside one surah the word names both what taqwa earns and the day the whole matter was settled in a field. The Book itself carries the name at 25:1, and 2:185 calls what came down in Ramadan a guidance and a furqan.",
            "bn": "বারো আয়াত পরে এই সূরাতেই শব্দটি আবার এসেছে। ৮:৪১ আয়াত গনীমতের বিধানকে বেঁধে দেয় ফুরকানের দিনের সঙ্গে, যেদিন দুই বাহিনী মুখোমুখি হয়েছিল; অ্যাপ সেটাকে বলে মানদণ্ডের দিন আর চূড়ান্ত ফয়সালার দিন। অর্থাৎ এক সূরার ভেতরেই শব্দটি দুটো জিনিসের নাম: তাকওয়া দিয়ে যা অর্জিত হয়, আর সেই দিন, যেদিন এক ময়দানে গোটা বিষয়টার ফয়সালা হয়ে গেল। কিতাবের নিজেরও এ নাম আছে, ২৫:১ আয়াতে; আর ২:১৮৫ আয়াত রমজানে যা নাজিল হয়েছে, তাকে বলে হিদায়াত ও ফুরকান।"
          },
          {
            "en": "The two renderings a reader of this app will meet are both inside the commentators' range rather than at odds with it. The English gives criterion and leaves the sense open. The Bengali gives the power to tell good from evil, which is the reading the same app uses for the word at 25:1 and 2:185. Which point in that range each commentator settled on is the subject of the next section, and the range is wider than either rendering can show on its own.",
            "bn": "এ অ্যাপে পাঠক যে দুটি অনুবাদ পাবেন, দুটিই মুফাসসিরদের মতের পরিসরের ভেতরে পড়ে, তার বিপরীতে নয়। ইংরেজি অনুবাদ বলে মানদণ্ড, অর্থটা খোলা রাখে। বাংলা অনুবাদ বলে ভালো ও মন্দের মধ্যে পার্থক্য করার শক্তি, আর ২৫:১ ও ২:১৮৫ আয়াতেও এই অ্যাপ শব্দটির এই অর্থই নেয়। সেই পরিসরের কোন জায়গায় কোন মুফাসসির থেমেছেন, তা পরের অংশের বিষয়। আর পরিসরটা এত চওড়া যে কোনো একটি অনুবাদ একা তা পুরোপুরি দেখাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Out, or a Verdict",
          "bn": "বেরিয়ে আসার পথ, নাকি রায়"
        },
        "p": [
          {
            "en": "At-Tabari reports that the exegetes differed in how they expressed the meaning. Some said makhraj, a way out; some said najah, deliverance; some said fasl, a separation. He then says the thing that keeps the disagreement in proportion: all of these are close in meaning, though the wordings differ. Mujahid is the name carried most often for makhraj, and through Ibn Abi Najih he adds two words that widen it, a way out in this world and in the hereafter. Ibn Abbas (RA) and ad-Dahhak are given the same; Ikrimah is given both makhraj and najah.",
            "bn": "তাবারী জানান, মুফাসসিরগণ অর্থটা ভিন্ন ভিন্ন শব্দে প্রকাশ করেছেন। কেউ বলেছেন মাখরাজ, বেরিয়ে আসার পথ; কেউ বলেছেন নাজাত, মুক্তি; কেউ বলেছেন ফাসল, আলাদা করা। এরপর তিনি এমন একটি কথা বলেন, যাতে মতভেদটা তার সঠিক মাপে থাকে: শব্দ আলাদা হলেও এগুলোর অর্থ কাছাকাছি। মাখরাজ অর্থের সঙ্গে সবচেয়ে বেশি জড়িয়ে আছে মুজাহিদের নাম। ইবনু আবী নাজীহর সূত্রে তিনি আরও দুটি শব্দ যোগ করে অর্থটা চওড়া করে দেন: দুনিয়াতেও, আখিরাতেও বেরিয়ে আসার পথ। ইবনু আব্বাস (রাঃ) ও দাহহাক থেকেও একই কথা বর্ণিত; ইকরিমা থেকে মাখরাজ ও নাজাত দুটোই।"
          },
          {
            "en": "At-Tabari's own gloss is the most concrete of them and it keeps the battlefield in view: He will make for you a separation and a distinction between your right and the falsehood of those enemies who seek your harm, by granting you victory over them. Al-Farra reads the word as an opening and a victory, which sits in the same place. Ibn Ishaq reads it as a separation between truth and falsehood, and Ibn Kathir judges that reading the most general of them, one wide enough to include all the others.",
            "bn": "তাবারীর নিজের ব্যাখ্যাই এদের মধ্যে সবচেয়ে বাস্তব, আর তাতে যুদ্ধের ময়দান চোখের সামনেই থাকে: তোমাদের হক আর তোমাদের ক্ষতি চাওয়া শত্রুদের বাতিলের মাঝে তিনি আলাদা করে দেবেন, পার্থক্য স্পষ্ট করে দেবেন, তাদের বিরুদ্ধে তোমাদের বিজয় দিয়ে। ফাররা শব্দটির অর্থ করেন পথ খুলে দেওয়া আর বিজয়, এ-ও একই কথা। ইবনু ইসহাক অর্থ করেন হক আর বাতিলের মধ্যে পার্থক্য। ইবনু কাসীরের বিচারে এ অর্থটিই সবচেয়ে ব্যাপক, এত ব্যাপক যে বাকি সব অর্থ এর ভেতরে এসে যায়।"
          },
          {
            "en": "Al-Qurtubi preserves the most useful single report on the word. Ibn Wahb said: I asked Malik about if you fear Allah He will make for you a furqan, and he said, a way out; then he recited the clause that closes 65:2, and whoever fears Allah, He will make for him a way out. Ibn al-Qasim and Ashhab related the same from Malik, and al-Qurtubi notes that Mujahid had said it before him. He also carries deliverance from Ibn Zayd and as-Suddi, and a view that refers the whole promise to the hereafter.",
            "bn": "শব্দটি নিয়ে সবচেয়ে কাজের বর্ণনাটি পাওয়া যায় কুরতুবীর কাছে। ইবনু ওয়াহব বলেন: আমি মালিককে জিজ্ঞেস করলাম, তোমরা যদি আল্লাহকে ভয় কর তবে তিনি তোমাদের জন্য ফুরকান করে দেবেন, এর অর্থ কী? তিনি বললেন, বেরিয়ে আসার পথ। তারপর তিনি ৬৫:২ আয়াতের শেষ অংশটি তিলাওয়াত করলেন: আর যে আল্লাহকে ভয় করে, তিনি তার জন্য বেরিয়ে আসার পথ করে দেন। ইবনুল কাসিম ও আশহাবও মালিক থেকে একই কথা বর্ণনা করেছেন, আর কুরতুবী উল্লেখ করেন, মালিকের আগেই মুজাহিদ এ কথা বলেছিলেন। ইবনু যায়দ ও সুদ্দী থেকে তিনি মুক্তি অর্থটিও এনেছেন, সঙ্গে এমন একটি মতও, যা গোটা ওয়াদাটিকে আখিরাতের সঙ্গে যুক্ত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Counts Four",
          "bn": "সা'দীর হিসাবে চারটি"
        },
        "p": [
          {
            "en": "As-Sa'di opens by calling compliance with the taqwa of one's Lord the title of happiness and the mark of success, then counts what the God-fearing man receives here, and his count is four while the verbs are three. The furqan is the first. The effacing of misdeeds is the second and the forgiving of sins the third. The fourth he takes from the closing clause: the great reward and the abundant recompense for whoever fears Him and prefers His pleasure over his own desire. So the fourth gift is not a fourth verb but the bounty the verse ends on.",
            "bn": "সা'দী শুরু করেন এ কথা দিয়ে: নিজের রবের তাকওয়া মেনে চলাই সৌভাগ্যের শিরোনাম আর সফলতার নিশানা। তারপর তিনি গুনে দেখান, আল্লাহভীরু মানুষ এখানে কী কী পায়। তাঁর হিসাবে দান চারটি, অথচ ক্রিয়া তিনটি। প্রথমটি ফুরকান। দ্বিতীয়টি মন্দ কাজ মুছে দেওয়া, তৃতীয়টি গুনাহ মাফ করা। চতুর্থটি তিনি নেন আয়াতের শেষ বাক্য থেকে: যে তাঁকে ভয় করে আর নিজের খেয়ালখুশির চেয়ে তাঁর সন্তুষ্টিকে আগে রাখে, তার জন্য মহা প্রতিদান আর ভরপুর সওয়াব। অর্থাৎ চতুর্থ দানটি কোনো চতুর্থ ক্রিয়া নয়; আয়াত যে অনুগ্রহের কথা বলে শেষ হয়েছে, সেটাই।"
          },
          {
            "en": "His definition of the first is the fullest any of them gives: the furqan is the knowledge and the guidance by which its possessor separates guidance from misguidance, truth from falsehood, the lawful from the forbidden, and the people of happiness from the people of wretchedness. On the two middle gifts he makes a distinction worth keeping. Either one includes the other when it is mentioned alone; when they are named together, as they are here, the effacing is explained of the smaller sins and the forgiving of the great ones.",
            "bn": "প্রথমটির সংজ্ঞা সবচেয়ে পূর্ণভাবে দেন তিনিই: ফুরকান হলো সেই ইলম ও হিদায়াত, যা দিয়ে এর অধিকারী আলাদা করে চেনে হিদায়াত ও গুমরাহি, হক ও বাতিল, হালাল ও হারাম, সৌভাগ্যবান ও দুর্ভাগাদের। মাঝের দুটি দান নিয়ে তিনি একটি পার্থক্য দেখান, যা মনে রাখার মতো। দুটির যেকোনো একটি আলাদাভাবে এলে অন্যটিও তার মধ্যে ধরা থাকে। কিন্তু দুটি যখন একসঙ্গে আসে, যেমন এখানে এসেছে, তখন মুছে দেওয়ার অর্থ ধরা হয় ছোট গুনাহ, আর মাফ করার অর্থ বড় গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "What No Tafsir Attaches",
          "bn": "যা কোনো তাফসীর জুড়ে দেয়নি"
        },
        "p": [
          {
            "en": "None of the four tafsirs read for this verse attaches a saying of the Prophet ﷺ to it. What Ibn Kathir reaches for instead is another verse: 57:28, where the same condition, taqwa of Allah and belief in His Messenger, is answered with a double portion of mercy, a light to walk by, and forgiveness. Putting a verse next to a verse is the move the commentators make here, and it is worth reporting that rather than filling the slot with a narration nobody attached.",
            "bn": "এ আয়াতের জন্য যে চারটি তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবীর ﷺ কোনো হাদিস জুড়ে দেয়নি। ইবনু কাসীর বরং টেনে আনেন আরেকটি আয়াত: ৫৭:২৮। সেখানে শর্ত একই, আল্লাহর তাকওয়া আর তাঁর রাসূলের ﷺ প্রতি ঈমান; আর তার প্রতিদান দ্বিগুণ রহমত, পথ চলার আলো আর মাগফিরাত। আয়াতের পাশে আয়াত রাখা, মুফাসসিররা এখানে এটাই করেছেন। কেউ জুড়ে দেননি এমন কোনো বর্ণনা দিয়ে ফাঁক ভরানোর চেয়ে এ কথাটা জানিয়ে দেওয়াই ভালো।"
          },
          {
            "en": "One sound narration belongs near the idea even though no commentator ties it to this verse, and it is offered on that footing. Jami' at-Tirmidhi 2516 carries from Ibn Abbas (RA) the counsel the Prophet ﷺ gave him as a boy: be mindful of Allah and He will protect you, and know that if the whole creation gathered to benefit you, you would gain nothing but what Allah had written for you. At-Tirmidhi's own grading of it is hasan sahih. It states the principle the verse turns into a promise.",
            "bn": "একটি নির্ভরযোগ্য বর্ণনা এ ভাবনার সঙ্গে মেলে, যদিও কোনো মুফাসসির সেটিকে এ আয়াতের সঙ্গে যুক্ত করেননি; এখানে সেটি সেই হিসেবেই আনা হলো। জামি' আত-তিরমিযীর ২৫১৬ নম্বর হাদিসে ইবনু আব্বাস (রাঃ) থেকে আছে সেই নসীহত, যা নবী ﷺ তাঁকে ছোটবেলায় দিয়েছিলেন: আল্লাহর হক খেয়াল রেখো, তিনি তোমাকে হেফাজত করবেন; আর জেনে রেখো, গোটা সৃষ্টিজগৎ যদি তোমার উপকার করতে একজোট হয়, আল্লাহ তোমার জন্য যা লিখে রেখেছেন তার বাইরে কিছুই তুমি পাবে না। তিরমিযী নিজে এর মান বলেছেন হাসান সহীহ। আয়াত যে নীতিকে ওয়াদায় রূপ দেয়, এ হাদিস সেই নীতিটাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses That Pay Alike",
          "bn": "একই রকম প্রতিদানের আয়াত"
        },
        "p": [
          {
            "en": "65:2 is the verse Malik recited when he was asked about this one, and the clause that closes it is the reason: whoever fears Allah, He will make for him a way out. 65:3 continues the payment into places the man was not watching, and will provide for him from where he does not expect. Read together with our verse they make taqwa the condition of three different kinds of relief: a way out, a provision, and the sight to tell one road from another.",
            "bn": "এ আয়াত সম্পর্কে জিজ্ঞেস করা হলে মালিক তিলাওয়াত করেছিলেন ৬৫:২, আর কারণটা এর শেষ বাক্য: যে আল্লাহকে ভয় করে, তিনি তার জন্য বেরিয়ে আসার পথ করে দেন। ৬৫:৩ আয়াত এই প্রতিদানকে নিয়ে যায় এমন জায়গায়, যেদিকে মানুষটির নজরই ছিল না: আর তাকে রিযক দেবেন এমন উৎস থেকে, যা সে কল্পনাও করে না। আমাদের আয়াতের সঙ্গে মিলিয়ে পড়লে দেখা যায়, তাকওয়াই তিন রকম স্বস্তির শর্ত: বেরিয়ে আসার পথ, রিযক, আর এক পথ থেকে আরেক পথ আলাদা করে চেনার দৃষ্টি।"
          },
          {
            "en": "57:28 is the closest sister of all, because it answers the same condition with a light to walk by, which is what a furqan does in the dark. 8:41 is the in-surah echo, naming the day of Badr itself by this word. 25:1 gives the name to the revelation, and 2:185 puts guidance and furqan side by side in describing what came down in Ramadan. The word travels between the Book, the day, and the believer's own eyes.",
            "bn": "সবচেয়ে কাছের আয়াত ৫৭:২৮, কারণ সেখানে একই শর্তের প্রতিদান পথ চলার আলো, আর অন্ধকারে ফুরকান তো ঠিক এ কাজটাই করে। ৮:৪১ আয়াত এই সূরার ভেতরেই এর প্রতিধ্বনি; সেখানে এই শব্দ দিয়েই বদরের দিনটির নাম রাখা হয়েছে। ২৫:১ আয়াত এ নাম দেয় ওহিকে, আর ২:১৮৫ আয়াত রমজানে যা নাজিল হয়েছে তার বর্ণনায় হিদায়াত আর ফুরকান পাশাপাশি রাখে। শব্দটি এভাবে ঘুরে ফেরে কিতাব, সেই দিন আর মু'মিনের নিজের চোখের মাঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Taqwa Buys Today",
          "bn": "আজ তাকওয়ার প্রতিদান"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave taqwa as a word. He lists it out: following what Allah commanded and avoiding what He forbade, leaving the doubtful thing alone for fear of falling into the forbidden, filling the heart with sincere intention and the limbs with righteous deeds, guarding against shirk both hidden and open, and holding back from leaning on the world. Then, he says, Allah makes for such a man a furqan between truth and falsehood, and gives him the ability to do the good he intends.",
            "bn": "কুরতুবী তাকওয়াকে শুধু একটা শব্দ হিসেবে ফেলে রাখেন না। তিনি খুলে খুলে বলেন: আল্লাহ যা আদেশ করেছেন তা মানা আর যা নিষেধ করেছেন তা থেকে দূরে থাকা; হারামে পড়ে যাওয়ার ভয়ে সন্দেহের জিনিসটাও ছেড়ে দেওয়া; অন্তরকে খাঁটি নিয়তে আর অঙ্গপ্রত্যঙ্গকে নেক আমলে ভরে রাখা; গোপন ও প্রকাশ্য দুই রকম শিরক থেকেই নিজেকে বাঁচিয়ে রাখা; আর দুনিয়ার ওপর ভরসা করা থেকে হাত গুটিয়ে রাখা। তিনি বলেন, তখন আল্লাহ এমন মানুষকে হক আর বাতিলের মধ্যে ফুরকান দান করেন, আর সে যে ভালো কাজের ইচ্ছা করে, তা করার সামর্থ্যও দেন।"
          },
          {
            "en": "That inverts how most of us handle confusion. We treat a muddle as an information problem and answer it with more reading, more asking, more weighing. This verse treats one kind of clarity as wages, paid for conduct. It does not make study useless, and nothing here says a God-fearing man never misjudges a situation. It says that if a matter will not come clear, the honest place to look first is the week just gone, not the next opinion.",
            "bn": "আমরা বেশির ভাগ মানুষ বিভ্রান্তি যেভাবে সামলাই, এ কথা তার ঠিক উল্টো। জট পাকালে আমরা ধরে নিই তথ্যের অভাব, তাই সমাধান খুঁজি আরও পড়ে, আরও জিজ্ঞেস করে, আরও ভেবেচিন্তে। এ আয়াত কিন্তু এক ধরনের স্বচ্ছ দৃষ্টিকে দেখে আমলের প্রতিদান হিসেবে। এতে পড়াশোনা অকেজো হয়ে যায় না, আর আল্লাহভীরু মানুষ কখনো কোনো পরিস্থিতি ভুল বোঝেন না, এমন কথাও এখানে নেই। কথাটা হলো: কোনো বিষয় যদি কিছুতেই পরিষ্কার না হয়, তবে সৎভাবে প্রথমে তাকাতে হবে সদ্য কেটে যাওয়া সপ্তাহটার দিকে, পরের কারও মতামতের দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Furqan",
          "bn": "ফুরকান চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "This verse is a promise rather than a supplication, but the Book supplies a prayer that sits exactly on it. 20:114 has the Prophet ﷺ himself taught to say, my Lord, increase me in knowledge. As-Sa'di defines the furqan as knowledge and guidance, which makes that short sentence the most direct request a reader can make for what this verse offers, and it has the advantage of being Quranic wording that anyone can memorise in a single sitting.",
            "bn": "এ আয়াত দোয়া নয়, ওয়াদা। তবু কিতাবেই এমন একটি দোয়া আছে, যা ঠিক এর সঙ্গে মেলে। ২০:১১৪ আয়াতে স্বয়ং নবীকে ﷺ শেখানো হয়েছে এ কথা বলতে: হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন। সা'দী ফুরকানের সংজ্ঞা দেন ইলম ও হিদায়াত বলে। তাহলে এ আয়াত যা দেয়, তা চাওয়ার সবচেয়ে সরাসরি উপায় এই ছোট্ট বাক্যটিই। বাড়তি সুবিধা হলো, এটা কুরআনেরই শব্দ, আর যে কেউ এক বসায় মুখস্থ করে নিতে পারে।"
          },
          {
            "en": "If a longer sentence is wanted it can be built from this verse's own vocabulary and offered as nothing more than that: O Allah, give me taqwa of You, and from it give me a furqan I can see this matter by, and efface and cover what I have already done. That is a supplication assembled from the words of the verse, not a Sunnah du'a, and it should not be passed to anyone as one.",
            "bn": "আরেকটু লম্বা দোয়া চাইলে এ আয়াতের শব্দ দিয়েই তা গড়া যায়, এর বেশি কিছু দাবি না করে: হে আল্লাহ, আমাকে আপনার তাকওয়া দিন, আর সেই তাকওয়া থেকে এমন ফুরকান দিন, যা দিয়ে এ বিষয়টা আমি পরিষ্কার দেখতে পাই; আর আমি যা করে ফেলেছি, তা মুছে দিন, ঢেকে দিন। এটা আয়াতের শব্দ জুড়ে বানানো দোয়া, সুন্নাহর দোয়া নয়; কাউকে সুন্নাহর দোয়া বলে শেখানোও যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Clarity",
          "bn": "নিজের দৃষ্টির স্বচ্ছতা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "What decision am I stuck on, and have I been treating it as a thinking problem when this verse treats clarity as something taqwa earns? The last time something genuinely came clear to me, what had I been doing in the weeks before it did? And the verse puts fearing Allah before discernment: which of the two have I been trying to get hold of first?",
            "bn": "কোন সিদ্ধান্তে আমি আটকে আছি, আর আমি কি সেটাকে ভাবনার সমস্যা ধরে নিয়েছি, অথচ এ আয়াত পরিষ্কার দেখাকে তাকওয়ার কামাই বলে গোনে? শেষ যেবার সত্যিকার অর্থে কোনো বিষয় আমার কাছে পরিষ্কার হয়ে গেল, তার আগের সপ্তাহগুলোতে আমি কী করছিলাম? আর আয়াত আল্লাহভীতিকে রাখে বোঝার আগে, তাহলে এ দুটোর মধ্যে আমি কোনটা আগে ধরতে চাইছি?"
          },
          {
            "en": "Two that cost more to answer. If my misdeeds were really effaced and then covered, whose opinion of me would I stop working so hard to manage? And if I acted for one week as though clear sight follows obedience rather than more information, what would I actually do differently on the days nothing feels resolved?",
            "bn": "আরও দুটি প্রশ্ন, যেগুলোর জবাব দেওয়া আরও কঠিন। আমার দোষগুলো যদি সত্যিই মুছে দেওয়া হয়ে থাকে, তারপর ঢেকেও দেওয়া হয়ে থাকে, তবে কার চোখে নিজের ভাবমূর্তি সামলাতে আমি আর এত খাটব না? আর এক সপ্তাহ যদি এই বিশ্বাস নিয়ে চলি যে স্বচ্ছ দৃষ্টি আসে আনুগত্যের পেছনে পেছনে, আরও তথ্যের পেছনে নয়, তবে যেসব দিনে কিছুরই মীমাংসা হচ্ছে বলে মনে হয় না, সেসব দিনে আমি আসলে কী অন্যভাবে করব?"
          }
        ]
      }
    ]
  },
  "8:30": {
    "sections": [
      {
        "h": {
          "en": "A Makkan Night, Recalled Later",
          "bn": "মক্কার রাত, মদীনায় স্মরণ"
        },
        "p": [
          {
            "en": "Wa-idh yamkuru bika alladhina kafaru: and when those who disbelieved plotted against you. Al-Baghawi reads the opening as joined to the command in 8:26, remember when you were few. The plotting, he says, happened in Makkah, but the surah is Madinan, so Allah reminded them of it at Madina, as in 9:40: if you do not help him, Allah has already helped him. At-Tabari hears it as a reminder of favour to the Prophet ﷺ himself: remember, O Muhammad, when the idolaters of your own people plotted against you.",
            "bn": "ওয়া ইয যামকুরু বিকাল্লাযীনা কাফারূ: আর স্মরণ কর, যখন কাফিররা তোমার বিরুদ্ধে চক্রান্ত করছিল। বাগাভী এ শুরুটাকে জুড়ে দেন ৮:২৬ আয়াতের আদেশের সঙ্গে: স্মরণ কর, যখন তোমরা ছিলে অল্প। তাঁর ব্যাখ্যা হলো, চক্রান্তটা হয়েছিল মক্কায়, অথচ সূরাটি মাদানী। তাই আল্লাহ মদীনায় এসে কথাটা মনে করিয়ে দিলেন, যেমন ৯:৪০ আয়াতে: তোমরা যদি তাঁকে সাহায্য না কর, আল্লাহ তো তাঁকে সাহায্য করেছেনই। তাবারী একে দেখেন নবী ﷺ-কে নিজের প্রতি অনুগ্রহের কথা মনে করিয়ে দেওয়া হিসেবে: হে মুহাম্মাদ, স্মরণ কর, যখন তোমার নিজের কওমের মুশরিকরা তোমার বিরুদ্ধে চক্রান্ত করেছিল।"
          },
          {
            "en": "Ibn Kathir states it outright: this verse is Madinan. The report he quotes from Ibn Ishaq says Allah sent down al-Anfal after the Prophet ﷺ reached Madina, reminding him of His favours and His care for him. Not every early voice agrees. At-Tabari relays through Ibn Jurayj that 'Ikrima called this verse Makkan, and that Mujahid said the same. At-Tabari records the report and moves on without settling it.",
            "bn": "ইবন কাসীর সোজাসুজি বলেন, আয়াতটি মাদানী। ইবন ইসহাক থেকে তিনি যে বর্ণনা আনেন, তাতে আছে: নবী ﷺ মদীনায় পৌঁছানোর পর আল্লাহ সূরা আনফাল নাযিল করেন, তাঁকে নিজের নিয়ামত আর তাঁর প্রতি নিজের যত্নের কথা মনে করিয়ে দিতে। তবে পূর্বসূরিদের সবাই এ কথায় একমত নন। তাবারী ইবন জুরাইজের সূত্রে জানান, ইকরিমা এ আয়াতকে মাক্কী বলেছেন, মুজাহিদও একই কথা বলেছেন। তাবারী বর্ণনাটি উল্লেখ করে সামনে এগিয়ে যান, কোনো মীমাংসা দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Plans in One Breath",
          "bn": "এক নিঃশ্বাসে তিন পরিকল্পনা"
        },
        "p": [
          {
            "en": "The verse lists the aims in a row joined by aw, or: li-yuthbituka aw yaqtuluka aw yukhrijuka, to hold you fast, or kill you, or drive you out. As-Sa'di pictures the idolaters taking counsel in Dar an-Nadwa over the Prophet ﷺ. Either they would keep him among them, imprisoned and bound; or kill him and so, as they claimed, be rid of his harm; or expel him and clear him out of their homes. Each man put forward his view, he says, until they settled on one.",
            "bn": "আয়াত লক্ষ্যগুলো একটার পর একটা সাজায়, মাঝখানে 'আও', মানে অথবা: লিয়ুসবিতূকা আও ইয়াকতুলূকা আও ইউখরিজূকা, তোমাকে আটকে রাখতে, অথবা হত্যা করতে, অথবা বের করে দিতে। সা'দী ছবিটা আঁকেন দারুন নাদওয়ার পরামর্শসভায়, যেখানে মুশরিকরা নবী ﷺ-কে নিয়ে কী করবে তা ভাবছিল। হয় তাঁকে নিজেদের মধ্যে বন্দি করে, বেঁধে রাখবে। নয়তো মেরে ফেলবে, যাতে তাদের ধারণায় তাঁর অনিষ্ট থেকে রেহাই মেলে। নয়তো ঘরবাড়ি থেকে তাড়িয়ে দেবে। সা'দী বলেন, প্রত্যেকে নিজের মত দিল, শেষে সবাই একটা মতে এসে মিলল।"
          },
          {
            "en": "Al-Qurtubi calls the verse a report of what the idolaters agreed on in Dar an-Nadwa. The Muyassar keeps to the plain sense: the idolaters of your people in Makkah schemed to confine you, kill you or banish you from your land. As-Suddi, in the report at-Tabari carries and Ibn Kathir relays, ties the third aim to 17:76, where they came near to unsettling him in the land so as to drive him out of it.",
            "bn": "কুরতুবী বলেন, দারুন নাদওয়ায় মুশরিকরা যে চক্রান্তে একমত হয়েছিল, আয়াতটি তারই খবর। মুয়াসসার সোজা অর্থেই থাকে: মক্কায় তোমার কওমের মুশরিকরা ষড়যন্ত্র করছিল তোমাকে আটকে রাখতে, হত্যা করতে, নয়তো দেশ থেকে নির্বাসনে পাঠাতে। সুদ্দীর যে বর্ণনা তাবারী এনেছেন আর ইবন কাসীর উল্লেখ করেছেন, তাতে তৃতীয় লক্ষ্যটি ১৭:৭৬ আয়াতের সঙ্গে জোড়া: তারা তোমাকে দেশ থেকে উৎখাত করে বের করে দেওয়ার উপক্রম করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound, Jailed, Bewitched or Wounded",
          "bn": "বাঁধা, বন্দি, জাদু না জখম"
        },
        "p": [
          {
            "en": "The hardest word comes first. Al-Qurtubi gives li-yuthbituka as to confine you, noting that athbatahu is said of a person locked up. At-Tabari reports that the interpreters differed. One group took it as shackling: Ibn 'Abbas, through 'Ali ibn Abi Talha, and Mujahid both gloss it as to tie you up, and Qatada as to bind you fast. A second group read it as prison: 'Ata' said to jail you, and 'Abdullah ibn Kathir, not the later mufassir, said the same, while Ibn Zayd has them saying, jail him.",
            "bn": "সবচেয়ে কঠিন শব্দটি আসে শুরুতেই। কুরতুবী লিয়ুসবিতূকা-র অর্থ করেন তোমাকে আটকে রাখতে। তিনি জানান, কাউকে বন্দি করলে আরবিতে বলা হয় 'আসবাতাহু'। তাবারী জানান, এ শব্দ নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। একটি দলের মতে এর মানে শিকলে বাঁধা। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) আর মুজাহিদ, দুজনেই বলেছেন: তোমাকে বেঁধে ফেলতে। কাতাদা বলেছেন: তোমাকে কষে বাঁধতে। আরেক দলের মতে এর মানে কারাগার। আতা বলেছেন: তোমাকে জেলে পুরতে। আবদুল্লাহ ইবন কাসীরও তা-ই বলেছেন; ইনি পরের যুগের মুফাসসির ইবন কাসীর নন। আর ইবন যায়দের বর্ণনায় তাদের মুখের কথা: ওকে জেলে ভরো।"
          },
          {
            "en": "A third group, at-Tabari records, read it as to bewitch you. That view rests on a report in which Abu Talib asks his nephew what his people are plotting against him. Ibn Kathir calls the mention of Abu Talib in it very gharib, rather munkar: the verse is Madinan, and the plotting to bind, banish or kill came on the very night of the Hijra, about three years after Abu Talib had died. It is recorded here with that verdict, and nothing is built on it.",
            "bn": "তাবারী তৃতীয় একটি দলের কথাও লেখেন, যাদের মতে অর্থ: তোমাকে জাদু করতে। এ মতের ভিত্তি একটি বর্ণনা, যেখানে আবু তালিব তাঁর ভাতিজাকে জিজ্ঞেস করেন, কওমের লোকেরা তাঁর বিরুদ্ধে কী ফন্দি আঁটছে। ইবন কাসীর বলেন, এতে আবু তালিবের উল্লেখ খুবই গারীব, বরং মুনকার। কারণ আয়াতটি মাদানী। আর বেঁধে রাখা, নির্বাসন বা হত্যার এই শলাপরামর্শ হয়েছিল ঠিক হিজরতের রাতে, আবু তালিবের মৃত্যুর প্রায় ৩ বছর পরে। মতটি এখানে ওই মন্তব্যসহ শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Al-Qurtubi adds a fourth sense. He cites Aban ibn Taghlib and Abu Hatim: to weigh you down with wounds and heavy beating, and quotes a line of verse in which a caliph is left muthbat, laid up and in pain. Ibn Kathir closes the question from the other side. As-Suddi's gloss, confinement and binding, takes in what both main groups said; it gathers the views, he says, and it is what usually happens when one person means another harm. Most of the sources fetched here settle on holding him captive.",
            "bn": "কুরতুবী চতুর্থ একটি অর্থও আনেন। আবান ইবন তাগলিব আর আবু হাতিমের মতে অর্থ হলো: জখম আর কঠিন মারধরে তোমাকে কাবু করে ফেলতে। সাক্ষী হিসেবে তিনি একটি কবিতার লাইন তোলেন, যেখানে এক খলিফা 'মুসবাত', মানে ব্যথায় শয্যাশায়ী। ইবন কাসীর প্রশ্নটার মীমাংসা করেন অন্য দিক থেকে। সুদ্দী বলেছিলেন, ইসবাত মানে আটকে রাখা আর বেঁধে রাখা। ইবন কাসীরের মতে এ কথায় দুই দলের বক্তব্যই ধরা আছে, সব মত এখানে এসে মেলে। আর কেউ কারও অনিষ্ট চাইলে সাধারণত এটাই করে। এখানে আনা উৎসগুলোর বেশিরভাগই শেষ পর্যন্ত বন্দি করে রাখার অর্থে স্থির।"
          }
        ]
      },
      {
        "h": {
          "en": "The Council at Dar an-Nadwa",
          "bn": "দারুন নাদওয়ার বৈঠক"
        },
        "p": [
          {
            "en": "The tafsirs tie the verse to a known night. Ibn Kathir and at-Tabari relay the account from Ibn Ishaq, through Ibn Abi Najih from Mujahid from Ibn 'Abbas, with a second line through al-Kalbi from Badhan; as-Suddi tells it too, and al-Baghawi gives it from Ibn 'Abbas and other interpreters. It is a sira report, and none of the tafsirs here grades it. In outline: once the Ansar had accepted Islam, the chiefs of Quraysh feared his cause would grow, and they met in Dar an-Nadwa to decide what to do with him.",
            "bn": "তাফসীরগুলো আয়াতটিকে একটি পরিচিত রাতের সঙ্গে যুক্ত করে। ইবন কাসীর ও তাবারী ঘটনাটি আনেন ইবন ইসহাক থেকে, ইবন আবী নাজীহ, মুজাহিদ ও ইবন আব্বাস (রাঃ)-এর সূত্রে, সঙ্গে কালবী ও বাযানের আরেকটি সূত্রে। সুদ্দীও ঘটনাটি বলেছেন, আর বাগাভী তা এনেছেন ইবন আব্বাস (রাঃ) ও অন্য মুফাসসিরদের বরাতে। এটি সীরাতের বর্ণনা, এখানকার কোনো তাফসীর এর মান নির্ণয় করেনি। সংক্ষেপে ঘটনা এই: আনসাররা ইসলাম গ্রহণ করার পর কুরাইশ নেতারা ভয় পেল যে তাঁর দাওয়াত আরও বেড়ে যাবে। তাই তাঁকে নিয়ে কী করা যায়, ঠিক করতে তারা দারুন নাদওয়ায় বসল।"
          },
          {
            "en": "An old man from Najd joined them at the door; the reports say he was Iblis in that shape. One proposal was to chain him in a house until he died, as poets before him had; the old man warned that his companions would free him. Another was to send him away; his speech, the old man answered, would win other Arabs to march back against them. Then Abu Jahl proposed a young man from every clan, all striking at once, so the blood would spread across the tribes and Banu Hashim would have to take blood money.",
            "bn": "নাজদের এক বৃদ্ধ দরজায় এসে তাদের সঙ্গে যোগ দিল। বর্ণনাগুলো বলে, সে ছিল ওই রূপ ধরা ইবলীস। একজন প্রস্তাব দিল, তাঁকে শিকলে বেঁধে একটা ঘরে আটকে রাখা হোক, যতদিন না আগের কবিদের মতো তিনিও মারা যান। বৃদ্ধ সাবধান করল, তাঁর সঙ্গীরা এসে তাঁকে ছাড়িয়ে নেবে। আরেকজন বলল, তাঁকে দূরে পাঠিয়ে দেওয়া হোক। বৃদ্ধের জবাব: তাঁর কথার টানে অন্য আরবরা তাঁর দলে ভিড়বে, তারপর তোমাদের বিরুদ্ধেই ফিরে আসবে। তখন আবু জাহল প্রস্তাব দিল, প্রত্যেক গোত্র থেকে একজন করে যুবক নেওয়া হোক, সবাই একসঙ্গে আঘাত করবে। তাহলে রক্তের দায় সব গোত্রে ছড়িয়ে যাবে, আর বনু হাশিম রক্তপণ নিয়েই চুপ থাকতে বাধ্য হবে।"
          },
          {
            "en": "The old man approved, and they parted agreed. Jibril came, the report goes on, told him of the plan and that he should not sleep that night in his usual bed, and Allah gave him leave to go. The same report adds that their talk of waiting for the poet to die is answered in 52:30. These details belong to the reporters; the verse itself names only the three aims and Him who undid them.",
            "bn": "বৃদ্ধ এতে সায় দিল, আর সবাই এ সিদ্ধান্তে একমত হয়ে উঠে গেল। বর্ণনা বলে চলে, জিবরীল (আঃ) এসে তাঁকে পরিকল্পনার খবর দিলেন, আর বললেন সে রাতে নিজের চেনা বিছানায় না ঘুমাতে। আল্লাহ তখন তাঁকে বের হয়ে যাওয়ার অনুমতি দিলেন। একই বর্ণনায় আছে, কবির মৃত্যুর অপেক্ষায় থাকার যে কথা তারা বলেছিল, তার জবাব এসেছে ৫২:৩০ আয়াতে। এসব খুঁটিনাটি বর্ণনাকারীদের। আয়াত নিজে শুধু তিনটি লক্ষ্যের নাম নেয়, আর নাম নেয় তাঁর, যিনি সেগুলো ভেস্তে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Borrowed Bed and a Web",
          "bn": "ধার করা বিছানা, মাকড়সার জাল"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells the night briefly and says the account is well known in the sira and elsewhere. They lay in wait at his door all night to kill him when he came out. He told 'Ali ibn Abi Talib to sleep in his bed, asked Allah to blind them to his trail, and went out while sleep had overcome them, putting dust on their heads. In the morning 'Ali came out and told them no one was in the house, and they knew he had slipped past and was safe.",
            "bn": "কুরতুবী রাতের ঘটনাটি সংক্ষেপে বলেন, আর জানান, সীরাত ও অন্যান্য গ্রন্থে এ বর্ণনা সুপরিচিত। তারা সারা রাত তাঁর দরজায় ওত পেতে ছিল, বের হলেই হত্যা করবে। তিনি আলী ইবন আবী তালিব (রাঃ)-কে নিজের বিছানায় ঘুমাতে বললেন। আল্লাহর কাছে দোয়া করলেন, তারা যেন তাঁর পায়ের চিহ্ন দেখতে না পায়। তারপর যখন তাদের উপর ঘুম চেপে বসেছে, তিনি বেরিয়ে গেলেন, যাওয়ার সময় তাদের মাথায় মাটি ছিটিয়ে দিলেন। সকালে আলী (রাঃ) বেরিয়ে এসে জানালেন, ঘরে কেউ নেই। তখন তারা বুঝল, তিনি হাতছাড়া হয়ে নিরাপদে চলে গেছেন।"
          },
          {
            "en": "Al-Baghawi adds that he scattered the dust while reciting from Ya Sin, 36:8 and 36:9, and went with Abu Bakr to the cave in Thawr. He left 'Ali behind in Makkah to hand back the deposits people had left with him, because they trusted his truthfulness and honesty. The man whose death was being planned was still returning other people's property. In al-Baghawi's telling, the pursuers reached the cave, saw a spider's web across its mouth, and reasoned that no one could have gone in; he stayed there three nights.",
            "bn": "বাগাভী যোগ করেন, তিনি সূরা ইয়াসীনের ৩৬:৮ ও ৩৬:৯ আয়াত পড়তে পড়তে মাটি ছিটিয়েছিলেন, তারপর আবু বকর (রাঃ)-কে নিয়ে সাওরের গুহায় যান। আলী (রাঃ)-কে তিনি মক্কায় রেখে যান মানুষের আমানত ফেরত দিতে। তাঁর সত্যবাদিতা আর বিশ্বস্ততার জন্যই লোকেরা তাঁর কাছে জিনিস গচ্ছিত রাখত। যাঁকে হত্যার ছক কষা হচ্ছে, তিনি তখনও অন্যের সম্পদ ফিরিয়ে দেওয়ার ব্যবস্থা করছেন। বাগাভীর বর্ণনায়, পিছু ধাওয়াকারীরা গুহার মুখে পৌঁছে দেখল মাকড়সার জাল। তারা ভাবল, কেউ ভেতরে ঢুকলে এ জাল থাকত না। তিনি সেখানে তিনটি রাত কাটালেন।"
          },
          {
            "en": "Imam Ahmad records an account of that night from Ibn 'Abbas through Miqsam, which Ibn Kathir quotes and at-Tabari carries through 'Abd ar-Razzaq; it is cited here as Ahmad's report only, and the tafsirs give it no grading. Qatada and Miqsam, in at-Tabari, close the scene in a phrase: when morning came they saw 'Ali, and Allah turned their plot back. No tafsir consulted here attaches to this verse a hadith from al-Bukhari, Muslim or the Sunan.",
            "bn": "ইমাম আহমাদ মিকসামের সূত্রে ইবন আব্বাস (রাঃ) থেকে সে রাতের একটি বিবরণ এনেছেন। ইবন কাসীর তা উদ্ধৃত করেছেন, আর তাবারী এনেছেন আবদুর রাযযাকের সূত্রে। এখানে এটি কেবল আহমাদের বর্ণনা হিসেবেই উল্লেখ করা হলো, আর তাফসীরগুলো এর কোনো মান উল্লেখ করেনি। তাবারীতে কাতাদা ও মিকসাম দৃশ্যটা শেষ করেন এক বাক্যে: সকাল হলে তারা আলী (রাঃ)-কে দেখল, আর আল্লাহ তাদের চক্রান্ত ব্যর্থ করে ফিরিয়ে দিলেন। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে বুখারী, মুসলিম বা সুনান গ্রন্থগুলোর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Makr When Said of Allah",
          "bn": "আল্লাহর বেলায় মাকর"
        },
        "p": [
          {
            "en": "Then the verse turns: wa-yamkuruna wa-yamkuru Allah, wallahu khayru al-makirin, and they plot, and Allah plots, and Allah is the best of planners. Al-Qurtubi defines makr as arranging a matter in secret, and makr from Allah as His requiting them with punishment for their plotting from where they do not perceive. Al-Baghawi cites ad-Dahhak, they make and Allah makes, then says makr is planning, and from Allah it is planning by the truth; it was also said, he adds, that He repays them with the recompense of plotting.",
            "bn": "এরপর আয়াত মোড় নেয়: ওয়া ইয়ামকুরূনা ওয়া ইয়ামকুরুল্লাহ, ওয়াল্লাহু খাইরুল মাকিরীন। তারা চক্রান্ত করে, আল্লাহও কৌশল করেন, আর আল্লাহই শ্রেষ্ঠ কৌশলী। কুরতুবীর সংজ্ঞায় মাকর হলো গোপনে কোনো কাজের ব্যবস্থা করা। আর আল্লাহর মাকর মানে তাদের চক্রান্তের প্রতিফল হিসেবে এমন দিক থেকে শাস্তি দেওয়া, যা তারা টেরও পায় না। বাগাভী দাহহাকের কথা আনেন: তারা বানায়, আল্লাহও বানান। তারপর বলেন, মাকর মানে পরিকল্পনা, আর আল্লাহর পরিকল্পনা হয় সত্যের ভিত্তিতে। তিনি আরও জানান, কেউ কেউ বলেছেন: তিনি তাদের চক্রান্তের উপযুক্ত প্রতিদান দেন।"
          },
          {
            "en": "The Muyassar says Allah turned their plot back on them as a recompense. Ma'arif al-Qur'an, citing Mazhari, explains that makr at root means stopping an opponent from carrying out his intent by a stratagem: praiseworthy when the end is good, blameworthy when it is bad. So the word is used of Allah only where the context leaves no room for the blameworthy kind, as here. None of these likens Allah's planning to theirs. Theirs was a secret aimed at a man's life; His, in their words, is truth and requital.",
            "bn": "মুয়াসসার বলে, আল্লাহ তাদের চক্রান্ত প্রতিফল হিসেবে তাদের উপরেই ফিরিয়ে দিয়েছেন। মাআরিফুল কুরআন মাযহারীর বরাতে ব্যাখ্যা করে, মূলে মাকর মানে কৌশল খাটিয়ে প্রতিপক্ষকে তার উদ্দেশ্য হাসিল করতে না দেওয়া। উদ্দেশ্য ভালো হলে তা প্রশংসার, মন্দ হলে নিন্দার। তাই আল্লাহর ক্ষেত্রে শব্দটা আসে কেবল সেখানে, যেখানে প্রসঙ্গই নিন্দনীয় অর্থের সুযোগ রাখে না, যেমন এখানে। এঁদের কেউই আল্লাহর কৌশলকে তাদের কৌশলের মতো বলেননি। তাদেরটা ছিল একজন মানুষের প্রাণনাশের গোপন ফন্দি। আর আল্লাহরটা, তাঁদের ভাষায়, সত্য আর ন্যায্য প্রতিফল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plan That Outlasted Theirs",
          "bn": "যে কৌশল টিকে রইল"
        },
        "p": [
          {
            "en": "How that planning worked is spelled out. Ibn Kathir gives, through Ibn Ishaq, the gloss of 'Urwa ibn az-Zubayr, which paraphrases the clause in Allah's voice: I plotted against them with My firm plan until I rescued you from them; at-Tabari has the same words from Ibn Ishaq. At-Tabari then draws out the point for the Prophet ﷺ at Madina: remember My favour in planning against those who plotted against you, until I saved you and destroyed them; so go on with My command against those who fight you, and do not be alarmed at their numbers.",
            "bn": "সেই কৌশল কীভাবে কাজ করেছিল, তাফসীরে তা খুলে বলা আছে। ইবন কাসীর ইবন ইসহাকের সূত্রে উরওয়া ইবন যুবাইরের ব্যাখ্যা আনেন, যেখানে আয়াতের কথাটা আল্লাহর জবানিতে খুলে বলা হয়েছে: আমি আমার মজবুত কৌশলে তাদের বিরুদ্ধে ব্যবস্থা নিলাম, শেষে তোমাকে তাদের হাত থেকে উদ্ধার করলাম। তাবারীও ইবন ইসহাক থেকে একই কথা এনেছেন। তারপর তাবারী মদীনায় নবী ﷺ-এর জন্য শিক্ষাটা খুলে বলেন: যারা তোমার বিরুদ্ধে চক্রান্ত করতে চেয়েছিল, তাদের বিরুদ্ধে আমার কৌশলের অনুগ্রহ মনে রাখো, যা তোমাকে বাঁচিয়েছে আর তাদের ধ্বংস করেছে। তাই যারা তোমার সঙ্গে লড়ে, তাদের বেলায় আমার আদেশ নিয়ে এগিয়ে যাও, তাদের সংখ্যা দেখে ঘাবড়ে যেয়ো না।"
          },
          {
            "en": "As-Sa'di follows the line forward. Allah kept His Messenger from them and gave him leave to emigrate to Madina, strengthened him with the Muhajirun and the Ansar, and his cause kept rising until he entered Makkah by force and its people came under his rule, though he had left it in hiding, afraid for his life. Then as-Sa'di exclaims: glory be to Him who is subtle and kind with His servant, whom no contender can overcome.",
            "bn": "সা'দী ঘটনাটাকে সামনে টেনে নিয়ে যান। আল্লাহ তাঁর রসূলকে তাদের হাত থেকে রক্ষা করলেন, মদীনায় হিজরতের অনুমতি দিলেন, মুহাজির আর আনসারদের দিয়ে তাঁকে শক্তি জোগালেন। তাঁর দাওয়াত উঁচুতে উঠতেই থাকল, শেষে তিনি শক্তি দিয়ে মক্কায় প্রবেশ করলেন, আর মক্কাবাসী তাঁর শাসনের অধীনে এল। অথচ একদিন তিনি সেখান থেকে বেরিয়েছিলেন লুকিয়ে, প্রাণের ভয় নিয়ে। সা'দী তখন বলে ওঠেন: পবিত্র সেই সত্তা, যিনি নিজের বান্দার প্রতি সূক্ষ্মদর্শী ও দয়ালু, যাঁকে কোনো প্রতিদ্বন্দ্বী হারাতে পারে না।"
          },
          {
            "en": "Read with its neighbours, the recollection has a point. In 8:31 the same people dismiss the recitation as old tales, and 8:33 says Allah would not punish them while the Prophet ﷺ was among them; 8:34 then asks why He should not, once they bar people from al-Masjid al-Haram. Between those verses sits this night: the man they meant to bind, kill or banish walked out alive, and the planning they trusted came to nothing.",
            "bn": "পাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে স্মরণটার উদ্দেশ্য বোঝা যায়। ৮:৩১ আয়াতে সেই লোকেরাই তিলাওয়াত শুনে বলে, এ তো আগের লোকদের কেচ্ছা। ৮:৩৩ আয়াত বলে, নবী ﷺ তাদের মাঝে থাকা অবস্থায় আল্লাহ তাদের শাস্তি দেবেন না। তারপর ৮:৩৪ আয়াত প্রশ্ন তোলে, তারা যখন মাসজিদুল হারামের পথ আটকায়, তখন কেন শাস্তি দেবেন না? এসব আয়াতের মাঝখানে দাঁড়িয়ে আছে এই রাত। যাঁকে তারা বাঁধতে, মারতে বা তাড়াতে চেয়েছিল, তিনি জীবিত হেঁটে বেরিয়ে গেলেন। আর যে পরিকল্পনার উপর তারা ভরসা করেছিল, তা শূন্যে মিলিয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "When Others Plan Against You",
          "bn": "অন্যরা যখন ছক কষে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse recalls what the chiefs of Quraysh, disbelievers in Makkah, planned against the Prophet ﷺ on a single night, and what Allah did with that plan. It describes those men and that night. It licenses nothing against any living person or community, and it hands no one the right to cast a rival, a neighbour or a people as the plotters of Dar an-Nadwa. Allah's planning is said of Allah; it is no warrant for anyone to scheme in His name.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মনে করায়, মক্কার কাফির কুরাইশ নেতারা একটি রাতে নবী ﷺ-এর বিরুদ্ধে কী পরিকল্পনা করেছিল, আর আল্লাহ সেই পরিকল্পনার কী পরিণতি করলেন। আয়াত বর্ণনা করছে সেই লোকদের আর সেই রাতের কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিদ্বন্দ্বী, প্রতিবেশী বা কোনো জাতিকে দারুন নাদওয়ার ষড়যন্ত্রকারী বানানোর অধিকারও কাউকে দেয় না। আল্লাহর কৌশলের কথা আল্লাহরই বেলায় বলা। তাঁর নাম নিয়ে কারও ছক কষার সনদ এটা নয়।"
          },
          {
            "en": "What the verse does give a reader is a way to carry fear. Plans made against us can be real, and the people making them can have power; the verse does not pretend otherwise, and it lists the three aims without softening them. In the accounts, the rescue came through ordinary things as well: a borrowed bed, a companion, a cave, three nights of waiting. Allah's planning did not cancel those means. It was the reason they worked.",
            "bn": "পাঠককে আয়াতটি যা দেয়, তা হলো ভয়টা বয়ে নেওয়ার একটা উপায়। আমাদের বিরুদ্ধে করা পরিকল্পনা সত্যিও হতে পারে, আর যারা করে, তাদের ক্ষমতাও থাকতে পারে। আয়াত তা অস্বীকার করে না, তিনটি লক্ষ্যই নরম না করে গুনে বলে। বর্ণনাগুলোতে উদ্ধার এসেছিল সাধারণ জিনিসের ভেতর দিয়েও: ধার করা একটা বিছানা, একজন সঙ্গী, একটা গুহা, তিনটি রাতের অপেক্ষা। আল্লাহর কৌশল এসব উপায় বাতিল করেনি। বরং সে কারণেই উপায়গুলো কাজে লেগেছিল।"
          },
          {
            "en": "It also turns a question back on the reader. Makr in al-Qurtubi's sense, arranging a matter in secret, is something people do every day, in offices, families and disputes. When I plan quietly against another person, the verse reminds me who else is planning, and by the truth. When I am the one planned against, it asks me to look back at dangers already turned aside, as it asked the Prophet ﷺ to look back from Madina at a night in Makkah.",
            "bn": "আয়াতটি একটা প্রশ্ন পাঠকের দিকেও ফিরিয়ে দেয়। কুরতুবীর অর্থে মাকর, মানে গোপনে কোনো কাজের ব্যবস্থা করা, মানুষ প্রতিদিনই করে: অফিসে, পরিবারে, বিবাদে। আমি যখন চুপিচুপি কারও বিরুদ্ধে ছক কষি, আয়াত মনে করিয়ে দেয় আর কে পরিকল্পনা করছেন, আর তা সত্যের ভিত্তিতে। আর আমি যখন নিজেই কারও ছকের শিকার, আয়াত বলে, যে বিপদগুলো আগেই সরে গেছে, সেগুলোর দিকে ফিরে তাকাও। যেমন নবী ﷺ-কে মদীনা থেকে ফিরে তাকাতে বলা হয়েছিল মক্কার এক রাতের দিকে।"
          }
        ]
      }
    ]
  },
  "8:31": {
    "sections": [
      {
        "h": {
          "en": "Three Claims in One Reply",
          "bn": "এক জবাবে তিন দাবি"
        },
        "p": [
          {
            "en": "Wa-idha tutla 'alayhim ayatuna: and when Our verses are recited to them. The verse before, 8:30, recalled what the chiefs of Makkah planned in secret. Now the surah recalls what was said aloud when the Qur'an was recited. The reply makes three short claims: we have heard; if we wished, we could say the like of this; this is nothing but the legends of the ancients. The first is about their ears, the second about their powers, the third about the Book. None of them answers what the verses had said.",
            "bn": "ওয়া ইযা তুতলা আলাইহিম আয়াতুনা: আর যখন তাদের সামনে আমার আয়াত তিলাওয়াত করা হয়। আগের আয়াত ৮:৩০ মনে করিয়েছিল, মক্কার নেতারা গোপনে কী পরিকল্পনা করেছিল। এ আয়াত মনে করায়, কুরআন তিলাওয়াত হলে তারা প্রকাশ্যে কী বলত। জবাবটায় ছোট ছোট তিনটি দাবি: শুনলাম তো; চাইলে আমরাও এমন কথা বলতে পারতাম; এ তো আগের লোকদের কেচ্ছা ছাড়া কিছু নয়। প্রথম দাবি তাদের কান নিয়ে, দ্বিতীয়টি তাদের ক্ষমতা নিয়ে, তৃতীয়টি কিতাব নিয়ে। আয়াতে যা বলা হয়েছিল, তার জবাব কোনোটিতেই নেই।"
          },
          {
            "en": "At-Tabari takes Our verses as the verses of Allah's Book, clear to anyone whose breast Allah has opened to understand it. As-Sa'di describes them by what they do: they point to the truth of what the Messenger ﷺ brought. Ibn Kathir opens with the reply and what it shows of Quraysh: their disbelief, their insolence, their rebellion and stubbornness, and a false claim made at the very moment they heard His verses recited to them.",
            "bn": "তাবারী বলেন, এগুলো আল্লাহর কিতাবের আয়াত, আর বোঝার জন্য আল্লাহ যার বুক খুলে দিয়েছেন তার কাছে একেবারে স্পষ্ট। সা'দী আয়াতের পরিচয় দেন তার কাজ দিয়ে: রসূল ﷺ যা নিয়ে এসেছেন তা যে সত্য, এ আয়াতগুলোই তার প্রমাণ দেয়। ইবন কাসীর শুরু করেন জবাবটা থেকে। তাতে কুরাইশের যা যা ধরা পড়ে, একে একে বলেন: কুফর, ঔদ্ধত্য, অবাধ্যতা আর জেদ। সেই সঙ্গে আছে একটা মিথ্যা দাবি, আর সেটা করা হচ্ছে ঠিক তখন, যখন আল্লাহর আয়াত তাদের কানে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard, but Heard What?",
          "bn": "শুনলাম তো, কিন্তু কী শুনলাম"
        },
        "p": [
          {
            "en": "Qad sami'na, we have heard. The sentence does not say what, and the commentators complete it in different ways. The Muyassar has them say: we have heard this before. On that reading nothing in the recitation is new to them. Ibn Jurayj, in at-Tabari, ties the words to one man and one memory: an-Nadr ibn al-Harith said them because of what he had heard from other worshippers on his travels. There, what was heard was something else, and the Qur'an is being filed beside it.",
            "bn": "কাদ সামি'না, আমরা শুনেছি। কী শুনেছে, বাক্যে তা বলা নেই। তাফসীরকারেরা ফাঁকটা ভরেন ভিন্ন ভিন্নভাবে। মুয়াসসারে কথাটা দাঁড়ায়: এ আমরা আগেই শুনেছি। এভাবে পড়লে তিলাওয়াতের কোনো কিছুই তাদের কাছে নতুন নয়। তাবারীর আনা ইবন জুরাইজের বর্ণনায় কথাটা একজন মানুষের, আর তার পেছনে আছে একটা স্মৃতি। সফরে গিয়ে নাযর ইবনুল হারিস অন্য একদল ইবাদতকারীর মুখে যা শুনেছিল, সে কারণেই কথাটা বলেছিল। তাহলে শোনা জিনিসটা ছিল অন্য কিছু, আর কুরআনকে সে তুলে রাখছে তারই পাশের তাকে।"
          },
          {
            "en": "Either way the word closes the matter. Earlier in this surah, in 8:21, the believers were told not to be like those who say we have heard while they do not hear; the pages on 8:20 and 8:22 follow that warning. The believers' own reply in 2:285 begins with the same verb and goes somewhere else: we hear and we obey. Setting the two side by side is this page's own step. In one mouth hearing ends the conversation; in the other it begins one.",
            "bn": "যেভাবেই পড়া হোক, শব্দটা আলাপের ইতি টেনে দেয়। এ সূরাতেই একটু আগে, ৮:২১ আয়াতে, মুমিনদের বলা হয়েছে তাদের মতো না হতে, যারা বলে শুনলাম, অথচ শোনে না। ৮:২০ আর ৮:২২ আয়াতের আলোচনায় সেই সতর্কবাণীর কথা আছে। ২:২৮৫ আয়াতে মুমিনদের নিজেদের জবাবও শুরু হয় একই ক্রিয়া দিয়ে, কিন্তু যায় অন্য দিকে: শুনলাম আর মানলাম। আয়াত দুটিকে পাশাপাশি রাখার কাজটা এ লেখার নিজের। এক মুখে শোনা মানে কথা শেষ, আরেক মুখে শোনা মানে কথা শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Traveller Had Seen",
          "bn": "মুসাফির সফরে যা দেখেছিল"
        },
        "p": [
          {
            "en": "The verb is plural, they said, and at-Tabari's paraphrase keeps it plural. The reports name one man, an-Nadr ibn al-Harith. Al-Qurtubi and al-Baghawi name him outright; Ibn Kathir does so under the words it was said, tracing the name to Sa'id ibn Jubayr, as-Suddi, Ibn Jurayj and others. Both are kept here, the plural and the name. Sa'id's report also tells of the man's end at Badr, which belongs to the page on 8:32.",
            "bn": "ক্রিয়াটি বহুবচন, তারা বলে, আর তাবারীর ব্যাখ্যাতেও বহুবচনই থাকে। বর্ণনাগুলো অবশ্য একজনের নাম নেয়: নাযর ইবনুল হারিস। কুরতুবী ও বাগাভী নামটা বলেন সরাসরি। ইবন কাসীর বলেন 'বলা হয়েছে' কথাটি জুড়ে, আর নামের সূত্র হিসেবে আনেন সাঈদ ইবন জুবায়র, সুদ্দী, ইবন জুরাইজ ও আরও কয়েকজনকে। এখানে দুটোই রাখা হলো, বহুবচনও, নামটাও। সাঈদের বর্ণনায় বদরে লোকটির পরিণতির কথাও আছে, তবে সে আলোচনার জায়গা ৮:৩২।"
          },
          {
            "en": "The reports differ over what he was comparing the Qur'an with. Ibn Jurayj has him trading in Persia and passing by a people called al-'Ibad, who were reading the Injil, bowing and prostrating; back in Makkah he found Muhammad ﷺ receiving revelation, bowing and prostrating. As-Suddi has him visiting al-Hira and hearing the rhymed speech of its people, and says that this rhymed speech is what he meant by the legends of the ancients. In the first report the likeness is in the worship, in the second it is in the sound.",
            "bn": "কুরআনকে সে কিসের সঙ্গে মেলাচ্ছিল, তা নিয়ে বর্ণনাগুলো এক নয়। ইবন জুরাইজ বলেন, ব্যবসার কাজে সে পারস্যে যাতায়াত করত, আর আল-ইবাদ নামের একদল লোকের পাশ দিয়ে যেত। তারা ইনজিল পড়ত, রুকু করত, সিজদা করত। মক্কায় ফিরে সে দেখল, মুহাম্মাদ ﷺ-এর উপর ওহি নাযিল হয়েছে, আর তিনিও রুকু ও সিজদা করছেন। সুদ্দী বলেন, সে হীরায় যাতায়াত করত আর সেখানকার লোকদের ছন্দে বাঁধা কথা শুনত। আগের লোকদের কেচ্ছা বলতে সে ওই ছন্দোবদ্ধ কথাই বুঝিয়েছিল। এক বর্ণনায় মিলটা ইবাদতের, আরেক বর্ণনায় ধ্বনির।"
          },
          {
            "en": "Others compare the stories. Al-Baghawi has him hear the tales of Rustam and Isfandiyar in Persia and al-Hira, and pass by Jews and Christians at the Torah and the Injil. Al-Qurtubi has him buy, at al-Hira, the tales of Kalila wa Dimna and of Kisra and Qaysar; when the Prophet ﷺ told of those who had gone before, he made his boast. The pages on 6:25, 16:24 and 31:7 say more of that storytelling. In each report a likeness on the surface is taken for the thing itself.",
            "bn": "অন্যরা মিলটা দেখান কাহিনিতে। বাগাভীর বর্ণনায় সে পারস্য আর হীরায় গিয়ে রুস্তম ও ইসফানদিয়ারের গল্প শুনত, আর তাওরাত ও ইনজিল পাঠরত ইহুদি ও খ্রিস্টানদের পাশ দিয়ে যেত। কুরতুবীর বর্ণনায় সে হীরায় গিয়ে কিনে আনে কালীলা ওয়া দিমনার কাহিনি, সঙ্গে কিসরা ও কায়সারের কাহিনি। তারপর নবী ﷺ যখন আগের লোকদের খবর শোনালেন, সে বড়াইটা করে বসল। তার গল্প শোনানোর আরও কথা আছে ৬:২৫, ১৬:২৪ আর ৩১:৭ আয়াতের আলোচনায়। প্রতিটি বর্ণনাতেই উপরের মিলটুকুকে আসল জিনিস বলে ধরে নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Did They Believe Their Boast?",
          "bn": "বড়াইটা কি তারা নিজেরা বিশ্বাস করত"
        },
        "p": [
          {
            "en": "Did the speakers think they could do it? Here the commentators part. At-Tabari's answer is no. They said it out of ignorance and in stubborn resistance to the truth, while they knew that they were lying in saying it. Al-Qurtubi's first comment is as blunt: this was insolence and a lie. On this reading the boast was never a judgement about the Qur'an. It was a thing said to avoid having to judge at all.",
            "bn": "তারা কি সত্যিই ভাবত যে পারবে? এখানে তাফসীরকারেরা একমত নন। তাবারীর জবাব, না। তাঁর ব্যাখ্যায় কথাটা এসেছে অজ্ঞতা থেকে, আর সত্যের বিরুদ্ধে জেদ থেকে। তারা যে মিথ্যা বলছে, তা তারা জানত। কুরতুবীর প্রথম মন্তব্যও সোজাসাপ্টা: এ ছিল ধৃষ্টতা আর মিথ্যা। এভাবে পড়লে বড়াইটা কুরআন সম্পর্কে কোনো বিচারই ছিল না। বিচার করতে বসার দায় এড়াতেই কথাটা বলা।"
          },
          {
            "en": "Al-Qurtubi then records another view, introduced with it was said. They imagined that they could bring its like, as the magicians of Musa (AS) had imagined. Then they attempted it, were unable, and said out of stubbornness: this is nothing but the legends of the ancients. On this telling the verse holds two moments, a confidence that was real and a label reached for once the confidence had failed.",
            "bn": "কুরতুবী এরপর 'বলা হয়েছে' দিয়ে আরেকটি মত আনেন। তারা সত্যিই ধারণা করেছিল, এর মতো কিছু আনতে পারবে, যেমন ধারণা করেছিল মূসা (আঃ)-এর সময়ের জাদুকররা। তারপর চেষ্টা করল, পারল না, আর জেদের বশে বলল: এ তো আগের লোকদের কেচ্ছা ছাড়া কিছু নয়। এ বিবরণে আয়াতের ভেতরে দুটি মুহূর্ত ধরা আছে। প্রথমে সত্যিকারের আত্মবিশ্বাস, তারপর সেটা ভেঙে গেলে হাতের কাছে পাওয়া একটা তকমা।"
          },
          {
            "en": "Ibn Kathir's wording can be heard between the two. It was speech and not action, he says, by which they deluded themselves and those who followed them in their falsehood. Someone who deludes himself with his own sentence is neither simply lying nor simply sincere. Taken together, the commentaries read here do not settle the question, and this page takes no side. Those who speak of the outcome, whichever reading they give, report the same one: nothing like the Qur'an was brought.",
            "bn": "ইবন কাসীরের কথাটা এ দুইয়ের মাঝামাঝি শোনায়। তিনি বলেন, এ ছিল মুখের কথা, কাজ নয়। এ কথা দিয়ে তারা নিজেদের ধোঁকা দিত, আর ধোঁকা দিত তাদের, যারা তাদের বাতিলের পেছনে চলত। নিজের কথায় যে নিজেই ভোলে, তাকে শুধু মিথ্যাবাদীও বলা যায় না, শুধু সরলও বলা যায় না। এখানে দেখা তাফসীরগুলো মিলিয়ে প্রশ্নটার মীমাংসা হয় না, এ লেখাও কোনো পক্ষ নিচ্ছে না। তবে ফল কী হয়েছিল তা যাঁরা বলেছেন, তাঁদের পাঠ যা-ই হোক, খবর একটাই: কুরআনের মতো কিছু কেউ আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "If We Wished, They Said",
          "bn": "চাইলে পারতাম, বলল তারা"
        },
        "p": [
          {
            "en": "Law nasha'u, if we wished. The claim hangs on that clause, because it turns a missing attempt into a choice: we could, we have only not wanted to. Ma'arif al-Qur'an relates that some of the Companions put the plain question to an-Nadr: if you can say something like this, why do you not say it? It names no source for the exchange, so it stands here only as Ma'arif's report.",
            "bn": "লাও নাশাউ, আমরা যদি চাইতাম। পুরো দাবিটা ঝুলে আছে এ কথাটুকুর উপর। চেষ্টা যে করা হয়নি, সেটাকেই এ কথা বানিয়ে দেয় নিজের ইচ্ছা: পারি তো, শুধু চাইনি। মাআরিফুল কুরআন জানায়, কয়েকজন সাহাবী নাযরকে সোজা প্রশ্নটাই করেছিলেন: এমন কিছু যদি বলতেই পারো, তবে বলছ না কেন? এ কথোপকথনের কোনো সূত্র সেখানে দেওয়া নেই। তাই এখানে তা কেবল মাআরিফের বর্ণনা হিসেবেই থাকল।"
          },
          {
            "en": "Ibn Kathir notes that they had been challenged more than once to bring a surah like it and found no way to do so. As-Sa'di recalls the terms, close to the wording of 10:38: a surah like it, with whomever they could call on besides Allah. They were not able, and their inability became plain, so the saying was a mere claim that reality had belied. The challenge itself is followed on the pages for 2:23, 2:24 and 17:88.",
            "bn": "ইবন কাসীর মনে করিয়ে দেন, এর মতো একটি সূরা আনতে তাদের একাধিকবার চ্যালেঞ্জ দেওয়া হয়েছিল, আর তারা কোনো পথ খুঁজে পায়নি। সা'দী শর্তগুলোও বলেন, ১০:৩৮ আয়াতের ভাষার কাছাকাছি: এর মতো একটি সূরা আনো, আর আল্লাহ ছাড়া যাকে পারো ডেকে নাও। তারা পারেনি, তাদের অক্ষমতা প্রকাশ হয়ে গেছে। তাই কথাটা নিছক দাবি, বাস্তবই যাকে মিথ্যা প্রমাণ করেছে। চ্যালেঞ্জটার বিস্তারিত আলোচনা আছে ২:২৩, ২:২৪ আর ১৭:৮৮ আয়াতের লেখায়।"
          },
          {
            "en": "The comparison with the magicians, in the view al-Qurtubi relays, holds a contrast he does not draw out; it is this page's own remark. In 26:44 they threw their ropes and staffs and swore that they would win. On that view both groups were sure of themselves, both tried, and neither could do it. What came next is where they differ. The Makkans, out of stubbornness, reached for a label. The magicians, when they saw the answer, fell in prostration (26:46) and said: we have believed in the Lord of the worlds (26:47).",
            "bn": "জাদুকরদের সঙ্গে তুলনাটা কুরতুবীর আনা দ্বিতীয় মতের। তাতে একটা পার্থক্য লুকিয়ে আছে, যা তিনি খুলে বলেননি। কথাটা এ লেখার নিজের। ২৬:৪৪ আয়াতে জাদুকররা রশি আর লাঠি ছুড়ে কসম করে বলেছিল, জিতবে তারাই। ওই মত ধরলে দুই দলই নিজেদের নিয়ে নিশ্চিত ছিল, দুই দলই চেষ্টা করেছিল, আর কোনো দলই পারেনি। তফাতটা এর পরে। মক্কার লোকেরা জেদের বশে হাতে তুলে নিল একটা তকমা। আর জাদুকররা জবাব চোখে দেখে সিজদায় লুটিয়ে পড়ল (২৬:৪৬), বলল: আমরা ঈমান আনলাম সারা জাহানের রবের উপর (২৬:৪৭)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Made of Lines",
          "bn": "যে শব্দের ভেতরে লেখার সারি"
        },
        "p": [
          {
            "en": "The last claim is a label, asatir al-awwalin. At-Tabari explains the word as a plural of a plural: satr, a line, gives astur, and astur gives asatir. Some scholars of Arabic, he adds, took its singular to be ustura. Ibn Kathir gives ustura too, and al-Baghawi explains it as something written, from satartu, I wrote. The Muyassar goes straight to the verdict: the lies of the ancients. The page on 6:25 follows the phrase across the Qur'an, and 68:15 has it in a single man's mouth.",
            "bn": "শেষ দাবিটা একটা তকমা, আসাতীরুল আওয়ালীন। তাবারীর মতে আসাতীর হলো বহুবচনেরও বহুবচন: সাতর মানে লেখার সারি, তা থেকে আসতুর, আর আসতুর থেকে আসাতীর। তিনি জানান, আরবি ভাষার কোনো কোনো পণ্ডিত এর একবচন ধরেন উসতূরা। ইবন কাসীরও উসতূরা বলেন। বাগাভী বুঝিয়ে দেন, উসতূরা মানে লিখে রাখা জিনিস, সাতারতু থেকে, অর্থাৎ আমি লিখেছি। মুয়াসসার সরাসরি রায়ে চলে যায়: আগের লোকদের মিথ্যা কথা। কুরআনজুড়ে কথাটা কোথায় কোথায় আছে, ৬:২৫ আয়াতের লেখায় তার আলোচনা আছে। আর ৬৮:১৫ আয়াতে কথাটা একজন মাত্র মানুষের মুখে।"
          },
          {
            "en": "Inside the label sits a charge about origin. The idolaters meant, at-Tabari says, that this Qur'an is only what earlier people wrote down of the news of nations, as though it had been taken from the children of Adam and Allah had not revealed it. Ibn Kathir words the charge more sharply: that the Prophet ﷺ had drawn it from their books, learning from them and reciting it to the people. This charge, Ibn Kathir says, is the pure lie.",
            "bn": "তকমাটার ভেতরে আছে উৎস নিয়ে একটা অভিযোগ। তাবারী বলেন, মুশরিকরা বোঝাতে চেয়েছিল, এ কুরআন আগের লোকদের লিখে রাখা নানা জাতির খবর মাত্র। যেন এটা আদমসন্তানের কাছ থেকে নেওয়া, আল্লাহ ওহি করে পাঠাননি। ইবন কাসীরের ভাষায় অভিযোগটা আরও ধারালো: নবী ﷺ নাকি তাদের কিতাব থেকে নিয়েছেন, সেখান থেকে শেখেন আর মানুষকে পড়ে শোনান। ইবন কাসীরের মন্তব্য, এ অভিযোগ একেবারে নির্জলা মিথ্যা।"
          },
          {
            "en": "For the answer Ibn Kathir turns to 25:5 and 25:6, which say in short: they say, legends of the ancients that he has had written down; say, He sent it down who knows the secret in the heavens and the earth; He is ever Forgiving, Merciful. Why should a reply to slander end on forgiveness? It is for whoever repents and turns to Him, Ibn Kathir explains; Allah accepts that from him and pardons him. On his reading the door was open even to people who had said this.",
            "bn": "জবাবের জন্য ইবন কাসীর যান ২৫:৫ আর ২৫:৬ আয়াতে। সংক্ষেপে সেখানে আছে: তারা বলে, আগের লোকদের কেচ্ছা, যা সে লিখিয়ে নিয়েছে। বলে দিন, এটা নাযিল করেছেন তিনি, যিনি আসমান ও জমিনের গোপন কথা জানেন। তিনি বড় ক্ষমাশীল, পরম দয়ালু। অপবাদের জবাব ক্ষমার কথায় গিয়ে শেষ হয় কেন? ইবন কাসীর বুঝিয়ে দেন, এ ক্ষমা তার জন্য, যে তওবা করে তাঁর দিকে ফেরে। আল্লাহ তার তওবা কবুল করেন, তাকে মাফ করে দেন। তাঁর ব্যাখ্যা ধরলে, যারা এমন কথা বলেছিল, দরজাটা তাদের জন্যও খোলা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Had Gone Out to Learn",
          "bn": "শিখতে বেরিয়েছিল আসলে কে"
        },
        "p": [
          {
            "en": "As-Sa'di answers the charge from what was known of the Prophet ﷺ: he was unlettered, neither reading nor writing, and had not travelled to study the ancients' reports. His clause can mean that the speaker himself knew this, or simply that it was known; the argument holds either way. Yet he brought this majestic Book, which falsehood does not approach from before it or behind it, a revelation from the Wise, the Praiseworthy: the words of 41:42. No commentary read here cites 29:48; setting it here is this page's own step. It tells him: you did not recite any scripture before this, nor write any with your right hand.",
            "bn": "সা'দী অভিযোগের জবাব দেন নবী ﷺ সম্পর্কে জানা একটি কথা দিয়ে। তিনি উম্মী, পড়তেও জানতেন না, লিখতেও না। আগের লোকদের খবর শিখতে তিনি কোথাও সফরেও যাননি। সা'দীর বাক্যটি দুভাবে পড়া যায়: বক্তা নিজেই তা জানত, অথবা শুধু এটুকু যে কথাটা জানা ছিল। যেভাবেই পড়া হোক, যুক্তিটা টেকে। অথচ তিনি নিয়ে এলেন এ মহান কিতাব, সামনে বা পেছনে কোনো দিক থেকেই যার কাছে বাতিল আসতে পারে না, যা প্রজ্ঞাময় ও প্রশংসিত সত্তার নাযিল করা। শেষের কথাগুলো ৪১:৪২ আয়াতের। এখানে দেখা কোনো তাফসীর ২৯:৪৮ আয়াত আনেনি, এখানে তা রাখার কাজটা এ লেখার নিজের। সেখানে তাঁকে বলা হয়েছে: এর আগে আপনি কোনো কিতাব পড়েননি, নিজের ডান হাতে কোনো কিতাব লেখেনওনি।"
          },
          {
            "en": "One contrast lies on the surface of these reports, though no commentary read here draws it, so it is marked as this page's own. The charge was that the Qur'an had been gathered from other people's books. In the reports, the one who had travelled, listened to the tales and, in al-Qurtubi's account, paid for them was the man who made the charge. The history he laid at the Messenger's ﷺ door was his own.",
            "bn": "বর্ণনাগুলো পাশাপাশি রাখলে একটা বৈপরীত্য চোখে পড়ে। এখানে দেখা কোনো তাফসীর কথাটা বলেনি, তাই এ লেখার নিজের মন্তব্য হিসেবেই তা বলা হচ্ছে। অভিযোগ ছিল, কুরআন অন্যদের বইপত্র থেকে জোগাড় করা। অথচ বর্ণনাগুলোতে যে লোক সফরে গেছে, গল্প শুনেছে, এমনকি কুরতুবীর বিবরণে দাম দিয়ে তা কিনেছে, অভিযোগটা তারই মুখে। নিজের ইতিহাসটাই সে চাপিয়ে দিয়েছিল রসূল ﷺ-এর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "When Knowing It Ends the Listening",
          "bn": "জানি বলেই যেখানে শোনা থামে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes certain men of Makkah in the time of the Prophet ﷺ and what they said when the Qur'an was recited to them. It licenses nothing against any living person or community: not against those who do not believe today, not against anyone with an honest question, and not against the peoples whose tales or worship the reports mention. None of the commentaries read here ties the verse to a hadith from the well-known collections, so none is quoted.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত নবী ﷺ-এর সময়ের মক্কার কিছু লোকের কথা বলে, আর কুরআন তিলাওয়াত হলে তারা কী বলেছিল, সে কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুরই অনুমতি দেয় না। আজ যারা ঈমান আনেনি তাদের বিরুদ্ধে নয়, যার মনে সৎ প্রশ্ন আছে তার বিরুদ্ধেও নয়। বর্ণনাগুলোতে যেসব জাতির গল্প বা ইবাদতের কথা এসেছে, তাদের বিরুদ্ধেও নয়। এখানে দেখা কোনো তাফসীর পরিচিত হাদীসগ্রন্থের কোনো হাদীসকে এ আয়াতের সঙ্গে যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না।"
          },
          {
            "en": "What is left for a reader is the posture. We have heard can be said by someone who loves the Qur'an: I know this surah, I know this story, I have sat through this sermon before. The words may be true and still be the point where listening stops. The men in the verse had heard, by their own account. What they did not take was the next step, letting the verses speak to them.",
            "bn": "পাঠকের জন্য থেকে যায় ভঙ্গিটা। শুনেছি তো, এ কথা এমন মানুষও বলতে পারেন, যিনি কুরআন ভালোবাসেন: এ সূরা আমার জানা, এ কাহিনি আমার জানা, এ ওয়াজ আগেও শুনেছি। কথাগুলো সত্য হতে পারে, তবু ঠিক সেখানেই হয়তো শোনা থেমে যায়। আয়াতের লোকেরা নিজেরাই বলেছে, তারা শুনেছে। পরের ধাপটুকু তারা আর নেয়নি: আয়াতকে নিজের সঙ্গে কথা বলতে দেওয়া।"
          },
          {
            "en": "The second claim has its mirror too. How much of what I could do, if I wished, have I ever tried? The prayer I could get up for, the habit I could drop, the surah I could learn: if I wished keeps my opinion of myself safe and leaves the deed undone. A small test is open to anyone tonight. Take a few verses long known by heart and recite them slowly, as if hearing them for the first time.",
            "bn": "দ্বিতীয় দাবিটাও একটা আয়না। চাইলেই পারি বলে যা যা ভাবি, তার কতটুকু আমি কখনো চেষ্টা করে দেখেছি? যে নামাজের জন্য উঠতে পারতাম, যে অভ্যাস ছাড়তে পারতাম, যে সূরা শিখতে পারতাম। চাইলেই পারতাম, এ কথায় নিজের সম্পর্কে ধারণাটা অক্ষত থাকে, কাজটা পড়ে থাকে। ছোট একটা পরীক্ষা আজ রাতেই করা যায়। বহুদিনের মুখস্থ কয়েকটি আয়াত নিন, ধীরে ধীরে পড়ুন, যেন এই প্রথম শুনছেন।"
          }
        ]
      }
    ]
  },
  "8:32": {
    "sections": [
      {
        "h": {
          "en": "After the Plot and the Boast",
          "bn": "ষড়যন্ত্র আর বড়াইয়ের পর"
        },
        "p": [
          {
            "en": "Al-Anfal pauses in its account of Badr to recall what Quraysh said and did against the Messenger in Makkah. 8:30 remembers the night they plotted to confine him, kill him or drive him out. 8:31 records their answer when the verses were recited: we have heard; if we wished we could say the like of this; it is nothing but the tales of the ancients. 8:32 goes a step further. Having called the message borrowed, they now ask Allah to destroy them if it is true.",
            "bn": "বদরের বিবরণের মাঝখানে সূরা আনফাল একটু থেমে মনে করিয়ে দেয়, মক্কায় কুরাইশ রসূল ﷺ-এর বিরুদ্ধে কী বলেছিল আর কী করেছিল। ৮:৩০ মনে করায় সেই রাতের কথা, যখন তারা তাঁকে বন্দী করার, হত্যা করার কিংবা দেশছাড়া করার ষড়যন্ত্র করেছিল। ৮:৩১ জানায়, আয়াত শুনে তারা কী বলত: শুনলাম তো, চাইলে আমরাও এমন বলতে পারি, এ তো আগের লোকদের কেচ্ছা ছাড়া কিছু নয়। ৮:৩২ আরও এক ধাপ এগোয়। বার্তাটাকে ধার করা বলে উড়িয়ে দেওয়ার পর এবার তারা আল্লাহকেই বলে, এটা সত্য হলে আমাদের ধ্বংস করে দাও।"
          },
          {
            "en": "At-Tabari reads the opening wa-idh as a command to remember, and he spells out what is to be remembered. Remember also, O Muhammad, he paraphrases, what befell those who said this, when I plotted against them and brought them a painful punishment; and that punishment, he adds, was their being killed by the sword on the day of Badr. His reading ties the verse back to 8:30, where they plan and Allah plans, and sets the stones they asked for against what actually came to them.",
            "bn": "তাবারী শুরুর ওয়া ইয শব্দকে স্মরণ করার নির্দেশ হিসেবে পড়েন, আর কী স্মরণ করতে হবে তা খুলে বলেন। তাঁর ব্যাখ্যায় কথাটা এমন: হে মুহাম্মাদ, এটাও স্মরণ কর, যারা এ কথা বলেছিল তাদের কী দশা হয়েছিল, যখন আমি তাদের বিরুদ্ধে কৌশল করলাম আর তাদের উপর যন্ত্রণাদায়ক শাস্তি আনলাম। তিনি যোগ করেন, সেই শাস্তি ছিল বদরের দিন তরবারির আঘাতে তাদের নিহত হওয়া। এ পাঠ আয়াতটিকে ৮:৩০-এর সঙ্গে জুড়ে দেয়, যেখানে তারা কৌশল করে আর আল্লাহও কৌশল করেন। যে পাথর তারা চেয়েছিল, তার পাশে রাখা হয় আসলে যা তাদের উপর নেমেছিল।"
          },
          {
            "en": "Ibn Ishaq, quoted by at-Tabari, names the mood behind it: Allah then mentioned the ghirra of Quraysh and their seeking a verdict against themselves. The editor's note glosses ghirra as being deceived by their own standing and heedless of the truth. In Ibn Ishaq's gloss, this is what Muhammad brought. The Muyassar keeps the speakers general, the idolaters of the Prophet's own people, calling on Allah. Both take the sentence as more than a heckle. It was addressed upward, to Allah by name, and that is worth stopping on.",
            "bn": "তাবারী ইবন ইসহাকের যে উক্তি এনেছেন, তাতে এর পেছনের মনোভাবটা ধরা পড়ে: এরপর আল্লাহ কুরাইশের গিররা আর নিজেদের বিরুদ্ধে ফয়সালা চেয়ে বসার কথা উল্লেখ করলেন। সম্পাদকের টীকায় গিররার অর্থ: নিজেদের অবস্থান নিয়ে ধোঁকায় পড়া আর সত্য সম্পর্কে গাফিল থাকা। ইবন ইসহাকের ব্যাখ্যায় 'এটা' মানে মুহাম্মাদ ﷺ যা নিয়ে এসেছেন। মুয়াসসার বক্তাদের পরিচয় সাধারণ রাখে: নবী ﷺ-এর নিজের কওমের মুশরিকরা, যারা আল্লাহকে ডেকে এ কথা বলেছিল। দুই ব্যাখ্যাই বাক্যটিকে নিছক টিটকারির চেয়ে বেশি কিছু ধরে। কথাটা বলা হয়েছিল উপরের দিকে, নাম ধরে আল্লাহকে, আর সেখানেই থেমে ভাবার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Huwa, Haqq and Amtir",
          "bn": "হুয়া, হাক্ক আর আমতির"
        },
        "p": [
          {
            "en": "The sentence is worded at full strength. In in kana hadha huwa al-haqqa, the pronoun huwa stands between this and the truth, and al-Qurtubi explains it as the pronoun of separation, with al-haqq in the accusative as the predicate of kana. At-Tabari records the grammarians' argument over it. Some Basrans held that huwa is added for emphasis, the way ma can be added; some Kufans insisted it enters only for a real meaning, as when someone says Zayd is standing and you reply, no, it is Amr who is standing.",
            "bn": "বাক্যটি বলা হয়েছে সর্বোচ্চ জোর দিয়ে। ইন কানা হাযা হুয়াল হাক্কা অংশে 'এটা' আর 'সত্য'-এর মাঝখানে বসেছে সর্বনাম হুয়া। কুরতুবী একে বলেন পার্থক্যকারী সর্বনাম, আর আল-হাক্ক শব্দে যবর, কারণ সেটি কানা-র খবর। এ নিয়ে ব্যাকরণবিদদের বিতর্ক তাবারী লিপিবদ্ধ করেছেন। বসরার কেউ কেউ বলতেন, মা যেমন বাড়তি বসে, হুয়াও তেমনি জোর দেওয়ার জন্য বাড়তি এসেছে। কুফার কেউ কেউ জোর দিয়ে বলতেন, প্রকৃত কোনো অর্থ ছাড়া এটি বাক্যে ঢোকে না। যেমন কেউ বলল, যায়দ দাঁড়িয়ে আছে, আর আপনি জবাব দিলেন, না, দাঁড়িয়ে আছে তো আমর।"
          },
          {
            "en": "Either way, the condition is pressed hard: if this, and nothing else, is the truth from You. At-Tabari adds that the tribe of Tamim would put al-haqq in the nominative here, and al-Qurtubi agrees the grammar allows it. But he quotes az-Zajjaj, who knew of no one who recited it that way and said that recitation is a sunnah, read only in an approved reading. The verse stands as it has always been recited, with the emphasis intact.",
            "bn": "যেভাবেই পড়া হোক, শর্তটা খুব চেপে বলা: এটাই যদি, আর কিছু নয়, তোমার কাছ থেকে আসা সত্য হয়। তাবারী যোগ করেন, বনু তামীম এখানে আল-হাক্ক শব্দে পেশ দিয়ে পড়ত, আর কুরতুবীও মানেন যে ব্যাকরণে তা চলে। তবে তিনি যাজ্জাজের কথা আনেন, যিনি এভাবে কাউকে তিলাওয়াত করতে শোনেননি। যাজ্জাজের মতে কিরাআত হলো সুন্নাহ, অনুমোদিত কিরাআত ছাড়া অন্যভাবে পড়া যায় না। আয়াতটি যেমন বরাবর পড়া হয়েছে, জোরটুকু নিয়ে তেমনই আছে।"
          },
          {
            "en": "Then fa-amtir, rain down. Al-Qurtubi reports from Abu Ubayda that amtara is said of punishment and matara of mercy, so the very verb they chose names what they were asking for. Stones from the sky, in al-Baghawi and in Ibn Ishaq, means as You rained them on the people of Lut, the scene 11:82 describes; a painful punishment means some of what You punished the earlier nations with.",
            "bn": "এরপর ফা-আমতির, বর্ষণ কর। কুরতুবী আবু উবায়দা থেকে বর্ণনা করেন, আমতারা শব্দ বলা হয় শাস্তির বেলায়, আর মাতারা রহমতের বেলায়। অর্থাৎ যে ক্রিয়াটি তারা বেছে নিল, সেটাই বলে দেয় তারা কী চাইছিল। আকাশ থেকে পাথর মানে, বাগাভী ও ইবন ইসহাকের ভাষায়, যেমন তুমি লূত (আঃ)-এর কওমের উপর বর্ষণ করেছিলে, যে দৃশ্য ১১:৮২ বর্ণনা করে। আর যন্ত্রণাদায়ক শাস্তি মানে, আগের জাতিগুলোকে যেসব শাস্তি দিয়েছিলে তার কোনো একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Names for the Speaker",
          "bn": "বক্তা কে, তিন উত্তর"
        },
        "p": [
          {
            "en": "Who said it is a real disagreement, and al-Qurtubi states it as such. Mujahid and Ibn Jubayr name an-Nadr ibn al-Harith; Anas ibn Malik (RA) names Abu Jahl, a report al-Qurtubi says al-Bukhari and Muslim relate. At-Tabari carries only the an-Nadr side: from Sa'id ibn Jubayr, from Mujahid in several chains, from as-Suddi, and from Ata, who calls him a man of Banu Abd ad-Dar. Ibn Kathir gives Anas first, then Ibn Abbas (RA) through al-A'mash from an unnamed man, naming an-Nadr and adding that 70:1 came down about him.",
            "bn": "কথাটা কে বলেছিল, তা নিয়ে সত্যিকারের মতভেদ আছে, আর কুরতুবী একে মতভেদ হিসেবেই তুলে ধরেন। মুজাহিদ ও ইবন জুবায়রের মতে বক্তা নাযর ইবনুল হারিস। আনাস ইবন মালিক (রাঃ) বলেন, বক্তা আবু জাহল, আর কুরতুবী জানান, এ বর্ণনা বুখারী ও মুসলিম এনেছেন। তাবারী কেবল নাযরের পক্ষের বর্ণনাগুলো আনেন: সাঈদ ইবন জুবায়র থেকে, একাধিক সনদে মুজাহিদ থেকে, সুদ্দী থেকে, আর আতা থেকে, যিনি তাকে বনু আবদুদ দারের এক লোক বলে চেনান। ইবন কাসীর আগে আনাস (রাঃ)-এর বর্ণনা দেন। তারপর আ'মাশ থেকে, তিনি এক অনামা ব্যক্তি থেকে, ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন: বক্তা নাযর, আর তার ব্যাপারেই ৭০:১ নাযিল হয়।"
          },
          {
            "en": "Al-Baghawi opens with an-Nadr and closes with Anas, and between them sets a scene from Ibn Abbas. When the Messenger told the stories of past generations, an-Nadr answered with the words of 8:31. Uthman ibn Maz'un (RA) told him to fear Allah, for Muhammad speaks the truth. So do I, said an-Nadr. I too say there is no god but Allah, he went on, but these are the daughters of Allah, meaning the idols. Then he said: O Allah, if this is the truth from You. At-Tabari, Ibn Kathir and al-Baghawi all carry Ata's remark that more than ten verses came down about him.",
            "bn": "বাগাভী শুরু করেন নাযরকে দিয়ে, শেষ করেন আনাস (রাঃ)-এর বর্ণনায়। মাঝখানে ইবন আব্বাস (রাঃ) থেকে একটা দৃশ্য তুলে ধরেন। রসূল ﷺ যখন আগের প্রজন্মগুলোর কাহিনি শোনালেন, নাযর জবাব দিল ৮:৩১-এর সেই কথাগুলো দিয়ে। উসমান ইবনে মাযউন (রাঃ) তাকে বললেন, আল্লাহকে ভয় কর, মুহাম্মাদ ﷺ সত্য বলেন। নাযর বলল, আমিও সত্য বলি। উসমান (রাঃ) বললেন, মুহাম্মাদ ﷺ বলেন আল্লাহ ছাড়া কোনো ইলাহ নেই। নাযর বলল, আমিও তা বলি, তবে এরা আল্লাহর কন্যা, অর্থাৎ মূর্তিগুলো। তারপরই সে বলল: হে আল্লাহ, এটা যদি তোমার কাছ থেকে আসা সত্য হয়। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই আতার মন্তব্য এনেছেন: তার ব্যাপারে দশটির বেশি আয়াত নাযিল হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Anas's Report in al-Bukhari",
          "bn": "বুখারীতে আনাস (রাঃ)-এর বর্ণনা"
        },
        "p": [
          {
            "en": "The report the commentators trace to al-Bukhari is Anas's, and his wording reads in full: Narrated Anas bin Malik: Abu Jahl said, 'O Allah! If this (Qur'an) is indeed the Truth from You, then rain down on us a shower of stones from the sky or bring on us a painful torment.' So Allah revealed: 'But Allah would not punish them while you were amongst them, nor He will punish them while they seek (Allah's) forgiveness...' (8:33) 'And why Allah should not punish them while they turn away (men) from Al-Masjid-al-Haram (the Sacred Mosque of Mecca)...' (8:33 and 8:34)",
            "bn": "তাফসীরকারেরা যে বর্ণনাটি বুখারী পর্যন্ত পৌঁছে দেন, সেটি আনাস (রাঃ)-এর। বুখারীর ভাষ্য পুরোটা এই: আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত, আবু জাহল বলেছিল, 'হে আল্লাহ, এটা (কুরআন) যদি সত্যিই তোমার কাছ থেকে আসা সত্য হয়, তবে আকাশ থেকে আমাদের উপর পাথর বর্ষণ কর, অথবা আমাদের উপর যন্ত্রণাদায়ক শাস্তি নিয়ে এসো।' তখন আল্লাহ নাযিল করলেন: 'কিন্তু তুমি তাদের মাঝে থাকা অবস্থায় আল্লাহ তাদের শাস্তি দেবেন না, আর তারা ক্ষমা চাইতে থাকা অবস্থায়ও আল্লাহ তাদের শাস্তি দেবেন না...' (৮:৩৩) 'আর আল্লাহ তাদের শাস্তি দেবেন না কেন, যখন তারা (মানুষকে) মাসজিদুল হারাম থেকে বাধা দেয়...' (৮:৩৩ ও ৮:৩৪)"
          },
          {
            "en": "It is number 4648 in the Dar-us-Salam numbering, and al-Bukhari placed it in his Sahih; that is the grading it carries. Muslim records the same report as 2796, through Ubaydullah ibn Mu'adh from his father from Shu'ba, the chain Ibn Kathir also traces. The report names one speaker and the verse revealed in reply. The an-Nadr reports name another, and al-Qurtubi, Ibn Kathir and al-Baghawi keep both on the page without striking either out. The verb qalu, they said, is plural, and none of them reconciles the names. This article leaves the matter there.",
            "bn": "দারুস সালাম নম্বরে এটি ৪৬৪৮, আর বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। এর মান সেটুকুই। মুসলিমও একই বর্ণনা এনেছেন, নম্বর ২৭৯৬, উবায়দুল্লাহ ইবন মুআয থেকে, তিনি তাঁর পিতা থেকে, তিনি শু'বা থেকে। ইবন কাসীরও এই সনদই উল্লেখ করেন। বর্ণনাটি একজন বক্তার নাম বলে, আর জবাবে নাযিল হওয়া আয়াতের কথা বলে। নাযরের বর্ণনাগুলো বলে আরেকজনের নাম। কুরতুবী, ইবন কাসীর ও বাগাভী দুটোকেই পাতায় রেখেছেন, কোনোটাই বাতিল করেননি। ক্রিয়াপদ কালূ, তারা বলল, বহুবচনে, আর তাঁদের কেউই নামগুলোর মধ্যে সমন্বয় করেননি। এ লেখাও বিষয়টা সেখানেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Should Have Said",
          "bn": "যা তাদের বলা উচিত ছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir calls the sentence a mark of their great ignorance, insolence and denial, and something they were faulted for. Then he writes the prayer they ought to have made: O Allah, if this is the truth from You, guide us to it and grant us success in following it. Instead, he says, they sought a verdict against themselves and hurried the punishment on. As-Sa'di reaches the same alternative. They spoke, he writes, from certainty in their falsehood and ignorance of what speech is fitting; guide us to it would have been better for them and more covering of their wrong.",
            "bn": "ইবন কাসীর বলেন, এ কথা তাদের প্রবল অজ্ঞতা, ঔদ্ধত্য আর অস্বীকারের চিহ্ন, এবং এর জন্যই তাদের দোষ ধরা হয়েছে। তারপর তিনি সেই দোয়াটা লিখে দেন, যা তাদের করা উচিত ছিল: হে আল্লাহ, এটা যদি তোমার কাছ থেকে আসা সত্য হয়, তবে আমাদের এর পথ দেখাও আর এটা মেনে চলার তাওফীক দাও। কিন্তু তারা উল্টো নিজেদের বিরুদ্ধে ফয়সালা চেয়ে বসল, শাস্তিকে তাড়াতাড়ি ডেকে আনল। সা'দীও একই বিকল্পে পৌঁছান। তাঁর মতে তারা কথাটা বলেছিল নিজেদের বাতিল মতের উপর পাকা বিশ্বাস থেকে, আর কোন কথা বলা মানায় সে বিষয়ে অজ্ঞতা থেকে। 'আমাদের এর পথ দেখাও' বললে সেটা তাদের জন্য ভালো হতো, তাদের জুলুমকেও বেশি ঢেকে রাখত।"
          },
          {
            "en": "Al-Qurtubi allows two motives: a doubt lodged in their chests, or obstinacy, meant to make people think they acted on clear sight. He also relates, without a chain, an exchange in which the guidance point is made by a Jewish man to Ibn Abbas: you are of the people who said this; could they not have said, guide us to it? These are a people who are ignorant. Ibn Abbas answered by recalling those whose feet were still wet from the sea when they asked Musa (AS) for a god like the idolaters' gods, and the man fell silent.",
            "bn": "কুরতুবী দুটি সম্ভাব্য কারণ মেনে নেন: হয় তাদের মনে কোনো সংশয় বাসা বেঁধেছিল, নয়তো এটা ছিল জেদ, যাতে লোকে ভাবে তারা চোখ খুলেই চলছে। তিনি সনদ ছাড়া একটা কথোপকথনও বর্ণনা করেন, যেখানে পথ দেখানোর কথাটা তোলে এক ইহুদি লোক, ইবন আব্বাস (রাঃ)-এর সামনে। সে বলল, তুমি তো সেই কওমের লোক, যারা এ কথা বলেছিল। তারা কি বলতে পারত না, আমাদের এর পথ দেখাও? এরা তো অজ্ঞ লোক। ইবন আব্বাস (রাঃ) জবাবে মনে করিয়ে দিলেন তাদের কথা, যাদের পা সমুদ্রের পানি থেকে তখনো শুকায়নি, অথচ তারা মূসা (আঃ)-এর কাছে মুশরিকদের দেবতার মতো একটা দেবতা চেয়ে বসেছিল। লোকটি তখন চুপ হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Older Peoples, Same Request",
          "bn": "পুরোনো জাতি, একই আবদার"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse among others in which people hurried a punishment upon themselves: 29:53, those who ask the Messenger to hasten the torment; 38:16, our Lord, hasten our share to us before the Day of Account; 70:1 to 70:3, a questioner who asked for a punishment bound to fall. The ignorant among earlier nations said the same, he notes, and cites the people of Shu'ayb (AS) in 26:187: cause a piece of the sky to fall on us, if you are of the truthful.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন সেই আয়াতগুলোর পাশে, যেখানে মানুষ নিজের উপর শাস্তি তাড়াতাড়ি ডেকে আনতে চেয়েছে। ২৯:৫৩-তে তারা রসূল ﷺ-কে শাস্তি দ্রুত আনতে বলে। ৩৮:১৬-তে তারা বলে, হে আমাদের রব, হিসাবের দিনের আগেই আমাদের ভাগটা দ্রুত দিয়ে দাও। ৭০:১ থেকে ৭০:৩ শুরু হয় এক প্রশ্নকারীকে দিয়ে, যে এমন শাস্তি চেয়েছিল যা আসবেই। ইবন কাসীর বলেন, আগের জাতিগুলোর অজ্ঞরাও এমন বলত। উদাহরণ দেন শুআইব (আঃ)-এর কওমের, ২৬:১৮৭-তে: তুমি সত্যবাদী হলে আকাশের একটা টুকরো আমাদের উপর ফেলে দাও।"
          },
          {
            "en": "The word Ibn Kathir and Ibn Ishaq both use for what Quraysh did here is istiftah, seeking a verdict, and it is the verb of 8:19: if you sought a decision, the decision has come to you. There the request is answered by its outcome. Here the answer comes first, in the very next verse, and it is a statement of restraint. The same people who asked for stones are told why the stones were not falling.",
            "bn": "এখানে কুরাইশ যা করেছিল, ইবন কাসীর ও ইবন ইসহাক দুজনেই তাকে বলেছেন ইস্তিফতাহ, অর্থাৎ ফয়সালা চাওয়া। ৮:১৯ আয়াতেও এই ক্রিয়া: তোমরা যদি ফয়সালা চেয়ে থাক, তবে ফয়সালা তো তোমাদের কাছে এসে গেছে। সেখানে চাওয়ার জবাব দেয় তার পরিণাম। এখানে জবাব আসে আগে, ঠিক পরের আয়াতেই, আর সে জবাব সংযমের ঘোষণা। যারা পাথর চেয়েছিল, তাদেরই জানিয়ে দেওয়া হয় পাথর কেন পড়ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Stones Did Not Fall",
          "bn": "পাথর কেন পড়েনি"
        },
        "p": [
          {
            "en": "8:33 replies: Allah would not punish them while you are among them, and Allah would not punish them while they seek forgiveness. It is the verse the Bukhari report says came down in answer. Ibn Kathir, on 8:33, carries from Ibn Abbas through Ibn Abi Hatim that they had two safeguards, the Prophet and their seeking forgiveness: the Prophet went, and seeking forgiveness remained. Qatada, in at-Tabari and Ibn Kathir, says the foolish and ignorant of this community said it, and Allah turned back to them with His kindness and mercy.",
            "bn": "৮:৩৩ জবাব দেয়: তুমি তাদের মাঝে থাকা অবস্থায় আল্লাহ তাদের শাস্তি দেবেন না, আর তারা ক্ষমা চাইতে থাকলেও আল্লাহ তাদের শাস্তি দেবেন না। বুখারীর বর্ণনা অনুযায়ী এ আয়াতই জবাব হিসেবে নাযিল হয়েছিল। ইবন কাসীর ৮:৩৩-এর আলোচনায় ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: তাদের দুটি নিরাপত্তা ছিল, নবী ﷺ আর তাদের ইস্তিগফার। নবী ﷺ চলে গেলেন, ইস্তিগফার রয়ে গেল। তাবারী ও ইবন কাসীর দুজনেই কাতাদার কথা আনেন: এ কথা বলেছিল এই উম্মতের নির্বোধ আর অজ্ঞরা, তবু আল্লাহ নিজের অনুগ্রহ আর রহমত নিয়ে তাদের দিকে ফিরে এলেন।"
          },
          {
            "en": "What came later came in another form. At-Tabari names it as their killing by the sword at Badr, and al-Qurtubi says what they asked for befell them that day; al-Baghawi has Sa'id ibn Jubayr say an-Nadr was among three men of Quraysh the Messenger had put to death as captives there. This needs saying plainly: the verse describes particular men of Makkah who dared Allah, and what befell some of them in a war long past. It licenses nothing against any living person or community, and Ibn Abbas's retort in al-Qurtubi's report singles out no people either; its point is only that no community has been spared such a moment.",
            "bn": "যা পরে এসেছিল, তা এসেছিল অন্য রূপে। তাবারী বলেন, সেটা ছিল বদরে তরবারির আঘাতে তাদের নিহত হওয়া। কুরতুবী বলেন, তারা যা চেয়েছিল, বদরের দিন তা-ই তাদের উপর নেমে আসে। বাগাভী সাঈদ ইবন জুবায়রের বর্ণনা আনেন: বদরে রসূল ﷺ কুরাইশের যে তিনজনকে বন্দী অবস্থায় মৃত্যুদণ্ড দিয়েছিলেন, নাযর তাদের একজন। কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার নির্দিষ্ট কিছু লোকের কথা বলে, যারা আল্লাহকে চ্যালেঞ্জ ছুড়েছিল, আর বহু আগের এক যুদ্ধে তাদের কয়েকজনের কী পরিণতি হয়েছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ)-এর জবাবও কোনো জাতিকে আলাদা করে চিহ্নিত করে না। তার কথা শুধু এটুকু: এমন অজ্ঞতার মুহূর্ত কোনো সম্প্রদায়ই এড়াতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Guide Us to It Instead",
          "bn": "বরং বলুন, পথ দেখাও"
        },
        "p": [
          {
            "en": "The verse offers a test for the moment something claiming to be true is put before you and accepting it would cost. If this is the truth: anyone can say that much. What follows them decides. Quraysh followed them with rain down stones, a condition built so that only ruin could answer it. Ibn Kathir and as-Sa'di follow them with guide us to it, which leaves room for having been wrong and asks to be shown.",
            "bn": "কোনো কিছু সত্য বলে দাবি নিয়ে সামনে এলে, আর তা মেনে নিলে কিছু ছাড়তে হলে, সেই মুহূর্তের জন্য আয়াতটি একটা পরীক্ষা রেখে যায়। 'এটা যদি সত্য হয়' কথাটা যে কেউ বলতে পারে। আসল ফয়সালা হয় এরপর কী বলা হলো তা দিয়ে। কুরাইশ এর পরে বলেছিল, পাথর বর্ষণ কর। শর্তটা এমনভাবে বাঁধা যে ধ্বংস ছাড়া কিছুই তার জবাব হতে পারত না। ইবন কাসীর ও সা'দী এর পরে বসান, আমাদের এর পথ দেখাও। এতে নিজের ভুল থাকার জায়গা থাকে, আর দেখিয়ে দেওয়ার আবেদন থাকে।"
          },
          {
            "en": "The supplication is already written, in Ibn Kathir's phrasing of what they should have said: O Allah, if this is the truth from You, guide us to it and grant us success in following it. It is his sentence, not a narrated du'a, and it can be said as your own over any question you are tempted to settle by force of certainty. The Qur'an's own prayer for the same thing is said in every rak'ah: guide us to the straight path, at 1:6.",
            "bn": "দোয়াটা লেখাই আছে, ইবন কাসীরের ভাষায়, যা তাদের বলা উচিত ছিল: হে আল্লাহ, এটা যদি তোমার কাছ থেকে আসা সত্য হয়, তবে আমাদের এর পথ দেখাও আর এটা মেনে চলার তাওফীক দাও। এটা তাঁর গড়া বাক্য, কোনো বর্ণিত দোয়া নয়। যে প্রশ্নের মীমাংসা শুধু নিজের নিশ্চয়তার জোরে করে ফেলতে ইচ্ছে করে, সেখানে আপনি এটা নিজের দোয়া হিসেবে পড়তে পারেন। একই জিনিসের জন্য কুরআনের নিজের দোয়া পড়া হয় প্রতি রাকআতে, ১:৬ আয়াতে: আমাদের সরল পথ দেখাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Certainty",
          "bn": "নিজের নিশ্চয়তা নিয়ে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "Which truth have I been holding at arm's length, and what exactly would accepting it cost me? If I said my condition for it aloud, would the sentence end in guide me to it, or in something closer to prove it? When I argue about faith, or about anything I care for, how much of my certainty is for the people watching, and how much of it would survive if no one were?",
            "bn": "কোন সত্যকে আমি এতদিন দূরে ঠেলে রেখেছি, আর সেটা মেনে নিলে ঠিক কী হারাতে হবে? সেটা মানার জন্য আমার শর্তটা যদি জোরে বলি, বাক্যটা কি শেষ হবে 'আমাকে এর পথ দেখাও' দিয়ে, নাকি 'পারলে প্রমাণ কর' ধরনের কিছু দিয়ে? ঈমান নিয়ে, বা প্রিয় কোনো বিষয় নিয়ে তর্ক করার সময় আমার নিশ্চয়তার কতটা থাকে আশপাশের লোকদের দেখানোর জন্য? কেউ না দেখলে তার কতটুকু টিকে থাকত?"
          },
          {
            "en": "And the question the next verse raises: whose presence, and whose seeking of forgiveness, has been standing between me and the consequences of things I have said? If I cannot answer, Ibn Abbas's remark points to a start, the safeguard that did not leave: asking forgiveness, today, for the sentences I would not want taken at their word.",
            "bn": "আর পরের আয়াত যে প্রশ্ন তোলে: কার উপস্থিতি আর কার ইস্তিগফার এতদিন আমার আর আমার বলা কথার পরিণামের মাঝখানে দাঁড়িয়ে ছিল? উত্তর না জানলে ইবন আব্বাস (রাঃ)-এর কথাটা একটা শুরু দেখায়, সেই নিরাপত্তা যা চলে যায়নি। যেসব কথা হুবহু কবুল হয়ে যাক তা আমি চাই না, সেগুলোর জন্য আজই ইস্তিগফার করা।"
          }
        ]
      }
    ]
  },
  "8:34": {
    "sections": [
      {
        "h": {
          "en": "Two Shields, Then a Question",
          "bn": "দুটি ঢালের পর একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa ma lahum alla yu'adhdhibahumu Allah: and what do they have, that Allah should not punish them? The verse follows 8:33 directly, which named two things holding punishment back from Makka: the Prophet ﷺ being among them, and forgiveness being sought. Al-Qurtubi and al-Baghawi both gloss the opening as \"what prevents them from being punished?\" As-Sa'di calls 8:33 a barrier standing in front of a punishment whose causes were already in place. This verse then asks what else could keep it from them, when they had done what makes it due.",
            "bn": "ওয়া মা লাহুম আল্লা ইউআযযিবাহুমুল্লাহ: আল্লাহ তাদের শাস্তি দেবেন না, এর পক্ষে তাদের কাছে কী আছে? আয়াতটি এসেছে ৮:৩৩-এর ঠিক পরে। সেখানে দুটি জিনিসের কথা ছিল, যা মক্কার উপর থেকে শাস্তি ঠেকিয়ে রেখেছিল: তাদের মাঝে নবী ﷺ-এর থাকা, আর ইস্তিগফার। কুরতুবী ও বাগাভী দুজনেই শুরুর অংশের ব্যাখ্যা দেন এভাবে: শাস্তি পাওয়া থেকে তাদের কী আটকাবে? সা'দীর ভাষায় ৮:৩৩ ছিল একটা বাধা, আর শাস্তির কারণগুলো তখন আগেই জমে গিয়েছিল। এবার এ আয়াত জানতে চায়, শাস্তি পাওনা হওয়ার মতো কাজ যখন তারা করেই ফেলেছে, তখন আর কী তাদের বাঁচাবে।"
          },
          {
            "en": "The small word alla drew a grammarians' dispute. Al-Qurtubi names al-Akhfash, who took an, \"that\", as redundant, and gives an-Nahhas's reply that the verb would then not be in the subjunctive; at-Tabari reports both positions without names. The Muyassar puts the whole as a plain question: how would they not deserve Allah's punishment? The verse answers with what they did, not with who they were.",
            "bn": "ছোট্ট শব্দ আল্লা নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ হয়েছে। কুরতুবী জানান, আখফাশ আন (অর্থাৎ 'যে') শব্দটিকে অতিরিক্ত ধরেছেন। সঙ্গে আনেন নাহহাসের জবাব: তা-ই হলে ক্রিয়াটি এই রূপে আসত না। তাবারী নাম ছাড়াই দুই পক্ষের মত উল্লেখ করেন। মুয়াসসার পুরো কথাটাকে সহজ প্রশ্নে বলে: তারা আল্লাহর শাস্তির যোগ্য হবে না কেন? আয়াত জবাব দেয় তাদের কাজ দিয়ে, তাদের পরিচয় দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Back From the House",
          "bn": "ঘরের পথ থেকে ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Wa hum yasudduna 'an al-masjid al-haram: while they bar people from the Sacred Mosque. The commentators say who was barred. Al-Baghawi: they kept the believers from circling the House. The Muyassar: they kept Allah's friends, the believers, from tawaf at the Ka'ba and from prayer in the Sacred Mosque. Ibn Kathir: the mosque at Bakka, from which they barred the believers, its own people, from praying and circling. As-Sa'di singles out their barring of the Prophet ﷺ and his Companions, who had more right to it than they did.",
            "bn": "ওয়া হুম ইয়াসুদ্দূনা আনিল মাসজিদিল হারাম: অথচ তারা মানুষকে মাসজিদুল হারাম থেকে আটকাচ্ছে। কাকে আটকানো হয়েছিল, তাফসীরকারেরা তা বলে দেন। বাগাভী বলেন, তারা মুমিনদের বাইতুল্লাহর তাওয়াফ করতে দিত না। মুয়াসসারের ভাষায়, আল্লাহর বন্ধু মুমিনদের তারা কাবার তাওয়াফ আর মাসজিদুল হারামে নামায থেকে বাধা দিত। ইবন কাসীর বলেন, এ সেই মসজিদ যা বাক্কায়। এর আসল লোক মুমিনরা, অথচ তাদেরই সেখানে নামায আর তাওয়াফ থেকে আটকানো হতো। সা'দী বিশেষ করে উল্লেখ করেন নবী ﷺ ও তাঁর সাহাবীদের আটকানোর কথা। মসজিদের উপর তাঁদের হক ছিল এদের চেয়ে বেশি।"
          },
          {
            "en": "When did the barring happen? Al-Baghawi reads the verse as meaning after the Prophet ﷺ had left them. Ma'arif al-Qur'an sees a reference to al-Hudaybiyya in the sixth year of the Hijra, when the Prophet ﷺ came with his Companions to perform 'umra and was made to turn back. Ibn Kathir, explaining how 8:33 held punishment back, cites the Hudaybiyya verse itself, 48:25, for the hidden believers in Makka on whose account a punishment was held off. The verse names the act and leaves the dates to its readers.",
            "bn": "আটকানোর ঘটনাটা কখন? বাগাভী আয়াতটিকে পড়েন এভাবে: নবী ﷺ তাদের ছেড়ে চলে যাওয়ার পরের কথা। মাআরিফুল কুরআন এখানে দেখে হুদায়বিয়ার ইঙ্গিত। হিজরতের ষষ্ঠ বছরে নবী ﷺ সাহাবীদের নিয়ে উমরা করতে এসেছিলেন, আর তাঁকে ফিরে যেতে বাধ্য করা হয়েছিল। ৮:৩৩ কীভাবে শাস্তি ঠেকিয়ে রেখেছিল, তা বোঝাতে ইবন কাসীর হুদায়বিয়ার আয়াতটিই উদ্ধৃত করেন, ৪৮:২৫। সেখানে মক্কায় লুকিয়ে থাকা মুমিনদের কথা আছে, যাদের খাতিরে শাস্তি ঠেকিয়ে রাখা হয়েছিল। আয়াত কাজটার নাম বলে দেয়, তারিখের প্রশ্ন পাঠকের হাতে ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Pleas Held It Off",
          "bn": "কার ইস্তিগফারে শাস্তি থেমে ছিল"
        },
        "p": [
          {
            "en": "If 8:33 says Allah would not punish them while they seek forgiveness, how can 8:34 ask why He should not? Ibn Kathir's own account: they deserved punishment, but it was not sent while the Prophet ﷺ lived among them, for the blessing of his presence; once he left, Allah brought His force upon them at Badr, where their chiefs were killed and their nobles taken captive. On the forgiveness clause he reports Qatada, as-Suddi and others: they were not seeking it, and had they been, they would not have been punished; at-Tabari, he adds, chose this.",
            "bn": "৮:৩৩ বলছে, তারা ক্ষমা চাইতে থাকলে আল্লাহ তাদের শাস্তি দেবেন না। তাহলে ৮:৩৪ কীভাবে প্রশ্ন তোলে, কেন তিনি শাস্তি দেবেন না? ইবন কাসীরের নিজের ব্যাখ্যা এই: তারা শাস্তির যোগ্য ছিল, কিন্তু নবী ﷺ যতদিন তাদের মাঝে ছিলেন, তাঁর উপস্থিতির বরকতে শাস্তি আসেনি। তিনি চলে যাওয়ার পর আল্লাহ বদরের দিন তাদের উপর আঘাত হানলেন। তাদের নেতারা নিহত হলো, সম্ভ্রান্তরা বন্দী হলো। ক্ষমা চাওয়ার অংশটি নিয়ে তিনি কাতাদা, সুদ্দী ও অন্যদের মত আনেন: এরা ক্ষমা চাইত না, চাইলে শাস্তি পেত না। তিনি যোগ করেন, তাবারী এই মতটিই বেছে নিয়েছেন।"
          },
          {
            "en": "So whose seeking held it off? Ibn Kathir: the weak believers still among them, who did seek it. But for them, he says, a blow that cannot be turned back would have fallen, and he cites 48:25. He then gives, through at-Tabari's chain, a report from Ibn Abza: 8:33's first clause came down while the Prophet ﷺ was in Makka; its second after he left for Madina, when the believers who remained were seeking forgiveness; and when they too had left, 8:34 came down. Allah then permitted the conquest of Makka, and that, Ibn Abza says, was the punishment He had promised them.",
            "bn": "তাহলে কার ক্ষমা প্রার্থনা শাস্তি ঠেকিয়ে রেখেছিল? ইবন কাসীরের জবাব: তাদের মাঝে তখনো থেকে যাওয়া দুর্বল মুমিনরা, যারা সত্যিই ইস্তিগফার করতেন। তিনি বলেন, তারা না থাকলে এমন আঘাত নেমে আসত যা ফেরানো যায় না। এখানে তিনি ৪৮:২৫ উদ্ধৃত করেন। এরপর তাবারীর সনদে ইবন আবযার একটি বর্ণনা আনেন। নবী ﷺ মক্কায় থাকতে ৮:৩৩-এর প্রথম অংশ নাযিল হয়। তিনি মদীনায় চলে গেলে নাযিল হয় দ্বিতীয় অংশ, কারণ মক্কায় থেকে যাওয়া মুমিনরা তখন ক্ষমা চাইতেন। তারাও যখন বেরিয়ে গেলেন, তখন নাযিল হলো ৮:৩৪। এরপর আল্লাহ মক্কা বিজয়ের অনুমতি দিলেন। ইবন আবযা বলেন, এটাই সেই শাস্তি যার ওয়াদা তাদের দেওয়া হয়েছিল।"
          },
          {
            "en": "Ibn Kathir adds that something similar is narrated from Ibn 'Abbas, Abu Malik, ad-Dahhak and others. Ma'arif al-Qur'an agrees: it was put off first for the Prophet's sake and then for the weaker Muslims in Makka who kept asking forgiveness, and the delay was no proof that it was undeserved. The two accounts place the promised blow at different moments, Badr in Ibn Kathir's own words and the conquest of Makka in Ibn Abza's report, and the sources leave both standing.",
            "bn": "ইবন কাসীর যোগ করেন, ইবন আব্বাস (রাঃ), আবু মালিক, দাহহাক এবং আরও অনেকের কাছ থেকে এ ধরনের কথা বর্ণিত আছে। মাআরিফুল কুরআনও একই পথে চলে। প্রথমে নবী ﷺ-এর খাতিরে, পরে মক্কার দুর্বল মুসলিমদের খাতিরে শাস্তি পিছিয়ে দেওয়া হয়েছিল, যারা ক্ষমা চেয়ে যাচ্ছিলেন। তবে দেরি দেখে কেউ যেন না ভাবে যে তারা আর শাস্তির যোগ্য নয়। লক্ষ করার বিষয়, প্রতিশ্রুত আঘাত দুই বর্ণনায় দুই সময়ে পড়ে। ইবন কাসীরের নিজের কথায় তা বদর, আর ইবন আবযার বর্ণনায় মক্কা বিজয়। উৎসগুলো দুটোকেই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Repealed, Excepted, or Another Kind",
          "bn": "রহিত, ব্যতিক্রম, নাকি ভিন্ন শাস্তি"
        },
        "p": [
          {
            "en": "A second answer says the later verse replaced the earlier. Ibn Kathir reports that some held 8:34 abrogates the forgiveness clause of 8:33, on the reading that the seeking was the idolaters' own. Through at-Tabari's chain he cites 'Ikrima and al-Hasan al-Basri: the two clauses of 8:33 were abrogated by the verse after them, up to \"so taste the punishment\" in 8:35, and the Makkans were then fought in Makka, where hunger and hardship struck them. Al-Baghawi also gives al-Hasan's statement that the first verse is abrogated by this verse.",
            "bn": "দ্বিতীয় জবাব বলে, পরের আয়াত আগেরটির জায়গা নিয়েছে। ইবন কাসীর জানান, কারও কারও মতে ৮:৩৪ আয়াত ৮:৩৩-এর ক্ষমা চাওয়ার অংশটিকে রহিত করেছে। এ মত দাঁড়ায় এই পাঠের উপর যে ক্ষমা চাইত মুশরিকরা নিজেরাই। তাবারীর সনদে তিনি ইকরিমা ও হাসান বসরীর কথা আনেন: ৮:৩৩-এর দুটি অংশই রহিত হয়েছে পরের আয়াত দিয়ে, ৮:৩৫-এর 'অতএব শাস্তির স্বাদ নাও' পর্যন্ত। এরপর মক্কাতেই তাদের সঙ্গে লড়াই হয়, আর ক্ষুধা ও কষ্ট তাদের পেয়ে বসে। বাগাভীও হাসানের এই কথা উদ্ধৃত করেন যে প্রথম আয়াতটি এ আয়াত দিয়ে রহিত।"
          },
          {
            "en": "A third reading makes 8:34 an exception rather than a repeal. Ibn Kathir relays from Ibn Abi Hatim a report from Ibn 'Abbas: after saying Allah would not punish them while they seek forgiveness, He excepted the people of shirk with this verse. A fourth separates two kinds of punishment. Al-Baghawi gives two forms of it, each under \"it was said\": the first verse meant punishment that uproots a people, and this one the sword; or the first meant punishment in this world, and this one in the Hereafter.",
            "bn": "তৃতীয় পাঠে ৮:৩৪ রহিতকারী নয়, ব্যতিক্রম। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। ক্ষমা চাইলে শাস্তি না দেওয়ার কথা বলার পর আল্লাহ এ আয়াতে মুশরিকদের আলাদা করে বাদ দিলেন। চতুর্থ পাঠ দুই ধরনের শাস্তিকে আলাদা করে। বাগাভী এর দুটি রূপ আনেন, দুটোই 'বলা হয়েছে' বলে। একটি হলো, প্রথম আয়াতে বোঝানো হয়েছে গোটা জাতিকে নির্মূল করার শাস্তি, আর এ আয়াতে তলোয়ারের শাস্তি। অন্যটি হলো, প্রথমটি দুনিয়ার শাস্তি, আর এটি আখিরাতের।"
          },
          {
            "en": "Al-Qurtubi does not take up the dispute. He says they deserved punishment for the foul things they had done, but every term has its decree, and Allah punished them with the sword after the Prophet ﷺ had left; about that, he adds, 70:1 was revealed. Beyond at-Tabari's choice, which Ibn Kathir reports, none of the fetched texts closes the question, and the readings are left here side by side: the believers' seeking, the idolaters' failure to seek, repeal, exception, and two kinds of punishment.",
            "bn": "কুরতুবী এ বিতর্কে যান না। তিনি বলেন, যেসব জঘন্য কাজ তারা করেছিল, তার জন্য তারা শাস্তির যোগ্য ছিল। কিন্তু প্রতিটি মেয়াদের জন্য নির্ধারিত সময় লেখা আছে। নবী ﷺ চলে যাওয়ার পর আল্লাহ তলোয়ার দিয়ে তাদের শাস্তি দেন। তিনি যোগ করেন, এ নিয়েই ৭০:১ নাযিল হয়েছে। ইবন কাসীর তাবারীর পছন্দের কথা জানান, কিন্তু এর বাইরে আমাদের দেখা কোনো তাফসীর প্রশ্নটার চূড়ান্ত মীমাংসা করে না। তাই সবগুলো পাঠ এখানে পাশাপাশি রইল: মুমিনদের ইস্তিগফার, মুশরিকদের ইস্তিগফার না করা, রহিত হওয়া, ব্যতিক্রম, আর দুই ধরনের শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "His Guardians, or the House's",
          "bn": "আল্লাহর অভিভাবক, নাকি ঘরের"
        },
        "p": [
          {
            "en": "Wa ma kanu awliya'ahu: and they were not its guardians, or His. The Arabic pronoun can point either way. At-Tabari takes it to Allah: they were not the awliya' of Allah. The Muyassar reads it the same. Al-Baghawi reports al-Hasan: the idolaters used to say, \"We are the guardians of the Sacred Mosque,\" and Allah answered them with these words, meaning the guardians of the House. Ibn Kathir reads it of the Mosque too: they are not its people; its people are the Prophet ﷺ and his Companions.",
            "bn": "ওয়া মা কানূ আওলিয়াআহু: আর তারা তার অভিভাবক ছিল না। আরবি সর্বনামটি দুই দিকেই যেতে পারে: মসজিদের দিকে, অথবা আল্লাহর দিকে। তাবারী একে আল্লাহর দিকে ফেরান: তারা আল্লাহর আওলিয়া ছিল না। মুয়াসসারও তা-ই পড়ে। বাগাভী হাসানের কথা আনেন: মুশরিকরা বলত, 'আমরাই মাসজিদুল হারামের অভিভাবক।' আল্লাহ এ কথা দিয়ে তাদের জবাব দিলেন, অর্থাৎ তারা বাইতুল্লাহর অভিভাবক নয়। ইবন কাসীরও একে মসজিদের কথা হিসেবে পড়েন: তারা এর লোক নয়, এর লোক হলেন নবী ﷺ ও তাঁর সাহাবীরা।"
          },
          {
            "en": "As-Sa'di keeps both open: the pronoun may return to Allah, so that they were not His friends, or to the Sacred Mosque, so that they had no better right to it than others. Ma'arif al-Qur'an takes the Mosque, notes that some refer it to Allah, and draws a lesson from each. On the first, a custodian should be a practising Muslim and has no right to keep a Muslim out, outside particular cases of harm or desecration. On the second, whoever claims Allah's friendship while acting against the Shari'a and Sunnah is lying, and those who believe him are deceived.",
            "bn": "সা'দী দুটো পথই খোলা রাখেন। সর্বনামটি আল্লাহর দিকে ফিরতে পারে, তখন অর্থ দাঁড়ায় তারা আল্লাহর বন্ধু ছিল না। আবার মাসজিদুল হারামের দিকেও ফিরতে পারে, তখন অর্থ হবে অন্যদের চেয়ে এর উপর তাদের বেশি হক ছিল না। মাআরিফুল কুরআন মসজিদের দিকটা নেয়, তবে উল্লেখ করে যে কোনো কোনো মুফাসসির একে আল্লাহর দিকে ফেরান। দুই পাঠ থেকেই সে শিক্ষা টানে। প্রথম পাঠে, মসজিদের মুতাওয়াল্লী হবেন আমলদার মুসলিম, আর ক্ষতি বা অসম্মানের বিশেষ আশঙ্কা ছাড়া কোনো মুসলিমকে মসজিদে ঢুকতে বাধা দেওয়ার অধিকার তার নেই। দ্বিতীয় পাঠে, শরীয়ত ও সুন্নাহর বিপরীতে চলেও যে নিজেকে আল্লাহর ওলি দাবি করে, সে মিথ্যাবাদী, আর যারা তাকে ওলি মানে তারা প্রতারিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the God-Fearing",
          "bn": "মুত্তাকী কারা, নাম ধরে"
        },
        "p": [
          {
            "en": "In awliya'uhu illa al-muttaqun: its guardians are none but the God-fearing. At-Tabari defines them as those who fear Allah by carrying out His obligations and keeping away from disobeying Him, and the Muyassar uses the same words. Al-Baghawi: the believers who guard against shirk. As-Sa'di: those who believed in Allah and His Messenger, singled Allah out in tawhid and worship, and made their religion sincerely His. Each is a matter of belief and conduct; none mentions descent, residence or office.",
            "bn": "ইন আওলিয়াউহু ইল্লাল মুত্তাকূন: মুত্তাকীরা ছাড়া কেউ তার অভিভাবক নয়। তাবারী মুত্তাকীদের পরিচয় দেন এভাবে: যারা আল্লাহর ফরয আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করে। মুয়াসসারও হুবহু এ কথাই বলে। বাগাভীর ভাষায়, তারা সেই মুমিন যারা শিরক থেকে বেঁচে থাকে। সা'দী বলেন, যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে, তাওহীদ ও ইবাদতে আল্লাহকে একক মেনেছে, আর দ্বীনকে খাঁটিভাবে তাঁর জন্য করেছে। প্রতিটি সংজ্ঞাই আমল আর আকীদার কথা বলে। বংশ, বসবাস বা পদের কথা কোনোটিতে নেই।"
          },
          {
            "en": "Who is meant is read narrowly and widely. Ibn Kathir reports 'Urwa, as-Suddi and Ibn Ishaq: Muhammad ﷺ and his Companions. At-Tabari's chains give as-Suddi as \"the Companions of the Messenger of Allah ﷺ\", and Ibn Ishaq as those who honour its sanctity and establish prayer at it, \"you\", meaning the Prophet ﷺ, \"and whoever believed in you\". Mujahid, in at-Tabari's two chains, says only: whoever they are, and wherever they are. Ibn Kathir's wording of Mujahid opens with \"they are the mujahidun\" before the same phrase. The first reading names the people at Makka; the second states a rule for every age.",
            "bn": "কাদের বোঝানো হয়েছে, এ নিয়ে সংকীর্ণ ও প্রশস্ত দুই পাঠ আছে। ইবন কাসীর উরওয়া, সুদ্দী ও ইবন ইসহাকের মত আনেন: মুহাম্মাদ ﷺ ও তাঁর সাহাবীরা। তাবারীর সনদে সুদ্দীর কথা হলো, 'রাসূলুল্লাহ ﷺ-এর সাহাবীরা'। ইবন ইসহাকের কথা হলো, যারা এর মর্যাদা রক্ষা করে আর এর কাছে নামায কায়েম করে, অর্থাৎ 'তুমি', মানে নবী ﷺ, 'আর যারা তোমার উপর ঈমান এনেছে'। তাবারীর দুই সনদে মুজাহিদ শুধু বলেন: তারা যে-ই হোক, যেখানেই থাকুক। ইবন কাসীর মুজাহিদের কথা উদ্ধৃত করেন 'তারা মুজাহিদরা' দিয়ে শুরু করে, তারপর একই কথা। প্রথম পাঠে আয়াতটি মক্কার সেই মানুষদের নাম বলে। দ্বিতীয় পাঠে এটি সব যুগের জন্য একটি নীতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Claiming What Others Deserved",
          "bn": "অন্যের প্রাপ্য নিজের বলে দাবি"
        },
        "p": [
          {
            "en": "Wa lakinna aktharahum la ya'lamun: but most of them do not know. Know what? At-Tabari: most of the idolaters did not know that Allah's friends are the God-fearing; rather, they reckoned that they themselves were. Al-Qurtubi gives the same object: that the God-fearing are His friends. The Muyassar and as-Sa'di draw the consequence in identical words: for that reason they claimed for themselves a matter to which others had the better right. Their ignorance did not excuse the claim; the verse puts it last, after the barring and the denial.",
            "bn": "ওয়া লাকিন্না আকসারাহুম লা ইয়া'লামূন: কিন্তু তাদের বেশির ভাগই জানে না। কী জানে না? তাবারী বলেন, বেশির ভাগ মুশরিক জানত না যে আল্লাহর বন্ধু হলো মুত্তাকীরা। উল্টো তারা ভাবত, আল্লাহর বন্ধু তারাই। কুরতুবীও একই কথা বলেন: মুত্তাকীরাই তাঁর বন্ধু। মুয়াসসার ও সা'দী একই ভাষায় এর ফল টানেন: এ কারণেই তারা এমন জিনিস নিজেদের বলে দাবি করেছিল, যার বেশি হকদার ছিল অন্যরা। না জানা তাদের দাবিকে বৈধ করেনি। আয়াত এ কথাটা রেখেছে সবার শেষে, বাধা দেওয়া আর অভিভাবকত্ব নাকচ করার পরে।"
          },
          {
            "en": "No fetched tafsir attaches a sound hadith with confirmed wording to this verse. Ibn Kathir relays from al-Hakim's Mustadrak a report through Rifa'a on the Prophet ﷺ gathering Quraysh and speaking of who his awliya' among them were; al-Hakim calls it sahih, and it is mentioned here only, since its wording was not confirmed on a page we fetched. A general narration, not attached to this verse by any of the commentators, speaks to the same measure. Muslim records it in his Sahih (215):",
            "bn": "আমাদের দেখা কোনো তাফসীর এ আয়াতের সঙ্গে যাচাই করা ভাষ্যের কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর হাকিমের মুসতাদরাক থেকে রিফাআর সূত্রে একটি বর্ণনা আনেন। বিষয়: নবী ﷺ কুরাইশকে একত্র করে বলেছিলেন তাদের মধ্যে তাঁর আওলিয়া কারা। হাকিম একে সহীহ বলেছেন। কিন্তু আমাদের দেখা কোনো পৃষ্ঠায় এর ভাষ্য যাচাই করা যায়নি, তাই এখানে শুধু উল্লেখ করা হলো। একটি সাধারণ বর্ণনা একই মাপকাঠির কথা বলে, যদিও কোনো মুফাসসির একে এ আয়াতের সঙ্গে যুক্ত করেননি। ইমাম মুসলিম তাঁর সহীহ-তে (২১৫) এটি সংকলন করেছেন:"
          },
          {
            "en": "\"'Amr b. 'As reported: I heard it from the Messenger of Allah (ﷺ) quite audibly and not secretly: Behold! the posterity of my fathers, that is, so and so, are not my friends. Verily Allah and the pious believers are my friends.\" Friendship with the Prophet ﷺ is not inherited with a family name, and the verse says the same of the Sacred Mosque. Being near the House, like belonging to his own clan, does not by itself make anyone a guardian of what belongs to Allah.",
            "bn": "\"আমর ইবনুল আস (রাঃ) বলেন, আমি রাসূলুল্লাহ ﷺ-কে গোপনে নয়, প্রকাশ্যে বলতে শুনেছি: শোনো! আমার পিতৃপুরুষদের অমুক বংশ আমার বন্ধু নয়। আমার বন্ধু তো আল্লাহ এবং নেককার মুমিনরা।\" (আমাদের অনুবাদ) নবী ﷺ-এর বন্ধুত্ব বংশের নামের সঙ্গে উত্তরাধিকারে মেলে না। মাসজিদুল হারাম নিয়ে আয়াতটিও একই কথা বলে। নবী ﷺ-এর নিজের গোত্রের লোক হওয়ার মতোই, বাইতুল্লাহর কাছে থাকাও কাউকে আপনা থেকে আল্লাহর জিনিসের অভিভাবক বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept to the People Named",
          "bn": "যাদের কথা, তাদের মধ্যেই সীমিত"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the idolaters of Quraysh did in their time: they barred the believers from the Sacred Mosque and claimed a guardianship the verse denies them. It licenses nothing against any living person or community, and the commentators fetched here read nothing in it about who keeps or administers the Haram today. Its measure, that guardianship belongs to the God-fearing, is a standard each reader applies to himself, not a verdict to pass on others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে কুরাইশের মুশরিকরা তাদের সময়ে কী করেছিল: তারা মুমিনদের মাসজিদুল হারাম থেকে আটকেছিল, আর এমন অভিভাবকত্ব দাবি করেছিল যা আয়াত তাদের জন্য নাকচ করে দেয়। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ হারাম শরীফের দেখাশোনা বা পরিচালনা কার হাতে, সে বিষয়ে এখানে উদ্ধৃত মুফাসসিররা এ আয়াতে কিছুই পড়েননি। অভিভাবকত্ব মুত্তাকীদের, এই মাপকাঠি প্রত্যেক পাঠক নিজের উপর প্রয়োগ করবেন। অন্যের উপর রায় দেওয়ার জন্য এটা নয়।"
          },
          {
            "en": "Ibn Kathir sets other verses beside it. 9:17 and 9:18: it is not for the idolaters to maintain Allah's mosques while bearing witness against themselves of disbelief; they are maintained only by those who believe in Allah and the Last Day, establish prayer, give zakat and fear none but Allah. And 2:217 counts barring from Allah's path and the Sacred Mosque, and driving its people out, as graver with Allah. The next verse, 8:35, turns to how they prayed at the House.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও আয়াত রাখেন। ৯:১৭ ও ৯:১৮: নিজেদের কুফরীর সাক্ষ্য নিজেরাই দিতে থাকা অবস্থায় আল্লাহর মসজিদ আবাদ করা মুশরিকদের কাজ নয়। মসজিদ আবাদ করে কেবল তারাই, যারা আল্লাহ ও আখিরাতে ঈমান রাখে, নামায কায়েম করে, যাকাত দেয় আর আল্লাহ ছাড়া কাউকে ভয় করে না। আর ২:২১৭ আল্লাহর পথে ও মাসজিদুল হারামে বাধা দেওয়া এবং তার লোকদের সেখান থেকে বের করে দেওয়াকে আল্লাহর কাছে আরও গুরুতর বলে। পরের আয়াত ৮:৩৫ জানায়, তারা বাইতুল্লাহর কাছে কেমন নামায পড়ত।"
          },
          {
            "en": "What, then, does the verse ask of a reader? Most of us keep something that belongs to Allah: a mosque committee, a study circle, a family's prayer, a door others pass through to reach the good. The verse moves the right to that keeping from presence to taqwa. A keeper who turns worshippers away, or treats the place as his by birth or seniority, has already stepped outside the description. And the closing words warn that a person can hold such a place for years without knowing this.",
            "bn": "তাহলে পাঠকের কাছে আয়াতটি কী চায়? আমাদের বেশির ভাগের হাতেই আল্লাহর কোনো না কোনো জিনিসের দায়িত্ব আছে। হতে পারে মসজিদ কমিটি, কোনো দ্বীনি আলোচনার মজলিস, পরিবারের নামায, কিংবা এমন কোনো দরজা যা দিয়ে অন্যরা ভালো কিছুর কাছে পৌঁছায়। আয়াতটি সে দায়িত্বের অধিকারকে উপস্থিতি থেকে সরিয়ে তাকওয়ার উপর বসায়। যে রক্ষক ইবাদতকারীদের ফিরিয়ে দেয়, কিংবা জায়গাটাকে জন্মসূত্রে বা জ্যেষ্ঠতার জোরে নিজের ভাবে, সে আয়াতের বর্ণনার বাইরে চলে গেছে। আর শেষ কথাগুলো সতর্ক করে, বছরের পর বছর এমন জায়গা আঁকড়ে থেকেও মানুষ তা টের না পেতে পারে।"
          }
        ]
      }
    ]
  },
  "8:36": {
    "sections": [
      {
        "h": {
          "en": "Where the Money Came From",
          "bn": "টাকাটা এসেছিল কোথা থেকে"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and the verses just before this one are about Makkah rather than about money. 8:30 recalls the plot to restrain or kill or expel the Prophet ﷺ, 8:31 their line that the revelation is legends of the ancients, 8:32 their prayer for stones from the sky, and 8:34 their claim to be guardians of the Sacred Mosque. Then the subject turns to their treasury. 8:37 will give the purpose behind what this verse describes, and 8:38 will repeat the offer that 8:19 already made: if they cease, what is past is forgiven.",
            "bn": "সূরা আনফাল মাদানী, তবে এ আয়াতের ঠিক আগের আয়াতগুলোর বিষয় টাকা নয়, মক্কা। ৮:৩০ আয়াত মনে করিয়ে দেয় নবীকে ﷺ বন্দী করা, হত্যা করা বা দেশছাড়া করার ষড়যন্ত্রের কথা; ৮:৩১ আয়াত তাদের সেই বুলি, ওহি নাকি আগের লোকদের কিসসা; ৮:৩২ আয়াত আসমান থেকে পাথর বর্ষণের জন্য তাদের দোয়া; আর ৮:৩৪ আয়াত মাসজিদুল হারামের মুতাওয়াল্লী হওয়ার দাবি। এরপর আলোচনা ঘুরে যায় তাদের কোষাগারের দিকে। এ আয়াত যা বর্ণনা করছে, তার পেছনের উদ্দেশ্য বলবে ৮:৩৭ আয়াত; আর ৮:৩৮ আয়াত আবার সেই প্রস্তাবই দেবে, যা ৮:১৯ আয়াত আগেই দিয়েছে: তারা বিরত হলে আগে যা হয়ে গেছে, তা মাফ করে দেওয়া হবে।"
          },
          {
            "en": "Three different occasions are reported for the verse and they are worth keeping apart. Ibn Kathir carries Ibn Ishaq's account through az-Zuhri and others: after Badr, Quraysh who had lost fathers, sons and brothers, among them Abdullah ibn Abi Rabi'ah, Ikrimah ibn Abi Jahl and Safwan ibn Umayyah, went to Abu Sufyan and to those whose wealth was in the caravan and asked them to fund a fight, and they agreed. Ibn Ishaq says the verse came down about them, and reports that from Ibn Abbas (RA).",
            "bn": "এ আয়াতের শানে নুযূল হিসেবে তিনটি আলাদা ঘটনা বর্ণিত হয়েছে, আর সেগুলো আলাদা রাখাই ঠিক। ইবনু কাসীর যুহরী ও অন্যদের সূত্রে ইবনু ইসহাকের বর্ণনা আনেন: বদরের পর কুরাইশের যেসব লোক বাবা, ছেলে বা ভাই হারিয়েছিল, যেমন আবদুল্লাহ ইবনু আবী রাবীআ, ইকরিমা ইবনু আবী জাহল ও সাফওয়ান ইবনু উমাইয়া, তারা আবূ সুফিয়ান এবং কাফেলায় যাদের মাল ছিল তাদের কাছে গিয়ে যুদ্ধের খরচ জোগাতে বলল, আর তারা রাজি হলো। ইবনু ইসহাক বলেন, আয়াতটি তাদের সম্পর্কেই নাজিল হয়েছে, আর এ কথা তিনি ইবনু আব্বাস (রাঃ) থেকে বর্ণনা করেন।"
          },
          {
            "en": "The second names Uhud. Mujahid, Sa'id ibn Jubayr, al-Hakam, Qatadah, as-Suddi and Ibn Abza all read the verse of Abu Sufyan's spending there; at-Tabari carries from Sa'id ibn Jubayr and Ibn Abza that he hired two thousand of the Ahabish of Banu Kinanah, and from al-Hakam that he spent forty uqiyah, with at-Tabari adding that an uqiyah in those days was forty-two mithqal. The third is ad-Dahhak's, that it came down about the idolaters of Badr. Ibn Kathir then settles the matter in one line: in any case the verse is general, even though a specific incident accompanied its revelation.",
            "bn": "দ্বিতীয় বর্ণনায় আছে উহুদের কথা। মুজাহিদ, সাঈদ ইবনু জুবাইর, হাকাম, কাতাদা, সুদ্দী ও ইবনু আবযা সবাই আয়াতটিকে উহুদে আবূ সুফিয়ানের খরচের সঙ্গে যুক্ত করেন। তাবারী সাঈদ ইবনু জুবাইর ও ইবনু আবযা থেকে বর্ণনা করেন, সে বানূ কিনানার আহাবীশদের দুই হাজার লোক ভাড়া করেছিল; আর হাকাম থেকে বর্ণনা করেন, সে চল্লিশ উকিয়া খরচ করেছিল। তাবারী যোগ করেন, তখনকার এক উকিয়া ছিল বিয়াল্লিশ মিসকাল। তৃতীয় বর্ণনাটি দাহহাকের: আয়াতটি নাজিল হয়েছে বদরের মুশরিকদের সম্পর্কে। এরপর ইবনু কাসীর এক কথায় বিষয়টার মীমাংসা করে দেন: যা-ই হোক, আয়াতটি ব্যাপক, যদিও এর নাজিলের সঙ্গে একটি নির্দিষ্ট ঘটনা জড়িয়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth, and What It Buys",
          "bn": "সম্পদ, আর তার বিনিময়ে যা মেলে"
        },
        "p": [
          {
            "en": "The first verb is in the present tense, yunfiqun, the form that reports a habit rather than an episode: spending is what they do. The purpose is marked by a lam, li-yasuddu, so that they may turn people away. At-Tabari fills in the mechanics: they hand it to their own kind among the idolaters so that those men may be strengthened by it against the Messenger ﷺ and the believers. Money is not described here as an idol but as a supply line.",
            "bn": "প্রথম ক্রিয়াটি বর্তমান কালে, ইউনফিকূন, যে গঠন কোনো এক ঘটনা নয়, স্বভাব জানায়: খরচ করাটাই তাদের কাজ। উদ্দেশ্য বোঝাতে বসেছে লাম, লিয়াসুদ্দূ, যাতে তারা মানুষকে ফিরিয়ে রাখতে পারে। তাবারী কাজের ধরনটা ধরিয়ে দেন: তারা সেটা তুলে দেয় মুশরিকদের মধ্যে নিজেদেরই মতো লোকদের হাতে, যাতে ওরা তা দিয়ে রাসূলের ﷺ আর মু'মিনদের বিরুদ্ধে শক্তি পায়। টাকাকে এখানে মূর্তি বলা হচ্ছে না, বলা হচ্ছে রসদের সরবরাহপথ।"
          },
          {
            "en": "Then the sequence, and it runs in three steps joined by thumma, then. They will certainly spend it, the emphatic future doing that work. Then it becomes a hasrah upon them, from a root for the kind of regret that strips a person bare. Then they are overcome. The last two steps are passive, and no agent is named in either: they are not told who will overcome them or who will gather them. The verse ends on the second passive, to Hell they will be gathered.",
            "bn": "এরপর আসে পরম্পরা: তিনটি ধাপ, প্রতিটি জোড়া লেগেছে ছুম্মা, অর্থাৎ তারপর দিয়ে। তারা অবশ্যই খরচ করবে; জোর দেওয়া ভবিষ্যৎ কালের ক্রিয়াটাই এই নিশ্চয়তা বোঝায়। তারপর সেটা তাদের জন্য হাসরাত হয়ে দাঁড়াবে; এ শব্দের ধাতু এমন আফসোস বোঝায়, যা মানুষকে একেবারে নিঃস্ব করে ফেলে। তারপর তারা পরাজিত হবে। শেষ দুই ধাপ কর্মবাচ্যে, কোনোটিতেই কর্তার নাম নেই: কে তাদের পরাজিত করবে, কে তাদের একত্র করবে, তা বলা হয়নি। আয়াতের শেষও এই দ্বিতীয় কর্মবাচ্যে: জাহান্নামের দিকে তাদের একত্র করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret as the Return",
          "bn": "লাভের জায়গায় আফসোস"
        },
        "p": [
          {
            "en": "At-Tabari explains why the spending turns: their wealth goes and they do not get what they were hoping and reaching for, the putting out of Allah's light and the raising of the word of unbelief above the word of Allah, because it is Allah who raises His own word and makes the word of unbelief lowest. Then the believers overcome them. The loss is double on his reading, the money and the object both, and the second loss is the one the buyer had not priced.",
            "bn": "খরচটা কেন উল্টো দিকে ঘুরে যায়, তাবারী তা খুলে বলেন: তাদের সম্পদ চলে যায়, আর যা তারা আশা করছিল আর যার দিকে হাত বাড়িয়েছিল তা তারা পায় না, অর্থাৎ আল্লাহর নূর নিভিয়ে দেওয়া আর কুফরের কথাকে আল্লাহর কথার উপরে তোলা। কারণ আল্লাহই নিজের কথাকে উপরে তোলেন আর কুফরের কথাকে রাখেন সবচেয়ে নিচে। তারপর মু'মিনরা তাদের উপর জয়ী হয়। তাঁর পাঠে ক্ষতি দুটো, টাকা আর উদ্দেশ্য দুটোই যায়, আর দ্বিতীয় ক্ষতিটার দাম ক্রেতা হিসাবেই ধরেনি।"
          },
          {
            "en": "At-Tabari then draws up the account in two columns. For the man who lived, his wealth was raided out of his hands and went for nothing with no benefit reached, and he came home overcome, subdued, stripped. For the man who died, he was killed and stripped and hurried on to the Fire. It is the plainest statement in the tafsir of what the verse means by regret, and it is worth noticing that the living man and the dead man arrive at the same word.",
            "bn": "এরপর তাবারী হিসাবটা দুই কলামে সাজান। যে লোক বেঁচে রইল, তার সম্পদ হাত থেকে লুট হয়ে গেল, কোনো লাভ হাতে না এসে বৃথা গেল, আর সে ফিরে এল পরাজিত, দমে যাওয়া, সর্বস্বহারা হয়ে। যে লোক মরে গেল, সে নিহত হলো, তার সব খোয়া গেল, আর তাকে তাড়িয়ে নেওয়া হলো আগুনের দিকে। আয়াত আফসোস বলতে কী বোঝায়, তাফসীরে এর চেয়ে সোজা কথা আর নেই। আর খেয়াল করার মতো ব্যাপার হলো, বেঁচে থাকা লোক আর মরে যাওয়া লোক, দুজনেই গিয়ে ঠেকে একই শব্দে।"
          },
          {
            "en": "As-Sa'di adds the part that happens inside the spender. The money will go out easily, he says, and it will feel light to them, because of how firmly they hold to what is false and how deeply they hate the truth. That is the observation a reader should take personally. A wrong expense is not usually signed with a heavy hand; conviction makes it feel cheap. The regret he names afterwards is not only financial: he calls it remorse and disgrace and humiliation, and then they are overcome.",
            "bn": "সা'দী যোগ করেন খরচকারীর ভেতরে যা ঘটে, সেটুকু। তিনি বলেন, টাকা বেরিয়ে যাবে সহজেই, তাদের কাছে ভারই লাগবে না; কারণ তারা বাতিলকে আঁকড়ে আছে শক্ত করে, আর হককে ঘৃণা করে গভীরভাবে। পাঠকের উচিত এ কথাটা নিজের গায়ে মেখে দেখা। ভুল খাতে খরচ করার সময় সাধারণত হাত কাঁপে না; মনের দৃঢ় বিশ্বাসই খরচটাকে সস্তা মনে করায়। এরপর তিনি যে আফসোসের কথা বলেন, তা শুধু টাকার আফসোস নয়: তিনি বলেন অনুতাপ, অপমান আর লাঞ্ছনা, আর তারপর তারা পরাজিত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Last Clause Narrows",
          "bn": "শেষ বাক্যের পরিসর ছোট কেন"
        },
        "p": [
          {
            "en": "Al-Baghawi carries a fourth report of the occasion, from al-Kalbi and Muqatil: that it came down about the men who fed the army at Badr, twelve of Quraysh, each one feeding ten camels a day. The list he gives includes men who did not die on that side. Al-Abbas ibn Abd al-Muttalib (RA) is in it, and so is Hakim ibn Hizam (RA), and both of them became Muslim. A reader who knows that will want to know what the verse does with them.",
            "bn": "শানে নুযূলের চতুর্থ একটি বর্ণনা আনেন বাগভী, কালবী ও মুকাতিল থেকে: আয়াত নেমেছে বদরে সৈন্যদের খাওয়ানো লোকদের সম্পর্কে, কুরাইশের বারোজন, যাদের প্রত্যেকে দিনে দশটি উট খাওয়াত। তিনি যে তালিকা দেন তাতে এমন লোকও আছেন যাঁরা ওই পক্ষে মরেননি। আব্বাস ইবনু আবদুল মুত্তালিব (রাঃ) সে তালিকায় আছেন, হাকীম ইবনু হিযামও (রাঃ) আছেন, আর দুজনেই পরে মুসলিম হয়েছেন। যে পাঠক এটা জানেন, তিনি জানতে চাইবেন আয়াত তাঁদের নিয়ে কী করে।"
          },
          {
            "en": "Al-Baghawi answers it in his closing line, and it is the sharpest thing in his entry. The verse's first clause is about those who disbelieve and spend; its last clause says that those who disbelieve will be gathered to Hell. He notes that the disbelievers are specified in that last clause because among them were men who accepted Islam. The wording narrows on purpose. A verse can describe what a man is funding today without closing the file on where he ends, and this one leaves that door where 8:38 will open it.",
            "bn": "বাগভী এর জবাব দেন তাঁর আলোচনার শেষ বাক্যে, আর সেটাই তাঁর আলোচনার সবচেয়ে ধারালো কথা। আয়াতের প্রথম বাক্য তাদের নিয়ে, যারা কুফরী করে আর খরচ করে; শেষ বাক্য বলে, যারা কুফরী করে, তাদের জাহান্নামের দিকে একত্র করা হবে। তিনি ধরিয়ে দেন, শেষ বাক্যে কাফিরদের আলাদা করে উল্লেখ করা হয়েছে, কারণ খরচকারীদের মধ্যে এমন লোকও ছিল, যারা ইসলাম গ্রহণ করেছে। শব্দ বাছাই করেই পরিসরটা ছোট করা হয়েছে। একজন মানুষ আজ কিসে টাকা ঢালছে, আয়াত তা বলে দিতে পারে, অথচ শেষে সে কোথায় গিয়ে দাঁড়াবে, সে খাতা বন্ধ করে দেয় না। এ আয়াত সেই দরজাটা রেখে যায় ঠিক সেখানে, যেখানে ৮:৩৮ আয়াত তা খুলে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sunnah Says About Motive",
          "bn": "নিয়ত নিয়ে সুন্নাহ যা বলে"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted attaches a saying of the Prophet ﷺ to this verse. What they attach is sirah: the meeting after Badr, the hire of the Ahabish, the feeding of the army, the weight of an uqiyah. Those are reports about an occasion, transmitted by exegetes from their teachers, and they are useful for seeing the scene rather than for settling a ruling. The verse needs no narration to be understood, and none is borrowed here to fill the slot.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবীর ﷺ কোনো হাদিস জুড়ে দেয়নি। তারা জুড়েছে সীরাত: বদরের পরের সেই বৈঠক, আহাবীশদের ভাড়া করা, সৈন্যদের খাওয়ানো, এক উকিয়ার ওজন। এগুলো শানে নুযূল সম্পর্কিত বর্ণনা, মুফাসসিরগণ নিজেদের উস্তাদদের কাছ থেকে পেয়েছেন। এগুলো দৃশ্যটা চোখের সামনে আনতে কাজে লাগে, কোনো বিধান ঠিক করতে নয়। আয়াতটি বুঝতে কোনো বর্ণনার দরকার নেই, আর ফাঁক ভরাতে এখানে অন্য কোথাও থেকে হাদিস ধার করেও আনা হচ্ছে না।"
          },
          {
            "en": "One sound narration stands beside the idea without being tied to the verse, and it is offered on that footing. Sahih al-Bukhari 2887 has from Abu Hurayrah (RA) that the Prophet ﷺ said, perish the slave of the dinar and the dirham, pleased if he is given and displeased if he is not. It sits in Bukhari's chapter on fighting, which is where this verse lives too, and it names the thing the verse is describing from the inside: a man whose money has become his master.",
            "bn": "একটি সহীহ বর্ণনা এ ভাবনার সঙ্গে মেলে, যদিও আয়াতের সঙ্গে তা যুক্ত নয়; এখানে সেটি সেই হিসেবেই আনা হলো। সহীহ বুখারীর ২৮৮৭ নম্বর হাদিসে আবূ হুরাইরা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: ধ্বংস হোক দীনার আর দিরহামের গোলাম; তাকে দেওয়া হলে সে খুশি, না দেওয়া হলে নারাজ। হাদিসটি আছে বুখারীর জিহাদ অধ্যায়ে, আর এ আয়াতের প্রসঙ্গও সেটাই। আয়াত যে অবস্থার কথা বলছে, এ হাদিস ভেতর থেকে তার নাম দেয়: এমন মানুষ, টাকাই যার মনিব হয়ে বসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on the Same Spending",
          "bn": "একই খরচ নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "3:117 gives the picture this verse states as a forecast: what they spend in this worldly life is like a wind carrying frost that strikes a harvest and destroys it. The crop was real and the labour was real; the wind decided what the season was worth. 3:10 says plainly that neither wealth nor children will avail such men anything against Allah, which is the same conclusion our verse reaches by following the money rather than by declaring it.",
            "bn": "এ আয়াত যা ভবিষ্যদ্বাণী হিসেবে বলে, ৩:১১৭ আয়াত তার ছবি এঁকে দেয়: দুনিয়ার এ জীবনে তারা যা খরচ করে, তার উপমা হিমেল হাওয়া, যা কোনো শস্যক্ষেতে আঘাত হেনে তা ধ্বংস করে দেয়। ফসল সত্যি ছিল, খাটুনিও সত্যি ছিল; কিন্তু মৌসুমের দাম কত, তা ঠিক করে দিল বাতাস। ৩:১০ আয়াত সোজাসুজি বলে দেয়, আল্লাহর বিরুদ্ধে এমন লোকদের সম্পদ আর সন্তান কোনো কাজেই আসবে না। আমাদের আয়াতও একই সিদ্ধান্তে পৌঁছায়, তবে ঘোষণা দিয়ে নয়, টাকার পেছনে পেছনে হেঁটে।"
          },
          {
            "en": "47:32 is the closest in wording, joining those who disbelieved and turned people from the path of Allah with the verdict that they will never harm Allah at all and that He will render their deeds worthless. 9:34 turns the same lens on a different crowd, those who take people's wealth wrongly and turn them from the way of Allah. And 8:38, two verses on from ours, says what the money could still buy: if they cease, what has already passed is forgiven them.",
            "bn": "শব্দের দিক থেকে সবচেয়ে কাছের আয়াত ৪৭:৩২। যারা কুফরী করেছে আর মানুষকে আল্লাহর পথ থেকে ফিরিয়ে রেখেছে, তাদের ব্যাপারে সেখানে রায়: তারা আল্লাহর কোনো ক্ষতিই করতে পারবে না, আর তিনি তাদের আমল নিষ্ফল করে দেবেন। ৯:৩৪ আয়াত একই দৃষ্টিতে তাকায় আরেক দলের দিকে, যারা অন্যায়ভাবে মানুষের সম্পদ খায় আর তাদের আল্লাহর পথ থেকে ফিরিয়ে রাখে। আর আমাদের আয়াতের দুই আয়াত পরে ৮:৩৮ বলে দেয়, এই টাকা দিয়ে তখনো কী কেনা যেত: তারা বিরত হলে আগে যা হয়ে গেছে, তা তাদের মাফ করে দেওয়া হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Money With a Direction",
          "bn": "টাকারও গন্তব্য আছে"
        },
        "p": [
          {
            "en": "The practical force of the verse is that it treats an expense as having a life, not a moment. At the moment of payment their money worked: hires were made, an army was fed, a campaign was mounted. The verse does not dispute any of that. It follows the payment forward, past the campaign, past the defeat, to where the payer stands holding nothing. Anyone can do the same arithmetic on a subscription, a habit, a business, or a quarrel being funded month after month.",
            "bn": "আয়াতের বাস্তব শিক্ষাটা হলো, খরচকে এটি একটা মুহূর্ত হিসেবে দেখে না; দেখে এমন কিছু হিসেবে, যার একটা গোটা জীবন আছে। টাকা দেওয়ার মুহূর্তে তাদের টাকা কাজ করেছিল: লোক ভাড়া হয়েছে, সৈন্যরা খেয়েছে, অভিযান শুরু হয়েছে। আয়াত এর কোনোটাই অস্বীকার করে না। আয়াত সেই খরচের পিছু নিয়ে এগিয়ে যায়: অভিযান পেরিয়ে, পরাজয় পেরিয়ে, সেই জায়গা পর্যন্ত, যেখানে দাতা দাঁড়িয়ে আছে শূন্য হাতে। যে কেউ নিজের কোনো সাবস্ক্রিপশন, অভ্যাস, ব্যবসা, কিংবা মাসের পর মাস টাকা ঢেলে চালিয়ে যাওয়া কোনো ঝগড়ার বেলায় একই হিসাব কষে দেখতে পারেন।"
          },
          {
            "en": "The other half of it is as-Sa'di's note about lightness. If an expense feels easy to approve, that ease is not evidence that it is right; conviction about the cause is exactly what makes the signature light. The useful test the verse suggests is not how the payment feels now but where it arrives. A believer has the same choice in the opposite direction, because the verse's own logic works for good spending too: the money goes, and the account stays open.",
            "bn": "বাকি অর্ধেকটা সা'দীর সেই কথা: খরচটা হালকা লাগে। কোনো খরচে সায় দেওয়া সহজ মনে হলেই প্রমাণ হয় না যে কাজটা ঠিক; বরং উদ্দেশ্যের প্রতি দৃঢ় বিশ্বাসই সই করাটাকে হালকা করে দেয়। আয়াত যে পরীক্ষাটা শেখায়, তা হলো খরচটা এখন কেমন লাগছে তা নয়, বরং শেষে গিয়ে সেটা কোথায় পৌঁছায়। মু'মিনের সামনেও একই বাছাই আছে, উল্টো দিকে; কারণ আয়াতের যুক্তি ভালো খরচের বেলায়ও খাটে: টাকা চলে যায়, কিন্তু হিসাবের খাতা খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Over What You Give",
          "bn": "যা দেন, তার জন্য দোয়া"
        },
        "p": [
          {
            "en": "This verse carries no supplication, and the honest thing is to say so and then point to where the Book keeps the prayer that answers it. 2:127 has Ibrahim (AS) and Isma'il (AS) raising the foundations of the House and saying only, our Lord, accept from us; indeed You are the Hearing, the Knowing. Set beside our verse the fit is exact. There, men spent on building His House and asked for the spending to be accepted. Here, men spent against it and the spending came back as regret.",
            "bn": "এ আয়াতে কোনো দোয়া নেই। সততার দাবি হলো সে কথা স্বীকার করা, তারপর দেখিয়ে দেওয়া কিতাবের কোথায় এর জবাবের দোয়াটি আছে। ২:১২৭ আয়াতে ইবরাহীম (আঃ) ও ইসমাঈল (আঃ) কা'বাঘরের ভিত তুলছেন, আর কেবল এটুকুই বলছেন: হে আমাদের রব, আমাদের পক্ষ থেকে কবুল করুন; নিশ্চয়ই আপনি সর্বশ্রোতা, সর্বজ্ঞ। আমাদের আয়াতের পাশে রাখলে মিলটা একেবারে নিখুঁত। সেখানে মানুষ খরচ করছে তাঁর ঘর বানাতে, আর চাইছে খরচটা কবুল হোক। এখানে মানুষ খরচ করল সেই ঘরের বিরুদ্ধে, আর খরচটা ফিরে এল আফসোস হয়ে।"
          },
          {
            "en": "If a sentence in this verse's own vocabulary is wanted, it can be said and claimed as nothing more: O Allah, do not let my wealth go out for anything that turns people from Your way, and do not let what I give become a regret on my hands; accept from me instead. That is a supplication assembled from the words of the verse and of 2:127, and it is not a Sunnah du'a.",
            "bn": "এ আয়াতের নিজের শব্দে একটি বাক্য চাইলে তা বলা যায়, এর বেশি কিছু দাবি না করে: হে আল্লাহ, আমার সম্পদ এমন কিছুতে যেতে দেবেন না, যা মানুষকে আপনার পথ থেকে ফিরিয়ে রাখে; আর আমি যা দিই, তা যেন আমার জন্য আফসোস হয়ে না দাঁড়ায়; বরং আমার পক্ষ থেকে কবুল করুন। এটা এ আয়াত আর ২:১২৭ আয়াতের শব্দ জুড়ে বানানো দোয়া, সুন্নাহর দোয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Spending",
          "bn": "নিজের খরচ নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Is there money leaving my hands every month toward something I would not want to be holding at the end of its life? The verse calls their spending a regret before they had felt it as one, so what am I funding now that my older self will read that way? And their giving felt light to them: what is it that makes a wrong expense easy to sign off?",
            "bn": "প্রতি মাসে কি আমার হাত থেকে এমন কিছুতে টাকা যাচ্ছে, যার শেষ পরিণতি আমি নিজের হাতে দেখতে চাইব না? তারা আফসোস টের পাওয়ার আগেই আয়াত তাদের খরচকে আফসোস বলে দিয়েছে; তাহলে এখন আমি কিসে টাকা ঢালছি, যাকে বয়স বাড়লে আমিও এভাবেই দেখব? আর তাদের কাছে দেওয়াটা হালকা লেগেছিল: কোন জিনিসটা ভুল খরচে সই করাকে সহজ করে দেয়?"
          },
          {
            "en": "Two that are harder. If somebody followed my spending to the end of its life, the way this verse follows theirs, where would it arrive and what would be standing there? And what is the one thing I could fund this month that I would still be glad about on the day the verse ends on, when people are gathered?",
            "bn": "আরও দুটি, একটু কঠিন। এ আয়াত যেভাবে তাদের খরচের পিছু নিয়েছে, সেভাবে কেউ যদি আমার খরচের পিছু নিয়ে তার শেষ পর্যন্ত যায়, তবে সেটা কোথায় গিয়ে পৌঁছাবে, আর সেখানে কী দাঁড়িয়ে থাকবে? আর এ মাসে এমন কোন একটি কাজে আমি টাকা দিতে পারি, যা নিয়ে সেই দিনও খুশি থাকব, যে দিনের কথায় আয়াতটি শেষ হয়েছে, যেদিন মানুষকে একত্র করা হবে?"
          }
        ]
      }
    ]
  },
  "8:39": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Offer",
          "bn": "প্রস্তাবের ঠিক পরেই"
        },
        "p": [
          {
            "en": "Wa-qatiluhum hatta la takuna fitnatun wa-yakuna ad-dinu kulluhu lillah: and fight them until there is no fitnah and the religion, all of it, is for Allah; and if they cease, Allah sees what they do. The verse follows directly on 8:38, where the Prophet ﷺ is told to say to those who disbelieved that if they cease, what is past will be forgiven them, and if they return, the way of the former peoples has already gone before. The offer of forgiveness comes first; the command comes after it.",
            "bn": "ওয়া কাতিলূহুম হাত্তা লা তাকূনা ফিতনাতুন ওয়া ইয়াকূনাদ দ্বীনু কুল্লুহূ লিল্লাহ: তাদের সঙ্গে লড়ো, যতক্ষণ না ফিতনা থাকে আর দ্বীন পুরোটাই আল্লাহর হয়; তারা থেমে গেলে তারা যা করে আল্লাহ তা দেখেন। আয়াতটি এসেছে ঠিক ৮:৩৮-এর পরে। সেখানে নবী ﷺ-কে বলা হয়েছে কাফিরদের জানিয়ে দিতে: তারা থেমে গেলে অতীতে যা করেছে তা মাফ করা হবে, আর আবার ফিরে এলে আগের জাতিগুলোর বেলায় আল্লাহর নিয়ম তো আগেই ঘটে গেছে। আগে আসে ক্ষমার প্রস্তাব, আদেশ আসে তার পরে।"
          },
          {
            "en": "At-Tabari reads the two verses as one movement. Allah tells the believers in His Messenger: if these people return to war against you, you have already seen My way with those of them who fought you at Badr, and I will do the like again to whoever of them fights you; so fight them until there is no shirk. As-Sa'di introduces the verse as Allah's address to the believers when He told them how to deal with the disbelievers, turning from what the verse before says to the disbelievers themselves.",
            "bn": "তাবারী আয়াত দুটিকে একটানা কথা হিসেবে পড়েন। আল্লাহ মুমিনদের বলছেন: এরা যদি আবার তোমাদের বিরুদ্ধে যুদ্ধে নামে, বদরের দিনে তাদের মধ্যে যারা তোমাদের সঙ্গে লড়েছিল তাদের বেলায় আমার নিয়ম তোমরা দেখেছ। যারা তোমাদের সঙ্গে লড়বে, তাদের বেলায়ও আমি তা-ই করব। কাজেই শিরক না থাকা পর্যন্ত তাদের সঙ্গে লড়ো। সা'দী আয়াতটির ভূমিকা টানেন এভাবে: আগের আয়াতে কথা ছিল কাফিরদের প্রতি, এবার কাফিরদের সঙ্গে আচরণের ব্যাপারে আল্লাহ সম্বোধন করছেন মুমিনদের।"
          },
          {
            "en": "Almost the same words stand in 2:193, and al-Qurtubi, reaching this verse, says only that its meaning and the explanation of its words came earlier in al-Baqarah. Ibn Kathir sets 2:193 beside it. The wording itself shows two differences. Here the religion is for Allah kulluhu, all of it, and the verse closes on Allah seeing what they do. There the word all is absent, and the close is that there is no hostility except against the wrongdoers. The passage 2:190 to 2:193 has its own article; this one stays with al-Anfal.",
            "bn": "প্রায় একই শব্দ আছে ২:১৯৩ আয়াতে। কুরতুবী এ আয়াতে পৌঁছে শুধু এটুকু বলেন যে এর অর্থ আর শব্দের ব্যাখ্যা সূরা বাকারায় আগেই এসে গেছে। ইবন কাসীরও ২:১৯৩ পাশে রাখেন। তবু শব্দেই দুটি পার্থক্য চোখে পড়ে। এখানে দ্বীন আল্লাহর জন্য 'কুল্লুহূ', অর্থাৎ পুরোটাই, আর আয়াত শেষ হয় এ কথায় যে তারা যা করে আল্লাহ তা দেখেন। সেখানে 'পুরোটা' শব্দটি নেই, আর শেষ কথা হলো, জালিমদের ছাড়া আর কারও বিরুদ্ধে কোনো আক্রমণ নয়। ২:১৯০ থেকে ২:১৯৩ পর্যন্ত অংশের আলাদা প্রবন্ধ আছে। এ প্রবন্ধ সূরা আনফালের ভেতরেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fitnah Read as Shirk",
          "bn": "ফিতনা মানে শিরক"
        },
        "p": [
          {
            "en": "The commentators give two readings of fitnah here, and most early voices take the first. At-Tabari reports through 'Ali ibn Abi Talhah from Ibn 'Abbas: until there is no shirk. He gives the same from al-Hasan, Qatadah and as-Suddi. Ibn Kathir reports it from Ibn 'Abbas through ad-Dahhak, and lists with him Abu al-'Aliyah, Mujahid, al-Hasan, Qatadah, ar-Rabi' ibn Anas, as-Suddi, Muqatil ibn Hayyan and Zayd ibn Aslam. Ibn Zayd, in at-Tabari, says kufr, and so does al-Qurtubi; al-Baghawi says shirk.",
            "bn": "এখানে ফিতনার দুটি ব্যাখ্যা পাওয়া যায়, আর প্রথম যুগের বেশির ভাগ কণ্ঠ প্রথমটির পক্ষে। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: যতক্ষণ না শিরক থাকে। একই কথা তিনি আনেন হাসান, কাতাদা ও সুদ্দী থেকে। ইবন কাসীর কথাটি আনেন দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর তাঁর সঙ্গে নাম দেন আবুল আলিয়া, মুজাহিদ, হাসান, কাতাদা, রাবী' ইবন আনাস, সুদ্দী, মুকাতিল ইবন হাইয়ান ও যায়দ ইবন আসলামের। তাবারীর বর্ণনায় ইবন যায়দ বলেন কুফর, কুরতুবীও তা-ই বলেন। বাগাভী বলেন শিরক।"
          },
          {
            "en": "At-Tabari's own paraphrase joins the gloss to its effect: fight them until there is no shirk and none is worshipped but Allah alone, without partner, so that the trial is lifted from Allah's servants on the earth, and that, he says, is the fitnah. One report he gives from al-Hasan has a different single word, bala', affliction, in place of shirk. Mujahid, in another of his reports, gives the names of two idols that used to be worshipped, Isaf and Na'ilah.",
            "bn": "তাবারী নিজের ভাষায় অর্থটার সঙ্গে তার ফলও জুড়ে দেন। তাদের সঙ্গে লড়ো, যতক্ষণ না শিরক থাকে আর আল্লাহ ছাড়া, তাঁর কোনো শরিক ছাড়া, কারও ইবাদত না হয়। তাতে পৃথিবীতে আল্লাহর বান্দাদের উপর থেকে বিপদ উঠে যাবে। তিনি বলেন, এটাই সেই ফিতনা। হাসান থেকে তাঁর আনা একটি বর্ণনায় শিরকের জায়গায় অন্য একটি শব্দ আছে: বালা, অর্থাৎ বিপদ। তাবারীর আরেক বর্ণনায় মুজাহিদ দুটি মূর্তির নাম বলেন, যাদের পূজা হতো: ইসাফ ও নাইলা।"
          },
          {
            "en": "The second clause follows the first. At-Tabari: until obedience and worship, all of it, belongs to Allah purely, and to no one else. Ibn 'Abbas, through ad-Dahhak in Ibn Kathir: that tawhid be made sincere for Allah. Al-Hasan, Qatadah and Ibn Jurayj: that it be said, la ilaha illa Allah, and Qatadah adds, in at-Tabari, that on this the Prophet ﷺ fought and to this he called. Ibn Ishaq: tawhid sincere for Allah with no shirk in it, and every rival besides Him cast off.",
            "bn": "দ্বিতীয় অংশ আসে প্রথমটির পিছু পিছু। তাবারী বলেন: যতক্ষণ না আনুগত্য আর ইবাদত পুরোটাই খাঁটিভাবে আল্লাহর হয়, অন্য কারও নয়। ইবন কাসীরে দাহহাকের সূত্রে ইবন আব্বাস (রাঃ): তাওহীদ যেন আল্লাহর জন্য খাঁটি হয়। হাসান, কাতাদা ও ইবন জুরাইজ বলেন: যতক্ষণ না বলা হয় লা ইলাহা ইল্লাল্লাহ। তাবারীর বর্ণনায় কাতাদা যোগ করেন, এরই উপর নবী ﷺ লড়েছেন, এরই দিকে ডেকেছেন। ইবন ইসহাক বলেন: তাওহীদ হবে আল্লাহর জন্য খাঁটি, তাতে শিরকের লেশ থাকবে না, আর তিনি ছাড়া যত প্রতিদ্বন্দ্বী দাঁড় করানো হয়েছে সব ছুড়ে ফেলা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Believer Tried in His Faith",
          "bn": "দ্বীনের কারণে নিপীড়িত মুমিন"
        },
        "p": [
          {
            "en": "The second reading takes fitnah as what was being done to the believers. Ibn Kathir reports that Muhammad ibn Ishaq was told, from az-Zuhri, from 'Urwah ibn az-Zubayr and other scholars: until no Muslim is tried away from his religion. At-Tabari has the same from Ibn Jurayj, and al-Baghawi gives it from ar-Rabi'. Ma'arif al-Qur'an sets the readings side by side, the first from Ibn 'Abbas, the second from Ibn 'Umar and others: the long chain of pain the disbelievers of Makkah inflicted on the Muslims.",
            "bn": "দ্বিতীয় ব্যাখ্যায় ফিতনা হলো মুমিনদের উপর যা চালানো হচ্ছিল। ইবন কাসীর জানান, মুহাম্মাদ ইবন ইসহাকের কাছে যুহরী থেকে, উরওয়া ইবনুয যুবাইর ও অন্য আলিমদের সূত্রে কথাটি পৌঁছেছে: যতক্ষণ না কোনো মুসলিমকে তার দ্বীন থেকে ফেরানোর জন্য নিপীড়ন করা হয়। তাবারী একই কথা আনেন ইবন জুরাইজ থেকে, বাগাভী আনেন রাবী' থেকে। মাআরিফুল কুরআন দুই ব্যাখ্যা পাশাপাশি রাখে। প্রথমটি ইবন আব্বাস (রাঃ) থেকে, দ্বিতীয়টি ইবন উমার (রাঃ) ও অন্যদের থেকে: মক্কার কাফিররা মুসলিমদের উপর যে দীর্ঘ নির্যাতন চালিয়ে আসছিল।"
          },
          {
            "en": "At-Tabari carries the fullest witness to this sense: a letter 'Urwah ibn az-Zubayr wrote to 'Abd al-Malik ibn Marwan about the Prophet's ﷺ departure from Makkah. 'Urwah counts two fitnahs. The first drove most of the Companions to Abyssinia, to a righteous king called an-Najashi in whose land no one was wronged. The second came after the men of Madinah pledged themselves at al-'Aqabah, when Quraysh pressed hard on the believers; the Prophet ﷺ then sent his Companions out to Madinah and left himself.",
            "bn": "এ অর্থের সবচেয়ে বিস্তারিত সাক্ষ্য তাবারীর কাছে: উরওয়া ইবনুয যুবাইর আবদুল মালিক ইবন মারওয়ানকে একটি চিঠি লিখেছিলেন, মক্কা থেকে নবী ﷺ-এর বেরিয়ে আসার কাহিনি নিয়ে। উরওয়া দুটি ফিতনার কথা গোনেন। প্রথমটি বেশির ভাগ সাহাবিকে ঠেলে দেয় হাবশায়, নাজাশী নামে এক নেককার রাজার দেশে, যেখানে কারও উপর জুলুম হতো না। দ্বিতীয়টি আসে আকাবায় মদীনার লোকেরা বাইয়াত দেওয়ার পর। কুরাইশ তখন মুমিনদের উপর কঠোর চাপ চালায়। নবী ﷺ সাহাবিদের মদীনায় পাঠিয়ে দেন, পরে নিজেও বেরিয়ে যান।"
          },
          {
            "en": "'Urwah closes: that is the fitnah about which Allah sent down, fight them until there is no fitnah and the religion, all of it, is for Allah. This is 'Urwah's own account, and it is best read as his, not as an established occasion of revelation. Some readers do not choose between the two senses at all. Al-Muyassar glosses fitnah as shirk and barring people from Allah's way, and reads if they cease as ceasing from persecuting the believers and from shirk. As-Sa'di also has shirk and barring from Allah's way.",
            "bn": "উরওয়া শেষ করেন এ কথায়: এটাই সেই ফিতনা, যার ব্যাপারে আল্লাহ নাজিল করেছেন, তাদের সঙ্গে লড়ো যতক্ষণ না ফিতনা থাকে আর দ্বীন পুরোটাই আল্লাহর হয়। এটা উরওয়ার নিজের বিবরণ। একে তাঁর কথা হিসেবেই পড়া ভালো, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। কেউ কেউ আবার দুই অর্থের মধ্যে বাছাই-ই করেন না। মুয়াসসার ফিতনার অর্থ করে শিরক আর আল্লাহর পথ থেকে মানুষকে আটকানো। 'তারা থেমে গেলে' কথাটিও সেখানে পড়া হয় মুমিনদের নিপীড়ন আর শিরক, দুটো থেকেই থামা হিসেবে। সা'দীর ব্যাখ্যাতেও আছে শিরক আর আল্লাহর পথে বাধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Quoted at Ibn 'Umar",
          "bn": "ইবন উমারকে শোনানো আয়াত"
        },
        "p": [
          {
            "en": "The plainest light on the verse comes from later years, when men quoted it to draw Companions into fighting among Muslims. Ibn Kathir brings under this verse a report in Sahih al-Bukhari (4650), from Nafi' from Ibn 'Umar. A man came to him and said: Abu 'Abd ar-Rahman, do you not hear what Allah mentions in His Book, if two parties of the believers fight (49:9)? What keeps you from fighting as Allah mentioned? Ibn 'Umar said he would rather be blamed through that verse for not fighting than be blamed through whoever kills a believer deliberately (4:93).",
            "bn": "আয়াতটির উপর সবচেয়ে স্পষ্ট আলো পড়ে পরের বছরগুলোতে, যখন লোকেরা এটি শুনিয়ে সাহাবিদের মুসলিমদের পারস্পরিক লড়াইয়ে টেনে নামাতে চাইত। ইবন কাসীর এ আয়াতের আলোচনায় সহীহ বুখারীর একটি বর্ণনা আনেন (৪৬৫০), নাফি'র সূত্রে ইবন উমার (রাঃ) থেকে। এক লোক এসে বলল: হে আবু আবদির রহমান, আল্লাহ তাঁর কিতাবে যা বলেছেন তা কি শোনেননি, মুমিনদের দুই দল যদি লড়াইয়ে জড়ায় (৪৯:৯)? আল্লাহ যেমন বলেছেন, সেভাবে লড়তে আপনাকে কীসে আটকায়? ইবন উমার (রাঃ) বললেন, ওই আয়াতের কারণে না লড়ার দোষ মাথায় নেওয়া তাঁর কাছে বেশি পছন্দের, 'যে ইচ্ছাকৃতভাবে কোনো মুমিনকে হত্যা করে' (৪:৯৩) আয়াতের দোষ মাথায় নেওয়ার চেয়ে।"
          },
          {
            "en": "The man pressed: Allah says, and fight them until there is no fitnah. Ibn 'Umar replied, in the collection's English: 'We did this during the lifetime of Allah's Messenger ﷺ when the number of Muslims was small, and a man was put to trial because of his religion, the pagans would either kill or chain him; but when the Muslims increased (and Islam spread), there was no persecution.' For him the fitnah of the verse was a believer killed or bound for his faith, and that fitnah had ended. A near-identical answer stands in Sahih al-Bukhari 4513, quoted with 2:190 to 2:193.",
            "bn": "লোকটি তবু ছাড়ল না: আল্লাহ তো বলেন, ফিতনা না থাকা পর্যন্ত তাদের সঙ্গে লড়ো। ইবন উমার (রাঃ) জবাব দিলেন: 'রাসূলুল্লাহ ﷺ-এর জীবদ্দশায় আমরা তা করেছি, যখন মুসলিম ছিল অল্প। দ্বীনের কারণে মানুষকে পরীক্ষায় ফেলা হতো: মুশরিকরা হয় তাকে হত্যা করত, নয়তো বেঁধে রাখত। তারপর মুসলিমের সংখ্যা বাড়ল, ইসলাম ছড়িয়ে পড়ল, নিপীড়ন আর রইল না।' তাঁর কাছে আয়াতের ফিতনা মানে ঈমানের কারণে মুমিনকে হত্যা করা বা বেঁধে রাখা, আর সেই ফিতনা শেষ হয়ে গিয়েছিল। প্রায় একই জবাব আছে সহীহ বুখারী ৪৫১৩-এ, যা ২:১৯০ থেকে ২:১৯৩-এর প্রবন্ধে উদ্ধৃত।"
          },
          {
            "en": "Al-Bukhari follows it with a second report (4651), from Sa'id ibn Jubayr. A man asked Ibn 'Umar what he thought of fighting in times of fitnah. In al-Bukhari's Arabic, Ibn 'Umar said: do you even know what the fitnah is? Muhammad ﷺ used to fight the polytheists, and entering among them was a fitnah; it was not like your fighting over kingship. Both reports sit in al-Bukhari's Sahih. Ibn 'Umar did not set the verse aside. He refused to let it be pointed at the wrong war.",
            "bn": "এরপর বুখারী সাঈদ ইবন জুবাইর থেকে দ্বিতীয় একটি বর্ণনা আনেন (৪৬৫১)। এক লোক ইবন উমার (রাঃ)-কে জিজ্ঞেস করল, ফিতনার সময়ের লড়াই নিয়ে তাঁর মত কী। বুখারীর আরবি পাঠে ইবন উমার (রাঃ) বললেন: ফিতনা কী, তা কি তুমি জানো? মুহাম্মাদ ﷺ মুশরিকদের সঙ্গে লড়তেন, আর তাদের মাঝে গিয়ে পড়াটাই ছিল ফিতনা। তোমাদের মতো রাজত্বের জন্য লড়াই সেটা ছিল না। দুটি বর্ণনাই বুখারীর সহীহ গ্রন্থে আছে। ইবন উমার (রাঃ) আয়াতটিকে সরিয়ে রাখেননি। তিনি শুধু ভুল যুদ্ধের দিকে একে তাক করতে দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart No Spear Opens",
          "bn": "বর্শা যে হৃদয় খোলে না"
        },
        "p": [
          {
            "en": "A second Companion makes the same refusal in Sahih Muslim (96), in a story Ibn Kathir also brings here. Usamah ibn Zayd tells that the Prophet ﷺ sent them on a raid against al-Huraqat of Juhaynah. Usamah overtook a man who said la ilaha illa Allah, and struck him with his spear. It weighed on him, and he told the Prophet ﷺ, who said: 'Did he profess \"There is no god but Allah,\" and even then you killed him?' Usamah said the man had professed it out of fear of the weapon.",
            "bn": "আরেকজন সাহাবির একই অস্বীকৃতি আছে সহীহ মুসলিমে (৯৬), আর ইবন কাসীরও এখানে ঘটনাটির উল্লেখ করেন। উসামা ইবন যায়দ (রাঃ) বলেন, নবী ﷺ তাঁদের জুহাইনা গোত্রের হুরাকাতে এক অভিযানে পাঠিয়েছিলেন। উসামা (রাঃ) এক লোককে ধরে ফেললেন। লোকটি বলল লা ইলাহা ইল্লাল্লাহ, তবু তিনি তাকে বর্শা দিয়ে আঘাত করলেন। পরে ব্যাপারটা তাঁর মনে খচখচ করতে লাগল। তিনি নবী ﷺ-কে জানালেন। নবী ﷺ বললেন: 'সে লা ইলাহা ইল্লাল্লাহ বলল, তবু তুমি তাকে মেরে ফেললে?' উসামা (রাঃ) বললেন, অস্ত্রের ভয়ে লোকটি কথাটা বলেছিল।"
          },
          {
            "en": "The Prophet ﷺ said: 'Did you tear his heart in order to find out whether it had professed or not?' He kept repeating it, Usamah says, until he wished he had embraced Islam only that day. In the same report Sa'd swears he will never kill a Muslim until Usamah, the heavy-bellied one, does. A man said: did Allah not say, and fight them until there is no fitnah and the religion, all of it, is for Allah? Sa'd said: 'We fought so that there should be no mischief, but you and your companions wish to fight so that there should be mischief.' Muslim places it in his Sahih.",
            "bn": "নবী ﷺ বললেন: 'তুমি কি তার হৃদয় চিরে দেখেছিলে, সে মন থেকে বলেছে কি না?' উসামা (রাঃ) বলেন, তিনি কথাটা বারবার বলতে থাকলেন, শেষে আমার মনে হলো, হায়, যদি সেদিনই ইসলাম গ্রহণ করতাম! একই বর্ণনায় সা'দ (রাঃ) কসম করে বলেন, উসামা যতক্ষণ কোনো মুসলিমকে হত্যা না করেন, তিনিও করবেন না। তখন এক লোক বলল: আল্লাহ কি বলেননি, ফিতনা না থাকা পর্যন্ত তাদের সঙ্গে লড়ো, আর দ্বীন পুরোটাই আল্লাহর হোক? সা'দ (রাঃ) বললেন: 'আমরা লড়েছিলাম যাতে ফিতনা না থাকে। আর তুমি ও তোমার সঙ্গীরা লড়তে চাও, যাতে ফিতনা হয়।' মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ceasing From What, Exactly",
          "bn": "থামা, কিন্তু কীসে থেকে"
        },
        "p": [
          {
            "en": "Fa-in intahaw: and if they cease. From what, the commentators ask, and here they differ. At-Tabari: from the fitnah, which is shirk, coming over to the true religion with you. Some, he reports, said it means ceasing from fighting, and he rejects that, reasoning that even if the polytheists stopped fighting, fighting them still remained an obligation on the believers until they became Muslim. Ma'arif al-Qur'an counts two ways of desisting: entering Islam, or keeping their own religion while they stop harming the Muslims and enter a treaty.",
            "bn": "ফা ইনিনতাহাও: তারা যদি থেমে যায়। কীসে থেকে থামা? তাফসীরকারেরা প্রশ্নটা তোলেন, আর এখানে তাঁদের মত ভিন্ন। তাবারী বলেন: ফিতনা থেকে, যা শিরক, আর তোমাদের সঙ্গে সত্য দ্বীনে চলে আসা। তিনি জানান, কেউ কেউ বলেছেন এর মানে লড়াই থেকে থামা। তিনি তা মানেননি। তাঁর যুক্তি, মুশরিকরা লড়াই থামালেও তারা মুসলিম না হওয়া পর্যন্ত তাদের সঙ্গে লড়াই মুমিনদের উপর ফরজ ছিল। মাআরিফুল কুরআন থামার দুটি পথ গোনে: ইসলাম গ্রহণ, অথবা নিজেদের ধর্মে থেকেও মুসলিমদের কষ্ট দেওয়া বন্ধ করে চুক্তিতে আসা।"
          },
          {
            "en": "On what follows from ceasing, the readings sit closer. Ibn Kathir: if they cease from disbelief through your fighting, hold back from them even though you do not know their inner selves, for Allah sees what they do; he sets beside it 9:5 and 9:11, and then tells Usamah's story. Ma'arif al-Qur'an draws the same line: believers deal with what they see, and hearts belong to Allah. As-Sa'di: nothing of theirs is hidden from Him. Al-Baghawi notes that Ya'qub read ta'maluna, what you do; and at-Tabari, on the common reading, still says Allah sees you and your deeds.",
            "bn": "থামার পর কী হবে, সে প্রশ্নে ব্যাখ্যাগুলো অনেক কাছাকাছি। ইবন কাসীর বলেন: তোমাদের লড়াইয়ের ফলে তারা কুফর থেকে থেমে গেলে তাদের থেকে হাত গুটিয়ে নাও, তাদের ভেতরের খবর না জানলেও। কারণ তারা যা করে আল্লাহ তা দেখেন। পাশে তিনি রাখেন ৯:৫ ও ৯:১১, তারপর শোনান উসামা (রাঃ)-এর ঘটনা। মাআরিফুল কুরআনও একই রেখা টানে: মুমিনরা চলবে বাইরে যা দেখে তার উপর, হৃদয়ের ভার আল্লাহর। সা'দী বলেন: তাদের কোনো কিছুই তাঁর কাছে গোপন থাকে না। বাগাভী জানান, ইয়াকূব পড়েছেন 'তা'মালূন', অর্থাৎ তোমরা যা করো। আর তাবারী প্রচলিত পাঠেও বলেন, আল্লাহ তোমাদের আর তোমাদের আমল দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One War, Not a Warrant",
          "bn": "এক যুদ্ধের কথা, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse addresses the believers of the Prophet's ﷺ own time about one enemy: in at-Tabari's reading, the Makkan polytheists who had fought them at Badr and might return to fight again; in 'Urwah's account, the people who had driven believers to Abyssinia and then to Madinah. It describes that war. It licenses no violence by anyone today, against any person or community, and this article gives no present-day ruling of any kind.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের যুগের মুমিনদের সম্বোধন করছে, একটি নির্দিষ্ট শত্রুর ব্যাপারে। তাবারীর পাঠে তারা মক্কার সেই মুশরিকরা, যারা বদরে তাঁদের সঙ্গে লড়েছিল আর আবার লড়তে ফিরে আসতে পারত। উরওয়ার বিবরণে তারা সেই লোকেরা, যারা মুমিনদের প্রথমে হাবশায়, পরে মদীনায় ঠেলে পাঠিয়েছিল। আয়াত সেই যুদ্ধের বর্ণনা দেয়। আজ কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কারও কোনো সহিংসতার অনুমতি এ আয়াত দেয় না। আর এ প্রবন্ধ আজকের জন্য কোনো ধরনের বিধান দিচ্ছে না।"
          },
          {
            "en": "The first people to misuse it were men who quoted it at Companions, and the Companions refused. Ibn 'Umar told his questioner that the fitnah of the verse had already ended; Sa'd answered that his questioners wanted to fight so that fitnah would come. Ibn 'Umar weighed the verse against 4:93 and chose blame over blood. Whoever reaches for this verse to justify harm stands with the questioners, not with the Companions who answered them.",
            "bn": "এ আয়াতের অপব্যবহার প্রথম করেছিল সেই লোকেরা, যারা সাহাবিদের সামনে এটি আওড়াত, আর সাহাবিরা তা মানেননি। ইবন উমার (রাঃ) প্রশ্নকারীকে বলেছিলেন, আয়াতের ফিতনা আগেই শেষ হয়ে গেছে। সা'দ (রাঃ) জবাব দিয়েছিলেন, প্রশ্নকারীরা লড়তে চায় যাতে ফিতনা আসে। ইবন উমার (রাঃ) আয়াতটিকে ৪:৯৩-এর পাশে ওজন করে রক্তের বদলে দোষারোপকেই বেছে নিয়েছিলেন। কেউ যদি কারও ক্ষতির পক্ষে যুক্তি হিসেবে এ আয়াত টেনে আনে, সে দাঁড়াল প্রশ্নকারীদের পাশে, জবাব দেওয়া সাহাবিদের পাশে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "All of It, Not a Share",
          "bn": "পুরোটাই, ভাগ নয়"
        },
        "p": [
          {
            "en": "What remains for an ordinary believer is the word kulluhu, all of it. At-Tabari explains the religion as obedience and worship, for Allah purely and for no one else, and Ibn Ishaq speaks of casting off every rival besides Him. A rival need not be carved from stone. Fear of people, love of standing, or one habit kept against His command can each claim a corner of obedience. The verse asks that no corner be held back.",
            "bn": "সাধারণ একজন মুমিনের জন্য যা থেকে যায়, তা 'কুল্লুহূ' শব্দটি: পুরোটাই। তাবারী দ্বীনের ব্যাখ্যা করেন আনুগত্য আর ইবাদত দিয়ে, যা খাঁটিভাবে শুধু আল্লাহর, আর কারও নয়। ইবন ইসহাক বলেন তিনি ছাড়া সব প্রতিদ্বন্দ্বী ছুড়ে ফেলার কথা। প্রতিদ্বন্দ্বী পাথরে খোদাই করা মূর্তিই হতে হবে, এমন নয়। মানুষের ভয়, পদমর্যাদার মোহ, কিংবা তাঁর হুকুমের বিপরীতে আঁকড়ে রাখা একটি অভ্যাস, এর প্রতিটিই আনুগত্যের একেকটা কোণ দখল করে নিতে পারে। আয়াত চায়, কোনো কোণই যেন সরিয়ে রাখা না হয়।"
          },
          {
            "en": "The last clause teaches the other half. Ibn Kathir also cites here the hadith of Abu Musa, which al-Bukhari gives (2810): asked about men who fight for booty, for fame or to be seen, the Prophet ﷺ said, 'He who fights that Allah's Word should be superior, fights in Allah's Cause.' In quarrels at home or at work the questions carry over: am I contending for the truth or for my standing, and when the other side stops, do I stop too, leaving hearts to Him who sees them?",
            "bn": "শেষ অংশ শেখায় বাকি অর্ধেক। ইবন কাসীর এখানে আবু মূসা (রাঃ)-এর হাদীসও আনেন, যা বুখারী বর্ণনা করেছেন (২৮১০)। কেউ গনিমতের জন্য লড়ে, কেউ নামের জন্য, কেউ লোককে দেখানোর জন্য, এদের কে আল্লাহর পথে? প্রশ্নের জবাবে নবী ﷺ বলেন: 'যে লড়ে আল্লাহর কালিমা সমুন্নত রাখার জন্য, সে-ই আল্লাহর পথে।' ঘরে বা কর্মস্থলের বিবাদেও প্রশ্নগুলো থেকে যায়। আমি কি সত্যের জন্য লড়ছি, নাকি নিজের অবস্থানের জন্য? আর অন্য পক্ষ থেমে গেলে আমিও কি থামি, হৃদয়ের ভার তাঁর হাতে ছেড়ে, যিনি সব দেখেন?"
          }
        ]
      }
    ]
  },
  "8:41": {
    "sections": [
      {
        "h": {
          "en": "Know, Then Divide",
          "bn": "আগে জানা, তারপর বণ্টন"
        },
        "p": [
          {
            "en": "Wa-'lamu: and know. The verse before, 8:40, closed on Allah as the believers' Protector, the best Protector and the best Helper; this verse turns to what the battle left behind. Ghanimtum, you have gained. Al-Qurtubi notes that in the language ghanima is whatever is obtained by effort, and that the law narrowed the word to the disbelievers' property taken by victory and force. As-Sa'di adds: whether little or much. Then 8:42 returns to the valley and the two camps.",
            "bn": "ওয়া'লামূ: আর জেনে রাখো। আগের আয়াত ৮:৪০ শেষ হয়েছিল এই কথায় যে আল্লাহই মুমিনদের অভিভাবক, কত উত্তম অভিভাবক, কত উত্তম সাহায্যকারী। এবার আয়াতটি চোখ ফেরায় যুদ্ধ যা রেখে গেছে তার দিকে। গানিমতুম, তোমরা যা লাভ করেছ। কুরতুবী বলেন, ভাষার দিক থেকে গানীমা হলো চেষ্টা করে যা পাওয়া যায়। শরীয়ত শব্দটিকে সীমিত করেছে কাফেরদের সেই সম্পদে, যা বিজয় আর শক্তির জোরে হাতে আসে। সা'দী জুড়ে দেন: অল্প হোক বা বেশি। এরপর ৮:৪২ আবার ফিরে যায় উপত্যকায়, দুই শিবিরের অবস্থানে।"
          },
          {
            "en": "Min shay'in, of anything, widens the net as far as it will go. At-Tabari says it means whatever carries the name of a thing, among the goods that fell to division, even the thread and the needle. Ibn Kathir reads the phrase as emphasis that the fifth is taken from everything, small and large, down to the thread and the needle, and sets 3:161 beside it: whoever takes by stealth will bring what he took on the Day of Resurrection. The verse opens by counting the smallest object.",
            "bn": "মিন শাইয়িন, যে কোনো জিনিস থেকে। এ শব্দ জালটা যতদূর পারা যায় ছড়িয়ে দেয়। তাবারী বলেন, বণ্টনের আওতায় আসা মালের মধ্যে যাকেই 'জিনিস' বলা যায়, সবই এর ভেতরে, এমনকি সুতা আর সুই। ইবন কাসীর এ শব্দকে জোর দেওয়ার ভাষা হিসেবে পড়েন। ছোট-বড় সব কিছু থেকেই এক-পঞ্চমাংশ বের করতে হবে, সুতা আর সুই পর্যন্ত। এর পাশে তিনি রাখেন ৩:১৬১: যে গোপনে আত্মসাৎ করবে, কিয়ামতের দিন সে আত্মসাৎ করা জিনিস নিয়েই হাজির হবে। আয়াতের শুরুটাই হয় সবচেয়ে ছোট জিনিসটা গুনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken by Force, or by Peace",
          "bn": "যুদ্ধে পাওয়া, না সন্ধিতে"
        },
        "p": [
          {
            "en": "Al-Baghawi calls ghanima and fay' two names for wealth the Muslims obtain from the disbelievers. Some held the two to be one; others told them apart: ghanima is taken by force through fighting, fay' comes by settlement without it. Ibn Kathir gives the distinction as the school of al-Shafi'i and a body of scholars, counting as fay' what a peace secures, heirless estates, jizya and land tax. At-Tabari reports Sufyan ath-Thawri: a fifth is taken from ghanima, but fay' carries no fifth.",
            "bn": "বাগাভী বলেন, গানীমা আর ফাই দুটি নাম, দুটিই কাফেরদের কাছ থেকে মুসলমানদের হাতে আসা সম্পদের। কারও মতে দুটি একই। অন্যরা পার্থক্য করেছেন: লড়াই করে শক্তির জোরে যা নেওয়া হয় তা গানীমা, আর লড়াই ছাড়া সন্ধির মাধ্যমে যা আসে তা ফাই। ইবন কাসীর এ পার্থক্যকে ইমাম শাফেয়ী ও একদল আলেমের মত বলে উল্লেখ করেন। ফাই-এর মধ্যে তিনি গোনেন সন্ধিতে পাওয়া সম্পদ, ওয়ারিসহীন সম্পত্তি, জিযিয়া আর ভূমিকর। তাবারী সুফিয়ান সাওরীর কথা আনেন: গানীমা থেকে এক-পঞ্চমাংশ বের হয়, কিন্তু ফাই থেকে হয় না।"
          },
          {
            "en": "A claim of abrogation sits on each side of the verse. At-Tabari reports Qatada treating the two words as one and saying that 8:41 abrogated 59:7, which had given fay' to the same named groups. At-Tabari rejects this: nothing in either verse cancels the ruling of the other. Ibn Kathir calls it far-fetched, because this verse came down after Badr while 59:7 concerned Banu an-Nadir, and the historians of the campaigns agree without exception that Banu an-Nadir came after Badr.",
            "bn": "আয়াতের দুই দিকেই রহিত হওয়ার একটি করে দাবি আছে। তাবারী কাতাদার মত আনেন। তিনি দুটি শব্দকে একই অর্থে ধরতেন। তাঁর মতে ৮:৪১ রহিত করেছে ৫৯:৭-কে, যেখানে ফাই দেওয়া হয়েছিল ঠিক এই নামধারী শ্রেণিগুলোকে। তাবারী এ মত মানেন না। তাঁর যুক্তি, কোনো আয়াতেই এমন কিছু নেই যা অন্যটির বিধান বাতিল করে। ইবন কাসীর একে দূরের কথা বলেন। কারণ এ আয়াত নেমেছে বদরের পরে, আর ৫৯:৭ বনু নাযীরের ঘটনা নিয়ে। যুদ্ধ-ইতিহাসের আলেমরা একবাক্যে একমত যে বনু নাযীরের ঘটনা বদরের পরের।"
          },
          {
            "en": "The second claim faces the surah's opening. Al-Qurtubi records that, for the majority, this verse abrogated 8:1, where the spoils were declared to belong to Allah and the Messenger. He also reports a minority who held 8:1 still standing, with the spoils left wholly to the Prophet and the leaders after him to keep or share. He rejects that, because the verse assigns the gain to those who gained it and names only the fifth. On his reading, 8:1 then concerns the extra a leader may grant before the division.",
            "bn": "দ্বিতীয় দাবিটি সূরার শুরুর দিকে মুখ করা। কুরতুবী লেখেন, অধিকাংশ আলেমের মতে এ আয়াত ৮:১-কে রহিত করেছে, যেখানে বলা হয়েছিল যুদ্ধলব্ধ সম্পদ আল্লাহ ও রসূলের। তিনি একটি সংখ্যালঘু মতও আনেন। তাদের মতে ৮:১ এখনো বহাল, আর গানীমা পুরোটাই নবী ﷺ-এর হাতে, তাঁর পরে শাসকদের হাতে, চাইলে রাখবেন, চাইলে ভাগ করবেন। কুরতুবী এ মত প্রত্যাখ্যান করেন। কারণ আয়াত প্রাপ্তিকে যারা পেয়েছে তাদের সঙ্গেই জুড়েছে, আর আলাদা করে নাম বলেছে শুধু পঞ্চমাংশের। তাঁর ব্যাখ্যায় ৮:১ তখন সেই বাড়তি দানের কথা, যা বণ্টনের আগে শাসক কাউকে দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening Words or a Share",
          "bn": "শুরুর কথা, নাকি আলাদা ভাগ"
        },
        "p": [
          {
            "en": "Fa-anna lillahi khumusahu: then a fifth of it is for Allah. Does Allah hold a share of His own? Al-Baghawi says most commentators and jurists read lillahi as an opening of speech for blessing, Allah ascribing this wealth to Himself for its honour, not a portion set apart for Him, since this world and the next are all His. For this he names al-Hasan, Qatada, Ata', Ibrahim and ash-Sha'bi: the shares of Allah and the Messenger are one. At-Tabari reports al-Hasan ibn Muhammad ibn al-Hanafiyya: this is an opening of speech; to Allah belong this world and the next.",
            "bn": "ফাআন্না লিল্লাহি খুমুসাহু: তার এক-পঞ্চমাংশ আল্লাহর। আল্লাহর কি নিজের আলাদা কোনো ভাগ আছে? বাগাভী বলেন, অধিকাংশ মুফাসসির ও ফকীহ লিল্লাহি-কে পড়েন বরকতের জন্য কথার সূচনা হিসেবে। আল্লাহ এ সম্পদের মর্যাদা বোঝাতে একে নিজের দিকে সম্পর্কিত করেছেন। তাঁর জন্য আলাদা করে রাখা কোনো ভাগ এখানে উদ্দেশ্য নয়, কারণ দুনিয়া আর আখিরাত সবই তো তাঁর। এ মতের পক্ষে তিনি নাম নেন হাসান, কাতাদা, আতা, ইবরাহীম ও শা'বীর: আল্লাহর ভাগ আর রসূলের ভাগ একই। তাবারী হাসান ইবন মুহাম্মাদ ইবনুল হানাফিয়্যার কথা আনেন: এ হলো কথার সূচনা, দুনিয়া ও আখিরাত আল্লাহরই।"
          },
          {
            "en": "The other side is nearly a lone voice. Abu al-'Aliya held that the fifth splits into six, Allah's share going to the Ka'ba. Ibn Kathir reports from him that the Prophet would strike his hand into the fifth, set what his palm closed on for the Ka'ba as Allah's share, and divide the rest in five. At-Tabari prefers the opening-words reading because the authorities agreed the fifth may not be divided into six, and he knows no one besides Abu al-'Aliya who said otherwise. Al-Baghawi also calls five the sounder view.",
            "bn": "বিপরীত মতটি প্রায় একক কণ্ঠ। আবুল আলিয়ার মতে পঞ্চমাংশ ভাগ হবে ছয়টি অংশে, আর আল্লাহর অংশ যাবে কা'বার জন্য। ইবন কাসীর তাঁর সূত্রে বর্ণনা করেন, নবী ﷺ পঞ্চমাংশের স্তূপে হাত ঢোকাতেন। মুঠোয় যা উঠত, আল্লাহর অংশ হিসেবে তা কা'বার জন্য রাখতেন, তারপর বাকিটা পাঁচ ভাগ করতেন। তাবারী সূচনা-বাক্যের মতটিকেই অগ্রাধিকার দেন। কারণ আলেমরা একমত যে পঞ্চমাংশকে ছয়টি ভাগে ভাগ করা চলে না, আর আবুল আলিয়া ছাড়া এমন কথা আর কেউ বলেছেন বলে তাঁর জানা নেই। বাগাভীও পাঁচ ভাগকেই বেশি সঠিক বলেন।"
          },
          {
            "en": "Why name Allah at all? Al-Qurtubi answers that He opened the rulings on fay' and the fifth with His own name because they are the most honourable kind of gain, and did not ascribe charity to Himself, because charity is what is washed off people's wealth. Ma'arif al-Qur'an adds that the word marks the portion of the Prophet and his family as coming from Allah directly, not through people's alms. At-Tabari reports through al-Hasan that Abu Bakr (RA) willed a fifth of his estate, saying: shall I not be content, from my wealth, with what Allah was content with for Himself?",
            "bn": "তাহলে আল্লাহর নাম আনা হলো কেন? কুরতুবীর জবাব, ফাই আর পঞ্চমাংশের বিধান আল্লাহ নিজের নাম দিয়ে শুরু করেছেন, কারণ উপার্জনের মধ্যে এ দুটিই সবচেয়ে মর্যাদাপূর্ণ। সদকাকে তিনি নিজের দিকে সম্পর্কিত করেননি, কারণ সদকা মানুষের সম্পদের ধোয়া ময়লা। মাআরিফুল কুরআন যোগ করে, এ শব্দ বুঝিয়ে দেয় যে নবী ﷺ ও তাঁর পরিবারের অংশ সরাসরি আল্লাহর কাছ থেকে আসে, মানুষের দান-খয়রাতের পথ ধরে নয়। তাবারী হাসানের সূত্রে বর্ণনা করেন, আবু বকর (রাঃ) নিজের সম্পদের এক-পঞ্চমাংশ ওসিয়ত করে গিয়েছিলেন। তিনি বলেছিলেন: আল্লাহ নিজের জন্য যতটুকুতে সন্তুষ্ট হয়েছেন, আমার সম্পদ থেকে আমি কি ততটুকুতে সন্তুষ্ট হব না?"
          }
        ]
      },
      {
        "h": {
          "en": "Five Heads, Six, or Three",
          "bn": "পাঁচ, ছয়, নাকি তিন ভাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts six views on dividing the fifth; the last three are named for imams. Al-Shafi'i: into five, the share of Allah and His Messenger being one, spent on the believers' common interests, and the other parts going to the four named groups. Abu Hanifa: into three, orphans, the needy and the traveller, because the kin's portion lapsed with the Prophet's death just as his own share did. Malik: the matter is left to the leader's judgment, who gives the kin by his own effort and spends the rest on the Muslims' interests.",
            "bn": "পঞ্চমাংশ কীভাবে ভাগ হবে, এ নিয়ে কুরতুবী ছয়টি মত গুনেছেন। শেষ তিনটি তিনজন ইমামের নামে। ইমাম শাফেয়ীর মতে ভাগ হবে পাঁচে। আল্লাহ ও রসূলের অংশ একটিই, তা খরচ হবে মুমিনদের সাধারণ কল্যাণে, আর বাকি অংশগুলো যাবে নাম নেওয়া চারটি শ্রেণির কাছে। ইমাম আবু হানিফার মতে ভাগ তিনটি: ইয়াতীম, মিসকীন আর মুসাফির। নবী ﷺ-এর ইন্তেকালের সঙ্গে তাঁর নিজের অংশ যেমন উঠে গেছে, তাঁর আত্মীয়দের অংশও তেমনি উঠে গেছে। ইমাম মালিকের মতে বিষয়টি শাসকের বিবেচনার উপর ছেড়ে দেওয়া। তিনি নিজের ইজতিহাদ অনুযায়ী আত্মীয়দের দেবেন, বাকিটা খরচ করবেন মুসলমানদের কল্যাণে।"
          },
          {
            "en": "As-Sa'di sets out five equal parts, then notes in a bracket that some commentators keep the fifth within these groups without requiring equal shares, following the public good, and he calls that the better view. Ma'arif al-Qur'an argues likewise: one kinsman may also be an orphan, needy and a traveller, yet nobody gives him four shares, so these are heads of spending, not fixed entitlements. The article records these legal readings and takes no side.",
            "bn": "সা'দী প্রথমে পাঁচটি সমান অংশের কথা বলেন। তারপর বন্ধনীর ভেতরে উল্লেখ করেন, কোনো কোনো মুফাসসিরের মতে পঞ্চমাংশ এই শ্রেণিগুলোর মধ্যেই থাকবে, তবে সমান ভাগ জরুরি নয়, চলবে জনকল্যাণের বিবেচনায়। সা'দী এ মতকেই উত্তম বলেন। মাআরিফুল কুরআনও একই যুক্তি দেয়। একজন আত্মীয় একসঙ্গে ইয়াতীম, অভাবী আর মুসাফিরও হতে পারেন, অথচ কেউ তাঁকে চারটি অংশ দেয় না। তাই এগুলো খরচের খাত, নির্দিষ্ট প্রাপ্য নয়। এ প্রবন্ধ ফিকহের এই মতগুলো শুধু তুলে ধরে, কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Messenger Was Gone",
          "bn": "রসূল ﷺ চলে যাওয়ার পর"
        },
        "p": [
          {
            "en": "What became of the Prophet's own share after his death? Ibn Kathir lists the answers: to whoever holds authority after him; to the Muslims' common interests; back to the remaining groups, as at-Tabari chose; or, together with the kin's share, to the orphans, the needy and the traveller, which at-Tabari calls the view of a group in Iraq. Al-Baghawi and Ibn Kathir both report, through al-A'mash from Ibrahim, that Abu Bakr and Umar (RA) put the Prophet's share into horses and weapons.",
            "bn": "ইন্তেকালের পর নবী ﷺ-এর নিজের অংশের কী হলো? ইবন কাসীর উত্তরগুলো সাজিয়ে দেন। এক মতে তা পাবেন তাঁর পরের শাসক। আরেক মতে তা যাবে মুসলমানদের সাধারণ কল্যাণে। আরেক মতে তা ফিরে যাবে বাকি শ্রেণিগুলোর কাছে, তাবারী এ মতই বেছে নিয়েছেন। আরেক মতে আত্মীয়দের অংশসহ তা যাবে ইয়াতীম, মিসকীন ও মুসাফিরের কাছে; তাবারী একে ইরাকের একদল আলেমের মত বলেছেন। বাগাভী ও ইবন কাসীর দুজনেই আ'মাশের সূত্রে ইবরাহীম থেকে বর্ণনা করেন, আবু বকর ও উমর (রাঃ) নবী ﷺ-এর অংশ ঘোড়া আর অস্ত্রের পেছনে খরচ করতেন।"
          },
          {
            "en": "The kin's share divides the scholars further. Al-Baghawi says most of them, Malik and al-Shafi'i among them, hold that it still stands; the people of juristic opinion hold that it does not, and send both shares back into the fifth for three groups; others give it to the poor among the kin only. Ma'arif al-Qur'an reports Abu Hanifa's reasoning: the Prophet gave his kin for two reasons, their need and their support in establishing and defending the faith. The second ended with his death; the first remains, so their poor are to be preferred.",
            "bn": "আত্মীয়দের অংশ নিয়ে আলেমদের মতভেদ আরও বেশি। বাগাভী বলেন, অধিকাংশের মতে, যাঁদের মধ্যে ইমাম মালিক ও ইমাম শাফেয়ীও আছেন, এ অংশ আজও বহাল। আসহাবুর রায় বলেন বহাল নেই। তাঁরা দুটি অংশই পঞ্চমাংশে ফিরিয়ে তিনটি শ্রেণির মধ্যে ভাগ করেন। কেউ কেউ বলেন, শুধু আত্মীয়দের মধ্যে যারা গরিব তারাই পাবে। মাআরিফুল কুরআন ইমাম আবু হানিফার যুক্তি তুলে ধরে। নবী ﷺ আত্মীয়দের দিতেন দুই কারণে: তাদের অভাব, আর দ্বীন প্রতিষ্ঠা ও রক্ষায় তাদের সহযোগিতা। দ্বিতীয় কারণটি তাঁর ইন্তেকালের সঙ্গে শেষ হয়ে গেছে, প্রথমটি রয়ে গেছে। তাই তাদের গরিবদের অগ্রাধিকার দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hashim and al-Muttalib, Joined",
          "bn": "হাশিম ও মুত্তালিব, এক সুতোয় গাঁথা"
        },
        "p": [
          {
            "en": "Who are dhu l-qurba, the near kin? Al-Qurtubi gives three answers. All of Quraysh, held by some early scholars. Banu Hashim and Banu al-Muttalib, held by al-Shafi'i, Ahmad, Qatada and others. Banu Hashim alone, from Ali ibn al-Husayn, and the view of Malik, ath-Thawri and al-Awza'i. The Muyassar and as-Sa'di take the second; for the Muyassar, the fifth replaces the charity that is unlawful for them. Do their rich share with their poor? As-Sa'di says yes, since kinship alone is the cause; al-Baghawi also records some who give to their poor only.",
            "bn": "যুল কুরবা, নিকটাত্মীয় কারা? কুরতুবী তিনটি উত্তর দেন। এক, গোটা কুরাইশ; পূর্ববর্তীদের কেউ কেউ এ মত দিয়েছেন। দুই, বনু হাশিম ও বনু মুত্তালিব; এ মত ইমাম শাফেয়ী, আহমাদ, কাতাদা ও আরও অনেকের। তিন, শুধু বনু হাশিম; এ মত আলী ইবনুল হুসাইন থেকে বর্ণিত, আর ইমাম মালিক, সাওরী ও আওযায়ীরও এই মত। মুয়াসসার ও সা'দী দুজনেই দ্বিতীয় মতটি নেন। মুয়াসসার কারণও বলে: সদকা তাদের জন্য হালাল নয়, তাই সদকার বদলে তাদের পঞ্চমাংশ দেওয়া হয়েছে। তাদের ধনী আর গরিব কি সমান পাবে? সা'দী বলেন হ্যাঁ, কারণ এখানে কারণ শুধু আত্মীয়তা। বাগাভী আবার এমন কয়েকজনের মত আনেন, যাঁরা শুধু গরিবদের দেন।"
          },
          {
            "en": "The second view rests on a report in Sahih al-Bukhari (3140). Jubayr ibn Mut'im (RA) said: I and Uthman ibn Affan walked to the Messenger of Allah ﷺ and we said, O Messenger of Allah, you gave Banu al-Muttalib and left us out, though we and they stand in one same relation to you. The Messenger of Allah ﷺ said: Banu al-Muttalib and Banu Hashim are one thing. Al-Bukhari adds, through al-Layth from Yunus, that Jubayr said: the Prophet ﷺ did not apportion anything to Banu Abd Shams or to Banu Nawfal. Al-Bukhari's own grading is that he placed it in his Sahih.",
            "bn": "দ্বিতীয় মতের ভিত্তি সহীহ বুখারীর একটি বর্ণনা (৩১৪০)। জুবাইর ইবন মুতইম (রাঃ) বলেন: আমি আর উসমান ইবন আফফান রসূলুল্লাহ ﷺ-এর কাছে হেঁটে গেলাম। আমরা বললাম, হে আল্লাহর রসূল, আপনি বনু মুত্তালিবকে দিলেন, আর আমাদের বাদ রাখলেন, অথচ আপনার সঙ্গে আমাদের আর তাদের সম্পর্ক একই পর্যায়ের। রসূলুল্লাহ ﷺ বললেন: বনু মুত্তালিব আর বনু হাশিম একই জিনিস। বুখারী লাইস থেকে, তিনি ইউনুস থেকে, এর সঙ্গে জুবাইরের এ কথাটুকু যোগ করেন: নবী ﷺ বনু আবদে শামস ও বনু নাওফালকে কোনো ভাগ দেননি। বুখারী নিজে একে সহীহ গ্রন্থে স্থান দিয়েছেন, এটাই তাঁর মান নির্ধারণ।"
          },
          {
            "en": "Why al-Muttalib and not the other cousins? Ibn Kathir explains that Banu al-Muttalib stood with Banu Hashim before Islam and in its first years, and went into the valley with them to shield the Prophet. Abd Shams and Nawfal, cousins as close, did not. At-Tabari judges this soundest: the kin are Banu Hashim and their allies Banu al-Muttalib, because a people's ally is one of them, and because the report is sound.",
            "bn": "অন্য চাচাতো গোত্র বাদ দিয়ে শুধু মুত্তালিব কেন? ইবন কাসীর ব্যাখ্যা করেন, ইসলামের আগে এবং ইসলামের প্রথম দিকে বনু মুত্তালিব বনু হাশিমের পাশে দাঁড়িয়েছিল। নবী ﷺ-কে আগলে রাখতে তারা বনু হাশিমের সঙ্গে গিরিসংকটে আটকা পড়েছিল। আবদে শামস আর নাওফাল সমান নিকট আত্মীয় হয়েও তা করেনি। তাবারী এ মতকেই সবচেয়ে সঠিক বলেন: আত্মীয় হলো বনু হাশিম এবং তাদের মিত্র বনু মুত্তালিব, কারণ কোনো গোত্রের মিত্র তাদেরই একজন, আর এ বিষয়ে বর্ণনাটিও সহীহ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Condition Called Belief",
          "bn": "ঈমানের শর্তে বাঁধা বণ্টন"
        },
        "p": [
          {
            "en": "In kuntum amantum bi-llah: if you have believed in Allah. Al-Qurtubi reports that al-Zajjaj, from a group, tied this condition back to 8:40: Allah is your Protector, if you believe. Others tied it to the verse's opening word, know, and Ibn Atiyya calls that correct, because know carries an order to yield to Allah's command on the spoils. As-Sa'di puts it plainly: Allah made paying the fifth as it is due a condition of faith.",
            "bn": "ইন কুনতুম আমানতুম বিল্লাহ: যদি তোমরা আল্লাহর উপর ঈমান এনে থাকো। কুরতুবী জানান, যাজ্জাজ একদলের বরাতে এ শর্তকে জুড়েছেন পেছনের ৮:৪০ আয়াতের সঙ্গে: আল্লাহ তোমাদের অভিভাবক, যদি তোমরা ঈমান এনে থাকো। অন্যরা একে জুড়েছেন এ আয়াতের শুরুর শব্দ 'জেনে রাখো'-র সঙ্গে। ইবন আতিয়্যা এ মতকেই সঠিক বলেন, কারণ 'জেনে রাখো' কথাটির ভেতরেই আছে গানীমার ব্যাপারে আল্লাহর হুকুম মেনে নেওয়ার নির্দেশ। সা'দী সোজা কথায় বলেন: পঞ্চমাংশ যথাযথভাবে আদায় করাকে আল্লাহ ঈমানের শর্ত বানিয়েছেন।"
          },
          {
            "en": "Ibn Kathir cites the delegation of Abd al-Qays, in Sahih al-Bukhari (53) from Ibn Abbas. In that longer report, the Prophet ﷺ ordered them to believe in Allah alone and asked: Do you know what belief in Allah alone is? They said: Allah and His Messenger know best. He said: Testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving zakat, fasting Ramadan, and that you give the fifth from the spoils. The report is not about this verse. Ibn Kathir notes al-Bukhari's chapter for it: paying the fifth is part of faith.",
            "bn": "ইবন কাসীর এর সমর্থনে আনেন আবদুল কায়স গোত্রের প্রতিনিধিদলের ঘটনা, যা সহীহ বুখারীতে (৫৩) ইবন আব্বাস (রাঃ) থেকে বর্ণিত। সেই দীর্ঘ বর্ণনায় নবী ﷺ তাদের এক আল্লাহর উপর ঈমান আনার নির্দেশ দেন এবং জিজ্ঞেস করেন: তোমরা কি জানো, এক আল্লাহর উপর ঈমান কী? তারা বলল: আল্লাহ ও তাঁর রসূলই ভালো জানেন। তিনি বললেন: এ সাক্ষ্য দেওয়া যে আল্লাহ ছাড়া কোনো ইলাহ নেই এবং মুহাম্মাদ আল্লাহর রসূল, সালাত কায়েম করা, যাকাত দেওয়া, রমজানের রোজা রাখা, আর গানীমা থেকে পঞ্চমাংশ দিয়ে দেওয়া। বর্ণনাটি এ আয়াত নিয়ে নয়। ইবন কাসীর জানান, বুখারী এর অধ্যায়ের নাম দিয়েছেন: পঞ্চমাংশ আদায় ঈমানের অংশ।"
          },
          {
            "en": "Wa ma anzalna 'ala 'abdina yawma l-furqan: and what We sent down to Our servant on the day of the criterion. Al-Baghawi takes what was sent down to be 8:1 on the spoils; for the Muyassar it is the signs, the reinforcements and the victory. The day is Badr, when, in at-Tabari's words, Allah separated truth from falsehood, the day the two hosts met. Ibn Kathir reports from Urwa a Friday, the nineteenth or the seventeenth of Ramadan, and holds the seventeenth correct among the historians; al-Baghawi gives the same.",
            "bn": "ওয়া মা আনযালনা আলা আবদিনা ইয়াওমাল ফুরকান: আর মীমাংসার দিনে আমি আমার বান্দার উপর যা নাযিল করেছিলাম। বাগাভীর মতে নাযিল হওয়া জিনিসটি গানীমা নিয়ে ৮:১ আয়াত। মুয়াসসারের মতে নিদর্শন, সাহায্যকারী বাহিনী আর বিজয়। দিনটি বদরের দিন। তাবারীর ভাষায়, সেদিন আল্লাহ সত্য আর মিথ্যাকে আলাদা করে দেন, যেদিন দুই বাহিনী মুখোমুখি হয়। ইবন কাসীর উরওয়া থেকে বর্ণনা করেন, দিনটি ছিল শুক্রবার, রমজানের ১৯ অথবা ১৭ তারিখ। তিনি ১৭ তারিখকেই যুদ্ধ-ইতিহাসবিদদের কাছে সঠিক বলেন। বাগাভীও একই তারিখ দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weak Named at Victory",
          "bn": "বিজয়ের দিনে দুর্বলের নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes al-Asma'i: a quarter before Islam, a fifth in Islam. The chief of a pre-Islamic raid took a quarter of the spoils and picked the choicest items; Allah, al-Qurtubi says, set the religion in order with this verse. The leader's cut became a fifth with names on it, and most of those names belong to people who were not on the field. Ma'arif al-Qur'an adds that no law could guard every item in the chaos of a battlefield; fear of Allah kept the hands clean.",
            "bn": "কুরতুবী আসমায়ীর কথা উদ্ধৃত করেন: জাহিলিয়াতে চার ভাগের এক ভাগ, ইসলামে পাঁচ ভাগের এক ভাগ। ইসলামের আগে অভিযানের সর্দার গানীমার এক-চতুর্থাংশ নিত, আর বেছে বেছে সেরা জিনিসগুলো তুলে নিত। কুরতুবী বলেন, এ আয়াত দিয়ে আল্লাহ দ্বীনকে সুবিন্যস্ত করেছেন। সর্দারের ভাগ হয়ে গেল নাম লেখা এক-পঞ্চমাংশ, আর সেই নামগুলোর বেশির ভাগ এমন মানুষের, যারা রণক্ষেত্রে ছিল না। মাআরিফুল কুরআন যোগ করে, যুদ্ধক্ষেত্রের বিশৃঙ্খলায় কোনো আইন প্রতিটি জিনিস পাহারা দিতে পারত না। হাত পরিষ্কার রেখেছিল আল্লাহর ভয়।"
          },
          {
            "en": "Read today, the verse is a description, not a commission. It records how the spoils of Badr and of the Prophet's campaigns were divided; its legal rulings belong to the jurists' books. It gives no ruling for any present war, state or armed group, and licenses no one to take anything from anyone in its name. Nor does the defeat of the Quraysh at Badr license anything against any living person or community. What it leaves the reader is a question about gain: before I count what is mine, whose names are already on it?",
            "bn": "আজ পড়লে আয়াতটি একটি বিবরণ, কোনো দায়িত্ব অর্পণ নয়। বদর আর নবী ﷺ-এর অভিযানগুলোর গানীমা কীভাবে ভাগ হয়েছিল, আয়াত তা লিখে রাখে। এর ফিকহি বিধান ফকীহদের কিতাবের বিষয়। বর্তমানের কোনো যুদ্ধ, রাষ্ট্র বা সশস্ত্র দলের জন্য এ আয়াত কোনো বিধান দেয় না। এর নামে কারও কাছ থেকে কিছু নিয়ে নেওয়ার অনুমতিও কাউকে দেয় না। বদরে কুরাইশের পরাজয়ও আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পাঠকের জন্য আয়াত রেখে যায় প্রাপ্তি নিয়ে একটি প্রশ্ন: যা আমার, তা গোনার আগে, এর গায়ে আগে থেকে কাদের নাম লেখা আছে?"
          }
        ]
      }
    ]
  },
  "8:43": {
    "sections": [
      {
        "h": {
          "en": "Hearing, Knowing, Then a Dream",
          "bn": "সর্বশ্রোতা, সর্বজ্ঞ, তারপর স্বপ্ন"
        },
        "p": [
          {
            "en": "The verse opens on idh, when, as 8:42 did, and stays on the day of Badr. The verse before it placed the two camps on either side of the valley, the caravan below, and closed on two names: Allah is Hearing, Knowing. This verse moves from the ground the armies could see to what the Prophet ﷺ was shown while he slept. It speaks to him in the singular: when Allah showed them to you in your sleep, few.",
            "bn": "আয়াতের শুরু ইয, অর্থাৎ যখন। ৮:৪২ আয়াতও শুরু হয়েছিল এই শব্দে, আর আলোচনা এখনো বদরের দিনেই। আগের আয়াত দুই বাহিনীকে উপত্যকার কাছের আর দূরের প্রান্তে দাঁড় করিয়েছে, কাফেলা ছিল নিচের দিকে। তার শেষ দুটি নাম: আল্লাহ সর্বশ্রোতা, সর্বজ্ঞ। সৈন্যরা চোখে যে মাঠ দেখছিল, এ আয়াত তা ছেড়ে চলে আসে নবী ﷺ ঘুমের মধ্যে যা দেখেছিলেন সেখানে। সম্বোধন একবচনে, সরাসরি তাঁকে: যখন আল্লাহ তোমাকে তোমার ঘুমে তাদের অল্প করে দেখালেন।"
          },
          {
            "en": "At-Tabari joins the two verses in his first sentence. He reads the idh as hanging on the names that closed 8:42: Allah, O Muhammad, hears what your Companions say and knows what they keep to themselves, when He shows you your enemy and theirs in your sleep as few. On this reading the dream is an instance of that hearing and knowing. Allah knew what the Companions were saying and what they were holding back, before the dream came.",
            "bn": "তাবারী প্রথম বাক্যেই দুই আয়াতকে জুড়ে দেন। তাঁর পাঠে এই ইয ঝুলে আছে ৮:৪২-এর শেষের নাম দুটির সঙ্গে। অর্থ দাঁড়ায়: হে মুহাম্মাদ, তোমার সাহাবীরা যা বলে আল্লাহ তা শোনেন, আর যা মনে চেপে রাখে তা জানেন, যখন তিনি তোমাকে ঘুমের মধ্যে তোমার ও তাদের শত্রুকে অল্প করে দেখান। এভাবে পড়লে স্বপ্নটা সেই শোনা আর জানারই একটা নমুনা। সাহাবীরা মুখে কী বলছিলেন আর মনে কী লুকিয়ে রাখছিলেন, আল্লাহ দুটোই জানতেন। স্বপ্ন এসেছিল তার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asleep, or Through the Eye",
          "bn": "ঘুমে, নাকি চোখে"
        },
        "p": [
          {
            "en": "Fi manamika: in your manam. Most of the commentators read the word as sleep. Mujahid, in a report at-Tabari gives with its chain, says Allah showed them to him in his sleep as few, and he told his Companions. Ibn Kathir adds that Ibn Ishaq and others said the same. Al-Baghawi glosses manam as nawm, sleep. Al-Muyassar keeps the verse's own word, and as-Sa'di uses ru'ya, the vision of sleep.",
            "bn": "ফী মানামিকা: তোমার মানামে। অধিকাংশ তাফসীরকার শব্দটিকে ঘুম অর্থে নেন। মুজাহিদের বর্ণনা তাবারী সনদসহ এনেছেন: আল্লাহ তাঁকে ঘুমের মধ্যে তাদের অল্প দেখালেন, আর তিনি সাহাবীদের তা জানালেন। ইবন কাসীর যোগ করেন, ইবন ইসহাক এবং আরও কয়েকজনও একই কথা বলেছেন। বাগাভী মানামের অর্থ লেখেন নাওম, মানে ঘুম। মুয়াসসার আয়াতের শব্দটিই রেখে দেয়, আর সা'দী ব্যবহার করেন রুইয়া, অর্থাৎ ঘুমের মধ্যে দেখা দৃশ্য।"
          },
          {
            "en": "A second reading takes manam as the place of sleep, which is the eye. Ibn Kathir relays it from al-Hasan through Ibn Abi Hatim, with the chain: in your sleep means with your eye. Al-Qurtubi and al-Baghawi carry the same view from al-Hasan, al-Baghawi with the reason that the eye is where sleep lodges. At-Tabari records it without a name, as what some have claimed: that manam here is the eye a person sleeps with, as if the verse said: Allah showed them in your eye as few.",
            "bn": "দ্বিতীয় এক পাঠে মানাম মানে ঘুমের জায়গা, অর্থাৎ চোখ। ইবন কাসীর এ মত আনেন হাসান থেকে, ইবন আবী হাতিমের সূত্রে, সনদসহ: তোমার ঘুমে মানে তোমার চোখে। কুরতুবী আর বাগাভীও হাসানের এই মত উল্লেখ করেন। বাগাভী কারণও বলেন: ঘুম তো চোখেই আসে। তাবারী মতটি আনেন কারও নাম না নিয়ে, কেউ কেউ এমন দাবি করেছে বলে। তাদের কথায় মানাম এখানে সেই চোখ, যা দিয়ে মানুষ ঘুমায়। যেন আয়াত বলছে, আল্লাহ তোমার চোখে তাদের অল্প দেখালেন।"
          },
          {
            "en": "Two commentators weigh the views. Ibn Kathir calls al-Hasan's reading gharib, odd, and gives his reason: the verse names sleep plainly, so there is no need for an interpretation without evidence. Al-Qurtubi quotes az-Zajjaj, who is gentler. He calls the eye reading a fair position, but says the first sits more easily in Arabic, because the next verse speaks of the meeting itself, in your eyes when you met. That shows, he argues, that one verse is the sight of the meeting and this one the sight of sleep.",
            "bn": "দুজন তাফসীরকার মত দুটি ওজন করেছেন। ইবন কাসীর হাসানের পাঠকে বলেন গরীব, অর্থাৎ অদ্ভুত। কারণও দেন: আয়াত তো স্পষ্ট করে ঘুমের কথা বলেছে, তাহলে দলিলহীন ব্যাখ্যার দরকার কী? কুরতুবী আনেন যাজ্জাজের কথা, যিনি নরম সুরে বলেন। তাঁর মতে চোখের পাঠটাও ভালো মত, তবে আরবি ভাষায় প্রথম পাঠটাই বেশি মানানসই। কারণ পরের আয়াতে আছে মুখোমুখি হওয়ার কথা: যখন তোমরা মিলিত হলে, তোমাদের চোখে। যাজ্জাজের যুক্তি, এ থেকেই বোঝা যায় একটি হলো মুখোমুখি দেখার দৃশ্য, আর এটি ঘুমের দৃশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen by One, Told to Many",
          "bn": "একজনের দেখা, সবার শোনা"
        },
        "p": [
          {
            "en": "The dream was his, but its work was done among the others. Every commentator here makes the telling part of the event. In Mujahid's report the Prophet ﷺ informed his Companions, and that firmed them. Al-Qurtubi's wording of the same report has him relate it to them, and Allah made them steady by it. At-Tabari's paraphrase runs: you told them, until their hearts grew strong and they found the boldness to fight their enemy. Al-Muyassar repeats that sentence almost word for word.",
            "bn": "স্বপ্ন দেখেছিলেন তিনি একা, কিন্তু তার কাজ হয়েছিল অন্যদের মধ্যে। এখানকার সব তাফসীরকারই জানানোর ব্যাপারটাকে ঘটনার অংশ ধরেন। মুজাহিদের বর্ণনায় নবী ﷺ সাহাবীদের খবরটা দিলেন, আর তাতেই তাঁরা দৃঢ় হলেন। কুরতুবী একই বর্ণনা আনেন একটু ভিন্ন শব্দে: তিনি সাহাবীদের কাছে স্বপ্নের কথা বললেন, আর আল্লাহ এর মাধ্যমে তাঁদের অবিচল রাখলেন। তাবারীর ব্যাখ্যা: তুমি তাদের জানালে, ফলে তাদের মন শক্ত হলো আর শত্রুর সঙ্গে লড়তে তারা সাহস পেল। মুয়াসসার প্রায় হুবহু এই বাক্যটিই বলে।"
          },
          {
            "en": "As-Sa'di chooses a warmer verb. The Prophet ﷺ gave his Companions glad tidings of it, bashshara, and their hearts came to rest and their inner selves were made firm. He then reads the warning half of the verse through the same telling: had Allah shown them to you as many, and had you told your Companions so, the faltering would have followed. In his reading the danger lay in what the Companions would hear from the Messenger's own report.",
            "bn": "সা'দী আরও উষ্ণ একটি ক্রিয়া বেছে নেন: বাশশারা। নবী ﷺ সাহাবীদের এ নিয়ে সুসংবাদ দিলেন, তাঁদের মন শান্ত হলো, অন্তর দৃঢ় হলো। আয়াতের সতর্কবাণীর অংশটাও তিনি পড়েন এই জানানোর সূত্র ধরে। আল্লাহ যদি তাদের বেশি করে দেখাতেন, আর নবী ﷺ সাহাবীদের তা জানাতেন, তাহলে সাহস হারানোর পালা আসত। তাঁর পাঠে বিপদটা ছিল রাসূল ﷺ-এর মুখে সাহাবীরা কী শুনবেন, সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Had They Looked Many",
          "bn": "বেশি দেখালে যা হতো"
        },
        "p": [
          {
            "en": "Then the verse turns to what did not happen: wa law arakahum kathiran, and had He shown them to you as many. The address widens here. He showed them to you, singular, but you would have lost courage, plural. At-Tabari makes the shift explicit by glossing the plural as your Companions: they would have turned cowardly and shrunk back, unable to take on the enemy, and they would have disputed over it. In his paraphrase the faltering belongs to the ranks, not to the dreamer.",
            "bn": "তারপর আয়াত চলে যায় যা ঘটেনি তার দিকে: ওয়া লাও আরাকাহুম কাসীরা, আর তিনি যদি তোমাকে তাদের বেশি করে দেখাতেন। এখানে সম্বোধন বড় হয়ে যায়। দেখানো হয়েছে তোমাকে, একবচনে। কিন্তু সাহস হারাতে তোমরা, বহুবচনে। তাবারী বহুবচনটির ব্যাখ্যায় লেখেন: তোমার সাহাবীরা। তাঁরা ভীরু হয়ে পিছিয়ে যেতেন, শত্রুর মোকাবিলা করতে পারতেন না, আর এ নিয়ে নিজেদের মধ্যে বিবাদ করতেন। তাঁর ব্যাখ্যায় সাহস হারানোর কথা সৈন্যসারির, স্বপ্নদ্রষ্টার নয়।"
          },
          {
            "en": "La-fashiltum wa la-tanaza'tum fi l-amr: you would have lost heart, and you would have disputed in the matter. The glosses are short. Ibn Kathir has you would have shrunk from them in fear and differed among yourselves; al-Qurtubi, you would have shied away from the fighting, and you would have differed. Al-Baghawi names the matter itself. The dispute would have been over holding back and pressing forward. Al-Muyassar puts the same thing as hesitation over meeting the enemy, then cowardice, then disagreement in the matter of fighting.",
            "bn": "লাফাশিলতুম ওয়ালা তানাযা'তুম ফিল আমর: তোমরা সাহস হারাতে, আর বিষয়টি নিয়ে বিবাদে জড়াতে। ব্যাখ্যাগুলো সংক্ষিপ্ত। ইবন কাসীর লেখেন, তোমরা ভয়ে তাদের থেকে পিছিয়ে যেতে আর নিজেদের মধ্যে মতভেদ করতে। কুরতুবীর কথায়, যুদ্ধ থেকে তোমরা ভয়ে সরে যেতে আর মতভেদে পড়তে। বিষয়টা আসলে কী, তা বলেন বাগাভী: বিবাদ হতো পিছিয়ে থাকা আর সামনে এগোনো নিয়ে। মুয়াসসার একই কথা বলে তিন ধাপে। প্রথমে শত্রুর মুখোমুখি হওয়া নিয়ে দোটানা, তারপর ভীরুতা, তারপর লড়াইয়ের ব্যাপারে মতভেদ।"
          },
          {
            "en": "As-Sa'di reverses the order the words come in. Some of you, he says, would have favoured advancing to fight them and some would not, and so would have come the differing and the dispute that bring on faltering. In his reading the quarrel is not the last link of the chain but the one that pulls the others after it. Further on, 8:46 turns this into a standing order and ties disputing to losing heart in the same pair of verbs.",
            "bn": "শব্দগুলো যে ক্রমে এসেছে, সা'দী তা উল্টে দেন। তাঁর ব্যাখ্যা: তোমাদের কেউ মনে করত তাদের সঙ্গে লড়তে এগিয়ে যাওয়া উচিত, কেউ মনে করত না। ফলে দেখা দিত এমন মতভেদ ও বিবাদ, যা ডেকে আনে সাহস হারানো। তাঁর পাঠে ঝগড়া শিকলের শেষ কড়া নয়, বরং সেই কড়া যা বাকিগুলোকে টেনে আনে। সামনে ৮:৪৬-এ কুরআন এ কথাকেই স্থায়ী নির্দেশে পরিণত করে। সেখানেও বিবাদ আর সাহস হারানো একই জোড়া ক্রিয়ায় বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sallam, Kept Safe or Made Whole",
          "bn": "সাল্লামা: রক্ষা, নাকি পূর্ণতা"
        },
        "p": [
          {
            "en": "Wa lakinna llaha sallam: but Allah kept it sound. The verb comes from the root of salama, safety and soundness, and it is left without a stated object, so the commentators supply it. At-Tabari records two readings. Ibn 'Abbas (RA), in a report through the 'Awfi chain, says: Allah kept their affair sound for them, until He made them prevail over their enemy. Qatada, in a report through Ma'mar, says: He kept His command among them sound. The first speaks of the believers' affair, the second of Allah's own.",
            "bn": "ওয়ালাকিন্নাল্লাহা সাল্লাম: কিন্তু আল্লাহ রক্ষা করলেন। ক্রিয়াটির মূলে আছে সালামা, অর্থাৎ নিরাপত্তা ও অক্ষত থাকা। এর কর্ম আয়াতে উল্লেখ নেই, তাই তাফসীরকারেরা নিজেরা তা পূরণ করেন। তাবারী দুটি মত আনেন। আওফী সনদের এক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: আল্লাহ তাদের ব্যাপারটি তাদের জন্য নিরাপদ রাখলেন, শেষে শত্রুর উপর তাদের বিজয়ী করলেন। মা'মারের সূত্রে কাতাদা বলেন: তিনি তাদের মধ্যে নিজের বিধানকে অক্ষত রাখলেন। প্রথম মতে কথাটা মুমিনদের ব্যাপার নিয়ে, দ্বিতীয় মতে আল্লাহর নিজের বিধান নিয়ে।"
          },
          {
            "en": "At-Tabari states his preference plainly: the sounder of the two, in his view, is what Ibn 'Abbas said. He explains it as Allah saving the people, by what He showed His Prophet ﷺ in his sleep, from faltering and disputing, so that their hearts grew strong. His reason is the order of the words. Sallam comes straight after if He had shown them as many you would have lost heart and disputed, so the likeliest thing it reports is that He kept them from exactly that.",
            "bn": "তাবারী নিজের পছন্দ স্পষ্ট বলেন: তাঁর মতে দুটির মধ্যে ইবন আব্বাস (রাঃ)-এর কথাই বেশি সঠিক। তাঁর ব্যাখ্যায় এর মানে, নবী ﷺ-কে ঘুমের মধ্যে যা দেখানো হয়েছিল তার মাধ্যমে আল্লাহ লোকদের সাহস হারানো আর বিবাদ থেকে বাঁচালেন, ফলে তাদের মন শক্ত হলো। যুক্তিটা শব্দের ক্রম থেকে। সাল্লাম এসেছে ঠিক এই কথার পরে: যদি তিনি তাদের বেশি দেখাতেন, তোমরা সাহস হারাতে আর বিবাদে জড়াতে। তাই এখানে সবচেয়ে সম্ভাব্য অর্থ হলো, তিনি তাদের ঠিক সেটা থেকেই রক্ষা করলেন।"
          },
          {
            "en": "Al-Qurtubi lays out the options without settling them. Sallam may mean He kept you safe from going against each other; Ibn 'Abbas, he reports, said from faltering; and it may cover both. Then, under it is said, a further meaning: sallam as He completed the Muslims' affair with victory. Al-Baghawi joins the two dangers in a single gloss, kept you safe from opposition and faltering, and al-Muyassar adds the aftermath: He kept them from faltering and rescued them from its outcome.",
            "bn": "কুরতুবী বিকল্পগুলো সাজিয়ে দেন, কোনোটিকে চূড়ান্ত করেন না। সাল্লামের অর্থ হতে পারে, তিনি তোমাদের পরস্পরের বিরোধিতা থেকে বাঁচালেন। তিনি জানান, ইবন আব্বাস (রাঃ)-এর মতে সাহস হারানো থেকে। আবার দুটোই বোঝাতে পারে। তারপর 'বলা হয়' কথাটি দিয়ে আরেক অর্থ আনেন: সাল্লাম মানে বিজয় দিয়ে মুসলিমদের ব্যাপার পূর্ণ করলেন। বাগাভী দুই বিপদকে এক ব্যাখ্যায় জুড়ে দেন: বিরোধিতা আর সাহস হারানো দুটো থেকেই রক্ষা। মুয়াসসার যোগ করে পরের কথাটাও: সাহস হারানো থেকে রক্ষা করলেন, আর তার পরিণাম থেকেও বাঁচালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knower of What Breasts Hold",
          "bn": "বুকের ভেতরের খবর যিনি জানেন"
        },
        "p": [
          {
            "en": "Innahu 'alimun bi-dhati s-sudur: He knows well what the breasts contain. At-Tabari's gloss is that nothing of what hearts conceal is hidden from Him. Ibn Kathir speaks of what consciences hide and what the inner self folds away, and cites 40:19: He knows the treachery of the eyes and what the breasts conceal. Al-Muyassar widens the range to the hidden things of hearts and the natures of souls, as if the knowledge reached not only a passing fear but the temperament behind it.",
            "bn": "ইন্নাহু আলীমুম বিযাতিস সুদূর: বুকের ভেতরে যা আছে তিনি তা ভালো করেই জানেন। তাবারীর ব্যাখ্যা, অন্তর যা লুকিয়ে রাখে তার কিছুই তাঁর কাছে গোপন নয়। ইবন কাসীর বলেন বিবেক যা গোপন করে আর ভেতরের মন যা ভাঁজ করে রাখে তার কথা। সঙ্গে আনেন ৪০:১৯ আয়াত: তিনি জানেন চোখের খেয়ানত আর বুক যা গোপন রাখে। মুয়াসসার পরিসর আরও বাড়ায়: অন্তরের গোপন কথা আর মানুষের স্বভাব, দুটোই তিনি জানেন। মানে শুধু ক্ষণিকের ভয় নয়, সেই ভয়ের পেছনের মেজাজটাও তাঁর জানা।"
          },
          {
            "en": "As-Sa'di names what the breasts held on both sides of the ledger: firmness and alarm, truthfulness and falsehood. Then he ends on a sentence that ties the knowledge to the gift. Allah knew from your hearts, he says, what became the cause of His kindness and goodness to you, and of the truthfulness of His Messenger's dream. Al-Baghawi relays from Ibn 'Abbas (RA) a narrower reading of the same clause: He knew the love for Allah that was in your breasts.",
            "bn": "বুকের ভেতর কী ছিল, সা'দী দুই দিকই গুনে দেখান: দৃঢ়তা আর অস্থিরতা, সত্যবাদিতা আর মিথ্যা। তারপর এক বাক্যে জ্ঞানকে জুড়ে দেন দানের সঙ্গে। তাঁর কথায়, আল্লাহ তোমাদের অন্তর থেকে এমন কিছু জেনেছিলেন, যা তোমাদের প্রতি তাঁর কোমল আচরণ ও অনুগ্রহের কারণ হয়েছে, আর তাঁর রাসূলের স্বপ্ন সত্য হওয়ারও। বাগাভী একই অংশের আরও সরু এক ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ) থেকে: তোমাদের বুকে আল্লাহর প্রতি যে ভালোবাসা ছিল, তিনি তা জানতেন।"
          },
          {
            "en": "Ibn Ishaq, in at-Tabari, reads the whole verse in the light of this closing clause. The first thing Allah showed His Prophet of all this, he says, was one of His favours to them: by it He gave them courage against their enemy, and held off what was feared for them from their weakness, because He knew what was in them. The knowledge here is not a charge sheet. It is the reason the help came in the shape it did, aimed at the weak point He could see.",
            "bn": "ইবন ইসহাক, তাবারীর সূত্রে, পুরো আয়াতটিকে পড়েন এই শেষ অংশের আলোয়। তাঁর কথায়, এ বিষয়ে আল্লাহ তাঁর নবীকে প্রথম যা দেখালেন, তা ছিল তাদের প্রতি তাঁর নিয়ামতগুলোর একটি। এর মাধ্যমে তিনি শত্রুর বিরুদ্ধে তাদের সাহস জোগালেন। তাদের দুর্বলতার কারণে যে আশঙ্কা ছিল, তা ঠেকিয়ে দিলেন, কারণ তাদের ভেতরে কী আছে তা তিনি জানতেন। এখানে জানাটা অভিযোগের তালিকা নয়। সাহায্য যে রূপে এসেছিল, তার কারণ এটাই। তিনি দুর্বল জায়গাটা দেখছিলেন, আর সাহায্য গিয়েছিল ঠিক সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Once Asleep, Once Awake",
          "bn": "একবার ঘুমে, একবার জেগে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads 8:43 and 8:44 as one marvel that happened twice. Once the enemy was shown to the Prophet ﷺ in a dream, which he related to all of them and which renewed their courage; then, when the two sides stood face to face, their number was shown to the Muslims as small. Ma'arif says the opposing army was three times larger, and gives a purpose: that neither side should end the war by leaving the field, since through it the truth of Islam was to be made plain.",
            "bn": "মাআরিফুল কুরআন ৮:৪৩ ও ৮:৪৪ আয়াতকে পড়ে একই অলৌকিক ঘটনা হিসেবে, যা ঘটেছিল দুবার। প্রথমবার নবী ﷺ-কে স্বপ্নে শত্রুদের দেখানো হয়। তিনি সবাইকে তা বলেন, আর তাতে তাঁদের সাহস নতুন করে জেগে ওঠে। দ্বিতীয়বার, দুই দল যখন মুখোমুখি দাঁড়াল, মুসলিমদের চোখে তাদের সংখ্যা কম দেখানো হলো। মাআরিফ বলে, শত্রুবাহিনী ছিল ৩ গুণ বড়। উদ্দেশ্যও জানায়: কোনো পক্ষ যেন ময়দান ছেড়ে গিয়ে যুদ্ধটাই শেষ করে না দেয়। কারণ এই যুদ্ধের মধ্য দিয়েই ইসলামের সত্যতা প্রকাশ পাওয়ার কথা ছিল।"
          },
          {
            "en": "The waking sight belongs to the next verse; a pointer is enough here. Ibn Kathir relays a report from Ibn Mas'ud (RA), which he says Ibn Abi Hatim and Ibn Jarir recorded, in which the Companions guessed the enemy at seventy or a hundred, and a captive later told them they had been a thousand; Ma'arif gives the first guess as ninety. Ibn Kathir also sets 3:13 beside these verses, where the other army saw the believers as twice their number, and explains how they fit together.",
            "bn": "জেগে দেখার ঘটনাটা পরের আয়াতের বিষয়, এখানে শুধু একটু ইঙ্গিত দেওয়াই যথেষ্ট। ইবন কাসীর ইবন মাসঊদ (রাঃ) থেকে এক বর্ণনা আনেন, যা তাঁর কথায় ইবন আবী হাতিম ও ইবন জারীর লিপিবদ্ধ করেছেন। তাতে সাহাবীরা শত্রুর সংখ্যা আন্দাজ করেছিলেন সত্তর বা একশো, পরে এক বন্দি জানায় তারা ছিল এক হাজার। মাআরিফে প্রথম আন্দাজটি নব্বই। ইবন কাসীর এর পাশে ৩:১৩ আয়াতও রাখেন, যেখানে অপর বাহিনী মুমিনদের দেখেছিল নিজেদের দ্বিগুণ। এগুলো কীভাবে মেলে, তা-ও তিনি ব্যাখ্যা করেন।"
          },
          {
            "en": "No commentator fetched for this verse attaches a hadith from the graded collections to it; what they bring are the words of Companions and of those who learned from them, and the article leaves it at that. One more thing needs saying plainly. The army in the dream was the Meccan force at Badr, before one battle. The verse describes what Allah showed His Prophet ﷺ about them then, and it licenses nothing against any living person or community today.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই গ্রেডকৃত হাদীসগ্রন্থের কোনো হাদীস এর সঙ্গে যুক্ত করেনি। তাঁরা যা আনেন তা সাহাবী এবং তাঁদের কাছে শেখা লোকদের কথা। এ লেখাও সেখানেই থামছে। আরেকটা কথা সোজাসুজি বলা দরকার। স্বপ্নের বাহিনী ছিল বদরে আসা মক্কার সৈন্যদল, একটি যুদ্ধের আগের ঘটনা। আল্লাহ তখন তাঁর নবী ﷺ-কে তাদের ব্যাপারে কী দেখিয়েছিলেন, আয়াত শুধু সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Aimed at the Weak Point",
          "bn": "দুর্বল জায়গায় পাঠানো অনুগ্রহ"
        },
        "p": [
          {
            "en": "The commentators name the showing with words of grace. Ibn Ishaq calls it a favour, as-Sa'di a kindness, and the English abridgement of Ibn Kathir calls the waking sight of 8:44 a sign of Allah's compassion towards the believers. None of them treats the dream as having misled the Prophet ﷺ; as-Sa'di counts its truthfulness among the things Allah's knowledge brought about. The article goes no further than they do, and takes only this: the help was shaped by knowledge of the heart, not by the Companions' own reckoning.",
            "bn": "তাফসীরকারেরা এই দেখানোকে অনুগ্রহের ভাষায় বর্ণনা করেন। ইবন ইসহাক বলেন নিয়ামত, সা'দী বলেন কোমল আচরণ। ইবন কাসীরের ইংরেজি সংক্ষেপ ৮:৪৪-এর জাগ্রত দেখাকে বলে মুমিনদের প্রতি আল্লাহর দয়ার প্রকাশ। তাঁদের কেউই বলেন না যে স্বপ্ন নবী ﷺ-কে ভুল পথে নিয়েছিল। সা'দী বরং তাঁর স্বপ্নের সত্যতাকে গোনেন সেই বিষয়গুলোর মধ্যে, যা আল্লাহর জ্ঞানের ফলে ঘটেছে। এ লেখা তাঁদের চেয়ে বেশি দূর যাবে না, শুধু এটুকু নেবে: সাহায্যের রূপ ঠিক হয়েছিল অন্তরের খবর জেনে, সাহাবীদের নিজেদের হিসাব দেখে নয়।"
          },
          {
            "en": "This was a prophet's dream in an hour that will not come again, and the verse does not invite anyone to steer by their own dreams. What carries over is the pattern around it. Allah knows what lies in a person's breast, the fear as well as the love, and His help reaches the place that is weak. When something looks larger than you, the verse points to where its own danger lay: not in the size of what stood opposite, but in the faltering and the quarrel that could start inside the ranks.",
            "bn": "এটি ছিল একজন নবীর স্বপ্ন, এমন এক সময়ে যা আর ফিরে আসবে না। নিজের স্বপ্ন দেখে পথ ঠিক করার আহ্বান এ আয়াতে নেই। যা আমাদের কাছে আসে তা এর চারপাশের ধরনটা। মানুষের বুকে কী আছে আল্লাহ তা জানেন, ভয়ও জানেন, ভালোবাসাও জানেন। আর তাঁর সাহায্য পৌঁছায় দুর্বল জায়গাটিতেই। কোনো কিছু যখন আপনার চেয়ে বড় মনে হয়, আয়াত দেখিয়ে দেয় তার আসল বিপদ কোথায় ছিল। সামনের পক্ষ কত বড় তাতে নয়, বরং সারির ভেতরে শুরু হতে পারত যে সাহসহীনতা আর ঝগড়া, তাতে।"
          }
        ]
      }
    ]
  },
  "8:45": {
    "sections": [
      {
        "h": {
          "en": "From Recollection to Orders",
          "bn": "স্মৃতিচারণ থেকে নির্দেশে"
        },
        "p": [
          {
            "en": "The preceding verses look back at Badr: the two sides of the valley in 8:42, the enemy shown as few in a dream in 8:43, each army made small in the other's eyes in 8:44. Here the surah turns from recalling to instructing. O you who believe opens a set of orders that 8:46 and 8:47 continue, and this verse gives the first two: stand firm, and remember Allah much.",
            "bn": "এর ঠিক আগের আয়াতগুলো বদরের দিকে ফিরে তাকায়। ৮:৪২ আয়াতে উপত্যকার কাছের আর দূরের প্রান্ত, ৮:৪৩ আয়াতে স্বপ্নে শত্রুকে অল্প করে দেখানো, ৮:৪৪ আয়াতে দুই বাহিনীকে একে অপরের চোখে ছোট করে দেখানো। এখানে এসে সূরা স্মৃতিচারণ থামিয়ে নির্দেশ দিতে শুরু করে। ইয়া আইয়ুহাল্লাযীনা আমানূ, হে ঈমানদারগণ: এই ডাক দিয়ে একগুচ্ছ হুকুম শুরু হয়, যা ৮:৪৬ ও ৮:৪৭ আয়াতে এগিয়ে চলে। এ আয়াত দেয় প্রথম দুটি: অবিচল থাকো, আর আল্লাহকে বেশি বেশি স্মরণ করো।"
          },
          {
            "en": "At-Tabari calls the verse Allah's way of acquainting the people of faith with the conduct of war against His enemies, and with the acts by whose use they may hope for victory when they meet them. Ibn Kathir's opening line is close to it: this is Allah teaching His believing servants the manners of the meeting and the way of courage when facing the enemy. Both read the verse as instruction for one particular hour, the hour when two forces actually meet.",
            "bn": "তাবারীর ভাষায়, এ আয়াতের মাধ্যমে আল্লাহ ঈমানদারদের জানিয়ে দিচ্ছেন তাঁর শত্রুদের বিরুদ্ধে যুদ্ধের রীতি কী, আর কোন কোন আমল করলে মুখোমুখি হওয়ার সময় বিজয়ের আশা করা যায়। ইবন কাসীরের প্রথম বাক্যও কাছাকাছি। তিনি বলেন, আল্লাহ এখানে তাঁর মুমিন বান্দাদের শেখাচ্ছেন মুখোমুখি হওয়ার আদব আর শত্রুর সামনে সাহসের পথ। দুজনের কাছেই আয়াতটি একটি নির্দিষ্ট মুহূর্তের নির্দেশনা: যে মুহূর্তে দুই পক্ষ সত্যিই মুখোমুখি হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fi'a, a Company Met",
          "bn": "ফিআ: মুখোমুখি এক দল"
        },
        "p": [
          {
            "en": "The verse says only idha laqitum fi'atan, when you meet a company, and does not say whose. The commentators supply it. Al-Qurtubi glosses fi'a as a group, al-Baghawi as a disbelieving group, as-Sa'di as a party of disbelievers fighting you. The Muyassar adds that they have prepared to fight you, and Ibn Ishaq, in a report at-Tabari carries, says: those who fight you, in the cause of Allah. Every reading fetched here makes the company an army already in the field.",
            "bn": "আয়াতে শুধু আছে ইযা লাকীতুম ফিআতান, যখন তোমরা কোনো দলের মুখোমুখি হও। দলটা কাদের, তা বলা নেই। তাফসীরকারেরা সেটা পূরণ করেন। কুরতুবী ফিআ-র অর্থ করেন শুধু একটি দল। বাগাভী বলেন কাফিরদের একটি দল, আর শাইখ সাদী বলেন কাফিরদের এমন একটি দল, যারা তোমাদের সঙ্গে লড়ছে। মুয়াসসার যোগ করে, তারা তোমাদের সঙ্গে লড়াইয়ের প্রস্তুতি নিয়ে এসেছে। তাবারী ইবন ইসহাকের যে বর্ণনা আনেন, তাতে অর্থ করা হয়েছে: যারা তোমাদের সঙ্গে লড়ছে, আল্লাহর পথে। এখানে পাওয়া প্রতিটি ব্যাখ্যায় দলটি এমন এক বাহিনী, যা আগে থেকেই ময়দানে নেমেছে।"
          },
          {
            "en": "Fa-thbutu, then stand firm. At-Tabari spells it out: stand firm to fight them, do not break before them, and do not turn your backs in flight, except a man turning aside to fight or withdrawing to a company of your own. Those last words come from 8:16. The surah had already forbidden flight in 8:15, which opens much as this verse does: O you who believe, when you meet those who disbelieve advancing, do not turn your backs to them.",
            "bn": "ফাসবুতূ, তবে অবিচল থাকো। তাবারী কথাটা খুলে বলেন: তাদের সঙ্গে লড়াইয়ে অটল থাকো, তাদের সামনে ভেঙে পড়ো না, পালাতে গিয়ে পিঠ দেখিয়ো না। ব্যতিক্রম শুধু সে, যে লড়াইয়ের কৌশল হিসেবে সরে যায়, কিংবা নিজেদের কোনো দলের সঙ্গে গিয়ে মেলে। শেষের কথাগুলো ৮:১৬ আয়াত থেকে নেওয়া। পালানো তো সূরাটি আগেই ৮:১৫ আয়াতে নিষেধ করেছে। সে আয়াতের শুরুও প্রায় এ আয়াতের মতো: হে ঈমানদারগণ, কাফিরদের সঙ্গে যখন অগ্রসরমান অবস্থায় মুখোমুখি হও, তাদের দিকে পিঠ ফিরিয়ো না।"
          },
          {
            "en": "Al-Qurtubi reads the command against that earlier ban. The earlier verse forbade fleeing from the disbelievers, this verse orders standing firm when fighting them, so, he says, the command and the prohibition meet on equal terms. The effect is emphasis: hold your ground against the enemy and bear up under it. Ma'arif al-Qur'an adds that the firmness meant here is of the feet and of the heart together, since a person whose heart is not firm can hardly expect the rest of his body to hold its place.",
            "bn": "কুরতুবী এই হুকুমকে পড়েন আগের সেই নিষেধের পাশে রেখে। আগেরটি কাফিরদের সামনে থেকে পালাতে নিষেধ করেছিল, আর এটি তাদের সঙ্গে লড়াইয়ে অবিচল থাকার হুকুম দেয়। তাঁর ভাষায়, এভাবে আদেশ আর নিষেধ সমান সমান এসে মিলেছে। ফল দাঁড়ায় জোর দিয়ে বলা: শত্রুর সামনে জায়গা ধরে রাখো, কষ্ট সয়ে দাঁড়িয়ে থাকো। মাআরিফুল কুরআন যোগ করে, এখানে অবিচলতা মানে পা আর অন্তর দুটোই স্থির রাখা। কারণ যার অন্তর স্থির নয়, তার শরীরের বাকিটা জায়গায় থাকবে, এমন আশা করা কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plea, or Something Wider",
          "bn": "দোয়া, নাকি আরও বিস্তৃত কিছু"
        },
        "p": [
          {
            "en": "What does wa-dhkuru Allaha kathiran ask for? Three commentators make it first a prayer. At-Tabari: call on Allah for victory over them and the upper hand, and let your hearts and tongues be filled with remembering Him. Al-Baghawi keeps only the first half: pray to Allah for victory and success against them. The Muyassar pictures the believers remembering Allah much as they call on Him and plead earnestly for victory to be sent down upon them.",
            "bn": "ওয়াযকুরুল্লাহা কাসীরান, এ হুকুম আসলে কী চায়? তিনজন তাফসীরকারের কাছে এটা প্রথমত দোয়া। তাবারী বলেন: তাদের বিরুদ্ধে বিজয় আর সাফল্যের জন্য আল্লাহকে ডাকো, আর তোমাদের অন্তর ও জিহ্বা তাঁর স্মরণে ভরিয়ে রাখো। বাগাভী শুধু প্রথম অংশটুকু রাখেন: তাদের বিরুদ্ধে বিজয় আর সাফল্যের জন্য আল্লাহর কাছে দোয়া করো। মুয়াসসারের ছবিতে ঈমানদারেরা আল্লাহকে বেশি বেশি স্মরণ করছে, তাঁকে ডাকছে, কাকুতি-মিনতি করে চাইছে যেন তাদের উপর বিজয় নাযিল হয়।"
          },
          {
            "en": "Al-Qurtubi reports that the scholars held three views on this remembrance. First: remember Allah when your hearts are seized by alarm, because remembering Him helps a person stand firm in hardship. Second: stand firm with your hearts and remember Him with your tongues, since at the meeting the heart does not settle and the tongue falters; the command fixes the heart on certainty and the tongue on remembrance. Third: remember what Allah has promised you in buying your souls from you and paying their price.",
            "bn": "কুরতুবী জানান, এই স্মরণ নিয়ে আলেমদের তিনটি মত। প্রথম মত: অন্তর যখন ভয়ে অস্থির হয়ে ওঠে, তখন আল্লাহকে স্মরণ করো, কারণ তাঁর স্মরণ বিপদে অবিচল থাকতে সাহায্য করে। দ্বিতীয় মত: অন্তর দিয়ে অবিচল থাকো, আর জিহ্বা দিয়ে তাঁকে স্মরণ করো। মুখোমুখি হওয়ার সময় অন্তর শান্ত থাকে না, জিহ্বাও জড়িয়ে যায়। তাই জিকিরের হুকুম এসেছে, যাতে অন্তর ইয়াকীনের উপর আর জিহ্বা জিকিরের উপর স্থির থাকে। তৃতীয় মত: তোমাদের প্রাণ কিনে নিয়ে তার দাম দেওয়ার যে ওয়াদা আল্লাহ করেছেন, তা স্মরণ করো।"
          },
          {
            "en": "Al-Qurtubi gives his own preference: the plainest meaning is remembrance by the tongue in agreement with the heart. Under the second view he sets the words of Talut's companions in 2:250, our Lord, pour patience upon us and plant our feet firmly, and he says such a state comes only from strong knowledge and keen insight. Ibn Ishaq's gloss, carried by at-Tabari, leans towards the third view: remember Allah, for whom you have given your lives, and keep the pledge you made.",
            "bn": "কুরতুবী নিজের পছন্দও জানান: সবচেয়ে স্পষ্ট অর্থ হলো জিহ্বার জিকির, যা অন্তরের সঙ্গে মিলে যায়। দ্বিতীয় মতের সঙ্গে তিনি ২:২৫০ আয়াতে তালুতের সঙ্গীদের দোয়াটি আনেন: হে আমাদের রব, আমাদের উপর ধৈর্য ঢেলে দিন আর আমাদের পা অবিচল রাখুন। তিনি বলেন, এমন অবস্থা আসে কেবল গভীর জ্ঞান আর তীক্ষ্ণ অন্তর্দৃষ্টি থেকে। তাবারী ইবন ইসহাকের যে ব্যাখ্যা আনেন, তা তৃতীয় মতের দিকে ঝোঁকে: সেই আল্লাহকে স্মরণ করো, যাঁর জন্য তোমরা প্রাণ বিলিয়ে দিয়েছ, আর যে অঙ্গীকার করেছ তা পূরণ করো।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Hands Are Fullest",
          "bn": "হাত যখন সবচেয়ে ব্যস্ত"
        },
        "p": [
          {
            "en": "One saying recurs in three of the tafsirs fetched. At-Tabari gives it with his chain through Sa'id from Qatada, and Ibn Kathir and al-Qurtubi repeat it: Allah made His remembrance obligatory at the time people are most occupied, at the striking of swords. The point is the timing: this worship is placed inside the most absorbing work there is, as though no hour were too full for it.",
            "bn": "এখানে পাওয়া তিনটি তাফসীরে একটি কথা বারবার এসেছে। তাবারী সনদসহ তা আনেন সাঈদের সূত্রে কাতাদা থেকে, আর ইবন কাসীর ও কুরতুবী তা পুনরায় উল্লেখ করেন: মানুষ যখন সবচেয়ে ব্যস্ত, তরবারির আঘাত চলার সেই সময়েই আল্লাহ তাঁর জিকির ফরজ করেছেন। আসল কথা সময়টা। এই ইবাদতকে বসানো হয়েছে সবচেয়ে মন-কাড়া কাজের ঠিক ভেতরে, যেন কোনো সময়ই এর জন্য বেশি ব্যস্ত নয়।"
          },
          {
            "en": "Al-Qurtubi brings a saying of Muhammad ibn Ka'b al-Qurazi that sets this verse beside 3:41. If anyone were to be excused from remembrance, he said, it would have been Zakariyya (AS), for Allah told him he would not speak to people for three days except by gesture, and yet said: and remember your Lord much. And it would have been the man at war, for Allah says: when you meet a company, stand firm and remember Allah much. Neither was excused.",
            "bn": "কুরতুবী মুহাম্মাদ ইবন কাব আল-কুরাযীর একটি কথা আনেন, যা এ আয়াতকে ৩:৪১ আয়াতের পাশে দাঁড় করায়। তিনি বলেন, জিকির ছেড়ে দেওয়ার ছাড় কাউকে দেওয়া হলে তা দেওয়া হতো যাকারিয়া (আঃ)-কে। আল্লাহ তাঁকে জানিয়েছিলেন, তিনটি দিন তিনি ইশারা ছাড়া মানুষের সঙ্গে কথা বলতে পারবেন না। তবু বলেছিলেন: আর তোমার রবকে বেশি বেশি স্মরণ করো। ছাড় দেওয়া হতো যুদ্ধের ময়দানের মানুষটিকেও। অথচ আল্লাহ বলছেন: যখন কোনো দলের মুখোমুখি হও, অবিচল থাকো আর আল্লাহকে বেশি বেশি স্মরণ করো। কাউকেই ছাড় দেওয়া হয়নি।"
          },
          {
            "en": "Ibn Kathir then quotes two lines of old Arabic poetry, one of them by 'Antara: I remembered you while the spears were drinking from me and the Indian blades dripped with my blood. Ma'arif al-Qur'an explains why the poets boasted of this. In the heat of battle no one thinks of anyone but himself, so to remember a beloved there was proof of a strong heart. The Qur'an, it says, calls the believers to remember Allah in that very danger, and to do it much.",
            "bn": "এরপর ইবন কাসীর পুরোনো আরবি কবিতার দুটি চরণ উদ্ধৃত করেন। তার একটি আনতারার: আমি তোমাকে মনে করেছিলাম, যখন বর্শাগুলো আমার রক্ত পান করছিল আর ভারতীয় তরবারি থেকে আমার রক্ত ঝরছিল। কবিরা কেন এ নিয়ে গর্ব করত, মাআরিফুল কুরআন তা ব্যাখ্যা করে। যুদ্ধের উত্তাপে কেউ নিজেকে ছাড়া আর কারও কথা ভাবে না। তাই সেখানে প্রিয়জনকে মনে করা ছিল শক্ত হৃদয়ের প্রমাণ। মাআরিফুল কুরআন বলে, কুরআন ঈমানদারদের ডাকছে ঠিক সেই বিপদের মধ্যেই আল্লাহকে স্মরণ করতে, আর তা-ও বেশি বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Aloud, or Under the Breath",
          "bn": "জোরে, নাকি নিচু স্বরে"
        },
        "p": [
          {
            "en": "How loud should this remembrance be? Al-Qurtubi rules that it should be quiet, because raising the voice on the battlefield is bad and disliked when one person does it on his own. When it comes from the whole army together at the moment of the charge, he says, it is good, for it weakens the enemy's resolve. He supports the first half with a report in Abu Dawud from Qays ibn 'Ubad, and with a second that Abu Dawud gives as similar.",
            "bn": "এই জিকির কতটা জোরে হবে? কুরতুবীর মত, তা হবে নিচু স্বরে। কারণ যুদ্ধের ময়দানে কেউ একা গলা চড়ালে তা মন্দ ও অপছন্দনীয়। তবে আক্রমণের মুহূর্তে পুরো বাহিনী যদি একসঙ্গে আওয়াজ তোলে, তিনি বলেন, তা ভালো, কারণ তাতে শত্রুর মনোবল ভেঙে যায়। প্রথম অংশের পক্ষে তিনি আবু দাউদে কায়স ইবন উবাদের একটি বর্ণনা আনেন, আর আরেকটি আনেন, যাকে আবু দাউদ এর অনুরূপ বলে উল্লেখ করেছেন।"
          },
          {
            "en": "Sunan Abu Dawud (2656) reads in full: Narrated Qays ibn Abbad: The Companions of the Prophet (ﷺ), disliked shouting while fighting. This is a report of the Companions' practice, not a saying of the Prophet ﷺ, and Abu Dawud gives it no grading. He follows it (2657) with a line saying that a similar report was transmitted by Abu Burda from his father from the Prophet ﷺ; he gives no wording for it and no grading, so nothing is built on it here.",
            "bn": "সুনান আবু দাউদে (২৬৫৬) বর্ণনাটি পুরোপুরি এই: কায়স ইবন উবাদ বলেন, নবী ﷺ-এর সাহাবীরা লড়াইয়ের সময় আওয়াজ তোলা অপছন্দ করতেন। এটা সাহাবীদের আমলের বিবরণ, নবী ﷺ-এর নিজের কথা নয়। আবু দাউদ এর কোনো মান উল্লেখ করেননি। এরপর তিনি (২৬৫৭) এক লাইনে জানান, আবু বুরদা তাঁর পিতা থেকে, তিনি নবী ﷺ থেকে এর অনুরূপ বর্ণনা করেছেন। সেটার শব্দ তিনি দেননি, মানও বলেননি। তাই এখানে তার উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "The question was not settled. Ibn Kathir relays, through Ibn Abi Hatim, the view of 'Ata' that silence and remembrance of Allah became obligatory at the advance; asked whether the fighters then say their remembrance aloud, he answered yes. Al-Qurtubi asks the lone soldier for a quiet remembrance, and 'Ata' answered that it is said aloud. The difference is kept here as it stands. Ma'arif al-Qur'an, for its part, counts the battle cry Allahu akbar as one form of this remembrance.",
            "bn": "প্রশ্নটার মীমাংসা একভাবে হয়নি। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আতার মত আনেন: অগ্রসর হওয়ার সময় চুপ থাকা আর আল্লাহর জিকির করা ওয়াজিব হয়ে যায়। তাঁকে জিজ্ঞেস করা হয়েছিল, যোদ্ধারা কি তখন জোরে জিকির করবে? তিনি বলেছিলেন, হ্যাঁ। কুরতুবী একা সৈনিকের কাছে চান নিচু স্বরের জিকির, আর আতা বলেছেন জিকির হবে জোরে। মতভেদটা এখানে যেমন আছে তেমনই রাখা হলো। মাআরিফুল কুরআন আবার যুদ্ধের ধ্বনি আল্লাহু আকবারকেও এই জিকিরেরই একটি রূপ বলে গণ্য করে।"
          },
          {
            "en": "Ibn Kathir also relays three reports raised to the Prophet ﷺ: one on silence in battle from 'Abd ar-Razzaq, one on silence at certain moments from at-Tabarani, with an unnamed man in the chain as he gives it, and a report of divine speech on remembering Allah in combat with no collector named. None is confirmed or graded on a page fetched for this verse, so their wording is not used.",
            "bn": "ইবন কাসীর একই বিষয়ে নবী ﷺ পর্যন্ত পৌঁছানো আরও তিনটি বর্ণনা আনেন। একটি যুদ্ধে চুপ থাকা নিয়ে, আবদুর রাযযাকের সূত্রে। আরেকটি কয়েকটি বিশেষ সময়ে চুপ থাকা নিয়ে, তাবারানীর সূত্রে। ইবন কাসীর যেভাবে সনদ দিয়েছেন, তাতে একজন নামহীন ব্যক্তি আছেন। তৃতীয়টি লড়াইয়ের মধ্যে আল্লাহকে স্মরণ করা নিয়ে আল্লাহর বাণী হিসেবে বর্ণিত, কোনো সংকলকের নাম ছাড়াই। এ আয়াতের জন্য খোঁজা কোনো পাতায় এগুলোর কোনোটি নিশ্চিত হয়নি, মানও পাওয়া যায়নি। তাই এখানে এগুলোর শব্দ ব্যবহার করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sermon Quoted Elsewhere",
          "bn": "অন্যত্র উদ্ধৃত এক খুতবা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his commentary with a sermon he says is established in the Two Sahihs, from 'Abdullah ibn Abi Awfa (RA): on one of the days he met the enemy, the Messenger of Allah ﷺ waited until the sun had declined and then stood among the people. Its full wording, in al-Bukhari (3024), is quoted at 3:142 and is not repeated here. It sets the hour this verse addresses between two limits: the believer does not wish for that meeting, and when it comes, he is patient.",
            "bn": "ইবন কাসীর তাঁর তাফসীর শুরু করেন একটি খুতবা দিয়ে, যা তাঁর ভাষায় বুখারী ও মুসলিম দুই সহীহতেই প্রমাণিত, আবদুল্লাহ ইবন আবী আওফা (রাঃ) থেকে। শত্রুর মুখোমুখি হওয়ার এক দিনে রাসূলুল্লাহ ﷺ সূর্য হেলে পড়া পর্যন্ত অপেক্ষা করেন, তারপর লোকদের মাঝে দাঁড়ান। বুখারীতে (৩০২৪) এর পূর্ণ শব্দ ৩:১৪২ আয়াতের আলোচনায় উদ্ধৃত হয়েছে, এখানে আর দোহরানো হলো না। খুতবাটি এ আয়াতের মুহূর্তটিকে দুই সীমার মাঝে রাখে: মুমিন সেই মুখোমুখি হওয়ার কামনা করে না, আর তা এসে পড়লে ধৈর্য ধরে।"
          },
          {
            "en": "Ibn Kathir's report ends with a prayer against the enemy. Al-Bukhari (2933) records a separate report from the same Companion, about the day of al-Ahzab: Allah's Messenger (ﷺ) invoked evil upon the pagans, saying, \"O Allah! The Revealer of the Holy Book, the Swift-Taker of Accounts, O Allah, defeat Al-Ahzab (i.e. the clans), O Allah, defeat them and shake them.\" Its place in al-Bukhari's Sahih is his grading. It was not narrated on this verse, but it shows remembrance as a plea for victory.",
            "bn": "ইবন কাসীরের বর্ণনা শেষ হয় একটি দোয়া দিয়ে, যা নবী ﷺ এরপর শত্রুর বিরুদ্ধে করেছিলেন। একই সাহাবী থেকে আলাদা একটি বর্ণনা বুখারী (২৯৩৩) সংকলন করেছেন, আহযাবের দিন নিয়ে: রাসূলুল্লাহ ﷺ মুশরিকদের বিরুদ্ধে বদদোয়া করে বলেছিলেন, \"হে আল্লাহ! কিতাব নাযিলকারী, দ্রুত হিসাব গ্রহণকারী! হে আল্লাহ, আহযাবকে (সম্মিলিত দলগুলোকে) পরাজিত করুন। হে আল্লাহ, তাদের পরাজিত করুন আর তাদের কাঁপিয়ে দিন।\" বুখারীর সহীহতে এর স্থান পাওয়াই তাঁর দেওয়া মান। এটি এ আয়াত প্রসঙ্গে বর্ণিত হয়নি। তবে বিজয়ের জন্য দোয়া হিসেবে জিকির কেমন শোনাত, তার একটা নমুনা এতে পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Much, and Then Success",
          "bn": "বেশি বেশি, তারপর সাফল্য"
        },
        "p": [
          {
            "en": "La'allakum tuflihun, that you may succeed. At-Tabari reads it as so that you prevail and win against your enemy, and Allah grants you victory over them. Al-Baghawi reads the la'alla as a stance to hold: be in hope of success. As-Sa'di reads it as reaching what you seek, victory over your enemies, and calls the stand itself a great act of obedience whose outcome is honour and help. He then draws the rule: patience, firmness and much remembrance of Allah are among the greatest causes of victory.",
            "bn": "লাআল্লাকুম তুফলিহূন, যাতে তোমরা সফল হও। তাবারীর ব্যাখ্যায়, যাতে তোমরা শত্রুর উপর জয়ী হও, আর আল্লাহ তাদের বিরুদ্ধে তোমাদের বিজয় দান করেন। বাগাভী লাআল্লা শব্দটিকে পড়েন এক মনোভাব হিসেবে: সাফল্যের আশায় থাকো। শাইখ সাদীর মতে, অর্থ হলো যা চাইছ তা পেয়ে যাওয়া, অর্থাৎ শত্রুর উপর বিজয়। এই দাঁড়িয়ে থাকাকে তিনি বলেন এক বড় আনুগত্য, যার পরিণাম ইজ্জত আর সাহায্য। তারপর তিনি নিয়মটা টানেন: ধৈর্য, অবিচলতা আর আল্লাহর বেশি বেশি জিকির বিজয়ের সবচেয়ে বড় উপায়গুলোর অন্যতম।"
          },
          {
            "en": "Ma'arif al-Qur'an remarks that no act of worship except remembrance is commanded in the Qur'an with the word kathir, much; it finds no command to pray much or to fast much. Its reason is that dhikr is light. It needs no ablution and no facing of the qibla, it can be done standing, sitting or lying down, and it does not take the hands from the task in front of them.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, কুরআনে জিকির ছাড়া আর কোনো ইবাদতের হুকুম কাসীর, অর্থাৎ বেশি, শব্দ দিয়ে দেওয়া হয়নি। বেশি বেশি নামাজ পড়ো বা বেশি বেশি রোজা রাখো, এমন হুকুম সে খুঁজে পায় না। কারণ হিসেবে বলে, জিকির হালকা। এর জন্য অজু লাগে না, কিবলামুখী হতে হয় না। দাঁড়িয়ে, বসে, শুয়ে, যেকোনো অবস্থায় করা যায়, আর সামনের কাজ থেকে হাতও সরাতে হয় না।"
          },
          {
            "en": "The closing words return elsewhere. 62:10 ends with the same clause, but says it to people leaving the Friday prayer to disperse through the land and seek Allah's bounty. 3:200 closes on la'allakum tuflihun after patience, outlasting and standing guard. The same instruction thus reaches the battlefield and the marketplace, two places where people are most fully taken up with something other than Allah, and 33:41 gives the command with no setting at all.",
            "bn": "আয়াতের শেষ কথাগুলো অন্যত্রও ফিরে আসে। ৬২:১০ আয়াত শেষ হয় হুবহু একই বাক্যে, ওয়াযকুরুল্লাহা কাসীরান লাআল্লাকুম তুফলিহূন। তবে সেখানে কথাটা বলা হয়েছে জুমার নামাজ শেষে যারা জমিনে ছড়িয়ে পড়ে আল্লাহর অনুগ্রহ খোঁজে, তাদের। ৩:২০০ আয়াতও লাআল্লাকুম তুফলিহূন দিয়ে শেষ হয়, ধৈর্য, দৃঢ়তায় টিকে থাকা আর পাহারায় থাকার হুকুমের পর। একই নির্দেশনা তাই পৌঁছে যায় যুদ্ধের ময়দানে আর বাজারে। এ দুটি জায়গাতেই মানুষ আল্লাহ ছাড়া অন্য কিছুতে সবচেয়ে বেশি ডুবে থাকে। আর ৩৩:৪১ আয়াত হুকুমটা দেয় কোনো প্রেক্ষাপট ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence for Fighting Now",
          "bn": "আজকের লড়াইয়ের অনুমতি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses believers at a meeting of two armies, which every commentator fetched here reads as a force already in the field against them, and the surah around it recalls the Prophet's ﷺ own campaign at Badr. It describes how they were to bear themselves in that hour. It licenses no violence today by any person or group against anyone, and nothing in it can be lifted out of its setting to justify harm to any living person or community.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সম্বোধন করছে দুই বাহিনীর মুখোমুখি হওয়ার মুহূর্তে থাকা ঈমানদারদের। এখানে পাওয়া প্রত্যেক তাফসীরকার সেই দলকে পড়েছেন এমন বাহিনী হিসেবে, যা আগে থেকেই তাদের বিরুদ্ধে ময়দানে নেমেছে। আর চারপাশের আয়াতগুলো স্মরণ করছে নবী ﷺ-এর নিজের বদর অভিযান। আয়াতটি শুধু জানায়, সেই মুহূর্তে তাদের আচরণ কেমন হওয়ার কথা ছিল। আজ কোনো ব্যক্তি বা দলকে কারও বিরুদ্ধে সহিংসতার কোনো অনুমতি এ আয়াত দেয় না। প্রেক্ষাপট থেকে তুলে এনে কোনো জীবিত মানুষ বা সম্প্রদায়ের ক্ষতির পক্ষে একে দাঁড় করানো যায় না।"
          },
          {
            "en": "What carries over is the pairing. Each of us has hours when everything arrives together, and the instinct is either to leave the ground or to postpone Allah until the pressure has passed. The verse refuses both. It asks a person to hold where they stand, and to fill the hardest hour with remembrance rather than keep it for the quiet hour afterwards. Al-Qurtubi's preferred reading supplies the measure: a tongue that remembers, in agreement with the heart.",
            "bn": "যা আজও প্রাসঙ্গিক, তা এই জোড়াটা। প্রত্যেকের জীবনে এমন সময় আসে, যখন সবকিছু একসঙ্গে এসে পড়ে। মন তখন চায় হয় জায়গা ছেড়ে সরে যেতে, নয়তো চাপ না কমা পর্যন্ত আল্লাহকে পরে রাখতে। আয়াতটি দুটোই নাকচ করে দেয়। সে বলে, যেখানে আছেন সেখানে অবিচল থাকুন। আর সবচেয়ে কঠিন সময়টাকেই জিকিরে ভরিয়ে দিন, পরের শান্ত সময়ের জন্য তা তুলে রাখবেন না। মাপকাঠিটা দেয় কুরতুবীর পছন্দের ব্যাখ্যা: এমন জিহ্বা, যা স্মরণ করে অন্তরের সঙ্গে মিল রেখে।"
          }
        ]
      }
    ]
  },
  "8:46": {
    "sections": [
      {
        "h": {
          "en": "Orders Given on the Field",
          "bn": "ময়দানে দেওয়া নির্দেশ"
        },
        "p": [
          {
            "en": "The verse before opens the set: O you who have believed, when you encounter a company, stand firm and remember Allah much, that you may be successful (8:45). Ma'arif al-Qur'an calls the opening command of 8:46, obey Allah and His Messenger, a third instruction, and names the three together as articles of a code of conduct for the battlefield: firmness, the dhikr of Allah, and obedience. Then come the prohibition on disputing and the order to be patient, which it reads as the negative conduct to avoid and the discipline that makes avoiding it possible.",
            "bn": "আগের আয়াতেই নির্দেশের সারি শুরু হয়েছে: হে ঈমানদারগণ, কোনো বাহিনীর মুখোমুখি হলে অবিচল থাকো আর আল্লাহকে বেশি বেশি স্মরণ করো, যাতে সফল হতে পারো (৮:৪৫)। ৮:৪৬ শুরু হয় এই আদেশে: আল্লাহ ও তাঁর রসূলের আনুগত্য করো। মাআরিফুল কুরআন একে বলে তৃতীয় নির্দেশ। তিনটিকে একসঙ্গে সে বলে যুদ্ধক্ষেত্রের কুরআনি আচরণবিধির ধারা: অবিচলতা, আল্লাহর জিকির আর আনুগত্য। এরপর আসে বিবাদের নিষেধ আর সবরের আদেশ। মাআরিফুলের পাঠে প্রথমটি সেই নেতিবাচক আচরণ যা এড়াতে হবে, আর দ্বিতীয়টি সেই অভ্যাস যা এড়ানোকে সম্ভব করে।"
          },
          {
            "en": "Al-Qurtubi places the verse inside a particular history. He calls it a continuation of the counsel given to them, and a taking hold of their hands over their differing and disputing about the affair of Badr. The abridged Ibn Kathir, reading 8:45 and 8:46 together, describes Allah teaching His servants the manners of fighting when they meet an enemy: firmness, remembrance that is never neglected, obedience to what was commanded, and avoiding disputes that could lead to defeat. What follows reads that setting only as the tafsirs give it.",
            "bn": "কুরতুবী আয়াতটিকে একটি নির্দিষ্ট ঘটনার ভেতরে রাখেন। তাঁর ভাষায় এ হলো তাঁদের প্রতি উপদেশেরই ধারাবাহিকতা। বদরের ব্যাপারে তাঁরা যে মতভেদ আর টানাটানিতে জড়িয়েছিলেন, এখানে সে ব্যাপারে তাঁদের হাত চেপে ধরা হচ্ছে। সংক্ষিপ্ত ইবন কাসীর ৮:৪৫ ও ৮:৪৬ একসঙ্গে পড়েন। তাঁর বর্ণনায় আল্লাহ শত্রুর মুখোমুখি হওয়ার সময়ের আদব শেখাচ্ছেন: অবিচলতা, এমন জিকির যা কখনো ছেড়ে দেওয়া হয় না, আদেশ পালন, আর পরাজয় ডেকে আনতে পারে এমন বিবাদ এড়ানো। এরপরের আলোচনা সেই প্রেক্ষাপট পড়বে কেবল তাফসীরগুলো যেভাবে দেয় সেভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience at That Hour",
          "bn": "সেই মুহূর্তের আনুগত্য"
        },
        "p": [
          {
            "en": "Wa ati'u Allaha wa rasulahu: and obey Allah and His Messenger. At-Tabari spells the command out as obeying your Lord and His Messenger in what He commanded you and forbade you, and opposing neither in anything. Ibn Kathir ties it to the moment. Allah commanded them to obey Him and His Messenger in that condition of theirs, so that whatever Allah commanded them they carried out, and whatever He forbade them they held back from. The order precedes any word about quarrels.",
            "bn": "ওয়া আতীউল্লাহা ওয়া রসূলাহু: আল্লাহ ও তাঁর রসূলের আনুগত্য করো। তাবারী আদেশটি খুলে বলেন এভাবে: তোমাদের রব ও তাঁর রসূল যা আদেশ করেছেন আর যা নিষেধ করেছেন, তাতে তাঁদের আনুগত্য করো, কোনো ব্যাপারেই তাঁদের বিরোধিতা কোরো না। ইবন কাসীর আদেশটিকে বাঁধেন সেই মুহূর্তের সঙ্গে। তাঁদের সেই অবস্থাতেই আল্লাহ তাঁদের আনুগত্যের আদেশ দেন। ফলে আল্লাহ যা করতে বললেন তা তাঁরা করলেন, যা থেকে নিষেধ করলেন তা থেকে বিরত থাকলেন। ঝগড়ার কথা আসার আগেই আসে এই আদেশ।"
          },
          {
            "en": "Others widen the frame. As-Sa'di reads the obedience as acting on what the two commanded and walking behind that in every state, and al-Muyassar likewise says in all your conditions. Ibn Kathir's in that condition of theirs and as-Sa'di's in every state are two emphases on the same command, both kept here. Ma'arif gives the reason for its place at the head of the verse: help and support from Allah can be expected only through obedience to Him, while neglect and disobedience bring His displeasure and a deprivation of whatever grace could come from Him.",
            "bn": "অন্যরা পরিসরটা বড় করেন। সা'দীর পাঠে আনুগত্য মানে দুজনে যা আদেশ করেছেন তা কাজে লাগানো এবং সব অবস্থায় তার পেছনে চলা। মুয়াসসারও বলে, তোমাদের সব অবস্থায়। ইবন কাসীরের 'তাঁদের সেই অবস্থায়' আর সা'দীর 'সব অবস্থায়', একই আদেশের দুই দিকে জোর। দুটোই এখানে রাখা হলো। আয়াতের শুরুতেই আনুগত্য কেন, মাআরিফুল কুরআন তার কারণ বলে। আল্লাহর সাহায্য ও সমর্থন আশা করা যায় কেবল তাঁর আনুগত্যের পথে। অবহেলা আর নাফরমানি ডেকে আনে তাঁর অসন্তুষ্টি, আর তাঁর কাছ থেকে যে অনুগ্রহ আসতে পারত তা থেকে বঞ্চনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Differing Until Hearts Divide",
          "bn": "মতভেদ থেকে মনের ভাঙন"
        },
        "p": [
          {
            "en": "Wa la tanaza'u: and do not dispute. At-Tabari glosses it as do not differ, so that you split apart and your hearts differ. Ibn Ishaq, whom he cites, says do not differ, so that your affair is split. Al-Muyassar has the same chain of effects: do not differ, so that your word is divided and your hearts differ. Al-Baghawi gives only that. As-Sa'di adds a qualifier that changes the shape of the order: a disputing that brings about the scattering and dividing of hearts. On his reading the prohibition names a kind of quarrel by what it does.",
            "bn": "ওয়া লা তানাযাউ: পরস্পর বিবাদ কোরো না। তাবারী এর ব্যাখ্যা দেন: মতভেদ কোরো না, তাহলে তোমরা ছত্রভঙ্গ হবে আর তোমাদের মন আলাদা হয়ে যাবে। তাঁর উদ্ধৃত ইবন ইসহাক বলেন: মতভেদ কোরো না, তাহলে তোমাদের ব্যাপারটাই টুকরো হয়ে যাবে। মুয়াসসারেও একই পরম্পরা: মতভেদ কোরো না, তাহলে তোমাদের ঐক্যের কথা ভেঙে যাবে, মন আলাদা হবে। বাগাভী শুধু এটুকুই বলেন। সা'দী একটি শর্ত জুড়ে দেন, আর তাতে আদেশের চেহারাই বদলে যায়। নিষেধ এমন বিবাদের, যা মনগুলোকে বিক্ষিপ্ত আর বিভক্ত করে দেয়। তাঁর পাঠে বিবাদকে চেনা যায় তার ফল দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same line more sharply. The verse, it says, has stopped mutual disputation, not difference of opinion or the expression of it. A difference prompted by honesty and sincerity never grows into disputation. Quarrels are born when things go beyond ordinary disagreement, and above all when a person is gripped by the emotional need to make the other accept what he says while refusing what the other says. As-Sa'di and Ma'arif thus agree that the target is the quarrel that splits hearts, not the voicing of a view.",
            "bn": "মাআরিফুল কুরআন রেখাটা আরও স্পষ্ট করে টানে। তার কথায়, আয়াত থামিয়েছে পারস্পরিক বিবাদ, মতের ভিন্নতা বা তা প্রকাশ করাকে নয়। সততা আর আন্তরিকতা থেকে যে মতভেদ জন্মায়, তা কখনো বিবাদে গড়ায় না। ঝগড়ার জন্ম হয় তখন, যখন ব্যাপারটা সাধারণ মতভেদের সীমা ছাড়িয়ে যায়। বিশেষ করে যখন মানুষকে পেয়ে বসে এক আবেগী জেদ: নিজের কথা অন্যকে মানাতেই হবে, অথচ অন্যের কথা নিজে মানব না। সা'দী আর মাআরিফুল তাই একমত যে নিশানা সেই ঝগড়া যা মন ভাঙে, মত প্রকাশ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fashal, the Nerve That Fails",
          "bn": "ফাশাল: সাহস যখন ভেঙে পড়ে"
        },
        "p": [
          {
            "en": "Fa-tafshalu: and so you lose courage. Al-Qurtubi notes the grammar: the verb is in the subjunctive because of the fa that answers the prohibition, and he records that Sibawayh does not allow the fa to be dropped with the verb made jussive, while al-Kisa'i allowed it. He also mentions a reading tafshilu, with the middle letter voweled differently, and calls it unknown. The glosses agree in substance. At-Tabari has you weaken and turn cowardly, al-Baghawi the same pair, as-Sa'di you turn cowardly, and al-Muyassar you weaken.",
            "bn": "ফাতাফশালু: ফলে তোমরা সাহস হারাবে। কুরতুবী ব্যাকরণের দিকটা দেখান। নিষেধের জবাবে আসা ফা-এর কারণে ক্রিয়াটি নসবের অবস্থায়। তিনি জানান, ফা বাদ দিয়ে ক্রিয়াকে জযমের অবস্থায় আনা সীবাওয়াইহ বৈধ মনে করেন না, তবে কিসাঈ তা বৈধ বলেছেন। মাঝের অক্ষরে ভিন্ন স্বরচিহ্ন দিয়ে তাফশিলু পড়ার কথাও তিনি উল্লেখ করেন, আর বলেন এ পাঠ অপরিচিত। অর্থের ব্যাখ্যায় সবাই মূলত এক। তাবারী বলেন দুর্বল ও ভীরু হয়ে পড়বে। বাগাভীও একই জোড়া শব্দ দেন। সা'দী বলেন ভীরু হয়ে পড়বে, আর মুয়াসসার বলে দুর্বল হয়ে পড়বে।"
          },
          {
            "en": "Two readers press further. Ibn Zayd, in at-Tabari, defines fashal as weakness in fighting the enemy and breaking before them. Ibn Kathir describes the sequence: they are not to dispute among themselves and so differ, for that becomes the cause of their forsaking each other, takhadhul, and of their failure. Ma'arif al-Qur'an names two end-products of the dissension. The disputants become personally weak and cowardly, and they lose their predominance and turn low in the eyes of the enemy. The second it calls obvious; the first it stops to explain.",
            "bn": "দুজন আরও গভীরে যান। তাবারীর বর্ণনায় ইবন যায়দ ফাশালের সংজ্ঞা দেন এভাবে: শত্রুর সঙ্গে লড়াইয়ে দুর্বলতা আর তাদের সামনে ভেঙে পড়া। ইবন কাসীর ধাপগুলো দেখান। তারা নিজেদের মধ্যে বিবাদ করবে না, কারণ বিবাদ থেকে আসে মতভেদ, আর মতভেদ হয়ে ওঠে পরস্পরকে ফেলে রেখে যাওয়ার, অর্থাৎ তাখাযুলের, এবং ব্যর্থতার কারণ। মাআরিফুল কুরআন এই বিভেদের দুটি পরিণতির কথা বলে। বিবাদকারীরা ব্যক্তিগতভাবে দুর্বল ও ভীরু হয়ে পড়ে। আর তাদের প্রাধান্য হারিয়ে যায়, শত্রুর চোখে তারা খাটো হয়ে যায়। দ্বিতীয়টিকে সে বলে স্পষ্ট, আর প্রথমটি বোঝাতে থামে।"
          },
          {
            "en": "How does a quarrel drain a person's own strength? Ma'arif answers that while unity and trust hold, everyone is backed by the strength of the whole group, and each individual feels that strength in himself. Once the unity and trust are gone, what remains is his solitary strength, which on a battlefield means nothing. Read this way, the dispute does its first damage inside each person, before any enemy strikes. The verb fashal names that inner failure, and the verse sets it directly after the quarrel that causes it.",
            "bn": "ঝগড়া কীভাবে মানুষের নিজের শক্তি শুষে নেয়? মাআরিফুল কুরআনের জবাব: ঐক্য আর আস্থা যতক্ষণ থাকে, ততক্ষণ প্রত্যেকের পেছনে থাকে পুরো দলের শক্তি। প্রত্যেকে সেই শক্তি নিজের ভেতরেই টের পায়। ঐক্য আর আস্থা চলে গেলে পড়ে থাকে কেবল তার একার শক্তি, আর রণক্ষেত্রে তার কোনো দাম নেই। এভাবে পড়লে বিবাদের প্রথম ক্ষতি হয় প্রত্যেকের ভেতরে, শত্রু আঘাত করার আগেই। ফাশাল শব্দটি সেই ভেতরের ভাঙনেরই নাম। আয়াত তাকে বসিয়েছে ঠিক সেই ঝগড়ার পরে, যা তাকে ডেকে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Rih Departs",
          "bn": "তোমাদের রীহ চলে যাবে"
        },
        "p": [
          {
            "en": "Wa tadhhaba rihukum: and your rih would depart. Rih is the Arabic word for wind, and at-Tabari says plainly that the phrase is a figure of speech. Of a man to whom what he loves and delights in is coming, the Arabs say that the wind is coming toward him. He cites a line of 'Abid ibn al-Abras in which a people's excellence lies in rih and in numbers, which he explains as might and multitude. In this verse, he concludes, the meaning is that your strength and your might will go, so that you weaken and feebleness and disorder enter you.",
            "bn": "ওয়া তাযহাবা রীহুকুম: আর তোমাদের রীহ চলে যাবে। আরবিতে রীহ মানে বাতাস। তাবারী সোজাসুজি বলেন, কথাটা উপমা। কারও দিকে যখন তার প্রিয় ও আনন্দের জিনিস এগিয়ে আসে, আরবরা বলে, বাতাস তার দিকে বইছে। তিনি আবীদ ইবনুল আবরাসের একটি পঙ্‌ক্তি উদ্ধৃত করেন। সেখানে এক গোত্রের শ্রেষ্ঠত্ব রীহ আর সংখ্যায়, আর তাবারী এর অর্থ করেন বীরত্ব ও সংখ্যাধিক্য। তাঁর সিদ্ধান্ত: এ আয়াতে অর্থ হলো তোমাদের শক্তি আর বীরত্ব চলে যাবে। তোমরা দুর্বল হবে, তোমাদের মধ্যে ঢুকে পড়বে অবসাদ আর বিশৃঙ্খলা।"
          },
          {
            "en": "Al-Baghawi calls rih here a metonymy for an affair going through and running as intended: the Arabs say that so-and-so's wind blew when his affair turned out as he wished. Al-Qurtubi gives the same idiom, the wind is with so-and-so when he is prevailing, and quotes a poet: when your winds blow, make the most of them, for every fluttering thing comes to rest. Al-Baghawi then lists the early glosses, each with a name: your victory for Mujahid, your daring and earnestness for as-Suddi, your edge for Muqatil ibn Hayyan, your strength for an-Nadr ibn Shumayl, your turn of fortune for al-Akhfash.",
            "bn": "বাগাভী বলেন, রীহ এখানে ইঙ্গিত কোনো কাজ সফলভাবে এগিয়ে যাওয়ার, ইচ্ছেমতো চলার। কারও কাজ মনমতো এগোলে আরবরা বলে, অমুকের বাতাস বইছে। কুরতুবীও একই বাগধারা দেন: কেউ বিজয়ী হতে থাকলে বলা হয়, বাতাস অমুকের পক্ষে। সঙ্গে এক কবির পঙ্‌ক্তি: তোমার বাতাস বইলে তার সুযোগ নিও, কারণ যা কিছু দোলে, একসময় থেমে যায়। এরপর বাগাভী প্রথম যুগের ব্যাখ্যাগুলো নাম ধরে সাজান। মুজাহিদের কাছে অর্থ তোমাদের বিজয়, সুদ্দীর কাছে তোমাদের সাহস ও উদ্যম, মুকাতিল ইবন হাইয়ানের কাছে তোমাদের তেজ। নাদর ইবন শুমাইলের কাছে তোমাদের শক্তি, আর আখফাশের কাছে তোমাদের সুদিন বা পালা।"
          },
          {
            "en": "At-Tabari's own report of as-Suddi reads your edge and your earnestness. The later commentators gather several senses at once. Ibn Kathir has your strength, your sharpness and the forward momentum you were in. As-Sa'di has three: your resolves dissolve, your strength scatters, and the victory you were promised on condition of obeying Allah and His Messenger is lifted. Al-Muyassar joins strength and victory. Ma'arif renders it losing your predominance. Some of these name something inside the group, its strength, daring or edge; others name where it stands against the enemy, its victory or ascendancy.",
            "bn": "তাবারীর নিজের বর্ণনায় সুদ্দীর ব্যাখ্যা: তোমাদের তেজ আর উদ্যম। পরের যুগের মুফাসসিররা কয়েকটি অর্থ একসঙ্গে ধরেন। ইবন কাসীর বলেন তোমাদের শক্তি, তোমাদের তেজ, আর যে সামনে-এগোনো অবস্থায় তোমরা ছিলে তা। সা'দী তিনটি কথা বলেন: তোমাদের সংকল্প ঢিলে হয়ে যাবে, শক্তি ছড়িয়ে পড়বে, আর আল্লাহ ও তাঁর রসূলের আনুগত্যের শর্তে যে বিজয়ের ওয়াদা ছিল তা তুলে নেওয়া হবে। মুয়াসসার শক্তি আর বিজয় দুটোই ধরে। মাআরিফুল কুরআনের ভাষায় প্রাধান্য হারানো। এর কিছু অর্থ দলের ভেতরের জিনিস: শক্তি, সাহস, তেজ। বাকিগুলো শত্রুর তুলনায় দলের অবস্থান: বিজয় বা প্রাধান্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wind Sent Against the Enemy",
          "bn": "শত্রুর মুখে পাঠানো বাতাস"
        },
        "p": [
          {
            "en": "Some early readers keep the wind literal. Ibn Zayd, in at-Tabari, says the rih is victory: there was never a victory except by a wind that Allah sends to strike the enemy's faces, and when that happens they have no standing. At-Tabari gives Qatada a shorter line, the wind of war, while al-Qurtubi and al-Baghawi attribute the sent wind to Qatada and Ibn Zayd together. Al-Qurtubi adds al-Hakam: the rih is the saba, the east wind, by which Muhammad and his community were helped. Mujahid names a day: the rih of Muhammad's companions went when they disputed with him at Uhud, or, in another chain, left him.",
            "bn": "প্রথম যুগের কেউ কেউ বাতাসকে আক্ষরিক অর্থেই ধরেন। তাবারীর বর্ণনায় ইবন যায়দ বলেন, রীহ মানে বিজয়। এমন বাতাস ছাড়া কখনো বিজয় আসেনি, যা আল্লাহ পাঠান শত্রুর মুখে আঘাত করতে। তা ঘটলে তারা আর দাঁড়াতে পারে না। তাবারী কাতাদার নামে ছোট একটি কথা দেন: যুদ্ধের বাতাস। অথচ কুরতুবী ও বাগাভী পাঠানো বাতাসের ব্যাখ্যাটি কাতাদা ও ইবন যায়দ দুজনের নামেই দেন। কুরতুবী হাকামের কথাও আনেন: রীহ হলো সাবা, পুবালি বাতাস, যা দিয়ে মুহাম্মাদ ﷺ ও তাঁর উম্মতকে সাহায্য করা হয়েছিল। মুজাহিদ একটি দিনের নাম বলেন: উহুদের দিন সাহাবিরা নবী ﷺ-এর সঙ্গে বিবাদ করলে, অন্য এক সনদে তাঁকে ছেড়ে গেলে, তাঁদের রীহ চলে গিয়েছিল।"
          },
          {
            "en": "For the wind reading, al-Qurtubi and al-Baghawi both adduce one saying of the Prophet ﷺ. In Sahih al-Bukhari 1035 it reads in full: Narrated Ibn 'Abbas: The Prophet (ﷺ) said, \"I was granted victory with As-Saba and the nation of 'Ad was destroyed by Ad-Dabur (westerly wind).\" Al-Bukhari's grading is its place in his Sahih, and Muslim has it too. It is not narrated about this verse; both tafsirs bring it as a witness. The sermon on meeting the enemy that Ibn Kathir and Ma'arif cite here is read at 2:216.",
            "bn": "বাতাসের ব্যাখ্যার সমর্থনে কুরতুবী ও বাগাভী দুজনেই নবী ﷺ-এর একটি বাণী আনেন। সহীহ বুখারী ১০৩৫-এ তা পুরোটা এরকম: ইবন আব্বাস (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, \"আমাকে সাবা (পুবালি বাতাস) দিয়ে বিজয় দেওয়া হয়েছে, আর আদ জাতিকে ধ্বংস করা হয়েছে দাবূর (পশ্চিমা বাতাস) দিয়ে।\" বুখারী একে তাঁর সহীহ গ্রন্থে রেখেছেন, এটাই তাঁর মান নির্ধারণ। মুসলিমেও হাদীসটি আছে। এ আয়াত প্রসঙ্গে এটি বর্ণিত হয়নি, তাফসীর দুটি একে সাক্ষী হিসেবে আনে। শত্রুর মুখোমুখি হওয়া নিয়ে নবী ﷺ-এর যে ভাষণ ইবন কাসীর ও মাআরিফুল কুরআন এখানে উল্লেখ করে, তা এ অ্যাপে পড়া হয়েছে ২:২১৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient in What, and With Whom",
          "bn": "কিসে সবর, কার সঙ্গে"
        },
        "p": [
          {
            "en": "Wasbiru, inna Allaha ma'a as-sabirin: and be patient; indeed Allah is with the patient. At-Tabari reads it on the field: be patient alongside the Prophet of Allah when you meet your enemy, and do not flee from him and leave him; and the closing words mean be patient, for I am with you. Ibn Ishaq, in at-Tabari, has I am with you if you do that. Al-Qurtubi calls patience praiseworthy in every setting and especially in war, and links it to 8:45. Al-Muyassar says with them by help, victory and support, and He will not forsake them.",
            "bn": "ওয়াসবিরূ, ইন্নাল্লাহা মাআস সাবিরীন: আর সবর করো, নিশ্চয়ই আল্লাহ সবরকারীদের সঙ্গে আছেন। তাবারী একে পড়েন রণক্ষেত্রের প্রেক্ষাপটে: শত্রুর মুখোমুখি হলে আল্লাহর নবী ﷺ-এর পাশে থেকে সবর করো, তাঁকে ফেলে পালিয়ে যেয়ো না। আর শেষ কথাটির অর্থ: সবর করো, কারণ আমি তোমাদের সঙ্গে আছি। তাবারীর বর্ণনায় ইবন ইসহাক বলেন: তোমরা তা করলে আমি তোমাদের সঙ্গে আছি। কুরতুবী বলেন সবর সব জায়গাতেই প্রশংসনীয়, বিশেষ করে যুদ্ধের জায়গায়, আর তিনি একে ৮:৪৫-এর সঙ্গে মেলান। মুয়াসসার বলে, সাহায্য, বিজয় ও সমর্থন দিয়ে তিনি তাদের সঙ্গে, তাদের তিনি অসহায় ছেড়ে দেবেন না।"
          },
          {
            "en": "As-Sa'di gives the patience a different object: hold your souls patient upon obedience to Allah. Allah is with the patient by help, victory and support, and he adds, be humble before your Lord and submit to Him. Ma'arif turns it toward a person's companions. People who share every aim still differ in temperament, and the experienced will disagree about means, so a group holds together only if each bears what goes against his grain and is not so rigid that he explodes when his view is refused. Field, obedience, companions: three objects, kept together.",
            "bn": "সা'দী সবরের বিষয় ধরেন অন্যভাবে: আল্লাহর আনুগত্যের উপর নিজের নফসকে ধরে রাখো। সাহায্য, বিজয় আর সমর্থন দিয়ে আল্লাহ সবরকারীদের সঙ্গে আছেন। তিনি যোগ করেন, তোমাদের রবের সামনে বিনয়ী হও, তাঁর কাছে নত হও। মাআরিফুল কুরআন সবরকে ফেরায় নিজের সঙ্গীদের দিকে। লক্ষ্য এক হলেও মানুষের মেজাজ আলাদা। অভিজ্ঞরাও পথ ও পদ্ধতি নিয়ে ভিন্নমত করবেন। তাই দল টিকে থাকে তখনই, যখন প্রত্যেকে মেজাজবিরোধী জিনিস সয়ে নেয়। নিজের মত না মানলে ফেটে পড়ার মতো একরোখা সে হয় না। রণক্ষেত্র, আনুগত্য, সঙ্গী: সবরের তিনটি বিষয়, এখানে পাশাপাশি রাখা হলো।"
          },
          {
            "en": "Ma'arif then names what stays within reach. One cannot make another person surrender to one's view, but two things remain possible: to accept what the other says, or, where reason and justice forbid that, at least to say nothing so that a dispute is averted. For that reason, it says, the verse joins patience to the prohibition, so that avoiding disputes becomes easy in practice. Its reward is Allah's company, a wealth beside which everything else is nothing. The same closing words end 2:153, read at length in this app.",
            "bn": "এরপর মাআরিফুল কুরআন দেখায় কোনটা মানুষের হাতের নাগালে থাকে। অন্যকে নিজের মত মানতে বাধ্য করা যায় না। তবে দুটি পথ খোলা থাকে। অন্যের কথা নিজে মেনে নেওয়া। আর বিবেক ও ইনসাফ তা মানতে না দিলে অন্তত চুপ থাকা, যাতে বিবাদ এড়ানো যায়। এটুকু মানুষের সাধ্যের মধ্যেই। মাআরিফুলের মতে এ কারণেই আয়াত নিষেধের সঙ্গে সবর জুড়ে দিয়েছে, যাতে বাস্তবে বিবাদ এড়ানো সহজ হয়। এর প্রতিদান আল্লাহর সঙ্গ, এমন সম্পদ যার পাশে আর সবকিছু তুচ্ছ। একই সমাপ্তির কথা ২:১৫৩ আয়াতেরও শেষে আছে, এ অ্যাপে সেখানে বিস্তারিত পড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept as History, Read Inward",
          "bn": "ইতিহাস হিসেবে রাখা, নিজের দিকে পড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with a historical judgement. In courage, and in obeying what Allah and His Messenger commanded, he says, the Companions reached a level that no nation before or after them reached; through the Messenger's blessing and their obedience they opened hearts and lands east and west in less than thirty years, though few in number. That is his account of one generation. The verse describes what was commanded to the believers at Badr, and it licenses nothing against any living person or community.",
            "bn": "ইবন কাসীর শেষ করেন একটি ঐতিহাসিক মূল্যায়ন দিয়ে। তাঁর কথায়, সাহসিকতায় এবং আল্লাহ ও তাঁর রসূলের আদেশ পালনে সাহাবিরা (রাঃ) এমন স্তরে পৌঁছেছিলেন, যেখানে তাঁদের আগের বা পরের কোনো জাতি পৌঁছায়নি। রসূলের বরকত আর নিজেদের আনুগত্যের জোরে সংখ্যায় অল্প হয়েও তাঁরা ত্রিশ বছরের কম সময়ে পুবে-পশ্চিমে মন আর দেশ জয় করেছিলেন। এ তাঁর একটি প্রজন্মের বিবরণ। আয়াত বর্ণনা করে বদরে মুমিনদের কী আদেশ দেওয়া হয়েছিল। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "The sequel follows at once: do not be like those who came forth from their homes insolently and to be seen by people (8:47), read on its own in this app. What carries from 8:46 into a reader's day is the order of its parts, turned on oneself: obedience first, then the quarrel a reader declines to start, then patience with whoever remains unpersuaded. It checks a reader's own insistence; it is not a label to attach to any group, party or school.",
            "bn": "পরের কথা আসে সঙ্গে সঙ্গেই: তোমরা তাদের মতো হয়ো না, যারা দম্ভভরে আর লোক দেখাতে নিজেদের ঘর থেকে বেরিয়েছিল (৮:৪৭)। এ অ্যাপে সে আয়াত আলাদাভাবে পড়া হয়েছে। ৮:৪৬ থেকে পাঠকের প্রতিদিনের জীবনে যা আসে, তা এর অংশগুলোর ক্রম, নিজের দিকে ফেরানো। আগে আনুগত্য। তারপর যে ঝগড়া নিজে শুরু করব না। তারপর যে মানল না, তার সঙ্গে সবর। এ হলো নিজের জেদের উপর পাহারা। কোনো দল, গোষ্ঠী বা মাযহাবের গায়ে লাগানোর তকমা এটি নয়।"
          }
        ]
      }
    ]
  },
  "8:47": {
    "sections": [
      {
        "h": {
          "en": "An Order About Motive",
          "bn": "নিয়ত নিয়ে একটি হুকুম"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse in its sequence in one sentence: after Allah commanded the believers to fight in His cause sincerely and to be mindful of Him, He commanded them not to imitate the idolaters. The orders in 8:45 and 8:46 are about what a man does under pressure. This one is about the question asked before any of that, which is why he left the house. 8:48 will then show the same men being flattered by Satan on the way, so the passage runs from motive to self-image to collapse.",
            "bn": "ইবনু কাসীর এক বাক্যেই আয়াতটিকে তার পরম্পরায় বসিয়ে দেন: আল্লাহ মু'মিনদের হুকুম দিলেন খাঁটি নিয়তে তাঁর পথে লড়তে আর তাঁকে সবসময় মনে রাখতে; এরপর হুকুম দিলেন মুশরিকদের অনুকরণ না করতে। ৮:৪৫ আর ৮:৪৬ আয়াতের হুকুমগুলো চাপের মুখে মানুষ কী করে, তা নিয়ে। এ আয়াত তারও আগের প্রশ্ন নিয়ে: সে ঘর থেকে বেরিয়েছিল কেন। এরপর ৮:৪৮ আয়াত দেখাবে, পথে শয়তান ওই একই লোকদের কীভাবে তোষামোদ করছে। ফলে পুরো অংশটা এগোয় নিয়ত থেকে নিজের সম্পর্কে গড়া ছবির দিকে, আর সেখান থেকে ধসের দিকে।"
          },
          {
            "en": "The occasion is reported with names and a place. At-Tabari carries from Hisham ibn Urwah, from Urwah, that riders sent by Abu Sufyan reached Quraysh at al-Juhfah telling them the caravan was safe and they should turn back. They refused, and their words are preserved: by Allah, we will not return until we camp at Badr and stay three nights, so that whoever of the people of the Hijaz passes by us sees us, for no Arab will see us and the force we have gathered and then fight us. At-Tabari says these are the ones Allah meant.",
            "bn": "শানে নুযূল বর্ণিত হয়েছে নাম আর জায়গাসহ। তাবারী হিশাম ইবনু উরওয়ার সূত্রে উরওয়া থেকে বর্ণনা করেন: আবূ সুফিয়ানের পাঠানো আরোহীরা জুহফায় কুরাইশের কাছে পৌঁছে জানাল, কাফেলা নিরাপদ, তারা এবার ফিরে যেতে পারে। কুরাইশ রাজি হলো না, আর তাদের কথাটা সংরক্ষিত আছে: আল্লাহর কসম, আমরা ফিরব না, যতক্ষণ না বদরে গিয়ে তাঁবু ফেলি আর সেখানে তিন রাত কাটাই, যাতে হিজাযের যে-ই আমাদের পাশ দিয়ে যায়, সে আমাদের দেখে যায়; কারণ আমাদের আর আমাদের জড়ো করা বাহিনী দেখার পর আরবের কেউ আর আমাদের সঙ্গে লড়তে আসবে না। তাবারী বলেন, আল্লাহ এদের কথাই বলেছেন।"
          },
          {
            "en": "Ibn Kathir preserves Abu Jahl's version of the same refusal: no, by Allah, we will not go back until we proceed to the well of Badr, slaughter camels, drink wine and have the singing girls sing to us, so that the Arabs will always talk about our stance and what we did that day. Muhammad ibn Ka'b adds that they took singers and drums with them out of Makkah. Ibn Abbas (RA), Mujahid, Qatadah, ad-Dahhak and as-Suddi are all reported saying the same short thing about who the verse describes: the idolaters who fought the Messenger of Allah ﷺ at Badr.",
            "bn": "একই প্রত্যাখ্যানে আবূ জাহল কী বলেছিল, ইবনু কাসীর তা-ও সংরক্ষণ করেছেন: না, আল্লাহর কসম, আমরা ফিরব না, যতক্ষণ না বদরের কুয়ার কাছে গিয়ে উট জবাই করি, মদ খাই আর গায়িকারা আমাদের গান শোনায়; যাতে আরবরা চিরকাল আমাদের সেদিনের অবস্থান আর কাজকর্ম নিয়ে কথা বলে। মুহাম্মাদ ইবনু কা'ব যোগ করেন, তারা মক্কা থেকে গায়িকা আর ঢোল সঙ্গে নিয়ে বেরিয়েছিল। আয়াতটি কাদের কথা বলছে, এ নিয়ে ইবনু আব্বাস (রাঃ), মুজাহিদ, কাতাদা, দাহহাক ও সুদ্দী সবার থেকে একই ছোট্ট কথা বর্ণিত: বদরে রাসূলুল্লাহর ﷺ বিরুদ্ধে যারা লড়েছিল, সেই মুশরিকরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Batar, and Being Seen",
          "bn": "বাতার, আর লোক দেখানো"
        },
        "p": [
          {
            "en": "Two motives are named with two different words and they are not the same disease. Batar is the insolence that comes of ease and plenty, a swagger that faces inward and needs no audience to exist. Ri'a' an-nas faces outward and is nothing without one: the root gives ru'yah, seeing, and this is the word from which riya' comes, the showing off that later writers treat as a sickness of worship. A man can have either without the other, and Quraysh on that march had both.",
            "bn": "দুটি উদ্দেশ্যের জন্য দুটি আলাদা শব্দ এসেছে, আর রোগ দুটিও এক নয়। বাতার হলো সুখ-স্বাচ্ছন্দ্য আর প্রাচুর্য থেকে জন্মানো ঔদ্ধত্য; এ দেমাগের মুখ ভেতরের দিকে, টিকে থাকতে তার কোনো দর্শক লাগে না। রিআউন নাসের মুখ বাইরের দিকে, দর্শক না থাকলে সে কিছুই না। এর ধাতু থেকে আসে রুইয়া, মানে দেখা, আর এ শব্দ থেকেই এসেছে রিয়া, অর্থাৎ লোক দেখানো, যাকে পরের যুগের লেখকরা ইবাদতের রোগ হিসেবে আলোচনা করেন। একজনের মধ্যে একটা থাকতে পারে অন্যটা ছাড়াই, আর সেই যাত্রায় কুরাইশের মধ্যে ছিল দুটোই।"
          },
          {
            "en": "The third motive is put in a different tense from the first, and the shift carries weight. They came out, kharaju, in the perfect: one act, finished. But they go on averting people from the way of Allah, yasuddun, in the imperfect, the form for what continues. The march ended; the blocking did not. And the verse closes on one word about Allah, muhit, encompassing what they do, which says more than watching. As-Sa'di draws the practical point from it: He told you their aims, and warned you against resembling them.",
            "bn": "তৃতীয় উদ্দেশ্যটির কাল প্রথমটির থেকে আলাদা, আর এই বদলের ওজন আছে। তারা বেরিয়েছিল, খারাজূ, অতীত কালে: একবারের কাজ, শেষ হয়ে গেছে। কিন্তু মানুষকে আল্লাহর পথ থেকে তারা আটকেই চলেছে, ইয়াসুদ্দূন, বর্তমান কালে, যে রূপ চলতে থাকা কাজ বোঝায়। যাত্রা শেষ হয়েছিল, আটকানো শেষ হয়নি। আয়াত শেষ হয় আল্লাহর সম্পর্কে একটি শব্দে, মুহীত: তারা যা করে, তিনি তা ঘিরে আছেন। এ কথা শুধু দেখার চেয়ে অনেক বেশি। সা'দী এখান থেকে আমলের কথাটা বের করে আনেন: তিনি তোমাদের তাদের উদ্দেশ্য জানিয়ে দিলেন, আর তাদের মতো হওয়া থেকে সাবধান করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cups They Were Given",
          "bn": "তাদের হাতে যে পেয়ালা এল"
        },
        "p": [
          {
            "en": "At-Tabari's own summary of the verse is the sharpest statement of it anywhere in the tafsir: this is an instruction given in advance by Allah to those who believe in Him and His Messenger, that they do no deed except for Allah alone, seeking what is with Him, not to be seen by people, as the idolaters did on their march to Badr. He treats the verse as a rule about every deed, and the battle as the case that illustrates it rather than the limit of it.",
            "bn": "গোটা তাফসীরে আয়াতটির সবচেয়ে ধারালো সারকথা তাবারীর নিজের লেখা: এটি আল্লাহর পক্ষ থেকে আগাম নির্দেশ, যারা তাঁর ও তাঁর রাসূলের ﷺ প্রতি ঈমান এনেছে তাদের জন্য। তারা যা-ই করুক, কেবল আল্লাহর জন্য করবে, তাঁর কাছে যা আছে তা পাওয়ার আশায়; লোক দেখানোর জন্য নয়, যেমনটা মুশরিকরা করেছিল বদরের পথে। তাবারীর চোখে আয়াতটি প্রতিটি আমলের নিয়ম, আর যুদ্ধটা সে নিয়ম বোঝানোর একটি উদাহরণ, আয়াতের সীমা নয়।"
          },
          {
            "en": "Then he writes the line that stays with a reader. They had said they would come to Badr and drink wine there and have the singing girls play for them and have the Arabs talk about them; and instead of wine, at-Tabari says, they were given the cups of death to drink. It is his sentence and not a narration, and the contrast is the one the occasion supplies by itself: an itinerary of three nights' entertainment, kept to the letter as far as the place, and nothing of it delivered.",
            "bn": "এরপর তিনি এমন একটি বাক্য লেখেন, যা পাঠকের মনে গেঁথে যায়। তারা বলেছিল, বদরে গিয়ে মদ খাবে, গায়িকারা গান শোনাবে, আর আরবরা তাদের নিয়ে কথা বলবে। তাবারী বলেন, মদের বদলে তাদের পান করানো হলো মৃত্যুর পেয়ালা। এটি তাঁর নিজের বাক্য, কোনো বর্ণনা নয়, আর এ বৈপরীত্য ঘটনাটাই নিজে থেকে সামনে এনে দেয়: তিন রাতের ফুর্তির এক পরিকল্পনা, জায়গা পর্যন্ত সব মিলে গেল অক্ষরে অক্ষরে, অথচ ফুর্তির কিছুই হাতে এল না।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Turns It Around",
          "bn": "সা'দী কথাটা ঘুরিয়ে দেন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the three motives as one aim with three faces: this is what brought them out of their homes, to seek wantonness and insolence in the land, and so that people might see them and they might boast before them; and the greatest aim of all, he says, was that they came out to turn back from the path of Allah anyone who wanted to walk it. He then gives the reason the verse was addressed to believers at all: He informed you of their aims and warned you against resembling them, for He will punish them for it most severely.",
            "bn": "সা'দীর চোখে তিনটি উদ্দেশ্য আসলে একই লক্ষ্যের তিন চেহারা: এ জিনিসই তাদের ঘর থেকে বের করে এনেছিল, জমিনে দেমাগ আর ঔদ্ধত্যের খোঁজ, আর মানুষ যেন তাদের দেখে আর তারা মানুষের সামনে বড়াই করতে পারে। তিনি বলেন, সবচেয়ে বড় লক্ষ্য ছিল এই যে, আল্লাহর পথে কেউ চলতে চাইলে তাকে সে পথ থেকে ফিরিয়ে দেওয়া। এরপর তিনি বলেন, আয়াতটি মু'মিনদের কেন শোনানো হলো: তিনি তোমাদের তাদের উদ্দেশ্য জানিয়ে দিলেন আর তাদের মতো হওয়া থেকে সাবধান করলেন, কারণ এর জন্য তিনি তাদের কঠিনতম শাস্তি দেবেন।"
          },
          {
            "en": "What he does next is the best thing in his entry, because he does not stop at the prohibition. Let your aim in going out, he writes, be the Face of Allah and the raising of Allah's religion, and the turning of people away from the roads that lead to Allah's anger and His punishment, and the drawing of people to the straight path of Allah that leads to the gardens of bliss. The verb they used for blocking he hands back to the believers pointed the other way: they blocked the road to Allah, you block the road to His wrath.",
            "bn": "এরপর তিনি যা করেন, তাঁর পুরো আলোচনায় সেটাই সবচেয়ে সুন্দর, কারণ তিনি নিষেধে এসে থেমে যান না। তিনি লেখেন, তোমরা যখন বের হবে, তোমাদের লক্ষ্য হোক আল্লাহর সন্তুষ্টি আর তাঁর দীনকে উঁচু করা; মানুষকে সেসব রাস্তা থেকে ফেরানো, যা আল্লাহর গজব আর শাস্তির দিকে নিয়ে যায়; আর মানুষকে আল্লাহর সরল পথে ডেকে আনা, যা নিয়ে যায় নিয়ামতে ভরা জান্নাতে। আটকানোর জন্য তারা যে ক্রিয়াটি কাজে লাগিয়েছিল, সেটাই তিনি উল্টো দিকে ঘুরিয়ে মু'মিনদের হাতে তুলে দেন: তারা আটকেছিল আল্লাহর দিকের রাস্তা, তোমরা আটকাও তাঁর গজবের দিকের রাস্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wage He Asked For",
          "bn": "সে যে মজুরি চেয়েছিল"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a saying of the Prophet ﷺ to it; what the commentators attach is the account of the march. One sound narration states the verse's principle at the sharpest possible point, and it is offered on that footing rather than as a comment on the verse. Sahih Muslim 1905 preserves, in the report of Sulayman ibn Yasar, the judgement of a man who had fought and been killed, and the sentence spoken to him: you fought that you might be called a brave warrior, and you were called so.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবীর ﷺ কোনো বাণী জোড়ে না; মুফাসসিরগণ জোড়েন সেই যাত্রার বিবরণ। তবে একটি সহীহ বর্ণনা আয়াতের নীতিটিকে সবচেয়ে ধারালোভাবে তুলে ধরে, আর সেটি এখানে আনা হচ্ছে সেই হিসেবেই, আয়াতের ব্যাখ্যা হিসেবে নয়। সহীহ মুসলিমের ১৯০৫ নম্বরে সুলাইমান ইবনু ইয়াসারের বর্ণনায় আছে এমন এক লোকের বিচারের কথা, যে লড়াই করে নিহত হয়েছিল, আর তাকে শোনানো কথাটি: তুমি লড়েছিলে যাতে লোকে তোমাকে বীর বলে, আর লোকে তা বলেছেও।"
          },
          {
            "en": "The force of it is that the wage was paid. He wanted to be called brave and he was called brave, and the account closed there. Set beside our verse it explains what the three named motives actually purchase. Quraysh wanted the Arabs to talk about them, and the Arabs did talk about them; the talk was the whole of the return. A motive is not only a moral matter in this reading, it is a decision about which currency you are being paid in.",
            "bn": "কথাটার জোর এখানেই: মজুরি দিয়ে দেওয়া হয়েছে। সে চেয়েছিল লোকে তাকে বীর বলুক, লোকে বীর বলেছেও, আর হিসাব ওখানেই চুকে গেছে। আমাদের আয়াতের পাশে রাখলে বোঝা যায়, ওই তিন উদ্দেশ্য দিয়ে আসলে কী কেনা হয়। কুরাইশ চেয়েছিল আরবরা তাদের নিয়ে কথা বলুক, আরবরা বলেছেও; ওই কথাটুকুই ছিল তাদের পুরো প্রাপ্তি। এভাবে দেখলে নিয়ত কেবল নৈতিকতার ব্যাপার নয়; নিয়ত দিয়েই আপনি ঠিক করেন, কোন মুদ্রায় আপনার মজুরি পাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses About the Audience",
          "bn": "দর্শক নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "2:264 uses this verse's own phrase of a different act entirely: do not invalidate your charities by reminders and injury, as one does who spends his wealth to be seen by the people. 4:38 names the same spender among those the passage is warning about, and adds that Satan is his companion. Between them they move the disease off the battlefield and into an ordinary donation, which is where most readers will actually meet it.",
            "bn": "২:২৬৪ আয়াত এ আয়াতের কথাটাই ব্যবহার করে সম্পূর্ণ আরেকটি কাজের বেলায়: খোঁটা দিয়ে আর কষ্ট দিয়ে নিজেদের দান নষ্ট করো না, সেই লোকের মতো, যে মানুষকে দেখানোর জন্য সম্পদ খরচ করে। ৪:৩৮ আয়াতেও এমন খরচকারীর কথা আছে, ওই অংশটি যাদের ব্যাপারে সাবধান করছে তাদের দলে; আর আয়াতটি যোগ করে, শয়তান তার সঙ্গী। এ দুই আয়াত মিলে রোগটাকে যুদ্ধের মাঠ থেকে তুলে এনে বসিয়ে দেয় সাধারণ দান-সদকার ভেতরে, আর বেশিরভাগ পাঠক আসলে সেখানেই এর মুখোমুখি হবেন।"
          },
          {
            "en": "107:6 is the shortest of them, three words in the Arabic about those who make a show of their deeds, and it is said of people who pray. 18:110 gives the standard in the positive form: whoever hopes for the meeting with his Lord, let him do righteous work and associate no one in the worship of his Lord. And 8:48, the next verse, shows the other half of the mechanism, Satan making their deeds look good to them until the two armies came in sight and he turned on his heels.",
            "bn": "এদের মধ্যে সবচেয়ে ছোট ১০৭:৬ আয়াত, আরবিতে মাত্র তিনটি শব্দ, তাদের নিয়ে যারা লোক দেখিয়ে আমল করে; আর কথাটা বলা হয়েছে নামাজ পড়া লোকদের সম্পর্কে। ১৮:১১০ আয়াত মাপকাঠিটা দেয় ইতিবাচক রূপে: যে তার রবের সাক্ষাৎ পাওয়ার আশা রাখে, সে যেন নেক আমল করে আর তার রবের ইবাদতে কাউকে শরীক না করে। আর পরের আয়াত ৮:৪৮ দেখায় ব্যাপারটার বাকি অর্ধেক: শয়তান তাদের কাজ তাদের চোখে সুন্দর করে দেখিয়েছিল, কিন্তু দুই বাহিনী যখন মুখোমুখি হলো, সে পিঠ ফিরিয়ে পালাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Checking Why You Set Out",
          "bn": "কেন বেরিয়েছেন তা যাচাই"
        },
        "p": [
          {
            "en": "The verse is unusually practical because it examines a decision that has already been made well. Quraysh marched in good order, funded, provisioned, and brave enough to refuse a safe way home. Nothing in their conduct on the road was the problem. The problem was answered before they left the house, in a conversation about what people would say. Any work a reader is currently busy with can be tested the same way, by asking what would survive if the audience for it were removed.",
            "bn": "আয়াতটি খুবই কাজের, কারণ এটি এমন এক সিদ্ধান্ত যাচাই করে, যা নেওয়া হয়েছিল ভালোভাবেই। কুরাইশ বেরিয়েছিল গোছানো দল নিয়ে, টাকা-পয়সা আর রসদ নিয়ে, আর এত সাহস নিয়ে যে নিরাপদে ঘরে ফেরার সুযোগও তারা ফিরিয়ে দিয়েছিল। পথে তাদের আচরণে কোনো সমস্যা ছিল না। সমস্যার ফয়সালা হয়ে গিয়েছিল ঘর থেকে বেরোনোর আগেই, লোকে কী বলবে সেই আলোচনায়। পাঠক এখন যে কাজে ব্যস্ত, সেটাও একইভাবে যাচাই করা যায়: দর্শক সরিয়ে নিলে কাজটার কতটুকু টিকে থাকবে?"
          },
          {
            "en": "As-Sa'di's inversion gives the second test, and it is the harder one. He asks the believer to go out in order to keep people off the roads that end in Allah's anger and to draw them onto the one that does not. That turns a private question about sincerity into a public one about effect. A man may set out with a clean intention and still stand, by what he says and funds and repeats, squarely in somebody's way. The verse names that blocking as a motive; it can also be an outcome nobody chose.",
            "bn": "দ্বিতীয় যাচাইটা আসে সা'দীর ওই উল্টে দেওয়া থেকে, আর সেটা আরও কঠিন। তিনি মু'মিনকে বলেন বের হতে, যাতে মানুষকে আল্লাহর গজবে গিয়ে শেষ হওয়া রাস্তাগুলো থেকে আটকানো যায়, আর টেনে আনা যায় সেই রাস্তায়, যার শেষ সেখানে নয়। এতে ইখলাস নিয়ে ব্যক্তিগত প্রশ্নটা বদলে যায় ফলাফল নিয়ে প্রকাশ্য প্রশ্নে। কেউ পরিষ্কার নিয়তে বের হয়েও, যা বলে, যাতে টাকা দেয়, যা বারবার বলে বেড়ায়, তা দিয়ে ঠিক কারও পথের মাঝখানে দাঁড়িয়ে থাকতে পারে। আয়াত এই আটকানোকে উদ্দেশ্য হিসেবে উল্লেখ করে; কিন্তু এটা এমন পরিণামও হতে পারে, যা কেউ বেছে নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for a Sound Heart",
          "bn": "বিশুদ্ধ অন্তরের জন্য দোয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication, and the prayer that belongs opposite it is Ibrahim's (AS) in 26:87-89: do not disgrace me on the Day they are resurrected, the Day when neither wealth nor children will benefit anyone, but only one who comes to Allah with a sound heart. It is the exact counterweight. Quraysh went out for what people would say on a day that ended in a well; the prayer asks about standing on a day when nothing carried and nothing spent will count, except the state of the heart that brought it.",
            "bn": "আয়াতে কোনো দোয়া নেই। এর জবাবে যে দোয়াটি মানায়, তা ইবরাহীমের (আঃ), ২৬:৮৭-৮৯ আয়াতে: যেদিন সবাইকে আবার জীবিত করা হবে, সেদিন আমাকে লাঞ্ছিত করবেন না; যেদিন সম্পদ আর সন্তান কারও কোনো কাজে আসবে না, কেবল সে ছাড়া, যে আল্লাহর কাছে আসবে বিশুদ্ধ অন্তর নিয়ে। ঠিক এটাই আয়াতের পাল্টা ওজন। কুরাইশ বেরিয়েছিল লোকে কী বলবে তার জন্য, আর সেদিনটা শেষ হয়েছিল একটা কুয়ায়। আর এ দোয়া সেই দিনে দাঁড়ানোর কথা বলে, যেদিন বয়ে আনা বা খরচ করা কোনো কিছুই গোনা হবে না; গোনা হবে কেবল যে অন্তর তা নিয়ে এসেছে, তার অবস্থা।"
          },
          {
            "en": "A sentence in this verse's own words can be added and claimed as nothing more: O Allah, do not let me go out for anything except Your Face, and do not let me stand in the way of anyone walking toward You; You encompass what I do. That is assembled from the verse and from 26:89, and it is not a Sunnah du'a. The Quranic wording above is the safer thing to memorise and the shorter one to say.",
            "bn": "এ আয়াতের শব্দ দিয়ে একটা বাক্য যোগ করা যায়, আর এর বেশি দাবি না করেই: হে আল্লাহ, আপনার সন্তুষ্টি ছাড়া আর কিছুর জন্য আমাকে বেরোতে দেবেন না, আর আপনার দিকে হেঁটে আসা কারও পথে আমাকে দাঁড়াতে দেবেন না; আমি যা করি তা আপনি ঘিরে আছেন। এটি আয়াত আর ২৬:৮৯ আয়াতের শব্দ জুড়ে বানানো, সুন্নাহর দোয়া নয়। উপরের কুরআনী শব্দগুলোই মুখস্থ করার জন্য বেশি নিরাপদ আর বলার জন্য ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Reasons",
          "bn": "নিজের কারণ নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Why did I actually take on the thing I am busiest with right now, and would I keep it if nobody ever heard that it was mine? The verse names swagger and being seen as two separate diseases: which of them is mine, and which one do I keep mistaking for the other? And is there a place where I am standing in somebody's way toward something good, without having admitted to myself that this is what I am doing?",
            "bn": "এখন যে কাজটা নিয়ে সবচেয়ে ব্যস্ত, সেটা আমি আসলে কেন ধরেছিলাম, আর কেউ কোনোদিন জানবে না যে কাজটা আমার, তাহলেও কি সেটা রাখতাম? আয়াত দেমাগ আর লোক দেখানোকে দুটি আলাদা রোগের নাম দেয়: এ দুটোর কোনটা আমার, আর কোনটাকে আমি বারবার অন্যটা ভেবে ভুল করি? আর এমন কোনো জায়গা আছে কি যেখানে আমি কারও ভালো কিছুর পথে দাঁড়িয়ে আছি, অথচ নিজের কাছেই স্বীকার করিনি যে কাজটা আমি এটাই করছি?"
          },
          {
            "en": "Two more, and they are the ones worth writing down. If my motive is encompassed rather than merely seen from outside, which of today's tasks would I do differently before the day is out? And what good work have I quietly dropped because doing it without credit meant that it would never be counted to my name by anybody at all except Allah?",
            "bn": "আরও দুটি, আর লিখে রাখার মতো এ দুটিই। আমার নিয়ত যদি কেবল বাইরে থেকে দেখা না হয়, বরং আল্লাহ তা ঘিরে রাখেন, তবে আজকের কোন কাজটা দিন শেষ হওয়ার আগেই আমি অন্যভাবে করতাম? আর কোন ভালো কাজ আমি চুপচাপ ছেড়ে দিয়েছি শুধু এ কারণে যে নাম ছাড়া করলে আল্লাহ ছাড়া আর কেউ সেটা আমার নামে গুনবে না?"
          }
        ]
      }
    ]
  },
  "8:48": {
    "sections": [
      {
        "h": {
          "en": "The Other Companion on the March",
          "bn": "অভিযাত্রীদের আরেক সঙ্গী"
        },
        "p": [
          {
            "en": "The verse opens with wa-idh, and remember when, the hinge the surah keeps returning to in its account of Badr, as in 8:42 and 8:44. Just before it, 8:47 forbids the believers to be like the army that marched out in swagger and to be seen. This verse turns to that army's other companion. Al-Muyassar sets the scene in a line: the polytheists with Satan among them, the Muslims with the angels among them, the two sides meeting face to face.",
            "bn": "আয়াতটি শুরু হয় ওয়া ইয, অর্থাৎ স্মরণ করো যখন, এই শব্দ দিয়ে। বদরের বিবরণে সূরাটি বারবার এই কবজায় ফিরে আসে, যেমন ৮:৪২ ও ৮:৪৪ আয়াতে। ঠিক আগের আয়াত ৮:৪৭ মুমিনদের নিষেধ করেছে সেই বাহিনীর মতো হতে, যারা দম্ভ নিয়ে আর লোক দেখাতে ঘর ছেড়ে বেরিয়েছিল। এবার আয়াতটি নজর দেয় সেই বাহিনীর আরেক সঙ্গীর দিকে। মুয়াসসার এক বাক্যে দৃশ্যটা এঁকে দেয়: মুশরিকদের সঙ্গে শয়তান, মুসলমানদের সঙ্গে ফেরেশতারা, আর দুই দল মুখোমুখি।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the surah has dealt from its start with the events of Badr, and counts this among them: the Satan who misled the disbelievers of Makkah, urged them into battle, and then left them by themselves in the middle of the field. The next verse, 8:49, turns to the hypocrites, who said of the believers that their religion had deluded them. The passage sets a false confidence beside a mocking one.",
            "bn": "মাআরিফুল কুরআন মনে করিয়ে দেয়, সূরাটি শুরু থেকেই বদরের ঘটনাবলি নিয়ে কথা বলছে, আর এটিও সেগুলোর একটি। শয়তান মক্কার কাফিরদের বিভ্রান্ত করেছিল, যুদ্ধে উসকে দিয়েছিল, তারপর ময়দানের মাঝখানে তাদের একা ফেলে চলে গিয়েছিল। পরের আয়াত ৮:৪৯ চলে যায় মুনাফিকদের কথায়। তারা মুমিনদের সম্পর্কে বলেছিল, এদের দ্বীন এদের ধোঁকায় ফেলেছে। এভাবে অংশটি এক মিথ্যা ভরসার পাশে রাখে এক বিদ্রূপকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorned, Sheltered, Then Abandoned",
          "bn": "সাজানো, আশ্রয়ের কথা, তারপর পলায়ন"
        },
        "p": [
          {
            "en": "Zayyana is the verb of adornment, of making a thing look fair. As-Sa'di glosses it: he made their deeds seem good in their hearts and deceived them. Al-Muyassar says what was made fair was what they had come for and what they intended. At-Tabari's own paraphrase names the deed: Satan made their march out against the believers, to fight them, look good to them, and urged them on. The object is a'malahum, their deeds, so the adornment is laid over something they were already doing.",
            "bn": "যাইয়ানা ক্রিয়াটি সাজানোর, কোনো জিনিসকে সুন্দর করে দেখানোর। সা'দী এর ব্যাখ্যা দেন এভাবে: সে তাদের অন্তরে তাদের কাজগুলোকে ভালো করে দেখাল আর তাদের ধোঁকা দিল। মুয়াসসার বলে, যা সুন্দর করে দেখানো হয়েছিল তা হলো যে উদ্দেশ্যে তারা এসেছিল আর যা তারা করতে চেয়েছিল। তাবারী নিজের ভাষায় কাজটার নাম বলে দেন: মুমিনদের বিরুদ্ধে লড়াই করতে তাদের বেরিয়ে আসাটাকেই শয়তান তাদের চোখে সুন্দর করেছিল, আর তাদের উসকে দিয়েছিল। ক্রিয়ার কর্ম হলো আ'মালাহুম, তাদের কাজ। অর্থাৎ সাজসজ্জাটা চাপানো হয়েছিল এমন কিছুর উপর, যা তারা আগে থেকেই করছিল।"
          },
          {
            "en": "Then two sentences in Satan's mouth. La ghaliba lakum al-yawma min al-nas: no one among the people will overcome you today. As-Sa'di supplies the reasoning behind it: you have numbers, equipment and a bearing that Muhammad and those with him cannot stand against. The second is inni jarun lakum, I am your jar, a neighbour who gives protection. At-Tabari spells it out: I shelter you and keep Kinana from coming at you from behind, so do not fear them, and turn your full force on Muhammad and his Companions.",
            "bn": "এরপর শয়তানের মুখে দুটি বাক্য। লা গালিবা লাকুমুল ইয়াওমা মিনান নাস: মানুষের মধ্যে আজ কেউ তোমাদের উপর জয়ী হবে না। এ কথার পেছনের যুক্তিটা সা'দী জুড়ে দেন: তোমাদের লোকবল আছে, অস্ত্রশস্ত্র আছে, এমন প্রস্তুতি আর চেহারা আছে যার সামনে মুহাম্মাদ আর তাঁর সঙ্গীরা টিকতে পারবে না। দ্বিতীয় বাক্য ইন্নী জারুল লাকুম, আমি তোমাদের জার, মানে আশ্রয়দাতা প্রতিবেশী। তাবারী খুলে বলেন: আমি তোমাদের আশ্রয় দেব, কিনানা গোত্র যেন পেছন থেকে তোমাদের উপর চড়াও না হয় তা ঠেকাব। কাজেই ওদের ভয় কোরো না, তোমাদের পুরো শক্তি মুহাম্মাদ আর তাঁর সাহাবিদের উপর ঢেলে দাও।"
          },
          {
            "en": "Nakasa 'ala 'aqibayhi: he turned back on his two heels. At-Tabari explains it as retreating backward in flight, and cites a line of Zuhayr praising men who do not nakasa when the fighting closes on them. Al-Baghawi reports ad-Dahhak's gloss, he turned his back, and an-Nadr ibn Shumayl's, he retreated backward, fleeing. Al-Qurtubi says the word means returned in the dialect of Sulaym, then adds that here it is not a walk backward at all but plain flight.",
            "bn": "নাকাসা আলা আকিবাইহি: সে তার দুই গোড়ালির উপর ভর করে পিছু হটল। তাবারীর ব্যাখ্যায় এর মানে পালানোর জন্য উল্টো দিকে পিছিয়ে যাওয়া। সঙ্গে তিনি কবি যুহাইরের একটি পঙক্তি আনেন, যেখানে এমন যোদ্ধাদের প্রশংসা আছে যারা লড়াই ঘিরে ধরলেও নাকাসা করে না, পিছু হটে না। বাগাভী দুটি ব্যাখ্যা উল্লেখ করেন। দাহহাকের মতে, সে পিঠ ফিরিয়ে চলে গেল। নাদর ইবন শুমাইলের মতে, সে পালাতে গিয়ে উল্টো দিকে পিছিয়ে গেল। কুরতুবী বলেন, সুলাইম গোত্রের ভাষায় শব্দটির মানে ফিরে যাওয়া। তারপর যোগ করেন, এখানে এটা ধীরে পেছনে হাঁটা নয়, সোজা পলায়ন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Face Borrowed from Banu Mudlij",
          "bn": "বনু মুদলিজের ধার করা চেহারা"
        },
        "p": [
          {
            "en": "Most of the reports at-Tabari gathers give the promise a face. Through 'Ali ibn Abi Talha, Ibn 'Abbas says Iblis came on the day of Badr with an army of devils and his banner, in the form of a man of Banu Mudlij, Satan himself in the form of Suraqa ibn Malik ibn Ju'shum. As-Suddi has him ride up on a horse and, asked who he is, answer: I am your protector Suraqa, and these are Kinana come to you.",
            "bn": "তাবারী যত বর্ণনা জড়ো করেছেন, তার বেশিরভাগেই এই প্রতিশ্রুতির একটা চেহারা আছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, বদরের দিন ইবলীস এসেছিল শয়তানদের এক বাহিনী আর নিজের পতাকা নিয়ে, বনু মুদলিজের এক লোকের রূপে। আর শয়তান নিজে এসেছিল সুরাকা ইবন মালিক ইবন জু'শুমের রূপে। সুদ্দীর বর্ণনায় সে ঘোড়ায় চড়ে আসে। তুমি কে, জিজ্ঞেস করা হলে উত্তর দেয়: আমি তোমাদের আশ্রয়দাতা সুরাকা, আর এই যে কিনানা তোমাদের কাছে এসে গেছে।"
          },
          {
            "en": "'Urwa ibn az-Zubayr, through Ibn Ishaq, places it at the start, when Quraysh had resolved to march and fear of Banu Bakr nearly turned them back; al-Qurtubi says they feared Banu Bakr because they had killed a man of theirs. Ibn Ishaq adds that they saw him at every halt in Suraqa's form and did not suspect him. Al-Baghawi, through al-Kalbi, gives the sequel: back in Makkah, Suraqa swore he had known nothing of their march until news of their defeat reached him.",
            "bn": "ইবন ইসহাকের সূত্রে উরওয়া ইবন যুবাইর ঘটনাটিকে রাখেন একেবারে শুরুতে। কুরাইশ তখন রওনা হওয়ার সিদ্ধান্ত নিয়ে ফেলেছে, কিন্তু বনু বকরের ভয় তাদের প্রায় ফিরিয়ে দিচ্ছিল। কুরতুবী বলেন, এই ভয়ের কারণ ছিল, কুরাইশ বনু বকরের এক লোককে হত্যা করেছিল। ইবন ইসহাক যোগ করেন, প্রতিটি যাত্রাবিরতিতে তারা তাকে সুরাকার রূপে দেখত, কেউ সন্দেহ করত না। বাগাভী কালবীর সূত্রে পরের ঘটনাও জানান। মক্কায় ফেরার পর সুরাকা কসম খেয়ে বলেছিলেন, তাদের পরাজয়ের খবর পৌঁছানোর আগে তিনি তাদের যাত্রার কথা জানতেনই না।"
          },
          {
            "en": "Other reports word it differently. Ibn Jurayj from Ibn 'Abbas, al-Hasan in at-Tabari, and ad-Dahhak in al-Qurtubi have Iblis march with his banner and troops and cast into the polytheists' hearts that no one would defeat them, with no borrowed face mentioned, though Ibn Kathir lists al-Hasan and ad-Dahhak among those who also report the Suraqa account. As-Sa'di allows that Satan may only have whispered it in their breasts. Ma'arif al-Qur'an calls both possible, and says the Qur'an's wording seems to favour the human form.",
            "bn": "অন্য কিছু বর্ণনার ভাষা আলাদা। ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ), তাবারীতে হাসান বসরী, আর কুরতুবীতে দাহহাক বলেন, ইবলীস পতাকা আর সৈন্যদল নিয়ে মুশরিকদের সঙ্গে চলেছিল এবং তাদের অন্তরে ঢেলে দিয়েছিল যে কেউ তাদের হারাতে পারবে না। এসব বর্ণনায় ধার করা চেহারার কোনো উল্লেখ নেই। তবে ইবন কাসীর হাসান বসরী আর দাহহাককেও তাঁদের মধ্যে গণ্য করেন, যাঁদের কাছ থেকে সুরাকার ঘটনাটিও বর্ণিত। সা'দী সম্ভাবনা রাখেন যে শয়তান হয়তো শুধু তাদের বুকে কুমন্ত্রণা দিয়েছিল। মাআরিফুল কুরআন দুটিকেই সম্ভব বলে, তবে তার মতে কুরআনের শব্দ মানুষের রূপে আসার দিকেই বেশি ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Saw and Feared",
          "bn": "সে কী দেখল, কিসের ভয় পেল"
        },
        "p": [
          {
            "en": "Inni ara ma la tarawn: I see what you do not see. The commentators read here agree on the sight. At-Tabari says he saw the angels Allah had sent to reinforce the believers, whom the polytheists could not see, and Ibn Ishaq adds that the enemy of Allah spoke the truth. Qatada says he saw Jibril (AS) descending with the angels. Al-Hasan pictures Jibril with a cloak wound about his head, walking in front of the Prophet ﷺ, reins in hand, not riding.",
            "bn": "ইন্নী আরা মা লা তারাওন: আমি যা দেখি, তোমরা তা দেখো না। এখানে যাঁদের তাফসীর পড়া হয়েছে, দৃশ্যটা নিয়ে তাঁরা একমত। তাবারী বলেন, সে দেখেছিল সেই ফেরেশতাদের, যাদের আল্লাহ মুমিনদের সাহায্যে পাঠিয়েছিলেন আর মুশরিকরা যাদের দেখতে পাচ্ছিল না। ইবন ইসহাক যোগ করেন, আল্লাহর শত্রু এ কথাটা সত্যিই বলেছিল। কাতাদা বলেন, সে দেখেছিল জিবরীল (আঃ) ফেরেশতাদের নিয়ে নেমে আসছেন। হাসান বসরীর ছবিটা সবচেয়ে জীবন্ত: জিবরীলের মাথায় চাদর পাগড়ির মতো জড়ানো, তিনি নবী ﷺ-এর সামনে হেঁটে চলেছেন, হাতে লাগাম, সওয়ার হননি।"
          },
          {
            "en": "In the report through 'Ali ibn Abi Talha the moment is physical. When the ranks were drawn up, the Prophet ﷺ threw a handful of dust in the polytheists' faces, and Jibril (AS) came toward Iblis. Iblis's hand was in the hand of one of the polytheists; he pulled it free and turned away with his followers. The man called after him: Suraqa, did you not claim to be our protector? The answer was the verse. Al-Baghawi, through al-Kalbi, names the man as al-Harith ibn Hisham.",
            "bn": "আলী ইবন আবী তালহার সূত্রের বর্ণনায় মুহূর্তটা একেবারে চোখে দেখা যায়। সারি সাজানো হয়ে গেলে নবী ﷺ এক মুঠো মাটি নিয়ে মুশরিকদের মুখের দিকে ছুড়ে মারলেন, আর জিবরীল (আঃ) এগিয়ে এলেন ইবলীসের দিকে। ইবলীসের হাত তখন একজন মুশরিকের হাতে ধরা। সে হাত ছাড়িয়ে নিয়ে নিজের দলবলসহ পিঠ ফিরিয়ে চলল। লোকটি পেছন থেকে ডাকল: সুরাকা, তুমি না বলেছিলে তুমি আমাদের আশ্রয়দাতা? উত্তর ছিল এই আয়াতের কথাগুলো। বাগাভী কালবীর সূত্রে লোকটির নাম বলেন: হারিস ইবন হিশাম।"
          },
          {
            "en": "Then inni akhafu Allah, I fear Allah, and here the commentators divide. Qatada, quoted by at-Tabari, Ibn Kathir and al-Baghawi, says the enemy of Allah lied: there was no fear of Allah in him, only the knowledge that he had no strength and no defence. At-Tabari's own gloss agrees. Others take the fear as real but narrow it: 'Ata, in al-Baghawi, says he feared being destroyed among those destroyed; as-Sa'di, that Allah would hasten his punishment in this world; al-Qurtubi reports that he feared Badr was the day of his appointed respite.",
            "bn": "তারপর ইন্নী আখাফুল্লাহ, আমি আল্লাহকে ভয় করি। এখানে তাফসীরকারদের মত ভাগ হয়ে যায়। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই কাতাদার কথা উদ্ধৃত করেন: আল্লাহর শত্রু মিথ্যা বলেছিল। তার মধ্যে আল্লাহর ভয় বলে কিছু ছিল না। সে শুধু বুঝে গিয়েছিল, তার শক্তিও নেই, বাঁচার উপায়ও নেই। তাবারীর নিজের ব্যাখ্যাও তাই। অন্যরা ভয়টাকে সত্য ধরেন, তবে তার সীমা টেনে দেন। বাগাভীতে আতা বলেন, সে ভয় পেয়েছিল যারা ধ্বংস হবে তাদের সঙ্গে নিজেও ধ্বংস হওয়ার। সা'দীর মতে, ভয় ছিল আল্লাহ দুনিয়াতেই তাকে দ্রুত শাস্তি দেবেন। কুরতুবী বর্ণনা করেন, সে ভয় পেয়েছিল বদরের দিনটাই বুঝি তার অবকাশের নির্ধারিত শেষ দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning His Back at the Call",
          "bn": "আযানের ডাকে পিঠ ফেরানো"
        },
        "p": [
          {
            "en": "None of the tafsir read for this verse attaches a sound hadith to it. The one prophetic report they bring, through Malik, on what Satan saw at Badr, is called mursal by al-Baghawi and by Ibn Kathir, and it could not be checked against a collection page here, so it is not quoted. What follows is a general narration, sound, and not attached to this verse.",
            "bn": "এ আয়াতের যত তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তাঁরা মালিকের সূত্রে নবী ﷺ-এর একটিমাত্র বর্ণনা আনেন, বদরে শয়তান কী দেখেছিল সে বিষয়ে। বাগাভী ও ইবন কাসীর দুজনেই একে মুরসাল বলেছেন। কোনো হাদীস সংকলনের পাতায় এখানে তা মিলিয়ে দেখাও যায়নি, তাই তা উদ্ধৃত করা হলো না। নিচের বর্ণনাটি সহীহ, তবে সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Al-Bukhari (608) narrates from Abu Huraira that the Messenger of Allah ﷺ said: \"When the Adhan is pronounced Satan takes to his heels and passes wind with noise during his flight in order not to hear the Adhan. When the Adhan is completed he comes back and again takes to his heels when the Iqama is pronounced and after its completion he returns again till he whispers into the heart of the person (to divert his attention from his prayer) and makes him remember things which he does not recall to his mind before the prayer and that causes him to forget how much he has prayed.\"",
            "bn": "বুখারী (৬০৮) আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"যখন সালাতের জন্য আযান দেওয়া হয়, শয়তান বায়ু ছাড়তে ছাড়তে পিঠ ফিরিয়ে পালায়, যাতে আযান শুনতে না পায়। আযান শেষ হলে সে ফিরে আসে। ইকামত দেওয়া হলে আবার পিঠ ফিরিয়ে পালায়। ইকামত শেষ হলে আবার ফিরে আসে, শেষে মানুষ আর তার মনের মাঝখানে ঢুকে পড়ে। সে বলে, এটা মনে করো, ওটা মনে করো, এমন সব কথা যা আগে তার মনে ছিল না। শেষে লোকটি বুঝতেই পারে না, সে কত রাকআত পড়েছে।\""
          },
          {
            "en": "Al-Qurtubi points to this narration only for its opening, that Satan turns his back at the call, to show that nakasa here means flight. Read beside the verse, it shows the same two movements in an ordinary day: he runs from what names Allah aloud, then returns once the call is over, to work on a person quietly from within.",
            "bn": "কুরতুবী এ হাদীসের শুধু প্রথম অংশের দিকে ইঙ্গিত করেন, আযানের ডাকে শয়তানের পিঠ ফেরানোর কথাটুকু। উদ্দেশ্য দেখানো যে এ আয়াতে নাকাসা মানে পলায়ন। আয়াতের পাশে রেখে পড়লে সাধারণ একটা দিনের মধ্যেই সেই দুই চলন চোখে পড়ে। যা উঁচু গলায় আল্লাহর নাম নেয়, সে তা থেকে পালায়। ডাক থেমে গেলে আবার ফিরে আসে, আর চুপিচুপি ভেতর থেকে মানুষের উপর কাজ শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words in Al-Hashr",
          "bn": "সূরা হাশরে একই কথা"
        },
        "p": [
          {
            "en": "Qatada calls what happened at Badr the habit of the enemy of Allah with whoever obeys him: when truth and falsehood meet, he hands them over in the worst way and disowns them. Ibn Kathir says Qatada meant verses like 59:16, where Satan tells a man to disbelieve and then says I am disassociated from you, I fear Allah, Lord of the worlds, the same two phrases as here. As-Sa'di cites it too. For the adornment, Ibn Kathir cites 4:120: he promises them and arouses desire, and promises nothing but delusion.",
            "bn": "বদরে যা ঘটেছিল, কাতাদা তাকে বলেন আল্লাহর শত্রুর পুরোনো অভ্যাস, যে তার কথা মানে তার সঙ্গে এমনই করে। হক আর বাতিল যখন মুখোমুখি হয়, তখন সে তাদের সবচেয়ে বাজেভাবে শত্রুর হাতে তুলে দেয় আর তাদের সঙ্গে সম্পর্ক অস্বীকার করে। ইবন কাসীর বলেন, কাতাদা বুঝিয়েছেন ৫৯:১৬ আয়াতের মতো জায়গা। সেখানে শয়তান মানুষকে কুফরি করতে বলে, আর সে কুফরি করলে বলে: তোমার সঙ্গে আমার কোনো সম্পর্ক নেই, আমি বিশ্বজগতের রব আল্লাহকে ভয় করি। এখানকার দুটি কথাই হুবহু সেখানে আছে। সা'দীও এ আয়াতটি উল্লেখ করেন। আর সাজিয়ে দেখানোর প্রসঙ্গে ইবন কাসীর আনেন ৪:১২০: সে তাদের আশ্বাস দেয়, লোভ জাগায়, অথচ ছলনা ছাড়া আর কিছুর আশ্বাস দেয় না।"
          },
          {
            "en": "The other verse Ibn Kathir names is 14:22, where Satan, once the matter is decided, admits that he promised and broke his promise, and that he had no authority over them except that he called and they answered. That line keeps this verse from becoming an excuse: he made the deeds look good, but the marching was theirs. And 2:268 sets two promises side by side: Satan threatens you with poverty and orders immorality, while Allah promises forgiveness and bounty.",
            "bn": "ইবন কাসীর আরেকটি আয়াতের নাম করেন, ১৪:২২। সেখানে বিচার শেষ হওয়ার পর শয়তান স্বীকার করে, সে ওয়াদা দিয়েছিল আর তা ভেঙেছে। তাদের উপর তার কোনো ক্ষমতা ছিল না, সে শুধু ডেকেছিল আর তারা সাড়া দিয়েছিল। এই কথাটুকু আমাদের আয়াতকে অজুহাত বানাতে দেয় না। কাজগুলো সে সুন্দর করে দেখিয়েছিল ঠিকই, কিন্তু হেঁটে গিয়েছিল তারা নিজেরাই। আর ২:২৬৮ দুটি প্রতিশ্রুতিকে পাশাপাশি রাখে: শয়তান তোমাদের দারিদ্র্যের ভয় দেখায় আর অশ্লীলতার হুকুম দেয়, আর আল্লাহ তোমাদের মাগফিরাত ও অনুগ্রহের ওয়াদা দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ask What the Promise Costs",
          "bn": "প্রতিশ্রুতির দাম কত, জিজ্ঞেস করুন"
        },
        "p": [
          {
            "en": "First, what the verse does not license. The Quraysh army at Badr is a past people, and the verse describes what it describes: one army, one day, one deceiver who left them. It licenses nothing against any living person or community, nor against the man whose form the reports say was borrowed; by al-Kalbi's account he was not even there. The verse is turned toward the reader, who was told in 8:45 to stand firm and remember Allah much.",
            "bn": "আগে বলে নেওয়া দরকার, এ আয়াত কিসের অনুমতি দেয় না। বদরের কুরাইশ বাহিনী অতীতের এক দল। আয়াতটি ঠিক ততটুকুই বলে যতটুকু বলে: একটি বাহিনী, একটি দিন, আর একজন প্রতারক যে তাদের ফেলে পালিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। বর্ণনামতে যাঁর চেহারা ধার করা হয়েছিল, তাঁর বিরুদ্ধেও না। কালবীর বর্ণনা অনুযায়ী তিনি সেখানে উপস্থিতই ছিলেন না। আয়াতের মুখ আসলে পাঠকের দিকে, যাকে ৮:৪৫ আয়াতে বলা হয়েছে অবিচল থাকতে আর আল্লাহকে বেশি বেশি স্মরণ করতে।"
          },
          {
            "en": "In practice the verse gives a test for any assurance: ask what it costs the one who gives it. The promise at Badr cost its speaker nothing; he kept the right to leave and used it the moment the cost appeared. A plan that looks good mainly because it flatters what I already want deserves a second look, and so does a crowd or a screen that says no one can stop me. Ma'arif al-Qur'an adds that fear of Allah without faith and obedience is useless.",
            "bn": "বাস্তব জীবনে আয়াতটি যেকোনো আশ্বাস যাচাইয়ের একটা মাপকাঠি দেয়: যে আশ্বাস দিচ্ছে, তার কত খরচ হচ্ছে? বদরের প্রতিশ্রুতিতে বক্তার কোনো খরচ ছিল না। চলে যাওয়ার পথ সে খোলা রেখেছিল, আর দাম দেওয়ার সময় আসামাত্র সেই পথ ধরেছে। যে পরিকল্পনা ভালো লাগে মূলত এই কারণে যে তা আমার মনের চাওয়াকে তোষামোদ করে, তাকে আরেকবার দেখা দরকার। তেমনি দেখা দরকার সেই ভিড় বা সেই পর্দাকে, যা বলে তোমাকে কেউ থামাতে পারবে না। মাআরিফুল কুরআন যোগ করে, ঈমান আর আনুগত্য ছাড়া আল্লাহর ভয় কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge From the Devils' Prodding",
          "bn": "শয়তানের খোঁচা থেকে আশ্রয়"
        },
        "p": [
          {
            "en": "The Qur'an gives a supplication for this pressure in 23:97 and 23:98: Rabbi a'udhu bika min hamazati sh-shayatin, wa a'udhu bika rabbi an yahdurun. My Lord, I seek refuge in You from the incitements of the devils, and I seek refuge in You, my Lord, lest they be present with me. No commentator read here links it to this verse; it is offered because its words fit.",
            "bn": "এমন চাপের জন্য কুরআন নিজেই একটি দোয়া শিখিয়েছে, ২৩:৯৭ ও ২৩:৯৮ আয়াতে: রব্বি আঊযু বিকা মিন হামাযাতিশ শায়াতীন, ওয়া আঊযু বিকা রব্বি আঁই ইয়াহদুরূন। হে আমার রব, শয়তানদের প্ররোচনা থেকে আমি আপনার আশ্রয় চাই। আর হে আমার রব, তারা আমার কাছে হাজির হওয়া থেকেও আপনার আশ্রয় চাই। এখানে পড়া কোনো তাফসীর এ দোয়াকে আমাদের আয়াতের সঙ্গে যুক্ত করেনি। শব্দগুলো মিলে যায় বলেই এটি এখানে রাখা হলো।"
          },
          {
            "en": "And a short supplication in this verse's own vocabulary, offered as a personal prayer, not a narrated one: O Allah, do not let Satan make my deeds look fair to me when they are not, and do not let me lean on a protector who turns on his heels. Let me see what I need to see before the two sides meet, and give me a fear of You that ends in obedience, not in flight.",
            "bn": "আর এ আয়াতের নিজের শব্দ দিয়ে ছোট একটি দোয়া। এটি কোনো বর্ণিত দোয়া নয়, নিজের পক্ষ থেকে করা প্রার্থনা: হে আল্লাহ, আমার যে কাজ সুন্দর নয়, শয়তান যেন তাকে আমার চোখে সুন্দর করে দেখাতে না পারে। এমন আশ্রয়দাতার উপর আমাকে ভর দিতে দেবেন না, যে উল্টো পায়ে সরে পড়ে। দুই দল মুখোমুখি হওয়ার আগেই যা দেখা দরকার তা আমাকে দেখিয়ে দিন। আর আমাকে আপনার এমন ভয় দিন, যা আমাকে আনুগত্যের দিকে নিয়ে যায়, পলায়নের দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Still Standing Beside You",
          "bn": "শেষে কে পাশে থাকবে"
        },
        "p": [
          {
            "en": "Which of my current plans did I test against what Allah asks, and which did I test only against how good it made me feel? Whose assurance am I leaning on right now that costs the person who gives it nothing? When someone tells me that no one can stop me, do I hear encouragement, or the line this verse gives to Satan?",
            "bn": "আমার এখনকার পরিকল্পনাগুলোর কোনটা আমি আল্লাহর চাওয়ার সঙ্গে মিলিয়ে দেখেছি, আর কোনটা শুধু এই দেখে যে তা আমার কত ভালো লাগে? এই মুহূর্তে কার আশ্বাসের উপর ভর দিয়ে আছি, যে আশ্বাসে দাতার কিছুই খরচ হয় না? কেউ যখন বলে, তোমাকে কেউ থামাতে পারবে না, আমি কি তাতে উৎসাহ শুনি, নাকি সেই বাক্য শুনি যা এ আয়াত শয়তানের মুখে দিয়েছে?"
          },
          {
            "en": "Have I ever urged someone forward and then stepped back when the cost arrived? When I was left alone with a choice I had been talked into, did I blame the voice, or own the step I took, as 14:22 says I must? And when I say I fear Allah, does that fear end in obedience, or only in getting away?",
            "bn": "আমি কি কখনো কাউকে সামনে ঠেলে দিয়ে দাম দেওয়ার সময় নিজে পিছিয়ে গেছি? কারও প্ররোচনায় নেওয়া সিদ্ধান্তের সামনে একা পড়ে গেলে আমি কি সেই কণ্ঠকে দোষ দিয়েছি, নাকি নিজের পদক্ষেপের দায় নিয়েছি, যেমনটা ১৪:২২ আয়াত বলে দেয়? আর যখন বলি আমি আল্লাহকে ভয় করি, সেই ভয় কি আমাকে আনুগত্যে পৌঁছে দেয়, নাকি শুধু পালিয়ে বাঁচার পথ দেখায়?"
          }
        ]
      }
    ]
  },
  "8:49": {
    "sections": [
      {
        "h": {
          "en": "Back Among the Ranks",
          "bn": "আবার বদরের কাতারে"
        },
        "p": [
          {
            "en": "Idh yaqulu al-munafiquna wa-lladhina fi qulubihim marad: when the hypocrites and those in whose hearts is a disease were saying. The opening idh, when, places the verse in the chain of remembered moments this part of al-Anfal sets around Badr. At-Tabari says this idh returns to that of 8:43, where Allah showed the enemy to the Prophet ﷺ as few in a dream, and he reads the whole run as moments in which Allah is Hearing and Knowing, the words that close 8:42.",
            "bn": "ইয ইয়াকূলুল মুনাফিকূনা ওয়াল্লাযীনা ফী কুলূবিহিম মারাদ: যখন মুনাফিকরা আর যাদের অন্তরে রোগ আছে তারা বলছিল। শুরুর ইয, অর্থাৎ যখন, শব্দটি আয়াতটিকে বসিয়ে দেয় বদরকে ঘিরে আনফালের এই অংশে স্মরণ করানো মুহূর্তগুলোর ধারায়। তাবারী বলেন, এই ইয ফিরে যায় ৮:৪৩-এর ইয-এর দিকে, যেখানে আল্লাহ স্বপ্নে নবী ﷺ-কে শত্রুদের অল্প করে দেখিয়েছিলেন। পুরো ধারাটিকে তিনি পড়েন এমন সব মুহূর্ত হিসেবে, যেগুলোতে আল্লাহ সর্বশ্রোতা, সর্বজ্ঞ। ৮:৪২ শেষ হয়েছে ঠিক এই কথায়।"
          },
          {
            "en": "The verse before it, 8:48, told how Satan made the march look fine to Quraysh and then deserted them. This verse turns to people who looked at the believers and passed judgement. Gharra ha'ula'i dinuhum: their religion has deluded these. Wa man yatawakkal 'ala-llahi fa-inna-llaha 'azizun hakim: and whoever relies on Allah, then Allah is Mighty, Wise.",
            "bn": "ঠিক আগের আয়াত ৮:৪৮ বলেছে, শয়তান কুরাইশের অভিযানকে তাদের চোখে সুন্দর করে দেখিয়ে তারপর তাদের ফেলে চলে গিয়েছিল। এ আয়াত চোখ ফেরায় সেই লোকদের দিকে, যারা মুমিনদের দেখে তাদের নিয়ে রায় দিয়ে বসেছিল। গাররা হাউলাই দীনুহুম: এদের দ্বীন এদের ধোঁকায় ফেলেছে। ওয়া মাঁই ইয়াতাওয়াক্কাল আলাল্লাহি ফাইন্নাল্লাহা আযীযুন হাকীম: আর যে আল্লাহর উপর ভরসা করে, আল্লাহ তো মহাপরাক্রমশালী, প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sickness of Conviction",
          "bn": "বিশ্বাসের অসুখ"
        },
        "p": [
          {
            "en": "What is the disease? At-Tabari defines it here as shakk fi al-islam, doubt about Islam: people whose certainty had not become sound and whose breasts had not opened to faith. As-Sa'di calls it shakk and shubha, doubt and a clouding suspicion, and places such people among du'afa' al-iman, the weak in faith. Al-Baghawi glosses it in two words, doubt and hypocrisy. On all three readings the sickness is not of the body but of conviction: a heart that has heard Islam and has not settled on it.",
            "bn": "রোগটা কী? তাবারী এখানে এর সংজ্ঞা দেন শাক্ক ফিল ইসলাম, অর্থাৎ ইসলাম নিয়ে সংশয়। এরা এমন মানুষ, যাদের ইয়াকীন পোক্ত হয়নি, যাদের বুক ঈমানের জন্য খুলে যায়নি। সা'দী একে বলেন শাক্ক আর শুবহা, সংশয় আর মনকে ঘোলা করে দেওয়া সন্দেহ। এদের তিনি গণ্য করেন দুআফাউল ঈমান, অর্থাৎ দুর্বল ঈমানের লোকদের মধ্যে। বাগাভী দুই শব্দে ব্যাখ্যা সারেন: সংশয় আর নিফাক। তিনজনের পাঠেই অসুখটা শরীরের নয়, বিশ্বাসের। এমন অন্তর ইসলামের কথা শুনেছে, কিন্তু তাতে স্থির হয়ে বসেনি।"
          },
          {
            "en": "Al-Qurtubi asks whether the verse names two groups or one. The first view he reports with qila, it is said: the munafiqun showed faith and hid disbelief, while those with a disease were doubters a step below them, recent to Islam and somewhat weak in intention. The second view, that the two are a single group, he calls the more fitting. His proof is 2:3 and 2:4, where those who believe in the unseen and those who believe in what was sent down are the same people described twice.",
            "bn": "কুরতুবী প্রশ্ন তোলেন, আয়াতে কি দুটি দলের কথা, নাকি একটির? প্রথম মতটি তিনি আনেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে। এ মতে মুনাফিক তারা, যারা ঈমান দেখাত আর কুফর লুকিয়ে রাখত। আর যাদের অন্তরে রোগ, তারা সংশয়ী, মুনাফিকদের এক ধাপ নিচে, ইসলামে নতুন, নিয়তে কিছুটা দুর্বল। দ্বিতীয় মতটি হলো, দুটি আসলে একই দল, আর এ মতকেই তিনি বেশি সংগত বলেন। প্রমাণ হিসেবে দেখান ২:৩ ও ২:৪, যেখানে গায়েবে বিশ্বাসী আর নাযিলকৃত কিতাবে বিশ্বাসী একই মানুষ, দুবার বর্ণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Down to the Water",
          "bn": "যে ঘাটে তাদের নামানো হলো"
        },
        "p": [
          {
            "en": "Gharra ha'ula'i dinuhum. At-Tabari spells it out: these Companions of Muhammad ﷺ, fighting the polytheists, have been deceived about themselves by their religion, and that religion is Islam. Al-Muyassar sets the scene: the speakers saw how few the Muslims were and how many their enemy, and meant that their religion had led them on and brought them down to these watering places. As-Sa'di uses the same image: mawarid where they have no strength and no power to stand.",
            "bn": "গাররা হাউলাই দীনুহুম। তাবারী খুলে বলেন: মুশরিকদের সঙ্গে লড়তে থাকা মুহাম্মাদ ﷺ-এর এই সাহাবিদের তাদের দ্বীন নিজেদের ব্যাপারে ধোঁকায় ফেলেছে, আর সেই দ্বীন হলো ইসলাম। মুয়াসসার দৃশ্যটা এঁকে দেয়। বক্তারা দেখছিল মুসলিমরা কত কম, আর শত্রু কত বেশি। তাদের কথার মানে ছিল, দ্বীনই এদের ভুলিয়ে এনে এই ঘাটে নামিয়েছে। সা'দীও একই ছবি আনেন: এমন সব ঘাট, যেখানে দাঁড়ানোর মতো শক্তি বা সামর্থ্য এদের নেই।"
          },
          {
            "en": "The tafsirs hear different tones in the remark. Ma'arif al-Qur'an finds combined sympathy and contempt, as if the handful of Muslims had been led by their faith into the jaws of death. As-Sa'di hears contempt alone, a way to belittle the believers and make light of their minds. Either way, the remark is no argument against Islam. It is a forecast about a battle, made by people sure they could read it from a head count, and 8:44 has just said each side was made to look few to the other.",
            "bn": "কথাটার সুর তাফসীরকারেরা শোনেন ভিন্নভাবে। মাআরিফুল কুরআন এতে পায় করুণা আর তাচ্ছিল্যের মিশেল, যেন হাতেগোনা কজন মুসলিমকে তাদের ঈমান টেনে এনেছে মৃত্যুর মুখে। সা'দী শোনেন কেবল তাচ্ছিল্য, মুমিনদের ছোট করা আর তাদের বুদ্ধিকে হালকা দেখানোর চেষ্টা। যেভাবেই শুনি, এটা ইসলামের বিরুদ্ধে কোনো যুক্তি নয়। এ এক যুদ্ধের ফল নিয়ে ভবিষ্যদ্বাণী, এমন লোকদের, যারা ভাবত মাথা গুনেই ফল বলা যায়। অথচ ৮:৪৪ এইমাত্র জানিয়েছে, প্রত্যেক পক্ষকে অন্য পক্ষের চোখে কম করে দেখানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Meccans Who Had Spoken Islam",
          "bn": "মক্কার যারা মুখে ইসলাম এনেছিল"
        },
        "p": [
          {
            "en": "Who said it? At-Tabari opens, under the words it is mentioned, with a few polytheists of Quraysh who had spoken Islam without it taking firm hold in their hearts. He supports it from Amir ash-Sha'bi: people of Mecca had spoken Islam, went out with the polytheists on the day of Badr, and said it when they saw how few the Muslims were. Ibn Jurayj, in at-Tabari, calls them hypocrites in Mecca who said it at Badr, when the Muslims were 310-odd men.",
            "bn": "কথাটা কারা বলেছিল? তাবারী 'উল্লেখ করা হয়' বলে শুরু করেন কুরাইশ মুশরিকদের কয়েকজনকে দিয়ে, যারা মুখে ইসলাম এনেছিল, কিন্তু ইসলাম তাদের অন্তরে মজবুত হয়ে বসেনি। এর সমর্থনে আনেন আমির আশ-শা'বীর বর্ণনা: মক্কার কিছু লোক মুখে ইসলাম এনেছিল, বদরের দিন মুশরিকদের সঙ্গে বের হয়, আর মুসলিমদের সংখ্যা কত কম দেখে কথাটা বলে। তাবারীর সংকলনে ইবন জুরাইজ এদের বলেন মক্কার মুনাফিক, যারা কথাটা বলেছিল বদরের দিন, যখন মুসলিমরা ছিলেন ৩১০-এর কিছু বেশি।"
          },
          {
            "en": "Mujahid names them, in at-Tabari and in Ibn Kathir: a party of Quraysh who left Mecca with the army in doubt, and their doubt held them back. Among them are Abu Qays ibn al-Fakih ibn al-Mughira, al-Harith ibn Zam'a ibn al-Aswad, Ali ibn Umayya ibn Khalaf, al-As ibn Munabbih ibn al-Hajjaj and a son of al-Walid ibn al-Mughira, named Abu Qays in some copies and Qays in al-Baghawi. Ibn Kathir adds that Muhammad ibn Ishaq said the same.",
            "bn": "মুজাহিদ এদের নাম বলেন, তাবারীতে, আবার ইবন কাসীরেও। এরা কুরাইশের একটি দল, যারা সংশয় নিয়েই বাহিনীর সঙ্গে মক্কা ছেড়েছিল, আর সেই সংশয়ই তাদের আটকে রেখেছিল। তাদের মধ্যে আছে আবু কায়স ইবনুল ফাকিহ ইবনুল মুগীরা, হারিস ইবন যাম'আ ইবনুল আসওয়াদ, আলী ইবন উমাইয়া ইবন খালাফ, আস ইবন মুনাব্বিহ ইবনুল হাজ্জাজ, আর ওয়ালীদ ইবনুল মুগীরার এক ছেলে, যার নাম কোনো কপিতে আবু কায়স, বাগাভীতে কায়স। ইবন কাসীর যোগ করেন, মুহাম্মাদ ইবন ইসহাকও একই কথা বলেছেন।"
          },
          {
            "en": "Al-Baghawi tells more. These were people held weak in Mecca who had accepted Islam, kept by relatives from emigrating. Quraysh made them march to Badr against their will; seeing how few the Muslims were, they fell into doubt, turned back from Islam, said the words, and were all killed. Among the fetched texts only al-Baghawi says they were forced out and that none survived. Ma'mar, in at-Tabari, gives the Meccan reading briefly as what some said.",
            "bn": "বাগাভী আরেকটু বলেন। এরা মক্কায় দুর্বল অবস্থায় ছিল, ইসলাম গ্রহণ করেছিল, কিন্তু আত্মীয়রা তাদের হিজরত করতে দেয়নি। কুরাইশ তাদের জোর করে বদরে নিয়ে যায়। মুসলিমদের অল্প সংখ্যা দেখে তারা সংশয়ে পড়ে, ইসলাম থেকে ফিরে যায়, কথাটা বলে, আর পরে সবাই নিহত হয়। সংগৃহীত তাফসীরগুলোর মধ্যে কেবল বাগাভীই বলেন যে তাদের জোর করে আনা হয়েছিল আর কেউ বাঁচেনি। তাবারীর সংকলনে মা'মার মক্কার লোকদের এই পাঠটি সংক্ষেপে আনেন, কারও কারও মত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Mouths for the Taunt",
          "bn": "একই খোঁচা, ভিন্ন মুখে"
        },
        "p": [
          {
            "en": "Not every report puts the speakers in the Meccan army. Al-Hasan, in at-Tabari, says they were people who stayed out of the fighting at Badr, and so were named hypocrites. Ma'arif al-Qur'an calls the remark a common saying of the hypocrites of Madinah and the polytheists of Makkah. A third report gives it to the polytheists alone: Ibn Kathir relays it from Ibn Abbas through Ali ibn Abi Talha, and at-Tabari carries the same words from Ibn Jurayj.",
            "bn": "সব বর্ণনা বক্তাদের মক্কার বাহিনীর ভেতরে রাখে না। তাবারীর সংকলনে হাসান বলেন, এরা ছিল সেই লোক, যারা বদরের যুদ্ধে অংশ নেয়নি, আর সে কারণেই এদের মুনাফিক বলা হয়েছে। মাআরিফুল কুরআনের মতে কথাটা ছিল মদিনার মুনাফিক আর মক্কার মুশরিক, দুই দলেরই মুখের বুলি। তৃতীয় এক বর্ণনা কথাটা কেবল মুশরিকদের মুখে দেয়। ইবন কাসীর তা আনেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর তাবারী একই কথা আনেন ইবন জুরাইজ থেকে।"
          },
          {
            "en": "In that report, as the armies drew near, Allah made each side look few to the other, and the polytheists said it, sure beyond doubt that they would rout the believers. Then Allah said: and whoever relies on Allah. Qatadah, as Ibn Kathir gives him, adds that they saw a band of believers braced for Allah's command, and that he was told Abu Jahl, on coming within sight of the Prophet ﷺ and his Companions, swore they would not worship Allah after that day, out of harshness and insolence.",
            "bn": "সেই বর্ণনায় আছে, দুই বাহিনী কাছাকাছি এলে আল্লাহ প্রত্যেক পক্ষকে অন্য পক্ষের চোখে কম দেখালেন। মুশরিকরা তখন কথাটা বলল, পুরো নিশ্চিত হয়ে যে এদের হটিয়ে দেবে। তখন আল্লাহ বললেন: আর যে আল্লাহর উপর ভরসা করে। ইবন কাসীরের উদ্ধৃতিতে কাতাদা যোগ করেন, তারা দেখেছিল মুমিনদের এমন এক দল, যারা আল্লাহর হুকুমের জন্য কোমর বেঁধে দাঁড়িয়েছে। তিনি এও বলেন, তাঁকে জানানো হয়েছে যে আবু জাহল নবী ﷺ ও তাঁর সাহাবিদের দেখতে পেয়ে কসম খেয়ে বলেছিল, আজকের পর এরা আর আল্লাহর ইবাদত করবে না। কথাটা ছিল তার নিষ্ঠুরতা আর ঔদ্ধত্যের প্রকাশ।"
          },
          {
            "en": "The fetched texts leave these answers side by side; at-Tabari leads with the Meccan converts but does not weigh the others against them. The speakers may have been doubters marching with Quraysh, people who stayed away, or the enemy reading the field. What the reports share is the moment: a small force had chosen to stand, and someone looking on decided that only a delusion could explain it.",
            "bn": "সংগৃহীত তাফসীরগুলো এই উত্তরগুলো পাশাপাশি রেখে দেয়। তাবারী মক্কার সেই নবমুসলিমদের কথা আগে আনেন, কিন্তু অন্য মতগুলোকে তার বিপরীতে মেপে দেখেন না। তাই বক্তারা হতে পারে কুরাইশের সঙ্গে আসা সংশয়ী লোক, হতে পারে যুদ্ধ থেকে দূরে থাকা লোক, আবার হতে পারে ময়দান মাপতে থাকা শত্রু। সব বর্ণনায় যা মেলে, তা হলো মুহূর্তটা। ছোট্ট একটা বাহিনী দাঁড়িয়ে যাওয়ার সিদ্ধান্ত নিয়েছে, আর পাশ থেকে কেউ ঠিক করে নিয়েছে, ধোঁকা ছাড়া এর আর কোনো ব্যাখ্যা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply Is a Name",
          "bn": "জবাবে একটি নাম"
        },
        "p": [
          {
            "en": "The verse does not recount the armies; it answers with a condition: wa man yatawakkal 'ala-llah, and whoever relies on Allah. At-Tabari explains the reliance in three verbs: to hand one's affair over to Allah, to trust Him, and to be content with His decree; then Allah is his keeper and helper. Al-Baghawi repeats the first two, and Ibn Kathir says it is to lean on His side. Al-Muyassar adds trust in His promise, and the conclusion the speakers missed: Allah will not forsake such a person.",
            "bn": "আয়াতটি বাহিনীর হিসাব আবার কষতে বসে না। বিদ্রূপের জবাব দেয় একটি শর্ত দিয়ে: ওয়া মাঁই ইয়াতাওয়াক্কাল আলাল্লাহ, আর যে আল্লাহর উপর ভরসা করে। তাবারী এই ভরসাকে খুলে বলেন তিনটি কাজে: নিজের বিষয়টা আল্লাহর হাতে সঁপে দেওয়া, তাঁর উপর আস্থা রাখা, আর তাঁর ফয়সালায় রাজি থাকা। এমন মানুষের রক্ষক ও সাহায্যকারী তখন আল্লাহ নিজে। বাগাভী প্রথম দুটি কথা হুবহু বলেন। ইবন কাসীরের ভাষায় এর মানে তাঁর দরবারে ভর দেওয়া। মুয়াসসার যোগ করে তাঁর ওয়াদার উপর আস্থা, আর বক্তারা যে সিদ্ধান্ত ধরতে পারেনি, তা টেনে আনে: আল্লাহ এমন মানুষকে কখনো অসহায় ফেলে দেবেন না।"
          },
          {
            "en": "Then the two names. At-Tabari: 'Aziz, nothing overcomes Him and none subdues Him, so whoever He shelters, His jar, cannot be reached, and whoever relies on Him is provided for; Hakim, no flaw enters His management of His creation. Ibn Kathir: whoever takes refuge with Him is not wronged, for His side is guarded; He is wise, putting each thing only in its place, so He helps whoever deserves help and forsakes whoever deserves it. Al-Baghawi reads 'Aziz as strong, doing with His enemies what He wills.",
            "bn": "এরপর দুটি নাম। তাবারী বলেন, আযীয মানে কোনো কিছু তাঁকে হারাতে পারে না, কেউ তাঁকে দমাতে পারে না। ফলে তিনি যাকে আশ্রয় দেন, তাঁর সেই জার, তার নাগাল কেউ পায় না, আর যে তাঁর উপর ভরসা করে, তার প্রয়োজন মিটে যায়। হাকীম মানে সৃষ্টির ব্যবস্থাপনায় তাঁর কাজে কোনো ত্রুটি ঢোকে না। ইবন কাসীর বলেন, যে তাঁর কাছে আশ্রয় নেয়, তার উপর জুলুম চলে না, কারণ তাঁর দরবার সুরক্ষিত। তিনি প্রজ্ঞাময়, প্রতিটি জিনিস রাখেন তার যথাস্থানে। তাই যে সাহায্যের যোগ্য, তাকে সাহায্য করেন, আর যে পরিত্যাগের যোগ্য, তাকে পরিত্যাগ করেন। বাগাভী আযীয পড়েন শক্তিমান অর্থে, যিনি শত্রুদের সঙ্গে যা চান তা-ই করেন।"
          },
          {
            "en": "At-Tabari's word for those Allah shelters, jar, is the word Satan used in 8:48: inni jarun lakum, I am your protector. The tafsirs do not draw the contrast, but the two verses sit side by side. Quraysh were promised a protector who turned on his heels, while the believers relied on Allah, whose protected cannot be overcome. At-Tabari also reads the clause as a command to the believers, Companions and others, to entrust their affair to Him and submit to His decree, so that He suffices them against their enemies.",
            "bn": "আল্লাহ যাদের আশ্রয় দেন, তাদের বোঝাতে তাবারী যে শব্দ ব্যবহার করেন, সেই জার শব্দটাই শয়তান বলেছিল ৮:৪৮-এ: ইন্নী জারুল লাকুম, আমি তোমাদের রক্ষক। তাফসীরকারেরা এই বৈপরীত্য টানেন না, কিন্তু পাশাপাশি দুটি আয়াতে তা চোখে পড়ে। কুরাইশকে রক্ষার কথা দিয়েছিল এমন এক অভিভাবক, যে উল্টো পায়ে পালিয়ে গেল। আর মুমিনরা ভরসা করেছিল আল্লাহর উপর, যাঁর আশ্রিতকে কেউ হারাতে পারে না। তাবারী অংশটিকে মুমিনদের প্রতি, সাহাবি ও অন্যদের প্রতি, এক আদেশ হিসেবেও পড়েন: নিজেদের বিষয় তাঁর হাতে সঁপে দাও, তাঁর ফয়সালা মেনে নাও, যাতে শত্রুদের মোকাবিলায় তিনিই যথেষ্ট হন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Minds Were Light",
          "bn": "হালকা বুদ্ধি আসলে কার"
        },
        "p": [
          {
            "en": "As-Sa'di turns the charge round on those who made it. They said it, he writes, to belittle the believers and to make light of their intelligence, and yet they themselves, by Allah, were the lighter in mind and the weaker in understanding. His reason is what faith does to its holder. Faith, he says, obliges the believer to step forward into fearful undertakings that great armies would not attempt.",
            "bn": "সা'দী অভিযোগটা অভিযোগকারীদের দিকেই ঘুরিয়ে দেন। তিনি লেখেন, মুমিনদের ছোট করতে আর তাদের বুদ্ধিকে হালকা দেখাতেই তারা কথাটা বলেছিল। অথচ আল্লাহর কসম, বুদ্ধিতে হালকা আর বিবেচনায় দুর্বল তো তারাই। কারণ হিসেবে তিনি দেখান, ঈমান তার ধারকের ভেতরে কী ঘটায়। তাঁর ভাষায়, ঈমান মানুষকে এমন সব ভয়ংকর কাজে এগিয়ে যেতে বাধ্য করে, যাতে বিশাল বিশাল বাহিনীও পা বাড়ায় না।"
          },
          {
            "en": "He then draws the believer who relies on Allah. Such a person knows that no one has might, strength or ability except through Allah, that he is on the truth, and that Allah is wise and merciful in all He has decreed. So he does not care what force or numbers he meets; he trusts his Lord, his heart at rest, neither alarmed nor cowardly. That, as-Sa'di says, is why the verse ends so: Allah is Mighty, no strength overpowering His, and Wise in what He has decreed and set in motion.",
            "bn": "এরপর তিনি আল্লাহর উপর ভরসাকারী মুমিনের ছবি আঁকেন। এমন মানুষ জানে, আল্লাহ ছাড়া কারও কোনো শক্তি, ক্ষমতা বা সামর্থ্য নেই। সে জানে, সে হকের উপর আছে, আর আল্লাহ তাঁর প্রতিটি ফয়সালায় প্রজ্ঞাময়, দয়াময়। তাই সামনে কত শক্তি আর কত লোক, তা নিয়ে সে মাথা ঘামায় না। রবের উপর তার আস্থা থাকে, অন্তর থাকে শান্ত। সে আতঙ্কিত হয় না, কাপুরুষও হয় না। সা'দী বলেন, এ কারণেই আয়াতের শেষটা এমন: আল্লাহ মহাপরাক্রমশালী, কোনো শক্তি তাঁর শক্তিকে হারাতে পারে না। আর তিনি যা ফয়সালা করেন ও চালু করেন, তাতে তিনি প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sufficient for Us, Said Twice",
          "bn": "দুবার উচ্চারিত হাসবুনাল্লাহ"
        },
        "p": [
          {
            "en": "None of the fetched tafsirs attaches a sound hadith of the Prophet ﷺ to this verse; the line about Abu Jahl is Qatadah's \"we were told\". A saying of Ibn Abbas in al-Bukhari's Sahih (4563), not tied to this verse, records the believers' words before a warning of the same kind: \"Hasbuna-llahu wa ni'ma al-wakil: Ibrahim (AS) said it when he was thrown into the fire, and Muhammad ﷺ said it when they said: the people have gathered against you, so fear them; and it increased them in faith, and they said: Allah is sufficient for us, and He is the best Disposer of affairs.\"",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি। আবু জাহলের কথাটিও কাতাদার 'আমাদের জানানো হয়েছে' ধরনের বর্ণনা। ইবন আব্বাস (রাঃ)-এর একটি উক্তি বুখারী তাঁর সহীহ গ্রন্থে এনেছেন (৪৫৬৩), যা এ আয়াতের সঙ্গে যুক্ত নয়। তাতে আছে একই রকম এক হুমকির মুখে মুমিনদের জবাব: \"হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল: ইবরাহীম (আঃ) এ কথা বলেছিলেন যখন তাঁকে আগুনে ফেলা হয়, আর মুহাম্মাদ ﷺ বলেছিলেন যখন লোকেরা বলল: মানুষ তোমাদের বিরুদ্ধে জড়ো হয়েছে, কাজেই তাদের ভয় করো। এতে তাদের ঈমান আরও বেড়ে গেল, আর তারা বলল: আল্লাহই আমাদের জন্য যথেষ্ট, আর তিনি কতই না উত্তম কর্মবিধায়ক।\""
          },
          {
            "en": "Other verses stand beside this one. In 33:12 the same pair, the hypocrites and those with a disease in their hearts, say that Allah and His Messenger promised them nothing but ghurur, delusion, from the root of gharra: here the religion deluded, there the promise. The words in Ibn Abbas's report are 3:173. In 2:249 those certain of meeting Allah answer a larger army: how many a small company has overcome a large company by Allah's permission. And 65:3 says it without a battle: whoever relies on Allah, He is sufficient for him.",
            "bn": "এ আয়াতের পাশে আরও কিছু আয়াত দাঁড়ায়। ৩৩:১২-এ সেই একই জোড়া, মুনাফিক আর যাদের অন্তরে রোগ, বলে যে আল্লাহ ও তাঁর রাসূল তাদের গুরূর ছাড়া কিছুই দেননি, মানে ধোঁকা। শব্দটা গাররা-র ধাতু থেকেই। এখানে ধোঁকা দিয়েছে দ্বীন, সেখানে ওয়াদা। ইবন আব্বাস (রাঃ)-এর বর্ণনার কথাগুলো ৩:১৭৩ আয়াতের। ২:২৪৯-এ যারা আল্লাহর সঙ্গে সাক্ষাতের ব্যাপারে নিশ্চিত, তারা বড় বাহিনীর জবাবে বলে: আল্লাহর অনুমতিতে কত ছোট দল বড় দলকে হারিয়েছে! আর ৬৫:৩ যুদ্ধ ছাড়াই কথাটা বলে: যে আল্লাহর উপর ভরসা করে, তার জন্য তিনিই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "When Trust Is Called Folly",
          "bn": "ভরসাকে যখন বোকামি বলা হয়"
        },
        "p": [
          {
            "en": "The verse records what particular people said on one day at Badr, and Allah's reply. It licenses nothing against any living person or community, and gives no one the right to call a fellow Muslim a hypocrite or sick of heart; even the reports that name names disagree about who spoke. Its use is inward. In al-Qurtubi's first view the sick of heart stand close to the believers, new to Islam and weak in intention, and the doubt the tafsirs describe can be looked for in oneself first.",
            "bn": "আয়াতটি বদরের একটি দিনে নির্দিষ্ট কিছু মানুষের মুখের কথা, আর তার জবাবে আল্লাহর কথা বর্ণনা করে। আজকের কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো মুসলিম ভাইকে মুনাফিক বা রুগ্ণ অন্তরের মানুষ বলে দাগানোর অধিকারও কাউকে দেয় না। যে বর্ণনাগুলো নাম ধরে বলে, তারাও একমত নয় কথাটা কে বলেছিল। এ আয়াতের কাজ ভেতরের দিকে। কুরতুবীর প্রথম মতে রুগ্ণ অন্তরের লোকেরা মুমিনদের খুব কাছেই থাকে, ইসলামে নতুন, নিয়তে দুর্বল। তাফসীরগুলো যে সংশয় আর নড়বড়ে ইয়াকীনের কথা বলে, অন্যের মধ্যে খোঁজার অনেক আগে তা নিজের মধ্যে খোঁজা যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that observant Muslims today are dismissed as old-timers by people who claim to have advanced in reason, and that those who know only the material trust only the material. The test is not whether others call us deluded but what we lean on when they do. At-Tabari's three verbs make a check: have I handed the matter over, do I trust Him in it, will I be content with His decree? And hasbuna-llahu wa ni'ma al-wakil remain words anyone can say when told the odds.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, আমাদের সময়েও দ্বীনদার মুসলিমদের অনেকে সেকেলে বলে উড়িয়ে দেয়, যারা নিজেদের যুক্তিতে অগ্রসর বলে দাবি করে। বইটি আরও বলে, যারা শুধু বস্তুকেই চেনে, তারা ভরসাও করে শুধু বস্তুর উপর। আয়াতের পরীক্ষা তাই এ নয় যে অন্যরা আমাদের প্রতারিত বলছে কি না। পরীক্ষা হলো, তারা বললে আমরা কীসের উপর ভর দিই। তাবারীর তিনটি কাজ এখানে নিজেকে যাচাইয়ের মাপকাঠি: বিষয়টা কি আমি আল্লাহর হাতে সঁপে দিয়েছি? এতে কি তাঁর উপর আস্থা রাখছি? তিনি যা ফয়সালা করবেন, তাতে কি রাজি থাকব? আর হিসাবের খাতা যখন ভয় দেখায়, হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল তখনও যে কারও মুখের কুরআনি কথা।"
          }
        ]
      }
    ]
  },
  "8:50": {
    "sections": [
      {
        "h": {
          "en": "Had You Seen That Hour",
          "bn": "সেই মুহূর্তটা দেখতে পেলে"
        },
        "p": [
          {
            "en": "Wa-law tara idh yatawaffa lladhina kafaru l-mala'ikatu: and if you could see, when the angels take the souls of those who disbelieved. Surah al-Anfal has just shown Shaytan deserting the army he had urged on (8:48) and the hypocrites taunting the believers (8:49). Now the view turns from the field to the moment of death. At-Tabari reads the address as made to the Prophet ﷺ: if you were to witness, O Muhammad, the angels taking the souls of the disbelievers and drawing them out of their bodies.",
            "bn": "ওয়া লাও তারা ইয ইয়াতাওয়াফফাল্লাযীনা কাফারুল মালাইকাতু: তুমি যদি দেখতে, যখন ফেরেশতারা কুফরকারীদের প্রাণ কবজ করে। সূরা আনফাল এর ঠিক আগে দেখিয়েছে, শয়তান যে বাহিনীকে উসকে দিয়েছিল, শেষমেশ তাদেরই ফেলে পালিয়েছে (৮:৪৮)। দেখিয়েছে মুনাফিকদের খোঁচাও, যা তারা মুমিনদের দিকে ছুড়েছিল (৮:৪৯)। এবার দৃষ্টি রণক্ষেত্র থেকে সরে যায় মৃত্যুর মুহূর্তে। তাবারীর মতে সম্বোধনটা নবী ﷺ-এর প্রতি: হে মুহাম্মাদ, তুমি যদি নিজ চোখে দেখতে, ফেরেশতারা কাফিরদের প্রাণ কবজ করছে, দেহ থেকে টেনে বের করছে।"
          },
          {
            "en": "The verse opens a conditional and never closes it. Al-Qurtubi says so in a clause: the answer to law is omitted, and its sense is 'you would have seen a tremendous thing'. Ibn Kathir supplies the same answer at greater length, a matter great, terrible, appalling and grim, and al-Muyassar keeps to 'you would have seen a tremendous thing'. The words stop where the scene becomes too heavy for them, and the listener is left to finish the picture alone.",
            "bn": "'যদি' দিয়ে শর্ত শুরু হয়, কিন্তু তার জবাব আর আসে না। কুরতুবী কথাটা এক বাক্যে বলে দেন: 'লাও'-এর জবাব উহ্য রাখা হয়েছে, অর্থ দাঁড়ায়, তুমি এক ভয়ংকর ব্যাপার দেখতে। ইবন কাসীর একই জবাব আরও খুলে বলেন: বিশাল, ভীতিকর, বীভৎস আর কদাকার এক দৃশ্য। মুয়াসসার থাকে সংক্ষেপে: তুমি এক ভয়ংকর ব্যাপার দেখতে। দৃশ্যটা যেখানে কথার পক্ষে বেশি ভারী হয়ে ওঠে, শব্দ সেখানেই থেমে যায়। বাকি ছবিটা শ্রোতাকে একাই এঁকে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Battlefield, or Every Deathbed",
          "bn": "এক রণাঙ্গন, নাকি প্রতিটি মৃত্যুশয্যা"
        },
        "p": [
          {
            "en": "Which taking of souls is meant? The commentators divide. Mujahid, in a report at-Tabari gives through Ibn Abi Najih, says of this verse only: on the day of Badr. Ibn Kathir carries the same from Mujahid. Ma'arif al-Qur'an says some leading commentators held the verse to be about the Quraysh who came out against the Muslims at Badr, where angels were sent to help. On that reading the chiefs killed that day died at the angels' hands, struck on their faces from the front and on their backs from behind.",
            "bn": "কোন প্রাণ কবজের কথা বলা হচ্ছে? এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। ইবন আবী নাজীহের সূত্রে তাবারী মুজাহিদের যে বর্ণনা আনেন, তাতে মুজাহিদ এ আয়াত সম্পর্কে শুধু বলেন: বদরের দিন। ইবন কাসীরও মুজাহিদ থেকে একই কথা আনেন। মাআরিফুল কুরআন জানায়, কয়েকজন বিশিষ্ট মুফাসসিরের মতে আয়াতটি সেই কুরাইশদের নিয়ে, যারা বদরে মুসলিমদের বিরুদ্ধে বেরিয়েছিল, আর যেখানে সাহায্যের জন্য ফেরেশতা পাঠানো হয়েছিল। এই পাঠে সেদিন নিহত নেতারা মরেছিল ফেরেশতাদের হাতে। সামনে থেকে তাদের মুখে আঘাত পড়ছিল, পেছন থেকে পিঠে।"
          },
          {
            "en": "Al-Baghawi states the disagreement outright and puts the other reading first, under 'it is said': this happens at death, when the angels strike the faces and backs of the disbelievers with whips of fire. Then, also under 'it is said', the Badr reading. Al-Qurtubi splits the Badr reading itself in two: some said the verse means those who survived Badr and were not killed there, others that it concerns those killed at Badr. He also records that the striking comes at death, and may come on the Day of Rising, when they are driven to the Fire.",
            "bn": "বাগাভী মতভেদটা সরাসরি উল্লেখ করেন, আর 'বলা হয়' কথাটি দিয়ে প্রথমে আনেন অন্য পাঠটি: এটা মৃত্যুর সময়ের ঘটনা, যখন ফেরেশতারা আগুনের চাবুক দিয়ে কাফিরদের মুখে ও পিঠে মারে। তারপর আবার 'বলা হয়' দিয়ে আনেন বদরের পাঠ। কুরতুবী বদরের পাঠটাকেই দুই ভাগ করেন। কারও মতে আয়াতটি তাদের নিয়ে, যারা বদর থেকে বেঁচে ফিরেছিল, নিহত হয়নি। আবার কারও মতে, যারা বদরে নিহত হয়েছিল তাদের নিয়ে। তিনি এ-ও উল্লেখ করেন যে আঘাতটা আসে মৃত্যুর সময়, আর কিয়ামতের দিনও আসতে পারে, যখন তাদের জাহান্নামের দিকে নিয়ে যাওয়া হবে।"
          },
          {
            "en": "As-Sa'di reads it as death and names no battle: the angels charged with taking souls come to those who disbelieved in Allah's signs when their distress has grown severe, strike them and tell them to bring out their souls, and the souls hold back. Ibn Kathir joins the two readings. This passage, he says, though its occasion was the battle of Badr, is general for every disbeliever, which is why Allah did not restrict it to the people of Badr. Al-Muyassar ends its paraphrase with almost the same sentence.",
            "bn": "সা'দী এটাকে মৃত্যুর দৃশ্য হিসেবে পড়েন, কোনো যুদ্ধের নাম নেন না। যারা আল্লাহর নিদর্শন অস্বীকার করেছে, তাদের অস্থিরতা যখন চরমে, তখন প্রাণ কবজের দায়িত্বে থাকা ফেরেশতারা আসে। তারা আঘাত করে আর বলে, নিজেদের প্রাণ বের করে দাও। কিন্তু প্রাণগুলো বেরোতে চায় না। ইবন কাসীর দুই পাঠকে মিলিয়ে দেন। তাঁর কথায়, এই বর্ণনার উপলক্ষ বদর যুদ্ধ হলেও এটি প্রত্যেক কাফিরের ক্ষেত্রে ব্যাপক। এ কারণেই আল্লাহ একে বদরের লোকদের মধ্যে সীমিত করেননি। মুয়াসসারও তার ব্যাখ্যা প্রায় একই বাক্যে শেষ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck Advancing, Struck Fleeing",
          "bn": "এগোলেও আঘাত, পালালেও আঘাত"
        },
        "p": [
          {
            "en": "Ibn Jurayj relays from Ibn 'Abbas (RA) a picture of the field: when the idolaters came on with their faces toward the Muslims, their faces were struck with swords, and when they turned away, the angels overtook them and struck their adbar. At-Tabari and Ibn Kathir carry it in the same Arabic, which uses a plain 'they' for whoever struck the faces. The abridged English Ibn Kathir fills that 'they' with the Muslims, while al-Baghawi's wording has the angels strike the faces as well as the backs.",
            "bn": "ইবন জুরাইজ ইবন আব্বাস (রাঃ) থেকে রণক্ষেত্রের একটা ছবি আনেন: মুশরিকরা যখন মুখ করে মুসলিমদের দিকে এগিয়ে আসত, তখন তরবারি দিয়ে তাদের মুখে আঘাত করা হত। আর যখন তারা পিঠ ফিরিয়ে পালাত, ফেরেশতারা তাদের ধরে ফেলে তাদের 'আদবার'-এ আঘাত করত। তাবারী ও ইবন কাসীর বর্ণনাটি একই আরবি শব্দে আনেন। মুখে কারা আঘাত করছিল, সেখানে শুধু 'তারা' বলা আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই 'তারা'-কে মুসলিম বাহিনী ধরে নেয়। অথচ বাগাভীর ভাষ্যে মুখে আর পিঠে, দুই জায়গাতেই আঘাত করে ফেরেশতারা।"
          },
          {
            "en": "Al-Muyassar folds the report into its own paraphrase of the verse: the angels strike their faces as they come forward and their backs as they flee. Read this way, the two words cover the whole of a rout, the advance and the flight. Al-Baghawi's text then glosses tawaffi on this reading as killing. That is what the Badr reading needs, since the taking of the soul by the angels and the death in battle become one and the same event.",
            "bn": "মুয়াসসার বর্ণনাটিকে আয়াতের নিজস্ব ব্যাখ্যার ভেতরেই মিশিয়ে দেয়: সামনে এগোনোর সময় ফেরেশতারা তাদের মুখে মারে, আর পালানোর সময় পিঠে। এভাবে পড়লে শব্দ দুটি পরাজয়ের পুরো ছবিটাই ধরে ফেলে, এগিয়ে আসা আর পালিয়ে যাওয়া দুটোই। বাগাভীর পাঠে এর পরেই বলা হয়েছে, এ ব্যাখ্যায় 'তাওয়াফফী' মানে হত্যা। বদরের পাঠের জন্য ঠিক এটাই দরকার। কারণ তখন ফেরেশতাদের প্রাণ কবজ আর যুদ্ধে মৃত্যু একই ঘটনা হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Adbar, Named by Allusion",
          "bn": "আদবার: ইঙ্গিতে বলা শব্দ"
        },
        "p": [
          {
            "en": "What does adbarahum name? At-Tabari gathers several early voices around one answer. Mujahid, through two chains, says it means their rears, but Allah is generous and speaks by allusion. Sa'id ibn Jubayr says that Allah used an allusion, and had He wished He would have named the part outright. 'Umar, the freedman of Ghufra, says the same: when you hear Allah say their faces and their adbar, He means their rears. Al-Baghawi gives the words of Sa'id and Mujahid as: Allah is modest, and alludes.",
            "bn": "'আদবারাহুম' দিয়ে কী বোঝানো হয়েছে? তাবারী একটি উত্তরের পক্ষে প্রথম যুগের কয়েকজনের কথা একত্র করেন। মুজাহিদ দুটি সনদে বলেন, এর মানে তাদের পশ্চাদ্দেশ, তবে আল্লাহ মহানুভব, তিনি ইঙ্গিতে বলেন। সাঈদ ইবন জুবাইর বলেন, আল্লাহ ইঙ্গিত ব্যবহার করেছেন। তিনি চাইলে অঙ্গটির নাম সরাসরিই বলতে পারতেন। গুফরার মুক্ত দাস উমরও একই কথা বলেন: আল্লাহকে যখন 'তাদের মুখ ও তাদের আদবার' বলতে শুনবে, জেনে রেখো, তিনি পশ্চাদ্দেশ বোঝাচ্ছেন। বাগাভী সাঈদ ও মুজাহিদের কথাটি এভাবে আনেন: আল্লাহ লজ্জাশীল, তাই ইঙ্গিতে বলেন।"
          },
          {
            "en": "Others read the word more plainly. Al-Hasan, in al-Qurtubi, says it means their backs, and al-Muyassar's paraphrase also speaks of backs. Ibn Jurayj, in al-Baghawi, takes the pair to cover everything: what faced them and what turned away, so that the angels strike their whole bodies. At-Tabari's own paraphrase writes the faces and the rears, siding with Mujahid. Whichever is meant, Mujahid's remark carries a lesson of its own. Even describing the disgrace of enemies, the Qur'an chooses the decent word.",
            "bn": "অন্যরা শব্দটিকে আরও সরলভাবে পড়েন। কুরতুবীর বর্ণনায় হাসান বসরী বলেন, এর মানে তাদের পিঠ। মুয়াসসারের ব্যাখ্যাতেও পিঠের কথাই আছে। বাগাভীর বর্ণনায় ইবন জুরাইজ জোড়াটিকে পুরো দেহের অর্থে নেন: যে অংশ সামনে ছিল আর যে অংশ পেছন ফিরেছিল, অর্থাৎ ফেরেশতারা তাদের গোটা শরীরে আঘাত করে। তাবারী নিজের ব্যাখ্যায় লেখেন মুখ ও পশ্চাদ্দেশ, অর্থাৎ তিনি মুজাহিদের পক্ষে। যে অর্থই হোক, মুজাহিদের মন্তব্যে আলাদা একটা শিক্ষা আছে। শত্রুর লাঞ্ছনার বর্ণনাতেও কুরআন শালীন শব্দটিই বেছে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Says, Taste the Burning",
          "bn": "দহনের স্বাদ নাও, বলে কে"
        },
        "p": [
          {
            "en": "Wa-dhuqu 'adhaba l-hariq: and taste the punishment of the burning. The verse passes from description into direct speech with no verb of saying. At-Tabari names the gap: a word is left out because the context makes it plain, namely 'and they say'. He compares 32:12, where 'if you could see the criminals hanging their heads before their Lord' runs straight into 'our Lord, we have seen and heard', with the same 'they say' unspoken. Al-Qurtubi gives the identical reading from al-Farra': the sense is 'and they say, taste'.",
            "bn": "ওয়া যূকূ আযাবাল হারীক: আর দহনের শাস্তির স্বাদ নাও। বর্ণনা থেকে আয়াত সরাসরি কথোপকথনে চলে যায়, মাঝখানে 'বলে' ক্রিয়াটি নেই। তাবারী ফাঁকটা চিহ্নিত করেন। প্রসঙ্গ থেকেই অর্থ স্পষ্ট বলে একটি শব্দ বাদ পড়েছে, আর তা হল 'এবং তারা বলে'। তুলনা হিসেবে তিনি ৩২:১২ আয়াতের কথা বলেন। সেখানে 'তুমি যদি দেখতে, অপরাধীরা তাদের রবের সামনে মাথা নিচু করে আছে' বাক্যের পরেই সরাসরি আসে 'হে আমাদের রব, আমরা দেখলাম ও শুনলাম'। মাঝের 'তারা বলে' সেখানেও উচ্চারিত হয়নি। কুরতুবী ফাররা থেকে হুবহু একই পাঠ আনেন: অর্থ হল, 'আর তারা বলে, স্বাদ নাও'।"
          },
          {
            "en": "Who says it, and when? The fetched texts give three answers. For at-Tabari and al-Baghawi it is the angels at the taking of the souls, and at-Tabari explains the burning as the fire that will burn them on the day they arrive in Hell. Al-Baghawi also reports Ibn 'Abbas (RA) as saying it is said to them after death. Al-Hasan, in both al-Qurtubi and al-Baghawi, places it on the Day of Rising, spoken by the keepers of Hell. As-Sa'di glosses the phrase simply as the severe, burning punishment.",
            "bn": "কথাটা কে বলে, আর কখন? যে তাফসীরগুলো দেখা হয়েছে, তাতে তিনটি উত্তর পাওয়া যায়। তাবারী ও বাগাভীর মতে প্রাণ কবজের সময় ফেরেশতারাই বলে। তাবারী 'দহন'-এর ব্যাখ্যা দেন সেই আগুন দিয়ে, যা জাহান্নামে পৌঁছানোর দিন তাদের পোড়াবে। বাগাভী ইবন আব্বাস (রাঃ)-এর এ কথাও আনেন যে মৃত্যুর পরে তাদের এটা বলা হয়। কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই হাসান বসরী একে কিয়ামতের দিনের কথা বলেন, যা জাহান্নামের প্রহরীরা বলবে। সা'দী শব্দগুচ্ছটির সরল ব্যাখ্যা দেন: কঠিন, দগ্ধকারী শাস্তি।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both also record, under 'it is said' and naming no source, a report about iron maces in the angels' hands, and Ma'arif al-Qur'an alludes to such narrations too. We note it and build nothing on it. Al-Qurtubi adds a remark on the verb itself. Tasting can be of the senses or of meaning, and the word is used for testing something by experience, as in 'ride this horse and taste it'. Its root is tasting with the mouth, so the punishment named here is one known by experience, not by report.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই 'বলা হয়' কথাটি দিয়ে, কোনো সূত্রের নাম না নিয়ে, ফেরেশতাদের হাতে লোহার মুগুর থাকার একটা বর্ণনা আনেন। মাআরিফুল কুরআনও এ ধরনের বর্ণনার দিকে ইঙ্গিত করে। আমরা শুধু এর উল্লেখ রাখছি, এর উপর কিছু দাঁড় করাচ্ছি না। কুরতুবী ক্রিয়াটি নিয়েও একটি মন্তব্য যোগ করেন। স্বাদ নেওয়া ইন্দ্রিয় দিয়েও হয়, অনুভব দিয়েও হয়। কোনো কিছু হাতে-কলমে পরখ করাকেও এ শব্দে বলা হয়, যেমন: এই ঘোড়ায় চড়ে দেখো, এর স্বাদ নাও। মূলে শব্দটি মুখ দিয়ে স্বাদ নেওয়া। তাই এখানে যে শাস্তির কথা, তা শোনা কথা নয়, নিজে ভোগ করে জানার জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene Kept From Sight",
          "bn": "চোখের আড়ালে রাখা দৃশ্য"
        },
        "p": [
          {
            "en": "Why 'if you could see' at all? Ma'arif al-Qur'an answers from the condition of the dead. This punishment, it says, does not belong to the world of the elements but to the barzakh, the state between death and resurrection, and so it is not ordinarily seen. Hence the Prophet ﷺ is addressed with 'if only you were to see'. From this it concludes that disbelievers are punished in the barzakh after death, and adds that the punishment of the grave appears in several other verses.",
            "bn": "'তুমি যদি দেখতে' কথাটা আদৌ কেন? মাআরিফুল কুরআন উত্তর দেয় মৃতদের অবস্থা থেকে। এ শাস্তি এই বস্তুজগতের নয়, বরং বারযাখের, মৃত্যু আর পুনরুত্থানের মাঝখানের অবস্থার। তাই সাধারণত তা চোখে পড়ে না। এ কারণেই নবী ﷺ-কে বলা হয়েছে, 'তুমি যদি দেখতে'। এখান থেকে মাআরিফুল কুরআন সিদ্ধান্ত টানে যে মৃত্যুর পর বারযাখে কাফিরদের শাস্তি হয়। সঙ্গে জানায়, কবরের আযাবের কথা কুরআনের আরও কয়েকটি আয়াতে এসেছে।"
          },
          {
            "en": "Ibn Kathir reads the verse beside 6:93, where the wrongdoers are in the throes of death and the angels stretch out their hands: bring out your souls. The hands, he says, are stretched out to strike, because the souls refuse to leave the bodies and are taken out by force, and that refusal comes when the angels give them news of punishment and of Allah's anger. He also points to 47:27. As-Sa'di gives the same reason for the resistance: the souls know the painful punishment that lies ahead of them.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন ৬:৯৩ আয়াতের পাশে রেখে। সেখানে যালিমরা মৃত্যুযন্ত্রণায় ডুবে আছে, আর ফেরেশতারা হাত বাড়িয়ে বলছে, নিজেদের প্রাণ বের করে দাও। তাঁর মতে হাত বাড়ানো হয় আঘাত করার জন্য। কারণ প্রাণগুলো দেহ ছেড়ে বেরোতে চায় না, তাই জোর করে বের করা হয়। আর এই অস্বীকৃতি আসে তখন, যখন ফেরেশতারা তাদের শাস্তি ও আল্লাহর ক্রোধের খবর দেয়। তিনি ৪৭:২৭ আয়াতের দিকেও ইঙ্গিত করেন। সা'দীও প্রতিরোধের একই কারণ বলেন: সামনে কী যন্ত্রণাদায়ক শাস্তি অপেক্ষা করছে, প্রাণগুলো তা জানে।"
          },
          {
            "en": "Ibn Kathir then cites a hadith of al-Bara' (RA) on the death of a disbeliever, describing how the soul is drawn out, and he names no collection for it. Abu Dawud's entry from al-Bara' (4753), which we fetched, is the long account of a funeral and the questioning in the grave, and the wording Ibn Kathir gives for the drawing out of the soul is not in it. So we only mention that report. Its words are unconfirmed, and nothing here rests on them.",
            "bn": "এরপর ইবন কাসীর কাফিরের মৃত্যু নিয়ে বারা (রাঃ)-এর একটি হাদীস উল্লেখ করেন, যাতে প্রাণ বের করে আনার বর্ণনা আছে। কিন্তু কোন সংকলন থেকে, তা তিনি বলেন না। বারা (রাঃ) থেকে আবু দাউদের যে বর্ণনাটি (৪৭৫৩) আমরা দেখেছি, সেটি এক জানাযা আর কবরের প্রশ্নোত্তরের দীর্ঘ বিবরণ। প্রাণ বের করার ব্যাপারে ইবন কাসীর যে শব্দগুলো আনেন, তা সেখানে নেই। তাই বর্ণনাটির শুধু উল্লেখ রাখছি। এর শব্দগুলো নিশ্চিত হয়নি, আর এখানে কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Kept at Arm's Length",
          "bn": "যে বর্ণনাগুলো দূরে রাখা হল"
        },
        "p": [
          {
            "en": "At-Tabari brings two short reports under this verse in which the Prophet ﷺ speaks. One, from al-Hasan al-Basri, concerns something a man told him he had seen on Abu Jahl's body; al-Hasan was not a Companion, and Ibn Kathir, relaying it from at-Tabari, calls it mursal. The other, from Mujahid, concerns a man who told the Prophet ﷺ about an enemy he had gone to strike; again no Companion stands in the chain. Neither is graded sound, so we mention both and quote neither.",
            "bn": "তাবারী এ আয়াতের অধীনে দুটি ছোট বর্ণনা আনেন, যেগুলোতে নবী ﷺ কথা বলছেন। একটি হাসান বসরী থেকে। এক ব্যক্তি আবু জাহলের দেহে কিছু একটা দেখেছিল বলে নবী ﷺ-কে জানিয়েছিল, বর্ণনাটি সে বিষয়ে। হাসান সাহাবী ছিলেন না। ইবন কাসীর তাবারী থেকে বর্ণনাটি এনে একে মুরসাল বলেন। অন্যটি মুজাহিদ থেকে, এক ব্যক্তি নবী ﷺ-কে এক শত্রুর কথা জানিয়েছিল, যাকে সে আঘাত করতে গিয়েছিল। এখানেও সনদে কোনো সাহাবী নেই। কোনোটিকেই সহীহ বলা হয়নি। তাই দুটিরই শুধু উল্লেখ রাখছি, উদ্ধৃত করছি না।"
          },
          {
            "en": "No tafsir we read attaches a sound hadith to this verse. What can be said from a sound source is general and is not tied to 8:50. Al-Bukhari (1377) records from Abu Hurayra (RA) that Allah's Messenger ﷺ used to invoke Allah with these words: “O Allah! I seek refuge with you from the punishment in the grave and from the punishment in the Hell fire and from the afflictions of life and death, and the afflictions of Al-Masih Ad-Dajjal.” The supplication names both stages this verse is read for, the grave and the Fire.",
            "bn": "আমাদের পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। সহীহ সূত্র থেকে যা বলা যায়, তা সাধারণ কথা, ৮:৫০ আয়াতের সঙ্গে বাঁধা নয়। বুখারী (১৩৭৭) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ এই বলে দুআ করতেন: “হে আল্লাহ! আমি তোমার কাছে আশ্রয় চাই কবরের আযাব থেকে, জাহান্নামের আযাব থেকে, জীবন ও মৃত্যুর ফিতনা থেকে, আর মাসীহ দাজ্জালের ফিতনা থেকে।” (আমাদের অনুবাদ) আয়াতটিকে যে দুই পর্যায়ের সঙ্গে মিলিয়ে পড়া হয়, কবর আর জাহান্নাম, দুআটিতে দুটোরই নাম আছে।"
          },
          {
            "en": "Abu Dawud (4753) records al-Bara' ibn 'Azib (RA) describing the funeral of a man of the Ansar, where the grave was not yet dug and the Prophet ﷺ sat down beside it. He raised his head and said: “Seek refuge with Allah from the punishment in the grave.” He said it twice or three times. Abu Dawud gives no grading on the page we fetched. Like al-Bukhari's report, it is general and not attached to this verse, but it shows what the Prophet ﷺ did with this knowledge: he sought refuge, and told others to.",
            "bn": "আবু দাউদ (৪৭৫৩) বারা ইবন আযিব (রাঃ)-এর বর্ণনা আনেন। আনসারদের এক ব্যক্তির জানাযায় তাঁরা গিয়েছিলেন। কবর তখনো খোঁড়া শেষ হয়নি, নবী ﷺ তার পাশে বসে পড়লেন। তারপর মাথা তুলে বললেন: “কবরের আযাব থেকে আল্লাহর কাছে আশ্রয় চাও।” (আমাদের অনুবাদ) কথাটি তিনি দুই বা তিনবার বললেন। আমরা যে পৃষ্ঠাটি দেখেছি, তাতে আবু দাউদ কোনো মান উল্লেখ করেননি। বুখারীর বর্ণনার মতো এটিও সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। তবে এ জ্ঞান নিয়ে নবী ﷺ কী করতেন, তা এখানে দেখা যায়: তিনি নিজে আশ্রয় চাইতেন, অন্যদেরও চাইতে বলতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Last Hour This Concerns",
          "bn": "এ শেষ মুহূর্ত কার জন্য ভাবনার"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the angels' dealing with those who disbelieved, whether at Badr or at death, as an act of Allah carried out by His angels. It licenses nothing against any living person or community. No one is handed the angels' task, and no one may claim to know how another person's life will end. Ibn Kathir's 'general for every disbeliever' describes what Allah does at death; it permits nothing between people.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার শব্দে আছে: কুফরকারীদের সঙ্গে ফেরেশতাদের আচরণ, বদরে হোক বা মৃত্যুর সময়, যা আল্লাহর ফয়সালা, তাঁর ফেরেশতাদের হাতে কার্যকর। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। ফেরেশতাদের কাজ কাউকে দেওয়া হয়নি। আর অন্য কারও জীবনের শেষটা কেমন হবে, তা জানার দাবিও কেউ করতে পারে না। ইবন কাসীর যে বলেন আয়াতটি প্রত্যেক কাফিরের ক্ষেত্রে ব্যাপক, তা মৃত্যুর সময় আল্লাহ কী করেন তার বিবরণ। মানুষে মানুষে কোনো কিছুর অনুমতি তাতে নেই।"
          },
          {
            "en": "The next verse gives the reason: that is for what your hands sent ahead, and Allah is never unjust to His servants (8:51). Then 8:52 likens the pattern to that of Pharaoh's people. The scene is shown to the Prophet ﷺ and, through him, to every reader, and the fitting response is what the sunnah shows: to seek refuge, as he did and told others to do, and to look honestly at what your own hands are sending ahead while there is still time to change it.",
            "bn": "পরের আয়াত কারণটা জানিয়ে দেয়: এটা তোমাদের হাত যা আগে পাঠিয়েছে তার ফল, আর আল্লাহ তাঁর বান্দাদের প্রতি কখনো যুলুম করেন না (৮:৫১)। এরপর ৮:৫২ আয়াত এই ধারাকে ফিরআউনের লোকদের ধারার সঙ্গে তুলনা করে। দৃশ্যটা দেখানো হয়েছে নবী ﷺ-কে, আর তাঁর মাধ্যমে প্রত্যেক পাঠককে। এর উপযুক্ত জবাব সেটাই, যা সুন্নাহ দেখায়: আশ্রয় চাওয়া, যেমন তিনি নিজে চাইতেন আর অন্যদের চাইতে বলতেন। আর বদলানোর সময় থাকতে থাকতেই আপনার নিজের হাত আগে কী পাঠাচ্ছে, সেদিকে সৎভাবে তাকানো।"
          }
        ]
      }
    ]
  },
  "8:52": {
    "sections": [
      {
        "h": {
          "en": "A Comparison Without a Subject",
          "bn": "যে তুলনার কর্তা উহ্য"
        },
        "p": [
          {
            "en": "The verses just before stand at the moment of death. 8:50 pictures the angels taking the souls of those who disbelieved, striking their faces and their backs, and 8:51 gives the reason: that is for what your hands sent ahead, and Allah is never unjust to His servants. Then 8:52 opens with no stated subject at all. Its first words are ka-da'bi Ali Fir'awn, like the custom of Pharaoh's people, and the reader has to carry the subject over from the verses before. The comparison leans back on what has just been said.",
            "bn": "এর আগের আয়াতগুলো দাঁড়িয়ে আছে মৃত্যুর মুহূর্তে। ৮:৫০ আয়াত ছবি আঁকে: ফেরেশতারা কাফিরদের প্রাণ কবজ করছেন, আঘাত করছেন তাদের মুখে আর পিঠে। ৮:৫১ আয়াত কারণ জানায়: এ তোমাদের নিজেদের হাতের আগে পাঠানো কাজের ফল, আর আল্লাহ বান্দাদের উপর কখনো জুলুম করেন না। এরপর ৮:৫২ আয়াত শুরু হয় কোনো কর্তা না বলেই। প্রথম শব্দগুলো কা-দা'বি আলি ফিরআউন, অর্থাৎ ফিরআউনের লোকজনের রীতির মতো। কার রীতি, সেটা পাঠককে আগের আয়াত থেকে টেনে আনতে হয়। তুলনাটা ভর দিয়ে আছে সদ্য বলা কথার উপর।"
          },
          {
            "en": "Who, then, is being compared? At-Tabari names them: the idolaters of Quraysh who were killed at Badr. Al-Muyassar speaks of what came down on the idolaters that day, and Ibn Kathir of the idolaters who denied what Muhammad ﷺ was sent with. After the verse, 8:53 states a principle and 8:54 repeats the same opening comparison in changed words; that second telling has its own article and is not retold here. The commentaries fetched on this verse give no reason for the repetition, so none is offered. This article stays with the first telling.",
            "bn": "তাহলে তুলনা করা হচ্ছে কাদের? তাবারী নাম বলে দেন: কুরাইশের সেই মুশরিকরা, যারা বদরে নিহত হয়েছিল। মুয়াসসার বলে সেদিন মুশরিকদের উপর যা নেমে এসেছিল তার কথা। ইবন কাসীর বলেন সেই মুশরিকদের কথা, যারা মুহাম্মাদ ﷺ-কে যা দিয়ে পাঠানো হয়েছে তা অস্বীকার করেছিল। এ আয়াতের পর ৮:৫৩ একটি মূলনীতি জানায়, আর ৮:৫৪ একই শুরুর তুলনাটা ফিরিয়ে আনে বদলানো শব্দে। দ্বিতীয় সেই বর্ণনার আলাদা প্রবন্ধ আছে, এখানে তা আবার বলা হচ্ছে না। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই পুনরাবৃত্তির কারণ বলে না, তাই এখানেও কোনো কারণ দাঁড় করানো হচ্ছে না। এ প্রবন্ধ প্রথম বর্ণনাতেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Da'b, What People Keep Doing",
          "bn": "দা'ব: যা বারবার করা হয়"
        },
        "p": [
          {
            "en": "The commentators who stop on da'b agree on its sense. At-Tabari gives ash-sha'n wa-l-'ada, the state of things and the habit, and notes that he has explained the word earlier in his work and will not repeat it. Al-Qurtubi gives al-'ada, habit, and he too points back to Al 'Imran, where 3:11 opens with the same words. Al-Baghawi spreads it over three nouns, the doing, the practice and the habit of Pharaoh's people. Ma'arif al-Qur'an gives habit or way, and Ibn Kathir, read below, uses the same word, 'ada.",
            "bn": "দা'ব শব্দে যাঁরা থেমেছেন, অর্থের ব্যাপারে তাঁরা সবাই একমত। তাবারী বলেন আশ-শা'ন ওয়াল-আদা, অর্থাৎ অবস্থা ও অভ্যাস। তিনি জানিয়ে দেন, শব্দটি তিনি আগেই ব্যাখ্যা করেছেন, এখানে আর পুনরাবৃত্তি করবেন না। কুরতুবী বলেন আল-আদা, অভ্যাস। তিনিও পাঠককে ফিরিয়ে দেন সূরা আলে ইমরানে, যেখানে ৩:১১ আয়াত শুরু হয় হুবহু এই শব্দগুলো দিয়ে। বাগাভী অর্থটা ছড়িয়ে দেন তিনটি শব্দে: ফিরআউনের লোকজনের কাজ, তাদের কর্মধারা, তাদের অভ্যাস। মাআরিফুল কুরআন বলে অভ্যাস বা পথ। ইবন কাসীরও, যাঁর কথা নিচে আসছে, একই শব্দ ব্যবহার করেন: আদা।"
          },
          {
            "en": "So the word does not describe a single deed. One refusal is an event; a da'b is what is done often enough to be known as someone's way. That is what lets the comparison work. Pharaoh's people and the nations before them are not brought in because one event resembles another, but because a pattern can be recognised across them. The word also carries a quiet warning: a pattern, unlike an event, can be seen forming. The rest of the verse fills the pattern in, in three steps: disbelief in the signs, the seizing, and a closing description of Allah.",
            "bn": "তাই শব্দটা একটিমাত্র কাজের বর্ণনা নয়। একটা অস্বীকার নিছক একটা ঘটনা। দা'ব হলো সেই কাজ, যা এত বেশিবার করা হয় যে সেটাই কারও পথ বলে পরিচিত হয়ে যায়। তুলনাটা দাঁড়ায় এ কারণেই। ফিরআউনের লোকজন আর তাদের আগের জাতিগুলোকে আনা হয়েছে একটা ঘটনার সঙ্গে আরেকটা ঘটনার মিল দেখাতে নয়। আনা হয়েছে, কারণ তাদের সবার মধ্যে একই ধারা চেনা যায়। শব্দটার ভেতরে একটা নীরব সতর্কবার্তাও আছে। ঘটনা হঠাৎ ঘটে, কিন্তু ধারা গড়ে ওঠার সময় তা চোখে পড়ে। আয়াতের বাকি অংশ ধারাটাকে তিনটি ধাপে পূর্ণ করে: নিদর্শন অস্বীকার, পাকড়াও, আর শেষে আল্লাহর পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Customs in One Sentence",
          "bn": "এক বাক্যে দুই রীতি"
        },
        "p": [
          {
            "en": "At-Tabari reads da'b as the people's own conduct. The doing of these idolaters of Quraysh killed at Badr, he writes, is like the habit of Pharaoh's people, their practice and their doing, and the doing of the past nations who denied Allah's proofs and His messengers. He supports it with a report from 'Amir (ash-Sha'bi), Mujahid and 'Ata': like the doing of Pharaoh's people, like the sunan, the ways, of Pharaoh's people. Al-Baghawi says the same in his own words: the habit of these in their disbelief is like the habit of Pharaoh's people.",
            "bn": "তাবারী দা'ব পড়েন মানুষের নিজেদের আচরণ হিসেবে। তিনি লেখেন, বদরে নিহত কুরাইশের এই মুশরিকদের কাজ ফিরআউনের লোকজনের অভ্যাসের মতো, তাদের কর্মধারা ও কাজের মতো। আর মিলে যায় অতীতের সেই জাতিগুলোর কাজের সঙ্গেও, যারা আল্লাহর প্রমাণ ও তাঁর রসূলদের মিথ্যা বলেছিল। এর সমর্থনে তিনি আমির (শা'বী), মুজাহিদ ও আতা থেকে একটি বর্ণনা আনেন: ফিরআউনের লোকজনের কাজের মতো, ফিরআউনের লোকজনের সুনান বা রীতিনীতির মতো। বাগাভীও নিজের ভাষায় একই কথা বলেন: কুফরিতে এদের অভ্যাস ফিরআউনের লোকজনের অভ্যাসের মতো।"
          },
          {
            "en": "Ibn Kathir reads from the other side. These idolaters, he writes, did as the denying nations before them did, so We did with them what is Our da'b, that is, Our habit and Our sunna with their like among the deniers. The custom in his gloss is Allah's. Al-Muyassar says the same without the first-person voice: what came down on the idolaters that day is the sunna of Allah in punishing the tyrants of earlier nations, such as Pharaoh and those before him. Ma'arif al-Qur'an likewise speaks of the customary practice of Allah.",
            "bn": "ইবন কাসীর পড়েন উল্টো দিক থেকে। তিনি লেখেন, এই মুশরিকরা তাদের আগের অস্বীকারকারী জাতিগুলোর মতোই কাজ করেছে, তাই আমি তাদের সঙ্গে তা-ই করেছি যা আমার দা'ব, অর্থাৎ তাদের মতো অস্বীকারকারীদের ব্যাপারে আমার অভ্যাস ও সুন্নাহ। তাঁর ব্যাখ্যায় রীতিটা আল্লাহর। মুয়াসসার একই কথা বলে, তবে আল্লাহর নিজের জবানিতে নয়: সেদিন মুশরিকদের উপর যা নেমেছিল, তা আগের জাতিগুলোর সীমালঙ্ঘনকারীদের শাস্তি দেওয়ার ব্যাপারে আল্লাহর সুন্নাহ, যেমন ফিরআউন ও তার আগের লোকেরা। মাআরিফুল কুরআনও বলে আল্লাহর চিরাচরিত নিয়মের কথা।"
          },
          {
            "en": "The two readings do not shut each other out. At-Tabari, after describing the people's habit, adds: so We did with them as We did with those. Ibn Kathir, before naming Our da'b, begins with what the people did. Each holds both halves and leans on one, so the difference is one of emphasis, and the reader need not choose. Keep only the first half and the verse becomes a history of other people's mistakes; keep only the second and it becomes a threat with no cause. The verse joins them with a single letter, the fa of fa-akhadhahum, so He seized them.",
            "bn": "দুটি পাঠ একটা আরেকটাকে বাতিল করে না। তাবারী মানুষের অভ্যাসের কথা বলার পর যোগ করেন: তাই আমি তাদের সঙ্গে তা-ই করেছি, যা ওদের সঙ্গে করেছিলাম। ইবন কাসীরও 'আমার দা'ব' বলার আগে শুরু করেন মানুষের কাজ দিয়ে। দুজনের ব্যাখ্যাতেই দুটো দিক আছে, শুধু জোর পড়েছে আলাদা দিকে। তাই পাঠককে একটা বেছে নিতে হয় না। শুধু প্রথম দিকটা রাখলে আয়াতটা হয়ে যায় অন্যদের ভুলের ইতিহাস। শুধু দ্বিতীয়টা রাখলে হয়ে যায় কারণহীন এক হুমকি। আয়াত দুটোকে জুড়ে দেয় একটিমাত্র অক্ষরে: ফা-আখাযাহুম শব্দের 'ফা', অর্থাৎ ফলে তিনি তাদের পাকড়াও করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "At Death, or on the Field",
          "bn": "মৃত্যুর সময়, নাকি রণাঙ্গনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks a different question: what exactly is being likened? His first answer ties the verse to the scene before it. The custom meant, he says, is the custom in punishing them at the taking of their souls and in the graves, like the custom of Pharaoh's people. On this reading 8:52 continues 8:50 directly: the striking at death is not new, and those who went before met it too. He then adds a second view, introduced with qila, it is said: these were repaid with killing and captivity, as Pharaoh's people were repaid with drowning.",
            "bn": "কুরতুবী অন্য একটা প্রশ্ন তোলেন: ঠিক কোন জিনিসের তুলনা করা হচ্ছে? তাঁর প্রথম উত্তর আয়াতটিকে আগের দৃশ্যের সঙ্গে বেঁধে দেয়। তিনি বলেন, এখানে রীতি মানে প্রাণ কবজের সময় ও কবরে তাদের শাস্তি দেওয়ার রীতি, যেমনটা ছিল ফিরআউনের লোকজনের বেলায়। এ পাঠে ৮:৫২ সরাসরি ৮:৫০ আয়াতের ধারাবাহিকতা। মৃত্যুর সময়ের সেই আঘাত নতুন কিছু নয়, আগের লোকেরাও তার মুখোমুখি হয়েছে। এরপর তিনি দ্বিতীয় একটি মত আনেন 'কীলা', অর্থাৎ 'বলা হয়' শব্দ দিয়ে: এদের প্রতিফল দেওয়া হয়েছে হত্যা ও বন্দিত্ব দিয়ে, যেমন ফিরআউনের লোকজনকে প্রতিফল দেওয়া হয়েছিল ডুবিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an widens the frame to both worlds. Those who close their eyes to every warning, it says, meet the inevitable practice of Allah: punishment in this world, and the everlasting punishment of the Hereafter as well. For those before them it names 'Ad and Thamud, peoples struck by kinds of punishment that wiped them out; that identification is Ma'arif's, since the verse itself says only those before them. As-Sa'di keeps to the verse's own reach and glosses the phrase as the nations that denied, and Ibn Kathir as the earlier nations that rejected the messengers.",
            "bn": "মাআরিফুল কুরআন ছবিটাকে দুই জগৎ পর্যন্ত ছড়িয়ে দেয়। যারা প্রতিটি সতর্কবাণীতে চোখ বন্ধ করে রাখে, তাদের জন্য আল্লাহর অনিবার্য নিয়ম হলো দুনিয়াতেও শাস্তি, আর আখিরাতে চিরস্থায়ী শাস্তি। 'তাদের আগের লোকেরা' বলতে মাআরিফ আদ ও সামূদের নাম নেয়, যাদের নানা রকম আজাব একেবারে নিশ্চিহ্ন করে দিয়েছিল। এই নাম দুটি মাআরিফের নিজের চিহ্নিতকরণ, কারণ আয়াত নিজে শুধু বলে 'তাদের আগের লোকেরা'। সা'দী আয়াতের নিজের পরিসরেই থাকেন, এর অর্থ বলেন অস্বীকারকারী জাতিগুলো। ইবন কাসীর বলেন, আগের সেই জাতিগুলো যারা রসূলদের প্রত্যাখ্যান করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain, and Still Denying",
          "bn": "নিশ্চিত জেনেও অস্বীকার"
        },
        "p": [
          {
            "en": "Kafaru bi-ayati Allah: they disbelieved in the signs of Allah. What kind of disbelief was it? Al-Baghawi relays a reading from Ibn 'Abbas (RA): Pharaoh's people were certain that Musa (AS) was a prophet from Allah, and they called him a liar; so too these, to whom Muhammad ﷺ came with the truth, and they called him a liar, so Allah sent down punishment on them as He sent it down on Pharaoh's people. On this reading, what the two share is not ignorance. It is refusal set against what they already knew.",
            "bn": "কাফারূ বি-আয়াতিল্লাহ: তারা আল্লাহর নিদর্শনগুলো অস্বীকার করেছিল। কেমন সেই অস্বীকার? বাগাভী ইবন আব্বাস (রাঃ) থেকে একটি ব্যাখ্যা আনেন। ফিরআউনের লোকজন নিশ্চিতভাবে জানত যে মূসা (আঃ) আল্লাহর নবী, তবু তারা তাঁকে মিথ্যাবাদী বলেছিল। এরাও তেমন। মুহাম্মাদ ﷺ তাদের কাছে সত্য নিয়ে এসেছিলেন, আর তারা তাঁকে মিথ্যাবাদী বলেছিল। তাই আল্লাহ ফিরআউনের লোকজনের উপর যেমন শাস্তি নামিয়েছিলেন, এদের উপরও তেমনি নামালেন। এ পাঠে দুই দলের মিল অজ্ঞতায় নয়। মিল হলো জেনেশুনে প্রত্যাখ্যানে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains how such a refusal comes to be a custom by describing what comes before the seizing. Allah gives His servants reason and understanding; around them are countless things that lead to knowing Him and His power; then He sends Books and Messengers as further warning, and the Messengers leave no stone unturned, going as far as miracles. Only when a person or a people close their eyes to all of it does the practice follow. At-Tabari names the signs in his own terms: Allah's hujaj, His proofs, and His messengers.",
            "bn": "এমন প্রত্যাখ্যান কীভাবে রীতিতে পরিণত হয়, মাআরিফুল কুরআন তা বোঝায় পাকড়াওয়ের আগের ধাপগুলো দেখিয়ে। আল্লাহ বান্দাদের বুদ্ধি ও বোঝার ক্ষমতা দেন। চারপাশে ছড়িয়ে রাখেন অগণিত জিনিস, যা দেখে তাঁকে আর তাঁর ক্ষমতাকে চেনা যায়। তারপর বাড়তি সতর্ক করতে পাঠান কিতাব ও রসূল। রসূলরা বোঝানোর কোনো চেষ্টা বাকি রাখেন না, মুজিজা পর্যন্ত দেখান। কোনো ব্যক্তি বা জাতি যখন এর সবকিছুতে চোখ বন্ধ করে রাখে, কেবল তখনই সেই নিয়ম কার্যকর হয়। তাবারী নিদর্শনগুলোর নাম দেন নিজের ভাষায়: আল্লাহর হুজাজ, অর্থাৎ তাঁর প্রমাণসমূহ, আর তাঁর রসূলগণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cause Comes First",
          "bn": "আগে কারণ, তারপর পাকড়াও"
        },
        "p": [
          {
            "en": "Fa-akhadhahumu Allahu bi-dhunubihim: so Allah seized them for their sins. The commentators keep the cause in view. At-Tabari: Allah punished them for denying His proofs and His messengers and for disobeying their Lord, as He punished their likes and the nations before them. Ibn Kathir: because of their sins He destroyed them, and seized them with the seizing of the Mighty, the All-Able, akhdha 'azizin muqtadir, words the Qur'an itself uses at 54:42. As-Sa'di supplies what the verb leaves unstated: He seized them with punishment. Al-Muyassar: He sent down His punishment on them because of their sins.",
            "bn": "ফা-আখাযাহুমুল্লাহু বি-যুনূবিহিম: ফলে আল্লাহ তাদের গুনাহের কারণে তাদের পাকড়াও করলেন। তাফসীরকারেরা কারণটা চোখের সামনে রাখেন। তাবারী বলেন, আল্লাহ তাদের শাস্তি দিয়েছেন তাঁর প্রমাণ ও রসূলদের মিথ্যা বলার জন্য আর রবের নাফরমানির জন্য, যেমন শাস্তি দিয়েছিলেন তাদের মতো লোকদের আর আগের জাতিগুলোকে। ইবন কাসীর বলেন, তাদের গুনাহের কারণে তিনি তাদের ধ্বংস করেছেন, পাকড়াও করেছেন মহাপরাক্রমশালী ও ক্ষমতাবানের পাকড়াওয়ে। 'আখযা আযীযিম মুকতাদির' কথাটা কুরআনেরই, ৫৪:৪২ আয়াতে। সা'দী ক্রিয়াটির না-বলা অংশ পূরণ করেন: শাস্তি দিয়ে পাকড়াও করলেন। মুয়াসসার বলে, তাদের গুনাহের কারণে তিনি তাদের উপর শাস্তি নামিয়েছেন।"
          },
          {
            "en": "Set beside 8:51, the phrase completes an argument. There the souls being taken are told: that is for what your hands sent ahead, and Allah is never unjust to His servants. Here the same reasoning reaches whole nations across history. The cause sits in their own record, and nowhere else. The small preposition bi carries the weight; Ibn Kathir's paraphrase turns it into bi-sababi dhunubihim, by reason of their sins. Nothing in the verse presents the seizing as a display of power for its own sake. The power is named only after the cause has been given.",
            "bn": "৮:৫১ আয়াতের পাশে রাখলে কথাটা একটা যুক্তি পূর্ণ করে। সেখানে যাদের প্রাণ কবজ হচ্ছে, তাদের বলা হয়: এ তোমাদের নিজেদের হাতের আগে পাঠানো কাজের ফল, আর আল্লাহ বান্দাদের উপর কখনো জুলুম করেন না। এখানে একই যুক্তি ছড়িয়ে পড়ে ইতিহাসের গোটা জাতিগুলোর উপর। কারণটা তাদের নিজেদের আমলনামাতেই, আর কোথাও নয়। ছোট্ট অব্যয় 'বি' এখানে পুরো ভার বহন করে। ইবন কাসীর নিজের ব্যাখ্যায় একে খুলে বলেন 'বি-সাবাবি যুনূবিহিম', অর্থাৎ তাদের গুনাহের কারণে। পাকড়াওকে আয়াত কোথাও নিছক ক্ষমতার প্রদর্শনী হিসেবে দেখায় না। কারণ বলা শেষ হওয়ার পরেই কেবল ক্ষমতার কথা আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "None Outruns, None Overturns",
          "bn": "কেউ পালাতে পারে না, ফেরাতেও না"
        },
        "p": [
          {
            "en": "Inna Allaha qawiyyun shadidu l-'iqab: indeed Allah is Powerful and severe in penalty. Ibn Kathir glosses qawiyy with two short clauses: no overcomer overcomes Him, and no fugitive escapes Him. At-Tabari has the first and adds more: none overcomes Him and none turns back His decree; He carries out His command and executes His decree among His creation. His gloss of severe in penalty is qualified: severe in His punishment for whoever disbelieves in His signs and rejects His proofs. In at-Tabari's reading the severity has an address.",
            "bn": "ইন্নাল্লাহা কাওয়িয়্যুন শাদীদুল ইকাব: নিশ্চয়ই আল্লাহ শক্তিমান, শাস্তিদানে কঠোর। ইবন কাসীর কাওয়ী শব্দের ব্যাখ্যা দেন দুটি ছোট বাক্যে: কোনো বিজয়ী তাঁকে পরাস্ত করতে পারে না, কোনো পলাতক তাঁর হাত ফসকে যেতে পারে না। তাবারীর কাছেও প্রথম কথাটি আছে, সঙ্গে আরও কিছু: কেউ তাঁকে পরাস্ত করতে পারে না, কেউ তাঁর ফয়সালা ফিরিয়ে দিতে পারে না। তিনি নিজের আদেশ কার্যকর করেন, সৃষ্টির মধ্যে নিজের ফয়সালা চালু করেন। 'শাস্তিদানে কঠোর' কথাটির ব্যাখ্যায় তিনি একটা শর্ত জুড়ে দেন: কঠোর তার জন্য, যে তাঁর নিদর্শন অস্বীকার করে আর তাঁর প্রমাণ প্রত্যাখ্যান করে। তাবারীর পাঠে কঠোরতার একটা নির্দিষ্ট ঠিকানা আছে।"
          },
          {
            "en": "As-Sa'di glosses the strength as this: no one He means to seize can escape Him, and he then cites 11:56, there is no creature but He holds it by its forelock. Al-Muyassar adds a condition that changes how the warning reads: Powerful and never overpowered, severe in penalty to whoever disobeys Him and does not repent of his sin. The door of repentance is written into his gloss of the very word for severity. Ma'arif al-Qur'an reads the close as the reason events ran as they did: no one claiming strength and valour can, on that basis alone, get away from His punishment.",
            "bn": "সা'দী শক্তির ব্যাখ্যা দেন এভাবে: যাকে তিনি পাকড়াও করতে চান, সে কেউ তাঁকে অক্ষম করে পালাতে পারে না। এরপর তিনি ১১:৫৬ আয়াত উদ্ধৃত করেন: এমন কোনো প্রাণী নেই, যার কপালের চুল তাঁর হাতে নয়। মুয়াসসার এমন একটা শর্ত যোগ করে, যাতে সতর্কবাণীর সুরই বদলে যায়: তিনি শক্তিমান, কেউ তাঁকে দমাতে পারে না, আর শাস্তিদানে কঠোর তার জন্য, যে তাঁর নাফরমানি করে এবং গুনাহ থেকে তওবা করে না। কঠোরতার শব্দটির ব্যাখ্যার ভেতরেই তওবার দরজা খোলা রাখা হয়েছে। মাআরিফুল কুরআন আয়াতের শেষাংশকে দেখে ঘটনাগুলোর কারণ হিসেবে: শক্তি আর বীরত্বের দাবি করে কেউ শুধু সেই জোরে তাঁর শাস্তি এড়াতে পারে না।"
          },
          {
            "en": "The closing pair is not unique to this verse. 3:11 opens with the same comparison and ends, and Allah is severe in penalty, without the word qawiyy. 40:22, about peoples whose messengers came to them with clear proofs and who disbelieved, ends exactly as ours does: indeed He is Powerful and severe in penalty. The commentaries fetched here draw no lesson from these differences, and none is drawn here either. No tafsir consulted on this verse attaches a hadith to it, and none is brought.",
            "bn": "শেষের এই জোড়া শব্দ শুধু এ আয়াতেই নেই। ৩:১১ আয়াত শুরু হয় একই তুলনা দিয়ে, আর শেষ হয় 'আল্লাহ শাস্তিদানে কঠোর' বলে, সেখানে কাওয়ী শব্দটি নেই। ৪০:২২ আয়াতে সেই জাতিগুলোর কথা, যাদের কাছে রসূলরা স্পষ্ট প্রমাণ নিয়ে এসেছিলেন আর তারা কুফরি করেছিল। সে আয়াত শেষ হয় ঠিক আমাদের আয়াতের মতো: নিশ্চয়ই তিনি শক্তিমান, শাস্তিদানে কঠোর। এখানে দেখা তাফসীরগুলো এই মিল-অমিল থেকে কোনো শিক্ষা বের করে না, তাই এখানেও করা হচ্ছে না। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, তাই কোনো হাদীস আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past People, a Present Reader",
          "bn": "অতীতের এক জাতি, আজকের পাঠক"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: Pharaoh's people, the nations before them, and, in the commentators' reading, the idolaters of Quraysh who fell at Badr. It licenses nothing against any living person or community. Nobody is given the right to cast a present-day nation, party or neighbour as Pharaoh's people, or to treat a calamity that falls on someone as this verse's sentence on them. The verse reports a judgement that Allah made and carried out; it hands no reader the means to pass another.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর ভাষায় আছে: ফিরআউনের লোকজন, তাদের আগের জাতিগুলো, আর তাফসীরকারদের পাঠে বদরে নিহত কুরাইশের মুশরিকরা। আজকের কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি, দল বা প্রতিবেশীকে ফিরআউনের লোকজন বানানোর অধিকার কাউকে দেওয়া হয়নি। কারও উপর কোনো বিপদ নেমে এলে সেটাকে এ আয়াতের রায় বলে ধরে নেওয়ার অধিকারও কারও নেই। আয়াতটি জানায় আল্লাহর নিজের করা ও কার্যকর করা এক ফয়সালার কথা। অন্যের উপর রায় দেওয়ার উপকরণ এটি কোনো পাঠকের হাতে তুলে দেয় না।"
          },
          {
            "en": "What the verse does point at is the reader's own habits. Ibn 'Abbas's reading, as al-Baghawi relays it, finds the fault in denying what one already knows to be true, and that is a habit anyone can form. Al-Muyassar keeps the door open in the same breath as the warning: the severity falls on whoever disobeys and does not repent. A practical step is to name one truth you have been shown more than once and keep setting aside, a prayer you keep delaying or a wrong you have not put right, and act on it today, before a repeated choice settles into a way.",
            "bn": "আয়াতটি যার দিকে আঙুল তোলে, তা হলো পাঠকের নিজের অভ্যাস। বাগাভীর বর্ণনায় ইবন আব্বাসের ব্যাখ্যা দোষটা খুঁজে পায় জানা সত্যকে অস্বীকার করার মধ্যে। এমন অভ্যাস যে কারও মধ্যে গড়ে উঠতে পারে। মুয়াসসার সতর্কবাণীর সঙ্গে একই নিঃশ্বাসে দরজাটাও খোলা রাখে: কঠোরতা তার জন্য, যে নাফরমানি করে আর তওবা করে না। কাজের কথা হলো, এমন একটা সত্যের নাম নিন যা আপনাকে একাধিকবার দেখানো হয়েছে, তবু আপনি বারবার সরিয়ে রাখছেন। হতে পারে সেটা পিছিয়ে রাখা কোনো নামাজ, কিংবা এমন কোনো অন্যায় যার প্রতিকার এখনো করেননি। বারবারের সিদ্ধান্ত পথ হয়ে জমে যাওয়ার আগেই আজ সেটা নিয়ে কাজ শুরু করুন।"
          }
        ]
      }
    ]
  },
  "8:54": {
    "sections": [
      {
        "h": {
          "en": "Pharaoh's People Named Again",
          "bn": "আবারও ফিরআউনের লোকজন"
        },
        "p": [
          {
            "en": "The passage before this verse looks at the deniers in the surah from the moment of death. 8:50 pictures the angels taking their souls, striking their faces and their backs, and 8:51 adds that this is for what their own hands sent ahead, since Allah is never unjust to His servants. 8:52 then reaches back into history: like the custom of Pharaoh's people and those before them, they disbelieved in the signs of Allah, so Allah seized them for their sins. 8:53 states a principle, and our verse returns to the same comparison.",
            "bn": "এ আয়াতের আগের অংশটি সূরায় বর্ণিত অস্বীকারকারীদের দেখে মৃত্যুর মুহূর্ত থেকে। ৮:৫০ আয়াতে ফেরেশতারা তাদের প্রাণ কবজ করছেন, মুখে আর পিঠে আঘাত করছেন। ৮:৫১ জানায়, এ তাদেরই হাতের আগে পাঠানো আমলের ফল, কারণ আল্লাহ বান্দাদের প্রতি কখনো যুলম করেন না। এরপর ৮:৫২ ইতিহাসের দিকে ফিরে তাকায়: ফিরআউনের লোকজন ও তাদের আগের লোকেদের মতোই এরা আল্লাহর নিদর্শন অস্বীকার করেছে, তাই আল্লাহ তাদের গুনাহের কারণে পাকড়াও করেছেন। ৮:৫৩ একটি নীতি ঘোষণা করে, আর আমাদের আয়াত আবার সেই তুলনাতেই ফিরে আসে।"
          },
          {
            "en": "The frame is older than this surah. At 3:11 it appears in nearly the same words: like the custom of Pharaoh's people and those before them, they denied Our signs, so Allah seized them for their sins. So the Quran uses this one comparison three times, and in Al-Anfal it sets two of them three verses apart with a principle between. A reader is entitled to ask why the second was needed. The commentators asked the same thing, and their answers, set out below, do not all agree.",
            "bn": "এই তুলনা শুধু এ সূরার নয়। ৩:১১ আয়াতে প্রায় একই ভাষায় এসেছে: ফিরআউনের লোকজন ও তাদের আগের লোকেদের মতো, তারা আমার নিদর্শনকে মিথ্যা বলেছিল, তাই আল্লাহ তাদের গুনাহের কারণে পাকড়াও করেছেন। তাহলে একই তুলনা কুরআনে এসেছে তিনবার। আর আনফালে দুটিকে রাখা হয়েছে তিন আয়াতের ব্যবধানে, মাঝখানে একটি নীতি। পাঠকের মনে প্রশ্ন জাগা স্বাভাবিক, দ্বিতীয়বার বলার দরকার পড়ল কেন। তাফসীরকারেরাও একই প্রশ্ন তুলেছেন। নিচে তাঁদের উত্তরগুলো আসছে, আর সবাই একমত নন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Second Telling Changes",
          "bn": "দ্বিতীয়বারে যা বদলেছে"
        },
        "p": [
          {
            "en": "Set the two verses side by side and the opening clause is identical: ka-da'bi ali Fir'awna wa-lladhina min qablihim. Then the verb changes. 8:52 says kafaru, they disbelieved, and 8:54 says kadhdhabu, they called false. The object changes: the signs of Allah become the signs of their Lord, ayati rabbihim. The act changes as well. Fa-akhadhahum Allah, so Allah seized them, spoken of Him in the third person, becomes fa-ahlaknahum, so We destroyed them, with Allah speaking of Himself in the first person.",
            "bn": "আয়াত দুটি পাশাপাশি রাখলে প্রথম অংশ হুবহু এক: কাদা'বি আলি ফিরআউনা ওয়াল্লাযীনা মিন কাবলিহিম। এরপর ক্রিয়া বদলায়। ৮:৫২ বলে কাফারূ, তারা অস্বীকার করেছিল। ৮:৫৪ বলে কায্যাবূ, তারা মিথ্যা সাব্যস্ত করেছিল। কর্মও বদলায়: আল্লাহর নিদর্শন হয়ে যায় তাদের রবের নিদর্শন, আয়াতি রাব্বিহিম। শাস্তির ক্রিয়াও এক থাকে না। প্রথমবার ফাআখাযাহুমুল্লাহ, আল্লাহ তাদের পাকড়াও করলেন, তাঁর কথা বলা হয়েছে নাম ধরে। দ্বিতীয়বার ফাআহলাকনাহুম, আমি তাদের ধ্বংস করলাম, আল্লাহ নিজেই নিজের কথা বলছেন।"
          },
          {
            "en": "The endings differ most. 8:52 closes on a description of Allah: indeed Allah is Powerful and severe in penalty. 8:54 closes on two statements about the people: We drowned Pharaoh's people, and all of them were wrongdoers. One phrase stays fixed in both, bi-dhunubihim, for their sins. Whatever else shifts between the two tellings, the cause of what befell them stays inside their own record, and neither verse places it anywhere else.",
            "bn": "সবচেয়ে বড় পার্থক্য শেষাংশে। ৮:৫২ শেষ হয় আল্লাহর গুণের কথায়: নিশ্চয়ই আল্লাহ শক্তিমান, শাস্তিদানে কঠোর। ৮:৫৪ শেষ হয় মানুষদের নিয়ে দুটি কথায়: আমি ফিরআউনের লোকজনকে ডুবিয়ে দিয়েছি, আর তারা সবাই ছিল যালিম। দুই আয়াতেই একটি শব্দবন্ধ অটল থাকে, বিযুনূবিহিম, তাদের গুনাহের কারণে। দুবারের বর্ণনায় আর যা-ই বদলাক, যা ঘটেছে তার কারণ রয়ে যায় তাদের নিজেদের আমলনামাতেই। কোনো আয়াতই কারণটাকে অন্য কোথাও রাখেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial, Then a Changed Favour",
          "bn": "প্রথমে অস্বীকার, পরে নিয়ামত বদল"
        },
        "p": [
          {
            "en": "Al-Qurtubi answers the question briefly and does not hedge: this is not a repetition, laysa hadha bi-takrir. The first, he says, concerns the habit in denial, al-'ada fi at-takdhib, and the second the habit in changing, al-'ada fi at-taghyir. The word he picks for the second is the verb of 8:53, where Allah does not change a favour until people change what is within themselves. On his reading, the second comparison is the first, read again in the light of that principle, and the rest of the verse, he adds, is plain.",
            "bn": "কুরতুবী প্রশ্নটির জবাব দেন সংক্ষেপে, কোনো দ্বিধা ছাড়াই: এটি পুনরাবৃত্তি নয়, লাইসা হাযা বিতাকরীর। তাঁর মতে প্রথমটি অস্বীকারের অভ্যাস নিয়ে, আল-আদা ফিত-তাকযীব। দ্বিতীয়টি বদলে ফেলার অভ্যাস নিয়ে, আল-আদা ফিত-তাগয়ীর। দ্বিতীয়টির জন্য তিনি যে শব্দ বেছে নেন, সেটি ৮:৫৩-এর ক্রিয়া। সেখানে বলা হয়েছে, মানুষ নিজেদের ভেতরের অবস্থা না বদলানো পর্যন্ত আল্লাহ কোনো নিয়ামত বদলান না। কুরতুবীর পাঠে দ্বিতীয় তুলনা আসলে প্রথম তুলনাই, তবে সেই নীতির আলোয় নতুন করে পড়া। আয়াতের বাকি অংশ, তিনি বলেন, স্পষ্ট।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches a similar distinction by a longer road. The purpose of 8:52, it says, was to state that their disbelief became the cause of their punishment. The purpose of 8:54 is to state a common law of Allah: when His blessings descend upon a people and they fail to recognise their worth and refuse to bow before Him, those blessings are turned into misfortunes and punishments. Pharaoh's people and the peoples before them did not value what they had been given, so it was taken from them and punishment came in its place.",
            "bn": "মাআরিফুল কুরআন একই ধরনের পার্থক্যে পৌঁছায় একটু লম্বা পথ ঘুরে। তার ভাষ্যে ৮:৫২-এর উদ্দেশ্য ছিল জানানো যে তাদের কুফরই তাদের শাস্তির কারণ হয়েছে। আর ৮:৫৪-এর উদ্দেশ্য আল্লাহর একটি সাধারণ নিয়ম জানানো। কোনো জাতির উপর আল্লাহর নিয়ামত নেমে এলে তারা যদি তার কদর না বোঝে আর তাঁর সামনে মাথা নত করতে অস্বীকার করে, তবে সেই নিয়ামতই বিপদ আর শাস্তিতে বদলে যায়। ফিরআউনের লোকজন আর তাদের আগের জাতিগুলো যা পেয়েছিল তার মূল্য দেয়নি। তাই তা কেড়ে নেওয়া হয়, আর তার জায়গায় আসে শাস্তি।"
          },
          {
            "en": "It then reads the changed words. Naming Him by the attribute Rabb, Lord, rather than by the name Allah, hints at how unjust these people were: they belied the signs of the very Being who had sustained and nourished them from the start of their existence. And where 8:52 says Allah seized them, which could take many forms, from misfortune within their lifetime to an outright end, the We destroyed them of 8:54 makes clear, Ma'arif says, that the penalty those peoples had earned was death.",
            "bn": "এরপর মাআরিফুল কুরআন বদলে যাওয়া শব্দগুলো পড়ে। আল্লাহ নামের বদলে রব গুণবাচক নামটি আনায় ইঙ্গিত মেলে, এরা কতটা অন্যায়কারী ছিল। যিনি অস্তিত্বের শুরু থেকে তাদের লালন-পালন করে এসেছেন, তাঁরই নিদর্শনকে তারা মিথ্যা বলেছিল। আর ৮:৫২-এর পাকড়াও নানা রূপ নিতে পারত, জীবদ্দশায় বিপদ থেকে শুরু করে একেবারে নিশ্চিহ্ন হওয়া পর্যন্ত। মাআরিফুল কুরআন বলে, ৮:৫৪-এর আমি তাদের ধ্বংস করলাম কথাটি স্পষ্ট করে দেয়, ওই জাতিগুলোর প্রাপ্য শাস্তি ছিল মৃত্যু।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Custom, Theirs or His",
          "bn": "অভ্যাস কার, তাদের না তাঁর"
        },
        "p": [
          {
            "en": "Da'b is a settled way; at-Tabari, on 8:52, glosses it as state and habit, ash-sha'n wa-l-'ada. But whose habit? On our verse he reads it as the people's own: the custom and practice of Pharaoh's people and what they did to Musa (AS), the prophet of Allah, in calling him a liar and setting out to fight him, and the habit of the nations before them that denied their messengers. Al-Baghawi points the same way, like the doing of Pharaoh's people, and the Muyassar likens the state of these deniers to that of Pharaoh's people, who called Musa a liar.",
            "bn": "দা'ব মানে স্থায়ী রীতি। তাবারী ৮:৫২-এর ব্যাখ্যায় এর অর্থ দেন অবস্থা ও অভ্যাস, আশ-শা'ন ওয়াল-আদা। কিন্তু অভ্যাসটা কার? আমাদের আয়াতে তিনি একে মানুষদেরই অভ্যাস হিসেবে পড়েন। ফিরআউনের লোকজনের রীতি আর আল্লাহর নবী মূসা (আঃ)-এর সঙ্গে তাদের আচরণ: তাঁকে মিথ্যাবাদী বলা, তাঁর বিরুদ্ধে যুদ্ধে নামা। সঙ্গে তাদের আগের সেই জাতিগুলোর অভ্যাস, যারা নিজেদের রাসূলদের মিথ্যা বলেছিল। বাগাভীও একই দিকে যান: ফিরআউনের লোকজনের কাজের মতো। মুয়াসসার এই অস্বীকারকারীদের অবস্থাকে তুলনা করে ফিরআউনের লোকজনের অবস্থার সঙ্গে, যারা মূসাকে মিথ্যাবাদী বলেছিল।"
          },
          {
            "en": "Ibn Kathir reads it from the other side. On our verse he glosses ka-da'b as like His dealing with Pharaoh's people and their like when they denied His signs. On 8:52 he says it outright: We did with them what is Our custom, da'buna, Our way and practice with their kind. Al-Qurtubi, on 8:52, gives a third angle: the custom in their punishment when their souls are taken and in their graves, as with Pharaoh's people. He adds a second view, introduced with it is said, that these were repaid with killing and captivity as Pharaoh's people were with drowning.",
            "bn": "ইবন কাসীর পড়েন উল্টো দিক থেকে। আমাদের আয়াতে তিনি কাদা'ব-এর অর্থ করেন: ফিরআউনের লোকজন ও তাদের মতো লোকেরা যখন তাঁর নিদর্শন অস্বীকার করল, তখন তিনি তাদের সঙ্গে যে আচরণ করেছিলেন, তেমন। ৮:৫২-এ কথাটা তিনি সরাসরি বলেন: আমি তাদের সঙ্গে তা-ই করেছি যা আমার দা'ব, এমন লোকদের বেলায় আমার রীতি ও নিয়ম। কুরতুবী ৮:৫২-এ তৃতীয় এক দিক দেখান। তাঁর মতে এ হলো প্রাণ কবজের সময় আর কবরে তাদের শাস্তির রীতি, ফিরআউনের লোকজনের মতো। 'বলা হয়' বলে তিনি আরেকটি মত আনেন: ফিরআউনের লোকজনকে যেমন ডুবিয়ে প্রতিফল দেওয়া হয়েছিল, এদের তেমনি হত্যা ও বন্দিত্ব দিয়ে।"
          },
          {
            "en": "These readings do not cancel one another. At-Tabari and al-Baghawi look at what the people did; Ibn Kathir looks at what was done to them; al-Qurtubi, on 8:52, looks at the punishment itself. The verse holds both halves in one sentence: they called the signs false, so We destroyed them. Kept together, the readings show a single pattern from its two ends, conduct that repeats from one nation to the next and a response to it that is just as consistent.",
            "bn": "এই পাঠগুলো একে অন্যকে বাতিল করে না। তাবারী আর বাগাভী দেখেন মানুষ কী করেছিল। ইবন কাসীর দেখেন তাদের সঙ্গে কী করা হয়েছিল। আর কুরতুবী ৮:৫২-এ দেখেন শাস্তিটাকেই। আয়াত এক বাক্যেই দুই দিক ধরে রাখে: তারা নিদর্শনকে মিথ্যা বলেছিল, তাই আমি তাদের ধ্বংস করেছি। পাঠগুলো একসঙ্গে রাখলে একটিই ধারা দেখা যায় দুই প্রান্ত থেকে। একদিকে এক জাতি থেকে আরেক জাতিতে ফিরে ফিরে আসা আচরণ, অন্যদিকে তার জবাবও ঠিক ততটাই স্থির।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour Exchanged at Badr",
          "bn": "বদরে হাতছাড়া নিয়ামত"
        },
        "p": [
          {
            "en": "At-Tabari reads our verse as carrying 8:53 forward. The idolaters killed at Badr, he writes, changed the favour of their Lord, which He had given them by sending Muhammad ﷺ from among them, in their midst, calling them to guidance; they changed it by calling him a liar and making war on him. His last line on the verse: so We destroyed those at Badr when they changed Allah's favour, by the sword, and humbled some with captivity. Al-Baghawi, on 8:52, relays from Ibn Abbas (RA) that Pharaoh's people were certain Musa was a prophet and still denied him, and so did these when Muhammad came with the truth.",
            "bn": "তাবারী আমাদের আয়াতকে পড়েন ৮:৫৩-এর ধারাবাহিকতা হিসেবে। তিনি লেখেন, বদরে নিহত মুশরিকরা তাদের রবের নিয়ামত বদলে ফেলেছিল। সে নিয়ামত ছিল তাদেরই মধ্য থেকে, তাদের মাঝখানে মুহাম্মাদ ﷺ-কে পাঠানো, যিনি তাদের হেদায়েতের দিকে ডাকছিলেন। তাঁকে মিথ্যাবাদী বলে আর তাঁর বিরুদ্ধে যুদ্ধ করে তারা সেটা বদলে ফেলে। আয়াতের শেষে তাবারীর কথা: আল্লাহর নিয়ামত বদলে ফেলায় বদরে তাদের তলোয়ারে ধ্বংস করা হয়, আর কয়েকজনকে বন্দিত্বে লাঞ্ছিত করা হয়। বাগাভী ৮:৫২-এ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ফিরআউনের লোকজন নিশ্চিত জানত মূসা নবী, তবু তাঁকে অস্বীকার করেছিল। মুহাম্মাদ সত্য নিয়ে এলে এরাও তা-ই করেছিল।"
          },
          {
            "en": "Ibn Kathir shows the changed favour from the losing side. Allah destroyed them for their sins, he writes, and stripped them of the favours He had granted them: gardens and springs, crops and treasures and a noble station, and a comfort in which they delighted. He did not wrong them; they were the wrongdoers. His list follows the Quran's own account of Pharaoh's people, at 26:57 and 26:58 and at 44:25 to 44:27. On his reading, what was lost was not a single gift but the whole life they had been living.",
            "bn": "ইবন কাসীর বদলে যাওয়া নিয়ামতটা দেখান হেরে যাওয়া পক্ষের দিক থেকে। তিনি লেখেন, আল্লাহ তাদের গুনাহের কারণে তাদের ধ্বংস করলেন। যেসব নিয়ামত দিয়েছিলেন, সব কেড়ে নিলেন: বাগান আর ঝর্ণা, শস্যক্ষেত, ধনভান্ডার, সম্মানের আসন, আর সেই আরাম-আয়েশ যা নিয়ে তারা মেতে থাকত। আল্লাহ তাদের উপর যুলম করেননি, যালিম ছিল তারাই। তাঁর তালিকা মিলে যায় ফিরআউনের লোকজন সম্পর্কে কুরআনের নিজের বর্ণনার সঙ্গে, ২৬:৫৭ ও ২৬:৫৮ এবং ৪৪:২৫ থেকে ৪৪:২৭ আয়াতে। তাঁর পাঠে হারানো জিনিসটা কোনো একটি উপহার নয়, তাদের গোটা জীবনযাত্রা।"
          }
        ]
      },
      {
        "h": {
          "en": "Earthquake, Wind and the Sea",
          "bn": "ভূমিকম্প, ঝড় আর সাগর"
        },
        "p": [
          {
            "en": "The verse names one destruction, the drowning of Pharaoh's people, and leaves the rest under We destroyed them. At-Tabari fills it in: some by the trembling, some by being swallowed into the earth, some by the wind, and Pharaoh's people in the sea. Al-Baghawi's list is longer, adding transformation and drowning. As-Sa'di adds a qualifier the others leave unstated: each according to his crime, kullun bi-hasabi jurmihi. 29:40 gives the Quran's own list, a storm of stones, the blast, the swallowing earth and the flood, and ends: Allah would not have wronged them, but they wronged themselves.",
            "bn": "আয়াত একটিমাত্র ধ্বংসের নাম বলে, ফিরআউনের লোকজনের ডুবে মরা। বাকিগুলো রেখে দেয় আমি তাদের ধ্বংস করলাম কথাটির ভেতরে। তাবারী শূন্যস্থান পূরণ করেন: কাউকে ভূকম্পন দিয়ে, কাউকে মাটিতে ধসিয়ে দিয়ে, কাউকে ঝড়ো বাতাসে, আর ফিরআউনের লোকজনকে সাগরে। বাগাভীর তালিকা আরও লম্বা, তাতে আকৃতি বিকৃতি আর ডুবিয়ে মারাও আছে। সা'দী এমন একটি শর্ত যোগ করেন যা অন্যরা মুখে বলেননি: প্রত্যেককে তার অপরাধ অনুযায়ী, কুল্লুন বিহাসাবি জুরমিহি। ২৯:৪০ আয়াতে কুরআনের নিজের তালিকা আছে: পাথরের ঝড়, বিকট আওয়াজ, মাটিতে ধসে যাওয়া আর ডুবে মরা। আয়াতের শেষ কথা: আল্লাহ তাদের উপর যুলম করেননি, তারা নিজেরাই নিজেদের উপর যুলম করেছিল।"
          },
          {
            "en": "Why is the drowning named and nothing else? Ma'arif al-Qur'an gives a reason: Pharaoh claimed godhood and his people attested to his claim, so he is mentioned in particular. The other forms, it says, are described in other verses, and it ends its list with the punishment of the Makkan deniers at Badr at the hands of the Muslims. At-Tabari gives no reason; he glosses the clause as drowned in the sea and moves on. The verse itself names the people, al Fir'awn, so the drowning takes in those who followed him as well as the man.",
            "bn": "শুধু ডুবে মরার কথাই কেন নাম ধরে বলা হলো? মাআরিফুল কুরআন একটি কারণ দেখায়: ফিরআউন নিজেকে ইলাহ দাবি করেছিল, আর তার লোকজন সে দাবি মেনে নিয়েছিল। তাই তার কথা আলাদা করে বলা হয়েছে। অন্য ধ্বংসগুলোর বর্ণনা, মাআরিফ বলে, অন্যান্য আয়াতে আছে। তালিকাটি সে শেষ করে বদরে মুসলিমদের হাতে মক্কার অস্বীকারকারীদের শাস্তির কথা বলে। তাবারী কোনো কারণ দেন না। তিনি শুধু বলেন, সাগরে ডুবিয়ে দেওয়া হয়েছিল, তারপর এগিয়ে যান। আয়াত নিজে নাম নেয় আলে ফিরআউনের, অর্থাৎ ফিরআউনের লোকজনের। তাই ডুবে মরার মধ্যে সে একা নয়, তার অনুসারীরাও শামিল।"
          }
        ]
      },
      {
        "h": {
          "en": "All of Them, Self-Wronged",
          "bn": "সবাই নিজেদের উপর যালিম"
        },
        "p": [
          {
            "en": "Wa-kullun kanu zalimin: and all were wrongdoers. All of whom? Al-Baghawi answers: the earlier and the later alike. At-Tabari says each of those nations was doing what it had no right to do, calling Allah's messengers liars and rejecting His signs, and the Muyassar adds their associating others with Him in worship. As-Sa'di turns the word inward: wrongdoers against themselves, working towards their own ruin. Allah did not wrong them, he writes, and did not seize them for any crime they had not committed.",
            "bn": "ওয়া কুল্লুন কানূ যালিমীন: আর তারা সবাই ছিল যালিম। সবাই মানে কারা? বাগাভীর জবাব: আগের ও পরের, সবাই। তাবারী বলেন, ওই জাতিগুলোর প্রত্যেকে এমন কাজ করছিল যার অধিকার তাদের ছিল না। আল্লাহর রাসূলদের মিথ্যাবাদী বলা আর তাঁর নিদর্শন অস্বীকার করা। মুয়াসসার এর সঙ্গে যোগ করে ইবাদতে তাঁর সঙ্গে অন্যকে শরিক করা। সা'দী শব্দটিকে ঘুরিয়ে দেন ভেতরের দিকে: তারা যুলম করেছিল নিজেদেরই উপর, নিজেদের সর্বনাশের দিকে নিজেরাই ছুটছিল। তিনি লেখেন, আল্লাহ তাদের উপর যুলম করেননি, তারা যে অপরাধ করেনি তার জন্য পাকড়াও করেননি।"
          },
          {
            "en": "No tafsir consulted here attaches a hadith to this verse. One sound narration speaks to its closing clause and is brought on that footing alone. In Sahih Muslim 2577, Abu Dharr (RA) reports the Prophet ﷺ relating from his Lord: O My servants, I have forbidden oppression for Myself and have made it forbidden amongst you, so do not oppress one another. The same narration closes: O My servants, it is but your deeds that I record for you and then recompense you for; so let him who finds good praise Allah, and let him who finds other than that blame no one but himself.",
            "bn": "এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। একটি সহীহ বর্ণনা আয়াতের শেষ অংশের সঙ্গে মেলে, তাই শুধু সে হিসেবেই আনা হলো। সহীহ মুসলিমের ২৫৭৭ নম্বরে আবূ যার (রাঃ) বর্ণনা করেন, নবী ﷺ তাঁর রবের পক্ষ থেকে জানিয়েছেন: হে আমার বান্দারা, আমি নিজের উপর যুলম হারাম করেছি এবং তোমাদের মধ্যেও তা হারাম করেছি, অতএব তোমরা একে অন্যের উপর যুলম করো না। একই বর্ণনার শেষে আছে: হে আমার বান্দারা, এগুলো তোমাদেরই আমল, যা আমি তোমাদের জন্য গুনে রাখি, তারপর তার পুরো প্রতিদান দিই। কাজেই যে ভালো পায় সে যেন আল্লাহর প্রশংসা করে, আর যে অন্য কিছু পায় সে যেন নিজেকে ছাড়া কাউকে দোষ না দেয়।"
          },
          {
            "en": "A second sound narration looks at the drowning from the side of those who were saved, and it too is not attached to this verse. Sahih al-Bukhari 2004 has from Ibn Abbas (RA) that the Prophet ﷺ came to Madinah and found the Jews fasting on the day of Ashura. They told him it was a good day, the day on which Allah rescued Bani Israel from their enemy, so Musa fasted it. He said: We have more claim over Moses than you. He fasted it and told the Muslims to fast it. The end of a people was the rescue of another, and the rescue is remembered with worship.",
            "bn": "আরেকটি সহীহ বর্ণনা ডুবে মরার ঘটনাটিকে দেখে বেঁচে যাওয়া মানুষদের দিক থেকে। এটিও এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ বুখারীর ২০০৪ নম্বরে ইবন আব্বাস (রাঃ) থেকে আছে, নবী ﷺ মদীনায় এসে দেখলেন ইহুদিরা আশুরার দিনে রোজা রাখছে। তারা বলল, এ এক ভালো দিন, এই দিনে আল্লাহ বনী ইসরাঈলকে তাদের শত্রুর হাত থেকে রক্ষা করেছিলেন, তাই মূসা (আঃ) এ দিনে রোজা রেখেছিলেন। তিনি বললেন: তোমাদের চেয়ে মূসার উপর আমাদের হক বেশি। এরপর তিনি নিজে রোজা রাখলেন আর মুসলিমদেরও রাখতে বললেন। এক জাতির পরিণতিই ছিল আরেক জাতির মুক্তি, আর সে মুক্তিকে মনে রাখা হয় ইবাদত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Warning Points",
          "bn": "রায় নয়, সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: Pharaoh's people, the nations before them, and, in the commentators' reading, the deniers who fell at Badr. It licenses nothing against any living person or community. No reader may name a people today as the new Pharaoh's people, or read a disaster that strikes a nation as this verse's verdict on it. The judgement in the verse is Allah's, given about the past, and the knowledge that would be needed to apply it to anyone now has not been given to us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা এর ভাষায় আছে: ফিরআউনের লোকজন, তাদের আগের জাতিগুলো, আর তাফসীরকারদের পাঠে বদরে নিহত অস্বীকারকারীরা। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো পাঠক আজকের কোনো জাতিকে নতুন ফিরআউনী দল বলে চিহ্নিত করতে পারেন না। কোনো জাতির উপর নেমে আসা বিপর্যয়কে এ আয়াতের রায় বলেও পড়তে পারেন না। আয়াতের রায় আল্লাহর, অতীত নিয়ে দেওয়া। আজ কারও উপর তা খাটাতে যে জ্ঞান লাগত, তা আমাদের দেওয়া হয়নি।"
          },
          {
            "en": "The conclusion the commentators do draw points at the listener. As-Sa'di closes his note with it: let those addressed beware of resembling them in wrongdoing, lest Allah bring upon them what He brought upon those. Read with Ma'arif's remark about the word Lord, the warning lands close to home. The signs easiest to deny are the familiar ones, the provision that has always arrived, and 8:53 places the first change inside the self. The practical work is to name one such gift today, say aloud whose it is, and notice what in you has begun to change towards it.",
            "bn": "তাফসীরকারেরা যে সিদ্ধান্ত টানেন, তা শ্রোতার দিকেই তাক করা। সা'দী তাঁর ব্যাখ্যা শেষ করেন এ কথায়: যাদের সম্বোধন করা হচ্ছে তারা যেন যুলমে ওদের মতো হয়ে যাওয়া থেকে সাবধান থাকে, নইলে ওদের উপর আল্লাহ যা নামিয়েছেন, এদের উপরও তা নামাবেন। রব শব্দ নিয়ে মাআরিফুল কুরআনের কথাটা পাশে রাখলে সতর্কবাণী একেবারে কাছে এসে পড়ে। সবচেয়ে সহজে অস্বীকার করা যায় চেনা নিদর্শনগুলো, যে রিজিক বরাবর এসেছে। আর ৮:৫৩ প্রথম বদলটাকে রাখে মানুষের ভেতরে। তাই আজকের কাজ এমন একটি নিয়ামতের নাম নেওয়া, মুখে বলা সেটা কার দেওয়া, আর খেয়াল করা তার প্রতি আপনার ভেতরে কী বদলাতে শুরু করেছে।"
          }
        ]
      }
    ]
  },
  "8:55": {
    "sections": [
      {
        "h": {
          "en": "The Same Opening, Twice",
          "bn": "একই শুরু, দুবার"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and the verses before this one are about how nations lose what they were given. 8:52 and 8:54 both invoke the pattern of Pharaoh's people and of those before them, and between them 8:53 states the principle: Allah does not change a favour He has bestowed upon a people until they change what is within themselves. Our verse then gives a ranking, 8:56 identifies who is meant by their conduct, and 8:57 turns to a ruling of war that belongs to its own verse rather than to this one.",
            "bn": "সূরা আনফাল মাদানী। এ আয়াতের আগের আয়াতগুলোর বিষয়, জাতিরা কীভাবে নিজেদের পাওয়া জিনিস হারায়। ৮:৫২ আর ৮:৫৪ দুটো আয়াতই ফেরাউনের লোকদের আর তাদের আগের লোকদের দৃষ্টান্ত টেনে আনে, আর মাঝখানে ৮:৫৩ আয়াত নীতিটা বলে দেয়: আল্লাহ কোনো জাতিকে যে অনুগ্রহ দেন, তা বদলান না, যতক্ষণ না তারা নিজেদের ভেতরের অবস্থা বদলায়। এরপর আমাদের আয়াত জানায়, আল্লাহর কাছে সবচেয়ে নিচে কারা; ৮:৫৬ আয়াত আচরণ দিয়ে চিনিয়ে দেয় কাদের কথা হচ্ছে; আর ৮:৫৭ আয়াত যায় যুদ্ধের এক বিধানের দিকে, যা ওই আয়াতেরই আলোচ্য, এটার নয়।"
          },
          {
            "en": "Something unusual has happened inside one surah. At 8:22 the same sentence opens and ends differently: indeed the worst of moving creatures in the sight of Allah are the deaf, the dumb, who do not reason. The Arabic opening of the two verses is word for word the same as far as in the sight of Allah, and then one names faculties that have stopped working while the other names a state and its continuation. Al-Qurtubi makes the link himself when he comes to our verse, writing that its counterpart is the deaf, the dumb, who do not reason.",
            "bn": "একই সূরার ভেতরে একটা অসাধারণ ব্যাপার ঘটেছে। ৮:২২ আয়াত একই বাক্য দিয়ে শুরু হয়, কিন্তু শেষ হয় অন্যভাবে: নিশ্চয়ই আল্লাহর কাছে চলাচলকারী সৃষ্টির মধ্যে নিকৃষ্টতম তারা, যারা বধির, বোবা, যারা বোঝে না। দুই আয়াতের আরবি শুরুটা আল্লাহর কাছে কথাটা পর্যন্ত হুবহু এক। তারপর একটি আয়াত বলে কোন কোন শক্তি অচল হয়ে গেছে, আর অন্যটি বলে একটি অবস্থার কথা আর সে অবস্থা চলতেই থাকার কথা। কুরতুবী আমাদের আয়াতে এসে নিজেই যোগসূত্রটা টেনে দেন; তিনি লেখেন, এর জোড়া হলো সেই বধির, বোবা, যারা বোঝে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word for What Moves",
          "bn": "যা চলে তার শব্দ"
        },
        "p": [
          {
            "en": "Dawabb is the plural of dabbah, from d-b-b, and it does not mean animal in the narrow sense. At-Tabari glosses the phrase as the worst of what crawls upon the earth, and al-Qurtubi as those who crawl upon the face of the earth. The category the verse reaches for is everything that moves, which is why the ranking can be made at all: these men are being placed inside the widest class they belong to rather than being compared with their own kind.",
            "bn": "দাওয়াব্ব হলো দাব্বার বহুবচন, ধাতু দ-ব-ব; এর মানে কেবল সংকীর্ণ অর্থে পশু নয়। তাবারী কথাটির ব্যাখ্যা করেন, জমিনের উপর যা কিছু চলে, তার মধ্যে নিকৃষ্টতম; আর কুরতুবী বলেন, যারা জমিনের বুকে চলাফেরা করে। আয়াত হাত বাড়ায় সবচেয়ে বড় শ্রেণিটার দিকে, যা কিছু চলে তার সবকিছুর দিকে; এ কারণেই এমন অবস্থান নির্ধারণ সম্ভব হয়। এ লোকদের নিজেদের জাতের সঙ্গে তুলনা করা হচ্ছে না; তাদের বসানো হচ্ছে তারা যে সবচেয়ে বড় শ্রেণিতে পড়ে, তার ভেতরে।"
          },
          {
            "en": "Two more words carry weight. In the sight of Allah, inda Allah, makes the ranking a report of His judgement rather than an appraisal anyone else is invited to make; al-Qurtubi glosses it as being in Allah's knowledge and His ruling. And the closing clause is imperfect in the Arabic, the form that holds a present state together with its continuing, which is why the app renders it as a future while at-Tabari glosses it in the present: they do not believe the messengers of Allah, nor acknowledge His revelation.",
            "bn": "আরও দুটি শব্দের ওজন আছে। ইনদাল্লাহ, অর্থাৎ আল্লাহর কাছে: এ কথায় অবস্থান নির্ধারণটা হয়ে যায় তাঁর রায়ের খবর; এটা এমন কোনো মূল্যায়ন নয়, যা অন্য কাউকে করতে ডাকা হচ্ছে। কুরতুবী এর ব্যাখ্যা করেন, আল্লাহর ইলম আর তাঁর হুকুমে। আর শেষ অংশটি আরবিতে মুদারি রূপে, যে রূপ বর্তমান অবস্থা আর তার চলতে থাকাকে একসঙ্গে ধরে। এ কারণেই অ্যাপ এর অনুবাদ করে ভবিষ্যৎ কালে, আর তাবারী ব্যাখ্যা করেন বর্তমান কালে: তারা আল্লাহর রাসূলদের বিশ্বাস করে না, তাঁর ওহিও স্বীকার করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Identified by a Habit",
          "bn": "অভ্যাস দিয়ে চেনানো"
        },
        "p": [
          {
            "en": "The verse does not stand alone, and the commentators do not read it alone. 8:56 continues the sentence: the ones with whom you made a treaty, then they break their pledge every time, and they do not fear Allah. So the identification is by conduct that repeats, not by lineage, not by a name, and not by a label a reader could pick up and apply. Ibn Kathir reads the two verses as one description and then moves on to the ruling in 8:57, which is a matter for that verse.",
            "bn": "আয়াতটি একা দাঁড়িয়ে নেই, মুফাসসিরগণও এটিকে আলাদা করে পড়েন না। ৮:৫৬ আয়াত বাক্যটিকে টেনে নিয়ে যায়: যাদের সঙ্গে তুমি চুক্তি করেছ, তারপর তারা প্রতিবারই নিজেদের চুক্তি ভাঙে, আর তারা আল্লাহকে ভয় করে না। অর্থাৎ চেনানো হচ্ছে বারবার ঘটা আচরণ দিয়ে; বংশ দিয়ে নয়, নাম দিয়ে নয়, এমন কোনো তকমা দিয়েও নয়, যা পাঠক তুলে নিয়ে কারও গায়ে লাগিয়ে দিতে পারেন। ইবনু কাসীর দুই আয়াতকে একটাই বর্ণনা হিসেবে পড়েন, তারপর এগিয়ে যান ৮:৫৭ আয়াতের বিধানের দিকে; সেটা ওই আয়াতেরই আলোচ্য।"
          },
          {
            "en": "That is worth stating plainly because the verse is the kind that gets borrowed. Read with its neighbour it describes a specific conduct in a specific hostility, in a surah reviewing a battle that had already been fought; and the ranking in it is expressly said to be in the sight of Allah. It does not hand any reader a category to place a living community in, and nothing in the commentators consulted here does that either. What it does hand over is a mirror for the habit it names.",
            "bn": "কথাটা খোলাখুলি বলা দরকার, কারণ এ ধরনের আয়াত প্রায়ই নিজের জায়গা থেকে তুলে অন্যখানে লাগানো হয়। পাশের আয়াতের সঙ্গে পড়লে বোঝা যায়, এটি এক নির্দিষ্ট শত্রুতার ভেতরে এক নির্দিষ্ট আচরণের কথা বলছে, আর সূরাটি তখন এমন এক যুদ্ধের পর্যালোচনা করছে যা আগেই হয়ে গেছে। তা ছাড়া আয়াত নিজেই স্পষ্ট বলে দিয়েছে, এ অবস্থান আল্লাহর কাছে। কোনো জীবিত জনগোষ্ঠীকে বসিয়ে দেওয়ার মতো কোনো খোপ এটি পাঠকের হাতে তুলে দেয় না, আর এখানে যেসব মুফাসসিরের লেখা দেখা হয়েছে, তাঁদের কেউও তা করেননি। এটি পাঠকের হাতে যা দেয়, তা হলো একটা আয়না, আয়াত যে অভ্যাসের কথা বলে তার সামনে ধরার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di's Three Traits",
          "bn": "সা'দীর সেই তিন স্বভাব"
        },
        "p": [
          {
            "en": "As-Sa'di reads our verse and the next as one portrait and counts the traits in it: three, he says, gathered in the same people. Disbelief. The absence of faith. And treachery, in the sense that they hold to no covenant they have made and no word they have said. It is worth noticing that only the third of the three is about other human beings, and that it is the one the next verse spends its whole length on.",
            "bn": "সা'দী আমাদের আয়াত আর পরের আয়াতকে একটাই ছবি হিসেবে পড়েন, আর সে ছবিতে স্বভাবগুলো গুনে দেখান। তিনি বলেন, তিনটি স্বভাব একই লোকদের মধ্যে জড়ো হয়েছে। কুফর। ঈমান না থাকা। আর খিয়ানত, অর্থাৎ নিজেদের করা কোনো চুক্তি বা নিজেদের দেওয়া কোনো কথায় তারা টিকে থাকে না। লক্ষ করার মতো ব্যাপার: তিনটির মধ্যে কেবল তৃতীয়টিই অন্য মানুষের সঙ্গে জড়িত, আর পরের আয়াতটি পুরোটাই সেটা নিয়ে।"
          },
          {
            "en": "Then he supplies the comparison the verse leaves implicit. They are worse than donkeys and dogs and the rest, he writes, and he gives his reason rather than leaving the insult bare: because good is absent from them and evil is expected of them. The verse itself names no animal. As-Sa'di's addition is a gloss on the category, and the logic of it is about what can be hoped for from a creature, which is why an animal that does its own work comes out ahead of a man who does not.",
            "bn": "আয়াত যে তুলনাটা মুখে না বলে রেখে দেয়, এরপর তিনি সেটা বলে দেন। তিনি লেখেন, তারা গাধা, কুকুর আর বাকি সব প্রাণীর চেয়েও খারাপ; আর কথাটা নিছক গালি হিসেবে ফেলে না রেখে তিনি কারণও দেন: কারণ তাদের মধ্যে ভালো কিছু নেই, আর তাদের কাছ থেকে মন্দই আশা করা যায়। আয়াত নিজে কোনো পশুর নাম নেয় না। সা'দীর এ সংযোজন শ্রেণিটির একটা ব্যাখ্যা, আর তার যুক্তি হলো, কোনো সৃষ্টির কাছ থেকে কী আশা করা যায়। সে কারণেই যে পশু নিজের কাজটা করে যায়, সে এগিয়ে থাকে সেই মানুষের চেয়ে, যে নিজের কাজ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sunnah on a Broken Pledge",
          "bn": "কথা ভাঙা নিয়ে সুন্নাহ"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a saying of the Prophet ﷺ to it; the entries are short and stay with the wording. One sound narration names the same cluster of conduct and is brought on that footing alone. Sahih al-Bukhari 33 has from Abu Hurayrah (RA) that the signs are three: when he speaks he lies, when he promises he breaks it, and when he is trusted he betrays the trust. The third and the second are exactly what 8:56 describes as happening every time a treaty is made.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবীর ﷺ কোনো বাণী জোড়ে না; আলোচনাগুলো ছোট, শব্দের কাছাকাছিই থাকে। একটি সহীহ বর্ণনা ঠিক এই আচরণগুলোরই নাম নেয়, আর সেটি এখানে আনা হচ্ছে কেবল সেই হিসেবেই। সহীহ বুখারীর ৩৩ নম্বরে আবূ হুরাইরা (রাঃ) থেকে আছে, আলামত তিনটি: কথা বললে মিথ্যা বলে, ওয়াদা করলে ভাঙে, আর আমানত রাখা হলে খিয়ানত করে। এর তৃতীয় আর দ্বিতীয়টিই ঠিক সেই জিনিস, যা ৮:৫৬ আয়াত বলছে প্রতিবার চুক্তি করার পর ঘটে।"
          },
          {
            "en": "The narration is quoted here for the conduct it lists and not as a verdict to be pronounced on anybody, which is how the commentators handle the verse too. A reader who finds one of those three habits in himself has been given something to repair. A reader who finds it in a neighbour has been given nothing at all, because the ranking this verse makes is stated to be in the sight of Allah, and the knowledge that would be needed to apply it is not on offer.",
            "bn": "বর্ণনাটি এখানে আনা হয়েছে এতে যে আচরণগুলোর কথা আছে সেগুলোর জন্য, কারও উপর রায় ঘোষণা করার জন্য নয়; মুফাসসিরগণও আয়াতটিকে এভাবেই দেখেন। যে পাঠক এ তিন অভ্যাসের একটি নিজের মধ্যে পান, তিনি শোধরানোর মতো কিছু পেলেন। আর যে পাঠক সেটা প্রতিবেশীর মধ্যে খুঁজে পান, তিনি কিছুই পেলেন না। কারণ আয়াত নিজেই বলে দিয়েছে, এ অবস্থান আল্লাহর কাছে; আর তা কারও উপর খাটাতে যে ইলম লাগে, তা আমাদের হাতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses That Rank Creatures",
          "bn": "সৃষ্টির অবস্থান নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "98:6 makes a ranking of the same shape with a different word: those are the worst of created beings, sharr al-bariyyah, not sharr ad-dawabb. The two words are not interchangeable even though the app renders both with worst, and the reason 98:6 matters here is 98:7, which completes the pair: those who believed and did righteous deeds, those are the best of created beings. Our verse gives only the lower half of a comparison whose upper half is written elsewhere.",
            "bn": "৯৮:৬ আয়াতও একই ধাঁচে অবস্থান নির্ধারণ করে, তবে অন্য শব্দে: তারাই সৃষ্টির মধ্যে নিকৃষ্ট, শাররুল বারিয়্যাহ; শাররুদ দাওয়াব্ব নয়। অ্যাপ দুটোরই অনুবাদ করে নিকৃষ্ট দিয়ে, তবু শব্দ দুটি এক নয়। আর এখানে ৯৮:৬ আয়াতের গুরুত্ব আসলে ৯৮:৭ আয়াতের কারণে, যা জোড়াটা পূর্ণ করে: যারা ঈমান এনেছে আর নেক আমল করেছে, তারাই সৃষ্টির মধ্যে উত্তম। আমাদের আয়াত একটি তুলনার কেবল নিচের অর্ধেকটা দেয়; উপরের অর্ধেকটা লেখা আছে অন্য জায়গায়।"
          },
          {
            "en": "7:179 is the fullest statement of the theme: hearts that do not understand, eyes that do not see, ears that do not hear, and then the comparison, those are like livestock, rather they are more astray. 25:44 puts it as a question, whether most of them hear or reason, and answers it the same way. 2:171 gives the image behind 8:22, one who shouts at what hears nothing but a call. Read together they show that the Quran's comparison is never about worth of creation but about faculties left unused.",
            "bn": "এ বিষয়ের সবচেয়ে পূর্ণ বক্তব্য ৭:১৭৯ আয়াতে: তাদের অন্তর আছে, কিন্তু বোঝে না; চোখ আছে, কিন্তু দেখে না; কান আছে, কিন্তু শোনে না। তারপর আসে তুলনাটা: তারা পশুর মতো, বরং তার চেয়েও বেশি পথহারা। ২৫:৪৪ আয়াত কথাটা প্রশ্নের আকারে রাখে, তাদের বেশিরভাগ কি শোনে বা বোঝে, আর জবাবও দেয় একইভাবে। ২:১৭১ আয়াতে আছে ৮:২২ আয়াতের পেছনের ছবিটা: এমন লোক, যে এমন কিছুকে হাঁক দেয় যা ডাকের আওয়াজ ছাড়া আর কিছুই শোনে না। একসঙ্গে পড়লে বোঝা যায়, কুরআনের এ তুলনা কখনো সৃষ্টি হিসেবে কার মর্যাদা কত তা নিয়ে নয়; তা কাজে না লাগানো শক্তিগুলো নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Change Begins",
          "bn": "বদলটা শুরু হয় যেখানে"
        },
        "p": [
          {
            "en": "The practical use of a verse like this is not to find someone who fits it. It is the hinge two verses earlier: Allah does not change a favour He gave a people until they change what is within themselves. That makes the direction of travel the thing to watch, and this verse describes the far end of a road rather than an accident. The habit 8:56 names, breaking a pledge every time one is made, is not exotic. It is the ordinary shape of a man who means it each time and keeps not doing it.",
            "bn": "এমন আয়াত কাজে লাগানোর মানে এই নয় যে এর সঙ্গে মিলে যায় এমন কাউকে খুঁজে বের করা। আসল কাজের কথাটা দুই আয়াত আগে, যার উপর পুরো অংশটা ঘোরে: আল্লাহ কোনো জাতিকে দেওয়া অনুগ্রহ বদলান না, যতক্ষণ না তারা নিজেদের ভেতরের অবস্থা বদলায়। কাজেই দেখার বিষয় হলো, চলার মুখটা কোন দিকে। এ আয়াত বর্ণনা করে একটা রাস্তার শেষ মাথা, হঠাৎ ঘটে যাওয়া কোনো দুর্ঘটনা নয়। ৮:৫৬ আয়াত যে অভ্যাসের কথা বলে, প্রতিবার চুক্তি করে প্রতিবার ভাঙা, তা বিরল কিছু নয়। এ হলো এমন মানুষের সাধারণ চেহারা, যে প্রতিবার মন থেকেই কথা দেয়, আর প্রতিবারই রাখে না।"
          },
          {
            "en": "There is also a test in the wording that costs something to apply. The verse says they will not believe, a refusal rather than an incapacity, which means the door is being described as shut from the inside. Everyone has some matter they have quietly decided to go on refusing, and the honest work of this verse is to name that one thing rather than to survey the neighbourhood. 8:53 says the change begins within; that is the only place a reader has any authority at all.",
            "bn": "শব্দের ভেতরে আরেকটি যাচাইও আছে, যা কাজে লাগাতে গেলে কিছু খরচ হয়। আয়াত বলে তারা ঈমান আনবে না, অর্থাৎ অস্বীকার, অক্ষমতা নয়। মানে দরজাটা বন্ধ বলা হচ্ছে ভেতর থেকেই। প্রত্যেকের এমন কিছু বিষয় থাকে যা সে চুপচাপ ঠিক করে রেখেছে অস্বীকার করেই যাবে, আর এ আয়াতের সৎ কাজটা হলো ওই একটা জিনিসের নাম নেওয়া, পাড়া জরিপ করা নয়। ৮:৫৩ আয়াত বলে, বদলটা শুরু হয় ভেতরে; আর পাঠকের কোনো অধিকার যদি কোথাও থাকে, তা কেবল ওই এক জায়গাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Not to Be Counted There",
          "bn": "ওই দলে না পড়ার দোয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication; it is a verdict being reported. The prayer that belongs opposite it is in 66:8, where a call to sincere repentance closes with the words of those whose light goes before them: our Lord, perfect for us our light and forgive us. Against a verse about faculties that have stopped and a door shut from inside, asking for light to be completed rather than merely granted is the request that fits.",
            "bn": "আয়াতে কোনো দোয়া নেই; এটি একটি রায়ের খবর। এর জবাবে যে দোয়াটি মানায়, তা ৬৬:৮ আয়াতে। সেখানে খাঁটি তওবার ডাক শেষ হয় তাদের কথায়, যাদের নূর তাদের সামনে সামনে চলে: হে আমাদের রব, আমাদের নূর পূর্ণ করে দিন আর আমাদের মাফ করুন। আয়াতটি বলে অচল হয়ে যাওয়া শক্তির কথা, ভেতর থেকে বন্ধ করা দরজার কথা। তার সামনে এ চাওয়াটাই মানায়: নূর কেবল দেওয়া হোক তা নয়, পূর্ণ করা হোক।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, do not let me be of those who will not believe, keep my hearing and my sight and my heart at work, and make me one who keeps a pledge he has given. It is assembled from this verse, from 8:56 and from 7:179, and it is not a Sunnah du'a. The Quranic wording above is the safer of the two to carry.",
            "bn": "এ আয়াতের নিজের শব্দে একটা বাক্য যোগ করা যায়, তার বেশি কিছু দাবি না করে: হে আল্লাহ, আমাকে তাদের দলে রাখবেন না যারা ঈমান আনবে না; আমার কান, চোখ আর অন্তরকে সচল রাখুন; আর আমাকে এমন বানান, যে দেওয়া কথা রাখে। এটি এ আয়াত, ৮:৫৬ আর ৭:১৭৯ আয়াতের শব্দ জুড়ে বানানো, সুন্নাহর দোয়া নয়। দুটোর মধ্যে উপরের কুরআনী শব্দগুলোই সঙ্গে রাখার জন্য বেশি নিরাপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Refusals",
          "bn": "নিজের অস্বীকার নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "The measure in this verse is stated to be His and not mine, so where have I been handing out its verdict on people it was never given to me to weigh? The next verse identifies by a habit rather than a label, so what habit of mine would identify me if somebody used that same method on me? And is there a promise I have now broken more than once with the same person, telling myself each time that this time the circumstances were different?",
            "bn": "এ আয়াতে মাপকাঠি বলা হয়েছে তাঁর, আমার নয়; তাহলে এ আয়াতের রায়টা আমি কোথায় কোথায় এমন লোকদের উপর চালিয়ে দিয়েছি, যাদের ওজন করার ভার আমাকে কখনো দেওয়াই হয়নি? পরের আয়াত চেনায় তকমা দিয়ে নয়, অভ্যাস দিয়ে; তাহলে কেউ যদি আমার উপর ওই একই পদ্ধতি চালায়, আমার কোন অভ্যাসটা আমাকে চিনিয়ে দিত? আর একই মানুষের কাছে দেওয়া কথা কি আমি এখন একবারের বেশি ভেঙেছি, আর প্রতিবারই নিজেকে বলেছি এবারের পরিস্থিতিটা আলাদা?"
          },
          {
            "en": "Two that are heavier. The verse describes people who will not believe rather than people who cannot, so what is the one matter I have privately decided to go on refusing, whatever comes? And if a favour is only withdrawn after people change what is within themselves, what is changing inside me at the moment that I would rather not say out loud?",
            "bn": "আরও দুটি, একটু ভারী। আয়াত বর্ণনা করে এমন লোকদের যারা ঈমান আনবে না, এমন লোকদের নয় যারা পারে না; তাহলে এমন কোন একটি বিষয় আছে যা আমি মনে মনে ঠিক করে রেখেছি, যা-ই আসুক, অস্বীকার করেই যাব? আর অনুগ্রহ যদি কেবল তখনই সরে যায় যখন মানুষ নিজের ভেতরের জিনিস বদলে ফেলে, তবে এ মুহূর্তে আমার ভেতরে কী বদলাচ্ছে, যেটা মুখে বলতে আমি চাই না?"
          }
        ]
      }
    ]
  },
  "8:57": {
    "sections": [
      {
        "h": {
          "en": "After the Pledge Broken Every Time",
          "bn": "বারবার ভাঙা অঙ্গীকারের পরে"
        },
        "p": [
          {
            "en": "Fa-imma tathqafannahum fi al-harbi fa-sharrid bihim man khalfahum la'allahum yadhdhakkarun: so if you gain mastery over them in war, scatter by them those behind them, that perhaps they will take heed. Ten Arabic words, and they come straight after a description. 8:55 ranks those who disbelieve and will not believe, and 8:56 identifies them by conduct: the ones with whom you made a covenant, who then break it every time and do not fear Allah. Our verse is the order that follows for the hour when war with them has come.",
            "bn": "ফা ইম্মা তাসকাফান্নাহুম ফিল হারবি ফা শাররিদ বিহিম মান খালফাহুম লাআল্লাহুম ইয়াযযাক্কারূন: যুদ্ধে যদি তাদের উপর তুমি কর্তৃত্ব পাও, তবে তাদের দিয়ে তাদের পেছনের লোকদের ছত্রভঙ্গ করে দাও, হয়তো তারা সতর্ক হবে। আরবিতে দশটি শব্দ, আর আসে ঠিক একটি বর্ণনার পরেই। ৮:৫৫ আয়াত তাদের স্থান নির্ধারণ করে, যারা কুফরী করেছে আর ঈমান আনবে না। ৮:৫৬ তাদের চেনায় আচরণ দিয়ে: যাদের সঙ্গে তুমি চুক্তি করেছ, তারপর তারা প্রতিবার তা ভাঙে, আর আল্লাহকে ভয় করে না। তাদের সঙ্গে যুদ্ধ যখন সত্যিই বেধে যায়, সেই সময়ের নির্দেশ আমাদের আয়াত।"
          },
          {
            "en": "Who are they? At-Tabari names them: those you made a covenant with who broke it time after time, of Qurayza, and he reads the whole verse as said to the Prophet ﷺ about them. Al-Baghawi describes rather than names: those who broke your covenant and came to fight you. The Muyassar calls them these breakers of covenants and pledges, and the abridged Ibn Kathir reads 8:55 to 8:57 as one passage about those who disbelieve and break their covenants. The naming is at-Tabari's alone; the rest identify by what was done.",
            "bn": "এরা কারা? তাবারী নাম বলেন: যাদের সঙ্গে তুমি চুক্তি করেছিলে আর যারা বারবার তা ভেঙেছে, তারা কুরাইযার লোক। গোটা আয়াতটিকে তিনি পড়েন তাদের ব্যাপারে নবী ﷺ-কে দেওয়া কথা হিসেবে। বাগাভী নাম না বলে বর্ণনা দেন: যারা তোমার চুক্তি ভেঙেছে আর তোমার বিরুদ্ধে লড়তে এসেছে। মুয়াসসার বলে, এরা চুক্তি ও অঙ্গীকার ভঙ্গকারী। আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮:৫৫ থেকে ৮:৫৭ পর্যন্ত একটানা পড়ে, কুফরী করা ও চুক্তি ভাঙা লোকদের এক বিবরণ হিসেবে। নামটা কেবল তাবারীর দেওয়া; বাকিরা চেনান কাজ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Imma, With the Added Nun",
          "bn": "ইম্মা আর বাড়তি নূন"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the grammar: a condition and its answer. The condition is fa-imma tathqafannahum, and the verb carries the doubled nun of emphasis. The Basran grammarians, he reports, say the nun came in as emphasis because ma had come in, joined to in to make imma. The Kufans say the nun, heavy or light, enters with imma in a condition to tell the conditional apart from the imma of choice, the either-or. The answer is fa-sharrid bihim, a command, and the closing clause gives its purpose.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণ দিয়ে: এটি শর্ত আর তার জবাব। শর্তটি ফা ইম্মা তাসকাফান্নাহুম, আর ক্রিয়ার শেষে জোর বোঝানোর দ্বিত্ব নূন। তিনি জানান, বসরার ব্যাকরণবিদদের মতে মা যুক্ত হয়েছে বলেই জোরের জন্য নূন এসেছে; ইন আর মা মিলে হয়েছে ইম্মা। কূফার ব্যাকরণবিদেরা বলেন, শর্তের ইম্মার সঙ্গে ভারী বা হালকা নূন আসে, যাতে শর্ত আর 'হয় এটা, নয় ওটা' অর্থের ইম্মা আলাদা করে চেনা যায়। জবাব হলো ফা শাররিদ বিহিম, একটি আদেশ। আর শেষ বাক্যাংশটি বলে দেয় আদেশের উদ্দেশ্য।"
          },
          {
            "en": "The next verse opens on the same frame: wa-imma takhafanna, with the same imma and the same emphatic nun. Two conditions stand side by side, two different cases, and 8:58 has its own page. Two smaller notes from al-Qurtubi complete the wording. Al-Kisa'i takes man in man khalfahum to mean alladhi, those who: not a question but the people standing behind. And a reading min khalfihim, with kasra on the mim and the fa', is also reported, which reads the word as the preposition min, from, rather than man; al-Qurtubi relays it without naming a reader.",
            "bn": "পরের আয়াত খোলে একই কাঠামোয়: ওয়া ইম্মা তাখাফান্না। সেই একই ইম্মা, একই জোরের নূন। দুটি শর্ত পাশাপাশি দাঁড়িয়ে, দুটি আলাদা পরিস্থিতি নিয়ে। ৮:৫৮ আয়াতের আলোচনা তার নিজের পাতায় আছে। কুরতুবী শব্দগুলো নিয়ে আরও দুটি ছোট কথা যোগ করেন। কিসাঈ মান খালফাহুম-এর মান শব্দকে আল্লাযী অর্থে নেন, অর্থাৎ যারা। এটা প্রশ্নবোধক নয়, বোঝায় পেছনে দাঁড়ানো লোকদের। আর মিন খালফিহিম নামে একটি কিরাআতের কথাও তিনি জানান, মীম ও ফা-তে যের দিয়ে। তাতে শব্দটি মান না হয়ে হয় অব্যয় মিন, অর্থাৎ থেকে। কারী কে, কুরতুবী তা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "To Come Upon, or to Master",
          "bn": "নাগাল পাওয়া, না কাবু করা"
        },
        "p": [
          {
            "en": "Tathqafannahum carries two senses, and al-Qurtubi sets them out. The first: you take them captive and put them in a thiqaf, a binding, or you meet them in a state of weakness in which you have power over them and overcome them. This, he says, is entailed by the wording itself, because of the words in war. Then he reports that some people read it more lightly: you come upon them and meet them. Thaqiftuhu means I found him, and a man called thaqif laqif is quick to find whatever he goes after.",
            "bn": "তাসকাফান্নাহুম শব্দে দুটি অর্থ আছে, কুরতুবী দুটোই সাজিয়ে দেন। প্রথম অর্থ: তুমি তাদের বন্দি করে সিকাফে, অর্থাৎ বাঁধনে আটকাও। অথবা তাদের এমন দুর্বল অবস্থায় পাও, যখন তাদের উপর তোমার ক্ষমতা চলে আর তুমি তাদের কাবু করো। তাঁর মতে শব্দের গঠন থেকেই এ অর্থ আসে, কারণ সঙ্গে আছে 'যুদ্ধে' কথাটি। তারপর তিনি জানান, কিছু লোক অর্থটা হালকা করে পড়েছেন: তুমি তাদের সামনে পড়ে যাও, নাগাল পাও। সাকিফতুহু মানে আমি তাকে পেয়ে গেলাম। আর যে লোক যা খোঁজে তা দ্রুত পেয়ে যায়, তাকে বলা হয় সাকিফ লাকিফ।"
          },
          {
            "en": "He prefers the first reading, and his reason is tied to the verse: the one who merely comes upon an enemy may overcome him, so that scattering by him becomes possible, and may not. An order to scatter by them assumes they are already in hand. He adds the word's root picture. A thiqaf is the tool that holds a spear-shaft firm while it is straightened, and he cites a line of an-Nabigha in which iron bites into a tribe as the thiqaf bites into hard canes.",
            "bn": "কুরতুবী প্রথম অর্থটাকেই অগ্রাধিকার দেন, আর তাঁর যুক্তি আয়াতের সঙ্গেই বাঁধা। শুধু সামনে পড়ে গেলেই শত্রুকে কাবু করা যায় না। কখনো যায়, তখন তাকে দিয়ে অন্যদের ছত্রভঙ্গ করা সম্ভব হয়; কখনো যায় না। 'তাদের দিয়ে ছত্রভঙ্গ করো' আদেশটা ধরে নেয় যে তারা আগেই হাতের মুঠোয়। শব্দের মূল ছবিটাও তিনি দেন। সিকাফ সেই যন্ত্র, যা বর্শার ডাণ্ডা সোজা করার সময় শক্ত করে চেপে ধরে রাখে। এ প্রসঙ্গে তিনি নাবিগার একটি পঙক্তি আনেন, যেখানে লোহা এক গোত্রকে কামড়ে ধরেছে ঠিক যেমন সিকাফ কামড়ে ধরে শক্ত নলখাগড়া।"
          },
          {
            "en": "The others line up behind the first sense or the second. Ibn Kathir: you overcome them and triumph over them in war. At-Tabari: you meet them in war and take them captive. Al-Baghawi's own gloss is the lighter sense, you find them, but he then brings Muqatil: if you overtake them in war and capture them. As-Sa'di keeps find, and makes the war the condition: you find them in a state of fighting, such that they have no covenant or pledge. Ma'arif al-Qur'an renders it to get the upper hand.",
            "bn": "বাকি তাফসীরকারেরা কেউ এক অর্থের দিকে, কেউ অন্যটির দিকে। ইবন কাসীর বলেন: যুদ্ধে তুমি তাদের উপর জয়ী হও, তাদের পরাস্ত করো। তাবারী বলেন: যুদ্ধে তাদের মুখোমুখি হয়ে বন্দি করো। বাগাভীর নিজের ব্যাখ্যা হালকা অর্থটাই, তুমি তাদের পাও। তবে এরপর তিনি মুকাতিলের কথা আনেন: যুদ্ধে যদি তাদের ধরে ফেলো আর বন্দি করো। সা'দী 'পাওয়া' অর্থটা রাখেন, আর যুদ্ধকে বানান শর্ত: তুমি তাদের পাও লড়াইরত অবস্থায়, যখন তাদের সঙ্গে কোনো চুক্তি বা অঙ্গীকার নেই। মাআরিফুল কুরআনের ভাষায় অর্থ হলো তাদের উপর প্রাধান্য পাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Scatter, Warn, Make Them Heard",
          "bn": "ছত্রভঙ্গ, সতর্ক, নাকি জানিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Sharrid is the command, and at-Tabari gives its root first: tashrid is driving away, dispersing and scattering. His gloss follows from it: do to them a deed that scatters those behind them, their like, who have a covenant with you. Al-Qurtubi fills in the usage. Sharradtu Bani Fulan means I uprooted them from their places and drove them until they left; a man left sharid is driven from his homeland and people; and a camel that bolts from its owner is said to sharada. Az-Zajjaj, through al-Qurtubi, reads it as an act of killing by which those behind them are scattered.",
            "bn": "শাররিদ হলো আদেশ, আর তাবারী আগে দেন তার মূল অর্থ: তাশরীদ মানে তাড়িয়ে দেওয়া, ছড়িয়ে দেওয়া, ছিন্নভিন্ন করা। এখান থেকেই তাঁর ব্যাখ্যা: তাদের সঙ্গে এমন আচরণ করো, যা তাদের পেছনের লোকদের ছত্রভঙ্গ করে দেয়, অর্থাৎ তাদেরই মতো যাদের সঙ্গে তোমার চুক্তি আছে। কুরতুবী শব্দের ব্যবহার দেখান। শাররাদতু বানী ফুলান মানে আমি অমুক গোত্রকে তাদের ভিটে থেকে উপড়ে তাড়িয়ে দিয়েছি, যতক্ষণ না তারা জায়গা ছেড়ে চলে গেছে। শারীদ সেই লোক, যাকে দেশ আর পরিবার থেকে তাড়িয়ে দেওয়া হয়েছে। আর উট মালিকের কাছ থেকে ছুটে পালালে বলা হয় শারাদা। কুরতুবীর সূত্রে যাজ্জাজ বলেন: তাদের এমনভাবে হত্যা করো, যাতে পেছনের লোকেরা ছত্রভঙ্গ হয়ে যায়।"
          },
          {
            "en": "The early commentators mostly gloss it with one word, nakkil bihim: make an example of them. At-Tabari carries it from Ibn 'Abbas (RA) by two chains and a third through 'Ata' al-Khurasani, from ad-Dahhak, from as-Suddi and from Ibn Ishaq, and Ibn Jurayj relays the same from 'Abdullah ibn Kathir. Ibn Kathir adds al-Hasan al-Basri and Ibn 'Uyayna to the list and spells out the sense: make their punishment severe and kill them in great numbers, so that other enemies, Arabs and others, fear and take them as a lesson.",
            "bn": "প্রথম যুগের মুফাসসিররা বেশিরভাগ একটি কথায় এর ব্যাখ্যা দেন: নাক্কিল বিহিম, তাদের দৃষ্টান্তমূলক শাস্তি দাও। তাবারী এ কথা আনেন ইবন আব্বাস (রাঃ) থেকে দুটি সনদে, আর তৃতীয় সনদে আতা আল-খুরাসানীর মাধ্যমে। দাহহাক, সুদ্দী আর ইবন ইসহাক থেকেও তিনি একই কথা আনেন। ইবন জুরাইজ একই কথা বর্ণনা করেন আবদুল্লাহ ইবন কাসীর থেকে। ইবন কাসীর এ তালিকায় যোগ করেন হাসান বসরী আর ইবন উয়াইনাকে, আর অর্থটা খুলে বলেন: তাদের কঠোর শাস্তি দাও, আর ব্যাপক হারে হত্যা করো, যাতে আরব হোক বা অনারব, অন্য শত্রুরা ভয় পায় আর তাদের পরিণাম থেকে শিক্ষা নেয়।"
          },
          {
            "en": "Other glosses lean toward the word rather than the blow. Sa'id ibn Jubayr, in at-Tabari, al-Qurtubi and al-Baghawi: warn by them those behind them. Abu 'Ubayd, through al-Qurtubi, says that in the usage of Quraysh sharrid bihim means sammi' bihim, make them heard of. Qatada: admonish by them the people other than them. Ibn Zayd: frighten them by what you do to these. Al-Qurtubi also relays from Ibn Mas'ud (RA) a reading fa-sharridh, with dhal; al-Mahdawi answers that the dhal has no basis unless it stands in for the dal, and that the word is not known in the language.",
            "bn": "অন্য কিছু ব্যাখ্যা আঘাতের চেয়ে বার্তার দিকে বেশি ঝোঁকে। তাবারী, কুরতুবী আর বাগাভীর বর্ণনায় সাঈদ ইবন জুবাইর বলেন: তাদের দিয়ে পেছনের লোকদের সতর্ক করো। কুরতুবীর সূত্রে আবু উবাইদ বলেন, কুরাইশের ভাষায় শাররিদ বিহিম মানে সাম্মি' বিহিম, তাদের কথা সবার কানে পৌঁছে দাও। কাতাদা বলেন: তাদের দিয়ে অন্য মানুষদের উপদেশ দাও। ইবন যায়দ বলেন: এদের সঙ্গে যা করবে, তা দিয়ে ওদের ভয় দেখাও। কুরতুবী ইবন মাসউদ (রাঃ) থেকে যাল দিয়ে ফা শাররিয একটি কিরাআতের কথাও জানান। মাহদাভী এর জবাবে বলেন, দালের বদলি না ধরলে যালের কোনো ভিত্তি নেই, আর ভাষায় এমন শব্দ পরিচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Meant to Take Heed",
          "bn": "সতর্ক হওয়ার কথা কার"
        },
        "p": [
          {
            "en": "La'allahum yadhdhakkarun: that perhaps they will take heed. The pronoun has two possible owners, and al-Qurtubi records both. His first gloss is that they take heed by your word to them. Then, under it is said, he gives the other: the clause goes back to those behind them, because the one who has been killed does not take heed. On that reading the verse means: scatter by them those behind them who act as they acted. As-Sa'di settles the pronoun the same way, writing that they means those behind them.",
            "bn": "লাআল্লাহুম ইয়াযযাক্কারূন: হয়তো তারা সতর্ক হবে। সর্বনামটা দুই দলের যে কারও দিকে ফিরতে পারে, আর কুরতুবী দুটো মতই লিখে রাখেন। তাঁর প্রথম ব্যাখ্যা: তাদের উদ্দেশে তোমার দেওয়া কথা থেকে তারা সতর্ক হবে। তারপর 'বলা হয়' বলে তিনি আনেন অন্য মতটি: কথাটা ফেরে পেছনের লোকদের দিকে, কারণ যে নিহত হয়েছে সে আর সতর্ক হয় না। এ পাঠে আয়াতের অর্থ: তাদের দিয়ে পেছনের সেই লোকদের ছত্রভঙ্গ করো, যারা তাদের মতোই কাজ করে। সা'দীও সর্বনামটা একই দিকে ফেরান, স্পষ্ট লিখে দেন যে 'তারা' মানে পেছনের লোকেরা।"
          },
          {
            "en": "What they are to take heed of is a treaty. At-Tabari: so that they are admonished by what you did to these, and beware of breaking the covenant between you and them, fearing that what came down on these would come down on them if they broke it. As-Suddi, in at-Tabari and Ibn Kathir: perhaps they will beware of breaking faith and so have the same done to them. Al-Baghawi: they take heed and learn, and do not break the covenant. Ibn Ishaq has a different verb in his gloss: that they may understand.",
            "bn": "কী থেকে তারা সতর্ক হবে? চুক্তি ভাঙা থেকে। তাবারী বলেন: এদের সঙ্গে তুমি যা করলে তা থেকে যেন তারা উপদেশ নেয়, আর তোমার সঙ্গে তাদের যে চুক্তি আছে তা ভাঙতে ভয় পায়। ভাঙলে এদের উপর যা নেমেছে, তা তাদের উপরও নামবে, এই আশঙ্কায়। তাবারী ও ইবন কাসীরের বর্ণনায় সুদ্দী বলেন: হয়তো তারা চুক্তি ভাঙতে সাবধান হবে, নইলে তাদের সঙ্গেও একই আচরণ হবে। বাগাভী বলেন: তারা সতর্ক হবে, শিক্ষা নেবে, আর চুক্তি ভাঙবে না। ইবন ইসহাকের ব্যাখ্যায় ক্রিয়াটা ভিন্ন: যাতে তারা বুঝতে পারে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the closing words as a door rather than a threat. By ending on that perhaps they will take heed, it says, a hint is given toward the universal mercy of the Lord of the worlds. The real purpose of the exemplary punishment was not to take revenge or to release personal anger. It was given in their own interest, so that they might review the conditions before them, regain their sense, feel ashamed of what they did and correct themselves. The verse ends on a hope, la'alla, and not on a sentence.",
            "bn": "মাআরিফুল কুরআন শেষ কথাগুলোকে হুমকির চেয়ে খোলা দরজা হিসেবেই বেশি পড়ে। এর ভাষ্য, 'হয়তো তারা সতর্ক হবে' দিয়ে শেষ করে আয়াতটি রাব্বুল আলামীনের সর্বব্যাপী রহমতের দিকে ইঙ্গিত দিয়েছে। দৃষ্টান্তমূলক শাস্তির আসল উদ্দেশ্য প্রতিশোধ নেওয়া বা ব্যক্তিগত রাগ মেটানো ছিল না। ছিল তাদেরই কল্যাণে, যাতে তারা সামনের অবস্থাটা আবার ভেবে দেখে, হুঁশ ফিরে পায়, নিজেদের কাজে লজ্জিত হয় আর নিজেদের শুধরে নেয়। আয়াত শেষ হয় লাআল্লা দিয়ে, একটি আশায়, কোনো রায়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bounded by the Words In War",
          "bn": "'যুদ্ধে' শব্দের বাঁধন"
        },
        "p": [
          {
            "en": "As-Sa'di opens by tying the verse to the one before it. Removing such people and putting an end to them is what is required, he writes, so that their disease does not spread to others, and that is why the verse says if you find them in war. He then draws a general benefit from it. Punishments and the prescribed penalties attached to sins are a cause of restraint for those who have not committed them, and a check on the one who did, so that he does not return to it.",
            "bn": "সা'দী শুরুতেই আয়াতটিকে আগের আয়াতের সঙ্গে বাঁধেন। তাঁর ভাষায়, এমন লোকদের সরিয়ে দেওয়া আর নিশ্চিহ্ন করাই তখন অনিবার্য, যাতে তাদের রোগ অন্যদের মধ্যে ছড়িয়ে না পড়ে। এ কারণেই আয়াত বলে, যুদ্ধে যদি তাদের পাও। এরপর তিনি এখান থেকে একটি সাধারণ উপকারের কথা বের করেন। গুনাহের জন্য নির্ধারিত শাস্তি ও হদ, যারা সে গুনাহ করেনি তাদের জন্য বিরত থাকার কারণ হয়। আর যে করেছে, তার জন্যও তা বাধা, যাতে সে আবার সেদিকে না ফেরে।"
          },
          {
            "en": "His second point is a limit, drawn from two words of the verse. The restriction of this punishment to war, he says, shows that a disbeliever, even one much given to treachery and quick to betray, may not be betrayed or punished if he has been given a covenant. The verse does not open the way to striking anyone whose pledge still stands; it assumes the pledge is already gone and the war has come. No tafsir consulted for this verse attaches a hadith to it.",
            "bn": "তাঁর দ্বিতীয় কথাটি একটি সীমা, যা তিনি টানেন আয়াতের দুটি শব্দ থেকে। তিনি বলেন, শাস্তিটাকে যুদ্ধের সঙ্গে বেঁধে দেওয়া থেকে বোঝা যায়: কোনো কাফির যত বড় বিশ্বাসঘাতকই হোক, যত দ্রুতই প্রতারণা করুক, তাকে একবার চুক্তি দেওয়া হলে তার সঙ্গে বিশ্বাসঘাতকতা করা বা তাকে শাস্তি দেওয়া জায়েজ নয়। যার অঙ্গীকার এখনো বহাল, তাকে আঘাত করার কোনো পথ এ আয়াত খোলে না। আয়াত ধরে নেয়, অঙ্গীকার আগেই শেষ হয়ে গেছে আর যুদ্ধ শুরু হয়ে গেছে। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: an order given to the Prophet ﷺ for his wars with people who had made covenants with him and broken them, as the commentators frame it, and at-Tabari names the people he understood it to mean. It licenses nothing against any living person or community, and it hands no reader a warrant to punish anyone. This article makes no present-day political or military application of it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: তাফসীরকারদের ব্যাখ্যায়, নবী ﷺ-কে দেওয়া একটি নির্দেশ, সেসব লোকের সঙ্গে তাঁর যুদ্ধের জন্য যারা তাঁর সঙ্গে চুক্তি করে তা ভেঙেছিল। তাবারী তাদের নামও বলেছেন, যাদের তিনি এখানে উদ্দেশ্য মনে করেছেন। আজকের কোনো ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে শাস্তি দেওয়ার অধিকারও কোনো পাঠকের হাতে তুলে দেয় না। এ লেখা আয়াতটির কোনো সমকালীন রাজনৈতিক বা সামরিক প্রয়োগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Others Besides Them, and Peace",
          "bn": "তারা ছাড়া অন্যরা, আর সন্ধি"
        },
        "p": [
          {
            "en": "The verse reaches forward into its passage. When Ibn Zayd glosses it as frighten them by what you do to these, at-Tabari reports that he recited, alongside it, the words of 8:60: and others besides them whom you do not know, whom Allah knows. So for Ibn Zayd the people behind are not only the ones already visible. That verse has its own place in this series, and only the link is noted here. In between, 8:59 tells those who disbelieve not to think they have escaped.",
            "bn": "আয়াতটি সামনের আয়াতগুলোর দিকেও হাত বাড়ায়। ইবন যায়দ যখন এর ব্যাখ্যা দেন, এদের সঙ্গে যা করবে তা দিয়ে ওদের ভয় দেখাও, তাবারী জানান, তিনি এর সঙ্গে ৮:৬০ আয়াতের কথাগুলো তিলাওয়াত করেছিলেন: আর তারা ছাড়া অন্যদেরও, যাদের তোমরা জানো না, আল্লাহ তাদের জানেন। অর্থাৎ ইবন যায়দের কাছে পেছনের লোকেরা শুধু চোখের সামনে থাকা লোকেরাই নয়। সে আয়াতের আলোচনা এ ধারাবাহিকে আলাদা জায়গায় আসবে, এখানে শুধু সংযোগটুকু দেখানো হলো। মাঝখানে ৮:৫৯ কাফিরদের বলে, তারা যেন না ভাবে যে তারা নাগালের বাইরে চলে গেছে।"
          },
          {
            "en": "The same passage does not leave the subject at force. 8:58 turns to a pact still standing and how it may be ended, and 8:61 follows with the other half: if they incline to peace, then incline to it, and rely upon Allah. Read in order, the verses set a war order for a covenant already broken, a rule for a covenant in doubt, and a command to accept peace when it is offered. A reader who quotes this verse alone has quoted a third of the passage.",
            "bn": "একই অংশ বিষয়টাকে শক্তি প্রয়োগে থামিয়ে রাখে না। ৮:৫৮ আয়াত আসে এমন চুক্তির কথায়, যা এখনো বহাল, আর কীভাবে তা শেষ করা যায়। তারপর ৮:৬১ আনে বাকি অর্ধেক: তারা যদি সন্ধির দিকে ঝোঁকে, তুমিও তার দিকে ঝোঁকো, আর আল্লাহর উপর ভরসা রাখো। পরপর পড়লে দেখা যায়: যে চুক্তি ভেঙে গেছে তার জন্য যুদ্ধের নির্দেশ, যে চুক্তি নিয়ে সন্দেহ তার জন্য একটি বিধান, আর সন্ধির প্রস্তাব এলে তা গ্রহণের আদেশ। যে শুধু এ আয়াতটুকু উদ্ধৃত করে, সে গোটা অংশের তিন ভাগের এক ভাগ উদ্ধৃত করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Among Those Behind",
          "bn": "পেছনের সারিতে দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The order was not given to the reader; it was given to the Prophet ﷺ. What does reach the reader is the purpose clause. The ones meant to take heed were those behind, who watched and had not yet acted. Every reader of this surah stands there, after 8:52 and 8:54 have shown where denial led Pharaoh's people. As-Sa'di's general point applies: a consequence is meant first for those who have not yet earned it.",
            "bn": "নির্দেশটি পাঠককে দেওয়া হয়নি, দেওয়া হয়েছিল নবী ﷺ-কে। পাঠকের কাছে যা পৌঁছায়, তা উদ্দেশ্যের বাক্যটুকু। সতর্ক হওয়ার কথা ছিল পেছনের লোকদের, যারা দেখছিল আর তখনো কিছু করে বসেনি। এ সূরার প্রত্যেক পাঠক সেখানেই দাঁড়িয়ে, ৮:৫২ আর ৮:৫৪ দেখিয়ে দেওয়ার পর যে অস্বীকার ফিরআউনের লোকজনকে কোথায় নিয়ে গেছে। সা'দীর সাধারণ কথাটি এখানে খাটে: পরিণাম সবার আগে তাদের জন্য শিক্ষা, যারা এখনো তা অর্জন করেনি।"
          },
          {
            "en": "So the honest use of this verse is inward. Which promise have I broken more than once, telling myself each time it was the last? Whose end have I watched and still not changed? Ma'arif's reading points the same way: the closing words are mercy, a chance to reconsider before reconsidering is too late. The lesson is cheapest when someone else has paid for it.",
            "bn": "তাই এ আয়াতের সৎ ব্যবহার নিজের ভেতরের দিকে। কোন ওয়াদা আমি একাধিকবার ভেঙেছি, আর প্রতিবার নিজেকে বলেছি এই শেষ? কার পরিণাম দেখেও আমি বদলাইনি? মাআরিফুল কুরআনের পাঠও একই দিকে ইঙ্গিত করে: শেষ কথাগুলো রহমত, ভেবে দেখার সুযোগ, সময় ফুরিয়ে যাওয়ার আগেই। শিক্ষা সবচেয়ে সস্তায় মেলে, যখন তার দাম অন্য কেউ দিয়ে গেছে।"
          }
        ]
      }
    ]
  },
  "8:58": {
    "sections": [
      {
        "h": {
          "en": "A Rule for the Next Time",
          "bn": "পরের বারের জন্য নিয়ম"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and by this point the surah has moved from reviewing a battle to legislating. 8:56 described people who break their pledge every time one is made, 8:57 gave a ruling for war, and our verse turns to a case that has not happened yet: a pact still standing, and a fear that it is about to be broken. 8:59 and 8:60 continue forward, with the warning that no one escapes and the command to prepare, so the verse sits inside a stretch of instructions rather than a story.",
            "bn": "সূরা আনফাল মাদানী, আর এ জায়গায় এসে সূরাটি যুদ্ধের পর্যালোচনা থেকে সরে গিয়ে বিধান দেওয়ায় ঢুকে পড়েছে। ৮:৫৬ আয়াত বর্ণনা করেছে সেই লোকদের যারা প্রতিবার চুক্তি করে প্রতিবারই ভাঙে, ৮:৫৭ আয়াত দিয়েছে যুদ্ধের একটি বিধান, আর আমাদের আয়াত ফেরে এমন এক অবস্থার দিকে যা এখনো ঘটেনি: চুক্তি এখনো টিকে আছে, আর আশঙ্কা এই যে সেটা ভাঙতে যাচ্ছে। ৮:৫৯ আর ৮:৬০ আয়াত সামনে এগোয়, কেউ পালাতে পারবে না সেই হুঁশিয়ারি আর প্রস্তুতি নেওয়ার হুকুম নিয়ে। অর্থাৎ আয়াতটি বসে আছে নির্দেশের এক ধারার ভেতরে, কোনো কাহিনির ভেতরে নয়।"
          },
          {
            "en": "There is a genuine disagreement about whether the verse looks back or forward. Al-Qurtubi reports that it came down about Banu Qurayza and Banu an-Nadir, and notes that at-Tabari relates that from Mujahid. Ibn Atiyyah reads the wording against that: what appears from the words of the Quran is that the matter of Banu Qurayza ended at 8:57, and that Allah then began, in this verse, His command about what to do in future with one whose treachery is feared. His reason is exact: Qurayza were not in the category of those whose treachery is feared, because their treachery was open and well known.",
            "bn": "আয়াতটি পিছনে তাকায় নাকি সামনে, তা নিয়ে আসল মতভেদ আছে। কুরতুবী জানান, এটি নেমেছে বানূ কুরাইযা আর বানূ নাযীর সম্পর্কে, আর লিখে রাখেন যে তাবারী এ কথা মুজাহিদ থেকে বর্ণনা করেন। ইবনু আতিয়্যা শব্দ ধরে এর বিপরীত পড়েন: কুরআনের শব্দ থেকে যা বোঝা যায় তা হলো বানূ কুরাইযার বিষয়টি ৮:৫৭ আয়াতেই শেষ হয়েছে, আর এরপর আল্লাহ এ আয়াতে শুরু করেছেন তাঁর সেই হুকুম, ভবিষ্যতে যার কাছ থেকে খিয়ানতের আশঙ্কা হয় তার সঙ্গে কী করতে হবে। তাঁর কারণটা নিখুঁত: কুরাইযা তাদের দলে পড়ত না যাদের খিয়ানতের আশঙ্কা করা হয়, কারণ তাদের খিয়ানত ছিল খোলা আর সবার জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "To Throw It Back",
          "bn": "ছুঁড়ে ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Nabdh, al-Qurtubi says, is throwing and rejecting: not a negotiation and not a lapse, but an act. What is thrown is the pact itself, and as-Sa'di supplies the sentence that goes with the act, that you inform them there is no covenant between you and them. The verb is addressed to one person, and at-Tabari treats the addressee as the one who holds the authority to make war at all, saying the duty falls on the imam of the Muslims when the signs appear.",
            "bn": "কুরতুবী বলেন, নাবয মানে ছুঁড়ে ফেলা আর প্রত্যাখ্যান করা। এটা দরকষাকষি নয়, আপনা-আপনি ফুরিয়ে যাওয়াও নয়; এটা একটা কাজ। যা ছুঁড়ে ফেলা হয়, তা চুক্তিটাই; আর এ কাজের সঙ্গে যে কথাটা বলতে হয়, তা দেন সা'দী: তাদের জানিয়ে দেবে যে তোমার আর তাদের মধ্যে আর কোনো চুক্তি নেই। ক্রিয়াটি একজনকে বলা, আর তাবারী ধরে নেন, সেই একজন হলেন তিনি, যাঁর হাতে যুদ্ধের সিদ্ধান্ত নেওয়ার অধিকার আছে। তিনি বলেন, আলামত দেখা দিলে এ দায়িত্ব বর্তায় মুসলিমদের ইমামের উপর।"
          },
          {
            "en": "The two words that decide the verse are ala sawa. At-Tabari glosses them: until your knowledge and their knowledge are equal that each party is at war with the other and not at peace. He adds the practical consequence, that they may take up their weapons, and you are clear of treachery. Al-Azhari puts it as a prohibition first: do not fall upon them ahead of the breach, until you cast to them that you have broken the agreement, so that they are equal in knowing it; then act. An-Nahhas calls the verse's brevity beside the abundance of its meanings one of the miraculous things in the Quran.",
            "bn": "পুরো আয়াতের ফয়সালা করে দুটি শব্দ: আলা সাওয়া। তাবারী এর ব্যাখ্যা দেন: যতক্ষণ না এ ব্যাপারে তোমার জানা আর তাদের জানা সমান হয় যে দুই পক্ষ এখন পরস্পরের সঙ্গে যুদ্ধে আছে, শান্তিতে নেই। এর বাস্তব ফলটাও তিনি যোগ করেন: তারা যেন নিজেদের অস্ত্র তুলে নিতে পারে, আর তুমি খিয়ানতের দায় থেকে মুক্ত থাক। আযহারী কথাটা প্রথমে নিষেধ হিসেবে বলেন: চুক্তি ভাঙার আগেই তাদের উপর ঝাঁপিয়ে পড়ো না; আগে তাদের দিকে ছুঁড়ে দাও যে তুমি চুক্তি ভেঙে দিয়েছ, যাতে এ খবর জানায় দুই পক্ষ সমান হয়; তারপর যা করার কর। নাহহাস বলেন, এত সংক্ষিপ্ত একটি আয়াতে এত অর্থের প্রাচুর্য কুরআনের মুজিযাগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Is Not a Guess",
          "bn": "যে আশঙ্কা নিছক অনুমান নয়"
        },
        "p": [
          {
            "en": "Both at-Tabari and al-Qurtubi raise the same objection before a reader can: how can a covenant be undone on fear, when fear is supposition and not certainty? At-Tabari answers that the verse does not mean a suspicion at all. Its sense is that when the signs of treachery have appeared from your enemy and you fear they will fall upon you, then you throw back the keys of peace and announce war. The trigger is evidence that has surfaced, not a feeling that has been entertained.",
            "bn": "পাঠক প্রশ্নটা তোলার আগেই তাবারী আর কুরতুবী দুজনেই একই আপত্তি তোলেন: শুধু আশঙ্কার ভিত্তিতে চুক্তি ভেঙে দেওয়া যায় কীভাবে, আশঙ্কা তো অনুমান, নিশ্চিত জ্ঞান নয়? তাবারী জবাব দেন, আয়াত মোটেই সন্দেহের কথা বলছে না। এর অর্থ হলো: শত্রুর দিক থেকে খিয়ানতের আলামত যখন দেখা দিয়েছে, আর তুমি ভয় পাচ্ছ তারা তোমার উপর ঝাঁপিয়ে পড়বে, তখন তুমি শান্তির চাবি ফিরিয়ে দাও আর যুদ্ধের ঘোষণা দাও। পদক্ষেপের ভিত্তি হলো সামনে চলে আসা প্রমাণ, মনে পুষে রাখা কোনো অনুভূতি নয়।"
          },
          {
            "en": "Al-Qurtubi hands the same question to Ibn al-Arabi, who gives two answers. The first is linguistic: fear sometimes carries the sense of certainty, as hoping sometimes carries the sense of knowing, and he cites 71:13 for it, where the app renders the clause by its sense rather than by the verb. The second is legal: once the effects of treachery appear and its evidence is established, throwing the pact back becomes obligatory, lest holding on to it lead to ruin. He then notes the other end of the scale, that where treachery is already certain there is no need to throw the pact back at all.",
            "bn": "কুরতুবী একই প্রশ্ন তুলে দেন ইবনুল আরাবীর হাতে, আর তিনি দুটি জবাব দেন। প্রথমটি ভাষার: আশঙ্কা কখনো নিশ্চিত জ্ঞানের অর্থ বহন করে, যেমন আশা করা কখনো জানার অর্থ বহন করে; আর এর জন্য তিনি ৭১:১৩ আয়াত দেখান, যেখানে অ্যাপ অংশটি আনে ক্রিয়াটি ধরে নয়, অর্থ ধরে। দ্বিতীয়টি বিধানের: খিয়ানতের ছাপ দেখা দিয়ে তার দলিল প্রতিষ্ঠিত হয়ে গেলে চুক্তি ফিরিয়ে দেওয়া ওয়াজিব হয়ে যায়, যাতে সেটা ধরে বসে থাকা ধ্বংসে না নিয়ে যায়। এরপর তিনি অন্য প্রান্তটাও বলেন, যেখানে খিয়ানত ইতিমধ্যেই নিশ্চিত, সেখানে চুক্তি ফিরিয়ে দেওয়ার কোনো দরকারই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Tighten the Knot",
          "bn": "গিঁট শক্ত করা চলবে না"
        },
        "p": [
          {
            "en": "Here the commentators do attach a narration, and Ibn Kathir brings it with its scene. Mu'awiyah was leading an army in Roman territory while a treaty was still in force, and he wanted to move closer so that he could invade the moment it expired. An old man riding alongside called out, Allahu akbar, Allahu akbar, keep faith and do not betray. He then reported the words of the Messenger of Allah ﷺ: whoever has a pact with a people, let him not loosen a knot of it nor tie it tighter until its term has run out, or throw it back to them on equal terms.",
            "bn": "এখানে মুফাসসিরগণ সত্যিই একটি বর্ণনা জুড়ে দেন, আর ইবনু কাসীর সেটি আনেন ঘটনাসহ। মুআবিয়া রোমান এলাকায় এক বাহিনীর নেতৃত্বে ছিলেন, আর তখনো চুক্তি বহাল; তিনি চাইলেন আরও কাছে গিয়ে অবস্থান নিতে, যাতে চুক্তির সময় শেষ হওয়ার মুহূর্তেই আক্রমণ করতে পারেন। পাশে বাহনে চড়া এক বৃদ্ধ ডেকে উঠলেন, আল্লাহু আকবার, আল্লাহু আকবার, চুক্তি রক্ষা কর, খিয়ানত করো না। তারপর তিনি শোনালেন রাসূলুল্লাহর ﷺ কথা: যার সঙ্গে কোনো জাতির চুক্তি আছে, সে যেন সেটার কোনো গিঁট আলগাও না করে, আঁটোও না করে, যতক্ষণ না সেটার সময় শেষ হয়, অথবা সমান সমান অবস্থায় সেটা তাদের দিকে ছুঁড়ে দেয়।"
          },
          {
            "en": "Ibn Kathir names the speaker as the Companion Amr ibn Abasah (RA) and reports that Mu'awiyah withdrew when he heard it. Jami at-Tirmidhi 1580 preserves the same hadith through Sulaym ibn Amir, and at-Tirmidhi's own grading of it is hasan sahih. The phrase Ibn Kathir draws out of it before quoting is worth keeping: this even includes treachery against the disbelievers. The prohibition is not a courtesy extended to allies; it is owed to whoever holds a pact.",
            "bn": "ইবনু কাসীর জানান, যিনি কথাটা বলেছিলেন তিনি সাহাবী আমর ইবনু আবাসা (রাঃ), আর তা শুনে মুআবিয়া ফিরে গিয়েছিলেন। জামি আত-তিরমিযীর ১৫৮০ নম্বরে একই হাদিস আছে সুলাইম ইবনু আমিরের সূত্রে, আর তিরমিযী নিজে এর মান বলেছেন হাসান সহীহ। উদ্ধৃতির আগে ইবনু কাসীর এ থেকে যে কথাটা বের করে আনেন, তা মনে রাখার মতো: কাফিরদের সঙ্গে খিয়ানতও এর মধ্যে পড়ে। নিষেধটা কেবল মিত্রদের প্রতি সৌজন্য নয়; যার সঙ্গেই চুক্তি আছে, তার প্রতিই এটা পাওনা।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Reads Both Ends",
          "bn": "সা'দী দুই প্রান্তই পড়েন"
        },
        "p": [
          {
            "en": "As-Sa'di states the prohibition inside the permission, and it is the sharpest line on the verse: it is not lawful for you to betray them, nor to strive in anything the covenant forbade, until you inform them of that. So the window between deciding and announcing is closed. A man who has resolved to end a pact is still bound by every clause of it until the other side has been told, which is the only way the words on equal terms can mean anything.",
            "bn": "সা'দী অনুমতির ভেতরেই নিষেধটা বসিয়ে দেন, আর এ আয়াত নিয়ে ওটাই সবচেয়ে ধারালো কথা: তাদের সঙ্গে খিয়ানত করা তোমার জন্য হালাল নয়, চুক্তিতে যা নিষেধ ছিল তার কোনো কিছুতে হাত দেওয়াও হালাল নয়, যতক্ষণ না তুমি তাদের সেটা জানিয়ে দাও। অর্থাৎ সিদ্ধান্ত নেওয়া আর ঘোষণা দেওয়ার মাঝখানে কোনো ফাঁক রাখা হয়নি। কেউ চুক্তি শেষ করার সিদ্ধান্ত নিয়ে ফেললেও, অন্য পক্ষকে জানানোর আগ পর্যন্ত চুক্তির প্রতিটি শর্তে সে বাঁধা। কেবল তাহলেই সমান সমান কথাটার কোনো মানে থাকে।"
          },
          {
            "en": "He then reads the verse from both ends. Where treachery is not merely feared but verified, he says, there is no need to throw the pact back, because the man did not fear it, he knew it, and because on equal terms has nothing left to accomplish when the breach is known to everyone. And the converse: where no treachery is feared, because nothing has appeared to indicate it, throwing the pact back is not permitted at all, and fulfilling it to the end of its term is obligatory. The verse turns out to protect the pact more often than it dissolves it.",
            "bn": "এরপর তিনি আয়াতটি দুই প্রান্ত থেকেই পড়েন। যেখানে খিয়ানত কেবল আশঙ্কা নয়, প্রমাণিত, সেখানে চুক্তি ফিরিয়ে দেওয়ার দরকার নেই, তিনি বলেন, কারণ লোকটি সেটা আশঙ্কা করেনি, জেনে গেছে; আর ভাঙাটা যখন সবারই জানা, তখন সমান সমান কথাটার আর কিছু করার থাকে না। আর উল্টো দিকটা: যেখানে খিয়ানতের কোনো আশঙ্কা নেই, কারণ তা বোঝানোর মতো কিছুই দেখা যায়নি, সেখানে চুক্তি ফিরিয়ে দেওয়া একেবারেই জায়েজ নয়, আর সময় শেষ হওয়া পর্যন্ত সেটা পূর্ণ করা ওয়াজিব। দেখা যাচ্ছে, আয়াতটি চুক্তি ভাঙার চেয়ে চুক্তি রক্ষা করে বেশিবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses About Keeping a Pact",
          "bn": "চুক্তি রক্ষা নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "5:1 opens its surah with the shortest form of the command, fulfil the contracts. 17:34 adds the reason a believer cannot treat one as private business: fulfil every commitment, for the commitment is ever that about which one will be questioned. 16:91 closes the gap this verse is worried about, telling those who have taken a covenant of Allah not to break oaths after confirming them, while they have made Allah a witness over themselves.",
            "bn": "৫:১ আয়াত নিজের সূরার শুরুতেই হুকুমটির সবচেয়ে ছোট রূপ রাখে, চুক্তিগুলো পূর্ণ কর। ১৭:৩৪ আয়াত যোগ করে সেই কারণ, যার জন্য মু'মিন চুক্তিকে নিজের একলার ব্যাপার ভাবতে পারে না: প্রতিটি ওয়াদা পূর্ণ কর, কারণ ওয়াদা নিয়ে অবশ্যই জিজ্ঞেস করা হবে। ১৬:৯১ আয়াত বন্ধ করে দেয় সেই ফাঁকটা, যা নিয়ে আমাদের আয়াত চিন্তিত; সেখানে আল্লাহর অঙ্গীকার নেওয়া লোকদের বলা হচ্ছে, পাকা করার পর কসম ভেঙে ফেলো না, যখন তোমরা আল্লাহকেই নিজেদের উপর সাক্ষী রেখেছ।"
          },
          {
            "en": "9:4 is the closest of them in subject, because it handles the same situation from the other side: those of the polytheists who had not been deficient toward you in anything nor supported anyone against you, complete for them their treaty to its term. Read with our verse the pair covers both cases a state can be in. Where nothing has appeared, the pact runs to its end; where signs have appeared, it is ended openly and on the record. Neither case leaves room for a quiet advantage.",
            "bn": "বিষয়ের দিক থেকে এদের মধ্যে সবচেয়ে কাছের ৯:৪ আয়াত, কারণ ওটি একই অবস্থাকে সামলায় অন্য দিক থেকে: মুশরিকদের মধ্যে যারা তোমাদের প্রতি কোনো ত্রুটি করেনি আর তোমাদের বিরুদ্ধে কাউকে সাহায্যও করেনি, তাদের চুক্তি তাদের জন্য সময় শেষ হওয়া পর্যন্ত পূর্ণ কর। আমাদের আয়াতের সঙ্গে পড়লে এ জোড়াটি দুটো অবস্থাই ঢেকে দেয়। যেখানে কিছুই দেখা যায়নি, সেখানে চুক্তি চলে শেষ পর্যন্ত; যেখানে আলামত দেখা গেছে, সেখানে সেটা শেষ হয় খোলাখুলি আর জানিয়ে। কোনো অবস্থাতেই চুপচাপ সুবিধা নেওয়ার জায়গা থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Ruling This Is",
          "bn": "এ বিধান কার"
        },
        "p": [
          {
            "en": "One boundary has to be drawn before the verse is taken home. At-Tabari reads it as an instruction to the one who has authority to make war, and says in so many words that the duty falls upon the imam of the Muslims when such signs appear from a people who have a truce. That is a matter of state, decided by those who carry that responsibility, and this article makes no application of it to any present situation or to anyone's private judgement about a community.",
            "bn": "আয়াতটি নিজের জীবনে টেনে নেওয়ার আগে একটা সীমারেখা টানা দরকার। তাবারী এটিকে পড়েন যুদ্ধের সিদ্ধান্ত নেওয়ার অধিকার যাঁর হাতে, তাঁর প্রতি নির্দেশ হিসেবে; আর স্পষ্ট ভাষায় বলেন, সন্ধিতে থাকা কোনো জাতির কাছ থেকে এমন আলামত দেখা দিলে এ দায়িত্ব বর্তায় মুসলিমদের ইমামের উপর। এটা রাষ্ট্রের বিষয়; যাঁদের কাঁধে সে দায়িত্ব, তাঁরাই এর ফয়সালা করেন। এ লেখা এটিকে বর্তমানের কোনো পরিস্থিতিতে প্রয়োগ করছে না, কোনো জনগোষ্ঠী নিয়ে কারও ব্যক্তিগত বিচারের ভিত্তিও বানাচ্ছে না।"
          },
          {
            "en": "What does transfer is the ethic the ruling is built on, and it transfers exactly because the ruling is so demanding at the level where lives are at stake. If a state may not gain a single step of advantage from a pact it has decided to end, a man may not either. The ordinary version of this verse is the agreement someone has stopped honouring inwardly while the other party still plans around it: a partner, an employer, a landlord, a spouse. The verse does not forbid ending it. It forbids ending it in private.",
            "bn": "তবে বিধানটি যে নীতির উপর দাঁড়িয়ে আছে, সেটা ঠিকই আমাদের জীবনে আসে; আর আসে ঠিক এ কারণেই যে, যেখানে জীবন-মরণের প্রশ্ন, সেখানেও বিধানটা এত কড়া। কোনো রাষ্ট্র যদি শেষ করার সিদ্ধান্ত নেওয়া চুক্তি থেকে এক কদমও বাড়তি সুবিধা নিতে না পারে, তবে কোনো ব্যক্তিও পারে না। এ আয়াতের রোজকার চেহারা হলো এমন চুক্তি, যা কেউ মনে মনে আর মানছে না, অথচ অন্য পক্ষ এখনো সেটার ভরসায় পরিকল্পনা করছে: ব্যবসার অংশীদার, মালিক, বাড়িওয়ালা, কিংবা জীবনসঙ্গী। আয়াত সেটা শেষ করতে নিষেধ করে না। নিষেধ করে গোপনে শেষ করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Kept Honest",
          "bn": "সৎ থাকার তাওফীক চাওয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication; it gives a reason, that Allah does not love the treacherous, and as-Sa'di sharpens it into a rule of practice: there must be a clear act that clears you of treachery. The standard the Quran sets next to it is 17:34, that a commitment is a thing one will be questioned about, which turns every arrangement into something with a witness. A believer who wants a prayer for this is asking to be kept on the side the verse says Allah loves.",
            "bn": "আয়াতে কোনো দোয়া নেই; আছে একটি কারণ: আল্লাহ খিয়ানতকারীদের পছন্দ করেন না। সা'দী সেটাকে আরও শাণিত করে আমলের নিয়ম বানান: এমন একটি স্পষ্ট কাজ থাকতেই হবে, যা তোমাকে খিয়ানতের দায় থেকে মুক্ত করে। এর পাশে কুরআন যে মাপকাঠি রাখে তা ১৭:৩৪ আয়াত: ওয়াদা এমন জিনিস, যা নিয়ে জিজ্ঞেস করা হবে। ফলে প্রতিটি লেনদেন আর বোঝাপড়ার একজন সাক্ষী থাকে। এ নিয়ে যে মু'মিন দোয়া করতে চান, তিনি আসলে চাইছেন, আয়াত যে দিকটাকে আল্লাহর প্রিয় বলে, তাঁকে যেন সেই দিকেই রাখা হয়।"
          },
          {
            "en": "A sentence in the verse's own vocabulary can be said and claimed as no more than that: O Allah, do not make me one of the treacherous, and if I must end something, let me end it out in the open where the other side can see it as clearly as I do. That is assembled from this verse and from as-Sa'di's gloss on it. It is not a Sunnah du'a, and the hadith quoted above is a command rather than a prayer, so it should be carried as a rule and not recited as one.",
            "bn": "আয়াতের নিজের শব্দে একটা বাক্য বলা যায়, আর এর বেশি দাবি না করেই: হে আল্লাহ, আমাকে খিয়ানতকারীদের একজন বানাবেন না; আর কিছু যদি শেষ করতেই হয়, তবে সেটা খোলা জায়গায় শেষ করার তাওফীক দিন, যেখানে অন্য পক্ষ সেটা আমার মতোই পরিষ্কার দেখতে পায়। এটি এ আয়াত আর এর উপর সা'দীর ব্যাখ্যা জুড়ে বানানো। এটি সুন্নাহর দোয়া নয়, আর উপরে তোলা হাদিসটি দোয়া নয়, হুকুম; কাজেই সেটাকে নিয়ম হিসেবে বহন করতে হবে, দোয়া হিসেবে পড়তে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Agreements",
          "bn": "নিজের চুক্তি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Is there an agreement I have privately stopped honouring without telling the other side that I have stopped? The verse levels knowledge before anything is done, so where am I acting on information the other party does not know I have? And when I decide to end something, do I announce it, or do I let it lapse in silence and call the silence kindness?",
            "bn": "এমন কোনো চুক্তি কি আছে, যা আমি মনে মনে আর মানছি না, অথচ অন্য পক্ষকে জানাইনি? আয়াত কিছু করার আগেই দুই পক্ষের জানাকে সমান করে দেয়; তাহলে কোথায় আমি এমন খবরের ভিত্তিতে চলছি, যা আমার কাছে আছে বলে অন্য পক্ষ জানেই না? আর কিছু শেষ করার সিদ্ধান্ত নিলে আমি কি তা জানিয়ে দিই, নাকি নীরবে ফুরিয়ে যেতে দিই আর সেই নীরবতাকে ভদ্রতা বলে চালাই?"
          },
          {
            "en": "Two that cost more. The reason the verse gives is that Allah does not love the treacherous: which of my current arrangements would look treacherous if the other side could see all of it at once? And if I suspect somebody is about to betray me, is my first move to protect myself quietly, or to say plainly what I fear and where the two of us now stand?",
            "bn": "আরও দুটি, যেগুলোর দাম আরও বেশি। আয়াত কারণ হিসেবে বলে, আল্লাহ খিয়ানতকারীদের পছন্দ করেন না: অন্য পক্ষ যদি একসঙ্গে পুরোটা দেখতে পেত, আমার এখনকার কোন বন্দোবস্তটা খিয়ানতের মতো দেখাত? আর কেউ আমার সঙ্গে বিশ্বাসঘাতকতা করতে যাচ্ছে বলে সন্দেহ হলে আমার প্রথম পদক্ষেপ কী হয়: চুপচাপ নিজেকে বাঁচানো, নাকি সোজাসুজি বলে দেওয়া, আমি কী আশঙ্কা করছি আর আমরা দুজন এখন কোথায় দাঁড়িয়ে?"
          }
        ]
      }
    ]
  },
  "8:60": {
    "sections": [
      {
        "h": {
          "en": "Ready Before the Need",
          "bn": "প্রয়োজনের আগেই তৈরি"
        },
        "p": [
          {
            "en": "Wa-a'iddu lahum ma-stata'tum: and make ready for them whatever you are able. The verse follows 8:59, which tells those who disbelieve not to imagine they have got away. At-Tabari takes lahum to mean the people just described, disbelievers who had a pact with the believers and whose treachery was feared; the ruling on that fear belongs to 8:58. Al-Baghawi defines i'dad as taking a thing in hand for the time it will be needed.",
            "bn": "ওয়া আইদ্দূ লাহুম মাসতাতা'তুম: আর তাদের জন্য যতটুকু পারো প্রস্তুত রাখো। আয়াতটি এসেছে ৮:৫৯-এর পরে, যেখানে কাফিরদের বলা হয়েছে, তারা যেন না ভাবে যে পার পেয়ে গেছে। তাবারীর মতে লাহুম বলতে একটু আগে বর্ণিত লোকদের বোঝানো হয়েছে: যে কাফিরদের সঙ্গে মুমিনদের চুক্তি ছিল আর যাদের বিশ্বাসঘাতকতার আশঙ্কা ছিল। সেই আশঙ্কার বিধান ৮:৫৮-এর বিষয়। বাগাভীর সংজ্ঞায় ই'দাদ মানে দরকারের সময়ের জন্য কোনো জিনিস আগে থেকে হাতে নিয়ে রাখা।"
          },
          {
            "en": "Al-Qurtubi starts from the question the command raises. Had Allah willed, He could have routed the enemy with a word, with spittle in their faces or a handful of dust, as the Messenger ﷺ had done; but He willed to test some people by means of others. So the order to prepare comes, as he puts it, after taqwa has been set first. Whatever you set aside, good for a friend or harm for an enemy, he counts as your provision.",
            "bn": "কুরতুবী শুরু করেন এ হুকুম যে প্রশ্ন জাগায় তা দিয়ে। আল্লাহ চাইলে একটি কথায়, মুখে থুথু ছিটিয়ে কিংবা এক মুঠো ধুলো দিয়েই শত্রুকে হটিয়ে দিতে পারতেন, যেমন রাসূলুল্লাহ ﷺ করেছিলেন। কিন্তু তিনি চেয়েছেন মানুষকে একে অপরের মাধ্যমে পরীক্ষা করতে। তাই কুরতুবীর ভাষায়, তাকওয়াকে আগে বসানোর পরেই প্রস্তুতির হুকুম এসেছে। বন্ধুর ভালোর জন্য বা শত্রুর মোকাবিলার জন্য যা কিছু জমিয়ে রাখা হয়, তাঁর মতে সবই প্রস্তুতির মধ্যে পড়ে।"
          },
          {
            "en": "Ma-stata'tum sets the measure; Ibn Kathir glosses it as however much is possible for you. Ma'arif al-Qur'an reads a hint in the restriction: success does not depend on matching the quantity and quality of the adversary's equipment; it is enough to gather what can be gathered, and Allah's help then goes with it. The yardstick is the believers' own capacity, not the other side's.",
            "bn": "মাসতাতা'তুম শব্দটি মাপ ঠিক করে দেয়। ইবন কাসীরের ব্যাখ্যায়: যতটুকু তোমাদের পক্ষে সম্ভব। মাআরিফুল কুরআন এই শর্তে একটি ইঙ্গিত দেখে। সাফল্যের জন্য প্রতিপক্ষের সমান পরিমাণ আর সমান মানের সরঞ্জাম জরুরি নয়। যা জোগাড় করা যায় তা জড়ো করাই যথেষ্ট, তারপর আল্লাহর সাহায্য সঙ্গে থাকে। মাপকাঠি তাই মুমিনদের নিজেদের সামর্থ্য, অন্য পক্ষের ভাণ্ডার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Left Without a List",
          "bn": "তালিকাহীন শক্তি"
        },
        "p": [
          {
            "en": "Min quwwatin: of strength, left indefinite. At-Tabari explains it as whatever you can prepare of the equipment that gives you strength over them, weapons and horses; he relays as-Suddi: of weapons. Al-Qurtubi relays Ibn 'Abbas: weapons and bows. At-Tabari also keeps a small scene: a man met Mujahid in Makkah as he was getting ready for a campaign, a large sack beside him, and Mujahid said: this is part of strength. 'Ikrima is relayed with a narrower gloss.",
            "bn": "মিন কুওয়াতিন: শক্তি থেকে, আর বিশেষ্যটি অনির্দিষ্ট। তাবারীর ব্যাখ্যায়, তাদের বিরুদ্ধে শক্তি জোগায় এমন যত সরঞ্জাম প্রস্তুত করতে পারো, অস্ত্র ও ঘোড়া। তিনি সুদ্দীর কথা আনেন: অস্ত্র। কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর কথা: অস্ত্র আর ধনুক। তাবারী একটি ছোট দৃশ্যও রেখেছেন। মক্কায় এক লোক মুজাহিদের সঙ্গে দেখা করল। তিনি তখন অভিযানের প্রস্তুতি নিচ্ছিলেন, পাশে একটি বড় বস্তা। মুজাহিদ বললেন: এটাও শক্তির অংশ। ইকরিমার নামে আরও সংকীর্ণ একটি ব্যাখ্যাও বর্ণিত আছে।"
          },
          {
            "en": "As-Sa'di widens the word as far as it goes: everything you can muster of strength of mind and body and kinds of weapons, and with them sound judgement and policy that turn harm away, learning to shoot, courage and planning. On his reading the indefinite noun reaches well beyond hardware. A council that thinks clearly and a person who keeps calm stand in the same verse as a bow.",
            "bn": "সা'দী শব্দটিকে যতদূর যায় ছড়িয়ে দেন: বুদ্ধির ও শরীরের যত শক্তি জোগাড় করা যায়, নানা রকম অস্ত্র, আর তার সঙ্গে সঠিক মতামত ও নীতি, যা ক্ষতি ঠেকায়, তীর ছোড়া শেখা, সাহস আর পরিকল্পনা। তাঁর পাঠে অনির্দিষ্ট এই বিশেষ্য সরঞ্জামে আটকে থাকে না। স্থির মাথায় ভাবতে পারে এমন পরামর্শসভা আর শান্ত থাকতে পারে এমন মানুষও একই আয়াতে ধনুকের পাশে দাঁড়ায়।"
          },
          {
            "en": "At-Tabari's own verdict: Allah commanded the believers to prepare the gear of the struggle and whatever would strengthen them, weapons, shooting and the rest, and the tethering of horses. There is no ground, he says, for holding one meaning of strength intended to the exclusion of another, since Allah made the command general. The obvious objection follows, and he raises it himself.",
            "bn": "তাবারীর নিজের সিদ্ধান্ত: আল্লাহ মুমিনদের হুকুম দিয়েছেন সংগ্রামের সরঞ্জাম আর শক্তি জোগায় এমন সবকিছু প্রস্তুত রাখতে, অস্ত্র, তীর ছোড়া ইত্যাদি, আর ঘোড়া বেঁধে রাখা। তাঁর মতে শক্তির একটি অর্থকে বাদ দিয়ে অন্যটিকে উদ্দেশ্য বলার কোনো ভিত্তি নেই, কারণ আল্লাহ হুকুমটি ব্যাপক রেখেছেন। স্বাভাবিক আপত্তিটা এরপর আসে, আর তিনি নিজেই তা তোলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Times From the Pulpit",
          "bn": "মিম্বর থেকে তিনবার"
        },
        "p": [
          {
            "en": "The objection is a hadith. Sahih Muslim (1917) records it from 'Uqba b. 'Amir: \"It has been narrated on the authority of Ibn Amir who said: I heard the Messenger of Allah (ﷺ) say-and he was delivering a sermon from the pulpit: Prepare to meet them with as much strength as you can afford. Beware, strength consists in archery. Beware, strength consists in archery. Beware, strength consists in archery.\" Ibn Kathir notes that Muslim, Abu Dawud and Ibn Majah all carry it from Ibn Wahb, and al-Baghawi brings it through his own chain to Muslim.",
            "bn": "আপত্তিটা আসে একটি হাদীস থেকে। সহীহ মুসলিম (১৯১৭) উকবা ইবন আমির (রাঃ) থেকে তা বর্ণনা করেছে: \"আমি রাসূলুল্লাহ ﷺ-কে মিম্বরে দাঁড়িয়ে বলতে শুনেছি: 'আর তাদের মোকাবিলায় যথাসাধ্য শক্তি প্রস্তুত রাখো।' জেনে রাখো, শক্তি হলো তীর ছোড়া। জেনে রাখো, শক্তি হলো তীর ছোড়া। জেনে রাখো, শক্তি হলো তীর ছোড়া।\" (আমাদের অনুবাদ) ইবন কাসীর জানান, মুসলিম, আবু দাউদ ও ইবন মাজাহ তিনজনই এটি ইবন ওয়াহবের সূত্রে এনেছেন। বাগাভী নিজের সনদে মুসলিম পর্যন্ত পৌঁছে হাদীসটি উদ্ধৃত করেন।"
          },
          {
            "en": "Does the Prophet ﷺ then narrow the word to shooting? At-Tabari answers that the report shows no such restriction: it says strength is shooting, and does not say \"and nothing else\". Shooting is one meaning of strength; so are the sword and the spear, and whatever helps as much or more. He adds that the chain by which the report reached him is weak. That remark concerns his own routes, some through a man left unnamed, one through Ibn Lahi'a; Muslim's chain, from 'Amr b. al-Harith to Thumama b. Shufayy, is not among them.",
            "bn": "তাহলে কি নবী ﷺ শব্দটিকে তীর ছোড়ায় সীমিত করলেন? তাবারীর জবাব: বর্ণনায় এমন কোনো সীমা নেই। তাতে বলা হয়েছে শক্তি হলো তীর ছোড়া, বলা হয়নি \"আর কিছু নয়\"। তীর ছোড়া শক্তির একটি অর্থ। তলোয়ার আর বর্শাও শক্তি, আর যা কিছু সমান বা বেশি কাজে আসে। তিনি যোগ করেন, যে সনদে বর্ণনাটি তাঁর কাছে পৌঁছেছে তা দুর্বল। এ মন্তব্য তাঁর নিজের সূত্রগুলো নিয়ে: কয়েকটিতে আছে এক নামহীন লোক, একটিতে ইবন লাহীআ। আমর ইবনুল হারিস থেকে সুমামা ইবন শুফাই হয়ে মুসলিমের যে সনদ, তা এর মধ্যে নেই।"
          },
          {
            "en": "Al-Qurtubi asks why horses and shooting are named at all, when strength would have covered them. Horses were the root of warfare, the strongest of strength and the fortresses of their riders, so the verse named them to honour them, and Allah, he says, swore by their dust, citing al-'Adiyat (100:1). Arrows were among the most effective weapons, so the Prophet ﷺ singled them out. He compares 2:98, where Jibril and Mika'il are named after the angels.",
            "bn": "কুরতুবী প্রশ্ন তোলেন: শক্তি শব্দটিই তো সব ধরে রাখত, তবে ঘোড়া আর তীর ছোড়ার নাম আলাদা করে এল কেন? তাঁর জবাব, ঘোড়া ছিল যুদ্ধের মূল ভিত্তি, শক্তির মধ্যে সবচেয়ে বড় শক্তি, আরোহীর দুর্গ। তাই সম্মান দিতে আয়াত তার নাম নিয়েছে। তাঁর ভাষায় আল্লাহ তাদের ধুলোর শপথ করেছেন, আর এখানে তিনি সূরা আল-আদিয়াত (১০০:১) উদ্ধৃত করেন। তীর ছিল সবচেয়ে কার্যকর অস্ত্রগুলোর একটি, তাই নবী ﷺ তা আলাদা করে বলেছেন। তিনি তুলনা টানেন ২:৯৮-এর সঙ্গে, যেখানে ফেরেশতাদের পরে জিবরীল ও মীকাঈলের নাম আলাদা করে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Horses Kept, and Why",
          "bn": "ঘোড়া রাখা, আর কেন রাখা"
        },
        "p": [
          {
            "en": "Wa-min ribati l-khayl: and of tethered horses. Al-Baghawi explains it as tying horses and keeping them for campaigns. Ma'arif al-Qur'an notes that ribat can mean the tying or the horses tied; either way, horses bred, trained and held ready. Al-Qurtubi records a plural reading, rubut, from al-Hasan, 'Amr b. Dinar and Abu Haywa, and relays from Ibn Zayd that a ribat is five horses and upwards. Murabata, he adds, is keeping them tied facing the enemy.",
            "bn": "ওয়া মিন রিবাতিল খাইল: আর বেঁধে রাখা ঘোড়া থেকে। বাগাভীর ব্যাখ্যায়, অভিযানের জন্য ঘোড়া বেঁধে রাখা আর পুষে রাখা। মাআরিফুল কুরআন জানায়, রিবাত মানে বাঁধাও হতে পারে, বাঁধা ঘোড়াও। দুই অর্থেই কথা একটাই: ঘোড়া লালন করা, প্রশিক্ষণ দেওয়া, তৈরি রাখা। কুরতুবী বহুবচনে রুবুত পাঠটি উল্লেখ করেন হাসান, আমর ইবন দীনার ও আবু হাইওয়ার সূত্রে। ইবন যায়দ থেকে আনেন, এক রিবাত মানে পাঁচ বা তার বেশি ঘোড়া। আর তিনি বলেন, মুরাবাতা হলো শত্রুর মুখোমুখি ঘোড়া বেঁধে রাখা।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both bring a hadith from al-Bukhari on horses. Sahih al-Bukhari (2852) records: \"Narrated `Urwa Al-Bariqi: The Prophet (ﷺ) said, 'Good will remain (as a permanent quality) in the foreheads of horses (for Jihad) till the Day of Resurrection, for they bring about either a reward (in the Hereafter) or (war) booty (in this world).'\" The good is tied to the forelock, the part of the horse that goes first, and it lasts as long as the world lasts.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই ঘোড়া নিয়ে বুখারীর একটি হাদীস আনেন। সহীহ বুখারী (২৮৫২) উরওয়া আল-বারিকী (রাঃ) থেকে বর্ণনা করে, নবী ﷺ বলেছেন: \"ঘোড়ার কপালের কেশগুচ্ছে কল্যাণ বাঁধা থাকবে কিয়ামতের দিন পর্যন্ত: সওয়াব আর গনীমত।\" (আমাদের অনুবাদ) কল্যাণ বাঁধা আছে কপালের চুলে, ঘোড়ার যে অংশ সবার আগে এগিয়ে যায়। আর তা টিকে থাকবে যতদিন দুনিয়া টিকে আছে।"
          },
          {
            "en": "Al-Bukhari also records from Abu Hurayra (2853) that whoever keeps a horse in Allah's cause, out of faith in Allah and belief in His promise, will find its fodder, water, dung and urine in his scale on the Day of Resurrection. Another narration (2860), which Ibn Kathir and al-Baghawi relay through Malik, says horses are kept for reward, for shelter, or as a burden of sin, the last for the man who keeps one for pride, pretence and hostility to the Muslims. The same horse on the same rope can be any of the three.",
            "bn": "বুখারী আবু হুরাইরা (রাঃ) থেকে আরও বর্ণনা করেন (২৮৫৩): যে আল্লাহর প্রতি ঈমান আর তাঁর প্রতিশ্রুতিতে বিশ্বাস নিয়ে আল্লাহর পথে ঘোড়া রাখে, কিয়ামতের দিন সে ঘোড়ার খাবার, পানি, গোবর ও প্রস্রাব তার আমলের পাল্লায় পাবে। আরেক বর্ণনায় (২৮৬০), যা ইবন কাসীর ও বাগাভী মালিকের সূত্রে আনেন, ঘোড়া রাখা হয় সওয়াবের জন্য, আড়ালের জন্য, অথবা তা হয় গুনাহের বোঝা। শেষটি সেই লোকের, যে অহংকার, লোকদেখানো আর মুসলমানদের প্রতি শত্রুতার জন্য ঘোড়া রাখে। একই দড়িতে বাঁধা একই ঘোড়া তিনটির যেকোনোটি হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Meant to Deter",
          "bn": "ভয়, যা হাত থামায়"
        },
        "p": [
          {
            "en": "Turhibuna bihi 'aduwwa llahi wa-'aduwwakum: by which you strike fear into the enemy of Allah and your enemy. Al-Baghawi and Ibn Kathir gloss turhibun as you make afraid; at-Tabari says the fear comes from the act of preparing itself, and gives the verb's forms with a line from Tufayl al-Ghanawi. He also carries reports that Ibn 'Abbas glossed and read the word differently; they are noted here, not built on. Al-Muyassar calls these enemies the ones lying in wait.",
            "bn": "তুরহিবূনা বিহী আদুওয়াল্লাহি ওয়া আদুওয়াকুম: যার দ্বারা তোমরা ভীত করবে আল্লাহর শত্রু আর তোমাদের শত্রুকে। বাগাভী ও ইবন কাসীর তুরহিবূন-এর অর্থ করেন: তোমরা ভয় দেখাবে। তাবারীর পাঠে ভয়টা আসে প্রস্তুতি নেওয়ার কাজ থেকেই। তিনি ক্রিয়াটির রূপগুলো দেখান, আর কবি তুফাইল আল-গানাবীর একটি পঙ্‌ক্তি উদ্ধৃত করেন। ইবন আব্বাস (রাঃ) শব্দটির ভিন্ন ব্যাখ্যা ও ভিন্ন পাঠ করতেন, এমন বর্ণনাও তাবারী আনেন। এখানে শুধু তার উল্লেখ, এর উপর কিছু দাঁড় করানো হচ্ছে না। মুয়াসসারের ভাষায় এ শত্রুরা ওত পেতে আছে।"
          },
          {
            "en": "The verse names its own purpose, and it is not the fight. Bihi, by it: the readiness itself holds the enemy back. As-Sa'di describes this enemy as striving to destroy the believers and undo their religion. Ma'arif al-Qur'an says the real purpose of gathering strength is not an exercise in killing and being killed but to fill the opposing side with awe, so that it is held in check. On this reading strength is measured by what it prevents. The very next verse, 8:61, turns to an offer of peace.",
            "bn": "আয়াতটি নিজেই তার উদ্দেশ্য জানিয়ে দেয়, আর সে উদ্দেশ্য লড়াই নয়। বিহী, এর দ্বারা: প্রস্তুতিটাই শত্রুকে থামিয়ে রাখে। সা'দী এ শত্রুর বর্ণনা দেন এভাবে: যারা মুমিনদের ধ্বংস করতে আর তাদের দ্বীন মিটিয়ে দিতে সচেষ্ট। মাআরিফুল কুরআনের ভাষায়, শক্তি জড়ো করার আসল উদ্দেশ্য মারা আর মরার মহড়া নয়। উদ্দেশ্য প্রতিপক্ষের মনে সমীহ জাগানো, যাতে সে সংযত থাকে। এই পাঠে শক্তির মাপ হয় সে কী ঠেকায় তা দিয়ে। ঠিক পরের আয়াত, ৮:৬১, চলে যায় সন্ধির প্রস্তাবের প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enemies You Cannot Name",
          "bn": "যাদের নাম তোমরা জানো না"
        },
        "p": [
          {
            "en": "Wa-akharina min dunihim la ta'lamunahum, Allahu ya'lamuhum: and others besides them whom you do not know; Allah knows them. At-Tabari records a difference over who they are. Mujahid said Banu Qurayza, and al-Baghawi adds Muqatil and Qatada; as-Suddi said Persia, relayed by al-Qurtubi as Persia and Rome. Ibn Zayd said the hypocrites, unknown because they are with you, saying la ilaha illa llah and campaigning beside you; al-Baghawi adds al-Hasan, and Ibn Kathir Muqatil b. Hayyan. Others said a kind of jinn.",
            "bn": "ওয়া আখারীনা মিন দূনিহিম লা তা'লামূনাহুম, আল্লাহু ইয়া'লামুহুম: আর তাদের ছাড়া অন্যদেরও, যাদের তোমরা জানো না, আল্লাহ তাদের জানেন। এরা কারা, তা নিয়ে তাবারী মতভেদ উল্লেখ করেন। মুজাহিদ বলেছেন বনু কুরাইযা, আর বাগাভী এ মতে মুকাতিল ও কাতাদার নাম যোগ করেন। সুদ্দী বলেছেন পারস্য, কুরতুবী তাঁর কথা আনেন পারস্য ও রোম হিসেবে। ইবন যায়দ বলেছেন মুনাফিকরা: তোমরা তাদের চেনো না, কারণ তারা তোমাদের সঙ্গেই থাকে, লা ইলাহা ইল্লাল্লাহ বলে, অভিযানেও সঙ্গে যায়। বাগাভী এ মতে হাসানের নাম যোগ করেন, ইবন কাসীর মুকাতিল ইবন হাইয়ানের। অন্যরা বলেছেন, এরা জিনদের একটি দল।"
          },
          {
            "en": "At-Tabari prefers the jinn. The believers already knew Qurayza and Persia as enemies, he argues, so you do not know them cannot mean them. The tethered horses frighten the human enemies you know, and another kind whose places and states you do not know, because people do not see them; it is said, he adds, that the neighing of horses frightens the jinn. As for the hypocrites, horses and weapons never frightened them; what they feared was that their hidden disbelief would come to light.",
            "bn": "তাবারী জিনদের মতটিকে অগ্রাধিকার দেন। তাঁর যুক্তি, কুরাইযা আর পারস্য যে শত্রু, মুমিনরা তা আগে থেকেই জানত, তাই 'তোমরা তাদের জানো না' কথাটি তাদের বোঝাতে পারে না। বেঁধে রাখা ঘোড়া ভয় দেখায় সেই মানুষ-শত্রুদের, যাদের তোমরা চেনো। আর ভয় দেখায় আরেক জাতিকে, যাদের ঠিকানা আর অবস্থা তোমরা জানো না, কারণ মানুষ তাদের দেখতে পায় না। তিনি যোগ করেন, বলা হয় ঘোড়ার হ্রেষাধ্বনি জিনদের ভীত করে। আর মুনাফিকরা ঘোড়া বা অস্ত্রে কখনো ভয় পেত না। তাদের ভয় ছিল, লুকিয়ে রাখা কুফর ফাঁস হয়ে যাবে।"
          },
          {
            "en": "Ibn Kathir takes the other side, calling the hypocrite reading the most likely and supporting it with 9:101, where Allah says of hypocrites around Madinah: you do not know them; We know them. He relays a report raised to the Prophet ﷺ, through Ibn Abi Hatim and at-Tabarani, that names the jinn, and calls it munkar, sound neither in chain nor in text. At-Tabari and Ibn Kathir differ, and the difference stays open. Al-Qurtubi relays as-Suhayli: since Allah says you do not know them, no one should claim to, short of a sound hadith.",
            "bn": "ইবন কাসীর অন্য পক্ষ নেন। মুনাফিকদের মতটিকে তিনি সবচেয়ে কাছাকাছি বলেন, আর সমর্থনে আনেন ৯:১০১, যেখানে মদীনার আশপাশের মুনাফিকদের সম্পর্কে আল্লাহ বলেন: তুমি তাদের জানো না, আমি তাদের জানি। ইবন আবী হাতিম ও তাবারানীর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনাও তিনি আনেন, যাতে জিনদের নাম আছে, আর সেটিকে মুনকার বলেন: এর সনদও সহীহ নয়, মতনও নয়। তাবারী আর ইবন কাসীরের মতভেদ তাই খোলাই থাকে। কুরতুবী সুহাইলীর কথা আনেন: আল্লাহ যখন বলেছেন তোমরা তাদের জানো না, তখন সহীহ হাদীস ছাড়া কারও তা জানার দাবি করা উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Spent Comes Back",
          "bn": "যা খরচ হয়, তা ফিরে আসে"
        },
        "p": [
          {
            "en": "Wa-ma tunfiqu min shay'in fi sabili llahi yuwaffa ilaykum: whatever you spend in Allah's path will be repaid to you in full. At-Tabari applies it to what the believers spent on weapons, spears, mounts and the other costs of the struggle: Allah replaces it in this world and stores the reward with Him until He pays it in full on the Day of Resurrection. He relays Ibn Ishaq to the same effect, and al-Muyassar adds: little or much.",
            "bn": "ওয়া মা তুনফিকূ মিন শাইয়িন ফী সাবীলিল্লাহি ইউওয়াফ্‌ফা ইলাইকুম: আল্লাহর পথে তোমরা যা কিছু খরচ করো, তার পুরো প্রতিদান তোমাদের দেওয়া হবে। তাবারী একে প্রয়োগ করেন অস্ত্র, বর্শা, বাহন আর সংগ্রামের অন্যান্য খরচে মুমিনদের ব্যয়ের উপর। আল্লাহ দুনিয়াতেই এর বদলা দেন, আর প্রতিদান নিজের কাছে জমা রাখেন, কিয়ামতের দিন পুরোপুরি বুঝিয়ে দেবেন বলে। ইবন ইসহাকের কথাও তিনি এই অর্থে আনেন। মুয়াসসার যোগ করে: অল্প হোক বা বেশি।"
          },
          {
            "en": "As-Sa'di says the reward is multiplied on the Day, spending in Allah's path rising to seven hundred times and many more; Ibn Kathir points to the grain of seven ears in 2:261. Al-Qurtubi gives two readings of tunfiqu: what you give in charity, or what you spend on yourselves and your horses. Wa-antum la tuzlamun, and you will not be wronged: al-Baghawi and as-Sa'di take it to mean that nothing of the reward is cut short.",
            "bn": "সা'দী বলেন, কিয়ামতের দিন প্রতিদান বহু গুণ বাড়িয়ে দেওয়া হবে, আল্লাহর পথে খরচ সাতশো গুণ পর্যন্ত, তারও বহু গুণ বেশি বাড়ে। ইবন কাসীর ইঙ্গিত করেন ২:২৬১-এর সাতটি শিষের শস্যদানার দিকে। কুরতুবী তুনফিকূ-র দুটি অর্থ দেন: যা তোমরা সদকা করো, অথবা যা নিজেদের ও নিজেদের ঘোড়ার পেছনে খরচ করো। ওয়া আনতুম লা তুযলামূন, তোমাদের প্রতি অবিচার করা হবে না। বাগাভী ও সা'দীর ব্যাখ্যায় এর অর্থ, প্রতিদান থেকে কিছুই কমানো হবে না।"
          },
          {
            "en": "The verse ends on money for a reason as-Sa'di names: among the greatest helps in meeting such an enemy is the spending of money. Horses eat, bows are bought, and readiness has a running cost. The promise sits where the doubt would come: whoever pays for a need that may never arrive is tempted to call the money wasted. The verse's promise covers that spending too, and it is not tied to the day the money was saved for.",
            "bn": "আয়াতটি টাকার কথায় শেষ হয় একটি কারণে, যা সা'দী বলে দেন: এমন শত্রুর মোকাবিলায় সবচেয়ে বড় সহায়গুলোর একটি হলো অর্থ ব্যয়। ঘোড়াকে খাওয়াতে হয়, ধনুক কিনতে হয়, প্রস্তুত থাকার খরচ চলতেই থাকে। প্রতিশ্রুতিটা বসানো হয়েছে ঠিক সেখানে, যেখানে সন্দেহ জাগে। যে প্রয়োজন হয়তো কখনো আসবে না, তার জন্য যে টাকা ঢালে, তার মনে হতে পারে টাকাটা জলে গেল। আয়াতের প্রতিশ্রুতি সে খরচকেও ঢেকে রাখে, আর তা সেই দিনের আসা-না-আসার সঙ্গে বাঁধা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Readiness Within Its Frame",
          "bn": "প্রস্তুতি, তার নিজের গণ্ডিতে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addressed the believers of the Prophet's ﷺ time about enemies who had broken pacts and lay in wait for them, as at-Tabari and al-Muyassar describe. It describes what it describes, and it licenses nothing against any living person or community. It gives no individual a warrant to act on his own, and its words about enemies unknown give no one leave to call a neighbour a hypocrite: the verse itself says you do not know them, and leaves that knowledge with Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত সম্বোধন করেছে নবী ﷺ-এর যুগের মুমিনদের, এমন শত্রুদের প্রসঙ্গে যারা চুক্তি ভেঙেছিল আর তাদের বিরুদ্ধে ওত পেতে ছিল, যেমন তাবারী ও মুয়াসসার বর্ণনা করেন। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি এ আয়াত দেয় না। কোনো ব্যক্তিকে নিজে থেকে কিছু করার অধিকারও দেয় না। অজানা শত্রুর কথা আছে বলে কাউকে প্রতিবেশীকে মুনাফিক বলার সুযোগও দেয় না। আয়াত নিজেই বলছে, তোমরা তাদের জানো না, আর সে জ্ঞান রেখে দিয়েছে আল্লাহর কাছে।"
          },
          {
            "en": "What the verse leaves for every reader is the shape of its command. Prepare before the need, which is al-Baghawi's definition of the verb. Prepare within your reach, not to the measure of someone else's. Keep your reason for it clean, since the same horse on the same rope is reward for one man and a burden for another. Spend without counting it lost. And hold all of it beneath trust: in al-Qurtubi's reading, Allah could have won without any of it, and asks for it as a test.",
            "bn": "প্রত্যেক পাঠকের জন্য আয়াতটি রেখে যায় তার হুকুমের গড়নটুকু। প্রয়োজন আসার আগেই প্রস্তুত হোন, বাগাভীর সংজ্ঞায় ক্রিয়াটির অর্থই তা। প্রস্তুত হোন নিজের নাগালের মধ্যে, অন্যের মাপে নয়। উদ্দেশ্য খাঁটি রাখুন, কারণ একই দড়িতে বাঁধা একই ঘোড়া একজনের জন্য সওয়াব, আরেকজনের জন্য বোঝা। খরচ করুন, আর তাকে লোকসান ভাববেন না। আর সবকিছু রাখুন তাওয়াক্কুলের নিচে। কুরতুবীর পাঠে আল্লাহ এর কিছু ছাড়াই বিজয় দিতে পারতেন, তবু এটা চেয়েছেন পরীক্ষা হিসেবে।"
          }
        ]
      }
    ]
  },
  "8:62": {
    "sections": [
      {
        "h": {
          "en": "The Doubt Peace Leaves Behind",
          "bn": "সন্ধির পরেও যে খটকা থাকে"
        },
        "p": [
          {
            "en": "The verse opens with wa-in, and if, and it answers the verse before it. In 8:61 the Prophet ﷺ is told that if they incline to peace he should incline to it and rely on Allah, for He is the Hearing, the Knowing. At-Tabari's gloss on those two closing names already bears on this verse. Allah hears what you and the party you make peace with say when the peace is agreed, and the conditions each side sets; and He knows what each side conceals, whether it means to keep faith or holds the opposite in its heart.",
            "bn": "আয়াতের শুরু ওয়া ইন দিয়ে, অর্থাৎ আর যদি। এটি আগের আয়াতের জবাব। ৮:৬১ আয়াতে নবী ﷺ-কে বলা হয়েছে, তারা সন্ধির দিকে ঝুঁকলে তুমিও ঝুঁকে পড়ো এবং আল্লাহর উপর ভরসা রাখো, তিনিই সর্বশ্রোতা, সর্বজ্ঞ। শেষের এই দুই নামের যে ব্যাখ্যা তাবারী দেন, তা এ আয়াতের সঙ্গেও মেলে। সন্ধি স্থির হওয়ার সময় আপনি আর অপর পক্ষ যা বলেন, আর প্রত্যেকে যে শর্ত জুড়ে দেয়, আল্লাহ তা শোনেন। আর কে মনে মনে কথা রাখার ইচ্ছা পুষছে, কে ভেতরে উল্টোটা লুকিয়ে রেখেছে, তা তিনি জানেন।"
          },
          {
            "en": "As-Sa'di names the one worry that remains. Nothing is feared from peace, he writes, except a single thing: that the disbelievers mean by it to deceive the Muslims and seize their chance against them. So Allah told them that He is their sufficiency against that deception, and that its harm returns on those who attempt it. The verse, then, does not withdraw the permission just given. It meets the objection a careful mind would raise, and answers it before it can harden into a refusal.",
            "bn": "সা'দী সেই একটিমাত্র দুশ্চিন্তার কথা বলেন, যা থেকে যায়। তাঁর ভাষায়, সন্ধি থেকে ভয়ের কিছু নেই, একটা বিষয় ছাড়া: কাফিররা হয়তো এর আড়ালে মুসলিমদের ধোঁকা দিতে আর সুযোগ বুঝে আঘাত হানতে চায়। তাই আল্লাহ জানিয়ে দিলেন, সেই ধোঁকার মোকাবিলায় তিনিই যথেষ্ট, আর এর ক্ষতি ফিরে যাবে ধোঁকাবাজদের ঘাড়েই। অর্থাৎ সদ্য দেওয়া অনুমতি আয়াতটি ফিরিয়ে নেয় না। সাবধানী মনে যে আপত্তি জাগবে, আয়াত আগেভাগেই তার জবাব দেয়, যাতে সেটা জমে প্রত্যাখ্যানে পরিণত না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling Some Called Repealed",
          "bn": "রহিত হওয়ার দাবি ও জবাব"
        },
        "p": [
          {
            "en": "Because 8:62 rests on 8:61, a short word on the dispute over that verse. At-Tabari reports from Qatada, by two chains, that 8:61 was abrogated by 9:5, kill the idolaters wherever you find them, and that Bara'a annulled every truce. He reports from 'Ikrima and al-Hasan al-Basri that the abrogating verse was 9:29, and from Ibn Zayd that jihad abrogated it. Al-Qurtubi records the dispute too, naming Qatada and 'Ikrima among those who held it abrogated, and Ibn 'Abbas as naming 47:35 the abrogating verse.",
            "bn": "৮:৬২ যেহেতু ৮:৬১-এর উপর দাঁড়িয়ে, তাই সেই আয়াত নিয়ে মতভেদের কথা সংক্ষেপে বলা দরকার। তাবারী দুই সূত্রে কাতাদা থেকে বর্ণনা করেন, ৯:৫ আয়াত ৮:৬১-কে রহিত করেছে, যেখানে বলা হয়েছে মুশরিকদের যেখানে পাও হত্যা করো। কাতাদার মতে সূরা বারাআ সব সন্ধিচুক্তি বাতিল করে দিয়েছে। ইকরিমা ও হাসান বসরী থেকে তিনি আনেন, রহিতকারী আয়াত হলো ৯:২৯। আর ইবন যায়দের মতে জিহাদের বিধান একে রহিত করেছে। কুরতুবীও মতভেদটি উল্লেখ করেন। রহিত হওয়ার পক্ষে তিনি কাতাদা ও ইকরিমার নাম নেন, আর জানান যে ইবন আব্বাস রহিতকারী হিসেবে ৪৭:৩৫ আয়াতের কথা বলেছেন।"
          },
          {
            "en": "At-Tabari rejects the claim. It has, he says, no evidence from the Book, the Sunnah or sound reason, since an abrogating verse must negate the earlier ruling in every respect, and 9:5 does not. In his reading 8:61 meant Banu Qurayza, People of the Book from whom jizya could be accepted, while 9:5 meant the idol-worshipping Arabs; each verse stays in force in its own field. Ibn Kathir lists those who held it abrogated and says the claim needs scrutiny: Bara'a orders fighting when that is possible, but when the enemy is numerous a truce is allowed, as at al-Hudaybiyah. No contradiction, no abrogation, no restriction.",
            "bn": "তাবারী এই দাবি মানেন না। তাঁর মতে কিতাব, সুন্নাহ বা সুস্থ বিবেক, কোথাও এর পক্ষে প্রমাণ নেই। কারণ রহিতকারী আয়াতকে আগের বিধান সব দিক থেকে নাকচ করতে হয়, আর ৯:৫ তা করে না। তাঁর ব্যাখ্যায় ৮:৬১ আয়াতের লক্ষ্য বনু কুরাইযা, যারা ছিল আহলে কিতাব এবং যাদের কাছ থেকে জিযয়া গ্রহণ করা যেত। আর ৯:৫ আয়াতের লক্ষ্য মূর্তিপূজারি আরব মুশরিকরা। ফলে দুটি আয়াতই যার যার ক্ষেত্রে বহাল। ইবন কাসীর রহিত হওয়ার পক্ষের লোকদের নাম উল্লেখ করে বলেন, কথাটা পুনর্বিবেচনার দাবি রাখে। সূরা বারাআ লড়াইয়ের আদেশ দেয় যখন তা সম্ভব। কিন্তু শত্রু সংখ্যায় ভারী হলে সন্ধি জায়েয, যেমন হুদায়বিয়ায় হয়েছিল। তাই এখানে কোনো বিরোধ নেই, রহিতও নয়, সীমিতকরণও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace Shown, Treachery Hidden",
          "bn": "বাইরে সন্ধি, ভেতরে গাদ্দারি"
        },
        "p": [
          {
            "en": "Yakhda'uka: they deceive you. Al-Qurtubi explains it as their showing you peace while concealing treachery and betrayal. Al-Baghawi glosses it with two verbs, to act treacherously and to plot against you. At-Tabari pairs it with makr, scheming, and identifies the people meant from the passage itself: those the Prophet ﷺ was ordered to throw the treaty back to if he feared betrayal from them, and to make peace with if they inclined to peace. The Muyassar says it plainly: those who made a covenant with you.",
            "bn": "ইয়াখদাঊকা: তারা তোমাকে ধোঁকা দেবে। কুরতুবীর ব্যাখ্যায় এর মানে, তারা তোমার সামনে সন্ধি দেখাবে আর ভেতরে গাদ্দারি ও বিশ্বাসঘাতকতা লুকিয়ে রাখবে। বাগাভী দুটি ক্রিয়া দিয়ে অর্থ করেন: চুক্তি ভাঙা আর তোমার বিরুদ্ধে ষড়যন্ত্র করা। তাবারী এর সঙ্গে জুড়ে দেন মাকর, অর্থাৎ চক্রান্ত। কারা উদ্দেশ্য, তা তিনি এই আলোচনা থেকেই বের করেন। এরা সেই লোক, যাদের দিক থেকে খিয়ানতের আশঙ্কা হলে নবী ﷺ-কে চুক্তি ফিরিয়ে দিতে বলা হয়েছিল, আর সন্ধির দিকে ঝুঁকলে সন্ধি করতে বলা হয়েছিল। মুয়াসসার সোজা কথায় বলে: যারা তোমার সঙ্গে চুক্তি করেছে।"
          },
          {
            "en": "Ibn Kathir supplies the motive that would turn such a peace into a trick: they want by the truce a deception, so that they can grow strong and make ready. The verb is yuridu, they intend. The verse does not say they will deceive, only what follows if they mean to. Ma'arif al-Qur'an reads it that way: should this very possibility prove to be the reality, that their intention is bad and they stop at nothing short of a deceptive strike, even then he need not be troubled by it.",
            "bn": "এমন সন্ধি কেন ফাঁদ হতে পারে, ইবন কাসীর তার কারণ বলেন: তারা সন্ধির আড়ালে ধোঁকা দিতে চায়, যাতে শক্তি সঞ্চয় করে প্রস্তুত হয়ে নিতে পারে। আয়াতে ক্রিয়াটি ইউরীদূ, অর্থাৎ তারা চায় বা ইচ্ছা করে। আয়াত বলছে না যে তারা ধোঁকা দেবেই। বলছে, যদি তেমন ইচ্ছা করে, তবে কী। মাআরিফুল কুরআনও এভাবেই বোঝে। এই আশঙ্কাই যদি বাস্তব হয়ে দাঁড়ায়, তাদের নিয়্যাত যদি খারাপ হয় আর তারা ধোঁকা দিয়ে আঘাত হানতে মরিয়া হয়, তবুও এ নিয়ে তাঁর দুশ্চিন্তার কিছু নেই।"
          },
          {
            "en": "Al-Qurtubi then draws the practical line: fa-jnah, incline to it anyway, for their corrupt intentions are not your burden. The Prophet ﷺ deals with what is shown; what is hidden lies with Him whom the previous verse called the Knowing. This is not the whole law of agreements. The fear of betrayal from a people is addressed earlier, in 8:58. The concern here is narrower: an intention he cannot see, behind an offer he has been told to accept.",
            "bn": "এরপর কুরতুবী বাস্তব সীমারেখাটা টানেন: ফাজনাহ, তবুও সন্ধির দিকে ঝোঁকো, কারণ তাদের খারাপ নিয়্যাতের দায় তোমার উপর নেই। নবী ﷺ চলবেন প্রকাশ্য আচরণ দেখে। যা লুকানো, তা তাঁর হাতে, আগের আয়াত যাঁকে সর্বজ্ঞ বলেছে। চুক্তির সব বিধান এখানে নেই। কোনো সম্প্রদায়ের দিক থেকে বিশ্বাসঘাতকতার আশঙ্কার কথা আগেই এসেছে ৮:৫৮ আয়াতে। এখানে বিষয়টা আরও সরু: এমন এক নিয়্যাত, যা চোখে দেখা যায় না, এমন এক প্রস্তাবের আড়ালে, যা গ্রহণ করতে তাঁকে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Some Attached",
          "bn": "কেউ কেউ যাদের নাম নেন"
        },
        "p": [
          {
            "en": "Who are they? At-Tabari reports from Mujahid, on this verse, a single word: Qurayza. Al-Baghawi repeats it: Mujahid said it means Banu Qurayza. At-Tabari had taken the same view on 8:61, as the ground for his rejection of abrogation. He adds a remark of Ibn Ishaq on these words, briefer still: He is behind that. Mujahid's is the only report in the commentaries fetched for this verse that names them.",
            "bn": "তারা কারা? তাবারী এ আয়াতের ব্যাখ্যায় মুজাহিদ থেকে একটিমাত্র শব্দ বর্ণনা করেন: কুরাইযা। বাগাভীও তা উল্লেখ করেন: মুজাহিদ বলেছেন, এর দ্বারা বনু কুরাইযা উদ্দেশ্য। ৮:৬১ আয়াতেও তাবারী একই মত নিয়েছিলেন, আর রহিত হওয়ার দাবি নাকচ করার ভিত্তি ছিল সেটাই। তিনি এই অংশে ইবন ইসহাকের আরও ছোট একটি মন্তব্য আনেন: তিনি এর পেছনে আছেন। এ আয়াতের জন্য দেখা তাফসীরগুলোতে তাদের নাম নেওয়া বর্ণনা কেবল মুজাহিদেরটাই।"
          },
          {
            "en": "Ibn Kathir, on 8:61, reports Mujahid's view that it was revealed about Banu Qurayza and says that it needs scrutiny, because the whole context concerns the battle of Badr and the mention of Badr surrounds all of it. As-Sa'di speaks of the disbelievers in general, the Muyassar of those who made a covenant with you, and al-Qurtubi of those who show peace and hide treachery, without naming anyone. The identification is one reading, held by named scholars and questioned by another, and it is kept here as exactly that.",
            "bn": "ইবন কাসীর ৮:৬১ আয়াতের আলোচনায় মুজাহিদের মত উল্লেখ করেন যে আয়াতটি বনু কুরাইযা সম্পর্কে নাযিল হয়েছে। তারপর বলেন, এ কথা পুনর্বিবেচনার দাবি রাখে, কারণ গোটা প্রসঙ্গ বদর যুদ্ধ নিয়ে, আর বদরের আলোচনাই এর আগে-পিছে ঘিরে আছে। সা'দী সাধারণভাবে কাফিরদের কথা বলেন। মুয়াসসার বলে যারা তোমার সঙ্গে চুক্তি করেছে তাদের কথা, আর কুরতুবী বলেন যারা সন্ধি দেখিয়ে গাদ্দারি লুকায় তাদের কথা। কেউই কারও নাম নেন না। তাই এই চিহ্নিতকরণ একটি ব্যাখ্যা মাত্র। কয়েকজন আলিম তা বলেছেন, আরেকজন তাতে প্রশ্ন তুলেছেন, আর এখানে সেটাকে ঠিক সেভাবেই রাখা হলো।"
          },
          {
            "en": "This needs saying plainly. On any reading, the verse speaks about a party in the Prophet's ﷺ own time and about an intention Allah promised to deal with. It licenses nothing against any living person or community, Jews today included. A report about one tribe in his time gives no one leave to suspect a people of deceit, or to treat their offers of peace as tricks in advance. The verse's own instruction runs the other way: accept the peace that is offered, and leave the hidden heart to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যে ব্যাখ্যাই নেওয়া হোক, আয়াতটি নবী ﷺ-এর নিজের যুগের একটি পক্ষ নিয়ে কথা বলে, আর এমন এক নিয়্যাত নিয়ে, যার মোকাবিলার ভার আল্লাহ নিজে নিয়েছেন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আজকের ইহুদিরাও যার মধ্যে পড়েন, এ আয়াত কোনো কিছুর অনুমতি দেয় না। তাঁর যুগের একটি গোত্র নিয়ে একটি বর্ণনা কাউকে এই অধিকার দেয় না যে কোনো জাতিকে ধোঁকাবাজ বলে সন্দেহ করবে, কিংবা তাদের সন্ধির প্রস্তাবকে আগেভাগেই ফাঁদ ধরে নেবে। আয়াতের নিজের নির্দেশ বরং উল্টো দিকে: যে সন্ধি সামনে আসে তা গ্রহণ করো, আর লুকানো মনের ভার আল্লাহর উপর ছেড়ে দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, and Enough Alone",
          "bn": "তিনিই যথেষ্ট, একাই যথেষ্ট"
        },
        "p": [
          {
            "en": "Fa-inna hasbaka Allah: then Allah is your sufficiency. Ibn Kathir glosses it in two words, kafika wahdahu: He suffices you, He alone. At-Tabari spells out the scope. Allah suffices you against them, and against their deceiving you. His reason looks past the single treaty: Allah has taken it upon Himself to make your religion prevail over the religions, and has guaranteed to make His word the highest and the word of His enemies the lowest. A hidden plan in one negotiation cannot undo a guarantee of that size.",
            "bn": "ফাইন্না হাসবাকাল্লাহ: তাহলে আল্লাহই তোমার জন্য যথেষ্ট। ইবন কাসীর এর অর্থ করেন দুই শব্দে, কাফীকা ওয়াহদাহু: তিনি তোমার জন্য যথেষ্ট, একাই। তাবারী পরিধিটা খুলে বলেন। আল্লাহ তাদের মোকাবিলায় তোমার জন্য যথেষ্ট, তাদের ধোঁকার মোকাবিলাতেও। এর কারণ হিসেবে তিনি একটি চুক্তির গণ্ডি ছাড়িয়ে যান। আল্লাহ নিজেই দায়িত্ব নিয়েছেন তোমার দ্বীনকে সব দ্বীনের উপর বিজয়ী করার, আর নিশ্চয়তা দিয়েছেন তাঁর বাণীকে সবার উপরে আর শত্রুদের কথাকে সবার নিচে রাখার। একটি আলোচনার টেবিলে লুকানো কোনো ফন্দি এত বড় নিশ্চয়তাকে নড়াতে পারে না।"
          },
          {
            "en": "Al-Qurtubi gives hasb as kafi, the one who suffices, and says Allah takes charge of both your sufficiency and your protection, hiyata, a word for guarding someone on every side. He cites a line of poetry to show the usage: when war comes and the staff is split, then enough for you and for ad-Dahhak is an Indian sword. As-Sa'di widens it to all that harms. He suffices you against what hurts you, He undertakes your interests and concerns, and what has already reached you of His sufficiency and help is enough to settle your heart.",
            "bn": "কুরতুবী হাসব শব্দের অর্থ করেন কাফী, অর্থাৎ যিনি যথেষ্ট। তিনি বলেন, তোমার প্রয়োজন মেটানো আর তোমাকে আগলে রাখা, দুটোরই ভার আল্লাহ নিজে নেন। আগলে রাখার জন্য তাঁর শব্দ হিয়াতা, যার মানে চারদিক থেকে ঘিরে রক্ষা করা। শব্দের এই ব্যবহার দেখাতে তিনি একটি কবিতার চরণ আনেন: যুদ্ধ যখন বাধে আর লাঠি দুভাগ হয়ে যায়, তখন তোমার আর দাহহাকের জন্য একখানা হিন্দি তলোয়ারই যথেষ্ট। সা'দী একে সব ক্ষতির ক্ষেত্রে ছড়িয়ে দেন। যা তোমাকে কষ্ট দেয় তার মোকাবিলায় তিনি যথেষ্ট, তোমার স্বার্থ ও প্রয়োজনের দেখাশোনা তিনিই করেন। আর তাঁর কাছ থেকে যে সাহায্য আর যে যথেষ্টতা তুমি আগেই পেয়েছ, তা-ই তোমার মনকে নিশ্চিন্ত করার জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "His Help, and the Believers",
          "bn": "তাঁর সাহায্য, আর মু'মিনরা"
        },
        "p": [
          {
            "en": "Huwa alladhi ayyadaka bi-nasrihi: He is the One who strengthened you with His help. At-Tabari: Allah made you strong by helping you against His enemies. Al-Qurtubi specifies the occasion: He means the day of Badr. As-Sa'di calls it a heavenly aid, help from Allah that nothing can withstand. The argument moves from the past to the future. The One who has already done this is the One making the promise now. Ma'arif al-Qur'an makes the same move, noting that this had been true earlier too.",
            "bn": "হুওয়াল্লাযী আইয়াদাকা বিনাসরিহী: তিনিই তো নিজের সাহায্য দিয়ে তোমাকে শক্তিশালী করেছেন। তাবারীর ব্যাখ্যা: শত্রুদের বিরুদ্ধে তোমাকে সাহায্য করে আল্লাহ তোমাকে শক্তি জুগিয়েছেন। কুরতুবী উপলক্ষটা নির্দিষ্ট করেন: এখানে বদরের দিন উদ্দেশ্য। সা'দী একে বলেন আসমানি সাহায্য, আল্লাহর এমন সাহায্য যার সামনে কিছুই টিকতে পারে না। যুক্তিটা অতীত থেকে ভবিষ্যতের দিকে এগোয়। যিনি আগে এ কাজ করেছেন, তিনিই এখন ওয়াদা দিচ্ছেন। মাআরিফুল কুরআনও একই পথে চলে। সেখানে বলা হয়েছে, এ কথা আগেও সত্য ছিল।"
          },
          {
            "en": "Wa-bi-l-mu'minin: and with the believers. Here the commentators differ over who is meant. At-Tabari says the Ansar, and reports the same from as-Suddi. Al-Qurtubi reports an-Nu'man ibn Bashir saying it was revealed about the Ansar, and al-Baghawi glosses it: the Ansar. Ibn Kathir and the Muyassar say the believers of the Muhajirun and the Ansar together. As-Sa'di keeps it general: aid through the believers, whom Allah appointed to support you. Either way, the believers appear in the verse as something Allah gave him.",
            "bn": "ওয়াবিল মু'মিনীন: আর মু'মিনদের দিয়ে। এখানে কারা উদ্দেশ্য, তা নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। তাবারী বলেন আনসার, আর সুদ্দী থেকেও একই কথা আনেন। কুরতুবী নু'মান ইবন বাশীর (রাঃ)-এর বক্তব্য উদ্ধৃত করেন যে আয়াতটি আনসারদের ব্যাপারে নাযিল হয়েছে। বাগাভীও অর্থ করেন: আনসার। ইবন কাসীর ও মুয়াসসার বলেন মুহাজির ও আনসার, দুই দলের মু'মিনরাই। সা'দী কথাটা সাধারণ রাখেন: মু'মিনদের মাধ্যমে সাহায্য, যাদেরকে আল্লাহ তোমার সহায়তার জন্য দাঁড় করিয়েছেন। যে ব্যাখ্যাই হোক, আয়াতে মু'মিনরা এসেছেন আল্লাহর দেওয়া দান হিসেবে।"
          },
          {
            "en": "The next verse, 8:63, says what made those believers a support: He joined their hearts. Ibn Kathir, under that clause, recalls the wars between the Aws and the Khazraj before Islam, and cites the Prophet's ﷺ address to the Ansar after Hunayn. In Sahih al-Bukhari 4330 he says: \"O, the assembly of Ansar! Didn't I find you astray, and then Allah guided you on the Right Path through me? You were divided into groups, and Allah brought you together through me; you were poor and Allah made you rich through me.\" That narration belongs to the next clause; no tafsir fetched attaches a hadith to the words of 8:62 itself.",
            "bn": "পরের আয়াত ৮:৬৩ বলে দেয়, এই মু'মিনরা কীসের জোরে সহায় হয়ে উঠেছিলেন: তিনি তাদের অন্তর জুড়ে দিয়েছেন। ইবন কাসীর সেই অংশের আলোচনায় ইসলামের আগে আওস ও খাযরাজের যুদ্ধগুলোর কথা মনে করিয়ে দেন। তারপর হুনাইনের পর আনসারদের উদ্দেশে নবী ﷺ-এর ভাষণ উদ্ধৃত করেন। সহীহ বুখারী ৪৩৩০-এ তিনি বলেন: \"হে আনসার সমাজ! আমি কি তোমাদের পথভ্রষ্ট অবস্থায় পাইনি, তারপর আল্লাহ আমার মাধ্যমে তোমাদের সঠিক পথ দেখিয়েছেন? তোমরা ছিলে দলে দলে বিভক্ত, আল্লাহ আমার মাধ্যমে তোমাদের একত্র করেছেন; তোমরা ছিলে অভাবী, আল্লাহ আমার মাধ্যমে তোমাদের সচ্ছল করেছেন।\" এই বর্ণনা পরের অংশের সঙ্গে যুক্ত। দেখা তাফসীরগুলোর কোনোটি ৮:৬২-এর নিজস্ব শব্দের সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Particular to Him",
          "bn": "বিশেষভাবে তাঁর জন্য ওয়াদা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an ties the promise to the Prophet ﷺ himself. It observes that after this verse came down, throughout his life, no deceit or ambush from his enemies brought him harm, and it likens the promise to 5:67, and Allah will protect you from the people. On that basis, citing Bayan al-Qur'an, it concludes that this promise was special to the Prophet ﷺ. As for others, it says, they should make formal arrangements after assessing the conditions they face.",
            "bn": "মাআরিফুল কুরআন এই ওয়াদাকে নবী ﷺ-এর সঙ্গেই যুক্ত করে দেখে। সেখানে বলা হয়েছে, এ আয়াত নাযিল হওয়ার পর তাঁর গোটা জীবনে শত্রুদের কোনো ধোঁকা বা ওত পেতে থাকা আক্রমণ তাঁর ক্ষতি করতে পারেনি। এই ওয়াদাকে সেখানে তুলনা করা হয়েছে ৫:৬৭ আয়াতের সঙ্গে: আল্লাহ তোমাকে মানুষের হাত থেকে রক্ষা করবেন। এর ভিত্তিতে বায়ানুল কুরআনের বরাতে মাআরিফ সিদ্ধান্ত টানে, এ ওয়াদা নবী ﷺ-এর জন্য বিশেষ। অন্যদের ব্যাপারে বলা হয়েছে, তারা পরিস্থিতি যাচাই করে যথাযথ ব্যবস্থা নেবে।"
          },
          {
            "en": "That keeps the verse from being stretched either way. It is not a guarantee that whoever trusts Allah will never be cheated, and it is not a rule for how states should handle wars or treaties today; this article draws no such policy from it. What carries over is the shape of the reasoning. The verse answers a danger no one can see by recalling a favour everyone saw. That shape is open to every believer, on the scale of an ordinary life.",
            "bn": "এতে আয়াতটিকে কোনো দিকেই টেনে লম্বা করার সুযোগ থাকে না। আল্লাহর উপর ভরসা করলে কেউ কখনো প্রতারিত হবে না, এমন নিশ্চয়তা এ আয়াত দেয় না। আজকের রাষ্ট্রগুলো কীভাবে যুদ্ধ বা চুক্তি সামলাবে, তার নিয়মও এটা নয়, আর এ লেখা তা থেকে এমন কোনো নীতি বের করে না। যা থেকে যায়, তা যুক্তির ধরনটা। যে বিপদ কেউ দেখতে পায় না, আয়াত তার জবাব দেয় এমন এক অনুগ্রহ মনে করিয়ে, যা সবাই দেখেছে। সাধারণ জীবনের মাপে এই ধরনটা প্রত্যেক মু'মিনের জন্য খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "When Hearts Stay Unreadable",
          "bn": "মন যখন পড়া যায় না"
        },
        "p": [
          {
            "en": "In daily life the verse's situation returns in small forms. A relative who wronged you asks to make up. A colleague who once worked against you offers to cooperate. A neighbour sends greetings after a long quarrel. The mind asks at once what they are after. Sometimes that question is wisdom; often it is a way of never having to forgive. The verse does not ask you to stop seeing. It asks you not to make certainty about another heart the price of every peace.",
            "bn": "দৈনন্দিন জীবনে আয়াতের এই পরিস্থিতি ছোট ছোট রূপে ফিরে আসে। যে আত্মীয় আপনার উপর অন্যায় করেছিল, সে মিটমাট করতে চায়। যে সহকর্মী একসময় আপনার বিরুদ্ধে কাজ করেছিল, সে এখন সহযোগিতার প্রস্তাব দেয়। লম্বা ঝগড়ার পর প্রতিবেশী সালাম পাঠায়। মন সঙ্গে সঙ্গে প্রশ্ন তোলে, এর মতলবটা কী। কখনো এই প্রশ্ন বিচক্ষণতা, কিন্তু অনেক সময় এটা ক্ষমা না করার একটা বাহানা। আয়াত আপনাকে চোখ বন্ধ করতে বলে না। বলে, অন্যের মনের খবর নিশ্চিত জানাকে প্রতিটি সন্ধির শর্ত বানাবেন না।"
          },
          {
            "en": "Al-Qurtubi's line fits here: their corrupt intentions, if they exist, are not your burden. You answer for your own part: accepting fairly, keeping your word, staying alert to what is actually shown. The rest belongs to the Hearing, the Knowing, who in at-Tabari's words hears what is said when the peace is made and knows what each side keeps inside. Leaving it there is not carelessness. It is what tawakkul, reliance on Allah, means in this passage.",
            "bn": "কুরতুবীর কথাটা এখানে খাটে: তাদের খারাপ নিয়্যাত যদি থেকেও থাকে, তার দায় আপনার নয়। আপনার জবাবদিহি নিজের অংশের জন্য: ন্যায্যভাবে গ্রহণ করা, কথা রাখা, আর যা প্রকাশ্যে দেখা যায় সে ব্যাপারে সজাগ থাকা। বাকিটা সর্বশ্রোতা, সর্বজ্ঞের হাতে। তাবারীর ভাষায়, সন্ধির সময় যা বলা হয় তিনি তা শোনেন, আর প্রত্যেক পক্ষ মনে যা পুষে রাখে তা জানেন। সেখানে ছেড়ে দেওয়া অবহেলা নয়। এই আলোচনায় তাওয়াক্কুল, অর্থাৎ আল্লাহর উপর ভরসার মানে এটাই।"
          },
          {
            "en": "The verse also shows a way to steady a fearful heart: look back. As-Sa'di says that what Allah had already done for the Prophet ﷺ was enough to settle his heart. Most of us can name help we never arranged, and people beside us whom we did not choose. Before a new worry takes over, count them. Then ask Allah, who suffices, to guard you from what you cannot see, and to keep you honest in what you can.",
            "bn": "ভীত মনকে স্থির করার একটা পথও আয়াত দেখায়: পেছনে তাকানো। সা'দী বলেন, আল্লাহ নবী ﷺ-এর জন্য আগে যা করেছেন, তা-ই তাঁর মনকে নিশ্চিন্ত করার জন্য যথেষ্ট ছিল। আমাদের বেশির ভাগই এমন সাহায্যের কথা বলতে পারি, যার ব্যবস্থা আমরা নিজেরা করিনি। এমন মানুষের কথাও, যারা পাশে দাঁড়িয়েছে অথচ তাদের আমরা বেছে নিইনি। নতুন দুশ্চিন্তা মন দখল করার আগে সেগুলো গুনে দেখুন। তারপর যিনি যথেষ্ট, সেই আল্লাহর কাছে দোয়া করুন, যা দেখতে পান না তা থেকে যেন তিনি আপনাকে রক্ষা করেন, আর যা দেখতে পান তাতে যেন সৎ রাখেন।"
          }
        ]
      }
    ]
  },
  "8:64": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, One Open Question",
          "bn": "আট শব্দে একটা খোলা প্রশ্ন"
        },
        "p": [
          {
            "en": "Ya ayyuha an-nabiyyu hasbuka Allahu wa mani ittaba'aka mina al-mu'minin: O Prophet, Allah is enough for you, and whoever follows you of the believers. The verse is eight Arabic words long, and it ties together the passages on either side of it. In 8:62 and 8:63 the Prophet ﷺ has just been told that Allah is enough for him if an offer of peace hides a trick, and that it was Allah who joined the believers' hearts. In 8:65 he will be told to urge those same believers on.",
            "bn": "ইয়া আইয়ুহান নাবিইয়ু হাসবুকাল্লাহু ওয়া মানিত তাবা'আকা মিনাল মু'মিনীন: হে নবী, আল্লাহই তোমার জন্য যথেষ্ট, আর যে মু'মিনরা তোমার অনুসরণ করে। আরবিতে মোটে আটটি শব্দ, আর এটি জুড়ে দেয় দুপাশের দুই অংশকে। ৮:৬২ ও ৮:৬৩ আয়াতে নবী ﷺ সবে শুনেছেন, সন্ধির প্রস্তাবের আড়ালে ফন্দি থাকলেও আল্লাহ তাঁর জন্য যথেষ্ট, আর মু'মিনদের অন্তর জুড়ে দিয়েছেন আল্লাহই। এরপর ৮:৬৫ আয়াতে তাঁকে বলা হবে সেই মু'মিনদেরই উদ্বুদ্ধ করতে।"
          },
          {
            "en": "The first half needs little explaining. Hasbuka Allah was said two verses earlier, and the reflection on 8:62 looks at the word hasb itself. It is the second half that makes the commentators stop. And whoever follows you: are the followers among those for whom Allah is enough, or are they named after Him as also enough for the Prophet ﷺ? Both answers have been given, each with scholars' names behind it. Most of what follows is about that small joint in the sentence.",
            "bn": "প্রথম অর্ধেক নিয়ে বেশি বলার নেই। হাসবুকাল্লাহ কথাটা দুই আয়াত আগেই এসেছে, আর হাসব শব্দটা নিয়ে আলোচনা আছে ৮:৬২ আয়াতের লেখায়। তাফসীরকারেরা থামেন পরের অর্ধেকে এসে। আর যারা তোমার অনুসরণ করে: আল্লাহ যাদের জন্য যথেষ্ট, অনুসারীরা কি তাদের মধ্যে? নাকি আল্লাহর নামের পরে তাদের কথা এসেছে এই অর্থে যে, নবী ﷺ-এর জন্য তারাও যথেষ্ট? দুটো উত্তরই এসেছে, আর দুটোর পেছনেই আলেমদের নাম আছে। এ লেখার বেশির ভাগটাই বাক্যের ওই ছোট্ট জোড়টুকু নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough for You and for Them",
          "bn": "তোমার জন্য, তোমার অনুসারীদের জন্যও"
        },
        "p": [
          {
            "en": "On the first reading the promise covers both. At-Tabari paraphrases it so: Allah is enough for you, and enough for whoever follows you of the believers is Allah. He reports it from ash-Sha'bi by three chains, and the wording shifts a little from chain to chain: enough for those who follow you, for those with you, for those who were present with you. From Ibn Zayd he has: what is enough for you, you and them, is Allah. Ibn Kathir cites ash-Sha'bi as well, and says the like was reported from 'Ata' al-Khurasani.",
            "bn": "প্রথম মতে ওয়াদাটা দুই পক্ষকেই ঘিরে আছে। তাবারী কথাটা এভাবে খুলে বলেন: আল্লাহ তোমার জন্য যথেষ্ট, আর তোমার অনুসারী মু'মিনদের জন্যও যথেষ্ট আল্লাহই। শা'বী থেকে তিনি এ ব্যাখ্যা আনেন তিনটি সনদে, আর একেক সনদে শব্দ একটু একটু বদলায়: যারা তোমার অনুসরণ করে তাদের জন্য, যারা তোমার সঙ্গে আছে তাদের জন্য, যারা তোমার সঙ্গে উপস্থিত ছিল তাদের জন্য। ইবন যায়দ থেকে আনেন: তুমি আর তারা, সবার জন্য যিনি যথেষ্ট তিনি আল্লাহ। ইবন কাসীরও শা'বীর কথা উদ্ধৃত করেন, আর জানান আতা আল-খুরাসানী থেকেও এমনই বর্ণিত আছে।"
          },
          {
            "en": "Others take the verse this way without raising the question. Ibn Kathir's own gloss is in the plural: Allah tells them that He is enough for them, sufficing them, helping them and backing them against their enemy. As-Sa'di explains both halves with the same word, kafi: sufficient for you, and sufficient for your followers among the believers. The Muyassar says that Allah suffices you, and suffices the believers who are with you, against the evil of your enemies. Al-Baghawi, who records both readings, says this is the view of most commentators.",
            "bn": "অন্যরা প্রশ্নটা না তুলেই আয়াতটি এভাবে পড়েন। ইবন কাসীরের নিজের ব্যাখ্যা বহুবচনে: আল্লাহ তাদের জানাচ্ছেন যে তিনি তাদের জন্য যথেষ্ট, শত্রুর মোকাবিলায় তিনিই তাদের ভার নেন, সাহায্য করেন, শক্তি জোগান। সা'দী দুই অর্ধেকই বোঝান এক শব্দে, কাফী: তোমার জন্য যথেষ্ট, তোমার অনুসারী মু'মিনদের জন্যও যথেষ্ট। মুয়াসসার বলে, শত্রুদের অনিষ্টের মোকাবিলায় আল্লাহ তোমার জন্য যথেষ্ট, তোমার সঙ্গের মু'মিনদের জন্যও। বাগাভী দুটো মতই তুলে ধরেন, আর বলেন এটাই বেশির ভাগ তাফসীরকারের মত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Believers at Your Side",
          "bn": "তোমার পাশের মু'মিনরা"
        },
        "p": [
          {
            "en": "The second reading puts the believers on the other side of the sentence. Al-Qurtubi gives it first, under the words it is said: Allah is enough for you, and the Muhajirun and the Ansar are enough for you. He traces it to al-Hasan, and adds that an-Nahhas and others chose it. At-Tabari has it from some of the scholars of Arabic: Allah is enough for you, and so are the believers who follow you in striving against the enemy, not those of them who stay behind. Al-Baghawi records it too, as the view of some.",
            "bn": "অন্য মতে মু'মিনরা চলে আসেন বাক্যের ওপাশে। কুরতুবী 'বলা হয়েছে' বলে এ মতটাই আগে আনেন: আল্লাহ তোমার জন্য যথেষ্ট, আর মুহাজির ও আনসাররাও তোমার জন্য যথেষ্ট। তিনি জানান এটি হাসান থেকে এসেছে, আর নাহহাস ও আরও কেউ কেউ একেই বেছে নিয়েছেন। তাবারী এ কথা আনেন আরবি ভাষার কয়েকজন পণ্ডিতের বরাতে: আল্লাহ তোমার জন্য যথেষ্ট, আর যে মু'মিনরা শত্রুর মোকাবিলায় তোমার সঙ্গে বেরোয় তারাও। যারা পেছনে বসে থাকে তারা নয়। বাগাভীও একে উল্লেখ করেন কারও কারও মত হিসেবে।"
          },
          {
            "en": "Those scholars, at-Tabari says, found support in the words of the next verse, urge the believers to fight, where the believers appear as the people he is to call on. Something else can be set beside it, and this is the article's own remark, not a commentator's: 8:62 has already said that Allah strengthened him with His help and with the believers. So the passage has once named believers among the things Allah gave the Prophet ﷺ. That settles nothing, but it shows why the reading could seem natural to those who held it.",
            "bn": "তাবারী জানান, ওই পণ্ডিতরা দলিল নিয়েছেন পরের আয়াতের কথা থেকে: মু'মিনদের লড়াইয়ে উদ্বুদ্ধ করো। সেখানে মু'মিনরাই সেই মানুষ, যাদের তিনি ডাক দেবেন। এর পাশে আরও একটা কথা রাখা যায়, তবে সেটা এ লেখার নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। ৮:৬২ আয়াতে আগেই বলা হয়েছে, আল্লাহ তাঁকে শক্তিশালী করেছেন নিজের সাহায্য দিয়ে আর মু'মিনদের দিয়ে। মানে নবী ﷺ-কে আল্লাহ যা যা দিয়েছেন, তার মধ্যে মু'মিনদের নাম এ অংশে একবার এসে গেছে। এতে বিতর্ক মেটে না। শুধু বোঝা যায়, মতটা যাঁরা নিয়েছেন তাঁদের কাছে কেন তা স্বাভাবিক লাগতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Word Whoever Attaches",
          "bn": "'যারা' শব্দটা কোথায় জোড়ে"
        },
        "p": [
          {
            "en": "In plain terms, everything depends on where man, whoever, is attached. Join it to the you in enough for you, and the followers share in what he is promised; al-Baghawi says most commentators join it there. At-Tabari ties it to the sense of that you and not to its form, since the meaning is: Allah suffices you, and suffices whoever follows you. Join it instead to the name of Allah, and the followers are named with Him as enough for the Prophet ﷺ.",
            "bn": "সোজা কথায়, সবকিছু নির্ভর করে মান, অর্থাৎ 'যারা', শব্দটা কার সঙ্গে জুড়ছে তার উপর। 'তোমার জন্য যথেষ্ট' কথার 'তোমার' সঙ্গে জুড়লে অনুসারীরাও সেই ওয়াদার ভাগ পায়। বাগাভী বলেন, বেশির ভাগ তাফসীরকার একে সেখানেই জোড়েন। তাবারী জোড়েন 'তোমার' শব্দের অর্থের সঙ্গে, তার বাহ্যিক রূপের সঙ্গে নয়। কারণ কথাটার মানে দাঁড়ায়: আল্লাহ তোমার জন্য যথেষ্ট হন, তোমার অনুসারীদের জন্যও যথেষ্ট হন। আর আল্লাহর নামের সঙ্গে জুড়লে অর্থ হয়, নবী ﷺ-এর জন্য যথেষ্ট বলে আল্লাহর নামের সঙ্গে অনুসারীদের কথাও বলা হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi also records, under the words it is said, a third construction, which reaches the first meaning by another road: and whoever follows you of the believers, Allah is enough for them, a new sentence whose ending is left unsaid. Ma'arif al-Qur'an does not present the matter as a choice at all. Sufficient for the Prophet ﷺ, it says, is Allah in the real sense, and the group of believers in the physical sense. On that account the believers are the help that can be seen. This article leaves the two readings side by side.",
            "bn": "'বলা হয়েছে' বলে কুরতুবী আরও এক গঠনের কথা আনেন, যা ভিন্ন পথে প্রথম অর্থেই পৌঁছায়: আর তোমার অনুসারী মু'মিনরা, আল্লাহ তাদের জন্য যথেষ্ট। অর্থাৎ এখান থেকে নতুন বাক্য, যার শেষটুকু মুখে বলা হয়নি। মাআরিফুল কুরআন ব্যাপারটাকে এটা-না-ওটা হিসেবে দেখেই না। সেখানে বলা হয়েছে, নবী ﷺ-এর জন্য প্রকৃত অর্থে যথেষ্ট আল্লাহ, আর বাহ্যিক অর্থে মু'মিনদের দল। এ হিসেবে মু'মিনরা হলেন চোখে দেখা সাহায্য। এ লেখা দুটি মতকে পাশাপাশিই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Again, but Wider",
          "bn": "আবার বলা, এবার আরও ব্যাপক"
        },
        "p": [
          {
            "en": "Why say it again, two verses after 8:62? Al-Qurtubi meets the question head on: this is not a repetition. In 8:62 the words answered a condition, if they intend to deceive you, and so that was a particular sufficiency. Here, he says, Allah meant it to be general: Allah is enough for you in every state. The sentence has been lifted out of one worry, about one kind of treaty, and laid over whatever the Prophet ﷺ would meet after it.",
            "bn": "৮:৬২ আয়াতের দুই আয়াত পরেই আবার একই কথা কেন? কুরতুবী সরাসরি জবাব দেন: এটা পুনরাবৃত্তি নয়। ৮:৬২ আয়াতে কথাটা এসেছিল একটা শর্তের জবাবে, তারা যদি তোমাকে ধোঁকা দিতে চায়। তাই সেটা ছিল বিশেষ এক ক্ষেত্রের জন্য যথেষ্ট হওয়া। আর এখানে, তিনি বলেন, আল্লাহ কথাটাকে ব্যাপক করতে চেয়েছেন: আল্লাহ সব অবস্থায় তোমার জন্য যথেষ্ট। এক ধরনের চুক্তি নিয়ে যে দুশ্চিন্তা, কথাটা সেখান থেকে তুলে এনে বিছিয়ে দেওয়া হলো নবী ﷺ-এর সামনে যা-ই আসুক তার সবকিছুর উপর।"
          },
          {
            "en": "On the first reading it widens in another direction too, from one man to those behind him. In 8:62 the promise is worded to the Prophet ﷺ alone. Here it begins with him, O Prophet, and then makes room. At-Tabari's paraphrase seems to hear this: the verse calls on the Prophet ﷺ, yet he has Allah speaking to them all, Allah is enough for you in their affair, in the plural. In 3:173 believers say the words for themselves, hasbuna Allah. Here, if this reading is right, they are told it.",
            "bn": "প্রথম মত ধরলে কথাটা আরেক দিকেও ছড়ায়, একজন থেকে তাঁর পেছনের মানুষদের দিকে। ৮:৬২ আয়াতে ওয়াদাটা কেবল নবী ﷺ-কে উদ্দেশ করে। এখানেও শুরু তাঁকে দিয়ে, হে নবী, কিন্তু তারপর অন্যদের জন্যও জায়গা হয়। তাবারীর ব্যাখ্যায় যেন এটাই ধরা পড়ে। আয়াত ডাকছে নবী ﷺ-কে, অথচ তাঁর ব্যাখ্যায় আল্লাহ কথা বলছেন সবার সঙ্গে, বহুবচনে: তাদের ব্যাপারে আল্লাহই তোমাদের জন্য যথেষ্ট। ৩:১৭৩ আয়াতে মু'মিনরা নিজেদের মুখে বলেন হাসবুনাল্লাহ। আর এ মত ঠিক হলে, এখানে কথাটা তাদের শোনানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty in Makkah, or Badr",
          "bn": "মক্কার চল্লিশজন, নাকি বদর"
        },
        "p": [
          {
            "en": "When did it come down? Two accounts are given. Al-Baghawi quotes Sa'id ibn Jubayr: thirty-three men and six women had accepted Islam with the Messenger of Allah ﷺ, then 'Umar ibn al-Khattab (RA) accepted it and the forty were complete, and this verse came down. Al-Qurtubi has the same from Ibn 'Abbas (RA), with a note he credits to al-Qushayri: the verse is Makkan, and it was written in a Madinan surah by the command of the Messenger of Allah ﷺ.",
            "bn": "আয়াতটি কখন নাযিল হলো? দুটি বর্ণনা পাওয়া যায়। বাগাভী সাঈদ ইবন জুবাইরের কথা আনেন: আল্লাহর রাসূল ﷺ-এর সঙ্গে ৩৩ জন পুরুষ ও ৬ জন নারী ইসলাম গ্রহণ করেছিলেন। তারপর উমর ইবনুল খাত্তাব (রাঃ) ইসলাম গ্রহণ করলেন, চল্লিশজন পূর্ণ হলো, আর এ আয়াত নাযিল হলো। কুরতুবী একই কথা আনেন ইবন আব্বাস (রাঃ) থেকে। সঙ্গে কুশাইরীর বরাতে জানান, আয়াতটি মক্কী, তবে আল্লাহর রাসূল ﷺ-এর নির্দেশে লেখা হয়েছে একটি মাদানী সূরায়।"
          },
          {
            "en": "Al-Qurtubi then objects: the sira, the record of the Prophet's life, has it otherwise. 'Umar (RA) accepted Islam after a number of Companions had left for Abyssinia, and Ibn Ishaq counts those who reached it, not counting children, as eighty-three men, if 'Ammar ibn Yasir (RA) was one of them, of which he is unsure. Al-Qurtubi does not himself compare that figure with the forty. That the figures sit uneasily together is this article's own remark, and it does not settle the date. In the same place he cites Ibn Mas'ud (RA) on praying at the Ka'ba after 'Umar (RA) accepted Islam, naming no collection.",
            "bn": "এরপর কুরতুবী আপত্তি তোলেন: সীরাতের বিবরণ অন্য কথা বলে। উমর (রাঃ) ইসলাম গ্রহণ করেন সাহাবীদের একটা দল আবিসিনিয়ায় চলে যাওয়ার পরে। আর শিশুদের বাদ দিয়ে যাঁরা সেখানে পৌঁছেছিলেন, ইবন ইসহাকের গণনায় তাঁরা তিরাশিজন পুরুষ, যদি আম্মার ইবন ইয়াসির (রাঃ) তাঁদের একজন হয়ে থাকেন। এ নিয়ে ইবন ইসহাক নিজেই নিশ্চিত নন। সংখ্যাটাকে চল্লিশের সঙ্গে কুরতুবী নিজে মিলিয়ে দেখান না। সংখ্যাগুলো যে সহজে মেলে না, সেটা এ লেখার নিজের কথা, আর তাতে নাযিলের সময় নিয়ে প্রশ্ন মেটে না। একই জায়গায় তিনি উমর (রাঃ)-এর ইসলাম গ্রহণের পর কা'বার কাছে নামায পড়া নিয়ে ইবন মাসউদ (রাঃ)-এর একটি কথাও আনেন, কোনো হাদীসগ্রন্থের নাম ছাড়া।"
          },
          {
            "en": "The other account places it at Badr. Al-Kalbi, in al-Qurtubi, says it came down at al-Bayda', on the Badr expedition, before the fighting. Ma'arif al-Qur'an reports commentators as saying it came before the battle began, so that Muslims few in number and almost without equipment should not be overawed by an enemy far stronger in both. The commentaries read here give no chain for either account, so both are set down and neither is preferred. Nor do they attach any sourced hadith of the Prophet ﷺ to this verse.",
            "bn": "অন্য বর্ণনাটি আয়াতকে নিয়ে যায় বদরে। কুরতুবীর উদ্ধৃতিতে কালবী বলেন, এটি নাযিল হয় বদর অভিযানে, আল-বাইদা নামের জায়গায়, লড়াই শুরুর আগে। মাআরিফুল কুরআনও তাফসীরকারদের বরাতে জানায়, আয়াতটি এসেছিল যুদ্ধ বাধার আগে। উদ্দেশ্য ছিল, সংখ্যায় কম আর প্রায় সরঞ্জামহীন মুসলমানরা যেন দুদিকেই অনেক এগিয়ে থাকা শত্রুকে দেখে ঘাবড়ে না যান। এখানে দেখা তাফসীরগুলো কোনো বর্ণনারই সনদ দেয় না। তাই দুটোই তুলে ধরা হলো, কোনোটিকে এগিয়ে রাখা হলো না। নবী ﷺ-এর কোনো সূত্রসহ হাদীসও তারা এ আয়াতের সঙ্গে যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Condition Inside the Promise",
          "bn": "ওয়াদার ভেতরের শর্ত"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as a promise, and says what it rests on. It is made to Allah's believing servants who follow His Messenger, and it promises them sufficiency and help against their enemies. When they bring the cause, which is faith and following, He will certainly suffice them in whatever concerns them, in religion and in this world. Then comes the line that carries the most: the sufficiency fails to come only when its condition fails. He does not leave the promise hanging in the air; he shows where it is tied.",
            "bn": "সা'দী আয়াতটিকে পড়েন ওয়াদা হিসেবে, আর বলে দেন ওয়াদাটা কীসের উপর দাঁড়িয়ে। এ ওয়াদা আল্লাহর সেই মু'মিন বান্দাদের জন্য, যারা তাঁর রাসূলের অনুসরণ করে। তাতে আছে তাদের জন্য যথেষ্ট হওয়া আর শত্রুর বিরুদ্ধে সাহায্য। তারা যখন এর উপায়টা নিয়ে আসে, মানে ঈমান আর অনুসরণ, তখন দ্বীন ও দুনিয়ার যা কিছু তাদের ভাবায়, তিনি অবশ্যই তাতে তাদের জন্য যথেষ্ট হবেন। তারপর আসে সবচেয়ে ভারী কথাটা: এই যথেষ্ট হওয়া তখনই আসে না, যখন তার শর্ত পূরণ হয় না। ওয়াদাটা তিনি শূন্যে ঝুলিয়ে রাখেন না, দেখিয়ে দেন তা কোথায় বাঁধা।"
          },
          {
            "en": "Both parts of that condition are in the verse's own words: ittaba'aka, follows you, and mina al-mu'minin, of the believers. So the comfort in it carries a question, less about how strong the opposition is than about whether I am still following. It is a question to put to oneself. As-Sa'di states a rule about a promise; he does not hand anyone a way to read another person's hardship as proof of weak faith, and nothing here should be used that way.",
            "bn": "শর্তের দুটো দিকই আয়াতের নিজের শব্দে আছে: ইত্তাবা'আকা, তোমার অনুসরণ করে, আর মিনাল মু'মিনীন, মু'মিনদের মধ্য থেকে। তাই এই সান্ত্বনার ভেতরে একটা প্রশ্নও লুকিয়ে আছে। বিরোধীরা কত শক্তিশালী, প্রশ্নটা তা নিয়ে ততটা নয়, যতটা আমি এখনো অনুসরণে আছি কি না তা নিয়ে। প্রশ্নটা নিজেকে করার। সা'দী বলেছেন একটা ওয়াদার নিয়ম। কারও কষ্ট দেখে তার ঈমান দুর্বল বলে ধরে নেওয়ার হাতিয়ার তিনি কারও হাতে তুলে দেননি, এ লেখার কোনো কথাও সে কাজে লাগানো চলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting Without Being Frightened",
          "bn": "গুনেও ভয় না পাওয়া"
        },
        "p": [
          {
            "en": "Several commentators hear the verse against a background of numbers. At-Tabari has Allah tell them to stand up to their enemy and not let the other side's many and their own few alarm them, for He supports them with His help. Ibn Kathir says He is enough for them even if the enemy's numbers are great and their reinforcements keep arriving, and even if the believers are few. Ma'arif al-Qur'an says the Prophet ﷺ is comforted here, and need not fear an enemy however big or well equipped. The figures themselves belong to 8:65.",
            "bn": "কয়েকজন তাফসীরকার আয়াতটি শোনেন সংখ্যার হিসাবের পটভূমিতে। তাবারীর ব্যাখ্যায় আল্লাহ তাদের বলছেন শত্রুর সামনে দাঁড়াতে। ওদের সংখ্যা বেশি আর নিজেদের সংখ্যা কম দেখে তারা যেন ঘাবড়ে না যায়, কারণ আল্লাহ নিজের সাহায্য দিয়ে তাদের শক্তি জোগাচ্ছেন। ইবন কাসীর বলেন, শত্রু সংখ্যায় যত বেশিই হোক, একের পর এক তাদের সাহায্যকারী দল আসতে থাকুক, আর মু'মিনরা যত কমই হোক, আল্লাহ তাদের জন্য যথেষ্ট। মাআরিফুল কুরআন বলে, এখানে নবী ﷺ-কে সান্ত্বনা দেওয়া হচ্ছে। শত্রু যত বড় বা যত সুসজ্জিতই হোক, তাঁর ভয়ের কারণ নেই। সংখ্যার হিসাবটা অবশ্য ৮:৬৫ আয়াতের বিষয়।"
          },
          {
            "en": "This should be said plainly. The verse spoke to the Prophet ﷺ and those who followed him about opponents they faced then, whether in Makkah or on the way to Badr. What it gives is reassurance. It orders no one today to fight, and it licenses no violence or hostility against any living person or community. Nor can a group quote it to claim that Allah must be on its side: the promise is tied to faith and following, and no one can certify those for himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত কথা বলেছে নবী ﷺ ও তাঁর অনুসারীদের সঙ্গে, তখন তাঁদের সামনে যে প্রতিপক্ষ ছিল তাদের ব্যাপারে, সেটা মক্কায় হোক বা বদরের পথে। আয়াতটি যা দেয় তা হলো আশ্বাস। আজকের কাউকে এটি লড়াইয়ের আদেশ দেয় না, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে সহিংসতা বা শত্রুতার অনুমতিও দেয় না। কোনো দল এ আয়াত শুনিয়ে দাবি করতে পারে না যে আল্লাহ তাদের পক্ষে আছেনই। ওয়াদাটা ঈমান ও অনুসরণের সঙ্গে বাঁধা, আর নিজের ব্যাপারে সেই সনদ কেউ নিজে দিতে পারে না।"
          },
          {
            "en": "What a reader can carry from it is small and daily. We count who agrees with us, who will come if we call, what is left at the end of the month. The verse does not forbid counting; on the second reading it even counts the believers. It only puts Allah before the count. And each reading leaves something to do. On the first, a follower is someone looked after, so keep following. On the second, a believer is someone who stands beside another, so be that person where you can.",
            "bn": "পাঠক এখান থেকে যা নিয়ে যেতে পারেন, তা ছোট আর প্রতিদিনের। আমরা গুনি কে আমাদের সঙ্গে একমত, ডাকলে কে আসবে, মাসের শেষে হাতে কত থাকবে। গুনতে আয়াতটি মানা করে না, দ্বিতীয় মতে তো মু'মিনদেরও হিসাবে ধরে। শুধু সব হিসাবের আগে বসায় আল্লাহকে। আর দুটো মতই হাতে কিছু কাজ দিয়ে যায়। প্রথম মতে অনুসারী হলো সেই মানুষ, যার ভার আল্লাহ নেন। তাহলে অনুসরণে লেগে থাকুন। দ্বিতীয় মতে মু'মিন হলো সেই মানুষ, যে আরেকজনের পাশে দাঁড়ায়। তাহলে যেখানে পারেন, সেই মানুষটা হোন।"
          }
        ]
      }
    ]
  },
  "8:65": {
    "sections": [
      {
        "h": {
          "en": "Rousing Those Who Follow",
          "bn": "অনুসারীদের জাগিয়ে তোলা"
        },
        "p": [
          {
            "en": "Ya ayyuha an-nabiyyu harridi al-mu'minina 'ala al-qital: O Prophet, urge the believers to fight. The verse before told him that Allah is enough for him and for the believers who follow him, and this one turns that sufficiency into a task. Ibn Kathir glosses harrid as urge them and spur them on; al-Qurtubi as urge them and press them. At-Tabari names both sides: urge those who follow you and believe what you brought to fight the idolaters who turned their backs on the truth.",
            "bn": "ইয়া আইয়ুহান নাবিয়্যু হাররিদিল মু'মিনীনা 'আলাল কিতাল: হে নবী, মু'মিনদের যুদ্ধে উদ্বুদ্ধ করুন। আগের আয়াত তাঁকে জানিয়েছিল, আল্লাহই তাঁর জন্য যথেষ্ট, আর যথেষ্ট সেই মু'মিনদের জন্যও যারা তাঁকে অনুসরণ করে। এ আয়াত সেই ভরসাকে একটা কাজে রূপ দেয়। ইবন কাসীর হাররিদ শব্দের অর্থ করেন: তাদের তাগিদ দিন, উসকে দিন। কুরতুবী বলেন: তাদের উৎসাহ দিন, জোর দিয়ে বলুন। তাবারী দুই পক্ষেরই নাম নেন। যারা আপনাকে মানে আর আপনার আনা সত্যকে সত্য বলে বিশ্বাস করে, তাদের উদ্বুদ্ধ করুন সেই মুশরিকদের বিরুদ্ধে লড়তে, যারা সত্য থেকে মুখ ফিরিয়ে চলে গেছে।"
          },
          {
            "en": "Al-Qurtubi pauses on the word. Harada 'ala al-amr, he says, means the same as persisted at it and kept to it. And al-harid is one who has come near to perishing, as in 12:85, until you become harad, which he explains as wasting away with grief until near to death. As-Sa'di widens the means of urging to everything that strengthens resolve: making the struggle desirable, warning against its opposite, recounting the merits of courage and patience, and naming cowardice as a base trait that lessens both religion and manliness.",
            "bn": "কুরতুবী শব্দটির কাছে একটু থামেন। তাঁর মতে হারাদা 'আলাল আমর মানে কোনো কাজে লেগে থাকা, তা আঁকড়ে ধরে রাখা। আর আল-হারিদ হলো এমন একজন, যে ধ্বংসের কাছাকাছি পৌঁছে গেছে। ১২:৮৫ আয়াতে আছে, হাত্তা তাকূনা হারাদা: যতক্ষণ না তুমি হারাদ হয়ে যাও। কুরতুবী এর ব্যাখ্যা দেন দুঃখে গলে গলে মৃত্যুর কিনারায় পৌঁছানো। সা'দী উদ্বুদ্ধ করার পথকে আরও চওড়া করেন। যা কিছু মনোবল বাড়ায় সবই এর অংশ: জিহাদের প্রতি আগ্রহ জাগানো, তার উল্টোটা থেকে সাবধান করা, সাহস ও ধৈর্যের ফজিলত বলা। আর কাপুরুষতাকে তিনি বলেন নিচু স্বভাব, যা দ্বীন আর মানবিক মর্যাদা দুটোকেই খাটো করে।"
          },
          {
            "en": "Ibn Kathir illustrates the urging with Badr. Sahih Muslim 1901 has it from Anas: as the idolaters drew near, the Prophet ﷺ told his Companions to rise to a Garden as wide as the heavens and the earth. 'Umayr ibn al-Humam (RA) asked if it was truly that wide, was told yes, and said bakh, bakh, hoping to be among its people; he was told he was. He began eating some dates, said that to live until he finished them would be a long life, threw them down, and fought until he was killed. Muslim does not tie the report to this verse.",
            "bn": "ইবন কাসীর এই উদ্বুদ্ধ করার উদাহরণ টানেন বদর থেকে। ঘটনাটি আছে সহীহ মুসলিমে (১৯০১), আনাস (রাঃ)-এর বর্ণনায়। মুশরিকরা কাছে এগিয়ে এলে নবী ﷺ সাহাবিদের বললেন, ওঠো সেই জান্নাতের দিকে, যার প্রশস্ততা আসমান ও জমিনের সমান। উমাইর ইবনুল হুমাম (রাঃ) জিজ্ঞেস করলেন, সত্যিই কি এত প্রশস্ত? উত্তর এল, হ্যাঁ। তিনি বলে উঠলেন, বাখ বাখ! কেন এমন বললেন জানতে চাইলে বললেন, আশা করি আমি তার বাসিন্দা হব। তাঁকে বলা হলো, তুমি তার বাসিন্দাদেরই একজন। তিনি কয়েকটা খেজুর বের করে খেতে শুরু করলেন। তারপর বললেন, এগুলো শেষ করা পর্যন্ত বেঁচে থাকলে সে তো লম্বা জীবন, আর খেজুরগুলো ছুড়ে ফেলে দিলেন। তারপর লড়লেন, শহীদ হলেন। মুসলিম এ বর্ণনাকে এই আয়াতের সঙ্গে জোড়েননি; ইবন কাসীর এটি এনেছেন উদ্বুদ্ধ করার একটা ছবি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Worded as Good News",
          "bn": "সুসংবাদের ভাষায় আদেশ"
        },
        "p": [
          {
            "en": "In yakun minkum 'ishruna sabiruna yaghlibu mi'atayn: if there are twenty of you, steadfast, they will overcome two hundred; and a hundred will overcome a thousand of those who disbelieve. Ibn Kathir reads the arithmetic plainly, each one for ten, and introduces the clause as Allah giving the believers good news and commanding them in the same breath. As-Sa'di says the same: one stands in proportion to ten of the disbelievers. Al-Qurtubi names the form. It is the wording of a statement, he says, carrying a promise on a condition: if twenty of you hold firm, they will overcome.",
            "bn": "ইন ইয়াকুন মিনকুম 'ইশরূনা সাবিরূনা ইয়াগলিবূ মিআতাইন: তোমাদের মধ্যে ২০ জন অটল থাকলে তারা দুইশো জনের উপর জয়ী হবে, আর একশো জন জয়ী হবে কাফিরদের এক হাজারের উপর। ইবন কাসীর হিসাবটা সোজাসুজি পড়েন: প্রত্যেকে ১০ জনের বিপরীতে। তাঁর ভাষায় আল্লাহ এখানে একই সঙ্গে মু'মিনদের সুসংবাদ দিচ্ছেন আর আদেশও দিচ্ছেন। সা'দীও একই কথা বলেন: একজন কাফিরদের দশজনের সমান অনুপাতে। কুরতুবী বাক্যের ধরনটা চিনিয়ে দেন। শব্দে এটা খবর, কিন্তু ভেতরে আছে শর্তযুক্ত প্রতিশ্রুতি: তোমাদের ২০ জন যদি অটল থাকে, তবে তারা জয়ী হবে।"
          },
          {
            "en": "Why read a duty into a sentence that seems only to predict? At-Tabari answers from the next verse. The verse comes out in the form of a statement, he says, but its meaning is a command, and the proof is 8:66: now Allah has lightened for you. There is no lightening except after a heaviness. Had ten standing against a hundred been merely recommended, the lightening would have had no point, since it is a permission to leave what was required. He adds a general rule: any statement promising reward for a deed and punishment for leaving it carries the sense of a command.",
            "bn": "যে বাক্য শুধু ভবিষ্যতের খবর দিচ্ছে বলে মনে হয়, তার ভেতরে দায়িত্ব খুঁজব কেন? তাবারী উত্তর দেন পরের আয়াত থেকে। তিনি বলেন, আয়াতটা খবরের আকারে এসেছে, কিন্তু অর্থ আদেশের। প্রমাণ ৮:৬৬ আয়াত: এখন আল্লাহ তোমাদের বোঝা হালকা করেছেন। ভারী না হলে হালকা করার প্রশ্নই ওঠে না। একশো জনের সামনে ১০ জনের টিকে থাকা যদি শুধু পছন্দনীয় কাজ হতো, ফরজ না হতো, তবে হালকা করার কোনো মানে থাকত না। কারণ হালকা করা মানেই আগে যা বাধ্যতামূলক ছিল তা ছাড়ার অনুমতি। তিনি একটা সাধারণ নিয়মও যোগ করেন: আল্লাহর যে কোনো বাণীতে কোনো কাজের জন্য পুরস্কার আর তা ছাড়ার জন্য শাস্তির কথা থাকলে, তা আদেশের অর্থ বহন করে।"
          },
          {
            "en": "Then why the form of news at all? Ma'arif al-Qur'an calls it the style of a welcome announcement: the purpose was to make it unlawful for a hundred to run from a thousand, but the wording strengthens hearts with a promise of safety and victory, where a bare law in the imperative would have weighed heavily. As-Sa'di, on 8:66, adds a fine point: the wording of news strengthens the believers' hearts and gives them glad tidings that they will overcome.",
            "bn": "তাহলে খবরের ভঙ্গি কেন? মাআরিফুল কুরআন একে বলে সুখবর ঘোষণার ধরন। উদ্দেশ্য ছিল এক হাজারের সামনে থেকে একশো জনের পালানো নিষিদ্ধ করা। কিন্তু খবরের ভাষা নিরাপত্তা আর বিজয়ের প্রতিশ্রুতি দিয়ে মনকে শক্ত করে। আদেশের ভাষায় সরাসরি আইন হিসেবে এলে কথাটা মনের উপর ভারী হয়ে চাপত। ৮:৬৬ আয়াতের আলোচনায় সা'দী একটা সূক্ষ্ম কথা যোগ করেন: খবরের ভাষা মু'মিনদের মন মজবুত করে, আর সুসংবাদ দেয় যে তারা জয়ী হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Twenty Who Hold Their Ground",
          "bn": "মাটি আঁকড়ে থাকা বিশজন"
        },
        "p": [
          {
            "en": "The numbers hang on one word, sabirun, steadfast. At-Tabari glosses it as steadfast when they meet the enemy, reckoning their lives with Allah and standing firm against their foe. Al-Baghawi gives muhtasibun, those who count what they bear toward Allah's reward. The verse puts the word on the twenty only, and leaves the hundred bare; al-Baghawi and the Muyassar both carry it over, a hundred steadfast, as 8:66 also does. On these glosses the promise of overcoming is made to twenty who stand firm with a reckoning, not to twenty bodies.",
            "bn": "সংখ্যাগুলো ঝুলে আছে একটি শব্দের উপর: সাবিরূন, অটল। তাবারী এর ব্যাখ্যা দেন, শত্রুর মুখোমুখি হলে যারা অটল থাকে, নিজের প্রাণের হিসাব আল্লাহর কাছে রাখে, আর শত্রুর সামনে স্থির দাঁড়িয়ে থাকে। বাগাভী বলেন মুহতাসিবূন, অর্থাৎ যা সইছে তা আল্লাহর প্রতিদানের খাতায় লিখে রাখে যারা। আয়াত শব্দটা বসিয়েছে শুধু ২০ জনের সঙ্গে, একশো জনের সঙ্গে নয়। বাগাভী আর মুয়াসসার দুজনেই সেটা টেনে আনেন একশো জনের সঙ্গেও, যেমন ৮:৬৬ আয়াতেও আছে। এ ব্যাখ্যা অনুযায়ী জয়ের প্রতিশ্রুতি বিশটা দেহকে দেওয়া হয়নি। দেওয়া হয়েছে সেই বিশজনকে, যারা হিসাব রেখে অটল থাকে।"
          },
          {
            "en": "As-Sa'di, writing on the next verse, raises a second objection. The condition that they be steadfast, trained in patience, implies that where they are not, they may withdraw even when they are fewer than double, if harm is most likely. He answers that tying the number to the steadfast is itself an urging toward patience: you are meant to take up the causes that produce it. Once they do, the causes of faith and the material causes together become good news that the victory Allah announced for this small number will come.",
            "bn": "পরের আয়াতের আলোচনায় সা'দী দ্বিতীয় একটা আপত্তি তোলেন। অটল থাকার শর্ত, অর্থাৎ ধৈর্যে অভ্যস্ত হওয়ার শর্ত থেকে বোঝা যায়, তারা যদি অটল না হয়, তবে সংখ্যায় দ্বিগুণের চেয়ে কম হলেও সরে আসা জায়েজ, যদি ক্ষতির আশঙ্কাই প্রবল হয়। তাঁর জবাব: সংখ্যাটাকে অটলদের সঙ্গে বাঁধাটাই ধৈর্যের দিকে একটা তাগিদ। মানে, যে উপায়ে ধৈর্য জন্মায় সেই উপায়গুলো তোমাদের ধরতে হবে। তারা তা ধরলে ঈমানের উপায় আর বস্তুগত উপায় মিলে সুসংবাদ হয়ে দাঁড়ায় যে, এই অল্প সংখ্যার জন্য আল্লাহ যে বিজয়ের কথা বলেছেন, তা আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fighting Without Knowing Why",
          "bn": "কেন লড়ছে তা না জেনে"
        },
        "p": [
          {
            "en": "Bi-annahum qawmun la yafqahun: because they are a people who do not understand. At-Tabari reads the cause in the fighters' hearts. The idolaters fight with no hope of reward, seeking no wage and reckoning nothing, because they have not understood that Allah has bound Himself to give those who fight for His reward what He promised. So they do not stand firm when the meeting is real, afraid of being killed and losing their world. Al-Baghawi says much the same. Ibn Ishaq, as at-Tabari relays him, puts it shortly: they fight on no intention and no right, with no knowledge of good or evil.",
            "bn": "বিআন্নাহুম কাওমুন লা ইয়াফকাহূন: কারণ তারা এমন এক সম্প্রদায়, যারা বোঝে না। তাবারী এর কারণ খোঁজেন যোদ্ধাদের অন্তরে। মুশরিকরা লড়ে কোনো প্রতিদানের আশা ছাড়া। তারা পারিশ্রমিক চায় না, আল্লাহর কাছে কিছুর হিসাবও রাখে না। কারণ তারা বোঝেনি যে, আল্লাহর প্রতিদানের আশায় যারা লড়ে, তাদেরকে প্রতিশ্রুত জিনিস দেওয়া আল্লাহ নিজের উপর অবধারিত করে রেখেছেন। তাই লড়াই সত্যিই জমে উঠলে তারা টিকে থাকে না। মারা পড়ার আর দুনিয়া হারানোর ভয় তাদের পিছু হটায়। বাগাভীর কথাও প্রায় এমনই। তাবারী ইবন ইসহাকের যে কথা আনেন তা আরও সংক্ষিপ্ত: তারা লড়ে কোনো নিয়ত ছাড়া, কোনো হক ছাড়া, ভালো-মন্দের কোনো জ্ঞান ছাড়া।"
          },
          {
            "en": "The Muyassar and as-Sa'di locate the lack in knowledge: they have no knowledge of what Allah has prepared for those who strive in His way, so they fight for high standing in the land and for corruption in it. As-Sa'di then turns to the believers. You understand the purpose of fighting, he says: to raise the word of Allah, make His religion prevail, defend His Book and attain the greatest success with Him, and each of these is a spur to courage. Earlier he quotes 4:104: if you are suffering, they suffer as you suffer, and you hope from Allah what they do not hope.",
            "bn": "মুয়াসসার আর সা'দী ঘাটতিটা দেখেন জ্ঞানের জায়গায়। আল্লাহর পথে যারা জিহাদ করে, তাদের জন্য আল্লাহ কী প্রস্তুত রেখেছেন, সে জ্ঞান ওদের নেই। তাই ওরা লড়ে জমিনে নিজেদের বড়ত্ব আর সেখানে ফাসাদ ছড়ানোর জন্য। সা'দী এরপর মু'মিনদের দিকে ফেরেন। তিনি বলেন, তোমরা তো লড়াইয়ের উদ্দেশ্য বোঝো: আল্লাহর বাণীকে উঁচু করা, তাঁর দ্বীনকে বিজয়ী করা, তাঁর কিতাবের পক্ষে দাঁড়ানো, আর তাঁর কাছে সবচেয়ে বড় সাফল্য পাওয়া। এর প্রতিটিই সাহসের প্রেরণা। এর আগে তিনি ৪:১০৪ আয়াত উদ্ধৃত করেন: তোমরা যদি কষ্ট পাও, তারাও তো তোমাদের মতোই কষ্ট পায়, আর তোমরা আল্লাহর কাছে যা আশা করো, তারা তা আশা করে না।"
          },
          {
            "en": "Al-Qurtubi, on 8:66, relays Ibn al-'Arabi drawing the same line: Allah tied the ruling to your understanding what you fight for, which is the reward, while they do not know what they fight for. On each of these readings the word yafqahun is not about cleverness or tactics. The verse explains the odds by what each side knows about why it stands there.",
            "bn": "৮:৬৬ আয়াতের আলোচনায় কুরতুবী ইবনুল আরাবীর কথা আনেন, যেখানে একই রেখা টানা হয়েছে। আল্লাহ বিধানটা বেঁধেছেন এই কথার সঙ্গে যে, তোমরা জানো কিসের জন্য লড়ছ, আর তা হলো প্রতিদান। অথচ ওরা জানে না ওরা কিসের জন্য লড়ছে। এই সব ব্যাখ্যাতেই ইয়াফকাহূন শব্দটা চালাকি বা যুদ্ধকৌশলের কথা নয়। আয়াত শক্তির হিসাব মেলায় এ দিয়ে যে, কোন পক্ষ জানে সে কেন সেখানে দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Became Two",
          "bn": "দশ থেকে নেমে দুই"
        },
        "p": [
          {
            "en": "The other half of this ruling is 8:66, and the two verses are read together. Al-Bukhari has Ibn 'Abbas (RA) on the change by two routes. Through 'Amr ibn Dinar, in 4652: it was written for them that one should not flee from ten, and Sufyan, the sub-narrator, sometimes said twenty from two hundred; then 8:66 came down, and it was written that a hundred should not flee from two hundred. Through 'Ikrima, in 4653, the report gives the reason the change came.",
            "bn": "এ বিধানের বাকি অর্ধেক ৮:৬৬ আয়াতে, আর আয়াত দুটি একসঙ্গেই পড়া হয়। বুখারী ইবন আব্বাস (রাঃ)-এর কাছ থেকে এই পরিবর্তনের কথা এনেছেন দুটি সূত্রে। আমর ইবন দীনারের সূত্রে (৪৬৫২): তাদের উপর লিখে দেওয়া হলো, একজন ১০ জনের সামনে থেকে পালাবে না। বর্ণনাকারী সুফিয়ান কখনো কখনো বলতেন, ২০ জন দুইশো জনের সামনে থেকে পালাবে না। তারপর ৮:৬৬ নাজিল হলো, আর লিখে দেওয়া হলো, একশো জন দুইশো জনের সামনে থেকে পালাবে না। ইকরিমার সূত্রে (৪৬৫৩) বর্ণনাটি জানায় পরিবর্তনটা কেন এল।"
          },
          {
            "en": "In al-Bukhari 4653: \"When the Verse:--'If there are twenty steadfast amongst you (Muslims), they will overcome two hundred (non-Muslims).' was revealed, it became hard on the Muslims when it became compulsory that one Muslim ought not to flee (in war) before ten (non-Muslims). So (Allah) lightened the order by revealing: '(But) now Allah has lightened your (task) for He knows that there is weakness in you. So if there are of you one-hundred steadfast, they will overcome two-hundred (non-Muslims).' So when Allah reduced the number of enemies which Muslims should withstand, their patience and perseverance against the enemy decreased as much as their task was lightened for them.\"",
            "bn": "সহীহ বুখারী ৪৬৫৩, ইবন আব্বাস (রাঃ) বলেন: \"যখন নাজিল হলো, 'তোমাদের মধ্যে ২০ জন অটল থাকলে তারা দুইশো জনের উপর জয়ী হবে', তখন মুসলিমদের উপর তা কঠিন হয়ে গেল, কারণ তাদের উপর ফরজ করা হলো যে একজন ১০ জনের সামনে থেকে পালাবে না। তারপর হালকা করার বিধান এল। আল্লাহ বললেন, 'এখন আল্লাহ তোমাদের বোঝা হালকা করেছেন, তিনি জানেন তোমাদের মধ্যে দুর্বলতা আছে। কাজেই তোমাদের মধ্যে একশো জন অটল থাকলে তারা দুইশো জনের উপর জয়ী হবে।' আল্লাহ যখন সংখ্যার দিক থেকে তাদের বোঝা হালকা করলেন, তখন যতটুকু হালকা করা হলো, ধৈর্যও ততটুকু কমে গেল।\""
          }
        ]
      },
      {
        "h": {
          "en": "Repealed, or Only Relieved",
          "bn": "রহিত, নাকি শুধু হালকা"
        },
        "p": [
          {
            "en": "Was 8:65 repealed, or only lightened? The commentators answer differently, and partly over a name. Ibn Kathir says it outright: then this command was abrogated, and the good news remained. At-Tabari concludes from the argument above that the ruling of 8:66 abrogates the ruling of 8:65, and the reports he gathers use the same word: Ibn 'Abbas through 'Ata', He abrogated it with the other verse; through 'Ali ibn Abi Talha, so the first command was abrogated; 'Ikrima and al-Hasan, then it was abrogated; as-Suddi, Allah abrogated it from them.",
            "bn": "৮:৬৫ কি রহিত হয়ে গেছে, নাকি শুধু হালকা করা হয়েছে? তাফসীরকারদের উত্তর ভিন্ন, আর মতভেদের একটা অংশ নাম নিয়ে। ইবন কাসীর সোজাসুজি বলেন: তারপর এই আদেশ রহিত হলো, আর সুসংবাদটা রয়ে গেল। তাবারী আগের যুক্তি থেকে সিদ্ধান্তে আসেন যে, ৮:৬৬ আয়াতের বিধান ৮:৬৫ আয়াতের বিধানকে রহিত করেছে। তিনি যে বর্ণনাগুলো জড়ো করেন, সেগুলোতেও একই শব্দ। আতার সূত্রে ইবন আব্বাস (রাঃ): তিনি অন্য আয়াত দিয়ে একে রহিত করলেন। আলী ইবন আবী তালহার সূত্রে: ফলে প্রথম আদেশ রহিত হলো। ইকরিমা ও হাসান: তারপর তা রহিত হলো। সুদ্দী: আল্লাহ তাদের থেকে তা রহিত করলেন।"
          },
          {
            "en": "Al-Qurtubi weighs it the other way. The hadith of Ibn 'Abbas shows that the ratio was an obligation, he says; when it proved hard, the obligation was brought down to one standing against two. On this view it is a lightening, not an abrogation, and he calls that view good. He then records al-Qadi Ibn at-Tayyib's position that when part of a ruling, one of its features or its number is changed, it may be called abrogation, since what remains is no longer the first ruling but another, and he notes that this point is itself disputed.",
            "bn": "কুরতুবী পাল্লাটা অন্য দিকে ঝোঁকান। তিনি বলেন, ইবন আব্বাস (রাঃ)-এর হাদিস দেখায় যে অনুপাতটা ছিল ফরজ। যখন তা কঠিন হয়ে দাঁড়াল, তখন ফরজটা নামিয়ে আনা হলো একজনের দুজনের সামনে টিকে থাকায়। এ মত অনুযায়ী এটা হালকা করা, রহিত করা নয়। কুরতুবী এ মতকে বলেন উত্তম। এরপর তিনি কাযী ইবনুত তায়্যিবের অবস্থান উল্লেখ করেন: কোনো বিধানের একাংশ, তার কোনো বৈশিষ্ট্য বা তার সংখ্যা বদলে গেলে তাকে রহিত বলা যায়, কারণ যা থাকে তা আর প্রথম বিধান নয়, অন্য একটা। আর কুরতুবী জানিয়ে দেন, এ বিষয়েও মতভেদ আছে।"
          },
          {
            "en": "A second question is when the stricter ratio applied. Mujahid, in at-Tabari, says it was for the Companions on the day of Badr; al-Baghawi says the same, and Ma'arif al-Qur'an places it at Badr, the first battle, when the Muslims were few. Al-Qurtubi relays Ibn al-'Arabi calling it a mistake to say the verse was for Badr and then abrogated, since it was never reported that the idolaters lined up against the Muslims at that ratio.",
            "bn": "দ্বিতীয় প্রশ্ন হলো, কড়া অনুপাতটা কখন প্রযোজ্য ছিল। তাবারীর বর্ণনায় মুজাহিদ বলেন, এটা ছিল বদরের দিন সাহাবিদের জন্য। বাগাভীও তাই বলেন, আর মাআরিফুল কুরআনও একে বদরের সঙ্গে জোড়ে, যা ছিল প্রথম যুদ্ধ, যখন মুসলমানরা সংখ্যায় ছিল অল্প। কুরতুবী ইবনুল আরাবীর কথা আনেন, যিনি বলেন আয়াতটা বদরের জন্য ছিল আর পরে রহিত হয়েছে, এ কথা ভুল। কারণ কখনো বর্ণিত হয়নি যে মুশরিকরা ওই অনুপাতে মুসলমানদের সামনে সারি বেঁধেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling Bound to Its Field",
          "bn": "নিজের ময়দানে বাঁধা বিধান"
        },
        "p": [
          {
            "en": "A plain boundary belongs here. The verse addressed the Prophet ﷺ and the believers under his command, in the battles of his lifetime, and fixed how far a soldier in the ranks had to hold before withdrawing was allowed. Ma'arif al-Qur'an calls it a law of war setting the limit to which standing firm was obligatory. It is a battlefield ruling of its time, lightened by the very next verse. It licenses no violence today by any person or group, and it describes no living person or community.",
            "bn": "এখানে একটা স্পষ্ট সীমা টানা দরকার। আয়াতটি সম্বোধন করেছে নবী ﷺ আর তাঁর নেতৃত্বে থাকা মু'মিনদের, তাঁর জীবদ্দশার যুদ্ধগুলোতে। এটি ঠিক করে দিয়েছিল, সারিতে দাঁড়ানো একজন সৈনিককে কতটা পর্যন্ত টিকে থাকতে হবে, তারপর সরে আসার অনুমতি। মাআরিফুল কুরআন একে বলে যুদ্ধের আইন, যা স্থির থাকা কতদূর ফরজ তার সীমা বেঁধে দেয়। এটি সেই সময়ের যুদ্ধক্ষেত্রের বিধান, যা ঠিক পরের আয়াতেই হালকা করা হয়েছে। আজ কোনো ব্যক্তি বা দলকে এ আয়াত কোনো সহিংসতার অনুমতি দেয় না, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বর্ণনাও এটি নয়।"
          },
          {
            "en": "What settled after the lightening was narrow as well. In the report Ibn Kathir and at-Tabari carry from Ibn 'Abbas through 'Ata', if the Muslims were half their enemy they were not to flee, and if they were fewer, fighting was not required of them and they could draw aside. The ruling concerned retreat and its limits in a declared battle, and it was a matter for those who carried that command.",
            "bn": "হালকা করার পর যা স্থির হলো, তার পরিসরও ছিল সরু। আতার সূত্রে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা ইবন কাসীর ও তাবারী আনেন, তাতে আছে: মুসলমানরা শত্রুর অর্ধেক হলে তারা পালাবে না। আর তার চেয়ে কম হলে লড়াই তাদের উপর বাধ্যতামূলক নয়, তারা সরে যেতে পারে। বিধানটা ছিল ঘোষিত যুদ্ধে পিছু হটা আর তার সীমা নিয়ে, আর তা ছিল সেই নেতৃত্বের দায়িত্বে থাকা মানুষদের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Sized to the Burden",
          "bn": "বোঝার মাপে ধৈর্য"
        },
        "p": [
          {
            "en": "Two sayings carry the verse beyond the field. Ibn 'Abbas closes his report with a measure: when the number was lightened, patience lessened by as much. And in 4652 Sufyan relays Ibn Shubruma saying he saw commanding good and forbidding wrong as like this; al-Baghawi cites him too. On that view a duty comes with a measure, and the measure is fitted to the one who carries it.",
            "bn": "দুটি কথা আয়াতটাকে যুদ্ধের ময়দানের বাইরে নিয়ে আসে। ইবন আব্বাস (রাঃ) তাঁর বর্ণনা শেষ করেন একটা মাপ দিয়ে: সংখ্যা যতটা হালকা হলো, ধৈর্যও ততটা কমল। আর ৪৬৫২ নম্বর বর্ণনায় সুফিয়ান ইবন শুবরুমার কথা আনেন: তাঁর মতে সৎকাজের আদেশ আর অসৎকাজে নিষেধও এমনই। বাগাভীও তাঁর কথা উদ্ধৃত করেন। এ দৃষ্টিতে প্রতিটি দায়িত্ব আসে একটা মাপ নিয়ে, আর মাপটা ঠিক করা হয় যে বহন করবে তার সঙ্গে মিলিয়ে।"
          },
          {
            "en": "As-Sa'di says Allah's mercy and wisdom called for the lightening, because He knew of the weakness. The reader can ask where his own steadfastness is measured, whether he understands what he stands for, and whether he gives the measure asked of him, neither claiming more strength than he has nor using a weakness already allowed for as a reason to give less.",
            "bn": "সা'দী বলেন, আল্লাহ দুর্বলতার কথা জানতেন বলে তাঁর রহমত আর হিকমত হালকা করাটাই চেয়েছে। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: আমার অটল থাকার মাপ কোথায় ঠিক করা আছে? আমি যার জন্য দাঁড়িয়ে আছি, তা কি সত্যিই বুঝি? আর আমার কাছে যতটুকু চাওয়া হয়েছে, তা কি পুরোটা দিই? নিজের যতটা শক্তি নেই ততটার দাবি না করে, আবার যে দুর্বলতার হিসাব আগেই ধরা আছে তাকে কম দেওয়ার অজুহাত না বানিয়ে।"
          }
        ]
      }
    ]
  },
  "8:67": {
    "sections": [
      {
        "h": {
          "en": "Where the Reproach Falls",
          "bn": "ভর্ৎসনাটা পড়ে কোথায়"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan and this is the end of its review of Badr. 8:65 sets a ratio for steadfast men against many, 8:66 lowers it because Allah knows there is weakness among them, and then our verse turns to what was done with the men who had been taken alive. 8:68 says a decree from Allah had already gone ahead of them, 8:69 declares what they took lawful and good, and 8:70 has the Prophet ﷺ address the captives themselves with an offer. The passage moves from reproach to permission to an open door.",
            "bn": "সূরা আনফাল মাদানী, আর বদরের পর্যালোচনা এখানেই শেষ হচ্ছে। ৮:৬৫ আয়াত বহু শত্রুর বিপরীতে অবিচল যোদ্ধাদের জন্য একটা অনুপাত ঠিক করে দেয়, ৮:৬৬ আয়াত সেটা কমিয়ে আনে, কারণ আল্লাহ জানেন তাদের মধ্যে দুর্বলতা আছে। এরপর আমাদের আয়াত আসে জীবিত বন্দী করা লোকদের প্রসঙ্গে: তাদের নিয়ে কী করা হলো। ৮:৬৮ আয়াত বলে, আল্লাহর একটি পূর্বনির্ধারিত সিদ্ধান্ত আগেই হয়ে ছিল; ৮:৬৯ আয়াত তারা যা নিয়েছে তা হালাল ও পবিত্র ঘোষণা করে; আর ৮:৭০ আয়াতে নবী ﷺ সরাসরি বন্দীদের উদ্দেশে একটি প্রস্তাব দেন। অংশটি ভর্ৎসনা থেকে যায় অনুমতিতে, আর সেখান থেকে খোলা দরজায়।"
          },
          {
            "en": "As-Sa'di states plainly whose verse it is: this is a reproach from Allah to His Messenger ﷺ and to the believers on the day of Badr, when they took the idolaters captive and kept them alive for the sake of the ransom. That is how the commentators read it and it is how this article reads it, with the adab the subject requires. The people being corrected here are the Prophet ﷺ and the Companions who had just fought beside him, and the correction was published in the Book they were carrying.",
            "bn": "আয়াতটি কার, সা'দী তা সোজাসুজি বলে দেন: এটি আল্লাহর পক্ষ থেকে তাঁর রাসূলের ﷺ প্রতি আর বদরের দিনে মু'মিনদের প্রতি এক ভর্ৎসনা, যখন তাঁরা মুশরিকদের বন্দী করলেন আর মুক্তিপণের জন্য তাদের জীবিত রাখলেন। মুফাসসিরগণ এভাবেই পড়েন, আর এ লেখাও এভাবেই পড়ে, বিষয়টি যে আদব দাবি করে তা নিয়েই। এখানে যাঁদের শুধরে দেওয়া হচ্ছে তাঁরা নবী ﷺ আর সেই সাহাবীগণ যাঁরা সদ্য তাঁর পাশে লড়েছেন, আর শুধরে দেওয়ার কথাটা প্রকাশ করা হলো সেই কিতাবেই, যা তাঁরা বহন করছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asra, and to Subdue",
          "bn": "আসরা, আর পুরোপুরি পরাভূত করা"
        },
        "p": [
          {
            "en": "At-Tabari begins with the plain sense of the noun: al-asr in the speech of the Arabs is confinement, and a man held is ma'sur, a prisoner. He renders the opening clause as meaning that it is not for a prophet to hold back an idolater he has overpowered, for ransom or for pardon. The verb in the clause that follows is yuthkhin, from a root for thickness and weight, and at-Tabari glosses it as going to the utmost in the matter until they are subdued by force.",
            "bn": "তাবারী শুরু করেন শব্দটির সোজা অর্থ দিয়ে: আরবদের ভাষায় আসর মানে আটকে রাখা, আর আটক লোককে বলা হয় মাসূর, বন্দী। শুরুর অংশটির অর্থ তিনি করেন এভাবে: কোনো নবীর জন্য এটা সংগত নয় যে তিনি কাবু করা কোনো মুশরিককে আটকে রাখবেন, মুক্তিপণের জন্য হোক বা ক্ষমা করার জন্য। এর পরের অংশে যে ক্রিয়া, ইউসখিন, তার ধাতুর মূল অর্থ ঘনত্ব আর ভার; তাবারী এর ব্যাখ্যা করেন, ব্যাপারটিতে শেষ সীমা পর্যন্ত যাওয়া, যতক্ষণ না তারা শক্তির জোরে পুরোপুরি দমন হয়।"
          },
          {
            "en": "The word for what they wanted is the sharpest thing in the verse. Arad ad-dunya, which at-Tabari glosses as whatever of it presents itself to a man of wealth and goods. The root is about something turning up rather than being sought, so the noun names a gain that happens to be lying there. Set against it is al-akhirah, named without qualification. The verse does not contrast a small profit with a big one. It contrasts a thing that appears and passes with the thing that remains.",
            "bn": "তারা যা চেয়েছিল, তার জন্য আসা শব্দটিই আয়াতের সবচেয়ে ধারালো জিনিস: আরাদুদ দুনিয়া। তাবারী এর ব্যাখ্যা করেন, দুনিয়ার যে ধনসম্পদ আর সামগ্রী মানুষের সামনে এসে হাজির হয়। ধাতুটির মূল অর্থ খুঁজে পাওয়া নয়, সামনে এসে পড়া; কাজেই শব্দটি এমন লাভের নাম, যা এমনিই পথে পড়ে ছিল। এর বিপরীতে রাখা হয়েছে আল-আখিরা, কোনো বিশেষণ ছাড়াই। আয়াত ছোট লাভের সঙ্গে বড় লাভের তুলনা করছে না। তুলনাটা দুই রকম জিনিসের: যা এসে চলে যায়, আর যা থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day They Were Consulted",
          "bn": "যেদিন পরামর্শ চাওয়া হলো"
        },
        "p": [
          {
            "en": "The narration behind the verse is in Sahih Muslim 1763, which preserves it from Umar ibn al-Khattab (RA) himself. The Prophet ﷺ consulted them about the captives. Abu Bakr (RA) said: they are our kith and kin; I think you should release them after getting from them a ransom. Umar (RA) said: I am of the opinion that you should hand them over to us so that we may cut off their heads. The ransom was taken, and afterwards the Prophet ﷺ was found weeping, saying, I weep for what has happened to your companions for taking ransom.",
            "bn": "আয়াতের পেছনের বর্ণনাটি আছে সহীহ মুসলিমের ১৭৬৩ নম্বরে, আর সেটি এসেছে খোদ উমার ইবনুল খাত্তাব (রাঃ) থেকে। নবী ﷺ বন্দীদের ব্যাপারে তাঁদের পরামর্শ চাইলেন। আবূ বাকর (রাঃ) বললেন: এরা তো আমাদের আত্মীয়স্বজন; আমার মত, আপনি তাদের কাছ থেকে মুক্তিপণ নিয়ে তাদের ছেড়ে দিন। উমার (রাঃ) বললেন: আমার মত, আপনি তাদের আমাদের হাতে তুলে দিন, আমরা তাদের গর্দান উড়িয়ে দিই। মুক্তিপণ নেওয়া হলো। পরে দেখা গেল নবী ﷺ কাঁদছেন; তিনি বলছিলেন, মুক্তিপণ নেওয়ার কারণে তোমার সঙ্গীদের উপর যা এসেছে, তার জন্য আমি কাঁদছি।"
          },
          {
            "en": "Ibn Kathir carries a second telling through Imam Ahmad from Anas (RA), and its wording is different, so the two are kept apart here rather than merged. In that one the Prophet ﷺ puts the question to the people twice, saying that Allah has made them prevail, and adding, only yesterday they were your brothers. Both counsels were given when counsel had been asked for, by two men whose sincerity is not in question, and it was the Book that settled the matter afterwards. That is the whole shape of the episode and it should not be told as a quarrel.",
            "bn": "ইবনু কাসীর দ্বিতীয় একটি বর্ণনা আনেন ইমাম আহমাদের সূত্রে আনাস (রাঃ) থেকে, আর তার শব্দ আলাদা; কাজেই এখানে দুটিকে মিলিয়ে না দিয়ে আলাদাই রাখা হচ্ছে। ওই বর্ণনায় নবী ﷺ প্রশ্নটি লোকদের সামনে দুবার রাখেন, বলেন, আল্লাহ তোমাদের তাদের উপর ক্ষমতা দিয়েছেন, আর যোগ করেন, গতকালই তো তারা তোমাদের ভাই ছিল। দুটি পরামর্শই দেওয়া হয়েছিল তখন, যখন পরামর্শ চাওয়া হয়েছিল, আর দিয়েছিলেন এমন দুজন যাঁদের নিষ্ঠা নিয়ে প্রশ্নই ওঠে না; আর বিষয়টার ফয়সালা পরে করে দিয়েছে কিতাবই। ঘটনাটির গোটা চেহারা এটাই, আর এটাকে কোনো ঝগড়ার গল্প হিসেবে বলা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Actually Blamed",
          "bn": "দোষ আসলে কোথায়"
        },
        "p": [
          {
            "en": "At-Tabari states the correction without softening it: Allah was informing His prophet ﷺ that killing the idolaters he had taken at Badr would have been closer to what was correct than taking the ransom and releasing them. As-Sa'di explains why in terms of the situation rather than of cruelty: as long as such an enemy still has power and force, the fitting thing is that they not be taken captive at all; once they have been subdued and their power has collapsed, there is no harm in captives being taken and kept alive.",
            "bn": "তাবারী সংশোধনটা নরম না করেই বলেন: আল্লাহ তাঁর নবীকে ﷺ জানাচ্ছিলেন, বদরে যে মুশরিকদের তিনি বন্দী করেছিলেন, মুক্তিপণ নিয়ে তাদের ছেড়ে দেওয়ার চেয়ে হত্যা করাই সঠিকের বেশি কাছাকাছি ছিল। সা'দী কারণটা বোঝান নিষ্ঠুরতা দিয়ে নয়, পরিস্থিতি দিয়ে: এমন শত্রুর হাতে যতদিন শক্তি আর দাপট আছে, ততদিন তাদের বন্দী না করাই সংগত; আর তারা একবার দমন হয়ে গেলে, তাদের শক্তি ভেঙে পড়লে, বন্দী করে জীবিত রাখায় কোনো দোষ নেই।"
          },
          {
            "en": "So the blame is about timing and about what was being weighed, not about mercy as such. The verse then shifts person: you want, in the plural, which at-Tabari says is addressed to the believers among the Companions of the Messenger ﷺ. And as-Sa'di reads the object of their wanting exactly: not a benefit returning to your religion. Nothing in either commentator makes the ransom a sin of greed; what they make it is a price accepted while the work it belonged to was still unfinished.",
            "bn": "অর্থাৎ দোষটা সময় নিয়ে, আর কী কী ওজন করা হচ্ছিল তা নিয়ে; দয়া নিয়ে নয়। এরপর আয়াতের সম্বোধন বদলে যায়: তোমরা চাও, বহুবচনে। তাবারী বলেন, এ কথা বলা হচ্ছে রাসূলের ﷺ সাহাবীদের মধ্যে মু'মিনদের উদ্দেশে। আর তাঁদের চাওয়ার বিষয়টা সা'দী নিখুঁতভাবে ধরেন: এমন লাভ নয়, যা তোমাদের দীনের কাজে ফিরে আসে। দুই মুফাসসিরের কেউই মুক্তিপণকে লোভের গুনাহ বলেন না। তাঁদের চোখে এটা এমন এক দাম, যা নেওয়া হয়েছিল যে কাজের জন্য, সে কাজ শেষ হওয়ার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Wants in One Verse",
          "bn": "এক আয়াতে দুই চাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di reads the second half as a statement about what Allah wants for them, which is a different thing from what He wants from them. He wants the Hereafter for you, he writes, by honouring His religion and helping His friends and making their word high above others, so He commands you with what leads to that. The reproach is therefore not a withdrawal of favour. It is a correction issued by the One who wanted the larger thing on their behalf while they were settling for the smaller.",
            "bn": "সা'দীর পড়ায় দ্বিতীয় অর্ধেকটা বলে আল্লাহ তাঁদের জন্য কী চান; আর তাঁদের কাছে তিনি কী চান, সেটা আলাদা কথা। তিনি লেখেন, তিনি তোমাদের জন্য আখিরাত চান: তাঁর দীনকে মর্যাদা দিয়ে, তাঁর বন্ধুদের সাহায্য করে, আর তাঁদের কথাকে সবার উপরে তুলে ধরে; তাই তিনি তোমাদের সেই কাজেরই আদেশ দেন, যা ওই দিকে নিয়ে যায়। কাজেই এ ভর্ৎসনা অনুগ্রহ তুলে নেওয়া নয়। এ সংশোধন এসেছে তাঁর কাছ থেকে, যিনি তাঁদের জন্য বড় জিনিসটাই চাইছিলেন, যখন তাঁরা ছোটটা নিয়েই রাজি হয়ে যাচ্ছিলেন।"
          },
          {
            "en": "The closing names carry as-Sa'di's last point. Allah is Aziz, perfect in might, and had He wished to take victory from the disbelievers without any fighting at all He would have done it; but He is Hakim, and He tests some of you by means of others. At-Tabari reads the same name as an assurance to them: if you want the Hereafter, no enemy will overcome you, because Allah is not subdued nor overcome. The verse closes, that is, by removing the fear that acting on the correction would cost them anything.",
            "bn": "শেষের নামগুলো বহন করে সা'দীর শেষ কথাটা। আল্লাহ আযীয, ক্ষমতায় পরিপূর্ণ, আর তিনি চাইলে কোনো যুদ্ধ ছাড়াই কাফিরদের থেকে জয় নিয়ে নিতে পারতেন; কিন্তু তিনি হাকীম, আর তিনি তোমাদের কাউকে কারও দ্বারা পরীক্ষা করেন। তাবারী একই নামটি পড়েন তাঁদের জন্য এক আশ্বাস হিসেবে: তোমরা যদি আখিরাত চাও, কোনো শত্রু তোমাদের উপর জয়ী হবে না, কারণ আল্লাহ পরাভূত হন না, পরাজিতও হন না। অর্থাৎ আয়াত শেষ হয় সেই ভয়টা সরিয়ে দিয়ে, যে সংশোধনটা মেনে চললে তাঁদের কিছু খোয়াতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Came After This",
          "bn": "এরপর যা এল"
        },
        "p": [
          {
            "en": "The verse did not stay the last word on captives, and at-Tabari preserves the report that says so. From Ibn Abbas (RA), through Ali and Mu'awiyah: that was on the day of Badr, when the Muslims were few; and when they became many and their authority grew strong, Allah sent down afterwards, concerning captives, either a favour afterwards or ransom, which is 47:4. So the choice the verse withheld at Badr was given later, and the restriction belonged to a condition rather than to all time.",
            "bn": "বন্দীদের ব্যাপারে এ আয়াতই শেষ কথা হয়ে থাকেনি, আর তাবারী সেই বর্ণনাটি রক্ষা করেন যা এ কথাই বলে। ইবনু আব্বাস (রাঃ) থেকে, আলী আর মুআবিয়ার সূত্রে: ওটা ছিল বদরের দিন, যখন মুসলিমরা সংখ্যায় কম ছিলেন; আর যখন তাঁরা সংখ্যায় বাড়লেন আর তাঁদের ক্ষমতা মজবুত হলো, তখন আল্লাহ বন্দীদের ব্যাপারে পরে নামালেন, হয় অনুগ্রহ, নয় মুক্তিপণ, আর সেটি ৪৭:৪ আয়াত। অর্থাৎ বদরে যে বাছাই আটকে রাখা হয়েছিল, পরে সেটি দিয়ে দেওয়া হলো, আর নিষেধটা ছিল একটি অবস্থার সঙ্গে জড়িত, সব কালের জন্য নয়।"
          },
          {
            "en": "Two verses later the same passage settles what had already been taken. 8:68 says that but for a decree from Allah that had gone before, a great punishment would have touched them for what they took; Ibn Kathir reports from Ibn Abbas (RA) that the decree was that spoils and captives would be made lawful for them, and he lists Abu Hurayrah (RA), Ibn Mas'ud (RA), Sa'id ibn Jubayr, Ata', al-Hasan al-Basri, Qatadah and al-A'mash as saying the like. Then 8:69 makes it lawful and good, and 8:70 turns to the captives with an offer of something better than what was taken from them.",
            "bn": "দুই আয়াত পরে একই অংশ ফয়সালা করে দেয়, যা নেওয়া হয়ে গিয়েছিল তার ব্যাপারে। ৮:৬৮ আয়াত বলে, আল্লাহর পূর্বনির্ধারিত সিদ্ধান্ত না থাকলে, তারা যা নিয়েছে তার জন্য তাদের উপর মহাশাস্তি নেমে আসত। ইবনু কাসীর ইবনু আব্বাস (রাঃ) থেকে জানান, সেই সিদ্ধান্ত ছিল এই যে গনীমত আর বন্দী তাদের জন্য হালাল করা হবে; আর একই কথা যাঁরা বলেছেন তাঁদের নামও তিনি দেন: আবূ হুরাইরা (রাঃ), ইবনু মাসঊদ (রাঃ), সাঈদ ইবনু জুবাইর, আতা, হাসান বাসরী, কাতাদা ও আমাশ। এরপর ৮:৬৯ আয়াত সেটিকে হালাল ও পবিত্র ঘোষণা করে, আর ৮:৭০ আয়াত বন্দীদের দিকে ফিরে এমন কিছুর প্রস্তাব দেয়, যা তাদের কাছ থেকে নেওয়া জিনিসের চেয়ে ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Decision This Was",
          "bn": "সিদ্ধান্তটা কার ছিল"
        },
        "p": [
          {
            "en": "A boundary belongs here, as it does with every ruling of war in this surah. What is being discussed is a decision taken in a battle by the Prophet ﷺ after consulting those with him, corrected by revelation, and then settled for the future in 47:4, which names the two courses of favour and ransom and ties them to the war laying down its burdens. It is a matter for those who carry that responsibility, and this article makes no application of it to any present situation.",
            "bn": "যুদ্ধ নিয়ে এ সূরার প্রতিটি বিধানের মতো এখানেও একটা সীমা টানা দরকার। আলোচনা হচ্ছে এক যুদ্ধে নেওয়া একটি সিদ্ধান্ত নিয়ে: নবী ﷺ সঙ্গীদের সঙ্গে পরামর্শ করে সিদ্ধান্তটি নিয়েছিলেন, ওহি এসে তা শুধরে দেয়, আর ভবিষ্যতের জন্য এর ফয়সালা হয় ৪৭:৪ আয়াতে। সেখানে অনুগ্রহ আর মুক্তিপণ, এ দুই পথের কথা বলা হয়েছে, আর তা বাঁধা হয়েছে যুদ্ধ তার বোঝা নামিয়ে রাখার সঙ্গে। এটি তাঁদেরই বিষয়, যাঁদের কাঁধে সেই দায়িত্ব; এ লেখা এটিকে বর্তমানের কোনো পরিস্থিতিতে প্রয়োগ করছে না।"
          },
          {
            "en": "What a reader can take is the part the verse itself makes general, and the verse is unusually generous about that, because the two middle clauses say nothing about war at all. You want the passing gain and Allah wants the Hereafter for you. 3:152 uses the same measure about a different day, where some who fought at Uhud are described as desiring this world and others the Hereafter, with the loss of the field between them. The pattern in both places is the same: a good thing taken early, before the matter it belonged to was finished.",
            "bn": "পাঠক যা নিতে পারেন, তা হলো আয়াতের সেই অংশ, যা আয়াত নিজেই সবার জন্য খোলা রাখে; আর এ ব্যাপারে আয়াতটি বেশ উদার, কারণ মাঝের দুটি অংশে যুদ্ধের কোনো কথাই নেই। তোমরা চাও ক্ষণিকের লাভ, আর আল্লাহ তোমাদের জন্য চান আখিরাত। ৩:১৫২ আয়াত একই মাপকাঠি ব্যবহার করে আরেক দিনের ব্যাপারে: উহুদে যাঁরা লড়েছিলেন, তাঁদের কেউ কেউ চাইছিলেন দুনিয়া আর কেউ কেউ আখিরাত, আর এর মাঝখানে যুদ্ধের মাঠটাই হাতছাড়া হয়ে গেল। দুই জায়গায় ধরনটা একই: ভালো একটা জিনিস আগেভাগে নিয়ে ফেলা, যে কাজের অংশ সেটা, সে কাজ শেষ হওয়ার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for Both Halves",
          "bn": "দুই অর্ধেকই চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse gives no supplication, and it would be a misreading to take from it that this world must not be asked for at all. The prayer the Quran praises at 2:201 asks for both: our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire. The world is asked for, but the Hereafter stands beside it and the request ends on safety from the Fire. A wish that stops at the world is what our verse corrects when it sets what you wanted beside what He wanted for you.",
            "bn": "আয়াতে কোনো দোয়া নেই। তবে এ থেকে ধরে নেওয়া ভুল হবে যে দুনিয়ার কিছু চাওয়াই যাবে না। কুরআন ২:২০১ আয়াতে যে দোয়ার প্রশংসা করেছে, তাতে দুটোই চাওয়া আছে: হে আমাদের রব, আমাদের দুনিয়াতে কল্যাণ দিন, আখিরাতেও কল্যাণ দিন, আর জাহান্নামের আযাব থেকে আমাদের রক্ষা করুন। দুনিয়া চাওয়া আছে, কিন্তু তার পাশেই আছে আখিরাত, আর চাওয়া শেষ হয় জাহান্নাম থেকে রক্ষার আরজিতে। যে চাওয়া দুনিয়াতেই থেমে যায়, আমাদের আয়াত সেটাই শুধরে দেয়, যখন পাশাপাশি বলে তোমরা কী চেয়েছিলে আর তিনি তোমাদের জন্য কী চেয়েছিলেন।"
          },
          {
            "en": "A sentence in this verse's own words can be added and claimed as no more than that: O Allah, make me want what You want for me, and do not let me take the first thing that presents itself in place of what You were preparing. That is assembled from the verse's own two clauses and from as-Sa'di's gloss on them. It is not a Sunnah du'a. The wording of 2:201 is the safer thing to memorise, and it is short enough to say at the end of every prayer.",
            "bn": "চাইলে এ আয়াতের নিজের শব্দ দিয়ে একটা বাক্য বলা যায়, তবে এর বেশি কিছু বলে দাবি করা যাবে না: হে আল্লাহ, আপনি আমার জন্য যা চান, আমার মনে সেটারই চাওয়া দিন; আর আপনি যা প্রস্তুত করে রাখছিলেন, তার বদলে হাতের কাছে প্রথম যা আসে তা তুলে নিতে আমাকে দেবেন না। আয়াতের নিজের দুটি অংশ আর তার উপর সা'দীর ব্যাখ্যা মিলিয়ে বাক্যটি বানানো। এটি সুন্নাহর দোয়া নয়। মুখস্থ করার জন্য ২:২০১ আয়াতের শব্দগুলোই বেশি নিরাপদ, আর দোয়াটি এত ছোট যে প্রতি নামাজের শেষে পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Early Profit",
          "bn": "আগেভাগে লাভ নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Where have I begun counting the benefit of something before the thing itself was finished? The word the verse uses means a gain that merely turns up, so what have I taken lately only because it happened to be lying there? And the people corrected here were not doing anything that looked wrong: which decision of mine looks entirely reasonable and is simply premature?",
            "bn": "কোথায় আমি কোনো কাজের লাভ গুনতে শুরু করেছি, অথচ কাজটাই তখনো শেষ হয়নি? আয়াতের শব্দটির মানে এমন লাভ, যা এমনি এমনি সামনে এসে পড়ে। তাহলে ইদানীং কী এমন নিয়েছি, যা কেবল হাতের কাছে পড়ে ছিল বলেই নিয়েছি? আর এখানে যাঁদের শুধরে দেওয়া হচ্ছে, তাঁরা দেখতে ভুল এমন কিছু করছিলেন না। আমার কোন সিদ্ধান্তটা দেখতে পুরোপুরি যুক্তিসঙ্গত, অথচ আসলে সময়ের আগে নেওয়া?"
          },
          {
            "en": "Two more. Allah is described here as wanting the Hereafter for them, not merely from them: if somebody read a week of my life, what would they say I want for myself? And when a matter of mine is half settled, do I finish it, or do I start collecting from it while the rest is still standing open?",
            "bn": "আরও দুটি। আয়াত বলছে, আল্লাহ তাঁদের জন্য আখিরাত চান, কেবল তাঁদের কাছ থেকে চান না। কেউ যদি আমার জীবনের একটা সপ্তাহ খুঁটিয়ে দেখে, সে কী বলবে, আমি নিজের জন্য কী চাই? আর আমার কোনো ব্যাপার যখন আধাআধি মিটেছে, আমি কি সেটা শেষ করি, নাকি বাকিটা ঝুলে থাকতেই তা থেকে ফল তুলতে শুরু করি?"
          }
        ]
      }
    ]
  },
  "8:69": {
    "sections": [
      {
        "h": {
          "en": "Hands That Had Drawn Back",
          "bn": "গুটিয়ে নেওয়া হাত"
        },
        "p": [
          {
            "en": "The verse opens with fa, so. In 8:67 the believers were told that it was not for a prophet to hold captives until he had thoroughly subdued the land, and 8:68 said that but for a decree from Allah that had gone before, a great punishment would have touched them for what they took. That passage, and the consultation behind it, is treated at 8:67 and is not retold here. Our verse is what follows the reproach: a permission, a command, and two names of Allah.",
            "bn": "আয়াতের শুরু 'ফা' দিয়ে, অর্থাৎ সুতরাং। ৮:৬৭ আয়াতে মু'মিনদের বলা হয়েছিল, দেশে শত্রুকে পুরোপুরি পরাভূত না করা পর্যন্ত বন্দী রাখা কোনো নবীর কাজ নয়। ৮:৬৮ আয়াত জানাল, আল্লাহর এক লিখন আগেই না থাকলে, যা তারা নিয়েছে তার জন্য মহাশাস্তি তাদের ছুঁয়ে যেত। সেই প্রসঙ্গ আর তার পেছনের পরামর্শের ঘটনা ৮:৬৭ আয়াতের আলোচনায় এসেছে, এখানে আর বলা হচ্ছে না। আমাদের আয়াত আসে তিরস্কারের পরে: একটি অনুমতি, একটি আদেশ, আর আল্লাহর দুটি নাম।"
          },
          {
            "en": "Al-Baghawi gives what prompted it with the word ruwiya, it is reported, and no chain: when the earlier verse came down, the Companions of the Messenger ﷺ held their hands back from the ransom they had taken, and then so eat of what you gained was sent down. Ibn Kathir reaches the same point by another route. After a report from Abu Hurayrah (RA) that booty was made lawful to none of mankind but us, he adds: this is why Allah said, so eat of what you gained, lawful and good, and upon that they took the ransom from the captives.",
            "bn": "আয়াতটি কোন প্রেক্ষাপটে এল, বাগাভী তা আনেন 'রুউইয়া', অর্থাৎ বর্ণিত আছে, এই শব্দে, কোনো সনদ ছাড়া। আগের আয়াত নাযিল হলে রাসূলুল্লাহ ﷺ-এর সাহাবীরা যে মুক্তিপণ নিয়েছিলেন, তা থেকে হাত গুটিয়ে নেন। তখন নাযিল হয়: সুতরাং যা গনিমত হিসেবে পেয়েছ তা খাও। ইবন কাসীর আরেক পথে একই জায়গায় পৌঁছান। আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা তিনি আনেন: আমাদের ছাড়া আর কোনো মানুষের জন্য গনিমত হালাল হয়নি। তারপর যোগ করেন: এজন্যই আল্লাহ বললেন, যা গনিমত হিসেবে পেয়েছ তা হালাল ও পবিত্র হিসেবে খাও। আর তখনই তারা বন্দীদের কাছ থেকে মুক্তিপণ নিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission Spoken as a Meal",
          "bn": "খাওয়ার ভাষায় অনুমতি"
        },
        "p": [
          {
            "en": "The command is fa-kulu, so eat, and its object is mimma ghanimtum, of what you have gained as booty. At-Tabari glosses each part in turn. He names the addressees as the believers among the people of Badr; what they gained is from the wealth of the idolaters; and halalan means lawful by His making it lawful for you.  Ma'arif al-Qur'an takes the imperative as a statement about what comes next: so eat of the spoils you have got means that from now on it has been made lawful for you.",
            "bn": "আদেশটি 'ফাকুলূ', সুতরাং খাও। তার বিষয় 'মিম্মা গানিমতুম', যা তোমরা গনিমত হিসেবে পেয়েছ তা থেকে। তাবারী এক এক করে প্রতিটি অংশ খুলে বলেন। সম্বোধন বদরের মু'মিনদের প্রতি। যা তারা পেয়েছিলেন, তা মুশরিকদের সম্পদ থেকে। আর 'হালালান' মানে, আল্লাহ তোমাদের জন্য হালাল করেছেন বলেই তা হালাল। মাআরিফুল কুরআন আদেশটিকে পড়ে সামনের দিনের ঘোষণা হিসেবে: গনিমত থেকে খাও, মানে এখন থেকে তা তোমাদের জন্য হালাল।"
          },
          {
            "en": "Why add tayyiban, good, to halalan? Ma'arif answers with a doubt the word removes. Even once spoils were made lawful, something might seem to cling to what had been collected before the injunction came, some trace of the undesirable. Tayyiban removes that: everything gathered earlier is lawful too, without any shade of karahah, reprehensibility. Ma'arif draws from it what he calls a principle of Islamic jurisprudence: when a step taken without permission is afterwards regularised by a verse, no effect of the earlier step remains, and the property becomes lawful and pure.",
            "bn": "হালালান-এর সঙ্গে 'তাইয়িবান', পবিত্র, কেন যোগ হলো? মাআরিফুল কুরআন এর উত্তর দেয় এমন এক সংশয়ের কথা বলে, যা শব্দটি দূর করে দেয়। গনিমত হালাল হওয়ার পরেও মনে হতে পারত, বিধান আসার আগে যা জমা হয়েছিল তাতে অপছন্দনীয় কিছু লেগে আছে। তাইয়িবান সেই সংশয় মুছে দেয়। আগে যা সংগ্রহ হয়েছিল তাও হালাল, কারাহাত বা অপছন্দের কোনো ছায়া তাতে নেই। এখান থেকে মাআরিফুল কুরআন ইসলামি ফিকহের একটি মূলনীতি টানে: অনুমতি ছাড়া নেওয়া কোনো পদক্ষেপকে পরে কোনো আয়াত বৈধ করে দিলে আগের পদক্ষেপের কোনো প্রভাব আর থাকে না। সম্পদ তখন হালাল ও পবিত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Booty Alone, or Ransom Too",
          "bn": "শুধু গনিমত, নাকি মুক্তিপণও"
        },
        "p": [
          {
            "en": "How far does what you gained reach? Several of the commentators fetched here make it cover the ransom as well as the booty. The Muyassar says it outright: eat of the spoils and of the ransom of the captives, for it is lawful and good. At-Tabari names both in his gloss on the command that follows: as you did in taking the ransom and eating the booty, which you took before they were made lawful for you. Al-Baghawi's report points the same way, since what the Companions had drawn back from was the ransom, and Ibn Kathir's line ends with the ransom being taken.",
            "bn": "'যা গনিমত হিসেবে পেয়েছ' কথাটা কতদূর পৌঁছায়? এখানে পড়া তাফসীরগুলোর কয়েকটি একে গনিমতের সঙ্গে মুক্তিপণ পর্যন্ত বিস্তৃত করে। মুয়াসসার সরাসরি বলে: গনিমত আর বন্দীদের মুক্তিপণ থেকে খাও, তা হালাল ও পবিত্র। তাবারী পরের আদেশের ব্যাখ্যায় দুটোরই নাম নেন: যেমন তোমরা মুক্তিপণ নেওয়া আর গনিমত খাওয়ার বেলায় করেছিলে, হালাল হওয়ার আগেই দুটো নিয়ে ফেলেছিলে। বাগাভীর বর্ণনাও একই দিকে ইঙ্গিত করে, কারণ সাহাবীরা হাত গুটিয়েছিলেন মুক্তিপণ থেকেই। ইবন কাসীরের কথাও শেষ হয় মুক্তিপণ নেওয়ার বিবরণে।"
          },
          {
            "en": "Ma'arif al-Qur'an divides the matter. There were two questions in play, it says, the spoils and the release of prisoners against ransom; the first was resolved clearly by this verse, and the other was yet to be cleared, which Ma'arif takes to be done by 47:4. So the commentators fetched here do not agree on how far the word reaches. The Muyassar names the ransom inside the permission and at-Tabari speaks of both as taken too early, while Ma'arif confines this verse to the spoils. The difference is reported here, not settled.",
            "bn": "মাআরিফুল কুরআন বিষয়টিকে দুই ভাগে দেখে। তার ভাষায়, প্রশ্ন ছিল দুটি: গনিমত, আর মুক্তিপণের বিনিময়ে বন্দীমুক্তি। প্রথমটির নিষ্পত্তি এ আয়াতেই স্পষ্টভাবে হয়ে গেছে। দ্বিতীয়টি তখনো অমীমাংসিত ছিল, আর তার মীমাংসা মাআরিফুল কুরআন দেখে ৪৭:৪ আয়াতে। তাই এখানে পড়া তাফসীরগুলো শব্দটির সীমা নিয়ে একমত নয়। মুয়াসসার অনুমতির ভেতরেই মুক্তিপণের নাম নেয়, তাবারী দুটোকেই সময়ের আগে নেওয়া জিনিস বলেন, আর মাআরিফুল কুরআন এ আয়াতকে গনিমতেই সীমিত রাখে। মতভেদটা এখানে তুলে ধরা হলো, মীমাংসা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Given to No One Before",
          "bn": "আগে কাউকে দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di reads the permission as a mark of favour on this community: this is of His kindness to this Ummah, that He made the spoils lawful for it and did not make them lawful for any nation before it. Ibn Kathir connects the same point to 8:68. He reports from Ibn Abbas (RA), and the like from others of the early generations, that the decree which had gone before was the making of spoils lawful for this Ummah. He notes that this was the reading Ibn Jarir at-Tabari chose, and he supports it with a narration from Jabir (RA) that he credits to al-Bukhari and Muslim.",
            "bn": "সা'দী এই অনুমতিকে দেখেন এ উম্মতের প্রতি অনুগ্রহের চিহ্ন হিসেবে। তাঁর ভাষায়, এ আল্লাহর দয়া যে তিনি এ উম্মতের জন্য গনিমত হালাল করেছেন, আর এর আগের কোনো উম্মতের জন্য করেননি। ইবন কাসীর একই কথাকে জুড়ে দেন ৮:৬৮ আয়াতের সঙ্গে। ইবন আব্বাস (রাঃ) থেকে, আর প্রথম যুগের আরও কয়েকজন থেকে একই রকম মত তিনি বর্ণনা করেন: আগে থেকে লেখা সেই লিখন হলো এ উম্মতের জন্য গনিমত হালাল করা। তিনি জানান, ইবন জারীর তাবারী এই মতটিই গ্রহণ করেছেন। আর এর সমর্থনে তিনি আনেন জাবির (রাঃ)-এর একটি বর্ণনা, যা তাঁর ভাষায় বুখারী ও মুসলিমে আছে।"
          },
          {
            "en": "It is quoted here whole in one collection's wording, al-Bukhari's (Sahih al-Bukhari 335). Jabir ibn Abdullah (RA) narrated that the Prophet ﷺ said: \"I have been given five things which were not given to any one else before me. Allah made me victorious by terror, (by His frightening my enemies) for a distance of one month's journey. The earth has been made for me (and for my followers) a place for praying and a thing to perform Tayammum, therefore anyone of my followers can pray wherever the time of a prayer is due.",
            "bn": "এখানে বর্ণনাটি পুরোটা আনা হলো একটি সংকলনের ভাষায়, বুখারীর (সহীহ বুখারী ৩৩৫)। জাবির ইবন আবদুল্লাহ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"আমাকে পাঁচটি জিনিস দেওয়া হয়েছে, যা আমার আগে আর কাউকে দেওয়া হয়নি। এক মাসের পথের দূরত্ব পর্যন্ত (শত্রুর মনে) ভীতি সৃষ্টি করে আমাকে বিজয়ী করা হয়েছে। গোটা পৃথিবী আমার (ও আমার অনুসারীদের) জন্য নামাজের জায়গা ও তায়াম্মুমের উপকরণ করে দেওয়া হয়েছে। তাই আমার উম্মতের যে-কেউ যেখানেই নামাজের সময় পাবে, সেখানেই নামাজ পড়ে নেবে।"
          },
          {
            "en": "The booty has been made Halal (lawful) for me yet it was not lawful for anyone else before me. I have been given the right of intercession (on the Day of Resurrection). Every Prophet used to be sent to his nation only but I have been sent to all mankind.\" The third of the five is the one our verse puts into practice. Ibn Kathir's Arabic reads none of the prophets before me where al-Bukhari's reads anyone before me, which is why only one collection's wording is given here.",
            "bn": "\"আমার জন্য গনিমত হালাল করা হয়েছে, অথচ আমার আগে কারও জন্য তা হালাল ছিল না। আমাকে (কিয়ামতের দিন) শাফাআতের অধিকার দেওয়া হয়েছে। প্রত্যেক নবীকে পাঠানো হতো কেবল তাঁর নিজের জাতির কাছে, আর আমাকে পাঠানো হয়েছে সব মানুষের কাছে।\" পাঁচটির মধ্যে তৃতীয়টিই আমাদের আয়াত কাজে পরিণত করে। ইবন কাসীরের আরবি পাঠে আছে 'আমার আগে নবীদের কাউকে', আর বুখারীর পাঠে 'আমার আগে কাউকে'। এই পার্থক্যের কারণেই এখানে কেবল একটি সংকলনের ভাষা নেওয়া হয়েছে।"
          },
          {
            "en": "Muslim records (1747) a longer narration from Abu Hurayrah (RA) about an earlier prophet whose gathered spoils a fire came to consume, and it closes with the reason spoils were lawful for no one before us: Allah saw our weakness and our incapacity, and made them good for us. The verb there is tayyaba, from the same root as tayyiban in our verse. Al-Baghawi cites that closing sentence under this verse, with his own chain through Abd al-Razzaq. Both narrations stand in collections their compilers named Sahih, and neither is reported as the occasion of this verse.",
            "bn": "মুসলিম (১৭৪৭) আবু হুরায়রা (রাঃ) থেকে আরও দীর্ঘ একটি বর্ণনা এনেছেন। তাতে আগের এক নবীর কথা আছে, যাঁর জমা করা গনিমত গ্রাস করতে আগুন এসেছিল। বর্ণনার শেষে বলা হয়েছে, কেন আমাদের আগে কারও জন্য গনিমত হালাল ছিল না: আল্লাহ আমাদের দুর্বলতা ও অক্ষমতা দেখলেন, তাই তা আমাদের জন্য পবিত্র করে দিলেন। সেখানে ক্রিয়াটি 'তাইয়্যাবা', আমাদের আয়াতের 'তাইয়িবান'-এর একই ধাতু থেকে। বাগাভী এ আয়াতের আলোচনায় নিজের সনদে, আবদুর রাযযাকের সূত্রে, এই শেষ বাক্যটি আনেন। দুটি বর্ণনাই আছে এমন সংকলনে, যার সংকলক নিজেই তার নাম রেখেছেন সহীহ। কোনোটিকেই এ আয়াতের শানে নুযূল বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guard on the Permission",
          "bn": "অনুমতির সঙ্গে পাহারা"
        },
        "p": [
          {
            "en": "Then, in the middle of a permission, wa-ttaqu Allah, and fear Allah. The commentators fetched here hear different things in it. At-Tabari reads it as looking back at what had just happened: fear Allah lest you return, after this, to doing anything in your religion before it has been enjoined to you, as you did in taking the ransom and eating the booty, which you took before they were made lawful for you. On his reading the warning is against getting ahead of revelation, not against the lawful thing itself.",
            "bn": "তারপর, অনুমতির মাঝখানেই আসে 'ওয়াত্তাকুল্লাহ', আল্লাহকে ভয় করো। এখানে পড়া তাফসীরকারেরা এতে ভিন্ন ভিন্ন কথা শোনেন। তাবারী একে পড়েন সদ্য ঘটে যাওয়া ঘটনার দিকে ফিরে তাকানো হিসেবে। আল্লাহকে ভয় করো, যেন এরপর দ্বীনের কোনো বিষয়ে নির্দেশ আসার আগেই আর কিছু করে না বসো। যেমনটা করেছিলে মুক্তিপণ নেওয়া আর গনিমত খাওয়ার বেলায়, হালাল হওয়ার আগেই দুটো নিয়ে ফেলেছিলে। তাঁর পাঠে সতর্কবাণীটা ওহির আগে আগে চলার বিরুদ্ধে, হালাল জিনিসটার বিরুদ্ধে নয়।"
          },
          {
            "en": "As-Sa'di widens it: fear Allah in all your affairs and hold fast to it, in gratitude for the favours of Allah upon you. For him taqwa is how a favour is answered, so the verse that hands them a gift also tells them how to give thanks for it. The Muyassar turns it into a practical instruction: keep to the rulings and the laws of Allah's religion.",
            "bn": "সা'দী কথাটাকে আরও প্রশস্ত করেন: তোমাদের সব কাজে আল্লাহকে ভয় করো, তাকওয়া আঁকড়ে থাকো, তোমাদের উপর আল্লাহর নিয়ামতের শোকর হিসেবে। তাঁর কাছে তাকওয়াই নিয়ামতের জবাব। যে আয়াত তাদের হাতে উপহার তুলে দেয়, সেই আয়াতই শিখিয়ে দেয় তার শোকর কীভাবে আদায় করতে হয়। মুয়াসসার একে কাজের নির্দেশে নামিয়ে আনে: আল্লাহর দ্বীনের বিধান ও শরীয়ত মেনে চলো।"
          },
          {
            "en": "Ma'arif al-Qur'an finds a limit inside the command. The spoils have been made lawful, it says, but under a particular law, and taking against that law or taking more than one's due is still not permissible. Al-Qurtubi makes a related point from another direction. The outward sense of our verse, he says, would make all the booty belong to those who took it, shared among them equally, but 8:41 shows that a fifth must first be taken out and spent where that verse names. The permission is real, and it has edges.",
            "bn": "মাআরিফুল কুরআন আদেশটির ভেতরে একটি সীমা খুঁজে পায়। তার ভাষায়, গনিমত হালাল হয়েছে ঠিকই, তবে নির্দিষ্ট এক বিধানের অধীনে। সেই বিধানের বাইরে নেওয়া বা প্রাপ্যের চেয়ে বেশি নেওয়া এখনো জায়েজ নয়। কুরতুবী অন্য দিক থেকে কাছাকাছি কথা বলেন। তাঁর মতে আয়াতের বাহ্যিক অর্থ থেকে মনে হয়, পুরো গনিমত যোদ্ধাদের, আর তারা তাতে সমান অংশীদার। কিন্তু ৮:৪১ আয়াত স্পষ্ট করেছে যে আগে এক-পঞ্চমাংশ বের করে সেই আয়াতে বলা খাতগুলোতে ব্যয় করতে হবে। অনুমতিটা সত্যি, তবে তার সীমানাও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiving After the Reproach",
          "bn": "তিরস্কারের পরে ক্ষমার নাম"
        },
        "p": [
          {
            "en": "The verse ends inna Allaha ghafurun rahim, Allah is Forgiving, Merciful, one verse after the words a great punishment. At-Tabari makes an observation about the order. This, he says, is of the kind whose wording is placed later while its meaning comes first: the sense is, eat of what you gained, lawful and good, for Allah is Forgiving, Merciful, and fear Allah. On that reading the two names give the reason for the permission. Ghafur, he says, to the sins of the people of faith among His servants; Rahim with them, so that He does not punish them after they have repented.",
            "bn": "আয়াত শেষ হয় 'ইন্নাল্লাহা গাফূরুর রাহীম' দিয়ে: আল্লাহ ক্ষমাশীল, দয়ালু। ঠিক আগের আয়াতেই ছিল মহাশাস্তির কথা। তাবারী এখানে বাক্যের ক্রম নিয়ে একটি পর্যবেক্ষণ দেন। তাঁর মতে এটি সেই ধরনের বাক্য, যার শব্দ পরে এসেছে অথচ অর্থে তা আগের। মর্ম দাঁড়ায়: যা গনিমত পেয়েছ তা হালাল ও পবিত্র হিসেবে খাও, কারণ আল্লাহ ক্ষমাশীল, দয়ালু, আর আল্লাহকে ভয় করো। এ পাঠে দুই নাম অনুমতির কারণ জানিয়ে দেয়। গাফূর, তাঁর বান্দাদের মধ্যে ঈমানদারদের গুনাহের প্রতি। রাহীম, তাদের প্রতি, তাই তওবার পর তিনি তাদের শাস্তি দেন না।"
          },
          {
            "en": "As-Sa'di reads both names into the situation. Ghafur: He forgives every sin to whoever turns to Him in repentance. Rahim: merciful to you, in that He permitted you the spoils and made them lawful and good. So the mercy in the closing pair is the very permission the verse has just given. Ma'arif al-Qur'an describes the movement of the passage briefly: admonition came, a warning of punishment was given, then came forgiveness. The next verse, 8:70, closes on Forgiving and Merciful as well, this time in an offer made to the captives themselves.",
            "bn": "সা'দী দুই নামকেই ঘটনার ভেতরে রেখে পড়েন। গাফূর: যে তাঁর কাছে তওবা করে, তার সব গুনাহ তিনি মাফ করেন। রাহীম: তোমাদের প্রতি দয়ালু, কারণ তিনি তোমাদের জন্য গনিমত বৈধ করেছেন, হালাল ও পবিত্র করেছেন। অর্থাৎ শেষ জোড়ার রহমত হলো আয়াতের দেওয়া অনুমতিটাই। মাআরিফুল কুরআন পুরো প্রসঙ্গের গতি সংক্ষেপে বলে দেয়: তিরস্কার এল, শাস্তির সতর্কবাণী এল, তারপর এল ক্ষমা। পরের আয়াত ৮:৭০-ও শেষ হয় ক্ষমাশীল ও দয়ালু নামে, এবার খোদ বন্দীদের প্রতি দেওয়া এক প্রস্তাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where This Ruling Stands",
          "bn": "এ বিধানের নিজের জায়গা"
        },
        "p": [
          {
            "en": "At-Tabari names the addressees: the believers among the people of Badr, and the wealth in question was taken from the idolaters. What followed for captives is a matter of law, and the commentators treat it so. Ibn Kathir records that, with the majority of scholars, the ruler was given a choice among several courses, calls this the position of al-Shafi'i and a group of scholars, and adds that the imams differ further, as set out in its place in the books of fiqh. This article does not enter them.",
            "bn": "তাবারী সম্বোধিতদের পরিচয় বলে দেন: বদরের মু'মিনরা। আর যে সম্পদের কথা হচ্ছে, তা নেওয়া হয়েছিল মুশরিকদের কাছ থেকে। বন্দীদের ব্যাপারে পরে যা স্থির হলো, তা ফিকহের বিষয়, তাফসীরকারেরাও একে সেভাবেই দেখেন। ইবন কাসীর লেখেন, জমহুর আলেমদের মতে শাসককে কয়েকটি পথের মধ্যে বেছে নেওয়ার এখতিয়ার দেওয়া হয়েছে। একে তিনি ইমাম শাফেয়ী ও একদল আলেমের মত বলেন, আর জানান যে ইমামদের মধ্যে আরও মতভেদ আছে, যার আলোচনা ফিকহের কিতাবে যথাস্থানে। এই প্রবন্ধ সেসব আলোচনায় ঢোকে না।"
          },
          {
            "en": "A plain statement belongs here. The verse describes property taken in a battle fought under the Prophet ﷺ, from the idolaters who fought at Badr, and declared lawful by revelation to those who fought it. It licenses nothing against any living person or community. It gives no individual or group a claim on anyone's property, and this article applies no ruling of booty or captives to any present conflict; such rulings belong to those who carry that responsibility. What a reader can take from the verse lies elsewhere, in the way it speaks.",
            "bn": "এখানে একটি কথা সোজাসুজি বলা দরকার। আয়াতটি সেই সম্পদের কথা বলে, যা নবী ﷺ-এর নেতৃত্বে লড়া এক যুদ্ধে বদরে লড়তে আসা মুশরিকদের কাছ থেকে নেওয়া হয়েছিল, আর ওহির মাধ্যমে সেই যোদ্ধাদের জন্য হালাল ঘোষিত হয়েছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। কোনো ব্যক্তি বা দলকে কারও সম্পদের উপর কোনো দাবিও দেয় না। গনিমত বা বন্দী সংক্রান্ত কোনো বিধান এই প্রবন্ধ আজকের কোনো সংঘাতে প্রয়োগ করে না। এমন বিধান তাদের হাতে, যাদের কাঁধে সেই দায়িত্ব। পাঠকের নেওয়ার মতো কথা অন্যখানে, আয়াতটি যেভাবে কথা বলে তার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking Without a Residue",
          "bn": "খচখচানি ছাড়া গ্রহণ"
        },
        "p": [
          {
            "en": "The pair halalan tayyiban is not confined to this verse. At 2:168 it is addressed to all people: eat of what is on earth, lawful and good, and do not follow the footsteps of Shaytan. At 16:114 it comes with the same companion as-Sa'di found here: eat of what Allah has provided for you, lawful and good, and be grateful for the favour of Allah. In each place the permission to enjoy is paired with something that keeps the enjoyment pointed somewhere: a warning in one, gratitude in the other, and taqwa in ours.",
            "bn": "'হালালান তাইয়িবান' জোড়াটি শুধু এই আয়াতে নেই। ২:১৬৮ আয়াতে তা বলা হয়েছে সব মানুষকে: পৃথিবীতে যা আছে তা থেকে হালাল ও পবিত্র জিনিস খাও, আর শয়তানের পদাঙ্ক অনুসরণ কোরো না। ১৬:১১৪ আয়াতে জোড়াটি আসে সেই সঙ্গীকে নিয়ে, যা সা'দী এখানে খুঁজে পেয়েছেন: আল্লাহ তোমাদের যে রিজিক দিয়েছেন তা থেকে হালাল ও পবিত্র খাও, আর আল্লাহর নিয়ামতের শোকর করো। প্রতিটি জায়গায় ভোগের অনুমতির পাশে এমন কিছু আছে, যা ভোগকে একটা দিকে ধরে রাখে। একটিতে সতর্কবাণী, আরেকটিতে শোকর, আর আমাদের আয়াতে তাকওয়া।"
          },
          {
            "en": "Ma'arif's principle has a second half that a reader can carry. Where Allah has regularised a thing, nothing of the earlier unease is meant to remain, and a believer need not keep feeling guilty over what He has plainly allowed. But Ma'arif sets the opposite case beside it: where a ruling had already been revealed and someone acted against it without realising, and learned of it only later, the property does not remain lawful, even though the error itself is forgiven. Forgiveness closes the account of the fault. It does not turn what was taken against a standing ruling into something that may be kept.",
            "bn": "মাআরিফুল কুরআনের মূলনীতির আরেকটি অংশ আছে, যা পাঠক সঙ্গে নিয়ে যেতে পারেন। আল্লাহ কোনো কিছু বৈধ করে দিলে আগের অস্বস্তির কিছুই আর থাকার কথা নয়। তিনি যা স্পষ্ট অনুমতি দিয়েছেন, তা নিয়ে মু'মিনের অপরাধবোধে ভোগার দরকার নেই। কিন্তু মাআরিফুল কুরআন পাশেই উল্টো অবস্থাটা রাখে। বিধান আগেই নাযিল হয়ে গেছে, কেউ না বুঝে তার বিরুদ্ধে কাজ করেছে, পরে জানতে পেরেছে। তখন সেই সম্পদ আর হালাল থাকে না, যদিও ভুলটা মাফ হয়ে যায়। ক্ষমা ভুলের হিসাব মিটিয়ে দেয়। কিন্তু চালু বিধানের বিরুদ্ধে নেওয়া জিনিসকে রেখে দেওয়ার মতো বানিয়ে দেয় না।"
          }
        ]
      }
    ]
  },
  "8:70": {
    "sections": [
      {
        "h": {
          "en": "Words for the Men in Bonds",
          "bn": "বাঁধা মানুষদের জন্য বাণী"
        },
        "p": [
          {
            "en": "The verse opens with the call ya ayyuha an-nabiyy, O Prophet, and then hands him words to pass on: qul li-man fi aydikum mina al-asra, say to those of the captives who are in your hands. The one told to speak is singular, but the hands are plural, aydikum. Al-Qurtubi records two views on who is being addressed: some said the Prophet ﷺ and his Companions together, and some said him alone. At-Tabari folds both into his gloss: those in your hand and in the hands of your Companions.",
            "bn": "আয়াতের শুরু ইয়া আইয়ুহান নাবিয়্যু ডাক দিয়ে, হে নবী। তারপর তাঁর হাতে কিছু কথা তুলে দেওয়া হয়, যা তিনি পৌঁছে দেবেন: কুল লিমান ফী আইদীকুম মিনাল আসরা, তোমাদের হাতে যে বন্দীরা আছে তাদের বলো। যাঁকে বলতে বলা হচ্ছে তিনি একজন, অথচ হাত বহুবচনে, আইদীকুম। সম্বোধন কাকে, এ নিয়ে কুরতুবী দুটি মত লিখে রাখেন। কেউ বলেছেন নবী ﷺ ও তাঁর সাহাবীদের একসঙ্গে, কেউ বলেছেন কেবল তাঁকে। তাবারী নিজের ব্যাখ্যায় দুটোকেই জুড়ে নেন: যারা তোমার হাতে এবং তোমার সাহাবীদের হাতে আছে।"
          },
          {
            "en": "At-Tabari also says exactly which captives: the polytheists from whom ransom had been taken, whatever was taken. So the verse speaks after the matter of ransom was settled. The verses just before it, 8:67 to 8:69, dealt with the taking of captives and then permitted what had been taken; they are not retold here. Here the speech turns away from the captors and toward the men who paid. Al-Muyassar opens its gloss with the sense of the message: do not grieve over the ransom taken from you.",
            "bn": "কোন বন্দীদের কথা, তাবারী তা-ও নির্দিষ্ট করে দেন: মুশরিকদের সেই বন্দীরা, যাদের কাছ থেকে যা নেওয়ার ছিল সেই মুক্তিপণ নেওয়া হয়ে গেছে। অর্থাৎ মুক্তিপণের ব্যাপার মিটে যাওয়ার পর আয়াতটি কথা বলছে। ঠিক আগের আয়াতগুলো, ৮:৬৭ থেকে ৮:৬৯, বন্দী ধরার প্রসঙ্গ তুলেছিল, তারপর যা নেওয়া হয়েছে তা হালাল করেছিল। এ লেখায় সেগুলো আবার বলা হবে না। এখানে কথার মুখ ঘুরে যায় বন্দীকারীদের দিক থেকে, যারা দাম দিয়েছে তাদের দিকে। মুয়াসসার তার ব্যাখ্যা শুরু করে বার্তার মর্ম দিয়ে: তোমাদের কাছ থেকে যে মুক্তিপণ নেওয়া হয়েছে, তার জন্য দুঃখ কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Known, Good Returned",
          "bn": "জানা কল্যাণ, ফেরত কল্যাণ"
        },
        "p": [
          {
            "en": "The word khayr, good, appears twice in the sentence, and the commentators give the two different content. The first is what Allah may know in the captives' hearts. At-Tabari reads it as Islam: if Allah knows Islam in your hearts. Al-Qurtubi uses the same word, islam, and al-Baghawi says iman, faith. In a report at-Tabari carries from 'Ata' al-Khurasani, from Ibn 'Abbas (RA), it is faith and assent. Ma'arif al-Qur'an says the good meant is faith and sincerity, and reads the sentence as an invitation to captives about to go free.",
            "bn": "খাইর, অর্থাৎ কল্যাণ, শব্দটি বাক্যে দুবার এসেছে, আর তাফসীরকারেরা দুই জায়গায় দুই রকম অর্থ দেন। প্রথমটি হলো বন্দীদের অন্তরে আল্লাহ যা জানতে পারেন। তাবারী একে পড়েন ইসলাম হিসেবে: আল্লাহ যদি তোমাদের অন্তরে ইসলাম জানেন। কুরতুবীও একই শব্দ ব্যবহার করেন, ইসলাম। বাগাভী বলেন ঈমান। ইবন আব্বাস (রাঃ) থেকে আতা আল-খুরাসানীর যে বর্ণনা তাবারী আনেন, তাতে এর অর্থ ঈমান ও সত্যায়ন। মাআরিফুল কুরআনের মতে এখানে কল্যাণ মানে ঈমান ও ইখলাস। বাক্যটিকে সে দেখে মুক্তির মুখে দাঁড়ানো বন্দীদের প্রতি এক আমন্ত্রণ হিসেবে।"
          },
          {
            "en": "The second khayr is what Allah will give, and it is measured against a definite loss: mimma ukhidha minkum, than what was taken from you. At-Tabari, al-Qurtubi and al-Baghawi all name that loss as the ransom, al-fida'. As-Sa'di takes it as wealth, explaining that Allah would ease for them, out of His bounty, more and better than what was taken. Al-Qurtubi records a difference over where the better thing is given: some said in this world, and some said in the Hereafter.",
            "bn": "দ্বিতীয় খাইর হলো যা আল্লাহ দেবেন। আর তা মাপা হচ্ছে একটি নির্দিষ্ট ক্ষতির সঙ্গে তুলনা করে: মিম্মা উখিযা মিনকুম, তোমাদের কাছ থেকে যা নেওয়া হয়েছে তার চেয়ে। তাবারী, কুরতুবী ও বাগাভী তিনজনই সেই ক্ষতির নাম বলেন মুক্তিপণ, আল-ফিদা। সা'দী একে ধরেন সম্পদ হিসেবে। তাঁর ব্যাখ্যায়, আল্লাহ নিজের অনুগ্রহ থেকে তাদের জন্য সহজ করে দেবেন, যা নেওয়া হয়েছে তার চেয়ে বেশি ও উত্তম। উত্তম জিনিসটা কোথায় মিলবে, এ নিয়ে কুরতুবী মতভেদ লিখে রাখেন। কেউ বলেছেন দুনিয়ায়, কেউ বলেছেন আখিরাতে।"
          },
          {
            "en": "The sentence is conditional, and its condition is Allah's knowledge, not the captives' declaration: in ya'lami Allahu, if Allah knows. What decides the gift is what is actually in the heart, which only He sees. Al-Baghawi notes a variant reading in the word for captives: Abu 'Amr and Abu Ja'far read min al-asara, with an alif, where the other readers have min al-asra. He does not draw any further meaning from the difference.",
            "bn": "বাক্যটি শর্তযুক্ত, আর শর্তটা আল্লাহর জানা, বন্দীদের ঘোষণা নয়: ইন ইয়া'লামিল্লাহু, আল্লাহ যদি জানেন। দান নির্ভর করছে অন্তরে আসলে কী আছে তার উপর, আর তা কেবল তিনিই দেখেন। বন্দী শব্দটির একটি ভিন্ন পাঠের কথা বাগাভী জানান। আবু আমর ও আবু জা'ফর পড়েছেন মিনাল আসারা, আলিফসহ, আর বাকি কারীরা পড়েছেন মিনাল আসরা। এই পার্থক্য থেকে তিনি আর কোনো অর্থ বের করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pardon Reaches",
          "bn": "ক্ষমা কতদূর পৌঁছায়"
        },
        "p": [
          {
            "en": "Wa-yaghfir lakum, and He will forgive you. At-Tabari spells out what is forgiven: He will pardon you the punishment for the crime you committed by fighting the Prophet of Allah and his Companions, and for your disbelief in Allah. The report from 'Ata' al-Khurasani names it more briefly as the shirk you were upon. Al-Baghawi and as-Sa'di say your sins, and as-Sa'di adds that He will admit you to Paradise. The gift and the pardon cover different things, then: a loss counted in wealth, and a record of hostility.",
            "bn": "ওয়া ইয়াগফির লাকুম, আর তিনি তোমাদের ক্ষমা করবেন। কী ক্ষমা হবে, তাবারী তা খুলে বলেন। আল্লাহর নবী ও তাঁর সাহাবীদের বিরুদ্ধে লড়াই করে তোমরা যে অপরাধ করেছ, আর আল্লাহর সঙ্গে যে কুফরি করেছ, তার শাস্তি তিনি মাফ করে দেবেন। আতা আল-খুরাসানীর বর্ণনা কথাটা আরও ছোট করে বলে: যে শিরকের উপর তোমরা ছিলে। বাগাভী ও সা'দী বলেন, তোমাদের গুনাহ। সা'দী আরও যোগ করেন, তিনি তোমাদের জান্নাতে প্রবেশ করাবেন। তাহলে দান আর ক্ষমা দুটো আলাদা জিনিস ঢাকছে। একটা সম্পদের হিসাবে মাপা ক্ষতি, অন্যটা শত্রুতার খাতা।"
          },
          {
            "en": "The verse closes with wa-Allahu ghafurun rahim, and Allah is Forgiving, Merciful. At-Tabari ties both names to repentance: Forgiving of His servants' sins when they repent, Merciful to them in not punishing them for those sins after the repentance. Al-Muyassar gives nearly the same gloss. For the men addressed, that matters. They had fought, and at-Tabari names the crime. What it offers is that a past spent in hostility does not close the account, if what Allah finds in the heart has changed.",
            "bn": "আয়াত শেষ হয় ওয়াল্লাহু গাফূরুর রাহীম দিয়ে, আর আল্লাহ ক্ষমাশীল, দয়ালু। তাবারী দুটি নামকেই তওবার সঙ্গে বাঁধেন। বান্দারা তওবা করলে তিনি তাদের গুনাহ ক্ষমা করেন, আর তওবার পর সেই গুনাহর জন্য শাস্তি না দিয়ে তাদের প্রতি রহম করেন। মুয়াসসারের ব্যাখ্যাও প্রায় হুবহু এক। যাদের সম্বোধন করা হচ্ছে, তাদের জন্য কথাটার ওজন আছে। তারা লড়াই করেছিল, তাবারী অপরাধটার নামও বলেন। আয়াত যা দেয় তা হলো এই আশা: শত্রুতায় কাটানো অতীত হিসাবের খাতা বন্ধ করে দেয় না, যদি অন্তরে আল্লাহ যা পান তা বদলে গিয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Uncle Among the Captives",
          "bn": "বন্দীদের মাঝে এক চাচা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an says most commentators hold that the verse came down concerning al-'Abbas ibn 'Abd al-Muttalib (RA), the Prophet's uncle, a captive of Badr who paid ransom like the rest. Al-Baghawi says the same in so many words, and as-Sa'di says it came down about the captives of Badr, among whom was al-'Abbas. In a report at-Tabari carries from 'Ata' al-Khurasani, from Ibn 'Abbas, the captives meant are al-'Abbas and those with him, who told the Prophet ﷺ: we believe in what you brought, we bear witness that you are the Messenger of Allah, and we will be true to you against our people.",
            "bn": "মাআরিফুল কুরআন বলে, অধিকাংশ তাফসীরকারের মতে আয়াতটি নাযিল হয়েছে আব্বাস ইবন আবদুল মুত্তালিব (রাঃ)-এর ব্যাপারে। তিনি নবীজির চাচা, বদরের এক বন্দী, যিনি অন্যদের মতোই মুক্তিপণ দিয়েছিলেন। বাগাভীও সরাসরি একই কথা বলেন। সা'দী বলেন, আয়াতটি বদরের বন্দীদের ব্যাপারে নাযিল হয়েছে, যাদের মধ্যে আব্বাসও ছিলেন। তাবারী আতা আল-খুরাসানীর সূত্রে ইবন আব্বাস থেকে একটি বর্ণনা আনেন। তাতে বন্দী বলতে বোঝানো হয়েছে আব্বাস ও তাঁর সঙ্গীদের। তাঁরা নবী ﷺ-কে বলেছিলেন: আপনি যা এনেছেন তাতে আমরা ঈমান এনেছি, সাক্ষ্য দিচ্ছি আপনি আল্লাহর রাসূল, আর আমাদের কওমের বিরুদ্ধে আমরা আপনার কল্যাণকামী থাকব।"
          },
          {
            "en": "At-Tabari also gives al-'Abbas's own claim. Through Ibn Ishaq, from Ibn Abi Najih, from Mujahid, from Ibn 'Abbas, al-'Abbas is reported saying: it was revealed about me. In that report the words he quotes are ma kana li-nabiyyin, the opening of 8:67, and he goes on to say that he told the Prophet ﷺ of his Islam and asked to have the twenty uqiya taken from him counted, and was refused. A second chain at-Tabari gives for the same saying runs through al-Kalbi; it is only mentioned here.",
            "bn": "তাবারী আব্বাসের নিজের দাবিটিও আনেন। ইবন ইসহাক, ইবন আবী নাজীহ, মুজাহিদ ও ইবন আব্বাসের সূত্রে বর্ণিত, আব্বাস বলতেন: আয়াতটি আমার ব্যাপারে নাযিল হয়েছে। সেই বর্ণনায় তিনি যে শব্দগুলো উদ্ধৃত করেন তা হলো মা কানা লিনাবিয়্যিন, অর্থাৎ ৮:৬৭ আয়াতের শুরু। তিনি আরও বলেন, নবী ﷺ-কে নিজের ইসলামের কথা জানিয়েছিলেন, আর অনুরোধ করেছিলেন তাঁর কাছ থেকে নেওয়া বিশ উকিয়া যেন হিসাবে ধরা হয়, কিন্তু তা নাকচ হয়। একই কথার জন্য তাবারী আরেকটি সনদ দেন, যা কালবীর মধ্য দিয়ে গেছে। সেটির কেবল উল্লেখ করা হলো।"
          },
          {
            "en": "Al-Qurtubi relays the Ibn 'Abbas report about the captives' declaration and then adds a single line: the invalidity of this was set out earlier, from a statement of Malik. He does not repeat the argument here, and this article does not reconstruct it. So the files hold the occasion in two shapes: a group of captives who announced faith, and al-'Abbas's personal saying that the words were about him.",
            "bn": "কুরতুবী বন্দীদের ঘোষণা নিয়ে ইবন আব্বাসের বর্ণনাটি আনেন, তারপর একটিমাত্র বাক্য জুড়ে দেন: এর অসারতা আগেই মালিকের এক উক্তি থেকে দেখানো হয়েছে। এ আয়াতের আলোচনায় তিনি যুক্তিটা আর বলেন না, আর এ লেখাও তা নতুন করে দাঁড় করানোর চেষ্টা করে না। তাহলে উৎসগুলোতে শানে নুযূল দুই চেহারায় আছে। একদিকে একদল বন্দী, যারা ঈমানের ঘোষণা দিয়েছিল। অন্যদিকে আব্বাসের ব্যক্তিগত কথা, আয়াতটি তাঁকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Dirham Waived",
          "bn": "এক দিরহামও মাফ নয়"
        },
        "p": [
          {
            "en": "The ransom itself was not lifted, even for the Prophet's own uncle. Ibn Kathir and al-Qurtubi both point to al-Bukhari, through Musa ibn 'Uqba from Ibn Shihab, and the wording here is al-Bukhari's (Sahih al-Bukhari 4018): \"Narrated Anas bin Malik: Some men of the Ansar requested Allah's Messenger (ﷺ) to allow them to see him, they said, \"Allow us to forgive the ransom of our sister's son, `Abbas.\" The Prophet (ﷺ) said, \"By Allah, you will not leave a single Dirham of it!\"\" They asked as kin, and the answer came with an oath.",
            "bn": "মুক্তিপণ মাফ হয়নি, নবীজির নিজের চাচার বেলাতেও না। ইবন কাসীর ও কুরতুবী দুজনই বুখারীর দিকে ইঙ্গিত করেন, মূসা ইবন উকবার সূত্রে ইবন শিহাব থেকে। এখানে ভাষা বুখারীর (সহীহ বুখারী ৪০১৮): \"আনাস ইবন মালিক (রাঃ) বর্ণনা করেন: আনসারদের কয়েকজন আল্লাহর রাসূল ﷺ-এর কাছে সাক্ষাতের অনুমতি চাইলেন। তাঁরা বললেন, 'আমাদের বোনের ছেলে আব্বাসের মুক্তিপণ মাফ করে দেওয়ার অনুমতি দিন।' নবী ﷺ বললেন, 'আল্লাহর কসম, তোমরা এর একটি দিরহামও ছাড়বে না!'\" তাঁরা আত্মীয় হিসেবে অনুরোধ করেছিলেন, আর জবাব এসেছিল কসম খেয়ে।"
          },
          {
            "en": "Ibn Ishaq, relayed by both Ibn Kathir and al-Qurtubi, says al-'Abbas paid the largest ransom of any captive at Badr, because he was a man of means: a hundred uqiya of gold. Ibn Kathir also carries, through Ibn Ishaq's chains, an exchange in which al-'Abbas told the Prophet ﷺ he had been a Muslim, and a reply concerning his ransom; it comes without a grading and is only mentioned here. Al-Baghawi tells a longer story, without a chain, about gold al-'Abbas had brought to feed the army; it too is only mentioned.",
            "bn": "ইবন ইসহাক, যাঁর কথা ইবন কাসীর ও কুরতুবী দুজনই আনেন, বলেন: বদরের বন্দীদের মধ্যে সবচেয়ে বেশি মুক্তিপণ দিয়েছিলেন আব্বাস, কারণ তিনি ছিলেন সচ্ছল মানুষ। তিনি দিয়েছিলেন একশো উকিয়া সোনা। ইবন ইসহাকের সনদে ইবন কাসীর আরেকটি কথোপকথন আনেন, যেখানে আব্বাস নবী ﷺ-কে বলেন তিনি আগে থেকেই মুসলিম ছিলেন, আর তাঁর মুক্তিপণ নিয়ে একটি জবাব আসে। এর কোনো মান নির্ণয় দেওয়া হয়নি, তাই এখানে কেবল উল্লেখ করা হলো। বাগাভী সনদ ছাড়া একটি দীর্ঘ কাহিনি বলেন, সেনাদলকে খাওয়ানোর জন্য আব্বাসের আনা সোনা নিয়ে। সেটিরও কেবল উল্লেখ করা হলো।"
          },
          {
            "en": "As-Sa'di gives the occasion in a sentence: when ransom was demanded of al-'Abbas, he claimed he had been a Muslim before, the ransom was not dropped, and Allah sent the verse down to mend his heart and the hearts of any in his position. Ma'arif al-Qur'an tells it differently, holding that al-'Abbas had esteemed the Prophet ﷺ with some doubts, that the doubts ended in that episode, and that he did not make it public then. This article does not settle when al-'Abbas accepted Islam; the reports agree only that the ransom was paid in full.",
            "bn": "সা'দী শানে নুযূলটা এক বাক্যে বলেন। আব্বাসের কাছে মুক্তিপণ চাওয়া হলে তিনি দাবি করলেন, তিনি আগে থেকেই মুসলিম। মুক্তিপণ তবু মাফ হলো না। তখন তাঁর মন ভালো করতে, আর তাঁর মতো অবস্থায় যারা ছিল তাদের মন ভালো করতে, আল্লাহ এ আয়াত নাযিল করেন। মাআরিফুল কুরআন ঘটনাটা অন্যভাবে বলে। তার মতে আব্বাস নবী ﷺ-কে আগে থেকেই সম্মান করতেন, তবে মনে কিছু সংশয় ছিল। সেই ঘটনায় সংশয় কেটে যায়, কিন্তু তখন তিনি তা প্রকাশ করেননি। আব্বাস ঠিক কখন ইসলাম গ্রহণ করেন, এ লেখা তার মীমাংসা করে না। বর্ণনাগুলো কেবল এটুকুতে একমত যে মুক্তিপণ পুরোটাই আদায় হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Came Back to Him",
          "bn": "যা তাঁর কাছে ফিরে এল"
        },
        "p": [
          {
            "en": "As-Sa'di and al-Muyassar both say plainly that Allah kept this promise to al-'Abbas and to others. At-Tabari collects reports in which al-'Abbas looks back on it, and they do not give the same figures. In the Mujahid report, from Ibn 'Abbas, the twenty uqiya taken from him were replaced with twenty slaves, each a merchant trading with his wealth. In the report of 'Ali ibn Abi Talha, from Ibn 'Abbas, he ransomed himself with forty uqiya of gold and was given forty slaves. In ad-Dahhak's report the gift is twenty slaves.",
            "bn": "সা'দী ও মুয়াসসার দুটিই স্পষ্ট বলে, আল্লাহ আব্বাস ও অন্যদের কাছে এ ওয়াদা পূরণ করেছেন। তাবারী এমন কয়েকটি বর্ণনা জড়ো করেন, যেখানে আব্বাস পেছন ফিরে ওয়াদাটির দিকে তাকান। সংখ্যাগুলো সব বর্ণনায় এক নয়। মুজাহিদের বর্ণনায়, ইবন আব্বাস থেকে, তাঁর কাছ থেকে নেওয়া বিশ উকিয়ার বদলে তিনি পান বিশজন দাস, যাদের প্রত্যেকে তাঁর সম্পদ নিয়ে ব্যবসা করত। আলী ইবন আবী তালহার বর্ণনায়, ইবন আব্বাস থেকে, তিনি চল্লিশ উকিয়া সোনা দিয়ে নিজেকে মুক্ত করেন, আর পান চল্লিশজন দাস। দাহহাকের বর্ণনায় দান বিশজন দাস।"
          },
          {
            "en": "The same reports give his view of the promise's second half. In the 'Ata' report he says he would not wish this verse had not come down about them, even for the whole world; he had been given better than what was taken a hundredfold, and of the forgiveness he says, I hope that I have been forgiven. In the 'Ali ibn Abi Talha report he names two things he would not trade for the world: the slaves, and the forgiveness Allah promised, which he still hopes for. Al-Qurtubi adds, from a report he places outside the Sahih, that al-'Abbas named Zamzam among what he had been given.",
            "bn": "ওয়াদার দ্বিতীয় অংশ নিয়ে তাঁর মনোভাবও এই বর্ণনাগুলোতে আছে। আতার বর্ণনায় তিনি বলেন, গোটা দুনিয়ার বদলেও তিনি চাইতেন না যে এ আয়াত তাঁদের ব্যাপারে নাযিল না হোক। যা নেওয়া হয়েছিল তার চেয়ে একশো গুণ উত্তম তিনি পেয়েছেন। আর ক্ষমা নিয়ে বলেন, আশা করি আমাকে ক্ষমা করা হয়েছে। আলী ইবন আবী তালহার বর্ণনায় তিনি দুটি জিনিসের কথা বলেন, যার বদলে দুনিয়া নিতেও রাজি নন: দাসেরা, আর আল্লাহর ওয়াদা করা মাগফিরাত, যার আশায় তিনি তখনো আছেন। কুরতুবী আরও যোগ করেন, এমন এক বর্ণনা থেকে যাকে তিনি নিজেই সহীহের বাইরের বলেন, যে আব্বাস নিজের প্রাপ্তির মধ্যে যমযমের নামও করতেন।"
          },
          {
            "en": "Al-Bukhari has the scene the commentators point to, though without a connected chain, opening with Ibrahim said, as Ibn Kathir notes: \"(In another narration) Anas said: \"Some wealth was brought to the Prophet (ﷺ) from Bahrain. Al `Abbas came to him and said, 'O Allah's Messenger (ﷺ)! Give me (some of it), as I have paid my and `Aqil's ransom.' The Prophet (ﷺ) said, 'Take,' and gave him in his garment.\"\" (Sahih al-Bukhari 3049). It does not mention this verse. At-Tabari's report from Qatada on the Bahrain wealth, introduced as hearsay, is only mentioned here.",
            "bn": "তাফসীরকারেরা যে দৃশ্যের দিকে ইঙ্গিত করেন, বুখারী তা এনেছেন, তবে যুক্ত সনদ ছাড়া। ইবন কাসীর যেমন বলেন, তিনি শুরু করেন 'ইবরাহীম বলেছেন' দিয়ে: \"(আরেক বর্ণনায়) আনাস (রাঃ) বলেন: 'বাহরাইন থেকে নবী ﷺ-এর কাছে কিছু সম্পদ এল। আব্বাস এসে বললেন, হে আল্লাহর রাসূল ﷺ! আমাকে (এখান থেকে) দিন, কারণ আমি আমার নিজের ও আকীলের মুক্তিপণ দিয়েছি। নবী ﷺ বললেন, নাও। আর তাঁর কাপড়ে তাঁকে দিলেন।'\" (সহীহ বুখারী ৩০৪৯)। এতে এ আয়াতের উল্লেখ নেই। বাহরাইনের সম্পদ নিয়ে তাবারী কাতাদার যে বর্ণনা আনেন, তা শোনা কথা হিসেবে দেওয়া। সেটির কেবল উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Without Resolve",
          "bn": "সংকল্পহীন মুখের কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's third point turns to a harder question, in Ibn al-'Arabi's words. When the polytheists were taken captive, Ibn al-'Arabi says, some of them spoke of Islam without carrying it through with resolve or acknowledging it firmly. It seems, he adds, that they wanted to come close to the Muslims without moving far from the polytheists. He names no one, and nothing in the passage fastens the description on al-'Abbas or on any particular captive.",
            "bn": "কুরতুবীর তৃতীয় আলোচনা একটি কঠিন প্রশ্নে যায়, আর তা তিনি তুলে ধরেন ইবনুল আরাবীর ভাষায়। ইবনুল আরাবী বলেন, মুশরিকদের যখন বন্দী করা হলো, তাদের কেউ কেউ ইসলামের কথা মুখে আনল। কিন্তু দৃঢ় সংকল্প নিয়ে তা এগিয়ে নিল না, পাকাপোক্তভাবে স্বীকারও করল না। তিনি আরও বলেন, মনে হয় তারা চেয়েছিল মুসলিমদের কাছাকাছি আসতে, আবার মুশরিকদের থেকেও দূরে না সরতে। তিনি কারও নাম নেন না। এ বর্ণনা আব্বাসের উপর বা নির্দিষ্ট কোনো বন্দীর উপর চাপানোর মতো কিছু লেখাটিতে নেই।"
          },
          {
            "en": "Al-Qurtubi then gives the ruling of his scholars: a disbeliever who speaks of faith in heart and on tongue, without carrying it through with resolve, is not a believer. Its condition was never what the captives said; it was what Allah knows. The very next verse, 8:71, takes up the other possibility, that some of them intend betrayal, and this article only points to it. Between the two verses, the captives are told that their hearts, not their words, decide which of the two sentences is about them.",
            "bn": "এরপর কুরতুবী তাঁর আলেমদের সিদ্ধান্ত জানান। কোনো কাফির যদি অন্তরে ও মুখে ঈমানের কথা বলে, কিন্তু সংকল্প নিয়ে তা এগিয়ে না নেয়, সে মুমিন নয়। এর শর্ত কখনো বন্দীদের মুখের কথা ছিল না, ছিল আল্লাহর জানা। ঠিক পরের আয়াত, ৮:৭১, অন্য সম্ভাবনাটি তোলে: তাদের কেউ কেউ খিয়ানতের ইচ্ছা রাখতে পারে। এ লেখা সেদিকে কেবল ইঙ্গিত করে। দুই আয়াতের মাঝখানে বন্দীদের জানিয়ে দেওয়া হয়, দুটি বাক্যের কোনটি তাদের কথা বলছে, তা ঠিক করবে তাদের অন্তর, মুখের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Captives Then, Readers Now",
          "bn": "সেদিনের বন্দী, আজকের পাঠক"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks to particular men, captives taken at Badr after they had marched out against the Prophet ﷺ and fought him. It describes what the text describes: their ransom, their hearts, and the offer made to them. It licenses nothing against any living person or community, gives no one today the status of captive or enemy, and is no ground for taking anyone's wealth. What remains for a reader is the manner of the address.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু মানুষের সঙ্গে কথা বলছে। তারা বদরে বন্দী হয়েছিল, নবী ﷺ-এর বিরুদ্ধে বেরিয়ে এসে লড়াই করার পর। লেখায় যা আছে, আয়াত সেটুকুই বর্ণনা করে: তাদের মুক্তিপণ, তাদের অন্তর, আর তাদের সামনে রাখা প্রস্তাব। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ কাউকে বন্দী বা শত্রুর মর্যাদায় বসায় না, কারও সম্পদ নেওয়ার ভিত্তিও হয় না। পাঠকের জন্য যা থেকে যায়, তা হলো সম্বোধনের ধরনটি।"
          },
          {
            "en": "The men had lost their battle, their liberty and their gold, and the words sent to them begin with the possibility of good in them. Al-'Abbas, in at-Tabari's reports, kept the two halves of the promise apart: the wealth he could count, and the forgiveness he said he was still waiting for. A reader who has lost something can keep that order. Allah looks at the heart before He replaces what was taken, and the better part of His promise is the part that is not counted in coins.",
            "bn": "মানুষগুলো যুদ্ধ হেরেছে, স্বাধীনতা হারিয়েছে, সোনা হারিয়েছে। অথচ তাদের কাছে পাঠানো কথা শুরু হয় তাদের ভেতরে কল্যাণ থাকার সম্ভাবনা দিয়ে। তাবারীর বর্ণনাগুলোতে আব্বাস ওয়াদার দুই অংশ আলাদা করে রাখতেন। একদিকে সম্পদ, যা তিনি গুনে দেখতে পারতেন। অন্যদিকে মাগফিরাত, যার অপেক্ষায় তিনি তখনো আছেন বলে জানাতেন। কিছু হারিয়েছেন এমন পাঠকও এই ক্রম ধরে রাখতে পারেন। যা নেওয়া হয়েছে তা ফিরিয়ে দেওয়ার আগে আল্লাহ অন্তরের দিকে তাকান। আর তাঁর ওয়াদার উত্তম অংশটি সেটাই, যা মুদ্রায় গোনা যায় না।"
          }
        ]
      }
    ]
  },
  "8:72": {
    "sections": [
      {
        "h": {
          "en": "A Contract Allah Made",
          "bn": "আল্লাহর করা এক চুক্তি"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and its closing verses turn from the battlefield to the community that fought there. Our verse names two groups and binds them; 8:73 says that those who disbelieve are allies of one another too, and that failing in this will leave fitnah and great corruption on the earth; 8:74 calls the same two groups the believers in truth; and 8:75 adds those who believed and emigrated later, then gives blood relatives their precedence in the decree of Allah.",
            "bn": "সূরা আনফাল মাদানী। এর শেষ আয়াতগুলো যুদ্ধের মাঠ থেকে মুখ ফিরিয়ে তাকায় সেই সমাজের দিকে, যারা ওখানে লড়েছে। আমাদের আয়াত দুটি দলের নাম নিয়ে তাদের এক বাঁধনে বেঁধে দেয়। ৮:৭৩ আয়াত বলে, যারা কুফরী করে তারাও একে অন্যের বন্ধু, আর এ কাজে ত্রুটি হলে জমিনে ফিতনা আর বড় বিপর্যয় দেখা দেবে। ৮:৭৪ আয়াত এই দুই দলকেই বলে প্রকৃত মু'মিন। আর ৮:৭৫ আয়াত তাদেরও এ দলে যোগ করে, যারা পরে ঈমান এনে হিজরত করেছে; তারপর জানিয়ে দেয়, আল্লাহর বিধানে রক্তের আত্মীয়রা অগ্রাধিকার পায়।"
          },
          {
            "en": "As-Sa'di reads the verse as an instrument rather than a description: this is a contract of alliance and love, which Allah contracted between the Muhajirun who believed and emigrated in His path and left their homelands for Him, and the Ansar who sheltered the Messenger of Allah ﷺ and his companions and aided them with their homes and their wealth and themselves. His reason for the bond is worth keeping: for the completeness of their faith and the completeness of the connection between them.",
            "bn": "সা'দীর চোখে আয়াতটি শুধু বর্ণনা নয়, একটি দলিল। তিনি বলেন: এটি বন্ধুত্ব আর ভালোবাসার এক চুক্তি, যা আল্লাহ নিজে সম্পন্ন করেছেন দুই দলের মধ্যে। একদিকে মুহাজিররা, যাঁরা ঈমান এনেছেন, তাঁর পথে হিজরত করেছেন আর তাঁর জন্য নিজেদের দেশ ছেড়েছেন। অন্যদিকে আনসাররা, যাঁরা রাসূলুল্লাহ ﷺ আর তাঁর সঙ্গীদের আশ্রয় দিয়েছেন, আর নিজেদের ঘরবাড়ি, ধনসম্পদ ও জান দিয়ে তাঁদের সাহায্য করেছেন। এই বন্ধনের কারণ হিসেবে তিনি যা বলেন, তা মনে রাখার মতো: যাতে তাঁদের ঈমান পূর্ণ হয়, আর তাঁদের পরস্পরের সম্পর্কও পূর্ণ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verbs, Then Two",
          "bn": "তিনটি ক্রিয়া, তারপর দুটি"
        },
        "p": [
          {
            "en": "The first group is given three verbs: they believed, they emigrated, and they fought with their wealth and their lives in the path of Allah. At-Tabari unpacks the second and third. Hajaru means they left their people and their kin and their houses, and that their people and kin left them; jahadu means they went to the utmost in wearing out their own selves in war against the enemies of Allah; and in the path of Allah he glosses as in the religion of Allah, which He made a road to His mercy and to safety from His punishment.",
            "bn": "প্রথম দলের জন্য আছে তিনটি ক্রিয়া: তারা ঈমান এনেছে, হিজরত করেছে, আর নিজেদের সম্পদ ও জান দিয়ে আল্লাহর পথে লড়েছে। দ্বিতীয় আর তৃতীয়টি তাবারী খুলে বলেন। হাজারূ মানে তারা নিজেদের লোকজন, আত্মীয়স্বজন আর ঘরবাড়ি ছেড়েছে, আর তাদের লোকজন ও আত্মীয়রাও তাদের ছেড়ে দিয়েছে। জাহাদূ মানে আল্লাহর শত্রুদের বিরুদ্ধে যুদ্ধে তারা নিজেদের শেষ সীমা পর্যন্ত খাটিয়ে নিঃশেষ করেছে। আর আল্লাহর পথে কথাটির ব্যাখ্যায় তিনি বলেন: আল্লাহর দীনে, যাকে তিনি বানিয়েছেন তাঁর রহমতে পৌঁছার আর তাঁর শাস্তি থেকে বাঁচার রাস্তা।"
          },
          {
            "en": "The second group is given two verbs and no more: they sheltered and they helped. At-Tabari explains the first with the noun inside it, that they made for them a ma'wa, a place to come home to, settling them and turning rooms of their own houses into dwellings for them when their people had driven them out of their houses. The economy of it is the point. One group is described by everything it gave up, the other by two things it did, and the verse then says of both that some of them are the allies of others.",
            "bn": "দ্বিতীয় দলের জন্য মাত্র দুটি ক্রিয়া, এর বেশি নয়: তারা আশ্রয় দিয়েছে আর সাহায্য করেছে। প্রথমটির ব্যাখ্যায় তাবারী শব্দের ভেতরের বিশেষ্যটি টেনে আনেন: তারা মুহাজিরদের জন্য মাওয়া বানিয়েছিল, ফিরে আসার মতো একটা ঠিকানা। নিজেদের লোকেরা যখন তাঁদের ঘর থেকে বের করে দিয়েছিল, তখন তারা তাঁদের থাকার ব্যবস্থা করেছিল, নিজেদের ঘরের কামরা ছেড়ে দিয়েছিল তাঁদের বসবাসের জন্য। এত অল্প কথায় বলাটাই আসল লক্ষ করার বিষয়। এক দলের পরিচয় তারা যা কিছু ছেড়েছে তা দিয়ে, অন্য দলের পরিচয় তাদের করা দুটি কাজ দিয়ে। তারপর আয়াত দুই দল সম্পর্কেই বলে: তারা একে অন্যের বন্ধু।"
          }
        ]
      },
      {
        "h": {
          "en": "Allies, or Also Heirs",
          "bn": "বন্ধু, নাকি ওয়ারিশও"
        },
        "p": [
          {
            "en": "At-Tabari gives his own reading first: the two parties, the Muhajirun and the Ansar, are each other's helpers and supporters against everyone else among the idolaters, their hands as one against whoever disbelieves in Allah, and brothers to one another rather than to their disbelieving relatives. That is alliance in the plain sense, and it is the reading the following verses support when they call the same people the believers in truth.",
            "bn": "তাবারী আগে নিজের ব্যাখ্যাটি দেন। মুহাজির আর আনসার, এই দুই দল মুশরিকদের বাকি সবার বিরুদ্ধে একে অন্যের সাহায্যকারী ও সহায়। আল্লাহর সঙ্গে যে-ই কুফরী করুক, তার বিরুদ্ধে তাঁদের হাত এক। তাঁরা পরস্পরের ভাই, নিজেদের কাফির আত্মীয়দের ভাই নন। এটাই সাধারণ অর্থে বন্ধুত্ব। পরের আয়াতগুলো যখন এই লোকদেরই প্রকৃত মু'মিন বলে, তখন সেগুলো এ ব্যাখ্যাকেই সমর্থন করে।"
          },
          {
            "en": "He then records a second reading, that what was meant is that some of them were closer to inheriting from others, and that Allah made them inherit from one another by emigration and by support rather than by kinship, and that He abrogated that afterwards with His words that those of blood relationship are closer to one another in the decree of Allah, which is 8:75 and again 33:6. He carries that from Ibn Abbas (RA), through Ali and Mu'awiyah. Ibn Kathir reports the same history and attributes the record of the brotherhood the Prophet ﷺ forged between the two groups to al-Bukhari, from Ibn Abbas (RA).",
            "bn": "এরপর তিনি আরেকটি ব্যাখ্যা উল্লেখ করেন। সে মতে উদ্দেশ্য হলো, তাঁদের কেউ কেউ অন্যদের ওয়ারিশ হওয়ার বেশি হকদার ছিলেন। আল্লাহ তাঁদের একে অন্যের ওয়ারিশ করেছিলেন হিজরত আর সাহায্যের ভিত্তিতে, আত্মীয়তার ভিত্তিতে নয়। পরে তিনি তা রহিত করেন তাঁর এই বাণী দিয়ে: আল্লাহর বিধানে রক্তের আত্মীয়রা একে অন্যের বেশি নিকটবর্তী। এটিই ৮:৭৫ আয়াত, আবার ৩৩:৬ আয়াতেও আছে। এ বর্ণনা তিনি আনেন ইবনু আব্বাস (রাঃ) থেকে, আলী আর মুআবিয়ার সূত্রে। ইবনু কাসীরও একই ইতিহাস জানান। আর নবী ﷺ দুই দলের মধ্যে যে ভ্রাতৃত্ব গড়ে দিয়েছিলেন, তার বর্ণনা তিনি বুখারীর বলে উল্লেখ করেন, ইবনু আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "Ibn Kathir attaches a narration to the phrase about alliance, reporting from Imam Ahmad, from Jarir ibn Abdullah al-Bajali (RA), that the Messenger of Allah ﷺ said that the Muhajirun and the Ansar are allies of one another, and that the freed ones of Quraysh and the freed ones of Thaqif are allies of one another until the Day of Resurrection. What the hadith adds to the verse is time: the verse states the bond, and the hadith extends the same word to groups who entered later and carries it to the end.",
            "bn": "বন্ধুত্বের কথাটির সঙ্গে ইবনু কাসীর একটি বর্ণনা জুড়ে দেন। ইমাম আহমাদের সূত্রে জারীর ইবনু আবদুল্লাহ আল-বাজালী (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: মুহাজির আর আনসার একে অন্যের বন্ধু, আর কুরাইশের মুক্তিপ্রাপ্তরা ও সাকীফের মুক্তিপ্রাপ্তরা কিয়ামতের দিন পর্যন্ত একে অন্যের বন্ধু। আয়াতের সঙ্গে হাদিসটি যোগ করে সময়। আয়াত বন্ধনটির কথা জানায়; হাদিস সেই একই শব্দ পরে আসা দলগুলো পর্যন্ত ছড়িয়ে দেয়, আর তা টেনে নিয়ে যায় একেবারে শেষ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Stayed Behind",
          "bn": "যারা রয়ে গেল"
        },
        "p": [
          {
            "en": "The second half of the verse is harder than the first. Those who believed and did not emigrate: you have no walayah of theirs at all until they emigrate. As-Sa'di puts the reason in one sentence, that they cut off your alliance by separating themselves from you at the very time of severe need for men, so since they did not emigrate they had no share of the believers' walayah. The verse is not doubting their faith. It is declining to extend a specific bond to people who had not shared what built it.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেকটা প্রথমটার চেয়ে কঠিন। যারা ঈমান এনেছে কিন্তু হিজরত করেনি: তারা হিজরত না করা পর্যন্ত তাদের ওয়ালায়াতের কোনো কিছুই তোমাদের উপর নেই। সা'দী এক বাক্যে কারণটা বলে দেন: যখন লোকবলের প্রচণ্ড দরকার ছিল, ঠিক তখনই তারা তোমাদের থেকে আলাদা থেকে তোমাদের সঙ্গে বন্ধুত্বের বাঁধন নিজেরাই কেটে দিয়েছে; তাই হিজরত না করায় মু'মিনদের ওয়ালায়াতে তাদের কোনো অংশ রইল না। আয়াত তাদের ঈমান নিয়ে সন্দেহ করছে না। শুধু একটি নির্দিষ্ট বন্ধন তাদের পর্যন্ত বাড়াচ্ছে না, কারণ যা দিয়ে সেই বন্ধন গড়ে উঠেছে, তাতে তারা শরিক হয়নি।"
          },
          {
            "en": "And then, immediately, the duty that survives the withheld alliance. If they seek your help in the religion, the help is upon you. As-Sa'di narrows it exactly: that is, for the sake of fighting whoever fought them because of their religion; but as for those who fought them for other aims, their help is not upon you. So a claim was denied in the same breath as an obligation was confirmed, and the obligation is triggered by the reason for the attack rather than by the closeness of the tie.",
            "bn": "আর ঠিক তার পরেই আসে এমন এক দায়িত্ব, যা বন্ধুত্ব আটকে রাখার পরও বহাল থাকে: তারা দীনের ব্যাপারে তোমাদের সাহায্য চাইলে সাহায্য করা তোমাদের দায়িত্ব। সা'দী এর সীমাটা নিখুঁতভাবে বেঁধে দেন: অর্থাৎ যারা তাদের দীনের কারণে তাদের সঙ্গে লড়েছে, তাদের বিরুদ্ধে লড়াইয়ের জন্য; কিন্তু যারা অন্য কোনো উদ্দেশ্যে তাদের সঙ্গে লড়েছে, তাদের বেলায় সাহায্য করা তোমাদের দায়িত্ব নয়। তাহলে একই নিঃশ্বাসে একটি দাবি নাকচ হলো, আবার একটি দায়িত্ব পাকা হলো। আর দায়িত্বটা জাগে আক্রমণের কারণ দেখে, সম্পর্ক কতটা ঘনিষ্ঠ তা দেখে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception That Holds",
          "bn": "যে ব্যতিক্রম টিকে থাকে"
        },
        "p": [
          {
            "en": "Then the clause that decides the character of the whole verse: except against a people between yourselves and whom there is a treaty. As-Sa'di reads mithaq here as a covenant to leave off fighting, and states the consequence without softening it. If those believers who did not emigrate want to fight such a people, do not aid them against them, because of the covenant between you and them. A call for help that the verse has just called a duty is stopped by a pledge already given.",
            "bn": "এরপর আসে সেই অংশ, যা গোটা আয়াতের চরিত্র ঠিক করে দেয়: তবে এমন কোনো জাতির বিরুদ্ধে নয়, যাদের সঙ্গে তোমাদের চুক্তি আছে। সা'দী এখানে মীসাক বলতে বোঝেন যুদ্ধ না করার অঙ্গীকার, আর এর ফল তিনি কোনো রাখঢাক ছাড়াই বলে দেন: হিজরত না করা ওই মু'মিনরা যদি এমন জাতির সঙ্গে লড়তে চায়, তবে ওই জাতির বিরুদ্ধে তাদের সাহায্য করো না, কারণ ওদের সঙ্গে তোমাদের অঙ্গীকার আছে। যে সাহায্যের ডাককে আয়াত এইমাত্র দায়িত্ব বলেছে, আগে থেকে দেওয়া একটি কথা সেটাকেও থামিয়ে দেয়।"
          },
          {
            "en": "Read beside 8:58, which forbids acting on a pact you have decided to end until the other side has been told, the surah is consistent to an unusual degree. There a suspicion of treachery did not license a quiet advantage; here the appeal of fellow believers does not license a broken pledge. The verse then closes with Allah is Seeing of what you do, which as-Sa'di takes as the reason the rulings are shaped as they are: He knows the states you are in, and legislates for you what suits them.",
            "bn": "৮:৫৮ আয়াত বলে, কোনো চুক্তি শেষ করার সিদ্ধান্ত নিলে অপর পক্ষকে না জানিয়ে সে অনুযায়ী কাজ করা যাবে না। সে আয়াতের পাশে রেখে পড়লে দেখা যায়, সূরাটি অসাধারণ রকম সামঞ্জস্যপূর্ণ। ওখানে খিয়ানতের সন্দেহও চুপিসারে সুবিধা নেওয়ার অনুমতি দেয়নি; এখানে মু'মিন ভাইদের ডাকও কথা ভাঙার অনুমতি দেয় না। আয়াত শেষ হয় এই কথায়: আর তোমরা যা করো, আল্লাহ তা দেখেন। সা'দী একেই বিধানগুলোর এমন রূপের কারণ মনে করেন: তোমরা কোন অবস্থায় আছ তিনি জানেন, আর সেই অবস্থার উপযোগী বিধানই তোমাদের জন্য দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses on Mutual Loyalty",
          "bn": "পরস্পরের বন্ধুত্ব নিয়ে আয়াত"
        },
        "p": [
          {
            "en": "9:71 states the bond in its widest form, the believing men and the believing women are allies of one another, and then lists what the alliance consists of: enjoining right, forbidding wrong, prayer, zakah, obedience. 59:9 shows the Ansar's half of our verse from the inside, loving those who emigrated to them, finding no want in their breasts for what the others were given, and preferring them over themselves even in their own need.",
            "bn": "৯:৭১ আয়াত বন্ধনটির কথা বলে সবচেয়ে প্রশস্ত রূপে: মু'মিন পুরুষ আর মু'মিন নারী একে অন্যের বন্ধু। তারপর জানিয়ে দেয়, এ বন্ধুত্ব কী কী নিয়ে: সৎকাজের আদেশ, অসৎকাজে নিষেধ, নামাজ, যাকাত, আনুগত্য। ৫৯:৯ আয়াত আমাদের আয়াতের আনসার-অংশটি দেখায় ভেতর থেকে: যারা হিজরত করে তাদের কাছে এসেছে, আনসাররা তাদের ভালোবাসে; ওদের যা দেওয়া হয়েছে তা নিয়ে নিজেদের মনে কোনো আকাঙ্ক্ষা রাখে না; আর নিজেরা অভাবে থাকলেও ওদেরকেই নিজেদের উপর প্রাধান্য দেয়।"
          },
          {
            "en": "33:6 is the verse at-Tabari and Ibn Kathir both name for the change: the Prophet ﷺ is more worthy of the believers than themselves, and those of blood relationship are more entitled in the decree of Allah. 8:74 and 8:75 finish our verse's own work, the first calling these two groups the believers in truth with forgiveness and noble provision, the second admitting the later emigrants into the same company.",
            "bn": "এই পরিবর্তনের প্রসঙ্গে তাবারী আর ইবনু কাসীর দুজনেই ৩৩:৬ আয়াতের কথা বলেন: নবী ﷺ মু'মিনদের কাছে তাদের নিজেদের চেয়েও ঘনিষ্ঠ, আর আল্লাহর বিধানে রক্তের আত্মীয়রাই বেশি হকদার। ৮:৭৪ আর ৮:৭৫ আয়াত আমাদের আয়াতের কাজটা পূর্ণ করে। প্রথমটি এ দুই দলকে বলে প্রকৃত মু'মিন, যাদের জন্য আছে মাগফিরাত আর সম্মানজনক রিযক; দ্বিতীয়টি পরে হিজরতকারীদেরও একই দলে শামিল করে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Loyalty You Have Paid For",
          "bn": "যে বন্ধুত্বের দাম দিয়েছেন"
        },
        "p": [
          {
            "en": "The verse builds alliance out of what people did together, which is an uncomfortable measure. One group had left everything and the other had opened its houses, and the bond is declared between those two and withheld, for that purpose, from believers who had done neither. Nobody's faith is questioned and nobody is excluded from the religion. What is refused is a claim of closeness that no shared cost stands behind, and most of us have a few of those.",
            "bn": "আয়াত বন্ধুত্ব মাপে মানুষ একসঙ্গে কী করেছে তা দিয়ে, আর মাপকাঠিটা অস্বস্তিকর। এক দল সব ছেড়ে এসেছিল, আরেক দল নিজেদের ঘর খুলে দিয়েছিল। বন্ধনের ঘোষণা এল এ দুই দলের মধ্যে, আর এই বিশেষ উদ্দেশ্যে তা আটকে রাখা হলো সেই মু'মিনদের থেকে, যারা এর কোনোটাই করেনি। কারও ঈমান নিয়ে প্রশ্ন তোলা হচ্ছে না, কাউকে দীন থেকেও বাদ দেওয়া হচ্ছে না। নাকচ হচ্ছে ঘনিষ্ঠতার এমন দাবি, যার পেছনে একসঙ্গে বহন করা কোনো ত্যাগ নেই। আর আমাদের বেশিরভাগেরই এমন দু-চারটা দাবি আছে।"
          },
          {
            "en": "The exception is the harder half to live. A pledge you have given outranks an appeal from your own side, which means the test arrives exactly when refusing looks disloyal. The verse has already agreed that helping is a duty and still stops it at the treaty line. Anyone who has been asked by a friend to break a commitment in the friend's favour has met the small version of this, and the verse's answer is not to weigh the friendship but to look at what was already promised.",
            "bn": "দুই অংশের মধ্যে জীবনে মেনে চলা বেশি কঠিন এই ব্যতিক্রমটাই। নিজের দেওয়া কথা নিজের পক্ষের আবেদনের চেয়েও বেশি গুরুত্ব পায়। ফলে পরীক্ষাটা আসে ঠিক তখন, যখন না বলাটা বিশ্বাসঘাতকতার মতো দেখায়। আয়াত আগেই মেনে নিয়েছে যে সাহায্য করা দায়িত্ব, তবু চুক্তির সীমায় এসে সেটা থামিয়ে দেয়। কোনো বন্ধু যদি কখনো নিজের সুবিধার জন্য আপনাকে কোনো কথা ভাঙতে বলে থাকে, তাহলে আপনি এরই ছোট একটা রূপ দেখেছেন। আয়াতের জবাব হলো, বন্ধুত্ব কতটা ভারী তা মাপা নয়; বরং আগে কী কথা দেওয়া হয়েছে, সেদিকে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for Your Own Side",
          "bn": "নিজের লোকদের জন্য দোয়া"
        },
        "p": [
          {
            "en": "The verse carries no supplication, and the prayer the Quran puts closest to it is in 59:10, on the lips of those who came after the two groups this verse names: our Lord, forgive us and our brothers who preceded us in faith, and put not in our hearts any resentment toward those who have believed. It is the natural prayer of anyone reading a verse that ranks people by what they gave, because the first thing such a verse can stir is resentment.",
            "bn": "আয়াতে কোনো দোয়া নেই। এর সবচেয়ে কাছের দোয়াটি কুরআন রেখেছে ৫৯:১০ আয়াতে, এ আয়াতের দুই দলের পরে যাঁরা এসেছেন তাঁদের মুখে: হে আমাদের রব, আমাদের মাফ করুন, আর আমাদের সেই ভাইদেরও, যাঁরা ঈমানে আমাদের আগে গেছেন; আর যারা ঈমান এনেছে, তাদের প্রতি আমাদের অন্তরে কোনো বিদ্বেষ রাখবেন না। যে আয়াত মানুষকে মাপে তারা কী দিয়েছে তা দিয়ে, সেটা পড়ে মনে প্রথম যা জাগতে পারে তা হলো বিদ্বেষ। তাই এমন আয়াত পড়লে এ দোয়াটাই স্বাভাবিকভাবে মুখে আসে।"
          },
          {
            "en": "A sentence in this verse's own vocabulary can be added and claimed as no more than that: O Allah, make me one who shelters and helps rather than one who watches, and do not let me be asked to break a pledge by anyone I love. That is assembled from the verse's two verbs for the Ansar and from its closing exception, and it is not a Sunnah du'a. The wording of 59:10 is the safer of the two to carry and the shorter to say.",
            "bn": "চাইলে এ আয়াতের নিজের শব্দ দিয়ে একটা বাক্য বলা যায়, তবে এর বেশি কিছু বলে দাবি করা যাবে না: হে আল্লাহ, আমাকে তাদের একজন বানান যারা আশ্রয় দেয় আর সাহায্য করে, শুধু চেয়ে চেয়ে দেখে না; আর আমার ভালোবাসার কাউকে দিয়ে আমার কাছে কথা ভাঙার আবদার আসতে দেবেন না। আনসারদের জন্য আয়াতের দুটি ক্রিয়া আর শেষের ব্যতিক্রমটি মিলিয়ে বাক্যটি বানানো, আর এটি সুন্নাহর দোয়া নয়। দুটোর মধ্যে ৫৯:১০ আয়াতের শব্দগুলোই সঙ্গে রাখার জন্য বেশি নিরাপদ, বলতেও ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About Your Own Ties",
          "bn": "নিজের সম্পর্ক নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "The bond here is mutual and not a debt one side owes: which of my relationships have I quietly filed as somebody owing me something? The verse ties alliance to what people did together, so what have I actually done alongside the people I call my closest? And those who stayed behind were believers still, and still outside this particular bond: where am I claiming a closeness whose cost I never shared?",
            "bn": "এখানে বন্ধনটা দুই দিকের; এক পক্ষ আরেক পক্ষের কাছে ঋণী, এমন নয়। আমার কোন কোন সম্পর্ককে আমি মনে মনে এমন খাতায় তুলে রেখেছি, যেন ওরা আমার কাছে ঋণী? আয়াত বন্ধুত্বকে বাঁধে মানুষ একসঙ্গে কী করেছে তার সঙ্গে। তাহলে যাদের আমি সবচেয়ে কাছের বলি, তাদের পাশে থেকে আমি আসলে কী করেছি? আর যারা রয়ে গিয়েছিল, তারা তখনো মু'মিন, তবু এ বিশেষ বন্ধনের বাইরে। কোথায় আমি এমন ঘনিষ্ঠতার দাবি করছি, যার মূল্য চুকাতে আমি কখনো ভাগ নিইনি?"
          },
          {
            "en": "Two that cost more. A treaty outranks a call for help from my own side, so which of my commitments would I break first if somebody I love asked me to, and what does that order say about me? And the help was owed for the religion and not for every quarrel: when I am asked to take a side, is the reason the one this verse names, or is it only that the person asking is mine?",
            "bn": "আরও দুটি, এগুলোর দাম আরও বেশি। নিজের পক্ষের সাহায্যের ডাকের চেয়েও চুক্তি আগে। তাহলে আমার ভালোবাসার কেউ বললে আমি কোন প্রতিশ্রুতিটা সবার আগে ভাঙব, আর সেই ক্রম আমার সম্পর্কে কী বলে? আর সাহায্য পাওনা ছিল দীনের জন্য, প্রতিটি ঝগড়ার জন্য নয়। আমাকে যখন কারও পক্ষ নিতে বলা হয়, তখন কারণটা কি এ আয়াতের বলা কারণটাই, নাকি শুধু এই যে, যে বলছে সে আমার নিজের লোক?"
          }
        ]
      }
    ]
  },
  "8:73": {
    "sections": [
      {
        "h": {
          "en": "The Other Side Has Allies Too",
          "bn": "ওপারেও আছে পরস্পরের মিত্র"
        },
        "p": [
          {
            "en": "Walladhina kafaru ba'duhum awliya'u ba'd: and those who disbelieved, some of them are allies of others. The verse before had said the same of the Muhajirun and the Ansar, who had left their homes or opened them. Here it is said of the side that opposed them. Ibn Kathir explains the order: once Allah had mentioned that the believers are allies of each other, He cut the alliance between them and the disbelievers. As-Sa'di adds what holds the second group together: disbelief is what gathered them, so they stand by each other.",
            "bn": "ওয়াল্লাযীনা কাফারূ বা'দুহুম আউলিয়াউ বা'দ: আর যারা কুফরী করেছে, তারা একে অন্যের মিত্র। আগের আয়াত ঠিক এ কথাই বলেছিল মুহাজির আর আনসারদের নিয়ে, যাঁরা ঘর ছেড়েছিলেন কিংবা ঘরের দরজা খুলে দিয়েছিলেন। এখানে তা বলা হলো তাঁদের বিরোধী পক্ষ সম্পর্কে। ক্রমটা ইবন কাসীর বুঝিয়ে দেন: আল্লাহ যখন জানালেন যে মুমিনরা একে অন্যের মিত্র, তখন তাদের আর কাফিরদের মধ্যকার মৈত্রী তিনি ছিন্ন করে দিলেন। দ্বিতীয় দলটি কীসে জোট বেঁধে আছে, সা'দী তা বলেন: কুফরই তাদের এক করেছে, তাই তারা একে অন্যের পাশে দাঁড়ায়।"
          },
          {
            "en": "The phrase ba'duhum awliya'u ba'd comes in five verses of the Qur'an, and of very different people: the Muhajirun and the Ansar in 8:72, believing men and women in 9:71, the wrongdoers in 45:19. By itself, then, it is neither praise nor blame. It says that a shared cause makes people back each other. What sets our verse apart is its second half, where it turns from describing to warning: illa taf'aluhu, if you do not do it, there will be turmoil on the earth and a great corruption.",
            "bn": "বা'দুহুম আউলিয়াউ বা'দ কথাটি কুরআনের পাঁচটি আয়াতে আছে, আর তা এসেছে একেবারে আলাদা আলাদা মানুষ সম্পর্কে। ৮:৭২ আয়াতে মুহাজির ও আনসার, ৯:৭১ আয়াতে মুমিন নর-নারী, ৪৫:১৯ আয়াতে জালিমরা। তাই কথাটা নিজে প্রশংসাও নয়, নিন্দাও নয়। এটুকুই বলে যে লক্ষ্য এক হলে মানুষ একে অন্যের পাশে দাঁড়ায়। আমাদের আয়াতকে আলাদা করে তার দ্বিতীয় অংশ। সেখানে বর্ণনা থেমে শুরু হয় সাবধানবাণী: ইল্লা তাফ'আলূহু, তোমরা যদি তা না করো, তবে পৃথিবীতে ফিতনা আর বড় বিপর্যয় দেখা দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Wali Means in Speech",
          "bn": "মুখের ভাষায় ওয়ালী মানে কী"
        },
        "p": [
          {
            "en": "Allies in what? At-Tabari's own answer is support: they are each other's helpers and backers, and they have a stronger claim on each other than the believers have. Al-Baghawi puts help and support first, and the Muyassar gives only that. At-Tabari also cites Ibn Ishaq, who says that Allah urged the believers to hold together, made the Muhajirun and the Ansar people of a single alliance in the religion, and made the disbelievers allies of each other.",
            "bn": "কীসের মিত্র? তাবারীর নিজের উত্তর: সাহায্যের। তারা একে অন্যের সহায় ও সাহায্যকারী, আর একে অন্যের উপর তাদের দাবি মুমিনদের চেয়ে বেশি। বাগাভী সবার আগে সাহায্য-সহযোগিতার কথাই বলেন, আর মুয়াসসার বলে শুধু সেটুকু। তাবারী ইবন ইসহাকের কথাও আনেন। তাঁর ভাষায়, আল্লাহ মুমিনদের পরস্পর জুড়ে থাকতে উৎসাহ দিলেন, মুহাজির আর আনসারদের দ্বীনের ব্যাপারে এক মৈত্রীর মানুষ বানালেন, আর কাফিরদের বানালেন একে অন্যের মিত্র।"
          },
          {
            "en": "The other answer is inheritance. From Ibn 'Abbas (RA) at-Tabari relates that the clause is about who inherits, and in another report that it came down about the estates of idolaters who were under treaty. Abu Malik tells of a man who said that they were letting their relatives among the idolaters inherit, and then the verse came down. Ma'arif al-Qur'an refuses to choose. Wali is a wide word, it says, and here it takes in both inheritance and the guardianship of one another's affairs.",
            "bn": "আরেকটি উত্তর হলো উত্তরাধিকার। তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে কথাটি মিরাস নিয়ে। আরেক বর্ণনায় আছে, এটি নাযিল হয়েছে চুক্তিবদ্ধ মুশরিকদের মিরাস সম্পর্কে। আবূ মালিক এক ব্যক্তির কথা বলেন। সে বলেছিল, মুশরিক আত্মীয়দের তারা ওয়ারিশ বানাচ্ছে, তারপর আয়াতটি নাযিল হয়। মাআরিফুল কুরআন একটাকে বেছে নেয় না। তার মতে ওয়ালী শব্দটির পরিসর বড়, আর এখানে উত্তরাধিকার যেমন আছে, একে অন্যের বিষয়-আশয়ের অভিভাবকত্বও তেমনি আছে।"
          },
          {
            "en": "At-Tabari argues his choice from ordinary speech. What the Arabs know by wali, he says, is the helper and supporter, or the cousin and kinsman. Heir is not among its known meanings, except in the sense that an heir comes next and takes charge of what is left. He calls that a distant sense, though the words could bear it, and says Allah's speech is better taken in its plainer, better-known meaning. Over the believers' half the commentators divide in the same way, and the reflection on 8:72 tells that story.",
            "bn": "তাবারী নিজের পছন্দের পক্ষে যুক্তি দেন মানুষের চলতি ভাষা থেকে। তিনি বলেন, আরবরা ওয়ালী বলতে বোঝে সাহায্যকারী ও সহায়, অথবা চাচাতো ভাই ও আত্মীয়। ওয়ারিশ এর পরিচিত অর্থগুলোর মধ্যে পড়ে না। তবে এক দিক থেকে মেলে: মৃতের পরে ওয়ারিশই আসে, রেখে যাওয়া সম্পদের ভার নেয়। তাঁর মতে এটা দূরের অর্থ, যদিও শব্দ তা বহন করতে পারে। আর আল্লাহর বাণীকে বেশি স্পষ্ট, বেশি পরিচিত অর্থে নেওয়াই ভালো। মুমিনদের অংশটি নিয়েও মুফাসসিররা একইভাবে দুই দিকে গেছেন। সে আলোচনা আছে ৮:৭২ আয়াতের তাদাব্বুরে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is the 'It'?",
          "bn": "'তা' বলতে কোনটা"
        },
        "p": [
          {
            "en": "The warning hangs on small words. Illa here is not the 'except' of 8:72, where help stops at a people under treaty. The Muyassar unfolds it as 'and if you are not', Ibn Kathir as 'if you do not', and the same form opens 9:39 and 9:40. Then comes a verb with a pronoun fixed to its end, taf'aluhu, you do it. The verse does not say what 'it' is. At-Tabari reports that the people of interpretation differed, and al-Qurtubi lists their answers one after another.",
            "bn": "সাবধানবাণীটা ঝুলে আছে ছোট ছোট শব্দের উপর। ৮:৭২ আয়াতে ইল্লা মানে ছিল 'তবে নয়', অর্থাৎ চুক্তিবদ্ধ জাতির সামনে এসে সাহায্য থেমে যায়। এখানকার ইল্লা সে রকম নয়। মুয়াসসার একে খুলে বলে 'আর তোমরা যদি না হও', ইবন কাসীর বলেন 'তোমরা যদি না করো'। ৯:৩৯ আর ৯:৪০ আয়াতের শুরুতেও এই একই গড়ন। এরপর ক্রিয়াটি, যার শেষে জুড়ে আছে একটা সর্বনাম: তাফ'আলূহু, তোমরা তা করো। এই 'তা' কোনটা, আয়াত বলে না। তাবারী জানান, ব্যাখ্যাকারেরা এ নিয়ে একমত হননি। কুরতুবী তাঁদের উত্তরগুলো একের পর এক সাজিয়ে দেন।"
          },
          {
            "en": "One side says it is the rule of inheritance. Ibn 'Abbas (RA) explains: unless you follow, in inheritance, what I have commanded you. Ibn Zayd reads it the same way. At-Tabari spells the rule out: emigrants were to inherit from one another by their emigration, and the Ansar by their faith, and not their relatives among the desert Muslims or the disbelievers. So the warning guards a family rule, and one for its time. Ibn Zayd and Ibn Ishaq both say that inheritance was afterwards returned to blood ties.",
            "bn": "এক পক্ষ বলেন, 'তা' মানে মিরাসের বিধান। ইবন আব্বাস (রাঃ) ব্যাখ্যা করেন: মিরাসের ব্যাপারে আমি তোমাদের যা আদেশ করেছি, তোমরা যদি তা না মানো। ইবন যাইদও এভাবেই পড়েন। বিধানটা কী ছিল, তাবারী তা খুলে বলেন। মুহাজিররা একে অন্যের ওয়ারিশ হবেন হিজরতের কারণে, আনসাররা ঈমানের কারণে। তাঁদের বেদুইন মুসলিম আত্মীয় বা কাফির আত্মীয়রা নয়। তাহলে সাবধানবাণীটা পাহারা দিচ্ছে পরিবারের একটা বিধানকে, আর সেটাও ছিল এক বিশেষ সময়ের। ইবন যাইদ আর ইবন ইসহাক দুজনেই বলেন, পরে মিরাস আবার রক্তের সম্পর্কে ফিরিয়ে দেওয়া হয়।"
          },
          {
            "en": "The other side says it is help. Ibn Jurayj: unless you assist and support each other in the religion. Ibn Ishaq: unless believer stands with believer, and not with the disbeliever, even if he is a relative. At-Tabari prefers this, and his reason is the shape of the passage. It opened in 8:72 by urging alliance and mutual support, so it should close on the same subject. The Muyassar agrees. In al-Qurtubi's account this view is the weightier, because where support is missing the turmoil follows soon after.",
            "bn": "অন্য পক্ষ বলেন, 'তা' মানে সাহায্য। ইবন জুরাইজ: তোমরা যদি দ্বীনের ব্যাপারে একে অন্যকে সাহায্য-সহযোগিতা না করো। ইবন ইসহাক: মুমিন যদি মুমিনের পাশে না দাঁড়িয়ে কাফিরের পাশে দাঁড়ায়, সে কাফির তার আত্মীয় হলেও। তাবারী এটাই পছন্দ করেন, আর তাঁর যুক্তি আলোচনাটির গড়ন থেকে নেওয়া। ৮:৭২ আয়াতে কথা শুরু হয়েছিল মৈত্রী আর পরস্পরকে সাহায্যের তাগিদ দিয়ে, তাই শেষটাও সেই বিষয়েই হওয়ার কথা। মুয়াসসারও একমত। কুরতুবীর বিবরণে দুই মতের মধ্যে এটিই বেশি জোরালো, কারণ সাহায্য না থাকলে ফিতনা দেখা দিতে দেরি হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Pledge Just Mentioned",
          "bn": "নাকি সদ্য বলা সেই অঙ্গীকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi records another view without naming who held it. The pronoun goes back to keeping the covenant in 8:72, where believers must help those who ask, except against a people with whom they have a treaty. Then he marks how this view differs. When mutual help is neglected, turmoil comes as its result. When the covenant is not kept, that failure is the turmoil itself. On this reading nothing further has to go wrong. A pledge broken for the sake of our own side is already the disorder.",
            "bn": "কুরতুবী আরেকটি মত আনেন, কার মত তা না বলে। এ মতে সর্বনামটি ফিরে যায় ৮:৭২ আয়াতের অঙ্গীকার রক্ষার দিকে। সেখানে সাহায্য চাইলে মুমিনদের সাহায্য করতেই হবে, তবে এমন জাতির বিরুদ্ধে নয় যাদের সঙ্গে চুক্তি আছে। এরপর তিনি দেখিয়ে দেন মতটা কোথায় আলাদা। পরস্পরের সাহায্য ছেড়ে দিলে ফিতনা আসে তার ফল হয়ে। কিন্তু অঙ্গীকার না রাখলে সেই না-রাখাটাই ফিতনা। এভাবে পড়লে আর কিছু ঘটার অপেক্ষা থাকে না। নিজের পক্ষের খাতিরে কথা ভাঙা হলে বিশৃঙ্খলা তখনই শুরু হয়ে গেছে।"
          },
          {
            "en": "Others take 'it' more widely. Ma'arif al-Qur'an ties the sentence to all the rulings just given: the bond of the Muhajirun and the Ansar, help for those who had stayed behind, on its conditions, and leaving the others' guardianship and inheritance to them. Ibn Kathir reads it as standing with the believers and keeping apart from the idolaters. As-Sa'di, speaking of loyalty and enmity between the two camps, counts the ways to fail: siding with everyone, opposing everyone, or siding with the disbelievers against the believers. The readings are set side by side here, and none is ruled out.",
            "bn": "অন্যরা 'তা' শব্দটিকে আরও চওড়া করে নেন। মাআরিফুল কুরআন বাক্যটিকে জোড়ে সদ্য বলা সব কটি বিধানের সঙ্গে: মুহাজির-আনসারের বন্ধন, রয়ে যাওয়া মানুষদের শর্ত মেনে সাহায্য, আর অপর পক্ষের অভিভাবকত্ব ও মিরাস তাদের হাতেই ছেড়ে দেওয়া। ইবন কাসীরের পাঠে এর মানে মুমিনদের পাশে থাকা আর মুশরিকদের থেকে আলাদা থাকা। সা'দী কথা বলেন দুই শিবিরের মধ্যে মৈত্রী আর শত্রুতা নিয়ে। ব্যর্থ হওয়ার পথগুলোও তিনি গুনে দেন: সবার পক্ষ নেওয়া, সবার বিপক্ষে যাওয়া, অথবা মুমিনদের বিপক্ষে গিয়ে কাফিরদের পাশে দাঁড়ানো। পাঠগুলো এখানে পাশাপাশি রাখা হলো, কোনোটিই বাদ দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turmoil, and a Great Corruption",
          "bn": "ফিতনা, আর বড় বিপর্যয়"
        },
        "p": [
          {
            "en": "What would follow is named twice, as fitnah on the earth and as fasad kabir, a great corruption. Both expressions occur in this verse alone. At-Tabari, setting out the inheritance reading, glosses the first as a trial arising because of it and the second as acts of disobedience to Allah. For Ibn Ishaq it is truth and falsehood becoming hard to tell apart, and corruption appearing on the earth. Ibn Kathir speaks of matters growing confused and a corruption that spreads far and wide. As-Sa'di adds that many of the great acts of worship would be lost.",
            "bn": "কী ঘটবে, তার জন্য এসেছে দুটি নাম: পৃথিবীতে ফিতনা, আর ফাসাদুন কাবীর, অর্থাৎ বড় বিপর্যয়। দুটি কথাই কুরআনে শুধু এ আয়াতে আছে। মিরাসের মতটি বোঝাতে গিয়ে তাবারী প্রথমটির অর্থ করেন এর কারণে দেখা দেওয়া বিপদ-পরীক্ষা, আর দ্বিতীয়টির অর্থ আল্লাহর নাফরমানি। ইবন ইসহাকের কাছে এটা এমন অবস্থা, যখন সত্য-মিথ্যা আলাদা করা কঠিন হয়ে যায় আর পৃথিবীতে ফাসাদ প্রকাশ পায়। ইবন কাসীর বলেন সবকিছু গুলিয়ে যাওয়ার কথা, আর এমন ফাসাদের কথা যা দূর-দূরান্তে ছড়িয়ে পড়ে। সা'দী যোগ করেন, বড় বড় অনেক ইবাদতও তখন হারিয়ে যাবে।"
          },
          {
            "en": "Others name the harm more concretely. In al-Qurtubi, fitnah is the ordeal of war with the raids, exile and captivity it drags along, and the great corruption is shirk coming into the open. The Muyassar speaks of believers tried in their religion and people barred from Allah's path. Al-Baghawi is briefest: the strength of disbelief, and the weakness of Islam. The surah has used the word fitnah before, in 8:25, 8:28 and 8:39. Here, near its close, it is something the believers could let in simply by not doing their part.",
            "bn": "অন্যরা ক্ষতিটার নাম করেন আরও স্পষ্ট করে। কুরতুবীর তাফসীরে ফিতনা হলো যুদ্ধের পরীক্ষা, আর তার সঙ্গে টেনে আনা হামলা, দেশছাড়া হওয়া আর বন্দিত্ব। বড় বিপর্যয় হলো শিরক প্রকাশ্যে মাথা তোলা। মুয়াসসার বলে, দ্বীন নিয়ে মুমিনদের পরীক্ষায় ফেলা হবে, মানুষকে আল্লাহর পথ থেকে আটকানো হবে। সবচেয়ে ছোট কথা বাগাভীর: কুফরের শক্তি, আর ইসলামের দুর্বলতা। সূরাটিতে ফিতনা শব্দ আগেও এসেছে, ৮:২৫, ৮:২৮ আর ৮:৩৯ আয়াতে। এখানে, শেষের কাছে এসে, ফিতনা এমন কিছু যা মুমিনরা নিজেদের কাজটুকু না করেই ভেতরে ঢুকতে দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Rules, a Large Warning",
          "bn": "ছোট বিধান, বিরাট সাবধানবাণী"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops at the tone. A warning in words like these, it says, is not generally attached to other rulings. So why here? On the surface these are a few subsidiary rules about who supports whom and who inherits. In reality, it answers, they are basic principles of equity and justice, and public peace rests on them. It hears a hint in the wording as well: these rulings have a power of their own to hold disorder and corruption back. The warning is as large as the thing the rules protect.",
            "bn": "মাআরিফুল কুরআন থামে কথার সুরে এসে। তার মতে, এমন ভাষার সাবধানবাণী সাধারণত অন্য বিধানের সঙ্গে জুড়ে দেওয়া হয় না। তাহলে এখানে কেন? উপর থেকে দেখলে এগুলো খুঁটিনাটি কয়েকটা বিধান: কে কার পাশে দাঁড়াবে, কে কার ওয়ারিশ হবে। তার উত্তর, আসলে এগুলো ইনসাফ আর ন্যায়বিচারের মূলনীতি, জনজীবনের শান্তি এর উপর দাঁড়িয়ে আছে। কথার ভেতরে সে একটা ইশারাও পায়: বিশৃঙ্খলা আর ফাসাদ ঠেকিয়ে রাখার শক্তি এসব বিধানের নিজের মধ্যেই আছে। বিধানগুলো যা আগলে রাখে তা যত বড়, সাবধানবাণীও তত বড়।"
          },
          {
            "en": "It gives two examples, and both set a limit on partisanship. The bond of religion, it says, outranks even the bond of blood, and yet the terms of a treaty come before it: they may not be broken in the heat of partisanship. And since the disbelievers were guardians and heirs of each other, their own rules on inheritance, on raising their orphans and on marrying off their daughters were to be left to them. Loyalty to our own, on this account, stops at two doors: a promise made to others, and the family life of others.",
            "bn": "দুটি উদাহরণ সে দেয়, আর দুটিই লাগাম টানে দলাদলির। তার কথায়, দ্বীনের বন্ধন রক্তের বন্ধনেরও উপরে। তবু চুক্তির শর্ত তারও আগে, দলীয় আবেগের উত্তাপে তা ভাঙা চলে না। আর কাফিররা যেহেতু একে অন্যের অভিভাবক ও ওয়ারিশ, তাই মিরাস, এতিম সন্তানের লালনপালন আর মেয়েদের বিয়ের ব্যাপারে তাদের নিজেদের নিয়ম তাদের হাতেই থাকবে। এ ব্যাখ্যায় নিজের মানুষের প্রতি আনুগত্য দুটি দরজার সামনে এসে থামে: অন্যকে দেওয়া কথা, আর অন্যের পারিবারিক জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Narrations Placed Beside It",
          "bn": "আয়াতের পাশে রাখা দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a hadith on inheritance here. In Sahih al-Bukhari (6764), Usamah ibn Zayd (RA) narrates that the Prophet ﷺ said, \"A Muslim cannot be the heir of a disbeliever, nor can a disbeliever be the heir of a Muslim.\" Sahih Muslim (1614) has it from him too. Its subject is inheritance, so it belongs beside that reading above. It is reported here as Ibn Kathir brings it, and this article gives no ruling on anyone's estate. The narration itself does not mention our verse. Ibn Kathir also notes a wording from al-Hakim in which the verse is recited after the statement; it is only mentioned here.",
            "bn": "ইবন কাসীর এখানে মিরাস নিয়ে একটি হাদীস আনেন। সহীহ বুখারীতে (৬৭৬৪) উসামা ইবন যাইদ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন, \"মুসলিম কাফিরের ওয়ারিশ হয় না, আর কাফিরও মুসলিমের ওয়ারিশ হয় না।\" (আমাদের অনুবাদ) সহীহ মুসলিমেও (১৬১৪) এটি তাঁর থেকেই এসেছে। এর বিষয় মিরাস, তাই এর জায়গা উপরে বলা সেই পাঠটির পাশে। ইবন কাসীর যেভাবে এনেছেন, এখানে সেভাবেই জানানো হলো। কারও সম্পত্তি নিয়ে এ লেখা কোনো বিধান দেয় না। এ বর্ণনায় আমাদের আয়াতের কোনো উল্লেখ নেই। ইবন কাসীর হাকিমের আনা আরেকটি পাঠের কথাও বলেন, যেখানে কথাটির পরে আয়াতটি তিলাওয়াত করা হয়েছে। এখানে তার শুধু উল্লেখ রইল।"
          },
          {
            "en": "The second narration belongs to another subject. Al-Qurtubi and Ibn Kathir both set beside this verse a report from Abu Hatim al-Muzani (RA), which at-Tirmidhi (1085) records. It concerns accepting a man in marriage, and its warning echoes the wording of our verse, which would explain its place here. At-Tirmidhi grades it hasan gharib. For that reason only its topic is mentioned, and nothing in this article rests on it. Neither narration is given as the occasion on which the verse came down.",
            "bn": "দ্বিতীয় বর্ণনাটির বিষয় আলাদা। কুরতুবী ও ইবন কাসীর দুজনেই এ আয়াতের পাশে রাখেন আবূ হাতিম আল-মুযানী (রাঃ)-এর একটি বর্ণনা, যা তিরমিযী (১০৮৫) এনেছেন। তার বিষয় বিয়ের প্রস্তাব গ্রহণ করা। এর সাবধানবাণীতে আমাদের আয়াতের ভাষার প্রতিধ্বনি আছে, সম্ভবত সে কারণেই এটি এখানে জায়গা পেয়েছে। তিরমিযী একে হাসান গরীব বলেছেন। তাই এখানে শুধু বিষয়টুকু বলা হলো, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। দুটি বর্ণনার কোনোটিকেই আয়াত নাযিলের উপলক্ষ বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Camps of That Hour",
          "bn": "সেই সময়ের দুই শিবির"
        },
        "p": [
          {
            "en": "These words were spoken of two sides in the Prophet's ﷺ own time: the Muhajirun and the Ansar, and the people who opposed them, while emigration and treaties were still being settled. The verse describes what it describes. It licenses nothing against any living person or community, and it is no ground for suspecting a neighbour, a colleague or a relative over their faith. This article draws from it no ruling for present-day affairs. The other side stands in 60:8, where Allah does not forbid kindness and justice towards those who have not fought the believers over religion or driven them from their homes.",
            "bn": "কথাগুলো বলা হয়েছে নবী ﷺ-এর নিজের সময়ের দুই পক্ষ নিয়ে: একদিকে মুহাজির ও আনসার, অন্যদিকে তাঁদের বিরোধীরা। হিজরত আর চুক্তির বিষয়গুলো তখনো গুছিয়ে আসছে। আয়াতটি যা বর্ণনা করে, সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। ধর্মের কারণে প্রতিবেশী, সহকর্মী বা আত্মীয়কে সন্দেহ করার অজুহাতও এটি নয়। আজকের কোনো বিষয়ে এ লেখা এখান থেকে কোনো বিধান টানে না। অন্য দিকটা আছে ৬০:৮ আয়াতে। যারা দ্বীনের কারণে মুমিনদের সঙ্গে লড়েনি, ঘরবাড়ি থেকেও তাড়ায়নি, তাদের সঙ্গে সদয় ও ন্যায্য আচরণ করতে আল্লাহ নিষেধ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Nobody Did Their Part",
          "bn": "যেখানে কেউ নিজের কাজটা করেনি"
        },
        "p": [
          {
            "en": "On most of these readings, the turmoil begins with something left undone. The verse does not say 'if you do wrong'. It says 'if you do not do it'. Families know how this works. A mother falls ill, and each of her children is sure that another has gone to see her. Two brothers stop speaking, and everyone who could have said a word decides it is not his place. Nobody did anything, and that was the trouble.",
            "bn": "বেশির ভাগ পাঠেই ফিতনার শুরু হয় ফেলে রাখা কোনো কাজ থেকে। আয়াত বলেনি 'তোমরা যদি অন্যায় করো'। বলেছে 'তোমরা যদি তা না করো'। ব্যাপারটা কেমন, পরিবারগুলো তা ভালো করেই জানে। মা অসুস্থ, আর প্রত্যেক সন্তান নিশ্চিত যে অন্য কেউ তাঁকে দেখে এসেছে। দুই ভাইয়ের কথা বন্ধ, আর যারা একটা কথা বলতে পারত তারা সবাই ভাবল, এটা আমার বলার বিষয় নয়। কেউ কিছুই করেনি, আর গোলমালটা সেখানেই।"
          },
          {
            "en": "Qatada, in at-Tabari, describes a man who settled between the Muslims and the idolaters and said: if these win I am with them, and if those win I am with them. Allah refused them that, Qatada says. The small version is familiar: waiting to see how a quarrel ends before saying what we thought was right all along. So two questions to carry. What was given to me to do this week, and am I telling myself that someone else will do it? And when I do stand by my own, have I kept my word to everyone else?",
            "bn": "তাবারীতে কাতাদা এমন এক লোকের কথা বলেন, যে মুসলিম আর মুশরিকদের মাঝখানে বাস করত আর বলত: এরা জিতলে আমি এদের সঙ্গে, ওরা জিতলে আমি ওদের সঙ্গে। কাতাদা বলেন, আল্লাহ তাদের এই পথ মেনে নেননি। এর ছোট রূপটা আমাদের চেনা। যা শুরু থেকেই ঠিক মনে হচ্ছিল, ঝগড়া কোন দিকে গড়ায় তা দেখার আগে আমরা সেটা মুখে আনি না। তাই সঙ্গে রাখার মতো দুটি প্রশ্ন। এ সপ্তাহে আমার ভাগে কোন কাজটা ছিল, আর আমি কি নিজেকে বোঝাচ্ছি যে অন্য কেউ করে দেবে? আর নিজের মানুষের পাশে যখন দাঁড়াই, বাকি সবার কাছে দেওয়া কথা কি রেখেছি?"
          }
        ]
      }
    ]
  },
  "8:74": {
    "sections": [
      {
        "h": {
          "en": "The Same People, Named Again",
          "bn": "একই মানুষ, আবার তাদের নাম"
        },
        "p": [
          {
            "en": "Al-Anfal is Madinan, and its closing verses turn from Badr to the community that fought there. Two verses back, 8:72 bound the Muhajirun and the Ansar to one another and set out what was owed to believers who had not emigrated. 8:73 said that those who disbelieve are allies of one another. Our verse then names the same two groups a second time, almost word for word, and 8:75, the last verse of the surah, admits those who believed and emigrated later and gives blood relatives their precedence in the decree of Allah.",
            "bn": "আনফাল মাদানী সূরা। শেষের আয়াতগুলোতে এসে সূরার দৃষ্টি বদরের ময়দান থেকে সরে যায় সেই সমাজের দিকে, যারা সেখানে লড়েছিল। দুই আয়াত আগে ৮:৭২ মুহাজির আর আনসারদের পরস্পরের সঙ্গে বেঁধে দিয়েছে, আর হিজরত না করা মুমিনদের প্রতি কী দায় থাকবে তা ঠিক করে দিয়েছে। ৮:৭৩ বলেছে, কাফিররাও একে অপরের বন্ধু। এরপর আমাদের আয়াত প্রায় হুবহু একই ভাষায় ওই দুই দলের নাম দ্বিতীয়বার নেয়। আর সূরার শেষ আয়াত ৮:৭৫ পরে ঈমান এনে হিজরতকারীদেরও তাদের দলে গণ্য করে, এবং আল্লাহর বিধানে রক্তের আত্মীয়দের অগ্রাধিকার দেয়।"
          },
          {
            "en": "Why say it twice? As-Sa'di answers: the earlier verses mention the contract of alliance between the believers of the Muhajirun and the Ansar, and these verses explain their praise and their reward. Ibn Kathir puts it as a turn from this world to the next: having stated the ruling for the believers in this life, Allah went on to what they have in the Hereafter. Ma'arif al-Qur'an reads the verse as words of praise, an attestation that they are true Muslims, and a promise. The first naming settled a duty; the second pronounces a verdict on the same people.",
            "bn": "একই কথা দুবার কেন? সা'দী উত্তর দেন এভাবে। আগের আয়াতগুলোতে এসেছে মুহাজির ও আনসার মুমিনদের মধ্যে বন্ধুত্বের চুক্তির কথা, আর এ আয়াতগুলোতে এসেছে তাদের প্রশংসা ও প্রতিদানের বর্ণনা। ইবন কাসীর বিষয়টা দেখেন দুনিয়া থেকে আখিরাতে যাওয়া হিসেবে। দুনিয়ার জীবনে মুমিনদের বিধান বলে দেওয়ার পর আল্লাহ বলছেন, আখিরাতে তাদের জন্য কী আছে। মাআরিফুল কুরআনের পাঠে আয়াতটি একসঙ্গে তিনটি জিনিস: প্রশংসা, তারা যে খাঁটি মুসলিম তার সাক্ষ্য, আর একটি প্রতিশ্রুতি। প্রথমবারের উল্লেখে একটা দায়িত্ব স্থির হয়েছিল। দ্বিতীয়বার একই মানুষদের ব্যাপারে রায় ঘোষণা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict in Four Words",
          "bn": "চার শব্দের রায়"
        },
        "p": [
          {
            "en": "Ula'ika humu al-mu'minuna haqqan: those, they are the believers, truly. The sentence is built to leave no room. A pointing word, then the pronoun hum placed between subject and predicate, then haqqan to close it. Al-Qurtubi identifies haqqan as a verbal noun, a masdar, from the root h-q-q, of what is true and what is made to come true, and he uses the verb from that root at once. Al-Baghawi turns the word into plain prose: there is no doubt and no uncertainty about their faith. The same four words already stood at 8:4, sealing the surah's opening portrait of the believers.",
            "bn": "উলাইকা হুমুল মু'মিনূনা হাক্কা: তারাই, তারাই প্রকৃত মুমিন। বাক্যটা এমনভাবে গড়া যে সন্দেহের কোনো ফাঁক থাকে না। প্রথমে ইঙ্গিতবাচক শব্দ, তারপর উদ্দেশ্য আর বিধেয়ের মাঝখানে সর্বনাম হুম, শেষে হাক্কা দিয়ে বাক্যের সমাপ্তি। কুরতুবী জানান, হাক্কা একটি ক্রিয়াবাচক বিশেষ্য, মাসদার। এর ধাতু হ-ক-ক, যাতে আছে সত্য হওয়া আর সত্য করে দেখানোর অর্থ, আর তিনি সঙ্গে সঙ্গে এই ধাতুরই ক্রিয়া ব্যবহার করেন। বাগাভী শব্দটাকে সহজ কথায় খুলে বলেন: তাদের ঈমানে কোনো সংশয় নেই, কোনো সন্দেহ নেই। সূরার শুরুতে মুমিনদের যে ছবি আঁকা হয়েছে, ৮:৪ আয়াতে ঠিক এই চারটি শব্দ দিয়েই তার সমাপ্তি।"
          },
          {
            "en": "Set the verse beside 8:72 and one phrase is missing. There the first group fought with their wealth and their lives in the path of Allah; here they simply fought in the path of Allah. No commentator fetched for this verse remarks on it, so it is noted and left unexplained. Two words of the promise need a gloss. Maghfirah, at-Tabari says, is a covering from Allah over their sins, by His pardoning them. Karim, said of provision, Ibn Kathir unpacks as good, plentiful, pure and honourable.",
            "bn": "আয়াতটিকে ৮:৭২-এর পাশে রাখলে একটা বাক্যাংশ অনুপস্থিত দেখা যায়। সেখানে প্রথম দলটি জিহাদ করেছিল নিজেদের সম্পদ ও জীবন দিয়ে আল্লাহর পথে। এখানে শুধু বলা হয়েছে, তারা আল্লাহর পথে জিহাদ করেছে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই সংক্ষিপ্ত এই ভাষা নিয়ে কিছু বলেনি। তাই বিষয়টা শুধু লক্ষ করে রাখা হলো, ব্যাখ্যা দেওয়া হলো না। প্রতিশ্রুতির দুটি শব্দ একটু খুলে বলা দরকার। তাবারী বলেন, মাগফিরাত হলো আল্লাহর পক্ষ থেকে তাদের গুনাহের উপর একটা আবরণ, যা তিনি তাদের মাফ করে দিয়ে টেনে দেন। আর রিজিকের বিশেষণ কারীমকে ইবন কাসীর খুলে বলেন: উত্তম, প্রচুর, পবিত্র আর মর্যাদাপূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Was Made Good",
          "bn": "যে ঈমান কাজে প্রমাণ হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the reading that most of the others echo, and gives it in both directions. They made their faith true, haqqaqu, by emigration and by support; and Allah made their faith true by the good news in His words, for them is forgiveness and noble provision, which he glosses as a great reward in Paradise. The verdict is shown from below and then sealed from above. Al-Baghawi relays the first half with the words it is said: they made their faith true by emigration, by jihad, and by spending wealth in the religion.",
            "bn": "কুরতুবী যে ব্যাখ্যা দেন, অন্যরা মোটামুটি সেটারই প্রতিধ্বনি করেন, আর তিনি তা দেন দুই দিক থেকে। তারা হিজরত আর সাহায্যের মাধ্যমে নিজেদের ঈমানকে সত্য করে দেখিয়েছে। আবার আল্লাহও তাদের ঈমানকে সত্য বলে ঘোষণা করেছেন সুসংবাদ দিয়ে: তাদের জন্য আছে ক্ষমা আর সম্মানজনক রিজিক। এর অর্থ তিনি বলেন, জান্নাতে বিরাট প্রতিদান। রায়টা নিচ থেকে প্রমাণিত হয়েছে, তারপর উপর থেকে তাতে সিলমোহর পড়েছে। বাগাভী 'বলা হয়' কথাটি জুড়ে প্রথম অংশটা উদ্ধৃত করেন: তারা হিজরত, জিহাদ আর দ্বীনের পথে সম্পদ খরচ করে নিজেদের ঈমানকে সত্য প্রমাণ করেছে।"
          },
          {
            "en": "As-Sa'di makes the list longer and gives it as the reason for the word. They are the believers truly because they proved their faith truthful by what they carried out: emigration, support, mutual alliance, and their striving against their enemies among the disbelievers and the hypocrites. Al-Muyassar describes the deeds concretely. The emigrants left their homes for the abode of Islam, or for any land where they could worship their Lord; the helpers sheltered their brothers and stood by them with wealth and backing. They, it says, are the truthful believers.",
            "bn": "সা'দী তালিকাটা আরও লম্বা করেন, আর সেটাকেই শব্দটির কারণ হিসেবে দেখান। তারা প্রকৃত মুমিন, কারণ তারা যা করে দেখিয়েছে তা দিয়ে নিজেদের ঈমানের সত্যতা প্রমাণ করেছে: হিজরত, সাহায্য, একে অপরের প্রতি বন্ধুত্ব, আর কাফির ও মুনাফিক শত্রুদের বিরুদ্ধে জিহাদ। মুয়াসসার কাজগুলোকে আরও স্পষ্ট করে বলে। মুহাজিররা ঘর ছেড়ে গেছে ইসলামের ভূমির দিকে, কিংবা এমন কোনো দেশে, যেখানে নিজের রবের ইবাদত করা যায়। আনসাররা তাদের মুহাজির ভাইদের আশ্রয় দিয়েছে, সম্পদ আর সমর্থন দিয়ে তাদের পাশে থেকেছে। মুয়াসসারের ভাষায়, এরাই সত্যবাদী মুমিন।"
          },
          {
            "en": "At-Tabari defines the phrase partly by whom it leaves out. These are the people of faith in Allah and His Messenger in truth, he says, not whoever believed and did not leave the abode of shirk, but stayed among the idolaters and did not go out with the Muslims against their enemy. Ma'arif al-Qur'an goes further: the phrase hints that those who did not migrate, though Muslims, had an Islam neither complete nor certain, since there was a possibility that they were hypocrites professing it only outwardly.",
            "bn": "তাবারী বাক্যটির সংজ্ঞা দেন খানিকটা এ দিয়ে যে, কারা এর বাইরে থাকল। তাঁর ভাষায়, এরাই আল্লাহ ও তাঁর রাসূলের উপর সত্যিকারের ঈমানওয়ালা। সে নয়, যে ঈমান এনেও শিরকের দেশ ছাড়েনি, মুশরিকদের মাঝেই থেকে গেছে, আর মুসলিমদের সঙ্গে শত্রুর বিরুদ্ধে অভিযানে বের হয়নি। মাআরিফুল কুরআন আরও এক ধাপ এগোয়। তার মতে বাক্যটিতে ইঙ্গিত আছে যে, যারা হিজরত করেনি তারা মুসলিম হলেও তাদের ইসলাম পূর্ণও ছিল না, নিশ্চিতও ছিল না, কারণ এমন সম্ভাবনা ছিল যে তারা আসলে শুধু বাইরে ইসলাম দেখানো মুনাফিক।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Repetition Proves",
          "bn": "পুনরাবৃত্তি থেকে যা প্রমাণ হয়"
        },
        "p": [
          {
            "en": "Al-Baghawi raises the question of repetition himself and gives a different answer, introduced with it is said. The emigrants came in tiers. Some were of the first emigration, before al-Hudaybiyah; some of the second, after the truce of al-Hudaybiyah and before the conquest of Makkah; and some made two emigrations, to Abyssinia and then to Madinah. On this answer the first verse means the first emigration and the second verse the second. He does not name who held it, and he offers no other answer to the question he raised.",
            "bn": "পুনরাবৃত্তির প্রশ্নটা বাগাভী নিজেই তোলেন, আর 'বলা হয়' কথাটি জুড়ে ভিন্ন একটা উত্তর আনেন। মুহাজিররা ছিলেন কয়েক স্তরের। কেউ প্রথম হিজরতের লোক, যাঁরা হুদায়বিয়ার আগে হিজরত করেছেন। কেউ দ্বিতীয় হিজরতের, যাঁরা হুদায়বিয়ার সন্ধির পরে আর মক্কা বিজয়ের আগে এসেছেন। আবার কারও দুটি হিজরত, প্রথমে হাবশায়, তারপর মদীনায়। এ উত্তর অনুযায়ী প্রথম আয়াতের উদ্দেশ্য প্রথম হিজরত, আর দ্বিতীয় আয়াতের উদ্দেশ্য দ্বিতীয় হিজরত। মতটা কার, বাগাভী তা বলেননি। আর নিজের তোলা প্রশ্নের এ ছাড়া অন্য কোনো উত্তরও তিনি দেননি।"
          },
          {
            "en": "At-Tabari uses our verse as evidence in a dispute about 8:72. Because Allah followed those verses with praise of the Muhajirun and the Ansar and with what they have from Him, the alliance there means help and support, not inheritance; had inheritance been meant, what followed would have urged that it be carried out. So, he concludes, nothing in these verses abrogates and nothing is abrogated. Ibn Kathir, in the abridged English on 8:75, reports from Ibn Abbas, Mujahid, Ikrimah, al-Hasan, Qatadah and others that 8:75 abrogated inheriting through treaties and brotherhood. Both readings stand here.",
            "bn": "৮:৭২ নিয়ে এক বিতর্কে তাবারী আমাদের আয়াতকে প্রমাণ হিসেবে ব্যবহার করেন। তাঁর যুক্তি: ওই আয়াতগুলোর পরপরই আল্লাহ মুহাজির ও আনসারদের প্রশংসা করেছেন, আর তাঁর কাছে তাদের জন্য কী আছে তা জানিয়েছেন। সুতরাং সেখানে বন্ধুত্ব মানে সাহায্য-সহযোগিতা, উত্তরাধিকার নয়। উত্তরাধিকার উদ্দেশ্য হলে পরের কথাটা হতো সেই বিধান কার্যকর করার তাগিদ। তাই তাঁর সিদ্ধান্ত, এ আয়াতগুলোর কোনোটি রহিতকারীও নয়, রহিতও নয়। অন্যদিকে ইবন কাসীর, সংক্ষিপ্ত ইংরেজি সংস্করণে ৮:৭৫ প্রসঙ্গে, ইবন আব্বাস, মুজাহিদ, ইকরিমা, হাসান, কাতাদা ও আরও অনেকের সূত্রে জানান, ৮:৭৫ চুক্তি আর ভ্রাতৃত্বের সূত্রে উত্তরাধিকার পাওয়ার বিধান রহিত করেছে। দুটি মতই এখানে রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins Covered, a Table Laid",
          "bn": "ঢাকা গুনাহ, সাজানো দস্তরখান"
        },
        "p": [
          {
            "en": "Forgiveness comes first in the promise. Ibn Kathir says Allah will reward them with forgiveness and with overlooking sins, if there were any; the condition is his, and it declines to assume a list of faults. As-Sa'di describes what the forgiveness does: by it their bad deeds are wiped away and their slips fade to nothing. In the verse's own order, people who had given so much are promised forgiveness before anything is said of provision.",
            "bn": "প্রতিশ্রুতিতে ক্ষমার কথা আগে এসেছে। ইবন কাসীর বলেন, আল্লাহ তাদের প্রতিদান দেবেন ক্ষমা দিয়ে, গুনাহ থাকলে তা উপেক্ষা করে দিয়ে। 'থাকলে' শর্তটা তাঁরই। দোষের কোনো ফর্দ তিনি আগেভাগে ধরে নেন না। সা'দী বলেন ক্ষমা কী কাজ করে: এর দ্বারা তাদের মন্দ কাজ মুছে যায়, তাদের ছোটখাটো পদস্খলন মিলিয়ে যায়। আয়াতের নিজের বিন্যাসে দেখা যায়, যারা এত কিছু দিয়েছে, রিজিকের কথা বলার আগে তাদের প্রতিশ্রুতি দেওয়া হয়েছে ক্ষমার।"
          },
          {
            "en": "The noble provision is in Paradise for at-Tabari: food and drink, wholesome and generous, that does not turn to waste in their bodies but leaves them as a sweat like musk. Ibn Kathir adds permanence. It lasts for ever, is never cut off and never runs out, and never wearies anyone, because of its beauty and its variety. As-Sa'di calls it abundant good from the Generous Lord in the gardens of bliss, then adds that some of the reward may come early, enough to cool their eyes and settle their hearts.",
            "bn": "তাবারীর কাছে সম্মানজনক রিজিক জান্নাতের জিনিস: তৃপ্তিকর আর উত্তম খাবার ও পানীয়, যা শরীরের ভেতরে গিয়ে বর্জ্যে পরিণত হয় না, বরং কস্তুরীর মতো ঘাম হয়ে বেরিয়ে যায়। ইবন কাসীর এতে স্থায়িত্ব যোগ করেন। এ রিজিক চিরকাল থাকবে, কখনো বন্ধ হবে না, ফুরিয়েও যাবে না। আর এর সৌন্দর্য ও বৈচিত্র্যের কারণে কেউ কখনো এতে বিরক্তও হবে না। সা'দী বলেন, নিয়ামতের জান্নাতে মহানুভব রবের পক্ষ থেকে প্রচুর কল্যাণ। তারপর যোগ করেন, প্রতিদানের কিছু অংশ হয়তো আগেই দুনিয়াতে মিলে যায়, যাতে তাদের চোখ জুড়ায়, মন শান্ত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Emigration Wipes Away",
          "bn": "হিজরত যা মুছে দেয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an attaches to for them is forgiveness the sound reports that Islam demolishes what came before it, and that emigration does the same. Sahih Muslim (121) carries both in one account. Amr ibn al-As (RA), weeping on his deathbed, recalled coming to pledge allegiance and withdrawing his hand because he wanted a condition first: that he be forgiven. The Prophet ﷺ said: \"Are you not aware of the fact that Islam wipes out all the previous (misdeeds)? Verily migration wipes out all the previous (misdeeds), and verily the pilgrimage wipes out all the (previous) misdeeds.\"",
            "bn": "'তাদের জন্য আছে ক্ষমা' অংশের সঙ্গে মাআরিফুল কুরআন সহীহ বর্ণনা জুড়ে দেয়: ইসলাম আগের সবকিছু ভেঙে দেয়, হিজরতও তাই করে। সহীহ মুসলিমে (১২১) দুটি কথাই একটি ঘটনায় এসেছে। আমর ইবনুল আস (রাঃ) মৃত্যুশয্যায় কাঁদতে কাঁদতে স্মরণ করেন, বাইআত দিতে এসে তিনি হাত গুটিয়ে নিয়েছিলেন, কারণ আগে একটা শর্ত রাখতে চেয়েছিলেন: তাঁকে যেন ক্ষমা করা হয়। নবী ﷺ বললেন: \"তুমি কি জানো না, ইসলাম তার আগের সবকিছু মিটিয়ে দেয়? হিজরত তার আগের সবকিছু মিটিয়ে দেয়, আর হজ তার আগের সবকিছু মিটিয়ে দেয়।\""
          },
          {
            "en": "That narration concerns one man's conversion, not an occasion for this verse, and none of the fetched commentators gives one. Ibn Kathir links the verse to those who come after, citing 9:100 and 59:10, and then a hadith he calls agreed upon, indeed mutawatir. In al-Bukhari (6169), from Abdullah ibn Mas'ud (RA): a man came and said, \"O Allah's Messenger! What do you say about a man who loves some people but cannot catch up with their good deeds?\" He ﷺ said, \"Everyone will be with those whom he loves.\" Ibn Kathir's ungraded narration from Imam Ahmad alone, on alliance, is only mentioned here.",
            "bn": "বর্ণনাটি একজন মানুষের ইসলাম গ্রহণের ঘটনা, এ আয়াত নাযিলের প্রেক্ষাপট নয়। আর যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল উল্লেখ করেনি। ইবন কাসীর আয়াতটিকে পরে আসা মানুষদের সঙ্গে যুক্ত করেন, ৯:১০০ ও ৫৯:১০ উদ্ধৃত করে। তারপর এমন এক হাদীস আনেন, যাকে তিনি বলেন মুত্তাফাক আলাইহ, বরং মুতাওয়াতির। বুখারীতে (৬১৬৯) আব্দুল্লাহ ইবন মাসঊদ (রাঃ) থেকে: এক ব্যক্তি এসে বলল, \"হে আল্লাহর রাসূল! এমন লোক সম্পর্কে আপনি কী বলেন, যে কিছু মানুষকে ভালোবাসে, কিন্তু আমলে তাদের নাগাল পায়নি?\" তিনি ﷺ বললেন, \"মানুষ তার সঙ্গেই থাকবে, যাকে সে ভালোবাসে।\" বন্ধুত্ব বিষয়ে ইমাম আহমাদের একক সূত্রে ইবন কাসীর আরেকটি বর্ণনা আনেন, মান উল্লেখ না করে। এখানে শুধু তার উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah's First and Last Verdict",
          "bn": "সূরার প্রথম ও শেষ রায়"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that the verse affirms their faith as the surah's beginning did, and the echo is exact. 8:2 to 8:4 describe believers whose hearts tremble when Allah is mentioned, whose faith grows when His verses are recited, who rely on their Lord, pray and spend, and then say: those are the believers, truly, with degrees before their Lord, forgiveness and noble provision. The opening verdict rests on what happens in the heart; the closing one rests on what happened to homes and lives. The surah's opening passage and its closing passage arrive at the same four words.",
            "bn": "ইবন কাসীর লক্ষ করেন, আয়াতটি তাদের ঈমানের সত্যতা ঘোষণা করছে, যেমনটা সূরার শুরুতে এসেছে। প্রতিধ্বনিটা হুবহু। ৮:২ থেকে ৮:৪ আয়াতে এমন মুমিনদের কথা আছে, আল্লাহর নাম নিলে যাদের অন্তর কেঁপে ওঠে, তাঁর আয়াত শুনলে যাদের ঈমান বাড়ে, যারা রবের উপর ভরসা রাখে, নামায কায়েম করে আর খরচ করে। তারপর বলা হয়েছে: তারাই প্রকৃত মুমিন, তাদের জন্য রবের কাছে মর্যাদার স্তর, ক্ষমা আর সম্মানজনক রিজিক। শুরুর রায় দাঁড়িয়ে আছে অন্তরের অবস্থার উপর। শেষের রায় দাঁড়িয়ে আছে ঘরবাড়ি আর জীবনের উপর দিয়ে যা গেছে তার উপর। সূরার শুরুর অংশ আর শেষের অংশ এসে থেমেছে একই চারটি শব্দে।"
          },
          {
            "en": "Two other verses close on a near twin, those are the truthful. 49:15 defines believers as those who believe in Allah and His Messenger, then do not doubt, and strive with their wealth and lives. 59:8 says it of the poor emigrants driven from their homes and property, seeking Allah's bounty and pleasure and supporting Him and His Messenger. 9:100, which Ibn Kathir cites here, opens the circle to those who followed the first Muhajirun and Ansar in excellence. And 59:10 gives the latecomers their words: forgive us and our brothers who preceded us in faith.",
            "bn": "আরও দুটি আয়াত শেষ হয়েছে প্রায় একই ধরনের কথায়: তারাই সত্যবাদী। ৪৯:১৫ মুমিনের সংজ্ঞা দেয়: যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনে, তারপর আর সন্দেহ করে না, আর সম্পদ ও জীবন দিয়ে জিহাদ করে। ৫৯:৮ এ কথা বলে সেই দরিদ্র মুহাজিরদের সম্পর্কে, যাদের ঘরবাড়ি আর সম্পদ থেকে বের করে দেওয়া হয়েছিল, যারা আল্লাহর অনুগ্রহ ও সন্তুষ্টি চায় আর আল্লাহ ও তাঁর রাসূলকে সাহায্য করে। ইবন কাসীর এখানে যে ৯:১০০ উদ্ধৃত করেন, তা বৃত্তটাকে খুলে দেয় তাদের জন্য, যারা প্রথম মুহাজির ও আনসারদের নিষ্ঠার সঙ্গে অনুসরণ করেছে। আর ৫৯:১০ পরে আসা মানুষদের মুখে কথা তুলে দেয়: আমাদের এবং ঈমানে আমাদের অগ্রবর্তী ভাইদের ক্ষমা করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief You Could Point To",
          "bn": "যে বিশ্বাস চোখে দেখা যায়"
        },
        "p": [
          {
            "en": "The verse names one generation at one moment, when emigrating to Madinah was the line between two kinds of believer, and at-Tabari's and Ma'arif's remarks about those who stayed belong to that moment. The verse describes what it describes. It licenses nothing against any living person or community, and it hands no reader a verdict on another Muslim's faith. Two verses earlier, 8:72 still called those who did not emigrate those who believed. Haqqan is a word Allah spoke about particular people; it is not a label for us to hand out.",
            "bn": "আয়াতটি একটি প্রজন্মের কথা বলছে, এক বিশেষ সময়ে, যখন মদীনায় হিজরত করা না করাই ছিল দুই ধরনের মুমিনের মাঝের সীমারেখা। যারা থেকে গিয়েছিল, তাদের নিয়ে তাবারী আর মাআরিফুল কুরআনের মন্তব্য সেই সময়েরই কথা। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্য কোনো মুসলিমের ঈমান নিয়ে রায় দেওয়ার অধিকারও কোনো পাঠককে দেয় না। দুই আয়াত আগে ৮:৭২ হিজরত না করা লোকদেরও বলেছে 'যারা ঈমান এনেছে'। হাক্কা শব্দটা আল্লাহ বলেছেন নির্দিষ্ট মানুষদের সম্পর্কে। এটা আমাদের হাতে বিলি করার তকমা নয়।"
          },
          {
            "en": "What the verse does hand over is a question about one's own faith: what has it moved? The commentators read haqqan as faith shown in deeds, and the deeds they list are not hidden ones. The helpers' half is the easier to carry into an ordinary week. A newcomer to the mosque, a student far from home, a family that has had to leave its country: shelter can be a room, a meal, an afternoon spent on someone's paperwork. Support can be steady money given without being asked twice. None of it needs a battlefield.",
            "bn": "এ আয়াত যা আমাদের হাতে দেয়, তা নিজের ঈমান নিয়ে একটা প্রশ্ন: এ ঈমান কী নড়িয়েছে? তাফসীরকারেরা হাক্কা বুঝেছেন কাজে প্রকাশ পাওয়া ঈমান হিসেবে, আর যে কাজগুলোর তালিকা তাঁরা দেন, তার কোনোটিই লুকানো কাজ নয়। সাধারণ এক সপ্তাহে আনসারদের অংশটা বহন করা তুলনায় সহজ। মসজিদে নতুন আসা কেউ, বাড়ি থেকে দূরে থাকা কোনো ছাত্র, দেশ ছাড়তে বাধ্য হওয়া কোনো পরিবার। আশ্রয় মানে হতে পারে একটা ঘর, এক বেলার খাবার, কিংবা কারও কাগজপত্র গুছিয়ে দিতে একটা বিকেল খরচ করা। সাহায্য মানে হতে পারে নিয়মিত কিছু টাকা, দ্বিতীয়বার চাওয়ার আগেই দেওয়া। এর কোনোটির জন্যই যুদ্ধের ময়দান লাগে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Counted True",
          "bn": "খাঁটিদের দলে গণ্য হওয়ার দোয়া"
        },
        "p": [
          {
            "en": "None of the commentators fetched here ties a supplication to this verse. The Qur'anic prayer nearest to it is the one Ibn Kathir cites, 59:10: our Lord, forgive us and our brothers who preceded us in faith, and put not in our hearts any resentment toward those who have believed; our Lord, You are Kind and Merciful. One line in the verse's own vocabulary may be added, and it is only that, not a Sunnah du'a: O Allah, make my faith true in what I do, and grant me forgiveness and a noble provision.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো দোয়া যুক্ত করেনি। কুরআনের যে দোয়াটি এর সবচেয়ে কাছে, ইবন কাসীর সেটি এখানেই উদ্ধৃত করেছেন, ৫৯:১০: হে আমাদের রব, আমাদের এবং ঈমানে আমাদের অগ্রবর্তী ভাইদের ক্ষমা করুন, আর মুমিনদের প্রতি আমাদের অন্তরে কোনো বিদ্বেষ রাখবেন না। হে আমাদের রব, নিশ্চয়ই আপনি স্নেহশীল, পরম দয়ালু। আয়াতের নিজের শব্দ দিয়ে একটি বাক্যও যোগ করা যায়, তবে এটা শুধু তাই, সুন্নাহর দোয়া নয়: হে আল্লাহ, আমার কাজ দিয়ে আমার ঈমানকে খাঁটি করে দিন, আর আমাকে ক্ষমা ও সম্মানজনক রিজিক দান করুন।"
          },
          {
            "en": "Some questions to carry. If my faith were judged only by what it has cost me this year, what would the verdict be? Who near me is a newcomer, and have I offered anything a helper would recognise as shelter? When I read the words the believers, truly, do I measure myself, or begin quietly sorting the people around me? I hope for provision; do I hope as hard for forgiveness, which the verse names first?",
            "bn": "সঙ্গে রাখার মতো কয়েকটি প্রশ্ন। এ বছর আমার ঈমান আমার কাছ থেকে কী দাম নিয়েছে, শুধু তা দিয়ে বিচার হলে রায়টা কী হতো? আমার আশপাশে নতুন আসা মানুষটা কে, আর আনসারদের চোখে আশ্রয় বলে গণ্য হবে এমন কিছু কি আমি তাকে দিয়েছি? প্রকৃত মুমিন কথাটা পড়ে আমি কি নিজেকে মাপি, নাকি চুপচাপ আশপাশের মানুষদের ভাগ করতে শুরু করি? রিজিকের আশা তো করি। আয়াত যে ক্ষমার কথা আগে বলেছে, তার জন্যও কি ততটাই আশা করি?"
          }
        ]
      }
    ]
  }
});
