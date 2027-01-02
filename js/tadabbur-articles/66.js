/**
 * Tadabbur long-form articles — surah 66.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "66:1": {
    "sections": [
      {
        "h": {
          "en": "Addressed by His Title",
          "bn": "উপাধি ধরে সম্বোধন"
        },
        "p": [
          {
            "en": "Ya ayyuha-n-nabiyyu: O Prophet. Al-Qurtubi opens Surat at-Tahrim by noting that it is Madinan by the agreement of all, twelve verses long, and that it is also called Surat an-Nabi, the surah of the Prophet. Its first line is addressed to him alone. Ma'arif al-Qur'an observes that the Qur'an, by its general manner, does not call him by his name but by his prophetic title, and it counts this as his special honour. Whatever question follows is put to a man already honoured in the way he is called.",
            "bn": "ইয়া আইয়্যুহান নাবিয়্যু: হে নবী। সূরা তাহরীমের শুরুতে কুরতুবী জানান, সবার ঐকমত্যে এটি মাদানী সূরা, আয়াত বারোটি, আর এর আরেক নাম সূরাতুন নাবী, অর্থাৎ নবীর সূরা। প্রথম আয়াতের সম্বোধন কেবল তাঁরই প্রতি। মাআরিফুল কুরআন লক্ষ করে, কুরআনের সাধারণ রীতি হলো তাঁকে নাম ধরে না ডেকে নবুওয়াতের উপাধি ধরে ডাকা, আর একে সে তাঁর বিশেষ সম্মান বলে গণ্য করে। কাজেই এরপর যে প্রশ্নই আসুক, তা করা হচ্ছে এমন একজনকে, ডাকের ধরনেই যাঁকে সম্মানিত করা হয়েছে।"
          },
          {
            "en": "As-Sa'di unfolds the title: O you on whom Allah bestowed prophethood, revelation and the message. He calls the verse an 'itab, a reproach from Allah to His Prophet ﷺ, and places it in a well-known story: the Prophet ﷺ forbade himself either his slave-woman Mariyah or the drinking of honey, out of regard for the feelings of some of his wives. The Muyassar gives the plain sense in a single line: O Prophet, why do you withhold yourself from the lawful that Allah has made lawful for you, seeking to please your wives?",
            "bn": "সা'দী উপাধিটার ভেতরটা খুলে দেখান: হে সেই ব্যক্তি, আল্লাহ যাঁকে নবুওয়াত, ওহী আর রিসালাতের নিয়ামত দিয়েছেন। তিনি আয়াতটিকে বলেন ইতাব, অর্থাৎ নবী ﷺ-এর প্রতি আল্লাহর অনুযোগ। প্রেক্ষাপট হিসেবে তিনি এক সুপরিচিত ঘটনার কথা বলেন: কয়েকজন স্ত্রীর মনের দিকে খেয়াল রেখে নবী ﷺ নিজের উপর হারাম করেছিলেন হয় তাঁর দাসী মারিয়াকে, নয়তো মধু পান করা। মুয়াসসার সহজ অর্থটা এক লাইনে বলে দেয়: হে নবী, আল্লাহ যে হালাল জিনিস তোমার জন্য হালাল করেছেন, স্ত্রীদের সন্তুষ্টি চেয়ে তুমি তা থেকে নিজেকে বিরত রাখছ কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Withholding What Was Permitted",
          "bn": "অনুমতি থেকে নিজেকে সরিয়ে রাখা"
        },
        "p": [
          {
            "en": "Lima tuharrimu ma ahalla-llahu lak: why do you forbid what Allah has made lawful for you? At-Tabari reads the question through its own circumstance: why do you forbid yourself the lawful thing Allah made lawful to you, seeking by that forbidding your wives' approval? As-Sa'di takes ma ahalla-llahu lak as the good things Allah has bestowed on you and on your community. The Muyassar's verb, you withhold yourself, shows the kind of forbidding meant. On these readings it was no law laid on anyone else, only a man declining, for himself, what his Lord had permitted him.",
            "bn": "লিমা তুহাররিমু মা আহাল্লাল্লাহু লাক: আল্লাহ তোমার জন্য যা হালাল করেছেন, তা তুমি হারাম করছ কেন? তাবারী প্রশ্নটা পড়েন তার নিজের প্রেক্ষাপটে: আল্লাহ যে হালাল জিনিস তোমার জন্য হালাল করেছেন, স্ত্রীদের সন্তুষ্টি পাওয়ার আশায় তা নিজের উপর হারাম করছ কেন? সা'দীর ব্যাখ্যায় মা আহাল্লাল্লাহু লাক মানে সেই সব উত্তম জিনিস, যা আল্লাহ তোমাকে ও তোমার উম্মতকে দান করেছেন। মুয়াসসারের শব্দ, নিজেকে বিরত রাখছ, বুঝিয়ে দেয় এখানে কেমন হারাম করার কথা। এই পাঠে অন্য কারও উপর কোনো আইন চাপানো হয়নি। একজন মানুষ কেবল নিজের জন্য সেই জিনিস ছেড়ে দিচ্ছিলেন, যার অনুমতি তাঁর রব তাঁকে দিয়েছিলেন।"
          },
          {
            "en": "At-Tabari then asks whether the Prophet ﷺ only declared the thing unlawful or also swore. He argues that no speech, Arabic or foreign, treats the words this is unlawful to me, said of a slave-woman, a food or a drink, as an oath in themselves; so the oath was something added. He cites a report through Masruq from 'A'ishah (RA): he swore and forbade; for the oath he was commanded expiation, and for the forbidding he was told, Why do you forbid what Allah has made lawful for you? The release of that oath comes in 66:2.",
            "bn": "এরপর তাবারী প্রশ্ন তোলেন: নবী ﷺ কি শুধু জিনিসটাকে হারাম ঘোষণা করেছিলেন, নাকি সঙ্গে কসমও খেয়েছিলেন? তাঁর যুক্তি হলো, আরবি হোক বা অন্য কোনো ভাষা, দাসী, খাবার বা পানীয় সম্পর্কে 'এটা আমার জন্য হারাম' বললেই তা কসম হয়ে যায় না। কাজেই কসম ছিল আলাদা করে যোগ হওয়া জিনিস। এর পক্ষে তিনি মাসরুকের সূত্রে আয়েশা (রাঃ)-এর একটি বর্ণনা আনেন: তিনি কসম খেয়েছিলেন এবং হারামও করেছিলেন। কসমের জন্য তাঁকে কাফফারার আদেশ দেওয়া হলো, আর হারাম করার ব্যাপারে বলা হলো, আল্লাহ তোমার জন্য যা হালাল করেছেন, তা হারাম করছ কেন? সেই কসম থেকে মুক্তির কথা আসে ৬৬:২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honey in Zaynab's House",
          "bn": "যয়নবের ঘরে মধু"
        },
        "p": [
          {
            "en": "Al-Bukhari records the honey account in his Sahih, in the book of divorce (5267), from 'A'ishah (RA) herself through 'Ubayd ibn 'Umayr: \"The Prophet ﷺ used to stay with Zaynab bint Jahsh and drink honey at her house. Hafsah and I agreed between us that whichever of us the Prophet ﷺ came in to should say: I find on you the smell of maghafir; have you eaten maghafir? He came in to one of them and she said that to him. He said: No, rather I drank honey at Zaynab bint Jahsh's, and I will not go back to it.\"",
            "bn": "মধুর ঘটনাটি বুখারী তাঁর সহীহ গ্রন্থের তালাক অধ্যায়ে (৫২৬৭) উবাইদ ইবন উমাইরের সূত্রে খোদ আয়েশা (রাঃ) থেকে বর্ণনা করেছেন: \"নবী ﷺ যয়নব বিনতে জাহশের কাছে কিছুক্ষণ থাকতেন এবং তাঁর ঘরে মধু পান করতেন। আমি আর হাফসা পরস্পর ঠিক করলাম, নবী ﷺ আমাদের যার কাছেই আসবেন, সে বলবে: আমি আপনার কাছ থেকে মাগাফীরের গন্ধ পাচ্ছি, আপনি কি মাগাফীর খেয়েছেন? তিনি তাঁদের একজনের কাছে গেলে সেই স্ত্রী তাঁকে ঠিক সে কথাই বললেন। তিনি বললেন: না, বরং আমি যয়নব বিনতে জাহশের কাছে মধু পান করেছি, আর আমি আর কখনো তা পান করব না।"
          },
          {
            "en": "The narration goes on: \"Then there came down: O Prophet, why do you forbid what Allah has made lawful for you, up to If you two turn to Allah, for 'A'ishah and Hafsah; and When the Prophet confided to one of his wives a statement, for his saying: Rather, I drank honey.\" Al-Bukhari placed it in his Sahih, which is his own judgement of it. In his chapter on this surah (4912), the same account through another student of Ibn Jurayj ends with the words: and I have sworn; do not tell anyone of it.",
            "bn": "বর্ণনাটি এরপর বলে: \"তখন নাযিল হলো: হে নবী, আল্লাহ তোমার জন্য যা হালাল করেছেন, তা তুমি হারাম করছ কেন, থেকে 'তোমরা দুজন যদি আল্লাহর দিকে ফিরে আস' পর্যন্ত, যা আয়েশা ও হাফসাকে উদ্দেশ করে। আর 'যখন নবী তাঁর এক স্ত্রীকে গোপনে একটি কথা বলেছিলেন', তা তাঁর এই কথার ব্যাপারে: বরং আমি মধু পান করেছি।\" বুখারী এটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন, আর এটাই এ সম্পর্কে তাঁর নিজের রায়। এ সূরার অধ্যায়ে (৪৯১২) ইবন জুরাইজের আরেক ছাত্রের সূত্রে একই ঘটনা শেষ হয়েছে এই কথায়: আর আমি কসম খেয়েছি, কাউকে এ কথা বলো না।"
          },
          {
            "en": "Maghafir, al-Qurtubi explains, is a plant or a gum with a changed smell and some sweetness in it. He adds that the Prophet ﷺ liked a good scent to be found on him and disliked a bad odour, because of his intimate converse with the angel. Ma'arif al-Qur'an says why he asked for the matter to be kept quiet: he did not want Zaynab's (RA) feelings to be hurt. A note in it, signed by Muhammad Taqi Usmani, adds that the wives' words were put as a question, and so were not a false statement.",
            "bn": "কুরতুবী জানান, মাগাফীর হলো এক ধরনের গাছড়া বা আঠা, যার গন্ধ বিকৃত, তবে তাতে খানিকটা মিষ্টতা আছে। তিনি আরও বলেন, নবী ﷺ পছন্দ করতেন তাঁর কাছ থেকে সুগন্ধ পাওয়া যাক, আর অপছন্দ করতেন দুর্গন্ধ, কারণ ফেরেশতার সঙ্গে তাঁর একান্ত কথোপকথন হতো। ব্যাপারটা গোপন রাখতে কেন বলেছিলেন, তার কারণ মাআরিফুল কুরআন জানায়: তিনি চাননি যয়নব (রাঃ)-এর মনে কষ্ট লাগুক। এতে মুহাম্মাদ তাকী উসমানীর স্বাক্ষরিত একটি টীকা যোগ করে, স্ত্রীদের কথাগুলো ছিল প্রশ্নের আকারে, তাই সেগুলো মিথ্যা বক্তব্য ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report Naming Mariyah",
          "bn": "মারিয়ার নাম যে বর্ণনায়"
        },
        "p": [
          {
            "en": "At-Tabari records that the scholars differed over what the lawful thing was. The first view he gives is that it was Mariyah (RA), his Coptic slave-woman, whom he made unlawful to himself with an oath not to come near her, seeking the pleasure of Hafsah bint 'Umar (RA), who had felt jealousy because the day and the room were hers. He carries it from Zayd ibn Aslam, Masruq, ash-Sha'bi, Qatada and ad-Dahhak, and from Ibn 'Abbas (RA) through a chain in which 'Umar (RA) names the two wives of 66:4 as 'A'ishah and Hafsah.",
            "bn": "তাবারী জানান, হালাল জিনিসটা আসলে কী ছিল, তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। প্রথম মত হিসেবে তিনি বলেন, সেটা ছিলেন তাঁর কিবতী দাসী মারিয়া (রাঃ)। তাঁর কাছে না যাওয়ার কসম খেয়ে নবী ﷺ তাঁকে নিজের উপর হারাম করেছিলেন। উদ্দেশ্য ছিল হাফসা বিনতে উমর (রাঃ)-কে সন্তুষ্ট করা, কারণ দিনটি আর ঘরটি ছিল হাফসার, তাই তাঁর মনে ঈর্ষা জেগেছিল। এ মত তিনি এনেছেন যায়দ ইবন আসলাম, মাসরুক, শা'বী, কাতাদা ও দাহহাক থেকে। ইবন আব্বাস (রাঃ) থেকেও এনেছেন এমন এক সূত্রে, যেখানে উমর (রাঃ) ৬৬:৪ আয়াতের দুই স্ত্রীর নাম বলেন: আয়েশা ও হাফসা।"
          },
          {
            "en": "Ibn Kathir opens his commentary by saying that the cause of revelation of this surah's opening is disputed, and gives this view first. He cites an-Nasa'i from Anas (RA), and the wording in an-Nasa'i's Sunan (3959) is: \"The Messenger of Allah ﷺ had a slave-woman with whom he had conjugal relations, and 'A'ishah and Hafsah kept at him until he made her unlawful to himself. Then Allah, Mighty and Majestic, revealed: O Prophet, why do you forbid what Allah has made lawful for you, to the end of the verse.\" The text read shows no grading from an-Nasa'i, so none is given here.",
            "bn": "ইবন কাসীর তাঁর তাফসীর শুরু করেন এই কথা দিয়ে যে, সূরার প্রথম অংশ নাযিলের কারণ নিয়ে মতভেদ আছে, আর প্রথমে এই মতটিই আনেন। তিনি আনাস (রাঃ) থেকে নাসাঈর বর্ণনা উদ্ধৃত করেন। নাসাঈর সুনানে (৩৯৫৯) বর্ণনাটির ভাষা এই: \"রাসূলুল্লাহ ﷺ-এর একজন দাসী ছিলেন, যাঁর সঙ্গে তাঁর দাম্পত্য সম্পর্ক ছিল। আয়েশা ও হাফসা তাঁকে বারবার বলতে থাকলেন, শেষে তিনি তাঁকে নিজের উপর হারাম করে নিলেন। তখন মহিমান্বিত, মহান আল্লাহ নাযিল করলেন: হে নবী, আল্লাহ তোমার জন্য যা হালাল করেছেন, তা তুমি হারাম করছ কেন, আয়াতের শেষ পর্যন্ত।\" যে পাঠটি দেখা হয়েছে, তাতে নাসাঈর কোনো মান নির্ণয় নেই, তাই এখানেও কোনো মান উল্লেখ করা হলো না।"
          },
          {
            "en": "Al-Qurtubi identifies Mariyah (RA) as the mother of Ibrahim, given to the Prophet ﷺ by al-Muqawqis, ruler of Alexandria. On her report he quotes Ibn al-'Arabi: it is comparatively better in its chain and closer in meaning, but it was not recorded in the Sahih, and it has been narrated mursal, with a link missing from its chain. Several of these reports, in at-Tabari and Ibn Kathir, end with the Prophet ﷺ expiating his oath and returning to his slave-woman, as 66:2 allowed him.",
            "bn": "কুরতুবী জানান, মারিয়া (রাঃ) ছিলেন ইবরাহীমের মা। আলেকজান্দ্রিয়ার শাসক মুকাওকিস তাঁকে নবী ﷺ-এর কাছে উপহার হিসেবে পাঠিয়েছিলেন। এ বর্ণনা সম্পর্কে তিনি ইবনুল আরাবীর মন্তব্য উদ্ধৃত করেন: সনদের দিক থেকে এটি তুলনামূলক ভালো, অর্থের দিক থেকেও বেশি কাছাকাছি। তবে এটি সহীহ গ্রন্থে সংকলিত হয়নি, আর এসেছে মুরসাল হিসেবে, অর্থাৎ সনদের একটি কড়ি অনুপস্থিত। তাবারী ও ইবন কাসীরের কয়েকটি বর্ণনা শেষ হয় এভাবে: নবী ﷺ কসমের কাফফারা দিলেন এবং ৬৬:২ আয়াতের দেওয়া সুযোগে আবার দাসীর কাছে ফিরে গেলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Accounts, One Question",
          "bn": "বর্ণনা অনেক, প্রশ্ন একটাই"
        },
        "p": [
          {
            "en": "A third group in at-Tabari said it was a drink the Prophet ﷺ liked; he cites 'Abdullah ibn Shaddad and Ibn Abi Mulayka, each saying the verse came down about a drink. Then he gives his own judgement, and it declines to choose. What the Prophet ﷺ forbade himself was something Allah had made lawful to him; it may have been his slave-woman, it may have been a drink, it may have been something else. Whichever it was, it was the forbidding of something lawful, for which Allah reproached him, and He showed him how to release the oath he had sworn with it.",
            "bn": "তাবারীর উল্লেখ করা তৃতীয় দলের মতে, এটা ছিল এমন এক পানীয় যা নবী ﷺ পছন্দ করতেন। তিনি আবদুল্লাহ ইবন শাদ্দাদ ও ইবন আবী মুলাইকার কথা আনেন। দুজনেই বলেছেন, আয়াতটি নাযিল হয়েছে একটি পানীয় নিয়ে। এরপর তাবারী নিজের রায় দেন, আর সেখানে তিনি কোনো একটি বেছে নেন না। নবী ﷺ নিজের উপর যা হারাম করেছিলেন, আল্লাহ তা তাঁর জন্য হালাল করেছিলেন। হতে পারে সেটা তাঁর দাসী, হতে পারে কোনো পানীয়, হতে পারে অন্য কিছু। যা-ই হোক, সেটা ছিল হালাল জিনিস হারাম করা। এ জন্যই আল্লাহ তাঁকে অনুযোগ করলেন, আর সঙ্গে খাওয়া কসম থেকে মুক্ত হওয়ার পথ দেখিয়ে দিলেন।"
          },
          {
            "en": "Al-Qurtubi sets out three views and weighs them. The soundest, he says, is the first, the honey; the weakest is the middle view, that it concerned a woman who offered herself to the Prophet ﷺ and whom he did not accept for his wives' sake. His passage then calls the honey account correct and says the verse came down concerning all of it. Near the end he adds that most commentators hold it came down about Hafsah (RA) and the slave-woman, citing ath-Tha'labi. Al-Baghawi, who carries both honey reports through al-Bukhari, glosses the lawful thing as the honey and Mariyah together.",
            "bn": "কুরতুবী তিনটি মত সাজিয়ে সেগুলো যাচাই করেন। তাঁর মতে সবচেয়ে বিশুদ্ধ প্রথমটি, অর্থাৎ মধুর ঘটনা। সবচেয়ে দুর্বল মাঝেরটি, যেখানে বলা হয় এক নারী নিজেকে নবী ﷺ-এর কাছে সঁপে দিতে চেয়েছিলেন আর তিনি স্ত্রীদের কথা ভেবে তাঁকে গ্রহণ করেননি। এরপর তাঁর আলোচনা মধুর বর্ণনাকেই সঠিক বলে, এবং বলে আয়াতটি সবগুলো ঘটনা নিয়েই নাযিল হয়েছে। শেষের দিকে তিনি সা'লাবীর বরাতে যোগ করেন, অধিকাংশ মুফাসসিরের মতে আয়াতটি নাযিল হয়েছে হাফসা (রাঃ) ও সেই দাসীর ঘটনায়। বাগাভী বুখারীর সূত্রে মধুর দুটি বর্ণনাই আনেন, আর হালাল জিনিসটির ব্যাখ্যা দেন মধু ও মারিয়া, দুটোই।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Bayan al-Qur'an, suggests that several incidents of a similar kind may have taken place before the verses came. The disagreement is real, and it is kept here as the commentators left it, with no position taken. What does not change across the accounts is the verse itself: something lawful was given up, the motive was to please his wives, and the question came from his Lord, Who closed it on forgiveness and mercy.",
            "bn": "মাআরিফুল কুরআন বায়ানুল কুরআনের বরাতে বলে, হতে পারে একই ধরনের কয়েকটি ঘটনা ঘটার পর আয়াতগুলো নাযিল হয়েছিল। মতভেদটি সত্যিকারের। মুফাসসিরগণ যেভাবে রেখে গেছেন, এখানেও সেভাবেই রাখা হলো, কোনো পক্ষ নেওয়া হলো না। তবে সব বর্ণনাতেই আয়াতের কথা একই থাকে। একটি হালাল জিনিস ছেড়ে দেওয়া হয়েছিল, উদ্দেশ্য ছিল স্ত্রীদের খুশি করা, আর প্রশ্নটি এসেছিল তাঁর রবের কাছ থেকে, যিনি তা শেষ করেছেন ক্ষমা ও রহমতের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Forgiveness",
          "bn": "শেষ কথা ক্ষমা ও রহমত"
        },
        "p": [
          {
            "en": "Wa-llahu ghafurun rahim: and Allah is Forgiving, Merciful. Ma'arif al-Qur'an calls the opening question loving, posed out of compassion, and says the closing phrase removes any suspicion that a major error had been committed: even granting it for argument's sake, Allah is Forgiving and Merciful. It adds that forbidding oneself a lawful thing for a genuine need is permissible and no sin; here it was done only to please his wives, which, it says, he was not obliged to do.",
            "bn": "ওয়াল্লাহু গাফূরুর রাহীম: আর আল্লাহ ক্ষমাশীল, দয়াময়। মাআরিফুল কুরআন শুরুর প্রশ্নটিকে বলে মমতাভরা প্রশ্ন, যা করা হয়েছে স্নেহের জায়গা থেকে। তার মতে শেষের বাক্যাংশ এই সন্দেহ দূর করে যে কোনো বড় ভুল হয়ে গেছে। তর্কের খাতিরে তা মেনে নিলেও আল্লাহ ক্ষমাশীল, দয়াময়। সে আরও বলে, সত্যিকারের প্রয়োজনে নিজের জন্য কোনো হালাল জিনিস ছেড়ে দেওয়া জায়েয, তাতে গুনাহ নেই। এখানে তা করা হয়েছিল শুধু স্ত্রীদের খুশি করতে, আর মাআরিফুল কুরআনের ভাষায়, সেটা করা তাঁর জন্য জরুরি ছিল না।"
          },
          {
            "en": "Al-Qurtubi reads the two names closely: Forgiving, for what called for the reproach; Merciful, in lifting the blame. He records that some called it a minor slip, and answers that the correct view is a reproach for leaving what was better, and that he had no sin, minor or major. As-Sa'di calls the ending a plain declaration that Allah forgave His Messenger ﷺ, lifted the blame from him and showed him mercy. At-Tabari glosses it: He has forgiven you your forbidding yourself what He made lawful. This article adds no judgement of its own.",
            "bn": "কুরতুবী নাম দুটি খুঁটিয়ে পড়েন: গাফূর, যে কারণে অনুযোগ এসেছিল তা ক্ষমা করার জন্য; রাহীম, দায় তুলে নেওয়ার জন্য। তিনি উল্লেখ করেন, কেউ কেউ একে ছোট একটি ত্রুটি বলেছেন। এর জবাবে তিনি বলেন, সঠিক মত হলো এটা ছিল উত্তম কাজটি ছেড়ে দেওয়ার জন্য অনুযোগ, আর তাঁর কোনো গুনাহ ছিল না, ছোটও না, বড়ও না। সা'দী শেষাংশকে বলেন স্পষ্ট ঘোষণা: আল্লাহ তাঁর রাসূল ﷺ-কে ক্ষমা করেছেন, তাঁর উপর থেকে দায় তুলে নিয়েছেন, তাঁর প্রতি রহম করেছেন। তাবারীর ব্যাখ্যা: আল্লাহ যা তোমার জন্য হালাল করেছিলেন, তা নিজের উপর হারাম করাকে তিনি ক্ষমা করে দিয়েছেন। এ লেখা নিজের পক্ষ থেকে কোনো রায় যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Release for Every Oath",
          "bn": "প্রতিটি কসমের মুক্তির পথ"
        },
        "p": [
          {
            "en": "As-Sa'di draws the line to the next verse: that forbidding became the cause of a general ruling for the whole community, on all oaths: Allah has already ordained for you the dissolution of your oaths (66:2). Ibn 'Abbas (RA), in a report at-Tabari carries, explains it: when the Prophet ﷺ and the believers forbid themselves something lawful, they are to expiate by feeding ten poor people, clothing them, or freeing a slave, and this does not enter into divorce. Al-Qurtubi and Ma'arif al-Qur'an report that the Prophet ﷺ expiated by freeing a slave.",
            "bn": "সা'দী পরের আয়াতের সঙ্গে সংযোগটা দেখান: নবী ﷺ-এর সেই হারাম করাটাই গোটা উম্মতের জন্য একটি সাধারণ বিধানের কারণ হয়ে গেল, আর তা সব কসমের ব্যাপারে: আল্লাহ তোমাদের জন্য তোমাদের কসম থেকে মুক্ত হওয়ার বিধান দিয়েছেন (৬৬:২)। তাবারীর আনা এক বর্ণনায় ইবন আব্বাস (রাঃ) এর ব্যাখ্যা দেন: নবী ﷺ ও মু'মিনরা আল্লাহর হালাল করা কিছু নিজেদের উপর হারাম করলে কাফফারা দেবেন। ১০ জন মিসকীনকে খাওয়াবেন, বা তাদের কাপড় দেবেন, বা একজন দাস মুক্ত করবেন। আর এটা তালাকের মধ্যে পড়ে না। কুরতুবী ও মাআরিফুল কুরআন জানায়, নবী ﷺ একজন দাস মুক্ত করে কাফফারা দিয়েছিলেন।"
          },
          {
            "en": "Al-Bukhari records in his chapter on this surah (4911), from Sa'id ibn Jubayr, that Ibn 'Abbas said of declaring something unlawful: \"He makes expiation.\" And Ibn 'Abbas said: \"There has certainly been for you in the Messenger of Allah an excellent example.\" That is his own ruling, not a saying of the Prophet ﷺ. On a man telling his wife you are unlawful to me, al-Qurtubi lists eighteen views among the scholars, from nothing at all to a triple divorce, because no explicit text settles it. Such cases belong with a qualified scholar.",
            "bn": "বুখারী এ সূরার অধ্যায়ে (৪৯১১) সাঈদ ইবন জুবাইরের সূত্রে বর্ণনা করেছেন, কোনো কিছু হারাম ঘোষণা করা সম্পর্কে ইবন আব্বাস বলেছেন: \"সে কাফফারা দেবে।\" আর ইবন আব্বাস বলেছেন: \"অবশ্যই তোমাদের জন্য আল্লাহর রাসূলের মধ্যে রয়েছে উত্তম আদর্শ।\" এটা ইবন আব্বাসের নিজের ফতোয়া, নবী ﷺ-এর বাণী নয়। কেউ স্ত্রীকে 'তুমি আমার জন্য হারাম' বললে কী হবে, সে বিষয়ে কুরতুবী আলেমদের আঠারোটি মত তুলে ধরেন। কোনো মতে কিছুই হয় না, কোনো মতে তিন তালাক। কারণ বিষয়টি মীমাংসা করার মতো স্পষ্ট কোনো নস নেই। এমন প্রশ্ন নিয়ে যোগ্য আলেমের কাছে যাওয়াই নিয়ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasing Without Redrawing Limits",
          "bn": "সীমা না বদলে মন রাখা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, referring back to 5:87, sets out three cases. Holding a lawful thing unlawful as a matter of religion is disbelief; banning it by oath without need is sinful, and the oath should be broken and expiated; giving it up by resolve alone is an innovation if done for reward, and permissible if done, say, as treatment. Al-Qurtubi quotes az-Zajjaj: no one may forbid what Allah has made lawful. The verse does not mock the motive. Wanting peace at home is good; the question is only about the means.",
            "bn": "মাআরিফুল কুরআন ৫:৮৭ আয়াতের আলোচনার দিকে ইঙ্গিত করে তিনটি অবস্থা আলাদা করে। দ্বীনের বিধান মনে করে হালালকে হারাম বিশ্বাস করা কুফর। প্রয়োজন ছাড়া কসম খেয়ে নিজের উপর তা নিষিদ্ধ করা গুনাহ, সে কসম ভেঙে কাফফারা দেওয়া উচিত। আর কসম ছাড়া শুধু সংকল্প করে ছেড়ে দেওয়া সওয়াবের নিয়তে হলে বিদআত, চিকিৎসার মতো কারণে হলে জায়েয। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন: আল্লাহ যা হালাল করেছেন, তা হারাম করার অধিকার কারও নেই। আয়াতটি উদ্দেশ্যকে তুচ্ছ করে না। সংসারে শান্তি চাওয়া ভালো, প্রশ্ন কেবল পথ নিয়ে।"
          },
          {
            "en": "One more thing needs saying plainly. These verses speak of the Prophet's ﷺ household, the Mothers of the Believers, and the honey account reaches us from 'A'ishah (RA) herself. The Qur'an records this for teaching, and a few verses later it calls them to turn to Allah. The verse licenses no contempt for any of his wives, no gossip about his home, and no speech about the Prophet ﷺ beyond what the commentators said. It describes what it describes; the reader's share is the lesson, not the story's private details.",
            "bn": "আরও একটি কথা সোজাসুজি বলা দরকার। এ আয়াতগুলো নবী ﷺ-এর পরিবারের কথা বলে, যাঁরা উম্মুল মু'মিনীন, মু'মিনদের মা। মধুর ঘটনাটি আমাদের কাছে পৌঁছেছে খোদ আয়েশা (রাঃ)-এর মুখ থেকে। কুরআন এটা উল্লেখ করেছে শিক্ষা দেওয়ার জন্য, আর কয়েক আয়াত পরেই তাঁদের আল্লাহর দিকে ফিরে আসার আহ্বান জানিয়েছে। নবী ﷺ-এর কোনো স্ত্রীর প্রতি অবজ্ঞা, তাঁর ঘর নিয়ে কানাকানি, কিংবা মুফাসসিরগণ যা বলেছেন তার বাইরে নবী ﷺ সম্পর্কে কোনো মন্তব্য, এর কোনোটিরই অনুমতি আয়াতটি দেয় না। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। পাঠকের ভাগে আছে শিক্ষাটুকু, ঘটনার একান্ত খুঁটিনাটি নয়।"
          }
        ]
      }
    ]
  },
  "66:2": {
    "sections": [
      {
        "h": {
          "en": "From the Singular to Everyone",
          "bn": "এক ঘরের ঘটনা, সবার বিধান"
        },
        "p": [
          {
            "en": "Qad farada-llahu lakum tahillata aymanikum: Allah has already ordained for you the release of your oaths. The verse has eleven Arabic words, and its first surprise is a small one. 66:1 spoke to the Prophet ﷺ alone: you forbid, lawful for you, your wives, each in the singular. Here the address opens out. For you, your oaths and your Mawla are all plural. At-Tabari explains the first part with the words O people and the next with O believers, and the Muyassar also writes O believers.",
            "bn": "কাদ ফারাদাল্লাহু লাকুম তাহিল্লাতা আইমানিকুম: আল্লাহ তোমাদের জন্য তোমাদের কসম থেকে মুক্ত হওয়ার বিধান দিয়েই রেখেছেন। আয়াতে আরবি শব্দ ১১টি। শুরুতেই চোখে পড়ে ছোট একটা বদল। ৬৬:১ কথা বলেছিল শুধু নবী ﷺ-এর সঙ্গে: আপনি হারাম করছেন, আপনার জন্য হালাল, আপনার স্ত্রীরা। এখানে সম্বোধন ছড়িয়ে যায় সবার দিকে। তোমাদের জন্য, তোমাদের কসম, তোমাদের মাওলা, সবই বহুবচন। তাবারী প্রথম অংশের ব্যাখ্যায় বলেন 'হে মানুষ', পরের অংশে 'হে মুমিনগণ'। মুয়াসসারও লেখে 'হে মুমিনগণ'।"
          },
          {
            "en": "So a moment in the Prophet's ﷺ home becomes a provision for everyone. What that moment was, and how the accounts differ, is told in the reflection on 66:1. One remark is enough here. In at-Tabari's pages on that verse, Qatada relays from ash-Sha'bi that the Prophet ﷺ had both forbidden something to himself and sworn: the reproach was for the forbidding, and the expiation came for the oath. On that account the two verses do two things. The first asks why a lawful thing was given up, and ours shows the way back to it.",
            "bn": "এভাবে নবী ﷺ-এর ঘরের একটি মুহূর্ত সবার জন্য এক ব্যবস্থা হয়ে গেল। মুহূর্তটা কী ছিল, বর্ণনাগুলো কোথায় আলাদা, তা আছে ৬৬:১ আয়াতের আলোচনায়। এখানে একটা কথাই যথেষ্ট। সে আয়াতের ব্যাখ্যায় তাবারী কাতাদার সূত্রে শা'বীর কথা আনেন: নবী ﷺ নিজের জন্য কিছু হারামও করেছিলেন, কসমও খেয়েছিলেন। অনুযোগ ছিল হারাম করা নিয়ে, আর কাফফারা এলো কসমের জন্য। এ বর্ণনা ধরলে দুই আয়াতের কাজ দুটি। প্রথমটি জানতে চায় হালাল জিনিস কেন ছাড়া হলো, আর আমাদের আয়াত দেখায় সেখানে ফেরার পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "An Opening Written as Law",
          "bn": "বিধান হয়ে আসা খোলা পথ"
        },
        "p": [
          {
            "en": "What does farada mean here? The commentators give close but different answers. At-Tabari says bayyana: He made the release of your oaths clear to you and defined it for you. Al-Baghawi says He made clear and made binding that you expiate them when you break them. The Muyassar chooses shara'a, He laid it down as law, and as-Sa'di has He laid down and measured out. Put together, they describe something settled: nobody has to invent a way out of an oath.",
            "bn": "এখানে ফারাদা মানে কী? তাফসীরকারদের উত্তরগুলো কাছাকাছি, তবে হুবহু এক নয়। তাবারী বলেন বাইয়ানা: তোমাদের কসম থেকে মুক্তির উপায় তিনি স্পষ্ট করেছেন, তার সীমাও বেঁধে দিয়েছেন। বাগাভীর কথায়, কসম ভাঙলে কাফফারা দিতে হবে, এটা তিনি স্পষ্ট করেছেন এবং আবশ্যক করেছেন। মুয়াসসার নেয় শারাআ শব্দটি, অর্থাৎ বিধান দিয়েছেন। সা'দী বলেন, বিধান দিয়েছেন ও পরিমাণ ঠিক করেছেন। সব মিলিয়ে ছবিটা পাকাপোক্ত এক ব্যবস্থার। কসম থেকে বেরোনোর পথ কাউকে নিজে বানাতে হয় না।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as a reminder: where breaking an oath is necessary or better, Allah has prescribed a way to be absolved of it by expiation, and other verses give the details. Something else can be noticed, and the thought is our own. In 33:50 this verb comes with 'alayhim, what We have ordained upon them. Here it comes with lakum, for you. We tend to hear an obligation as a weight on the shoulders. Here what is ordained opens a door.",
            "bn": "মাআরিফুল কুরআনের কাছে এ আয়াত এক স্মরণ করিয়ে দেওয়া: কসম ভাঙা যেখানে জরুরি বা বেশি ভালো, সেখানে কাফফারা দিয়ে দায়মুক্ত হওয়ার পথ আল্লাহ ঠিক করে দিয়েছেন, বিস্তারিত আছে অন্য আয়াতে। আরেকটা জিনিস চোখে পড়ে, ভাবনাটা আমাদের নিজেদের। ৩৩:৫০ আয়াতে এ ক্রিয়ার সঙ্গে আছে আলাইহিম, অর্থাৎ তাদের উপর যা ফরজ করেছি। এখানে আছে লাকুম, তোমাদের জন্য। ফরজ শুনলেই আমাদের মনে আসে কাঁধে চাপানো বোঝা। অথচ এখানে যা ঠিক করে দেওয়া হলো, তা দরজা খুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knot and Its Loosing",
          "bn": "বাঁধন আর বাঁধন খোলা"
        },
        "p": [
          {
            "en": "The key word is tahilla. Al-Qurtubi explains its build: it was tahlila, and the two lams merged; it belongs to the same pattern as tasmiya, naming, and tawsiya, enjoining. So it means the releasing of the oath. Then he gives a picture: \"It is as if the oath is a knot, and the expiation an untying\" (our translation). On another explanation he relays, the expiation is called tahilla because it makes lawful to the swearer what he had forbidden himself; once he has expiated, he is like someone who never swore.",
            "bn": "মূল শব্দটি তাহিল্লাহ। কুরতুবী এর গড়ন বুঝিয়ে দেন: আসলে ছিল তাহলিলাহ, দুই লাম মিশে এক হয়েছে। তাসমিয়াহ (নাম দেওয়া) আর তাওসিয়াহ (অসিয়ত করা) একই ছাঁচের শব্দ। তাই এর অর্থ কসম খুলে দেওয়া। তারপর তিনি একটা ছবি আঁকেন: \"কসম যেন এক গিঁট, আর কাফফারা সেই গিঁট খোলা\" (আমাদের অনুবাদ)। আরেকটি ব্যাখ্যাও তিনি তুলে ধরেন। কাফফারাকেই তাহিল্লাহ বলা হয়, কারণ কসমকারী নিজের জন্য যা হারাম করেছিল, কাফফারা তা হালাল করে দেয়। কাফফারা দিয়ে দিলে সে এমন, যেন কসমই খায়নি।"
          },
          {
            "en": "In 5:89 the oaths people are held to are the ones they have bound, and the reflection there follows al-Qurtubi's comparison with a tied rope. Our verse, as we see it, holds the other end of that rope. The word tahilla comes only here in the Qur'an. It is heard again in the Arabic of a hadith in al-Bukhari (6656), illa tahillata-l-qasam, about a Muslim who has lost three children. That hadith speaks of another oath, not of this verse, and its wording is in the reflection on 19:71.",
            "bn": "৫:৮৯ আয়াতে মানুষকে দায়ী করা হয় সেই কসমের জন্য, যা তারা বেঁধে নিয়েছে। সেখানকার আলোচনায় কুরতুবীর দেওয়া দড়ি বাঁধার উপমাটি আছে। আমাদের চোখে, এ আয়াত সেই দড়ির অন্য মাথাটা ধরে আছে। তাহিল্লাহ শব্দটি কুরআনে এসেছে শুধু এখানেই। বুখারীর এক হাদীসের (৬৬৫৬) আরবিতে শব্দটি আবার শোনা যায়: ইল্লা তাহিল্লাতাল কাসাম। হাদীসটি সেই মুসলিমকে নিয়ে, যিনি তিনটি সন্তান হারিয়েছেন। সেখানে অন্য এক কসমের কথা, এ আয়াতের নয়। হাদীসের কথাগুলো আছে ১৯:৭১ আয়াতের আলোচনায়।"
          },
          {
            "en": "And what unties the knot? The Muyassar answers from 5:89: feeding ten needy people, or clothing them, or freeing a slave, and for whoever cannot, a fast of three days. Al-Qurtubi, al-Baghawi and as-Sa'di also point to al-Ma'ida, and the reflection on 5:89 has the details. As-Sa'di adds a distinction. Allah has laid down, he says, both what loosens your oaths before you break them and what expiates them afterwards.",
            "bn": "গিঁট খোলে কীসে? মুয়াসসার জবাব দেয় ৫:৮৯ থেকে: দশজন মিসকীনকে খাওয়ানো, বা তাদের কাপড় দেওয়া, বা একজন দাস মুক্ত করা। যার সামর্থ্য নেই, তার জন্য তিনটি রোজা। কুরতুবী, বাগাভী আর সা'দীও সূরা মায়িদার দিকে ইঙ্গিত করেন। খুঁটিনাটি আছে ৫:৮৯ আয়াতের আলোচনায়। সা'দী একটা পার্থক্য যোগ করেন। তাঁর কথায়, আল্লাহ দুটোরই বিধান দিয়েছেন: ভাঙার আগে কসম যাতে খুলে যায়, আর ভাঙার পরে যাতে তার কাফফারা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings Passed Along",
          "bn": "কম শোনা দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Under the words it is said, al-Qurtubi passes on two other ways of hearing the phrase. In one, the release is the istithna, the exception a person adds to an oath, which the reflection on 18:23 and 18:24 explains as saying if Allah wills. It is as if He said: from now on, make the exception in what you swear. Some allowed it at any time, even after a while. Most, he says, allow it only when it is joined to the oath itself.",
            "bn": "'বলা হয়েছে' কথাটি জুড়ে কুরতুবী আরও দুটি ব্যাখ্যা তুলে ধরেন। একটিতে মুক্তির উপায় হলো ইসতিসনা, কসমের সঙ্গে জুড়ে দেওয়া ব্যতিক্রম। ১৮:২৩ ও ১৮:২৪ আয়াতের আলোচনায় এর মানে দেওয়া আছে: 'আল্লাহ চাইলে' বলা। যেন বলা হচ্ছে, এরপর কসম খেলে ব্যতিক্রমটা জুড়ে দিয়ো। কারও কারও মতে যেকোনো সময় তা বলা চলে, কিছুকাল পরে হলেও। তিনি জানান, অধিকাংশের মতে কসমের সঙ্গে লাগোয়া না হলে তা চলে না।"
          },
          {
            "en": "In the other, ayman is not oaths but right hands, as in the phrase what your right hands possess, and the sense is that Mariyah (RA) was lawful to the Prophet ﷺ, so he need not forbid her to himself. This leans on the report that names her, given with the others at 66:1. It speaks from a world where people were held in slavery, and gives no leave to hold anyone. Al-Qurtubi's own opening line is simpler: releasing the oath is expiating it.",
            "bn": "অন্য ব্যাখ্যায় আইমান মানে কসম নয়, ডান হাত, যেমন আছে 'তোমাদের ডান হাত যার মালিক' কথাটিতে। তখন অর্থ হয়, মারিয়া (রাঃ) নবী ﷺ-এর জন্য হালাল ছিলেন, তাই তাঁকে নিজের জন্য হারাম করার দরকার নেই। এ ব্যাখ্যার ভিত্তি সেই বর্ণনা, যাতে তাঁর নাম এসেছে। ৬৬:১ আয়াতের আলোচনায় অন্য বর্ণনাগুলোর পাশে সেটিও আছে। কথাটা এমন এক সমাজের, যেখানে মানুষকে দাস করে রাখা হতো। কাউকে দাস বানানোর অনুমতি এতে নেই। কুরতুবীর নিজের প্রথম কথাটি সহজ: কসম থেকে মুক্তি মানে তার কাফফারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Did He ﷺ Expiate?",
          "bn": "নবী ﷺ কি কাফফারা দিয়েছিলেন?"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets down two answers. It is said that the Prophet ﷺ expiated his oath. From al-Hasan it is related that he did not, because he had been forgiven what came before and what came after, and the expiation in this surah was a command to his community. The words al-Hasan leans on are those of 48:2, and the reflection there gathers what has been said of them. Al-Qurtubi calls the first answer sounder: the Prophet ﷺ is the one meant, and then the community follows him in it.",
            "bn": "কুরতুবী দুটি উত্তর রাখেন। একটি হলো, বলা হয় নবী ﷺ তাঁর কসমের কাফফারা দিয়েছিলেন। অন্যটি হাসান থেকে বর্ণিত: তিনি দেননি, কারণ তাঁর আগের ও পরের সব ক্ষমা করে দেওয়া হয়েছিল, আর এ সূরায় কাফফারার আদেশ এসেছে তাঁর উম্মতের জন্য। হাসান যে কথার উপর ভর করেন তা ৪৮:২ আয়াতের, সেখানকার আলোচনায় এ নিয়ে তাফসীরকারদের কথাগুলো আছে। কুরতুবীর মতে প্রথম উত্তরটি বেশি সঠিক: এখানে উদ্দেশ্য নবী ﷺ নিজে, তারপর উম্মত এতে তাঁকে অনুসরণ করে।"
          },
          {
            "en": "Several reports stand on that first side. Al-Qurtubi has from Zayd ibn Aslam and from Muqatil that he freed a slave, and Ma'arif al-Qur'an says the same at 66:1. At-Tirmidhi (1201) has a report naming 'A'ishah (RA) that also mentions expiation, but he judges the version without her name, which has a gap in its chain, to be sounder. Ibn Majah (2072) has it too, with no grading.",
            "bn": "প্রথম উত্তরের পক্ষে কয়েকটি বর্ণনা আছে। কুরতুবী যায়দ ইবন আসলাম ও মুকাতিল থেকে আনেন যে তিনি একজন দাস মুক্ত করেছিলেন। ৬৬:১ আয়াতের ব্যাখ্যায় মাআরিফুল কুরআনও তা-ই বলে। তিরমিযীতে (১২০১) আয়েশা (রাঃ)-এর নামে আসা এক বর্ণনাতেও কাফফারার উল্লেখ আছে। তবে তিরমিযীর বিচারে যে বর্ণনায় তাঁর নাম নেই, অর্থাৎ যার সনদে ফাঁক আছে, সেটিই বেশি সঠিক। ইবন মাজাহতেও (২০৭২) এটি আছে, মান উল্লেখ ছাড়া।"
          },
          {
            "en": "This article chooses neither answer. Both, as we read them, honour him ﷺ: he was in no need of it, or he did it and became the example. When Ibn 'Abbas (RA) ruled on such words, he recited 33:21, that in the Messenger of Allah you have an excellent example. Al-Baghawi and Ibn Kathir bring that report on our verse, and al-Bukhari's version (4911) is quoted at 66:1. It is a Companion's ruling. None of the commentaries read here explains this verse's words by a saying of the Prophet ﷺ himself.",
            "bn": "এ লেখা কোনো উত্তর বেছে নেয় না। আমাদের পাঠে দুটোতেই তাঁর ﷺ সম্মান আছে। একটি বলে, তাঁর এর দরকারই ছিল না। অন্যটি বলে, তিনি তা করেছেন আর তাতেই আদর্শ হয়েছেন। এ ধরনের কথার ফতোয়া দিতে গিয়ে ইবন আব্বাস (রাঃ) পড়েছিলেন ৩৩:২১, আল্লাহর রাসূলের মধ্যে তোমাদের জন্য আছে উত্তম আদর্শ। বাগাভী ও ইবন কাসীর আমাদের আয়াতে বর্ণনাটি আনেন। বুখারীর পাঠ (৪৯১১) উদ্ধৃত আছে ৬৬:১ আয়াতের আলোচনায়। এটি একজন সাহাবীর ফতোয়া। এখানে পড়া কোনো তাফসীর এ আয়াতের শব্দের ব্যাখ্যায় খোদ নবী ﷺ-এর কোনো বাণী আনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Saying Forbidden an Oath?",
          "bn": "হারাম বললেই কি কসম?"
        },
        "p": [
          {
            "en": "Suppose someone says of a lawful food, this is forbidden to me, and never says by Allah. Has he sworn? The commentators differ. Al-Baghawi reports a group for whom it is no oath, so whoever says it of food owes nothing; ash-Shafi'i went this way. For another group it is an oath, just as if he had sworn not to eat, and nothing is due until he eats. That is related from Abu Bakr (RA) and 'A'ishah (RA), and al-Awza'i and Abu Hanifa held it.",
            "bn": "ধরুন, কেউ হালাল কোনো খাবার নিয়ে বলল, এটা আমার জন্য হারাম, কিন্তু 'আল্লাহর কসম' বলল না। তার কি কসম হয়ে গেল? এ নিয়ে তাফসীরকারদের মত আলাদা। বাগাভী জানান, একদলের কাছে এটা কসম নয়, কাজেই খাবার নিয়ে এমন বললে কিছু দিতে হয় না। শাফিঈ এ মত নিয়েছেন। আরেক দলের কাছে এটা কসম, যেন সে না খাওয়ার কসমই খেয়েছে। তবে না খাওয়া পর্যন্ত তার উপর কিছু আসে না। এ মত আবু বকর (রাঃ) ও আয়েশা (রাঃ) থেকে বর্ণিত, আওযাঈ ও আবু হানীফাও তা-ই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi, speaking for his own school, says food and drink do not become forbidden this way, since the expiation belongs to an oath and not to a forbidding. Ibn Kathir names Ahmad and others who require expiation from whoever forbids himself any permitted thing, and as-Sa'di writes to the same effect. Such words said to a wife are a weightier matter, and the scholars' views on them are many, as 66:1 mentions. None of this decides anyone's case; a person who has really said such words should ask a qualified scholar.",
            "bn": "কুরতুবী নিজের মাযহাবের পক্ষ থেকে বলেন, এভাবে বললে খাবার বা পানীয় হারাম হয়ে যায় না, কারণ কাফফারা কসমের জন্য, হারাম বলার জন্য নয়। ইবন কাসীর আহমাদ ও অন্য কয়েকজনের মত জানান: বৈধ যেকোনো জিনিস নিজের জন্য হারাম করলে কাফফারা লাগবে। সা'দীর কথাও সেরকম। স্ত্রীকে এমন কথা বলা আরও গুরুতর ব্যাপার, আর তা নিয়ে আলেমদের মত অনেক, ৬৬:১ আয়াতের আলোচনায় তার উল্লেখ আছে। এতে কারও মাসআলার মীমাংসা হয় না। সত্যিই এমন কথা বলে থাকলে যোগ্য আলেমের কাছে জেনে নেওয়া উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "When Something Better Appears",
          "bn": "আরও ভালো কিছু সামনে এলে"
        },
        "p": [
          {
            "en": "A general narration, which none of these commentaries ties to our verse, shows such a release in the Prophet's ﷺ own words. In al-Bukhari (6680) Abu Musa al-Ash'ari (RA) tells how he and some men of his people asked for mounts, and the Prophet ﷺ swore he would not give them any. Later on he said: \"By Allah, Allah willing, if ever I take an oath (to do something) and later on I find something else better than the first, then I do the better one and give expiation for the dissolution of my oath.\"",
            "bn": "একটি সাধারণ হাদীসে নবী ﷺ-এর নিজের মুখে এমন মুক্তির কথা শোনা যায়, যদিও এই তাফসীরগুলোর কোনোটি একে আমাদের আয়াতের সঙ্গে জোড়ে না। বুখারীতে (৬৬৮০) আবু মূসা আশআরী (রাঃ) জানান, গোত্রের কয়েকজনকে নিয়ে তিনি সওয়ারি চাইতে গিয়েছিলেন, আর নবী ﷺ কসম করে বলেছিলেন দেবেন না। পরে তিনি বললেন: \"আল্লাহর কসম, আল্লাহ চাইলে, আমি যখনই কোনো কসম খাই আর তারপর তার চেয়ে ভালো কিছু দেখি, তখন ভালোটাই করি এবং কসম থেকে নিজেকে মুক্ত করে নিই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The last word of the Arabic, tahallaltuha, comes from the same root as our tahilla. The story of the mounts is touched on at 9:92, and 2:224 takes up the oath that stands in the way of a good deed. Ma'arif al-Qur'an speaks of breaking an oath where that is necessary or better, and 16:91 forbids breaking oaths once they are confirmed. As we understand it, the release is for the oath that blocks a good. It is no excuse for a word that has merely become inconvenient.",
            "bn": "আরবিতে শেষ শব্দটি তাহাল্লালতুহা, আমাদের তাহিল্লাহ যে ধাতুর, এটিও সেই ধাতুর। সওয়ারির ঘটনাটি ছুঁয়ে গেছে ৯:৯২ আয়াতের আলোচনা। আর যে কসম ভালো কাজের পথ আটকায়, তার কথা আছে ২:২২৪ আয়াতে। মাআরিফুল কুরআন কসম ভাঙার কথা বলে সেখানে, যেখানে তা জরুরি বা বেশি ভালো। আর পাকা করার পর কসম ভাঙতে নিষেধ করে ১৬:৯১। আমরা যেভাবে বুঝি, মুক্তিটা সেই কসমের জন্য, যা কোনো ভালোকে আটকে রেখেছে। কথা রাখতে এখন অসুবিধা হচ্ছে, শুধু এটুকু কোনো অজুহাত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mawla Behind the Ruling",
          "bn": "বিধানের পেছনে যে অভিভাবক"
        },
        "p": [
          {
            "en": "Wa-llahu mawlakum: and Allah is your Mawla. Al-Baghawi explains it as your guardian and your helper, and at-Tabari says He takes charge of you with His help. Al-Qurtubi ties the help closely to the subject. Allah helps you by lifting the ban from what you had forbidden yourselves, by permitting you to release your oaths through expiation, and by rewarding you for what you spend on it. On this reading, even what a person pays to get free of his own words comes back as reward.",
            "bn": "ওয়াল্লাহু মাওলাকুম: আর আল্লাহ তোমাদের মাওলা। বাগাভীর ব্যাখ্যায়, তোমাদের অভিভাবক ও সাহায্যকারী। তাবারী বলেন, তিনি সাহায্য দিয়ে তোমাদের দায়িত্ব নেন। কুরতুবী এ সাহায্যকে প্রসঙ্গের সঙ্গে শক্ত করে বাঁধেন। তোমরা নিজেদের জন্য যা হারাম করেছিলে, আল্লাহ তার বাধা সরিয়ে দেন। কাফফারা দিয়ে কসম থেকে মুক্ত হওয়ার অনুমতি দেন। আর কাফফারায় যা খরচ করো, তার জন্য সওয়াবও দেন। এ ব্যাখ্যা ধরলে, নিজের কথার বাঁধন থেকে ছাড়া পেতে মানুষ যে দাম দেয়, তা-ও তার কাছে ফিরে আসে সওয়াব হয়ে।"
          },
          {
            "en": "As-Sa'di goes further into the word. Allah takes charge of your affairs and raises you with the best of upbringing, in your religion and your worldly life, and in what keeps harm away from you. For that reason, he says, He ordained the release of your oaths, so that you would be cleared of what you owe. The care comes first, and the rule grows out of it. The same word returns in 66:4, where Allah is the Mawla of His Prophet ﷺ. Here He is called that for all the believers.",
            "bn": "সা'দী শব্দটির আরও ভেতরে যান। আল্লাহ তোমাদের সব ব্যাপারের দায়িত্ব নেন, তোমাদের গড়ে তোলেন সবচেয়ে সুন্দরভাবে, দ্বীনে, দুনিয়ায়, আর যা তোমাদের থেকে ক্ষতি দূরে রাখে তাতেও। সা'দী বলেন, এ কারণেই তিনি কসম থেকে মুক্তির বিধান দিয়েছেন, যাতে তোমরা দায়মুক্ত হতে পারো। তাঁর বর্ণনায় আগে আসে যত্ন, আর বিধান জন্মায় সেই যত্ন থেকে। ৬৬:৪ আয়াতে শব্দটি আবার আসে, সেখানে আল্লাহ তাঁর নবী ﷺ-এর মাওলা। এখানে তিনি সব মুমিনের মাওলা।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows What Suits You",
          "bn": "কীসে ভালো, তিনিই জানেন"
        },
        "p": [
          {
            "en": "Wa-huwa-l-'alimu-l-hakim: and He is the All-Knowing, the All-Wise. At-Tabari keeps both names near the reader: He knows what is good for you, and is wise in how He manages you and turns you towards what He knows best. As-Sa'di says His knowledge surrounds your outward and your inward, so He gave you rulings that fit your interests and your circumstances. The same pair, in this same form, is on the lips of the angels in 2:32, of Ya'qub (AS) in 12:83 and of Yusuf (AS) in 12:100.",
            "bn": "ওয়া হুয়াল আলীমুল হাকীম: আর তিনিই সর্বজ্ঞ, প্রজ্ঞাময়। তাবারী দুই নামকেই পাঠকের কাছে এনে রাখেন: কীসে তোমাদের ভালো তা তিনি জানেন, আর তোমাদের পরিচালনায়, তিনি যা ভালো জানেন সেদিকে তোমাদের ফেরানোয় তিনি প্রজ্ঞাময়। সা'দী বলেন, তোমাদের বাইরের ও ভেতরের সবই তাঁর জ্ঞানের ঘেরে, তাই তিনি এমন বিধান দিয়েছেন যা তোমাদের কল্যাণ আর অবস্থার সঙ্গে মেলে। ঠিক এ রূপেই নাম দুটি পাশাপাশি আসে ২:৩২ আয়াতে ফেরেশতাদের মুখে, ১২:৮৩ আয়াতে ইয়াকুব (আঃ)-এর মুখে, ১২:১০০ আয়াতে ইউসুফ (আঃ)-এর মুখে।"
          },
          {
            "en": "This needs saying plainly. The verse gives believers a mercy, and it licenses nothing against anyone. It is no opening for talk about the Prophet's ﷺ home or his wives, the Mothers of the Believers (33:6). Nor is it a tool for weighing someone else's oath, telling them it was nothing, or holding it over them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মুমিনদের একটা রহমত দেয়, কারও বিরুদ্ধে কিছু করার অনুমতি দেয় না। নবী ﷺ-এর ঘর নিয়ে বা তাঁর স্ত্রীদের নিয়ে কথা তোলার সুযোগ এতে নেই, তাঁরা মুমিনদের মা (৩৩:৬)। অন্যের কসম মেপে দেখার, 'ওটা কিছু না' বলে দেওয়ার, কিংবা সে কসম তার মাথার উপর ঝুলিয়ে রাখার হাতিয়ারও এটি নয়।"
          },
          {
            "en": "For the rest of us there is an ordinary kind of knot. I swear I will never speak to him again. By Allah, I am finished with this family. Years later the anger has gone and only the sentence is left, and pride keeps us obeying it. The verse invites us to look again. If the oath is holding back something good, ask how to be released, and pay what is due. Then keep His name for words we mean, as 5:89 asks: guard your oaths.",
            "bn": "আমাদের বাকি সবার জীবনে গিঁটটা খুব চেনা। কসম, ওর সঙ্গে আর কথা বলব না। আল্লাহর কসম, এ পরিবারের সঙ্গে আমার সব শেষ। বছর কয়েক পর রাগ চলে গেছে, রয়ে গেছে শুধু বাক্যটা। আর অহংকারে আমরা তার হুকুম মেনে চলছি। এ আয়াত ডাকে আরেকবার তাকাতে। কসমটা যদি কোনো ভালো কাজ আটকে রাখে, তবে মুক্তির নিয়ম জেনে নিন, যা দেওয়ার তা দিয়ে দিন। তারপর তাঁর নাম তুলে রাখুন সেই কথার জন্য, যা সত্যিই মন থেকে বলা। ৫:৮৯ আয়াতও তা-ই চায়: তোমাদের কসম রক্ষা করো।"
          }
        ]
      }
    ]
  },
  "66:3": {
    "sections": [
      {
        "h": {
          "en": "Told Without Any Names",
          "bn": "আয়াত যাঁদের নাম নেয়নি"
        },
        "p": [
          {
            "en": "Wa-idh asarra-n-nabiyyu ila ba'di azwajihi hadithan: and when the Prophet confided a matter to one of his wives. The two verses before this were spoken directly: 66:1 asks him a question, and 66:2 tells the believers how an oath is released. Here the voice changes. He is spoken about, by his title, and a brief scene from his home is recalled. Al-Qurtubi hears an unspoken command at its head: remember when this happened. Then the verse moves in four quick steps: a word given in secret, the word passed on, Allah making that known, and the way the Prophet ﷺ dealt with it.",
            "bn": "ওয়া ইয আসাররান নাবিয়্যু ইলা বা'দি আযওয়াজিহী হাদীসা: আর যখন নবী তাঁর স্ত্রীদের একজনকে গোপনে একটি কথা বললেন। আগের দুই আয়াতে কথা চলছিল সরাসরি। ৬৬:১ তাঁকে প্রশ্ন করে, ৬৬:২ মু'মিনদের জানায় কসম থেকে মুক্ত হওয়ার উপায়। এখানে এসে সুর বদলায়। এবার তাঁর সম্পর্কে বলা হচ্ছে, উপাধি ধরেই, আর মনে করিয়ে দেওয়া হচ্ছে তাঁর ঘরের ছোট্ট এক মুহূর্ত। কুরতুবী শুরুতে একটি না-বলা আদেশ ধরে নেন: স্মরণ করুন, যখন এমনটা হয়েছিল। তারপর আয়াত দ্রুত চারটি ধাপে এগোয়: গোপনে বলা কথা, সে কথা অন্যের কাছে পৌঁছানো, আল্লাহর তা জানিয়ে দেওয়া, আর নবী ﷺ যেভাবে বিষয়টি সামলালেন।"
          },
          {
            "en": "The scene is told with great reserve. The verse says one of his wives, and no more. It does not say who she was, to whom she repeated the word, what the word was, or which part of it the Prophet ﷺ later mentioned. Ma'arif al-Qur'an raises the question of identity, and its first answer is that the Qur'an is silent and does not name them. This article stays with that silence. As-Sa'di, when he speaks of her, calls her Mother of the Believers and prays that Allah be pleased with her. That is the tone in which the verse is read here.",
            "bn": "দৃশ্যটি বলা হয়েছে খুব সংযত ভাষায়। আয়াত শুধু বলে, তাঁর স্ত্রীদের একজন। তিনি কে, কাকে কথাটা বলেছিলেন, কথাটা কী ছিল, নবী ﷺ পরে তার কোন অংশ উল্লেখ করলেন, এর কিছুই জানায় না। পরিচয়ের প্রশ্নটা মাআরিফুল কুরআন তোলে, আর তার প্রথম উত্তর হলো, কুরআন এ বিষয়ে নীরব, কারও নাম নেয়নি। এ লেখাও সেই নীরবতার সঙ্গেই থাকছে। সা'দী তাঁর কথা বলতে গিয়ে তাঁকে বলেন উম্মুল মু'মিনীন, মু'মিনদের মা, আর দোয়া করেন আল্লাহ যেন তাঁর উপর সন্তুষ্ট থাকেন। আয়াতটি এখানে সেই সুরেই পড়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked to Tell No One",
          "bn": "কাউকে না বলার অনুরোধ"
        },
        "p": [
          {
            "en": "The commentaries read here mention a request that came with the confiding. As-Sa'di says he told her something and told her to let nobody know. Ibn Zayd, in at-Tabari, explains the opening words by that request alone, that she was not to mention it, and al-Baghawi speaks of it as well. What the word itself was, the verse leaves closed, and this article does not open it. The background to the surah's first lines belongs to the reflection on 66:1, and what follows does not depend on it. As we read it, the verse turns our eyes to how the matter was handled, not to what was said.",
            "bn": "এখানে পড়া তাফসীরগুলো জানায়, গোপনে বলা কথাটির সঙ্গে একটি অনুরোধও ছিল। সা'দী বলেন, নবী ﷺ তাঁকে কিছু বলেছিলেন, আর বলেছিলেন তা যেন কাউকে না জানানো হয়। তাবারীর বর্ণনায় ইবন যায়দ আয়াতের শুরুটা ব্যাখ্যা করেন শুধু এ অনুরোধ দিয়েই: তিনি যেন কথাটা কারও কাছে না তোলেন। বাগাভীও অনুরোধটির কথা বলেন। কথাটা কী ছিল, আয়াত তা খোলেনি, এ লেখাও খুলছে না। সূরার প্রথম আয়াতগুলোর পটভূমি আছে ৬৬:১ আয়াতের আলোচনায়, সামনের কথাগুলো তার উপর নির্ভর করে না। আমাদের পাঠে আয়াতটি নজর ফেরায় বিষয়টা কীভাবে সামলানো হলো সেদিকে, কী বলা হয়েছিল সেদিকে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an says why silence was wanted: the Prophet ﷺ did not want the feelings of another of his wives to be hurt. It says so on the account it holds to be the most authentic, and on that reading the request was itself a kindness. The next thought is our own. Many confidences are like this. They hide no wrong; they shield somebody who is not in the room. Whoever is told such a thing has been handed something to look after. The reflection on 23:8 carries as-Sa'di's word on it: secrets, like wealth, are among the trusts a servant must render.",
            "bn": "কথাটা কেন গোপন রাখতে চাওয়া হলো, মাআরিফুল কুরআন তার কারণ জানায়: নবী ﷺ চাননি তাঁর আরেক স্ত্রীর মনে কষ্ট লাগুক। যে বর্ণনাকে এ তাফসীর সবচেয়ে সহীহ মনে করে, সে অনুযায়ীই কথাটি বলা। এই ব্যাখ্যায় অনুরোধটাই ছিল মমতা। এর পরের ভাবনাটুকু আমাদের নিজেদের। অনেক গোপন কথাই এমন। তার ভেতরে কোনো অন্যায় লুকানো থাকে না, থাকে অনুপস্থিত কারও মন বাঁচানোর চেষ্টা। যাকে এমন কথা বলা হয়, তার হাতে আসলে দেখে রাখার মতো কিছু তুলে দেওয়া হয়। ২৩:৮ আয়াতের আলোচনায় এ নিয়ে সা'দীর কথা এসেছে: সম্পদের মতো গোপন কথাও সেসব আমানতের মধ্যে পড়ে, যা বান্দাকে আদায় করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah Let Him Know",
          "bn": "জানিয়ে দিলেন আল্লাহ নিজে"
        },
        "p": [
          {
            "en": "Fa-lamma nabba'at bihi wa-azharahu-llahu 'alayhi: then, when she had told of it and Allah disclosed it to him. The verse spends two words on the telling and turns at once to Allah. At-Tabari glosses the second clause: Allah made His Prophet Muhammad ﷺ aware that she had informed her companion of it. As-Sa'di and the Muyassar say the same in their own words. Nobody in the house is said to have brought him the news, and no questioning is mentioned. In the verse's telling, he knew because he was told from above.",
            "bn": "ফালাম্মা নাব্বাআত বিহী ওয়া আযহারাহুল্লাহু আলাইহি: তারপর যখন তিনি তা জানালেন, আর আল্লাহ বিষয়টি নবীর কাছে প্রকাশ করে দিলেন। কথাটা অন্যকে জানানোর জন্য আয়াত খরচ করে মাত্র দুটি শব্দ, তারপরই ফিরে যায় আল্লাহর দিকে। দ্বিতীয় অংশের ব্যাখ্যায় তাবারী বলেন, তাঁর স্ত্রী যে সঙ্গিনীকে কথাটা জানিয়েছেন, আল্লাহ তা তাঁর নবী মুহাম্মাদ ﷺ-কে অবগত করলেন। সা'দী ও মুয়াসসার নিজেদের ভাষায় একই কথা বলেন। ঘরের কেউ এসে খবর দিয়েছে, এমন কথা আয়াতে নেই, জিজ্ঞাসাবাদের কথাও নেই। আয়াতের বর্ণনায় তিনি জেনেছেন, কারণ উপর থেকে তাঁকে জানানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi, al-Baghawi and the Muyassar explain the clause with one verb, atla'a: Allah let him see that she had told of it. The verse's own verb, azhara, is also the verb of 72:26, where Allah discloses His unseen to no one, and 72:27 adds the exception: a messenger whom He approves. Setting the two places side by side is our own step; the reflection on 72:26 follows the commentators on how much such a messenger is shown. In our verse the Qur'an says that Allah informed him. It does not quote the words in which he was informed, and nothing is added to that here.",
            "bn": "কুরতুবী, বাগাভী ও মুয়াসসার অংশটি বোঝান একই ক্রিয়া দিয়ে, আতলাআ: কথাটা যে জানানো হয়ে গেছে, আল্লাহ তা তাঁকে জানতে দিলেন। আয়াতের নিজের ক্রিয়া আযহারা আছে ৭২:২৬ আয়াতেও। সেখানে আল্লাহ তাঁর গায়ব কারও কাছে প্রকাশ করেন না, আর ৭২:২৭ তাতে ব্যতিক্রম যোগ করে: তাঁর মনোনীত রাসূল। দুই জায়গাকে পাশাপাশি রাখাটা আমাদের নিজেদের কাজ। এমন রাসূলকে গায়বের কতটুকু দেখানো হয়, তাফসীরকারদের সেই আলোচনা আছে ৭২:২৬ আয়াতের লেখায়। আমাদের আয়াতে কুরআন বলে, আল্লাহ তাঁকে জানিয়েছেন। কোন ভাষায় জানিয়েছেন, তা উদ্ধৃত করে না, এখানেও তাতে কিছু যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Mentioned Only a Part",
          "bn": "বললেন শুধু কিছুটা"
        },
        "p": [
          {
            "en": "'Arrafa ba'dahu wa-a'rada 'an ba'd: he made part of it known and passed over part. This is the heart of the verse. At-Tabari explains the second clause simply: he left off telling her some of it. The commentators then give the reason, and their answers meet. As-Suddi, in al-Qurtubi, says it was out of nobility, takarruman, and the Muyassar uses the same word. As-Sa'di names two qualities, his generosity of spirit and his forbearance. Ibn Zayd, in at-Tabari, follows the words with a short comment: and he was generous, may Allah bless him and give him peace.",
            "bn": "আররাফা বা'দাহূ ওয়া আ'রাদা আন বা'দ: তিনি তার কিছুটা জানালেন, আর কিছুটা এড়িয়ে গেলেন। আয়াতের প্রাণ এখানেই। দ্বিতীয় অংশের ব্যাখ্যা তাবারী দেন সহজ কথায়: কিছু অংশ তিনি তাঁকে আর বললেন না। কেন বললেন না, সে প্রশ্নে তাফসীরকারদের উত্তর এক জায়গায় এসে মেলে। কুরতুবীর আনা বর্ণনায় সুদ্দী বলেন, তাকাররুমান, মহত্ত্বের কারণে। মুয়াসসারও ঠিক এই শব্দটিই ব্যবহার করে। সা'দী দুটি গুণের নাম নেন: তাঁর উদারতা ও সহনশীলতা। আর তাবারীর বর্ণনায় ইবন যায়দ আয়াতাংশটির পরে ছোট্ট একটি মন্তব্য করেন: তিনি ছিলেন মহানুভব, সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম।"
          },
          {
            "en": "Ma'arif al-Qur'an puts the reason in terms of her feelings. He held part of it back out of magnanimity and high morals, because laying out everything Allah had told him would have embarrassed her most profoundly. The restraint was for her sake. He knew more than he said, and a painful moment was not made more painful than it had to be. The verse does not tell us which part he mentioned and which he left. This article does not try to fill that gap, since leaving it alone was his own choice.",
            "bn": "মাআরিফুল কুরআন কারণটা দেখে তাঁর স্ত্রীর অনুভূতির দিক থেকে। নবী ﷺ কিছু অংশ চেপে গেলেন মহানুভবতা ও উঁচু চরিত্রের কারণে। আল্লাহ তাঁকে যা জানিয়েছিলেন সবটা খুলে বললে তাঁর স্ত্রী ভীষণ লজ্জায় পড়তেন। সংযমটা ছিল তাঁরই মুখ চেয়ে। নবী ﷺ যতটা জানতেন, বলেছেন তার চেয়ে কম। একটা কষ্টের মুহূর্ত যতটুকু ভারী না হলেই নয়, তার চেয়ে ভারী হতে দেননি। কোন অংশ বললেন আর কোন অংশ ছাড়লেন, আয়াত তা জানায় না। এ লেখাও সেই ফাঁক ভরাট করতে যাচ্ছে না। কথাটা না তোলাই তো ছিল তাঁর নিজের সিদ্ধান্ত।"
          },
          {
            "en": "The first verb is recited in two ways. Nearly all the reciters of the great cities, at-Tabari says, double its middle letter, 'arrafa: he let her know part. Al-Kisa'i reads it light, 'arafa, which is explained as holding her to account for part of it. At-Tabari prefers the doubled form because the reciters whose agreement counts as proof agree on it. Al-Qurtubi names Abu 'Ubayd among those who chose it, and points to the words that follow, he passed over part, as its counterpart: some he told her, and some he did not. Both are canonical recitations, and neither is called a mistake here.",
            "bn": "প্রথম ক্রিয়াটি পড়া হয় দুইভাবে। তাবারী জানান, বড় বড় শহরের প্রায় সব কারী মাঝের হরফে তাশদীদ দিয়ে পড়েছেন আররাফা: তিনি তাঁকে কিছুটা জানালেন। কিসাঈ পড়েছেন তাশদীদ ছাড়া, আরাফা। তার ব্যাখ্যা করা হয়েছে এভাবে যে, কিছু অংশের জন্য তিনি তাঁর কাছে জবাব চেয়েছিলেন। তাবারীর পছন্দ তাশদীদের পাঠ, কারণ যেসব কারীর ঐকমত্য দলিল হিসেবে গণ্য, তাঁরা এতে একমত। কুরতুবী জানান, আবু উবাইদও সেটাই বেছে নিয়েছেন। কুরতুবী দেখান, পরের কথাটি, কিছুটা এড়িয়ে গেলেন, এরই জোড়া: কিছু তাঁকে বললেন, কিছু বললেন না। দুটোই স্বীকৃত কিরাআত, এখানে কোনোটিকেই ভুল বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Pressed to the End",
          "bn": "শেষ পর্যন্ত চেপে ধরা নয়"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi both carry a saying of al-Hasan on these words: \"No noble person has ever pressed a matter to its very end\" (our translation). He then cites the verse: he made part of it known and passed over part. This is al-Hasan's own remark, not a saying of the Prophet ﷺ, and it turns the verse into a measure of character. A person may have every fact, and every right to state it, and still stop early. Such stopping need not be weakness or forgetfulness. By al-Hasan's word, it is what noble people do.",
            "bn": "এ কথার প্রসঙ্গে বাগাভী ও কুরতুবী দুজনেই হাসানের একটি উক্তি এনেছেন: \"মহৎ কোনো মানুষ কখনো কোনো বিষয় একেবারে শেষ পর্যন্ত ঘাঁটেননি\" (আমাদের অনুবাদ)। এরপর তিনি আয়াতটি তুলে ধরেন: তিনি তার কিছুটা জানালেন, আর কিছুটা এড়িয়ে গেলেন। উক্তিটি হাসানের নিজের, নবী ﷺ-এর হাদীস নয়। তবে এতে আয়াতটি হয়ে ওঠে চরিত্র মাপার এক মাপকাঠি। কারও হাতে সব তথ্য থাকতে পারে, সব বলার হকও থাকতে পারে, তবু তিনি আগেই থেমে যেতে পারেন। এই থামা মানেই দুর্বলতা বা ভুলে যাওয়া নয়। হাসানের কথায়, মহৎ মানুষ এমনই করেন।"
          },
          {
            "en": "Consider, as a reflection of our own, what the Prophet ﷺ had in hand. The matter touched him personally. His information came from Allah, so there was no chance of a mistake in it. If anyone was entitled to say everything he knew, it was he, and he did not. Nor was he silent altogether: she was told that he knew. The matter was raised in part and then allowed to rest. 68:4 says of him that he is upon a great character, and the reflection there gathers what the commentators say of it. Here it can be watched in a single exchange at home.",
            "bn": "নবী ﷺ-এর হাতে কী ছিল, একবার ভাবুন। ভাবনাটা আমাদের নিজেদের। বিষয়টা তাঁর নিজের সঙ্গে জড়িত। খবর এসেছে আল্লাহর কাছ থেকে, তাতে ভুলের কোনো সুযোগ নেই। যা জানেন সব বলার হক যদি কারও থাকে, তবে তাঁরই ছিল। তবু তিনি বলেননি। আবার একেবারে চুপও থাকেননি, তাঁর স্ত্রীকে জানিয়েছেন যে তিনি জানেন। কথাটা উঠল, কিছুটা বলা হলো, তারপর সেখানেই থেমে গেল। ৬৮:৪ আয়াত তাঁর সম্পর্কে বলে, তিনি মহান চরিত্রের উপর আছেন। সে চরিত্র নিয়ে তাফসীরকারদের কথা আছে ওই আয়াতের আলোচনায়। এখানে ঘরের একটিমাত্র কথোপকথনেই তা চোখে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Told You This?",
          "bn": "কে জানাল আপনাকে?"
        },
        "p": [
          {
            "en": "Fa-lamma nabba'aha bihi qalat man anba'aka hadha: when he told her of it, she said, who told you this? It is a natural question. Ibn Zayd, in at-Tabari, says she did not doubt that her companion had told him about her, and al-Qurtubi says she supposed so. As-Sa'di words her surprise differently: who told you this news, which has not gone out from us? Either way she looks for a human source, as most of us would, since people are how news usually reaches us.",
            "bn": "ফালাম্মা নাব্বাআহা বিহী কালাত মান আম্বাআকা হাযা: নবী ﷺ যখন তাঁকে তা জানালেন, তিনি বললেন, এ কথা আপনাকে কে জানাল? খুব স্বাভাবিক প্রশ্ন। তাবারীর বর্ণনায় ইবন যায়দ বলেন, তাঁর সন্দেহই ছিল না যে সঙ্গিনীই তাঁর কথা জানিয়ে দিয়েছেন। কুরতুবী বলেন, তিনি তেমনটাই ধারণা করেছিলেন। সা'দী তাঁর বিস্ময়টা অন্যভাবে ফোটান: যে খবর আমাদের বাইরে যায়নি, তা আপনাকে কে জানাল? দুই ব্যাখ্যাতেই তিনি খুঁজছেন কোনো মানুষকে, আমরা অনেকেই যেমন খুঁজতাম। খবর তো সাধারণত মানুষের মাধ্যমেই আমাদের কাছে আসে।"
          },
          {
            "en": "Qala nabba'aniya-l-'alimu-l-khabir: he said, the All-Knowing, the All-Aware told me. The answer names no person. As we read it, it also does something quiet for the companion she had in mind: if Allah told him, nobody else needed to have done so. It is truthful, and it sets no person against another. Four verbs of telling run through the verse, all from the same root: she told, he told her, who told you, He told me. Al-Qurtubi notes that the two shapes used, nabba'a and anba'a, are two forms current among the Arabs. The last telling in the row is Allah's.",
            "bn": "কালা নাব্বাআনিয়াল আলীমুল খাবীর: তিনি বললেন, আমাকে জানিয়েছেন সর্বজ্ঞ, সব খবর যিনি রাখেন। উত্তরে কোনো মানুষের নাম নেই। আমাদের পাঠে, যে সঙ্গিনীর কথা তাঁর মনে এসেছিল, উত্তরটা নীরবে তাঁরও উপকার করে: আল্লাহ যদি জানিয়ে থাকেন, তবে আর কারও জানানোর দরকারই পড়ে না। কথাটা সত্য, আর তা একজনকে আরেকজনের বিরুদ্ধে দাঁড় করায় না। গোটা আয়াতে জানানোর ক্রিয়া এসেছে চারটি, সব একই ধাতু থেকে: তিনি জানালেন, নবী তাঁকে জানালেন, আপনাকে কে জানাল, আমাকে জানিয়েছেন আল্লাহ। কুরতুবী বলেন, এখানে ব্যবহৃত দুটি রূপ, নাব্বাআ ও আম্বাআ, দুটোই আরবদের ভাষায় চালু। সারির শেষ জানানোটি আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "From Whom Nothing Is Hidden",
          "bn": "যাঁর কাছে কিছুই গোপন নয়"
        },
        "p": [
          {
            "en": "At-Tabari unfolds the two names. Al-'Alim is the One Who knows the secrets of His servants and what their hearts keep. Al-Khabir is the One aware of their affairs, from Whom nothing is hidden. As-Sa'di ends his comment in the same place: He knows the secret and what is more hidden still, which is the wording of 20:7. More on al-Khabir can be found in the reflection on 67:14. Both names suit the scene. The verse is about a word whispered, passed on and brought to light, and it closes on the One to Whom it had never been a secret.",
            "bn": "নাম দুটি তাবারী খুলে বলেন। আল-আলীম তিনি, যিনি বান্দাদের গোপন কথা আর অন্তরে লুকিয়ে রাখা বিষয় জানেন। আল-খাবীর তিনি, যিনি তাদের সব ব্যাপারের খবর রাখেন, যাঁর কাছে কিছুই গোপন থাকে না। সা'দীর কথাও শেষ হয় একই জায়গায়: তিনি গোপন কথা জানেন, তার চেয়েও গোপন যা, তাও জানেন। এ ভাষা ২০:৭ আয়াতের। আল-খাবীর নামটি নিয়ে আরও কথা আছে ৬৭:১৪ আয়াতের আলোচনায়। দৃশ্যটির সঙ্গে দুটি নামই মানায়। আয়াতজুড়ে আছে ফিসফিস করে বলা একটি কথা, যা একজন থেকে আরেকজনে গেল, তারপর প্রকাশ পেল। আর আয়াত শেষ হলো তাঁর নামে, যাঁর কাছে তা কখনো গোপনই ছিল না।"
          },
          {
            "en": "The same two qualities stand side by side in three other verses, 4:35, 31:34 and 49:13, there without the definite article. The last of them touches our theme, though the link is our own. It says that the noblest of people in Allah's sight, akramakum, is the most mindful of Him, and then calls Him Knowing, Aware. The word shares a root with karim, the noble person of al-Hasan's saying. Who is truly noble is for Him to know. Nothing we repeat escapes Him, and nothing we quietly overlook for someone's sake escapes Him either.",
            "bn": "এ দুটি গুণ পাশাপাশি এসেছে আরও তিনটি আয়াতে: ৪:৩৫, ৩১:৩৪ ও ৪৯:১৩। সেখানে শব্দ দুটির আগে নির্দিষ্টতার আলিফ-লাম নেই। শেষেরটি আমাদের প্রসঙ্গ ছুঁয়ে যায়, তবে যোগসূত্রটা আমাদের নিজেদের। ৪৯:১৩ বলে, মানুষের মধ্যে আল্লাহর কাছে সবচেয়ে সম্মানিত, আকরামাকুম, তিনিই, যিনি সবচেয়ে বেশি তাকওয়া রাখেন। তারপর আয়াত আল্লাহকে বলে সর্বজ্ঞ, সব বিষয়ে অবহিত। হাসানের উক্তিতে মহৎ মানুষের জন্য যে কারীম শব্দটি আছে, তার ধাতুও একই। কে সত্যিই মহৎ, তা আল্লাহই জানেন। আমরা যা অন্যের কানে তুলি, তা তাঁর অগোচর নয়। কারও মুখ চেয়ে নীরবে যা ছেড়ে দিই, তাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Kept on Every Side",
          "bn": "সবার সম্মান অটুট রেখে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The wives of the Prophet ﷺ are the Mothers of the Believers (33:6), and this verse takes nothing away from that. It describes what it describes: a moment in his home, told so that believers may learn from it. It licenses no contempt for any of his wives, no gossip about his household, and no use of the verse against wives, against women in general, or against any living person. A reader who comes away thinking less of any of them has missed the conduct the commentators praise here, which is his restraint.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। নবী ﷺ-এর স্ত্রীগণ মু'মিনদের মা (৩৩:৬), আর এ আয়াত সেই মর্যাদা থেকে কিছুই কমায় না। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: তাঁর ঘরের একটি মুহূর্ত, যা বলা হয়েছে মু'মিনদের শেখার জন্য। তাঁর কোনো স্ত্রীর প্রতি অবজ্ঞা, তাঁর পরিবার নিয়ে কানাকানি, কিংবা স্ত্রীদের, সাধারণভাবে নারীদের বা জীবিত কোনো মানুষের বিরুদ্ধে আয়াতটির ব্যবহার, এর কোনোটিরই অনুমতি এখানে নেই। পড়া শেষে তাঁদের কাউকে যদি কারও চোখে ছোট লাগে, তবে আসল জিনিসটাই তার নজর এড়িয়ে গেছে। তাফসীরকারেরা এখানে যে আচরণের প্রশংসা করেন, তা হলো নবী ﷺ-এর সংযম।"
          },
          {
            "en": "Two things are left for the reader. A word given in confidence is a trust for whoever receives it, man or woman, however small it looks. And correction need not empty out everything we know: say enough to be honest, then let the rest pass. That has a limit, as we see it. What the Prophet ﷺ passed over here concerned himself. Overlooking a hurt done to us can be generosity; staying quiet while another is being harmed is a different matter, and this verse is no argument for it. Before the next hard conversation, we can ask how much of what we know the other person needs to hear.",
            "bn": "পাঠকের ভাগে থাকে দুটি জিনিস। বিশ্বাস করে বলা কথা আমানত। যাঁকে বলা হলো তিনি নারী হোন বা পুরুষ, বিষয়টা ছোট মনে হলেও, তা আমানতই থাকে। আর কাউকে শোধরাতে গিয়ে যা জানি সব উজাড় করে দিতে হয় না। সততার জন্য যতটুকু দরকার ততটুকু বলে বাকিটা ছেড়ে দেওয়া যায়। তবে আমাদের বুঝে এর একটা সীমা আছে। নবী ﷺ এখানে যা এড়িয়ে গেছেন, তা ছিল তাঁর নিজের ব্যাপার। নিজের পাওয়া কষ্ট উপেক্ষা করা উদারতা হতে পারে। কিন্তু অন্য কারও ক্ষতি হচ্ছে দেখেও চুপ থাকা আলাদা কথা, এ আয়াত তার পক্ষে কোনো দলিল নয়। পরের কঠিন আলাপটার আগে নিজেকে জিজ্ঞেস করা যায়: আমি যা জানি, তার কতটুকু শোনা এ মানুষটির সত্যিই দরকার?"
          }
        ]
      }
    ]
  },
  "66:4": {
    "sections": [
      {
        "h": {
          "en": "A Door Before the Verdict",
          "bn": "রায়ের আগে খোলা দরজা"
        },
        "p": [
          {
            "en": "In tatuba ila-llahi fa-qad saghat qulubukuma: if you two turn in repentance to Allah, for your hearts have leaned. The verb is dual, and the commentators agree on whom it addresses. Al-Qurtubi and al-Baghawi name 'A'ishah and Hafsah (RA); the Muyassar writes the two names into its paraphrase; as-Sa'di calls them the two noble wives of the Prophet ﷺ. At-Tabari, on the next clause, identifies them as the wife to whom the Prophet ﷺ confided his word and the wife to whom she disclosed it.",
            "bn": "ইন তাতূবা ইলাল্লাহি ফাকাদ সাগাত কুলূবুকুমা: তোমরা দুজন যদি আল্লাহর কাছে তওবা কর, কেননা তোমাদের অন্তর ঝুঁকে পড়েছে। ক্রিয়াটি দ্বিবচন। কাদের ডাকা হচ্ছে, তা নিয়ে মুফাসসিরদের মধ্যে কোনো দ্বিমত নেই। কুরতুবী ও বাগাভী আয়েশা ও হাফসা (রাঃ)-এর নাম বলেন। মুয়াসসার তার সরল ব্যাখ্যার ভেতরেই নাম দুটি বসিয়ে দেয়। সা'দী তাঁদের বলেন নবী ﷺ-এর দুই সম্মানিত স্ত্রী। তাবারী পরের অংশের আলোচনায় পরিচয়টা দেন এভাবে: একজন সেই স্ত্রী, যাঁকে নবী ﷺ গোপনে একটা কথা বলেছিলেন, আর অন্যজন সেই স্ত্রী, যাঁকে প্রথমজন কথাটা জানিয়ে দিয়েছিলেন।"
          },
          {
            "en": "Al-Qurtubi points out a feature of the grammar that shapes the reading. Fa-qad saghat qulubukuma is not the answer to the condition, because the leaning had already taken place; the answer is left unsaid since it is understood: if you turn, it will be better for you, for your hearts have leaned. He also explains the plural qulub, hearts, for two people: when Arabs mention one thing belonging to each of two owners, they put it in the plural, since nothing is confused by it. As-Sa'di states the order plainly: Allah offered them repentance, and reproached them.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটা দিক দেখান, যা অর্থ বোঝার পথ ঠিক করে দেয়। ফাকাদ সাগাত কুলূবুকুমা শর্তের জবাব নয়, কারণ অন্তরের ঝুঁকে পড়া আগেই ঘটে গিয়েছিল। জবাবটা উহ্য রাখা হয়েছে, কেননা তা বোঝাই যায়: তোমরা ফিরে এলে সেটাই তোমাদের জন্য ভালো, অন্তর তো ঝুঁকেই পড়েছে। দুজনের জন্য বহুবচন কুলূব কেন এল, সেটাও তিনি বুঝিয়ে দেন। দুজন মানুষের প্রত্যেকের একটি করে জিনিসের কথা বলতে গেলে আরবরা বহুবচন আনে, কারণ তাতে কোনো গোলমাল হয় না। সা'দী ক্রমটা সোজা কথায় বলেন: আল্লাহ তাঁদের সামনে তওবার সুযোগ রাখলেন, আর সেই সঙ্গে তাঁদের তিরস্কার করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Held for a Year",
          "bn": "এক বছর আটকে রাখা প্রশ্ন"
        },
        "p": [
          {
            "en": "How the two came to be named is itself a lesson in seeking knowledge. In Muslim's Sahih (1479b), Ibn 'Abbas (RA) says he wanted to ask 'Umar (RA) about a verse and waited a whole year, held back by awe of him, until 'Umar went out for Hajj. On the way back 'Umar stepped aside to an arak tree; Ibn 'Abbas waited for him, then walked with him and asked. In the version at-Tabari and al-Baghawi carry through az-Zuhri, he poured water over 'Umar's hands for his wudu' and asked at that moment.",
            "bn": "দুজনের নাম কীভাবে জানা গেল, সে ঘটনাটাই ইলম শেখার এক শিক্ষা। মুসলিম তাঁর সহীহ গ্রন্থে (১৪৭৯b) ইবন আব্বাস (রাঃ)-এর কথা এনেছেন। একটা আয়াত নিয়ে তিনি উমর (রাঃ)-কে জিজ্ঞেস করতে চাইছিলেন, কিন্তু তাঁর প্রতি সমীহের কারণে পুরো এক বছর পারেননি। শেষে উমর হজে বের হলেন, তিনিও সঙ্গী হলেন। ফেরার পথে উমর প্রয়োজন সারতে একটা আরাক গাছের দিকে সরে গেলেন। ইবন আব্বাস অপেক্ষা করলেন, তারপর পাশাপাশি হাঁটতে হাঁটতে প্রশ্নটা করলেন। যুহরীর সূত্রে তাবারী ও বাগাভী যে বর্ণনা আনেন, তাতে তিনি উমরের হাতে অজুর পানি ঢালছিলেন, আর ঠিক তখনই জিজ্ঞেস করেন।"
          },
          {
            "en": "A short wording in al-Bukhari (4914) reads: \"Narrated Ibn `Abbas: I intended to ask `Umar so I said, \"Who were those two ladies who tried to back each other against the Prophet?\" I hardly finished my speech when he said, They were `Aisha and Hafsa.\"\" Al-Bukhari placed it in his Sahih, which is his own judgement of it, and adds no other grading. Ibn Kathir says the long account was recorded by al-Bukhari, Muslim, at-Tirmidhi and an-Nasa'i through az-Zuhri, and al-Baghawi brings it through al-Bukhari's own chain.",
            "bn": "বুখারীর একটি সংক্ষিপ্ত বর্ণনা (৪৯১৪) এরকম: \"ইবন আব্বাস বলেন: আমি উমরকে জিজ্ঞেস করতে চাইলাম। বললাম, নবীর বিরুদ্ধে যে দুই নারী একে অপরকে সহযোগিতা করেছিলেন, তাঁরা কারা? আমার কথা শেষ হতে না হতেই তিনি বললেন: আয়েশা ও হাফসা।\" বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন, সেটাই তাঁর নিজের বিচার। আলাদা কোনো মান তিনি উল্লেখ করেননি। ইবন কাসীর জানান, দীর্ঘ বর্ণনাটি যুহরীর সূত্রে বুখারী, মুসলিম, তিরমিযী ও নাসাঈ সংকলন করেছেন। বাগাভী এটি এনেছেন বুখারীর নিজস্ব সনদে।"
          },
          {
            "en": "At-Tabari keeps az-Zuhri's aside: 'Umar disliked the question, by Allah, yet he did not conceal the answer. In Muslim's wording, when Ibn 'Abbas confessed his year of hesitation, 'Umar told him not to do that: if you think I have any knowledge, ask me, and if I know it I will tell you. Two kinds of conduct meet here. A student held back out of respect, and a teacher answered, without hiding anything, a hard question that touched his own daughter Hafsah.",
            "bn": "তাবারী যুহরীর একটা মন্তব্য রেখে দিয়েছেন: আল্লাহর কসম, প্রশ্নটা উমরের ভালো লাগেনি, তবু তিনি উত্তর গোপন করেননি। মুসলিমের বর্ণনায় ইবন আব্বাস যখন স্বীকার করলেন যে এক বছর ধরে সাহস পাননি, উমর বললেন: এমন কোরো না। আমার কাছে কোনো জ্ঞান আছে মনে হলে জিজ্ঞেস করবে, জানা থাকলে বলে দেব। এখানে দুই রকম আদব পাশাপাশি দেখা যায়। ছাত্র সম্মান করে চুপ ছিলেন। আর শিক্ষক এমন এক কঠিন প্রশ্নের জবাব কিছু না লুকিয়ে দিলেন, যা তাঁর নিজের মেয়ে হাফসাকে ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaned, Swerved, Sinned",
          "bn": "হেলে পড়া, সরে যাওয়া, গুনাহ"
        },
        "p": [
          {
            "en": "Saghat is a verb of leaning or tilting. Qatada, in at-Tabari, glosses it as your hearts have inclined; ad-Dahhak and Sufyan say they have swerved, zaghat. A report at-Tabari carries from Ibn 'Abbas goes further: your hearts have sinned. Al-Qurtubi joins two senses, swerved and inclined away from what is right, and al-Baghawi adds that the two had thereby made repentance due upon themselves. Ma'arif al-Qur'an says the same in its own words: their hearts had deviated, and this was a sin for which repentance was necessary.",
            "bn": "সাগাত মানে হেলে পড়া, এক দিকে ঝুঁকে যাওয়া। তাবারীর বর্ণনায় কাতাদা এর অর্থ করেন: তোমাদের অন্তর ঝুঁকে গেছে। দাহহাক ও সুফিয়ান বলেন, যাগাত, অর্থাৎ সরে গেছে। ইবন আব্বাস থেকে তাবারী যে বর্ণনা আনেন, তা আরও এক ধাপ এগিয়ে বলে: তোমাদের অন্তর গুনাহ করেছে। কুরতুবী দুটি অর্থ একসঙ্গে রাখেন: হক থেকে সরে গেছে, অন্য দিকে হেলে পড়েছে। বাগাভী যোগ করেন, এর ফলে তাঁদের উপর তওবা জরুরি হয়ে গিয়েছিল। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে: তাঁদের অন্তর বিচ্যুত হয়েছিল, আর এটা এমন গুনাহ, যার জন্য তওবা দরকার ছিল।"
          },
          {
            "en": "Mujahid, in a report at-Tabari carries, admits how lightly he had first taken the phrase. We used to think fa-qad saghat qulubukuma a small matter, he says, until I heard the reading of Ibn Mas'ud: in tatuba ila-llahi fa-qad zaghat qulubukuma. The harder verb in that reading made him see the weight of the softer one. Al-Qurtubi records one more view under the words it is said: that the hearts had leaned towards repentance.",
            "bn": "তাবারীর আনা এক বর্ণনায় মুজাহিদ স্বীকার করেন, শুরুতে তিনি কথাটাকে হালকাভাবে নিয়েছিলেন। তিনি বলেন, আমরা ফাকাদ সাগাত কুলূবুকুমাকে সামান্য ব্যাপার ভাবতাম। তারপর ইবন মাসউদের কিরাআত শুনলাম: ইন তাতূবা ইলাল্লাহি ফাকাদ যাগাত কুলূবুকুমা। সেই কিরাআতের কড়া শব্দটা শুনে তিনি নরম শব্দটার ভার বুঝতে পারলেন। কুরতুবী 'বলা হয়' বলে আরও একটি মত রাখেন: অন্তর হেলে পড়েছিল তওবার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Towards What the Hearts Tilted",
          "bn": "অন্তর কোন দিকে হেলেছিল"
        },
        "p": [
          {
            "en": "The commentators differ on what the hearts leaned towards, and each answer follows the account of the surah's opening that he favours, which the reflection on 66:1 already sets out. At-Tabari says they came to love what the Prophet ﷺ disliked: his keeping away from his slave-woman and forbidding her to himself, or his forbidding himself some lawful thing on Hafsah's account. Ibn Zayd, in at-Tabari, puts it as their being pleased that he would keep away from her. Al-Qurtubi names both the slave-woman and the honey.",
            "bn": "অন্তর ঠিক কোন দিকে ঝুঁকেছিল, তা নিয়ে মুফাসসিরদের মত আলাদা। সূরার শুরুর ঘটনা নিয়ে যিনি যে বর্ণনাকে অগ্রাধিকার দেন, তাঁর উত্তরও সেদিকেই যায়। ৬৬:১ আয়াতের আলোচনায় সে কাহিনি আগেই বলা হয়েছে। তাবারী বলেন, নবী ﷺ যা অপছন্দ করতেন, তাঁরা তা পছন্দ করে ফেলেছিলেন: তাঁর দাসীর কাছ থেকে দূরে থাকা আর তাকে নিজের জন্য হারাম করা, অথবা হাফসার কারণে কোনো হালাল জিনিস নিজের উপর হারাম করা। তাবারীর বর্ণনায় ইবন যায়দ বলেন, তিনি দাসীর কাছ থেকে দূরে থাকবেন, এতে তাঁরা খুশি হয়েছিলেন। কুরতুবী দাসী ও মধু দুটোরই উল্লেখ করেন।"
          },
          {
            "en": "The Muyassar names a different object: the disclosing of his secret, which 66:3 relates. As-Sa'di reads it as a matter of conduct. Their hearts had leaned away from what befitted them: scrupulousness and courtesy towards the Messenger ﷺ, respect for him, and not making things hard for him. Ma'arif al-Qur'an adds that what they did stemmed from their love for him, but that in consulting each other they took a way that hurt him. The verse itself names no object at all. It names only the leaning, and leaves the door of return open.",
            "bn": "মুয়াসসার অন্য একটা বিষয়ের কথা বলে: নবী ﷺ-এর গোপন কথা ফাঁস করে দেওয়া, যার বিবরণ আছে ৬৬:৩ আয়াতে। সা'দী বিষয়টাকে দেখেন আচরণের দিক থেকে। তাঁদের যা শোভা পায়, অন্তর সেখান থেকে সরে গিয়েছিল: রাসূল ﷺ-এর ব্যাপারে সাবধানতা ও আদব, তাঁর প্রতি সম্মান, আর তাঁকে কষ্টে না ফেলা। মাআরিফুল কুরআন যোগ করে, তাঁরা যা করেছিলেন তার মূলে ছিল নবী ﷺ-এর প্রতি ভালোবাসা। কিন্তু দুজনে পরামর্শ করে এমন পথ নিয়েছিলেন, যা তাঁকে কষ্ট দিয়েছিল। আয়াত নিজে কোনো বিষয়ের নাম নেয় না। শুধু ঝোঁকের কথা বলে, আর ফেরার দরজা খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Two Join Against Him",
          "bn": "দুজনে যদি জোট বাঁধেন"
        },
        "p": [
          {
            "en": "Wa-in tazahara 'alayhi: and if you two back each other against him. Al-Baghawi records two readings: the people of Kufa read the za' light, and the others read it doubled. Ad-Dahhak, in at-Tabari, explains the backing as cooperating in disobeying the Prophet ﷺ and hurting him, and al-Qurtubi gives the same pair, disobedience and hurt. As-Sa'di reads it as helping each other in what weighs on him, with the matter continuing from them. The Muyassar puts it as cooperating against him in what grieves him.",
            "bn": "ওয়া ইন তাযাহারা আলাইহি: আর তোমরা দুজন যদি তাঁর বিরুদ্ধে একে অপরকে সাহায্য কর। বাগাভী দুটি কিরাআতের কথা লেখেন: কুফার কারীরা ظ হরফটি তাশদীদ ছাড়া হালকা করে পড়েন, অন্যরা পড়েন তাশদীদসহ। তাবারীর বর্ণনায় দাহহাক এই সহযোগিতার ব্যাখ্যা দেন নবী ﷺ-এর নাফরমানি আর তাঁকে কষ্ট দেওয়ায় একজোট হওয়া হিসেবে। কুরতুবীও একই জোড়া কথা বলেন: নাফরমানি ও কষ্ট দেওয়া। সা'দী পড়েন এভাবে: যা তাঁর কাছে ভারী লাগে তাতে পরস্পরকে সাহায্য করা, আর সেটা চলতে থাকা। মুয়াসসারের ভাষায়, যা তাঁকে কষ্ট দেয় তাতে তাঁর বিরুদ্ধে সহযোগিতা।"
          },
          {
            "en": "Fa-inna-llaha huwa mawlahu: then Allah, He is his protector. At-Tabari glosses mawla as his ally and helper, and al-Qurtubi draws the consequence: their backing each other would not harm him. Muslim records in his Sahih (1479a), from Ibn 'Abbas, a long account from 'Umar (RA). During the days the Prophet ﷺ kept apart from his wives, 'Umar went up to him and saw anger in his face. He said to him that if he had divorced them, Allah was with him, and His angels, Jibril and Mika'il, and 'Umar, Abu Bakr and the believers.",
            "bn": "ফাইন্নাল্লাহা হুওয়া মাওলাহু: তবে আল্লাহ, তিনিই তাঁর অভিভাবক। তাবারী মাওলার অর্থ করেন বন্ধু ও সাহায্যকারী। কুরতুবী এর ফলটা বলে দেন: তাঁদের একজোট হওয়া তাঁর কোনো ক্ষতি করতে পারত না। মুসলিম তাঁর সহীহ গ্রন্থে (১৪৭৯a) ইবন আব্বাসের সূত্রে উমর (রাঃ)-এর একটি দীর্ঘ বর্ণনা এনেছেন। নবী ﷺ যখন কিছুদিন স্ত্রীদের থেকে আলাদা ছিলেন, উমর তাঁর কাছে গিয়ে চেহারায় রাগের ছাপ দেখলেন। তিনি বললেন, আপনি যদি তাঁদের তালাক দিয়ে থাকেন, তবে আল্লাহ আপনার সঙ্গে আছেন, তাঁর ফেরেশতারা, জিবরীল ও মীকাঈল আছেন, আর আমি, আবু বকর ও মু'মিনরা আপনার সঙ্গে আছি।"
          },
          {
            "en": "'Umar adds that seldom did he say anything, praising Allah, without hoping that Allah would confirm his words; and the verse of choice came down, 66:5, and with it this verse. Muslim placed the account in his Sahih and adds no grading of his own. Al-Qurtubi also records a view that the backing concerned pressing the Prophet ﷺ for maintenance, with a report from Jabir in Muslim; that report belongs to the verses of choice in al-Ahzab and is only pointed to here.",
            "bn": "উমর আরও বলেন, আল্লাহর প্রশংসা করে বলছি, আমি খুব কমই এমন কোনো কথা বলেছি, যার বেলায় আশা করিনি যে আল্লাহ আমার কথার সত্যতা জানিয়ে দেবেন। তখনই ইখতিয়ারের আয়াত, ৬৬:৫, নাযিল হলো, আর তার সঙ্গে এই আয়াত। মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি। কুরতুবী আরও একটি মত উল্লেখ করেন: এই জোট ছিল নবী ﷺ-এর কাছে খোরপোশ বাড়ানোর দাবিতে। সঙ্গে মুসলিম থেকে জাবিরের একটি বর্ণনা দেন। সে বর্ণনা সূরা আহযাবের ইখতিয়ারের আয়াতগুলোর সঙ্গে যুক্ত, এখানে শুধু ইঙ্গিত করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Righteous Believers Are",
          "bn": "নেককার মু'মিন কারা"
        },
        "p": [
          {
            "en": "Wa-jibrilu wa-salihu-l-mu'minin: and Jibril, and the righteous of the believers. Who the righteous are is the verse's widest disagreement. Many named Abu Bakr and 'Umar (RA): Mujahid and ad-Dahhak in at-Tabari, and 'Ikrimah and Sa'id ibn Jubayr in al-Qurtubi, who gives the reason that they were the fathers of 'A'ishah and Hafsah and had been a help to him in the matter. Al-Baghawi relays the same from Ibn Mas'ud and Ubayy ibn Ka'b. Ibn Kathir gives it too, adding that al-Hasan al-Basri included 'Uthman, and Layth ibn Abi Sulaym reported from Mujahid that 'Ali ibn Abi Talib is included.",
            "bn": "ওয়া জিবরীলু ওয়া সালিহুল মু'মিনীন: আর জিবরীল ও নেককার মু'মিনরা। নেককার মু'মিন কারা, এ নিয়েই আয়াতটির সবচেয়ে বড় মতভেদ। অনেকে বলেছেন আবু বকর ও উমর (রাঃ)। তাবারীতে মুজাহিদ ও দাহহাক, কুরতুবীতে ইকরিমা ও সাঈদ ইবন জুবাইর এই মত দেন। কুরতুবী কারণও বলেন: তাঁরা দুজন ছিলেন আয়েশা ও হাফসার পিতা, আর এ ব্যাপারে নবী ﷺ-এর সাহায্যকারী ছিলেন। বাগাভী একই কথা ইবন মাসউদ ও উবাই ইবন কা'ব থেকে বর্ণনা করেন। ইবন কাসীরও এ মত আনেন, সঙ্গে জানান যে হাসান বসরী এর সঙ্গে উসমানকে যোগ করেছেন, আর লাইস ইবন আবী সুলাইম মুজাহিদ থেকে বর্ণনা করেছেন যে আলী ইবন আবী তালিবও এর অন্তর্ভুক্ত।"
          },
          {
            "en": "Others narrowed or widened the phrase. Al-Qurtubi has Abu Bakr alone from al-Musayyab ibn Sharik, and 'Umar alone from Sa'id ibn Jubayr, so two answers reach us from Sa'id. He also gives 'Ali (RA) alone, under the words it is said. For Qatada and Sufyan in at-Tabari, joined in al-Qurtubi by al-'Ala' ibn Ziyad, they are the prophets. Ibn Zayd, in al-Qurtubi, says they are the angels; as-Suddi says the Companions of Muhammad ﷺ; and al-Kalbi, in al-Baghawi, says the sincere believers who are not hypocrites.",
            "bn": "কেউ পরিধি ছোট করেছেন, কেউ বড়। কুরতুবী মুসাইয়্যাব ইবন শারীক থেকে শুধু আবু বকরের নাম আনেন, আর সাঈদ ইবন জুবাইর থেকে শুধু উমরের নাম। ফলে সাঈদ থেকে দুই রকম উত্তর পাওয়া যায়। 'বলা হয়' বলে তিনি শুধু আলী (রাঃ)-এর মতটিও উল্লেখ করেন। তাবারীতে কাতাদা ও সুফিয়ানের মতে, আর কুরতুবীতে তাঁদের সঙ্গে আলা ইবন যিয়াদের মতে, এরা হলেন নবীগণ। কুরতুবীর বর্ণনায় ইবন যায়দ বলেন, এরা ফেরেশতা। সুদ্দীর মতে মুহাম্মাদ ﷺ-এর সাহাবীগণ। আর বাগাভীর বর্ণনায় কালবী বলেন, এরা সেই খাঁটি মু'মিন, যারা মুনাফিক নয়।"
          },
          {
            "en": "At-Tabari weighs these and gives his own choice. Salih al-mu'minin is singular in form and plural in sense, like al-insan in 103:2, or like a man saying, let none recite to you except the reciter of the Qur'an, which permits every reciter. So it means the best of the believers as a whole. Al-Qurtubi also relays two reports traced to the Prophet ﷺ on who is meant, one through Shaqiq from 'Abdullah and one from Asma' bint 'Umays; he gives no collection or grading for either, so nothing here rests on them. The disagreement stands as the commentators left it.",
            "bn": "তাবারী এসব মত যাচাই করে নিজের পছন্দের কথা বলেন। সালিহুল মু'মিনীন শব্দে একবচন, অর্থে বহুবচন। যেমন ১০৩:২ আয়াতে আল-ইনসান। কিংবা কেউ যদি বলে, কুরআনের কারী ছাড়া আর কেউ যেন তোমাকে না পড়ায়, তাহলে প্রত্যেক কারীরই অনুমতি থাকে। তাই এর অর্থ মু'মিনদের মধ্যে যাঁরা উত্তম, তাঁরা সবাই। কুরতুবী আরও দুটি বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো এবং কে উদ্দেশ্য সে বিষয়ে: একটি শাকীকের সূত্রে আবদুল্লাহ থেকে, অন্যটি আসমা বিনতে উমাইস থেকে। কোনোটির সংকলন বা মান তিনি জানান না, তাই এখানে কোনো কথা সেগুলোর উপর দাঁড় করানো হয়নি। মতভেদটা মুফাসসিররা যেভাবে রেখে গেছেন, সেভাবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "And the Angels Thereafter",
          "bn": "এরপর ফেরেশতারাও সহায়"
        },
        "p": [
          {
            "en": "Wa-l-mala'ikatu ba'da dhalika zahir: and the angels, after that, are his support. Zahir is singular, and at-Tabari says it carries a plural sense here; had it come in plural form it would have been zuhara'. Al-Baghawi calls it a singular that stands for the plural, like rafiqa in 4:69, and al-Qurtubi gives the same parallel, quoting Abu 'Ali that this pattern can come for many. After that, says Muqatil in al-Baghawi, means after Allah, Jibril and the righteous believers.",
            "bn": "ওয়াল মালাইকাতু বা'দা যালিকা যাহীর: আর এরপর ফেরেশতারাও তাঁর সহায়। যাহীর শব্দটি একবচন। তাবারী বলেন, এখানে এর অর্থ বহুবচনের। বহুবচনের রূপে এলে বলা হতো যুহারা। বাগাভী একে এমন একবচন বলেন, যা বহুবচনের কাজ করে, যেমন ৪:৬৯ আয়াতে রাফীকা। কুরতুবীও একই উদাহরণ দেন এবং আবু আলীর কথা উদ্ধৃত করেন যে এই ওজন অনেকের অর্থেও আসে। বাগাভীর বর্ণনায় মুকাতিল বলেন, 'এরপর' মানে আল্লাহ, জিবরীল ও নেককার মু'মিনদের পরে।"
          },
          {
            "en": "Al-Qurtubi also sets out where a reciter may pause, since the sentence can be parsed in three ways. Jibril may be joined to mawlahu, so the pause falls after Jibril, and the righteous and the angels together are the support. Or Jibril may begin a new sentence, the pause falling after mawlahu, with zahir as the predicate of all that follows. Or Jibril and the righteous may both be joined to mawlahu, the pause falling after al-mu'minin, and the angels then form a sentence of their own.",
            "bn": "কুরতুবী এটাও দেখান, পাঠক কোথায় থামতে পারেন, কারণ বাক্যটিকে বিশ্লেষণ করার তিনটি পথ আছে। এক, জিবরীলকে মাওলাহুর সঙ্গে যুক্ত ধরা যায়। তখন থামতে হবে জিবরীলের পরে, আর নেককার মু'মিন ও ফেরেশতারা মিলে সহায়। দুই, জিবরীল থেকে নতুন বাক্য শুরু ধরা যায়। তখন থামা হবে মাওলাহুর পরে, আর পরের সবার বিধেয় হবে যাহীর। তিন, জিবরীল ও নেককার মু'মিন দুটোই মাওলাহুর সঙ্গে যুক্ত। তখন থামা হবে আল-মু'মিনীনের পরে, আর ফেরেশতাদের নিয়ে আলাদা বাক্য।"
          },
          {
            "en": "At-Tabari keeps a remark of Ibn Zayd on the order: here the righteous believers are named before the angels. As-Sa'di draws the meaning together. All of these are the Messenger's helpers, and whoever has such helpers is the one granted victory, while anyone who sets himself against him is forsaken. He calls this the greatest merit and honour for the master of the messengers ﷺ: that the Creator made Himself, and the choicest of His creation, helpers of this noble Messenger.",
            "bn": "তাবারী ক্রম নিয়ে ইবন যায়দের একটা মন্তব্য রেখেছেন: এখানে ফেরেশতাদের আগে নেককার মু'মিনদের নাম এসেছে। সা'দী পুরো অর্থটা গুছিয়ে বলেন। এঁরা সবাই রাসূলের সাহায্যকারী। যার সাহায্যকারী এঁরা, বিজয় তারই, আর যে তার বিরোধিতা করে, সে পরাজিত ও সাহায্যহীন। তিনি বলেন, এটি সাইয়্যিদুল মুরসালীন ﷺ-এর সবচেয়ে বড় মর্যাদা ও সম্মান: স্রষ্টা নিজেকে এবং তাঁর সৃষ্টির বাছাই করা বান্দাদের এই মহান রাসূলের সাহায্যকারী বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuke Spoken With Honour",
          "bn": "সম্মান রেখেই তিরস্কার"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The two addressed are Mothers of the Believers, and the reproach is Allah's own, in His Book. The verse describes what the text describes: it calls two of the Prophet's ﷺ wives to repentance and tells them where his support lies. It licenses no contempt for either of them or for any of his wives, no gossip about his home, and no use of the verse as a charge against wives or women in general, or against any living person. As-Sa'di, even while explaining the rebuke, calls them the two noble wives.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। যাঁদের সম্বোধন করা হয়েছে, তাঁরা উম্মুল মু'মিনীন, মু'মিনদের মা। আর তিরস্কারটা আল্লাহর নিজের, তাঁর কিতাবে। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: নবী ﷺ-এর দুই স্ত্রীকে তওবার ডাক দেয়, আর জানিয়ে দেয় তাঁর সহায় কারা। তাঁদের কারও প্রতি বা নবী ﷺ-এর কোনো স্ত্রীর প্রতি অবজ্ঞা, তাঁর ঘর নিয়ে কানাকানি, কিংবা সাধারণভাবে স্ত্রী বা নারীদের বিরুদ্ধে অভিযোগ হিসেবে আয়াতটি ব্যবহার, এর কোনোটিরই অনুমতি নেই। জীবিত কোনো মানুষের বিরুদ্ধেও নয়। তিরস্কার ব্যাখ্যা করতে গিয়েও সা'দী তাঁদের বলেন দুই সম্মানিত স্ত্রী।"
          },
          {
            "en": "The verse teaches by its order as well. The offer of return comes first, and only then the reminder of who stands with him. The address goes on in 66:5 to all his wives, and 66:8 opens the same door to every believer: turn to Allah with sincere repentance. A reader whose heart has leaned, towards a preference, a grievance, or a quiet alliance against someone owed better, can hear the first words of this verse as spoken to that leaning.",
            "bn": "আয়াতটি তার ক্রম দিয়েও শেখায়। প্রথমে ফিরে আসার প্রস্তাব, তারপর মনে করিয়ে দেওয়া যে নবী ﷺ-এর পাশে কারা আছেন। ৬৬:৫ আয়াতে সম্বোধন যায় তাঁর সব স্ত্রীর দিকে। আর ৬৬:৮ আয়াত একই দরজা খুলে দেয় প্রত্যেক মু'মিনের জন্য: আল্লাহর কাছে খাঁটি তওবা কর। কারও অন্তর যদি হেলে থাকে, কোনো পছন্দের দিকে, কোনো ক্ষোভের দিকে, কিংবা যার প্রাপ্য আরও ভালো আচরণ, তার বিরুদ্ধে চুপচাপ কোনো জোটের দিকে, তবে আয়াতের প্রথম কথাগুলো সে নিজের সেই ঝোঁকের প্রতি বলা হিসেবে শুনতে পারে।"
          }
        ]
      }
    ]
  },
  "66:5": {
    "sections": [
      {
        "h": {
          "en": "From Two Wives to All",
          "bn": "দুজন থেকে সবার দিকে"
        },
        "p": [
          {
            "en": "'Asa rabbuhu in tallaqakunna an yubdilahu azwajan khayran minkunna: perhaps his Lord, if he divorced you all, would give him in your place wives better than you. In 66:4 the address was to two. Here the pronoun is plural, and at-Tabari spells out who is meant: O company of the wives of Muhammad ﷺ. As-Sa'di hears the warning as still meant for the two noble wives. Allah now puts before them, he says, a state that is hard on women in the extreme, and that state is divorce.",
            "bn": "আসা রাব্বুহু ইন তাল্লাকাকুন্না আন ইয়ুবদিলাহু আযওয়াজান খাইরাম মিনকুন্না: তিনি যদি তোমাদের সবাইকে তালাক দেন, তবে সম্ভবত তাঁর রব তোমাদের বদলে তাঁকে দেবেন তোমাদের চেয়ে উত্তম স্ত্রী। ৬৬:৪ আয়াতে কথা ছিল দুজনের সঙ্গে। এখানে সর্বনামটি বহুবচন, আর তাবারী খুলে বলেন কারা উদ্দেশ্য: হে মুহাম্মাদ ﷺ-এর স্ত্রীগণ। সা'দীর মতে সতর্কবাণীটি তখনো সেই দুই সম্মানিত স্ত্রীর জন্যই। তিনি বলেন, আল্লাহ এবার তাঁদের সামনে এমন এক অবস্থা তুলে ধরলেন, যা নারীদের জন্য চরম কষ্টের। সেটা হলো তালাক।"
          },
          {
            "en": "The reflections on 66:1, 66:3 and 66:4 tell the occasion. With the words it is said, at-Tabari gives the purpose: a warning from Allah to the Prophet's ﷺ wives when they had joined together in jealousy over him. As-Sa'di draws the sense out: had he parted from them, matters would not have become narrow for him, for he was not dependent on them.",
            "bn": "প্রেক্ষাপটের কথা এসেছে ৬৬:১, ৬৬:৩ ও ৬৬:৪ আয়াতের আলোচনায়। 'বলা হয়' বলে তাবারী উদ্দেশ্যটা জানান: নবী ﷺ-এর স্ত্রীগণ যখন তাঁকে ঘিরে ঈর্ষায় একজোট হয়েছিলেন, তখন আল্লাহর পক্ষ থেকে এ ছিল তাঁদের প্রতি সতর্কবাণী। সা'দী অর্থটা খুলে দেন: তাঁদের ছেড়ে দিলেও নবী ﷺ-এর জন্য পথ সংকীর্ণ হয়ে যেত না, কারণ তিনি তাঁদের উপর নির্ভরশীল ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Umar Had Said It First",
          "bn": "কথাটা আগে বলেছিলেন উমর"
        },
        "p": [
          {
            "en": "Al-Bukhari (4916) records, through Anas: \"Narrated `Umar: The wives of the Prophet (ﷺ) out of their jealousy, backed each other against the Prophet, so I said to them, \"It may be, if he divorced you all, that Allah will give him, instead of you wives better than you.\" So this Verse was revealed.\" Al-Bukhari adds no separate grading. In the Arabic the jealousy is 'alayhi, over him; the abridged English of Ibn Kathir has jealous for his affection. Al-Qurtubi says the verse came down upon 'Umar's (RA) tongue.",
            "bn": "আনাসের সূত্রে বুখারী (৪৯১৬) এনেছেন: \"উমর বলেন: নবী ﷺ-এর স্ত্রীগণ ঈর্ষার কারণে নবীর বিপক্ষে একে অপরের সহায় হলেন। তাই আমি তাঁদের বললাম, 'তিনি যদি তোমাদের সবাইকে তালাক দেন, তবে হতে পারে আল্লাহ তোমাদের বদলে তাঁকে তোমাদের চেয়ে উত্তম স্ত্রী দেবেন।' তখন এ আয়াত নাযিল হলো।\" বুখারী আলাদা কোনো মান উল্লেখ করেননি। আরবিতে আছে আলাইহি, অর্থাৎ ঈর্ষাটা ছিল তাঁকে ঘিরে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, তাঁর ভালোবাসা পাওয়ার ঈর্ষা। কুরতুবী বলেন, আয়াতটি নাযিল হয়েছে উমর (রাঃ)-এর মুখের কথা অনুযায়ী।"
          },
          {
            "en": "A longer narration in al-Bukhari (4483) lists this among three matters in which 'Umar's words and the revelation met. 'Umar had heard that the Prophet ﷺ had reproached some of his wives, so he went in to them and warned them in much the same words. Then one of them answered him. Did the Messenger of Allah ﷺ not have what he needed to counsel his own wives, she asked, that 'Umar should be counselling them? In at-Tabari's versions 'Umar says that he held back, and that Allah then sent down this verse.",
            "bn": "বুখারীর আরেকটি দীর্ঘ বর্ণনা (৪৪৮৩) তিনটি বিষয়ের কথা বলে, যেখানে উমরের কথা আর ওহি মিলে গিয়েছিল। এ আয়াত তার একটি। উমর শুনেছিলেন, নবী ﷺ তাঁর কোনো কোনো স্ত্রীকে তিরস্কার করেছেন। তিনি তাঁদের কাছে গিয়ে প্রায় একই ভাষায় সতর্ক করলেন। তখন একজন জবাব দিলেন। তিনি জানতে চাইলেন, নিজের স্ত্রীদের উপদেশ দেওয়ার মতো কিছু কি রাসূলুল্লাহ ﷺ-এর কাছে নেই যে উমরকে উপদেশ দিতে হবে? তাবারীর বর্ণনাগুলোতে উমর বলেন, এরপর তিনি থেমে গেলেন, আর আল্লাহ এ আয়াত নাযিল করলেন।"
          },
          {
            "en": "Who was she? In one of at-Tabari's chains a narrator says he thinks it was Zaynab. Ibn Kathir says it was Umm Salama and refers to al-Bukhari, where a long account (4913) has Umm Salama (RA) tell 'Umar that he enters into everything, even what is between the Messenger of Allah ﷺ and his wives; and 'Umar admits that her words took away some of his anger. The reports that honour 'Umar also keep her reply. Her answer leads back to the Prophet ﷺ: the counsel of his home was his to give.",
            "bn": "কে ছিলেন তিনি? তাবারীর এক সনদে একজন বর্ণনাকারী বলেন, তাঁর ধারণা তিনি যাইনাব। ইবন কাসীর বলেন, তিনি উম্মে সালামা, আর বুখারীর দিকে ইঙ্গিত করেন। সেখানে এক দীর্ঘ বর্ণনায় (৪৯১৩) উম্মে সালামা (রাঃ) উমরকে বলেন, তিনি সব ব্যাপারেই ঢুকে পড়েন, এমনকি রাসূলুল্লাহ ﷺ ও তাঁর স্ত্রীদের মাঝখানেও। উমর স্বীকার করেন, এ কথায় তাঁর রাগ কিছুটা পড়ে গিয়েছিল। যে বর্ণনাগুলো উমরকে সম্মানিত করে, সেগুলোই উম্মুল মু'মিনীনের জবাবটাও ধরে রেখেছে। সে জবাব ঘুরেফিরে নবী ﷺ-এর কাছেই পৌঁছায়: নিজের ঘরের উপদেশ দেওয়ার হক তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "How Firm Is Perhaps",
          "bn": "সম্ভবত কথাটা কতটা নিশ্চিত"
        },
        "p": [
          {
            "en": "'Asa usually means perhaps, and the commentators ask what it carries when Allah is the speaker. Al-Qurtubi passes on two answers. One says that every 'asa in the Qur'an is binding except this one. The other says that this one is binding too, but that Allah hung it on a condition, the divorce, and he did not divorce them. Al-Baghawi reads it in that second way: it is binding from Allah, if His Messenger divorces you. The reflection on 2:216 follows the word more widely.",
            "bn": "আসা মানে সাধারণত 'সম্ভবত'। কিন্তু আল্লাহ নিজে যখন কথাটা বলেন, তখন এর ওজন কতটুকু? কুরতুবী দুটি উত্তর তুলে ধরেন। এক মতে কুরআনের প্রতিটি আসা নিশ্চিত, শুধু এটি ছাড়া। অন্য মতে এটিও নিশ্চিত, তবে আল্লাহ একে একটি শর্তের সঙ্গে বেঁধে দিয়েছেন। সেই শর্ত তালাক, আর তিনি তাঁদের তালাক দেননি। বাগাভীর ব্যাখ্যা এই দ্বিতীয় মতের সঙ্গে মেলে: আল্লাহর পক্ষ থেকে এটি অবধারিত, যদি তাঁর রাসূল তোমাদের তালাক দেন। শব্দটি নিয়ে বিস্তারিত কথা আছে ২:২১৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verb has two readings. At-Tabari says some reciters of Makkah, Madinah and Basra read yubaddilahu, with a doubled dal, and most of Kufa read yubdilahu, with a light one. Both are well known and sound, he says. Al-Qurtubi treats the two as one in sense, like tanzil and inzal. The same root returns in 33:52, where the Prophet ﷺ is told not to exchange his wives for others.",
            "bn": "ক্রিয়াটির দুটি কিরাআত আছে। তাবারী বলেন, মক্কা, মদীনা ও বসরার কোনো কোনো কারী পড়েন ইয়ুবাদ্দিলাহু, দাল হরফে তাশদীদ দিয়ে। কুফার অধিকাংশ কারী পড়েন ইয়ুবদিলাহু, তাশদীদ ছাড়া। তাঁর মতে দুটোই পরিচিত, দুটোর অর্থই সঠিক। কুরতুবীও দুটিকে একই অর্থের ধরেন, যেমন তানযীল ও ইনযাল। একই ধাতু ফিরে আসে ৩৩:৫২ আয়াতে, যেখানে নবী ﷺ-কে বলা হয় স্ত্রীদের বদলে অন্য কাউকে গ্রহণ না করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "An If That Stayed If",
          "bn": "যে যদি আর ঘটেনি"
        },
        "p": [
          {
            "en": "Does the verse say that better women than these existed? Al-Baghawi and al-Qurtubi answer that it speaks of power, not of fact. Allah knew that he would not divorce them, al-Qurtubi writes, and told them what He is able to do. Both set beside it 47:38, if you turn away He will replace you with another people. That verse too, al-Qurtubi says, tells of power and gives warning; it does not mean that anyone in existence is better than the Companions of the Messenger of Allah ﷺ.",
            "bn": "আয়াত কি বলছে যে এঁদের চেয়ে উত্তম নারী তখন ছিলেন? বাগাভী ও কুরতুবীর উত্তর, এখানে ক্ষমতার কথা বলা হচ্ছে, বাস্তবে কী আছে তার কথা নয়। কুরতুবী লেখেন, আল্লাহ জানতেন যে নবী ﷺ তাঁদের তালাক দেবেন না। তবু তিনি কী করতে সক্ষম তা জানালেন। দুজনেই পাশে রাখেন ৪৭:৩৮ আয়াত: তোমরা মুখ ফিরিয়ে নিলে তিনি তোমাদের বদলে অন্য এক জাতিকে আনবেন। কুরতুবীর মতে সে আয়াতেও আছে ক্ষমতার খবর আর সতর্কবাণী। তার মানে এ নয় যে রাসূলুল্লাহ ﷺ-এর সাহাবীদের চেয়ে উত্তম কেউ বাস্তবে আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an says the verse answers a thought the wives might have had, that if he divorced them he would probably not find women better than they. Nothing is beyond Allah's power. This does not necessarily imply that better women existed at that time; had the need arisen, He could have made others better. As-Suddi, in al-Qurtubi, ties the comparison to the condition itself: had you been better than they, the Messenger of Allah ﷺ would not have divorced you.",
            "bn": "মাআরিফুল কুরআনের মতে, স্ত্রীদের মনে আসতে পারত এমন এক ভাবনার জবাব দেয় এ আয়াত: তিনি তালাক দিলে হয়তো তাঁদের চেয়ে উত্তম নারী আর পাবেন না। জবাব হলো, আল্লাহর ক্ষমতার বাইরে কিছু নেই। এতে এ কথা জরুরি হয় না যে তখন তাঁদের চেয়ে উত্তম নারী ছিলেন। প্রয়োজন হলে আল্লাহ অন্যদের তাঁদের চেয়ে উত্তম বানাতে পারতেন। কুরতুবীর বর্ণনায় সুদ্দী তুলনাটিকে শর্তের সঙ্গেই বেঁধে দেন: তোমরা তাদের চেয়ে উত্তম হলে রাসূলুল্লাহ ﷺ তোমাদের তালাক দিতেন না।"
          },
          {
            "en": "As-Sa'di puts it most plainly: this hangs on a condition that did not occur and did not have to, for he did not divorce them. Muslim's long account (1479a), part of which the reflection on 66:4 tells, keeps the moment when that was learned. People in the mosque were saying that the Messenger of Allah ﷺ had divorced his wives. 'Umar (RA) went up and asked him, and he said no. Muslim gives no grading of his own.",
            "bn": "সবচেয়ে সোজা করে বলেন সা'দী: কথাটি এমন শর্তে ঝোলানো, যা ঘটেনি, ঘটা জরুরিও ছিল না। কারণ তিনি তাঁদের তালাক দেননি। মুসলিমের দীর্ঘ বর্ণনায় (১৪৭৯a) ধরা আছে সেই মুহূর্ত, যখন তা জানা গেল। এর এক অংশ এসেছে ৬৬:৪ আয়াতের আলোচনায়। মসজিদে মানুষ বলাবলি করছিল, রাসূলুল্লাহ ﷺ তাঁর স্ত্রীদের তালাক দিয়েছেন। উমর (রাঃ) উপরে গিয়ে তাঁকে জিজ্ঞেস করলেন, আর তিনি বললেন, না। মুসলিম আলাদা কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Better, and Better in What",
          "bn": "উত্তম, কিন্তু কোন গুণে"
        },
        "p": [
          {
            "en": "The verse explains better with a list. As-Sa'di glosses the word as better in religion and in beauty, yet the list itself names no beauty, wealth or family. It begins with muslimat: for at-Tabari, women who humble themselves to Allah in obedience, and for Sa'id ibn Jubayr, in al-Qurtubi, women who are sincere. Then mu'minat, which at-Tabari explains as affirming Allah and His Messenger ﷺ. As-Sa'di pairs the two: islam keeps the outward laws, and iman the inward ones, beliefs and the deeds of the heart.",
            "bn": "উত্তম মানে কী, আয়াত তা একটি তালিকা দিয়ে বুঝিয়ে দেয়। সা'দী শব্দটির ব্যাখ্যা করেন দ্বীন ও সৌন্দর্যে উত্তম বলে। তবে তালিকায় রূপ, সম্পদ বা বংশের নাম নেই। শুরু মুসলিমাত দিয়ে। তাবারীর মতে, যাঁরা আনুগত্যে আল্লাহর সামনে বিনত। কুরতুবীর বর্ণনায় সাঈদ ইবন জুবাইরের মতে, যাঁরা একনিষ্ঠ। এরপর মু'মিনাত। তাবারী বলেন, যাঁরা আল্লাহ ও তাঁর রাসূল ﷺ-কে সত্য বলে মানেন। সা'দী দুটিকে জোড়া মেলান: ইসলাম হলো বাইরের বিধান পালন, আর ঈমান ভেতরের বিধান, অর্থাৎ আকীদা ও অন্তরের আমল।"
          },
          {
            "en": "Qanitat follows. At-Tabari, with reports from Ibn Zayd and Qatada, explains it as obedient to Allah. Al-Baghawi says the same and adds two further views, women who supplicate and women who pray. As-Sa'di hears duration in the word: qunut is obedience that lasts and goes on without a break. The reflections on 33:31 and 66:12 follow the word in other verses.",
            "bn": "এরপর কানিতাত। ইবন যায়দ ও কাতাদার বর্ণনা এনে তাবারী এর অর্থ করেন, যাঁরা আল্লাহর অনুগত। বাগাভীও তা-ই বলেন, সঙ্গে আরও দুটি মত যোগ করেন: যাঁরা দোয়া করেন, আর যাঁরা নামাজ পড়েন। সা'দী এ শব্দে স্থায়িত্বের সুর শোনেন: কুনূত হলো এমন আনুগত্য, যা টিকে থাকে এবং একটানা চলতে থাকে। অন্য আয়াতে শব্দটির কথা আছে ৩৩:৩১ ও ৬৬:১২ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ta'ibat are the repentant: at-Tabari says they return from what Allah dislikes in them to the obedience He loves. As-Suddi, in al-Qurtubi, says from their sins. 'Abidat are those who humble themselves to Allah by obeying Him, says at-Tabari, and al-Qurtubi adds that they worship much. So the list of better women has the repentant in it. Right after 66:4 held open the door of repentance to two of the wives, going through that door is counted among the marks of excellence.",
            "bn": "তাইবাত মানে তওবাকারিণী। তাবারী বলেন, নিজেদের মধ্যে আল্লাহ যা অপছন্দ করেন তা ছেড়ে তাঁরা ফিরে আসেন সেই আনুগত্যে, যা তিনি ভালোবাসেন। কুরতুবীর বর্ণনায় সুদ্দী বলেন, তাঁরা ফিরে আসেন গুনাহ থেকে। আবিদাত সম্পর্কে তাবারী বলেন, যাঁরা আনুগত্য দিয়ে আল্লাহর সামনে নত হন। কুরতুবী যোগ করেন, যাঁরা বেশি বেশি ইবাদত করেন। তাহলে উত্তম নারীদের তালিকায় তওবাকারিণীও আছেন। ৬৬:৪ আয়াত দুই স্ত্রীর জন্য তওবার দরজা খুলে রেখেছিল। ঠিক পরের আয়াতে সেই দরজা দিয়ে ঢোকাটাই গণ্য হলো উত্তম হওয়ার চিহ্ন হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fasting, Emigrating, or Travelling",
          "bn": "রোজা, হিজরত, নাকি সফর"
        },
        "p": [
          {
            "en": "Sa'ihat divides the commentators. At-Tabari glosses it as women who fast and brings that from Ibn 'Abbas (RA), Qatada and ad-Dahhak. Ibn Kathir names many more who held it, among them Abu Hurayra and 'A'isha (RA), Mujahid, 'Ikrima and al-Hasan, and says this view is the more fitting one. The Muyassar and al-Baghawi also explain it as fasting. Ibn Kathir points as well to a report traced to the Prophet ﷺ, which he gives under 9:112. He names no collection or grading for it here, so it is only mentioned.",
            "bn": "সাইহাত শব্দে এসে মুফাসসিরদের মত ভাগ হয়ে যায়। তাবারী এর অর্থ করেন রোজাদার নারী, আর এ কথা আনেন ইবন আব্বাস (রাঃ), কাতাদা ও দাহহাক থেকে। এ মতের আরও অনেকের নাম দেন ইবন কাসীর। তাঁদের মধ্যে আছেন আবু হুরায়রা ও আয়েশা (রাঃ), মুজাহিদ, ইকরিমা ও হাসান। তিনি বলেন, এ মতটিই বেশি উপযুক্ত। মুয়াসসার ও বাগাভীও একে রোজা হিসেবেই ব্যাখ্যা করেন। ইবন কাসীর নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনার দিকেও ইঙ্গিত করেন, যা তিনি এনেছেন ৯:১১২ আয়াতে। এখানে তিনি তার সংকলন বা মান জানান না, তাই শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "Others keep closer to movement. Zayd ibn Aslam and his son 'Abd ar-Rahman say the word means women who emigrate. In at-Tabari the son explains that neither the Qur'an nor the community of Muhammad ﷺ knows any siyaha except hijra. Al-Baghawi adds a view that they travel with the Prophet ﷺ wherever he travels. Al-Qurtubi, who defines siyaha as roaming the earth, records one more: women who go forward in obedience to Allah, from the saying that water saha when it runs along.",
            "bn": "অন্যরা চলার অর্থের কাছাকাছি থাকেন। যাইদ ইবন আসলাম ও তাঁর ছেলে আবদুর রহমান বলেন, এর মানে হিজরতকারিণী। তাবারীর বর্ণনায় ছেলে বুঝিয়ে বলেন, কুরআনে বা মুহাম্মাদ ﷺ-এর উম্মতে হিজরত ছাড়া কোনো সিয়াহা নেই। বাগাভী আরেকটি মত যোগ করেন: নবী ﷺ যেখানে সফর করেন, তাঁরাও তাঁর সঙ্গে সফর করেন। কুরতুবীর মতে সিয়াহা মানে জমিনে ঘুরে বেড়ানো। তিনি আরও একটি মত রাখেন: যাঁরা আল্লাহর আনুগত্যে এগিয়ে চলেন। পানি গড়িয়ে চললে আরবিতে বলা হয় সাহা, সেখান থেকেই এ অর্থ।"
          },
          {
            "en": "How would a word for roaming come to mean a fast? At-Tabari reports the answer of some scholars of Arabic, and al-Qurtubi names al-Farra' and al-Qutabi among those who gave it. A roaming traveller carries no provisions and eats only when he finds food; a fasting person is likened to him. The masculine form of the word stands in 9:112, and the reflection on that verse sets out the wider debate, with as-Sa'di's different choice.",
            "bn": "ঘুরে বেড়ানোর শব্দ রোজার অর্থে এলো কীভাবে? তাবারী কয়েকজন আরবি ভাষাবিদের উত্তর জানান। কুরতুবী সেই দলে ফাররা ও কুতাবীর নাম করেন। পথে ঘোরা মুসাফিরের সঙ্গে খাবার থাকে না, যেখানে পায় সেখানেই খায়। রোজাদারকে তার সঙ্গেই তুলনা করা হয়েছে। শব্দটির পুরুষবাচক রূপ আছে ৯:১১২ আয়াতে। সেখানকার আলোচনায় বিতর্কটা আরও বিস্তারিত এসেছে, সা'দীর ভিন্ন সিদ্ধান্তসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "One And, Two Histories",
          "bn": "একটিমাত্র 'আর', দুই রকম জীবন"
        },
        "p": [
          {
            "en": "Listen to the Arabic and one small word stands out. Seven descriptions come one after another with nothing between them, and only before the eighth does wa, and, appear: thayyibatin wa-abkara. The first six can all meet in one woman. The last two cannot, and the commentators read them so: al-Qurtubi, Ibn Kathir and as-Sa'di all say that some would be previously married and some virgins. Whatever her history, each comes with the same six qualities before it. The verse does not rank the two, and it counts the woman who was married before among the better, with no apology.",
            "bn": "আরবি শুনলে ছোট্ট একটা শব্দ কানে বাজে। সাতটি গুণ একের পর এক আসে, মাঝখানে কিছুই নেই। শুধু অষ্টমটির আগে আসে ওয়া, অর্থাৎ 'আর': সাইয়্যিবাতিন ওয়া আবকারা। প্রথম ছয়টি গুণ একই নারীর মধ্যে থাকতে পারে, শেষ দুটি পারে না। মুফাসসিররাও সেভাবেই পড়েন। কুরতুবী, ইবন কাসীর ও সা'দী সবাই বলেন, তাঁদের কেউ হতেন আগে বিবাহিতা, কেউ কুমারী। অতীত যা-ই হোক, দুজনের আগেই আছে সেই একই ছয়টি গুণ। আয়াত দুজনের মধ্যে কাউকে উপরে-নিচে রাখে না। আগে বিয়ে হয়েছিল যাঁর, তাঁকেও সে বিনা সংকোচে উত্তমদের মধ্যে গোনে।"
          },
          {
            "en": "Al-Qurtubi looks into both names. Some say a woman is called thayyib because she returns, to her husband if he stays with her or to another if he parts from her. Others say it is because she has returned to her parents' house, and he calls this sounder, since not every such woman goes back to a husband. A bikr is so called because she is in the first state in which she was created. Neither name is a measure of her worth.",
            "bn": "কুরতুবী দুটি নামেরই উৎস খোঁজেন। কেউ বলেন, সাইয়্যিব নামটা এসেছে ফিরে আসা থেকে। স্বামী সঙ্গে থাকলে তিনি স্বামীর কাছে ফেরেন, স্বামী ছেড়ে দিলে অন্য কারও কাছে। অন্যরা বলেন, তিনি মা-বাবার ঘরে ফিরে এসেছেন বলে এ নাম। কুরতুবী এ মতকে বেশি সঠিক বলেন, কারণ এমন সব নারী আবার স্বামীর ঘরে ফেরেন না। আর বিকর বলা হয়, কারণ যে প্রথম অবস্থায় তাঁর সৃষ্টি, তিনি এখনো সে অবস্থাতেই আছেন। দুটি নামের কোনোটাই তাঁর মর্যাদার মাপকাঠি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Description Settled on Them",
          "bn": "বর্ণনাটি মিলে গেল তাঁদের সঙ্গেই"
        },
        "p": [
          {
            "en": "As-Sa'di tells how it ended. When the wives, may Allah be pleased with them, heard this warning, they hastened to please the Messenger of Allah ﷺ, and the description came to fit them; they became the best of the believing women. He finds a proof in their staying. Allah chooses for His Messenger ﷺ only the most complete of states, so when He chose that these wives remain with him, it showed that they were the best of women and the most complete. On his reading, the better wives of the verse were, in the end, the very women it addressed.",
            "bn": "শেষটা কেমন হলো, সা'দী তা বলেন। স্ত্রীগণ, আল্লাহ তাঁদের উপর সন্তুষ্ট হোন, এ সতর্কবাণী শুনেই রাসূলুল্লাহ ﷺ-কে সন্তুষ্ট করতে ছুটে এলেন। ফলে বর্ণনাটি তাঁদের সঙ্গেই মিলে গেল, আর তাঁরা হলেন মু'মিন নারীদের মধ্যে সর্বোত্তম। তাঁদের রয়ে যাওয়াতেই তিনি প্রমাণ দেখেন। আল্লাহ তাঁর রাসূল ﷺ-এর জন্য সবচেয়ে পূর্ণ অবস্থাটিই বেছে নেন। তাই তিনি যখন এই স্ত্রীদের তাঁর সঙ্গে রেখে দিলেন, তখন বোঝা গেল তাঁরাই সর্বোত্তম ও পূর্ণতম নারী। এ পাঠে আয়াতের 'উত্তম স্ত্রী' শেষ পর্যন্ত তাঁরাই, যাঁদের উদ্দেশে কথাটা বলা হয়েছিল।"
          },
          {
            "en": "So the limits need saying plainly. The verse records a warning from Allah to one household, and a condition that the commentators say was not met. It licenses nothing against any Mother of the Believers, whose honour 33:6 fixes, and nothing against any woman living. No husband may quote it at his wife, hold divorce over her, or tell her she can be replaced; the speaker here is Allah, and the household is His Messenger's ﷺ. Nor is it a scale for ranking women by their marriages.",
            "bn": "তাই সীমাটা সোজাসুজি বলা দরকার। আয়াতে আছে একটি পরিবারের প্রতি আল্লাহর সতর্কবাণী, আর এমন এক শর্ত, যা মুফাসসিরদের কথায় পূরণ হয়নি। উম্মুল মু'মিনীনদের কারও বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, তাঁদের সম্মান তো ৩৩:৬ আয়াতেই স্থির। জীবিত কোনো নারীর বিরুদ্ধেও দেয় না। কোনো স্বামী এ আয়াত স্ত্রীকে শুনিয়ে খোঁটা দিতে পারেন না, তালাকের ভয় দেখাতে পারেন না, বলতে পারেন না যে তার বদলে আরেকজন আনা যায়। এখানে কথা বলছেন আল্লাহ, আর ঘরটি তাঁর রাসূল ﷺ-এর। বিয়ের ইতিহাস দিয়ে নারীদের উঁচু-নিচু করার মাপকাঠিও এটি নয়।"
          },
          {
            "en": "What a reader may take is the list, turned towards oneself. People build their sense of being needed on many things: looks, income, a family name, years of service. The verse names none of them. It names submission, faith, steady obedience, repentance, worship, and a word most commentators here read as fasting. 33:35 sets out a longer list of this kind for men and women together. All of it can be begun today. The women first addressed by these words answered them by becoming what they described.",
            "bn": "পাঠক এখান থেকে নিতে পারেন তালিকাটা, নিজের দিকে ঘুরিয়ে। নিজেকে দরকারি ভাবার জন্য মানুষ কত কিছুর উপর ভর করে: চেহারা, আয়, বংশের নাম, বহু বছরের সেবা। আয়াত এর একটিরও নাম নেয় না। নাম নেয় আত্মসমর্পণ, ঈমান, অটল আনুগত্য, তওবা আর ইবাদতের, সঙ্গে এমন এক শব্দের, যাকে এখানকার অধিকাংশ মুফাসসির রোজা অর্থে পড়েন। ৩৩:৩৫ আয়াতে নারী-পুরুষ সবার জন্য এ ধরনের আরও লম্বা তালিকা আছে। এর সবই আজ থেকে শুরু করা যায়। যাঁদের প্রথম এ কথা শোনানো হয়েছিল, তাঁরা জবাব দিয়েছিলেন নিজেরাই সেই বর্ণনা হয়ে উঠে।"
          }
        ]
      }
    ]
  },
  "66:6": {
    "sections": [
      {
        "h": {
          "en": "Yourselves First, Then Your Households",
          "bn": "আগে নিজে, তারপর পরিবার"
        },
        "p": [
          {
            "en": "Ya ayyuha-lladhina amanu, qu anfusakum wa ahlikum naran: O you who believe, guard yourselves and your families against a Fire. In Surah at-Tahrim the verse comes straight after an episode inside the Prophet's own household, 66:1 to 66:5, which closes with a call to two of his wives to turn to Allah in repentance (66:4). Then the address widens to every believer. As-Sa'di reads the call as a summons: O you on whom Allah has bestowed faith, carry out what faith requires and the conditions it rests on.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, কূ আনফুসাকুম ওয়া আহলীকুম নারা: হে মুমিনগণ, নিজেদের আর নিজেদের পরিবারকে আগুন থেকে বাঁচাও। সূরা তাহরীমে আয়াতটি আসে নবী ﷺ-এর নিজের ঘরের একটি ঘটনার ঠিক পরে, ৬৬:১ থেকে ৬৬:৫ পর্যন্ত। সে অংশ শেষ হয় তাঁর দুই স্ত্রীকে আল্লাহর কাছে তওবা করে ফিরে আসার ডাক দিয়ে (৬৬:৪)। এরপর সম্বোধন ছড়িয়ে পড়ে সব মুমিনের দিকে। সা'দী প্রথম ডাকটিকে শোনেন দায়িত্বের ডাক হিসেবে: হে যাদের আল্লাহ ঈমানের নেয়ামত দিয়েছেন, ঈমান যা দাবি করে আর যে শর্তের উপর তা দাঁড়িয়ে, তা পালন করো।"
          },
          {
            "en": "The command qu is one short imperative with two objects, and the order of the two is the order of the work. Anfusakum, yourselves, comes first; ahlikum, your families, second. As-Sa'di spells out the first: a soul is guarded by binding it to Allah's command, doing what He orders, avoiding what He forbids, and repenting from whatever angers Him and brings on punishment. The Muyassar puts the link in one phrase: guard your families by the same means with which you guard yourselves.",
            "bn": "কূ একটিমাত্র ছোট আদেশ, তার কর্ম দুটি। আর কর্ম দুটির ক্রমই কাজের ক্রম। আগে আনফুসাকুম, নিজেদের; পরে আহলীকুম, পরিবারকে। প্রথমটির ব্যাখ্যা সা'দী খুলে বলেন: নফসকে বাঁচাতে হয় আল্লাহর হুকুমের সঙ্গে তাকে বেঁধে রেখে। তিনি যা বলেন তা করা, যা নিষেধ করেন তা থেকে দূরে থাকা, আর যা তাঁকে নারাজ করে ও আযাব ডেকে আনে তা থেকে তওবা করা। মুয়াসসার যোগসূত্রটা এক কথায় বলে দেয়: যে উপায়ে নিজেকে বাঁচাও, সেই উপায়েই পরিবারকে বাঁচাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Teach Them, Train Them",
          "bn": "শেখাও, আদব দাও"
        },
        "p": [
          {
            "en": "The earliest readings are short, and they are about means. At-Tabari, through several chains, and Ibn Kathir both report from Ali (RA) two imperatives: teach them and discipline them, 'allimuhum wa addibuhum. At-Tabari's own paraphrase leans the same way. He takes qu anfusakum as teach one another what will shield you from the Fire, and act in obedience to Allah; and wa ahlikum as teach your families the obedience by which they will shield themselves from it.",
            "bn": "সবচেয়ে প্রাচীন ব্যাখ্যাগুলো ছোট, আর সেগুলো উপায় নিয়ে। তাবারী কয়েকটি সূত্রে এবং ইবন কাসীর দুজনেই আলী (রাঃ) থেকে দুটি আদেশ বর্ণনা করেন: তাদের শেখাও আর আদব দাও, আল্লিমূহুম ওয়া আদ্দিবূহুম। তাবারীর নিজের ব্যাখ্যাও একই দিকে ঝোঁকে। তাঁর মতে কূ আনফুসাকুম মানে, যা তোমাদের আগুন থেকে আড়াল করবে তা একে অপরকে শেখাও, আর আল্লাহর আনুগত্যের আমল করো। আর ওয়া আহলীকুম মানে, পরিবারকে সেই আনুগত্য শেখাও যা দিয়ে তারা নিজেরাই নিজেদের বাঁচাবে।"
          },
          {
            "en": "Ibn Abbas (RA), in the report of Ali ibn Abi Talha that at-Tabari and Ibn Kathir carry, gives three steps: act in obedience to Allah, guard against disobeying Him, and command your families to remember Him, and Allah will save you from the Fire. Al-Qurtubi has the same report with a different ending: command your families to remember Allah and to call on Him, so that Allah guards them through you. Mujahid, in both at-Tabari and Ibn Kathir, reuses the verse's own root: fear Allah, ittaqu-llah, and enjoin taqwa of Allah upon your families.",
            "bn": "আলী ইবন আবী তালহার যে বর্ণনা তাবারী ও ইবন কাসীর এনেছেন, তাতে ইবন আব্বাস (রাঃ) তিনটি ধাপ বলেন: আল্লাহর আনুগত্যের আমল করো, তাঁর নাফরমানি থেকে বাঁচো, আর পরিবারকে তাঁর জিকিরের আদেশ দাও, তাহলে আল্লাহ তোমাদের আগুন থেকে রক্ষা করবেন। কুরতুবীর কাছে একই বর্ণনার শেষটা ভিন্ন: পরিবারকে জিকির ও দোয়ার আদেশ দাও, যাতে আল্লাহ তোমাদের মাধ্যমে তাদের রক্ষা করেন। তাবারী ও ইবন কাসীর দুজনের কাছেই মুজাহিদ আয়াতের নিজের ধাতুটিই আবার ব্যবহার করেন: আল্লাহকে ভয় করো, ইত্তাকুল্লাহ, আর পরিবারকে আল্লাহর তাকওয়ার নসিহত করো।"
          },
          {
            "en": "Qatada's reading, which at-Tabari records twice, is the fullest. Guarding them is to command them to obey Allah and forbid them from disobeying Him, to stand over them with Allah's command, ordering it and helping them carry it out; and when you see a disobedience to Allah, you restrain them from it and rebuke them. Ad-Dahhak and Muqatil, in Ibn Kathir, call it a right: a Muslim must teach his family, his relatives and his slaves, male and female, what Allah has made obligatory on them and what He has forbidden.",
            "bn": "সবচেয়ে পূর্ণাঙ্গ ব্যাখ্যা কাতাদার, যা তাবারী দুবার এনেছেন। পরিবারকে বাঁচানো মানে তাদের আল্লাহর আনুগত্যের আদেশ দেওয়া, তাঁর নাফরমানি থেকে নিষেধ করা, আল্লাহর হুকুম নিয়ে তাদের পাশে দাঁড়ানো, সে হুকুম দেওয়া আর তা পালনে তাদের সাহায্য করা। আর আল্লাহর কোনো নাফরমানি চোখে পড়লে তা থেকে তাদের থামানো ও ধমক দেওয়া। ইবন কাসীরের বর্ণনায় দাহহাক ও মুকাতিল একে হক হিসেবে বলেন: মুসলিমের দায়িত্ব হলো নিজের পরিবার, আত্মীয়স্বজন আর দাস-দাসীদের শেখানো, আল্লাহ তাদের উপর কী ফরজ করেছেন আর কী নিষেধ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds for Oneself, Counsel for Family",
          "bn": "নিজের জন্য আমল, পরিবারের জন্য নসিহত"
        },
        "p": [
          {
            "en": "Al-Qurtubi finds a single question in the verse, the command to guard oneself and one's family from the Fire, and records a real difference over its second object. Ad-Dahhak reads it as two separate duties: guard yourselves, and as for your families, let them guard themselves from the Fire. Ali (RA), Qatada and Mujahid read it as one duty with two fields: guard yourselves by your deeds, and guard your families by your counsel to them, wasiyyatikum.",
            "bn": "কুরতুবী আয়াতে একটিই মাসআলা দেখেন: নিজেকে ও পরিবারকে আগুন থেকে বাঁচানোর আদেশ। দ্বিতীয় কর্মটি নিয়ে তিনি একটি সত্যিকারের মতভেদ লিখে রাখেন। দাহহাকের মতে এখানে দুটি আলাদা দায়িত্ব: তোমরা নিজেদের বাঁচাও, আর তোমাদের পরিবার, তারা নিজেরাই নিজেদের আগুন থেকে বাঁচাক। আলী (রাঃ), কাতাদা ও মুজাহিদের মতে দায়িত্ব একটাই, ক্ষেত্র দুটি: নিজেদের বাঁচাও নিজের আমল দিয়ে, আর পরিবারকে বাঁচাও তাদের প্রতি নসিহত দিয়ে, ওয়াসিয়্যাতিকুম।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn al-Arabi, who calls the second reading correct, on grounds of grammar: the conjunction wa makes the two objects share in the meaning of the verb, so one qu governs both even though the guarding is done differently, as when an Arab poet says of his animal that he fed it straw and cold water. From this al-Qurtubi draws his rule: a man must set himself right through obedience, and set his family right as a shepherd sets right his flock. Al-Hasan, he adds, put the same duty briefly: he commands them and forbids them.",
            "bn": "কুরতুবী ইবনুল আরাবীর কথা আনেন, যিনি ব্যাকরণের যুক্তিতে দ্বিতীয় মতটিকে সঠিক বলেন। ওয়াও অব্যয়টি দুই কর্মকে ক্রিয়ার অর্থে শরিক করে দেয়। তাই একটিই কূ দুটোর উপর খাটে, যদিও বাঁচানোর ধরন আলাদা। যেমন আরব কবি তার পশু সম্পর্কে বলেন, তাকে খাওয়ালাম খড় আর ঠান্ডা পানি। এখান থেকে কুরতুবী তাঁর নিয়মটি টানেন: মানুষকে আনুগত্য দিয়ে নিজেকে শুধরাতে হবে, আর পরিবারকে শুধরাতে হবে যেভাবে রাখাল তার পাল দেখাশোনা করে। তিনি যোগ করেন, হাসান একই দায়িত্ব বলেছেন সংক্ষেপে: সে তাদের আদেশ দেবে, নিষেধ করবে।"
          },
          {
            "en": "A further reading widens the first word. Al-Qurtubi reports some scholars as saying that children are already inside anfusakum, because a child is part of the parent. They compare 24:61, where blame is lifted from eating in your own houses, wa la 'ala anfusikum an ta'kulu min buyutikum, while the houses of children are not named apart as the other relatives' houses are. So, al-Qurtubi goes on, the parent teaches the child the lawful and the unlawful and keeps him away from sins and wrongs, among the other rulings.",
            "bn": "আরেকটি ব্যাখ্যা প্রথম শব্দটিকেই বড় করে দেয়। কুরতুবী কিছু আলেমের কথা আনেন: সন্তান আগে থেকেই আনফুসাকুমের ভেতরে আছে, কারণ সন্তান মা-বাবারই অংশ। তাঁরা তুলনা টানেন ২৪:৬১ আয়াতের সঙ্গে। সেখানে নিজেদের ঘরে খাওয়াকে দোষমুক্ত বলা হয়েছে, ওয়া লা আলা আনফুসিকুম আন তা'কুলূ মিন বুয়ূতিকুম, অথচ অন্য আত্মীয়দের ঘরের মতো সন্তানের ঘরের কথা আলাদা করে আসেনি। কুরতুবী তাই বলেন, অভিভাবক সন্তানকে হালাল-হারাম শেখাবে, গুনাহ ও অন্যায় থেকে দূরে রাখবে, সঙ্গে আরও যত বিধান আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Household Takes In",
          "bn": "ঘরের মানুষ কারা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an says the word ahlikum takes in the wife, the children and slaves, men and women, and possibly full-time servants. As-Sa'di draws the circle by responsibility. Guarding the family, he says, means disciplining them, teaching them and compelling them to keep Allah's command, and a servant of Allah is not safe until he has done what Allah commands in himself and in everyone under his care and authority, wives, children and others.",
            "bn": "মাআরিফুল কুরআন বলে, আহলীকুম শব্দের ভেতরে আছে স্ত্রী, সন্তান আর দাস-দাসী। সম্ভবত সার্বক্ষণিক খাদেমরাও। সা'দী বৃত্তটা আঁকেন দায়িত্ব দিয়ে। তাঁর কথায় পরিবারকে বাঁচানো মানে তাদের আদব দেওয়া, শেখানো, আর আল্লাহর হুকুম মানতে তাদের বাধ্য করা। বান্দা নিরাপদ নয় যতক্ষণ না সে আল্লাহর হুকুম পালন করে নিজের বেলায়, আর যারা তার তত্ত্বাবধান ও কর্তৃত্বে আছে তাদের বেলায়: স্ত্রী, সন্তান ও অন্যরা।"
          },
          {
            "en": "Al-Qurtubi also quotes al-Kiya: it is on us to teach our children and families the religion and what is good, and the manners no one can do without. Al-Kiya ties this to two commands given to the Prophet ﷺ. One is 20:132, command your family to pray and be patient in it, which has its own article here. The other is 26:214, warn your nearest kin. Ma'arif al-Qur'an adds that the jurists drew from this verse a duty to teach wife and children the Shari'a's obligations and the lawful and unlawful, and to train them in it.",
            "bn": "কুরতুবী কিয়ার কথাও আনেন: আমাদের সন্তান ও পরিবারকে দ্বীন আর কল্যাণ শেখানো আমাদের দায়িত্ব, সঙ্গে সেই আদবও যা ছাড়া চলে না। কিয়া একে জুড়ে দেন নবী ﷺ-কে দেওয়া দুটি আদেশের সঙ্গে। একটি ২০:১৩২: তোমার পরিবারকে নামাজের আদেশ দাও আর নিজে তাতে অবিচল থাকো। এ আয়াত নিয়ে এখানে আলাদা প্রবন্ধ আছে। অন্যটি ২৬:২১৪: তোমার নিকটাত্মীয়দের সতর্ক করো। মাআরিফুল কুরআন যোগ করে, ফকিহগণ এ আয়াত থেকে দায়িত্ব বের করেছেন: স্ত্রী-সন্তানকে শরিয়তের ফরজ বিষয় আর হালাল-হারাম শেখানো, এবং সে অনুযায়ী চলতে অভ্যস্ত করা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shepherd and the Seven-Year-Old",
          "bn": "রাখাল আর সাত বছরের শিশু"
        },
        "p": [
          {
            "en": "The commentators fetched attach two hadiths to this verse. Al-Qurtubi, explaining the shepherd's duty, cites the hadith of the shepherd, which al-Bukhari records in his Sahih (893) from Ibn Umar (RA): All of you are guardians and responsible for your wards and the things under your care. The Imam is the guardian of his subjects and is responsible for them, a man is the guardian of his family and is responsible for them, a woman is the guardian of her husband's house and is responsible for it, and a servant is the guardian of his master's belongings and is responsible for them.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এ আয়াতের সঙ্গে দুটি হাদীস জুড়েছে। রাখালের দায়িত্ব বোঝাতে কুরতুবী রাখালের হাদীসটি আনেন। বুখারী তাঁর সহীহ গ্রন্থে (৮৯৩) ইবন উমর (রাঃ) থেকে এটি বর্ণনা করেছেন: তোমরা প্রত্যেকেই রক্ষক, আর নিজের অধীন মানুষ ও জিনিসের ব্যাপারে প্রত্যেকেই জিজ্ঞাসিত হবে। ইমাম তার প্রজাদের রক্ষক, তাদের ব্যাপারে সে জিজ্ঞাসিত হবে। পুরুষ তার পরিবারের রক্ষক, তাদের ব্যাপারে সে জিজ্ঞাসিত হবে। নারী তার স্বামীর ঘরের রক্ষক, সে ঘরের ব্যাপারে সে জিজ্ঞাসিত হবে। আর খাদেম তার মনিবের সম্পদের রক্ষক, সে ব্যাপারে সে জিজ্ঞাসিত হবে।"
          },
          {
            "en": "The narrator adds that he thinks the Prophet ﷺ also said: a man is the guardian of his father's property and is responsible for it; all of you are guardians and responsible for your wards. Read beside the verse, the hadith spreads the duty across the home: the man answers for his family, the woman for the house she keeps. Al-Qurtubi's own phrase, setting the family right as a shepherd sets right his flock, is this hadith turned into a rule.",
            "bn": "বর্ণনাকারী যোগ করেন, তাঁর মনে হয় নবী ﷺ এ কথাও বলেছিলেন: পুরুষ তার বাবার সম্পদের রক্ষক, সে ব্যাপারে সে জিজ্ঞাসিত হবে; তোমরা প্রত্যেকেই রক্ষক, প্রত্যেকেই নিজের অধীনদের ব্যাপারে জিজ্ঞাসিত হবে। আয়াতের পাশে রেখে পড়লে হাদীসটি দায়িত্বকে গোটা ঘরে ছড়িয়ে দেয়: পুরুষ জবাব দেবে পরিবারের, নারী জবাব দেবে যে ঘর সে সামলায় তার। রাখাল যেভাবে পাল দেখে সেভাবে পরিবারকে শুধরানো, কুরতুবীর এ কথাটি আসলে এই হাদীসেরই নিয়মরূপ।"
          },
          {
            "en": "Ibn Kathir cites the hadith of Sabra (RA); al-Qurtubi cites the same command through other chains. In Abu Dawud's wording, which Ibn Kathir names as his text (494): Command a boy to pray when he reaches the age of seven years. When he becomes ten years old, then beat him for prayer. Abu Dawud's text as fetched carries no grading. Ibn Kathir quotes at-Tirmidhi as calling it hasan; at-Tirmidhi's own text (407), worded teach the boy prayer, reads hasan sahih. Ibn Kathir adds that the jurists said the same of fasting, so that it trains the child in worship and he reaches maturity already steady in it.",
            "bn": "ইবন কাসীর সাবরা (রাঃ)-র হাদীস আনেন, আর কুরতুবী একই আদেশ আনেন অন্য সূত্রে। আবু দাউদের ভাষায়, যাকে ইবন কাসীর মূল পাঠ বলে উল্লেখ করেন (৪৯৪): শিশুর বয়স ৭ বছর হলে তাকে নামাজের আদেশ দাও। আর ১০ বছর হলে নামাজের জন্য তাকে প্রহার করো। আবু দাউদের যে পাঠ দেখা হয়েছে, তাতে কোনো মান উল্লেখ নেই। ইবন কাসীর লিখেছেন, তিরমিযী একে হাসান বলেছেন। তিরমিযীর নিজের পাঠে (৪০৭) শব্দ হলো শিশুকে নামাজ শেখাও, আর সেখানে মান লেখা হাসান সহীহ। ইবন কাসীর যোগ করেন, ফকিহগণ রোজার ব্যাপারেও এ কথা বলেছেন, যাতে শিশু ইবাদতে অভ্যস্ত হয় আর বালেগ হওয়ার সময় তাতে অটল থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fuel of People and Stones",
          "bn": "মানুষ আর পাথরের ইন্ধন"
        },
        "p": [
          {
            "en": "Waquduha-n-nasu wal-hijara: whose fuel is people and stones. Ibn Kathir glosses waqud as the Fire's firewood, and at-Tabari says the firewood with which it is kindled is the children of Adam and stones of sulphur. Al-Qurtubi notes that the phrase was explained in Surah al-Baqara, where the same words come in 2:24, fear the Fire whose fuel is people and stones. As-Sa'di gives the reason for the description: Allah describes the Fire in these terms to restrain His servants from taking His command lightly.",
            "bn": "ওয়াকূদুহান নাসু ওয়াল হিজারা: যার ইন্ধন মানুষ আর পাথর। ইবন কাসীর ওয়াকূদের অর্থ করেন আগুনের জ্বালানি কাঠ। তাবারী বলেন, যা দিয়ে এ আগুন জ্বালানো হয় তা আদম সন্তান আর গন্ধকের পাথর। কুরতুবী জানিয়ে দেন, এর ব্যাখ্যা সূরা বাকারায় হয়ে গেছে। সেখানে ২:২৪ আয়াতে একই শব্দ এসেছে: সেই আগুনকে ভয় করো যার ইন্ধন মানুষ আর পাথর। এ বর্ণনার কারণ সা'দী বলেন: আল্লাহ আগুনের এমন বিবরণ দিয়েছেন যাতে তাঁর বান্দারা তাঁর হুকুমকে হালকাভাবে না নেয়।"
          },
          {
            "en": "On the stones the commentators differ. Ibn Kathir, introducing it with it is said, takes them to be the idols that were worshipped, citing 21:98: you and what you worship besides Allah are the fuel of Hell. As-Sa'di sets the same verse beside the phrase. Ibn Kathir then reports from Ibn Mas'ud (RA), Mujahid, Abu Ja'far al-Baqir and as-Suddi that they are stones of sulphur, and Mujahid adds that they stink worse than carrion. At-Tabari names only sulphur. The verse itself says only stones.",
            "bn": "পাথর নিয়ে তাফসীরকারদের মতভেদ আছে। ইবন কাসীর 'বলা হয়' কথাটি দিয়ে শুরু করে বলেন, এগুলো সেই মূর্তি যাদের পূজা করা হতো। দলিল হিসেবে আনেন ২১:৯৮: তোমরা আর আল্লাহকে বাদ দিয়ে যাদের ইবাদত করো, সবাই জাহান্নামের ইন্ধন। সা'দীও এ আয়াতটি পাশে রাখেন। এরপর ইবন কাসীর ইবন মাসঊদ (রাঃ), মুজাহিদ, আবু জাফর বাকির ও সুদ্দী থেকে বর্ণনা করেন যে এগুলো গন্ধকের পাথর। মুজাহিদ যোগ করেন, এর দুর্গন্ধ পচা লাশের চেয়েও বেশি। তাবারী শুধু গন্ধকের কথাই বলেন। আয়াত নিজে শুধু পাথর বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers Who Never Disobey",
          "bn": "অবাধ্য হয় না যে প্রহরীরা"
        },
        "p": [
          {
            "en": "'Alayha mala'ikatun ghilazun shidad: over it are angels, harsh and severe. At-Tabari reads both words as directed at the people of the Fire: harsh towards them, severe upon them. Ibn Kathir divides them. Ghilaz describes their nature, from whose hearts mercy towards those who disbelieve in Allah has been removed; shidad describes their make, of the utmost strength and fearsome to see. Al-Qurtubi gives several readings: harsh of heart and severe of body; harsh in words and severe in deeds; or great bulk and great strength.",
            "bn": "আলাইহা মালাইকাতুন গিলাযুন শিদাদ: তার উপর আছে কঠোর, নির্মম ফেরেশতারা। তাবারী দুটি শব্দকেই জাহান্নামবাসীর দিকে ফেরান: তাদের প্রতি রূঢ়, তাদের উপর কঠোর। ইবন কাসীর শব্দ দুটিকে ভাগ করেন। গিলায তাদের স্বভাবের বর্ণনা: যারা আল্লাহকে অস্বীকার করে, তাদের প্রতি দয়া এদের অন্তর থেকে তুলে নেওয়া হয়েছে। শিদাদ তাদের গড়নের বর্ণনা: চরম শক্তিশালী, দেখতে ভয়ংকর। কুরতুবী কয়েকটি ব্যাখ্যা দেন: অন্তরে রূঢ় আর দেহে শক্ত; কথায় রূঢ় আর কাজে কঠোর; অথবা বিশাল দেহ আর প্রবল শক্তি।"
          },
          {
            "en": "Al-Baghawi, Ibn Kathir and Ma'arif al-Qur'an name them the Zabaniya, the keepers of the Fire, from whom, Ma'arif says, no one escapes by force, flattery or bribery. Then la ya'suna-llaha ma amarahum wa yaf'aluna ma yu'marun: they do not disobey Allah in what He commands them, and they do what they are commanded. Al-Qurtubi separates the two clauses: they neither add to His command nor leave any of it out, and they carry it out at its time, neither delaying it nor bringing it forward. Ibn Kathir: they hasten to it without the delay of a blink, and are never unable.",
            "bn": "বাগাভী, ইবন কাসীর ও মাআরিফুল কুরআন এদের নাম বলেন যাবানিয়া, জাহান্নামের প্রহরী। মাআরিফ বলে, শক্তি, তোষামোদ বা ঘুষ কোনো কিছু দিয়েই সেখানে কেউ এদের হাত থেকে ছাড়া পাবে না। এরপর লা ইয়া'সূনাল্লাহা মা আমারাহুম ওয়া ইয়াফ'আলূনা মা ইউ'মারূন: আল্লাহ তাদের যা আদেশ করেন তাতে তারা অবাধ্য হয় না, আর যা আদেশ পায় তা-ই করে। কুরতুবী বাক্য দুটিকে আলাদা করেন। প্রথমটির অর্থ, তাঁর হুকুমে তারা কিছু বাড়ায় না, কিছু কমায়ও না। দ্বিতীয়টির অর্থ, হুকুম পালন করে ঠিক সময়ে, দেরিও করে না, আগেও করে না। ইবন কাসীরের কথায়, চোখের পলক পরিমাণ দেরি না করে তারা ছুটে যায়, আর কখনো অক্ষম হয় না।"
          },
          {
            "en": "As-Sa'di notes that the clause is also praise of the noble angels, for their submission to Allah's command and their obedience in all He orders. The next verse, 66:7, turns to those who disbelieved: make no excuses today. This needs saying plainly. The verse describes the Fire, its keepers and its people as the text describes them, and licenses nothing against any living person or community. No reader is handed the keepers' work or the right to assign anyone to the Fire; the verse's own address is to believers, about themselves and their homes.",
            "bn": "সা'দী লক্ষ করেন, বাক্যটিতে সম্মানিত ফেরেশতাদের প্রশংসাও আছে: আল্লাহর হুকুমের প্রতি তাদের আত্মসমর্পণ, আর তাঁর প্রতিটি আদেশে তাদের আনুগত্য। পরের আয়াত, ৬৬:৭, ফেরে কাফিরদের দিকে: আজ কোনো অজুহাত দিয়ো না। কথাটা সোজাসুজি বলা দরকার। আয়াতটি আগুন, তার প্রহরী আর তার বাসিন্দাদের বর্ণনা দেয় ঠিক যেভাবে পাঠ বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কোনো পাঠকের হাতে প্রহরীদের কাজ তুলে দেওয়া হয়নি, কাউকে জাহান্নামী ঘোষণার অধিকারও নয়। আয়াতের সম্বোধন মুমিনদের প্রতি, তাদের নিজেদের আর তাদের ঘর নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Guarding Begins",
          "bn": "পাহারা শুরু হয় নিজের থেকে"
        },
        "p": [
          {
            "en": "Read with its commentators, the verse puts its harshness in one place only: with the keepers of the Fire. What it asks of the believer at home is what Ali (RA), Qatada, al-Hasan and al-Qurtubi name: teaching, training, commanding the good and forbidding the wrong, counsel, and a shepherd's care. As-Sa'di does speak of compelling those in one's charge to keep Allah's command, and the hadith of Sabra (RA) speaks of discipline at ten. Yet the word that recurs, from Ali (RA) to at-Tabari to al-Kiya, is teach, and teaching takes years.",
            "bn": "তাফসীরকারদের সঙ্গে পড়লে দেখা যায়, আয়াতের কঠোরতা কেবল একটিমাত্র জায়গায়: জাহান্নামের প্রহরীদের কাছে। ঘরে মুমিনের কাছে আয়াত যা চায়, তার নাম দিয়েছেন আলী (রাঃ), কাতাদা, হাসান ও কুরতুবী: শেখানো, আদব দেওয়া, ভালোর আদেশ আর মন্দের নিষেধ, নসিহত, আর রাখালের যত্ন। সা'দী অবশ্য অধীনদের আল্লাহর হুকুম মানতে বাধ্য করার কথা বলেন, আর সাবরা (রাঃ)-র হাদীসে ১০ বছর বয়সে শাসনের কথা আছে। তবু আলী (রাঃ) থেকে তাবারী হয়ে কিয়া পর্যন্ত যে শব্দ বারবার ফিরে আসে তা হলো শেখাও। আর শেখাতে বছরের পর বছর লাগে।"
          },
          {
            "en": "And the first object never drops away. No one can guard a family from a Fire he is walking toward himself, which is why anfusakum comes first. The surah's close, 66:10 to 66:12, sets the wives of Nuh (AS) and Lut (AS), whose marriage to two righteous servants availed them nothing against Allah, beside the wife of Fir'awn and Maryam (AS). The effort is commanded; the outcome is Allah's. And two verses on, 66:8 calls the same believers to sincere repentance.",
            "bn": "আর প্রথম কর্মটি কখনো বাদ পড়ে না। যে আগুনের দিকে কেউ নিজেই হাঁটছে, সে আগুন থেকে পরিবারকে বাঁচাতে পারে না। এ কারণেই আনফুসাকুম আগে। সূরার শেষে, ৬৬:১০ থেকে ৬৬:১২ আয়াতে, নূহ (আঃ) ও লূত (আঃ)-এর স্ত্রীদের কথা আসে। আল্লাহর দুই নেককার বান্দার স্ত্রী হয়েও আল্লাহর সামনে তা তাদের কোনো কাজে আসেনি। পাশেই আসে ফিরআউনের স্ত্রী আর মারইয়াম (আঃ)-এর কথা। চেষ্টা করার আদেশ আমাদের, ফলাফল আল্লাহর হাতে। আর দুই আয়াত পরে ৬৬:৮ একই মুমিনদের খাঁটি তওবার দিকে ডাকে।"
          }
        ]
      }
    ]
  },
  "66:8": {
    "sections": [
      {
        "h": {
          "en": "Before Excuses Run Out",
          "bn": "অজুহাতের দিন আসার আগে"
        },
        "p": [
          {
            "en": "Ya ayyuha-lladhina amanu tubu ila-llah: O you who believe, turn to Allah. The call comes straight after two others. 66:6 tells the believers to guard themselves and their families from a Fire whose fuel is people and stones. 66:7 then moves to the Day itself, where those who disbelieved are told to make no excuses, since they are repaid only for what they used to do. Against that shut door, 66:8 turns back to people who still live in the time of turning.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ তূবূ ইলাল্লাহ: হে মুমিনগণ, আল্লাহর দিকে ফিরে এসো। এ ডাকের ঠিক আগে আরও দুটি কথা এসেছে। ৬৬:৬ আয়াতে মুমিনদের বলা হয়েছে নিজেদের ও পরিবারকে সেই আগুন থেকে বাঁচাতে, যার জ্বালানি মানুষ আর পাথর। ৬৬:৭ আয়াত চলে যায় সেই দিনে, যেখানে কাফিরদের বলা হবে, আজ কোনো অজুহাত দেখিও না, তোমরা যা করতে কেবল তারই প্রতিফল পাচ্ছ। সে দরজা বন্ধ। তার পাশেই ৬৬:৮ ফিরে আসে তাদের কাছে, যাদের হাতে এখনো ফেরার সময় আছে।"
          },
          {
            "en": "At-Tabari explains tubu as: return from your sins to obedience of Allah, and to what makes Him pleased with you. Al-Qurtubi calls the clause a command to repentance and says it is an obligation on every individual, in every state and at every time. The surah has used the word already. 66:4 calls two of the Prophet's ﷺ wives to turn to Allah, and 66:5 names the repentant among the qualities it lists. Here the same call widens to all who believe.",
            "bn": "তাবারী তূবূ শব্দের ব্যাখ্যা দেন এভাবে: নিজেদের গুনাহ ছেড়ে আল্লাহর আনুগত্যের দিকে ফিরে এসো, ফিরে এসো সেই কাজের দিকে যাতে তিনি তোমাদের উপর সন্তুষ্ট হন। কুরতুবী বলেন, এটি তওবার আদেশ, আর তওবা প্রত্যেক মানুষের উপর ফরজ, সব অবস্থায়, সব সময়ে। এ সূরায় শব্দটা আগেও এসেছে। ৬৬:৪ আয়াতে নবী ﷺ-এর দুই স্ত্রীকে আল্লাহর দিকে ফিরতে বলা হয়েছে, আর ৬৬:৫ আয়াত যে গুণগুলো গুনেছে তার মধ্যে তওবাকারিণীও আছে। এখানে এসে সেই একই ডাক সব মুমিনের জন্য খুলে যায়।"
          },
          {
            "en": "One line on 66:7 itself. It describes those who disbelieved as they will stand on that Day, in the Qur'an's own words of condemnation. It records what the text records and licenses nothing against any living person or community; no reader is handed the verdict of that Day to pass on a neighbour now. The verse that follows sends the reader's eyes back to his own sins.",
            "bn": "৬৬:৭ নিয়ে একটি কথা। আয়াতটি কাফিরদের সেই দিনের অবস্থার বর্ণনা দেয়, কুরআনের নিজের নিন্দার ভাষায়। পাঠ যা বলে আয়াত শুধু ততটুকুই জানায়। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। সেই দিনের রায় নিয়ে প্রতিবেশীর বিচার করার ভার কোনো পাঠককে দেওয়া হয়নি। পরের আয়াত পাঠকের চোখ ফিরিয়ে দেয় তার নিজের গুনাহের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Milk Does Not Return",
          "bn": "দুধ আর বাঁটে ফেরে না"
        },
        "p": [
          {
            "en": "Tawbatan nasuha. At-Tabari glosses it as a return in which you never go back, and says the people of interpretation held the same. He gives it first from 'Umar (RA), through several chains from an-Nu'man ibn Bashir: sincere repentance is that a man repents of the bad deed and then never returns to it. One chain adds 'or does not want to return', and another has an-Nu'man reporting it from 'Umar while delivering a sermon. The definition is about what happens after the words.",
            "bn": "তাওবাতান নাসূহা। তাবারী এর অর্থ করেন এমন ফেরা, যার পরে আর কখনো পেছনে যাওয়া নেই। তিনি বলেন, ব্যাখ্যাকারেরাও এ কথাই বলেছেন। প্রথমে তিনি আনেন উমর (রাঃ)-এর বক্তব্য, নুমান ইবন বাশীর থেকে কয়েকটি সূত্রে: খাঁটি তওবা হলো, মানুষ মন্দ কাজ থেকে তওবা করবে, তারপর আর কখনো সেদিকে ফিরবে না। একটি সূত্রে আছে, অথবা ফেরার ইচ্ছাও রাখবে না। আরেক সূত্রে নুমান খুতবা দেওয়ার সময় উমর (রাঃ) থেকে কথাটি শোনান। সংজ্ঞাটা আসলে মুখের কথার পরে কী ঘটে, তা নিয়ে।"
          },
          {
            "en": "Others in at-Tabari say the same in fewer words. Ibn Mas'ud (RA): he repents and does not return. Ibn Abbas: that its owner does not go back to the sin he repented of. Mujahid: they ask forgiveness and do not return. Ad-Dahhak: you turn away from the sin and never go back to it. The Muyassar folds the line into its paraphrase: return from your sins to obedience of Allah, a return with no disobedience after it.",
            "bn": "তাবারীর কাছে আরও কয়েকজন একই কথা বলেন আরও সংক্ষেপে। ইবন মাসউদ (রাঃ): তওবা করে, আর ফেরে না। ইবন আব্বাস (রাঃ): যে গুনাহ থেকে তওবা করেছে, সে আর সে গুনাহে ফিরবে না। মুজাহিদ: তারা ইস্তিগফার করে, তারপর আর ফেরে না। দাহহাক: গুনাহ থেকে সরে আসবে, তারপর কখনো আর সেদিকে যাবে না। মুয়াসসার কথাটা নিজের ব্যাখ্যার মধ্যেই বুনে দেয়: গুনাহ ছেড়ে আল্লাহর আনুগত্যে ফিরে এসো, এমনভাবে যে তার পরে আর নাফরমানি নেই।"
          },
          {
            "en": "The image of milk comes from two of the commentaries. Al-Baghawi attributes to 'Umar, Ubayy and Mu'adh: one repents and does not return to the sin, as milk does not return to the udder. Al-Qurtubi gives it as the first of twenty-three sayings, reported from 'Umar, Ibn Mas'ud, Ubayy ibn Ka'b and Mu'adh ibn Jabal, and adds that Mu'adh traced it to the Prophet ﷺ. Ibn Kathir cites a version through Ibn Mas'ud traced to the Prophet ﷺ in Imam Ahmad, notes that only Ibrahim al-Hajari carries it and he is weak, and judges the Companion's own saying sounder.",
            "bn": "দুধের উপমাটা পাওয়া যায় দুটি তাফসীরে। বাগাভী এটিকে উমর, উবাই ও মুআয (রাঃ)-এর কথা বলে উল্লেখ করেন: তওবা করবে, তারপর আর গুনাহে ফিরবে না, যেমন দোয়ানো দুধ আর বাঁটে ফেরে না। কুরতুবী তেইশটি মতের প্রথমটি হিসেবে এটি আনেন। তিনি জানান, কথাটি উমর, ইবন মাসউদ, উবাই ইবন কাব ও মুআয ইবন জাবাল (রাঃ) থেকে বর্ণিত, আর মুআয (রাঃ) এটিকে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন। ইবন কাসীর ইমাম আহমাদের কাছ থেকে ইবন মাসউদ (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি রূপ উল্লেখ করেন। তিনি বলেন, এটি কেবল ইবরাহীম আল-হাজারীর সূত্রে এসেছে, আর তিনি দুর্বল। তাঁর বিচারে সাহাবীর নিজের কথা হিসেবেই বর্ণনাটি বেশি নির্ভরযোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Pure Honey, Firm Stitching",
          "bn": "খাঁটি মধু, মজবুত সেলাই"
        },
        "p": [
          {
            "en": "What does nasuh add to tawbah? Qatada, in at-Tabari, answers: the repentance that is truthful and sincere. Ibn Zayd says it is the true repentance, where the person knows it is honest regret for his error and love of returning to obedience, and that, he says, is nasuh. Ibn Kathir describes it as truthful and firm: it erases the bad deeds before it, gathers up the scattered state of the penitent, and holds him back from the base things he used to do.",
            "bn": "তওবার সঙ্গে নাসূহ শব্দটি কী যোগ করে? তাবারীর বর্ণনায় কাতাদা বলেন: যে তওবা সত্য ও আন্তরিক। ইবন যায়দ বলেন, এটি সেই সত্যিকারের তওবা, যেখানে মানুষ জানে তার অনুশোচনা খাঁটি, আর আনুগত্যে ফেরার জন্য তার মনে টান আছে। তাঁর ভাষায়, এটাই নাসূহ। ইবন কাসীর একে বলেন সত্য ও দৃঢ় তওবা। এমন তওবা আগের গুনাহগুলো মুছে দেয়, তওবাকারীর ছড়িয়ে-ছিটিয়ে যাওয়া অবস্থাকে গুছিয়ে আনে, আর যে হীন কাজে সে জড়িয়ে ছিল তা থেকে তাকে আটকে রাখে।"
          },
          {
            "en": "Al-Qurtubi traces the word to purity: honey is called nasih when it is clear of its wax. Others take it from nisaha, sewing, and he gives two ways to read that. Such repentance makes the person's obedience firm and secure, as a tailor fastens a garment with his stitching; or it joins him to the friends of Allah and binds him to them, as the tailor joins one piece of cloth to another. Ma'arif al-Qur'an keeps both lines: sincere and free of pretence, or the mending of a torn garment of good deeds.",
            "bn": "কুরতুবী শব্দটির মূল খোঁজেন খাঁটিত্বে। মোম থেকে আলাদা হয়ে পরিষ্কার হলে মধুকে বলা হয় নাসিহ। কেউ কেউ শব্দটি নেন নিসাহা থেকে, যার অর্থ সেলাই। কুরতুবী এর দুটি ব্যাখ্যা দেন। দর্জি যেমন সেলাই করে কাপড় মজবুত করে, এমন তওবা তেমনি বান্দার আনুগত্যকে পোক্ত করে। অথবা দর্জি যেমন কাপড়ের একটি টুকরো আরেকটির সঙ্গে জোড়ে, এ তওবা তেমনি তাকে আল্লাহর ওলিদের সঙ্গে জুড়ে দেয়। মাআরিফুল কুরআন দুটি অর্থই রাখে: লোক দেখানো ভাব থেকে মুক্ত আন্তরিক তওবা, অথবা নেক আমলের ছেঁড়া কাপড় রিফু করা।"
          },
          {
            "en": "As-Sa'di reads the word by its reach. The repentance meant, he says, is general and covers every sin; the servant binds himself to it for Allah, wanting nothing by it but His face and nearness to Him, and keeps to it in all his states. Al-Qurtubi also quotes Sa'id ibn Jubayr: it is the repentance that is accepted, and it needs three things, fear that it will not be accepted, hope that it will, and constant obedience.",
            "bn": "সা'দী শব্দটি পড়েন তার পরিধি দিয়ে। তাঁর মতে এখানে উদ্দেশ্য সর্বব্যাপী তওবা, যা সব গুনাহকে ঘিরে রাখে। বান্দা আল্লাহর জন্যই এর অঙ্গীকার করে, এতে আল্লাহর সন্তুষ্টি আর তাঁর নৈকট্য ছাড়া আর কিছু চায় না, আর সব অবস্থায় তার উপর অটল থাকে। কুরতুবী সাঈদ ইবন জুবায়রের কথাও আনেন: এটি কবুল হওয়া তওবা, আর এর জন্য তিনটি জিনিস লাগে। কবুল না হওয়ার ভয়, কবুল হওয়ার আশা, আর লাগাতার আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Nasuh or Nusuh",
          "bn": "নাসূহ না নুসূহ"
        },
        "p": [
          {
            "en": "The readers differed over one vowel. At-Tabari reports that the general body of readers in the cities, except 'Asim, read nasuhan with an open nun, as a quality of the repentance, and that 'Asim is reported to have read nusuhan, with a damma, as a verbal noun, from the expression nasaha fulanun li-fulanin nusuhan, he gave someone sincere counsel. Al-Qurtubi names al-Hasan, Kharija and Abu Bakr from 'Asim for the damma; al-Baghawi names al-Hasan and Abu Bakr from 'Asim.",
            "bn": "একটি স্বরচিহ্ন নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, আসিম ছাড়া বিভিন্ন শহরের সাধারণ কারীরা পড়েছেন নাসূহান, নূনে যবর দিয়ে, তওবার গুণ হিসেবে। আর আসিম সম্পর্কে বর্ণিত আছে, তিনি পড়েছেন নুসূহান, পেশ দিয়ে, ক্রিয়াবাচক বিশেষ্য হিসেবে। আরবিতে বলা হয় নাসাহা ফুলানুন লি-ফুলানিন নুসূহান, অর্থাৎ সে অমুককে আন্তরিকভাবে উপদেশ দিল। কুরতুবী পেশের পাঠ উল্লেখ করেন হাসান, খারিজা আর আসিম থেকে আবু বকরের সূত্রে। বাগাভী নাম নেন হাসান আর আসিম থেকে আবু বকরের।"
          },
          {
            "en": "Each vowel bends the sense a little. On the common reading, al-Qurtubi compares the pattern to imra'atun sabur, a very patient woman: a repentance that reaches the utmost in sincere counsel. Al-Baghawi says it counsels its owner to leave off returning to what he repented of. On the damma, al-Qurtubi gives: a repentance of sincere counsel to yourselves, close to Sa'id ibn al-Musayyab's gloss that he also quotes, a repentance by which you counsel your own selves; and he cites al-Mubarrad: a repentance possessed of sincerity. At-Tabari judges the open vowel the more correct, since the authorities agree on it. Both readings are reported here; this article ranks neither.",
            "bn": "প্রতিটি স্বরচিহ্নে অর্থ একটু করে বাঁক নেয়। প্রচলিত পাঠে কুরতুবী শব্দের গড়নকে তুলনা করেন ইমরাআতুন সাবূর কথার সঙ্গে, যার মানে খুব ধৈর্যশীল নারী। তাহলে অর্থ দাঁড়ায়: আন্তরিকতায় চূড়ান্ত পর্যায়ে পৌঁছানো তওবা। বাগাভীর মতে এ তওবা তার মালিককে উপদেশ দেয়, যা থেকে তওবা করেছে সেদিকে আর ফিরো না। পেশের পাঠে কুরতুবীর ব্যাখ্যা: নিজেদের প্রতি আন্তরিক কল্যাণকামনার তওবা। কুরতুবী সাঈদ ইবনুল মুসাইয়্যিবের যে ব্যাখ্যা আনেন, সেটিও এর কাছাকাছি: এমন তওবা, যা দিয়ে তোমরা নিজেদের কল্যাণ চাও। কুরতুবী মুবাররাদের কথাও আনেন: আন্তরিকতাসম্পন্ন তওবা। তাবারী যবরের পাঠকেই বেশি সঠিক মনে করেন, কারণ প্রামাণ্য আলেমরা এতে একমত। এখানে দুটি পাঠই উল্লেখ করা হলো, কোনোটিকে প্রাধান্য দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole Person Turns",
          "bn": "পুরো মানুষটাই ফেরে"
        },
        "p": [
          {
            "en": "Al-Kalbi, quoted by al-Qurtubi, al-Baghawi and Ma'arif al-Qur'an, divides the work among the faculties: regret in the heart, asking forgiveness with the tongue, and holding back with the body; al-Qurtubi's wording adds a settled confidence that he will not return. Al-Qurazi, in al-Qurtubi and al-Baghawi, gathers it in four things: asking forgiveness with the tongue, stopping with the body, intending in the heart never to return, and leaving bad companions. Al-Hasan, in Ibn Kathir, puts it as feeling: hate the sin as you once loved it, and ask forgiveness whenever you remember it.",
            "bn": "কালবীর কথা আনেন কুরতুবী, বাগাভী ও মাআরিফুল কুরআন। তিনি কাজটা ভাগ করে দেন মানুষের বিভিন্ন অংশের মধ্যে: অন্তরে অনুশোচনা, জিহ্বায় ইস্তিগফার, আর শরীর দিয়ে গুনাহ থেকে বিরত থাকা। কুরতুবীর বর্ণনায় এর সঙ্গে আছে, আর না ফেরার ব্যাপারে মনের স্থির আস্থা। কুরতুবী ও বাগাভী কুরাযীর কথা আনেন, যিনি একে চারটি জিনিসে গুছিয়েছেন: জিহ্বায় ইস্তিগফার, শরীরে গুনাহ ছেড়ে দেওয়া, অন্তরে আর না ফেরার সংকল্প, আর খারাপ সঙ্গ ত্যাগ করা। ইবন কাসীরের বর্ণনায় হাসান কথাটা বলেন অনুভূতির ভাষায়: গুনাহকে যতটা ভালোবেসেছিলে ততটাই ঘৃণা করো, আর যখনই মনে পড়ে, ইস্তিগফার করো।"
          },
          {
            "en": "The familiar conditions appear here as the tafsirs frame them. Ibn Kathir writes that the scholars said sincere repentance is to stop the sin now, regret what is past, and resolve not to do it again; and if the right belongs to a human being, to return it to him in the proper way. Ma'arif al-Qur'an, citing Mazhari, reports 'Ali (RA) naming six elements, among them making up missed duties, restoring usurped rights and asking pardon of the person wronged, and says all scholars accept them, some briefly and some in detail.",
            "bn": "পরিচিত শর্তগুলো এখানে আসে তাফসীরকারদের নিজেদের ভাষায়। ইবন কাসীর লেখেন, আলেমরা বলেছেন: খাঁটি তওবা হলো এখনই গুনাহ ছেড়ে দেওয়া, অতীতের জন্য অনুশোচনা করা, আর ভবিষ্যতে না করার দৃঢ় সংকল্প নেওয়া। আর হকটা যদি কোনো মানুষের হয়, তবে যথাযথ পথে তা তাকে ফিরিয়ে দেওয়া। মাআরিফুল কুরআন মাযহারীর বরাতে আলী (রাঃ)-এর ছয়টি উপাদানের কথা জানায়। এর মধ্যে আছে ছুটে যাওয়া ফরজ আদায় করা, ছিনিয়ে নেওয়া হক ফিরিয়ে দেওয়া, আর যার উপর জুলুম হয়েছে তার কাছে ক্ষমা চাওয়া। মাআরিফ বলে, সব আলেমই এগুলো মানেন, কেউ সংক্ষেপে বলেছেন, কেউ বিস্তারিত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Owed Goes Back",
          "bn": "যার পাওনা, তাকে ফেরত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a whole discussion to what repentance requires. A sin against Allah's right, such as abandoning prayer, is not repented of until regret is joined by making up what was missed, and so with fasting and zakat. Where retaliation or the penalty for slander is due, the person submits to it if it is sought; if he is pardoned, regret and resolve suffice, and blood money agreed instead is paid, as 2:178 says. A wrong against people requires returning the thing to its owner, or a resolve to return it at the first chance.",
            "bn": "তওবার জন্য কী কী লাগে, কুরতুবী তা নিয়ে আলাদা একটি আলোচনা করেছেন। গুনাহটা যদি আল্লাহর হকে হয়, যেমন নামাজ ছেড়ে দেওয়া, তবে অনুশোচনার সঙ্গে ছুটে যাওয়া নামাজ কাযা না করা পর্যন্ত তওবা পূর্ণ হয় না। রোজা আর যাকাতের বেলাতেও একই কথা। কিসাস বা অপবাদের হদ্দ পাওনা থাকলে, তা দাবি করা হলে নিজেকে সঁপে দিতে হবে। মাফ পেলে অনুশোচনা আর সংকল্পই যথেষ্ট। আর কিসাসের বদলে রক্তমূল্যে মীমাংসা হলে তা আদায় করতে হবে, যেমন ২:১৭৮ আয়াতে আছে। মানুষের উপর করা জুলুমে জিনিসটা মালিককে ফিরিয়ে দিতে হবে, না পারলে প্রথম সুযোগেই ফেরত দেওয়ার সংকল্প রাখতে হবে।"
          },
          {
            "en": "Ibn Kathir raises a further question. Does sincere repentance require keeping to it until death, as the words never return in the reports suggest? Or is the resolve not to return enough to wipe out the past, so that a later fall does not undo what was forgiven? He cites a report for each side, then gives the first an argument from the greater to the lesser, and closes with: and Allah knows best. The question is set down here as he frames it.",
            "bn": "ইবন কাসীর আরেকটি প্রশ্ন তোলেন। খাঁটি তওবার শর্ত কি মৃত্যু পর্যন্ত তার উপর টিকে থাকা, যেমন বর্ণনাগুলোর 'আর কখনো ফিরবে না' কথাটা ইঙ্গিত দেয়? নাকি আর না ফেরার সংকল্পই অতীত মুছে যাওয়ার জন্য যথেষ্ট, ফলে পরে আবার পা পিছলে গেলেও যা মাফ হয়েছে তা নষ্ট হয় না? তিনি দুই পক্ষের জন্যই একটি করে বর্ণনা উল্লেখ করেন। তারপর প্রথম পক্ষের পক্ষে বড় থেকে ছোটর দিকে একটি যুক্তি দেন, আর শেষ করেন এই বলে: আল্লাহই ভালো জানেন। প্রশ্নটা এখানে রাখা হলো ঠিক যেভাবে তিনি তুলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Worded as Certainty",
          "bn": "আশার ভাষায় নিশ্চয়তা"
        },
        "p": [
          {
            "en": "'Asa rabbukum: perhaps your Lord. Ibn Kathir says 'asa from Allah is binding, and al-Qurtubi that it is a certainty. Ma'arif al-Qur'an reads it as a promise worded as hope, to show that repentance and good deeds are not an equal price for Paradise and forgiveness, which rest on Allah's grace. At-Tabari explains the promise: He erases the bad deeds you have already done, and admits you to gardens with rivers flowing beneath their trees. The Muyassar says beneath their palaces.",
            "bn": "আসা রাব্বুকুম: হয়তো তোমাদের রব। ইবন কাসীর বলেন, আল্লাহর পক্ষ থেকে আসা শব্দটি অবশ্যম্ভাবী বিষয় বোঝায়। কুরতুবীও বলেন, এটি নিশ্চিত। মাআরিফুল কুরআনের মতে এটি আশার ভাষায় দেওয়া প্রতিশ্রুতি। এভাবে বলার কারণ, তওবা বা নেক আমল জান্নাত ও মাগফিরাতের সমান দাম নয়। এগুলো আল্লাহর অনুগ্রহের উপর নির্ভর করে। তাবারী প্রতিশ্রুতিটা খুলে বলেন: তোমাদের আগে করা মন্দ কাজগুলো তিনি মুছে দেবেন, আর এমন বাগানে প্রবেশ করাবেন যার গাছের নিচ দিয়ে নদী বয়ে চলে। মুয়াসসার বলে, প্রাসাদের নিচ দিয়ে।"
          },
          {
            "en": "Two sayings of the Prophet ﷺ are attached. Ibn Kathir cites Ibn Mas'ud's report and names Ibn Majah among its narrators. Ibn Majah records it (4252) from Ibn Ma'qil: 'I entered with my father upon 'Abdullah, and I heard him say: The Messenger of Allah ﷺ said: \"Regret is repentance.\" My father said: Did you hear the Prophet ﷺ say: \"Regret is repentance?\" He said: Yes.' Al-Qurtubi ties 'asa to another, which Ibn Majah records (4250): 'The one who repents from sin is like one who did not sin.' Ibn Majah records no grading of his own for either, so none is claimed.",
            "bn": "নবী ﷺ-এর দুটি বাণী এ আয়াতের সঙ্গে যুক্ত। ইবন কাসীর ইবন মাসউদ (রাঃ)-এর বর্ণনা আনেন এবং এর বর্ণনাকারীদের মধ্যে ইবন মাজাহর নাম উল্লেখ করেন। ইবন মাজাহ ইবন মা'কিল থেকে বর্ণনাটি এনেছেন (৪২৫২): \"আমি আমার বাবার সঙ্গে আবদুল্লাহর কাছে গেলাম। শুনলাম তিনি বলছেন: রাসূলুল্লাহ ﷺ বলেছেন, 'অনুশোচনাই তওবা।' আমার বাবা জিজ্ঞেস করলেন: আপনি কি নবী ﷺ-কে বলতে শুনেছেন, 'অনুশোচনাই তওবা'? তিনি বললেন: হ্যাঁ।\" কুরতুবী আসা শব্দটিকে আরও একটি বাণীর সঙ্গে মেলান, যা ইবন মাজাহ বর্ণনা করেছেন (৪২৫০): \"গুনাহ থেকে তওবাকারী ঠিক তার মতো, যার কোনো গুনাহ নেই।\" কোনোটির বেলাতেই ইবন মাজাহ নিজে কোনো মান উল্লেখ করেননি, তাই এখানেও কোনো মান দাবি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Complete Our Light",
          "bn": "আমাদের নূর পূর্ণ করে দাও"
        },
        "p": [
          {
            "en": "Yawma la yukhzi-llahu-n-nabiyya walladhina amanu ma'ah. Al-Qurtubi and al-Baghawi take yukhzi here as punishing: He will not punish the Prophet ﷺ nor those who believed with him, al-Baghawi adding by entry into the Fire. Then nuruhum yas'a: at-Tabari has their light running before them, and reads bi-aymanihim as their records in their right hands. Al-Baghawi and the Muyassar set the walk on the Sirat, the Muyassar saying the light is in measure with their deeds. 57:12 shows the same light.",
            "bn": "ইয়াওমা লা ইউখযিল্লাহুন নাবিয়্যা ওয়াল্লাযীনা আমানূ মাআহ। কুরতুবী ও বাগাভী এখানে ইউখযী শব্দের অর্থ নেন শাস্তি দেওয়া: সেদিন আল্লাহ নবী ﷺ-কে শাস্তি দেবেন না, তাঁর সঙ্গে যারা ঈমান এনেছে তাদেরও না। বাগাভী যোগ করেন, জাহান্নামে প্রবেশ করিয়ে শাস্তি দেবেন না। তারপর নূরুহুম ইয়াসআ: তাবারীর ব্যাখ্যায় তাদের নূর তাদের সামনে ছুটে চলবে, আর বি-আইমানিহিম মানে তাদের ডান হাতে থাকবে তাদের আমলনামা। বাগাভী ও মুয়াসসার এ পথচলাকে রাখেন পুলসিরাতের উপর। মুয়াসসার বলে, নূর হবে তাদের আমলের পরিমাণ অনুযায়ী। ৫৭:১২ আয়াতেও একই নূরের ছবি।"
          },
          {
            "en": "Rabbana atmim lana nurana. Ibn Kathir reports from Mujahid, ad-Dahhak and al-Hasan that the believers say this when they see the hypocrites' light put out; al-Qurtubi gives it from Ibn Abbas and Mujahid. At-Tabari says they ask that their light stay until they cross the Sirat, when the hypocrites say, in 57:13, wait for us, that we may borrow from your light. He quotes al-Hasan: everyone is given light, believer and hypocrite; the hypocrite's is put out, and the believer fears for his own. That scene describes the Day and licenses nothing against any living person.",
            "bn": "রাব্বানা আতমিম লানা নূরানা। ইবন কাসীর মুজাহিদ, দাহহাক ও হাসান থেকে বর্ণনা করেন, মুনাফিকদের নূর নিভে যেতে দেখে মুমিনরা এ কথা বলবে। কুরতুবী একই কথা আনেন ইবন আব্বাস ও মুজাহিদ থেকে। তাবারী বলেন, তারা চাইবে পুলসিরাত পার হওয়া পর্যন্ত তাদের নূর যেন টিকে থাকে। সেটা সেই মুহূর্ত, যখন মুনাফিকরা বলবে, ৫৭:১৩ আয়াতের ভাষায়: আমাদের জন্য একটু থামো, তোমাদের নূর থেকে কিছু নিয়ে নিই। তাবারী হাসানের কথা আনেন: মুমিন ও মুনাফিক সবাইকে নূর দেওয়া হবে। মুনাফিকের নূর নিভে যাবে, আর মুমিন নিজের নূর নিয়ে ভয় পাবে। এ দৃশ্য সেই দিনের বর্ণনা। আজকের কোনো মানুষের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "Waghfir lana: at-Tabari explains, cover our sins and do not expose us by punishing us for them; and You are able to complete our light, forgive our sins and do all else. As-Sa'di says Allah answers their prayer, and the light they carry brings them to the Gardens; and calls all of it the fruit of sincere repentance. The verse ends where it began. Those who turned to Allah in this life are still asking forgiveness on the bridge.",
            "bn": "ওয়াগফির লানা: তাবারী ব্যাখ্যা করেন, আমাদের গুনাহ ঢেকে দাও, শাস্তি দিয়ে আমাদের লাঞ্ছিত করো না। আর তুমি আমাদের নূর পূর্ণ করতে, গুনাহ মাফ করতে, সবকিছুতেই সক্ষম। সা'দী বলেন, আল্লাহ তাদের দোয়া কবুল করবেন, আর তাদের সঙ্গের নূর তাদের জান্নাত পর্যন্ত পৌঁছে দেবে। তাঁর মতে এ সবই খাঁটি তওবার ফল। আয়াতটি যেখানে শুরু হয়েছিল, সেখানেই শেষ হয়। দুনিয়ায় যারা আল্লাহর দিকে ফিরেছিল, পুলসিরাতের উপরেও তারা মাগফিরাতই চাইছে।"
          }
        ]
      }
    ]
  },
  "66:10": {
    "sections": [
      {
        "h": {
          "en": "An Example Struck for Disbelievers",
          "bn": "কাফিরদের জন্য পেশ করা দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Daraba Allahu mathalan lil-ladhina kafaru: Allah has struck an example for those who disbelieved. The verse comes straight after 66:9, where the Prophet ﷺ is told to strive against the disbelievers and the hypocrites, and straight before 66:11, which sets Pharaoh's wife as an example for those who believed. At-Tabari reads the example broadly: it is struck for those who disbelieved among people and the rest of creation. The example itself is two women, the wife of Nuh (AS) and the wife of Lut (AS).",
            "bn": "দারাবাল্লাহু মাসালান লিল্লাযীনা কাফারু: যারা কুফরি করেছে, তাদের জন্য আল্লাহ একটি দৃষ্টান্ত পেশ করেছেন। এর ঠিক আগে ৬৬:৯ আয়াতে নবী ﷺ-কে কাফির ও মুনাফিকদের বিরুদ্ধে জিহাদ করতে বলা হয়েছে। ঠিক পরে ৬৬:১১ আয়াতে ঈমানদারদের জন্য দৃষ্টান্ত হিসেবে আসছে ফেরাউনের স্ত্রীর কথা। তাবারী দৃষ্টান্তটিকে বিস্তৃত অর্থে নেন: মানুষ ও বাকি সৃষ্টির মধ্যে যারাই কুফরি করেছে, সবার জন্য এটি। আর দৃষ্টান্ত হলো দুজন নারী, নূহ (আঃ)-এর স্ত্রী আর লূত (আঃ)-এর স্ত্রী।"
          },
          {
            "en": "What exactly is the example meant to show? Ibn Kathir answers at the very start of his comment. It concerns the disbelievers in their mixing with the Muslims and living among them, and it shows that none of this will profit them or avail them with Allah if faith is not present in their hearts. The Muyassar frames it the same way, naming the disbelievers' mixing with the Muslims, their nearness to them and their living alongside them, none of which benefits them because they disbelieved in Allah.",
            "bn": "দৃষ্টান্তটি ঠিক কী দেখাতে চায়? ইবন কাসীর তাঁর আলোচনার শুরুতেই জবাব দেন। কথাটা সেই কাফিরদের নিয়ে, যারা মুসলিমদের সঙ্গে মেলামেশা করে, তাদের মধ্যে বসবাস করে। অন্তরে ঈমান না থাকলে এসবের কিছুই আল্লাহর কাছে তাদের কাজে আসবে না, কোনো উপকারও করবে না। মুয়াসসারও একই কাঠামোয় বলে। মুসলিমদের সঙ্গে মেলামেশা, তাদের কাছাকাছি থাকা, তাদের সঙ্গে জীবন কাটানো, এর কোনোটাই তাদের উপকারে আসে না, কারণ তারা আল্লাহর সঙ্গে কুফরি করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wives of Two Righteous Servants",
          "bn": "দুই নেককার বান্দার স্ত্রী"
        },
        "p": [
          {
            "en": "Kanata tahta 'abdayni min 'ibadina salihayn: the two were under two of Our servants, righteous ones. At-Tabari and as-Sa'di both name the two servants plainly as Nuh and Lut. Ibn Kathir fills in what 'under' meant: two prophets and messengers, with whom the women kept company night and day, who ate with them, slept beside them and lived with them in the closest companionship there is. The Muyassar says they were in the 'isma, the marriage bond, of two righteous servants.",
            "bn": "কানাতা তাহতা আবদাইনি মিন ইবাদিনা সালিহাইন: তারা দুজন ছিল আমার বান্দাদের মধ্য থেকে দুই নেককার বান্দার অধীনে। তাবারী ও সা'দী দুজনেই স্পষ্ট বলেন, এই দুই বান্দা হলেন নূহ ও লূত। 'অধীনে' বলতে কী বোঝায়, ইবন কাসীর তা খুলে বলেন। তাঁরা ছিলেন দুজন নবী ও রাসূল। দিনরাত এই নারীরা তাঁদের সঙ্গে থাকত, তাঁরা একসঙ্গে খেতেন, এক বিছানায় শুতেন, যত ঘনিষ্ঠভাবে একসঙ্গে থাকা যায় তেমনভাবেই থাকতেন। মুয়াসসারের ভাষায়, তারা ছিল দুই নেককার বান্দার ইসমাতে, অর্থাৎ বিবাহবন্ধনে।"
          },
          {
            "en": "Notice how the verse speaks of the husbands. Allah calls them two of Our servants and adds salihayn, righteous. Al-Qurtubi, on the next clause, says Nuh and Lut did not avail their wives anything despite their honour with Allah. Nothing in this verse, or in any commentary read for it, lays the women's choice at the prophets' door. The parable needs the husbands to be the best of men; that is its whole force. If even they could not shield a wife, no lesser tie will shield anyone.",
            "bn": "স্বামীদের কথা আয়াত কীভাবে বলছে, খেয়াল করুন। আল্লাহ তাঁদের বলছেন 'আমার বান্দাদের মধ্যে দুজন', সঙ্গে জুড়ে দিচ্ছেন সালিহাইন, নেককার। পরের অংশের ব্যাখ্যায় কুরতুবী বলেন, আল্লাহর কাছে এত সম্মানিত হয়েও নূহ ও লূত স্ত্রীদের কোনো কাজে আসেননি। এ আয়াতে বা এর জন্য পড়া কোনো তাফসীরে স্ত্রীদের বেছে নেওয়া পথের দায় নবীদের উপর চাপানো হয়নি। দৃষ্টান্তটির শক্তিই এখানে যে স্বামীরা ছিলেন শ্রেষ্ঠ মানুষ। তাঁরাই যখন স্ত্রীকে রক্ষা করতে পারেননি, তখন এর চেয়ে দুর্বল কোনো সম্পর্ক কাউকে রক্ষা করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Betrayal Not of the Bed",
          "bn": "দাম্পত্যের খিয়ানত নয়"
        },
        "p": [
          {
            "en": "Then comes fa-khanatahuma: and they betrayed them. Before anything else, the commentators settle what this betrayal was not. Ibn Kathir says plainly that it does not mean indecency but religion, since the wives of the prophets are protected from falling into indecency out of the sanctity of the prophets, as he had set out in his commentary on Surat an-Nur. He then quotes Ibn 'Abbas (RA) on this very word: they did not commit zina. At-Tabari records ad-Dahhak saying that no wife of a prophet ever committed unchastity.",
            "bn": "তারপর আসে ফাখানাতাহুমা: আর তারা দুজন তাঁদের সঙ্গে খিয়ানত করল। অন্য কিছুর আগে তাফসীরকারেরা পরিষ্কার করে দেন, এই খিয়ানত কী ছিল না। ইবন কাসীর সোজা বলেন, এখানে অশ্লীলতা উদ্দেশ্য নয়, উদ্দেশ্য দ্বীন। কারণ নবীদের মর্যাদার খাতিরে তাঁদের স্ত্রীরা অশ্লীলতায় জড়িয়ে পড়া থেকে সুরক্ষিত, যা তিনি সূরা নূরের তাফসীরে আগেই আলোচনা করেছেন। এরপর তিনি ঠিক এই শব্দের ব্যাখ্যায় ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা দুজন যিনা করেনি। তাবারী দাহহাকের উক্তি বর্ণনা করেন: কোনো নবীর স্ত্রী কখনো ব্যভিচার করেনি।"
          },
          {
            "en": "As-Sa'di spells it out. The betrayal was in religion, in that they followed a religion other than their husbands', and that is what is meant, not a betrayal of lineage or of the marriage bed. No wife of a prophet ever fell into unchastity, he says, and Allah would never make the wife of any of His prophets unchaste. Al-Baghawi opens his comment with the same words from Ibn 'Abbas (RA). Al-Qurtubi, after giving them, adds that al-Qushayri reported this as the consensus of the commentators.",
            "bn": "সা'দী কথাটা খোলাখুলি বলেন। খিয়ানত ছিল দ্বীনের ব্যাপারে: তারা স্বামীদের দ্বীন ছেড়ে অন্য দ্বীনের উপর ছিল। খিয়ানত বলতে এটাই বোঝানো হয়েছে, বংশ বা দাম্পত্য শয্যার খিয়ানত নয়। তাঁর ভাষায়, কোনো নবীর স্ত্রী কখনো ব্যভিচারে লিপ্ত হয়নি, আর আল্লাহ তাঁর কোনো নবীর স্ত্রীকে ব্যভিচারিণী বানাবেন, এমন হওয়ার নয়। বাগাভীও তাঁর ব্যাখ্যা শুরু করেন ইবন আব্বাস (রাঃ)-এর এই একই কথা দিয়ে। কুরতুবী কথাটি উল্লেখ করে যোগ করেন, কুশাইরীর বর্ণনামতে এ বিষয়ে মুফাসসিরদের ইজমা রয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guests Exposed, a Prophet Mocked",
          "bn": "মেহমানের খবর, নবীকে বিদ্রূপ"
        },
        "p": [
          {
            "en": "So what did the betrayal look like? The answer most of these commentaries carry is from Ibn 'Abbas (RA), which at-Tabari gives through two chains reaching Sulayman ibn Qays: Nuh's wife used to tell people that he was mad, and Lut's wife used to point out his guests. At-Tabari's own summary before the reports says the same: Nuh's wife was a disbeliever who told people her husband was mad, and Lut kept his guests hidden while she gave them away. Ibn Kathir and al-Qurtubi both carry this report too.",
            "bn": "তাহলে খিয়ানতের চেহারাটা কেমন ছিল? এই তাফসীরগুলোর বেশিরভাগ যে জবাব এনেছে, তা ইবন আব্বাস (রাঃ)-এর। তাবারী সুলাইমান ইবন কাইস পর্যন্ত দুটি সনদে তা বর্ণনা করেন: নূহের স্ত্রী লোকদের বলত, তিনি পাগল। আর লূতের স্ত্রী তাঁর মেহমানদের খবর দিয়ে দিত। বর্ণনাগুলোর আগে তাবারী নিজের সারকথাতেও এটাই বলেন। নূহের স্ত্রী ছিল কাফির, লোকদের বলত তার স্বামী পাগল। আর লূত মেহমানদের গোপন রাখতেন, স্ত্রী তাদের ধরিয়ে দিত। ইবন কাসীর ও কুরতুবীও এই বর্ণনা এনেছেন।"
          },
          {
            "en": "A second report from Ibn 'Abbas (RA), through al-'Awfi, which at-Tabari and Ibn Kathir both give, adds detail. Nuh's wife would watch for her husband's secret, and when anyone came to believe with Nuh she would inform the tyrants among his people. Lut's wife, whenever someone stayed with Lut as a guest, would tell the people of the city who did evil. Al-Baghawi adds how the signal was given: if a guest arrived by night she lit a fire, and if by day she made smoke. Al-Qurtubi gives the smoke as one view, introduced with 'it is said'.",
            "bn": "আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা তাবারী ও ইবন কাসীর দুজনেই এনেছেন, তাতে আরও খুঁটিনাটি আছে। নূহের স্ত্রী স্বামীর গোপন কথার খোঁজ রাখত। কেউ নূহের সঙ্গে ঈমান আনলেই সে তাঁর কওমের জালিম নেতাদের জানিয়ে দিত। আর লূতের কাছে কেউ মেহমান হয়ে এলেই তাঁর স্ত্রী শহরের সেই লোকদের খবর দিত, যারা মন্দ কাজে লিপ্ত ছিল। সংকেত কীভাবে দেওয়া হতো, বাগাভী তা যোগ করেন: রাতে মেহমান এলে সে আগুন জ্বালাত, দিনে এলে ধোঁয়া দিত। কুরতুবী ধোঁয়ার কথাটি আনেন 'বলা হয়' দিয়ে, একটি মত হিসেবে।"
          },
          {
            "en": "One answer deserves to be kept for its honesty. At-Tabari records that Abu Mu'awiya al-Bajali asked Sa'id ibn Jubayr what the betrayal of Lut's wife and Nuh's wife had been. Sa'id said that Lut's wife used to point out the guests; as for Nuh's wife, he had no knowledge of her. Ibn Kathir, by contrast, lists Sa'id among those who said the same as al-'Awfi's report, which covers both women. The two sources do not line up here, and the plain admission in at-Tabari is worth keeping beside the fuller account.",
            "bn": "একটি জবাব তার সততার জন্য মনে রাখার মতো। তাবারী বর্ণনা করেন, আবু মুআবিয়া আল-বাজালী সাঈদ ইবন জুবাইরকে জিজ্ঞেস করেছিলেন, লূতের স্ত্রী আর নূহের স্ত্রীর খিয়ানত কী ছিল। সাঈদ বললেন, লূতের স্ত্রী মেহমানদের খবর দিয়ে দিত। আর নূহের স্ত্রীর ব্যাপারে তাঁর কিছু জানা নেই। অন্যদিকে ইবন কাসীর সাঈদকে সেই আলেমদের মধ্যে গণ্য করেন, যারা আওফীর বর্ণনার মতোই বলেছেন, আর সে বর্ণনায় দুই নারীর কথাই আছে। দুই সূত্র এখানে মেলে না। তাবারীর বর্ণনায় এই খোলামেলা স্বীকারোক্তি বিস্তারিত বিবরণের পাশে রেখে দেওয়ার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Open Disbelief or Hidden Hypocrisy",
          "bn": "প্রকাশ্য কুফর, না গোপন নিফাক"
        },
        "p": [
          {
            "en": "Behind those acts, what was the betrayal itself? Here the reports divide. 'Ikrima, in at-Tabari, says simply that it was in religion, and in a second report that the two were mushrikatayn, associating partners with Allah. Ad-Dahhak, also in at-Tabari, says they opposed the religion of the Prophet and disbelieved in Allah. Al-'Awfi's report from Ibn 'Abbas (RA) says they were not on their husbands' religion. The Muyassar agrees: the betrayal was in religion, for the two were disbelievers.",
            "bn": "এসব কাজের পেছনে আসল খিয়ানতটা কী ছিল? এখানে বর্ণনাগুলো দুই ভাগ হয়ে যায়। তাবারীর বর্ণনায় ইকরিমা শুধু বলেন, খিয়ানত ছিল দ্বীনে। আরেক বর্ণনায় তিনি বলেন, তারা দুজন ছিল মুশরিক, আল্লাহর সঙ্গে শরিক করত। তাবারীতেই দাহহাক বলেন, তারা নবীর দ্বীনের বিরোধী ছিল, আল্লাহর সঙ্গে কুফরি করত। আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা বলে, তারা স্বামীদের দ্বীনের উপর ছিল না। মুয়াসসারও একমত: খিয়ানত ছিল দ্বীনে, কারণ তারা দুজন ছিল কাফির।"
          },
          {
            "en": "A second view makes the betrayal hidden. Al-Baghawi gives al-Kalbi: the two concealed hypocrisy and showed faith. Al-Qurtubi lists the same as a view introduced with 'it is said': they were hypocrites. He also gives ad-Dahhak's view that the betrayal was tale-bearing: when Allah revealed something to the two prophets, the wives leaked it to the polytheists. Ma'arif al-Qur'an joins the two, saying they opposed their husbands in religion and secretly sided with the unbelievers. The commentators agree that the betrayal lay in religion and differ on its shape.",
            "bn": "দ্বিতীয় মত অনুযায়ী খিয়ানতটা ছিল লুকানো। বাগাভী কালবীর কথা আনেন: তারা দুজন মনে নিফাক গোপন রাখত আর বাইরে ঈমান দেখাত। কুরতুবীও 'বলা হয়' দিয়ে একই মত উল্লেখ করেন: তারা ছিল মুনাফিক। তিনি দাহহাকের আরেকটি মতও আনেন, খিয়ানত ছিল চোগলখুরি। আল্লাহ দুই নবীর কাছে কিছু ওহি পাঠালে স্ত্রীরা তা মুশরিকদের কাছে ফাঁস করে দিত। মাআরিফুল কুরআন দুটোকে মিলিয়ে বলে, দ্বীনের ব্যাপারে তারা স্বামীদের বিরোধিতা করত আর গোপনে কাফির-মুশরিকদের পক্ষ নিত। খিয়ানত যে দ্বীনে ছিল, তাতে তাফসীরকারেরা একমত। মতভেদ তার ধরন নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearness That Could Not Save",
          "bn": "যে নৈকট্য বাঁচাতে পারেনি"
        },
        "p": [
          {
            "en": "Fa-lam yughniya 'anhuma mina Allahi shay'a: so the two availed them nothing against Allah. At-Tabari explains that Nuh and Lut did not avail their wives anything against Allah when He punished them for betraying their husbands, and it did not profit the women that their husbands were prophets. He adds that the people of interpretation said the same, and gives Qatada: these are the wives of two of Allah's prophets; when they disobeyed their Lord, their husbands could avail them nothing against Allah.",
            "bn": "ফালাম ইউগনিয়া আনহুমা মিনাল্লাহি শাইআ: আল্লাহর মোকাবিলায় তাঁরা দুজন তাদের কোনো কাজে এলেন না। তাবারী ব্যাখ্যা করেন, স্বামীদের সঙ্গে খিয়ানতের কারণে আল্লাহ যখন তাদের শাস্তি দিলেন, নূহ ও লূত তখন স্ত্রীদের কোনো কাজেই আসেননি। স্বামীরা নবী ছিলেন, এতে তাদের কোনো লাভ হয়নি। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর কাতাদার কথা আনেন: এরা আল্লাহর দুই নবীর স্ত্রী। যখন তারা রবের নাফরমানি করল, তাদের স্বামীরা আল্লাহর মোকাবিলায় তাদের কোনো কাজে আসতে পারলেন না।"
          },
          {
            "en": "Al-Qurtubi draws out the principle. Allah struck this example, he says, to alert people that in the Hereafter none avails another, whether a near relative or an in-law, once religion has divided them; and that punishment is averted by obedience, not by wasila, a connection people lean on. Al-Baghawi puts it as a door closed: by this verse Allah cut off the hope of everyone who commits sins that someone else's righteousness will benefit him. The Muyassar says it of the righteous in general: nearness to prophets and the righteous profits nothing alongside bad deeds.",
            "bn": "কুরতুবী এখান থেকে মূলনীতিটা বের করে আনেন। তাঁর মতে আল্লাহ এ দৃষ্টান্ত দিয়েছেন সতর্ক করার জন্য। দ্বীন যখন দুজনকে আলাদা করে দেয়, তখন আখিরাতে কেউ কারও কাজে আসে না, সে রক্তের আত্মীয় হোক বা বিয়ের সূত্রে আত্মীয়। শাস্তি ঠেকে আনুগত্য দিয়ে, ওসিলা দিয়ে নয়, অর্থাৎ এমন সম্পর্ক দিয়ে নয় যার উপর মানুষ ভরসা করে। বাগাভী কথাটা বলেন দরজা বন্ধ করার ভঙ্গিতে: এ আয়াত দিয়ে আল্লাহ গুনাহে লিপ্ত প্রত্যেকের সেই আশা কেটে দিয়েছেন যে অন্যের নেকি তার উপকারে আসবে। মুয়াসসার কথাটা সব নেককারের বেলায় বলে: মন্দ আমলের সঙ্গে নবী ও নেককারদের নৈকট্য কোনো কাজে আসে না।"
          },
          {
            "en": "Qatada, in a second report in at-Tabari, sets the two halves of the passage side by side: the righteousness of these two men did not avail these two women at all, and Pharaoh's wife was not harmed by Pharaoh's disbelief. As-Sa'di reads the pair of examples the same way. A disbeliever's tie to a believer, and his nearness to him, profits him nothing; and a believer's tie to a disbeliever harms him nothing so long as he does what is required of him. The second half belongs to 66:11. This verse carries the first.",
            "bn": "তাবারীতে কাতাদার আরেকটি বর্ণনা এই অংশের দুই দিক পাশাপাশি রাখে। এই দুই পুরুষের নেককারি এই দুই নারীর কোনো কাজে আসেনি, আর ফেরাউনের কুফরি তার স্ত্রীর কোনো ক্ষতি করেনি। সা'দীও দুই দৃষ্টান্তকে এভাবেই পড়েন। মুমিনের সঙ্গে কাফিরের সম্পর্ক আর নৈকট্য কাফিরের কোনো উপকার করে না। আবার কাফিরের সঙ্গে সম্পর্ক মুমিনের কোনো ক্ষতি করে না, যতক্ষণ সে নিজের উপর যা ফরজ তা পালন করে। দ্বিতীয় দিকটি ৬৬:১১ আয়াতের। এ আয়াত বহন করে প্রথমটি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hint Closer to Home",
          "bn": "ঘরের কাছের ইঙ্গিত"
        },
        "p": [
          {
            "en": "Whom was the warning for? Ibn Kathir and the Muyassar point it at disbelievers who live among Muslims. As-Sa'di adds, with care, that it is as though there were in it a hint and a warning to the wives of the Prophet ﷺ against disobedience: that their tie to him would not profit them alongside wrongdoing. The verse sits in a surah where 66:4 addresses two of his wives directly. As-Sa'di frames this only as a hint, with 'as though', and it is best read with the same restraint.",
            "bn": "সতর্কবার্তাটি কাদের জন্য? ইবন কাসীর ও মুয়াসসার এর লক্ষ্য বলেন সেই কাফিরদের, যারা মুসলিমদের মধ্যে বসবাস করে। সা'দী সাবধানে যোগ করেন, এতে যেন নবী ﷺ-এর স্ত্রীদের জন্যও নাফরমানির ব্যাপারে একটি ইঙ্গিত ও সতর্কতা আছে: অন্যায় করলে তাঁর সঙ্গে তাঁদের সম্পর্ক কোনো কাজে আসবে না। আয়াতটি এমন এক সূরায়, যেখানে ৬৬:৪ আয়াতে তাঁর দুই স্ত্রীকে সরাসরি সম্বোধন করা হয়েছে। সা'দী একে শুধু ইঙ্গিত হিসেবে বলেছেন, 'যেন' শব্দ দিয়ে। পাঠকেরও উচিত একই সংযম নিয়ে তা পড়া।"
          },
          {
            "en": "Ma'arif al-Qur'an widens the point to every household. The wives of the saints and the prophets, it says, should not carelessly take it for granted that they will be saved on account of their husbands, nor should the wife of a disbeliever think that his disbelief will harm her; every person, man or woman, should be concerned with their own faith and deeds. Al-Qurtubi also mentions, introduced only with 'it is said' and given no source, a report about the disbelievers of Makka and the Prophet's ﷺ intercession. It is left aside here.",
            "bn": "মাআরিফুল কুরআন কথাটা প্রতিটি পরিবারের দিকে ছড়িয়ে দেয়। আওলিয়া ও নবীদের স্ত্রীরা যেন নিশ্চিন্তে ধরে না নেন যে স্বামীদের কারণে তাঁরা নাজাত পেয়ে যাবেন। আবার কাফিরের স্ত্রীও যেন না ভাবেন, স্বামীর কুফরি তাঁর ক্ষতি করবে। নারী হোক বা পুরুষ, প্রত্যেককে নিজের ঈমান ও আমল নিয়ে চিন্তিত থাকতে হবে। কুরতুবী শুধু 'বলা হয়' দিয়ে, কোনো সূত্র ছাড়া, মক্কার কাফিরদের আর নবী ﷺ-এর শাফাআত নিয়ে একটি বর্ণনার উল্লেখ করেন। সেটি এখানে বাদ রাখা হলো।"
          },
          {
            "en": "This needs saying plainly. The two women are condemned in the verse for disbelief and for betraying their husbands' mission, not for being women or wives. The verse describes what it describes about two people of the past, and it licenses nothing against any living person or community: no suspicion of wives, no contempt for families divided by faith, and no verdict on anyone whose spouse does not share their belief. The judgement on these two was Allah's, given in His Book; it does not pass into the hands of readers.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতে এই দুই নারীর নিন্দা হয়েছে কুফরির জন্য, স্বামীদের দাওয়াতের সঙ্গে খিয়ানতের জন্য। নারী বা স্ত্রী হওয়ার কারণে নয়। আয়াত অতীতের দুজন মানুষ সম্পর্কে যা বলেছে, শুধু সেটুকুই বলেছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। স্ত্রীদের সন্দেহ করার অনুমতি নেই, ঈমানের প্রশ্নে বিভক্ত পরিবারকে তুচ্ছ করার অনুমতি নেই। যার জীবনসঙ্গী তার ঈমানের অংশীদার নয়, তার উপর রায় দেওয়ারও অনুমতি নেই। এই দুজনের বিচার আল্লাহর, তাঁর কিতাবে ঘোষিত। সে বিচার পাঠকের হাতে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Entering With All Who Enter",
          "bn": "সব প্রবেশকারীর সঙ্গে প্রবেশ"
        },
        "p": [
          {
            "en": "Wa qila udkhula an-nara ma'a ad-dakhilin: and it was said, enter the Fire, the two of you, with those who enter. At-Tabari explains that Allah will say this to them on the Day of Resurrection: enter, you two women, the fire of Jahannam with those who enter it. Al-Qurtubi also places it in the Hereafter, adding that it is just as will be said to the disbelievers of Makka and others. Ibn Kathir notes only that the words are said to the two women.",
            "bn": "ওয়া কীলাদখুলান্নারা মাআদ দাখিলীন: আর বলা হলো, তোমরা দুজন প্রবেশকারীদের সঙ্গে আগুনে প্রবেশ করো। তাবারী ব্যাখ্যা করেন, কিয়ামতের দিন আল্লাহ তাদের এ কথা বলবেন: হে দুই নারী, জাহান্নামের আগুনে প্রবেশ করো, যারা তাতে প্রবেশ করছে তাদের সঙ্গে। কুরতুবীও একে আখিরাতের ঘটনা বলেন, আর যোগ করেন, মক্কার কাফির ও অন্যদেরও ঠিক এভাবেই বলা হবে। ইবন কাসীর শুধু উল্লেখ করেন, কথাটি বলা হয়েছে ওই দুই নারীকে।"
          },
          {
            "en": "The last words carry the weight of the parable. A prophet's wife, who had lived at the centre of his mission, is given no separate door and no special place; she enters with the dakhilin, the crowd of all who enter. The marriage that defined her in this world is not mentioned in the sentence that decides her end. None of the commentaries read for this verse attaches a sound hadith to it, and none is quoted here.",
            "bn": "দৃষ্টান্তের পুরো ভার শেষ কথাগুলোতে। যে নারী একজন নবীর দাওয়াতের একেবারে কেন্দ্রে বাস করেছে, তার জন্য আলাদা কোনো দরজা নেই, বিশেষ কোনো জায়গা নেই। সে প্রবেশ করে দাখিলীনের সঙ্গে, প্রবেশকারী সেই গোটা ভিড়ের সঙ্গে। দুনিয়াতে যে বিয়ে ছিল তার পরিচয়, তার পরিণতি স্থির করা বাক্যে সে বিয়ের কোনো উল্লেখই নেই। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি।"
          },
          {
            "en": "So the verse leaves its reader with a plain question rather than a comfortable one. Not whose household am I in, or whose company do I keep, but what do I believe, and what do I do with it. The best company on earth is a mercy, and the believers around a person can teach, remind and pray for them. They cannot believe on that person's behalf. Two righteous prophets could not do it for the women closest to them.",
            "bn": "তাই আয়াত পাঠকের হাতে আরামদায়ক নয়, সোজা একটি প্রশ্ন তুলে দেয়। আমি কার ঘরের মানুষ, কার সঙ্গে চলাফেরা করি, প্রশ্ন সেটা নয়। প্রশ্ন হলো, আমি কী বিশ্বাস করি আর সে বিশ্বাস নিয়ে কী করি। দুনিয়ার সেরা সঙ্গও আল্লাহর রহমত। আশপাশের মুমিনরা শেখাতে পারেন, মনে করিয়ে দিতে পারেন, দোয়া করতে পারেন। কিন্তু কারও হয়ে তাঁরা ঈমান আনতে পারেন না। দুই নেককার নবীও তাঁদের সবচেয়ে কাছের নারীদের জন্য তা পারেননি।"
          }
        ]
      }
    ]
  },
  "66:11": {
    "sections": [
      {
        "h": {
          "en": "An Example on the Other Side",
          "bn": "উল্টো দিকের দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Wa daraba Allahu mathalan lil-ladhina amanu: and Allah has struck an example for those who believed. The verse before, 66:10, opened the same way for those who disbelieved, and its example was the wives of two prophets. Here the positions are reversed. The husband is Pharaoh, and the believer is his wife. At-Tabari introduces her as the woman who believed in Allah, declared Him one and affirmed His messenger Musa (AS), while she was married to a disbeliever, one of the enemies of Allah.",
            "bn": "ওয়া দারাবাল্লাহু মাসালাল লিল্লাযীনা আমানূ: যারা ঈমান এনেছে, তাদের জন্য আল্লাহ একটি দৃষ্টান্ত পেশ করেছেন। আগের আয়াত ৬৬:১০ একইভাবে শুরু হয়েছিল, তবে কাফিরদের জন্য, আর সেখানে দৃষ্টান্ত ছিল দুই নবীর স্ত্রী। এখানে ছবিটা উল্টে গেছে। স্বামী ফেরাউন, আর ঈমানদার তার স্ত্রী। তাবারী তাঁর পরিচয় দেন এভাবে: তিনি আল্লাহর উপর ঈমান এনেছেন, তাঁকে এক বলে মেনেছেন, তাঁর রাসূল মূসা (আঃ)-কে সত্য বলে গ্রহণ করেছেন। অথচ তাঁর বিয়ে হয়েছিল এক কাফিরের সঙ্গে, যে ছিল আল্লাহর দুশমনদের একজন।"
          },
          {
            "en": "Whom was the example meant to strengthen? Al-Qurtubi relays two answers. Yahya ibn Sallam ties it to the household of the Prophet ﷺ: after the caution he hears in 66:10, the wife of Pharaoh and Maryam (AS) are set before 'A'isha (RA) and Hafsa (RA) to encourage them to hold to obedience and stand firm in religion. A second view, given without a name, says it urges believers to patience in hardship: do not be weaker than she was when she bore Pharaoh's harm.",
            "bn": "দৃষ্টান্তটি কার মন শক্ত করার জন্য? কুরতুবী দুটি উত্তর আনেন। ইয়াহইয়া ইবন সাল্লাম একে নবী ﷺ-এর ঘরের সঙ্গে মেলান। ৬৬:১০ আয়াতে তিনি একটি সতর্কবার্তা শোনেন। তারপর আয়েশা (রাঃ) ও হাফসা (রাঃ)-এর সামনে ফেরাউনের স্ত্রী আর মারইয়াম (আঃ)-এর উদাহরণ রাখা হলো, যেন তাঁরা আনুগত্য আঁকড়ে ধরতে আর দ্বীনে অটল থাকতে উৎসাহ পান। দ্বিতীয় মতটি কার, তা বলা নেই। সে মতে এখানে মুমিনদের কষ্টে সবরের প্রেরণা দেওয়া হচ্ছে: ফেরাউনের দেওয়া কষ্ট তিনি যেভাবে সয়েছেন, তোমরা তাঁর চেয়ে দুর্বল হয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "His Disbelief Was Not Hers",
          "bn": "স্বামীর কুফর তাঁর নয়"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari, makes the point with an oath. Pharaoh was the most insolent of the earth's people towards Allah and the furthest from Him; yet, by Allah, her husband's disbelief did not harm his wife when she obeyed her Lord. The lesson, he says, is that Allah is a just judge, who takes His servant to account only for his own sin. At-Tabari grounds it in what Allah has decreed for His creation: that no bearer of burdens bears the burden of another, as 6:164 says, and that every soul has what it earned.",
            "bn": "তাবারীর কিতাবে কাতাদা কথাটা বলেন কসম খেয়ে। পৃথিবীর মানুষের মধ্যে আল্লাহর সামনে সবচেয়ে উদ্ধত ছিল ফেরাউন, তাঁর থেকে সবচেয়ে দূরেও সে। তবু আল্লাহর কসম, স্ত্রী যখন নিজের রবের কথা মেনেছেন, স্বামীর কুফর তাঁর কোনো ক্ষতি করেনি। এখান থেকে কী শিখতে হবে, তা-ও কাতাদা বলে দেন: আল্লাহ ন্যায়বিচারক, বান্দাকে তিনি ধরেন শুধু তার নিজের গুনাহের জন্য। তাবারী এর ভিত্তি দেখান সৃষ্টির জন্য আল্লাহর ঠিক করা নিয়মে: কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না, যেমন ৬:১৬৪ আয়াতে আছে, আর প্রত্যেকে তা-ই পাবে যা সে কামাই করেছে।"
          },
          {
            "en": "Others draw a practical line from this. The example shows, Ibn Kathir says, that mixing with disbelievers does not harm believers when they have need of them; he cites 3:28, whose limits are set out in the reflection on that verse. The Muyassar says the same of everyday dealings. Al-Baghawi turns it inward: another person's disobedience does not harm someone who is obedient. None of this praises the company she was in; a believer's standing with Allah is not settled by who else lives under the roof.",
            "bn": "অন্যরা এখান থেকে ব্যবহারিক একটা কথা বের করেন। ইবন কাসীর বলেন, দৃষ্টান্তটি দেখায় যে প্রয়োজন হলে কাফিরদের সঙ্গে মেলামেশা মুমিনদের ক্ষতি করে না। তিনি ৩:২৮ আয়াত উদ্ধৃত করেন, যার সীমারেখা ওই আয়াতের আলোচনায় বলা আছে। মুয়াসসার একই কথা বলে রোজকার লেনদেন নিয়ে। বাগাভী কথাটা ঘুরিয়ে দেন নিজের দিকে: যে নিজে অনুগত, অন্যের নাফরমানি তার ক্ষতি করে না। এর কোনোটিই তাঁর চারপাশের সঙ্গের প্রশংসা নয়। এক ছাদের নিচে আর কে থাকে, তা দিয়ে আল্লাহর কাছে মুমিনের মর্যাদা ঠিক হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Name and Her Turning",
          "bn": "তাঁর নাম, তাঁর ঈমান আনা"
        },
        "p": [
          {
            "en": "The verse does not name her. It says imra'ata Fir'awn, the wife of Pharaoh, and so introduces her through the very man she asks to be saved from. The name comes from elsewhere. Ibn Kathir, al-Qurtubi, al-Baghawi, as-Sa'di and Ma'arif al-Qur'an all call her Asiya bint Muzahim, and Ibn Kathir and as-Sa'di add, may Allah be pleased with her. Her part in the story begins earlier in the Qur'an, in 28:9, where Pharaoh's wife pleads for the life of an infant.",
            "bn": "আয়াত তাঁর নাম বলে না। বলে ইমরাআতা ফিরআউন, ফেরাউনের স্ত্রী। যে মানুষটির হাত থেকে তিনি বাঁচতে চান, পরিচয়টা আসে তাকে দিয়েই। নাম পাওয়া যায় অন্য জায়গায়। ইবন কাসীর, কুরতুবী, বাগাভী, সা'দী ও মাআরিফুল কুরআন সবাই তাঁকে বলেন আসিয়া বিনতে মুযাহিম। ইবন কাসীর ও সা'দী সঙ্গে দোয়া করেন, আল্লাহ তাঁর উপর সন্তুষ্ট হোন। কুরআনে তাঁর কথা এসেছে এ ঘটনারও আগের এক দৃশ্যে। ২৮:৯ আয়াতে ফেরাউনের স্ত্রী এক শিশুর প্রাণভিক্ষা চান।"
          },
          {
            "en": "She is also named in a hadith. Al-Bukhari (3411) and Muslim (2431) both record from Abu Musa (RA) the Prophet's ﷺ words on those who reached perfection, and among women it names two, Asiya, the wife of Pharaoh, and Maryam (AS). Its full wording is in the reflection on 66:12. As-Sa'di ties that hadith to this verse: it was because of her faith and firmness, he says, that the Prophet ﷺ said it.",
            "bn": "একটি হাদীসেও তাঁর নাম আছে। যাঁরা পূর্ণতায় পৌঁছেছেন, তাঁদের নিয়ে নবী ﷺ-এর কথা আবূ মূসা (রাঃ) থেকে বুখারী (৩৪১১) ও মুসলিম (২৪৩১) দুজনেই লিপিবদ্ধ করেছেন। নারীদের মধ্যে সেখানে দুজনের নাম আসে: ফেরাউনের স্ত্রী আসিয়া আর মারইয়াম (আঃ)। হাদীসের পুরো কথাটা ৬৬:১২ আয়াতের আলোচনায় আছে, তাই এখানে শুধু সারটুকু। সা'দী হাদীসটিকে এ আয়াতের সঙ্গে জুড়ে দেন। তাঁর কথায়, আসিয়ার ঈমান আর দৃঢ়তার কারণেই নবী ﷺ তা বলেছেন।"
          },
          {
            "en": "When did she come to believe? Al-Baghawi cites the commentators: it was when Musa (AS) overcame the magicians. Ma'arif al-Qur'an says so too. Al-Qasim ibn Abi Bazza, in at-Tabari, pictures her asking who had won; told that Musa (AS) and Harun (AS) had, she would say that she believed in their Lord. Abu al-'Aliya, in Ibn Kathir, has her believe through another woman, the wife of Pharaoh's treasurer. The verse rests on none of these.",
            "bn": "তিনি ঈমান আনলেন কখন? বাগাভী তাফসীরকারদের কথা আনেন: মূসা (আঃ) যখন জাদুকরদের হারিয়ে দিলেন, তখন। মাআরিফুল কুরআনও তা-ই বলে। তাবারীর কিতাবে কাসিম ইবন আবী বাযযার বর্ণনায় তিনি জানতে চাইতেন, কে জিতল? বলা হতো, মূসা (আঃ) ও হারূন (আঃ)। তখন তিনি বলতেন, তাঁদের রবের উপর তিনি ঈমান আনলেন। ইবন কাসীরের আনা আবুল আলিয়ার বর্ণনায় তাঁর ঈমান আসে আরেক নারীর মাধ্যমে, ফেরাউনের কোষাধ্যক্ষের স্ত্রী। আয়াতটি এর কোনোটির উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Near You, Then a House",
          "bn": "আগে আপনার কাছে, পরে ঘর"
        },
        "p": [
          {
            "en": "Rabbi-bni li 'indaka baytan fi l-janna: my Lord, build for me, near You, a house in Paradise. In the Arabic, 'indaka, near You, comes before baytan, a house. Ibn Kathir passes on what the scholars said of her words: she chose the neighbour before the house. He adds that something of this has come in a narration raised to the Prophet ﷺ, but he neither quotes it nor grades it.",
            "bn": "রাব্বিবনি লী ইনদাকা বাইতান ফিল জান্নাহ: হে আমার রব, আমার জন্য আপনার কাছে জান্নাতে একটি ঘর বানিয়ে দিন। আরবিতে 'ইনদাকা', অর্থাৎ আপনার কাছে, এসেছে 'বাইতান' অর্থাৎ ঘর শব্দটির আগে। তাঁর এ কথা নিয়ে আলিমরা যা বলেছেন, ইবন কাসীর তা পৌঁছে দেন: তিনি ঘরের আগে প্রতিবেশী বেছে নিয়েছেন। ইবন কাসীর আরও জানান, এ রকম কিছু কথা নবী ﷺ পর্যন্ত পৌঁছানো এক বর্ণনাতেও এসেছে। তবে তিনি তা উদ্ধৃত করেননি, মানও বলেননি।"
          },
          {
            "en": "As-Sa'di looks at what she asked for. Allah described her, he writes, with faith, with humble pleading to her Lord, and with asking Him for the greatest of requests: to enter Paradise and to be a neighbour of the generous Lord. She describes nothing about the house, and only says where it should stand. At-Tabari states plainly that she was given it: Allah answered her and built her a house in Paradise.",
            "bn": "তিনি কী চেয়েছেন, সা'দীর নজর সেদিকে। তিনি লেখেন, আল্লাহ তাঁর ঈমানের কথা বলেছেন, রবের কাছে তাঁর কাকুতির কথা বলেছেন, আর বলেছেন সবচেয়ে বড় চাওয়াটির কথা: জান্নাতে ঢোকা আর দয়াময় রবের প্রতিবেশী হওয়া। ঘরটি কেমন হবে, তা নিয়ে তিনি কিছুই বলেননি। বলেছেন শুধু ঘরটা কোথায় হবে। তিনি যে তা পেয়েছেন, তাবারী সোজাসুজি জানিয়ে দেন: আল্লাহ তাঁর ডাকে সাড়া দিয়েছেন আর জান্নাতে তাঁর জন্য ঘর বানিয়েছেন।"
          },
          {
            "en": "The order of the whole prayer is worth sitting with, though this is our own observation and not a commentator's. The reports place her in grave danger, yet rescue is not the first thing she asks for. First comes the address, my Lord; then the house near Him; and only then najjini, save me, which she says twice. What she wants most is settled before she speaks of what she fears.",
            "bn": "পুরো দোয়ার ক্রমটা একটু থেমে দেখার মতো। এ আমাদের নিজেদের পর্যবেক্ষণ, কোনো তাফসীরকারের কথা নয়। বর্ণনাগুলোতে দেখা যায় তিনি ভীষণ বিপদে, অথচ উদ্ধারের কথা তিনি সবার আগে তোলেননি। প্রথমে ডাক, হে আমার রব। তারপর তাঁর কাছে একটি ঘর। তারও পরে নাজ্জিনী, আমাকে বাঁচান, যা তিনি দুবার বলেছেন। কীসের ভয়, সে কথা তোলার আগেই তিনি বলে নিয়েছেন সবচেয়ে বেশি কী চান।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Pharaoh's Work?",
          "bn": "ফেরাউনের আমল মানে কী"
        },
        "p": [
          {
            "en": "Wa najjini min Fir'awna wa 'amalih: and save me from Pharaoh and his work. She names the man and then, separately, what he does. At-Tabari hears two requests here: rescue me from Pharaoh's punishment, and rescue me from doing his work, which is his disbelief in Allah. On this reading pain is not all she fears; she also fears becoming like him. Al-Baghawi cites Muqatil for a similar sense, that his work means shirk, and al-Qurtubi's first explanation of it is disbelief.",
            "bn": "ওয়া নাজ্জিনী মিন ফিরআউনা ওয়া আমালিহ: আর আমাকে ফেরাউন ও তার কাজ থেকে বাঁচান। মানুষটির কথা তিনি বললেন, তারপর আলাদা করে বললেন সে যা করে তার কথা। তাবারী এখানে দুটি চাওয়া শোনেন: ফেরাউনের শাস্তি থেকে আমাকে উদ্ধার করুন, আর তার মতো কাজ করা থেকেও আমাকে বাঁচান। সেই কাজ হলো আল্লাহর সঙ্গে তার কুফর। এভাবে পড়লে তাঁর ভয় শুধু যন্ত্রণার নয়, ভয় ফেরাউনের মতো হয়ে যাওয়ারও। বাগাভী কাছাকাছি অর্থ আনেন মুকাতিলের নামে: তার কাজ মানে শিরক। কুরতুবীর প্রথম ব্যাখ্যাও কুফর।"
          },
          {
            "en": "A second reading takes the work as something done to others, and to her. Al-Qurtubi gives it as a view without a name: his work is his punishment, his wrongdoing and his gloating. The Muyassar asks for rescue from Pharaoh's power and his fitna, the trial he put people through, and from the evil that came from him. Ibn Kathir hears a disavowal in it: free me from him, for I declare before You that I have no part in his work.",
            "bn": "দ্বিতীয় ব্যাখ্যায় এই কাজ হলো সে অন্যদের সঙ্গে, আর তাঁর সঙ্গে, যা করত। কুরতুবী নাম না নিয়ে মতটি আনেন: তার কাজ মানে তার শাস্তি, তার জুলুম আর অন্যের কষ্টে তার উল্লাস। মুয়াসসারের ভাষায় চাওয়াটি হলো ফেরাউনের ক্ষমতা ও ফিতনা থেকে মুক্তি, অর্থাৎ মানুষকে সে যে পরীক্ষায় ফেলত তা থেকে, আর তার হাত দিয়ে আসা সব মন্দ থেকে। ইবন কাসীর এতে শোনেন সম্পর্ক ছিন্ন করার ঘোষণা: আমাকে তার হাত থেকে মুক্ত করুন, আপনার সামনে জানিয়ে দিচ্ছি, তার কাজের সঙ্গে আমার কোনো সম্পর্ক নেই।"
          },
          {
            "en": "A third gloss is attributed to Ibn 'Abbas (RA), through Abu Salih in al-Baghawi and without a chain in al-Qurtubi: that the work meant here is marital intimacy with him. Neither commentator grades the report, and at-Tabari does not bring it on this verse. If this reading is taken, her plea reached into the most private part of her life. Neither commentator chooses between the readings.",
            "bn": "তৃতীয় একটি অর্থ বলা হয় ইবন আব্বাস (রাঃ)-এর নামে। বাগাভীর কিতাবে তা এসেছে আবূ সালিহের সূত্রে, কুরতুবীর কিতাবে কোনো সনদ ছাড়া। সে মতে এখানে কাজ মানে তার সঙ্গে দাম্পত্য মিলন। দুই তাফসীরকারের কেউই বর্ণনাটির মান বলেননি, আর তাবারী এ আয়াতে তা আনেননি। এ অর্থ নিলে বোঝা যায়, তাঁর ফরিয়াদ পৌঁছেছিল জীবনের সবচেয়ে একান্ত জায়গাটিতেও। ব্যাখ্যাগুলোর মধ্যে দুজনের কেউই একটিকে বেছে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong Named, No Nation Named",
          "bn": "জুলুমের নাম আছে, জাতির নয়"
        },
        "p": [
          {
            "en": "Wa najjini mina l-qawmi z-zalimin: and save me from the wrongdoing people. The verb comes a second time, and the circle widens from one man to those around him. At-Tabari explains: rescue me from doing what the people who disbelieve in You do, and from their punishment. Al-Baghawi says simply, the disbelievers. For the Muyassar they are those who followed Pharaoh in wrong and misguidance, and as-Sa'di extends it to the trial of every wrongdoer. Al-Qurtubi relays two early voices who identify them with the people of the Egypt of that time.",
            "bn": "ওয়া নাজ্জিনী মিনাল কাওমিয যালিমীন: আর আমাকে জালিম কওমের হাত থেকে বাঁচান। ক্রিয়াটি দ্বিতীয়বার এল। এবার কথাটা একজন মানুষ ছাড়িয়ে তার চারপাশের লোকদের পর্যন্ত গেল। তাবারীর ব্যাখ্যা: যারা আপনাকে অস্বীকার করে, তাদের মতো কাজ করা থেকে আর তাদের শাস্তি থেকে আমাকে উদ্ধার করুন। বাগাভী এক শব্দে বলেন, কাফিররা। মুয়াসসারের মতে তারা ফেরাউনের সেই অনুসারী, যারা জুলুম আর গোমরাহিতে তার পিছু নিয়েছিল। সা'দী কথাটা ছড়িয়ে দেন প্রত্যেক জালিমের ফিতনা পর্যন্ত। কুরতুবী আগের যুগের দুজনের মত আনেন, যাঁদের মতে এরা সেই সময়ের মিসরের লোক।"
          },
          {
            "en": "The same request is on another tongue in the Qur'an. In 28:21 Musa (AS), leaving the city in fear, says rabbi najjini mina l-qawmi z-zalimin, my Lord, save me from the wrongdoing people. The child whose life Pharaoh's wife pleaded for and the woman who pleaded for him are given the same plea, in the same words. The commentaries read here do not draw this link.",
            "bn": "কুরআনে একই চাওয়া আরেকজনের মুখেও আছে। ২৮:২১ আয়াতে মূসা (আঃ) ভয়ে ভয়ে শহর ছাড়ার সময় বলেন, রাব্বি নাজ্জিনী মিনাল কাওমিয যালিমীন, হে আমার রব, জালিম কওমের হাত থেকে আমাকে বাঁচান। ফেরাউনের স্ত্রী যে শিশুর প্রাণ বাঁচাতে কথা বলেছিলেন, সেই শিশু আর তিনি, দুজনের মুখে একই ফরিয়াদ, একই শব্দে। এখানে পড়া তাফসীরগুলো এই মিলের কথা তোলে না।"
          },
          {
            "en": "One thing should be said plainly. The verse describes one ruler, those who joined him in wrong, and a woman who asked to be kept from them. It licenses nothing against any living person or community: nothing against Egypt or its people, nothing against families whose members differ in faith, and no right to call anybody's husband or leader a Pharaoh. She named their wrong and no nation. A reader who borrows her prayer is asking for protection from wrong, including the wrong that may be growing in the one who prays.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বলছে এক শাসকের কথা, জুলুমে তার সঙ্গীদের কথা, আর এক নারীর কথা যিনি তাদের হাত থেকে বাঁচতে চেয়েছেন। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। মিসর বা তার মানুষের বিরুদ্ধে নয়, যে পরিবারে একেকজনের বিশ্বাস একেক রকম তার বিরুদ্ধেও নয়। কারও স্বামী বা নেতাকে ফেরাউন ডাকার অধিকারও দেয় না। লোকগুলোর পরিচয় তিনি দিয়েছেন তাদের জুলুম দিয়ে, কোনো জাতির নাম নেননি। তাঁর দোয়া যে নিজের মুখে নেয়, সে জুলুম থেকে আশ্রয় চায়, নিজের ভেতরে বেড়ে ওঠা জুলুম থেকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Accounts of Her Rescue",
          "bn": "তাঁর মুক্তির তিন বিবরণ"
        },
        "p": [
          {
            "en": "How was she saved? The verse gives her prayer and stops there. The commentaries add reports of what she suffered. Salman (RA), in at-Tabari, says that she was tormented in the sun, that angels shaded her when she was left alone, and that she could see her house in Paradise. Others speak of stakes and of a great rock. These are the words of a Companion and of later figures; they are not raised to the Prophet ﷺ, and the commentaries read here do not grade them. The reflection on 89:9 weighs the reports about the stakes.",
            "bn": "তিনি মুক্তি পেলেন কীভাবে? আয়াত তাঁর দোয়াটুকু শুনিয়ে থেমে যায়। তাফসীরগুলো যোগ করে তাঁর কষ্টের নানা বর্ণনা। তাবারীর কিতাবে সালমান (রাঃ) বলেন, তাঁকে রোদে ফেলে শাস্তি দেওয়া হতো, একা হলে ফেরেশতারা তাঁকে ছায়া দিতেন, আর জান্নাতে নিজের ঘরটি তিনি দেখতে পেতেন। অন্যরা বলেন খুঁটির কথা, বিরাট এক পাথরের কথা। এসব একজন সাহাবী ও পরের যুগের লোকদের কথা। নবী ﷺ পর্যন্ত এগুলো পৌঁছায় না, আর এখানে পড়া তাফসীরগুলো এসবের মান বলে না। খুঁটির বর্ণনাগুলো ৮৯:৯ আয়াতের আলোচনায় যাচাই করা হয়েছে।"
          },
          {
            "en": "On her end the accounts part. In the report of al-Qasim ibn Abi Bazza, which at-Tabari and Ibn Kathir carry, she looked up, saw her house, and held to her word; her soul was taken, and the rock fell on a body with no spirit in it. Al-Hasan and Ibn Kaysan, in al-Baghawi and al-Qurtubi, say something else: Allah raised her to Paradise, where she eats and drinks. Neither commentator settles which account is right.",
            "bn": "তাঁর শেষটা নিয়ে বিবরণ দুই রকম। তাবারী ও ইবন কাসীরের আনা কাসিম ইবন আবী বাযযার বর্ণনায় তিনি উপরে তাকালেন, নিজের ঘরটি দেখলেন, নিজের কথায় অটল রইলেন। তাঁর রূহ তুলে নেওয়া হলো, পাথরটা পড়ল প্রাণহীন এক দেহের উপর। বাগাভী ও কুরতুবীর কিতাবে হাসান ও ইবন কাইসান বলেন অন্য কথা: আল্লাহ তাঁকে জান্নাতে তুলে নিয়েছেন, সেখানে তিনি খান, পান করেন। কোন বিবরণ ঠিক, দুজনের কেউই তার ফয়সালা করেননি।"
          },
          {
            "en": "As-Sa'di looks for the answer elsewhere. He tells no story of stakes or stone. Allah answered her, he says, and so she lived in complete faith, full firmness and safety from trials. On this account the answer came within her life, before any question about its end. Pharaoh's work never became her work. The verse itself shows a woman in Pharaoh's household still calling on her Lord.",
            "bn": "সা'দী উত্তর খোঁজেন অন্য জায়গায়। খুঁটি বা পাথরের কোনো কাহিনি তিনি বলেন না। তাঁর কথায়, আল্লাহ তাঁর ডাকে সাড়া দিয়েছেন, তাই তিনি বেঁচেছেন পূর্ণ ঈমান নিয়ে, পুরোপুরি অটল থেকে, ফিতনা থেকে নিরাপদে। এ বিবরণে সাড়া এসেছে তাঁর জীবনের ভেতরেই, শেষটা কেমন ছিল সে প্রশ্নের আগে। ফেরাউনের কাজ কখনো তাঁর কাজ হয়ে ওঠেনি। আয়াতেই দেখা যায়, ফেরাউনের ঘরের এক নারী তখনো নিজের রবকে ডাকছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for Safety Is Worship",
          "bn": "নিরাপত্তা চাওয়াও ইবাদত"
        },
        "p": [
          {
            "en": "Because she is praised for patience, a careful word is needed. Nothing in this verse, or in the commentaries read for it, tells a person who is being harmed at home to stay and bear it. What the Qur'an preserves is a wife asking Allah to save her from her husband and from what he does. Seeking safety is part of her prayer, not a failure of her faith. This is no ruling on anyone's marriage; such questions belong with scholars who know the case, and present danger belongs with people who can help at once.",
            "bn": "সবরের জন্য তাঁর প্রশংসা করা হয়, তাই এখানে একটু সাবধানে কথা বলা দরকার। নিজের ঘরেই যে মানুষ নির্যাতিত হচ্ছে, তাকে সেখানে পড়ে থেকে সয়ে যেতে বলে না এ আয়াত, বলে না এখানে পড়া কোনো তাফসীরও। কুরআন যা ধরে রেখেছে তা হলো এক স্ত্রীর দোয়া, যিনি স্বামী আর স্বামীর কাজের হাত থেকে আল্লাহর কাছে মুক্তি চাইছেন। নিরাপত্তা চাওয়া তাঁর দোয়ারই অংশ, ঈমানের ঘাটতি নয়। কারও বিয়ে নিয়ে এখানে কোনো ফতোয়া দেওয়া হচ্ছে না। সে প্রশ্ন নিয়ে যেতে হবে এমন আলিমের কাছে, যিনি ঘটনাটা জানেন। আর বিপদ সামনে থাকলে যেতে হবে তাদের কাছে, যারা তখনই সাহায্য করতে পারে।"
          },
          {
            "en": "A general narration, which no commentary read here attaches to this verse, uses her words: build, a house, in Paradise. Muslim (728) records that Umm Habiba (RA), the wife of the Prophet ﷺ, reported him as saying: \"If any Muslim servant (of Allah) prays for the sake of Allah twelve rak'ahs (of Sunan) every day, over and above the obligatory ones, Allah will build for him a house in Paradise, or a house will be built for him in Paradise; and I have not abandoned observing them after (hearing it from the Messenger of Allah).\" The last clause is her own.",
            "bn": "একটি সাধারণ হাদীসে তাঁর শব্দগুলোই আছে: বানানো, ঘর, জান্নাতে। এখানে পড়া কোনো তাফসীর হাদীসটিকে এ আয়াতের সঙ্গে জোড়েনি। মুসলিম (৭২৮) নবী ﷺ-এর স্ত্রী উম্মে হাবীবা (রাঃ) থেকে লিপিবদ্ধ করেছেন, নবী ﷺ বলেছেন: \"কোনো মুসলিম বান্দা যদি আল্লাহর জন্য প্রতিদিন ফরযের বাইরে ১২ রাকাত নফল নামায পড়ে, তবে আল্লাহ তার জন্য জান্নাতে একটি ঘর বানাবেন, অথবা জান্নাতে তার জন্য একটি ঘর বানানো হবে। এরপর থেকে আমি এই নামায আর ছাড়িনি।\" (আমাদের অনুবাদ) শেষ বাক্যটি উম্মে হাবীবা (রাঃ)-এর নিজের কথা।"
          },
          {
            "en": "Pharaoh's wife is given one sentence in this surah, and it is a request. What would mine be? Have I told Him plainly which person, which habit and which company I need to be kept from, as she did? And have I asked to be kept from doing wrong as earnestly as from suffering it? The next verse, 66:12, sets Maryam (AS) beside her, and the surah closes with the two of them.",
            "bn": "এই সূরায় ফেরাউনের স্ত্রীর মুখে একটিই বাক্য, আর সেটি একটি চাওয়া। আমার বাক্যটি কী হতো? কোন মানুষ, কোন অভ্যাস, কোন সঙ্গ থেকে আমার বাঁচা দরকার, তাঁর মতো স্পষ্ট করে কি আল্লাহকে বলেছি? অন্যায় সহ্য করা থেকে যতটা বাঁচতে চাই, অন্যায় করা থেকেও কি ততটাই বাঁচতে চেয়েছি? পরের আয়াত ৬৬:১২ তাঁর পাশে রাখে মারইয়াম (আঃ)-কে। এই দুজনকে দিয়েই সূরাটি শেষ হয়।"
          }
        ]
      }
    ]
  },
  "66:12": {
    "sections": [
      {
        "h": {
          "en": "Named Last, Named by Her Father",
          "bn": "সবার শেষে, পিতার নামে"
        },
        "p": [
          {
            "en": "Surat at-Tahrim closes with four women set out as examples. In 66:10 the wife of Nuh and the wife of Lut, married to two righteous servants, are an example for those who disbelieved. In 66:11 the wife of Pharaoh is an example for those who believed. Then comes this verse: wa Maryama-bnata 'Imran, and Maryam, daughter of 'Imran. The first three are each known by a husband. Maryam (AS) is known by no husband at all; the verse names her by her father.",
            "bn": "সূরা আত-তাহরীম শেষ হয় চারজন নারীর দৃষ্টান্ত দিয়ে। ৬৬:১০ আয়াতে নূহ (আঃ) ও লূত (আঃ)-এর স্ত্রী, যারা দুই নেক বান্দার ঘরে ছিল, তারা কাফিরদের জন্য দৃষ্টান্ত। ৬৬:১১ আয়াতে ফেরাউনের স্ত্রী মুমিনদের জন্য দৃষ্টান্ত। তারপর এই আয়াত: ওয়া মারইয়ামাবনাতা ইমরান, আর ইমরানের কন্যা মারইয়াম। প্রথম তিনজনকে চেনানো হয়েছে স্বামীর পরিচয়ে। মারইয়াম (আঃ)-এর কোনো স্বামীর পরিচয় নেই। আয়াত তাঁকে চেনায় পিতার নামে।"
          },
          {
            "en": "Al-Qurtubi gives two ways to read the opening word. It may mean: and remember Maryam. Or it is joined to the wife of Pharaoh, so that the sense runs: and Allah has set forth an example in Maryam, daughter of 'Imran. On the second reading she is plainly a second example for those who believed, and the pair of believing women answers the pair in 66:10. That verse describes two women as the text describes them; it licenses nothing against any living person or community.",
            "bn": "শুরুর শব্দটি পড়ার দুটি পথ কুরতুবী দেখান। এর অর্থ হতে পারে: আর মারইয়ামকে স্মরণ করো। অথবা শব্দটি ফেরাউনের স্ত্রীর সঙ্গে যুক্ত, তখন অর্থ দাঁড়ায়: আর আল্লাহ ইমরানের কন্যা মারইয়ামের দৃষ্টান্ত পেশ করেছেন। দ্বিতীয়ভাবে পড়লে তিনি স্পষ্টতই মুমিনদের জন্য দ্বিতীয় দৃষ্টান্ত। তখন মুমিন দুই নারীর জুটি ৬৬:১০ আয়াতের জুটির জবাব হয়ে দাঁড়ায়। ওই আয়াত দুই নারীর কথা ততটুকুই বলে, যতটুকু কুরআন বলেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি সেখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Farj, Read Two Ways",
          "bn": "ফারজ শব্দের দুই পাঠ"
        },
        "p": [
          {
            "en": "Allati ahsanat farjaha: who guarded her chastity. Ibn Kathir glosses the verb as kept it and protected it, and says ihsan means chastity and being free. As-Sa'di says she kept it safe from indecency, because her religion, her chastity and her purity were complete. The Muyassar says she guarded herself and protected herself from zina. On this first and plainest level the commentators agree: the verse praises a woman whose honour no one could touch, and the Qur'an records that praise in her name.",
            "bn": "আল্লাতী আহসানাত ফারজাহা: যিনি নিজের সতীত্ব রক্ষা করেছিলেন। ইবন কাসীর ক্রিয়াটির ব্যাখ্যা দেন এভাবে: তা হেফাজত করেছেন, নিরাপদ রেখেছেন। তাঁর মতে ইহসান মানে সতীত্ব ও স্বাধীনতা। সা'দী বলেন, দ্বীনদারি, সতীত্ব আর পবিত্রতা পূর্ণ ছিল বলেই তিনি অশ্লীলতা থেকে নিজেকে বাঁচিয়ে রেখেছিলেন। মুয়াসসার বলে, তিনি নিজেকে যিনা থেকে হেফাজত করেছিলেন। এই প্রথম ও সবচেয়ে সরল স্তরে তাফসীরকারেরা একমত। আয়াতটি এমন এক নারীর প্রশংসা করে, যাঁর সম্মানে কেউ হাত দিতে পারেনি। আর কুরআন সেই প্রশংসা তাঁর নাম ধরেই লিখে রেখেছে।"
          },
          {
            "en": "At-Tabari reads the word farj here differently. He explains the clause as: she who kept Jibril (AS) from the opening of her garment, the jayb of her robe. Every split or tear in a garment, he says, is called a farj, and so is every crack in a wall or gap in a roof. Al-Qurtubi reports the commentators as saying that farj here means the jayb, since Jibril breathed into her garment's opening, and he cites 50:6, wa ma laha min furuj, of the sky that has no gaps.",
            "bn": "তাবারী এখানে ফারজ শব্দটি অন্যভাবে পড়েন। তাঁর ব্যাখ্যায় অংশটির অর্থ: যিনি জিবরীল (আঃ)-কে নিজের জামার গলার ফাঁক থেকে দূরে রেখেছিলেন। আরবিতে একে বলে জাইব। তাবারী বলেন, কাপড়ের যেকোনো চেরা বা ছেঁড়া জায়গাকে ফারজ বলা হয়। দেয়ালের ফাটল কিংবা ছাদের ফাঁককেও বলা হয় ফারজ। কুরতুবী তাফসীরকারদের মত উদ্ধৃত করেন যে এখানে ফারজ মানে জাইব, কারণ জিবরীল ফুঁ দিয়েছিলেন জামার গলার ফাঁকেই। প্রমাণ হিসেবে তিনি আনেন ৫০:৬ আয়াত, ওয়া মা লাহা মিন ফুরূজ, যেখানে আকাশ সম্পর্কে বলা হয়েছে যে তাতে কোনো ফাটল নেই।"
          },
          {
            "en": "Al-Qurtubi adds the reading of Ubayy (RA), fa-nafakhna fi jaybiha min ruhina, and We breathed into her garment's opening of Our spirit, and then a second possibility: that she guarded her chastity in the plain sense, while the spirit was breathed into her garment's opening. So the two senses sit side by side in his text, and neither cancels the other. The commentators speak of these things with restraint, in the language of cloth and covering, and a reader does well to keep the same reserve.",
            "bn": "কুরতুবী উবাই (রাঃ)-এর পাঠও আনেন: ফানাফাখনা ফী জাইবিহা মিন রূহিনা, আর আমি তার জামার গলার ফাঁকে আমার রূহ থেকে ফুঁকে দিলাম। এরপর তিনি দ্বিতীয় একটি সম্ভাবনার কথা বলেন। হতে পারে তিনি সাধারণ অর্থেই সতীত্ব রক্ষা করেছিলেন, আর রূহ ফুঁকে দেওয়া হয়েছিল জামার গলার ফাঁকে। তাঁর লেখায় তাই দুটি অর্থ পাশাপাশি থাকে, কোনোটি অন্যটিকে বাতিল করে না। তাফসীরকারেরা এসব বিষয়ে কথা বলেন সংযত ভাষায়, কাপড় আর আবরণের ভাষায়। পাঠকেরও উচিত সেই সংযম ধরে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Fihi Here, Fiha in Al-Anbiya",
          "bn": "এখানে ফীহি, আম্বিয়ায় ফীহা"
        },
        "p": [
          {
            "en": "Fa-nafakhna fihi min ruhina: so We breathed into it of Our spirit. The same scene appears in 21:91, almost word for word, with one letter different: there it is fa-nafakhna fiha, into her; here it is fihi, into it, a masculine pronoun. Al-Baghawi explains fihi as in the opening of her robe, and says that is why the pronoun is masculine: it points to the garment's opening, not to Maryam (AS) herself. At-Tabari says the same in his own words: into it means into her garment's opening.",
            "bn": "ফানাফাখনা ফীহি মিন রূহিনা: ফলে আমি তাতে আমার রূহ থেকে ফুঁকে দিলাম। প্রায় একই ভাষায় এ দৃশ্য আছে ২১:৯১ আয়াতে, পার্থক্য কেবল এক হরফে। সেখানে বলা হয়েছে ফীহা, তার মধ্যে। এখানে ফীহি, তাতে, পুংলিঙ্গ সর্বনাম দিয়ে। বাগাভী ব্যাখ্যা করেন, ফীহি মানে তাঁর জামার গলার ফাঁকে। তাঁর মতে এ কারণেই সর্বনামটি পুংলিঙ্গ: এটি মারইয়াম (আঃ)-কে নয়, জামার ফাঁককে বোঝায়। তাবারীও নিজের ভাষায় একই কথা বলেন: তাতে মানে তাঁর জামার গলার ফাঁকে।"
          },
          {
            "en": "At-Tabari supports this with Qatada, who glossed the clause as: so We breathed into her garment's opening of Our spirit. The Muyassar tells it plainly: Allah commanded Jibril (AS) to breathe into the opening of her shirt, the breath reached her womb, and she conceived 'Isa (AS). As-Sa'di says the breath reached Maryam, and from her came 'Isa son of Maryam, the noble messenger and the great master. Read together, the two verses give one event from two sides: where the breath was given, and whom it reached.",
            "bn": "তাবারী এর সমর্থনে কাতাদার ব্যাখ্যা আনেন: ফলে আমি তার জামার গলার ফাঁকে আমার রূহ থেকে ফুঁকে দিলাম। মুয়াসসার ঘটনাটি সরল ভাষায় বলে। আল্লাহ জিবরীল (আঃ)-কে তাঁর জামার গলার ফাঁকে ফুঁ দিতে আদেশ করলেন। সেই ফুঁ তাঁর গর্ভে পৌঁছল, আর তিনি ঈসা (আঃ)-কে গর্ভে ধারণ করলেন। সা'দী বলেন, ফুঁ পৌঁছেছিল মারইয়ামের কাছে, আর তাঁর থেকে এলেন ঈসা ইবন মারইয়াম, সম্মানিত রাসূল ও মহান নেতা। দুই আয়াত একসঙ্গে পড়লে একই ঘটনা দুই দিক থেকে দেখা যায়: ফুঁ দেওয়া হয়েছিল কোথায়, আর তা পৌঁছেছিল কার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Spirit Was Meant",
          "bn": "কোন রূহের কথা"
        },
        "p": [
          {
            "en": "Min ruhina, of Our spirit. At-Tabari reads it as: from Jibril, and he is the spirit, al-ruh. Ibn Kathir reads it the same way, through the agency of the angel Jibril: Allah sent him to her, he appeared to her in the form of a well-proportioned man, as 19:17 says, and Allah commanded him to breathe with his mouth into the opening of her robe. The breath descended and entered, and from it came the pregnancy with 'Isa (AS). On this reading Our spirit names the messenger who carried out the command.",
            "bn": "মিন রূহিনা, আমার রূহ থেকে। তাবারীর ব্যাখ্যায় এর অর্থ: জিবরীল থেকে, আর তিনিই রূহ। ইবন কাসীরও একইভাবে পড়েন: ফেরেশতা জিবরীলের মাধ্যমে। আল্লাহ তাঁকে মারইয়ামের কাছে পাঠালেন। তিনি পূর্ণাঙ্গ মানুষের আকৃতিতে তাঁর সামনে এলেন, যেমনটি ১৯:১৭ আয়াতে আছে। আল্লাহ তাঁকে আদেশ করলেন মুখ দিয়ে তাঁর জামার গলার ফাঁকে ফুঁ দিতে। সেই ফুঁ নেমে গিয়ে প্রবেশ করল, আর তা থেকেই হলো ঈসা (আঃ)-এর গর্ভধারণ। এই পাঠে আমার রূহ মানে সেই বার্তাবাহক, যিনি আদেশটি পালন করেছিলেন।"
          },
          {
            "en": "Al-Qurtubi gives a second sense. Fa-nafakhna means We sent Jibril and he breathed into her garment's opening, and min ruhina means a spirit from among Our spirits, which is the spirit of 'Isa (AS); he refers the reader to his full treatment at the end of Surat an-Nisa. So one reading names the bearer and the other names what was borne. Both keep the act with Allah, as the verse does: We breathed. This page reports the two readings and leaves the matter there.",
            "bn": "কুরতুবী আরেকটি অর্থ দেন। ফানাফাখনা মানে: আমি জিবরীলকে পাঠালাম, আর তিনি তাঁর জামার গলার ফাঁকে ফুঁ দিলেন। আর মিন রূহিনা মানে আমার রূহগুলোর মধ্যে একটি রূহ, আর তা হলো ঈসা (আঃ)-এর রূহ। বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা আন-নিসার শেষাংশে ফিরে যেতে বলেন। তাহলে এক পাঠ বাহকের নাম বলে, অন্য পাঠ বলে যা বহন করা হয়েছিল তার কথা। দুটি পাঠই কাজটিকে আল্লাহর বলে রাখে, যেমন আয়াত রেখেছে: আমি ফুঁকে দিলাম। এ লেখা দুটি পাঠই তুলে ধরে, আর এখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Words She Affirmed",
          "bn": "কোন বাণীকে তিনি সত্য মানলেন"
        },
        "p": [
          {
            "en": "Wa saddaqat bi-kalimati rabbiha wa kutubih: and she affirmed the words of her Lord and His books. The commentators fill the word kalimat in several ways. In at-Tabari's text it is glossed as: she believed in 'Isa, who is the Word of Allah. Al-Qurtubi takes the words to be what Jibril said to her, I am only the messenger of your Lord, as in 19:19, and reports from Muqatil that the words are 'Isa (AS), and that he is a prophet. Ibn Kathir explains the words and the books as His decree and His law.",
            "bn": "ওয়া সাদ্দাকাত বিকালিমাতি রাব্বিহা ওয়া কুতুবিহী: আর তিনি তাঁর রবের বাণী ও তাঁর কিতাবসমূহকে সত্য বলে মেনেছিলেন। কালিমাত শব্দটির অর্থ তাফসীরকারেরা নানাভাবে করেছেন। তাবারীর লেখায় এর ব্যাখ্যা: তিনি ঈসার উপর ঈমান এনেছিলেন, যিনি আল্লাহর কালিমা। কুরতুবীর মতে বাণী হলো জিবরীল তাঁকে যা বলেছিলেন: আমি তো কেবল তোমার রবের প্রেরিত দূত, যেমন ১৯:১৯ আয়াতে আছে। মুকাতিল থেকে তিনি বর্ণনা করেন, বাণী মানে ঈসা (আঃ), আর তিনি যে নবী সে কথা। ইবন কাসীর বাণী ও কিতাবের ব্যাখ্যা দেন এভাবে: আল্লাহর তাকদীর ও তাঁর শরীয়ত।"
          },
          {
            "en": "Al-Baghawi takes the words to be the laws Allah laid down for His servants through His revealed words, and the books to be those sent down to Ibrahim, Musa, Dawud and 'Isa (AS). At-Tabari names the Torah and the Injil; Ma'arif al-Qur'an names the Injil, the Zabur and the Torah, and takes the words of her Lord to be the scriptures revealed to the prophets. As-Sa'di reads the whole phrase as praise of her knowledge: affirming Allah's words covers both what He commands in religion and what He decrees in creation.",
            "bn": "বাগাভীর মতে বাণী মানে সেই বিধান, যা আল্লাহ তাঁর নাযিল করা কালাম দিয়ে বান্দাদের জন্য নির্ধারণ করেছেন। আর কিতাব মানে ইবরাহীম, মূসা, দাউদ ও ঈসা (আঃ)-এর উপর নাযিল হওয়া কিতাবগুলো। তাবারী নাম নেন তাওরাত ও ইঞ্জীলের। মাআরিফুল কুরআন নাম নেয় ইঞ্জীল, যাবূর ও তাওরাতের, আর রবের বাণী বলতে বোঝে নবীদের উপর নাযিল হওয়া সহীফাগুলো। সা'দী পুরো বাক্যটিকে পড়েন তাঁর জ্ঞানের প্রশংসা হিসেবে। তাঁর মতে আল্লাহর বাণীকে সত্য মানা দুটোকেই শামিল করে: দ্বীনের ব্যাপারে তাঁর আদেশ, আর সৃষ্টির ব্যাপারে তাঁর ফয়সালা।"
          },
          {
            "en": "As-Sa'di adds that affirming the books requires knowing what is in them, and that comes only through knowledge and practice. There is also a difference of recitation. Al-Baghawi reports that the people of Basra and Hafs read kutubihi, His books, in the plural, while the others read kitabihi, His book, in the singular, which also means many. Al-Qurtubi likewise says the singular denotes the whole kind, every book Allah sent down. On either recitation, then, her affirmation reaches every book that Allah revealed.",
            "bn": "সা'দী আরও বলেন, কিতাবকে সত্য মানতে হলে তাতে কী আছে তা জানতে হয়। আর তা আসে কেবল জ্ঞান ও আমলের মধ্য দিয়ে। এখানে কিরাআতেরও একটি পার্থক্য আছে। বাগাভী জানান, বসরার কারীগণ ও হাফস পড়েছেন কুতুবিহী, তাঁর কিতাবসমূহ, বহুবচনে। অন্যরা পড়েছেন কিতাবিহী, তাঁর কিতাব, একবচনে, তবে তাতেও বহু কিতাবই বোঝায়। কুরতুবীও বলেন, একবচন এখানে গোটা শ্রেণিকে বোঝায়, অর্থাৎ আল্লাহর নাযিল করা প্রতিটি কিতাব। তাহলে যেভাবেই পড়া হোক, তাঁর সত্য মানা আল্লাহর নাযিল করা প্রতিটি কিতাব পর্যন্ত পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Among the Qanitin",
          "bn": "কানিতীনদের কাতারে"
        },
        "p": [
          {
            "en": "Wa kanat mina-l-qanitin: and she was of the devout. Qatada, in at-Tabari, and al-Qurtubi both gloss qanitin as the obedient. As-Sa'di fills it out: those who obey Allah and keep to His obedience with awe and humility. The word is a masculine plural, though she is a woman. Al-Baghawi explains that the sense is of the people who were qanitin, obedient to their Lord, and that is why the verse does not say qanitat. Al-Qurtubi gives the same reason: she was of the qanitin as a people.",
            "bn": "ওয়া কানাত মিনাল কানিতীন: আর তিনি ছিলেন অনুগতদের একজন। তাবারীর বর্ণনায় কাতাদা এবং কুরতুবী দুজনেই কানিতীন মানে করেন আনুগত্যশীল। সা'দী অর্থটা আরও খুলে বলেন: যারা আল্লাহর আনুগত্য করে, আর ভয় ও বিনয়ের সঙ্গে সেই আনুগত্যে লেগে থাকে। মারইয়াম (আঃ) নারী, অথচ শব্দটি পুংলিঙ্গ বহুবচন। বাগাভী ব্যাখ্যা দেন, অর্থ হলো তিনি সেই সম্প্রদায়ের অন্তর্ভুক্ত ছিলেন, যারা রবের অনুগত। এ কারণেই আয়াতে কানিতাত বলা হয়নি। কুরতুবীও একই কারণ দেখান: তিনি ছিলেন অনুগত লোকদের দলভুক্ত।"
          },
          {
            "en": "Both add further readings. Al-Baghawi reports from 'Ata' that the qanitin are those who pray, and allows that the word may mean her own kin and clan, who were people of righteousness obedient to Allah; al-Qurtubi has the same possibility about her household, and a view that it means those who pray between Maghrib and 'Isha'. The surah itself uses the feminine form in 66:5, qanitat, among the qualities of believing wives, and in 3:43 the angels tell Maryam directly: uqnuti li-rabbiki, be devoutly obedient to your Lord.",
            "bn": "দুজনেই আরও কিছু ব্যাখ্যা যোগ করেন। বাগাভী আতা থেকে বর্ণনা করেন, কানিতীন মানে যারা নামায পড়ে। তিনি এ সম্ভাবনাও রাখেন যে শব্দটি দিয়ে তাঁর আত্মীয়-স্বজন ও গোত্রকে বোঝানো হয়েছে, যারা ছিল নেককার ও আল্লাহর অনুগত। কুরতুবীও তাঁর পরিবার সম্পর্কে একই সম্ভাবনার কথা বলেন। তিনি আরেকটি মতও আনেন: মাগরিব ও ইশার মাঝে যারা নামায পড়ে। এই সূরাতেই ৬৬:৫ আয়াতে স্ত্রীলিঙ্গ রূপ কানিতাত এসেছে মুমিন স্ত্রীদের গুণের তালিকায়। আর ৩:৪৩ আয়াতে ফেরেশতারা মারইয়ামকে সরাসরি বলেন: উকনুতী লিরাব্বিকি, তোমার রবের একনিষ্ঠ আনুগত্য করো।"
          },
          {
            "en": "As-Sa'di draws the two halves of the verse together. Affirming the words and the books, he says, describes her perfection in knowledge; being among the qanitin describes her perfection in action. And so, he concludes, she was a siddiqah, for siddiqiyyah is the perfection of knowledge and action together. On this reading the verse ends with a portrait in two strokes: what she knew and accepted, and what she kept on doing. Neither half is presented as enough without the other.",
            "bn": "সা'দী আয়াতের দুই অংশকে এক সূত্রে বাঁধেন। তাঁর মতে বাণী ও কিতাবকে সত্য মানা তাঁর জ্ঞানের পূর্ণতার বর্ণনা। আর কানিতীনদের একজন হওয়া তাঁর আমলের পূর্ণতার বর্ণনা। তাই তাঁর সিদ্ধান্ত, তিনি ছিলেন সিদ্দীকা। কারণ সিদ্দীকিয়্যাত মানে জ্ঞান ও আমল দুটোরই পূর্ণতা। এভাবে পড়লে আয়াত শেষ হয় দুই রেখায় আঁকা একটি ছবিতে: তিনি কী জেনেছিলেন ও মেনেছিলেন, আর কী নিয়মিত করে যেতেন। কোনো অংশকেই অন্যটি ছাড়া যথেষ্ট বলে দেখানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Few Women Reached Perfection",
          "bn": "পূর্ণতায় পৌঁছানো অল্প কজন নারী"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his commentary on the surah with a hadith he cites from both Sahihs. Sahih al-Bukhari (3411) records from Abu Musa (RA) that the Messenger of Allah ﷺ said: \"Many amongst men reached (the level of) perfection but none amongst the women reached this level except Asia, Pharaoh's wife, and Mary, the daughter of `Imran. And no doubt, the superiority of `Aisha to other women is like the superiority of Tharid (i.e. a meat and bread dish) to other meals.\" The two women named here, Asiyah and Maryam (AS), are the two whom 66:11 and 66:12 set forth as examples.",
            "bn": "ইবন কাসীর সূরার তাফসীর শেষ করেন একটি হাদীস দিয়ে, যা তিনি দুই সহীহ গ্রন্থ থেকে উদ্ধৃত করেন। সহীহ বুখারী (৩৪১১)-তে আবূ মূসা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: \"পুরুষদের মধ্যে অনেকেই পূর্ণতায় পৌঁছেছে। কিন্তু নারীদের মধ্যে ফেরাউনের স্ত্রী আসিয়া আর ইমরানের কন্যা মারইয়াম ছাড়া কেউ পূর্ণতায় পৌঁছায়নি। আর অন্য নারীদের উপর আয়েশার মর্যাদা তেমন, যেমন অন্য সব খাবারের উপর সারীদের মর্যাদা।\" (আমাদের অনুবাদ) ৬৬:১১ ও ৬৬:১২ আয়াত যে দুই নারীকে দৃষ্টান্ত হিসেবে পেশ করেছে, হাদীসে নাম এসেছে ঠিক তাঁদের দুজনেরই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both relay a second narration, which at-Tirmidhi records (3878) from Anas (RA): the Prophet ﷺ said, \"Sufficient for you among the women of mankind are Mariam bint 'Imran, Khadijah bint Khuwailid, Fatimah bint Muhammad and Asiyah the wife of Fir'awn.\" At-Tirmidhi grades it sahih. Neither hadith is reported as the occasion of this verse; they are general narrations about Maryam (AS), which the commentators place here because the verse names her. The tafsirs read here cite no cause of revelation for it.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই আরেকটি বর্ণনা আনেন, যা তিরমিযী (৩৮৭৮) আনাস (রাঃ) থেকে লিপিবদ্ধ করেছেন। নবী ﷺ বলেছেন: \"বিশ্বের নারীদের মধ্যে তোমার জন্য যথেষ্ট ইমরানের কন্যা মারইয়াম, খুওয়াইলিদের কন্যা খাদীজা, মুহাম্মাদের কন্যা ফাতিমা আর ফেরাউনের স্ত্রী আসিয়া।\" (আমাদের অনুবাদ) তিরমিযী একে সহীহ বলেছেন। কোনো হাদীসকেই এ আয়াত নাযিলের প্রেক্ষাপট হিসেবে বর্ণনা করা হয়নি। এগুলো মারইয়াম (আঃ) সম্পর্কে সাধারণ বর্ণনা। আয়াতে তাঁর নাম আছে বলে তাফসীরকারেরা এখানে সেগুলো এনেছেন। এখানে পড়া তাফসীরগুলোতে আয়াতটির কোনো শানে নুযূলের উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Honour Held in Common",
          "bn": "যে সম্মান অনেকের হৃদয়ে"
        },
        "p": [
          {
            "en": "Maryam (AS) is honoured by Christians too, who know her as Mary, the mother of Jesus, and read her story through their own scripture and creeds. That shared honour is a meeting point, not a battlefield. This verse argues with no one: it praises a woman for her chastity, her belief and her obedience. A Muslim who reads it has no reason to belittle anyone else's love for her, and the verse licenses no contempt, mockery or harm toward any community. Where the two traditions differ, the difference can be stated calmly.",
            "bn": "মারইয়াম (আঃ)-কে খ্রিস্টানরাও সম্মান করেন। তাঁদের কাছে তিনি মেরি, যিশুর মা, আর তাঁর কাহিনি তাঁরা পড়েন নিজেদের ধর্মগ্রন্থ ও বিশ্বাসের আলোকে। এই অভিন্ন সম্মান বিবাদের জায়গা নয়, মিলনের জায়গা। এ আয়াত কারও সঙ্গে তর্ক করে না। এটি এক নারীর প্রশংসা করে তাঁর সতীত্ব, ঈমান ও আনুগত্যের জন্য। একজন মুসলিম এটি পড়ে অন্য কারও ভালোবাসাকে ছোট করার কোনো কারণ পান না। কোনো সম্প্রদায়কে অবজ্ঞা, উপহাস বা ক্ষতি করার অনুমতিও এ আয়াত দেয় না। যেখানে দুই ঐতিহ্যের পার্থক্য আছে, সেখানে শান্তভাবে তা বলা যায়।"
          },
          {
            "en": "Notice, finally, whom the example is for. The verse before names Pharaoh's wife as an example lil-ladhina amanu, for those who believed, and this verse continues that sentence. The believers addressed are men and women alike. A surah that began in the Prophet's ﷺ own household ends by holding up two women as the model for the whole community. Neither is praised for a husband's rank or a family's name; each is praised for what she did herself, which is the point 66:10 makes from the other side.",
            "bn": "শেষে খেয়াল করুন, দৃষ্টান্তটি কাদের জন্য। আগের আয়াত ফেরাউনের স্ত্রীকে দৃষ্টান্ত বানিয়েছে লিল্লাযীনা আমানূ, মুমিনদের জন্য। এ আয়াত সেই বাক্যেরই ধারাবাহিকতা। আর মুমিন বলতে এখানে নারী-পুরুষ সবাই। যে সূরার শুরু নবী ﷺ-এর নিজের ঘরের ঘটনা দিয়ে, তার শেষে গোটা উম্মাহর সামনে আদর্শ হিসেবে দাঁড় করানো হয়েছে দুজন নারীকে। তাঁদের কারও প্রশংসা স্বামীর পদমর্যাদা বা বংশের নামের জন্য নয়। প্রত্যেকের প্রশংসা হয়েছে নিজের আমলের জন্য। ৬৬:১০ আয়াত উল্টো দিক থেকে ঠিক এই কথাটাই বলে।"
          },
          {
            "en": "So the verse leaves three things for any reader to carry. Guard what is yours to guard, whether anyone is watching or not. Accept what your Lord has said, and learn enough of it to know what you are accepting, since as-Sa'di ties affirmation to knowledge. And keep obeying, not in a burst but as a settled habit, the way the qanitin do. Maryam (AS) is named in the Qur'an for exactly these, and every one of them is within reach of an ordinary believer.",
            "bn": "তাহলে আয়াতটি যেকোনো পাঠকের হাতে তিনটি জিনিস তুলে দেয়। আপনার যা রক্ষা করার, তা রক্ষা করুন, কেউ দেখুক বা না দেখুক। রব যা বলেছেন তা মেনে নিন, আর এতটুকু শিখুন যাতে বোঝেন কী মেনে নিচ্ছেন। কারণ সা'দী সত্য মানাকে জ্ঞানের সঙ্গে জুড়েছেন। আর আনুগত্য চালিয়ে যান, হঠাৎ উচ্ছ্বাসে নয়, স্থির অভ্যাসে, যেমন করে কানিতীনরা করে। কুরআনে মারইয়াম (আঃ)-এর নাম এসেছে ঠিক এই গুণগুলোর জন্যই। আর এর প্রতিটিই একজন সাধারণ মুমিনের নাগালের মধ্যে।"
          }
        ]
      }
    ]
  }
});
