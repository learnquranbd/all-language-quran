/**
 * Tadabbur long-form articles — surah 84.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "84:1": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Then Suspense",
          "bn": "তিন শব্দ, তারপর অপেক্ষা"
        },
        "p": [
          {
            "en": "Idha as-sama'u inshaqqat: when the sky has split open. Three Arabic words open al-Inshiqaq, the surah named for this verb. Al-Qurtubi records that it is Makkan in the view of all, and that it has twenty-five verses. The verse begins with idha, when, which in Arabic waits for a main clause to tell what happens then. The verb inshaqqat has the form of the past, though the event lies ahead. Ibn Kathir says only: that is the Day of Resurrection. Al-Baghawi calls its splitting one of the signs of the Resurrection.",
            "bn": "ইযাস সামাউন শাক্কাত: যখন আকাশ ফেটে যাবে। আরবিতে মাত্র তিনটি শব্দ, আর এ দিয়েই শুরু আল-ইনশিকাক সূরা, যার নামও এই ক্রিয়া থেকে। কুরতুবী লেখেন, সবার মতেই সূরাটি মাক্কী, আয়াত পঁচিশটি। আয়াতের শুরুতে আছে ইযা, অর্থাৎ যখন। আরবিতে এ শব্দের পরে একটি মূল বাক্য আসার কথা, যা বলবে তখন কী ঘটবে। ক্রিয়াপদ ইনশাক্কাত অতীতকালের রূপে এসেছে, অথচ ঘটনাটি সামনে। ইবন কাসীর শুধু বলেন: সেটি কিয়ামতের দিন। বাগাভীর ভাষায়, আকাশের ফেটে যাওয়া কিয়ামতের আলামতগুলোর একটি।"
          },
          {
            "en": "Two things often linked with this opening are treated elsewhere in this app. Ibn Kathir begins his commentary on the surah with reports of Abu Hurayra (RA) prostrating in it; those belong to 84:21, where the prostration falls. Tirmidhi records a report, which he himself grades hasan gharib, naming this opening together with those of 81:1 and 82:1; it is discussed at 81:1. The subject here is the five verses that set the scene: the sky in 84:1 and 84:2, the earth in 84:3 to 84:5, and what all of it leads to.",
            "bn": "এ সূচনার সঙ্গে প্রায়ই যে দুটি প্রসঙ্গ আসে, সেগুলোর আলোচনা এই অ্যাপের অন্য জায়গায় আছে। ইবন কাসীর সূরার তাফসীর শুরু করেন এ সূরায় আবু হুরায়রা (রাঃ)-এর সিজদা করার বর্ণনাগুলো দিয়ে। সিজদার জায়গা ৮৪:২১, তাই সেগুলো সেখানেই। তিরমিযী একটি বর্ণনা এনেছেন, যাতে এই সূচনার সঙ্গে ৮১:১ ও ৮২:১ আয়াতের সূচনার কথাও আছে। তিনি নিজে এর মান বলেছেন হাসান গারীব। এর আলোচনা ৮১:১ আয়াতে। এখানকার বিষয় দৃশ্য সাজানো পাঁচটি আয়াত: ৮৪:১ ও ৮৪:২ আয়াতে আকাশ, ৮৪:৩ থেকে ৮৪:৫ পর্যন্ত জমিন, আর এসবের শেষে কী আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gates, Clouds and the Galaxy",
          "bn": "দরজা, মেঘ আর ছায়াপথ"
        },
        "p": [
          {
            "en": "The commentators picture the splitting in different ways. At-Tabari: the sky cracked and was cut apart, and became gates. Al-Muyassar: it cracked and was rent open with the clouds on the Day of Resurrection. Al-Qurtubi glosses inshaqqat as split, and rent open with the ghamam, which he explains as something like white cloud; he says Abu Salih related the same from Ibn 'Abbas (RA). He then gives a report from 'Ali (RA): it will split from the majarra, the band of the Milky Way, and the majarra, 'Ali said, is the gate of the sky.",
            "bn": "আকাশ কীভাবে ফাটবে, তাফসীরকারেরা তার ছবি আঁকেন ভিন্ন ভিন্নভাবে। তাবারী বলেন: আকাশে চিড় ধরবে, তা টুকরো টুকরো হয়ে যাবে, আর হয়ে যাবে অনেকগুলো দরজা। মুয়াসসার বলে: কিয়ামতের দিন আকাশ চিড় খেয়ে মেঘসহ ফেটে যাবে। কুরতুবী ইনশাক্কাতের অর্থ করেন, ফেটে গেল এবং গামাম নিয়ে চিরে গেল। গামামের ব্যাখ্যা দেন সাদা মেঘের মতো কিছু বলে, আর জানান, আবু সালিহ ইবন আব্বাস (রাঃ) থেকে এ কথাই বর্ণনা করেছেন। এরপর তিনি আলী (রাঃ)-এর একটি বর্ণনা আনেন: আকাশ ফাটবে মাজাররা থেকে, অর্থাৎ ছায়াপথের সেই উজ্জ্বল পটি থেকে। আলী (রাঃ) বলেন, মাজাররাই আকাশের দরজা।"
          },
          {
            "en": "As-Sa'di sets the verse in a wider frame. He introduces the passage as Allah making clear the change that will come over the great bodies of creation on the Day of Resurrection. Then he explains inshaqqat in four strokes: the sky is rent, its parts separate from one another, its stars scatter, and its sun and moon are eclipsed. Al-Qurtubi, for his part, calls the splitting one of the portents of the Hour and its signs. None of these commentators sets one image against another; each adds a detail to the same event.",
            "bn": "সা'দী আয়াতটিকে আরও বড় পরিসরে রাখেন। তাঁর ভূমিকা অনুযায়ী, এখানে আল্লাহ জানিয়ে দিচ্ছেন কিয়ামতের দিন সৃষ্টির বিশাল বিশাল বস্তুতে কী পরিবর্তন আসবে। এরপর ইনশাক্কাতের ব্যাখ্যা তিনি দেন চারটি কথায়। আকাশ চিরে যাবে। তার এক অংশ আরেক অংশ থেকে আলাদা হয়ে যাবে। তারকাগুলো ছড়িয়ে পড়বে। আর সূর্য ও চাঁদ আলো হারাবে। কুরতুবীও এ ফেটে যাওয়াকে কিয়ামতের পূর্বাভাস ও আলামতের মধ্যে গণ্য করেন। এই তাফসীরকারদের কেউ এক ছবিকে আরেক ছবির বিপরীতে দাঁড় করান না। প্রত্যেকে একই ঘটনার একটি করে দিক যোগ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ear That Obeys",
          "bn": "যে কান মেনে নেয়"
        },
        "p": [
          {
            "en": "Then 84:2: wa-adhinat li-rabbiha, and it listened to its Lord. At-Tabari explains that the heavens, in their cracking and splitting, heard their Lord and obeyed Him in what He commanded them. The Arabs, he says, say adhina laka, meaning he listened to you, and the root of their way of speaking about obedience is sami'a lahu, he heard him: I heard your word, and I obeyed in what you said and commanded. Al-Baghawi traces adhinat to al-adhan, listening, and glosses: it heard its Lord's command to split, and obeyed it.",
            "bn": "এরপর ৮৪:২: ওয়া আযিনাত লিরাব্বিহা, আর সে তার রবের কথা শুনল। তাবারী ব্যাখ্যা করেন, আসমানগুলো চিড় খাওয়া ও ফেটে যাওয়ার মধ্য দিয়ে তাদের রবের কথা শুনেছে, আর তিনি যা আদেশ করেছেন তাতে তাঁর আনুগত্য করেছে। তিনি জানান, আরবরা বলে আযিনা লাকা, মানে সে তোমার কথা কান দিয়ে শুনল। আনুগত্য বোঝাতে তাদের কথার মূলেই আছে সামিআ লাহু, সে তার কথা শুনল। অর্থাৎ তোমার কথা আমি শুনেছি, আর তুমি যা বলেছ ও আদেশ করেছ তা মেনেছি। বাগাভী আযিনাতকে আল-আযান শব্দের সঙ্গে মেলান, যার অর্থ শোনা। তাঁর ব্যাখ্যা: আকাশ ফেটে যাওয়ার জন্য রবের আদেশ শুনেছে এবং তা পালন করেছে।"
          },
          {
            "en": "At-Tabari then names the early authorities. Ibn 'Abbas (RA): it heard its Lord. Mujahid: it heard. Sa'id ibn Jubayr, Qatada and ad-Dahhak: it heard and obeyed. Ibn Kathir: it listened to its Lord and obeyed His command to split. As-Sa'di draws the fullest picture: it listened to His command, lent Him its hearing, and gave ear to His address. Ma'arif al-Qur'an puts it in a line: here listening includes obedience. All of them read the verb as hearing that does not stop at the ear.",
            "bn": "এরপর তাবারী পূর্বসূরিদের নাম ধরে ধরে উল্লেখ করেন। ইবন আব্বাস (রাঃ): সে তার রবের কথা শুনল। মুজাহিদ: সে শুনল। সাঈদ ইবন জুবাইর, কাতাদা ও দাহহাক: সে শুনল এবং মানল। ইবন কাসীর বলেন, আকাশ রবের কথা শুনেছে এবং ফেটে যাওয়ার আদেশ পালন করেছে। সবচেয়ে পূর্ণ ছবি আঁকেন সা'দী: সে তাঁর আদেশ শুনল, তাঁর দিকে কান পেতে দিল, তাঁর সম্বোধনে মনোযোগ দিল। মাআরিফুল কুরআন এক কথায় বলে: এখানে শোনার ভেতরেই আনুগত্য আছে। তাঁদের প্রত্যেকের কাছেই এ ক্রিয়ার অর্থ এমন শোনা, যা কানে এসে থেমে যায় না।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both cite a line of verse in which the same verb means they listened: deaf when they hear some good of me mentioned, and when I am mentioned with evil among them, they listen. Al-Qurtubi follows it with a line of Qa'nab ibn Umm Sahib in the same sense, where people seize on a suspicion with delight and bury whatever good they have heard. In both, adhina is not sound reaching an ear by chance. It is an ear that turns toward what it wants to hear.",
            "bn": "তাবারী ও কুরতুবী দুজনেই একটি কবিতার চরণ উদ্ধৃত করেন, যেখানে এই ক্রিয়াটিরই অর্থ তারা কান পেতে শুনল। কবি বলছেন: আমার কোনো ভালো কথা উঠলে তারা বধির, আর তাদের মাঝে আমার কোনো মন্দ কথা উঠলে তারা কান পেতে শোনে। কুরতুবী এর পরে কা'নাব ইবন উম্মে সাহিবের আরেকটি চরণ আনেন একই অর্থে। সেখানে লোকেরা কোনো সন্দেহের কথা পেলে খুশিতে তা নিয়ে উড়ে বেড়ায়, আর ভালো কিছু শুনলে মাটিচাপা দেয়। দুই চরণেই আযিনা মানে হঠাৎ কানে আওয়াজ ঢুকে পড়া নয়। মানে এমন কান, যা নিজে থেকে ঘুরে যায় সেই কথার দিকে, যা সে শুনতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb in a Prophetic Saying",
          "bn": "নবীজির কথায় একই ক্রিয়া"
        },
        "p": [
          {
            "en": "Both commentators also support the gloss with a saying of the Prophet ﷺ in which the verb appears. Al-Bukhari records it in his Sahih (5023) from Abu Hurayra (RA): lam ya'dhani-llahu li-shay'in ma adhina lin-nabiyyi yataghanna bil-Qur'an, Allah has not listened to anything as He listened to the Prophet reciting the Qur'an in a pleasant tone. A companion of the narrator added: he means, reciting it aloud. That is al-Bukhari's wording; at-Tabari and al-Qurtubi quote the saying in a slightly different form.",
            "bn": "দুই তাফসীরকারই এ অর্থের পক্ষে নবী ﷺ-এর একটি বাণী আনেন, যেখানে এই ক্রিয়াটি এসেছে। বুখারী তাঁর সহীহ গ্রন্থে (৫০২৩) আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন: লাম ইয়া'যানিল্লাহু লিশাইয়িন মা আযিনা লিন্নাবিয়্যি ইয়াতাগান্না বিল কুরআন। অর্থাৎ নবী সুন্দর সুরে কুরআন তিলাওয়াত করলে আল্লাহ যেভাবে তা শোনেন, অন্য কিছু তিনি সেভাবে শোনেন না। বর্ণনাকারীর এক সঙ্গী এর সঙ্গে যোগ করেছেন: তিনি বোঝাতে চেয়েছেন, উঁচু আওয়াজে তিলাওয়াত করা। এটি বুখারীর শব্দ। তাবারী ও কুরতুবী বাণীটি একটু ভিন্ন শব্দে উদ্ধৃত করেছেন।"
          },
          {
            "en": "The saying is not about this verse, and neither commentator attaches it to 84:2. They bring it for the word alone: as at-Tabari explains it, Allah did not listen to anything as He listens to a prophet reciting. It shows adhina used in the Prophet's ﷺ own speech for listening with full attention, which is the sense the gloss on 84:2 needs. The sky in this verse is described with the verb used for that kind of hearing. Its obedience is pictured as attentive hearing.",
            "bn": "বাণীটি এই আয়াত নিয়ে নয়, আর কোনো তাফসীরকারই একে ৮৪:২ আয়াতের সঙ্গে যুক্ত করেননি। তাঁরা এটি এনেছেন শুধু শব্দের অর্থ দেখাতে। তাবারীর ব্যাখ্যায়: কোনো নবীর তিলাওয়াত আল্লাহ যেভাবে শোনেন, আর কিছু তিনি সেভাবে শোনেননি। এতে দেখা যায়, নবী ﷺ নিজের কথায় আযিনা ব্যবহার করেছেন পূর্ণ মনোযোগে শোনার অর্থে। ৮৪:২ আয়াতের ব্যাখ্যার জন্য ঠিক এ অর্থটাই দরকার। এ আয়াতে আকাশের বর্ণনায় এসেছে সেই শোনার ক্রিয়া। তাই তার আনুগত্যের ছবিটা মন দিয়ে শোনার ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid Upon It, Owed by It",
          "bn": "তার উপর চাপানো, তার কাছে পাওনা"
        },
        "p": [
          {
            "en": "The verse closes on wa-huqqat, a single passive verb, and the commentators open it in two directions. At-Tabari's own gloss keeps the passive with Allah as the actor: Allah made listening binding upon it, by the splitting and by its coming to obedience to Him in that. The report he carries from Ibn 'Abbas (RA) runs the same way: it was made firm for obedience to its Lord. On this side, huqqat names something done to the sky. The obligation is laid on it from above.",
            "bn": "আয়াতের শেষ শব্দ ওয়া হুক্কাত, একটিমাত্র কর্মবাচ্য ক্রিয়া। তাফসীরকারেরা একে দুই দিক থেকে খোলেন। তাবারী নিজের ব্যাখ্যায় কর্মবাচ্য রেখেই কর্তা হিসেবে আল্লাহকে ধরেন: আল্লাহ তার উপর শোনাটা অবধারিত করে দিয়েছেন, ফেটে যাওয়ার মাধ্যমে এবং সে ব্যাপারে তাঁর আনুগত্যে পৌঁছানোর মাধ্যমে। ইবন আব্বাস (রাঃ) থেকে তিনি যে বর্ণনা আনেন, তাও একই পথে চলে: রবের আনুগত্যের জন্য তাকে পাকা করে দেওয়া হয়েছে। এ দিক থেকে হুক্কাত বোঝায় আকাশের উপর কিছু করা হয়েছে। দায়টা উপর থেকে তার কাঁধে দেওয়া।"
          },
          {
            "en": "The other direction reads it as: it was due, it was fitting. Sa'id ibn Jubayr, in at-Tabari: and it was right for it. Al-Qurtubi: and it was right for it to hear. He reports Qatada: it was right for it to do that; and ad-Dahhak: huqqat means it obeyed, and it was right for it to obey its Lord, because He created it. He notes the usage fulan mahquq bi-kadha, so-and-so is rightly bound to such a thing, and quotes a line of the poet Kuthayyir using the verb in this sense of being deserved.",
            "bn": "অন্য দিকটি অর্থ করে: এটাই তার প্রাপ্য ছিল, এটাই তার জন্য সংগত। তাবারীর বর্ণনায় সাঈদ ইবন জুবাইর বলেন: আর এটাই তার জন্য ঠিক। কুরতুবীর ব্যাখ্যা: শোনাটাই তার জন্য ঠিক ছিল। তিনি কাতাদার কথা আনেন: এমনটা করাই তার জন্য সংগত। আর দাহহাকের কথা: হুক্কাত মানে সে আনুগত্য করল, আর রবের আনুগত্য করাই তার উচিত, কারণ তিনিই তাকে সৃষ্টি করেছেন। কুরতুবী আরবদের একটি বাকরীতিও উল্লেখ করেন, ফুলান মাহকূক বিকাযা, অমুক এ কাজের যথার্থ দায়বদ্ধ। এরপর কবি কুসাইয়িরের একটি চরণ উদ্ধৃত করেন, যেখানে ক্রিয়াটি এসেছে প্রাপ্য হওয়ার অর্থে।"
          },
          {
            "en": "Ibn Kathir joins the second reading to a reason: it is right for it to obey its Lord's command, because He is the Mighty One who is not resisted or overcome, but has subdued everything, and everything is humbled before Him. As-Sa'di's reason is close to it: the sky is subjected and governed under a mighty King whose command is not disobeyed and whose ruling is not opposed. Al-Muyassar has the same in a phrase: it was right for it to submit to His command. Read either way, what is laid upon the sky is also what it owes.",
            "bn": "ইবন কাসীর দ্বিতীয় অর্থের সঙ্গে একটি কারণ জুড়ে দেন: রবের আদেশ মানাই তার উচিত, কারণ তিনি মহান, তাঁকে কেউ বাধা দিতে পারে না, পরাস্তও করতে পারে না। বরং তিনি সবকিছুর উপর প্রবল, আর সবকিছুই তাঁর সামনে অবনত। সা'দীর কারণও কাছাকাছি। আকাশ এক মহান বাদশাহর অধীনে বশীভূত ও পরিচালিত, যাঁর আদেশ অমান্য হয় না, যাঁর হুকুমের বিরোধিতা চলে না। মুয়াসসারও এক বাক্যে একই কথা বলে: তাঁর আদেশের কাছে নত হওয়াই তার জন্য সংগত। যেভাবেই পড়া হোক, আকাশের উপর যা চাপানো হয়েছে, সেটাই আবার তার কাছে পাওনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience Without a Will?",
          "bn": "ইচ্ছাহীনের আনুগত্য?"
        },
        "p": [
          {
            "en": "What can obedience mean for a sky? Al-Qurtubi answers in two short clauses: the sky's obedience means that it does not refuse what Allah wills for it; and it is not far-fetched that life be created in it, so that it obeys and answers. Ma'arif al-Qur'an sets out the same question at length. Divine commands, it says, are of two kinds: legislated injunctions, which beings with intellect may keep or break by free choice, and cosmic commands of decree, which nothing in creation can deviate from in the least.",
            "bn": "আকাশের বেলায় আনুগত্যের অর্থ কী? কুরতুবী উত্তর দেন দুটি ছোট কথায়। আকাশের আনুগত্য মানে আল্লাহ তার ব্যাপারে যা চান, সে তাতে বাধা দেয় না। আবার তার ভেতরে প্রাণ সৃষ্টি করে দেওয়া হবে আর সে আনুগত্য করবে ও সাড়া দেবে, এটাও অসম্ভব কিছু নয়। মাআরিফুল কুরআন একই প্রশ্ন বিস্তারিত তোলে। তার মতে আল্লাহর আদেশ দুই রকম। এক, শরীয়তের বিধান, যা বুদ্ধিসম্পন্ন সৃষ্টি স্বাধীন ইচ্ছায় মানতেও পারে, ভাঙতেও পারে। দুই, তাকদীরের মহাজাগতিক আদেশ, যা থেকে সৃষ্টির কোনো কিছুই এতটুকু সরে যেতে পারে না।"
          },
          {
            "en": "The sky's obedience, Ma'arif continues, may belong to either. It is possible that Allah will on that Day give the sky and the earth a special sense and perception, so that they choose of their own volition to act on His command. Or the command may be the cosmic command that none can violate. The words adhinat li-rabbiha wa-huqqat, it judges, are closer to the first meaning, while the second is possible if they are taken figuratively. Like al-Qurtubi, it keeps both on the page.",
            "bn": "মাআরিফুল কুরআন আরও বলে, আকাশের আনুগত্য এ দুইয়ের যেকোনোটির মধ্যে পড়তে পারে। হতে পারে, সেদিন আল্লাহ আকাশ ও জমিনকে বিশেষ অনুভূতি ও বোধ দেবেন, ফলে তারা নিজের ইচ্ছাতেই তাঁর আদেশ পালন করা বেছে নেবে। আবার হতে পারে, আদেশটি সেই মহাজাগতিক আদেশ, যা কেউ ভাঙতে পারে না। তার বিচারে আযিনাত লিরাব্বিহা ওয়া হুক্কাত শব্দগুলো প্রথম অর্থের বেশি কাছে। দ্বিতীয় অর্থও সম্ভব, যদি শব্দগুলোকে রূপক হিসেবে ধরা হয়। কুরতুবীর মতো মাআরিফও দুটো সম্ভাবনাই খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth Gives Up Its Dead",
          "bn": "জমিন ফিরিয়ে দেয় তার মৃতদের"
        },
        "p": [
          {
            "en": "Then the earth, in 84:3: wa-idha al-ardu muddat, and when the earth is stretched. At-Tabari: it is spread out and increased in breadth. Al-Baghawi and as-Sa'di use the image of a leather hide drawn taut, as-Sa'di adding that its mountains are blown away and its buildings levelled until it holds all who stand there. Ma'arif al-Qur'an pictures a flat earth without caves, mountains, buildings or trees, with room for the former and the latter generations to gather. At-Tabari and Ibn Kathir also relay a longer report on the stretched earth, from 'Ali ibn al-Husayn, given without a grading; it is not used.",
            "bn": "এরপর ৮৪:৩ আয়াতে জমিন: ওয়া ইযাল আরদু মুদ্দাত, আর যখন জমিনকে টেনে বিছিয়ে দেওয়া হবে। তাবারী বলেন, তাকে বিছিয়ে দেওয়া হবে আর তার প্রশস্ততা বাড়িয়ে দেওয়া হবে। বাগাভী ও সা'দী টানটান করে মেলে দেওয়া চামড়ার উপমা দেন। সা'দী যোগ করেন, তার পাহাড়গুলো উড়িয়ে দেওয়া হবে, দালানকোঠা মিশিয়ে দেওয়া হবে, শেষে সেখানে দাঁড়ানো সবার জায়গা হয়ে যাবে। মাআরিফুল কুরআনের ছবিতে জমিন সমতল, তাতে গুহা, পাহাড়, দালান বা গাছ নেই, যাতে আগের ও পরের সব প্রজন্ম একসঙ্গে জড়ো হতে পারে। তাবারী ও ইবন কাসীর এখানে বিছিয়ে দেওয়া জমিন নিয়ে আলী ইবনুল হুসাইন থেকে একটি দীর্ঘ বর্ণনাও আনেন, কোনো মান উল্লেখ ছাড়া। এ লেখায় তা নেওয়া হয়নি।"
          },
          {
            "en": "In 84:4 the earth casts out what is in it and empties itself. Ibn Kathir, after Mujahid, Sa'id and Qatada: it casts out its dead. Al-Qurtubi reports Ibn Jubayr: it casts out the dead in its belly and is emptied of the living on its back. Al-Baghawi and as-Sa'di add its treasures, as-Sa'di picturing people grieving over what they used to compete for. Then 84:5 repeats over the earth the very clause said of the sky, which at-Tabari reads as the earth hearing its Lord in bringing its dead up to its surface alive.",
            "bn": "৮৪:৪ আয়াতে জমিন তার ভেতরে যা আছে তা বের করে দেয় আর খালি হয়ে যায়। মুজাহিদ, সাঈদ ও কাতাদার অনুসরণে ইবন কাসীর বলেন: সে তার মৃতদের বের করে দেয়। কুরতুবী ইবন জুবাইরের কথা আনেন: পেটের ভেতরের মৃতদের সে বের করে দেয়, আর পিঠের উপরের জীবিতদের থেকে খালি হয়ে যায়। বাগাভী ও সা'দী এর সঙ্গে তার গুপ্তধনের কথাও যোগ করেন। সা'দীর ছবিতে মানুষ সেদিন সেই সম্পদের দিকে তাকিয়ে আফসোস করবে, যা নিয়ে তারা পাল্লা দিত। এরপর ৮৪:৫ আয়াত আকাশের বেলায় বলা কথাটাই হুবহু জমিনের বেলায় বলে। তাবারীর ব্যাখ্যায়, জমিন তার মৃতদের জীবিত অবস্থায় উপরে তুলে দিয়ে রবের আদেশ শুনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Does the Answer Fall?",
          "bn": "শর্তের জবাব কোথায়?"
        },
        "p": [
          {
            "en": "Every idha waits for its main clause, and in these five verses it never plainly comes. At-Tabari records that the scholars of Arabic differed over where the answer lies, and al-Qurtubi and al-Baghawi record the dispute too. One view makes wa-adhinat itself the answer, the waw being extra; al-Qurtubi attributes it to al-Farra', and al-Baghawi lists it. Al-Qurtubi then reports Ibn al-Anbari calling this a mistake, since the Arabs insert such a waw only after hatta idha, as in 39:73, and after lamma, as in 37:103 and 37:104. A Kufan grammarian in at-Tabari makes the same objection.",
            "bn": "প্রতিটি ইযা তার মূল বাক্যের অপেক্ষায় থাকে, অথচ এই পাঁচ আয়াতে তা স্পষ্ট করে কোথাও আসেনি। তাবারী জানান, জবাবটা কোথায়, তা নিয়ে আরবি ভাষার পণ্ডিতেরা একমত হননি। কুরতুবী ও বাগাভীও এ মতভেদ উল্লেখ করেন। একটি মত হলো, ওয়া আযিনাত নিজেই জবাব, আর ওয়াওটি অতিরিক্ত। কুরতুবী মতটি ফাররার বলে উল্লেখ করেন, বাগাভীও একে একটি মত হিসেবে গণ্য করেন। এরপর কুরতুবী ইবনুল আনবারীর আপত্তি আনেন: এটা ভুল। কারণ আরবরা এমন ওয়াও বাড়তি বসায় শুধু হাত্তা ইযার পরে, যেমন ৩৯:৭৩ আয়াতে, আর লাম্মার পরে, যেমন ৩৭:১০৩ ও ৩৭:১০৪ আয়াতে। তাবারীর উদ্ধৃত কুফার এক ব্যাকরণবিদও একই আপত্তি তোলেন।"
          },
          {
            "en": "Others tie the answer to what follows. A Basran grammarian in at-Tabari, and al-Mubarrad in al-Qurtubi, read the order as reversed, so that the address of 84:6 comes first in sense. The Kufan in at-Tabari allows that address as the answer with an implied fa, and al-Baghawi records it with the sense that every toiler meets his work; al-Qurtubi records it too, with a near view: the answer is what fa-mulaqih implies. Al-Qurtubi also reports, from al-Mubarrad and as al-Kisa'i's view, that the answer is 84:7, which an-Nahhas called the soundest and best thing said on it.",
            "bn": "অন্যরা জবাবটাকে পরের আয়াতের সঙ্গে জুড়ে দেন। তাবারীর উদ্ধৃত বসরার এক ব্যাকরণবিদ, আর কুরতুবীর বর্ণনায় মুবাররাদ, বাক্যের ক্রম উল্টে পড়েন। তাঁদের মতে অর্থের দিক থেকে ৮৪:৬ আয়াতের সম্বোধনটাই আগে। তাবারীর উদ্ধৃত কুফার ব্যাকরণবিদ মনে করেন, একটি উহ্য ফা ধরে নিলে ওই সম্বোধনই জবাব হতে পারে। বাগাভী মতটি এনে তার অর্থ করেন: প্রত্যেক পরিশ্রমী তার আমলের মুখোমুখি হবে। কুরতুবীও মতটি আনেন, সঙ্গে কাছাকাছি আরেকটি মত: জবাব হলো ফামুলাকীহ শব্দ থেকে যা বোঝা যায়। কুরতুবী আরও জানান, মুবাররাদ থেকে এবং কিসাঈর মত হিসেবে, জবাব হলো ৮৪:৭ আয়াত। নাহহাস এ মতকেই এ বিষয়ে বলা সবচেয়ে বিশুদ্ধ ও সুন্দর কথা বলেছেন।"
          },
          {
            "en": "A third group holds that the answer is left unsaid. The Kufan calls it as if omitted, because its meaning recurs through the Qur'an and is known. At-Tabari makes this his own view: it is omitted because those addressed knew its meaning, and the sense is that a person will see what he sent ahead of good or evil. Al-Baghawi has him seeing reward and punishment; al-Qurtubi has the deniers of the Resurrection learning their loss, and adds that the Qur'an is like a single verse, part pointing to part. Al-Hasan took the verse as an oath; al-Qurtubi says the majority read it as a statement.",
            "bn": "তৃতীয় দলের মতে জবাবটা মুখে বলা হয়নি। কুফার ব্যাকরণবিদ বলেন, জবাবটা যেন বাদ রাখা হয়েছে, কারণ এর অর্থ কুরআনে বারবার এসেছে, সবাই তা জানে। তাবারী এটাকেই নিজের মত হিসেবে নেন। তাঁর কথায়, শ্রোতারা অর্থটা জানত বলে জবাবটা বাদ দেওয়া হয়েছে। মর্মার্থ হলো, মানুষ দেখতে পাবে ভালো-মন্দ যা সে আগে পাঠিয়েছে। বাগাভীর ভাষায়, মানুষ সওয়াব ও শাস্তি দেখতে পাবে। কুরতুবীর এক ব্যাখ্যায়, পুনরুত্থান অস্বীকারকারীরা তখন নিজেদের ক্ষতি টের পাবে। তিনি যোগ করেন, গোটা কুরআন যেন একটি আয়াত, এক অংশ আরেক অংশের দিকে ইঙ্গিত করে। হাসান আয়াতটিকে শপথ ধরেছেন। কুরতুবী বলেন, অধিকাংশের মতে এটি শপথ নয়, সংবাদ।"
          }
        ]
      }
    ]
  },
  "84:6": {
    "sections": [
      {
        "h": {
          "en": "Two Obey, Then One Is Called",
          "bn": "দুটি মেনে নেয়, একজনকে ডাকা হয়"
        },
        "p": [
          {
            "en": "Ya ayyuha al-insanu innaka kadihun ila rabbika kadhan fa-mulaqih: O man, you are toiling toward your Lord with toil, and you will meet it, or Him. The verse comes after five lines of a single scene. Ibn Kathir explains 84:1 and 84:2 as the sky, on the Day of Judgement, listening to its Lord and obeying His command to split, and wa-huqqat as its being right for it to obey a command too great to be refused or overcome.",
            "bn": "ইয়া আইয়ুহাল ইনসানু ইন্নাকা কাদিহুন ইলা রাব্বিকা কাদহান ফামুলাকীহ: হে মানুষ, তুমি তোমার রবের দিকে খেটে খেটে চলেছ, আর তুমি তার, কিংবা তাঁর, সাক্ষাৎ পাবে। এর আগে পাঁচ আয়াত জুড়ে একটিই দৃশ্য। ইবন কাসীর ৮৪:১ ও ৮৪:২-এর ব্যাখ্যায় বলেন, কিয়ামতের দিন আসমান তার রবের কথা শুনবে এবং ফেটে যাওয়ার হুকুম মেনে নেবে। 'ওয়া হুক্কাত' মানে, এ হুকুম মানাই তার উচিত, কারণ সে হুকুম এত বড় যে তা ফেরানো বা ঠেকানো যায় না।"
          },
          {
            "en": "Then the earth is stretched and spread out, and in 84:4 it casts out what is inside it and empties itself. Ibn Kathir explains this, after Mujahid, Sa'id and Qatada, as the earth throwing out its dead. 84:5 repeats over the earth the exact clause used of the sky: it listened to its Lord, and it must. Two creatures act without being spoken to. With 84:6 the surah stops describing and speaks to someone directly, in the singular.",
            "bn": "তারপর যমীনকে টেনে বিছিয়ে দেওয়া হবে। ৮৪:৪ বলে, তার ভেতরে যা আছে সে বের করে দেবে আর খালি হয়ে যাবে। মুজাহিদ, সাঈদ ও কাতাদার বরাতে ইবন কাসীর বলেন, এর অর্থ যমীন তার মৃতদের বাইরে ছুড়ে ফেলবে। আসমানের বেলায় যে কথা বলা হয়েছিল, ৮৪:৫ যমীনের বেলায় হুবহু তা-ই বলে: সে তার রবের কথা শুনল, আর এটাই তার করণীয়। দুটি সৃষ্টি কাজ করে যায়, কেউ তাদের সম্বোধন করে না। ৮৪:৬-এ এসে সূরা বর্ণনা থামিয়ে সরাসরি একজনকে ডাকে, একবচনে।"
          }
        ]
      },
      {
        "h": {
          "en": "All Humankind, or One Man",
          "bn": "সব আদমসন্তান, নাকি একজন"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens on the word insan. What is meant, he says, is the genus, as if to say: O son of Adam. Then he records the view that one particular person is meant. Muqatil named al-Aswad ibn 'Abd al-Asad; others said Ubayy ibn Khalaf; still others said all the disbelievers, so that the verse would mean: O disbeliever, you are toiling. The genus reading he states first, in his own voice; the rest he introduces with it is said.",
            "bn": "কুরতুবী শুরু করেন 'ইনসান' শব্দ দিয়ে। তাঁর মতে এখানে মানবজাতি উদ্দেশ্য, যেন বলা হচ্ছে: হে আদমসন্তান। তারপর তিনি আরেকটি মত উল্লেখ করেন: এখানে নির্দিষ্ট একজন ব্যক্তি উদ্দেশ্য। মুকাতিল নাম বলেছেন আসওয়াদ ইবন আবদুল আসাদের। কেউ বলেছেন উবাই ইবন খালাফ। আবার কেউ বলেছেন সব কাফির, তখন অর্থ হবে: হে কাফির, তুমি খেটে চলেছ। মানবজাতির মতটি কুরতুবী আগে নিজের ভাষায় বলেন, বাকিগুলো আনেন 'বলা হয়েছে' দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the address as universal and draws a point from it. Man, it says, whether good or bad, believer or non-believer, has a natural drive to exert himself for what he wants. The good-natured work hard and use lawful means for their livelihood; thieves, robbers and cheats also apply their minds and their strength to reach their goals. On this reading the verse does not urge effort at all. It names a fact about every life.",
            "bn": "মাআরিফুল কুরআন সম্বোধনটিকে সবার জন্য ধরে নিয়ে তা থেকে একটি কথা বের করে। মানুষ ভালো হোক বা মন্দ, মু'মিন হোক বা কাফির, নিজের লক্ষ্যে পৌঁছাতে খাটাখাটনি করা তার স্বভাব। ভালো মানুষ পরিশ্রম করে, হালাল পথে রিজিক জোগায়। চোর, ডাকাত, প্রতারকও বুদ্ধি আর গায়ের জোর খাটায় নিজের মতলব হাসিল করতে। এই পাঠে আয়াতটি তাই পরিশ্রমের তাগিদ দিচ্ছে না। প্রত্যেক জীবনের একটি বাস্তবতার নাম বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Toil That Leaves Its Mark",
          "bn": "যে খাটুনি দাগ রেখে যায়"
        },
        "p": [
          {
            "en": "The word itself repays attention. The root k-d-h appears in the Arabic text of the Qur'an in this verse alone, and here it comes twice: kadihun, the active participle, and kadhan, its own verbal noun set after it. Al-Qurtubi gives the plain sense first: kadh in the speech of the Arabs is work and earning. Ibn Zayd, in a report at-Tabari carries, says the same in fewer words still: kadhan means the work.",
            "bn": "শব্দটি নিজেই মনোযোগ দাবি করে। কুরআনের আরবি পাঠে ক-দ-হ ধাতু এই আয়াত ছাড়া আর কোথাও আসেনি, আর এখানে এসেছে দুবার: 'কাদিহুন' ইসমে ফা'ইল, আর তার পরে বসানো তারই মাসদার 'কাদহান'। কুরতুবী আগে সরল অর্থটি দেন: আরবদের ভাষায় 'কাদহ' মানে কাজ আর উপার্জন। তাবারীর আনা এক বর্ণনায় ইবন যায়দ আরও ছোট করে একই কথা বলেন: কাদহান মানে আমল।"
          },
          {
            "en": "Al-Qurtubi then quotes two poets to show how the word was used. Ibn Muqbil said that time is only two turns: in the first I die, and in the second I seek a living, toiling. Another said that the cheer of every good life had passed, and he was left toiling for life and wearied. In both lines kadh is the grind of staying alive, not a spiritual exertion. Al-Qurtubi glosses the second poet's word simply: that is, I work.",
            "bn": "শব্দটি কীভাবে ব্যবহৃত হতো, তা দেখাতে কুরতুবী দুজন কবির কবিতার চরণ আনেন। ইবন মুকবিল বলেছেন, কাল তো দুই পালা: এক পালায় আমি মরি, আরেক পালায় খেটে খেটে জীবিকা খুঁজি। আরেকজন বলেছেন, সুখী জীবনের সব হাসিখুশি চলে গেছে, আর আমি রয়ে গেছি বেঁচে থাকার জন্য খেটে খেটে, ক্লান্ত হয়ে। দুই কবিতাতেই 'কাদহ' মানে বেঁচে থাকার ঘানি টানা, আধ্যাত্মিক সাধনা নয়। দ্বিতীয় কবির শব্দটির ব্যাখ্যায় কুরতুবী শুধু বলেন: অর্থাৎ আমি কাজ করি।"
          },
          {
            "en": "Al-Baghawi adds the sharper edge of the word. Kadh, he writes, is a person's work and effort in a matter, of good or of evil, until the matter leaves a trace in him; he explains the verb as yu'aththir, to leave a mark. Ma'arif al-Qur'an renders it as exerting effort to the full. On al-Baghawi's gloss, whatever a person toils at writes itself into him.",
            "bn": "বাগাভী শব্দটির আরও ধারালো দিকটি দেখান। তিনি লেখেন, কাদহ হলো কোনো কাজে মানুষের আমল ও চেষ্টা, ভালো কাজে হোক বা মন্দ কাজে, এমনভাবে যে কাজটি তার ভেতরে দাগ ফেলে দেয়। ক্রিয়াটির অর্থ তিনি করেন 'ইউআসসির', অর্থাৎ ছাপ রেখে যায়। মাআরিফুল কুরআন এর অর্থ করে পুরো শক্তি দিয়ে চেষ্টা করা। বাগাভীর ব্যাখ্যা ধরলে, মানুষ যার পেছনে খাটে, সেটাই তার ভেতরে নিজেকে লিখে রেখে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Toward Him, or Back to Him",
          "bn": "তাঁর দিকে, নাকি তাঁর কাছে ফেরা"
        },
        "p": [
          {
            "en": "Then ila rabbika, toward your Lord. At-Tabari paraphrases the clause as you are working toward your Lord a work, and says this is how the people of interpretation took it; Qatada, in one of the chains he gives, has working for Him a work. Ibn Kathir and al-Muyassar both set sa'in, one who hastens or strives toward Allah, beside working. As-Sa'di adds a definition to sa'in: working by His commands and prohibitions.",
            "bn": "এরপর 'ইলা রাব্বিকা', তোমার রবের দিকে। তাবারী বাক্যটির ব্যাখ্যা করেন এভাবে: তুমি তোমার রবের দিকে এক আমল নিয়ে খেটে চলেছ। তিনি জানান, ব্যাখ্যাকারেরা এভাবেই বুঝেছেন। তাঁর আনা এক সনদে কাতাদা বলেন: তাঁর জন্য আমল করে চলেছ। ইবন কাসীর ও মুয়াসসার দুজনেই আমলের পাশাপাশি 'সা'ইন' শব্দটি আনেন, অর্থাৎ আল্লাহর দিকে ছুটে চলা মানুষ। সা'দী 'সা'ইন'-এর সঙ্গে একটি ব্যাখ্যা জুড়ে দেন: তাঁর আদেশ ও নিষেধ মেনে আমল করা।"
          },
          {
            "en": "Two reports shift the weight onto the destination. Al-Qurtubi gives, from ad-Dahhak from Ibn 'Abbas (RA), kadih as raji', returning to your Lord, and kadhan as a return that cannot be avoided. He gives al-Qutabi's reading too: working and wearying yourself in your livelihood until you meet your Lord. Ma'arif al-Qur'an takes to your Lord as to meet your Lord. Every effort ends at Him, it says, and every movement and pause is a station on a journey that ends, at death, in His presence.",
            "bn": "দুটি বর্ণনা জোরটা সরিয়ে আনে গন্তব্যের দিকে। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: 'কাদিহ' মানে 'রাজি', অর্থাৎ তোমার রবের কাছে ফিরে যাচ্ছ। আর 'কাদহান' মানে এমন ফেরা, যা কোনোভাবেই এড়ানো যায় না। তিনি কুতাবীর ব্যাখ্যাও আনেন: জীবিকার পেছনে খেটে আর ক্লান্ত হয়ে তুমি চলেছ তোমার রবের সাক্ষাতের দিকে। মাআরিফুল কুরআন 'তোমার রবের দিকে' মানে করে 'রবের সাক্ষাতের দিকে'। তার ভাষায়, সব চেষ্টা গিয়ে থামে তাঁর কাছে। মানুষের প্রতিটি নড়াচড়া আর বিরতি এক দীর্ঘ সফরের একেকটি মনজিল, আর মৃত্যুতে সেই সফর শেষ হয় তাঁর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good or Evil, Still Toil",
          "bn": "ভালো হোক বা মন্দ, খাটুনিই"
        },
        "p": [
          {
            "en": "None of these readings makes kadh a word of praise. At-Tabari's paraphrase ends on whether that work of yours is good or evil. He and Ibn Kathir both cite Ibn 'Abbas (RA), Ibn Kathir naming the route through al-'Awfi: you do a work with which you will meet Allah, good or evil. As-Sa'di goes furthest: a person approaches Allah either with good or with evil, then meets Him.",
            "bn": "এসব ব্যাখ্যার কোনোটিই 'কাদহ'-কে প্রশংসার শব্দ বানায় না। তাবারীর ব্যাখ্যা শেষ হয় এই কথায়: তোমার সেই আমল ভালো হোক বা মন্দ। তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর উক্তি আনেন, আর ইবন কাসীর সূত্র হিসেবে আওফীর নাম বলেন: তুমি এমন আমল করে চলেছ, যা নিয়ে আল্লাহর সঙ্গে সাক্ষাৎ করবে, ভালো হোক বা মন্দ। সা'দী আরও এক ধাপ এগিয়ে বলেন: মানুষ আল্লাহর দিকে এগোয় হয় ভালো নিয়ে, নয়তো মন্দ নিয়ে, তারপর তাঁর সাক্ষাৎ পায়।"
          },
          {
            "en": "Then comes the exhortation. At-Tabari draws it out of his own paraphrase: so let your work be of the kind that saves you from His anger and earns you His pleasure, and not of the kind that angers Him against you, so that you perish. Qatada, reported by at-Tabari, Ibn Kathir and al-Qurtubi alike, says: your toil, son of Adam, is weak; whoever is able to make his toil in obedience to Allah, let him do so, and there is no power except with Allah.",
            "bn": "তারপর আসে উপদেশ। তাবারী নিজের ব্যাখ্যা থেকেই তা বের করে আনেন: তাহলে তোমার আমল যেন এমন হয়, যা তোমাকে তাঁর অসন্তোষ থেকে বাঁচাবে আর তাঁর সন্তুষ্টি এনে দেবে। এমন যেন না হয়, যা তাঁকে তোমার ওপর অসন্তুষ্ট করবে আর তুমি ধ্বংস হয়ে যাবে। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই কাতাদার কথা আনেন: হে আদমসন্তান, তোমার খাটুনি তো দুর্বল। যে পারে, সে যেন তার খাটুনি আল্লাহর আনুগত্যে লাগায়। আর আল্লাহ ছাড়া কোনো শক্তি নেই।"
          },
          {
            "en": "Qatada's sentence does not deny the toil or tell anyone to stop. It calls the toil weak, which is a statement about the toiler, and then it narrows the choice to a single question: what the effort is spent in. Its last clause hands even that choice back to Allah. The ability to put one's labour into obedience is itself a strength one asks for, not one already owned.",
            "bn": "কাতাদা খাটুনিকে অস্বীকার করেন না, থামতেও বলেন না। খাটুনিকে বলেন দুর্বল, আর এ কথা আসলে যে খাটে তার সম্পর্কে। তারপর বেছে নেওয়ার জায়গাটা ছোট করে আনেন একটিমাত্র প্রশ্নে: চেষ্টাটা খরচ হচ্ছে কোথায়। শেষ কথাটি সেই বেছে নেওয়াকেও আল্লাহর হাতে ফিরিয়ে দেয়। নিজের পরিশ্রমকে আনুগত্যে লাগাতে পারাও এক শক্তি, যা চেয়ে নিতে হয়। সে শক্তি কারও হাতে আগে থেকে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Meeting Him, or Meeting It",
          "bn": "তাঁর সাক্ষাৎ, নাকি আমলের"
        },
        "p": [
          {
            "en": "The verse closes on fa-mulaqih, and you will meet... him or it, for the attached pronoun can point two ways, and the commentators name who held each. Ibn Kathir puts first: then you will meet what you did, of good or evil. As a witness for it he cites, from Abu Dawud at-Tayalisi, a narration from Jabir (RA): Jibril said, O Muhammad, live as you wish, for you will die; love what you wish, for you will part from it; and do what you wish, for you will meet it. He gives it no grading here, and we have not checked it in at-Tayalisi's collection.",
            "bn": "আয়াত শেষ হয় 'ফামুলাকীহ' দিয়ে: তুমি সাক্ষাৎ পাবে, কিন্তু তাঁর, নাকি তার? শব্দের সঙ্গে জোড়া সর্বনামটি দুই দিকেই ইঙ্গিত করতে পারে, আর কোন মত কার, মুফাসসিরগণ তা জানিয়ে দেন। ইবন কাসীর প্রথমে আনেন: তারপর তুমি যা করেছ, ভালো হোক বা মন্দ, তার সাক্ষাৎ পাবে। এর সমর্থনে তিনি আবু দাউদ তায়ালিসী থেকে জাবির (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন: জিবরীল বললেন, হে মুহাম্মাদ, যেভাবে খুশি বাঁচো, তুমি তো মরবে; যা খুশি ভালোবাসো, তা থেকে তো আলাদা হবে; যা খুশি আমল করো, তার সাক্ষাৎ তো পাবে। এখানে তিনি এর মান উল্লেখ করেননি, আর তায়ালিসীর গ্রন্থে আমরা তা মিলিয়ে দেখিনি।"
          },
          {
            "en": "Ibn Kathir then reports that some refer the pronoun to your Lord: you will meet your Lord, meaning He will repay you for your work and reward your striving. On this side stand at-Tabari, whose paraphrase is you will meet Him with it; ad-Dahhak's report from Ibn 'Abbas (RA) in al-Qurtubi, you will meet your Lord; al-Muyassar and as-Sa'di, you will meet Allah on the Day of Resurrection; and the main rendering in Ma'arif al-Qur'an, that every person has to present himself before his Lord.",
            "bn": "তারপর ইবন কাসীর জানান, কেউ কেউ সর্বনামটিকে 'তোমার রব'-এর দিকে ফেরান: তুমি তোমার রবের সাক্ষাৎ পাবে, অর্থাৎ তিনি তোমার আমলের প্রতিদান দেবেন, তোমার চেষ্টার বিনিময় দেবেন। এই পক্ষে আছেন তাবারী, যাঁর ব্যাখ্যা: আমল নিয়ে তুমি তাঁর সাক্ষাৎ পাবে। কুরতুবীতে দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনাও তা-ই বলে: তুমি তোমার রবের সাক্ষাৎ পাবে। মুয়াসসার ও সা'দী বলেন, কিয়ামতের দিন তুমি আল্লাহর সাক্ষাৎ পাবে। মাআরিফুল কুরআনের মূল অনুবাদও এই পক্ষে: প্রত্যেককে তার রবের সামনে হাজির হতে হবে।"
          },
          {
            "en": "On the other side, al-Qurtubi records under it is said: you will meet your deed, and a further it is said: you will meet the book of your deed. Al-Baghawi has you will meet the recompense of your deed, good or evil, and Ma'arif al-Qur'an allows the pronoun to refer to kadh itself, the good or bad consequences of your toil. Ibn Kathir declines to set the two against each other: both views, he says, entail each other. The translations used here show the split, the English ending on it and the Bengali on His meeting.",
            "bn": "অন্য পক্ষে, কুরতুবী 'বলা হয়েছে' দিয়ে আনেন: তুমি তোমার আমলের সাক্ষাৎ পাবে। আরেকটি মতও আনেন: তোমার আমলনামার সাক্ষাৎ পাবে। বাগাভী বলেন, তোমার আমলের প্রতিদানের সাক্ষাৎ পাবে, ভালো হোক বা মন্দ। মাআরিফুল কুরআন সর্বনামটিকে 'কাদহ'-এর দিকে ফেরানোর সুযোগও রাখে: তখন অর্থ, খাটুনির ভালো-মন্দ পরিণতির সাক্ষাৎ। ইবন কাসীর দুই মতকে মুখোমুখি দাঁড় করান না। তাঁর ভাষায়, একটি আরেকটিকে অনিবার্য করে। এখানে ব্যবহৃত অনুবাদেও সেই ভাগ চোখে পড়ে: ইংরেজি শেষ হয় 'তার' সাক্ষাতে, বাংলা শেষ হয় 'তাঁর' সাক্ষাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "By Bounty or by Justice",
          "bn": "অনুগ্রহে, নয়তো ন্যায়বিচারে"
        },
        "p": [
          {
            "en": "What the meeting brings is spelled out by two of the shorter commentaries in almost the same words. Al-Muyassar: you will meet Allah on the Day of Resurrection, and He will repay you for your deeds by His bounty or by His justice. As-Sa'di: you will not go without a recompense from Him, by bounty if you are among the fortunate, or by justice if you are among the wretched. In neither is any toil left unanswered.",
            "bn": "সাক্ষাৎ কী নিয়ে আসবে, দুটি সংক্ষিপ্ত তাফসীর প্রায় একই ভাষায় তা বলে দেয়। মুয়াসসার বলে: কিয়ামতের দিন তুমি আল্লাহর সাক্ষাৎ পাবে, আর তিনি তোমার আমলের প্রতিদান দেবেন তাঁর অনুগ্রহে, নয়তো তাঁর ন্যায়বিচারে। সা'দী বলেন: তাঁর কাছ থেকে প্রতিদান তুমি পাবেই। সৌভাগ্যবান হলে পাবে অনুগ্রহের প্রতিদান, হতভাগা হলে ন্যায়বিচারের। দুজনের কারও কথাতেই কোনো খাটুনি জবাবহীন থাকে না।"
          },
          {
            "en": "Ma'arif al-Qur'an argues that this answer is a rational necessity. In this life, it says, the distinction between good and bad is not made known. An honest man may work a month for his needs while thieves and looters take as much overnight. If there were no reckoning and no punishment, the two would come out equal, which is contrary to reason and justice. The meeting at the end of kadh is where the two kinds of toil are finally told apart.",
            "bn": "মাআরিফুল কুরআনের যুক্তি, এই জবাব বুদ্ধিরই দাবি। দুনিয়াতে ভালো আর মন্দের পার্থক্য স্পষ্ট হয় না। একজন সৎ মানুষ মাসভর খেটে যা জোগাড় করে, চোর-ডাকাত হয়তো এক রাতেই তা হাতিয়ে নেয়। হিসাব আর শাস্তি না থাকলে দুজন সমান হয়ে যেত, আর তা বুদ্ধি ও ইনসাফ দুটোরই বিরোধী। খাটুনির শেষে যে সাক্ষাৎ, সেখানেই দুই রকম খাটুনি শেষবারের মতো আলাদা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Hands, Two Homecomings",
          "bn": "দুই হাত, দুই রকম ফেরা"
        },
        "p": [
          {
            "en": "The next verses give the meeting two shapes. In 84:7 and 84:8 the one given his book in his right hand is reckoned with an easy reckoning. Ibn Kathir explains easy as without difficulty: he will not be investigated over every minute detail of his deeds, since whoever is reckoned that way is ruined. He then cites a report from 'A'isha (RA), which al-Bukhari places in his Sahih (4939) and which Muslim also records.",
            "bn": "পরের আয়াতগুলো সাক্ষাতের দুটি রূপ দেখায়। ৮৪:৭ ও ৮৪:৮ বলে, যার আমলনামা ডান হাতে দেওয়া হবে, তার হিসাব হবে সহজ হিসাব। ইবন কাসীর 'সহজ'-এর ব্যাখ্যা করেন কষ্টহীন বলে: তার আমলের প্রতিটি খুঁটিনাটি নিয়ে জেরা করা হবে না, কারণ যার হিসাব সেভাবে নেওয়া হয়, সে ধ্বংস হয়ে যায়। এরপর তিনি আয়েশা (রাঃ)-এর একটি বর্ণনা আনেন, যা বুখারী তাঁর সহীহ গ্রন্থে (৪৯৩৯) এনেছেন, আর মুসলিমও বর্ণনা করেছেন।"
          },
          {
            "en": "In al-Bukhari's wording, she said: Allah's Messenger ﷺ said, (On the Day of Resurrection) any one whose account will be taken will be ruined (i.e. go to Hell). I said, O Allah's Messenger! May Allah make me be sacrificed for you. Doesn't Allah say: Then as for him who will be given his record in his right hand, he surely will receive an easy reckoning? He replied, That is only the presentation of the accounts; but he whose record is questioned, will be ruined.",
            "bn": "বুখারীর ভাষায় আয়েশা (রাঃ) বলেন, নবী ﷺ বললেন: এমন একজনও নেই, যার হিসাব নেওয়া হবে অথচ সে ধ্বংস হবে না। আমি বললাম, হে আল্লাহর রাসূল, আল্লাহ আমাকে আপনার জন্য কুরবান করুন! আল্লাহ কি বলেননি, 'অতঃপর যার আমলনামা তার ডান হাতে দেওয়া হবে, তার হিসাব সহজভাবেই নেওয়া হবে'? তিনি বললেন, সেটা তো কেবল পেশ করা, তাদের সামনে আনা হবে মাত্র। কিন্তু যার হিসাব খুঁটিয়ে জেরা করা হবে, সে ধ্বংস হবে।"
          },
          {
            "en": "Ibn Kathir, after Qatada and ad-Dahhak, takes the return to his family in 84:9 as a return to his family in Paradise. The other is given his book behind his back, which Ibn Kathir explains as in his left hand, bent behind him; he cries for ruin and enters the Blaze. 84:12 and 84:13 have their own article, and 69:19 that of the book received in the right hand. These verses describe what the text describes and license no verdict on any living person or community.",
            "bn": "কাতাদা ও দাহহাকের বরাতে ইবন কাসীর ৮৪:৯-এর 'পরিবারের কাছে ফেরা' মানে করেন জান্নাতে নিজের পরিবারের কাছে ফেরা। অন্যজনের আমলনামা দেওয়া হবে পিঠের পেছন দিক থেকে। ইবন কাসীরের ব্যাখ্যায়, তার বাঁ হাতে, হাতটি পিঠের পেছনে বাঁকানো অবস্থায়। সে ধ্বংসকে ডাকবে আর জ্বলন্ত আগুনে ঢুকবে। ৮৪:১২ ও ৮৪:১৩ নিয়ে আলাদা প্রবন্ধ আছে, আর ডান হাতে আমলনামা পাওয়ার কথা আছে ৬৯:১৯-এর প্রবন্ধে। এ আয়াতগুলো কেবল সেটুকুই বর্ণনা করে, যা পাঠে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার অনুমতি এগুলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Toil Can Still Turn",
          "bn": "যতদিন খাটুনির মুখ ঘোরানো যায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an ends its comment where the reader stands. Both the righteous and the wicked meet their needs and pass their lives somehow, it observes, yet the outcomes of the two are diametrically opposed. Man still has the chance, while living, to turn his hard work in a direction that meets his lawful needs here and also reaches the lasting good of the Hereafter. The verse does not offer a life without kadh. It offers a choice about where kadh goes.",
            "bn": "মাআরিফুল কুরআন আলোচনা শেষ করে পাঠক যেখানে দাঁড়িয়ে, ঠিক সেখানে এসে। সৎ ও অসৎ দুজনেই দুনিয়াতে প্রয়োজন মেটায়, কোনো না কোনোভাবে জীবন পার করে। অথচ দুজনের পরিণতি একেবারে বিপরীত। বেঁচে থাকতে থাকতেই মানুষের হাতে সুযোগ আছে নিজের পরিশ্রমের মুখ এমন দিকে ঘোরানোর, যাতে দুনিয়ার হালাল প্রয়োজনও মেটে, আখিরাতের স্থায়ী কল্যাণও মেলে। আয়াত খাটুনিহীন জীবনের প্রস্তাব দেয় না। খাটুনি কোথায় যাবে, সে বিষয়ে বেছে নেওয়ার সুযোগ দেয়।"
          },
          {
            "en": "So the verse can be carried into an ordinary day. The commute, the shift, the study, the care of a household: all of it is kadh, and all of it is already moving toward a meeting. The question is not whether to toil but what the toil is in, which is where at-Tabari and Qatada both pointed. And because, as al-Baghawi says, kadh leaves its mark on the one who makes it, whoever arrives at that meeting will bring with him what his toil has made of him.",
            "bn": "তাই আয়াতটি সাধারণ একটি দিনেও সঙ্গে নেওয়া যায়। অফিসে যাওয়া-আসা, কাজের পালা, পড়াশোনা, সংসারের দেখাশোনা, সবই কাদহ, আর সবই এখনই এক সাক্ষাতের দিকে এগোচ্ছে। প্রশ্নটা খাটব কি না, তা নয়। প্রশ্ন হলো খাটুনিটা কীসে, আর তাবারী ও কাতাদা দুজনেই সেদিকে ইঙ্গিত করেছেন। বাগাভী যেমন বলেন, কাদহ যে করে তার ভেতরে দাগ রেখে যায়। তাই সেই সাক্ষাতে যে পৌঁছাবে, সে সঙ্গে নিয়ে যাবে তার খাটুনি তাকে যা বানিয়েছে, সেটাই।"
          }
        ]
      }
    ]
  },
  "84:8": {
    "sections": [
      {
        "h": {
          "en": "Four Words, One Adjective",
          "bn": "চার শব্দ, এক বিশেষণ"
        },
        "p": [
          {
            "en": "Fa-sawfa yuhasabu hisaban yasira: he will be reckoned with an easy reckoning. The verse is four words long and does not stand alone. Its opening fa ties it to 84:7, the person who is given his book in his right hand, and the sentence that began there finishes here. Sawfa points the promise forward, to a Day that has not yet come. The verb is passive, so the reckoner is not named, though 84:6 has just said towards Whom the toil of every human being is heading.",
            "bn": "ফাসাওফা ইউহাসাবু হিসাবান ইয়াসীরা: তার হিসাব নেওয়া হবে সহজ হিসাব। আয়াতটি মাত্র চারটি শব্দের, একা দাঁড়ায় না। শুরুর ফা অক্ষরটি একে বেঁধে দিয়েছে ৮৪:৭-এর সঙ্গে, যেখানে বলা হয়েছে যার আমলনামা ডান হাতে দেওয়া হবে তার কথা। বাক্যটা শুরু হয়েছিল সেখানে, শেষ হলো এখানে। সাওফা প্রতিশ্রুতিটাকে সামনের দিকে ঠেলে দেয়, এমন এক দিনের দিকে যা এখনো আসেনি। ক্রিয়াটি কর্মবাচ্যে, তাই হিসাব কে নেবেন তাঁর নাম এখানে নেই। তবে ঠিক আগে ৮৪:৬ বলে দিয়েছে, প্রতিটি মানুষের সব খাটুনি কার দিকে চলেছে।"
          },
          {
            "en": "The noun hisaban repeats the root of the verb, so the verse says in effect: he will be reckoned a reckoning. Nothing new arrives until the last word. All the comfort of the verse is carried by yasira, easy, and the commentators spend nearly all their words on that one adjective. They agree on one thing at once: the person of the right hand is not let off the reckoning. He is reckoned. What the verse leaves open, and what the rest of this article follows, is what makes a reckoning easy.",
            "bn": "হিসাবান বিশেষ্যটি ক্রিয়ার ধাতুরই পুনরাবৃত্তি। ফলে আয়াতের কথাটা দাঁড়ায় এমন: তার হিসাব নেওয়া হবে, এক হিসাব। শেষ শব্দের আগ পর্যন্ত নতুন কিছু যোগ হয় না। আয়াতের সব সান্ত্বনা বয়ে আনে ইয়াসীরা, সহজ শব্দটি। মুফাসসিরদের প্রায় সব কথাও খরচ হয়েছে এই এক বিশেষণের পেছনে। একটা বিষয়ে তাঁরা শুরুতেই একমত: ডান হাতের মানুষটিকে হিসাব থেকে ছাড় দেওয়া হয়নি। তারও হিসাব হবে। প্রশ্ন থাকে একটাই, আর এ লেখার বাকিটা সেই প্রশ্নেরই পিছু নেয়: কোন জিনিস একটি হিসাবকে সহজ করে?"
          }
        ]
      },
      {
        "h": {
          "en": "Six Ways to Say Easy",
          "bn": "সহজের ছয় রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses yasira as sahl bila ta'sir, easy without being made hard, and explains what that means: the full minutiae of his deeds are not pressed against him, because whoever is reckoned that way is ruined without doubt. Al-Qurtubi says it in three words: la munaqashata fihi, an easy reckoning with no munaqasha in it, no close cross-examination. Both definitions are negative. They say what the easy reckoning lacks, and what it lacks is the line-by-line pursuit of a record.",
            "bn": "ইবন কাসীর ইয়াসীরার অর্থ করেন সাহল বিলা তা'সীর, অর্থাৎ সহজ, কঠিন করা হবে না। তারপর খুলে বলেন এর মানে কী: তার আমলের সব সূক্ষ্ম খুঁটিনাটি তার উপর চেপে ধরা হবে না, কারণ যার হিসাব এভাবে নেওয়া হয়, সে নিঃসন্দেহে ধ্বংস হয়। কুরতুবী একই কথা বলেন তিনটি শব্দে: লা মুনাকাশাতা ফীহি, এতে কোনো মুনাকাশা নেই, খুঁটিয়ে জেরা নেই। দুটো সংজ্ঞাই না-বাচক। সহজ হিসাবে কী থাকবে না, তা-ই তাঁরা বলেন। আর যা থাকবে না, তা হলো আমলনামার লাইন ধরে ধরে পিছু নেওয়া।"
          },
          {
            "en": "At-Tabari defines it by what happens instead: his deeds are looked at, the bad among them forgiven, and he is rewarded for the good. He adds that the people of interpretation said the like, and that a report from the Prophet ﷺ came to the same effect. Among those he quotes is Ibn Zayd, through Ibn Wahb: the easy reckoning is the one in which his sins are forgiven and his good deeds accepted, the reckoning of one who is pardoned. Ibn Zayd then recites two verses, 13:21 and 46:16, to which a later section returns.",
            "bn": "তাবারী সংজ্ঞা দেন উল্টো দিক থেকে, সেখানে কী ঘটবে তা দিয়ে: তার আমলের দিকে তাকানো হবে, মন্দগুলো মাফ করা হবে, আর ভালোগুলোর প্রতিদান দেওয়া হবে। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর নবী ﷺ থেকেও এ অর্থে বর্ণনা এসেছে। যাঁদের কথা তিনি উদ্ধৃত করেন, তাঁদের একজন ইবন যায়দ, ইবন ওয়াহবের সূত্রে। তাঁর কথায় সহজ হিসাব সেটাই, যেখানে বান্দার গুনাহ মাফ হয় আর নেক আমল কবুল হয়। এ হলো এমন মানুষের হিসাব, যাকে ক্ষমা করে দেওয়া হয়েছে। এরপর ইবন যায়দ দুটি আয়াত পড়েন, ১৩:২১ ও ৪৬:১৬। পরের এক অংশে সে কথায় ফিরব।"
          },
          {
            "en": "Al-Muyassar, which reads 84:7 to 84:9 together, uses a plainer synonym, hisaban sahla, and adds a clause the verse leaves implicit: the one given his book in his right hand is a believer in his Lord. As-Sa'di calls it al-'ard al-yasir, the easy presentation before Allah, a phrase the next section explains. Set side by side, the six accounts do not compete. One says what is withheld, another what is granted, a third who receives it. All of them agree that the record is still opened.",
            "bn": "মুয়াসসার ৮৪:৭ থেকে ৮৪:৯ একসঙ্গে পড়ে আরও সাদা একটি সমার্থক শব্দ নেয়, হিসাবান সাহলা, সহজ হিসাব। সঙ্গে জুড়ে দেয় এমন একটি কথা যা আয়াতে উহ্য: যার আমলনামা ডান হাতে, সে তার রবের প্রতি ঈমানদার। সা'দী একে বলেন আল-আরদুল ইয়াসীর, আল্লাহর সামনে সহজ পেশ। শব্দটার ব্যাখ্যা আসছে পরের অংশে। ছয়টি ব্যাখ্যা পাশাপাশি রাখলে দেখা যায়, এরা একে অন্যের প্রতিদ্বন্দ্বী নয়। কেউ বলে কী আটকে রাখা হবে, কেউ বলে কী দেওয়া হবে, কেউ বলে কে তা পাবে। সবাই একমত, আমলনামা তবু খোলা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only the Presentation, Said Twice",
          "bn": "শুধুই পেশ, দুই বর্ণনায়"
        },
        "p": [
          {
            "en": "The word 'ard comes from a report that most of the commentators here cite. 'A'ishah (RA) heard the Prophet ﷺ say that whoever is reckoned is punished, and she asked him about this verse. The article on 84:6 quotes it in full from al-Bukhari (4939). Al-Baghawi cites it through al-Bukhari by the chain of his number 103, which opens with Ibn Abi Mulaykah's remark that she never heard a thing she did not understand without going back over it until she understood. Al-Qurtubi, Ibn Kathir and Ma'arif al-Qur'an all bring the same report to this verse.",
            "bn": "আরদ শব্দটি এসেছে এমন এক বর্ণনা থেকে, যা এখানকার বেশির ভাগ মুফাসসির উদ্ধৃত করেছেন। আয়েশা (রাঃ) নবী ﷺ-কে বলতে শোনেন, যার হিসাব নেওয়া হবে তাকে শাস্তি দেওয়া হবে। তখন তিনি এই আয়াত নিয়ে প্রশ্ন করেন। ৮৪:৬ আয়াতের লেখায় বুখারী (৪৯৩৯) থেকে বর্ণনাটি পুরোটা উদ্ধৃত হয়েছে। বাগাভী এটি আনেন বুখারীর মাধ্যমে, তাঁর ১০৩ নম্বর বর্ণনার সনদে। সে বর্ণনার শুরুতে ইবন আবী মুলাইকা জানান, আয়েশা (রাঃ) না-বোঝা কোনো কথা শুনলে বুঝে না ওঠা পর্যন্ত বারবার জিজ্ঞেস করতেন। কুরতুবী, ইবন কাসীর আর মাআরিফুল কুরআনও এই আয়াতে একই বর্ণনা আনেন।"
          },
          {
            "en": "Here one clause of a different wording is enough. In Muslim's version through Ayyub (2876), the answer begins: laysa dhaki al-hisab, innama dhaki al-'ard, that is not the reckoning; that is only the presentation. Then comes the warning that whoever is scrutinised, man nuqisha, in the reckoning on the Day of Resurrection is punished. Al-Qurtubi relays at-Tirmidhi's verdict, and at-Tirmidhi's own page (3337) confirms it: hasan sahih. The verb nuqisha shares its root with al-Qurtubi's munaqasha. His gloss, in other words, borrows the hadith's own word.",
            "bn": "এখানে ভিন্ন এক বর্ণনার একটি বাক্যাংশই যথেষ্ট। মুসলিমের বর্ণনায় (২৮৭৬), আইয়ুবের সূত্রে, উত্তরের শুরুটা এমন: লাইসা যাকিল হিসাব, ইন্নামা যাকিল আরদ, ওটা হিসাব নয়, ওটা কেবল পেশ করা। তারপর আসে সতর্কবাণী: কিয়ামতের দিন যাকে হিসাবে খুঁটিয়ে জেরা করা হবে, মান নূকিশা, তাকে শাস্তি দেওয়া হবে। কুরতুবী তিরমিযীর রায় উল্লেখ করেন, আর তিরমিযীর নিজের পাতাও (৩৩৩৭) তা নিশ্চিত করে: হাসান সহীহ। নূকিশা ক্রিয়াটি আর কুরতুবীর মুনাকাশা শব্দ একই ধাতুর। অর্থাৎ কুরতুবীর ব্যাখ্যা হাদীসেরই শব্দ ধার করেছে।"
          },
          {
            "en": "The wordings differ at the edges. Some end with 'udhdhiba, punished, others with halaka, ruined. Al-Bukhari's report through al-Qasim (6537) has both: it opens with no one reckoned on the Day of Resurrection but is ruined, and closes with punishment for whoever is scrutinised. At-Tabari gives one chain, through Abu 'Amir al-Khazzaz, that adds a gesture of the Prophet's ﷺ hand. It is not in the wordings fetched from al-Bukhari or Muslim, so it is noted and not built on. At-Tabari and Ibn Kathir also relay a statement of 'A'ishah herself about the easy reckoning, likewise only mentioned here.",
            "bn": "বর্ণনাগুলোর শব্দে প্রান্তে এসে কিছু তফাত আছে। কোনোটি শেষ হয় উযযিবা দিয়ে, শাস্তি পাবে; কোনোটি হালাকা দিয়ে, ধ্বংস হবে। কাসিমের সূত্রে বুখারীর বর্ণনায় (৬৫৩৭) দুটোই আছে। শুরুতে বলা হয়েছে, কিয়ামতের দিন যারই হিসাব নেওয়া হবে সে ধ্বংস হবে। আর শেষে, যাকে খুঁটিয়ে জেরা করা হবে সে শাস্তি পাবে। তাবারী আবূ আমির আল-খাযযাযের সূত্রে এমন এক বর্ণনা আনেন, যাতে নবী ﷺ-এর হাতের একটি ইশারার কথা যোগ হয়েছে। বুখারী বা মুসলিমের যে পাঠগুলো দেখা হয়েছে, তাতে এটি নেই। তাই কেবল উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। তাবারী ও ইবন কাসীর সহজ হিসাব নিয়ে আয়েশা (রাঃ)-এর নিজের একটি উক্তিও আনেন। সেটিও এখানে শুধু উল্লেখের মধ্যে থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid Out, Not Combed Through",
          "bn": "মেলে ধরা, খুঁটিয়ে ঘাঁটা নয়"
        },
        "p": [
          {
            "en": "What, then, is the presentation? Ma'arif al-Qur'an, reading 84:7 to 84:9 together, gives the Prophet's ﷺ explanation in its own words: the deeds will merely be presented before Allah, and whoever is scrutinised cannot escape torment. It then draws the consequence that matters most for this verse. The deeds of the believers will also be presented before Allah, it says, but by virtue of their faith not all of their actions will be scrutinised, and that is what is meant by an account in an easy manner.",
            "bn": "তাহলে পেশ করা বলতে কী বোঝায়? মাআরিফুল কুরআন ৮৪:৭ থেকে ৮৪:৯ একসঙ্গে পড়ে নবী ﷺ-এর ব্যাখ্যাটা নিজের ভাষায় বলে: আমলগুলো কেবল আল্লাহর সামনে পেশ করা হবে, আর যাকে খুঁটিয়ে জেরা করা হবে সে আজাব থেকে বাঁচতে পারবে না। এরপর এ আয়াতের জন্য সবচেয়ে জরুরি সিদ্ধান্তটি টানে। মুমিনদের আমলও আল্লাহর সামনে পেশ করা হবে। তবে ঈমানের বরকতে তাদের সব কাজ খুঁটিয়ে দেখা হবে না। সহজ হিসাব বলতে এটাই বোঝানো হয়েছে।"
          },
          {
            "en": "This keeps together two things that a careless reading pulls apart. The record of the person of the right hand is real, complete and shown; nothing in the verse says otherwise. What differs is the manner of the reckoning. Ibn Kathir's phrase is exact: the minutiae, daqa'iq, are not pressed against him. A presentation looks at the whole; a scrutiny pursues each part until something gives way. Ma'arif adds that he is given the welcome news of Paradise. The gladness of 84:9 belongs to that verse, and is left to it here.",
            "bn": "অসতর্ক পাঠে দুটি জিনিস আলাদা হয়ে যায়, এ ব্যাখ্যা দুটোকে একসঙ্গে ধরে রাখে। ডান হাতের মানুষটির আমলনামা সত্যি, পূর্ণ, আর তা দেখানো হবে। আয়াতের কোথাও এর উল্টো কথা নেই। পার্থক্য শুধু হিসাবের ধরনে। ইবন কাসীরের শব্দটা একেবারে মাপা: দাকায়িক, সূক্ষ্ম খুঁটিনাটিগুলো তার উপর চেপে ধরা হবে না। পেশ করায় পুরোটার দিকে তাকানো হয়। জেরায় প্রতিটি অংশের পিছু নেওয়া হয়, যতক্ষণ না কিছু একটা ভেঙে পড়ে। মাআরিফ যোগ করে, তাকে জান্নাতের সুসংবাদ দেওয়া হবে। ৮৪:৯-এর আনন্দের কথা সে আয়াতেরই, তাই এখানে তোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoned by Whom, With Whom?",
          "bn": "হিসাব কে নেবেন, কার সঙ্গে?"
        },
        "p": [
          {
            "en": "At-Tabari stops on a difficulty in the word itself. Muhasaba, he notes, only ever happens between two parties, each settling an account with the other. But Allah is the one who maintains their deeds, and no one has a claim against his Lord that would make Him a party to be reckoned with. How, then, can it be said that he will be reckoned? At-Tabari puts the objection in the mouth of an imagined questioner, in qala qa'il, if someone should ask, and answers it in the next breath.",
            "bn": "তাবারী শব্দটির ভেতরেই একটা জটিলতায় থামেন। তিনি বলেন, মুহাসাবা সবসময় দুই পক্ষের মধ্যে হয়, যেখানে প্রত্যেকে অন্যের সঙ্গে হিসাব মেটায়। কিন্তু বান্দাদের আমলের দেখভাল করেন আল্লাহ নিজেই। আর রবের কাছে কারও এমন কোনো পাওনা নেই, যার জোরে তাঁকে হিসাবের এক পক্ষ বানানো যায়। তাহলে কীভাবে বলা হলো, তার হিসাব নেওয়া হবে? প্রশ্নটা তিনি তোলেন এক কাল্পনিক প্রশ্নকারীর মুখে, ইন কালা কায়িল, কেউ যদি বলে। আর পরের নিঃশ্বাসেই তার জবাব দেন।"
          },
          {
            "en": "His answer is that it is Allah's confronting the servant with his sins, taqrir, and the servant's admission of them, iqrar, and of everything the book of his deeds has counted. That exchange is the reckoning, and that is why it is called one. On this reading the account is not settled by argument at all. The servant is shown, and he acknowledges. Put beside the report of the presentation, at-Tabari's answer suggests what the easy reckoning is: the showing and the acknowledging are enough, and no further pursuit follows them.",
            "bn": "তাঁর জবাব: এর মানে আল্লাহ বান্দাকে তার গুনাহগুলোর মুখোমুখি করবেন, যাকে বলে তাকরীর। আর বান্দা সেগুলো স্বীকার করবে, যাকে বলে ইকরার, তার আমলনামা যা কিছু গুনে রেখেছে সবসহ। এই আদান-প্রদানটাই হিসাব, আর এ কারণেই একে হিসাব বলা হয়েছে। এ ব্যাখ্যায় হিসাব কোনো তর্কাতর্কিতে মেটে না। বান্দাকে দেখানো হয়, আর সে মেনে নেয়। পেশ করার বর্ণনার পাশে রাখলে তাবারীর জবাব থেকে সহজ হিসাবের একটা ছবি মেলে: দেখানো আর মেনে নেওয়াই যথেষ্ট, এর পরে আর কোনো পিছু নেওয়া নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered There, Spared Here",
          "bn": "সেখানে ঢাকা, এখানে রেহাই"
        },
        "p": [
          {
            "en": "As-Sa'di describes the easy presentation as a scene. Allah makes the servant acknowledge his sins, fa-yuqarriruhu bi-dhunubihi, until the servant thinks he is ruined; then Allah says to him: I concealed them for you in the world, and I conceal them for you today. As-Sa'di names no source for these words. His verb is the root of at-Tabari's taqrir, the confronting with sins, so his scene and at-Tabari's definition describe the same moment, one from the inside and one from the outside.",
            "bn": "সা'দী সহজ পেশকে আঁকেন একটি দৃশ্যের মতো। আল্লাহ বান্দাকে দিয়ে তার গুনাহগুলো স্বীকার করাবেন, ফাইউকাররিরুহু বিযুনূবিহী। শেষে বান্দা ভাববে, সে বুঝি ধ্বংস হয়ে গেল। তখন আল্লাহ তাকে বলবেন: দুনিয়াতে আমি এগুলো তোমার জন্য ঢেকে রেখেছিলাম, আর আজও তোমার জন্য ঢেকে রাখছি। এ কথাগুলোর কোনো সূত্র সা'দী উল্লেখ করেননি। তাঁর ক্রিয়াটি আর তাবারীর তাকরীর, গুনাহের মুখোমুখি করা, একই ধাতু থেকে। ফলে সা'দীর দৃশ্য আর তাবারীর সংজ্ঞা একই মুহূর্তের কথা বলে, একটি ভেতর থেকে, অন্যটি বাইরে থেকে।"
          },
          {
            "en": "A close match is in al-Bukhari (2441), from Ibn 'Umar (RA), answering a question about the najwa, the private conversation. The believer is brought near and screened from others, and is asked about one sin after another. He admits them all, and thinks he is ruined. Then he hears that his Lord covered them for him in the world and forgives them for him today, and he is given the book of his good deeds. The full wording is in the reflection on 69:19.",
            "bn": "এর কাছাকাছি একটি বর্ণনা আছে বুখারীতে (২৪৪১), ইবন উমর (রাঃ) থেকে। নাজওয়া, অর্থাৎ একান্ত কথোপকথন নিয়ে এক প্রশ্নের জবাবে তিনি তা শোনান। মুমিনকে কাছে টেনে অন্যদের থেকে আড়াল করা হবে, আর জিজ্ঞেস করা হবে একটির পর একটি গুনাহের কথা। সে সবই স্বীকার করবে, আর ভাববে সে ধ্বংস হয়ে গেছে। তখন সে শুনবে, তার রব দুনিয়াতে এগুলো ঢেকে রেখেছিলেন, আর আজ মাফ করে দিচ্ছেন। তারপর তাকে দেওয়া হবে তার নেক আমলের খাতা। পুরো ভাষ্য আছে ৬৯:১৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Two cautions belong here. That narration does not mention 84:8, and none of the tafsirs consulted here attaches it to this verse; the link is as-Sa'di's description, not the hadith's own claim. And its last clause differs from his: al-Bukhari's wording has I forgive them for you today, where as-Sa'di has I conceal them. What the two share is what matters for this verse. The believer is made to see his sins in full, and they are not then used against him.",
            "bn": "এখানে দুটি সতর্কতা দরকার। ওই বর্ণনায় ৮৪:৮-এর উল্লেখ নেই, আর এখানে দেখা কোনো তাফসীর একে এই আয়াতের সঙ্গে জোড়েনি। সংযোগটা সা'দীর বর্ণনার, হাদীস নিজে এমন দাবি করে না। দ্বিতীয়ত, শেষ বাক্যে দুটোর মধ্যে তফাত আছে। বুখারীর শব্দ হলো, আজ তোমার জন্য এগুলো মাফ করে দিচ্ছি। আর সা'দীর শব্দ, আজও ঢেকে রাখছি। এ আয়াতের জন্য জরুরি কথাটা দুটোতেই এক। মুমিনকে তার গুনাহগুলো পুরোপুরি দেখানো হবে, তারপর সেগুলো তার বিরুদ্ধে ব্যবহার করা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Fear and Pardon",
          "bn": "ভয় আর মাফের মাঝখানে"
        },
        "p": [
          {
            "en": "Ibn Zayd's two verses set the easy reckoning between fear and hope. 13:21 describes people who fear su' al-hisab, the evil reckoning. 46:16 speaks of those from whom Allah accepts the best of what they did and whose bad deeds He passes over, natajawazu 'an sayyi'atihim, among the companions of Paradise. Ibn Zayd recites them without saying why, so this article claims no more than the pairing. One verse names the reckoning that is feared; the other names the passing over that is hoped for, and his gloss sits between them.",
            "bn": "ইবন যায়দের পড়া দুটি আয়াত সহজ হিসাবকে ভয় আর আশার মাঝখানে বসিয়ে দেয়। ১৩:২১ এমন মানুষের কথা বলে, যারা সূউল হিসাব, মন্দ হিসাবকে ভয় করে। ৪৬:১৬ বলে তাদের কথা, যাদের সেরা আমলগুলো আল্লাহ কবুল করেন আর মন্দ কাজগুলো এড়িয়ে যান, নাতাজাওয়াযু আন সাইয়িআতিহিম। তারা জান্নাতবাসীদের দলে। ইবন যায়দ আয়াত দুটি পড়েন, কিন্তু কেন পড়লেন তা বলেন না। তাই এ লেখা জোড়াটুকুর বেশি কিছু দাবি করে না। একটি আয়াত সেই হিসাবের নাম নেয় যাকে ভয় করা হয়। অন্যটি সেই এড়িয়ে যাওয়ার, যার আশা করা হয়। ইবন যায়দের ব্যাখ্যা বসে আছে এ দুয়ের মাঝখানে।"
          },
          {
            "en": "Ibn Kathir relays from Imam Ahmad, and at-Tabari by two chains, a report from 'A'ishah (RA) about a supplication for an easy reckoning and its meaning. Ibn Kathir judges it sahih on the condition of Muslim. Its wording is not confirmed on a collector's page fetched for this article, so it is mentioned here and not quoted. What the Qur'an itself gives is enough to act on: 46:16 describes the passing over, and 13:21 counts the fear of the evil reckoning among the marks of those it praises.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে, আর তাবারী দুটি সনদে, আয়েশা (রাঃ)-এর একটি বর্ণনা আনেন। বিষয় সহজ হিসাবের একটি দুআ আর তার অর্থ। ইবন কাসীর একে মুসলিমের শর্তে সহীহ বলেছেন। তবে এ লেখার জন্য কোনো সংকলকের যে পাতা দেখা হয়েছে, তাতে এর শব্দ নিশ্চিত হয়নি। তাই এখানে কেবল উল্লেখ করা হলো, উদ্ধৃত করা হলো না। আমল করার জন্য কুরআন নিজে যা দিয়েছে তা-ই যথেষ্ট। ৪৬:১৬ এড়িয়ে যাওয়ার কথা বলে, আর ১৩:২১ যাদের প্রশংসা করে, মন্দ হিসাবের ভয়কে তাদের এক চিহ্ন হিসেবে গোনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stance, Not a Sentence",
          "bn": "রায় নয়, অবস্থান"
        },
        "p": [
          {
            "en": "The verse describes the person given his book in his right hand and what follows for him; it does not say who that will be. Al-Muyassar names the condition, a believer in his Lord, and the report of the presentation adds that scrutiny is ruin. Neither licenses anyone to declare that a particular living person will be reckoned easily, or will not. Nor does 84:10, the book handed from behind the back, license any verdict on a living person or community. These verses describe what the text describes, and the article on 84:12 and 84:13 takes up that contrast.",
            "bn": "আয়াতটি বলে ডান হাতে আমলনামা পাওয়া মানুষের কথা, আর তার পরিণতির কথা। সে কে হবে, তা বলে না। মুয়াসসার শর্তটা জানিয়ে দেয়: রবের প্রতি ঈমানদার। আর পেশ করার বর্ণনা যোগ করে, খুঁটিয়ে জেরা মানেই ধ্বংস। এর কোনোটিই কাউকে এমন ঘোষণার অনুমতি দেয় না যে নির্দিষ্ট কোনো জীবিত মানুষের হিসাব সহজ হবে, বা হবে না। পিঠের পেছন দিয়ে আমলনামা পাওয়ার কথা বলে ৮৪:১০। সে আয়াতও কোনো জীবিত মানুষ বা সম্প্রদায়ের ব্যাপারে রায় দেওয়ার অনুমতি দেয় না। আয়াতগুলো কেবল তা-ই বর্ণনা করে যা পাঠে আছে। এই বিপরীত ছবির আলোচনা আছে ৮৪:১২ ও ৮৪:১৩-এর লেখায়।"
          },
          {
            "en": "What is left to the reader is a stance rather than a sentence. The record will be opened in any case. A servant who admits his faults now, plainly, is already practising the iqrar at-Tabari describes, before the Day on which it is required. A servant who asks Allah to cover him does so knowing, from al-Bukhari's narration, that covering in this world and forgiveness in the next can belong together. The homecoming of 84:9 and the warning of 84:24 have their own verses, and are left to them.",
            "bn": "পাঠকের হাতে যা থাকে তা কোনো রায় নয়, একটা অবস্থান। আমলনামা যে খোলা হবে, তা তো নিশ্চিত। যে বান্দা আজই নিজের দোষ সোজাসুজি স্বীকার করে, সে তাবারীর বলা ইকরার এখনই করে নিচ্ছে, যেদিন তা বাধ্যতামূলক হবে সেদিনের আগেই। আর যে বান্দা আল্লাহর কাছে আড়াল চায়, সে চায় বুখারীর বর্ণনা জেনে: দুনিয়ার আড়াল আর আখিরাতের মাফ একসঙ্গে মিলতে পারে। ৮৪:৯-এর ঘরে ফেরা আর ৮৪:২৪-এর সতর্কবাণী নিজ নিজ আয়াতের বিষয়, সেগুলো সেখানেই থাকল।"
          }
        ]
      }
    ]
  },
  "84:12-13": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After the Cry",
          "bn": "আর্তনাদের পরে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-yasla sa'ira. Innahu kana fi ahlihi masrura. And he will burn in a blaze; indeed, he used to be glad among his people. In the Arabic, 84:12 is two words and 84:13 is five. They close a scene that opens at 84:10, six words, with a record handed over from behind the back, and continues at 84:11, three words, with a cry for destruction. The first of our two verses ends that scene. The second looks back from the blaze to the life that came before it.",
            "bn": "ওয়া ইয়াসলা সাঈরা। ইন্নাহূ কানা ফী আহলিহী মাসরূরা। আর সে জ্বলন্ত আগুনে প্রবেশ করবে; নিশ্চয়ই সে তার পরিজনের মাঝে আনন্দে ছিল। আরবিতে ৮৪:১২ আয়াতটি দুই শব্দের, ৮৪:১৩ আয়াতটি পাঁচ শব্দের। একটি দৃশ্য এখানে শেষ হয়। তার শুরু ৮৪:১০ আয়াতে, ছয়টি শব্দে, যেখানে আমলনামা দেওয়া হয় পিঠের পেছন দিয়ে। তারপর ৮৪:১১ আয়াতে, তিনটি শব্দে, ধ্বংসকে ডাকার আর্তনাদ। আমাদের প্রথম আয়াতটি সেই দৃশ্যের সমাপ্তি। দ্বিতীয়টি আগুন থেকে চোখ ফিরিয়ে তাকায় তার আগের জীবনের দিকে।"
          },
          {
            "en": "The pair stands opposite 84:7 to 84:9, where whoever is given his record in his right hand is reckoned with easily and goes back to his people glad. The two scenes are built to be read together, and the reflection on 84:6 already traces how the meeting announced there opens onto both. This article stays with the second scene: what the commentators say the verb yasla means, what they call the blaze, and what they say the gladness of 84:13 rested on.",
            "bn": "এ জোড়ার ঠিক উল্টো দিকে আছে ৮৪:৭ থেকে ৮৪:৯ আয়াত। সেখানে যার আমলনামা ডান হাতে দেওয়া হয়, তার হিসাব নেওয়া হয় সহজে, আর সে আনন্দে পরিজনের কাছে ফিরে যায়। দুটি দৃশ্য একসঙ্গে পড়ার জন্যই সাজানো। ৮৪:৬ আয়াতের আলোচনায় দেখানো হয়েছে, ওই আয়াতে ঘোষিত সাক্ষাৎ কীভাবে এই দুই দৃশ্যেই গিয়ে পৌঁছায়। এ লেখা থাকবে দ্বিতীয় দৃশ্যের সঙ্গে। ইয়াসলা ক্রিয়ার অর্থ মুফাসসিরগণ কী বলেন, আগুনকে কী নামে ডাকেন, আর ৮৪:১৩ আয়াতের আনন্দ কিসের উপর দাঁড়িয়ে ছিল বলে জানান, সেটাই এখানে দেখার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Handed It From Behind",
          "bn": "পিঠের পেছন দিয়ে যে পায়"
        },
        "p": [
          {
            "en": "The commentators describe the man of 84:10 before they describe his end. The Muyassar names him in a phrase: the disbeliever in Allah. At-Tabari reads the address broadly, as whoever of you, O people, is given his book that day behind his back, and explains the posture: his right hand is put to his neck and his left behind his back, so he takes his book with his left from behind. That, he says, is why the Qur'an speaks sometimes of the left hand and sometimes of behind the back.",
            "bn": "লোকটির পরিণতির কথা বলার আগে মুফাসসিরগণ জানান, ৮৪:১০ আয়াতের এই মানুষটি কে। মুয়াসসার এক কথায় তার পরিচয় দেয়: আল্লাহকে অস্বীকারকারী। তাবারী সম্বোধনটি পড়েন ব্যাপক অর্থে: হে মানুষ, তোমাদের মধ্যে যাকেই সেদিন পিঠের পেছন দিয়ে আমলনামা দেওয়া হবে। ভঙ্গিটাও তিনি বুঝিয়ে দেন। তার ডান হাত রাখা হবে ঘাড়ের কাছে, বাঁ হাত পিঠের পেছনে, ফলে সে বাঁ হাতে পেছন থেকে আমলনামা নেবে। তাবারী বলেন, এ কারণেই কুরআন কখনো বলে বাঁ হাতে, কখনো বলে পিঠের পেছন দিয়ে।"
          },
          {
            "en": "Mujahid, in at-Tabari's chain, says he puts his hand behind his back. Ibn Kathir has the hand bent back so that the book is given into it, and al-Baghawi has the right hand fettered to the neck. As-Sa'di says only: with his left hand, from behind him. Al-Qurtubi adds a report he credits to Ibn Abbas, with no chain in the text consulted, that the verse came down about one named man of Quraysh, whose name this article leaves out because the report has no chain, and says at once that it is then general for every believer and disbeliever.",
            "bn": "তাবারীর সনদে মুজাহিদ বলেন, সে হাতটা পিঠের পেছনে নিয়ে যাবে। ইবন কাসীরের বর্ণনায় হাতটা পেছনে বাঁকিয়ে দেওয়া হবে, আর সেই হাতেই আমলনামা ধরিয়ে দেওয়া হবে। বাগাভীর বর্ণনায় ডান হাত ঘাড়ের সঙ্গে শিকলে বাঁধা থাকবে। সা'দী শুধু বলেন: বাঁ হাতে, পেছন দিক থেকে। কুরতুবী ইবন আব্বাস (রাঃ)-এর নামে একটি বর্ণনা আনেন, যদিও সংগৃহীত লেখায় তার কোনো সনদ নেই। তাতে আছে, আয়াতটি নাজিল হয়েছিল কুরাইশের এক নির্দিষ্ট লোককে নিয়ে। সনদ নেই বলে এ লেখায় তার নাম রাখা হলো না। তবে কুরতুবী সঙ্গে সঙ্গেই বলে দেন, এরপর আয়াতটি প্রত্যেক মু'মিন ও কাফিরের জন্য সাধারণ।"
          },
          {
            "en": "This needs saying plainly. The verses speak only of what they name: a scene on the Day of Reckoning, and a man the commentators identify by his disbelief and his deeds. They license nothing against any living person or community. No reader is given the right to decide which of the people he knows will receive his record behind his back, and nothing here pronounces on the end of anyone alive today. The scene is held up so that each reader looks first at his own record.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে: হিসাবের দিনের একটি দৃশ্য, আর এমন এক লোক, মুফাসসিরগণ যাকে চেনান তার কুফর ও তার আমল দিয়ে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। পরিচিত লোকদের মধ্যে কে পিঠের পেছন দিয়ে আমলনামা পাবে, তা ঠিক করার অধিকার কোনো পাঠককে দেওয়া হয়নি। আজ বেঁচে থাকা কারও পরিণতি নিয়েও এখানে কোনো রায় নেই। দৃশ্যটি সামনে রাখা হয়েছে যাতে প্রত্যেক পাঠক আগে নিজের আমলনামার দিকে তাকান।"
          }
        ]
      },
      {
        "h": {
          "en": "Entering, or Being Made to Enter",
          "bn": "নিজে ঢোকা, নাকি ঢোকানো"
        },
        "p": [
          {
            "en": "The verb has two main readings, and three commentators set them out. At-Tabari reports that the general readers of Mecca, Medina and Syria read wa-yusalla, with the ya marked by damma and the lam doubled: Allah roasts them, a roasting after a roasting, as in 4:56, where skins roasted through are replaced with others. They supported it, he says, with 69:31, then into Hellfire drive him. Some Medinans and the general readers of Kufa and Basra read wa-yasla, with fatha and a light lam: they enter it, come to it and burn in it.",
            "bn": "ক্রিয়াটির দুটি প্রধান কিরাআত আছে, আর তিনজন মুফাসসির সেগুলো খুলে বলেন। তাবারী জানান, মক্কা, মদীনা ও শামের অধিকাংশ কারী পড়তেন ওয়া ইউসাল্লা, ইয়া-তে পেশ আর লাম-এ তাশদীদ দিয়ে। অর্থ: আল্লাহ তাদের পোড়াবেন, একবারের পর আরেকবার, যেমন ৪:৫৬ আয়াতে চামড়া পুড়ে গেলে নতুন চামড়া দেওয়ার কথা আছে। তাবারী বলেন, তাঁরা দলিল আনতেন ৬৯:৩১ আয়াত থেকে: তারপর তাকে জাহীমে প্রবেশ করাও। মদীনার কিছু কারী এবং কুফা ও বসরার অধিকাংশ কারী পড়তেন ওয়া ইয়াসলা, ইয়া-তে যবর আর হালকা লাম দিয়ে। অর্থ: তারা নিজেরাই তাতে ঢুকবে, সেখানে পৌঁছাবে, তাতে পুড়বে।"
          },
          {
            "en": "For that reading, at-Tabari says, its readers cited yaslawnaha, they will burn in it, and 37:163, except he who is to burn in Hellfire. His own verdict is short: both are well-known readings, both sound in meaning, and whichever a reader recites, he is right. Al-Qurtubi assigns yusalla to the readers of the two Sanctuaries, Ibn Amir and al-Kisa'i, with 69:31 and 56:94, and yasla, an intransitive verb, to the rest, with 37:163, 87:12 and 83:16.",
            "bn": "তাবারী বলেন, এ কিরাআতের কারীরা দলিল আনতেন ইয়াসলাওনাহা, অর্থাৎ তারা তাতে পুড়বে, এই বাক্য থেকে, আর ৩৭:১৬৩ আয়াত থেকে: শুধু সে-ই, যে জাহীমে জ্বলবে। তাবারীর নিজের রায় ছোট্ট। দুটোই সুপরিচিত কিরাআত, দুটোরই অর্থ সঠিক, যে কোনোটি পড়লেই পাঠক ঠিক পড়লেন। কুরতুবী ইউসাল্লা কিরাআতটি দেন দুই হারামের কারীগণ, ইবন আমির ও কিসাঈর নামে, সঙ্গে ৬৯:৩১ ও ৫৬:৯৪ আয়াত। ইয়াসলা কিরাআতটি, যেখানে ক্রিয়াটি অকর্মক, তিনি দেন বাকিদের নামে, সঙ্গে ৩৭:১৬৩, ৮৭:১২ ও ৮৩:১৬ আয়াত।"
          },
          {
            "en": "Al-Qurtubi also records a third reading, wa-yusla, related by Aban from Asim, by Kharijah from Nafi' and by Isma'il al-Makki from Ibn Kathir the reciter, and notes that 88:4 was likewise read tusla naran. The two verb forms, he says, are like nazzala and anzala. Al-Baghawi gives yasla to Abu Ja'far, the people of Basra, Asim and Hamzah, with 87:12, and yusalla to the others, with 56:94 and 69:31. Only at-Tabari gives a verdict, and his verdict accepts both.",
            "bn": "কুরতুবী তৃতীয় একটি কিরাআতও লিখে রাখেন: ওয়া ইউসলা। আসিম থেকে আবান, নাফি' থেকে খারিজা, আর কারী ইবন কাসীর থেকে ইসমাঈল আল-মাক্কী এটি বর্ণনা করেছেন। তিনি জানান, ৮৮:৪ আয়াতও একইভাবে তুসলা নারান পড়া হয়েছে। তাঁর মতে ক্রিয়ার দুটি রূপ নাযযালা আর আনযালার মতো। বাগাভী ইয়াসলা দেন আবু জা'ফর, বসরাবাসী, আসিম ও হামযার নামে, সঙ্গে ৮৭:১২ আয়াত। ইউসাল্লা দেন বাকিদের নামে, সঙ্গে ৫৬:৯৪ ও ৬৯:৩১ আয়াত। রায় দিয়েছেন শুধু তাবারী, আর তাঁর রায়ে দুটোই গ্রহণযোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Call the Blaze",
          "bn": "সাঈর শব্দের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Before the blaze comes the cry of 84:11, and the commentators hear it as words. At-Tabari has him call out wa-thuburah, wa-waylah, O ruin, O woe, and ad-Dahhak, in his chain, says he calls for destruction. Al-Qurtubi and al-Baghawi give the same two cries, al-Baghawi adding that they come when he reads his book, and citing 25:13. As-Sa'di finds the cause in disgrace and exposure, and in the deeds he finds in his book, sent ahead and never repented of.",
            "bn": "আগুনের আগে আসে ৮৪:১১ আয়াতের আর্তনাদ, আর মুফাসসিরগণ সেটাকে শোনেন কথার আকারে। তাবারীর বর্ণনায় সে চিৎকার করবে: হায় ধ্বংস, হায় সর্বনাশ! তাঁর সনদে দাহহাক বলেন, সে ধ্বংসকে ডাকবে। কুরতুবী ও বাগাভীও একই দুটি বিলাপ উল্লেখ করেন। বাগাভী যোগ করেন, আমলনামা পড়ার সময়ই সে এভাবে চেঁচাবে, আর তিনি ২৫:১৩ আয়াতের উদ্ধৃতি দেন। সা'দী এর কারণ খোঁজেন লাঞ্ছনা আর মুখোশ খুলে যাওয়ার মধ্যে। আমলনামায় সে দেখবে সেই সব কাজ, যা সে আগে পাঠিয়েছিল আর যার জন্য কখনো তওবা করেনি।"
          },
          {
            "en": "On sa'ir itself the glosses are brief. Ibn Kathir writes a single word: a fire. Al-Qurtubi says he enters the Fire until he roasts in its heat, and the Muyassar has him enter the Fire, enduring its heat. As-Sa'di says the blaze surrounds him from every side and he is turned over in its torment. Ma'arif al-Qur'an, on 84:13, calls his portion the punishment of Hell, and says such people will wish for death to end their misery, though dying will not be possible. This article reports those words and adds none.",
            "bn": "সাঈর শব্দটির ব্যাখ্যা সবাই সংক্ষেপে দেন। ইবন কাসীর লেখেন একটিমাত্র শব্দ: আগুন। কুরতুবী বলেন, সে আগুনে ঢুকবে, শেষে তার তাপে পুড়বে। মুয়াসসারের ভাষায়, সে আগুনে ঢুকবে আর তার তাপ সইবে। সা'দী বলেন, আগুন তাকে চারদিক থেকে ঘিরে ধরবে, আর তার আযাবের মধ্যে তাকে উল্টে-পাল্টে দেওয়া হবে। মাআরিফুল কুরআন ৮৪:১৩ আয়াতের আলোচনায় তার প্রাপ্যকে বলে জাহান্নামের শাস্তি। সেখানে আরও বলা আছে, এমন লোকেরা কষ্ট থেকে মুক্তির আশায় মৃত্যু চাইবে, কিন্তু মরা তাদের পক্ষে সম্ভব হবে না। এ লেখা তাঁদের কথাটুকুই জানায়, নিজে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahlihi Masrura, Said Twice",
          "bn": "একই জোড়া শব্দ দুবার"
        },
        "p": [
          {
            "en": "The last two words of 84:13, ahlihi masrura, his people, glad, also close 84:9: wa-yanqalibu ila ahlihi masrura, and he goes back to his people glad. Same noun, same pronoun, same adjective, in the same final place. What changes is what stands in front of them. In 84:9 the verb is yanqalibu, he goes back, and the preposition is ila, towards: a homecoming after the reckoning. In 84:13 the verb is kana, he was, and the preposition is fi, among: a life already over when the verse is heard.",
            "bn": "৮৪:১৩ আয়াতের শেষ দুটি শব্দ, আহলিহী মাসরূরা, অর্থাৎ তার পরিজন, আনন্দিত। ৮৪:৯ আয়াতও শেষ হয় এই দুই শব্দে: ওয়া ইয়ানকালিবু ইলা আহলিহী মাসরূরা, আর সে আনন্দে তার পরিজনের কাছে ফিরে যাবে। শব্দ দুটি হুবহু এক, বসেছেও শেষে একই জায়গায়। বদলায় শুধু তাদের আগের অংশ। ৮৪:৯ আয়াতে আগে আছে ইয়ানকালিবু ইলা: সে ফিরে যাবে, পরিজনের দিকে। হিসাবের পরে ঘরে ফেরার ছবি। ৮৪:১৩ আয়াতে আগে আছে কানা ফী: সে ছিল, পরিজনের মাঝে। আয়াতটি যখন শোনানো হয়, সেই জীবন তখন শেষ।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 84:9, reports two ways the commentators took that homecoming, citing al-Qurtubi: the family may be the houris who will be his family in Paradise, or his family from this world, present on the Plain of Gathering, to whom he brings the news of his success. On 84:13 the commentators consulted here who place the gladness all place it in this world: at-Tabari, Qatada in his chain, al-Qurtubi, al-Baghawi, the Muyassar and Ma'arif al-Qur'an. Read together, the two verses set one gladness before the reckoning and one after it.",
            "bn": "মাআরিফুল কুরআন ৮৪:৯ আয়াতের আলোচনায় কুরতুবীর বরাতে জানায়, এই ঘরে ফেরাকে মুফাসসিরগণ দুভাবে বুঝেছেন। পরিজন বলতে হতে পারে জান্নাতের হুর, যারা সেখানে তার পরিবার হবে। আবার হতে পারে দুনিয়ার পরিবার, যারা হাশরের ময়দানে উপস্থিত থাকবে, আর সে তাদের কাছে নিজের সাফল্যের সুসংবাদ নিয়ে যাবে। ৮৪:১৩ আয়াতে যেসব মুফাসসির আনন্দের জায়গা উল্লেখ করেছেন, সবাই সেটাকে রেখেছেন দুনিয়ায়: তাবারী, তাঁর সনদে কাতাদা, কুরতুবী, বাগাভী, মুয়াসসার ও মাআরিফুল কুরআন। দুটি আয়াত একসঙ্গে পড়লে দেখা যায়, একটি আনন্দ হিসাবের আগে, অন্যটি হিসাবের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "What His Gladness Rested On",
          "bn": "সেই আনন্দের ভিত"
        },
        "p": [
          {
            "en": "The commentators do not leave masrura bare. Each names what this man's gladness was attached to, and they name different things. At-Tabari: he was glad among his people in the world because of his opposing Allah's command and committing acts of disobedience to Him, and the people of interpretation, he says, said the like. Al-Baghawi: in the world, by following his whims and riding his appetite. These two place the joy in the deeds it was taken in.",
            "bn": "মাসরূরা শব্দটিকে মুফাসসিরগণ খালি রেখে দেন না। এ লোকের আনন্দ কিসের সঙ্গে জড়ানো ছিল, প্রত্যেকে তা বলে দেন, আর তাঁরা বলেন ভিন্ন ভিন্ন জিনিস। তাবারী বলেন, দুনিয়ায় সে পরিজনের মাঝে আনন্দে ছিল আল্লাহর হুকুমের বিরোধিতা আর তাঁর নাফরমানিতে ডুবে থাকার কারণে। তাঁর কথায়, তাফসীরবিদরাও এমনটাই বলেছেন। বাগাভী বলেন, দুনিয়ায়, প্রবৃত্তির পেছনে চলে আর কামনার পিঠে চড়ে। এ দুজন আনন্দকে খোঁজেন সেই কাজগুলোর মধ্যে, যেগুলোতে সে আনন্দ পেত।"
          },
          {
            "en": "Others place it in what he never thought about. Ibn Kathir: glad, not thinking about outcomes, not fearing what lay ahead of him, so that the small gladness was followed by long grief. The Muyassar: glad and deluded, not thinking about outcomes. As-Sa'di: the resurrection never crossed his mind, and he had done evil; he runs this verse on from the last: the blaze surrounds him because, in the world, he was glad among his people. Ma'arif al-Qur'an: he lived joyfully among his people, completely oblivious of the Hereafter.",
            "bn": "অন্যরা আনন্দের ভিত খোঁজেন সেই জিনিসে, যা সে কখনো ভেবে দেখেনি। ইবন কাসীর বলেন, সে খুশি ছিল, পরিণামের কথা ভাবত না, সামনে কী আছে তা নিয়ে ভয় পেত না। তাই সেই অল্প আনন্দের পরে এল দীর্ঘ দুঃখ। মুয়াসসারের ভাষায়, সে ছিল খুশি আর ধোঁকায় ডুবে, পরিণামের কোনো চিন্তা ছিল না। সা'দী বলেন, পুনরুত্থানের কথা তার মনেই আসত না, অথচ সে মন্দ কাজ করেছিল। আগের আয়াতের সঙ্গে তিনি এটিকে জুড়ে পড়েন: আগুন তাকে ঘিরে ধরবে, কারণ দুনিয়ায় সে পরিজনের মাঝে আনন্দে ছিল। মাআরিফুল কুরআন বলে, সে পরিজনের মাঝে আনন্দে দিন কাটাত, আখিরাতের কথা একেবারে ভুলে।"
          },
          {
            "en": "These are two emphases, not a quarrel, and this article does not choose between them: joy taken in disobedience, and joy that never looked ahead. None of the commentators consulted here says that being glad among one's family is itself the fault. Each says what this man's gladness was made of, and the same adjective, four verses earlier, describes the believer's reward. Ma'arif al-Qur'an, too, calls his heedlessness one of the reasons given for his misery, not the whole of it.",
            "bn": "এ দুটি ঝোঁক, কোনো বিরোধ নয়। এ লেখা কোনোটিকে বেছে নেয় না: একদিকে নাফরমানিতে পাওয়া আনন্দ, অন্যদিকে সামনে না তাকানো আনন্দ। সংগৃহীত মুফাসসিরদের কেউই বলেননি যে পরিবারের মাঝে খুশি থাকাটাই দোষ। প্রত্যেকে বলেছেন, এ লোকের আনন্দ কী দিয়ে গড়া ছিল। আর চারটি আয়াত আগে এই একই শব্দ মু'মিনের পুরস্কারের বর্ণনা দেয়। মাআরিফুল কুরআনও তার উদাসীনতাকে তার দুর্দশার কারণগুলোর একটি বলে, পুরো কারণ বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear at Home, Joy Later",
          "bn": "ঘরে শঙ্কা, পরে আনন্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the reading of Ibn Zayd, which sets this verse beside another. Allah, Ibn Zayd says, described the people of Paradise with fear, grief, weeping and apprehension in this world, and gave them bliss and joy in the Hereafter in return; and he recited 52:26 and 52:27: indeed, we were before, among our people, apprehensive, so Allah was gracious to us and protected us from the punishment of the scorching wind. And He described the people of the Fire with joy, laughter and amusement in this world, and said: indeed, he was among his people glad.",
            "bn": "কুরতুবী ইবন যায়দের একটি ব্যাখ্যা আনেন, যা এ আয়াতকে আরেকটি আয়াতের পাশে বসায়। ইবন যায়দ বলেন, আল্লাহ জান্নাতবাসীদের বর্ণনা দিয়েছেন দুনিয়ায় তাদের ভয়, দুঃখ, কান্না আর শঙ্কা দিয়ে, আর তার বদলে আখিরাতে দিয়েছেন নিয়ামত ও আনন্দ। তারপর তিনি পড়েন ৫২:২৬ ও ৫২:২৭ আয়াত: আমরা আগে আমাদের পরিজনের মাঝে শঙ্কিত থাকতাম, তাই আল্লাহ আমাদের উপর অনুগ্রহ করেছেন, আর আমাদের রক্ষা করেছেন উত্তপ্ত বাতাসের আযাব থেকে। আর জাহান্নামবাসীদের বর্ণনা দিয়েছেন দুনিয়ায় তাদের আনন্দ, হাসি আর রঙ্গরস দিয়ে। সেখানেই বলেছেন: সে তার পরিজনের মাঝে আনন্দে ছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an cites the same 52:26 for the same contrast. The believers, it says, lived among their families too, and yet were fearful and conscious of the Hereafter; at every moment of pleasure and comfort they were anxious about it. The two verses share their wording: fi ahlina, among our people, in 52:26, and fi ahlihi, among his people, here. The family is present in both scenes. What differs, in both readings, is whether the Hereafter was present in the house as well.",
            "bn": "মাআরিফুল কুরআনও একই তুলনার জন্য একই ৫২:২৬ আয়াত আনে। সেখানে বলা হয়েছে, মু'মিনরাও তো পরিবারের মাঝেই থাকতেন, তবু আখিরাতের ভয় আর খেয়াল তাঁদের ছাড়ত না। সুখ-আরামের প্রতিটি মুহূর্তে আখিরাতের চিন্তা তাঁদের মনে থাকত। দুটি আয়াতের শব্দও মেলে। ৫২:২৬ আয়াতে ফী আহলিনা, আমাদের পরিজনের মাঝে। এখানে ফী আহলিহী, তার পরিজনের মাঝে। দুই দৃশ্যেই পরিবার আছে। দুই ব্যাখ্যাতেই পার্থক্যটা অন্য জায়গায়: ঘরের ভেতরে আখিরাতও উপস্থিত ছিল কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Presented, or Scrutinised",
          "bn": "শুধু পেশ, নাকি খুঁটিয়ে দেখা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, commenting on 84:7 to 84:12, cites a narration from al-Bukhari's Sahih, number 103, in which the Prophet ﷺ says that whoever is called to account will be punished, and A'ishah (RA) asks about the easy reckoning of 84:8. That report is quoted in full in the article on 84:6, so it is not repeated here. None of the tafsirs consulted here attaches it to 84:12 or 84:13 directly, and this article does not read it into them.",
            "bn": "মাআরিফুল কুরআন ৮৪:৭ থেকে ৮৪:১২ আয়াতের আলোচনায় সহীহ বুখারীর ১০৩ নম্বর বর্ণনাটি আনে। তাতে নবী ﷺ বলেন, যার হিসাব নেওয়া হবে তাকে শাস্তি দেওয়া হবে, আর আয়েশা (রাঃ) ৮৪:৮ আয়াতের সহজ হিসাব নিয়ে প্রশ্ন করেন। বর্ণনাটি ৮৪:৬ আয়াতের লেখায় পুরোটা উদ্ধৃত হয়েছে, তাই এখানে আবার দেওয়া হলো না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এটিকে সরাসরি ৮৪:১২ বা ৮৪:১৩-এর সঙ্গে জোড়েনি, আর এ লেখাও আয়াত দুটির অর্থে একে টেনে আনে না।"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and the reflection on 84:6 already draws on the same narration for the easy reckoning of 84:8. No commentator consulted here attaches it to 84:12 or 84:13 directly; it stands here for the contrast the surah itself draws. Ma'arif al-Qur'an's own lesson from 84:13 is this: a believer should not be immersed in the comforts of this life, and at no time and in no circumstance should he be oblivious to the reckoning of the Hereafter.",
            "bn": "বুখারী এটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। ৮৪:৬ আয়াতের আলোচনাও ৮৪:৮ আয়াতের সহজ হিসাব বোঝাতে এই বর্ণনার সাহায্য নিয়েছে। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউ এটিকে সরাসরি ৮৪:১২ বা ৮৪:১৩ আয়াতের সঙ্গে জোড়েননি। এখানে এটি এসেছে সেই তুলনার জন্য, যা সূরাটি নিজেই সামনে আনে। ৮৪:১৩ আয়াত থেকে মাআরিফুল কুরআনের নিজের শিক্ষা হলো: মু'মিন দুনিয়ার আরামে ডুবে যাবে না, আর কোনো সময়ে, কোনো অবস্থায় আখিরাতের হিসাবকে ভুলে থাকবে না।"
          },
          {
            "en": "The portrait is not finished here. The two verses that follow, 84:14 and 84:15, continue it, and they are left for their own reading. What these two leave behind is a pair of homes set a few verses apart in one surah: a gladness at home that forgot the return, and a gladness at home that the return itself brought. The question the passage puts to each reader is which of the two his own joy is building towards.",
            "bn": "ছবিটা এখানেই শেষ নয়। পরের দুটি আয়াত, ৮৪:১৪ ও ৮৪:১৫, ছবিটাকে এগিয়ে নেয়, আর সেগুলো রইল তাদের নিজস্ব আলোচনার জন্য। এ দুটি আয়াত রেখে যায় একই সূরায় কয়েক আয়াতের ব্যবধানে দুটি ঘর। একটিতে এমন আনন্দ, যা ফিরে যাওয়ার কথা ভুলে ছিল। অন্যটিতে এমন আনন্দ, যা এসেছে সেই ফিরে যাওয়া থেকেই। প্রত্যেক পাঠকের সামনে প্রশ্ন একটাই: তাঁর নিজের আনন্দ এ দুটির কোনটির দিকে এগোচ্ছে?"
          }
        ]
      }
    ]
  },
  "84:14": {
    "sections": [
      {
        "h": {
          "en": "The Thought Beneath the Gladness",
          "bn": "আনন্দের নিচে যে ধারণা"
        },
        "p": [
          {
            "en": "Innahu zanna an lan yahur: indeed, he thought he would never return. The verse has five words, and it is the second of two sentences that look back on the life of the one given his record behind his back. The first, 84:13, said what his days were like: glad among his people. This one says what he was thinking. Both open with the same word, innahu, indeed he, so they read as a pair: this is how he lived, and this is what he held.",
            "bn": "ইন্নাহু যান্না আল লান ইয়াহূর: সে ভাবত, সে কখনো ফিরে যাবে না। আয়াতে শব্দ পাঁচটি। আমলনামা যাকে পিঠের পেছন দিয়ে দেওয়া হবে, দুটি বাক্যে তার দুনিয়ার জীবনের দিকে ফিরে তাকানো হয়েছে। এটি তার দ্বিতীয়টি। প্রথমটি, ৮৪:১৩, বলেছে তার দিন কেমন কাটত: পরিবারের মাঝে আনন্দে। এটি বলছে তার মাথায় কী ছিল। দুটিরই শুরু একই শব্দে, ইন্নাহু, 'নিশ্চয়ই সে'। পাশাপাশি পড়লে তাই একটা জোড়া দাঁড়ায়: এভাবে সে বেঁচেছে, আর এই ছিল তার ধারণা।"
          },
          {
            "en": "The reflection on 84:12 and 84:13 has already described the man, his record and his gladness, and that on 84:15 and 84:16 takes up the answer he receives, bala, yes indeed. This article stays between them, with the thought itself. Its key word comes last: yahur. In this form the Qur'an uses it nowhere else, and al-Qurtubi above all takes trouble over it: a line of poetry, a mother's call, white bread and a supplication all come in to explain it.",
            "bn": "৮৪:১২ ও ৮৪:১৩ আয়াতের আলোচনায় লোকটির পরিচয়, তার আমলনামা আর তার আনন্দের কথা এসে গেছে। সে যে জবাব পায়, বালা, 'অবশ্যই', তার আলোচনা আছে ৮৪:১৫ ও ৮৪:১৬ আয়াতে। এ লেখা থাকছে মাঝখানে, শুধু সেই ধারণাটুকু নিয়ে। মূল শব্দ শেষেরটি, ইয়াহূর। এই রূপে শব্দটি কুরআনে আর কোথাও নেই। এর পেছনে সবচেয়ে বেশি যত্ন দিয়েছেন কুরতুবী। কবিতার লাইন, এক মায়ের ডাক, সাদা রুটি আর একটি দোয়া, সবই তিনি এনেছেন শব্দটি বোঝাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Return, Turn Back, Be Raised",
          "bn": "ফেরা, প্রত্যাবর্তন, পুনরুত্থান"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the verse in the divine voice: he thought, in the world, that he would not return to Us and would not be raised after his death. He then lists earlier authorities, and their wordings are short. Ibn 'Abbas (RA): be raised. Mujahid: that he would not return to Us. Qatada: that there was no place of return for him and no coming back. Sufyan says simply: return. Al-Baghawi joins two of these, that he would not return to Us and would not be raised.",
            "bn": "তাবারী আয়াতটির ভাব খুলে বলেন আল্লাহর জবানিতে: দুনিয়ায় সে ভেবেছিল, সে আমাদের কাছে ফিরবে না, মৃত্যুর পর তাকে ওঠানোও হবে না। এরপর তিনি আগের যুগের আলেমদের কথা আনেন, সবই ছোট ছোট। ইবন আব্বাস (রাঃ): পুনরুত্থিত হওয়া। মুজাহিদ: আমাদের কাছে ফিরবে না। কাতাদা: তার ফেরার কোনো জায়গা নেই, ফিরে আসাও নেই। সুফিয়ান শুধু বলেন: ফেরা। বাগাভী এক লাইনে দুটি কথা মিলিয়ে দেন: সে আমাদের কাছে ফিরবে না, তাকে ওঠানোও হবে না।"
          },
          {
            "en": "Others add what the return is for. Al-Qurtubi: that he would not come back alive and raised, to be reckoned with and then rewarded or punished. The Muyassar: that he would not go back to his Creator alive for the reckoning. These are not rival readings. Some name the going back, some the rising from the grave that it needs, and some the account waiting at the end of it. On what this man had left out of his life, the commentaries read here agree.",
            "bn": "কেউ কেউ ফেরার উদ্দেশ্যটাও বলে দেন। কুরতুবী বলেন, সে ভেবেছিল জীবিত হয়ে, পুনরুত্থিত হয়ে সে ফিরবে না, তাই হিসাবও হবে না, তারপর সওয়াব বা শাস্তিও দেওয়া হবে না। মুয়াসসার বলে, হিসাবের জন্য জীবিত হয়ে সে তার সৃষ্টিকর্তার কাছে ফিরবে না। এগুলো পরস্পরবিরোধী মত নয়। কেউ বলছেন ফিরে যাওয়ার কথা, কেউ কবর থেকে ওঠার কথা, যা ছাড়া সেই ফেরা হয় না। আবার কেউ বলছেন শেষে যে হিসাব অপেক্ষা করছে, তার কথা। লোকটি নিজের জীবন থেকে কী বাদ দিয়েছিল, সে বিষয়ে এখানে দেখা তাফসীরগুলো একমত।"
          },
          {
            "en": "One gloss deserves a second look. In another chain Qatada explains the phrase as an lan yanqalib, that he would not turn back, meaning that he would not be raised. Ibn Zayd uses the same verb. Yanqalib is also the word of 84:9, where the one given his record in his right hand goes back to his people glad. No commentary read here draws the link; it is only a reader's remark. One life ends in a homecoming. The other was lived as though there were nowhere to go back to.",
            "bn": "একটি ব্যাখ্যা আরেকবার দেখার মতো। অন্য এক সূত্রে কাতাদা কথাটির অর্থ করেন 'আন লান ইয়ানকালিব', সে ফিরে যাবে না, অর্থাৎ তাকে ওঠানো হবে না। ইবন যায়দও একই ক্রিয়া ব্যবহার করেন। এই ইয়ানকালিব শব্দটিই আছে ৮৪:৯ আয়াতে, যেখানে ডান হাতে আমলনামা পাওয়া মানুষটি আনন্দ নিয়ে আপনজনের কাছে ফিরে যায়। এখানে দেখা কোনো তাফসীর এ যোগসূত্র টানেনি, এটি কেবল পাঠকের চোখে পড়া কথা। একজনের জীবন শেষ হয় ঘরে ফেরায়। আরেকজন বেঁচেছিল এমনভাবে, যেন ফেরার কোনো জায়গাই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bedouin Mother Calls Her Daughter",
          "bn": "এক বেদুঈন মায়ের ডাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a report from Ibn 'Abbas (RA), without giving its chain. I did not know what yahur was, he says, until I heard a Bedouin woman calling a little daughter of hers: huri, that is, come back to me. The passage concludes that hawr, in the speech of the Arabs, is returning. At-Tabari gives an everyday use as well: people say hara of someone who turns back from a matter.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি কথা এনেছেন, সনদ উল্লেখ করেননি। ইবন আব্বাস বলেন, ইয়াহূর মানে কী আমি জানতাম না। জানলাম যখন শুনলাম, এক বেদুঈন মহিলা তার ছোট্ট মেয়েকে ডাকছে: হূরী, মানে আমার কাছে ফিরে এসো। এরপর সেখানে বলা হয়েছে, আরবদের ভাষায় হাওর মানে ফেরা। তাবারীও রোজকার ব্যবহারের একটি নমুনা দেন: কেউ কোনো বিষয় থেকে ফিরে এলে তার বেলায় বলা হয় 'হারা'।"
          },
          {
            "en": "The report is worth a pause. A man whose own reading of this verse the commentaries hand down says that it held a word he did not know, and that he learned it from a woman calling her child. Nothing suggests that she was teaching anyone. She wanted her daughter back, and she used an ordinary word. His gloss in at-Tabari, be raised, does not pull against this. The call shows what the word means, and the gloss says which return the verse has in view.",
            "bn": "কথাটা একটু থেমে ভাবার মতো। এ আয়াতে যাঁর নিজের ব্যাখ্যা তাফসীরগুলো বয়ে এনেছে, তিনিই বলছেন, এর একটি শব্দ তাঁর জানা ছিল না। শব্দটি তিনি শিখেছেন সন্তানকে ডাকা এক মায়ের মুখে। মা কাউকে ভাষা শেখাচ্ছিলেন, এমন কোনো ইঙ্গিত নেই। তিনি মেয়েকে কাছে চেয়েছিলেন, তাই সাধারণ শব্দটাই মুখে এসেছে। তাবারীতে ইবন আব্বাসের যে ব্যাখ্যা, 'পুনরুত্থিত হওয়া', তার সঙ্গে এর বিরোধ নেই। মায়ের ডাক থেকে শব্দের অর্থ জানা যায়, আর ওই ব্যাখ্যা বলে দেয় আয়াতে কোন ফেরার কথা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Labid's Star and White Bread",
          "bn": "লাবীদের উল্কা আর সাদা রুটি"
        },
        "p": [
          {
            "en": "Al-Qurtubi also quotes a line of the poet Labid. A man, it says, is only like a shooting star and its light: he goes back (yahuru) to ash after he has been blazing. Al-Qurtubi brings it as evidence for the verb, which he explains as going back, and draws no lesson from it. Labid's picture is of a brightness that does not last. The light has its moment, and then it returns to something grey and cold.",
            "bn": "কুরতুবী কবি লাবীদের একটি লাইনও এনেছেন। মানুষ তো কেবল উল্কা আর তার আলোর মতো: জ্বলজ্বল করার পর সে ফিরে যায় ছাইয়ে। আরবিতে 'ফিরে যায়' কথাটা এখানে 'ইয়াহূরু'। কুরতুবীর কাছে ক্রিয়াটির অর্থ ফিরে যাওয়া। লাইনটি তিনি এনেছেন তারই প্রমাণ হিসেবে, কোনো উপদেশ টানেননি। লাবীদের ছবিটা এমন এক উজ্জ্বলতার, যা টেকে না। আলো কিছুক্ষণ জ্বলে, তারপর ফিরে যায় ধূসর, ঠান্ডা এক জিনিসে।"
          },
          {
            "en": "Set beside the verse, the line invites a thought, and it is this article's and not al-Qurtubi's. The poet follows the light as far as the ash, and his line ends there. Whoever thinks he will never be raised has stopped at the same place: a life burns for a while and goes out. The verse takes the same verb and speaks of another return, the one this man did not expect, which is not to ash but to Allah, alive, with his days still to be answered for.",
            "bn": "আয়াতের পাশে রাখলে লাইনটি একটি ভাবনা জাগায়। ভাবনাটি এ লেখার, কুরতুবীর নয়। কবি আলোর পিছু নিয়েছেন ছাই পর্যন্ত, তাঁর লাইন সেখানেই শেষ। যে ভাবে তাকে আর কখনো ওঠানো হবে না, সে-ও থেমে গেছে ওই একই জায়গায়: জীবন কিছুদিন জ্বলে, তারপর নিভে যায়। আয়াত ওই একই ক্রিয়া দিয়ে আরেক ফেরার কথা বলে, লোকটি যার কথা ভাবেনি। সে ফেরা ছাইয়ের কাছে নয়, আল্লাহর কাছে, জীবিত হয়ে, আর তখনো তার দিনগুলোর জবাব দেওয়া বাকি।"
          },
          {
            "en": "Not everyone took the word as Arabic. 'Ikrima and Dawud ibn Abi Hind, in al-Qurtubi, call yahur an Abyssinian word whose meaning is return. Al-Qurtubi replies that the two words may simply coincide, since this one has a derivation, and his example comes from the kitchen: white bread is called huwwara because it returns to whiteness. The meaning is the same on either account, so nothing in the verse hangs on which language had the word first.",
            "bn": "শব্দটিকে সবাই আরবি বলেননি। কুরতুবীতে আছে, ইকরিমা ও দাউদ ইবন আবী হিন্দ একে বলেন হাবশি শব্দ, যার অর্থ ফেরা। কুরতুবীর জবাব, দুই ভাষার শব্দ মিলে যেতেই পারে, কারণ শব্দটির নিজস্ব ব্যুৎপত্তি আছে। উদাহরণটা তিনি নেন রান্নাঘর থেকে: সাদা রুটিকে হুওয়ারা বলে, কারণ তা সাদা রঙে ফিরে যায়। যেদিক থেকেই দেখা হোক, অর্থ একই থাকে। তাই শব্দটি আগে কোন ভাষায় ছিল, তার উপর আয়াতের কিছুই নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong Belief, or Missing Thought",
          "bn": "ভুল বিশ্বাস, নাকি না-ভাবা কথা"
        },
        "p": [
          {
            "en": "The verse says zanna, he thought. Ibn Kathir explains it as something he believed: he used to hold that he would not return to Allah and that Allah would not bring him back after his death. He credits this to Ibn 'Abbas (RA), Qatada and others. As-Sa'di words it from the other side: he did not think that he was returning to his Lord and would be made to stand before Him. In the first wording a thought is present, and it is wrong. In the second, the right thought is missing.",
            "bn": "আয়াতে আছে যান্না, সে ভাবত। ইবন কাসীর একে বিশ্বাস হিসেবে ব্যাখ্যা করেন: সে বিশ্বাস করত, আল্লাহর কাছে সে ফিরবে না, মৃত্যুর পর আল্লাহ তাকে ফিরিয়েও আনবেন না। কথাটি তিনি ইবন আব্বাস (রাঃ), কাতাদা ও অন্যদের থেকে আনেন। সা'দী একই কথা বলেন উল্টো দিক থেকে: সে ভাবেনি যে তাকে তার রবের কাছে ফিরতে হবে, তাঁর সামনে দাঁড়াতে হবে। প্রথম কথায় একটি ধারণা আছে, আর তা ভুল। দ্বিতীয় কথায় সঠিক ভাবনাটাই নেই।"
          },
          {
            "en": "The two do not argue with each other, and one man may fit both. Still, the difference is useful to a reader who believes in the return. Such a person would never say aloud that there is none. It is far easier for the thought not to come up: not at work, not over a meal, not before a decision. One more link is this article's own: the same verb serves the opposite thought in 69:20, where someone given his record in his right hand says he had been sure he would meet his account.",
            "bn": "দুজনের মধ্যে কোনো বিতর্ক নেই, একজন মানুষের বেলায় দুটি কথাই খাটতে পারে। তবু যে পাঠক ফিরে যাওয়ায় বিশ্বাস রাখেন, পার্থক্যটা তাঁর কাজে লাগে। ফেরা নেই, এমন কথা তিনি কখনো মুখে আনবেন না। কিন্তু কথাটা মনেই না আসা অনেক সহজ: কাজের সময় না, খাওয়ার টেবিলে না, সিদ্ধান্ত নেওয়ার আগেও না। আরেকটি যোগসূত্র এ লেখার নিজের: একই ক্রিয়া উল্টো ভাবনা বোঝাতে এসেছে ৬৯:২০ আয়াতে। সেখানে ডান হাতে আমলনামা পাওয়া মানুষটি বলে, নিজের হিসাবের মুখোমুখি হতে হবে, এ বিষয়ে সে নিশ্চিত ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing to Hope, Nothing to Fear",
          "bn": "আশাও নেই, ভয়ও নেই"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at what the man thought. He says what came of it: so he did not care what sins he took on, because he was not hoping for a reward and was not afraid of a punishment. The sentence can be followed step by step. First there is the thought, then hope and fear fall away, and then he no longer minds what he does. The sins come last. By the time they arrive, what might have made him hesitate has already gone.",
            "bn": "লোকটি কী ভাবত, তাবারী সেখানেই থামেন না। তার ফল কী হলো, সেটাও বলেন: তাই কোন গুনাহ সে কাঁধে নিচ্ছে, তার পরোয়া করত না, কারণ সে কোনো সওয়াবের আশা করত না, কোনো শাস্তির ভয়ও করত না। কথাটা ধাপে ধাপে মিলিয়ে দেখা যায়। আগে ওই ধারণা। তারপর আশা আর ভয় ঝরে যায়। এরপর কী করছে, তা নিয়ে আর মাথাব্যথা থাকে না। গুনাহ আসে সবার শেষে। যা তাকে একবার থামিয়ে দিতে পারত, ততক্ষণে তা চলে গেছে।"
          },
          {
            "en": "He names two losses side by side, and both are worth keeping in view. Fear of punishment holds a person back from wrong. Hope of reward gives a reason to do a good that nobody else will see or repay. Someone who expects no return has given up both. Al-Qurtubi's gloss ends on the same pair, reckoned with and then rewarded or punished. To this reader, the question behind all this is what the Qur'an asks directly in 23:115 and in 75:36, and each has its own reflection.",
            "bn": "তাবারী পাশাপাশি দুটি ক্ষতির কথা বলেন, আর দুটিই মনে রাখার মতো। শাস্তির ভয় মানুষকে অন্যায় থেকে আটকে রাখে। সওয়াবের আশা তাকে এমন ভালো কাজেও এগিয়ে দেয়, যা আর কেউ দেখবে না, যার প্রতিদানও কেউ দেবে না। ফেরার কথা যে ভাবে না, সে দুটিই হারিয়েছে। কুরতুবীর ব্যাখ্যাও শেষ হয় এই জোড়াতেই: হিসাব, তারপর সওয়াব বা শাস্তি। পাঠক হিসেবে মনে হয়, এসবের পেছনে সেই প্রশ্নটিই আছে, যা কুরআন সরাসরি তোলে ২৩:১১৫ ও ৭৫:৩৬ আয়াতে। সেগুলোর আলোচনা আলাদা করে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Traveller's Refuge From Decline",
          "bn": "অবনতি থেকে মুসাফিরের আশ্রয়"
        },
        "p": [
          {
            "en": "For the noun, hawr, at-Tabari and al-Qurtubi both turn to a supplication in which the Prophet ﷺ sought refuge in Allah from al-hawr ba'd al-kawr. Neither names a collection or gives a chain, and both bring it for the word, not as a comment on what this man thought. No commentary read here attaches a hadith to the verse itself. The phrase is recorded, though, in Muslim's Sahih, among the things the Prophet ﷺ sought refuge from when he set out to travel.",
            "bn": "হাওর বিশেষ্যটির জন্য তাবারী ও কুরতুবী দুজনেই একটি দোয়ার কথা আনেন, যেখানে নবী ﷺ আল্লাহর কাছে আশ্রয় চেয়েছেন 'আল-হাওরি বা'দাল কাওর' থেকে। কেউই কোনো হাদীসগ্রন্থের নাম বা সনদ দেননি। দুজনেই দোয়াটি এনেছেন শব্দটির জন্য, লোকটির ধারণার ব্যাখ্যা হিসেবে নয়। এখানে দেখা কোনো তাফসীর সরাসরি এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে কথাটি মুসলিমের সহীহ গ্রন্থে আছে, সফরে বেরোনোর সময় নবী ﷺ যা যা থেকে আশ্রয় চাইতেন তার মধ্যে।"
          },
          {
            "en": "The narration (Muslim 1343) reads: \"Abdullah b. Sarjis (Allah be pleased with him) reported that when Allah's Messenger (ﷺ) set forth on a journey, he sought refuge (with Allah) from the hardships of the travelling, and finding of evil changes on return, and disgrace after honour, and the curse of the oppressed and a gloomy sad scene in family and property.\" Here disgrace after honour is the published English for al-hawr ba'd al-kawr. The commentators explain the phrase in other ways.",
            "bn": "বর্ণনাটি (মুসলিম ১৩৪৩) এই: \"আবদুল্লাহ ইবন সারজিস (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ যখন সফরে বের হতেন, তখন (আল্লাহর কাছে) আশ্রয় চাইতেন সফরের কষ্ট থেকে, ফিরে এসে খারাপ পরিবর্তন দেখা থেকে, সম্মানের পর লাঞ্ছনা থেকে, মজলুমের বদদোয়া থেকে, আর পরিবার ও সম্পদে মন খারাপ করা দৃশ্য থেকে।\" প্রকাশিত ইংরেজি অনুবাদে 'আল-হাওরি বা'দাল কাওর' হয়েছে সম্মানের পর লাঞ্ছনা। তাফসীরকারেরা কথাটির ব্যাখ্যা করেন অন্যভাবে।"
          },
          {
            "en": "At-Tabari takes it as going back to disbelief after faith, al-Qurtubi as going back to loss after increase. It is also related with al-kawn as the last word, and then, al-Qurtubi says, it means a matter coming apart after it was complete. Asked about that wording, Ma'mar said: it is the kunti. 'Abd ar-Razzaq asked what that was, and he answered: a man who is good and then turns bad. Abu 'Amr uses kunti for a man grown old, and Ibn al-A'rabi for whoever says kuntu, I was: I was young, I was brave.",
            "bn": "তাবারীর কাছে এর অর্থ ঈমানের পর কুফরে ফিরে যাওয়া, কুরতুবীর কাছে বাড়তির পর ঘাটতিতে ফিরে যাওয়া। কথাটি শেষে 'আল-কাওন' শব্দ দিয়েও বর্ণিত হয়েছে। কুরতুবী বলেন, তখন অর্থ হয় কোনো কিছু পূর্ণ হওয়ার পর ভেঙে ছড়িয়ে পড়া। সেই শব্দ নিয়ে জিজ্ঞেস করা হলে মা'মার বলেন: সে হলো কুনতি। আবদুর রাযযাক জানতে চান, কুনতি কী? তিনি বলেন: যে মানুষ ভালো থাকে, তারপর বদলে গিয়ে খারাপ হয়ে যায়। আবু আমরের কাছে কুনতি হলো বুড়িয়ে যাওয়া মানুষ। আর ইবনুল আরাবীর কাছে সে, যে বলে কুনতু, 'আমি ছিলাম': আমি জোয়ান ছিলাম, আমি সাহসী ছিলাম।"
          },
          {
            "en": "So one word covers two movements, and the comparison is again only a reader's. In the prayer, hawr is a slide backwards that a believer asks to be spared. In the verse, it is the going back to Allah that this man did not expect. The first can be prayed against. The second is not open to refusal, as the bala of 84:15 will say. Forgetting the second return may well be one way of falling into the first.",
            "bn": "একই শব্দে তাহলে দুটি গতি ধরা পড়ে, আর এ তুলনাও কেবল পাঠকের। দোয়ায় হাওর হলো পিছিয়ে পড়া, মুমিন যা থেকে বাঁচতে চায়। আয়াতে তা আল্লাহর কাছে ফিরে যাওয়া, লোকটি যার কথা ভাবেনি। প্রথমটি থেকে আশ্রয় চাওয়া যায়। দ্বিতীয়টি ফিরিয়ে দেওয়ার উপায় নেই, ৮৪:১৫ আয়াতের বালা সে কথাই বলবে। দ্বিতীয় ফেরাটি ভুলে থাকা হয়তো প্রথমটিতে গিয়ে পড়ারই এক রাস্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "My Own Plans for Returning",
          "bn": "ফেরার জন্য আমার প্রস্তুতি"
        },
        "p": [
          {
            "en": "The Muyassar calls the man of these verses the disbeliever in Allah, and the verse describes him and what he thought. It licenses nothing against any living person or community. No reader may place a neighbour, a relative or a stranger in this verse, or say of anyone alive that his record will come to him from behind his back. Where any of us will stand on that Day is known to Allah, and the verse hands no one a name to fill in.",
            "bn": "মুয়াসসার এ আয়াতগুলোর লোকটিকে বলে আল্লাহকে অস্বীকারকারী কাফির। আয়াত তার কথা আর তার ধারণার কথাই বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। কোনো পাঠক তার প্রতিবেশী, আত্মীয় বা অচেনা কাউকে এ আয়াতে বসাতে পারে না। জীবিত কারও সম্পর্কে বলতেও পারে না যে তার আমলনামা আসবে পিঠের পেছন দিয়ে। সেদিন আমরা কে কোথায় দাঁড়াব, তা আল্লাহ জানেন। আয়াতটি কারও হাতে নাম বসানোর জন্য কোনো খালি ঘর তুলে দেয় না।"
          },
          {
            "en": "What it leaves me, as a reader, is a question about myself, and at-Tabari's sentence gives it an edge: do I still mind what I take on? If a wrong has stopped troubling me, the return may have slipped out of my day, whatever my tongue says. The word a mother once used to bring her child home can be heard here too: huri, come back. Everyone goes back in the end. Whoever turns back now, in repentance, sets out early and by choice.",
            "bn": "পাঠক হিসেবে আমার জন্য থেকে যায় নিজেকে নিয়ে একটি প্রশ্ন, আর তাবারীর কথা তাকে আরও ধারালো করে: কী কাঁধে নিচ্ছি, তা নিয়ে আমি কি এখনো ভাবি? কোনো অন্যায় যদি আর মনে না বাধে, তবে মুখে যা-ই বলি, ফিরে যাওয়ার কথাটা হয়তো আমার দিন থেকে সরে গেছে। যে শব্দে এক মা তাঁর সন্তানকে ঘরে ডেকেছিলেন, তা এখানেও কানে আসে: হূরী, ফিরে এসো। শেষ পর্যন্ত সবাইকেই ফিরতে হবে। যে এখনই তওবা করে ফেরে, সে রওনা দেয় আগেভাগে, নিজের ইচ্ছায়।"
          }
        ]
      }
    ]
  },
  "84:15-16": {
    "sections": [
      {
        "h": {
          "en": "A Supposition Met With Bala",
          "bn": "এক ধারণার জবাবে বালা"
        },
        "p": [
          {
            "en": "The portrait of the man handed his record behind his back closes with the thought he lived by: innahu zanna an lan yahur, he supposed he would never return (84:14). Verse 15 answers it in six Arabic words, bala inna rabbahu kana bihi basira: yes indeed, his Lord was ever seeing him. The reply has two parts. A single word overturns the supposition, and a clause about his Lord gives the ground on which the answer stood all along.",
            "bn": "যার আমলনামা পিঠের পেছন দিক থেকে দেওয়া হবে, তার ছবি শেষ হয় এমন এক ধারণায়, যা নিয়ে সে জীবন কাটিয়েছে: ইন্নাহু যান্না আল লান ইয়াহূর, সে ভাবত কখনো ফিরে যাবে না (৮৪:১৪)। ১৫ নম্বর আয়াত ছয়টি আরবি শব্দে তার জবাব দেয়: বালা ইন্না রব্বাহু কানা বিহী বাসীরা, অবশ্যই, তার রব তাকে সবসময় দেখছিলেন। জবাবের দুটি অংশ। একটি শব্দ তার ধারণাকে উল্টে দেয়। আর রবকে নিয়ে একটি বাক্য জানিয়ে দেয়, কোন ভিত্তির উপর এই জবাব শুরু থেকেই দাঁড়িয়ে আছে।"
          },
          {
            "en": "Then, with verse 16, the surah turns. Fa-la uqsimu bi-sh-shafaq: so I swear by the twilight glow. It opens a run of oaths, by the glow, by the night and what it gathers (84:17), and by the full moon, whose answer is the stages people pass through (84:19). The two verses sit at a seam, the end of one passage and the start of the next, and this article does not force a bond the commentaries do not draw.",
            "bn": "এরপর ১৬ নম্বর আয়াতে সূরাটি মোড় নেয়। ফালা উকসিমু বিশ-শাফাক: আমি শপথ করছি সন্ধ্যার লালিমার। এখান থেকে শপথের একটি ধারা শুরু হয়। লালিমার শপথ, রাতের আর রাত যা জড়ো করে তার শপথ (৮৪:১৭), তারপর পূর্ণ চাঁদের শপথ। আর এই শপথগুলোর জবাব হলো, মানুষ এক স্তর থেকে আরেক স্তরে পার হতে থাকবে (৮৪:১৯)। আয়াত দুটি দাঁড়িয়ে আছে এক সংযোগস্থলে: একটি অংশের শেষ, আরেকটির শুরু। তাফসীরকারেরা এ দুয়ের মধ্যে যে বন্ধন টানেননি, এই প্রবন্ধ তা জোর করে টানবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes, Back to Us, Alive",
          "bn": "হ্যাঁ, জীবিত হয়েই ফেরা"
        },
        "p": [
          {
            "en": "The commentators gloss bala in closely related words. Al-Qurtubi: the matter is not as he supposed; rather he will return to Us and come back. Al-Baghawi says almost the same, not as he supposed, rather he will return to Us, and adds: and be raised. At-Tabari spells out the verb the word answers: yes, he will surely return and come back to his Lord, alive as he was before his death. The denial had concerned yahur, returning, so the reply restores exactly that verb.",
            "bn": "বালা শব্দটির ব্যাখ্যায় তাফসীরকারদের ভাষা কাছাকাছি। কুরতুবী বলেন, ব্যাপারটা তার ধারণামতো নয়, বরং সে আমাদের কাছে ফিরে আসবে। বাগাভী প্রায় একই কথা বলেন: সে যেমন ভেবেছিল তেমন নয়, বরং সে আমাদের কাছে ফিরবে। তিনি যোগ করেন, তাকে আবার ওঠানো হবে। তাবারী সেই ক্রিয়াটি খুলে বলেন, যার জবাব এই শব্দ: হ্যাঁ, সে অবশ্যই তার রবের কাছে ফিরে যাবে, মৃত্যুর আগে যেমন জীবিত ছিল, তেমনি জীবিত হয়ে। অস্বীকারটা ছিল ইয়াহূর নিয়ে, মানে ফেরা নিয়ে। জবাবও ঠিক সেই ক্রিয়াটিকেই ফিরিয়ে আনে।"
          },
          {
            "en": "Ibn Kathir and the Muyassar add what the return is for, in nearly identical words: Allah will bring him back as He began him, and repay him for his deeds. Ibn Kathir names both kinds, the good of them and the bad. So the return is not a bare survival of death but a meeting with consequence. The Muyassar's paragraph also restores the context in its own wording, describing the man as one who thought he would never go back to his Creator alive for the reckoning.",
            "bn": "ইবন কাসীর ও মুয়াসসার প্রায় হুবহু একই ভাষায় জানান, ফেরাটা কিসের জন্য: আল্লাহ তাকে আবার সৃষ্টি করবেন, যেভাবে প্রথমবার শুরু করেছিলেন, আর তার আমলের প্রতিদান দেবেন। ইবন কাসীর দুই ধরনের আমলেরই নাম নেন, ভালো ও মন্দ। তাই এই ফেরা শুধু মৃত্যুর পরে টিকে থাকা নয়। এ হলো নিজের কাজের ফলের মুখোমুখি হওয়া। মুয়াসসার নিজের ভাষায় প্রসঙ্গটাও মনে করিয়ে দেয়: লোকটি ভাবত, হিসাব দিতে সে জীবিত অবস্থায় তার স্রষ্টার কাছে আর কখনো ফিরবে না।"
          },
          {
            "en": "Al-Qurtubi also records, under the words it is said, a different way of dividing the verse. On this reading bala stands for la-yahuranna wa-la-yarji'anna, he will surely return and surely come back, and the thought ends there. Then, he says, a fresh sentence begins: inna rabbahu kana bihi basira, which on this reading he glosses as seeing him from the day He created him until He raised him. The words are the same either way; what changes is where the reply to the denial stops and the new statement starts.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আয়াতটি ভাগ করার আরেকটি পদ্ধতিও উল্লেখ করেন। এই পাঠে বালা মানে লাইয়াহূরান্না ওয়া লাইয়ারজিআন্না, সে অবশ্যই ফিরবে, অবশ্যই ফিরে আসবে। কথাটা সেখানেই শেষ। তিনি বলেন, এরপর নতুন বাক্য শুরু হয়: ইন্না রব্বাহু কানা বিহী বাসীরা। এই পাঠে তিনি এর ব্যাখ্যা দেন এভাবে: তাকে সৃষ্টির দিন থেকে আবার ওঠানো পর্যন্ত তিনি দেখছিলেন। শব্দ দুই পাঠেই এক। বদলায় শুধু এটুকু: অস্বীকারের জবাব কোথায় থামল, আর নতুন ঘোষণা কোথা থেকে শুরু হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Before, Throughout, and Written",
          "bn": "আগে, সারাজীবন, আর লিখিত"
        },
        "p": [
          {
            "en": "Kana bihi basira: He was ever seeing him. Al-Qurtubi sets out three senses for what that seeing covered, and names none as the only one. The first, which he gives without qualification, is that his Lord saw him before He created him, knowing that his return would be to Him. On this sense the man's supposition was wrong before he ever formed it; the one he expected never to meet had known his end before his beginning.",
            "bn": "কানা বিহী বাসীরা: তিনি তাকে সবসময় দেখছিলেন। এই দেখা কতদূর বিস্তৃত, কুরতুবী তার তিনটি অর্থ উল্লেখ করেন, আর কোনোটিকেই একমাত্র অর্থ বলেন না। প্রথম অর্থটি তিনি কোনো শর্ত ছাড়াই দেন: তার রব তাকে সৃষ্টি করার আগেই তাকে দেখছিলেন, জানতেন তার ফেরা তাঁরই কাছে। এই অর্থে লোকটির ধারণা ভুল ছিল তা মনে জাগার আগেই। যার সঙ্গে কখনো দেখা হবে না বলে সে ভাবত, তিনি তার শুরুর আগেই তার শেষ জানতেন।"
          },
          {
            "en": "The second sense is the one met above: seeing him from the day He created him until He raised him. Al-Baghawi gives only this sense, in the same words, and the Muyassar phrases it as knowing his state from the day He created him until He raised him. The third, which al-Qurtubi introduces with it is said, is knowing what had gone before for him of wretchedness and happiness. He relays it in one line without weighing it, and it is left so here.",
            "bn": "দ্বিতীয় অর্থটি আগেই এসেছে: সৃষ্টির দিন থেকে আবার ওঠানো পর্যন্ত তিনি তাকে দেখছিলেন। বাগাভী শুধু এই অর্থটিই দেন, একই ভাষায়। মুয়াসসার বলে, সৃষ্টির দিন থেকে ওঠানো পর্যন্ত তার অবস্থা তিনি জানতেন। তৃতীয় অর্থটি কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে: তার জন্য দুর্ভাগ্য আর সৌভাগ্যের যা আগে থেকে নির্ধারিত হয়ে আছে, তা তিনি জানতেন। কুরতুবী এক লাইনে কথাটি উল্লেখ করেন, এর ওজন বিচার করেন না। এখানেও তা সেভাবেই রইল।"
          },
          {
            "en": "At-Tabari reads the seeing as knowledge of deeds and their outcome. The Lord of this man who thought he would never return was seeing him, he says, while he was in this world, of the sins he committed in it, and of what his affair would come to in the next, knowing all of it. Ibn Kathir gives the word its plainest gloss: basir means 'alim khabir, knowing and fully aware. None of these readings cancels another, and this article sets them side by side without choosing.",
            "bn": "তাবারী এই দেখাকে পড়েন আমল ও তার পরিণতির জ্ঞান হিসেবে। তিনি বলেন, যে লোক ভাবত কখনো ফিরবে না, তার রব তাকে দেখছিলেন। দুনিয়াতে থাকতে সে যত গুনাহ করেছে, তা দেখছিলেন। আখিরাতে তার ব্যাপারটা কোথায় গিয়ে দাঁড়াবে, তাও জানতেন। সবকিছুই তাঁর জানা ছিল। ইবন কাসীর শব্দটির সবচেয়ে সরল ব্যাখ্যা দেন: বাসীর মানে আলীম খাবীর, সব জানেন, সব খবর রাখেন। এসব ব্যাখ্যার কোনোটিই অন্যটিকে বাতিল করে না। এই প্রবন্ধও কোনোটিকে বেছে না নিয়ে সবগুলো পাশাপাশি রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Left Unattended",
          "bn": "অযত্নে ছেড়ে রাখা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws one consequence from the whole verse, in a single sentence. Since his Lord was ever seeing him, it does not befit Him to leave him suda, unattended: not commanded and not forbidden, not rewarded and not punished. On this reading the seeing is not idle observation. The One who saw every day of a life does not let that life end in nothing. The word suda appears again in 75:36, and 23:115 asks a related question; both are only pointed to here.",
            "bn": "সা'দী পুরো আয়াত থেকে এক বাক্যে একটি সিদ্ধান্ত টানেন। যেহেতু তার রব তাকে সবসময় দেখছিলেন, তাই তাঁর পক্ষে শোভা পায় না তাকে সুদা ছেড়ে দেওয়া, মানে অযত্নে ফেলে রাখা: না কোনো আদেশ, না কোনো নিষেধ, না কোনো পুরস্কার, না কোনো শাস্তি। এই পাঠে দেখাটা অলস তাকিয়ে থাকা নয়। যিনি একটি জীবনের প্রতিটি দিন দেখেছেন, তিনি সেই জীবনকে শূন্যে মিলিয়ে যেতে দেন না। সুদা শব্দটি আবার এসেছে ৭৫:৩৬ আয়াতে, আর ২৩:১১৫ আয়াতে কাছাকাছি একটি প্রশ্ন আছে। এখানে শুধু সেদিকে ইঙ্গিত করা হলো।"
          },
          {
            "en": "It needs saying plainly who is described. The verses portray the man handed his record behind his back, who was glad among his people and supposed he would never return; the Muyassar identifies him as the disbeliever in Allah. The verse describes what the text describes and licenses nothing against any living person or community. It hands no reader a name to fill in. What it leaves is a question turned inward: whether my own days are lived as days that will be met again.",
            "bn": "কার কথা বলা হচ্ছে, তা সোজাসুজি বলা দরকার। আয়াতগুলো আঁকে সেই ব্যক্তির ছবি, যাকে আমলনামা দেওয়া হবে পিঠের পেছন দিক থেকে, যে নিজের লোকদের মাঝে আনন্দে মেতে ছিল আর ভাবত কখনো ফিরবে না। মুয়াসসার তাকে বলে আল্লাহকে অস্বীকারকারী। আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। কোনো পাঠকের হাতে এটি কারও নাম বসানোর ফাঁকা জায়গা তুলে দেয় না। বরং প্রশ্নটা ঘুরিয়ে দেয় নিজের দিকে: আমার দিনগুলো কি এমনভাবে কাটছে, যেন সেগুলোর মুখোমুখি আবার হতে হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Oaths Point Back",
          "bn": "শপথগুলো যেদিকে ফেরে"
        },
        "p": [
          {
            "en": "Verse 16 begins fa-la uqsimu. How the la is read, the four changes Ma'arif al-Qur'an sees in the run of oaths, and the jurists' dispute over a red or a white glow are set out in the article on 84:18 and are not repeated here. One line from Ma'arif belongs here, though. It says these oaths reinforce what was asserted in 84:6, that man is toiling steadily towards his Lord. That link runs back to 84:6, not to the verse just before.",
            "bn": "১৬ নম্বর আয়াতের শুরু ফালা উকসিমু দিয়ে। এখানে 'লা' কীভাবে পড়া হয়, শপথের এই ধারায় মাআরিফুল কুরআন কোন চারটি পরিবর্তন দেখে, আর লালিমা লাল না সাদা, তা নিয়ে ফকীহদের মতভেদ, এসব ৮৪:১৮-এর প্রবন্ধে বলা হয়েছে, এখানে আর বলা হচ্ছে না। তবে মাআরিফের একটি কথা এখানেই প্রাসঙ্গিক। এতে বলা হয়েছে, এই শপথগুলো ৮৪:৬ আয়াতের কথাকে জোরদার করে: মানুষ অবিরাম পরিশ্রম করে তার রবের দিকে এগিয়ে চলেছে। এই সংযোগ ফিরে যায় ৮৪:৬-এর দিকে, ঠিক আগের আয়াতের দিকে নয়।"
          },
          {
            "en": "Within verse 16 itself, the Muyassar's gloss is brief: Allah swore by the reddening of the horizon at sunset. As-Sa'di calls the shafaq the remainder of the sun's light, the opening of the night. Both describe a thin margin of time between day and dark. The rest of this article stays with that single word, ash-shafaq: where it comes from in the language, and what the early generation said it meant, in reports the commentaries carry beyond those already set out under 84:18.",
            "bn": "১৬ নম্বর আয়াতের ভেতরে মুয়াসসারের ব্যাখ্যা সংক্ষিপ্ত: আল্লাহ সূর্যাস্তের সময় দিগন্তের লাল হয়ে ওঠার শপথ করেছেন। সা'দী বলেন, শাফাক হলো সূর্যের আলোর অবশিষ্ট অংশ, রাতের সূচনা। দুজনেই দিন আর অন্ধকারের মাঝের এক সরু সময়ের কথা বলেন। প্রবন্ধের বাকি অংশ এই একটি শব্দ, আশ-শাফাক নিয়েই। ভাষায় শব্দটির উৎস কী, আর প্রথম যুগের মানুষেরা এর কী অর্থ বলেছেন, তা দেখা হবে তাফসীরে আসা এমন সব বর্ণনা থেকে, যা ৮৪:১৮-এর আলোচনায় আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Made of Thinness",
          "bn": "পাতলা হওয়া থেকে যে শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word's origin under it is said: the root of shafaq is the thinness of a thing, riqqa. People say shay'un shafaq, a thing that has no firmness because it is so thin. From the same root, ashfaqa 'alayhi means his heart grew tender towards someone, and shafaqa, the noun from ishfaq, is tenderness of heart; shafaq itself is used in that sense too, and he quotes a poet's line that uses shafaqan to mean tender concern for another.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে শব্দটির উৎস জানান: শাফাক ধাতুর মূলে আছে কোনো কিছুর পাতলা হওয়া, রিক্কা। লোকে বলে শাইউন শাফাক, এমন জিনিস যা এত পাতলা যে জমাট বাঁধে না। একই ধাতু থেকে আশফাকা আলাইহি, মানে কারও প্রতি তার মন নরম হলো। আর শাফাকা হলো ইশফাক থেকে আসা বিশেষ্য, মনের কোমলতা। শাফাক শব্দটিও এই অর্থে ব্যবহৃত হয়। কুরতুবী এক কবির পঙক্তি উদ্ধৃত করেন, যেখানে শাফাকান মানে অন্যের জন্য মমতাভরা দুশ্চিন্তা।"
          },
          {
            "en": "From this he draws his conclusion: the shafaq is what remains of the sun's light and its redness, as though it were that thinness left over from the sun's light. On this account the glow is named for its faintness, the light that lingers once it has grown too thin to hold. Al-Qurtubi records the derivation of both senses and draws no further lesson from the overlap, and none is drawn here.",
            "bn": "এখান থেকে তিনি সিদ্ধান্ত টানেন: শাফাক হলো সূর্যের আলো আর তার লালিমার অবশিষ্ট অংশ, যেন সূর্যের আলোর সেই পাতলা হয়ে যাওয়া রেশটুকু। এই ব্যাখ্যায় লালিমার নাম হয়েছে তার ক্ষীণতার কারণে। আলো এত পাতলা হয়ে গেছে যে আর ধরে রাখা যায় না, তবু কিছুটা রয়ে গেছে। কুরতুবী শুধু দুই অর্থের উৎসটুকু লিপিবদ্ধ করেন, এই মিল থেকে আর কোনো শিক্ষা টানেন না। এখানেও টানা হচ্ছে না।"
          },
          {
            "en": "He also gathers how the Arabs used the word. Al-Farra' said he heard one of them describe a dyed garment, saying it was as if it were the shafaq, and the garment was red; al-Qurtubi counts this a witness for the redness, and adds that red ochre too is called shafaq. The word has a humbler sense as well: the poor and inferior of things. One says 'ata'un mushfaq, a scanted gift, and al-Kumayt praised a king whose hands flowed for those who asked, ghayra mushfaq, without stinting.",
            "bn": "আরবরা শব্দটি কীভাবে ব্যবহার করত, কুরতুবী তাও জড়ো করেন। ফাররা বলেছেন, তিনি এক আরবকে রং করা একটি কাপড় সম্পর্কে বলতে শুনেছেন: যেন এটা শাফাক। আর কাপড়টি ছিল লাল। কুরতুবী এটিকে লাল অর্থের পক্ষে সাক্ষ্য ধরেন, আর যোগ করেন যে লাল গেরিমাটিকেও শাফাক বলা হয়। শব্দটির আরও একটি সাদামাটা অর্থ আছে: জিনিসের মধ্যে নিকৃষ্ট ও কম দামি যা। বলা হয় আতাউন মুশফাক, অর্থাৎ কমিয়ে দেওয়া দান। কবি কুমাইত এক রাজার প্রশংসা করেছেন, যাঁর হাত প্রার্থীদের জন্য অঝোরে দান করত, গাইরা মুশফাক, কোনো কার্পণ্য ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers From Mujahid",
          "bn": "মুজাহিদের তিন জবাব"
        },
        "p": [
          {
            "en": "At-Tabari carries a short exchange through al-'Awwam ibn Hawshab: I said to Mujahid, ash-shafaq. He replied: do not say ash-shafaq; the shafaq is from the sun. Rather say: the redness of the horizon. At-Tabari places this report at the head of those he lists under the view that the shafaq is the day, though its own wording names the redness of the horizon. He does not comment on the placement.",
            "bn": "তাবারী আওয়াম ইবন হাওশাবের সূত্রে একটি ছোট কথোপকথন বর্ণনা করেন। আওয়াম বলেন, আমি মুজাহিদকে বললাম: আশ-শাফাক। তিনি জবাব দিলেন, আশ-শাফাক বোলো না, শাফাক তো সূর্য থেকে। বরং বলো: দিগন্তের লালিমা। শাফাক মানে দিন, এই মতের অধীনে তাবারী যেসব বর্ণনা এনেছেন, এটিকে রেখেছেন সেগুলোর শুরুতে। অথচ বর্ণনাটির নিজের ভাষায় আছে দিগন্তের লালিমার কথা। এই বিন্যাস নিয়ে তাবারী কোনো মন্তব্য করেননি।"
          },
          {
            "en": "Other chains in at-Tabari, through Ibn Abi Najih and through Mansur, have Mujahid say: the whole day, or simply: the day. Al-Baghawi and al-Qurtubi report the same, and al-Qurtubi adds the reason in Mujahid's voice: do you not see that He said, and the night and what it gathers? The night is named in the next verse, and Mujahid takes that as his evidence that the word before it means the day. At-Tabari's own choice on the oath is set out in the article on 84:18.",
            "bn": "তাবারীতে ইবন আবী নাজীহ ও মানসূরের সূত্রে অন্য বর্ণনাগুলোতে মুজাহিদ বলেন: পুরো দিন, কিংবা শুধু: দিন। বাগাভী ও কুরতুবীও একই কথা বর্ণনা করেন। কুরতুবী মুজাহিদের মুখেই কারণটি জুড়ে দেন: তুমি কি দেখো না, তিনি বলেছেন, আর রাতের এবং রাত যা জড়ো করে তার শপথ? পরের আয়াতে রাতের নাম এসেছে, আর মুজাহিদ সেটাকেই প্রমাণ ধরেন যে তার আগের শব্দটির অর্থ দিন। শপথটি নিয়ে তাবারীর নিজের মত ৮৪:১৮-এর প্রবন্ধে বলা হয়েছে।"
          },
          {
            "en": "Ibn Kathir, after siding with the lexicographers on the redness, adds a qualification: it is soundly reported from Mujahid that he said of this verse, it is the whole day, and in another report from him, the shafaq is the sun. Ibn Abi Hatim, he says, narrated both. So Mujahid is reported with three answers: the redness of the horizon, the whole day, and the sun. No single commentary gives all three, and none of those that give two tries to reconcile them.",
            "bn": "লালিমার প্রশ্নে ভাষাবিদদের পক্ষ নেওয়ার পর ইবন কাসীর একটি কথা যোগ করেন: মুজাহিদ থেকে বিশুদ্ধভাবে বর্ণিত আছে, তিনি এই আয়াত সম্পর্কে বলেছেন, এটি পুরো দিন। তাঁর থেকে আরেক বর্ণনায় আছে, শাফাক হলো সূর্য। ইবন কাসীর বলেন, দুটি বর্ণনাই ইবন আবী হাতিম এনেছেন। ফলে মুজাহিদের নামে তিনটি জবাব পাওয়া যায়: দিগন্তের লালিমা, পুরো দিন, আর সূর্য। কোনো একটি তাফসীরে তিনটিই একসঙ্গে নেই। আর যেগুলোতে দুটি আছে, সেগুলোও এদের মধ্যে সমন্বয়ের চেষ্টা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Remains of the Day",
          "bn": "দিনের যা বাকি থাকে"
        },
        "p": [
          {
            "en": "'Ikrimah is reported in two wordings. Al-Baghawi and al-Qurtubi give: what remains of the day. Ibn Kathir gives: the shafaq is what is between Maghrib and 'Isha'. Al-Baghawi then sums up the field: Ibn 'Abbas and most commentators said it is the redness that stays on the horizon after sunset, and a group said it is the whiteness that follows that redness. The verse names the glow; how far its time runs is a question for the jurists, taken up under 84:18.",
            "bn": "ইকরিমা থেকে দুটি ভাষ্য এসেছে। বাগাভী ও কুরতুবী আনেন: দিনের যা বাকি থাকে। ইবন কাসীর আনেন: শাফাক হলো মাগরিব আর ইশার মাঝের সময়টুকু। তারপর বাগাভী পুরো মতামতের সারসংক্ষেপ দেন। ইবন আব্বাস (রাঃ) ও অধিকাংশ তাফসীরকারের মতে, এটি সূর্যাস্তের পর দিগন্তে থেকে যাওয়া লালিমা। একদল বলেছেন, এটি সেই লালিমার পরে আসা শুভ্রতা। আয়াতটি লালিমার নাম নেয়। এর সময় কতক্ষণ থাকে, সে প্রশ্ন ফকীহদের, আর তা ৮৪:১৮-এর আলোচনায় এসেছে।"
          },
          {
            "en": "Abu Hurayrah appears on both sides. Ibn Kathir lists him among those reported to say the redness, then gives a chain through 'Abd ar-Razzaq, from Ma'mar, from Ibn Khuthaym, from Ibn Labibah, in which he said: the shafaq is the whiteness. As for prophetic hadith, no commentary fetched for these verses attaches a sound one to verse 15, and the prayer-time hadith Ibn Kathir cites on verse 16 is treated under 84:18. Al-Qurtubi mentions a saying on the true dawn but sends the reader to his discussion of the fasting verse in al-Baqarah, and nothing is built on it here.",
            "bn": "আবু হুরায়রা (রাঃ)-কে দুই পক্ষেই পাওয়া যায়। ইবন কাসীর লালিমার পক্ষে যাঁদের নাম আছে, তাঁদের তালিকায় তাঁকে রাখেন। তারপর আবদুর রাযযাক থেকে, মা'মার থেকে, ইবন খুসাইম থেকে, ইবন লাবীবা থেকে একটি সনদ আনেন, যেখানে তিনি বলেছেন: শাফাক হলো শুভ্রতা। নবী ﷺ-এর হাদীসের কথা বললে, এই আয়াতগুলোর জন্য দেখা কোনো তাফসীর ১৫ নম্বর আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। ১৬ নম্বর আয়াতে ইবন কাসীর নামাযের সময় নিয়ে যে হাদীস আনেন, তা ৮৪:১৮-এর আলোচনায় এসেছে। কুরতুবী সুবহে সাদিক নিয়ে একটি বাণীর উল্লেখ করেন, তবে পাঠককে পাঠিয়ে দেন সূরা বাকারার রোযার আয়াতের আলোচনায়। এখানে তার উপর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen as the Light Thins",
          "bn": "আলো ক্ষীণ হতে হতে"
        },
        "p": [
          {
            "en": "What follows is a reader's reflection, not a commentator's claim. A man supposed his days would never be met again (84:14), and was answered that his Lord was ever seeing him. Then the surah swears by a light named for its thinness, the last of the day before night closes in, and Ma'arif hears in the oaths the steady toil of 84:6 towards the Lord. Each evening that glow thins and is gone. The day it closes was seen, and the supposition of never returning has already had its answer: bala.",
            "bn": "এখান থেকে যা বলা হচ্ছে, তা পাঠকের ভাবনা, কোনো তাফসীরকারের দাবি নয়। এক লোক ভেবেছিল, তার দিনগুলোর মুখোমুখি আর কখনো হতে হবে না (৮৪:১৪)। জবাবে তাকে জানানো হলো, তার রব তাকে সবসময় দেখছিলেন। তারপর সূরাটি শপথ করে এমন এক আলোর, যার নামই হয়েছে তার ক্ষীণতা থেকে, রাত নামার আগে দিনের শেষ রেশ। মাআরিফুল কুরআন এই শপথগুলোতে শোনে ৮৪:৬-এর কথা, রবের দিকে মানুষের অবিরাম পরিশ্রম। প্রতি সন্ধ্যায় সেই লালিমা পাতলা হয়ে মিলিয়ে যায়। যে দিনটা সে বিদায় দেয়, সেটাও দেখা হয়েছে। আর কখনো না ফেরার ধারণার জবাব আগেই দেওয়া হয়ে গেছে: বালা।"
          }
        ]
      }
    ]
  },
  "84:17": {
    "sections": [
      {
        "h": {
          "en": "Night, and Everything Inside It",
          "bn": "রাত, আর তার ভেতরের সবকিছু"
        },
        "p": [
          {
            "en": "Wa-l-layli wa-ma wasaq: and by the night and what it envelops. Three Arabic words hold two oaths. Ma'arif al-Qur'an counts them separately: the night itself is the second of four things sworn by in this passage, and what the night envelops is the third. The glow of 84:16 stands before them and the full moon of 84:18 after. The articles on those verses cover the glow, the way the oaths open, the root this verb shares with the moon's, and the rule that people swear only by Allah. This one stays with the verb: what does the night do to the things it reaches?",
            "bn": "ওয়াল লাইলি ওয়ামা ওয়াসাক: শপথ রাতের, আর রাত যা কিছু ঢেকে নেয় তার। আরবিতে শব্দ তিনটি, শপথ দুটি। মাআরিফুল কুরআন দুটিকে আলাদা করে গোনে। এই অংশে শপথ এসেছে চারটি জিনিসের। তার দ্বিতীয়টি রাত নিজে, আর তৃতীয়টি রাত যা ঢেকে নেয়। আগে আছে ৮৪:১৬ আয়াতের লালিমা, পরে ৮৪:১৮ আয়াতের পূর্ণ চাঁদ। লালিমার কথা, শপথের শুরুর ধরন, চাঁদের শব্দের সঙ্গে এ ক্রিয়ার একই ধাতু, আর মানুষ যে কেবল আল্লাহর নামেই শপথ করে, এসব ওই আয়াতগুলোর প্রবন্ধে বলা হয়েছে। এখানে আলোচনা শুধু ক্রিয়াটি নিয়ে: রাত যা কিছুর নাগাল পায়, তার সঙ্গে সে কী করে?"
          },
          {
            "en": "In several other oaths the Qur'an swears by the night at a certain moment: when it covers (91:4 and 92:1), when it passes (89:4), when it departs (74:33). Here no moment follows. The oath goes on to a second object, ma wasaq, and leaves it without a list. The verb is rare as well: its root appears in the Qur'an only here and in the next verse. Ibn 'Abbas explained it with a line of Arab poetry, and the early generation did not all explain it in the same way.",
            "bn": "আরও কয়েকটি শপথে কুরআন রাতের একটা বিশেষ মুহূর্তের কথা বলে: যখন সে ঢেকে দেয় (৯১:৪ ও ৯২:১), যখন সে পার হতে থাকে (৮৯:৪), যখন সে বিদায় নেয় (৭৪:৩৩)। এখানে তেমন কোনো মুহূর্ত নেই। শপথ এগিয়ে যায় দ্বিতীয় এক জিনিসের দিকে, মা ওয়াসাক, আর তার কোনো তালিকা দেয় না। শব্দটিও বিরল। গোটা কুরআনে এ ধাতু এসেছে শুধু এখানে আর পরের আয়াতে। ইবন আব্বাস (রাঃ) এর অর্থ বোঝাতে আরবি কবিতার চরণ শুনিয়েছেন। আর প্রথম যুগের সবাই শব্দটির ব্যাখ্যা একভাবে দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Night Draws In",
          "bn": "রাত যা কাছে টেনে নেয়"
        },
        "p": [
          {
            "en": "Most of the early reports in at-Tabari say one thing: wa-ma jama'a, and what it gathered. He carries this from Ibn 'Abbas, al-Hasan, Qatadah, Sa'id ibn Jubayr and Ibn Zayd, and it is his own reading too. From Mujahid he has a whole set of phrasings: what it sheltered of creatures, what it wrapped, what it was wrapped around, what it grew dark over, what entered it. In one phrase the night is a shelter, in another a cloth, in another a room.",
            "bn": "তাবারীতে প্রথম যুগের বেশির ভাগ বর্ণনার কথা একটাই: ওয়ামা জামাআ, রাত যা জড়ো করেছে। তিনি এ কথা আনেন ইবন আব্বাস (রাঃ), হাসান, কাতাদা, সাঈদ ইবন জুবাইর ও ইবন যায়দ থেকে। তাঁর নিজের ব্যাখ্যাও এটিই। মুজাহিদ থেকে আসে একগুচ্ছ ভাষা: রাত যে প্রাণীদের আশ্রয় দিয়েছে, যা সে মুড়িয়ে নিয়েছে, যাকে ঘিরে সে জড়িয়ে আছে, যার উপর সে আঁধার নামিয়েছে, যা তার ভেতরে ঢুকেছে। কোথাও রাত আশ্রয়, কোথাও কাপড়, কোথাও ঘর।"
          },
          {
            "en": "What, then, is gathered? Qatadah names two kinds, star or creature, so the list reaches from the ground to the sky. Ibn Zayd divides it another way: the things Allah gathers that take shelter in the night, and things that are in the night and are not in the day. On his account the night does not only receive what the day sends home; it has company of its own. As-Sa'di keeps his answer short and wide: what it contains of animals and other things. The Muyassar names animals, insects, crawling creatures and more besides.",
            "bn": "তাহলে জড়ো হয় কী কী? কাতাদা নাম নেন দুই ধরনের, তারা অথবা প্রাণী। তালিকা তাই মাটি থেকে আকাশ পর্যন্ত গড়ায়। ইবন যায়দ ভাগ করেন অন্যভাবে। এক দল হলো সেসব জিনিস, যা আল্লাহ জড়ো করেন আর যা রাতের কোলে আশ্রয় নেয়। আরেক দল এমন জিনিস, যা রাতে থাকে, দিনে থাকে না। তাঁর কথা ধরলে, দিন যাদের ঘরে পাঠায় রাত শুধু তাদেরই বরণ করে না, তার নিজের সঙ্গীও আছে। সা'দীর উত্তর ছোট, কিন্তু চওড়া: প্রাণী ও অন্য যা কিছু রাত নিজের মধ্যে ধারণ করে। মুয়াসসার নাম নেয় জীবজন্তু, পোকামাকড়, বুকে হাঁটা প্রাণী আর এমন আরও অনেক কিছুর।"
          }
        ]
      },
      {
        "h": {
          "en": "Herded Home by the Dark",
          "bn": "অন্ধকারের তাড়ায় ঘরে ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari then opens a second heading: others said, the meaning is wa-ma saqa, and what it drove. 'Ikrimah is the main voice. Asked about the verse, he answered: what it drove of darkness, and when it is night, everything goes to its shelter. Another chain has him say that when night comes it drives everything to its shelter. Ad-Dahhak says it is the darkness the night drives along with it as it comes on. One chain from Ibn 'Abbas also has the word drove, though the other chains from him in at-Tabari say gathered.",
            "bn": "এরপর তাবারী দ্বিতীয় মতটি তোলেন। অন্যরা বলেছেন, অর্থ হলো ওয়ামা সাকা, রাত যা হাঁকিয়ে নিয়েছে। এ মতের প্রধান কণ্ঠ ইকরিমা। আয়াতটি নিয়ে প্রশ্ন করা হলে তিনি বলেন, রাত যে অন্ধকার হাঁকিয়ে আনে; রাত হলে সবকিছু নিজের আশ্রয়ে চলে যায়। আরেক সনদে তাঁর কথা: রাত এলে সে সবকিছুকে তার আশ্রয়ের দিকে হাঁকিয়ে নেয়। দাহহাক বলেন, এ হলো সেই অন্ধকার, রাত আসার সময় যা সঙ্গে হাঁকিয়ে আনে। ইবন আব্বাস (রাঃ) থেকেও একটি সনদে ‘হাঁকানো’ শব্দটি এসেছে। তবে তাবারীতে তাঁর অন্য সনদগুলো বলছে ‘জড়ো করা’।"
          },
          {
            "en": "Al-Qurtubi gives 'Ikrimah's view as what it drove of anything to where it shelters, and explains it from usage. Wasq here has the sense of driving off, and from it a driven herd of camels, sheep or donkeys is called wasiqah. He quotes a poet on a tracker following the marks of such a herd. The picture is of the night as a herdsman, walking behind while the animals go ahead of it to their rest. At-Tabari does not argue against this reading, and 'Ikrimah himself is reported under the first heading too, since another chain has him say: what it took into its keeping when night comes.",
            "bn": "কুরতুবী ইকরিমার কথা আনেন এভাবে: রাত যা কিছুকে তার আশ্রয়ের দিকে হাঁকিয়ে নেয়। তারপর আরবদের ব্যবহার দিয়ে কথাটা বোঝান। এখানে ওয়াসক মানে তাড়িয়ে নেওয়া। উট, ভেড়া বা গাধার যে পালকে তাড়িয়ে নেওয়া হয়, তাকে এ থেকেই বলে ওয়াসীকা। এমন পালের পায়ের ছাপ ধরে এগোনো এক অনুসন্ধানীর কথা তিনি কবিতা থেকে শোনান। এ পাঠে রাত যেন এক রাখাল। সে হাঁটছে পেছনে, আর পাল আগে আগে চলেছে বিশ্রামের দিকে। তাবারী এ মতের বিরুদ্ধে কোনো যুক্তি তোলেন না। আর ইকরিমার নাম প্রথম মতের নিচেও আছে, কারণ আরেক সনদে তিনি বলেছেন: রাত এলে সে যা নিজের দখলে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Veiled, or Carried Like a Load",
          "bn": "আড়াল করা, না বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds two further readings, both from Ibn 'Abbas. One is wa-ma janna wa-satara, what it veiled and covered. The other is wa-ma hamala, what it carried, and for this he brings a row of everyday uses. Whatever you have carried, the verb fits it. The Arabs say: I will not do it as long as my eye carries water. A she-camel carrying young is wasiq. A camel given its load, and a palm with a heavy crop, are spoken of with the same root.",
            "bn": "কুরতুবী আরও দুটি অর্থ আনেন, দুটিই ইবন আব্বাস (রাঃ) থেকে। একটি ওয়ামা জান্না ওয়া সাতারা: রাত যা আড়াল করেছে, ঢেকে দিয়েছে। অন্যটি ওয়ামা হামালা: রাত যা বহন করেছে। এই অর্থের পক্ষে তিনি রোজকার কথাবার্তা থেকে একের পর এক নমুনা দেন। আপনি যা-ই বহন করেন, তার বেলায় এ ক্রিয়া চলে। আরবরা বলে, আমার চোখ যতদিন পানি বহন করবে, ততদিন এ কাজ করব না। গর্ভবতী উটনীকে বলে ওয়াসিক। বোঝা চাপানো উট আর ফলে ভরা খেজুরগাছের বেলায়ও আসে একই ধাতুর শব্দ।"
          },
          {
            "en": "What does the night carry? Here again there is more than one answer. Al-Qurtubi relays from Yaman, ad-Dahhak and Muqatil ibn Sulayman that it is darkness, and from Muqatil a further possibility, stars. Al-Baghawi has a near wording from another Muqatil, Ibn Hayyan: what came on of darkness or star. Then al-Qushayri, quoted by al-Qurtubi, brings carrying back to the first meaning. To carry, he says, is to draw together and gather, and once the night has draped things in its darkness it has gathered them. Explained his way, the readings move closer together.",
            "bn": "কিন্তু রাত বহন করে কী? এখানেও উত্তর একাধিক। কুরতুবী ইয়ামান, দাহহাক ও মুকাতিল ইবন সুলাইমান থেকে আনেন: অন্ধকার। মুকাতিল আরেকটি সম্ভাবনার কথাও বলেন: তারা। বাগাভী কাছাকাছি একটি কথা আনেন আরেক মুকাতিল থেকে, তিনি ইবন হাইয়ান: অন্ধকার বা তারা, যা কিছু এগিয়ে আসে। এরপর কুরতুবী কুশাইরীর ব্যাখ্যা শোনান, যা বহন করাকে ফিরিয়ে আনে প্রথম অর্থের কাছে। কুশাইরী বলেন, এখানে বহন করা মানে একসঙ্গে টেনে জড়ো করা। রাত নিজের আঁধারে সবকিছু ঢেকে দেয়, আর ঢেকে দিলেই তার জড়ো করা হয়ে যায়। এ ব্যাখ্যায় অর্থগুলো কাছাকাছি চলে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Grain Sacks and Waiting Camels",
          "bn": "শস্যের বস্তা আর অপেক্ষার উট"
        },
        "p": [
          {
            "en": "The word has a working life outside this verse. At-Tabari says food is called mawsuq when it is packed together in sacks or a container, and that a wasq is a large amount of food gathered, the kind that is measured or weighed. It is said to be sixty sa', he adds, and the report from the Messenger of Allah ﷺ came with it; he names no collection. Al-Qurtubi gives the same measure.",
            "bn": "এ আয়াতের বাইরে শব্দটি খুব সাদামাটা কাজের শব্দ। তাবারী বলেন, বস্তা বা পাত্রে একসঙ্গে ভরা খাদ্যকে বলে মাওসূক। আর ওয়াসক হলো জড়ো করা অনেক খাদ্য, যা মাপা হয় বা ওজন করা হয়। তিনি জানান, বলা হয় এর পরিমাণ ষাট সা', আর আল্লাহর রাসূল ﷺ থেকে বর্ণিত খবরেও এটি এসেছে। কোন হাদীসগ্রন্থে, তা তিনি বলেননি। কুরতুবীও একই পরিমাণ দেন।"
          },
          {
            "en": "One such hadith is well known. Abu Sa'id al-Khudri narrates that the Prophet ﷺ set five wasqs as the amount below which no zakah is due (Sahih al-Bukhari 1405 and Sahih Muslim 979). It is given here in summary, only as a witness that the wasq was a measure. It concerns produce, not the night, and none of the commentaries read here quotes it at this verse. Nor do they attach any sound hadith to the verse itself. Its explanation rests on the early generation and on the language.",
            "bn": "এমন একটি হাদীস সুপরিচিত। আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, নবী ﷺ পাঁচ ওয়াসককে সীমা ধরে দিয়েছেন, এর কমে যাকাত নেই (সহীহ বুখারী ১৪০৫ ও সহীহ মুসলিম ৯৭৯)। ওয়াসক যে একটি মাপের নাম, তার সাক্ষী হিসেবে এখানে হাদীসটির শুধু সারকথা দেওয়া হলো। হাদীসটি ফসল নিয়ে, রাত নিয়ে নয়, আর এখানে পড়া কোনো তাফসীর এ আয়াতে এটি উদ্ধৃত করেনি। আয়াতটির সঙ্গে কোনো সহীহ হাদীসও তারা যুক্ত করেনি। এর ব্যাখ্যা দাঁড়িয়ে আছে প্রথম যুগের মানুষদের কথা আর আরবি ভাষার উপর।"
          },
          {
            "en": "In one report in at-Tabari, Ibn 'Abbas gives the meaning, what it gathered, and then asks: have you not heard the poet's words, mustawsiqatin law yajidna sa'iqa, gathered close, if only they could find a driver (our translation)? The line is about camels. Al-Qurtubi quotes the half before it, which speaks of young she-camels, and al-Baghawi notes that camels are said to istawsaqat when they come together and close up. One short line holds a gathered herd and the driver it lacks, the two pictures the early readings share out between them.",
            "bn": "তাবারীর এক বর্ণনায় ইবন আব্বাস (রাঃ) প্রথমে অর্থ বলেন, রাত যা জড়ো করেছে। তারপর প্রশ্ন করেন: কবির কথা কি শোনোনি, মুসতাওসিকাতিন লাও ইয়াজিদনা সাইকা? অর্থাৎ তারা জড়ো হয়ে আছে, শুধু একজন চালক যদি পেত (আমাদের অনুবাদ)। চরণটি উট নিয়ে। কুরতুবী এর আগের অংশও আনেন, সেখানে আছে কমবয়সী উটনীদের কথা। বাগাভী জানান, উটেরা একত্র হয়ে গায়ে গায়ে মিশে গেলে বলা হয় ইসতাওসাকাত। এক চরণেই পাশাপাশি এসে গেছে জড়ো হওয়া পাল, আর যে তাকে হাঁকিয়ে নেবে তার অভাব। প্রথম যুগের ব্যাখ্যাগুলোও এই দুই ছবিতেই ভাগ হয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Over All Creation",
          "bn": "সব সৃষ্টি জুড়ে এক শপথ"
        },
        "p": [
          {
            "en": "How far does the list go? Al-Qurtubi says that when the night drapes the mountains, trees, seas and earth, and they are gathered to it, it has taken them all in. In the passage that quotes al-Qushayri a wide conclusion follows: this becomes an oath by all created things, since the night encloses them, like the words of Allah, I swear by what you see and what you do not see (69:38 and 69:39). Two small words, ma wasaq, then stand for everything the dark can cover.",
            "bn": "তালিকাটা কতদূর যায়? কুরতুবী বলেন, রাত যখন পাহাড়, গাছ, সাগর আর জমিনকে ঢেকে ফেলে আর সেসব তার কাছে জড়ো হয়, তখন সে সবকিছুকেই নিজের মধ্যে নিয়ে নিল। কুশাইরীর উদ্ধৃতির জায়গাতেই আসে বড় একটি সিদ্ধান্ত: এ শপথ তাহলে সব সৃষ্টির শপথ, কারণ রাত সবাইকে ঘিরে নেয়। একে মেলানো হয় আল্লাহর এ কথার সঙ্গে: আমি শপথ করছি তোমরা যা দেখো তার, আর যা দেখো না তার (৬৯:৩৮ ও ৬৯:৩৯)। ছোট্ট দুটি শব্দ, মা ওয়াসাক। অন্ধকার যা কিছু ঢাকতে পারে, সবই তখন এর মধ্যে এসে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches the same breadth from the word's basic sense, which it gives as piling and gathering. Taken generally, it says, the word embraces every member of the universe that the darkness covers: animals, plants, minerals, mountains, oceans. Then it comes down to what anyone can watch. Things that scatter by daylight go back to their places at night: people to their homes, animals to their habitats, birds to their nests, and traders' goods are piled up in one place.",
            "bn": "মাআরিফুল কুরআন একই বিস্তারে পৌঁছায় শব্দের মূল অর্থ ধরে। তার মতে সে অর্থ হলো স্তূপ করা, জড়ো করা। ব্যাপক অর্থে শব্দটির মধ্যে পড়ে মহাবিশ্বের এমন সবকিছু, যা রাতের আঁধার ঢেকে নেয়: প্রাণী, গাছপালা, খনিজ, পাহাড়, সমুদ্র। তারপর সে নেমে আসে চোখে দেখা দৃশ্যে। দিনের আলোয় যা ছড়িয়ে পড়ে, রাতে তা নিজের জায়গায় ফেরে। মানুষ ফেরে ঘরে, জীবজন্তু তাদের ডেরায়, পাখি বাসায়। ব্যবসার মালপত্রও এক জায়গায় গুছিয়ে রাখা হয়।"
          },
          {
            "en": "The night also has a partner in the oath before it. Mujahid took the glow of 84:16 to mean the day, and Ibn Kathir says what led him to it was the pairing with this verse, as though Allah swore by the light and the darkness. Al-Qurtubi ties the gathering to a mercy named elsewhere, the night for rest and the day for seeking Allah's bounty (28:73). What was spread abroad by day in its comings and goings, he says, the night gathers and draws in. The reflections on 28:72 and 28:73, and on 25:47, follow that mercy further.",
            "bn": "আগের শপথের সঙ্গেও রাতের একটা জোড়া আছে। মুজাহিদ ৮৪:১৬ আয়াতের শাফাকের অর্থ করেছিলেন দিন। ইবন কাসীর বলেন, এ আয়াতের সঙ্গে জোড়া দেখেই তিনি সে অর্থে গেছেন, যেন আল্লাহ আলো আর অন্ধকার দুটিরই শপথ করেছেন। কুরতুবী এই জড়ো করাকে মেলান অন্য এক আয়াতে বলা রহমতের সঙ্গে: রাত বিশ্রামের জন্য, দিন আল্লাহর অনুগ্রহ খোঁজার জন্য (২৮:৭৩)। তিনি বলেন, দিনের চলাফেরায় যা ছড়িয়ে ছিল, রাত তা জড়ো করে, কাছে টেনে নেয়। সেই রহমতের কথা আরও আছে ২৮:৭২ ও ২৮:৭৩ আয়াতের আর ২৫:৪৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deeds a Night Holds",
          "bn": "রাত যেসব আমল ধরে রাখে"
        },
        "p": [
          {
            "en": "One reading changes the question. Al-Baghawi and al-Qurtubi both carry from Sa'id ibn Jubayr: wa-ma 'umila fihi, and what is done in it. Here the night holds deeds as well as creatures. Al-Qurtubi explains which deeds are meant: tahajjud, the night prayer, and asking forgiveness before dawn. He supports it with a line of poetry in which al-wasiq is, he says, the one who works. At-Tabari, for his part, carries from Sa'id the more common answer, what it gathered, so two answers stand under his name.",
            "bn": "একটি ব্যাখ্যায় প্রশ্নটাই বদলে যায়। বাগাভী ও কুরতুবী দুজনেই সাঈদ ইবন জুবাইর থেকে আনেন: ওয়ামা উমিলা ফীহি, রাতে যা করা হয়। এখানে রাত প্রাণীদের সঙ্গে আমলও ধরে রাখে। কোন আমল, কুরতুবী তা বলে দেন: তাহাজ্জুদ, আর শেষরাতের ইস্তিগফার। এর পক্ষে তিনি এক কবির চরণ আনেন, যেখানে ওয়াসিক মানে, তাঁর ভাষায়, যে কাজ করে। তাবারী অবশ্য সাঈদ থেকে বেশি প্রচলিত উত্তরটিই আনেন: রাত যা জড়ো করেছে। তাই তাঁর নামে দুটি উত্তর পাওয়া যায়।"
          },
          {
            "en": "The reflections on 73:1 to 73:6 and on 73:20 speak of praying by night, and the one on 51:18 of those who ask forgiveness before dawn. The rest of this paragraph is a reader's inference from Sa'id's words, not something the commentators say. If his reading is taken, a person who stands in prayer while the house sleeps comes under this oath along with the birds and the hills. Such hours leave no trace in the morning, and often nobody knows of them. Yet the night took them in, and the verse swears by what the night took in.",
            "bn": "রাতের নামাজের কথা আছে ৭৩:১ থেকে ৭৩:৬ আর ৭৩:২০ আয়াতের আলোচনায়। শেষরাতে যাঁরা ক্ষমা চান, তাঁদের কথা আছে ৫১:১৮ আয়াতের আলোচনায়। এ অনুচ্ছেদের বাকি কথাগুলো সাঈদের কথা থেকে একজন পাঠকের অনুমান, তাফসীরকারেরা তা বলেননি। তাঁর ব্যাখ্যা ধরলে, ঘরের সবাই যখন ঘুমিয়ে, তখন যে নামাজে দাঁড়িয়ে আছে, সেও পাখি আর পাহাড়ের সঙ্গে এ শপথের ভেতরে পড়ে। এমন সময়গুলোর কোনো চিহ্ন সকালে থাকে না, অনেক সময় কেউ জানেও না। তবু রাত সেগুলো নিজের মধ্যে নিয়েছে, আর এ আয়াতের শপথ রাত যা নিয়েছে তারই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Evening Finds Me",
          "bn": "সন্ধ্যা আমাকে যেখানে পায়"
        },
        "p": [
          {
            "en": "What follows is a reader's reflection, not a commentator's claim. Side by side, the early readings look like one evening seen through several windows. Things are gathered, herded home, covered, carried, and deeds are done while it lasts. This article has not chosen between them. Much of it can be watched from a doorway tonight: the street emptying, the birds falling quiet, the first stars showing. None of it waits for our order. And we are on the list ourselves, drawn in with the rest.",
            "bn": "এখান থেকে যা বলা হচ্ছে, তা একজন পাঠকের ভাবনা, কোনো তাফসীরকারের কথা নয়। ব্যাখ্যাগুলো পাশাপাশি রাখলে মনে হয়, একই সন্ধ্যাকে কয়েকটা জানালা দিয়ে দেখা হচ্ছে। কোথাও সব জড়ো হচ্ছে, কোথাও ঘরের দিকে হাঁকিয়ে নেওয়া হচ্ছে, কোথাও ঢাকা পড়ছে, কোথাও বয়ে নেওয়া হচ্ছে, আর তারই মধ্যে মানুষের আমল চলছে। এ প্রবন্ধ এর কোনোটিকে বেছে নেয়নি। এর অনেকটাই আজ সন্ধ্যায় দরজায় দাঁড়িয়ে দেখা যায়: রাস্তা ফাঁকা হচ্ছে, পাখিরা চুপ করছে, প্রথম তারাগুলো ফুটছে। কোনোটাই আমাদের হুকুমের অপেক্ষায় থাকে না। আর তালিকায় আমরাও আছি, সবার সঙ্গে আমাদেরও টেনে নেওয়া হয়।"
          },
          {
            "en": "The oaths move on to their answer in 84:19, that people will pass from state to state, and the article on 84:18 follows them there. Tonight a smaller question is enough. The day scattered me among errands, messages and worries. When the dark draws me in, what comes in with me? It could be thanks for a roof and the people under it, or an apology I can still make before I sleep, or a few minutes kept for the hour before dawn. The night will take in something of mine. I would like it to be these.",
            "bn": "শপথগুলো এগিয়ে যায় ৮৪:১৯ আয়াতের জবাবের দিকে: মানুষ এক অবস্থা থেকে আরেক অবস্থায় পার হবে। সে পথের কথা আছে ৮৪:১৮ আয়াতের প্রবন্ধে। আজ রাতের জন্য ছোট একটা প্রশ্নই যথেষ্ট। সারাদিন আমি ছড়িয়ে ছিলাম কাজে, ফোনের বার্তায়, দুশ্চিন্তায়। আঁধার যখন আমাকে ভেতরে টেনে নেয়, আমার সঙ্গে কী আসে? আসতে পারে শুকরিয়া, মাথার উপর ছাদ আর তার নিচের মানুষগুলোর জন্য। আসতে পারে ঘুমের আগে চেয়ে নেওয়া একটা মাফ। আসতে পারে ফজরের আগের জন্য তুলে রাখা কয়েকটা মিনিট। রাত আমার কিছু না কিছু নেবেই। আমি চাই, সে যেন এগুলোই পায়।"
          }
        ]
      }
    ]
  },
  "84:18": {
    "sections": [
      {
        "h": {
          "en": "The Moon at Its Fullest",
          "bn": "চাঁদ যখন ভরপুর"
        },
        "p": [
          {
            "en": "Wa-l-qamari idha ttasaq: and by the moon when it becomes full. Three Arabic words close a run of oaths that began two verses earlier with the glow after sunset. At-Tabari glosses the verse briefly: by the moon when it is complete and even, and says the people of interpretation said the like. His reports follow: from Ibn 'Abbas, when it became even, and by another chain, when it gathered and became even; from 'Ikrimah, when it became even; and from al-Hasan, when it gathered, when it filled.",
            "bn": "ওয়াল কামারি ইযাত্তাসাক: আর চাঁদের শপথ, যখন তা পূর্ণ হয়। আরবিতে মাত্র তিনটি শব্দ। দুই আয়াত আগে সূর্য ডোবার পরের আভা দিয়ে যে শপথের সারি শুরু হয়েছিল, এ আয়াতে তা শেষ হয়। তাবারী সংক্ষেপে অর্থ বলেন: চাঁদের শপথ, যখন তা পূর্ণ ও সমান হয়। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন। তারপর বর্ণনাগুলো আনেন। ইবন আব্বাস (রাঃ) থেকে: যখন তা সমান হয়। আরেক সনদে: যখন তা একত্র হয়ে সমান হয়। ইকরিমা থেকে: যখন সমান হয়। আর হাসান থেকে: যখন একত্র হয়, যখন ভরে ওঠে।"
          },
          {
            "en": "Qatadah's word, carried by at-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir, is istadara: when it became round. Some put a date on it. At-Tabari reports from Sa'id ibn Jubayr, on the thirteenth, and the same from Mujahid by several chains. Al-Baghawi places it in the white days of the month; Ma'arif al-Qur'an speaks of the full moon of the fourteenth night. Ibn Kathir sums up what all these answers mean: its light has been completed and it has become a full moon.",
            "bn": "কাতাদার শব্দটি হলো ইসতাদারা, অর্থাৎ যখন তা গোল হয়ে ওঠে। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই তাঁর এ কথা এনেছেন। কেউ কেউ তারিখও বলে দিয়েছেন। তাবারী সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন: তেরো তারিখে। মুজাহিদ থেকেও কয়েকটি সনদে একই কথা আনেন। বাগাভী একে রাখেন মাসের আইয়ামে বীযে, অর্থাৎ চাঁদের আলোয় উজ্জ্বল দিনগুলোতে। মাআরিফুল কুরআন বলে চৌদ্দ তারিখের পূর্ণ চাঁদের কথা। এসব উত্তরের সারকথা ইবন কাসীর এভাবে বলেন: চাঁদের আলো পূর্ণ হয়েছে, আর তা পূর্ণিমার চাঁদ হয়ে উঠেছে।"
          },
          {
            "en": "As-Sa'di adds appreciation to the definition: the moon has filled with light in becoming full, and that is the most beautiful it ever is and the richest in benefit. None of the commentaries read the verse as anything but the visible moon at its fullest, and at first the oath asks nothing more of the hearer than to look up.",
            "bn": "সা'দী সংজ্ঞার সঙ্গে জুড়ে দেন মুগ্ধতার একটি কথা। তিনি বলেন, পূর্ণিমায় চাঁদ আলোয় ভরে ওঠে, আর তখনই তা সবচেয়ে সুন্দর, সবচেয়ে বেশি উপকারী। কোনো তাফসীরই আয়াতটিকে চোখে দেখা পূর্ণ চাঁদ ছাড়া অন্য কিছু বলে পড়েনি। শপথটি শুরুতে শ্রোতার কাছে এর বেশি কিছু চায় না: একবার মাথা তুলে আকাশের দিকে তাকান।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root, Two Gatherings",
          "bn": "এক ধাতু, দুই জমায়েত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the grammar through the linguist al-Farra': ittisaq is the moon's filling and evenness on the nights of the full moon, a form built from al-wasq, which is gathering. One says wasaqtuhu fa-ttasaqa, I gathered it and it became gathered, as one says wasaltuhu fa-ttasala, I joined it and it became joined. Al-Baghawi agrees on the root. So the moon's word is built from the same letters as the night's word one verse earlier, wa-l-layli wa-ma wasaq, and by the night and what it gathers.",
            "bn": "কুরতুবী ব্যাকরণটা দেন ভাষাবিদ ফাররার সূত্রে। ইত্তিসাক মানে পূর্ণিমার রাতগুলোতে চাঁদের ভরে ওঠা আর সমান হওয়া। শব্দটি গড়া আল-ওয়াসক থেকে, যার অর্থ জড়ো করা। আরবরা বলে ওয়াসাকতুহু ফাত্তাসাকা: আমি তা জড়ো করলাম, আর তা জড়ো হলো। যেমন বলে ওয়াসালতুহু ফাত্তাসালা: আমি তা জুড়লাম, আর তা জুড়ে গেল। বাগাভীও ধাতুর ব্যাপারে একমত। তাহলে চাঁদের শব্দটি তৈরি সেই একই অক্ষরে, যা দিয়ে এক আয়াত আগে রাতের কথা এসেছে: ওয়াল লাইলি ওয়ামা ওয়াসাক, রাতের শপথ এবং সে যা জড়ো করে তার।"
          },
          {
            "en": "At-Tabari explains what the night gathers as every creature with a soul that flew or crept about by day and now settles and grows still. Al-Baghawi says that when night comes on, everything goes back to its shelter. The night gathers its creatures in; then the moon gathers its own light. Ibn Kathir sees the pairing: after summing up the early answers on the moon's fullness, he says it is set as a counterpart to the night and what it gathers. The two gatherings face each other across a single verse.",
            "bn": "রাত কী জড়ো করে, তাবারী তা ব্যাখ্যা করেন এভাবে: দিনের বেলা যত প্রাণী উড়ে বেড়াত বা হেঁটে চলত, সবাই রাতে থিতু হয়, নিশ্চুপ হয়ে যায়। বাগাভী বলেন, রাত নামলে সব কিছু নিজের আশ্রয়ে ফিরে যায়। রাত তার প্রাণীদের ঘরে টেনে আনে, তারপর চাঁদ জড়ো করে নিজের আলো। ইবন কাসীর এই জোড়টা লক্ষ করেন। পূর্ণিমা নিয়ে পূর্বসূরিদের কথার সারাংশ টেনে তিনি বলেন, পূর্ণ চাঁদকে রাখা হয়েছে রাত ও তার জড়ো করা সব কিছুর মুখোমুখি। এক আয়াতের এপারে-ওপারে দুই জমায়েত।"
          },
          {
            "en": "Al-Qurtubi records two more uses of the word. People say amru fulanin muttasiq, so-and-so's affairs are muttasiq, meaning gathered upon what is sound and well ordered; and ittasaqa ash-shay' is said of a thing whose parts follow one another. Ma'arif al-Qur'an makes the same point from the sky: the moon first appears as a very fine arc, and its light grows night after night until it is full. Fullness here is order arriving in sequence.",
            "bn": "কুরতুবী শব্দটির আরও দুটি ব্যবহার উল্লেখ করেন। লোকে বলে, অমুকের কাজকর্ম মুত্তাসিক, মানে ভালোর উপর জড়ো হয়ে আছে, গোছানো আছে। আবার কোনো জিনিসের অংশগুলো একটার পর একটা এলে বলা হয়, জিনিসটা ইত্তাসাকা করেছে। মাআরিফুল কুরআন আকাশ থেকেই একই কথা দেখায়। শুরুতে চাঁদ দেখা দেয় খুব সরু এক বাঁক হয়ে, তারপর রাতের পর রাত তার আলো বাড়ে, শেষে পূর্ণ হয়। পূর্ণতা তাই ধাপে ধাপে আসা এক শৃঙ্খলা।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Opened With La",
          "bn": "‘লা’ দিয়ে খোলা শপথ"
        },
        "p": [
          {
            "en": "The run of oaths opens at verse 16 with fa-la uqsimu, word for word so no, I swear. Al-Qurtubi reads it as so I swear and calls the la a sila, a connecting particle that does not negate. That is the only account of the la in the commentaries consulted for these verses. Then come four witnesses joined by wa: the glow, the night, what the night gathers, and the moon.",
            "bn": "শপথের সারি শুরু হয় ১৬ আয়াতে, ফালা উকসিমু দিয়ে। শব্দে শব্দে এর মানে দাঁড়ায়: তাহলে না, আমি শপথ করছি। কুরতুবী একে পড়েন ‘তাহলে আমি শপথ করছি’ অর্থে। তাঁর মতে এখানে ‘লা’ হলো সিলা, এক সংযোগকারী অব্যয়, যা কোনো কিছু অস্বীকার করে না। এ আয়াতগুলোর জন্য যেসব তাফসীর দেখা হয়েছে, তাতে ‘লা’-এর এ ব্যাখ্যাই এসেছে। এরপর ওয়া দিয়ে জোড়া চারটি সাক্ষী: সন্ধ্যার আভা, রাত, রাত যা জড়ো করে, আর চাঁদ।"
          },
          {
            "en": "Why these four? Ma'arif al-Qur'an answers that each is a change: light leaving, darkness completing the change, scattered things drawn in, and the moon passing through its phases. Together they bear witness to the oath's answer, that the human condition never stays the same. As-Sa'di puts it more briefly: here Allah swears by signs of the night, beginning with the glow that is the remainder of the sun's light and the opening of the night. The moon at its full is the last and brightest of those signs.",
            "bn": "চারটিই কেন? মাআরিফুল কুরআনের উত্তর, প্রতিটিই একেকটা পরিবর্তন। আলো চলে যাচ্ছে, অন্ধকার সেই পরিবর্তন পূর্ণ করছে, ছড়িয়ে থাকা সব কিছু গুটিয়ে আসছে, আর চাঁদ পার হচ্ছে তার একেকটা দশা। চারটি মিলে সাক্ষ্য দেয় শপথের জবাবের পক্ষে: মানুষের অবস্থা কখনো এক রকম থাকে না। সা'দী আরও সংক্ষেপে বলেন, এখানে আল্লাহ রাতের নিদর্শনগুলোর শপথ করেছেন। শুরু করেছেন সেই আভা দিয়ে, যা সূর্যের আলোর অবশিষ্ট অংশ আর রাতের সূচনা। পূর্ণ চাঁদ সেই নিদর্শনগুলোর শেষটি, আর সবচেয়ে উজ্জ্বলটি।"
          },
          {
            "en": "A further note belongs here. The Muyassar, after explaining the oath, adds that a created being may not swear by anything other than Allah, and that whoever does so has fallen into shirk. The Creator swears by His signs to turn attention towards them; the servant swears only by his Lord. The full moon is held up in this verse as a witness to a truth about people, not as something to be revered in itself.",
            "bn": "এখানে আরেকটি কথা বলা দরকার। মুয়াসসার শপথের ব্যাখ্যা দেওয়ার পর যোগ করে, কোনো সৃষ্টির জন্য আল্লাহ ছাড়া অন্য কিছুর নামে শপথ করা জায়েয নয়। কেউ তা করলে সে শিরকে পড়ে যায়। স্রষ্টা নিজের নিদর্শনের শপথ করেন, যাতে মানুষের মনোযোগ সেদিকে যায়। আর বান্দা শপথ করে শুধু তার রবের নামে। এ আয়াতে পূর্ণ চাঁদকে তুলে ধরা হয়েছে মানুষ সম্পর্কে এক সত্যের সাক্ষী হিসেবে, নিজে সম্মান পাওয়ার মতো কিছু হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Red Glow or White",
          "bn": "লাল আভা, না সাদা"
        },
        "p": [
          {
            "en": "Ash-shafaq, the first witness, carries a real difference that reaches into the prayer times. At-Tabari reports three positions: it is the redness on the western horizon, held by a group of the people of Iraq; it is the day, from Mujahid, who said the whole day; and it is a name for both the redness and the whiteness, a word with opposite meanings. On the oath he chooses the day departing. On the shafaq after which 'Isha' may be prayed, he says it is the redness, for a reason given in his book on prayer.",
            "bn": "প্রথম সাক্ষী আশ-শাফাক। এর অর্থ নিয়ে সত্যিকারের এক মতভেদ আছে, যা নামাজের সময় পর্যন্ত গড়ায়। তাবারী তিনটি মত আনেন। এক, শাফাক হলো পশ্চিম দিগন্তের লালিমা। ইরাকের একদল আলেম এ মতের। দুই, শাফাক মানে দিন। এটি মুজাহিদের কথা, তিনি বলেছেন গোটা দিন। তিন, শব্দটি লালিমা ও শুভ্রতা দুটিরই নাম, পরস্পরবিরোধী দুই অর্থের শব্দ। শপথের ক্ষেত্রে তাবারী বেছে নেন বিদায়ী দিনের অর্থ। তবে যে শাফাকের পরে এশার নামাজ পড়া যায়, তাঁর মতে তা লালিমা। এর কারণ তিনি নামাজ বিষয়ক তাঁর গ্রন্থে বলেছেন।"
          },
          {
            "en": "Al-Qurtubi sets out both sides of the jurists' dispute. For the redness he cites Malik through many of his students, a long list of Companions and Successors, and among jurists al-Awza'i, Malik, ash-Shafi'i, Abu Yusuf, Abu Thawr, Ahmad and Ishaq. For the whiteness he reports Ibn 'Abbas, Abu Hurayrah, 'Umar ibn 'Abd al-'Aziz, al-Awza'i, and Abu Hanifah in one of two narrations from him. Ibn 'Abbas, Abu Hurayrah, Ibn 'Umar and al-Awza'i appear in his lists on both sides.",
            "bn": "কুরতুবী ফকীহদের মতভেদের দুই দিকই তুলে ধরেন। লালিমার পক্ষে তিনি আনেন ইমাম মালিককে, তাঁর বহু ছাত্রের সূত্রে। সঙ্গে সাহাবি ও তাবিয়িদের দীর্ঘ তালিকা। ফকীহদের মধ্যে আওযাঈ, মালিক, শাফিঈ, আবু ইউসুফ, আবু সাওর, আহমাদ ও ইসহাক। আর শুভ্রতার পক্ষে তিনি উল্লেখ করেন ইবন আব্বাস (রাঃ), আবু হুরায়রা (রাঃ), উমর ইবন আব্দুল আযীয ও আওযাঈকে, এবং আবু হানীফার দুই বর্ণনার একটিতে তাঁকে। ইবন আব্বাস, আবু হুরায়রা, ইবন উমর (রাঃ) ও আওযাঈর নাম তাঁর তালিকায় দুই দিকেই এসেছে।"
          },
          {
            "en": "Al-Qurtubi himself prefers the redness, saying most Companions, Successors and jurists hold it and that Arabic usage, the word's origin and the Sunnah support it. Ibn Kathir leans the same way through the lexicographers al-Khalil and al-Jawhari. Muslim records from 'Abdullah ibn 'Amr that the Prophet ﷺ, listing the prayer times, said: 'When you pray Maghrib, its time is until the twilight has disappeared' (Sahih Muslim 612). The hadith names the shafaq without naming its colour, and that is where the two views part. Both are held by recognised imams, and this article takes neither side.",
            "bn": "কুরতুবী নিজে লালিমার মত পছন্দ করেন। তাঁর যুক্তি, অধিকাংশ সাহাবি, তাবিয়ি ও ফকীহ এ মতের, আর আরবদের ব্যবহার, শব্দের উৎস ও সুন্নাহ এর পক্ষে সাক্ষ্য দেয়। ইবন কাসীরও অভিধানবিদ খলীল ও জাওহারীর সূত্রে একই দিকে ঝোঁকেন। ইমাম মুসলিম আব্দুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ নামাজের সময়গুলো বলতে গিয়ে বলেছেন: ‘যখন তোমরা মাগরিব পড়ো, তার সময় শাফাক অদৃশ্য হওয়া পর্যন্ত’ (সহীহ মুসলিম ৬১২)। হাদীসে শাফাকের নাম আছে, রঙের উল্লেখ নেই। মতভেদের শুরু ঠিক সেখান থেকে। দুই মতই স্বীকৃত ইমামদের, আর এ লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Moon Kept Time",
          "bn": "চাঁদ যখন সময়ের মাপকাঠি"
        },
        "p": [
          {
            "en": "The moon of this verse turns up inside the twilight dispute itself. Al-Qurtubi argues that the whiteness cannot serve as the measure because it has no fixed end. He reports al-Khalil saying that he climbed the lighthouse of Alexandria, watched the whiteness, and saw it pass from horizon to horizon without setting. Since its time could not be fixed, al-Qurtubi's own scholars said, it was not taken into account. He then cites a report from the Sunan of Abu Dawud.",
            "bn": "এ আয়াতের চাঁদ শাফাকের মতভেদের ভেতরেও এসে হাজির হয়। কুরতুবীর যুক্তি, শুভ্রতাকে মাপকাঠি করা যায় না, কারণ তার কোনো নির্দিষ্ট শেষ নেই। তিনি খলীলের কথা আনেন। খলীল আলেকজান্দ্রিয়ার বাতিঘরে উঠে শুভ্রতার দিকে তাকিয়ে ছিলেন। দেখলেন, তা এক দিগন্ত থেকে আরেক দিগন্তে সরে যাচ্ছে, কিন্তু ডুবছে না। কুরতুবীর মাযহাবের আলেমরা বলেছেন, যার সময় নির্দিষ্ট করা যায় না, তা হিসাবে ধরা হয় না। এরপর তিনি আবু দাউদের সুনান থেকে একটি বর্ণনা আনেন।"
          },
          {
            "en": "An-Nu'man ibn Bashir said: 'I am the one who is best informed of the time of this prayer, i.e. the night prayer. The Messenger of Allah ﷺ used to offer it at the hour when the moon went down on its third night' (Sunan Abi Dawud 419). Abu Dawud records it without a grading. Al-Qurtubi calls this a fixing of the time. It is a quiet picture: a Companion telling the hour of 'Isha' by where the young moon stood in the evening sky.",
            "bn": "নুমান ইবন বাশীর (রাঃ) বলেছেন: ‘এই নামাজ, অর্থাৎ এশার নামাজের সময় সম্পর্কে আমি সবচেয়ে ভালো জানি। আল্লাহর রাসূল ﷺ মাসের তৃতীয় রাতে চাঁদ যখন ডুবে যেত, সেই সময় এ নামাজ আদায় করতেন’ (সুনান আবি দাউদ ৪১৯)। আবু দাউদ এর কোনো মান উল্লেখ করেননি। কুরতুবী একে বলেন সময়ের নির্ধারণ। ছবিটা শান্ত: একজন সাহাবি সন্ধ্যার আকাশে নতুন চাঁদের অবস্থান দেখে এশার সময় চিনিয়ে দিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "You Alone, or All of You",
          "bn": "শুধু আপনি, নাকি সবাই"
        },
        "p": [
          {
            "en": "The oath's answer comes in verse 19: la-tarkabunna tabaqan 'an tabaq. The verb is read in two ways, and the commentators name the readers. At-Tabari gives la-tarkabanna, with fatha on the ba', to 'Umar ibn al-Khattab, Ibn Mas'ud and his companions, Ibn 'Abbas, and most readers of Makkah and Kufah. Al-Baghawi names the people of Makkah, Hamzah and al-Kisa'i, and al-Qurtubi's list includes Ibn Kathir, Hamzah and al-Kisa'i. In this reading the address is singular: you, O Muhammad, will surely ride.",
            "bn": "শপথের জবাব আসে ১৯ আয়াতে: লাতারকাবুন্না তাবাকান আন তাবাক। ক্রিয়াটি দুইভাবে পড়া হয়, আর তাফসীরকারেরা পাঠকারীদের নাম বলে দেন। তাবারীর বর্ণনায় ‘বা’ অক্ষরে যবর দিয়ে লাতারকাবান্না পড়েছেন উমর ইবনুল খাত্তাব (রাঃ), ইবন মাসউদ (রাঃ) ও তাঁর শিষ্যরা, ইবন আব্বাস (রাঃ), আর মক্কা ও কুফার অধিকাংশ কারী। বাগাভী নাম বলেন মক্কাবাসী, হামযা ও কিসাঈর। কুরতুবীর তালিকায় আছেন ইবন কাসীর, হামযা ও কিসাঈ। এ পাঠে সম্বোধন একবচনে: হে মুহাম্মাদ, আপনি অবশ্যই আরোহণ করবেন।"
          },
          {
            "en": "The other reading is la-tarkabunna, with damma on the ba', plural and addressed to people at large. At-Tabari gives it to most readers of Madinah and some Kufans; al-Baghawi says the rest read it so. Al-Qurtubi notes that Abu 'Ubayd and Abu Hatim chose it, because the meaning fits people better after the verses on those given their record. Al-Baghawi adds the verse that follows, which asks what is the matter with them.",
            "bn": "অন্য পাঠটি হলো লাতারকাবুন্না, ‘বা’ অক্ষরে পেশ দিয়ে। এটি বহুবচন, সম্বোধন সব মানুষকে। তাবারীর বর্ণনায় মদীনার অধিকাংশ কারী ও কুফার কেউ কেউ এভাবে পড়েছেন। বাগাভী বলেন, বাকিরা এভাবেই পড়েছেন। কুরতুবী জানান, আবু উবাইদ ও আবু হাতিম এ পাঠ বেছে নিয়েছেন। কারণ, যাদের আমলনামা দেওয়া হবে তাদের কথার পর অর্থটা মানুষের সঙ্গেই বেশি মেলে। বাগাভী যোগ করেন পরের আয়াতটি, যেখানে প্রশ্ন: তাদের কী হলো?"
          },
          {
            "en": "At-Tabari himself prefers the fatha reading, since the early interpreters explained the verse on it, while granting that the other readings have meanings that can be understood. Yet he does not narrow the meaning. Though the address is turned to the Messenger ﷺ, he says, all people are intended, and they will meet state after state of the hardships of the Day of Resurrection, because the verses before and after speak to everyone. Al-Qurtubi, after listing the meanings, gives his own verdict in a single short line: all of it is meant.",
            "bn": "তাবারী নিজে যবরওয়ালা পাঠটিকে অগ্রাধিকার দেন। কারণ, পূর্বসূরি তাফসীরকারেরা এ পাঠ ধরেই আয়াতের ব্যাখ্যা করেছেন। সঙ্গে তিনি মেনে নেন যে অন্য পাঠগুলোরও বোধগম্য অর্থ আছে। তবে অর্থটা তিনি সংকুচিত করেন না। তাঁর কথায়, সম্বোধন রাসূল ﷺ-এর দিকে হলেও উদ্দেশ্য সব মানুষ। কিয়ামতের দিনের কঠিন অবস্থাগুলো তারা একটার পর একটা পার হবে। কেননা আগের ও পরের আয়াতে সবাইকেই সম্বোধন করা হয়েছে। কুরতুবী অর্থগুলো গুনে শেষে ছোট্ট এক রায় দেন: সবগুলোই উদ্দেশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ibn 'Abbas Said of It",
          "bn": "ইবন আব্বাস (রাঃ) যা বললেন"
        },
        "p": [
          {
            "en": "Al-Bukhari records from Mujahid that Ibn 'Abbas said of la-tarkabunna tabaqan 'an tabaq: 'from one state to another. That concerns your Prophet' (Sahih al-Bukhari 4940). The Arabic is halan ba'da hal, qala hadha nabiyyukum, and Ibn Kathir weighs two ways of reading its last words. Either your Prophet is the one who said it, so that Ibn 'Abbas heard this explanation from him ﷺ, which Ibn Kathir thinks the more apparent; or this means your Prophet, so that the verse speaks about him.",
            "bn": "ইমাম বুখারী মুজাহিদের সূত্রে বর্ণনা করেন, ইবন আব্বাস (রাঃ) লাতারকাবুন্না তাবাকান আন তাবাক সম্পর্কে বলেছেন: ‘এক অবস্থা থেকে আরেক অবস্থায়। এটা তোমাদের নবী সম্পর্কে’ (সহীহ বুখারী ৪৯৪০)। আরবি পাঠ হলো হালান বা'দা হাল, কালা হাযা নাবিয়্যুকুম। শেষ শব্দগুলো দুইভাবে পড়া যায়, ইবন কাসীর দুটিই বিবেচনা করেন। একটি পাঠে, কথাটি তোমাদের নবী ﷺ বলেছেন, অর্থাৎ ইবন আব্বাস এ ব্যাখ্যা তাঁর কাছ থেকে শুনেছেন। ইবন কাসীরের কাছে এটিই বেশি স্পষ্ট। আরেকটি পাঠে, ‘এটা’ মানে তোমাদের নবী, অর্থাৎ আয়াতটি তাঁর সম্পর্কেই।"
          },
          {
            "en": "Ibn Kathir supports the second sense with a report through Shu'bah, also carried by at-Tabari, in which Ibn 'Abbas said of the verse, Muhammad ﷺ, and with the fatha reading itself. Either way, the sound report attached to this verse gives its meaning in three Arabic words, state after state. A longer narration from Jabir, relayed by Abu Nu'aim and Ibn Abi Hatim and quoted by al-Qurtubi and Ma'arif al-Qur'an, raises a phrase of this verse to the Prophet ﷺ; Ibn Kathir calls it munkar, with weak narrators in its chain. It is noted only so the reader knows of it; nothing is built on it.",
            "bn": "দ্বিতীয় অর্থের পক্ষে ইবন কাসীর আনেন শু'বার সূত্রে একটি বর্ণনা, যা তাবারীতেও আছে। তাতে ইবন আব্বাস (রাঃ) আয়াতটি সম্পর্কে বলেছেন: মুহাম্মাদ ﷺ। সঙ্গে আনেন যবরওয়ালা পাঠটিও। যেভাবেই পড়া হোক, এ আয়াতের সঙ্গে যুক্ত সহীহ বর্ণনাটি অর্থ বলে দেয় আরবি তিনটি শব্দে: অবস্থার পর অবস্থা। জাবির (রাঃ) থেকে আরেকটি দীর্ঘ বর্ণনা আবু নুআইম ও ইবন আবী হাতিম এনেছেন, কুরতুবী ও মাআরিফুল কুরআন তা উদ্ধৃত করেছে। তাতে এ আয়াতের একটি অংশ নবী ﷺ-এর মুখে তুলে দেওয়া হয়েছে। ইবন কাসীর একে মুনকার বলেছেন, তাঁর মতে এর সনদে দুর্বল বর্ণনাকারী আছে। পাঠক যেন জানেন যে এমন বর্ণনা আছে, শুধু সে জন্য এর উল্লেখ। এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Layer Upon Layer, Then a Question",
          "bn": "স্তরের পর স্তর, তারপর প্রশ্ন"
        },
        "p": [
          {
            "en": "The early generation read the layers in several ways, and al-Qurtubi's verdict lets them stand together. Ash-Sha'bi: you will ride, O Muhammad, heaven after heaven, which Ibn Kathir takes as the Night Journey. Ibn Mas'ud: the sky itself, colour after colour. 'Ikrimah: weaned after nursing, old after young. Al-Hasan: ease after hardship, wealth after poverty, health after sickness, and back again. As-Sa'di sees in these shifting layers proof that Allah alone is worshipped, and that the servant is poor and powerless under His governance.",
            "bn": "পূর্বসূরিরা এই স্তরগুলো নানাভাবে পড়েছেন, আর কুরতুবীর রায় সবগুলোকে পাশাপাশি থাকতে দেয়। শা'বী বলেন: হে মুহাম্মাদ, আপনি আসমানের পর আসমানে আরোহণ করবেন। ইবন কাসীরের মতে এর দ্বারা ইসরার রাত বোঝানো হয়েছে। ইবন মাসউদ (রাঃ) বলেন: আকাশ নিজেই, রঙের পর রঙ বদলাবে। ইকরিমা: দুধ খাওয়া শিশু থেকে দুধ ছাড়া শিশু, যুবক থেকে বৃদ্ধ। হাসান: কষ্টের পর স্বস্তি, দারিদ্র্যের পর সচ্ছলতা, অসুখের পর সুস্থতা, আবার উল্টোটাও। সা'দী এই বদলে যাওয়া স্তরগুলোতে প্রমাণ দেখেন যে ইবাদতের যোগ্য একমাত্র আল্লাহ, আর বান্দা তাঁর ব্যবস্থাপনার অধীনে অভাবী ও অসহায়।"
          },
          {
            "en": "Verse 20 then asks: so what is the matter with them that they do not believe? Ibn Kathir explains it as what prevents them from believing in Allah, His Messenger and the Last Day. It describes those the passage describes and licenses nothing against any living person. For the hearer, the moon is a gentler mirror: it gathers its light over many nights, holds it briefly, and lets it go. No state stays; every stage leads on towards the meeting with Him.",
            "bn": "এরপর ২০ আয়াত প্রশ্ন করে: তাদের কী হলো যে তারা ঈমান আনে না? ইবন কাসীর ব্যাখ্যা করেন, আল্লাহ, তাঁর রাসূল ও আখিরাতের উপর ঈমান আনতে তাদের বাধা কোথায়। আয়াতটি যাদের কথা বলছে, শুধু তাদেরই বর্ণনা দেয়। কোনো জীবিত মানুষের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। শ্রোতার জন্য চাঁদ বরং এক কোমল আয়না। বহু রাত ধরে সে আলো জমায়, অল্প সময় ধরে রাখে, তারপর ছেড়ে দেয়। কোনো অবস্থাই থাকে না। প্রতিটি ধাপ এগিয়ে নিয়ে যায় তাঁর সঙ্গে সাক্ষাতের দিকে।"
          }
        ]
      }
    ]
  },
  "84:19": {
    "sections": [
      {
        "h": {
          "en": "Four Words, One Long Road",
          "bn": "চারটি শব্দ, দীর্ঘ এক পথ"
        },
        "p": [
          {
            "en": "La-tarkabunna tabaqan 'an tabaq: you will surely pass from stage to stage. The Arabic is four words, and as-Sa'di names their place: this is the thing sworn to, the answer to the oaths by the glow, the night and the full moon in 84:16, 84:17 and 84:18. Ma'arif al-Qur'an derives the verb from rukub, to mount, and explains tabaq as a stage. People keep mounting stage after stage, it says, and never remain in the same condition all the time.",
            "bn": "লাতারকাবুন্না তাবাকান আন তাবাক: তোমরা অবশ্যই এক ধাপ থেকে আরেক ধাপে পৌঁছাবে। আরবিতে শব্দ মাত্র চারটি। এর জায়গাটা সা'দী চিনিয়ে দেন: শপথ করা হয়েছে এ কথার উপরেই। ৮৪:১৬, ৮৪:১৭ ও ৮৪:১৮ আয়াতে গোধূলির লালিমা, রাত আর পূর্ণ চাঁদের যে শপথ, এটাই তার জবাব। মাআরিফুল কুরআন বলে, ক্রিয়াটি এসেছে রুকূব থেকে, অর্থ আরোহণ করা, আর তাবাক মানে ধাপ। মানুষ একের পর এক ধাপে উঠতে থাকে, সব সময় এক অবস্থায় কখনোই থাকে না।"
          },
          {
            "en": "Al-Baghawi settles the small word between the two nouns in a line: 'an here means after. One of al-Qurtubi's parsings makes the phrase a stage that passes beyond another stage. The verse itself names no stage and gives no number. The commentators fill it in, and they differ on two questions: who is being spoken to, and what the stages are. The reflection on 84:18 sums up both in brief; this one adds the answers and the names it leaves out.",
            "bn": "দুই তাবাকের মাঝখানের ছোট্ট শব্দটির অর্থ বাগাভী এক কথায় বলে দেন: এখানে আন মানে পরে। কুরতুবীর একটি বিশ্লেষণে কথাটি দাঁড়ায় এমন এক ধাপ, যা আরেক ধাপকে পেরিয়ে যায়। আয়াত নিজে কোনো ধাপের নাম বলে না, কোনো সংখ্যাও দেয় না। সেই জায়গাটা ভরেছেন তাফসীরকারেরা, আর তাঁদের মতভেদ দুটি প্রশ্নে: কথাটা কাকে বলা হচ্ছে, আর ধাপগুলো কী। ৮৪:১৮ আয়াতের লেখায় দুটোরই সংক্ষিপ্ত সার আছে। যেসব উত্তর ও নাম সেখানে আসেনি, এ লেখা সেগুলো যোগ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Arabs Called Tabaq",
          "bn": "আরবরা যাকে তাবাক বলত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the uses of the word. Its sense here is hal, a state, and he quotes al-Aqra' ibn Habis of Tamim, who says in a line of verse that he has tasted whatever time has to give, and that one tabaq has driven him on to another. The word is also said of a crowd of people or a swarm of locusts. Al-'Abbas (RA), praising the Prophet ﷺ in verse, uses it for a generation of people.",
            "bn": "শব্দটির নানা ব্যবহার কুরতুবী এক জায়গায় জড়ো করেন। এখানে এর অর্থ হাল, মানে অবস্থা। প্রমাণ হিসেবে তিনি তামীম গোত্রের আকরা ইবন হাবিসের একটি পঙক্তি আনেন। কবি বলছেন, সময়ের যা কিছু দেওয়ার আছে সবই তিনি চেখে দেখেছেন, আর এক তাবাক তাঁকে তাড়িয়ে নিয়ে গেছে আরেক তাবাকের দিকে। একদল মানুষ বা এক ঝাঁক পঙ্গপালকেও তাবাক বলা হয়। আব্বাস (রাঃ) নবী ﷺ-এর প্রশংসায় বলা কবিতায় শব্দটি এনেছেন মানুষের এক প্রজন্ম অর্থে।"
          },
          {
            "en": "There is a darker use, and at-Tabari ends his comment on the verse with it. The Arabs say that a man has fallen into banat tabaq, the daughters of tabaq, when he has fallen into a severe affair. Al-Qurtubi adds that a grave calamity is called umm tabaq, and he traces the expression to snakes, because a snake coils itself up.",
            "bn": "শব্দটির একটা অন্ধকার ব্যবহারও আছে, আয়াতের আলোচনা তাবারী শেষ করেন সেটি দিয়েই। কেউ কঠিন বিপাকে পড়লে আরবরা বলে, সে বানাতু তাবাকের মধ্যে পড়েছে, অর্থাৎ তাবাকের কন্যাদের মধ্যে। কুরতুবী যোগ করেন, বড় বিপদকে বলা হয় উম্মু তাবাক। তাঁর মতে কথাটির গোড়ায় আছে সাপ, কারণ সাপ কুণ্ডলী পাকিয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel, Two Addressees",
          "bn": "এক হরকত, দুই সম্বোধন"
        },
        "p": [
          {
            "en": "Two readings are transmitted, and one vowel separates them. With a fatha the address is to one person; with a damma it is to people as a whole. Who read each, which of them at-Tabari and others preferred, and the sound report from Ibn 'Abbas in al-Bukhari (4940) are all in the reflection on 84:18. As-Sa'di and al-Muyassar explain the verse with the words O people. This reflection takes no side.",
            "bn": "পাঠ দুটি, আর তাদের আলাদা করে একটিমাত্র হরকত। যবর দিয়ে পড়লে সম্বোধন একজনকে, পেশ দিয়ে পড়লে সব মানুষকে। কোন পাঠ কার, তাবারী ও অন্যরা কোনটি পছন্দ করেছেন, আর বুখারীতে (৪৯৪০) ইবন আব্বাস (রাঃ) থেকে আসা সহীহ বর্ণনাটি, সবই আছে ৮৪:১৮ আয়াতের লেখায়। সা'দী ও মুয়াসসার আয়াতটির ব্যাখ্যা করেন ‘হে মানুষ’ বলে। এ লেখা কোনো পক্ষ নিচ্ছে না।"
          },
          {
            "en": "The singular is first explained as you, O Muhammad. Al-Qurtubi records another way to hear the same vowel, under it is said: you, O human being, will pass through state after state, from being a drop, a clot and a lump of flesh to being alive and dead, rich and poor. The one addressed is then the human being of 84:6, who toils towards his Lord, and that noun, he says, means people.",
            "bn": "একজনকে সম্বোধনের প্রথম ব্যাখ্যা হলো: হে মুহাম্মাদ, আপনি। একই হরকত অন্যভাবেও শোনা যায়, কুরতুবী তা আনেন ‘বলা হয়’ কথাটি দিয়ে: হে মানুষ, তুমি অবস্থার পর অবস্থা পার হবে। ছিলে শুক্রবিন্দু, জমাট রক্ত, মাংসপিণ্ড, তারপর জীবিত ও মৃত, ধনী ও গরিব। তখন সম্বোধন ৮৪:৬ আয়াতের সেই মানুষকে, যে তার রবের দিকে খেটে চলেছে। কুরতুবী বলেন, সেখানে শব্দটির অর্থ সব মানুষ।"
          },
          {
            "en": "The explanation with the longest list of names in at-Tabari does not say which stage is meant. It is simply state after state, and he carries it from Ibn 'Abbas, 'Ikrimah, al-Hasan, Murrah, Sa'id, Mujahid, Qatadah and ad-Dahhak. From Ibn 'Abbas, al-Hasan, Qatadah and ad-Dahhak he also has station after station, and from Mujahid affair after affair. These words leave the stages open. The answers below name them.",
            "bn": "তাবারীতে যে ব্যাখ্যার সঙ্গে সবচেয়ে বেশি নাম আছে, তা কোন ধাপ সেটা বলে না। কথাটা শুধু এই: অবস্থার পর অবস্থা। তিনি এটি আনেন ইবন আব্বাস (রাঃ), ইকরিমা, হাসান, মুররা, সাঈদ, মুজাহিদ, কাতাদা ও দাহহাক থেকে। ইবন আব্বাস (রাঃ), হাসান, কাতাদা ও দাহহাক থেকে তিনি আরও আনেন মনযিলের পর মনযিল, আর মুজাহিদ থেকে বিষয়ের পর বিষয়। এসব কথায় ধাপগুলো খোলা থাকে। নিচের উত্তরগুলো সেগুলোর নাম বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavens, or the Sky Itself",
          "bn": "আসমানের পর আসমান, নাকি আকাশ"
        },
        "p": [
          {
            "en": "Among those who heard the Prophet ﷺ addressed, some took the stages to be the heavens. At-Tabari reports this from al-Hasan and Abu al-'Aliyah through Qatadah, from Masruq, from ash-Sha'bi, and from 'Abdullah, whose wording is heaven above heaven. Al-Baghawi names ash-Sha'bi and Mujahid, and quotes al-Kalbi: you ascend through them. He also allows a related sense, degree after degree and rank after rank in nearness to Allah, and al-Qurtubi gives similar words under ash-Sha'bi's name. Ibn Kathir's note on this view is in the reflection on 84:18.",
            "bn": "যাঁরা মনে করেন কথাটা নবী ﷺ-কে বলা, তাঁদের কেউ কেউ ধাপ বলতে বুঝেছেন আসমানগুলোকে। তাবারী এ মত আনেন কাতাদার সূত্রে হাসান ও আবুল আলিয়া থেকে, আরও আনেন মাসরূক, শা'বী আর আবদুল্লাহ থেকে। আবদুল্লাহর শব্দ হলো আসমানের উপর আসমান। বাগাভী নাম করেন শা'বী ও মুজাহিদের, আর কালবীর কথা উদ্ধৃত করেন: আপনি সেগুলোতে আরোহণ করবেন। কাছাকাছি আরেকটি অর্থের সুযোগও তিনি রাখেন: আল্লাহর নৈকট্যে স্তরের পর স্তর, মর্যাদার পর মর্যাদা। কুরতুবী প্রায় একই কথা আনেন শা'বীর নামে। এ মত নিয়ে ইবন কাসীরের মন্তব্যটি আছে ৮৪:১৮ আয়াতের লেখায়।"
          },
          {
            "en": "A different view looks at the sky itself. At-Tabari carries it from Ibn Mas'ud: the sky is now like oil, now split. Al-Baghawi passes the view on under it is said, without a name. Al-Qurtubi links it to the states in which Allah describes the sky, its splitting and its rolling up among them. The surah opens on that very scene, in 84:1.",
            "bn": "আরেকটি মত তাকায় খোদ আকাশের দিকে। তাবারী তা বর্ণনা করেন ইবন মাসউদ (রাঃ) থেকে: আকাশ কখনো হবে তেলের মতো, কখনো ফেটে যাবে। বাগাভী মতটি আনেন ‘বলা হয়’ বলে, কারও নাম না নিয়ে। কুরতুবী একে মেলান আকাশের সেই অবস্থাগুলোর সঙ্গে, যার বর্ণনা আল্লাহ দিয়েছেন। তার মধ্যে আছে আকাশের ফেটে যাওয়া আর গুটিয়ে যাওয়া। এ সূরা শুরুই হয় সেই দৃশ্য দিয়ে, ৮৪:১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nursling, Youth, Old Man",
          "bn": "দুধের শিশু থেকে বৃদ্ধ"
        },
        "p": [
          {
            "en": "Another group of answers stays with ordinary life. 'Ikrimah's, in al-Baghawi's wording, is a ladder of ages: a nursling, then weaned, then a boy, then a youth, then an old man. Al-Hasan's pairs, such as ease and hardship, are in the reflection on 84:18. 'Ata' says: once poor, once rich. Makhul counts by twenty years. In each such span, as Ibn Kathir has it, you bring about something you were not upon before; in al-Qurtubi's wording, you find it.",
            "bn": "আরেক গুচ্ছ উত্তর থাকে সাধারণ জীবনের ভেতরেই। বাগাভীর বর্ণনায় ইকরিমার উত্তর বয়সের এক সিঁড়ি: দুধের শিশু, তারপর দুধ ছাড়া শিশু, তারপর বালক, তারপর যুবক, তারপর বৃদ্ধ। হাসানের জোড়াগুলো, যেমন কষ্ট ও স্বস্তি, আছে ৮৪:১৮ আয়াতের লেখায়। আতা বলেন: কখনো গরিব, কখনো ধনী। মাকহুল হিসাব করেন বিশ বছর ধরে। ইবন কাসীরের শব্দে, প্রতি বিশ বছরে তোমরা এমন কিছু ঘটাও যা আগে তোমাদের মধ্যে ছিল না। কুরতুবীর শব্দে, তোমরা এমন কিছু পাও।"
          },
          {
            "en": "As-Sa'di and al-Muyassar begin earlier and end later, from the drop to the raising; the stages of the womb belong to 22:5 and its reflection. After birth as-Sa'di counts a newborn and a child, then a child who can tell things apart, then a person for whom the pen of responsibility runs, with command and prohibition, then death, raising and recompense for deeds. In his list growing up means becoming answerable, and death is a stage but not the last.",
            "bn": "সা'দী ও মুয়াসসার শুরু করেন আরও আগে, শেষ করেন আরও পরে, শুক্রবিন্দু থেকে পুনরুত্থান পর্যন্ত। মায়ের গর্ভের ধাপগুলোর জায়গা ২২:৫ আয়াত ও তার লেখায়। জন্মের পর সা'দী গোনেন নবজাতক, শিশু, তারপর ভালোমন্দ চিনতে পারা শিশু। এরপর সেই মানুষ, যার উপর দায়িত্বের কলম চলে, সঙ্গে আদেশ ও নিষেধ। তারপর মৃত্যু, পুনরুত্থান আর আমলের প্রতিদান। তাঁর তালিকায় বড় হওয়া মানে জবাবদিহির যোগ্য হওয়া, আর মৃত্যু একটা ধাপ, কিন্তু শেষ ধাপ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Stages Beyond the Grave",
          "bn": "কবরের ওপারের ধাপগুলো"
        },
        "p": [
          {
            "en": "At-Tabari's own choice is told in the reflection on 84:18. In short, he holds that the Prophet ﷺ is addressed and all people are meant, and that the states are the hardships and terrors of the Day of Resurrection. That preference is his. Al-Baghawi, explaining the damma, also speaks of affair after affair in the standing of the Resurrection, where conditions turn people about until their state in the Hereafter differs from their state in this world.",
            "bn": "তাবারীর নিজের পছন্দের কথা বলা আছে ৮৪:১৮ আয়াতের লেখায়। সংক্ষেপে তাঁর মত, সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য সব মানুষ, আর অবস্থাগুলো হলো কিয়ামতের দিনের নানা কষ্ট ও ভয়াবহতা। এ পছন্দ তাঁর নিজের। পেশের পাঠ ব্যাখ্যা করতে গিয়ে বাগাভীও বলেন কিয়ামতের ময়দানে একের পর এক বিষয়ের কথা। সেখানে অবস্থাগুলো মানুষকে ওলটপালট করে দেবে, ফলে দুনিয়ায় তারা যে হালে ছিল আখিরাতে আর সেই হালে থাকবে না।"
          },
          {
            "en": "Through 'Amr ibn Dinar, al-Baghawi reports from Ibn 'Abbas: hardships and the terrors of death, then the raising, then the presentation. Muqatil says death, then life. Ibn Zayd, in at-Tabari, says the Hereafter after the first life. Ma'arif al-Qur'an, commenting on this passage, answers those who assume that death or the grave is the final stage: the grave is only a waiting room before the far larger world to come.",
            "bn": "আমর ইবন দীনারের সূত্রে বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন: কষ্ট আর মৃত্যুর ভয়াবহতা, তারপর পুনরুত্থান, তারপর আল্লাহর সামনে পেশ হওয়া। মুকাতিল বলেন: মৃত্যু, তারপর জীবন। তাবারীর বর্ণনায় ইবন যায়দ বলেন: প্রথম জীবনের পর আখিরাত। কেউ কেউ ধরে নেয়, মৃত্যু বা কবরই শেষ ধাপ। এ আয়াতগুলোর আলোচনায় মাআরিফুল কুরআন তাদের জবাব দেয়: কবর কেবল এক অপেক্ষার ঘর, সামনে আছে এর চেয়ে অনেক বড় এক জগৎ।"
          },
          {
            "en": "Sa'id ibn Jubayr sees ranks exchanged. In Ibn Kathir's report, some whose standing was low in this world rise in the Hereafter, and others who were noble in this world are brought low there. He names no one, so the saying cannot be used to guess the end of anyone we know. It does take away the habit of reading a person's worth before Allah from the step they happen to stand on today.",
            "bn": "সাঈদ ইবন জুবাইর এখানে দেখেন মর্যাদার অদলবদল। ইবন কাসীরের বর্ণনায় তিনি বলেন, দুনিয়ায় যাদের অবস্থান ছিল নিচু, এমন কিছু লোক আখিরাতে উপরে উঠবে। আবার দুনিয়ায় সম্ভ্রান্ত ছিল, এমন কিছু লোক সেখানে নিচে নামবে। তিনি কারও নাম করেননি, তাই চেনা কোনো মানুষের পরিণতি আন্দাজ করতে এ কথা খাটানো যায় না। তবে একটা অভ্যাস এতে ভাঙে: কেউ আজ যে সিঁড়িতে দাঁড়িয়ে, তা দেখে আল্লাহর কাছে তার দাম মাপা।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Where Others Walked",
          "bn": "অন্যদের চলা পথে হাঁটা"
        },
        "p": [
          {
            "en": "Some heard in the verse the ways of earlier peoples. As-Suddi, in Ibn Kathir, says: the deeds of those before you, stage after stage. Abu 'Ubaydah, in al-Baghawi, says: the ways of those before you and their states. Al-Qurtubi also lists the way of those before you among the possible senses. These sayings are addressed to the listener. Neither they nor the verse license anything against any living person or community.",
            "bn": "কেউ কেউ আয়াতটিতে শুনেছেন আগের যুগের মানুষদের পথের কথা। ইবন কাসীরের বর্ণনায় সুদ্দী বলেন: তোমাদের আগের লোকদের কাজ, ধাপের পর ধাপ। বাগাভীর বর্ণনায় আবু উবাইদা বলেন: তোমাদের আগের লোকদের পথ আর তাদের অবস্থা। সম্ভাব্য অর্থগুলোর মধ্যে কুরতুবীও আগের লোকদের পথের কথা রাখেন। এসব কথা বলা হয়েছে শ্রোতাকেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এসব কথায় নেই, আয়াতটিতেও নেই।"
          },
          {
            "en": "Al-Qurtubi keeps a further reading, under it is said. Whoever is upon something sound, it calls him to something sound above it, and whoever is upon corruption, it calls him to a corruption above it, because everything runs towards its like. Here a stage is more than something that happens to a person. The deed I settle into today is already leaning towards the next, and I can still choose which way it leans.",
            "bn": "‘বলা হয়’ বলে কুরতুবী আরও একটি অর্থ রেখে যান। কেউ ভালোর উপর থাকলে সেই ভালো তাকে ডাকে তার চেয়ে উঁচু ভালোর দিকে। আর কেউ মন্দের উপর থাকলে সেই মন্দ তাকে ডাকে আরও বড় মন্দের দিকে। কারণ প্রতিটি জিনিস ছোটে নিজের মতো জিনিসের দিকেই। এ অর্থে ধাপ মানে শুধু মানুষের উপর এসে পড়া কোনো ঘটনা নয়। আজ যে কাজে আমি থিতু হচ্ছি, সে এর মধ্যেই পরের কাজটার দিকে ঝুঁকে আছে। কোন দিকে ঝুঁকবে, তা বেছে নেওয়ার সময় এখনো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Moved by a Hand Not Ours",
          "bn": "যে হাত আমাদের নয়"
        },
        "p": [
          {
            "en": "What does all this changing show? As-Sa'di's answer, that Allah alone is the One to be worshipped and that the servant is poor and powerless, is in the reflection on 84:18. The same sentence says how Allah manages His servants: by His wisdom and His mercy. Al-Qurtubi passes on a saying of the wise: whoever is in one state today and in another tomorrow should know that his affairs are managed by someone other than himself.",
            "bn": "এত বদল আসলে কী দেখায়? সা'দীর উত্তর, ইবাদতের যোগ্য একমাত্র আল্লাহ, আর বান্দা অভাবী ও অসহায়। তা আছে ৮৪:১৮ আয়াতের লেখায়। আল্লাহ বান্দাদের কীভাবে চালান, সা'দীর একই বাক্যে সে কথাও আছে: নিজের প্রজ্ঞা ও রহমত দিয়ে। কুরতুবী জ্ঞানীদের একটি কথা শোনান: যে আজ এক অবস্থায় আর কাল আরেক অবস্থায়, সে জেনে রাখুক, তার সব বিষয়ের ব্যবস্থা অন্য কারও হাতে।"
          },
          {
            "en": "He also relates that Abu Bakr al-Warraq was asked for the proof that this world has a Maker. The answer was a list: the turning of states, the failing of strength, the weakening of the limbs, the overpowering of intention, the undoing of resolve. Each item can be checked at home. I was strong, and then I was not; I had made up my mind, and it came apart.",
            "bn": "তিনি আরও জানান, আবু বকর ওয়াররাককে জিজ্ঞেস করা হয়েছিল, এ জগতের যে একজন স্রষ্টা আছেন তার প্রমাণ কী। জবাবে তিনি কয়েকটি জিনিস গুনে দেন: অবস্থার বদল, শক্তির ফুরিয়ে যাওয়া, হাত-পায়ের দুর্বলতা, নিয়তের হার মানা, পাকা সিদ্ধান্তের ভেঙে যাওয়া। এর প্রতিটিই ঘরে বসে মিলিয়ে দেখা যায়। আমার জোর ছিল, পরে আর রইল না। মন ঠিক করে ফেলেছিলাম, তবু তা টিকল না।"
          }
        ]
      },
      {
        "h": {
          "en": "If Your Stage Is Hard",
          "bn": "আপনার ধাপটা যদি কঠিন হয়"
        },
        "p": [
          {
            "en": "Someone will reach this verse in the middle of a hard stage: an illness, a debt, a grief. The verse does not say why it came, and this reflection will not guess. Al-Hasan's list runs both ways, ease after hardship and hardship after ease, so it promises no date. What the verse does say is that this is a stage and that another follows. And as-Sa'di's two words for how Allah manages His servants through every stage are wisdom and mercy.",
            "bn": "কেউ হয়তো এ আয়াতে এসে পৌঁছাবেন কঠিন কোনো ধাপের মাঝখানে: অসুখ, ঋণ বা শোক নিয়ে। সেটা কেন এলো, আয়াত তা বলে না, এ লেখাও আন্দাজ করবে না। হাসানের তালিকা দুই দিকেই চলে, কষ্টের পর স্বস্তি, আবার স্বস্তির পর কষ্ট। তাই সেখানে কোনো তারিখের প্রতিশ্রুতি নেই। আয়াত যা বলে তা হলো, এটা একটা ধাপ, আর এর পরে আরেকটা আছে। আর প্রতিটি ধাপে আল্লাহ বান্দাদের কীভাবে চালান, তা বলতে সা'দী বেছে নেন দুটি শব্দ: প্রজ্ঞা ও রহমত।"
          },
          {
            "en": "A general narration, not attached to this verse, asks for every stage at once. Abu Hurairah (RA) reported that Allah's Messenger ﷺ used to supplicate: 'O Allah, set right for me my religion which is the safeguard of my affairs. And set right for me the affairs of my world wherein is my living. And set right for me my Hereafter on which depends my after-life. And make the life for me (a source) of abundance for every good and make my death a source of comfort for me protecting me against every evil.' (Sahih Muslim 2720).",
            "bn": "একটি সাধারণ বর্ণনার দোয়ায়, যা এ আয়াতের সঙ্গে যুক্ত নয়, সব ধাপের জন্য একসঙ্গে চাওয়া হয়েছে। আবু হুরায়রা (রাঃ) জানান, আল্লাহর রাসূল ﷺ এভাবে দোয়া করতেন: 'হে আল্লাহ, আমার দ্বীন ঠিক করে দিন, যা আমার সব বিষয়ের রক্ষাকবচ। আমার দুনিয়ার বিষয়গুলো ঠিক করে দিন, যেখানে আমার জীবনযাপন। আমার আখিরাত ঠিক করে দিন, যেখানে আমাকে ফিরে যেতে হবে। জীবনকে আমার জন্য প্রতিটি কল্যাণ বাড়ার উপায় করে দিন, আর মৃত্যুকে করে দিন সব অনিষ্ট থেকে আমার স্বস্তি।' (সহীহ মুসলিম ২৭২০)।"
          },
          {
            "en": "Ma'arif al-Qur'an says that a person is covering the stages of the journey even while walking, sleeping, sitting and standing, and it recalls the hadith of being in this world like a stranger or a traveller, which the reflection on 10:8 quotes. The road runs to the meeting named in 84:6. So today's stage asks for today's share: a prayer kept, a bill faced, a hand held, and then whatever comes next.",
            "bn": "মাআরিফুল কুরআন বলে, হাঁটা, ঘুমানো, বসা, দাঁড়ানো, এসবের ভেতরেও মানুষ তার সফরের ধাপগুলো পার হচ্ছে। সেখানে মনে করিয়ে দেওয়া হয় দুনিয়াতে অচেনা মানুষ বা পথিকের মতো থাকার হাদীসটি, যার পাঠ আছে ১০:৮ আয়াতের লেখায়। পথটা গিয়ে পৌঁছায় সেই সাক্ষাতে, যার কথা বলা হয়েছে ৮৪:৬ আয়াতে। তাই আজকের ধাপ চায় শুধু আজকের ভাগটুকু: ঠিক সময়ে আদায় করা একটা নামাজ, সাহস করে খোলা একটা বিল, শক্ত করে ধরা একটা হাত। তারপর যা আসে।"
          }
        ]
      }
    ]
  },
  "84:21": {
    "sections": [
      {
        "h": {
          "en": "Six Words, One Sign",
          "bn": "ছয় শব্দ, এক চিহ্ন"
        },
        "p": [
          {
            "en": "Wa-idha quri'a 'alayhimu al-Qur'anu la yasjudun: and when the Qur'an is recited to them, they do not prostrate. The verse is six Arabic words, and the text carries the sign of a sajdah at its end, marking it as a place of prostration in the mushaf. It does not stand alone. It continues the question opened in 84:20, fa-ma lahum la yu'minun, so what is the matter with them that they do not believe. Ibn Kathir and the Muyassar both read the two verses as one sentence: what is wrong with them that, when the Qur'an is recited to them, they do not prostrate?",
            "bn": "ওয়া ইযা কুরিআ আলাইহিমুল কুরআনু লা ইয়াসজুদূন: আর যখন তাদের সামনে কুরআন পড়া হয়, তারা সিজদা করে না। আরবিতে আয়াতটি ছয়টি শব্দের। এর শেষে সাজদাহর চিহ্ন বসানো, অর্থাৎ মুসহাফে এটি সিজদার একটি জায়গা। আয়াতটি একা দাঁড়িয়ে নেই। ৮৪:২০ আয়াতে যে প্রশ্ন শুরু হয়েছিল, ফামা লাহুম লা ইউমিনূন, তাদের কী হলো যে তারা ঈমান আনে না, এ আয়াত সেটাকেই এগিয়ে নেয়। ইবন কাসীর আর মুয়াসসার দুই আয়াতকে একটি বাক্য হিসেবেই পড়েন: তাদের কী হয়েছে যে তাদের সামনে কুরআন পড়া হলে তারা সিজদা করে না?"
          },
          {
            "en": "Two features of the wording are visible on the page. The verb quri'a is passive: it names no reciter, only the fact that the words were read out to them. And the verb and its subject share the same three root letters, q-r-', so the sentence says, almost literally, when the Recitation is recited. The plainness of the frame puts the weight on the last two words, la yasjudun. Whoever did the reading, and however it was done, the response the verse records is a refusal to bow.",
            "bn": "শব্দের গড়নে দুটো জিনিস চোখে পড়ে। কুরিআ ক্রিয়াটি কর্মবাচ্যে। কে পড়েছে তা বলা নেই, বলা আছে শুধু এটুকু যে বাণী তাদের সামনে পড়া হয়েছে। আবার ক্রিয়া আর তার কর্তা একই ধাতুর তিনটি অক্ষর থেকে এসেছে, ক-র-আ। ফলে বাক্যটি প্রায় আক্ষরিকভাবে বলছে: যখন তিলাওয়াতের বাণী তিলাওয়াত করা হয়। কাঠামো এত সাদামাটা বলেই সব ভার গিয়ে পড়ে শেষ দুই শব্দে, লা ইয়াসজুদূন। পড়েছে যে-ই হোক, যেভাবেই হোক, আয়াত যে সাড়াটা লিখে রাখে তা হলো মাথা নোয়াতে অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Words Were Read",
          "bn": "কার বাণী পড়া হলো"
        },
        "p": [
          {
            "en": "The commentators consulted for this verse name what was recited in slightly different terms. Ibn Kathir says it is the ayat of Allah and His speech, which is this Qur'an. At-Tabari says it is the Book of their Lord. Ma'arif al-Qur'an describes the Qur'an recited to them as replete with clear guidelines, and the Muyassar, opening on the verse before, says this came after the signs had been made clear to them. Each wording turns the verb a little: the first stresses that the speech is Allah's, the second that it comes from their own Lord, the third that it was clear enough to act on.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো পঠিত বাণীটির পরিচয় দেয় একটু ভিন্ন ভিন্ন ভাষায়। ইবন কাসীর বলেন, এ হলো আল্লাহর আয়াত ও তাঁর কালাম, অর্থাৎ এই কুরআন। তাবারী বলেন, তাদের রবের কিতাব। মাআরিফুল কুরআনের ভাষায়, স্পষ্ট নির্দেশনায় ভরা কুরআন। আর মুয়াসসার আগের আয়াত থেকে শুরু করে বলে, আয়াতগুলো তাদের কাছে স্পষ্ট করে দেওয়ার পরও এমন হয়েছে। প্রতিটি ভাষ্য ক্রিয়াটিকে একটু করে ঘুরিয়ে দেয়। কেউ জোর দেন, কালামটি আল্লাহর। কেউ জোর দেন, এটি এসেছে তাদের নিজেদেরই রবের কাছ থেকে। কেউ বলেন, এত স্পষ্ট যে মেনে চলা যেত।"
          },
          {
            "en": "Ma'arif al-Qur'an also reports a narrower reading of the word al-Qur'an here. Some Hanafi jurists, it says, take the definite article as pointing to something already known, so that the Qur'an in this sentence means this particular verse rather than the whole Book. Ma'arif calls this merely a possibility and, in its own judgement, far-fetched given the clear context. The reading matters for the legal question taken up below, and Ma'arif presents it as those jurists' argument rather than its own.",
            "bn": "মাআরিফুল কুরআন এখানে আল-কুরআন শব্দের আরও সংকীর্ণ একটি পাঠও উল্লেখ করে। তার বর্ণনায়, কিছু হানাফী ফকীহ নির্দিষ্টবাচক আল-কে আগে থেকে জানা কোনো কিছুর দিকে ইঙ্গিত হিসেবে ধরেন। তাহলে এ বাক্যে কুরআন মানে গোটা কিতাব নয়, বরং এই নির্দিষ্ট আয়াতটি। মাআরিফ একে নিছক একটি সম্ভাবনা বলে, আর নিজের বিচারে বলে, আয়াতের স্পষ্ট প্রসঙ্গ দেখলে এ পাঠ দূরবর্তী। সামনে যে ফিকহি প্রশ্ন আসছে, তাতে এ পাঠের ভূমিকা আছে। মাআরিফ একে ওই ফকীহদের যুক্তি হিসেবেই তুলে ধরে, নিজের মত হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowing, or Yielding?",
          "bn": "মাথা নোয়ানো, না মেনে নেওয়া?"
        },
        "p": [
          {
            "en": "At-Tabari takes la yasjudun as la yakhda'una wa la yastakinun: they do not humble themselves and do not submit. He adds that he has already explained the meaning of sujud, with its evidence, earlier in his work and need not repeat it. As-Sa'di is close to him: they do not humble themselves before the Qur'an and do not yield to its commands and prohibitions. On these two readings the refusal the verse names is a refusal of the will. People hear the Book of their Lord and decline to be moved by it, and the verse holds that against them.",
            "bn": "তাবারী লা ইয়াসজুদূনের ব্যাখ্যা করেন লা ইয়াখদাঊনা ওয়ালা ইয়াসতাকীনূন দিয়ে: তারা বিনীত হয় না, নতি স্বীকার করে না। তিনি যোগ করেন, সুজূদের অর্থ তিনি আগেই প্রমাণসহ বুঝিয়ে দিয়েছেন, তাই আবার বলার দরকার নেই। সা'দীর ব্যাখ্যাও কাছাকাছি: তারা কুরআনের সামনে বিনীত হয় না, তার আদেশ-নিষেধের কাছে নিজেদের সঁপে দেয় না। এ দুই পাঠে আয়াত যে অস্বীকারের কথা বলছে, তা মূলত ইচ্ছার অস্বীকার। মানুষ নিজের রবের কিতাব শোনে, তবু তাতে নড়ে না। আয়াত এটাকেই তাদের বিরুদ্ধে দাঁড় করায়।"
          },
          {
            "en": "Other glosses stay closer to the body. Ibn Kathir says they do not prostrate out of reverence, honour and respect, i'zaman wa ikraman wa ihtiraman, so that the bow he has in mind is a physical act of veneration. The Muyassar joins the two sides: they do not prostrate to Allah, and they do not accept what the Qur'an brings. Al-Qurtubi opens his note with a third gloss, la yusallun, they do not pray. Al-Baghawi gives the same gloss and names the two men who held it, al-Kalbi and Muqatil.",
            "bn": "অন্য কিছু ব্যাখ্যা শরীরের কাজের আরও কাছে থাকে। ইবন কাসীর বলেন, তারা সম্মান, মর্যাদা আর শ্রদ্ধা জানিয়ে সিজদা করে না, ই'যামান ওয়া ইকরামান ওয়া ইহতিরামান। অর্থাৎ তাঁর চোখে এখানে সিজদা হলো ভক্তির এক শারীরিক প্রকাশ। মুয়াসসার দুই দিক একসঙ্গে ধরে: তারা আল্লাহকে সিজদা করে না, আর কুরআন যা নিয়ে এসেছে তা মেনে নেয় না। কুরতুবী তাঁর আলোচনা শুরু করেন তৃতীয় এক ব্যাখ্যা দিয়ে, লা ইউসাল্লূন, তারা নামাজ পড়ে না। বাগাভীও একই ব্যাখ্যা দেন, আর এর প্রবক্তা হিসেবে দুজনের নাম বলেন: কালবী ও মুকাতিল।"
          },
          {
            "en": "Al-Qurtubi has a further gloss, given as the reason for a view of Malik's taken up below: la yudh'inun wa la yuti'un, they do not yield and do not obey in acting on what the Qur'an requires of them. So the sources consulted here hold several glosses side by side: a literal prostration of reverence, the ritual prayer, and humility, submission and obedience. Ma'arif al-Qur'an, as the next section shows, argues for one of these. This article reports that argument without adopting it, and leaves the glosses standing as the commentators left them.",
            "bn": "কুরতুবীর কাছে আরও একটি ব্যাখ্যা আছে। ইমাম মালিকের যে মত সামনে আসছে, তার কারণ হিসেবে তিনি এটি দেন: লা ইউয'ইনূনা ওয়ালা ইউতীঊন, কুরআন যা পালন করতে বলে, তাতে তারা নতি স্বীকার করে না, আনুগত্যও করে না। তাহলে যে তাফসীরগুলো দেখা হয়েছে, তাতে কয়েকটি ব্যাখ্যা পাশাপাশি রয়েছে। এক, ভক্তিভরে আক্ষরিক সিজদা। দুই, নামাজ। তিন, বিনয়, আত্মসমর্পণ ও আনুগত্য। পরের অংশে দেখা যাবে, মাআরিফুল কুরআন এগুলোর একটির পক্ষে যুক্তি দেয়। এ প্রবন্ধ সেই যুক্তি তুলে ধরে, কিন্তু গ্রহণ করে না। তাফসীরকারেরা ব্যাখ্যাগুলো যেভাবে রেখেছেন, সেভাবেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument From Scope",
          "bn": "পরিসর থেকে যুক্তি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives the most developed argument in the set consulted here. Sajdah or sujud, it says, literally denotes to bow, and it connotes obedience. Here, it holds, the word is not used in its technical sense but in the sense of bowing in submission, with respect, humbleness and humility. The reason it offers is the scope of the sentence. The verse does not command prostration at the recitation of one particular verse. It speaks of the Qur'an being recited, and so it is related, in Ma'arif's words, to the entire Qur'an.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে সবচেয়ে বিস্তারিত যুক্তি দেয় মাআরিফুল কুরআন। তার কথায়, সাজদাহ বা সুজূদের আক্ষরিক অর্থ ঝুঁকে পড়া, আর এর ভেতরে আনুগত্যের ভাব আছে। মাআরিফের মতে, এখানে শব্দটি পারিভাষিক অর্থে আসেনি। এসেছে সম্মান, বিনয় আর নম্রতা নিয়ে আত্মসমর্পণে মাথা নোয়ানোর অর্থে। কারণ হিসেবে মাআরিফ দেখায় বাক্যের পরিসর। আয়াতটি কোনো একটি নির্দিষ্ট আয়াত পড়ার সময় সিজদা করার হুকুম দিচ্ছে না। কথা হচ্ছে কুরআন পড়ার, তাই মাআরিফের ভাষায় এর সম্পর্ক গোটা কুরআনের সঙ্গে।"
          },
          {
            "en": "If the word meant the technical prostration, Ma'arif reasons, prostration would be due at every verse of the Qur'an, and it says that by unanimous agreement of the Ummah this is not the case, and neither the salaf nor the khalaf hold it. That is Ma'arif's report of consensus, given here as Ma'arif states it. The argument does not deny that prostration takes place at this verse. It separates two questions: what the verse blames the people of 84:20 for, and what a reader does on reaching the sign at its end.",
            "bn": "মাআরিফের যুক্তি হলো, শব্দটি যদি পারিভাষিক সিজদা বোঝাত, তাহলে কুরআনের প্রতিটি আয়াতেই সিজদা করা লাগত। আর মাআরিফ বলে, উম্মাহর সর্বসম্মত মত তা নয়। পূর্ববর্তী বা পরবর্তী কোনো আলেমই এমন বলেননি। ঐকমত্যের এ দাবি মাআরিফের নিজের, এখানে তার ভাষাতেই রাখা হলো। এ যুক্তি কিন্তু এই আয়াতে সিজদা হওয়াকে অস্বীকার করে না। বরং দুটো প্রশ্নকে আলাদা করে। এক, ৮৪:২০ আয়াতের লোকদের আয়াতটি কীসের জন্য দোষ দিচ্ছে। দুই, আয়াতের শেষের চিহ্নে পৌঁছে পাঠক কী করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Until I Meet Him",
          "bn": "তাঁর সঙ্গে দেখা হওয়া পর্যন্ত"
        },
        "p": [
          {
            "en": "That second question has evidence of its own, and the tafsirs consulted here bring it. Al-Baghawi cites through al-Bukhari, and Ma'arif al-Qur'an also cites, the report of Abu Rafi'. In Sahih al-Bukhari (1078), in the English of the page, it reads: \"I offered the 'Isha' prayer behind Abu Huraira and he recited Idhas-Sama' Un-Shaqqat, and prostrated. I said, 'What is this?' Abu Huraira said, 'I prostrated behind Abul-Qasim and I will do the same till I meet him.'\" Al-Bukhari placed it in his Sahih.",
            "bn": "দ্বিতীয় প্রশ্নটির নিজস্ব দলিল আছে, আর তাফসীরগুলোই তা সামনে আনে। বাগাভী বুখারীর সূত্রে আবু রাফির বর্ণনা উদ্ধৃত করেন, মাআরিফুল কুরআনও এটি উল্লেখ করে। সহীহ বুখারীতে (১০৭৮) বর্ণনাটি এরকম: \"আমি আবু হুরায়রা (রাঃ)-এর পেছনে ইশার নামাজ পড়লাম। তিনি ইযাস সামাউন শাক্কাত পড়লেন এবং সিজদা করলেন। আমি বললাম, এটা কী? তিনি বললেন, আমি আবুল কাসিম ﷺ-এর পেছনে এতে সিজদা করেছি। তাঁর সঙ্গে সাক্ষাৎ হওয়া পর্যন্ত আমি এতে সিজদা করেই যাব।\" ইমাম বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন।"
          },
          {
            "en": "Al-Baghawi also cites, through at-Tirmidhi, the report of 'Ata' ibn Mina from Abu Hurayrah (RA), and Ma'arif mentions Muslim's narration of it. In Sahih Muslim (578c on the page) the English reads: \"We performed prostration along with the Messenger of Allah ﷺ (as he recited these verses:) 'When the heaven burst asunder' and 'Read in the name of Thy Lord'.\" The second surah named is al-'Alaq. Muslim placed the report in his Sahih, and at-Tirmidhi, recording the same words (573 and 574), graded the hadith of Abu Hurayrah hasan sahih.",
            "bn": "বাগাভী তিরমিযীর সূত্রে আবু হুরায়রা (রাঃ) থেকে আতা ইবন মীনার বর্ণনাও উদ্ধৃত করেন, আর মাআরিফ মুসলিমের বর্ণনার কথা বলে। সহীহ মুসলিমে (৫৭৮) শব্দগুলো এই: \"আমরা নবী ﷺ-এর সঙ্গে ইযাস সামাউন শাক্কাত আর ইকরা বিসমি রাব্বিকা-তে সিজদা করেছি।\" দ্বিতীয় যে সূরার নাম এসেছে, সেটি সূরা আলাক। ইমাম মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। ইমাম তিরমিযীও একই শব্দে বর্ণনা করেছেন (৫৭৩ ও ৫৭৪), আর আবু হুরায়রা (রাঃ)-এর এ হাদিসকে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Al-Qurtubi gives a third form, saying it is in the Sahih: Abu Hurayrah recited idha as-sama'u inshaqqat and prostrated in it, and when he finished he told them that the Messenger of Allah ﷺ had prostrated in it. The wording matches the first of the narrations Muslim gathers under number 578. None of these reports is a cause of revelation for the verse. They record what the Prophet ﷺ did when this surah was recited, and how Abu Hurayrah kept to it afterwards.",
            "bn": "কুরতুবী তৃতীয় একটি রূপ দেন, আর বলেন এটি সহীহ গ্রন্থে আছে: আবু হুরায়রা (রাঃ) ইযাস সামাউন শাক্কাত পড়লেন এবং এতে সিজদা করলেন। নামাজ শেষে তিনি তাদের জানালেন, রাসূলুল্লাহ ﷺ এতে সিজদা করেছিলেন। মুসলিম ৫৭৮ নম্বরের অধীনে যে বর্ণনাগুলো একত্র করেছেন, তার প্রথমটির সঙ্গে এ শব্দগুলো মিলে যায়। এগুলোর কোনোটিই আয়াত নাজিলের প্রেক্ষাপট নয়। এগুলো জানায়, এ সূরা পড়া হলে নবী ﷺ কী করতেন, আর পরে আবু হুরায়রা (রাঃ) কীভাবে তা আঁকড়ে ধরে ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Jurists Part Ways",
          "bn": "ফকীহদের পথ যেখানে আলাদা"
        },
        "p": [
          {
            "en": "Whether and how the reader prostrates here is reported in two of the tafsirs consulted here. Al-Qurtubi records that Malik said this is not one of the 'aza'im al-sujud, the emphasised places of prostration, with the reason already quoted: the meaning is that they do not yield and do not obey. He then quotes Ibn al-'Arabi: the sound view is that it is one of them; this is the report of the people of Madinah from Malik; and on it the Qur'an and the Sunnah support each other.",
            "bn": "এখানে পাঠক সিজদা করবেন কি না, করলে কীভাবে, এ প্রশ্নের আলোচনা আছে দুটি তাফসীরে। কুরতুবী লিখেছেন, ইমাম মালিক বলেছেন, এটি আযাইমুস সুজূদ, অর্থাৎ জোর দেওয়া সিজদার জায়গাগুলোর একটি নয়। কারণটি আগেই এসেছে: আয়াতের অর্থ, তারা নতি স্বীকার করে না, আনুগত্য করে না। এরপর কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন। তাঁর মতে সঠিক কথা হলো, এটি সেগুলোরই একটি। মালিক থেকে মদীনাবাসীদের বর্ণনাও এটাই। আর এ বিষয়ে কুরআন ও সুন্নাহ একে অপরকে সমর্থন করে।"
          },
          {
            "en": "Ma'arif al-Qur'an says the narrations on this prostration differ, some indicating that it is an obligatory duty and others that it is not, and that the jurists differ as a result. It names Imam Abu Hanifah as holding that prostration at this verse is an obligatory duty, as at the other verses of the mufassal, and says he adduces the reports of Abu Rafi' and of Muslim given above. Relaying al-Qurtubi, it renders Ibn al-'Arabi's view as obligatory too. This article gives no ruling of its own; that belongs to the reader's own scholars.",
            "bn": "মাআরিফুল কুরআন বলে, এ সিজদা নিয়ে বর্ণনাগুলো ভিন্ন ভিন্ন। কিছু বর্ণনা ইঙ্গিত দেয় যে এটি অবশ্যপালনীয়, কিছু দেয় না। ফলে ফকীহদের মধ্যেও মতভেদ হয়েছে। মাআরিফ ইমাম আবু হানিফার নাম নিয়ে বলে, তাঁর মতে মুফাসসালের অন্য সিজদার আয়াতের মতো এ আয়াতেও সিজদা করা অবশ্যপালনীয়। মাআরিফের বর্ণনায়, তিনি দলিল হিসেবে আবু রাফির বর্ণনা আর মুসলিমের ওই বর্ণনা পেশ করেন। কুরতুবীর সূত্রে মাআরিফ ইবনুল আরাবীর মতকেও অবশ্যপালনীয় বলেই তুলে ধরে। এ প্রবন্ধ নিজে কোনো ফতোয়া দেয় না। সে দায়িত্ব পাঠকের নিজের আলেমদের।"
          },
          {
            "en": "Al-Qurtubi also preserves a personal note from Ibn al-'Arabi. When he led people in prayer, he said, he left this surah unrecited, because if he prostrated they would object, and if he did not, it would be a shortcoming on his part; so he avoided it except when praying alone. Ma'arif reads this as his wish not to split the community needlessly. The note shows that the question was a lived one, met in the prayer row as well as in the books.",
            "bn": "কুরতুবী ইবনুল আরাবীর একটি ব্যক্তিগত কথাও সংরক্ষণ করেছেন। তিনি বলেন, লোকদের নিয়ে ইমামতি করার সময় তিনি এ সূরা পড়া বাদ দিতেন। কারণ সিজদা করলে লোকেরা আপত্তি করত, আর না করলে তা হতো তাঁর নিজের ত্রুটি। তাই একা নামাজ পড়া ছাড়া তিনি সূরাটি এড়িয়ে চলতেন। মাআরিফ এর ব্যাখ্যা দেয় এভাবে: তিনি অকারণে জামাতে বিভেদ সৃষ্টি করতে চাননি। এ ঘটনা দেখায়, প্রশ্নটি শুধু বইয়ের পাতায় ছিল না। নামাজের কাতারেও মানুষকে এর মুখোমুখি হতে হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing, Not Judging",
          "bn": "বিবরণ আছে, বিচার নেই"
        },
        "p": [
          {
            "en": "The people this verse speaks of are named in the verse before it: those who do not believe, in 84:20. The verse speaks only of what it names, a group who heard the Qur'an recited and would not bow, and it licenses nothing against any living person or community. It gives nobody a warrant to judge a neighbour's faith by whether he prostrates when a verse is recited, and this article passes no verdict on anyone's belief or on anyone's practice of prayer.",
            "bn": "এ আয়াত যাদের কথা বলছে, তাদের পরিচয় এসেছে আগের আয়াতে, ৮৪:২০-এ: যারা ঈমান আনে না। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে। একদল লোক কুরআন পড়া শুনেছে, তবু মাথা নোয়ায়নি। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কেউ কোনো আয়াত শুনে সিজদা করল কি না, তা দেখে প্রতিবেশীর ঈমান মাপার অধিকারও কাউকে দেয় না। এ প্রবন্ধও কারও ঈমান বা নামাজের ধরন নিয়ে কোনো রায় দেয় না।"
          },
          {
            "en": "The point is sharper because the jurists themselves differ on this very prostration, as the previous section shows. A worshipper who does not prostrate here may be following a view like that which al-Qurtubi reports from Malik, that this is not among the emphasised places. What the next verses go on to say, about those who deny and about those who believe and do good, is ground for another reflection. This verse stops at the refusal and the question it raises.",
            "bn": "কথাটা আরও জরুরি, কারণ আগের অংশে দেখা গেছে, ঠিক এই সিজদা নিয়েই ফকীহদের মধ্যে মতভেদ আছে। কেউ এখানে সিজদা না করলে হতে পারে তিনি এমন কোনো মত মেনে চলছেন, যেমনটি কুরতুবী ইমাম মালিক থেকে বর্ণনা করেছেন: এটি জোর দেওয়া সিজদার জায়গাগুলোর মধ্যে পড়ে না। পরের আয়াতগুলো অস্বীকারকারীদের আর ঈমান এনে নেক আমল করা লোকদের নিয়ে যা বলে, তা অন্য এক ভাবনার বিষয়। এ আয়াত থেমে যায় অস্বীকার আর তা থেকে ওঠা প্রশ্নে।"
          }
        ]
      },
      {
        "h": {
          "en": "When It Is Read to Me",
          "bn": "যখন আমার সামনে পড়া হয়"
        },
        "p": [
          {
            "en": "Read alone, the verse is a reproach. Read by someone who believes, it becomes a test in two parts, matching the glosses. There is the outward part: when the reader reaches the sign of prostration, does he bow, as Abu Hurayrah (RA) said he would until he met the Prophet ﷺ? And there is the inward part, the one at-Tabari and as-Sa'di put first: does the hearing humble him, and does it move him to act on what the Qur'an commands and forbids?",
            "bn": "আলাদা করে পড়লে আয়াতটি তিরস্কার। কিন্তু একজন মুমিন যখন পড়েন, তখন তা হয়ে যায় দুই ভাগের পরীক্ষা, ঠিক ব্যাখ্যাগুলোর মতোই। একটি বাইরের ভাগ। সিজদার চিহ্নে পৌঁছে পাঠক কি মাথা নোয়ান, যেমন আবু হুরায়রা (রাঃ) বলেছিলেন, নবী ﷺ-এর সঙ্গে দেখা হওয়া পর্যন্ত তিনি তা করে যাবেন? আরেকটি ভেতরের ভাগ, তাবারী আর সা'দী যেটাকে আগে রেখেছেন। শোনার পর কি মন বিনীত হয়? কুরআনের আদেশ-নিষেধ মেনে চলার দিকে কি তা তাকে ঠেলে দেয়?"
          },
          {
            "en": "The passive verb helps here. The verse does not ask who recited, how well, or in what setting; it asks only what happened in the hearers when the recitation reached them. The Qur'an is read to most believers far more often than they read it themselves: in prayer behind an imam, in gatherings, through a speaker. Each of those moments, on this verse's terms, is a question put to the listener, and the answer is given by what he does next.",
            "bn": "কর্মবাচ্যের ক্রিয়াটি এখানে কাজে আসে। কে পড়েছে, কত সুন্দর করে, কোথায় পড়েছে, আয়াত তা জিজ্ঞেস করে না। জিজ্ঞেস করে শুধু এটুকু: তিলাওয়াত পৌঁছানোর পর শ্রোতার ভেতরে কী ঘটল। বেশির ভাগ মুমিন নিজে যতবার কুরআন পড়েন, তার চেয়ে অনেক বেশিবার শোনেন। ইমামের পেছনে নামাজে, মজলিসে, স্পিকারে। এ আয়াতের হিসাবে প্রতিটি মুহূর্তই শ্রোতার কাছে একটি প্রশ্ন। আর উত্তর মেলে তিনি এরপর কী করেন, তা থেকে।"
          },
          {
            "en": "Abu Hurayrah's answer to Abu Rafi' has a shape worth keeping. He did not argue the point. He named what he had seen behind the Prophet ﷺ and said he would keep doing it until he met him. Whatever view a reader follows on the ruling, that is a picture of how a believer can hold an act of worship: received from someone who did it before him, kept without a break, and carried towards a meeting.",
            "bn": "আবু রাফির প্রশ্নে আবু হুরায়রা (রাঃ)-এর জবাবের ধরনটা মনে রাখার মতো। তিনি তর্কে যাননি। নবী ﷺ-এর পেছনে যা দেখেছেন, শুধু সেটুকু বলেছেন, আর বলেছেন তাঁর সঙ্গে দেখা হওয়া পর্যন্ত তা করে যাবেন। ফিকহি প্রশ্নে পাঠক যে মতই মানুন, এখানে ইবাদত ধরে রাখার একটি ছবি আছে। আগে যিনি করেছেন তাঁর কাছ থেকে পাওয়া, বিরতি ছাড়া ধরে রাখা, আর এক সাক্ষাতের দিকে বয়ে নিয়ে যাওয়া।"
          }
        ]
      }
    ]
  },
  "84:22": {
    "sections": [
      {
        "h": {
          "en": "Four Words in Reply",
          "bn": "জবাব আসে চার শব্দে"
        },
        "p": [
          {
            "en": "Bal alladhina kafaru yukadhdhibun: rather, those who disbelieve deny. The verse is four Arabic words, and it comes straight after a question. In 84:20 the surah asks what is the matter with them, that they do not believe, and 84:21 adds that when the Qur'an is recited to them they do not prostrate; 84:21 has its own entry and is not retold here. This verse is the first reply. Its opening word, bal, rather, marks the turn: the asking stops, and a statement about the people asked about takes its place.",
            "bn": "বালিল্লাযীনা কাফারূ ইউকায্যিবূন: বরং যারা কুফরি করেছে, তারা মিথ্যা বলে উড়িয়ে দেয়। আরবিতে আয়াতটি চারটি শব্দের, আর এসেছে একটা প্রশ্নের ঠিক পরে। ৮৪:২০ আয়াতে সূরা জিজ্ঞেস করে, তাদের হলো কী যে তারা ঈমান আনে না? ৮৪:২১ যোগ করে, তাদের সামনে কুরআন পড়া হলে তারা সাজদা করে না। ৮৪:২১ আয়াত নিয়ে আলাদা আলোচনা আছে, এখানে তার পুনরাবৃত্তি হবে না। এ আয়াত প্রথম জবাব। শুরুর শব্দ বাল, অর্থাৎ বরং, মোড় ঘোরানোর চিহ্ন। প্রশ্ন থেমে যায়, আর যাদের নিয়ে প্রশ্ন, তাদের সম্পর্কে একটা ঘোষণা এসে তার জায়গা নেয়।"
          },
          {
            "en": "The way the people are named also shifts. In the two verses before, they are only pronouns: lahum, to them, and 'alayhim, upon them. Here they are named by a description, alladhina kafaru, those who disbelieve, and the description is followed by its verb, yukadhdhibun, from takdhib, to count something a lie. The verb is in the form Arabic uses for what is going on, not for a single past act. The next verse, 84:23, says that Allah knows best what they keep within; Mujahid and Qatadah, in the abridged Ibn Kathir, explain it as what they conceal in their chests.",
            "bn": "মানুষগুলোকে যেভাবে উল্লেখ করা হয়েছে, তাতেও বদল আছে। আগের দুই আয়াতে তারা কেবল সর্বনাম: লাহুম, তাদের; আলাইহিম, তাদের উপর। এখানে তাদের চেনানো হয় একটা পরিচয় দিয়ে: আল্লাযীনা কাফারূ, যারা কুফরি করেছে। তারপর আসে সেই পরিচয়ের ক্রিয়া: ইউকায্যিবূন, তাকযীব থেকে, যার মানে কোনো কিছুকে মিথ্যা গণ্য করা। ক্রিয়াটি আরবির সেই রূপে, যা চলমান কাজ বোঝায়, অতীতের একবারের কাজ নয়। পরের আয়াত ৮৪:২৩ বলে, তারা ভেতরে যা জমিয়ে রাখে আল্লাহ তা ভালো জানেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে মুজাহিদ ও কাতাদা এর ব্যাখ্যা দেন: বুকের ভেতরে তারা যা লুকিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying, but Denying What?",
          "bn": "অস্বীকার, কিন্তু কীসের?"
        },
        "p": [
          {
            "en": "Yukadhdhibun has no object in the verse. It does not say what these people deny or whom they call a liar; the sentence simply stops on the verb. The commentators' glosses make the gap plain, because each of them has to add something after yukadhdhibun that the verse itself does not say: a phrase naming what is denied, or a person who is called a liar. They fill the gap differently, and the differences are worth setting out in turn.",
            "bn": "আয়াতে ইউকায্যিবূন ক্রিয়ার কোনো কর্ম নেই। তারা কী অস্বীকার করে, কাকে মিথ্যাবাদী বলে, আয়াত তা জানায় না। বাক্যটা ক্রিয়াতেই থেমে যায়। তাফসীরকারদের ব্যাখ্যা দেখলেই ফাঁকটা চোখে পড়ে। ইউকায্যিবূনের পরে প্রত্যেককেই এমন কিছু জুড়তে হয়, যা আয়াতে নেই: কোনো শব্দবন্ধ, যা বলে কী অস্বীকার করা হলো, কিংবা কোনো মানুষ, যাকে মিথ্যাবাদী বলা হলো। ফাঁকটা তাঁরা ভরেন ভিন্ন ভিন্নভাবে, আর পার্থক্যগুলো একে একে দেখার মতো।"
          },
          {
            "en": "At-Tabari supplies the widest object: they deny bi-ayati Allah wa tanzilihi, Allah's signs and what He sent down. Al-Baghawi names two things: bil-Qur'an wal-ba'th, the Qur'an and the Resurrection. Al-Qurtubi makes the object a person: yukadhdhibuna Muhammadan ﷺ wa ma ja'a bihi, they call Muhammad ﷺ a liar, and what he brought. Each choice turns the verse a little. At-Tabari's points to the message as a whole, al-Baghawi's to the Book and to the Day the Book foretells, and al-Qurtubi's to the man who carried it.",
            "bn": "তাবারী সবচেয়ে বিস্তৃত কর্মটি বসান: তারা অস্বীকার করে বি-আয়াতিল্লাহি ওয়া তানযীলিহ, আল্লাহর আয়াত আর তাঁর নাযিল করা বাণী। বাগাভী দুটি জিনিসের নাম নেন: বিল-কুরআনি ওয়াল-বা'স, কুরআন আর পুনরুত্থান। কুরতুবী কর্ম বানান একজন মানুষকে: তারা মুহাম্মাদ ﷺ-কে মিথ্যাবাদী বলে, আর তিনি যা এনেছেন তাকেও। প্রতিটি বাছাই আয়াতটিকে একটু করে ঘুরিয়ে দেয়। তাবারীর কথা ইঙ্গিত করে পুরো বার্তার দিকে। বাগাভীর কথা কিতাব আর কিতাব যে দিনের খবর দেয় সেদিকে। আর কুরতুবীর কথা সেই মানুষটির দিকে, যিনি বার্তা বয়ে এনেছেন।"
          },
          {
            "en": "As-Sa'di names no thing at all. For him the object is al-haqq, the truth, and he adds a time: ba'dama tabayyan, after it had become clear. The abridged Ibn Kathir, on the question in 84:20, lists what they fail to believe in: Allah, His Messenger and the Last Day. Set side by side, the readings do not cancel one another. The signs, the revelation, the Messenger, the Resurrection and the truth are one message seen from different sides, and the bare verb leaves room for all of them.",
            "bn": "সা'দী কোনো নির্দিষ্ট জিনিসের নাম নেন না। তাঁর কাছে কর্মটি আল-হাক্ক, সত্য। সঙ্গে তিনি সময়ও জুড়ে দেন: বা'দামা তাবাইয়ান, তা স্পষ্ট হয়ে যাওয়ার পর। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮৪:২০ আয়াতের প্রশ্নের আলোচনায় জানায়, তারা কীসে ঈমান আনে না: আল্লাহ, তাঁর রাসূল আর শেষ দিবস। পাশাপাশি রাখলে ব্যাখ্যাগুলো একটা আরেকটাকে বাতিল করে না। আয়াত, ওহি, রাসূল, পুনরুত্থান আর সত্য আসলে একই বার্তা, ভিন্ন ভিন্ন দিক থেকে দেখা। কর্মহীন ক্রিয়াটি সবগুলোর জন্যই জায়গা রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer That Ends Surprise",
          "bn": "বিস্ময়ের অবসান"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as the answer to the question before it, and says so. Yu'anidun al-haqq ba'dama tabayyan: they set themselves against the truth after it has become clear. Fa-la yustaghrabu 'adamu imanihim wa 'adamu inqiyadihim lil-Qur'an: so their not believing, and their not yielding to the Qur'an, is not to be wondered at. The two failures he names are the two the question raised, belief in 84:20 and the bow before the Qur'an in 84:21. The surprise in what is the matter with them is answered by naming a cause.",
            "bn": "সা'দী আয়াতটিকে আগের প্রশ্নের জবাব হিসেবেই পড়েন, আর সে কথা খোলাখুলি বলেন। ইউআনিদূনাল হাক্কা বা'দামা তাবাইয়ান: সত্য স্পষ্ট হয়ে যাওয়ার পরও তারা জেদ ধরে তার বিরুদ্ধে দাঁড়ায়। ফালা ইউসতাগরাবু আদামু ঈমানিহিম ওয়া আদামু ইনকিয়াদিহিম লিল-কুরআন: কাজেই তাদের ঈমান না আনা আর কুরআনের সামনে নত না হওয়া বিস্ময়ের কিছু নয়। তিনি যে দুটি ব্যর্থতার কথা বলেন, প্রশ্নও তুলেছিল ঠিক সেই দুটিই: ৮৪:২০ আয়াতে ঈমান, ৮৪:২১ আয়াতে কুরআনের সামনে মাথা নোয়ানো। 'তাদের হলো কী' প্রশ্নের বিস্ময়ের জবাব আসে একটা কারণের নাম দিয়ে।"
          },
          {
            "en": "Ibn Kathir in Arabic and al-Muyassar make the same turn with a single word, sajiyya, a settled disposition: denial is of their sajiyya, says Ibn Kathir, and al-Muyassar opens its sentence with innama, it is simply that. The fuller wording of both is quoted in the entry on 84:24 and is not repeated here. What the set shows is two kinds of gloss. At-Tabari, al-Baghawi and al-Qurtubi say what is denied; as-Sa'di and Ibn Kathir say how the denial is held. They answer different questions, and nothing between them is a disagreement.",
            "bn": "আরবি ইবন কাসীর আর মুয়াসসার একই মোড় দেখান একটিমাত্র শব্দে: সাজিয়্যা, অর্থাৎ স্থায়ী স্বভাব। ইবন কাসীর বলেন, অস্বীকার তাদের স্বভাবেরই অংশ। মুয়াসসার বাক্য শুরু করে ইন্নামা দিয়ে, মানে ব্যাপারটা আসলে এই। দুটির পূর্ণ বক্তব্য ৮৪:২৪ আয়াতের আলোচনায় উদ্ধৃত হয়েছে, এখানে আবার আনা হলো না। তাফসীরগুলো মিলিয়ে দেখলে দুই ধরনের ব্যাখ্যা পাওয়া যায়। তাবারী, বাগাভী আর কুরতুবী বলেন, কী অস্বীকার করা হয়। সা'দী আর ইবন কাসীর বলেন, অস্বীকারটা কীভাবে ধরে রাখা হয়। তাঁরা ভিন্ন ভিন্ন প্রশ্নের জবাব দেন, তাই এখানে কোনো মতভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Device Reaches It",
          "bn": "যেখানে কৌশল খাটে না"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a sentence that carries the weight of his note: fa-inna al-mukadhdhiba bil-haqqi 'inadan la hilata fihi. Whoever denies the truth out of obstinacy, there is no hila with him. A hila is a means, a device, a way of getting through to something. His word 'inadan matters. He is not speaking of someone who has never heard the message, or who heard it and could not follow it. He is speaking of denial held on purpose, after the clarity he mentioned in his first clause.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এমন এক বাক্যে, যার উপর পুরো কথার ভার: ফাইন্নাল মুকায্যিবা বিল-হাক্কি ইনাদান লা হীলাতা ফীহ। জেদের বশে যে সত্যকে মিথ্যা বলে, তার বেলায় কোনো হীলা নেই। হীলা মানে উপায়, কৌশল, কোথাও পৌঁছানোর পথ। ইনাদান শব্দটি এখানে গুরুত্বপূর্ণ। যে কখনো বার্তা শোনেনি, কিংবা শুনেও বুঝতে পারেনি, তিনি তার কথা বলছেন না। তিনি বলছেন জেনেবুঝে ধরে রাখা অস্বীকারের কথা, যা আসে তাঁর প্রথম বাক্যে বলা সেই স্পষ্টতার পরে।"
          },
          {
            "en": "Read this way, the sentence explains why the verse stops asking. Proofs and reminders work on someone who lacks them; they do nothing for someone who already has them and has chosen against them. As worded, as-Sa'di's remark is about means, what a speaker can do, and it passes no sentence on what Allah may do with any heart. Al-Muyassar, on 84:20, also places the refusal after the signs had been made clear. Both put clarity first and refusal second, so the problem the verse names is not a shortage of evidence.",
            "bn": "এভাবে পড়লে বোঝা যায়, আয়াত কেন প্রশ্ন করা থামিয়ে দেয়। প্রমাণ আর নসিহত কাজ করে তার উপর, যার কাছে সেগুলো নেই। যার কাছে আছে, আর সে জেনেশুনে উল্টো দিক বেছে নিয়েছে, তার বেলায় সেগুলো কিছুই করে না। সা'দীর কথাটা যেভাবে বলা, তা উপায় নিয়ে, অর্থাৎ বক্তা কী করতে পারে তা নিয়ে। আল্লাহ কোনো অন্তরের সঙ্গে কী করবেন, সে বিষয়ে কথাটা কোনো রায় দেয় না। মুয়াসসারও ৮৪:২০ আয়াতের আলোচনায় প্রত্যাখ্যানকে রাখে আয়াতগুলো স্পষ্ট হওয়ার পরে। দুজনের কাছেই আগে স্পষ্টতা, পরে প্রত্যাখ্যান। তাই আয়াত যে সমস্যার নাম নেয়, তা প্রমাণের অভাব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Men, or Every Denier",
          "bn": "চারজন, নাকি সব অস্বীকারকারী"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only commentator consulted here who asks who is meant. He relays that Muqatil, without a chain, says it concerned four men of one clan, two of whom later accepted Islam. No other commentary read for this verse carries the report, so it stands here as Muqatil's statement, relayed by al-Qurtubi, and not as an established occasion of revelation. This article does not name the clan, and nothing in it is built on the report's details.",
            "bn": "এখানে যত তাফসীর দেখা হয়েছে, তার মধ্যে কেবল কুরতুবীই প্রশ্ন তোলেন, আয়াতটি কাদের নিয়ে। তিনি জানান, মুকাতিল কোনো সনদ ছাড়াই বলেন, আয়াতটি একটি গোত্রের চারজন মানুষকে নিয়ে, যাদের দুজন পরে ইসলাম গ্রহণ করেছিল। এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরে বর্ণনাটি নেই। তাই এটা এখানে মুকাতিলের বক্তব্য হিসেবেই থাকছে, কুরতুবীর মাধ্যমে পাওয়া, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। এ লেখা গোত্রটির নাম নেয় না, আর এর কোনো কথা বর্ণনার খুঁটিনাটির উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Al-Qurtubi then adds, under wa qila, it is said: hiya fi jami' al-kuffar, it concerns all the disbelievers. He sets the two readings side by side and does not choose between them, and this article does not either. The other commentators simply speak of those who disbelieve, without naming a clan. On either reading the verse's own words name no tribe and no person. They name a description, alladhina kafaru, and a deed, yukadhdhibun, and those are what the verse holds up before its hearers.",
            "bn": "তারপর কুরতুবী 'ওয়া কীলা', অর্থাৎ বলা হয়, দিয়ে যোগ করেন: হিয়া ফী জামী'ইল কুফফার, আয়াতটি সব কাফিরকে নিয়ে। তিনি দুটি মত পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। এ লেখাও বেছে নেয় না। অন্য তাফসীরকারেরা কোনো গোত্রের নাম না নিয়ে শুধু কাফিরদের কথা বলেন। যে মতই ধরা হোক, আয়াতের নিজের শব্দে কোনো গোত্র বা ব্যক্তির নাম নেই। আছে একটা পরিচয়, আল্লাযীনা কাফারূ, আর একটা কাজ, ইউকায্যিবূন। শ্রোতাদের সামনে আয়াত এ দুটিকেই তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Present Tense, Not a Verdict",
          "bn": "চলমান কাজ, চূড়ান্ত রায় নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir's sajiyya can sound like something fixed for good, and the verse's verb can be heard the same way. Yet the words describe; they do not decree. Yukadhdhibun tells what these people were doing as the Qur'an reached them, in the form used for what is ongoing. The verse says nothing about the end of any one of them. Muqatil's report, if it were sound, would have half of the four come to Islam; it has no chain, and the point does not rest on it. It rests on the verse's own wording.",
            "bn": "ইবন কাসীরের সাজিয়্যা শুনে মনে হতে পারে, ব্যাপারটা চিরকালের জন্য স্থির। আয়াতের ক্রিয়াটিও সেভাবে কানে বাজতে পারে। কিন্তু শব্দগুলো বর্ণনা দেয়, ফয়সালা দেয় না। ইউকায্যিবূন জানায়, কুরআন যখন তাদের কাছে পৌঁছাচ্ছিল, তখন তারা কী করে যাচ্ছিল। ক্রিয়াটি চলমান কাজের রূপে। তাদের কোনো একজনের শেষ পরিণতি নিয়েও আয়াত কিছু বলে না। মুকাতিলের বর্ণনা সঠিক হলে চারজনের অর্ধেকই ইসলামে এসেছিল। কিন্তু বর্ণনাটির সনদ নেই, আর এ কথা তার উপর দাঁড়িয়ে নেই। দাঁড়িয়ে আছে আয়াতের নিজের শব্দের উপর।"
          },
          {
            "en": "The surah itself ends on an exception. 84:25 begins with illa, except, and speaks of those who believe and do righteous deeds; its reward is taken up in the entry on 84:24 and is not retold here. Between the denial of this verse and that exception lies the whole of the hearer's choice. The commentators' language of disposition explains why argument fails with the obstinate. It is no licence for anyone to decide that a particular person is beyond reach.",
            "bn": "সূরা নিজেই শেষ হয় একটা ব্যতিক্রম দিয়ে। ৮৪:২৫ শুরু হয় ইল্লা দিয়ে, অর্থাৎ তবে, আর কথা বলে তাদের নিয়ে, যারা ঈমান আনে ও নেক আমল করে। তাদের প্রতিদানের আলোচনা ৮৪:২৪ আয়াতের লেখায় এসেছে, এখানে আবার নয়। এ আয়াতের অস্বীকার আর সেই ব্যতিক্রমের মাঝখানে পড়ে আছে শ্রোতার পুরো বাছাই। তাফসীরকারদের 'স্বভাব' কথাটি বোঝায়, জেদি মানুষের সামনে যুক্তি কেন অচল। কিন্তু নির্দিষ্ট কোনো মানুষকে নাগালের বাইরে ঘোষণা করার অনুমতি এতে কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bal Alladhina Kafaru, Three Times",
          "bn": "একই সূচনা, তিন সমাপ্তি"
        },
        "p": [
          {
            "en": "The exact opening bal alladhina kafaru occurs in three verses of the Qur'an, and each completes it differently. Here it is completed by a verb, yukadhdhibun, they deny. In 85:19, near the close of the next surah, it is completed by a phrase with fi: bal alladhina kafaru fi takdhib, rather, those who disbelieve are in denial; that verse has its own entry. In 38:2 it reads bal alladhina kafaru fi 'izzatin wa shiqaq, rather, those who disbelieve are in pride and dissension.",
            "bn": "হুবহু 'বালিল্লাযীনা কাফারূ' দিয়ে শুরু কুরআনে তিনটি আয়াত, আর প্রতিটি বাক্যটা শেষ করে ভিন্নভাবে। এখানে শেষ হয় একটি ক্রিয়া দিয়ে: ইউকায্যিবূন, তারা অস্বীকার করে। পরের সূরার শেষ দিকে ৮৫:১৯ আয়াতে শেষ হয় 'ফী' যুক্ত একটি শব্দবন্ধে: বালিল্লাযীনা কাফারূ ফী তাকযীব, বরং কাফিররা অস্বীকারের মধ্যেই ডুবে আছে। ওই আয়াতের আলাদা আলোচনা আছে। ৩৮:২ আয়াতে আছে: বালিল্লাযীনা কাফারূ ফী ইযযাতিন ওয়া শিকাক, বরং কাফিররা অহংকার আর বিরোধিতায় ডুবে আছে।"
          },
          {
            "en": "Set together, the three show disbelief from different angles. The verb puts the denial in what they do; the fi phrases put them inside it, as in a place, and 38:2 names the pride and dissension beneath it. None of the three speaks of missing evidence, which fits what as-Sa'di found in this verse. The comparison rests on the Qur'an's own wording, not on a commentator read for this verse, and it is offered as the reader's observation, not as a ruling on how the verses relate.",
            "bn": "তিনটি আয়াত পাশাপাশি রাখলে কুফরিকে দেখা যায় ভিন্ন ভিন্ন দিক থেকে। ক্রিয়াটি অস্বীকারকে রাখে তাদের কাজের মধ্যে। 'ফী' দিয়ে গড়া শব্দবন্ধগুলো তাদের রাখে অস্বীকারের ভেতরে, যেন কোনো জায়গায়। আর ৩৮:২ আয়াত অস্বীকারের নিচে থাকা অহংকার আর বিরোধিতার নাম নেয়। তিনটির কোনোটিই প্রমাণের ঘাটতির কথা বলে না, আর সা'দী এ আয়াতে যা পেয়েছেন, তার সঙ্গে এটা মেলে। এ তুলনা কুরআনের নিজের শব্দের উপর দাঁড়ানো, এ আয়াতের জন্য পড়া কোনো তাফসীরের উপর নয়। পাঠকের পর্যবেক্ষণ হিসেবেই এটা রাখা হলো, আয়াতগুলোর সম্পর্ক নিয়ে কোনো সিদ্ধান্ত হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming a Deed, Not a Neighbour",
          "bn": "কাজের বর্ণনা, কারও বিচার নয়"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and this article quotes none. Ma'arif al-Qur'an, whose note covers 84:21 to 84:25, spends it on the prostration of 84:21 and says nothing particular about this verse. What the commentators do give is a description, and its limits need saying plainly. The verse describes what the text describes: people who heard the Qur'an and answered it with denial. It licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করে না, আর এ লেখাও কোনো হাদীস উদ্ধৃত করে না। মাআরিফুল কুরআনের আলোচনা ৮৪:২১ থেকে ৮৪:২৫ পর্যন্ত ছড়ানো, কিন্তু পুরোটাই ৮৪:২১ আয়াতের সাজদা নিয়ে। এ আয়াত নিয়ে আলাদা কিছু সেখানে নেই। তাফসীরকারেরা যা দেন, তা একটা বর্ণনা, আর তার সীমাটা সোজাসুজি বলা দরকার। আয়াতটি সেটুকুই বর্ণনা করে, যা তার শব্দে আছে: কিছু মানুষ কুরআন শুনেছিল, আর জবাব দিয়েছিল অস্বীকার দিয়ে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "As-Sa'di's word 'inadan describes a state inside a person, and the very next verse, 84:23, keeps the knowledge of what is inside with Allah. No reader can tell from the outside whether another person's rejection is obstinacy or confusion, or whether the truth has yet been made clear to him at all. The verse gives nobody a warrant to label a neighbour a mukadhdhib, and this article passes no verdict on anyone. Its description is a mirror for whoever recites it, not a list of others.",
            "bn": "সা'দীর ইনাদান শব্দটি মানুষের ভেতরের এক অবস্থার বর্ণনা। আর ঠিক পরের আয়াত ৮৪:২৩ ভেতরের খবর আল্লাহর কাছেই রেখে দেয়। কারও প্রত্যাখ্যান জেদ থেকে, নাকি বিভ্রান্তি থেকে, কিংবা সত্য আদৌ তার সামনে স্পষ্ট হয়েছে কি না, বাইরে থেকে কোনো পাঠক তা বলতে পারে না। প্রতিবেশীর গায়ে মুকায্যিব তকমা লাগানোর কোনো সনদ এ আয়াত কাউকে দেয় না, আর এ লেখাও কারও উপর রায় দেয় না। আয়াতের বর্ণনা যে পড়ছে তার জন্য আয়না, অন্যদের তালিকা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When I Fill the Blank",
          "bn": "শূন্যস্থানে নিজের নাম"
        },
        "p": [
          {
            "en": "The bare verb leaves a blank, and a reader can hold it up to his own life. Most who recite this verse would never deny Allah's signs in words. The blank asks something smaller: what do I treat as untrue in practice? Perhaps the promise of the Resurrection, which I believe and yet live as though it were far off, or a fair correction I waved away because of who offered it. Al-Baghawi's pairing of the Qur'an with the Resurrection fits here, since the second is so often denied by forgetting rather than by argument.",
            "bn": "কর্মহীন ক্রিয়াটি একটা শূন্যস্থান রেখে যায়, আর পাঠক তা নিজের জীবনের সামনে ধরে দেখতে পারেন। যাঁরা এ আয়াত তিলাওয়াত করেন, তাঁদের বেশিরভাগই মুখে কখনো আল্লাহর আয়াত অস্বীকার করবেন না। শূন্যস্থানটা জিজ্ঞেস করে আরও ছোট একটা কথা: কাজে-কর্মে আমি কোন জিনিসকে মিথ্যার মতো ধরে রেখেছি? হয়তো পুনরুত্থানের প্রতিশ্রুতি, যা বিশ্বাস করি, অথচ জীবন কাটাই যেন তা বহু দূরের ব্যাপার। হয়তো কোনো ন্যায্য সংশোধন, যা উড়িয়ে দিয়েছি কে বলেছে তা দেখে। বাগাভী কুরআনের সঙ্গে পুনরুত্থানকে জুড়েছিলেন, সেটা এখানে খাটে। কারণ পুনরুত্থান প্রায়ই অস্বীকৃত হয় তর্কে নয়, ভুলে থাকায়।"
          },
          {
            "en": "As-Sa'di's last clause gives the other half of the reflection. If no device reaches denial held out of obstinacy, then what a believer most needs to guard is the state in which reminders can still reach him: a readiness to ask whether a thing is true before asking who said it, and to let clarity be followed by yielding rather than by resistance. The verse answered a question about others in four words. Its order, clarity first and then the response, is the order every hearer of the Qur'an is still living through.",
            "bn": "সা'দীর শেষ বাক্য এ চিন্তার বাকি অর্ধেক জোগায়। জেদের বশে ধরে রাখা অস্বীকারে যদি কোনো কৌশল না পৌঁছায়, তবে মুমিনের সবচেয়ে বেশি পাহারা দেওয়ার জিনিস হলো সেই অবস্থা, যেখানে নসিহত এখনো তার কাছে পৌঁছাতে পারে। কথাটা সত্য কি না, সেটা আগে জিজ্ঞেস করার মন; কে বলল, সেটা পরে। আর স্পষ্টতার পরে প্রতিরোধ নয়, আনুগত্য আসতে দেওয়ার ইচ্ছা। অন্যদের নিয়ে তোলা প্রশ্নের জবাব আয়াত দিয়েছিল চারটি শব্দে। তার ক্রম হলো আগে স্পষ্টতা, তারপর সাড়া। কুরআন যার কানে পৌঁছায়, সে আজও এই ক্রমের ভেতর দিয়েই যাচ্ছে।"
          }
        ]
      }
    ]
  },
  "84:24": {
    "sections": [
      {
        "h": {
          "en": "Three Words After a Question",
          "bn": "এক প্রশ্নের পর তিন শব্দ"
        },
        "p": [
          {
            "en": "Fa-bashshirhum bi-'adhabin alim: so give them tidings of a painful punishment. The verse is three Arabic words, and it closes a short run that began at 84:20 with a question: what is the matter with them that they do not believe? Then 84:21 adds that when the Qur'an is recited to them they do not prostrate, 84:22 answers that those who disbelieve deny, and 84:23 says that Allah knows best what they keep within. Only after all of that does the command come, and it opens with fa, so.",
            "bn": "ফাবাশশিরহুম বিআযাবিন আলীম: কাজেই তাদের মর্মান্তিক আযাবের সুসংবাদ দাও। আরবিতে আয়াতটি মাত্র তিনটি শব্দের। এটি শেষ করে একটি ছোট ধারা, যার শুরু ৮৪:২০ আয়াতের এক প্রশ্ন দিয়ে: তাদের কী হলো যে তারা ঈমান আনে না? এরপর ৮৪:২১ জানায়, কুরআন পড়ে শোনালেও তারা সিজদা করে না। ৮৪:২২ জবাব দেয়, যারা কুফরি করেছে তারা বরং মিথ্যা বলে উড়িয়ে দেয়। আর ৮৪:২৩ বলে, ভেতরে তারা কী জমিয়ে রাখে, আল্লাহ তা ভালো জানেন। এত কিছুর পরেই আসে আদেশটি, আর তার শুরু ফা দিয়ে, অর্থাৎ কাজেই।"
          },
          {
            "en": "Al-Muyassar reads those verses and this one as a single line of thought, and its wording makes the sequence plain. Nothing should keep them from believing in Allah and the Last Day once the signs have been made clear to them. When the Qur'an is recited, they neither prostrate to Allah nor accept what it brings. Denial and opposition to the truth are the settled disposition of those who disbelieve. Allah knows the obstinacy they hide in their chests. Then, addressed to the Messenger: give them tidings that Allah has prepared for them a punishment that causes pain.",
            "bn": "মুয়াসসার আগের আয়াতগুলো আর এই আয়াতকে একটানা এক চিন্তা হিসেবে পড়ে, আর তার ভাষায় ধারাটা পরিষ্কার হয়ে যায়। নিদর্শনগুলো স্পষ্ট করে দেওয়ার পর আল্লাহ ও আখিরাতের উপর ঈমান আনতে তাদের আর কী বাধা থাকতে পারে? কুরআন পড়ে শোনানো হলে তারা আল্লাহকে সিজদাও করে না, এর বক্তব্যও মেনে নেয় না। মিথ্যা বলা আর সত্যের বিরোধিতা করাই কাফিরদের স্বভাব। নিজেদের বুকে তারা যে জেদ লুকিয়ে রাখে, আল্লাহ তা জানেন। এরপর রাসূলকে সম্বোধন করে বলা হয়: তাদের সুসংবাদ দিন, আল্লাহ তাদের জন্য যন্ত্রণাদায়ক আযাব তৈরি করে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News That Is Not",
          "bn": "যে সুসংবাদ সুখবর নয়"
        },
        "p": [
          {
            "en": "Bashshir is the verb of good news, and elsewhere the Qur'an uses it that way. In 2:25 the Messenger is told to give glad tidings to those who believe and do righteous deeds that they will have gardens beneath which rivers flow; in 33:47, to give the believers glad tidings of a great bounty from Allah. Here the same imperative carries a painful punishment. A listener who knows the word hears the jolt before anything else, and two of the commentators read for this verse stop to explain it.",
            "bn": "বাশশির হলো সুসংবাদ দেওয়ার ক্রিয়া, আর কুরআনের অন্য জায়গায় শব্দটি এই অর্থেই এসেছে। ২:২৫ আয়াতে রাসূলকে বলা হয়েছে, যারা ঈমান আনে ও সৎকাজ করে তাদের সুসংবাদ দিন যে তাদের জন্য আছে এমন বাগান, যার নিচ দিয়ে নদী বয়ে যায়। ৩৩:৪৭ আয়াতে বলা হয়েছে, মুমিনদের সুসংবাদ দিন যে আল্লাহর পক্ষ থেকে তাদের জন্য আছে বিরাট অনুগ্রহ। অথচ এখানে একই আদেশ বয়ে আনছে মর্মান্তিক আযাব। শব্দটির অর্থ যিনি জানেন, তাঁর কানে সবার আগে এই ধাক্কাটাই লাগে। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার দুটি এখানে থেমে ব্যাখ্যা দেয়।"
          },
          {
            "en": "Al-Qurtubi's explanation is a single clause: ij'al dhalika bi-manzilat al-bisharah, make that stand in the place of glad tidings. On this reading the word keeps its ordinary meaning. What changes is the content set inside it. The punishment is placed where good news would normally go, so the form of the announcement and its substance pull against each other, and the listener feels the distance between what the word promises and what it actually delivers. The figure works only because bashshir still means good news.",
            "bn": "কুরতুবীর ব্যাখ্যা এক বাক্যের: ইজআল যালিকা বিমানযিলাতিল বিশারাহ, অর্থাৎ এটাকে সুসংবাদের জায়গায় বসিয়ে দাও। এই পাঠে শব্দটির নিজের অর্থ বদলায় না। বদলায় তার ভেতরে রাখা খবরটা। যেখানে সাধারণত সুখবর বসে, আযাবকে সেখানে বসানো হয়েছে। ফলে ঘোষণার চেহারা এক দিকে টানে, আর তার ভেতরের কথা টানে উল্টো দিকে। শব্দটা যা দেওয়ার কথা আর আসলে যা দিচ্ছে, এই দুইয়ের ফারাক শ্রোতা টের পান। বাশশির শব্দের অর্থ এখনো সুসংবাদ বলেই এই ভঙ্গিটা কাজ করে।"
          },
          {
            "en": "As-Sa'di explains it another way. Bisharah, he says, is so named because it leaves its mark on the bashara, the skin, with joy or with grief. On his account the word is not tied to good news in the first place: any report that shows on the face qualifies, and news of a painful punishment certainly shows. So there are two explanations. One keeps the word for good news and treats this use as a deliberate placement; the other widens the word itself. Neither commentator argues against the other, and this article settles nothing between them.",
            "bn": "সা'দী ব্যাখ্যা করেন অন্যভাবে। তাঁর কথায়, বিশারাকে বিশারা বলা হয় কারণ এটি বাশারা, অর্থাৎ চামড়ার উপর ছাপ ফেলে, আনন্দের ছাপ কিংবা দুঃখের। এই হিসাবে শব্দটি গোড়া থেকেই শুধু সুখবরের জন্য বাঁধা নয়। যে খবরের ছাপ চেহারায় ফুটে ওঠে, তা-ই এর মধ্যে পড়ে, আর যন্ত্রণাদায়ক আযাবের খবরের ছাপ তো ফুটবেই। তাহলে ব্যাখ্যা দাঁড়াল দুটি। একটি শব্দকে সুখবরের জন্যই রাখে আর এই ব্যবহারকে সচেতনভাবে বসানো বলে ধরে। অন্যটি শব্দের অর্থকেই প্রশস্ত করে। দুই মুফাসসিরের কেউ অন্যজনের বিরুদ্ধে যুক্তি দেননি, আর এই লেখাও তাঁদের মধ্যে কোনো ফয়সালা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried by the Messenger",
          "bn": "খবর বহন করেন রাসূল"
        },
        "p": [
          {
            "en": "The command is singular, and the commentators agree on who receives it. At-Tabari: give tidings, O Muhammad, to these deniers of Allah's signs, of a painful punishment that is theirs with Allah. Ibn Kathir, in Arabic and in the abridged English, uses a plainer verb: inform them, O Muhammad, that Allah has prepared for them a painful punishment. Al-Muyassar addresses him as O Messenger. The tidings are Allah's; the Prophet ﷺ is told to deliver them, and at-Tabari's phrase 'with Allah' keeps the punishment where it belongs.",
            "bn": "আদেশটি একবচনে, আর কাকে বলা হচ্ছে সে ব্যাপারে মুফাসসিররা একমত। তাবারী বলেন: হে মুহাম্মাদ, আল্লাহর আয়াত অস্বীকারকারী এই লোকদের সুসংবাদ দিন এমন যন্ত্রণাদায়ক আযাবের, যা আল্লাহর কাছে তাদের জন্য রাখা আছে। ইবন কাসীর, আরবি মূল আর সংক্ষিপ্ত ইংরেজি দুটিতেই, আরও সাদামাটা ক্রিয়া ব্যবহার করেন: হে মুহাম্মাদ, তাদের জানিয়ে দিন যে আল্লাহ তাদের জন্য যন্ত্রণাদায়ক আযাব তৈরি করে রেখেছেন। মুয়াসসার সম্বোধন করে 'হে রাসূল' বলে। খবরটা আল্লাহর। নবী ﷺ শুধু তা পৌঁছে দেওয়ার দায়িত্ব পেয়েছেন। তাবারীর 'আল্লাহর কাছে' কথাটি আযাবকে তার আসল জায়গায় রাখে।"
          },
          {
            "en": "Ibn Kathir and al-Muyassar also share a tense. Both say Allah qad a'adda, has prepared, so the tidings report something already made ready rather than something still being weighed. And the bearer is the same one whom 33:45 describes as sent as a witness, a bringer of good tidings and a warner. In this verse he is told to carry the other kind of news. That is a messenger's work, done on command. The punishment stays Allah's, prepared by Him, and nothing in the passage hands those who recite the verse after him a role in pronouncing it on anyone.",
            "bn": "ইবন কাসীর আর মুয়াসসার একটি কালও ভাগ করে নেন। দুজনেই বলেন, কাদ আআদ্দা, অর্থাৎ আল্লাহ তৈরি করে রেখেছেন। তাই এই খবর এমন কিছুর, যা আগেই প্রস্তুত, এমন কিছুর নয় যা এখনো ওজন করা হচ্ছে। খবরটা যিনি বহন করেন, ৩৩:৪৫ আয়াত তাঁর পরিচয় দেয় সাক্ষী, সুসংবাদদাতা আর সতর্ককারী হিসেবে। এখানে তাঁকে বলা হচ্ছে অন্য ধরনের খবরটা, অর্থাৎ সতর্কবাণী পৌঁছে দিতে। এ হলো একজন বার্তাবাহকের কাজ, যা তিনি করেন আদেশ পেয়ে। আযাব আল্লাহর, তিনিই তা প্রস্তুত করেছেন। তাঁর পরে যারা আয়াতটি তিলাওয়াত করে, কারও উপর সেই আযাব ঘোষণা করার কোনো ভূমিকা এ অংশ তাদের হাতে তুলে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusal Kept Out of Sight",
          "bn": "চোখের আড়ালে রাখা অস্বীকৃতি"
        },
        "p": [
          {
            "en": "Who are 'them'? At-Tabari names them in a phrase: these deniers of Allah's signs. The abridged Ibn Kathir fills in the verses just before. Of 84:22 he says that rejection, obstinacy and opposition to the truth are their manner. On 84:23 he reports that Mujahid and Qatadah both explained what they keep within as what they conceal in their chests. The pronoun in this verse points back to people the passage has already described from the outside, by what they do when the Qur'an is recited, and from the inside, by what they hide.",
            "bn": "'তাদের' বলতে কারা? তাবারী এক কথায় তাদের পরিচয় দেন: আল্লাহর আয়াত অস্বীকারকারী এই লোকেরা। সংক্ষিপ্ত ইবন কাসীর ঠিক আগের আয়াতগুলো থেকে ছবিটা পূর্ণ করেন। ৮৪:২২ সম্পর্কে তিনি বলেন, প্রত্যাখ্যান, জেদ আর সত্যের বিরোধিতা তাদের স্বভাব। ৮৪:২৩ আয়াতে 'তারা যা জমিয়ে রাখে' কথাটির ব্যাখ্যায় তিনি জানান, মুজাহিদ ও কাতাদা দুজনেই বলেছেন: নিজেদের বুকে তারা যা লুকিয়ে রাখে। এ আয়াতের সর্বনামটি তাই ফিরে যায় এমন মানুষের দিকে, যাদের ছবি অংশটি আগেই এঁকেছে দুই দিক থেকে। বাইরে থেকে, কুরআন পড়ে শোনানো হলে তারা কী করে। আর ভেতর থেকে, তারা কী লুকিয়ে রাখে।"
          },
          {
            "en": "Al-Muyassar supplies the sharpest detail. What they conceal, it says, is obstinacy, held together with their knowledge that what the Qur'an brought is true. On that reading the people meant here are not those who never understood the message. They understood it and kept a refusal where no one could see it, and the tidings follow directly on that hidden refusal, which only Allah knows. Verses 84:22 and 84:23 carry more than this article can open; here they matter as the description that tells the reader who 'them' are.",
            "bn": "সবচেয়ে তীক্ষ্ণ কথাটা আসে মুয়াসসারের কাছ থেকে। তার ভাষায়, তারা যা লুকিয়ে রাখে তা হলো জেদ, আর সেই জেদের সঙ্গে আছে এই জ্ঞান যে কুরআন যা এনেছে তা সত্য। এই পাঠে এখানে যাদের কথা বলা হচ্ছে, তারা এমন লোক নয় যারা বার্তাটা কখনো বোঝেনি। তারা বুঝেছিল, তবু এমন জায়গায় এক অস্বীকৃতি জমিয়ে রেখেছিল যেখানে কারও চোখ পৌঁছায় না। আর সেই গোপন অস্বীকৃতির ঠিক পরেই আসে এই খবর, যে অস্বীকৃতির কথা কেবল আল্লাহ জানেন। ৮৪:২২ ও ৮৪:২৩ আয়াতে এই লেখার চেয়ে অনেক বেশি কথা আছে। এখানে আয়াত দুটির কাজ শুধু এটুকু: 'তাদের' বলতে কারা, পাঠককে তা জানিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Painful, With Allah, in Jahannam",
          "bn": "যন্ত্রণা, আল্লাহর কাছে, জাহান্নামে"
        },
        "p": [
          {
            "en": "The punishment receives a single adjective, alim, painful. At-Tabari glosses it with muji', that which causes pain, and places it: a painful punishment that is theirs with Allah. Al-Muyassar uses the same gloss, 'adhaban muji'an, a punishment that causes pain. Al-Qurtubi adds two things in a short phrase, muji' fi Jahannam 'ala takdhibihim: painful in Jahannam, for their denial. He names where it falls and why. The place is Jahannam, and the cause is takdhib, the very denial that 84:22 reported in the verb yukadhdhibun.",
            "bn": "আযাবের সঙ্গে একটিমাত্র বিশেষণ: আলীম, যন্ত্রণাদায়ক। তাবারী এর ব্যাখ্যা দেন মূজি' শব্দে, অর্থাৎ যা ব্যথা দেয়। সঙ্গে জায়গাটাও বলে দেন: যন্ত্রণাদায়ক আযাব, যা আল্লাহর কাছে তাদের জন্য রাখা। মুয়াসসারও একই অর্থ দেয়: আযাবান মূজিআন, ব্যথা দেয় এমন আযাব। কুরতুবী ছোট্ট এক বাক্যে দুটি কথা যোগ করেন: মূজি' ফী জাহান্নামা আলা তাকযীবিহিম, অর্থাৎ জাহান্নামে যন্ত্রণাদায়ক, তাদের মিথ্যা বলে উড়িয়ে দেওয়ার কারণে। কোথায় আর কেন, দুটোই তিনি বলে দেন। জায়গা জাহান্নাম। আর কারণ তাকযীব, ঠিক সেই অস্বীকার, যার কথা ৮৪:২২ আয়াত ইউকাযযিবূন ক্রিয়া দিয়ে জানিয়েছে।"
          },
          {
            "en": "Beyond this the verse gives no detail, and the commentaries read for it add none: no description of the punishment, no length, no scene. The surah has already drawn its scenes earlier, the record given behind the back and the cry for destruction in 84:10 and 84:11. Here everything is held in one word. What the commentators do spell out is the link between the cause and the consequence. The punishment is tied to a denial, and that denial, on al-Muyassar's reading above, was held by people who knew the truth.",
            "bn": "এর বেশি কোনো বিবরণ আয়াতে নেই, আর এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে সেগুলোও কিছু যোগ করে না। আযাবের বর্ণনা নেই, মেয়াদের কথা নেই, কোনো দৃশ্য নেই। দৃশ্য এই সূরা আগেই এঁকেছে, ৮৪:১০ ও ৮৪:১১ আয়াতে: পিঠের পেছন দিক থেকে আমলনামা দেওয়া, আর ধ্বংস ডেকে আর্তনাদ। এখানে সবকিছু ধরে রাখা হয়েছে একটি শব্দে। মুফাসসিররা যা খুলে বলেন, তা হলো কারণ আর পরিণতির সম্পর্ক। আযাব বাঁধা আছে অস্বীকারের সঙ্গে। আর আগের অংশে মুয়াসসারের যে পাঠ দেখা গেল, সে অনুযায়ী সেই অস্বীকার ছিল সত্য জানা লোকদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Words Heard Before",
          "bn": "আগেও শোনা তিন শব্দ"
        },
        "p": [
          {
            "en": "The exact words fa-bashshirhum bi-'adhabin alim appear in two other places. In 3:21 they close a verse about those who disbelieve in Allah's signs and kill the prophets without right, and kill those among people who enjoin justice. In 9:34 they close a verse about those who hoard gold and silver and do not spend it in the way of Allah. Two more verses use the verb with the same object in other wording: 9:3 tells the Messenger to give those who disbelieve tidings of a painful punishment, and 4:138 says the same of the hypocrites.",
            "bn": "ফাবাশশিরহুম বিআযাবিন আলীম, হুবহু এই শব্দগুলো আরও দুই জায়গায় এসেছে। ৩:২১ আয়াত এই বাক্য দিয়ে শেষ হয়, যেখানে কথা হচ্ছে তাদের নিয়ে যারা আল্লাহর আয়াত অস্বীকার করে, অন্যায়ভাবে নবীদের হত্যা করে, আর মানুষের মধ্যে যারা ন্যায়ের আদেশ দেয় তাদেরও হত্যা করে। ৯:৩৪ আয়াতও এই বাক্যে শেষ হয়, যেখানে কথা হচ্ছে তাদের নিয়ে যারা সোনা-রুপা জমিয়ে রাখে আর আল্লাহর পথে খরচ করে না। আরও দুটি আয়াতে একই ক্রিয়া একই বিষয়ে এসেছে ভিন্ন গঠনে। ৯:৩ আয়াতে রাসূলকে বলা হয়েছে কাফিরদের যন্ত্রণাদায়ক আযাবের সুসংবাদ দিতে, আর ৪:১৩৮ আয়াতে একই কথা মুনাফিকদের সম্পর্কে।"
          },
          {
            "en": "Two verses come closer still to this passage. In 31:7, when Our verses are recited to him, a man turns away in arrogance as if he had not heard them, as if there were deafness in his ears; in 45:8 he hears Allah's verses recited to him and then persists in arrogance as if he had not heard them. Both end fa-bashshirhu bi-'adhabin alim, the same sentence in the singular. The pattern matches the one here: the Qur'an is recited, the hearer refuses it, and the same tidings follow.",
            "bn": "আরও দুটি আয়াত এই অংশের আরও কাছাকাছি। ৩১:৭ আয়াতে এক লোকের কথা আছে, আমাদের আয়াত তাকে পড়ে শোনানো হলে সে অহংকার করে মুখ ফিরিয়ে নেয়, যেন সে শুনতেই পায়নি, যেন তার দুই কানে বধিরতা। ৪৫:৮ আয়াতে সে আল্লাহর আয়াত শোনে, তারপরও অহংকারে অটল থাকে, যেন শোনেইনি। দুটি আয়াতই শেষ হয় ফাবাশশিরহু বিআযাবিন আলীম দিয়ে, অর্থাৎ একবচনে ঠিক এই বাক্যটাই। ছকটা এখানকার সঙ্গে মিলে যায়। কুরআন পড়ে শোনানো হয়, শ্রোতা তা প্রত্যাখ্যান করে, আর তারপরই আসে একই খবর।"
          },
          {
            "en": "This comparison rests on the Qur'an's own wording, not on any commentator read for this verse, and it is offered as an observation, not as a ruling on how the verses relate. Still, it shows something about the formula. The Qur'an does not reserve fa-bashshirhum for one people or one era. It attaches the same three words to different deeds, killing those who call to justice, hoarding wealth, turning away from recited verses, so what draws the tidings in each place is a deed or a refusal that the verse itself names.",
            "bn": "এই তুলনা দাঁড়িয়ে আছে কুরআনের নিজের শব্দের উপর, এ আয়াতের জন্য পড়া কোনো মুফাসসিরের কথার উপর নয়। আয়াতগুলোর পারস্পরিক সম্পর্ক নিয়ে এটা কোনো রায় নয়, শুধু একটা পর্যবেক্ষণ। তবু বাক্যটার একটা দিক এতে ধরা পড়ে। ফাবাশশিরহুম বাক্যটা কুরআন কোনো এক জাতি বা এক যুগের জন্য তুলে রাখেনি। ভিন্ন ভিন্ন কাজের সঙ্গে একই তিনটি শব্দ জুড়েছে: ন্যায়ের দিকে যারা ডাকে তাদের হত্যা, সম্পদ জমিয়ে রাখা, পড়ে শোনানো আয়াত থেকে মুখ ফেরানো। তাই প্রতিটি জায়গায় খবরটা টেনে আনে এমন কোনো কাজ বা প্রত্যাখ্যান, যার নাম আয়াত নিজেই বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Most People, in as-Sa'di's Words",
          "bn": "সা'দীর ভাষায় বেশির ভাগ মানুষ"
        },
        "p": [
          {
            "en": "As-Sa'di ends his short comment with a sentence of his own: this is the state of most people, denial of the Qur'an and not believing in it. That is his observation, and it is attributed to him here, not repeated as the verse's own words. It is a sober remark. It treats what the passage describes as a common human state rather than a rare state, which turns the reader's attention inward. As for narrations, none of the commentaries read for this verse attaches a hadith to it, and this article quotes none.",
            "bn": "সা'দী তাঁর ছোট্ট ব্যাখ্যা শেষ করেন নিজের এক বাক্যে: বেশির ভাগ মানুষের অবস্থা এমনই, কুরআনকে মিথ্যা বলা আর এর উপর ঈমান না আনা। কথাটা তাঁর পর্যবেক্ষণ। তাই এখানে তা তাঁর নামেই বলা হলো, আয়াতের নিজের বক্তব্য হিসেবে নয়। মন্তব্যটা গম্ভীর। এই অংশ যা বর্ণনা করে, তিনি সেটাকে বিরল কিছু নয়, মানুষের সাধারণ এক অবস্থা হিসেবে দেখেন, আর তাতে পাঠকের চোখ ফেরে নিজের দিকে। হাদীসের কথা বললে, এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর এই লেখাও কোনো হাদীস উদ্ধৃত করছে না।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who heard the Qur'an recited, refused it, and hid that refusal, and Allah's announcement to them through His Messenger. It licenses nothing against any living person or community. Neither the verse nor as-Sa'di's sentence names a present-day group, and 84:23 leaves the knowledge of what is concealed in chests with Allah, where no reader can claim it. Whoever uses this verse to pronounce punishment on others has taken up a task that the passage never gave them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা এর শব্দে আছে: কিছু মানুষ কুরআন তিলাওয়াত শুনেছিল, তা প্রত্যাখ্যান করেছিল, আর সেই প্রত্যাখ্যান লুকিয়ে রেখেছিল। সঙ্গে আছে রাসূলের মাধ্যমে তাদের প্রতি আল্লাহর ঘোষণা। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আয়াত বা সা'দীর বাক্য, কোনোটিই বর্তমানের কোনো দলের নাম নেয় না। আর বুকের ভেতর কী লুকানো, সে জ্ঞান ৮৪:২৩ আয়াত আল্লাহর কাছেই রেখেছে, কোনো পাঠক তা দাবি করতে পারে না। যে এই আয়াত দিয়ে অন্যের উপর আযাব ঘোষণা করে, সে এমন এক দায়িত্ব কাঁধে নিল, যা এই অংশ তাকে কখনো দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Warning Reaches Me",
          "bn": "সতর্কবাণী যখন আমার কাছে আসে"
        },
        "p": [
          {
            "en": "For a reader reciting it today, the verse works the way the verses before it work, as a question turned back on the reader. When the Qur'an is recited to me, does anything in me bow? Is there something I know to be true and still resist, keeping that resistance where only Allah sees it? Al-Muyassar's phrase, obstinacy held together with knowledge, describes the people of this passage, but the shape of it is worth checking for in smaller matters too: a command I know and keep postponing, a truth I accept and quietly work around.",
            "bn": "আজ যিনি আয়াতটি তিলাওয়াত করছেন, তাঁর কাছে এটি কাজ করে আগের আয়াতগুলোর মতোই, পাঠকের দিকে ফিরিয়ে দেওয়া এক প্রশ্ন হয়ে। কুরআন যখন আমাকে পড়ে শোনানো হয়, আমার ভেতরে কিছু কি নত হয়? এমন কিছু কি আছে, যা সত্য বলে জানি অথচ এখনো মানি না, আর সেই না-মানা রেখে দিই এমন জায়গায় যেখানে কেবল আল্লাহ দেখেন? মুয়াসসারের কথা, জ্ঞানের সঙ্গে জড়ানো জেদ, এই অংশের লোকদের বর্ণনা। তবু ছোট ছোট ব্যাপারেও এর ছায়া আছে কি না, খুঁজে দেখা ভালো: যে আদেশ জানি অথচ ফেলে রাখি, যে সত্য মানি অথচ চুপচাপ পাশ কাটিয়ে চলি।"
          },
          {
            "en": "The passage does not stop here. The next verse, 84:25, opens with illa, which the abridged Ibn Kathir calls a clear exception, and promises those who believe and do righteous deeds a reward ghayr mamnun, which Ibn 'Abbas explained as not decreased and Mujahid and ad-Dahhak as without measure. The Messenger who carried these tidings was sent with the other kind as well, and the reader who hears the warning while the Qur'an is still being recited to him has not yet run out of time to answer it.",
            "bn": "কথা এখানে থেমে যায় না। পরের আয়াত, ৮৪:২৫, শুরু হয় ইল্লা দিয়ে, সংক্ষিপ্ত ইবন কাসীর যাকে বলেন স্পষ্ট ব্যতিক্রম। আর যারা ঈমান আনে ও সৎকাজ করে, তাদের জন্য সেখানে প্রতিশ্রুতি আছে গাইরু মামনূন প্রতিদানের, ইবন আব্বাস (রাঃ) যার ব্যাখ্যা দিয়েছেন কমবে না, আর মুজাহিদ ও দাহহাক দিয়েছেন অপরিমিত। যে রাসূল এই খবর বহন করেছেন, তিনি অন্য খবরটা নিয়েও এসেছিলেন। আর যে পাঠক কুরআন তিলাওয়াত চলতে চলতেই সতর্কবাণীটা শুনতে পান, জবাব দেওয়ার সময় তাঁর এখনো ফুরিয়ে যায়নি।"
          }
        ]
      }
    ]
  }
});
